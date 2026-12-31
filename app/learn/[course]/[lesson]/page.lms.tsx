import Link from "next/link";
import { notFound } from "next/navigation";
import { Submit } from "@/components/lms/Forms";
import PortalBar from "@/components/lms/PortalBar";
import Quiz from "@/components/lms/Quiz";
import Text, { picturesIn } from "@/components/lms/Text";
import { completeLesson } from "@/lib/lms/actions/learn";
import { courseForStudent, filesOf, lessonFor, lessonsOf, questionsOf } from "@/lib/lms/courses";
import { videoEmbed } from "@/lib/lms/rules";

export const metadata = { title: "Lesson | BIPE", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const { course: slug, lesson: id } = await params;
  const { user, course } = await courseForStudent(slug, `/learn/${slug}/${id}/`);
  const lesson = /^\d{1,9}$/.test(id) ? await lessonFor(user, Number(id)) : null;
  if (!lesson || lesson.course_id !== course.id) notFound();
  const [all, files, questions] = await Promise.all([lessonsOf(course.id, user.id), filesOf(lesson.id), questionsOf(lesson.id)]);
  const at = all.findIndex((l) => l.id === lesson.id);
  const [before, now, after] = [all[at - 1], all[at], all[at + 1]];
  const pictures = picturesIn(lesson.body);
  const handouts = files.filter((f) => !pictures.includes(f.name));
  const video = videoEmbed(lesson.video);
  const empty = !video && !lesson.body && !files.length && !questions.length;
  return (
    <>
      <PortalBar user={user} />
      <article className="wrap portal lesson">
        <p><Link href={`/learn/${slug}/`} className="text-link">{course.title}</Link></p>
        <h1>{lesson.title}</h1>
        {now?.score != null && <p className="hint">Your best score: {now.score}%</p>}
        {video && <div className="video"><iframe src={video} title={lesson.title} allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>}
        {handouts.length > 0 && (
          <section className="files">
            <h2>Handouts</h2>
            <ul>{handouts.map((f) => <li key={f.id}><a href={`/learn/files/${f.id}/`} download>{f.name}</a> <span className="hint">{f.size < 1e6 ? `${Math.ceil(f.size / 1000)} KB` : `${(f.size / 1e6).toFixed(1)} MB`}</span></li>)}</ul>
          </section>
        )}
        {lesson.body && <Text files={files}>{lesson.body}</Text>}
        {questions.length > 0 && <Quiz key={lesson.id} lessonId={lesson.id} passMark={lesson.pass_mark} questions={questions.map(({ id, text, options }) => ({ id, text, options }))} />}
        {empty && <p className="lead">{lesson.kind === "quiz" ? "This quiz is being prepared." : "This lesson is being prepared."}</p>}
        <nav className="lesson-nav" aria-label="Lessons">
          {before ? <Link href={`/learn/${slug}/${before.id}/`} className="button outline">Previous</Link> : <span />}
          {lesson.kind === "lesson" && !now?.done && !empty ? (
            <form action={completeLesson.bind(null, lesson.id, String(after?.id ?? ""))}><Submit>{after ? "Mark complete and continue" : "Mark complete"}</Submit></form>
          ) : after ? <Link href={`/learn/${slug}/${after.id}/`} className="button">Next</Link> : <Link href={`/learn/${slug}/`} className="button">Back to the course</Link>}
        </nav>
      </article>
    </>
  );
}
