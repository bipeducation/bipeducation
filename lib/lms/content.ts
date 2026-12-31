import "server-only";
import { filesOf, questionsOf } from "./courses";
import { row, run } from "./db";
import { videoEmbed } from "./rules";

/** A content file made outside the admin area. It holds paid material, so it never goes in the repository. */
type ContentFile = { lessons: ContentLesson[] };
type ContentLesson = {
  /** Must match a lesson or quiz already in the course. */
  title: string;
  video?: string;
  body?: string;
  passMark?: number;
  /** Handouts, and pictures the text shows with ![description](name). Data is base64. */
  files?: { name: string; data: string }[];
  /** Added only while the quiz is empty, so students' results stay meaningful. */
  questions?: { text: string; options: string[]; answer: number; explanation?: string }[];
};

const isText = (v: unknown): v is string => typeof v === "string";

/** Checks the whole file before anything is saved. */
export function readContent(json: string): ContentFile | null {
  let c: ContentFile;
  try {
    c = JSON.parse(json);
  } catch {
    return null;
  }
  const good = Array.isArray(c?.lessons) && c.lessons.every((l) =>
    isText(l?.title) &&
    (l.video === undefined || (isText(l.video) && videoEmbed(l.video) !== null)) &&
    (l.body === undefined || isText(l.body)) &&
    (l.passMark === undefined || (Number.isInteger(l.passMark) && l.passMark >= 0 && l.passMark <= 100)) &&
    (l.files ?? []).every((f) => isText(f?.name) && f.name.length <= 200 && isText(f.data)) &&
    (l.questions ?? []).every((q) => isText(q?.text) && Array.isArray(q.options) && q.options.length >= 2 && q.options.every(isText) && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length));
  return good ? c : null;
}

/** Fills in the lessons of a course. Returns the titles that matched nothing. */
export async function addContent(courseId: number, content: ContentFile) {
  const missing: string[] = [];
  for (const l of content.lessons) {
    const lesson = await row<{ id: number; kind: string }>(
      "SELECT l.id, l.kind FROM lessons l JOIN topics t ON t.id = l.topic_id WHERE t.course_id = ? AND l.title = ? ORDER BY l.id LIMIT 1", [courseId, l.title]);
    if (!lesson) {
      missing.push(l.title);
      continue;
    }
    await run("UPDATE lessons SET video = COALESCE(?, video), body = COALESCE(?, body), pass_mark = COALESCE(?, pass_mark) WHERE id = ?", [l.video ?? null, l.body ?? null, l.passMark ?? null, lesson.id]);
    const had = await filesOf(lesson.id);
    for (const f of l.files ?? []) {
      const data = Buffer.from(f.data, "base64");
      await run("INSERT INTO files (lesson_id, name, size, data) VALUES (?, ?, ?, ?)", [lesson.id, f.name, data.length, data]);
      for (const old of had.filter((h) => h.name === f.name)) await run("DELETE FROM files WHERE id = ?", [old.id]);
    }
    if (l.questions && lesson.kind === "quiz" && !(await questionsOf(lesson.id)).length)
      for (const q of l.questions)
        await run("INSERT INTO questions (lesson_id, text, options, answer, explanation) VALUES (?, ?, ?, ?, ?)", [lesson.id, q.text, JSON.stringify(q.options), q.answer, q.explanation ?? ""]);
  }
  return missing;
}
