import Link from "next/link";
import { Eyebrow } from "./ui";

export default function LocationGuideSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <Eyebrow>Getting around</Eyebrow>
        <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-4xl">
          Where The Grounds sits in Dubai
        </h2>
        <p className="mt-5 leading-relaxed text-ink-soft">
          The Grounds is in Dubai Silicon Oasis, an established district of Dubai with its own schools, healthcare, retail
          and offices. Dubai International Academic City is about 5 minutes away, and GEMS Wellington Academy and Fakeeh
          University Hospital are roughly 5 to 7 minutes away. Dubai Outlet Mall is about 15 minutes by car.
        </p>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Dubai International Airport (DXB) is around 20 minutes away, Downtown Dubai and The Dubai Mall about 25 minutes,
          and Dubai Marina about 35 minutes. All drive times are approximate and depend on traffic.
        </p>
        <p className="mt-4 leading-relaxed text-ink-soft">
          The community is on the route of the planned Dubai Metro Blue Line, which is intended to connect Dubai Silicon
          Oasis to the wider city. Inside the community, 18 km of walking trails and 12 km of cycling tracks link homes to
          parks, two schools, two clubhouses and more than 60 retail and dining outlets.
        </p>
        <p className="mt-6 text-sm text-ink-soft">
          More: <Link href="/dubai-silicon-oasis" className="text-gold-deep underline">Dubai Silicon Oasis area guide</Link>{" "}
          · <Link href="/off-plan-near-dubai-academic-city" className="text-gold-deep underline">off-plan homes near Academic City</Link>{" "}
          · <Link href="/blog/living-in-dubai-silicon-oasis" className="text-gold-deep underline">living in Dubai Silicon Oasis</Link>{" "}
          · <Link href="/master-plan" className="text-gold-deep underline">master plan</Link>
        </p>
      </div>
    </section>
  );
}
