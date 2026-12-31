import Link from "next/link";
import { connection } from "next/server";
import { LinkForm } from "@/components/lms/Forms";
import NotOpen from "@/components/lms/NotOpen";
import { lmsOn } from "@/lib/lms/db";

export const metadata = { title: "Reset your password | BIPE", robots: { index: false } };

export default async function Page() {
  await connection();
  if (!lmsOn()) return <NotOpen />;
  return (
    <section className="wrap portal narrow">
      <h1>Reset your password</h1>
      <p>Enter the email address of your student account, and we’ll send you a link to choose a new password.</p>
      <LinkForm button="Send the link" />
      <p><Link href="/login/" className="text-link">Back to login</Link></p>
    </section>
  );
}
