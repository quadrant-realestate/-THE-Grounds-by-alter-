import Link from "next/link";
import Image from "next/image";

// Full-bleed immersive band — a large cinematic image with an overlaid
// statement. Gives the home page an emotional, premium centrepiece.
export default function StatementBand() {
  return (
    <section className="relative isolate overflow-hidden bg-green">
      <Image
        src="/img/trail.jpg"
        alt="Walking trails winding through the green community"
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-green/75 via-green/55 to-green/85" />
      <div className="mx-auto max-w-4xl px-5 py-32 text-center sm:px-8 sm:py-40">
        <p className="eyebrow text-[11px] text-gold-soft">
          Dubai&apos;s first vitality community
        </p>
        <h2 className="mt-5 font-display text-4xl leading-[1.08] text-cream sm:text-6xl">
          A life measured in morning walks, not minutes in traffic
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-cream/85">
          The Grounds puts parks, trails and open green within a few steps of
          every front door — a slower, healthier rhythm of living, minutes from
          the heart of Dubai.
        </p>
        <Link
          href="/why"
          className="mt-10 inline-flex rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-cream transition hover:bg-gold-deep"
        >
          Why families are registering
        </Link>
      </div>
    </section>
  );
}
