import Link from "next/link";
import type { ReactNode } from "react";
import { askAbout } from "@/lib/site";

type Props = {
  title: string;
  lead: string;
  /** Large and small text inside the circle, or any other content for it. */
  badge: ReactNode;
  topic: string;
  facts?: [string, string][];
};

export default function PageHero({ title, lead, badge, topic, facts }: Props) {
  return (
    <>
      <section className="wrap page-hero">
        <div>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <div className="actions">
            <Link href="/contact-us/" className="button">Enquire</Link>
            <a href={askAbout(topic)} className="button outline">Ask on WhatsApp</a>
          </div>
        </div>
        <div className="badge">{badge}</div>
      </section>
      {facts && (
        <dl className="wrap facts">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      )}
    </>
  );
}
