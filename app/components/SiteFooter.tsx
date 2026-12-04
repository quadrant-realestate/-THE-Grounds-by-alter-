import Link from "next/link";
import { BLOGS_LIVE, CONTACT_EMAIL, PHONE, SITE } from "../lib/site";

const YEAR = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className="border-t border-line-dark bg-green text-green-soft">
      <div className="mx-auto max-w-6xl px-5 py-16 pb-28 sm:px-8 lg:pb-16">
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-3xl font-semibold text-cream">
                The Grounds
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-green-soft/80">
              {SITE.tagline} — a gated community of townhouses and villas in{" "}
              {SITE.location}.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <Link
              href="/register"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-green transition-colors hover:bg-gold-deep"
            >
              Register your interest
            </Link>
            <a href={`tel:${PHONE.tel}`} className="text-sm text-green-soft hover:text-cream">
              Call {PHONE.display}
            </a>
            {CONTACT_EMAIL && (
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-green-soft hover:text-cream">
                {CONTACT_EMAIL}
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Explore" className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-green-soft/80">
          <Link href="/villas-dubai-silicon-oasis" className="hover:text-cream">Villas in Dubai Silicon Oasis</Link>
          <Link href="/townhouses-dubai-silicon-oasis" className="hover:text-cream">Townhouses in Dubai Silicon Oasis</Link>
          <Link href="/off-plan-near-dubai-academic-city" className="hover:text-cream">Off-plan near Academic City</Link>
          <Link href="/off-plan-villas-dubai" className="hover:text-cream">Off-plan villas in Dubai</Link>
          <Link href="/off-plan-townhouses-dubai" className="hover:text-cream">Off-plan townhouses in Dubai</Link>
          <Link href="/dubai-silicon-oasis" className="hover:text-cream">Dubai Silicon Oasis area guide</Link>
          <Link href="/new-townhouse-launches-dubai-2026" className="hover:text-cream">New townhouse launch</Link>
          <Link href="/dubai-metro-blue-line-silicon-oasis" className="hover:text-cream">Blue Line Metro</Link>
          {BLOGS_LIVE && <Link href="/blog" className="hover:text-cream">Blogs</Link>}
          <Link href="/why" className="hover:text-cream">Why buy</Link>
          <Link href="/amenities" className="hover:text-cream">Amenities</Link>
          <Link href="/faq" className="hover:text-cream">FAQ</Link>
        </nav>

        <div className="mt-8 border-t border-line-dark pt-6">
          <p className="text-xs leading-relaxed text-green-soft/60">
            This website is an independent project information and
            interest-registration page for The Grounds. All trademarks,
            project names and imagery are the property of their respective
            owners. Imagery shown is for illustration only and may not depict the
            actual project. Details are indicative and subject to change by the
            developer. This is not the official developer website.
          </p>
          <p className="mt-4 text-xs text-green-soft/70">
            © {YEAR} The Grounds. All rights reserved.{" "}
            <Link href="/privacy" className="underline hover:text-cream">Privacy</Link>
            {" · "}
            <Link href="/terms" className="underline hover:text-cream">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
