import Image from "next/image";
import Link from "next/link";
import PathwayMap from "@/components/PathwayMap";
import { asset, contact, pageMeta, recognition, social } from "@/lib/site";

export const metadata = pageMeta(
  "BIPE | Flexible Master’s and doctorates for working professionals",
  "British MBA, European Master’s and European DBA routes for working professionals, from the British Institute of Postgraduate Education.",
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

export default function Home() {
  return (
    <>
      <section className="wrap home-intro">
        <h1>Flexible Master’s and doctorates for working professionals</h1>
        <p className="lead">Choose a circle to see the programme.</p>
      </section>

      <PathwayMap />

      <section className="recognition-band" aria-label="Recognition and partners">
        <div className="wrap recognition">
          {recognition.map((r) => (
            <div key={r.name}>
              <Image src={asset(r.src)} alt="" width={r.w} height={r.h} />
              <p><strong>{r.name}</strong>{r.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section closing">
        <h2>Not sure which route fits?</h2>
        <p className="lead">Tell us what you have already studied and we will check your eligibility.</p>
        <Link href="/contact-us/" className="button">Check my eligibility</Link>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }} />
    </>
  );
}
