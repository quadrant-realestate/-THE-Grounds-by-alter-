import RegisterForm from "./RegisterForm";
import { SITE, whatsappLink } from "../lib/site";

const stats = [
  { k: "Homes", v: "1,800" },
  { k: "Type", v: "Townhouses & Villas" },
  { k: "Launch", v: "First week of December" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="hero-bg relative overflow-hidden"
    >
      <div className="contours pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10 lg:pt-36">
        {/* Left: copy + stats */}
        <div>
          <p className="eyebrow rise text-[11px] text-gold sm:text-xs">
            New Launch · {SITE.location}
          </p>

          <h1 className="rise mt-5 max-w-xl font-display text-[2.6rem] font-semibold leading-[1.03] text-cream sm:text-6xl">
            Townhouses &amp; villas <span className="text-gold-soft">surrounded by green</span>
          </h1>

          <p className="rise mt-5 max-w-xl text-lg font-light leading-relaxed text-sage">
            {SITE.name} — {SITE.tagline}. Aldar&apos;s newest community in
            partnership with {SITE.partner}, with parks, walking trails and green
            open spaces in Dubai Silicon Oasis, moments from the upcoming Blue
            Line Metro.
          </p>

          <div className="rise mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {stats.map((s) => (
              <div key={s.k} className="bg-canvas/80 p-4">
                <div className="eyebrow text-[9px] text-sage/70">{s.k}</div>
                <div className="mt-1 font-display text-lg leading-tight text-cream sm:text-xl">
                  {s.v}
                </div>
              </div>
            ))}
          </div>

          <div className="rise mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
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
        </div>

        {/* Right: inline lead form */}
        <div className="rise lg:pl-4">
          <div className="rounded-3xl border border-gold/25 bg-canvas/80 p-6 backdrop-blur-sm sm:p-7">
            <h2 className="font-display text-2xl text-cream">Get the masterplan first</h2>
            <p className="mt-1.5 text-sm text-sage">
              Register now for early access to the masterplan, home types and
              launch details.
            </p>
            <div className="mt-5">
              <RegisterForm submitLabel="Pre-register now" variant="bare" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
