import { SITE } from "../lib/site";

// Credibility band under the hero: developer wordmarks + trust points.
// Swap the wordmark spans for official logo images if/when supplied.
export default function TrustStrip() {
  return (
    <section className="border-b border-line-light bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-12 text-center sm:px-8">
        <p className="eyebrow text-[11px] text-ink-soft/80">A development by</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <span className="font-display text-2xl tracking-[0.12em] text-ink sm:text-3xl">
            ALDAR
          </span>
          <span className="text-lg text-gold" aria-hidden>
            ×
          </span>
          <span className="font-display text-2xl tracking-[0.12em] text-ink sm:text-3xl">
            {SITE.partner.toUpperCase()}
          </span>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-ink-soft">
          <span>Government-backed developer</span>
          <span className="text-ink-soft/30" aria-hidden>
            •
          </span>
          <span>Master-planned community</span>
          <span className="text-ink-soft/30" aria-hidden>
            •
          </span>
          <span>Handover Q2 2030</span>
        </div>
      </div>
    </section>
  );
}
