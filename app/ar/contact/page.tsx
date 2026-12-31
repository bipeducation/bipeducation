import ArEnquiryForm from "@/components/ar/EnquiryForm";
import { arMeta } from "@/lib/ar";
import { contact } from "@/lib/site";

export const metadata = arMeta(
  "تواصل مع BIPE",
  "اسأل BIPE عن دكتوراه إدارة الأعمال أو عن التعاون مع مؤسستك في المملكة العربية السعودية.",
  "/ar/contact/",
);

export default function Page() {
  return (
    <section className="wrap section enquire">
      <div>
        <h1>تواصل معنا</h1>
        <p className="lead">اسألنا عن شروط القبول والرسوم والمواعيد، أو عن التعاون مع مؤسستك.</p>
        <address>
          <a href={contact.phoneLink} dir="ltr">{contact.phone}</a>
          <a href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
          <span>مقرنا في المملكة المتحدة:</span>
          <span lang="en" dir="ltr">{contact.address.map((l) => <span key={l}>{l}</span>)}</span>
        </address>
        <p className="hint" style={{ marginTop: 24 }}>جميع البرامج والدورات باللغة الإنجليزية.</p>
      </div>
      <ArEnquiryForm />
    </section>
  );
}
