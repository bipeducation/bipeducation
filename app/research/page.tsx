import Image from "next/image";
import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { asset, books, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Research and Academic Development | BIPE",
  "Doctoral research on real business problems, published work by Dr Asif Zaman and academic development for educators.",
  "/research/",
);

const journey = [
  ["Identify", "A significant business or organisational issue."],
  ["Investigate", "A clear research question and a rigorous method."],
  ["Analyse", "Relevant evidence, collected and critically evaluated."],
  ["Contribute", "New insight for knowledge and professional practice."],
  ["Defend", "Your research, in a viva voce examination."],
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Research and Academic Development"
        lead="Our research starts with a real management problem and returns to practice, through doctoral study, published books and training for educators."
        badge={<Image src={asset("/images/library-study.webp")} alt="Postgraduate students working in a library" width={1200} height={800} sizes="340px" loading="eager" />}
        topic="research at BIPE"
      />
      <section className="white">
        <div className="wrap section">
          <div className="heading">
            <h2>Doctoral research</h2>
            <p className="lead">DBA candidates research an issue from their own organisation or sector, with one-to-one supervision.</p>
          </div>
          <ol className="stages five">
            {journey.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
          <Link href="/dba-doctorate/" className="text-link after-stages">See the European DBA</Link>
        </div>
      </section>
      <section className="wrap section">
        <h2>Published work</h2>
        <div className="books">
          {books.map((b) => (
            <article key={b.title}>
              <Image src={asset(b.src)} alt={`Cover of ${b.title}`} width={640} height={1023} sizes="220px" />
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <p className="hint">{b.topics.join(", ")}</p>
                <a href={b.href} className="text-link">Buy on Amazon</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="white">
        <div className="wrap section split">
          <h2>Academic leadership</h2>
          <div>
            <p>Dr Asif Zaman’s doctoral research at Cardiff Metropolitan University examined what determines the capital structures of Islamic banks, comparing institutions in Bahrain and Malaysia.</p>
            <p>He is a Senior Fellow of Advance HE, which recognises experience in teaching and supporting learning in higher education.</p>
            <Link href="/about-us/" className="text-link">About Dr Zaman</Link>
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <h2>Development for educators</h2>
        <div>
          <p>CPD courses in teaching and learning, educational leadership and curriculum design, for individuals and whole schools.</p>
          <Link href="/teacher-training/" className="text-link">See Teacher Training</Link>
        </div>
      </section>
      <NextStep title="Discuss a research idea" text="Tell us about the problem you want to investigate and your academic background." />
    </>
  );
}
