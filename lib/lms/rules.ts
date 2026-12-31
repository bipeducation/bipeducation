// Small rules with no database or framework behind them, tested in tests/rules.test.ts.

/** Turns a YouTube or Vimeo link into its player address. Anything else is refused. */
export function videoEmbed(link: string): string | null {
  let url: URL;
  try {
    url = new URL(link.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  const host = url.hostname.replace(/^(www|m)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);
  if (["youtube.com", "youtube-nocookie.com", "youtu.be"].includes(host)) {
    const id = host === "youtu.be" ? parts[0] : ["embed", "live", "shorts"].includes(parts[0]) ? parts[1] : url.searchParams.get("v");
    return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const at = parts.findIndex((p) => /^\d+$/.test(p));
    if (at < 0) return null;
    // Unlisted Vimeo videos carry a second code, in the path or as ?h=
    const code = url.searchParams.get("h") ?? parts[at + 1];
    return `https://player.vimeo.com/video/${parts[at]}?dnt=1${code && /^\w+$/.test(code) ? `&h=${code}` : ""}`;
  }
  return null;
}

/** Whole-number percentage of right answers. An unanswered question counts as wrong. */
export function grade(correct: number[], given: (number | null)[]) {
  const right = correct.map((c, i) => given[i] === c);
  return { right, score: correct.length ? Math.round((right.filter(Boolean).length / correct.length) * 100) : 0 };
}

/** Only paths on this website, so a login link can never send someone elsewhere. */
export function safeNext(next: unknown, fallback = "/my-account/"): string {
  return typeof next === "string" && /^\/(?![/\\])[\w\-/?=&%.#]*$/.test(next) ? next : fallback;
}

/** "49", "£49.50" and "1,200" become pence. Empty means no price, undefined means it can't be read. */
export function toPence(text: string): number | null | undefined {
  const t = text.replace(/[£,\s]/g, "");
  if (!t) return null;
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(t)) return undefined;
  const pence = Math.round(Number(t) * 100);
  return pence >= 30 ? pence : undefined; // card payments start at 30p
}

export const pounds = (pence: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: pence % 100 ? 2 : 0 }).format(pence / 100);

export const slugify = (title: string) =>
  title.normalize("NFKD").toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 80) || "course";

export const cleanEmail = (value: unknown) => {
  const e = String(value ?? "").trim().toLowerCase();
  return e.length <= 190 && /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(e) ? e : null;
};

export const duration = (minutes: number) =>
  minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} hr${minutes % 60 ? ` ${minutes % 60} min` : ""}`;
