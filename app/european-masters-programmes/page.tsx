import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { masters, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "European Master’s programmes, online | BIPE",
  "Online European Master’s degrees in Business Administration, Computer Science and Education, awarded by the Euro American Institute, Malta.",
  "/european-masters-programmes/",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="Flexible European Master’s"
        lead="Online Master’s degrees for working professionals, awarded by our academic partner, the Euro American Institute (EAI), Malta."
        badge={<><strong>90</strong>ECTS credits</>}
        topic="the European Master’s programmes"
        facts={[
          ["Level", "EQF/MQF Level 7"],
          ["Length", "From 18 months"],
          ["Study", "100% online"],
          ["Awarded by", "EAI, Malta, licensed by MFHEA"],
        ]}
      />
      <section className="wrap section">
        <h2>Choose your programme</h2>
        <ol className="programme-list">
          {masters.map((m, i) => (
            <li key={m.id} id={m.id}>
              <span className="dot" aria-hidden="true">{i + 1}</span>
              <div><h3>{m.name}</h3><p>{m.award}</p></div>
              <div><p>{m.text}</p><p className="hint">{m.duration}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="white">
        <div className="wrap section split">
          <h2>Entry requirements</h2>
          <div>
            <h3>With a degree</h3>
            <p>A Bachelor’s degree or equivalent in a related field, plus proof of English. The English requirement may be waived if you studied in English.</p>
            <h3>With professional experience</h3>
            <p>Without a Bachelor’s degree, significant professional experience may support entry through Recognition of Prior Learning. Each case goes through an academic review.</p>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>How to apply</h2>
        <ol className="stages four">
          <li><h3>Check eligibility</h3><p>Share your academic background and career goals.</p></li>
          <li><h3>Apply and register</h3><p>Send your application and supporting documents.</p></li>
          <li><h3>Induction</h3><p>Meet your academic team and learn the online platform.</p></li>
          <li><h3>Begin</h3><p>Start your first module.</p></li>
        </ol>
      </section>
      <NextStep title="Ask about a European Master’s" text="We confirm fees, start dates and part-time options in writing before you register." />
    </>
  );
}
