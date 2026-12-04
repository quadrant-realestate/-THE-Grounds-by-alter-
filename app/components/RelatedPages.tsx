import Link from "next/link";
import { Eyebrow } from "./ui";

// Contextual internal links, shown near the bottom of the core pages so every
// topic page is reachable from several places with descriptive anchor text.
const LINKS = [
  { href: "/prices", t: "Prices and payment plan", d: "Starting prices by home type and the 60/40 plan." },
  { href: "/homes", t: "Townhouses and villas", d: "Every home type, with private gardens." },
  { href: "/townhouses-dubai-silicon-oasis", t: "Townhouses in Dubai Silicon Oasis", d: "3 and 4-bedroom townhouses." },
  { href: "/villas-dubai-silicon-oasis", t: "Villas in Dubai Silicon Oasis", d: "Twin and standalone villas." },
  { href: "/location", t: "Location", d: "Drive times to Academic City, DXB and Dubai Outlet Mall." },
  { href: "/dubai-silicon-oasis", t: "Dubai Silicon Oasis area guide", d: "Schools, healthcare, retail and transport." },
  { href: "/dubai-metro-blue-line-silicon-oasis", t: "Blue Line Metro", d: "The planned metro route near the community." },
  { href: "/master-plan", t: "Master plan", d: "1,081 first-phase homes in a 4 million sqm community." },
  { href: "/amenities", t: "Amenities", d: "Pools, parks, trails and wellness." },
  { href: "/why", t: "Why buy here", d: "A calmer, greener way to live in Dubai." },
  { href: "/new-townhouse-launches-dubai-2026", t: "New townhouse launch", d: "Booking payment and launch details." },
  { href: "/faq", t: "FAQ", d: "Price, payment plan, handover, mortgages and the Golden Visa." },
] as const;

export default function RelatedPages({ current }: { current?: string }) {
  // Start after the current page and wrap around, so each page links to a
  // different set and every topic page collects links from several pages.
  const at = LINKS.findIndex((l) => l.href === current);
  const items = Array.from({ length: 6 }, (_, i) => LINKS[(at + 1 + i) % LINKS.length]);
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Eyebrow>Keep exploring</Eyebrow>
        <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="font-display text-lg text-ink hover:text-gold-deep">
                {l.t}
              </Link>
              <p className="mt-1 text-sm text-ink-soft">{l.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
