import Link from "next/link";
import { Eyebrow } from "./ui";

// Source: developer brief (phase 1). Areas are average built-up / plot areas in sq. ft.
const guide = [
  {
    t: "3-bedroom townhouse",
    d: "The entry point to The Grounds, from AED 2.65M. About 2,121 sq. ft. built-up on a plot of about 1,615 sq. ft., with a private garden. Suits a first family home or a manageable investment.",
  },
  {
    t: "4-bedroom townhouse",
    d: "From AED 3.40M. About 2,642 sq. ft. built-up on a plot of about 2,368 sq. ft. An extra bedroom for a growing family, a home office or guests.",
  },
  {
    t: "4-bedroom twin villa",
    d: "From AED 4.50M. About 3,232 sq. ft. built-up on a plot of about 2,971 sq. ft. A villa that shares one wall with its neighbour, with more space than a townhouse.",
  },
  {
    t: "3 and 4-bedroom standalone villa",
    d: "Average AED 4.20M for 3 bedrooms and AED 5.00M for 4 bedrooms. About 3,039 and 3,553 sq. ft. built-up on plots of about 3,466 and 3,961 sq. ft. Only 39 in phase one, with the most privacy.",
  },
];

export default function HomeTypesGuideSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>Choosing a home</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
          Which home type suits you?
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          Phase one of The Grounds has 1,081 homes in five types. Every home has a private garden and sits on green
          streets near parks and trails. Prices are starting or average prices and are confirmed in the official price
          list at launch.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {guide.map((g) => (
            <div key={g.t} className="rounded-2xl border border-line-light bg-cream-2 p-6">
              <h3 className="font-display text-xl text-ink">{g.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{g.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm leading-relaxed text-ink-soft">
          Compare the numbers on the <Link href="/prices" className="text-gold-deep underline">prices page</Link>, see
          the <Link href="/master-plan" className="text-gold-deep underline">master plan</Link>, or read{" "}
          <Link href="/blog/townhouse-or-villa-which-suits-you" className="text-gold-deep underline">
            townhouse or villa: which suits you?
          </Link>
        </p>
      </div>
    </section>
  );
}
