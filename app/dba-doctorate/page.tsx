import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "European DBA: Doctor of Business Administration | BIPE",
  "An online Doctor of Business Administration at EQF/MQF Level 8 for experienced professionals, awarded by the Euro American Institute, Malta.",
  "/dba-doctorate/",
);

const modules = [
  "Strategic Financial Management",
  "Entrepreneurship and Innovation",
  "Strategic Marketing",
  "Globalisation and Corporate Governance",
  "Strategic Management and Leadership Potential",
  "Developing Research Capability",
];

const questions = [
  ["Is a DBA equal to a PhD?", "Both are doctoral qualifications at EQF/MQF Level 8. The DBA focuses on research applied to real business and organisational problems."],
  ["Can I use the title “Dr” after graduating?", "Graduates may use the title in line with the academic and professional conventions that apply to them."],
  ["What if I have no postgraduate qualification?", "You may be able to join the combined DBA and Postgraduate Diploma pathway, subject to eligibility."],
  ["Does it suit my industry?", "The programme is designed to apply across sectors, including finance, healthcare, technology, construction, hospitality, and oil and gas."],
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Flexible European DBA"
        lead="A Doctor of Business Administration for experienced professionals who want to research a real problem from their own organisation or sector."
        badge={<><strong>180</strong>ECTS credits</>}
        topic="the European DBA"
        facts={[
          ["Level", "EQF/MQF Level 8, doctoral"],
          ["Length", "3 to 3.5 years full-time, 6 to 7 part-time"],
          ["Study", "100% online"],
          ["Awarded by", "EAI, Malta, licensed by MFHEA"],
        ]}
      />
      <section className="wrap section">
        <h2>Three stages to the doctorate</h2>
        <ol className="stages three">
          <li><strong>60 ECTS</strong><h3>Strategic foundations</h3><p>Six compulsory modules of 10 ECTS each.</p></li>
          <li><strong>10 ECTS</strong><h3>Advanced research design</h3><p>Your research proposal, methodology and data analysis.</p></li>
          <li><strong>110 ECTS</strong><h3>Research and dissertation</h3><p>Original research on a significant business issue, defended in a viva voce examination.</p></li>
        </ol>
        <h3 className="list-title">Foundation modules</h3>
        <ul className="ticks columns">{modules.map((m) => <li key={m}>{m}</li>)}</ul>
      </section>
      <section className="white">
        <div className="wrap section split">
          <h2>Entry requirements</h2>
          <div>
            <p>You can apply directly with both of these:</p>
            <ul className="ticks">
              <li>A postgraduate certificate, postgraduate diploma or Master’s degree, or an equivalent professional qualification</li>
              <li>Proof of English, which may be waived if your postgraduate study was in English</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <h2>Common questions</h2>
        <div className="questions">
          {questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>
      <NextStep title="Talk to us about your research idea" text="Ask about eligibility, current fees, payment options and the next intake." />
    </>
  );
}
