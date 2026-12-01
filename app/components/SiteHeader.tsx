"use client";

import Link from "next/link";
import { useState } from "react";
import { BLOGS_LIVE } from "../lib/site";

const nav = [
  { href: "/master-plan", label: "Master Plan" },
  { href: "/homes", label: "Homes" },
  { href: "/prices", label: "Prices" },
  { href: "/location", label: "Location" },
  { href: "/aldar", label: "Aldar" },
  ...(BLOGS_LIVE ? [{ href: "/blog", label: "Blogs" }] : []),
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line-light/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="flex flex-col leading-none">
          <span className="font-display text-xl font-semibold tracking-wide text-ink sm:text-[1.6rem]">
            The Grounds
          </span>
        </Link>

        {/* Desktop / tablet nav */}
        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/register"
            onClick={() => setOpen(false)}
            className="rounded-full bg-gold px-5 py-2 text-xs font-semibold text-green transition-colors hover:bg-gold-deep sm:text-sm"
          >
            Register Interest
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-line-light/50 md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <nav className="menu-in border-t border-line-light/70 bg-cream/95 backdrop-blur-md md:hidden">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line-light/50 py-3.5 text-ink-soft transition-colors last:border-0 hover:text-ink"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
