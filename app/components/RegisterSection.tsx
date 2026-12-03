import RegisterForm from "./RegisterForm";
import { Eyebrow } from "./ui";

export default function RegisterSection() {
  return (
    <section id="register" className="bg-green text-green-soft">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow tone="dark">Register your interest</Eyebrow>
          <h1 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-5xl">
            Be first in line at launch
          </h1>
          <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-green-soft/90">
            Leave your details and get the brochure, price list, floor plans and
            payment plan — ahead of the public launch in the first week of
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
  );
}
