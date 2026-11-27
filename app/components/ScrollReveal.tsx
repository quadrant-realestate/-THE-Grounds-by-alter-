"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades each section up as it scrolls into view, and adds a shadow to the
// header once the page is scrolled. Pure enhancement — with JS off or reduced
// motion on, everything stays fully visible (see globals.css).
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main section:not(#top) > div"),
    );

    let io: IntersectionObserver | undefined;
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      targets.forEach((el) => io!.observe(el));
    }

    const header = document.querySelector("header");
    const onScroll = () =>
      header?.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
