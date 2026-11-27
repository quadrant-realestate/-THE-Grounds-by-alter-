import { Eyebrow } from "./ui";

const personas = [
  {
    t: "First-time buyers & professionals",
    d: "Townhouses offer an accessible way into a master-planned Aldar community, minutes from Silicon Oasis and Academic City workplaces.",
  },
  {
    t: "Growing families",
    d: "Twin and standalone villas with private gardens, safe streets, schools and parks on the doorstep — room to grow into.",
  },
  {
    t: "Investors",
    d: "Steady rental demand from students and the tech sector, an established district and a government-backed developer make for a resilient buy-to-let.",
  },
  {
    t: "Lifestyle end-users",
    d: "For those trading dense city living for green, walkable neighbourhoods — without leaving Dubai behind.",
  },
];

export default function BuyerPersonasSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>Who it&apos;s for</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          A community for every stage
        </h2>
        <div data-rvl className="mt-14 grid gap-6 sm:grid-cols-2">
          {personas.map((p) => (
            <div
              key={p.t}
              className="lift rounded-2xl border border-line-light bg-cream-2 p-7"
            >
              <h3 className="font-display text-xl text-ink">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
