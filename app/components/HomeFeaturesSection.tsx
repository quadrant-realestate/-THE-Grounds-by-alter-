import { Eyebrow } from "./ui";

const types = [
  {
    t: "Townhouses",
    s: "3 & 4 bedrooms",
    d: "Efficient family layouts with a private garden, terrace and dedicated parking.",
  },
  {
    t: "Twin villas",
    s: "4 bedrooms",
    d: "Semi-detached homes with generous living space and their own outdoor areas.",
  },
  {
    t: "Standalone villas",
    s: "3 & 4 bedrooms",
    d: "The most private homes, set on their own plot with a garden on every side.",
  },
];

const features = [
  "A private garden with every home",
  "Bright, open-plan living spaces",
  "Flexible 3 & 4-bedroom layouts",
  "Quality, move-in-ready finishes",
  "Dedicated covered parking",
  "Space designed around family life",
];

export default function HomeFeaturesSection() {
  return (
    <section className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">Inside the homes</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          Designed around space, light and family
        </h2>
        <div data-rvl className="mt-14 grid gap-6 md:grid-cols-3">
          {types.map((t) => (
            <div
              key={t.t}
              className="lift rounded-2xl border border-line-dark bg-green-2 p-7"
            >
              <span className="eyebrow text-[10px] text-gold-soft">{t.s}</span>
              <h3 className="mt-2 font-display text-2xl text-cream">{t.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-green-soft/80">
                {t.d}
              </p>
            </div>
          ))}
        </div>
        <ul data-rvl className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-3 text-sm text-green-soft/85"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-green-soft/60">
          Areas shown are average built-up and plot areas. Final layouts and
          finishes are confirmed with the floor plans.
        </p>
      </div>
    </section>
  );
}
