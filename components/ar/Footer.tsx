import Image from "next/image";
import Link from "next/link";
import { arNav } from "@/lib/ar";
import { asset, contact, links, programmes, social } from "@/lib/site";

export default function ArFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Image src={asset("/images/bipe-logo.png")} alt="BIPE Consulting Ltd" width={600} height={219} />
          <p lang="en" dir="ltr" style={{ textAlign: "end" }}>British Institute of Postgraduate Education</p>
          <address>
            {contact.address.map((l) => <span key={l} dir="ltr">{l}</span>)}
            <a href={contact.phoneLink} dir="ltr">{contact.phone}</a>
            <a href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
          </address>
        </div>
        <nav aria-label="صفحات القسم العربي">
          <h2>القسم العربي</h2>
          {arNav.map((n) => <Link key={n.href} href={n.href}>{n.name}</Link>)}
        </nav>
        <nav aria-label="البرامج، صفحات بالإنجليزية">
          <h2>البرامج (بالإنجليزية)</h2>
          {programmes.map((p) => <Link key={p.id} href={p.href} lang="en">{p.name}</Link>)}
        </nav>
        <nav aria-label="وسائل التواصل الاجتماعي">
          <h2>تابعنا</h2>
          {social.map(([n, h]) => <a key={n} href={h} lang="en">{n}</a>)}
        </nav>
      </div>
      <div className="wrap footer-end">
        <p>© {new Date().getFullYear()} <bdi>BIPE Consulting Ltd</bdi>. رقم مقدم التعليم في المملكة المتحدة: 10094652.</p>
        <nav aria-label="روابط قانونية">
          <a href={links.privacy}>سياسة الخصوصية (بالإنجليزية)</a>
          <a href={links.terms}>الشروط والأحكام (بالإنجليزية)</a>
        </nav>
      </div>
    </footer>
  );
}
