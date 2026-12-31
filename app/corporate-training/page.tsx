import Image from "next/image";
import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { asset, books, pageMeta, services } from "@/lib/site";

export const metadata = pageMeta(
  "Consultancy and corporate training | BIPE",
  "Corporate training, executive development, financial decision-making and organisational effectiveness for organisations.",
  "/corporate-training/",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="Consultancy for organisations"
        lead="Training, diagnostics and strategic advice that connect academic research with the problems your managers face."
        badge={<Image src={asset("/images/corporate-training.jpg")} alt="A training session around a long boardroom table" width={1800} height={1200} sizes="360px" loading="eager" />}
        topic="consultancy for my organisation"
      />
      <section className="white">
        <div className="wrap section">
          <h2>What we do</h2>
          <ul className="service-list">
            {services.map((s) => (
              <li key={s.id} id={s.id}>
                <h3>{s.name}</h3>
                <div><p>{s.text}</p><p className="hint">{s.topics.join(", ")}</p>{s.id === "executive-development" && <Link href={s.href} className="text-link">See Executive Education</Link>}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap section" id="books">
        <h2>The books behind the training</h2>
        <div className="books">
          {books.map((b) => (
            <article key={b.title}>
              <Image src={asset(b.src)} alt={`Cover of ${b.title}`} width={640} height={1023} sizes="220px" />
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <a href={b.href} className="text-link">Buy on Amazon</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <NextStep title="Discuss your organisation" text="Tell us about your team, your objectives and the challenge you want to solve." />
    </>
  );
}
