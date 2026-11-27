import { Eyebrow } from "./ui";

const highlights = [
  { k: "1,800", v: "homes across the community" },
  { k: "Central park", v: "a green heart with trails & lawns" },
  { k: "Blue Line", v: "planned Dubai Metro connection" },
  { k: "Q2 2030", v: "phased handover" },
];

export default function MasterPlanSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>The master plan</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          One connected, green community
        </h2>
        <p className="mt-6 max-w-2xl text-ink-soft">
          The Grounds is planned as a single, walkable community — around 1,800
          homes arranged along landscaped streets and wrapped around a central
          park, with retail, schools, wellness and community spaces woven
          between them. Everything is designed to be reached on foot or by bike,
          with the planned Dubai Metro Blue Line linking the community to the
          wider city.
        </p>
        <div data-rvl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.k} className="bg-cream px-6 py-8">
              <p className="font-display text-3xl text-gold-deep">{h.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.v}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-ink-soft/70">
          The full master plan and site map are released at launch.
        </p>
      </div>
    </section>
  );
}
