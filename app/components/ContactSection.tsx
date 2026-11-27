import { whatsappLink } from "../lib/site";
import { Eyebrow } from "./ui";

export default function ContactSection() {
  return (
    <section className="bg-cream-2">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <Eyebrow>Still have questions?</Eyebrow>
        <h2 className="mx-auto mt-5 max-w-xl font-display text-3xl leading-tight text-ink sm:text-4xl">
          Talk to a dedicated advisor
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          Get straight answers on pricing, payment plans and availability — no
          obligation.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
