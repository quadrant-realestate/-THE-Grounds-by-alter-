import { Eyebrow } from "./ui";

const whyInvest = [
  { t: "Government-backed developer", d: "By Aldar, in partnership with Dubai Holding — among the UAE's most trusted names in real estate." },
  { t: "A location on the rise", d: "Dubai Silicon Oasis is an established, master-planned district set to be served by the Dubai Metro Blue Line." },
  { t: "Early-launch advantage", d: "Register now for priority access and the full details ahead of the public launch in December." },
];

export default function WhyInvestSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>Why invest</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          Why buyers are registering for The Grounds
        </h2>
        <div data-rvl className="mt-14 grid gap-10 md:grid-cols-3">
          {whyInvest.map((w) => (
            <div key={w.t}>
              <h3 className="font-display text-2xl text-gold-deep">{w.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
