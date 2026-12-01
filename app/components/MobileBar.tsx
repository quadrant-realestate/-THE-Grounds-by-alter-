"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PHONE } from "../lib/site";

// Sticky Call + Register bar for phones and tablets, shown once the visitor scrolls past the top.
export default function MobileBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/register") return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line-light/70 bg-cream/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="mx-auto flex max-w-md gap-3">
        <a
          href={`tel:${PHONE.tel}`}
          tabIndex={show ? 0 : -1}
          className="flex flex-1 items-center justify-center rounded-full border border-line-light py-3 text-sm font-semibold text-ink"
        >
          Call
        </a>
        <Link
          href="/register"
          tabIndex={show ? 0 : -1}
          className="flex flex-[2] items-center justify-center rounded-full bg-gold py-3 text-sm font-semibold text-green"
        >
          Register Interest
        </Link>
      </div>
    </div>
  );
}
