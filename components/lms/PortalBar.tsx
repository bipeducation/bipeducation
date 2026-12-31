import Link from "next/link";
import { logOut } from "@/lib/lms/actions/account";
import type { User } from "@/lib/lms/auth";

export default function PortalBar({ user }: { user: User }) {
  return (
    <div className="portal-bar">
      <div className="wrap">
        <nav aria-label="Student area">
          <Link href="/my-account/">My courses</Link>
          {user.role === "admin" && <><Link href="/admin/">Manage courses</Link><Link href="/admin/students/">Students</Link></>}
        </nav>
        <span>{user.name}</span>
        <form action={logOut}><button>Log out</button></form>
      </div>
    </div>
  );
}
