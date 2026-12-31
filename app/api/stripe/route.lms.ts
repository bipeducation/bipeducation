import type Stripe from "stripe";
import { lmsOn } from "@/lib/lms/db";
import { payOn, recordPayment, stripe } from "@/lib/lms/pay";

// Stripe calls this address after each payment. The signature proves the call is genuine.
export async function POST(request: Request) {
  if (!lmsOn() || !payOn()) return new Response("Payments are off", { status: 503 });
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature") ?? "", process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return new Response("Bad signature", { status: 400 });
  }
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") await recordPayment(event.data.object);
  return new Response("ok");
}
