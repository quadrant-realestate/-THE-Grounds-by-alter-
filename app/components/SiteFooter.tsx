import Link from "next/link";
import { CONTACT_EMAIL, SITE, whatsappLink } from "../lib/site";

const YEAR = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className="border-t border-line-dark bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-3xl font-semibold text-cream">
                The Grounds
              </span>
              <span className="eyebrow mt-1 text-[10px] text-gold-soft">by Aldar</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-green-soft/80">
              {SITE.tagline} — a gated community of townhouses and villas in{" "}
              {SITE.location}, by Aldar in partnership with {SITE.partner}.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <Link
              href="/register"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-gold-deep"
            >
              Register your interest
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-soft transition-colors hover:text-cream"
            >
              Chat on WhatsApp
            </a>
            {CONTACT_EMAIL && (
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-green-soft hover:text-cream">
                {CONTACT_EMAIL}
              </a>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-line-dark pt-6">
          <p className="text-xs leading-relaxed text-green-soft/60">
            This website is an independent project information and
            interest-registration page for The Grounds by Aldar. All trademarks,
            project names and imagery are the property of their respective
            owners. Imagery shown is for illustration only and may not depict the
            actual project. Details are indicative and subject to change by the
            developer. This is not the official developer website.
          </p>
          <p className="mt-4 text-xs text-green-soft/50">
            © {YEAR} The Grounds by Aldar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
