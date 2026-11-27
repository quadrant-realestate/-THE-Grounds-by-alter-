import { Eyebrow } from "./ui";

const faqs = [
  { q: "Where is The Grounds located?", a: "The Grounds by Aldar is in Dubai Silicon Oasis, an established master-planned district near Dubai International Academic City, moments from the upcoming Dubai Metro Blue Line and around 20 minutes from DXB." },
  { q: "Who is the developer?", a: "The Grounds is by Aldar, in partnership with Dubai Holding — a trusted, government-backed developer." },
  { q: "What is the expected price?", a: "Prices are released at launch. Register now and our advisor will share the price list the moment it is announced." },
  { q: "What home types are available?", a: "1,800 homes in total: 3 & 4-bedroom townhouses, 4-bedroom twin villas, and 3 & 4-bedroom standalone villas." },
  { q: "When is the launch?", a: "The launch is expected in the first week of December. Register now to be notified the moment it goes live." },
  { q: "What is the payment plan and handover date?", a: "The payment plan is released at launch, with handover expected Q2 2030. Register to receive the full details first." },
  { q: "Does buying here qualify me for a Golden Visa?", a: "Eligible UAE property purchases may qualify you for the UAE Golden Visa. Ask our advisor about the latest criteria." },
  { q: "Can overseas buyers purchase at The Grounds?", a: "Yes. Dubai welcomes international buyers, and our advisor can guide you through reservation and payment remotely, wherever you are based." },
  { q: "What are the home sizes and layouts?", a: "The community offers 3 & 4-bedroom townhouses, 4-bedroom twin villas and 3 & 4-bedroom standalone villas. Exact built-up areas and floor plans are released at launch — register to receive them first." },
  { q: "Is financing or a mortgage available?", a: "Mortgage options are typically available for eligible buyers. Once pricing is announced, our advisor can connect you with banking partners to compare rates." },
  { q: "How close are schools and healthcare?", a: "Several schools, including GEMS Wellington Academy, and Fakeeh University Hospital are within roughly 5–7 minutes of the community." },
  { q: "How do I secure a home?", a: "Register your interest now for priority access ahead of the public launch — our advisor will guide you through every step." },
];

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
