"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset, mainNav, whatsappLink } from "@/lib/site";

export default function Header() {
  const path = usePathname().replace(/\/?$/, "/");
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
        <Link href="/" className="logo" onClick={close}>
          <Image src={asset("/images/bipe-logo.png")} alt="BIPE Consulting Ltd, home" width={600} height={219} loading="eager" />
        </Link>
        <nav className="desktop-nav" aria-label="Main">
          {mainNav.map((p) => (
            <Link key={p.id} href={p.href} aria-current={path === p.href ? "page" : undefined}>{p.name}</Link>
          ))}
        </nav>
        <Link href="/contact-us/" className="button small" onClick={close}>Enquire</Link>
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
        {mainNav.map((p) => (
          <Link key={p.id} href={p.href} aria-current={path === p.href ? "page" : undefined} onClick={close}>{p.name}</Link>
        ))}
        <a href={whatsappLink} onClick={close}>Message us on WhatsApp</a>
      </nav>
    </header>
  );
}
