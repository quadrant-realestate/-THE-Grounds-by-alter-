import { Eyebrow } from "./ui";
import { FAQS as faqs } from "../lib/faqs";

export default function FaqSection() {
  return (
    <section id="faq" className="bg-cream">
      <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-5xl">
          Questions buyers ask
        </h2>
        <div className="mt-12 divide-y divide-line-light border-y border-line-light">
          {faqs.map((f) => (
            <details key={f.q} className="group px-1 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-ink">
                {f.q}
                <span className="text-gold transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
