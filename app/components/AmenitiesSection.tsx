import Image from "next/image";
import { Eyebrow, Cta } from "./ui";

const amenities = [
  { img: "pool", t: "Swimming pools" },
  { img: "trail", t: "Parks & trails" },
  { img: "park", t: "Open green spaces" },
  { img: "workplace", t: "Community & retail" },
  { img: "private-garden", t: "Private gardens" },
  { img: "wellness", t: "Play & wellness" },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>Amenities</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          Everything your family needs, close by
        </h2>
        <p className="mt-4 max-w-xl text-ink-soft">
          Landscaped, walkable and built around an active, outdoor lifestyle.
        </p>
        <div data-rvl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {amenities.map((a) => (
            <div key={a.t} className="lift zoom group relative h-44 overflow-hidden rounded-2xl bg-green-2 sm:h-52">
              <Image
                src={`/img/${a.img}.jpg`}
                alt={a.t}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green/80 to-transparent" />
              <p className="absolute bottom-3 left-4 font-display text-lg text-cream">{a.t}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-soft/70">
          All images are artistic impressions and may not depict the actual project.
        </p>
        <Cta>Get all images &amp; layouts</Cta>
      </div>
    </section>
  );
}
