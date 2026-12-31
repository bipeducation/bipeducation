import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, DeleteButton } from "@/components/lms/Forms";
import MoveButtons from "@/components/lms/MoveButtons";
import { addLesson, addTopic, deleteCourse, deleteTopic, saveCourse, saveTopic } from "@/lib/lms/actions/admin";
import { requireAdmin } from "@/lib/lms/auth";
import { lessonsOf, topicsOf, type Course } from "@/lib/lms/courses";
import { row, rows } from "@/lib/lms/db";

const importResults: Record<string, string> = {
  added: "The content was added to the course.",
  some: "The content was added, except for lessons whose titles aren’t in this course.",
  bad: "That isn’t a course content file, or it is over 30 MB. Nothing was changed.",
  failed: "Something went wrong part of the way through. You can safely upload the same file again.",
};

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ content?: string }> };

export default async function Page({ params, searchParams }: Props) {
  await requireAdmin();
  const id = Number((await params).id) || 0;
  const imported = (await searchParams).content ?? "";
  const course = await row<Course>("SELECT * FROM courses WHERE id = ?", [id]);
  if (!course) notFound();
  const [topics, lessons, ready] = await Promise.all([
    topicsOf(id),
    lessonsOf(id),
    // What each lesson still lacks: a quiz needs questions, a lesson needs a video or a file.
    rows<{ id: number; video: number; files: number; questions: number }>(
      `SELECT l.id, l.video <> '' AS video, (SELECT COUNT(*) FROM files f WHERE f.lesson_id = l.id) AS files,
       (SELECT COUNT(*) FROM questions q WHERE q.lesson_id = l.id) AS questions
       FROM lessons l JOIN topics t ON t.id = l.topic_id WHERE t.course_id = ?`, [id]),
  ]);
  const status = (lessonId: number, kind: string) => {
    const r = ready.find((x) => x.id === lessonId)!;
    if (kind === "quiz") return r.questions ? `${r.questions} question${r.questions === 1 ? "" : "s"}` : "No questions yet";
    return [r.video ? "Video" : "No video yet", r.files ? `${r.files} handout${r.files === 1 ? "" : "s"}` : "no handouts"].join(", ");
  };
  return (
    <>
      <p><Link href="/admin/" className="text-link">All courses</Link></p>
      <h1>{course.title}</h1>
      <p className="row-links">
        {Boolean(course.published) && <Link href={`/courses/${course.slug}/`}>See the public page</Link>}
        <Link href={`/learn/${course.slug}/`}>See it as a student</Link>
      </p>

      <section>
        <h2>Course details</h2>
        <AdminForm action={saveCourse.bind(null, id)} button="Save course">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" required maxLength={200} defaultValue={course.title} />
          <label htmlFor="summary">Short description</label>
          <textarea id="summary" name="summary" rows={3} maxLength={2000} defaultValue={course.summary} />
          <label htmlFor="outcomes">What students will learn <span>(one per line)</span></label>
          <textarea id="outcomes" name="outcomes" rows={6} maxLength={5000} defaultValue={course.outcomes} />
          <label htmlFor="audience">Who it is for <span>(one per line)</span></label>
          <textarea id="audience" name="audience" rows={4} maxLength={5000} defaultValue={course.audience} />
          <label htmlFor="price">Fee in pounds <span>(leave empty to show “Please enquire”)</span></label>
          <input id="price" name="price" inputMode="decimal" defaultValue={course.price === null ? "" : (course.price / 100).toFixed(2)} />
          <label className="check"><input type="checkbox" name="published" defaultChecked={Boolean(course.published)} /> Show this course on the website</label>
        </AdminForm>
      </section>

      <section>
        <h2>Topics and lessons</h2>
        <ol className="topics">
          {topics.map((t, i) => (
            <li key={t.id}>
              <div className="topic-head"><h3>{i + 1}. {t.title}</h3><MoveButtons what="topics" id={t.id} name={t.title} first={i === 0} last={i === topics.length - 1} /></div>
              <ul className="outline">
                {lessons.filter((l) => l.topic_id === t.id).map((l, j, list) => (
                  <li key={l.id}>
                    <Link href={`/admin/lessons/${l.id}/`}>{l.title}</Link>
                    <span>{status(l.id, l.kind)}</span>
                    <MoveButtons what="lessons" id={l.id} name={l.title} first={j === 0} last={j === list.length - 1} />
                  </li>
                ))}
              </ul>
              <details className="edit">
                <summary>Edit this topic or add to it</summary>
                <form action={addLesson.bind(null, t.id)} className="form inline">
                  <label htmlFor={`new-${t.id}`}>New lesson or quiz</label>
                  <input id={`new-${t.id}`} name="title" required maxLength={200} placeholder="Title" />
                  <select name="kind" aria-label="Type"><option value="lesson">Lesson</option><option value="quiz">Quiz</option></select>
                  <button className="button small">Add</button>
                </form>
                <AdminForm action={saveTopic.bind(null, t.id)} button="Save topic">
                  <label htmlFor={`title-${t.id}`}>Topic title</label>
                  <input id={`title-${t.id}`} name="title" required maxLength={200} defaultValue={t.title} />
                  <label htmlFor={`summary-${t.id}`}>Topic description <span>(shown on the public page)</span></label>
                  <textarea id={`summary-${t.id}`} name="summary" rows={3} maxLength={2000} defaultValue={t.summary} />
                </AdminForm>
                <DeleteButton action={deleteTopic.bind(null, t.id)} sure="Delete this topic, its lessons and students’ results in it?">Delete topic</DeleteButton>
              </details>
            </li>
          ))}
        </ol>
        <form action={addTopic.bind(null, id)} className="form inline">
          <label htmlFor="new-topic">New topic</label>
          <input id="new-topic" name="title" required maxLength={200} placeholder="Title" />
          <button className="button small">Add topic</button>
        </form>
      </section>

      <section id="content">
        <h2>Add content from a file</h2>
        <p>If you were given a course content file (.json), upload it here to fill in videos, lesson text and quizzes. It replaces the video and text of the lessons it contains. Quizzes that already have questions stay as they are.</p>
        {importResults[imported] && <p className={/bad|failed/.test(imported) ? "message error" : "message"} role="status">{importResults[imported]}</p>}
        <form method="post" action={`/admin/courses/${id}/import/`} encType="multipart/form-data" className="form inline">
          <label htmlFor="content-file">Course content file</label>
          <input id="content-file" name="file" type="file" accept=".json" required />
          <button className="button small">Add content</button>
        </form>
      </section>

      <section>
        <h2>Delete course</h2>
        <p>To take a course off the website but keep it, untick “Show this course on the website” instead.</p>
        <DeleteButton action={deleteCourse.bind(null, id)} sure="Delete the whole course and all student progress in it?">Delete course</DeleteButton>
      </section>
    </>
  );
}
