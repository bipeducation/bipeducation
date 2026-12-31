"use client";

import Link from "next/link";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <section className="wrap portal narrow">
      <h1>Something went wrong</h1>
      <p className="lead">This page couldn’t be shown. Please try again in a moment. If it keeps happening, contact us.</p>
      <div className="actions">
        <button className="button" onClick={() => retry()}>Try again</button>
        <Link href="/contact-us/" className="button outline">Contact BIPE</Link>
      </div>
    </section>
  );
}
