import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import RegisterForm from "./components/RegisterForm";
import WhatsAppButton from "./components/WhatsAppButton";
import SiteFooter from "./components/SiteFooter";
import { SITE } from "./lib/site";

const why = [
  { t: "Green open spaces", d: "Parks, landscaped grounds and walking trails woven through the community." },
  { t: "Walkable streets", d: "Designed for people first, with safe paths for kids and families." },
  { t: "Wellness living", d: "Dubai's first vitality community — built around an active, healthy lifestyle." },
  { t: "Metro on the way", d: "Close to the planned Dubai Metro Blue Line route in Silicon Oasis." },
];

const homes = [
  { beds: "3 & 4 bedrooms", title: "Townhouses", note: "Family homes on walkable, landscaped streets." },
  { beds: "4 bedrooms", title: "Twin Villas", note: "Semi-detached villas pairing space with privacy." },
  { beds: "3 & 4 bedrooms", title: "Standalone Villas", note: "Independent villas within green surroundings." },
];

const amenities = [
  "Green open spaces & parks",
  "World-class schools",
  "Shops & everyday retail",
  "Workplaces close to home",
  "Sports & play areas",
  "Community centre",
];

const drive = [
  { p: "Silicon Oasis centre", t: "5 min" },
  { p: "Leading schools & nurseries", t: "5 min" },
  { p: "Dubai Intl. Airport (DXB)", t: "20 min" },
  { p: "Dubai Outlet Mall", t: "15 min" },
  { p: "Downtown Dubai", t: "25 min" },
  { p: "Dubai Marina", t: "35 min" },
];

const faqs = [
  {
    q: "Where is The Grounds located?",
    a: "The Grounds by Aldar is in Dubai Silicon Oasis, an established master-planned district, moments from the upcoming Dubai Metro Blue Line.",
  },
  {
    q: "Who is the developer?",
    a: "The Grounds is by Aldar, in partnership with Dubai Holding — a trusted, government-backed developer.",
  },
  {
    q: "What home types are available?",
    a: "1,800 homes in total: 3 & 4-bedroom townhouses, 4-bedroom twin villas, and 3 & 4-bedroom standalone villas.",
  },
  {
    q: "When is the launch?",
    a: "The launch is expected in the first week of December. Register now to be notified the moment it goes live.",
  },
  {
    q: "What is the price and payment plan?",
    a: "Prices and the payment plan are released at launch. Register your interest and our advisor will share them the moment they are announced.",
  },
  {
    q: "Is it a gated community?",
    a: "Yes — The Grounds is a private, gated, family-focused community set within green open spaces.",
  },
  {
    q: "Does buying here qualify me for a Golden Visa?",
    a: "Eligible UAE property purchases may qualify you for the UAE Golden Visa. Ask our advisor about the latest criteria.",
  },
  {
    q: "How do I secure a home?",
    a: "Register your interest now for priority access ahead of the public launch — our advisor will guide you through every step.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow text-[11px] text-gold">{children}</p>;
}

function CtaLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#register"
      className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold-soft transition-colors hover:text-gold"
    >
      {children}
      <span aria-hidden>→</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />

        {/* ── Why ───────────────────────────────────────────────── */}
        <section id="community" className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Eyebrow>Why The Grounds</Eyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-cream sm:text-5xl">
              A calmer, greener way to live in Dubai
            </h2>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {why.map((c) => (
                <div
                  key={c.t}
                  className="rounded-2xl border border-line bg-panel p-7 transition-colors hover:border-gold/40"
                >
                  <h3 className="font-display text-xl text-cream">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.d}</p>
                </div>
              ))}
            </div>
            <CtaLink>Get the masterplan &amp; brochure</CtaLink>
          </div>
        </section>

        {/* ── Homes ─────────────────────────────────────────────── */}
        <section className="border-t border-line bg-canvas-2">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Eyebrow>The Homes</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-5xl">
              Choose your home
            </h2>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {homes.map((h) => (
                <div key={h.title} className="rounded-2xl border border-line bg-panel p-8">
                  <span className="eyebrow text-[10px] text-gold/80">{h.beds}</span>
                  <h3 className="mt-3 font-display text-2xl text-cream">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{h.note}</p>
                  <p className="mt-5 text-sm font-medium text-gold-soft">Price on request</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-gold/25 bg-forest/25 p-7 sm:p-8">
              <h3 className="font-display text-2xl text-cream">
                Payment plan announced at launch
              </h3>
              <p className="mt-2 max-w-2xl text-sage">
                Register now to receive the payment plan, home types and full
                details the moment they are released.
              </p>
            </div>
            <CtaLink>Get the full details</CtaLink>
          </div>
        </section>

        {/* ── Amenities ─────────────────────────────────────────── */}
        <section id="lifestyle" className="contours border-t border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Eyebrow>Amenities</Eyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-cream sm:text-5xl">
              Everything your family needs, close by
            </h2>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {amenities.map((a) => (
                <div key={a} className="bg-canvas p-8">
                  <h3 className="font-display text-xl text-cream">{a}</h3>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted/70">All images are artistic impressions.</p>
            <CtaLink>Get all images &amp; layouts</CtaLink>
          </div>
        </section>

        {/* ── Location ──────────────────────────────────────────── */}
        <section id="location" className="border-t border-line bg-canvas-2">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Eyebrow>Location</Eyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-cream sm:text-5xl">
              Dubai Silicon Oasis, minutes from it all
            </h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {drive.map((d) => (
                <div key={d.p} className="flex items-center justify-between gap-4 bg-canvas p-6">
                  <span className="text-sm text-cream">{d.p}</span>
                  <span className="font-display text-lg text-gold-soft">{d.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted/70">All drive times are approximate.</p>
            <CtaLink>Book a free consultation</CtaLink>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────── */}
        <section className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-5xl">
              Questions buyers ask
            </h2>
            <div className="mt-12 divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group px-1 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-cream">
                    {f.q}
                    <span className="text-gold transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
            <CtaLink>Ask an advisor</CtaLink>
          </div>
        </section>

        {/* ── Register (primary) ────────────────────────────────── */}
        <section id="register" className="hero-bg border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Register your interest</Eyebrow>
              <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-5xl">
                Be first in line at launch
              </h2>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-sage">
                Leave your details and get the masterplan, home types and launch
                information for {SITE.name} in one call — ahead of the public
                launch in the first week of December.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-muted">
                {[
                  "Priority access ahead of public launch",
                  "Masterplan & home-type information",
                  "A dedicated advisor as your point of contact",
                ].map((li) => (
                  <li key={li} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {li}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <RegisterForm submitLabel="Register my interest" variant="panel" />
            </div>
          </div>
        </section>

        {/* ── Disclaimer ────────────────────────────────────────── */}
        <section className="border-t border-line bg-canvas-2">
          <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8">
            <p className="text-center text-xs leading-relaxed text-muted/70">
              Prices, payment plan, layouts and handover are indicative and
              subject to change by the developer. This is not the official
              developer website. Images and details are for illustration only.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
