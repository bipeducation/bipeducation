import Link from "next/link";
import { PasswordForm } from "@/components/lms/Forms";
import NotOpen from "@/components/lms/NotOpen";
import { linkOwner } from "@/lib/lms/auth";
import { lmsOn } from "@/lib/lms/db";

// The address of this page holds a private link, so it is never passed on to other websites.
export const metadata = { title: "Choose your password | BIPE", robots: { index: false }, referrer: "no-referrer" as const };

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  if (!lmsOn()) return <NotOpen />;
  const owner = typeof token === "string" ? await linkOwner(token) : undefined;
  return (
    <section className="wrap portal narrow">
      <h1>Choose your password</h1>
      {owner ? (
        <><p>For {owner.email}</p><PasswordForm token={token as string} email={owner.email} /></>
      ) : (
        <><p>This link has expired or was already used.</p><p><Link href="/forgot-password/" className="button">Send a new link</Link></p></>
      )}
    </section>
  );
}
