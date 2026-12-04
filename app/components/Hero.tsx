import Image from "next/image";
import { SITE } from "../lib/site";
import RegisterForm from "./RegisterForm";

const chips = ["60/40 payment plan", "5% down payment", "Handover Q2 2030"];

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
      <div className="absolute inset-0 bg-gradient-to-r from-green/95 via-green/75 to-green/30" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pt-32">
        {/* Left — headline + stats */}
        <div>
          <p className="eyebrow rise text-[11px] text-gold-soft sm:text-xs">
            New Launch · {SITE.location}
          </p>
          <h1 className="rise mt-4 max-w-xl font-display text-[2.6rem] font-semibold leading-[1.03] text-white [animation-delay:120ms] sm:text-6xl">
            Townhouses &amp; villas <span className="text-gold-soft">surrounded by green</span>
          </h1>

          <div className="rise mt-7 inline-block max-w-full rounded-2xl border border-gold/60 bg-green/70 px-6 py-5 shadow-xl backdrop-blur-sm [animation-delay:220ms]">
            <p className="eyebrow text-[11px] text-gold-soft sm:text-xs">Townhouses starting from</p>
            <p className="mt-1 font-display text-5xl font-semibold leading-none text-white sm:text-7xl">
              AED <span className="text-gold-soft">2.65M</span>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li
                  key={c}
                  className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink sm:text-sm"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <p className="rise mt-6 max-w-lg text-lg leading-relaxed text-white [animation-delay:320ms]">
            A new gated community by Aldar with Dubai Holding: 3 &amp; 4 bedroom homes with private
            gardens, parks and walking trails in Dubai Silicon Oasis, around 20 minutes from DXB.
          </p>

          <p className="rise mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/90 [animation-delay:400ms]">
            <span>Launching first week of December</span>
            <span aria-hidden>·</span>
            <span>1,081 homes in phase 1</span>
            <span aria-hidden>·</span>
            <span>Blue Line Metro nearby</span>
          </p>
        </div>

        {/* Right — lead capture */}
        <div className="rise rounded-3xl border border-cream/25 bg-cream p-6 shadow-2xl shadow-green/40 [animation-delay:240ms] sm:p-7">
          <h2 className="font-display text-2xl text-ink">Get the price list first</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            60/40 payment plan with a 5% down payment. Register now for the full price list, floor plans and masterplan.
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
