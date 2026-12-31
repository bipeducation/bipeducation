import Link from "next/link";
import { connection } from "next/server";
import { LinkForm } from "@/components/lms/Forms";
import NotOpen from "@/components/lms/NotOpen";
import { lmsOn } from "@/lib/lms/db";
import { links } from "@/lib/site";

export const metadata = { title: "Create a student account | BIPE", robots: { index: false } };

export default async function Page() {
  await connection();
  if (!lmsOn()) return <NotOpen />;
  return (
    <section className="wrap portal narrow">
      <h1>Create a student account</h1>
      <p>We’ll email you a link to choose your password.</p>
      <LinkForm signUp button="Create account" />
      <p className="hint">Our <a href={links.privacy}>privacy policy</a> explains how we use your details.</p>
      <p>Already have an account? <Link href="/login/" className="text-link">Log in</Link></p>
    </section>
  );
}
