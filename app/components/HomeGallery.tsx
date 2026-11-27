import Image from "next/image";
import { Eyebrow } from "./ui";

const row = [
  { img: "pool", alt: "A community swimming pool" },
  { img: "wellness", alt: "Wellness and fitness spaces" },
  { img: "private-garden", alt: "A private garden" },
];

// Editorial gallery of large community imagery.
export default function HomeGallery() {
  return (
    <section className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">Life at The Grounds</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          Green at every turn
        </h2>
        <p className="mt-6 max-w-2xl text-green-soft/85">
          Parks and trails, pools and play, gardens and gathering places — woven
          through a community built for the way families really live.
        </p>
        <div className="mt-12 space-y-4">
          <div className="zoom relative h-72 w-full overflow-hidden rounded-3xl sm:h-[28rem]">
            <Image
              src="/img/park.jpg"
              alt="The landscaped central park"
              fill
              sizes="(max-width: 1024px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {row.map((s) => (
              <div
                key={s.img}
                className="zoom relative h-56 overflow-hidden rounded-2xl sm:h-64"
              >
                <Image
                  src={`/img/${s.img}.jpg`}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
