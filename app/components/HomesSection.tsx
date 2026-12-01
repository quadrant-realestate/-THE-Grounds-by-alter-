import Link from "next/link";
import Image from "next/image";
import { Eyebrow } from "./ui";

// Source: developer brief. Phase 1 = 1,081 homes. Areas are average built-up / plot areas (sq. ft.).
const homes = [
  { img: "townhouse", beds: "3 bedrooms", title: "Townhouse", units: "634 homes", built: "2,121", plot: "1,615", label: "Starting price", price: "AED 2.65M" },
  { img: "townhouse", beds: "4 bedrooms", title: "Townhouse", units: "312 homes", built: "2,642", plot: "2,368", label: "Starting price", price: "AED 3.40M" },
  { img: "villa-pool", beds: "4 bedrooms", title: "Twin Villa", units: "96 homes", built: "3,232", plot: "2,971", label: "Starting price", price: "AED 4.50M" },
  { img: "villa", beds: "3 bedrooms", title: "Standalone Villa", units: "18 homes", built: "3,039", plot: "3,466", label: "Average price", price: "AED 4.20M" },
  { img: "villa", beds: "4 bedrooms", title: "Standalone Villa", units: "21 homes", built: "3,553", plot: "3,961", label: "Average price", price: "AED 5.00M" },
];

export default function HomesSection() {
  return (
    <section id="homes" className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">Homes &amp; prices</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          Choose your home
        </h2>
        <p className="mt-4 max-w-xl text-green-soft/80">
          The first phase offers 1,081 residences across five home types, each with a private garden.
        </p>
        <div data-rvl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homes.map((h) => (
            <div key={h.beds + h.title} className="lift zoom rounded-2xl border border-line-dark bg-green-2">
              <div className="relative h-52 w-full bg-green-2">
                <Image
                  src={`/img/${h.img}.jpg`}
                  alt={`${h.beds} ${h.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="eyebrow text-[10px] text-gold-soft">{h.beds} · {h.units}</span>
                <h3 className="mt-2 font-display text-2xl text-cream">{h.title}</h3>
                <dl className="mt-4 space-y-1.5 text-sm text-green-soft/80">
                  <div className="flex justify-between gap-4">
                    <dt>Avg. built-up area</dt>
                    <dd className="text-cream">{h.built} sq. ft.</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Plot area</dt>
                    <dd className="text-cream">{h.plot} sq. ft.</dd>
                  </div>
                </dl>
                <p className="mt-4 text-xs uppercase tracking-wide text-green-soft/60">{h.label}</p>
                <p className="font-display text-2xl text-gold-soft">{h.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-line-dark bg-green-2 p-7 sm:p-8">
          <h3 className="font-display text-2xl text-cream">60/40 payment plan · 5% initial down payment</h3>
          <p className="mt-2 max-w-2xl text-green-soft/80">
            Register now to receive the full payment schedule, price list and floor plans.
          </p>
          <Link
            href="/register"
            className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-green transition-colors hover:bg-gold-deep"
          >
            Get the full price list
          </Link>
        </div>
      </div>
    </section>
  );
}
