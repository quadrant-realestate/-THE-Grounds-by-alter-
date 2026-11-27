import { CONTACT_EMAIL, SITE, whatsappLink } from "../lib/site";

// Computed once at build time (avoids an unstable `new Date()` during render).
const YEAR = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-canvas-2">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-semibold text-cream">
                The Grounds
              </span>
              <span className="eyebrow mt-1 text-[10px] text-sage/80">by Aldar</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {SITE.tagline} — a gated community of townhouses and villas in{" "}
              {SITE.location}, by Aldar in partnership with {SITE.partner}.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="eyebrow text-[11px] text-sage/70">Enquiries</span>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream transition-colors hover:text-gold"
            >
              Chat on WhatsApp
            </a>
            {CONTACT_EMAIL && (
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-cream transition-colors hover:text-gold">
                {CONTACT_EMAIL}
              </a>
            )}
            <a href="#register" className="text-cream transition-colors hover:text-gold">
              Register your interest
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="text-xs leading-relaxed text-muted/80">
            This website is an independent project information and
            interest-registration page for The Grounds by Aldar. All trademarks,
            project names and imagery are the property of their respective
            owners. Renders, descriptions and details are indicative and subject
            to change by the developer. This is not the official developer
            website.
          </p>
          <p className="mt-4 text-xs text-muted/60">
            © {YEAR} The Grounds by Aldar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
