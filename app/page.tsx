import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";
import Header from "@/components/Header";
import StartingPoint from "@/components/StartingPoint";
import { asset, books, contact, links, programmes, recognition, services, social, whatsappLink } from "@/lib/site";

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

// The hero picture is built from the BIPE logo: a circle cut by rising bars.
function HeroMark() {
  return (
    <svg className="mark" viewBox="0 0 600 600" role="img" aria-label="A graduate in cap and gown holding a diploma">
      <defs>
        <clipPath id="disc"><circle cx="300" cy="300" r="300" /></clipPath>
      </defs>
      <g clipPath="url(#disc)">
        <image href={asset("/images/graduate.jpg")} width="600" height="600" preserveAspectRatio="xMidYMid slice" />
        <g transform="rotate(-45 300 300)" strokeLinecap="round" fill="none">
          <path d="M-120 82H150" stroke="#fff" strokeWidth="84" />
          <path d="M-120 82H150" stroke="#1f4e9e" strokeWidth="56" />
          <path d="M-120 160H76" stroke="#fff" strokeWidth="84" />
          <path d="M-120 160H76" stroke="#1f4e9e" strokeWidth="56" />
          <path d="M-60 500H300" stroke="#fff" strokeWidth="84" />
          <path d="M-60 578H420" stroke="#fff" strokeWidth="84" />
          <path d="M-60 500H300" stroke="#ee3f3b" strokeWidth="56" />
          <path d="M-60 578H420" stroke="#ee3f3b" strokeWidth="56" />
        </g>
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <section className="hero wrap" id="top">
          <div>
            <h1>Postgraduate degrees for working professionals</h1>
            <p className="lead">
              Study for a UK MBA, a European Master’s or a Doctor of Business Administration without
              leaving your job. We help you choose the right route and check your eligibility.
            </p>
            <div className="actions">
              <a href="#programmes" className="button">Compare programmes</a>
              <a href={whatsappLink} className="button outline">Ask on WhatsApp</a>
            </div>
          </div>
          <HeroMark />
        </section>

        <section className="recognition wrap" aria-label="Recognition and partners">
          {recognition.map((r) => (
            <div key={r.name}>
              <Image src={asset(r.src)} alt="" width={r.w} height={r.h} />
              <p><strong>{r.name}</strong>{r.note}</p>
            </div>
          ))}
        </section>

        <section className="wrap section" id="programmes">
          <h2>Four ways to study</h2>
          <div className="programmes">
            {programmes.map((p) => (
              <article key={p.id}>
                <h3><a href={p.href}>{p.name}</a></h3>
                <p>{p.summary}</p>
                <dl>
                  {p.facts.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <p className="hint">Ask us for current fees, start dates and part-time options. We confirm them in writing before you register.</p>
        </section>

        <section className="blue">
          <div className="wrap section">
            <h2>Find your starting point</h2>
            <StartingPoint />
          </div>
        </section>

        <section className="wrap section person" id="dr-zaman">
          <Image src={asset("/images/dr-asif-zaman.jpg")} alt="Portrait of Dr Asif Zaman" width={896} height={1152} sizes="(max-width: 800px) 90vw, 440px" />
          <div>
            <h2>Led by Dr Asif Zaman, PhD</h2>
            <p className="lead">
              Associate Professor and Head of the Department of Accounting, Economics and Finance at
              Cardiff Metropolitan University, and founder and director of BIPE.
            </p>
            <p>
              Dr Zaman has more than 20 years of teaching and professional practice, including Islamic
              finance and corporate training in the UK and the Middle East. His PhD is in Islamic
              banking, and his MBA is from the University of Wales.
            </p>
            <ul className="letters">
              <li><strong>SFHEA</strong>Senior Fellow, Advance HE</li>
              <li><strong>CMBE</strong>Certified Management &amp; Business Educator</li>
              <li><strong>FAIA</strong>Academic Fellow, Association of International Accountants</li>
              <li><strong>CIFE</strong>Certified Islamic Finance Executive</li>
            </ul>
            <a href={links.about} className="text-link">Read Dr Zaman’s full profile</a>
          </div>
        </section>

        <section className="navy" id="corporate">
          <Image src={asset("/images/corporate-training.jpg")} alt="A training session around a long boardroom table" width={1800} height={1200} sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="section">
            <h2>Training and consultancy for organisations</h2>
            <ul className="services">
              {services.map((s) => (
                <li key={s.name}><h3><a href={s.href}>{s.name}</a></h3><p>{s.text}</p></li>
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
                  <p><strong>{b.subtitle}</strong></p>
                  <p>{b.text}</p>
                  <a href={b.href} className="text-link">Buy on Amazon</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="blue" id="enquire">
          <div className="wrap section enquire">
            <div>
              <h2>Tell us what you want to do next</h2>
              <p className="lead">Ask about entry requirements, fees and start dates, or training for your team.</p>
              <address>
                <a href={contact.phoneLink}>{contact.phone}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <span>{contact.address.map((l) => <span key={l}>{l}</span>)}</span>
              </address>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <div>
          <Image src={asset("/images/bipe-logo.png")} alt="BIPE Consulting Ltd" width={600} height={219} />
          <p>British Institute of Postgraduate Education (BIPE), Cardiff</p>
        </div>
        <nav aria-label="Programmes">
          {programmes.map((p) => <a key={p.id} href={p.href}>{p.menuName}</a>)}
        </nav>
        <nav aria-label="Social media">
          {social.map(([n, h]) => <a key={n} href={h}>{n}</a>)}
        </nav>
        <nav aria-label="Legal">
          <a href={links.privacy}>Privacy policy</a>
          <a href={links.terms}>Terms and conditions</a>
          <a href={links.account}>My account</a>
        </nav>
        <p className="copyright">© {new Date().getFullYear()} BIPE Consulting Ltd</p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }} />
    </>
  );
}
