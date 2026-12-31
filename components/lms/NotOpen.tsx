import Link from "next/link";

export default function NotOpen() {
  return (
    <section className="wrap portal narrow">
      <h1>Student login</h1>
      <p className="lead">The student area isn’t open yet. You can look through our online courses, or contact us to ask about enrolment.</p>
      <div className="actions">
        <Link href="/courses/" className="button">See online courses</Link>
        <Link href="/contact-us/" className="button outline">Contact BIPE</Link>
      </div>
    </section>
  );
}
