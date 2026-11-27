import Image from "next/image";
import { SITE } from "../lib/site";
import RegisterForm from "./RegisterForm";

const stats: [string, string][] = [
  ["Expected price", "Released at launch"],
  ["Launch", "First week of December"],
  ["Homes", "3 & 4 bedroom"],
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background render */}
      <Image
        src="/img/grounds-render.jpg"
        alt="Aerial view of The Grounds — a green community of townhouses and villas around a central park"
        fill
        priority
        sizes="100vw"
        className="kenburns object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-green/95 via-green/75 to-green/45" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pt-32">
        {/* Left — headline + stats */}
        <div>
          <p className="eyebrow rise text-[11px] text-gold-soft sm:text-xs">
            New Launch · {SITE.location}
          </p>
          <h1 className="rise mt-4 max-w-xl font-display text-[2.6rem] font-semibold leading-[1.03] text-cream [animation-delay:120ms] sm:text-6xl">
            Townhouses &amp; villas <span className="text-gold-soft">surrounded by green</span>
          </h1>
          <p className="rise mt-5 max-w-lg text-lg font-light leading-relaxed text-green-soft [animation-delay:220ms]">
            Aldar&apos;s newest Dubai community, in partnership with {SITE.partner}.
            Private gardens, parks and walking trails in Dubai Silicon Oasis —
            around 20 minutes from DXB.
          </p>

          <dl className="rise mt-9 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-2xl border border-cream/20 bg-cream/10 text-center [animation-delay:320ms]">
            {stats.map(([k, v]) => (
              <div
                key={k}
                className="bg-green/30 px-2 py-3.5 backdrop-blur-sm sm:px-3 sm:py-4"
              >
                <dt className="eyebrow text-[9px] text-gold-soft">{k}</dt>
                <dd className="mt-1.5 font-display text-sm leading-tight text-cream sm:text-lg">
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          <p className="rise mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-green-soft/90 [animation-delay:400ms]">
            <span>1,800 homes</span>
            <span aria-hidden>·</span>
            <span>Aldar × {SITE.partner}</span>
            <span aria-hidden>·</span>
            <span>Blue Line Metro nearby</span>
          </p>
        </div>

        {/* Right — lead capture */}
        <div className="rise rounded-3xl border border-cream/25 bg-cream p-6 shadow-2xl shadow-green/40 [animation-delay:240ms] sm:p-7">
          <h2 className="font-display text-2xl text-ink">Get the price list first</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            Register now for early access to launch prices and the masterplan.
          </p>
          <div className="mt-5">
            <RegisterForm submitLabel="Pre-register now" />
          </div>
        </div>
      </div>

      {/* Scroll-down cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex">
        <svg
          className="scroll-cue h-6 w-6 text-cream/70"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 10l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
}
