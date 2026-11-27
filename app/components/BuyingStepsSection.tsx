import { Eyebrow } from "./ui";

const buying = [
  { n: "01", t: "Register your interest", d: "Share your details to join the priority list." },
  { n: "02", t: "Get the masterplan", d: "Receive home types and launch details first." },
  { n: "03", t: "Choose with an advisor", d: "A dedicated advisor helps you pick your home." },
  { n: "04", t: "Reserve at launch", d: "Secure your home the moment sales open." },
];

export default function BuyingStepsSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
          Buying off-plan at The Grounds
        </h2>
        <div data-rvl className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {buying.map((s) => (
            <div key={s.n}>
              <div className="font-display text-4xl text-gold">{s.n}</div>
              <h3 className="mt-3 font-display text-xl text-ink">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
