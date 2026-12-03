import Link from "next/link";
import { Eyebrow } from "./ui";

const steps = [
  { t: "1. Register", d: "Share your name, phone and email. It takes under a minute, and you agree to be contacted about the project." },
  { t: "2. Receive the details", d: "An advisor sends the price list, floor plans, master plan and the 60/40 payment schedule for The Grounds." },
  { t: "3. Choose your home", d: "Compare the five home types, from 3-bedroom townhouses from AED 2.65M to standalone villas, and shortlist your favourites." },
  { t: "4. Reserve at launch", d: "Reserve with the 5% booking payment when sales open. Handover is expected in Q2 2030." },
];

export default function RegisterNextSteps() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Eyebrow>What happens next</Eyebrow>
        <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
          From registration to reservation
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.t} className="rounded-2xl border border-line-light bg-cream-2 p-6">
              <h3 className="font-display text-lg text-ink">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm leading-relaxed text-ink-soft">
          Want to look first? See the <Link href="/prices" className="text-gold-deep underline">prices</Link>, the{" "}
          <Link href="/homes" className="text-gold-deep underline">homes</Link>, the{" "}
          <Link href="/faq" className="text-gold-deep underline">FAQ</Link>, or call us on +971 50 919 5194. This is an
          independent project information and interest-registration website.
        </p>
      </div>
    </section>
  );
}
