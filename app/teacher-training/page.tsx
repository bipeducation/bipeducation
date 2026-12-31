import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { links, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Teacher Training | BIPE",
  "CPD courses in teaching, educational leadership and curriculum design, and an online European Master of Education.",
  "/teacher-training/",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="Teacher Training"
        lead="Develop your teaching with short CPD courses, or take an online European Master of Education."
        badge={<><strong>CPD</strong>to Master’s</>}
        topic="Teacher Training"
      />
      <section className="white">
        <div className="wrap section split">
          <h2>Short CPD courses</h2>
          <div>
            <p>For teachers, lecturers and education managers. Many courses are online or blended, and you receive a CPD accredited certificate from BIPE when you finish.</p>
            <ul className="ticks">
              <li>Teaching and Learning Development</li>
              <li>Educational Leadership</li>
              <li>Curriculum Design</li>
            </ul>
            <a href={links.cpd} className="text-link">See CPD courses</a>
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <h2>Master of Education</h2>
        <div>
          <p>A 90 ECTS European Master’s in education leadership and pedagogy. Study online for 18 months full-time or 48 months part-time.</p>
          <Link href="/european-masters-programmes/#education" className="text-link">See the European Master’s</Link>
        </div>
      </section>
      <NextStep title="Training for yourself or your school" text="Tell us what you teach and what you want to improve, and we will suggest a course." />
    </>
  );
}
