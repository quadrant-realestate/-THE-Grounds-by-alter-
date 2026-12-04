import Link from "next/link";
import { CONTACT_EMAIL, PHONE } from "../lib/site";

export type LegalSection = { h: string; p: string[] };

// Plain text page for legal copy. The site header is fixed, so the top padding clears it.
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
        <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-ink-soft">Last updated: {updated}</p>
        <p className="mt-8 leading-relaxed text-ink-soft">{intro}</p>
        {sections.map((s) => (
          <div key={s.h}>
            <h2 className="mt-12 font-display text-2xl text-ink">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="mt-4 leading-relaxed text-ink-soft">
                {t}
              </p>
            ))}
          </div>
        ))}
        <h2 className="mt-12 font-display text-2xl text-ink">Contact</h2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Questions about this page: call{" "}
          <a href={`tel:${PHONE.tel}`} className="text-gold-deep underline">{PHONE.display}</a>
          {CONTACT_EMAIL && (
            <>
              {" "}or email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold-deep underline">{CONTACT_EMAIL}</a>
            </>
          )}
          .
        </p>
        <p className="mt-10 text-sm">
          <Link href="/privacy" className="text-gold-deep underline">Privacy policy</Link>
          {" · "}
          <Link href="/terms" className="text-gold-deep underline">Terms of use</Link>
          {" · "}
          <Link href="/" className="text-gold-deep underline">Home</Link>
        </p>
      </div>
    </section>
  );
}
