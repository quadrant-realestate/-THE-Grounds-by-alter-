import Link from "next/link";

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p className={`eyebrow text-[11px] ${tone === "dark" ? "text-gold-soft" : "text-gold-deep"}`}>
      {children}
    </p>
  );
}

/** Call-to-action pill linking to the register page. */
export function Cta({ children, href = "/register" }: { children: React.ReactNode; href?: string }) {
  return (
    <Link
      href={href}
      className="mt-10 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-green transition-transform hover:-translate-y-0.5"
    >
      {children}
    </Link>
  );
}

/** Register CTA band placed at the foot of every content page. */
export function RegisterCta() {
  return (
    <section className="bg-green text-green-soft">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
        <p className="eyebrow text-[11px] text-gold-soft">Register your interest</p>
        <h2 className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl">
          Be first in line at launch
        </h2>
        <p className="mx-auto mt-4 max-w-md text-green-soft/85">
          Get the brochure, price list, floor plans and the 60/40 payment plan
          ahead of the public launch in the first week of December.
        </p>
        <Link
          href="/register"
          className="mt-8 inline-flex rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-green transition-transform hover:-translate-y-0.5"
        >
          Register your interest
        </Link>
      </div>
    </section>
  );
}
