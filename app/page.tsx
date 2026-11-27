import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import RegisterForm from "./components/RegisterForm";
import WhatsAppButton from "./components/WhatsAppButton";
import SiteFooter from "./components/SiteFooter";
import { SITE, whatsappLink } from "./lib/site";

const why = [
  { t: "Private gardens", d: "Every home opens to its own garden and shaded terrace." },
  { t: "Walkable streets", d: "Designed for people first, with safe paths for kids and families." },
  { t: "Parks and trails", d: "Landscaped parks, play areas and walking trails across the community." },
  { t: "Metro on the way", d: "On the route of the planned Dubai Metro Blue Line." },
];

const homes = [
  { img: "townhouse", beds: "3 & 4 bedrooms", title: "Townhouses", price: "Released at launch" },
  { img: "villa", beds: "3 & 4 bedrooms", title: "Standalone Villas", price: "On request" },
  { img: "villa-pool", beds: "4 bedrooms", title: "Twin Villas", price: "On request" },
];

const amenities = [
  { img: "pool", t: "Swimming pools" },
  { img: "trail", t: "Parks & trails" },
  { img: "park", t: "Open green spaces" },
  { img: "workplace", t: "Community & retail" },
  { img: "private-garden", t: "Private gardens" },
  { img: "wellness", t: "Play & wellness" },
];

const location: [string, string][] = [
  ["Dubai Silicon Oasis HQ", "5 min"],
  ["Dubai Int'l Academic City", "5 min"],
  ["GEMS Wellington Academy", "7 min"],
  ["Dubai Outlet Mall", "15 min"],
  ["DXB Airport", "20 min"],
  ["Dubai Festival City", "20 min"],
  ["Downtown & The Dubai Mall", "25 min"],
  ["Dubai Marina", "35 min"],
];

const faqs = [
  { q: "Where is The Grounds located?", a: "The Grounds by Aldar is in Dubai Silicon Oasis, an established master-planned district near Dubai International Academic City, moments from the upcoming Dubai Metro Blue Line and around 20 minutes from DXB." },
  { q: "Who is the developer?", a: "The Grounds is by Aldar, in partnership with Dubai Holding — a trusted, government-backed developer." },
  { q: "What is the expected price?", a: "Prices are released at launch. Register now and our advisor will share the price list the moment it is announced." },
  { q: "What home types are available?", a: "1,800 homes in total: 3 & 4-bedroom townhouses, 4-bedroom twin villas, and 3 & 4-bedroom standalone villas." },
  { q: "When is the launch?", a: "The launch is expected in the first week of December. Register now to be notified the moment it goes live." },
  { q: "What is the payment plan and handover date?", a: "The payment plan is released at launch, with handover expected Q2 2030. Register to receive the full details first." },
  { q: "Does buying here qualify me for a Golden Visa?", a: "Eligible UAE property purchases may qualify you for the UAE Golden Visa. Ask our advisor about the latest criteria." },
  { q: "How do I secure a home?", a: "Register your interest now for priority access ahead of the public launch — our advisor will guide you through every step." },
];

function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`eyebrow text-[11px] ${tone === "dark" ? "text-gold-soft" : "text-gold-deep"}`}>
      {children}
    </p>
  );
}

function Cta({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      className="mt-10 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />

        {/* ── Why ────────────────────────────────────────────────── */}
        <section id="why" className="bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8">
            <Eyebrow>Why The Grounds</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
              A calmer, greener way to live in Dubai
            </h2>
            <div className="mt-14 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
              {why.map((w) => (
                <div key={w.t} className="rounded-2xl border border-line-light bg-cream-2 p-7">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                    <span className="h-2 w-2 rounded-full bg-gold" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-ink">{w.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.d}</p>
                </div>
              ))}
            </div>
            <Cta href="#register">Download the brochure</Cta>
          </div>
        </section>

        {/* ── Homes & prices ─────────────────────────────────────── */}
        <section id="homes" className="bg-green text-green-soft">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Eyebrow tone="dark">Homes &amp; prices</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-5xl">
              Choose your home
            </h2>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {homes.map((h) => (
                <div key={h.title} className="overflow-hidden rounded-2xl border border-line-dark bg-green-2">
                  <img src={`/img/${h.img}.jpg`} alt={h.title} className="h-52 w-full object-cover" />
                  <div className="p-6">
                    <span className="eyebrow text-[10px] text-gold-soft">{h.beds}</span>
                    <h3 className="mt-2 font-display text-2xl text-cream">{h.title}</h3>
                    <p className="mt-4 text-xs uppercase tracking-wide text-green-soft/60">Expected price</p>
                    <p className="text-sm font-medium text-gold-soft">{h.price}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-line-dark bg-green-2 p-7 sm:p-8">
              <h3 className="font-display text-2xl text-cream">Payment plan announced at launch</h3>
              <p className="mt-2 max-w-2xl text-green-soft/80">
                Register now to get the payment plan and price list the moment they are released.
              </p>
              <a
                href="#register"
                className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-gold-deep"
              >
                Get the full price list
              </a>
            </div>
          </div>
        </section>

        {/* ── Amenities ──────────────────────────────────────────── */}
        <section id="amenities" className="bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Eyebrow>Amenities</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-5xl">
              Everything your family needs, close by
            </h2>
            <p className="mt-4 max-w-xl text-ink-soft">
              Landscaped, walkable and built around an active, outdoor lifestyle.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {amenities.map((a) => (
                <div key={a.t} className="group relative overflow-hidden rounded-2xl">
                  <img src={`/img/${a.img}.jpg`} alt={a.t} className="h-44 w-full object-cover sm:h-52" />
                  <div className="absolute inset-0 bg-gradient-to-t from-green/80 to-transparent" />
                  <p className="absolute bottom-3 left-4 font-display text-lg text-cream">{a.t}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-ink-soft/70">
              All images are artistic impressions and may not depict the actual project.
            </p>
            <Cta href="#register">Get all images &amp; layouts</Cta>
          </div>
        </section>

        {/* ── Location ───────────────────────────────────────────── */}
        <section id="location" className="bg-cream-2">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <Eyebrow>Location</Eyebrow>
              <h2 className="mt-5 font-display text-3xl leading-tight text-ink sm:text-5xl">
                Dubai Silicon Oasis, minutes from it all
              </h2>
              <dl className="mt-10 divide-y divide-line-light border-y border-line-light">
                {location.map(([place, time]) => (
                  <div key={place} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="text-sm text-ink-soft">{place}</dt>
                    <dd className="font-medium text-ink">{time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-ink-soft/70">All drive times are approximate.</p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5"
              >
                Book a free site visit
              </a>
            </div>
            <img
              src="/img/skyline.jpg"
              alt="Dubai skyline seen from Dubai Silicon Oasis"
              className="h-72 w-full rounded-3xl object-cover lg:h-[28rem]"
            />
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────── */}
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

        {/* ── Register ───────────────────────────────────────────── */}
        <section id="register" className="bg-green text-green-soft">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow tone="dark">Register your interest</Eyebrow>
              <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-5xl">
                Be first in line at launch
              </h2>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-green-soft/90">
                Leave your details and get the brochure, price list, floor plans
                and payment plan — ahead of the public launch in the first week of
                December.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-green-soft/80">
                {[
                  "Priority access ahead of public launch",
                  "Masterplan, price list & floor plans",
                  "A dedicated advisor as your point of contact",
                ].map((li) => (
                  <li key={li} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {li}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line-dark bg-cream p-6 sm:p-8">
              <RegisterForm submitLabel="Register my interest" />
            </div>
          </div>
        </section>

        {/* ── Disclaimer ─────────────────────────────────────────── */}
        <section className="bg-green">
          <div className="mx-auto max-w-4xl px-5 pb-10 sm:px-8">
            <p className="text-center text-xs leading-relaxed text-green-soft/50">
              Prices, payment plan, layouts and handover are indicative and
              subject to change by the developer. Imagery is for illustration
              only. This is not the official developer website.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
