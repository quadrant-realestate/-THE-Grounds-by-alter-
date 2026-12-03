import Link from "next/link";
import { Eyebrow } from "./ui";

// Facts from the developer brief; keep in step with lib/faqs.ts and public/llms.txt.
const homes = [
  { t: "3-bedroom townhouse", p: "from AED 2.65M", d: "634 homes, about 2,121 sq. ft. built-up on average" },
  { t: "4-bedroom townhouse", p: "from AED 3.40M", d: "312 homes, about 2,642 sq. ft." },
  { t: "4-bedroom twin villa", p: "from AED 4.50M", d: "96 homes, about 3,232 sq. ft." },
  { t: "3 and 4-bedroom standalone villas", p: "average AED 4.20M and AED 5.00M", d: "39 homes in total, the rarest type in phase one" },
];

export default function HomeOverviewSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>About the project</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-4xl">
              What is The Grounds?
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              The Grounds is a gated, master-planned community of townhouses and villas in Dubai Silicon Oasis. It is
              planned as Dubai&apos;s first vitality community: a neighbourhood built around walking, cycling, parks and
              everyday wellness rather than around the car. The first phase has 1,081 homes within a 4 million sqm master
              plan, and every home comes with a private garden.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Inside the community, the plan includes a hospital, two schools, more than 60 retail and dining outlets,
              two clubhouses, swimming pools, a gym, 18 km of walking trails and 12 km of cycling tracks. Handover is
              expected in Q2 2030, and the launch is expected in the first week of December.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Read the <Link href="/master-plan" className="text-gold-deep underline">master plan</Link>, see the{" "}
              <Link href="/amenities" className="text-gold-deep underline">amenities</Link>, or learn{" "}
              <Link href="/blog/what-is-a-vitality-community" className="text-gold-deep underline">
                what a vitality community is
              </Link>
              .
            </p>
          </div>

          <div>
            <Eyebrow>Homes and prices</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-4xl">
              Five home types, one payment plan
            </h2>
            <ul className="mt-6 divide-y divide-line-light border-y border-line-light">
              {homes.map((h) => (
                <li key={h.t} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-display text-lg text-ink">{h.t}</span>
                    <span className="text-sm font-medium text-gold-deep">{h.p}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-soft">{h.d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              The payment plan is 60/40: 5% to book, 55% in instalments during construction and 40% on handover. See the
              full table on the <Link href="/prices" className="text-gold-deep underline">prices page</Link>, or compare
              the <Link href="/homes" className="text-gold-deep underline">home types</Link>.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-line-light bg-cream p-6">
            <h3 className="font-display text-xl text-ink">Why Dubai Silicon Oasis?</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              An established district with schools, healthcare and retail already around it. Dubai International Academic
              City is about 5 minutes away and Dubai International Airport about 20 minutes. GEMS Wellington Academy and
              Fakeeh University Hospital are roughly 5 to 7 minutes away.
            </p>
          </div>
          <div className="rounded-2xl border border-line-light bg-cream p-6">
            <h3 className="font-display text-xl text-ink">Connected to the Blue Line</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              The Grounds sits on the route of the planned Dubai Metro Blue Line, with Dubai Outlet Mall about 15 minutes
              away. See drive times on the <Link href="/location" className="text-gold-deep underline">location page</Link>{" "}
              or the <Link href="/dubai-silicon-oasis" className="text-gold-deep underline">area guide</Link>.
            </p>
          </div>
          <div className="rounded-2xl border border-line-light bg-cream p-6">
            <h3 className="font-display text-xl text-ink">How to buy off-plan</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Register your interest to receive the price list and floor plans, choose a home with an advisor, and reserve
              at launch with the 5% booking payment. Our{" "}
              <Link href="/blog/buying-off-plan-in-dubai-checklist" className="text-gold-deep underline">
                off-plan buying checklist
              </Link>{" "}
              covers what to check first.
            </p>
          </div>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-ink-soft">
          Prices, areas and dates are indicative and subject to the official price list released at launch. This is an
          independent project information and interest-registration website.
        </p>
      </div>
    </section>
  );
}
