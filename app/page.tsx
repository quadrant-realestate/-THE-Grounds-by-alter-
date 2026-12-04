import Link from "next/link";
import Image from "next/image";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import HomeOverviewSection from "./components/HomeOverviewSection";
import StatementBand from "./components/StatementBand";
import HomeFeature from "./components/HomeFeature";
import HomeGallery from "./components/HomeGallery";
import { Eyebrow } from "./components/ui";
import RelatedPages from "./components/RelatedPages";
import { POSTS } from "./lib/blog";
import { residenceLd } from "./lib/seo";
import { BLOGS_LIVE } from "./lib/site";

const explore = [
  { href: "/prices", img: "prices-hero", t: "Prices", d: "Starting prices and the 60/40 payment plan." },
  { href: "/master-plan", img: "master-plan-hero", t: "Master Plan", d: "1,081 homes in a 4 million sqm community." },
  { href: "/why", img: "garden", t: "Why The Grounds", d: "A calmer, greener way to live in Dubai." },
  { href: "/homes", img: "villa-living", t: "The Homes", d: "Townhouses, twin & standalone villas." },
  { href: "/amenities", img: "dining", t: "Amenities", d: "Everything your family needs, close by." },
  { href: "/location", img: "metro", t: "Location", d: "Dubai Silicon Oasis, minutes from it all." },
] as const;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(residenceLd) }} />
      <Hero />
      <TrustStrip />
      <HomeOverviewSection />

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Eyebrow>Explore</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
            Discover The Grounds
          </h2>
          <div data-rvl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {explore.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                className="lift group overflow-hidden rounded-2xl border border-line-light bg-cream-2"
              >
                <div className="relative h-52 w-full overflow-hidden bg-cream-2 sm:h-56">
                  <Image
                    src={`/img/${e.img}.jpg`}
                    alt={`${e.t}: ${e.d}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl text-ink">{e.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{e.d}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold-deep">
                    Explore{" "}
                    <span
                      aria-hidden
                      className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="text-sm font-medium text-gold-deep underline-offset-4 hover:underline"
            >
              Read the FAQ →
            </Link>
          </div>
        </div>
      </section>

      {BLOGS_LIVE && (
      <section className="bg-cream-2">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Eyebrow>Blogs</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
            Guides to living and buying here
          </h2>
          <ul className="mt-8 divide-y divide-line-light border-y border-line-light">
            {POSTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block py-4 font-display text-xl text-ink hover:text-gold-deep">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            <Link href="/blog" className="font-medium text-gold-deep underline-offset-4 hover:underline">
              All blogs →
            </Link>
          </p>
        </div>
      </section>
      )}

      <StatementBand />
      <HomeFeature />
      <HomeGallery />
      <RelatedPages />
    </>
  );
}
