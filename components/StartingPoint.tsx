"use client";

import Link from "next/link";
import { useState } from "react";
import { programmes, starting } from "@/lib/site";

export default function StartingPoint() {
  const [id, setId] = useState(starting[0].id);
  const current = starting.find((s) => s.id === id)!;

  return (
    <div className="start">
      <fieldset>
        <legend>What do you have now?</legend>
        {starting.map((s) => (
          <label key={s.id}>
            <input type="radio" name="starting-point" value={s.id} checked={s.id === id} onChange={() => setId(s.id)} />
            <span>{s.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="answer" aria-live="polite">
        <h3>{current.title}</h3>
        <p>{current.text}</p>
        <ul>
          {current.routes.map((r) => {
            const p = programmes.find((x) => x.id === r)!;
            return <li key={r}><Link href={p.href}>{p.name}</Link></li>;
          })}
        </ul>
        <a href="#enquire" className="button">Ask us to check my eligibility</a>
      </div>
    </div>
  );
}
