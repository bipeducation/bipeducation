import { Fragment, type ReactNode } from "react";

/** Web addresses become links. */
const linked = (text: string): ReactNode =>
  text.split(/(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)])/).map((part, i) => (i % 2 ? <a key={i} href={part} rel="noopener noreferrer" target="_blank">{part}</a> : <Fragment key={i}>{part}</Fragment>));

/** Shows text typed in the admin area: "## " starts a heading, "- " a bullet, anything else a paragraph. */
export default function Text({ children }: { children: string }) {
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (bullets.length) blocks.push(<ul key={blocks.length} className="ticks">{bullets.map((b, i) => <li key={i}>{linked(b)}</li>)}</ul>);
    bullets = [];
  };
  for (const line of children.split("\n").map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith("- ")) {
      bullets.push(line.slice(2));
      continue;
    }
    flush();
    blocks.push(line.startsWith("## ") ? <h2 key={blocks.length}>{line.slice(3)}</h2> : <p key={blocks.length}>{linked(line)}</p>);
  }
  flush();
  return <div className="lesson-text">{blocks}</div>;
}
