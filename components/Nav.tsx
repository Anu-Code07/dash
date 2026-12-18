"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icons";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Dash home">
      <span className="bolt">
        <Icon name="bolt" size={26} />
      </span>
      <span className="display">DASH</span>
    </Link>
  );
}

export function Nav({ myApps, newApplicants }: { myApps: number; newApplicants: number }) {
  const path = usePathname();
  const cur = (p: string) => (path === p || (p !== "/" && path.startsWith(p)) ? "page" : undefined);
  return (
    <header className="nav">
      <Logo />
      <nav className="navlinks" aria-label="Main">
        <Link href="/jobs" aria-current={cur("/jobs")}>
          <Icon name="search" size={16} /> Find work
        </Link>
        <Link href="/squad" aria-current={cur("/squad")} className="nav-genz">
          <Icon name="spark" size={16} /> Gen Z
        </Link>
        <Link href="/employer" aria-current={cur("/employer")}>
          <Icon name="bag" size={16} /> Hire
          {newApplicants > 0 && <span className="badge" aria-label={`${newApplicants} new applicants`}>{newApplicants}</span>}
        </Link>
        <Link href="/me" aria-current={cur("/me")}>
          <Icon name="user" size={16} /> Me
          {myApps > 0 && <span className="badge lime" aria-label={`${myApps} applications`}>{myApps}</span>}
        </Link>
      </nav>
    </header>
  );
}
