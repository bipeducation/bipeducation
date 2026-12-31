"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { passwordLink, requireAdmin } from "../auth";
import { enrol } from "../courses";
import { row, rows, run } from "../db";
import { mailOn, sendMail } from "../mail";
import { cleanEmail, slugify, toPence, videoEmbed } from "../rules";

// Every action checks for an administrator first, because actions can be called without opening the page.

export type AdminState = { error?: string; ok?: string; link?: string } | null;

const text = (form: FormData, name: string, max = 200) => String(form.get(name) ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);
const wholeNumber = (value: string, max: number) => (/^\d+$/.test(value) && Number(value) <= max ? Number(value) : null);
const refresh = () => revalidatePath("/", "layout");

/* Courses */

export async function addCourse(_: AdminState, form: FormData): Promise<AdminState> {
  await requireAdmin();
  const title = text(form, "title");
  if (!title) return { error: "Enter a title." };
  const base = slugify(title);
  let slug = base;
  for (let n = 2; await row("SELECT id FROM courses WHERE slug = ?", [slug]); n++) slug = `${base}-${n}`;
  const { insertId } = await run("INSERT INTO courses (slug, title, summary, outcomes, audience) VALUES (?, ?, '', '', '')", [slug, title]);
  redirect(`/admin/courses/${insertId}/`);
}

export async function saveCourse(id: number, _: AdminState, form: FormData): Promise<AdminState> {
  await requireAdmin();
  const title = text(form, "title");
  const price = toPence(text(form, "price"));
  if (!title) return { error: "Enter a title." };
  if (price === undefined) return { error: "Enter the fee in pounds, such as 49 or 49.50, or leave it empty. The lowest fee is £0.30." };
  await run("UPDATE courses SET title = ?, summary = ?, outcomes = ?, audience = ?, price = ?, published = ? WHERE id = ?", [
    title, text(form, "summary", 2000), text(form, "outcomes", 5000), text(form, "audience", 5000), price, form.has("published"), id,
  ]);
  refresh();
  return { ok: "Course saved." };
}

export async function deleteCourse(id: number) {
  await requireAdmin();
  await run("DELETE FROM courses WHERE id = ?", [id]);
  refresh();
  redirect("/admin/");
}

/* Topics */

export async function addTopic(courseId: number, form: FormData) {
  await requireAdmin();
  const title = text(form, "title");
  if (title) await run("INSERT INTO topics (course_id, title, summary, position) SELECT ?, ?, '', COALESCE(MAX(position), 0) + 1 FROM topics WHERE course_id = ?", [courseId, title, courseId]);
  refresh();
}

export async function saveTopic(id: number, _: AdminState, form: FormData): Promise<AdminState> {
  await requireAdmin();
  const title = text(form, "title");
  if (!title) return { error: "Enter a title." };
  await run("UPDATE topics SET title = ?, summary = ? WHERE id = ?", [title, text(form, "summary", 2000), id]);
  refresh();
  return { ok: "Topic saved." };
}

export async function deleteTopic(id: number) {
  await requireAdmin();
  await run("DELETE FROM topics WHERE id = ?", [id]);
  refresh();
}

/* Lessons */

export async function addLesson(topicId: number, form: FormData) {
  await requireAdmin();
  const title = text(form, "title");
  const kind = form.get("kind") === "quiz" ? "quiz" : "lesson";
  if (!title) return;
  const { insertId } = await run(
    "INSERT INTO lessons (topic_id, kind, title, body, position) SELECT ?, ?, ?, '', COALESCE(MAX(position), 0) + 1 FROM lessons WHERE topic_id = ?",
    [topicId, kind, title, topicId],
  );
  refresh();
  redirect(`/admin/lessons/${insertId}/`);
}

export async function saveLesson(id: number, _: AdminState, form: FormData): Promise<AdminState> {
  await requireAdmin();
  const title = text(form, "title");
  const video = text(form, "video", 500);
  const minutes = text(form, "minutes");
  const pass = wholeNumber(text(form, "pass_mark") || "60", 100);
  if (!title) return { error: "Enter a title." };
  if (video && !videoEmbed(video)) return { error: "Use the full https:// link of a YouTube or Vimeo video." };
  if (minutes && wholeNumber(minutes, 1000) === null) return { error: "Enter the length in whole minutes." };
  if (pass === null) return { error: "Enter a pass mark from 0 to 100." };
  await run("UPDATE lessons SET title = ?, video = ?, minutes = ?, body = ?, pass_mark = ? WHERE id = ?", [
    title, video, minutes ? wholeNumber(minutes, 1000) : null, text(form, "body", 200_000), pass, id,
  ]);
  refresh();
  return { ok: "Saved." };
}

export async function deleteLesson(id: number) {
  await requireAdmin();
  const topic = await row<{ course_id: number }>("SELECT t.course_id FROM lessons l JOIN topics t ON t.id = l.topic_id WHERE l.id = ?", [id]);
  await run("DELETE FROM lessons WHERE id = ?", [id]);
  refresh();
  redirect(topic ? `/admin/courses/${topic.course_id}/` : "/admin/");
}

/** Moves a topic or lesson one place up or down among its neighbours. */
export async function move(what: "topics" | "lessons", id: number, step: -1 | 1) {
  await requireAdmin();
  const table = what === "topics" ? "topics" : "lessons";
  const parent = table === "topics" ? "course_id" : "topic_id";
  const list = (await rows<{ id: number }>(`SELECT id FROM ${table} WHERE ${parent} = (SELECT ${parent} FROM ${table} WHERE id = ?) ORDER BY position, id`, [id])).map((r) => r.id);
  const from = list.indexOf(id);
  const to = from + (step === -1 ? -1 : 1);
  if (from < 0 || to < 0 || to >= list.length) return;
  [list[from], list[to]] = [list[to], list[from]];
  for (const [i, each] of list.entries()) await run(`UPDATE ${table} SET position = ? WHERE id = ?`, [i, each]);
  refresh();
}

export async function deleteFile(id: number) {
  await requireAdmin();
  await run("DELETE FROM files WHERE id = ?", [id]);
  refresh();
}

/* Quiz questions */

/** With an id this changes a question, otherwise it adds one. */
export async function saveQuestion(lessonId: number, id: number | null, _: AdminState, form: FormData): Promise<AdminState> {
  await requireAdmin();
  const question = text(form, "text", 2000);
  const chosen = Number(form.get("answer") ?? -1);
  const filled = [0, 1, 2, 3, 4].map((i) => ({ i, value: text(form, `option${i}`, 500) })).filter((o) => o.value);
  const answer = filled.findIndex((o) => o.i === chosen);
  if (!question) return { error: "Enter the question." };
  if (filled.length < 2) return { error: "Enter at least two answers." };
  if (answer < 0) return { error: "Select the circle beside the right answer." };
  const values = [question, JSON.stringify(filled.map((o) => o.value)), answer, text(form, "explanation", 2000)];
  if (id) await run("UPDATE questions SET text = ?, options = ?, answer = ?, explanation = ? WHERE id = ? AND lesson_id = ?", [...values, id, lessonId]);
  else await run("INSERT INTO questions (text, options, answer, explanation, lesson_id) SELECT ?, ?, ?, ?, id FROM lessons WHERE id = ? AND kind = 'quiz'", [...values, lessonId]);
  refresh();
  return { ok: id ? "Question saved." : "Question added." };
}

export async function deleteQuestion(id: number) {
  await requireAdmin();
  await run("DELETE FROM questions WHERE id = ?", [id]);
  refresh();
}

/* Students */

export async function addStudent(_: AdminState, form: FormData): Promise<AdminState> {
  await requireAdmin();
  const email = cleanEmail(form.get("email"));
  const name = text(form, "name", 80);
  const courseId = Number(form.get("course"));
  if (!name || !email) return { error: "Enter the student’s name and a valid email address." };
  await run("INSERT IGNORE INTO users (name, email) VALUES (?, ?)", [name, email]);
  const user = (await row<{ id: number; password: string | null }>("SELECT id, password FROM users WHERE email = ?", [email]))!;
  if (courseId) await enrol(user.id, courseId);
  refresh();
  if (user.password) return { ok: `${email} already has an account${courseId ? " and is now enrolled" : ""}.` };
  return invite(user.id, email);
}

async function invite(userId: number, email: string): Promise<AdminState> {
  const link = await passwordLink(userId, 24 * 7);
  if (mailOn()) {
    try {
      await sendMail(email, "Your BIPE student account", `BIPE has set up a student account for you. Open this link to choose your password:\n${link}\n\nThe link works once, for seven days.`);
      return { ok: `Student added. We’ve emailed ${email} a link to choose a password.` };
    } catch (e) {
      console.error("Could not send an invitation", e);
    }
  }
  return { ok: "The email could not be sent. Send the student this private link yourself. It works once, for seven days:", link };
}

export async function newPasswordLink(userId: number, _: AdminState): Promise<AdminState> {
  void _;
  await requireAdmin();
  return { ok: "Send this private link to the student yourself. It works once, for 24 hours:", link: await passwordLink(userId, 24) };
}

export async function enrolStudent(userId: number, form: FormData) {
  await requireAdmin();
  const courseId = Number(form.get("course"));
  if (courseId) await enrol(userId, courseId);
  refresh();
}

export async function removeFromCourse(userId: number, courseId: number) {
  await requireAdmin();
  await run("DELETE FROM enrolments WHERE user_id = ? AND course_id = ?", [userId, courseId]);
  refresh();
}

export async function deleteStudent(userId: number) {
  await requireAdmin();
  await run("DELETE FROM users WHERE id = ? AND role = 'student'", [userId]);
  refresh();
  redirect("/admin/students/");
}
