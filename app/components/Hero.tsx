import { SITE, whatsappLink } from "../lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="hero-bg relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* texture layers */}
      <div className="contours pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-32 sm:px-8">
        <p className="eyebrow rise text-[11px] text-gold sm:text-xs">
          Aldar &nbsp;×&nbsp; {SITE.partner}
        </p>

        <h1 className="rise mt-5 max-w-4xl font-display text-[2.7rem] font-semibold leading-[1.02] text-cream sm:text-6xl lg:text-7xl">
          The Grounds
          <span className="block text-gold-soft">by Aldar</span>
        </h1>

        <p className="rise mt-6 max-w-2xl text-lg font-light leading-relaxed text-sage sm:text-xl">
          {SITE.tagline}. A new gated community in {SITE.location} where homes,
          shops, workplaces and world-class schools are woven through green open
          spaces — moments from the upcoming Blue Line Metro.
        </p>

        <div className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#register"
            className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            Register Your Interest
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-sage/30 px-7 py-3.5 text-sm font-medium text-cream transition-colors hover:border-sage/70"
          >
            WhatsApp Us
          </a>
        </div>

        <div className="rise mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line/70 pt-6 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {SITE.launch}
          </span>
          <span>1,800 townhouses &amp; villas</span>
          <span>Dubai Silicon Oasis</span>
          <span>Government-backed developer</span>
        </div>
      </div>
    </section>
  );
}
