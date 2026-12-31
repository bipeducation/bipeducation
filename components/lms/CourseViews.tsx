import Link from "next/link";
import type { ReactNode } from "react";
import NextStep from "@/components/NextStep";
import type { CourseOutline } from "@/lib/courses";
import { duration, pounds } from "@/lib/lms/rules";

const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : one === "quiz" ? "zes" : "s"}`;

function facts(c: CourseOutline) {
  const all = c.topics.flatMap((t) => t.lessons);
  const quizzes = all.filter((l) => l.kind === "quiz").length;
  return { topics: count(c.topics.length, "topic"), quizzes: count(quizzes, "quiz"), fee: c.price === null ? "Please enquire" : pounds(c.price) };
}

export function CourseList({ courses }: { courses: CourseOutline[] }) {
  return (
    <>
      <section className="wrap course-intro">
        <h1>Online courses</h1>
        <p className="lead">Study with BIPE online. Watch the lessons, download the handouts and check your understanding with a quiz after each topic.</p>
      </section>
      <section className="wrap course-list" aria-label="Courses">
        {courses.map((c) => {
          const f = facts(c);
          return (
            <article key={c.slug} className="card">
              <h2><Link href={`/courses/${c.slug}/`}>{c.title}</Link></h2>
              <p>{c.summary}</p>
              <dl>
                <div><dt>Content</dt><dd>{f.topics}, {f.quizzes}</dd></div>
                <div><dt>Fee</dt><dd>{f.fee}</dd></div>
              </dl>
            </article>
          );
        })}
        {!courses.length && <p className="lead">New courses are being prepared. Please contact us to hear when they open.</p>}
      </section>
      <NextStep title="Not sure which course fits?" text="Tell us about your experience and goals, and we will suggest where to start." />
    </>
  );
}

/** `action` is the enrol, buy, continue or enquire button. */
export function CourseDetail({ course: c, action }: { course: CourseOutline; action: ReactNode }) {
  const f = facts(c);
  return (
    <>
      <section className="wrap course-intro">
        <p><Link href="/courses/" className="text-link">All online courses</Link></p>
        <h1>{c.title}</h1>
        <p className="lead">{c.summary}</p>
        <div className="actions">{action}</div>
      </section>
      <dl className="wrap facts">
        <div><dt>Content</dt><dd>{f.topics}</dd></div>
        <div><dt>Practice</dt><dd>{f.quizzes}</dd></div>
        <div><dt>Study</dt><dd>Online</dd></div>
        <div><dt>Fee</dt><dd>{f.fee}</dd></div>
      </dl>
      <div className="wrap course-body">
        {c.outcomes.length > 0 && <section><h2>What you will learn</h2><ul className="ticks columns">{c.outcomes.map((o) => <li key={o}>{o}</li>)}</ul></section>}
        {c.topics.length > 0 && (
          <section>
            <h2>Course content</h2>
            <div className="questions">
              {c.topics.map((t, i) => (
                <details key={i}>
                  <summary>{i + 1}. {t.title}</summary>
                  {t.summary && <p>{t.summary}</p>}
                  <ul className="outline">
                    {t.lessons.map((l, j) => <li key={j}><span>{l.title}</span><span>{l.kind === "quiz" ? "Quiz" : l.minutes ? duration(l.minutes) : "Lesson"}</span></li>)}
                  </ul>
                </details>
              ))}
            </div>
          </section>
        )}
        {c.audience.length > 0 && <section><h2>Who it is for</h2><ul className="ticks">{c.audience.map((a) => <li key={a}>{a}</li>)}</ul></section>}
      </div>
      <NextStep title="Questions about this course?" text="Ask us about the content, the fee or how it fits with a BIPE programme." />
    </>
  );
}
