import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, DeleteButton } from "@/components/lms/Forms";
import { deleteStudent, enrolStudent, newPasswordLink, removeFromCourse } from "@/lib/lms/actions/admin";
import { requireAdmin } from "@/lib/lms/auth";
import { coursesOf, lessonsOf } from "@/lib/lms/courses";
import { row, rows } from "@/lib/lms/db";
import { pounds } from "@/lib/lms/rules";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id) || 0;
  const student = await row<{ name: string; email: string }>("SELECT name, email FROM users WHERE id = ? AND role = 'student'", [id]);
  if (!student) notFound();
  const [mine, courses, payments] = await Promise.all([
    coursesOf(id),
    rows<{ id: number; title: string }>("SELECT id, title FROM courses WHERE id NOT IN (SELECT course_id FROM enrolments WHERE user_id = ?) ORDER BY title", [id]),
    rows<{ id: number; course_title: string; amount: number; created_at: Date }>("SELECT * FROM payments WHERE user_id = ? ORDER BY id DESC", [id]),
  ]);
  const quizzes = await Promise.all(mine.map(async (c) => (await lessonsOf(c.id, id)).filter((l) => l.kind === "quiz" && l.score !== null)));
  return (
    <>
      <p><Link href="/admin/students/" className="text-link">All students</Link></p>
      <h1>{student.name}</h1>
      <p>{student.email}</p>
      <section>
        <h2>Courses</h2>
        {mine.map((c, i) => (
          <div key={c.id} className="enrolment">
            <h3>{c.title}</h3>
            <p>{c.done} of {c.total} lessons and quizzes completed</p>
            {quizzes[i].length > 0 && <ul className="outline">{quizzes[i].map((q) => <li key={q.id}><span>{q.title}</span><span>{q.score}%, {q.done ? "passed" : "not passed"}</span></li>)}</ul>}
            <DeleteButton action={removeFromCourse.bind(null, id, c.id)} sure="Remove this student’s access? Their results are kept if you enrol them again." yes="Yes, remove">Remove from course</DeleteButton>
          </div>
        ))}
        {courses.length > 0 && (
          <form action={enrolStudent.bind(null, id)} className="form inline">
            <label htmlFor="course">Enrol on a course</label>
            <select id="course" name="course">{courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select>
            <button className="button small">Enrol</button>
          </form>
        )}
      </section>
      {payments.length > 0 && (
        <section>
          <h2>Payments</h2>
          <ul className="outline">{payments.map((p) => <li key={p.id}><span>{p.course_title}</span><span>{pounds(p.amount)}, {p.created_at.toLocaleDateString("en-GB")}</span></li>)}</ul>
        </section>
      )}
      <section>
        <h2>Account</h2>
        <AdminForm action={newPasswordLink.bind(null, id)} button="Make a password link" />
        <DeleteButton action={deleteStudent.bind(null, id)} sure="Delete this account, its enrolments and results for good?">Delete student</DeleteButton>
      </section>
    </>
  );
}
