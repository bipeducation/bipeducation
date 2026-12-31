import "server-only";
import Stripe from "stripe";
import { enrol } from "./courses";
import { row, run } from "./db";

/** Card payments stay off until both Stripe keys are set. */
export const payOn = () => Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET);
export const stripe = () => new Stripe(process.env.STRIPE_SECRET_KEY!);

/** Enrols the student and records the payment. Stripe may send the same payment more than once. */
export async function recordPayment(s: Stripe.Checkout.Session) {
  if (s.payment_status !== "paid" || !s.metadata?.course) return;
  // A late repeat must not undo a removal by staff.
  if (await row("SELECT id FROM payments WHERE stripe_session = ?", [s.id])) return;
  const user = await row<{ id: number }>("SELECT id FROM users WHERE id = ?", [Number(s.metadata.user)]);
  const course = await row<{ id: number }>("SELECT id FROM courses WHERE id = ?", [Number(s.metadata.course)]);
  if (user && course) await enrol(user.id, course.id);
  await run("INSERT IGNORE INTO payments (stripe_session, user_id, course_id, course_title, amount) VALUES (?, ?, ?, ?, ?)", [
    s.id, user?.id ?? null, course?.id ?? null, s.metadata.title ?? "", s.amount_total ?? 0,
  ]);
}
