"use server";

import { redirect } from "next/navigation";
import { requireUser, siteUrl } from "../auth";
import { isEnrolled, lessonFor, questionsOf, type Course } from "../courses";
import { row, run } from "../db";
import { payOn, stripe } from "../pay";
import { grade } from "../rules";

export type QuizResult = { score: number; passed: boolean; answers: { right: boolean; explanation: string }[] } | null;

export async function completeLesson(lessonId: number, next: string) {
  const user = await requireUser("/my-account/");
  const lesson = await lessonFor(user, lessonId);
  if (lesson?.kind === "lesson")
    await run("INSERT INTO progress (user_id, lesson_id, done) VALUES (?, ?, TRUE) ON DUPLICATE KEY UPDATE done = TRUE", [user.id, lesson.id]);
  redirect(lesson && /^\d+$/.test(next) ? `/learn/${lesson.slug}/${next}/` : lesson ? `/learn/${lesson.slug}/` : "/my-account/");
}

export async function markQuiz(lessonId: number, _: QuizResult, form: FormData): Promise<QuizResult> {
  const user = await requireUser("/my-account/");
  const lesson = await lessonFor(user, lessonId);
  const questions = lesson?.kind === "quiz" ? await questionsOf(lesson.id) : [];
  if (!lesson || !questions.length) return null;
  const given = questions.map((q) => (form.has(`q${q.id}`) ? Number(form.get(`q${q.id}`)) : null));
  const { right, score } = grade(questions.map((q) => q.answer), given);
  const passed = score >= lesson.pass_mark;
  // The best score is kept, and a pass is never taken away.
  await run(
    `INSERT INTO progress (user_id, lesson_id, done, score) VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE done = GREATEST(done, VALUES(done)), score = GREATEST(COALESCE(score, 0), VALUES(score))`,
    [user.id, lesson.id, passed, score],
  );
  return { score, passed, answers: questions.map((q, i) => ({ right: right[i], explanation: q.explanation })) };
}

/** Sends the student to Stripe's payment page. They are enrolled when Stripe confirms the payment. */
export async function buyCourse(courseId: number) {
  const course = await row<Course>("SELECT * FROM courses WHERE id = ? AND published", [courseId]);
  if (!course) redirect("/courses/");
  const page = `/courses/${course.slug}/`;
  const user = await requireUser(page);
  if (await isEnrolled(user.id, course.id)) redirect(`/learn/${course.slug}/`);
  if (course.price === null || !payOn()) redirect("/contact-us/");
  const checkout = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    line_items: [{ quantity: 1, price_data: { currency: "gbp", unit_amount: course.price, product_data: { name: course.title } } }],
    metadata: { user: String(user.id), course: String(course.id), title: course.title },
    success_url: `${siteUrl()}/my-account/?paid=1`,
    cancel_url: `${siteUrl()}${page}`,
  });
  redirect(checkout.url ?? page);
}
