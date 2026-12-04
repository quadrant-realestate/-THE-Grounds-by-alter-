import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../components/PageHero";
import { Eyebrow, RegisterCta } from "../../components/ui";
import { POSTS, formatDate, getPost } from "../../lib/blog";
import { BLOGS_LIVE, SITE, SITE_URL } from "../../lib/site";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!BLOGS_LIVE || !post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.date,
      images: [{ url: `/img/${post.img}.jpg` }],
      url: `/blog/${post.slug}`,
      siteName: SITE.name,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [`/img/${post.img}.jpg`],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!BLOGS_LIVE || !post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      image: `${SITE_URL}/img/${post.img}.jpg`,
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE.name },
      publisher: { "@type": "Organization", name: SITE.name },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <PageHero
        img={post.img}
        eyebrow={`${post.tag} · ${post.readMins} min read`}
        title={post.title}
        subtitle={formatDate(post.date)}
      />

      <article className="bg-cream">
        <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
          <div className="rounded-2xl border border-line-light bg-cream-2 p-6">
            <p className="eyebrow text-[10px] text-gold-deep">In brief</p>
            <p className="mt-3 leading-relaxed text-ink">{post.answer}</p>
          </div>
          {post.body.map((b, i) => {
            if (b.type === "h2") {
              return (
                <h2 key={i} className="mt-12 font-display text-3xl leading-tight text-ink first:mt-0">
                  {b.text}
                </h2>
              );
            }
            if (b.type === "ul") {
              return (
                <ul key={i} className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-gold">
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="mt-5 leading-relaxed text-ink-soft">
                {b.text}
              </p>
            );
          })}
        </div>
      </article>

      <section className="bg-cream-2">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <Eyebrow>Questions</Eyebrow>
          <div className="mt-6 divide-y divide-line-light border-y border-line-light">
            {post.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="font-display text-lg text-ink">{f.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <Eyebrow>Related pages</Eyebrow>
          <ul className="mt-6 divide-y divide-line-light border-y border-line-light">
            {post.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="block py-4 text-ink hover:text-gold-deep">
                  {r.label} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream-2">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <Eyebrow>Keep reading</Eyebrow>
          <ul className="mt-6 divide-y divide-line-light border-y border-line-light">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block py-5 font-display text-xl text-ink hover:text-gold-deep">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-soft">
            <Link href="/blog" className="text-gold-deep underline">All articles</Link>
            {" · "}
            <Link href="/homes" className="text-gold-deep underline">The homes</Link>
            {" · "}
            <Link href="/faq" className="text-gold-deep underline">FAQ</Link>
          </p>
        </div>
      </section>

      <RegisterCta />
    </>
  );
}
