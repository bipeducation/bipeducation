import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { lmsOn, row, run } from "./db";

export type User = { id: number; name: string; email: string; role: "student" | "admin" };

const COOKIE = "bipe_session";
const DAYS = 30;

// Only a fingerprint of each token is stored, so a copy of the database can't be used to log in.
const fingerprint = (token: string) => createHash("sha256").update(token).digest("hex");
const newToken = () => randomBytes(32).toString("base64url");

/** The address used in emails and payment links. Never taken from the request, which can be forged. */
export const siteUrl = () =>
  (process.env.SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://bipeducation.com" : "http://localhost:3000")).replace(/\/$/, "");

export const currentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !lmsOn()) return null;
  return (
    (await row<User>(
      "SELECT u.id, u.name, u.email, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > UTC_TIMESTAMP()",
      [fingerprint(token)],
    )) ?? null
  );
});

export async function requireUser(next: string): Promise<User> {
  return (await currentUser()) ?? redirect(`/login/?next=${encodeURIComponent(next)}`);
}

/** Anyone who isn't an administrator sees "page not found". */
export async function requireAdmin(): Promise<User> {
  const user = await currentUser();
  if (user?.role !== "admin") notFound();
  return user;
}

export async function startSession(userId: number) {
  const token = newToken();
  await run("DELETE FROM sessions WHERE expires_at < UTC_TIMESTAMP()");
  await run(`INSERT INTO sessions VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ${DAYS} DAY)`, [fingerprint(token), userId]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: siteUrl().startsWith("https:"),
    sameSite: "lax",
    path: "/",
    maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await run("DELETE FROM sessions WHERE token = ?", [fingerprint(token)]);
  jar.delete(COOKIE);
}

/** A one-time link for choosing a password. */
export async function passwordLink(userId: number, hours: number) {
  const token = newToken();
  await run("DELETE FROM password_links WHERE expires_at < UTC_TIMESTAMP()");
  await run("INSERT INTO password_links VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ? HOUR)", [fingerprint(token), userId, hours]);
  return `${siteUrl()}/set-password/?token=${token}`;
}

export const linkOwner = (token: string) =>
  row<{ id: number; email: string }>(
    "SELECT u.id, u.email FROM password_links l JOIN users u ON u.id = l.user_id WHERE l.token = ? AND l.expires_at > UTC_TIMESTAMP()",
    [fingerprint(token)],
  );

/** Changes the password, and cancels every other link and login for that account. */
export async function setPassword(userId: number, hash: string) {
  await run("UPDATE users SET password = ? WHERE id = ?", [hash, userId]);
  await run("DELETE FROM password_links WHERE user_id = ?", [userId]);
  await run("DELETE FROM sessions WHERE user_id = ?", [userId]);
}

export async function visitorAddress() {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",").at(-1) ?? h.get("x-real-ip") ?? "unknown").trim().slice(0, 60);
}

/** Records one attempt and says whether there have been too many. */
export async function tooMany(who: string, limit: number, minutes: number) {
  await run("DELETE FROM attempts WHERE at < UTC_TIMESTAMP() - INTERVAL 1 DAY");
  await run("INSERT INTO attempts (who) VALUES (?)", [who]);
  const found = await row<{ n: number }>("SELECT COUNT(*) AS n FROM attempts WHERE who = ? AND at > UTC_TIMESTAMP() - INTERVAL ? MINUTE", [who, minutes]);
  return (found?.n ?? 0) > limit;
}

export const forgetAttempts = (who: string) => run("DELETE FROM attempts WHERE who = ?", [who]);
