import Image from "next/image";
import Link from "next/link";
import { asset, contact, links, mainNav, social } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <div>
        <Image src={asset("/images/bipe-logo.png")} alt="BIPE Consulting Ltd" width={600} height={219} />
        <p>British Institute of Postgraduate Education</p>
        <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      </div>
      <nav aria-label="Pages">
        {mainNav.map((p) => <Link key={p.id} href={p.href}>{p.name}</Link>)}
        <Link href="/contact-us/">Contact</Link>
      </nav>
      <nav aria-label="Social media">
        {social.map(([n, h]) => <a key={n} href={h}>{n}</a>)}
      </nav>
      <nav aria-label="More">
        <a href={links.cpd}>CPD courses</a>
        <a href={links.account}>My account</a>
        <a href={links.privacy}>Privacy policy</a>
        <a href={links.terms}>Terms and conditions</a>
      </nav>
      <p className="copyright">© {new Date().getFullYear()} BIPE Consulting Ltd</p>
    </footer>
  );
}
