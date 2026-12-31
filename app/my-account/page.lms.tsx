import Link from "next/link";
import NotOpen from "@/components/lms/NotOpen";
import PortalBar from "@/components/lms/PortalBar";
import { requireUser } from "@/lib/lms/auth";
import { coursesOf } from "@/lib/lms/courses";
import { lmsOn } from "@/lib/lms/db";

export const metadata = { title: "My courses | BIPE", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  const { paid } = await searchParams;
  if (!lmsOn()) return <NotOpen />;
  const user = await requireUser("/my-account/");
  const courses = await coursesOf(user.id);
  return (
    <>
      <PortalBar user={user} />
      <section className="wrap portal">
        <h1>My courses</h1>
        {paid && <p className="message" role="status">Thank you for your payment. Your course appears here as soon as the payment is confirmed, usually within a minute. Refresh this page if you can’t see it yet.</p>}
        {courses.length ? (
          <ul className="my-courses">
            {courses.map((c) => (
              <li key={c.id}>
                <h2><Link href={`/learn/${c.slug}/`}>{c.title}</Link></h2>
                <progress max={c.total || 1} value={c.done} aria-label={`Progress in ${c.title}`} />
                <p>{c.done} of {c.total} lessons and quizzes completed</p>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className="lead">You aren’t enrolled on a course yet.</p>
            <div className="actions"><Link href="/courses/" className="button">See online courses</Link></div>
          </>
        )}
      </section>
    </>
  );
}
