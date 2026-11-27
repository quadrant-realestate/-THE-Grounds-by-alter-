import { Eyebrow } from "./ui";

const living = [
  { t: "Schools & education", d: "World-class schools within and around the community." },
  { t: "Work & leisure", d: "Workplaces and retail moments from home." },
  { t: "Shopping & dining", d: "Everyday essentials and dining close by." },
  { t: "Parks & outdoors", d: "Green open spaces, trails and play areas." },
  { t: "Health & wellness", d: "A community built around an active lifestyle." },
  { t: "Connectivity", d: "Major roads and the Blue Line Metro nearby." },
];

export default function LifestyleSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>The lifestyle</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          Everything your family needs, close by
        </h2>
        <div data-rvl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {living.map((l) => (
            <div key={l.t} className="lift rounded-2xl border border-line-light bg-cream p-7">
              <h3 className="font-display text-xl text-ink">{l.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{l.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
