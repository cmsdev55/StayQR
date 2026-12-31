import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { AD_SLOTS, AdSlot } from "@/components/ads/ad-slot";
import { BlogCards } from "@/components/content/blog-cards";
import { Block } from "@/components/content/blocks";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { FOUNDER_ID, JsonLd, ORG_ID, SITE, WEBSITE_ID, breadcrumbLd, founderLd, pageGraph } from "@/components/content/json-ld";
import { RelatedTypes } from "@/components/content/type-grid";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { BLOG_AUTHOR, BLOG_POSTS, blogPostBySlug } from "@/content/blog";
import type { GuideBlock } from "@/content/guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = blogPostBySlug((await params).slug);
  if (!p) return {};
  return {
    title: p.title.length + " · EndureQR".length > 60 ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    authors: [{ name: BLOG_AUTHOR.name, url: BLOG_AUTHOR.path }],
    openGraph: {
      type: "article",
      title: p.h1,
      description: p.description,
      publishedTime: p.published,
      modifiedTime: p.updated,
      authors: [BLOG_AUTHOR.name],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "EndureQR: QR codes that keep working after you cancel" }],
    },
  };
}

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export default async function BlogPostPage({ params }: Props) {
  const p = blogPostBySlug((await params).slug);
  if (!p) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: p.h1, path: `/blog/${p.slug}` },
  ];
  // Posts written as one H3 topic with H4 subtopics have no H2s: list the H4s instead.
  const h2s = p.body.filter((b): b is Extract<GuideBlock, { type: "h2" }> => b.type === "h2");
  const toc: (Extract<GuideBlock, { type: "h2" | "h4" }> & { id: string })[] = h2s.length ? h2s : p.body.filter((b): b is Extract<GuideBlock, { type: "h4" }> & { id: string } => b.type === "h4" && !!b.id);
  const adAfter = toc[2] ? p.body.indexOf(toc[2]) : -1;
  const more = BLOG_POSTS.filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <main>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={pageGraph(founderLd(), {
          "@type": "BlogPosting",
          "@id": `${SITE}/blog/${p.slug}#article`,
          headline: p.h1,
          description: p.description,
          datePublished: `${p.published}T09:00:00+05:00`,
          dateModified: `${p.updated}T09:00:00+05:00`,
          mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}/blog/${p.slug}` },
          isPartOf: { "@id": WEBSITE_ID },
          inLanguage: "en",
          image: `${SITE}/opengraph-image`,
          author: { "@id": FOUNDER_ID },
          publisher: { "@id": ORG_ID },
          citation: p.sources.map((s) => s.url),
        })}
      />

      <article aria-labelledby="post-title" className="pb-16 pt-28 sm:pt-36">
        <header className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow fade-up mt-8">{p.category}</p>
          <h1 id="post-title" className="fade-up mt-4 max-w-[24ch] font-display text-display-lg font-semibold text-fg [text-wrap:balance]">{p.h1}</h1>
          <p className="fade-up mt-5 max-w-[60ch] text-body-lg text-fg-muted" style={{ ["--d" as string]: "120ms" }}>{p.summary}</p>
          <div className="mt-6 font-mono text-[12px] text-fg-subtle">
            <p>
              By <Link href={BLOG_AUTHOR.path} className="text-fg-muted underline decoration-line-strong underline-offset-2 hover:text-fg">{BLOG_AUTHOR.name}</Link> · Published <time dateTime={p.published}>{fmt(p.published)}</time>
              {p.updated !== p.published && <> · Updated <time dateTime={p.updated}>{fmt(p.updated)}</time></>} · {p.readMinutes} min read
            </p>
          </div>
        </header>

        <div className="mx-auto mt-14 grid max-w-container grid-cols-1 gap-12 border-t border-line px-4 pt-14 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
            <p className="eyebrow">On this page</p>
            <ol className="mt-4 flex flex-col gap-2.5 border-l border-line pl-4">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-body-sm text-fg-muted transition-colors hover:text-fg">{h.text}</a>
                </li>
              ))}
            </ol>
            <Link href="/qr-code-generator" className="mt-8 hidden rounded-md border border-line bg-bg-raised p-4 text-body-sm text-fg-muted transition-colors hover:border-line-strong lg:block">
              <span className="block font-medium text-fg">Free QR code generator</span>
              No sign-up, no watermark. Logo, frames, PNG/SVG/PDF.
            </Link>
          </nav>

          <div className="flex max-w-[68ch] flex-col gap-5">
            {p.body.map((b, i) => (
              <div key={i} className="contents">
                {i === adAfter && <AdSlot slot={AD_SLOTS.guide} className="!px-0 py-4" minHeight={250} />}
                <Block b={b} />
              </div>
            ))}

            <section aria-labelledby="sources-title" className="mt-6 border-t border-line pt-6">
              <h2 id="sources-title" className="font-display text-h3 font-semibold text-fg">Sources</h2>
              <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 text-body-sm text-fg-muted">
                {p.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener" target="_blank" className="underline decoration-line-strong underline-offset-2 hover:text-fg">{s.label}</a>
                  </li>
                ))}
              </ol>
            </section>

            <aside aria-label="About the author" className="mt-4 rounded-md border border-line bg-bg-raised p-5">
              <div>
                <p className="font-medium text-fg">
                  <Link href={BLOG_AUTHOR.path} className="hover:underline">{BLOG_AUTHOR.name}</Link>
                  <span className="ml-2 text-body-sm font-normal text-fg-subtle">{BLOG_AUTHOR.role}</span>
                </p>
                <p className="mt-1 text-body-sm text-fg-muted">{BLOG_AUTHOR.bio}</p>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section aria-labelledby="tools-title" className="border-t border-line py-20 lg:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <h2 id="tools-title" className="font-display text-display-md font-semibold text-fg">Try it free</h2>
          <div className="mt-8"><RelatedTypes slugs={p.relatedTools} /></div>
        </div>
      </section>

      <Faq items={p.faq} id="post-faq" title="Quick *answers.*" />

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-line py-20 lg:py-24">
          <div className="mx-auto max-w-container px-4 sm:px-6">
            <h2 id="more-title" className="font-display text-display-md font-semibold text-fg">More from the blog</h2>
            <div className="mt-8"><BlogCards posts={more} /></div>
          </div>
        </section>
      )}

      <CtaBand />
    </main>
  );
}
