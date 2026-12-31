import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, DeleteButton } from "@/components/lms/Forms";
import QuestionForm from "@/components/lms/QuestionForm";
import { deleteFile, deleteLesson, deleteQuestion, saveLesson } from "@/lib/lms/actions/admin";
import { requireAdmin } from "@/lib/lms/auth";
import { filesOf, lessonFor, questionsOf } from "@/lib/lms/courses";

const uploadErrors: Record<string, string> = {
  none: "Choose a file first.",
  large: "That file is over 20 MB. Upload a smaller copy, or put a link to it in the lesson text.",
  failed: "The file could not be stored. Try a smaller copy.",
};

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ upload?: string }> };

export default async function Page({ params, searchParams }: Props) {
  const user = await requireAdmin();
  const id = Number((await params).id) || 0;
  const lesson = await lessonFor(user, id);
  if (!lesson) notFound();
  const problem = uploadErrors[(await searchParams).upload ?? ""];
  const quiz = lesson.kind === "quiz";
  const [files, questions] = await Promise.all([filesOf(id), questionsOf(id)]);
  return (
    <>
      <p><Link href={`/admin/courses/${lesson.course_id}/`} className="text-link">Back to the course</Link></p>
      <h1>{lesson.title}</h1>
      <p className="row-links"><Link href={`/learn/${lesson.slug}/${id}/`}>See it as a student</Link></p>

      <section>
        <h2>{quiz ? "Quiz details" : "Lesson"}</h2>
        <AdminForm action={saveLesson.bind(null, id)} button="Save">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" required maxLength={200} defaultValue={lesson.title} />
          {quiz ? (
            <><label htmlFor="pass_mark">Pass mark in %</label><input id="pass_mark" name="pass_mark" inputMode="numeric" defaultValue={lesson.pass_mark} /></>
          ) : (
            <>
              <label htmlFor="video">Video link <span>(YouTube or Vimeo)</span></label>
              <input id="video" name="video" type="url" maxLength={500} defaultValue={lesson.video} />
              <label htmlFor="minutes">Video length in minutes <span>(optional)</span></label>
              <input id="minutes" name="minutes" inputMode="numeric" defaultValue={lesson.minutes ?? ""} />
            </>
          )}
          <label htmlFor="body">{quiz ? "Instructions" : "Lesson text"} <span>(start a line with ## for a heading, - for a bullet or 1. for a numbered point)</span></label>
          <textarea id="body" name="body" rows={quiz ? 3 : 14} maxLength={200000} defaultValue={lesson.body} />
        </AdminForm>
      </section>

      {!quiz && (
        <section>
          <h2>Handouts</h2>
          {problem && <p className="message error" role="alert">{problem}</p>}
          <ul className="outline">
            {files.map((f) => <li key={f.id}><a href={`/learn/files/${f.id}/`} download>{f.name}</a><DeleteButton action={deleteFile.bind(null, f.id)} sure="Delete this file?">Delete</DeleteButton></li>)}
          </ul>
          <form method="post" action={`/admin/lessons/${id}/files/`} encType="multipart/form-data" className="form inline">
            <label htmlFor="file">Add a PDF, slides or document <span>(up to 20 MB)</span></label>
            <input id="file" name="file" type="file" required />
            <button className="button small">Upload</button>
          </form>
        </section>
      )}

      {quiz && (
        <section>
          <h2>Questions</h2>
          {questions.map((q, i) => (
            <details key={q.id} className="edit">
              <summary>{i + 1}. {q.text}</summary>
              <QuestionForm lessonId={id} question={q} />
              <DeleteButton action={deleteQuestion.bind(null, q.id)} sure="Delete this question?">Delete question</DeleteButton>
            </details>
          ))}
          <h3>Add a question</h3>
          <QuestionForm lessonId={id} />
        </section>
      )}

      <section>
        <h2>Delete {quiz ? "quiz" : "lesson"}</h2>
        <DeleteButton action={deleteLesson.bind(null, id)} sure="Delete it with all student results?">{quiz ? "Delete quiz" : "Delete lesson"}</DeleteButton>
      </section>
    </>
  );
}
