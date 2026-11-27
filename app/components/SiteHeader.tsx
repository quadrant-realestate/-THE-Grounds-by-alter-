import { whatsappLink } from "../lib/site";

const nav = [
  { href: "#community", label: "The Community" },
  { href: "#lifestyle", label: "Lifestyle" },
  { href: "#location", label: "Location" },
  { href: "#register", label: "Register" },
];

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-canvas/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="group flex flex-col leading-none">
          <span className="font-display text-xl font-semibold tracking-wide text-cream sm:text-2xl">
            The Grounds
          </span>
          <span className="eyebrow mt-0.5 text-[10px] text-sage/80">by Aldar</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-muted transition-colors hover:text-cream"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-gold/50 bg-gold/10 px-4 py-2 text-xs font-medium text-gold transition-colors hover:bg-gold hover:text-canvas sm:text-sm"
        >
          Enquire now
        </a>
      </div>
    </header>
  );
}
