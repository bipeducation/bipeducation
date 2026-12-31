import Image from "next/image";
import NextStep from "@/components/NextStep";
import { asset, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "About BIPE and Dr Asif Zaman | BIPE",
  "BIPE is led by Dr Asif Zaman, PhD, Associate Professor and Head of Department at Cardiff Metropolitan University.",
  "/about-us/",
);

export default function Page() {
  return (
    <>
      <section className="wrap section person">
        <Image src={asset("/images/dr-asif-zaman.jpg")} alt="Portrait of Dr Asif Zaman" width={896} height={1152} sizes="(max-width: 680px) 80vw, 400px" loading="eager" />
        <div>
          <h1>Led by Dr Asif Zaman, PhD</h1>
          <p className="lead">
            Associate Professor and Head of the Department of Accounting, Economics and Finance at
            Cardiff Metropolitan University, and founder and director of BIPE.
          </p>
          <p>
            Dr Zaman has more than 20 years of teaching and professional practice in the UK, the UAE and
            the wider Middle East. His work covers Islamic finance, corporate finance, management
            education and business consultancy.
          </p>
        </div>
      </section>
      <section className="white">
        <div className="wrap section split">
          <h2>About BIPE</h2>
          <div>
            <p>The British Institute of Postgraduate Education helps working professionals move from professional courses to Master’s and doctoral degrees without leaving their jobs. It is part of BIPE Consulting Ltd, based in Cardiff.</p>
            <p>BIPE is an accredited NCC Education centre for the Level 7 Diploma, and works with the Euro American Institute, Malta, on European Master’s and DBA degrees.</p>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>Dr Zaman’s background</h2>
        <dl className="background">
          <div><dt>PhD</dt><dd>Islamic Corporate Finance, Cardiff Metropolitan University</dd></div>
          <div><dt>MBA</dt><dd>University of Wales</dd></div>
          <div><dt>SFHEA</dt><dd>Senior Fellow, Advance HE</dd></div>
          <div><dt>CMBE</dt><dd>Certified Management &amp; Business Educator</dd></div>
          <div><dt>FAIA (Acad)</dt><dd>Academic Fellow, Association of International Accountants</dd></div>
          <div><dt>CIFE</dt><dd>Certified Islamic Finance Executive</dd></div>
        </dl>
      </section>
      <NextStep title="Speak to BIPE" text="Ask about a degree, a professional course or consultancy for your organisation." />
    </>
  );
}
