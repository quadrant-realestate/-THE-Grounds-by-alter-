import { Eyebrow, Cta } from "./ui";

const why = [
  { t: "Private gardens", d: "Every home opens to its own garden and shaded terrace." },
  { t: "Walkable streets", d: "Designed for people first, with safe paths for kids and families." },
  { t: "Parks and trails", d: "Landscaped parks, play areas and walking trails across the community." },
  { t: "Metro on the way", d: "On the route of the planned Dubai Metro Blue Line." },
];

export default function WhySection() {
  return (
    <section id="why" className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8">
        <Eyebrow>Why The Grounds</Eyebrow>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          A calmer, greener way to live in Dubai
        </h2>
        <div data-rvl className="mt-14 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.t} className="lift rounded-2xl border border-line-light bg-cream-2 p-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15">
                <span className="h-2 w-2 rounded-full bg-gold" />
              </span>
              <h3 className="mt-5 font-display text-xl text-ink">{w.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.d}</p>
            </div>
          ))}
        </div>
        <Cta>Download the brochure</Cta>
      </div>
    </section>
  );
}
