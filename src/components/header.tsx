"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DecryptedText } from "./decrypted-text";
import { SoundToggle } from "./sound-toggle";
import { ThemeToggle } from "./theme-toggle";
import { navItems, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  };

  const nav = (
    <>
      {navItems.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href + item.label}
            href={item.href}
            data-sfx="tap"
            data-sfx-hover="tick"
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap transition-colors hover:text-brand ${
              active ? "text-brand" : "text-muted-foreground"
            }`}
          >
            [ <DecryptedText text={item.label} animateOn="hover" duration={420} /> ]
          </Link>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="page-wrap flex items-center justify-between gap-4 py-3">
        <Link
          href="/"
          data-sfx="tap"
          className="glitch font-space text-base font-bold tracking-tight sm:text-lg"
        >
          [ {site.name} ]<span className="cursor-block" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Main" className="hidden items-center gap-5 text-xs md:flex">
            {nav}
          </nav>
          <div className="flex items-center gap-1">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
      <nav
        aria-label="Main"
        className="page-wrap flex flex-wrap gap-x-4 gap-y-1 pb-2.5 text-xs md:hidden"
      >
        {nav}
      </nav>
    </header>
  );
}
