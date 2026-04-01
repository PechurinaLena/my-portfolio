"use client";

import { person } from "@/lib/content";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-burgundy text-white">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 md:px-8"
        data-cursor="code"
      >
        <a
          href="#home"
          className="font-mono-ui text-sm font-bold tracking-widest text-white"
          aria-label="Home"
        >
          {person.monogram}
        </a>
        <ul className="flex gap-5 sm:gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono-ui text-[11px] font-normal uppercase tracking-[0.18em] text-white/95 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
