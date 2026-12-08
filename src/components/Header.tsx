"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/membership", label: "Membership" },
  { href: "/schedule", label: "Schedule" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link href="/" className="flex items-center gap-3.5" onClick={() => setOpen(false)}>
          <img
            src="/logo.png"
            alt="ZONE ONE Your Perfect Gym Logo"
            className="h-11 w-11 rounded-md border border-[#EE1C25]/70 bg-black object-contain"
          />
          <div>
            <span className="font-display block text-lg font-extrabold tracking-tight text-[#f4f3ef]">
              ZONE ONE
            </span>
            <span className="font-mono-tech block text-[10px] tracking-[0.18em] text-[#a1a1aa] uppercase">
              Bhangagarh · Guwahati
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono-tech text-xs tracking-[0.14em] text-[#a1a1aa] uppercase transition-colors hover:text-[#f4f3ef]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="font-mono-tech inline-flex items-center justify-center rounded-sm bg-[#DC2626] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition hover:bg-[#B91C1C]"
          >
            Book a Trial
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="font-mono-tech cursor-pointer border border-white/15 px-3 py-2 text-xs tracking-widest text-[#f4f3ef] uppercase md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#09090b] px-5 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-bold tracking-tight text-[#f4f3ef] uppercase"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="font-mono-tech mt-2 inline-flex w-full items-center justify-center bg-[#DC2626] py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase"
            >
              Book a Trial
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
