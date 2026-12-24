"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { BookButton } from "@/components/ui/book-button";
import { Menu } from "./menu";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="flex h-19.5 items-center justify-between gap-6.5 bg-pink px-gutter">
      <Link href="/" className="min-w-0 py-2.5">
        <Wordmark />
        <span className="sr-only">, home</span>
      </Link>
      <nav
        aria-label="Main"
        className="nav flex shrink-0 items-center gap-[clamp(16px,2.2vw,38px)] max-nav:hidden"
      >
        {site.nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={pathname === l.href ? "page" : undefined}
            className="nav-link"
          >
            {l.label}
          </Link>
        ))}
        <BookButton className="btn-small w-49" />
      </nav>
      <Menu />
    </header>
  );
}
