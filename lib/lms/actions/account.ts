"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { endSession, forgetAttempts, linkOwner, passwordLink, setPassword, startSession, tooMany, visitorAddress } from "../auth";
import { row, run } from "../db";
import { mailOn, sendMail } from "../mail";
import { checkPassword, hashPassword } from "../password";
import { cleanEmail, safeNext } from "../rules";

export type FormState = { error?: string; ok?: string; email?: string } | null;

const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

export async function logIn(_: FormState, form: FormData): Promise<FormState> {
  const typed = text(form, "email").slice(0, 190);
  const email = cleanEmail(typed);
  const password = String(form.get("password") ?? "").slice(0, 200);
  if (!email || !password) return { error: "Enter your email address and password.", email: typed };

  const ip = `login-ip:${await visitorAddress()}`;
  if ((await tooMany(`login:${email}`, 10, 15)) || (await tooMany(ip, 60, 15)))
    return { error: "Too many attempts. Wait 15 minutes, or reset your password.", email: typed };

  const user = await row<{ id: number; password: string | null }>("SELECT id, password FROM users WHERE email = ?", [email]);
  if (!(await checkPassword(password, user?.password)) || !user) return { error: "That email address and password don’t match.", email: typed };

  await forgetAttempts(`login:${email}`);
  await startSession(user.id);
  redirect(safeNext(form.get("next")));
}

export async function logOut() {
  await endSession();
  redirect("/login/");
}

/** Sign-up and "forgot password" both end in an emailed link, which also proves the address is theirs. */
export async function requestLink(_: FormState, form: FormData): Promise<FormState> {
  const signingUp = form.has("name");
  const name = text(form, "name").replace(/\s+/g, " ").slice(0, 80);
  const typed = text(form, "email").slice(0, 190);
  const email = cleanEmail(typed);
  if (signingUp && !name) return { error: "Enter your name.", email: typed };
  if (!email) return { error: "Enter a valid email address.", email: typed };
  if (!mailOn()) return { error: "Emails aren’t set up yet. Please contact us instead.", email: typed };
  if ((await tooMany(`link:${email}`, 4, 60)) || (await tooMany(`link-ip:${await visitorAddress()}`, 40, 60)))
    return { error: "Too many requests. Please try again in an hour.", email: typed };

  // The reply is the same whether or not the address has an account.
  after(async () => {
    try {
      if (signingUp) await run("INSERT IGNORE INTO users (name, email) VALUES (?, ?)", [name, email]);
      const user = await row<{ id: number }>("SELECT id FROM users WHERE email = ?", [email]);
      if (!user) return;
      const link = await passwordLink(user.id, 2);
      await sendMail(email, "Choose your BIPE password", `Open this link to choose a password for your BIPE student account:\n${link}\n\nIt works once, for two hours. If you didn’t ask for it, ignore this email.`);
    } catch (e) {
      console.error("Could not send a password link", e);
    }
  });
  return { ok: `If ${email} can be used, we’ve sent it a link. Open it within two hours to choose your password. Check your junk folder if it doesn’t arrive.` };
}

export async function choosePassword(_: FormState, form: FormData): Promise<FormState> {
  const password = String(form.get("password") ?? "");
  const owner = await linkOwner(text(form, "token"));
  if (!owner) return { error: "This link has expired or was already used. Ask for a new one from the login page." };
  if (password.length < 10) return { error: "Use at least 10 characters." };
  if (password.length > 200) return { error: "Use 200 characters or fewer." };
  await setPassword(owner.id, await hashPassword(password));
  await startSession(owner.id);
  redirect("/my-account/");
}
