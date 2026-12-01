import Image from "next/image";
import { Eyebrow } from "./ui";
import CountUp from "./CountUp";

const highlights = [
  { k: "1,081", v: "homes in the first phase" },
  { k: "4M sqm", v: "master-planned community" },
  { k: "18 km", v: "of dedicated walking trails" },
  { k: "Q2 2030", v: "phased handover" },
];

export default function MasterPlanSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>The master plan</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          One connected, green community
        </h2>
        <p className="mt-6 max-w-2xl text-ink-soft">
          The Grounds is planned as a single, walkable community — a 4 million sqm
          master plan whose first phase has 1,081 homes arranged along landscaped
          streets and wrapped around a central green park, with a hospital, two
          schools, over 60 retail and dining outlets, wellness and community
          spaces woven between them. Everything is designed to be reached on foot or by bike,
          with the planned Dubai Metro Blue Line linking the community to the
          wider city.
        </p>
        <div data-rvl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.k} className="bg-cream px-6 py-8">
              <p className="font-display text-3xl text-gold-deep"><CountUp value={h.k} /></p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.v}</p>
            </div>
          ))}
        </div>
        <div data-rvl className="relative mt-10 aspect-[16/8] overflow-hidden rounded-2xl border border-line-light">
          <Image
            src="/img/grounds-render.jpg"
            alt="Artist's impression of The Grounds: homes arranged around parks and walking trails"
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
          />
        </div>
        <p className="mt-8 text-xs text-ink-soft/70">
          The full master plan and site map are released at launch.
        </p>
      </div>
    </section>
  );
}
