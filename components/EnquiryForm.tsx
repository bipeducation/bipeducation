"use client";

import { useState, type FormEvent } from "react";
import { contact, programmes, whatsappLink } from "@/lib/site";

// There is no mail service connected yet, so the form writes the message and
// opens it in the visitor's own WhatsApp or email app. Nothing is stored.
export default function EnquiryForm() {
  const [opened, setOpened] = useState<{ via: string; href: string } | null>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value ?? "whatsapp";
    const interest = String(data.get("interest"));
    const text = `Hello BIPE, my name is ${data.get("name")}.\nI am interested in: ${interest}\n\n${data.get("message") || "Please send me more information."}`;
    const href =
      via === "email"
        ? `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry: ${interest}`)}&body=${encodeURIComponent(text)}`
        : `${whatsappLink}?text=${encodeURIComponent(text)}`;
    setOpened({ via: via === "email" ? "email app" : "WhatsApp", href });
    if (via === "email") window.location.href = href;
    else window.open(href, "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" required />
      <label htmlFor="interest">I’m interested in</label>
      <select id="interest" name="interest">
        {programmes.map((p) => <option key={p.id}>{p.name}</option>)}
        <option>Consultancy or corporate training</option>
        <option>Not sure yet</option>
      </select>
      <label htmlFor="message">Your question <span>(optional)</span></label>
      <textarea id="message" name="message" rows={4} />
      <div className="actions">
        <button className="button" value="whatsapp">Continue in WhatsApp</button>
        <button className="button outline" value="email">Continue by email</button>
      </div>
      <p className="hint" role="status">
        {opened ? (
          <>Your message is ready in your {opened.via}. Press send there to reach us. <a href={opened.href} target="_blank" rel="noopener">Open it again</a></>
        ) : (
          "This opens your own app with the message written for you. You press send."
        )}
      </p>
    </form>
  );
}
