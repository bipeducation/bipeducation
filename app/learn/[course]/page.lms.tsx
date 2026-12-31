import Link from "next/link";
import PortalBar from "@/components/lms/PortalBar";
import { courseForStudent, lessonsOf, topicsOf } from "@/lib/lms/courses";
import { duration } from "@/lib/lms/rules";

export const metadata = { title: "My course | BIPE", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ course: string }> }) {
  const { course: slug } = await params;
  const { user, course } = await courseForStudent(slug, `/learn/${slug}/`);
  const [topics, lessons] = await Promise.all([topicsOf(course.id), lessonsOf(course.id, user.id)]);
  const next = lessons.find((l) => !l.done);
  const done = lessons.filter((l) => l.done).length;
  return (
    <>
      <PortalBar user={user} />
      <section className="wrap portal">
        <h1>{course.title}</h1>
        <progress max={lessons.length || 1} value={done} aria-label="Course progress" />
        <p>{done} of {lessons.length} lessons and quizzes completed</p>
        {next ? (
          <div className="actions"><Link href={`/learn/${slug}/${next.id}/`} className="button">{done ? "Continue" : "Start"}: {next.title}</Link></div>
        ) : lessons.length > 0 && <p className="message">You have completed every lesson and quiz in this course.</p>}
        <ol className="topics">
          {topics.map((t, i) => (
            <li key={t.id}>
              <h2>{i + 1}. {t.title}</h2>
              <ul className="outline">
                {lessons.filter((l) => l.topic_id === t.id).map((l) => (
                  <li key={l.id}>
                    <Link href={`/learn/${slug}/${l.id}/`}>{l.title}</Link>
                    <span>{l.done ? (l.kind === "quiz" ? `Passed, ${l.score}%` : "Completed") : l.kind === "quiz" ? (l.score === null ? "Quiz" : `Best score ${l.score}%`) : l.minutes ? duration(l.minutes) : "Lesson"}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
