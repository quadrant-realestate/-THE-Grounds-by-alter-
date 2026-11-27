import { Eyebrow } from "./ui";

const points = [
  {
    t: "A trusted, government-backed developer",
    d: "Aldar is one of the UAE's largest listed developers, with a track record of landmark master-planned communities delivered at scale.",
  },
  {
    t: "In partnership with Dubai Holding",
    d: "The Grounds brings together Aldar's delivery and Dubai Holding's reach — two of the region's most established names.",
  },
  {
    t: "Built for the long term",
    d: "Quality construction, considered landscaping and ongoing community management, designed to protect value over time.",
  },
];

export default function AboutAldarSection() {
  return (
    <section className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">The developer</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          Built by Aldar, with Dubai Holding
        </h2>
        <div data-rvl className="mt-14 grid gap-6 md:grid-cols-3">
          {points.map((p) => (
            <div
              key={p.t}
              className="lift rounded-2xl border border-line-dark bg-green-2 p-7"
            >
              <h3 className="font-display text-lg text-gold-soft">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-green-soft/80">
                {p.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
