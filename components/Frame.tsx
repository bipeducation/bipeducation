"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The English header and footer. Arabic pages bring their own from app/ar/layout.tsx. */
export default function Frame({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  if (/^\/ar(\/|$)/.test(usePathname())) return children;
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      {header}
      <main id="main">{children}</main>
      {footer}
    </>
  );
}
