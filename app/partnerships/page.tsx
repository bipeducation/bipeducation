import Image from "next/image";
import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { asset, pageMeta, recognition } from "@/lib/site";

export const metadata = pageMeta(
  "International Partnerships | BIPE",
  "BIPE works with the Euro American Institute, Malta, and NCC Education, UK, and welcomes schools, colleges and universities as partners.",
  "/partnerships/",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="International Partnerships"
        lead="Partner institutions award our degrees and diplomas. BIPE guides applicants, supports learners and connects them with the right route."
        badge={<Image src={asset("/images/boardroom.webp")} alt="Senior colleagues in a boardroom overlooking a city" width={1800} height={1005} sizes="340px" loading="eager" />}
        topic="a partnership with BIPE"
      />
      <section className="white">
        <div className="wrap section">
          <h2>Our academic partners</h2>
          <div className="table-scroll">
            <table className="roles">
              <thead>
                <tr><td /><th scope="col">Euro American Institute, Malta</th><th scope="col">NCC Education, UK</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">What it awards</th><td>European Master’s degrees and the DBA</td><td>Level 7 Diploma in Business Management</td></tr>
                <tr><th scope="row">Who regulates it</th><td>Malta Further and Higher Education Authority, licence 2024-032</td><td>The diploma is regulated by Ofqual in England</td></tr>
                <tr><th scope="row">BIPE’s role</th><td>Applicant guidance and learner support</td><td>Accredited centre that teaches the diploma</td></tr>
                <tr>
                  <th scope="row">Programmes</th>
                  <td><Link href="/european-masters-programmes/">European Master’s</Link> and <Link href="/dba-doctorate/">European DBA</Link></td>
                  <td><Link href="/mba-top-up-route/">British MBA</Link>, first stage</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <h2>For schools and colleges</h2>
        <div>
          <p>Deliver the NCC Education Level 3 Diploma in Computing to your own students, with academic and administrative support from BIPE:</p>
          <ul className="ticks">
            <li>Teaching materials and lesson plans approved by NCC Education</li>
            <li>Teacher training and supervision during delivery</li>
            <li>Collection and moderation of student assignments</li>
            <li>Compliance support and progress tracking</li>
          </ul>
          <p>The diploma takes one academic year. It can lead to UK Level 4 diplomas and international undergraduate routes.</p>
        </div>
      </section>
      <section className="white">
        <div className="wrap section split">
          <h2>For universities and employers</h2>
          <div>
            <p>We welcome proposals from universities that want to offer progression routes, and from employers who want to develop senior staff through Master’s or doctoral study.</p>
            <Link href="/contact-us/" className="text-link">Propose a partnership</Link>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>Registrations and memberships</h2>
        <ul className="recognition">
          {recognition.map((r) => (
            <li key={r.name}>
              <Image src={asset(r.src)} alt="" width={r.w} height={r.h} />
              <p><strong>{r.name}</strong>{r.note}</p>
            </li>
          ))}
        </ul>
      </section>
      <NextStep title="Start a conversation" text="Tell us about your institution, where you are based and what you want to offer." />
    </>
  );
}
