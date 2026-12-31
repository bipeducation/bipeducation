"use client";

import { useState, type FormEvent } from "react";
import { contact, whatsappLink } from "@/lib/site";

// The value is the English line that tells BIPE staff what the Arabic message is about.
const interests = [
  ["DBA", "دكتوراه إدارة الأعمال"],
  ["Institutional partnership", "التعاون مع مؤسستنا"],
  ["Master's programmes", "برامج الماجستير"],
  ["Executive education or corporate training", "التعليم التنفيذي أو تدريب الشركات"],
  ["Not sure yet", "لم أقرر بعد"],
];

// Like the English form: it writes the message and opens it in the visitor's own app. Nothing is stored.
export default function ArEnquiryForm() {
  const [opened, setOpened] = useState<{ via: string; href: string } | null>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "email";
    const [english, arabic] = interests.find(([value]) => value === data.get("interest"))!;
    const text = `السلام عليكم، اسمي ${data.get("name")}.\nأرغب في الاستفسار عن: ${arabic}\n\n${data.get("message") || "أرجو إرسال مزيد من المعلومات."}\n\n(Arabic website: ${english})`;
    const href = email
      ? `mailto:${contact.email}?subject=${encodeURIComponent(`Arabic website enquiry: ${english}`)}&body=${encodeURIComponent(text)}`
      : `${whatsappLink}?text=${encodeURIComponent(text)}`;
    setOpened({ via: email ? "تطبيق البريد" : "واتساب", href });
    if (email) window.location.href = href;
    else window.open(href, "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor="name">الاسم</label>
      <input id="name" name="name" autoComplete="name" required />
      <label htmlFor="interest">موضوع الاستفسار</label>
      <select id="interest" name="interest">
        {interests.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <label htmlFor="message">سؤالك <span>(اختياري)</span></label>
      <textarea id="message" name="message" rows={4} dir="auto" />
      <div className="actions">
        <button className="button" value="whatsapp">تابع عبر واتساب</button>
        <button className="button outline" value="email">تابع عبر البريد الإلكتروني</button>
      </div>
      <p className="hint" role="status">
        {opened ? (
          <>رسالتك جاهزة في {opened.via}. اضغط «إرسال» هناك لتصل إلينا. <a href={opened.href} target="_blank" rel="noopener">افتحها مرة أخرى</a></>
        ) : (
          "يفتح هذا النموذج تطبيقك والرسالة مكتوبة فيه، وأنت من يضغط «إرسال»."
        )}
      </p>
    </form>
  );
}
