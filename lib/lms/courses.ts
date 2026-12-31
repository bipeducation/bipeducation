import "server-only";
import { notFound } from "next/navigation";
import { starterCourses, type CourseOutline, type LessonKind } from "@/lib/courses";
import { requireUser, type User } from "./auth";
import { lmsOn, row, rows, run } from "./db";

export type Course = { id: number; slug: string; title: string; summary: string; outcomes: string; audience: string; price: number | null; published: number };
export type Topic = { id: number; course_id: number; title: string; summary: string };
export type Lesson = { id: number; topic_id: number; kind: LessonKind; title: string; minutes: number | null };
export type LessonDetail = Lesson & { video: string; body: string; pass_mark: number };
export type Question = { id: number; text: string; options: string[]; answer: number; explanation: string };
export type FileInfo = { id: number; name: string; size: number };
export type LessonProgress = Lesson & { done: number; score: number | null };

export const lines = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean);

export const topicsOf = (courseId: number) => rows<Topic>("SELECT * FROM topics WHERE course_id = ? ORDER BY position, id", [courseId]);

export const lessonsOf = (courseId: number, userId = 0) =>
  rows<LessonProgress>(
    `SELECT l.id, l.topic_id, l.kind, l.title, l.minutes, COALESCE(p.done, 0) AS done, p.score
     FROM lessons l JOIN topics t ON t.id = l.topic_id LEFT JOIN progress p ON p.lesson_id = l.id AND p.user_id = ?
     WHERE t.course_id = ? ORDER BY t.position, t.id, l.position, l.id`,
    [userId, courseId],
  );

export const questionsOf = (lessonId: number) => rows<Question>("SELECT * FROM questions WHERE lesson_id = ? ORDER BY id", [lessonId]);
export const filesOf = (lessonId: number) => rows<FileInfo>("SELECT id, name, size FROM files WHERE lesson_id = ? ORDER BY id", [lessonId]);

async function outline(c: Course): Promise<CourseOutline> {
  const [topics, lessons] = await Promise.all([topicsOf(c.id), lessonsOf(c.id)]);
  return {
    ...c,
    outcomes: lines(c.outcomes),
    audience: lines(c.audience),
    topics: topics.map((t) => ({ ...t, lessons: lessons.filter((l) => l.topic_id === t.id) })),
  };
}

/** Courses anyone can see. */
export async function publicCourses(): Promise<CourseOutline[]> {
  if (!lmsOn()) return starterCourses;
  return Promise.all((await rows<Course>("SELECT * FROM courses WHERE published ORDER BY title")).map(outline));
}

export async function publicCourse(slug: string): Promise<(CourseOutline & { id: number }) | null> {
  if (!lmsOn()) {
    const course = starterCourses.find((c) => c.slug === slug);
    return course ? { ...course, id: 0 } : null;
  }
  const course = await row<Course>("SELECT * FROM courses WHERE slug = ? AND published", [slug]);
  return course ? { ...(await outline(course)), id: course.id } : null;
}

export const isEnrolled = async (userId: number, courseId: number) =>
  Boolean(await row("SELECT 1 FROM enrolments WHERE user_id = ? AND course_id = ?", [userId, courseId]));

export const enrol = (userId: number, courseId: number) => run("INSERT IGNORE INTO enrolments (user_id, course_id) VALUES (?, ?)", [userId, courseId]);

const mayOpen = async (user: User, courseId: number) => user.role === "admin" || (await isEnrolled(user.id, courseId));

/** The course for its students and administrators. Everyone else sees "page not found". */
export async function courseForStudent(slug: string, path: string) {
  const user = await requireUser(path);
  const course = await row<Course>("SELECT * FROM courses WHERE slug = ?", [slug]);
  if (!course || !(await mayOpen(user, course.id))) notFound();
  return { user, course };
}

/** One lesson, only if this person may open its course. */
export async function lessonFor(user: User, lessonId: number) {
  const lesson = await row<LessonDetail & { course_id: number; slug: string }>(
    "SELECT l.*, t.course_id, c.slug FROM lessons l JOIN topics t ON t.id = l.topic_id JOIN courses c ON c.id = t.course_id WHERE l.id = ?",
    [lessonId],
  );
  return lesson && (await mayOpen(user, lesson.course_id)) ? lesson : null;
}

export const coursesOf = (userId: number) =>
  rows<Course & { total: number; done: number }>(
    `SELECT c.*, COUNT(l.id) AS total, COALESCE(SUM(p.done), 0) + 0e0 AS done
     FROM enrolments e JOIN courses c ON c.id = e.course_id
     LEFT JOIN topics t ON t.course_id = c.id LEFT JOIN lessons l ON l.topic_id = t.id
     LEFT JOIN progress p ON p.lesson_id = l.id AND p.user_id = e.user_id
     WHERE e.user_id = ? GROUP BY c.id ORDER BY c.title`,
    [userId],
  );
