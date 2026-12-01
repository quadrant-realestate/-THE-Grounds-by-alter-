import Link from "next/link";
import Image from "next/image";
import { Eyebrow } from "./ui";

const points = [
  "Private gardens and green, walkable streets",
  "Parks, trails, pools and wellness on your doorstep",
  "3 & 4-bedroom townhouses, twin and standalone villas",
  "Handover Q2 2030",
];

// Large image + information split, giving the home page real substance.
export default function HomeFeature() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="zoom relative h-72 overflow-hidden rounded-3xl sm:h-96 lg:h-[30rem]">
          <Image
            src="/img/villa.jpg"
            alt="A home at The Grounds, surrounded by greenery"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <Eyebrow>The community</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-5xl">
            A greener way to live in Dubai
          </h2>
          <p className="mt-6 text-ink-soft">
            The Grounds is a gated community of 1,081 homes in its first phase, within a 4 million sqm master plan, designed
            around wellness and the outdoors — parks, gardens and tree-lined
            streets, with the city a short drive away and the planned Dubai Metro
            Blue Line nearby.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-sm text-ink-soft"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {p}
              </li>
            ))}
          </ul>
          <Link
            href="/homes"
            className="mt-9 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-green transition hover:bg-gold-deep"
          >
            Explore the homes
          </Link>
        </div>
      </div>
    </section>
  );
}
