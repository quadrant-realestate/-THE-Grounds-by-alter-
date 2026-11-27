import Image from "next/image";
import { whatsappLink } from "../lib/site";
import { Eyebrow } from "./ui";

const location: [string, string][] = [
  ["Dubai Silicon Oasis HQ", "5 min"],
  ["Dubai Int'l Academic City", "5 min"],
  ["GEMS Wellington Academy", "7 min"],
  ["Dubai Outlet Mall", "15 min"],
  ["DXB Airport", "20 min"],
  ["Dubai Festival City", "20 min"],
  ["Downtown & The Dubai Mall", "25 min"],
  ["Dubai Marina", "35 min"],
];

export default function LocationSection() {
  return (
    <section id="location" className="bg-cream-2">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Eyebrow>Location</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-5xl">
            Dubai Silicon Oasis, minutes from it all
          </h2>
          <dl className="mt-10 divide-y divide-line-light border-y border-line-light">
            {location.map(([place, time]) => (
              <div key={place} className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="text-sm text-ink-soft">{place}</dt>
                <dd className="font-medium text-ink">{time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-ink-soft/70">All drive times are approximate.</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5"
          >
            Book a free site visit
          </a>
        </div>
        <div className="relative h-72 w-full overflow-hidden rounded-3xl bg-cream lg:h-[28rem]">
          <Image
            src="/img/skyline.jpg"
            alt="The Dubai skyline at sunset, a short drive from The Grounds"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
