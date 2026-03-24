"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function navItemClass(active: boolean) {
  return active
    ? "relative inline-flex items-center justify-center font-semibold text-ink after:absolute after:bottom-[-10px] after:left-0 after:h-[2px] after:w-full after:bg-ink after:opacity-60"
    : "font-medium text-muted";
}

export default function TopNav() {
  const pathname = usePathname();
  const studioActive = pathname === "/";
  const historyActive = pathname.startsWith("/history");

  return (
    <nav className="absolute left-1/2 flex -translate-x-1/2 items-center gap-8 rounded-xl bg-white/70 px-4 py-2 text-sm shadow-sm backdrop-blur">
      <Link href="/" className={navItemClass(studioActive)}>
        Studio
      </Link>
      <Link href="/history" className={navItemClass(historyActive)}>
        History
      </Link>
    </nav>
  );
}

