const nav = [
  { href: "#why", label: "Why" },
  { href: "#homes", label: "Homes" },
  { href: "#amenities", label: "Amenities" },
  { href: "#location", label: "Location" },
];

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line-light/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-display text-xl font-semibold tracking-wide text-ink sm:text-[1.6rem]">
            The Grounds
          </span>
          <span className="eyebrow mt-0.5 text-[10px] text-gold-deep">by Aldar</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#register"
          className="rounded-full bg-gold px-5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-gold-deep sm:text-sm"
        >
          Register
        </a>
      </div>
    </header>
  );
}
