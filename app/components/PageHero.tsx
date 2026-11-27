import Image from "next/image";

// Full-bleed luxury banner for the top of each sub-page.
// The site header is fixed, so the top padding clears it.
export default function PageHero({
  img,
  eyebrow,
  title,
  subtitle,
}: {
  img: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[58svh] items-end overflow-hidden bg-green sm:min-h-[66svh]"
    >
      <Image
        src={`/img/${img}.jpg`}
        alt={typeof title === "string" ? title : eyebrow}
        fill
        priority
        sizes="100vw"
        className="kenburns -z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-green/95 via-green/55 to-green/25" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-36 sm:px-8 sm:pb-20">
        <p className="eyebrow rise text-[11px] text-gold-soft sm:text-xs">{eyebrow}</p>
        <h1 className="rise mt-4 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.04] text-cream [animation-delay:120ms] sm:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="rise mt-5 max-w-xl text-base font-light leading-relaxed text-green-soft [animation-delay:220ms] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
