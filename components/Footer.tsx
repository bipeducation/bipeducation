import Image from "next/image";
import Link from "next/link";
import { asset, contact, links, mainNav, programmes, social } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Image src={asset("/images/bipe-logo.png")} alt="BIPE Consulting Ltd" width={600} height={219} />
          <p>British Institute of Postgraduate Education</p>
          <address>
            {contact.address.map((l) => <span key={l}>{l}</span>)}
            <a href={contact.phoneLink}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
        </div>
        <nav aria-label="Programmes">
          <h2>Programmes</h2>
          {programmes.map((p) => <Link key={p.id} href={p.href}>{p.name}</Link>)}
          <Link href="/courses/">Online courses</Link>
          <a href={links.cpd}>CPD courses</a>
        </nav>
        <nav aria-label="Institute">
          <h2>Institute</h2>
          {mainNav.filter((n) => !n.children && n.href !== "/").map((n) => <Link key={n.name} href={n.href}>{n.name}</Link>)}
        </nav>
        <nav aria-label="Social media">
          <h2>Follow</h2>
          {social.map(([n, h]) => <a key={n} href={h}>{n}</a>)}
        </nav>
      </div>
      <div className="wrap footer-end">
        <p>© {new Date().getFullYear()} BIPE Consulting Ltd. UK provider number 10094652.</p>
        <nav aria-label="Legal">
          <a href={links.privacy}>Privacy policy</a>
          <a href={links.terms}>Terms and conditions</a>
          <Link href="/my-account/">Student login</Link>
          <Link href="/ar/" lang="ar">العربية</Link>
        </nav>
      </div>
    </footer>
  );
}
