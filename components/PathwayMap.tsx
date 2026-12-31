"use client";

import Link from "next/link";
import { useState } from "react";
import { masters, programmes, services } from "@/lib/site";

type Item = { href: string; label: string; note: string };

const branches: Record<"education" | "consultancy", Item[]> = {
  education: programmes.map((p) => ({
    href: p.href,
    label: p.id === "teacher-training" ? p.name : `Flexible ${p.name}`,
    note: `${p.level}, ${p.credits}. ${p.study}.`,
  })),
  consultancy: services.map((s) => ({ href: `/corporate-training/#${s.id}`, label: s.name, note: `${s.topics.slice(0, 3).join(", ")}.` })),
};
const hint = {
  education: "Four programme areas, with four European Master’s routes. Choose a circle to open its page.",
  consultancy: "Four services for organisations. Choose a circle to read more.",
};

// The 2-4-4 circles: two divisions, four areas in each, four Master's programmes.
export default function PathwayMap() {
  const [branch, setBranch] = useState<keyof typeof branches>("education");
  const [note, setNote] = useState<string | null>(null);
  // The line under the map describes the circle being pointed at. Screen readers
  // get the same text as part of each link.
  const describe = (text: string) => ({
    onPointerEnter: () => setNote(text),
    onPointerLeave: () => setNote(null),
    onFocus: () => setNote(text),
    onBlur: () => setNote(null),
  });

  return (
    <div className="map" data-branch={branch}>
      <div className="map-top" role="group" aria-label="Choose a division">
        {(["education", "consultancy"] as const).map((b) => (
          <button key={b} type="button" className="circle" aria-pressed={branch === b} onClick={() => setBranch(b)}>
            {b === "education" ? "Education" : "Consultancy"}
          </button>
        ))}
      </div>
      <ul className="map-row" key={branch} aria-label={branch === "education" ? "Education programmes" : "Consultancy services"}>
        {branches[branch].map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="circle" {...describe(`${item.label}: ${item.note}`)}>
              <span>{item.label}<span className="visually-hidden">. {item.note}</span></span>
            </Link>
          </li>
        ))}
      </ul>
      {branch === "education" && (
        <div className="map-masters">
          <h3>Four European Master’s programmes</h3>
          <ol>
            {masters.map((m, i) => (
              <li key={m.id}>
                <Link href={`/european-masters-programmes/#${m.id}`} {...describe(`${m.award}: 90 ECTS, ${m.duration}.`)}>
                  <span className="dot" aria-hidden="true">{i + 1}</span>{m.name}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
      <p className="map-note" aria-hidden="true">{note ?? hint[branch]}</p>
    </div>
  );
}
