import Link from "next/link";
import { Eyebrow } from "./ui";

// Derived from the developer brief: starting/average price x average built-up area, and the 60/40 plan (5% booking,
// 55% during construction, 40% on handover). Figures are indicative until the official price list is released.
const rows = [
  { home: "3-bed townhouse", price: 2650000, area: 2121, label: "starting" },
  { home: "4-bed townhouse", price: 3400000, area: 2642, label: "starting" },
  { home: "4-bed twin villa", price: 4500000, area: 3232, label: "starting" },
  { home: "3-bed standalone villa", price: 4200000, area: 3039, label: "average" },
  { home: "4-bed standalone villa", price: 5000000, area: 3553, label: "average" },
];

const aed = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
const m = (n: number) => `AED ${(n / 1e6).toFixed(2)}M`;

export default function PriceBreakdownSection({ only }: { only?: "townhouse" | "villa" }) {
  const shown = only ? rows.filter((r) => r.home.includes(only)) : rows;
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>Price breakdown</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
          What a 60/40 plan means for each home
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          The Grounds uses a 60/40 payment plan: 5% to book, the rest of the first 60% in instalments during
          construction, and 40% on handover, expected in Q2 2030. The table applies that plan to each home type&apos;s
          starting or average price, with the approximate price per sq. ft. so you can compare the types.
        </p>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-line-light bg-cream-2">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="eyebrow text-[10px] text-gold-deep">
              <tr className="border-b border-line-light">
                <th className="px-5 py-4">Home</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Built-up (avg)</th>
                <th className="px-5 py-4">~ per sq. ft.</th>
                <th className="px-5 py-4">5% to book</th>
                <th className="px-5 py-4">55% in construction</th>
                <th className="px-5 py-4">40% on handover</th>
              </tr>
            </thead>
            <tbody className="text-ink">
              {shown.map((r) => (
                <tr key={r.home} className="border-b border-line-light last:border-0">
                  <th scope="row" className="px-5 py-4 font-medium">{r.home}</th>
                  <td className="px-5 py-4">
                    {m(r.price)} <span className="text-xs text-ink-soft">({r.label})</span>
                  </td>
                  <td className="px-5 py-4">{r.area.toLocaleString("en-US")} sq. ft.</td>
                  <td className="px-5 py-4">{aed(r.price / r.area)}</td>
                  <td className="px-5 py-4">{aed(r.price * 0.05)}</td>
                  <td className="px-5 py-4">{aed(r.price * 0.55)}</td>
                  <td className="px-5 py-4">{aed(r.price * 0.4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">
          Indicative only, calculated from starting and average prices and average built-up areas. Final prices, unit
          areas, payment schedules and availability are confirmed in the official price list released at launch and may
          change at the developer&apos;s discretion. Registration and other fees are additional.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-line-light bg-cream-2 p-6">
            <h3 className="font-display text-lg text-ink">Townhouse or villa?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Townhouses are the entry point and make up most of phase one (946 of 1,081 homes), at roughly AED 1,250 to
              1,290 per sq. ft. Twin and standalone villas cost more per sq. ft. but add larger plots and more privacy.
            </p>
          </div>
          <div className="rounded-2xl border border-line-light bg-cream-2 p-6">
            <h3 className="font-display text-lg text-ink">Why the low down payment matters</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Booking takes 5%, from AED 132,500 on a 3-bedroom townhouse. Most of the balance is paid in stages as the
              community is built, so only 40% falls due at handover.
            </p>
          </div>
          <div className="rounded-2xl border border-line-light bg-cream-2 p-6">
            <h3 className="font-display text-lg text-ink">Plan your purchase</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              See the <Link href="/homes" className="text-gold-deep underline">home types</Link>, the{" "}
              <Link href="/master-plan" className="text-gold-deep underline">master plan</Link> and the{" "}
              <Link href="/blog/buying-off-plan-in-dubai-checklist" className="text-gold-deep underline">
                off-plan buying checklist
              </Link>
              , then <Link href="/register" className="text-gold-deep underline">register your interest</Link> for the
              price list.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
