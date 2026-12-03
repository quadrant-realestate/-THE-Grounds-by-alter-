import Link from "next/link";
import { Eyebrow } from "./ui";

// Source: developer brief (phase 1 community facilities).
const facts = [
  { n: "18 km", l: "walking trails" },
  { n: "12 km", l: "cycling tracks" },
  { n: "2", l: "schools" },
  { n: "2", l: "clubhouses" },
  { n: "60+", l: "retail and F&B outlets" },
  { n: "1", l: "hospital" },
];

const groups = [
  {
    t: "Move and train",
    d: "Gym, spinning studio, swimming pools, climbing walls and skate parks, plus the trail and cycling network, so exercise happens on your doorstep.",
  },
  {
    t: "Gather and unwind",
    d: "Two clubhouses, landscaped parks and a central green park give neighbours places to meet, with private gardens at home.",
  },
  {
    t: "Everyday needs",
    d: "A hospital, two schools and over 60 shops, cafes and restaurants are planned inside the community, so daily errands stay short.",
  },
];

export default function CommunityFactsSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>By the numbers</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
          What is inside The Grounds
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          The Grounds is planned as Dubai&apos;s first vitality community in Dubai Silicon Oasis: a place designed around
          movement, nature and everyday convenience. These are the facilities planned for the first phase of 1,081 homes.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {facts.map((f) => (
            <div key={f.l} className="rounded-2xl border border-line-light bg-cream-2 p-5 text-center">
              <dt className="sr-only">{f.l}</dt>
              <dd className="font-display text-3xl text-gold-deep">{f.n}</dd>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">{f.l}</p>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {groups.map((g) => (
            <div key={g.t} className="rounded-2xl border border-line-light bg-cream-2 p-6">
              <h3 className="font-display text-lg text-ink">{g.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{g.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-ink-soft">
          Continue:{" "}
          <Link href="/master-plan" className="text-gold-deep underline">master plan</Link> ·{" "}
          <Link href="/homes" className="text-gold-deep underline">homes</Link> ·{" "}
          <Link href="/prices" className="text-gold-deep underline">prices and payment plan</Link> ·{" "}
          <Link href="/blog/what-is-a-vitality-community" className="text-gold-deep underline">
            what is a vitality community
          </Link>
        </p>
      </div>
    </section>
  );
}
