import Link from "next/link";
import { AdminForm } from "@/components/lms/Forms";
import { addStudent } from "@/lib/lms/actions/admin";
import { requireAdmin } from "@/lib/lms/auth";
import { rows } from "@/lib/lms/db";

export default async function Page() {
  await requireAdmin();
  const [students, courses] = await Promise.all([
    rows<{ id: number; name: string; email: string; ready: number; courses: string | null }>(
      `SELECT u.id, u.name, u.email, u.password IS NOT NULL AS ready, GROUP_CONCAT(c.title ORDER BY c.title SEPARATOR ', ') AS courses
       FROM users u LEFT JOIN enrolments e ON e.user_id = u.id LEFT JOIN courses c ON c.id = e.course_id
       WHERE u.role = 'student' GROUP BY u.id ORDER BY u.name`),
    rows<{ id: number; title: string }>("SELECT id, title FROM courses ORDER BY title"),
  ]);
  return (
    <>
      <h1>Students</h1>
      {students.length ? (
        <div className="table-scroll">
          <table className="roles">
            <thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Courses</th></tr></thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td><Link href={`/admin/students/${s.id}/`}>{s.name}</Link></td>
                  <td>{s.email}{!s.ready && <span className="hint"> (hasn’t chosen a password yet)</span>}</td>
                  <td>{s.courses ?? "None"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p>No students yet. Add the first one below.</p>}
      <section>
        <h2>Add a student</h2>
        <AdminForm action={addStudent} button="Add student" reset>
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" required maxLength={80} />
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" required maxLength={190} />
          <label htmlFor="course">Enrol on</label>
          <select id="course" name="course"><option value="">No course yet</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select>
        </AdminForm>
      </section>
    </>
  );
}
