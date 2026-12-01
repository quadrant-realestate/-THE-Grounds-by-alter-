import { Eyebrow } from "./ui";

const pillars = [
  {
    t: "Active by design",
    d: "Trails, cycling paths, sports courts and open lawns make movement part of everyday life.",
  },
  {
    t: "Green at the core",
    d: "Landscaped parks, shaded streets and a private garden wrap around every home.",
  },
  {
    t: "Built for families",
    d: "A hospital, two schools, skate parks and safe, people-first streets throughout.",
  },
  {
    t: "Smart & connected",
    d: "Major roads and the planned Dubai Metro Blue Line put the whole city within easy reach.",
  },
];

export default function WhyVisionSection() {
  return (
    <section className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">The vision</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          Dubai&apos;s first vitality community
        </h2>
        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-green-soft/90">
          The Grounds is built on a simple idea: your home should help you live
          better. Set across green, walkable neighbourhoods in Dubai Silicon
          Oasis, it brings nature, movement and community together — a calmer
          way to live, moments from the city.
        </p>
        <div data-rvl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.t}
              className="lift rounded-2xl border border-line-dark bg-green-2 p-7"
            >
              <h3 className="font-display text-xl text-gold-soft">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-green-soft/80">
                {p.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
