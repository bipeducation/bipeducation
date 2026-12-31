"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { arNav } from "@/lib/ar";
import { asset } from "@/lib/site";

export default function ArHeader() {
  const path = usePathname().replace(/\/?$/, "/");
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setMenu(false);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      menuButton.current?.focus();
      setMenu(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menu]);

  return (
    <header className="header" ref={header}>
      <div className="wrap header-row">
        <Link href="/ar/" className="logo" onClick={close}>
          <Image src={asset("/images/bipe-logo.png")} alt="BIPE، الصفحة الرئيسية" width={600} height={219} loading="eager" />
        </Link>
        <nav id="ar-menu" className="main-nav" aria-label="القائمة الرئيسية" data-open={menu}>
          <ul>
            {arNav.map((item) => (
              <li key={item.href}><Link href={item.href} aria-current={path === item.href ? "page" : undefined} onClick={close}>{item.name}</Link></li>
            ))}
            <li><Link href="/" lang="en" onClick={close}>English</Link></li>
          </ul>
        </nav>
        <Link href="/ar/contact/" className="button small" onClick={close}>استفسر الآن</Link>
        <button ref={menuButton} type="button" className="menu-button" aria-expanded={menu} aria-controls="ar-menu" onClick={() => setMenu(!menu)}>
          {menu ? "إغلاق" : "القائمة"}
        </button>
      </div>
    </header>
  );
}
