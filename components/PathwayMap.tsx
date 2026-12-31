"use client";

import Link from "next/link";
import { useState } from "react";
import { masters, programmes, services } from "@/lib/site";

const branches = {
  education: programmes.map((p) => ({
    href: p.href,
    label: p.id === "teacher-training" ? p.name : `Flexible ${p.name}`,
  })),
  consultancy: services.map((s) => ({ href: `/corporate-training/#${s.id}`, label: s.name })),
};
type Branch = keyof typeof branches;

// The 2-4-4 circles: two branches, four areas in each, four Master's programmes.
export default function PathwayMap() {
  const [branch, setBranch] = useState<Branch>("education");

  return (
    <div className="wrap map" data-branch={branch}>
      <div className="map-top" role="group" aria-label="Choose an area">
        {(["education", "consultancy"] as const).map((b) => (
          <button key={b} type="button" className="circle" aria-pressed={branch === b} onClick={() => setBranch(b)}>
            {b === "education" ? "Education" : "Consultancy"}
          </button>
        ))}
      </div>
      <ul className="map-row" key={branch} aria-label={branch === "education" ? "Education programmes" : "Consultancy services"}>
        {branches[branch].map((item) => (
          <li key={item.href}><Link href={item.href} className="circle">{item.label}</Link></li>
        ))}
      </ul>
      {branch === "education" && (
        <div className="map-masters">
          <h2>Four European Master’s programmes</h2>
          <ol>
            {masters.map((m, i) => (
              <li key={m.id}>
                <Link href={`/european-masters-programmes/#${m.id}`}><span className="dot" aria-hidden="true">{i + 1}</span>{m.name}</Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
