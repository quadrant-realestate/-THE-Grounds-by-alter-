import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import RegisterForm from "./components/RegisterForm";
import WhatsAppButton from "./components/WhatsAppButton";
import SiteFooter from "./components/SiteFooter";
import { SITE } from "./lib/site";

const homeTypes = [
  {
    title: "Townhouses",
    detail: "3 & 4 bedroom",
    body: "Spacious family townhouses opening onto landscaped, walkable streets.",
  },
  {
    title: "Twin Villas",
    detail: "4 bedroom",
    body: "Semi-detached villas that pair generous living space with privacy.",
  },
  {
    title: "Standalone Villas",
    detail: "3 & 4 bedroom",
    body: "Independent villas set within the community's green open spaces.",
  },
];

const lifestyle = [
  { t: "Green open spaces", d: "Parks and landscaped grounds to move, breathe and recharge." },
  { t: "Shops & retail", d: "Everyday essentials and retail woven into the neighbourhood." },
  { t: "Workplaces", d: "Space to work close to home, seamlessly connected." },
  { t: "World-class schools", d: "Education at the heart of the masterplan." },
  { t: "Wellness & outdoor living", d: "A community designed around an active, healthy lifestyle." },
  { t: "Gated & secure", d: "A private, gated community for peace of mind." },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow text-[11px] text-gold">{children}</p>;
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />

        {/* ── About ─────────────────────────────────────────────── */}
        <section className="relative border-t border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <SectionEyebrow>A new way to live</SectionEyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-cream sm:text-5xl">
              A community designed around wellness and outdoor living
            </h2>
            <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-sage">
              Aldar, in partnership with {SITE.partner}, is introducing{" "}
              <span className="text-cream">The Grounds</span> — a masterplanned
              community that brings homes, shops and workspaces together with
              green open spaces for residents to enjoy every day. Everything you
              need, seamlessly connected, from a trusted government-backed
              developer.
            </p>
          </div>
        </section>

        {/* ── The Community / Home types ────────────────────────── */}
        <section id="community" className="border-t border-line bg-canvas-2">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionEyebrow>The Community</SectionEyebrow>
                <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-5xl">
                  1,800 homes. One connected community.
                </h2>
              </div>
              <p className="max-w-sm text-sage">
                A curated mix of townhouses and villas set within landscaped,
                gated surroundings in Dubai Silicon Oasis.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {homeTypes.map((h) => (
                <div
                  key={h.title}
                  className="group rounded-2xl border border-line bg-panel p-8 transition-colors hover:border-gold/40"
                >
                  <span className="eyebrow text-[10px] text-gold/80">{h.detail}</span>
                  <h3 className="mt-3 font-display text-2xl text-cream">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{h.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Lifestyle ─────────────────────────────────────────── */}
        <section id="lifestyle" className="contours border-t border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <SectionEyebrow>Everything you need</SectionEyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-cream sm:text-5xl">
              Homes, workplaces, schools &amp; retail — seamlessly connected
            </h2>

            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {lifestyle.map((f) => (
                <div key={f.t} className="bg-canvas p-8">
                  <h3 className="font-display text-xl text-cream">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Location ──────────────────────────────────────────── */}
        <section id="location" className="border-t border-line bg-canvas-2">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <SectionEyebrow>Location</SectionEyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-cream sm:text-5xl">
              Rooted in Dubai Silicon Oasis
            </h2>
            <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-sage">
              The Grounds sits in one of Dubai&apos;s most connected growth
              corridors — Dubai Silicon Oasis — with direct access to major road
              networks and moments from the upcoming Blue Line Metro. A gated
              community close to schools, retail and the city&apos;s key
              destinations.
            </p>

            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {[
                { k: "Dubai Silicon Oasis", v: "An established, master-planned district" },
                { k: "Blue Line Metro", v: "Moments from the upcoming metro line" },
                { k: "Gated community", v: "Private, secure and family-focused" },
              ].map((i) => (
                <div key={i.k} className="rounded-2xl border border-line bg-panel p-7">
                  <h3 className="font-display text-xl text-gold-soft">{i.k}</h3>
                  <p className="mt-2 text-sm text-muted">{i.v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Register ──────────────────────────────────────────── */}
        <section id="register" className="hero-bg border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionEyebrow>Register your interest</SectionEyebrow>
              <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-5xl">
                Be first, ahead of the launch
              </h2>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-sage">
                The Grounds by Aldar is expected to launch in the first week of
                December. Register now to receive the masterplan, home types and
                launch details the moment they are released.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-muted">
                {[
                  "Priority access ahead of public launch",
                  "Masterplan & home-type information",
                  "Dedicated point of contact",
                ].map((li) => (
                  <li key={li} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {li}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-canvas/70 p-6 backdrop-blur-sm sm:p-8">
              <RegisterForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
