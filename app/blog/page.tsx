import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import Link from "next/link";
import Image from "next/image";
import PageHero from "../components/PageHero";
import { Eyebrow, RegisterCta } from "../components/ui";
import { POSTS, formatDate } from "../lib/blog";
import { notFound } from "next/navigation";
import { BLOGS_LIVE, SITE, SITE_URL } from "../lib/site";

export const metadata: Metadata = pageMeta(
  "Blog: Guides to Living and Buying Here",
  "Guides to Dubai Silicon Oasis, townhouses and villas, buying off-plan in Dubai and life at The Grounds, with answers to common buyer questions.",
  "/blog",
);

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${SITE.name} Blogs`,
  url: `${SITE_URL}/blog`,
  blogPost: POSTS.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${SITE_URL}/blog/${p.slug}`,
    datePublished: p.date,
  })),
};

export default function Page() {
  if (!BLOGS_LIVE) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <PageHero
        img="blog-hero"
        eyebrow="Journal"
        title={<>Guides &amp; <span className="text-gold-soft">insights</span></>}
        subtitle="Area guides, buying tips and life at The Grounds, Dubai Silicon Oasis."
      />

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Eyebrow>Latest articles</Eyebrow>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            Plain-language guides for anyone considering a townhouse or villa in Dubai Silicon Oasis: what daily life in
            the area is like, how to choose between a townhouse and a villa, what a vitality community is, and a short
            checklist for buying off-plan in Dubai. For prices and the payment plan, see the{" "}
            <Link href="/prices" className="text-gold-deep underline">prices page</Link>.
          </p>
          <div data-rvl className="mt-10 grid gap-8 md:grid-cols-2">
            {POSTS.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="lift zoom group overflow-hidden rounded-2xl border border-line-light bg-cream-2"
              >
                <div className="relative h-56 w-full bg-green-2">
                  <Image
                    src={`/img/${p.img}.jpg`}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7">
                  <p className="eyebrow text-[10px] text-gold-deep">
                    {p.tag} · {p.readMins} min read
                  </p>
                  <h2 className="mt-3 font-display text-2xl leading-snug text-ink">{p.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.excerpt}</p>
                  <p className="mt-5 text-xs text-ink-soft/70">{formatDate(p.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RegisterCta />
    </>
  );
}
