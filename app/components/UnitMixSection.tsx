import Link from "next/link";
import { Eyebrow } from "./ui";

// Phase 1 unit mix from the developer brief (1,081 homes).
const mix = [
  { home: "3-bed townhouse", n: 634 },
  { home: "4-bed townhouse", n: 312 },
  { home: "4-bed twin villa", n: 96 },
  { home: "3-bed standalone villa", n: 18 },
  { home: "4-bed standalone villa", n: 21 },
];
const TOTAL = mix.reduce((s, x) => s + x.n, 0);

export default function UnitMixSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>Phase one at a glance</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
          {TOTAL.toLocaleString("en-US")} homes, mostly townhouses
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          Phase one is a family-scale community: {Math.round(((634 + 312) / TOTAL) * 100)}% townhouses, with a smaller
          number of twin and standalone villas. The villas are scarce, with only 39 standalone villas in the first
          phase.
        </p>
        <ul className="mt-10 space-y-4">
          {mix.map((x) => {
            const pct = (x.n / TOTAL) * 100;
            return (
              <li key={x.home}>
                <div className="flex justify-between text-sm text-ink">
                  <span>{x.home}</span>
                  <span>
                    {x.n} homes · {pct.toFixed(1)}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line-light">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${Math.max(pct, 1.5)}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-sm text-ink-soft">
          Next: <Link href="/prices" className="text-gold-deep underline">prices and payment plan</Link> ·{" "}
          <Link href="/homes" className="text-gold-deep underline">home types</Link> ·{" "}
          <Link href="/location" className="text-gold-deep underline">location and drive times</Link> ·{" "}
          <Link href="/blog/what-is-a-vitality-community" className="text-gold-deep underline">
            what a vitality community is
          </Link>
        </p>
      </div>
    </section>
  );
}
