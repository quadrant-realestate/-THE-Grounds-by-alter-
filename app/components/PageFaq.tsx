import { Eyebrow } from "./ui";
import { SITE_URL } from "../lib/site";

export type QA = { q: string; a: string };

// Visible answer-first Q&A for a page, with matching FAQPage + BreadcrumbList JSON-LD.
export default function PageFaq({ path, name, faqs }: { path: string; name: string; faqs: QA[] }) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
      ],
    },
  ];

  return (
    <section className="bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <Eyebrow>Quick answers</Eyebrow>
        <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-4xl">{name}: common questions</h2>
        <div className="mt-10 divide-y divide-line-light border-y border-line-light">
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
