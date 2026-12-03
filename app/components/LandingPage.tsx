import Link from "next/link";
import PageHero from "./PageHero";
import { Eyebrow, RegisterCta } from "./ui";
import { LANDINGS, type Landing } from "../lib/landing";
import { SITE_URL } from "../lib/site";
import PriceBreakdownSection from "./PriceBreakdownSection";

const PRICE_TYPE: Record<string, "townhouse" | "villa"> = {
  "/villas-dubai-silicon-oasis": "villa",
  "/off-plan-villas-dubai": "villa",
  "/townhouses-dubai-silicon-oasis": "townhouse",
  "/off-plan-townhouses-dubai": "townhouse",
  "/new-townhouse-launches-dubai-2026": "townhouse",
};

export default function LandingPage({ page }: { page: Landing }) {
  const url = `${SITE_URL}${page.path}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    },
  ];
  const others = LANDINGS.filter((l) => l.path !== page.path);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero img={page.hero} eyebrow={page.eyebrow} title={page.h1} subtitle={page.subtitle} />

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>The Grounds</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-4xl">
              {page.h1}
            </h2>
            {page.intro.map((p) => (
              <p key={p} className="mt-5 leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </div>
          <dl className="divide-y divide-line-light rounded-2xl border border-line-light bg-cream-2 px-6">
            {page.facts.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="eyebrow text-[10px] text-gold-deep">{k}</dt>
                <dd className="text-sm text-ink sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {PRICE_TYPE[page.path] && <PriceBreakdownSection only={PRICE_TYPE[page.path]} />}

      <section className="bg-green text-green-soft">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Eyebrow tone="dark">Why here</Eyebrow>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {page.highlights.map((h) => (
              <div key={h.t} className="rounded-2xl border border-line-dark bg-green-2 p-7">
                <h3 className="font-display text-lg text-gold-soft">{h.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-green-soft/80">{h.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
          <Eyebrow>Questions</Eyebrow>
          <div className="mt-8 divide-y divide-line-light border-y border-line-light">
            {page.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="font-display text-lg text-ink">{f.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-ink-soft">
            Explore more:{" "}
            <Link href="/homes" className="text-gold-deep underline">The homes</Link>
            {others.map((o) => (
              <span key={o.path}>
                {" · "}
                <Link href={o.path} className="text-gold-deep underline">{o.metaTitle}</Link>
              </span>
            ))}
            {" · "}
            <Link href="/faq" className="text-gold-deep underline">FAQ</Link>
          </p>
        </div>
      </section>

      <RegisterCta />
    </>
  );
}
