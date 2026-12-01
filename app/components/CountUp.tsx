"use client";

import { useEffect, useRef, useState } from "react";

// Counts a leading number up from 0 when it scrolls into view ("1,081" -> 1,081,
// "4M sqm" -> 4M sqm). Renders the final text first, so no-JS and reduced-motion
// visitors always see the real value.
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const m = value.match(/^(\d[\d,]*)(.*)$/);
  const target = m ? Number(m[1].replace(/,/g, "")) : 0;
  const suffix = m ? m[2] : "";
  const withCommas = !!m && m[1].includes(",");
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setN(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!m) return <>{value}</>;
  const shown = n === null ? m[1] : withCommas ? n.toLocaleString("en-US") : String(n);
  return <span ref={ref}>{shown}{suffix}</span>;
}
