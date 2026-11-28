// Credibility band under the hero: trust points.
// Swap the wordmark spans for official logo images if/when supplied.
export default function TrustStrip() {
  return (
    <section className="border-b border-line-light bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-12 text-center sm:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-ink-soft">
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
