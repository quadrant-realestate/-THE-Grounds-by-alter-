import { Eyebrow } from "./ui";

const brief: [string, string][] = [
  ["Location", "Dubai Silicon Oasis"],
  ["Community", "Dubai's First Vitality Community"],
  ["Developer", "Aldar, with Dubai Holding"],
  ["Homes", "1,081 in phase 1 (4M sqm master plan)"],
  ["Home types", "Townhouses · Twin villas · Standalone villas"],
  ["Bedrooms", "3 & 4 bedrooms"],
  ["Setting", "Gated, around green open spaces"],
  ["Connectivity", "Near the Dubai Metro Blue Line"],
  ["Expected launch", "First week of December"],
  ["Handover", "Expected Q2 2030"],
  ["Starting price", "From AED 2.65M"],
  ["Payment plan", "60/40 · 5% down payment"],
];

export default function BriefSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>The Grounds in brief</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-4xl">
            A snapshot of the community
          </h2>
          <p className="mt-5 max-w-sm text-ink-soft">
            The essentials at a glance. Register your interest for the full
            price list, floor plans and launch details.
          </p>
        </div>
        <dl className="divide-y divide-line-light border-y border-line-light">
          {brief.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
              <dt className="text-sm text-ink-soft">{k}</dt>
              <dd className="text-right font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
