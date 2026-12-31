import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/lms/Forms";
import NotOpen from "@/components/lms/NotOpen";
import { currentUser } from "@/lib/lms/auth";
import { lmsOn } from "@/lib/lms/db";
import { safeNext } from "@/lib/lms/rules";

export const metadata = { title: "Student login | BIPE", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  if (!lmsOn()) return <NotOpen />;
  if (await currentUser()) redirect(next);
  return (
    <section className="wrap portal narrow">
      <h1>Student login</h1>
      <LoginForm next={next} />
      <p><Link href="/forgot-password/" className="text-link">Forgot your password?</Link></p>
      <p>New to BIPE? <Link href="/register/" className="text-link">Create an account</Link></p>
    </section>
  );
}
