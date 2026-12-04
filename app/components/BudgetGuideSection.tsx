import Link from "next/link";
import { Eyebrow } from "./ui";

// Budget bands from the developer brief starting/average prices; per sq. ft. uses average built-up area.
const bands = [
  {
    range: "From AED 2.65M",
    home: "3-bedroom townhouse",
    note: "The entry point: 634 homes, about 2,121 sq. ft., roughly AED 1,250 per sq. ft. Booking is 5%, from AED 132,500.",
  },
  {
    range: "From AED 3.40M",
    home: "4-bedroom townhouse",
    note: "312 homes, about 2,642 sq. ft., roughly AED 1,290 per sq. ft. Booking is 5%, from AED 170,000.",
  },
  {
    range: "From AED 4.2M to 4.5M",
    home: "3-bedroom standalone villa or 4-bedroom twin villa",
    note: "Standalone 3-bedroom villas average AED 4.2M. Twin villas start from AED 4.5M. Both add a larger plot and more privacy.",
  },
  {
    range: "Around AED 5.0M",
    home: "4-bedroom standalone villa",
    note: "The largest home type, about 3,553 sq. ft. on average, at an average price of AED 5.0M.",
  },
];

export default function BudgetGuideSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>Budget guide</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
          What your budget buys at The Grounds
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          Every home comes with a private garden and the same 60/40 payment plan with a 5% booking payment. Use these
          bands to see which home type fits your budget before you ask for the full price list.
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {bands.map((b) => (
            <li key={b.home} className="rounded-2xl border border-line-light bg-cream p-6">
              <p className="eyebrow text-[10px] text-gold-deep">{b.range}</p>
              <h3 className="mt-2 font-display text-xl text-ink">{b.home}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b.note}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm leading-relaxed text-ink-soft">
          Prices are starting or average prices and indicative until the official price list is released. Compare the
          layouts on the <Link href="/homes" className="text-gold-deep underline">homes page</Link>, see how the plan
          works in the{" "}
          <Link href="/blog/the-grounds-payment-plan-explained" className="text-gold-deep underline">
            payment plan guide
          </Link>
          , or read{" "}
          <Link href="/blog/how-much-does-a-townhouse-cost-at-the-grounds" className="text-gold-deep underline">
            how much a townhouse costs
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
