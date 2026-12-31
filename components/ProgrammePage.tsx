import Link from "next/link";
import type { ReactNode } from "react";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";

/**
 * Everything a programme page can show. Write one of these per programme in
 * lib/programmes. Leave a part out when BIPE has not confirmed it, and its
 * section and contents link are left out too.
 */
export type Programme = {
  title: string;
  lead: string;
  topic: string;
  badge: { figure: string; label: string };
  facts: [string, string][];
  overview: string[];
  audience?: string[];
  outcomes?: string[];
  structure?: { size: string; name: string; text: string }[];
  modules?: { name: string; credits: string; text?: string }[];
  entry?: { intro: string; items: string[]; note?: string };
  duration?: string[];
  delivery?: string[];
  assessment?: string[];
  faqs?: { q: string; a: string }[];
  /** Who awards the qualification and what BIPE's role is. */
  awarding?: string;
  next: { title: string; text: string };
};

const list = (items: string[], className = "ticks") => <ul className={className}>{items.map((t) => <li key={t}>{t}</li>)}</ul>;
const paragraphs = (items: string[]) => items.map((t) => <p key={t}>{t}</p>);

export default function ProgrammePage({ programme: p }: { programme: Programme }) {
  const sections = ([
    ["overview", "Overview", <>{paragraphs(p.overview)}{p.awarding && <p className="aside">{p.awarding}</p>}</>],
    ["audience", "Who it is for", p.audience && list(p.audience)],
    ["outcomes", "What you will learn", p.outcomes && list(p.outcomes, "ticks columns")],
    ["structure", "Structure", p.structure && (
      <ol className={`stages ${p.structure.length === 2 ? "two" : "three"}`}>
        {p.structure.map((s) => <li key={s.name}><strong>{s.size}</strong><h3>{s.name}</h3><p>{s.text}</p></li>)}
      </ol>
    )],
    ["modules", "Modules", p.modules && (
      <ul className="modules">
        {p.modules.map((m) => <li key={m.name}><h3>{m.name}</h3><span>{m.credits}</span>{m.text && <p>{m.text}</p>}</li>)}
      </ul>
    )],
    ["entry", "Entry requirements", p.entry && <><p>{p.entry.intro}</p>{list(p.entry.items)}{p.entry.note && <p>{p.entry.note}</p>}</>],
    ["duration", "Duration", p.duration && paragraphs(p.duration)],
    ["delivery", "How you study", p.delivery && list(p.delivery)],
    ["assessment", "Assessment", p.assessment && paragraphs(p.assessment)],
    ["questions", "Questions", p.faqs && (
      <div className="questions">
        {p.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
    )],
  ] as [string, string, ReactNode][]).filter(([, , body]) => body);

  return (
    <>
      <PageHero title={p.title} lead={p.lead} topic={p.topic} facts={p.facts} badge={<><strong>{p.badge.figure}</strong>{p.badge.label}</>} />
      <div className="wrap programme">
        <nav className="contents" aria-label="On this page">
          <ul>{sections.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul>
          <Link href="/contact-us/" className="button">Enquire</Link>
        </nav>
        <div>
          {sections.map(([id, title, body]) => (
            <section key={id} id={id} className="programme-section"><h2>{title}</h2>{body}</section>
          ))}
        </div>
      </div>
      <NextStep title={p.next.title} text={p.next.text} />
    </>
  );
}
