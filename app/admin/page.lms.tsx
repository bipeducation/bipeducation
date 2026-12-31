import Link from "next/link";
import { AdminForm } from "@/components/lms/Forms";
import { addCourse } from "@/lib/lms/actions/admin";
import { requireAdmin } from "@/lib/lms/auth";
import type { Course } from "@/lib/lms/courses";
import { rows } from "@/lib/lms/db";
import { mailOn } from "@/lib/lms/mail";
import { payOn } from "@/lib/lms/pay";
import { pounds } from "@/lib/lms/rules";

export default async function Page() {
  await requireAdmin();
  const courses = await rows<Course & { students: number }>("SELECT c.*, (SELECT COUNT(*) FROM enrolments e WHERE e.course_id = c.id) AS students FROM courses c ORDER BY c.title");
  return (
    <>
      <h1>Manage courses</h1>
      {!mailOn() && <p className="message">Emails aren’t set up yet, so students can’t sign up or reset passwords themselves. You can still add students and send them their link.</p>}
      {!payOn() && <p className="message">Card payments are off. Course pages show an enquiry button, and you enrol students yourself.</p>}
      <div className="table-scroll">
        <table className="roles">
          <thead><tr><th scope="col">Course</th><th scope="col">Fee</th><th scope="col">Students</th><th scope="col">On the website</th></tr></thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id}>
                <td><Link href={`/admin/courses/${c.id}/`}>{c.title}</Link></td>
                <td>{c.price === null ? "Enquire" : pounds(c.price)}</td>
                <td>{c.students}</td>
                <td>{c.published ? "Yes" : "Hidden"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section>
        <h2>Add a course</h2>
        <AdminForm action={addCourse} button="Add course">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" required maxLength={200} />
        </AdminForm>
      </section>
    </>
  );
}
