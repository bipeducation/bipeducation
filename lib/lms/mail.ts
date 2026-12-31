import "server-only";
import nodemailer from "nodemailer";
import { contact } from "@/lib/site";

const development = process.env.NODE_ENV !== "production";

/** During development, emails are printed in the terminal instead of sent. */
export const mailOn = () => Boolean(process.env.SMTP_URL) || development;

export async function sendMail(to: string, subject: string, text: string) {
  const message = { from: process.env.MAIL_FROM ?? `BIPE <${contact.email}>`, to, subject, text: `${text}\n\nBIPE\n${contact.email}` };
  if (process.env.SMTP_URL) await nodemailer.createTransport(process.env.SMTP_URL).sendMail(message);
  else if (development) console.log(`\nEmail to ${to}: ${subject}\n${message.text}\n`);
}
