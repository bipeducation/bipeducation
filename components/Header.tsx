"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset, links, programmes, whatsappLink } from "@/lib/site";

const sections = [
  ["Corporate", "#corporate"],
  ["Dr Asif Zaman", "#dr-zaman"],
  ["Books", "#books"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header" ref={header}>
      <div className="wrap header-row">
        <a href="#top" className="logo" onClick={close}>
          <Image src={asset("/images/bipe-logo.png")} alt="BIPE Consulting Ltd, home" width={600} height={219} loading="eager" />
        </a>
        <nav className="desktop-nav" aria-label="Main">
          <a href="#programmes">Programmes</a>
          {sections.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a href={links.account}>My account</a>
        </nav>
        <a href="#enquire" className="button small" onClick={close}>Enquire</a>
        <button
          ref={button}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" hidden={!open}>
        <p>Programmes</p>
        {programmes.map((p) => (
          <a key={p.id} href={p.href} className="major" onClick={close}>{p.menuName}</a>
        ))}
        <p>BIPE</p>
        {sections.map(([label, href]) => (
          <a key={href} href={href} onClick={close}>{label}</a>
        ))}
        <a href={links.account} onClick={close}>My account</a>
        <a href={whatsappLink} onClick={close}>Message us on WhatsApp</a>
      </nav>
    </header>
  );
}
