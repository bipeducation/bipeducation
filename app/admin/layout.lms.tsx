import type { ReactNode } from "react";
import PortalBar from "@/components/lms/PortalBar";
import { requireAdmin } from "@/lib/lms/auth";

export const metadata = { title: "Manage courses | BIPE", robots: { index: false } };

// Each page checks again, because a layout alone doesn't protect the pages inside it.
export default async function Layout({ children }: { children: ReactNode }) {
  return <><PortalBar user={await requireAdmin()} /><div className="wrap portal admin">{children}</div></>;
}
