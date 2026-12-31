import Image from "next/image";
import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { asset, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Executive Education | BIPE",
  "Leadership, strategy, finance and governance education for managers, senior professionals and directors.",
  "/executive-education/",
);

const themes = [
  ["Leadership", "Develop your people, and lead teams through change."],
  ["Strategic decision-making", "Weigh options and evidence before you commit resources."],
  ["Finance for managers", "Read financial information and ask better questions of it."],
  ["Islamic finance", "Principles and practice, led by a Certified Islamic Finance Executive."],
  ["Business ethics", "Make sound decisions under commercial pressure."],
  ["Corporate governance", "Understand board responsibilities and accountability."],
];
const finance = [
  "Financial statements",
  "Budgeting and forecasting",
  "Variance analysis",
  "Cash flow",
  "Scenario planning",
  "Investment decisions",
];
const steps = [
  ["Understand", "Your organisation, objectives and challenges."],
  ["Diagnose", "The visible and hidden factors behind performance."],
  ["Develop", "A workshop or programme designed for your managers."],
  ["Implement", "Support to turn learning into action."],
  ["Review", "Progress and the next areas to improve."],
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Executive Education"
        lead="Leadership education for managers, senior professionals and directors, connecting academic expertise with practical business challenges."
        badge={<Image src={asset("/images/executive-session.webp")} alt="A facilitator leading an executive session around a boardroom table" width={1200} height={894} sizes="340px" loading="eager" />}
        topic="Executive Education"
      />
      <section className="white">
        <div className="wrap section split">
          <h2>What we cover</h2>
          <dl className="reasons">
            {themes.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="wrap section split">
        <h2>Financial decision-making for managers</h2>
        <div>
          <p>For managers and leaders outside finance. The programme is based on Dr Asif Zaman’s book <cite>Finance for Managers</cite>, and covers:</p>
          <ul className="ticks columns">{finance.map((f) => <li key={f}>{f}</li>)}</ul>
          <p>Choose a half-day workshop, a multi-day programme, a CPD group or one-to-one coaching, online or at your workplace.</p>
        </div>
      </section>
      <section className="white">
        <div className="wrap section">
          <h2>How we work with you</h2>
          <ol className="stages five">
            {steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="wrap section split">
        <h2>Sectors</h2>
        <div>
          <p>We work with banking and finance, healthcare, technology, and public and private sector organisations.</p>
          <Link href="/corporate-training/" className="text-link">See consultancy and corporate training</Link>
        </div>
      </section>
      <NextStep title="Plan a programme for your managers" text="Tell us who it is for and what they need to do better. We will suggest a format." />
    </>
  );
}
