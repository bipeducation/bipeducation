"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset, mainNav } from "@/lib/site";

export default function Header() {
  const path = usePathname().replace(/\/?$/, "/");
  const [menu, setMenu] = useState(false); // whole menu, small screens
  const [group, setGroup] = useState(false); // Education list, wide screens
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const groupButton = useRef<HTMLButtonElement>(null);

  const close = () => {
    setMenu(false);
    setGroup(false);
  };

  useEffect(() => {
    if (!menu && !group) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      (menu ? menuButton : groupButton).current?.focus();
      close();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menu, group]);

  return (
    <header className="header" ref={header}>
      <div className="wrap header-row">
        <Link href="/" className="logo" onClick={close}>
          <Image src={asset("/images/bipe-logo.png")} alt="BIPE Consulting Ltd, home" width={600} height={219} loading="eager" />
        </Link>
        <nav id="main-menu" className="main-nav" aria-label="Main" data-open={menu}>
          <ul>
            {mainNav.map((item) => {
              const here = path === item.href || item.children?.some((c) => c.href === path);
              return item.children ? (
                <li key={item.name} className="nav-group">
                  <button ref={groupButton} type="button" aria-expanded={group} aria-controls="education-menu" data-here={here} onClick={() => setGroup(!group)}>
                    {item.name}
                  </button>
                  <ul id="education-menu" data-open={group}>
                    {item.children.map((c) => (
                      <li key={c.href}><Link href={c.href} aria-current={path === c.href ? "page" : undefined} onClick={close}>{c.name}</Link></li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.name}><Link href={item.href} aria-current={here ? "page" : undefined} onClick={close}>{item.name}</Link></li>
              );
            })}
            <li><Link href="/my-account/" aria-current={path === "/my-account/" ? "page" : undefined} onClick={close}>Student login</Link></li>
            <li><Link href="/ar/" lang="ar" onClick={close}>العربية</Link></li>
          </ul>
        </nav>
        <Link href="/contact-us/" className="button small" onClick={close}>Enquire</Link>
        <button ref={menuButton} type="button" className="menu-button" aria-expanded={menu} aria-controls="main-menu" onClick={() => setMenu(!menu)}>
          {menu ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
