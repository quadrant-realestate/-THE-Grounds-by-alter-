import Link from "next/link";
import Image from "next/image";
import { Eyebrow } from "./ui";

const homes = [
  { img: "townhouse", beds: "3 & 4 bedrooms", title: "Townhouses", price: "Released at launch" },
  { img: "villa", beds: "3 & 4 bedrooms", title: "Standalone Villas", price: "On request" },
  { img: "villa-pool", beds: "4 bedrooms", title: "Twin Villas", price: "On request" },
];

export default function HomesSection() {
  return (
    <section id="homes" className="bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow tone="dark">Homes &amp; prices</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
          Choose your home
        </h2>
        <div data-rvl className="mt-14 grid gap-6 md:grid-cols-3">
          {homes.map((h) => (
            <div key={h.title} className="lift zoom rounded-2xl border border-line-dark bg-green-2">
              <div className="relative h-52 w-full bg-green-2">
                <Image
                  src={`/img/${h.img}.jpg`}
                  alt={h.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="eyebrow text-[10px] text-gold-soft">{h.beds}</span>
                <h3 className="mt-2 font-display text-2xl text-cream">{h.title}</h3>
                <p className="mt-4 text-xs uppercase tracking-wide text-green-soft/60">Expected price</p>
                <p className="text-sm font-medium text-gold-soft">{h.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-line-dark bg-green-2 p-7 sm:p-8">
          <h3 className="font-display text-2xl text-cream">Payment plan announced at launch</h3>
          <p className="mt-2 max-w-2xl text-green-soft/80">
            Register now to get the payment plan and price list the moment they are released.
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
