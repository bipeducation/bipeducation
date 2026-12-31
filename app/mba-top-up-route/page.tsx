import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "British MBA: Level 7 Diploma and top-up | BIPE",
  "Complete a Level 7 Postgraduate Diploma with BIPE, then a final dissertation stage with a UK partner university, which awards the MBA.",
  "/mba-top-up-route/",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="Flexible British MBA"
        lead="Complete a Level 7 Postgraduate Diploma with BIPE, then a final dissertation stage with a UK partner university, which awards your MBA."
        badge={<><strong>180</strong>UK credits</>}
        topic="the British MBA"
        facts={[
          ["Level", "RQF Level 7"],
          ["Diploma length", "15 months"],
          ["Weekly study", "At least 5 to 6 hours"],
          ["Study", "Online or blended"],
        ]}
      />
      <section className="wrap section">
        <h2>Two stages to the MBA</h2>
        <ol className="stages two">
          <li>
            <strong>120 credits</strong>
            <h3>Level 7 Postgraduate Diploma</h3>
            <p>Six units of 20 credits, equal to the taught part of an MBA. Topics include leadership, finance, marketing, project management and entrepreneurship.</p>
          </li>
          <li>
            <strong>60 credits</strong>
            <h3>MBA top-up dissertation</h3>
            <p>A research dissertation or consultancy project on a real business problem, supervised by the partner university’s faculty.</p>
          </li>
        </ol>
      </section>
      <section className="white">
        <div className="wrap section split">
          <h2>Entry requirements</h2>
          <div>
            <p>You normally need one of these:</p>
            <ul className="ticks">
              <li>A Bachelor’s degree or another Level 6 qualification</li>
              <li>A relevant professional qualification</li>
              <li>Relevant managerial work experience, subject to assessment</li>
            </ul>
            <p>If your earlier study was not in English, you also need to show your level of English. Ask us for the current score.</p>
            <p>If you only want one subject, you can take a single 20-credit unit certificate.</p>
          </div>
        </div>
      </section>
      <NextStep title="Ask about the British MBA" text="We can tell you which partner universities are available, current fees and start dates." />
    </>
  );
}
