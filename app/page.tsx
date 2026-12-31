import Image from "next/image";
import Link from "next/link";
import NextStep from "@/components/NextStep";
import PathwayMap from "@/components/PathwayMap";
import { asset, books, contact, pageMeta, programmes, recognition, services, social } from "@/lib/site";

export const metadata = pageMeta(
  "BIPE | Postgraduate education, executive development and consultancy",
  "British MBA, European Master’s and DBA routes, executive education and consultancy from the British Institute of Postgraduate Education.",
  "/",
);

const organisation = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "British Institute of Postgraduate Education (BIPE)",
  legalName: "BIPE Consulting Ltd",
  url: "https://bipeducation.com",
  logo: "https://bipeducation.com/images/bipe-logo.png",
  email: contact.email,
  telephone: "+447457414072",
  address: {
    "@type": "PostalAddress",
    streetAddress: "International House, 10 Churchill Way",
    addressLocality: "Cardiff",
    postalCode: "CF10 2HE",
    addressCountry: "GB",
  },
  sameAs: social.map(([, href]) => href),
};

const executive = services.find((s) => s.id === "executive-development")!;
const consultancy = services.filter((s) => s !== executive);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              <span>Developing Leaders.</span> <span>Strengthening Institutions.</span> <span>Creating Impact.</span>
            </h1>
            <p className="lead">
              Postgraduate education, executive development and consultancy for working professionals and
              the organisations they lead.
            </p>
            <div className="actions">
              <Link href="/#education" className="button gold">Explore programmes</Link>
              <Link href="/#consultancy" className="button ghost">For organisations</Link>
            </div>
          </div>
          <Image className="hero-image" src={asset("/images/boardroom.webp")} alt="Senior colleagues in a boardroom overlooking a city" width={1800} height={1005} sizes="(max-width: 860px) 100vw, 60vw" preload />
        </div>
      </section>

      <section className="wrap section intro" id="about">
        <Image src={asset("/images/dr-asif-zaman.jpg")} alt="Portrait of Dr Asif Zaman" width={896} height={1152} sizes="(max-width: 860px) 70vw, 360px" />
        <div>
          <h2>A postgraduate institute built around working professionals</h2>
          <p className="lead">
            The British Institute of Postgraduate Education helps professionals move from specialist
            courses to Master’s and doctoral study without leaving their careers.
          </p>
          <p>
            BIPE is led by Dr Asif Zaman, PhD, Associate Professor and Head of the Department of
            Accounting, Economics and Finance at Cardiff Metropolitan University.
          </p>
          <Link href="/about-us/" className="text-link">About BIPE and Dr Zaman</Link>
        </div>
      </section>

      <section className="white" id="education">
        <div className="wrap section">
          <div className="heading">
            <h2>Two divisions, one institute</h2>
            <p className="lead">Education for your own career, or consultancy for your organisation.</p>
          </div>
          <PathwayMap />
        </div>
      </section>

      <section className="wrap section" id="programmes">
        <div className="heading">
          <h2>Academic programmes</h2>
          <p className="lead">Compare the level, credits and study time of each route.</p>
        </div>
        <ul className="cards">
          {programmes.map((p) => (
            <li key={p.id} className="card">
              <h3><Link href={p.href}>{p.name}</Link></h3>
              <p>{p.summary}</p>
              <dl>
                <div><dt>Level</dt><dd>{p.level}</dd></div>
                <div><dt>Credits</dt><dd>{p.credits}</dd></div>
                <div><dt>Study</dt><dd>{p.study}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="feature" id="executive-education">
        <Image src={asset("/images/executive-session.webp")} alt="A facilitator leading an executive session around a boardroom table" width={1200} height={894} sizes="(max-width: 860px) 100vw, 50vw" />
        <div>
          <h2>Executive Education</h2>
          <p className="lead">{executive.text}</p>
          <ul className="ticks columns">{[...executive.topics, "Finance for managers"].map((t) => <li key={t}>{t}</li>)}</ul>
          <Link href={executive.href} className="text-link">See Executive Education</Link>
        </div>
      </section>

      <section className="navy" id="consultancy">
        <div className="wrap section">
          <div className="heading">
            <h2>Corporate Training and Consultancy</h2>
            <p className="lead">Practical work with your managers and teams, grounded in published research.</p>
          </div>
          <ul className="pillars">
            {consultancy.map((s) => (
              <li key={s.id}>
                <h3><Link href={s.href}>{s.name}</Link></h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section split" id="research">
        <div>
          <h2>Research and Academic Development</h2>
          <p className="lead">Research at BIPE starts with a real management problem and returns to practice.</p>
          <Link href="/research/" className="text-link">See our research</Link>
          <Image src={asset("/images/library-study.webp")} alt="Postgraduate students working in a library" width={1200} height={800} sizes="(max-width: 860px) 100vw, 40vw" />
        </div>
        <div className="strands">
          <div>
            <h3>Doctoral research</h3>
            <p>DBA candidates investigate an issue in their own organisation or sector, with one-to-one supervision.</p>
            <Link href="/dba-doctorate/" className="text-link">See the DBA</Link>
          </div>
          <div>
            <h3>Development for educators</h3>
            <p>CPD in teaching and learning, educational leadership and curriculum design.</p>
            <Link href="/teacher-training/" className="text-link">See Teacher Training</Link>
          </div>
          <div>
            <h3>Published work</h3>
            <ul className="book-list">
              {books.map((b) => (
                <li key={b.title}>
                  <Image src={asset(b.src)} alt="" width={640} height={1023} sizes="80px" />
                  <p><a href={b.href}>{b.title}</a>Dr Asif Zaman</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="white" id="partnerships">
        <div className="wrap section">
          <div className="heading">
            <h2>International Partnerships</h2>
            <p className="lead">Our degrees are awarded by partner institutions. BIPE guides applicants and supports learners.</p>
          </div>
          <ul className="partners">
            <li><h3>Euro American Institute, Malta</h3><p>Awards the European Master’s and DBA. Licensed as a Higher Education Institution by the Malta Further and Higher Education Authority.</p></li>
            <li><h3>NCC Education, UK</h3><p>Awards the Level 7 Diploma in Business Management that leads to the British MBA. BIPE is an accredited centre.</p></li>
            <li><h3>Your institution</h3><p>We welcome enquiries from universities, colleges, schools and employers.</p><Link href="/partnerships/" className="text-link">See how we work with partners</Link></li>
          </ul>
          <ul className="recognition" aria-label="Registrations and memberships">
            {recognition.map((r) => (
              <li key={r.name}>
                <Image src={asset(r.src)} alt="" width={r.w} height={r.h} />
                <p><strong>{r.name}</strong>{r.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section split" id="why">
        <h2>Why choose BIPE?</h2>
        <dl className="reasons">
          <div><dt>Academic leadership</dt><dd>Led by a serving university head of department with more than 20 years of teaching and professional practice.</dd></div>
          <div><dt>Study that fits your work</dt><dd>Online and blended routes, with part-time options on most degrees.</dd></div>
          <div><dt>A clear path upwards</dt><dd>Progress from a professional course to a Master’s and on to a doctorate.</dd></div>
          <div><dt>Research you can apply</dt><dd>Training and consultancy grounded in Dr Zaman’s published books on finance and team performance.</dd></div>
        </dl>
      </section>

      <NextStep title="Speak to us about your next step" text="Tell us what you have studied or what your organisation needs. We will suggest a suitable route." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }} />
    </>
  );
}
