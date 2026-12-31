import { Fragment, type ReactNode } from "react";
import type { FileInfo } from "@/lib/lms/courses";

/** Web addresses become links, and **text** becomes bold. */
const inline = (text: string): ReactNode =>
  text.split(/(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)]|\*\*[^*]+\*\*)/).map((part, i) =>
    i % 2 === 0 ? <Fragment key={i}>{part}</Fragment>
    : part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong>
    : <a key={i} href={part} rel="noopener noreferrer" target="_blank">{part}</a>);

const PICTURE = /^!\[([^\]]*)\]\(([^)]+)\)$/;

/** Pictures the text shows itself, so they aren't also listed as handouts. */
export const picturesIn = (text: string) => text.split("\n").map((l) => l.trim().match(PICTURE)?.[2]).filter(Boolean);

/**
 * Shows text typed in the admin area, one block per line: "## " and "### " start headings, "- " a bullet,
 * "1. " a numbered point, "| a | b |" a table row (the first row is the heading), and
 * ![description](file name) a picture uploaded to the same lesson.
 */
export default function Text({ children, files = [] }: { children: string; files?: FileInfo[] }) {
  const blocks: ReactNode[] = [];
  const lines = children.split("\n").map((l) => l.trim()).filter(Boolean);
  // Takes the run of neighbouring lines that belong to the same list or table.
  const take = (from: number, test: RegExp) => {
    let to = from;
    while (to < lines.length && test.test(lines[to])) to++;
    return lines.slice(from, to);
  };
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    const picture = line.match(PICTURE);
    const file = picture && files.find((f) => f.name === picture[2]);
    if (line.startsWith("- ")) {
      const run = take(i, /^- /);
      blocks.push(<ul key={i} className="ticks">{run.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>);
      i += run.length;
    } else if (/^\d+\. /.test(line)) {
      const run = take(i, /^\d+\. /);
      blocks.push(<ol key={i} className="numbered" start={parseInt(line)}>{run.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>);
      i += run.length;
    } else if (/^\|.+\|$/.test(line)) {
      const [head, ...rest] = take(i, /^\|.+\|$/).map((l) => l.slice(1, -1).split("|").map((c) => c.trim()));
      blocks.push(
        <div key={i} className="text-table"><table className="roles">
          <thead><tr>{head.map((c, j) => <th key={j} scope="col">{c}</th>)}</tr></thead>
          <tbody>{rest.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{inline(c)}</td>)}</tr>)}</tbody>
        </table></div>);
      i += rest.length + 1;
    } else {
      if (picture) {
        // eslint-disable-next-line @next/next/no-img-element -- private file, only served to enrolled students
        if (file) blocks.push(<img key={i} src={`/learn/files/${file.id}/?view=1`} alt={picture[1]} />);
      } else if (line.startsWith("### ")) blocks.push(<h3 key={i}>{line.slice(4)}</h3>);
      else if (line.startsWith("## ")) blocks.push(<h2 key={i}>{line.slice(3)}</h2>);
      else blocks.push(<p key={i}>{inline(line)}</p>);
      i++;
    }
  }
  return <div className="lesson-text">{blocks}</div>;
}
