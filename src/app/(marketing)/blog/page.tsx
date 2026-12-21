import type { Metadata } from "next";
import { BlogCards } from "@/components/content/blog-cards";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { JsonLd, SITE, breadcrumbLd, pageGraph, webPageLd } from "@/components/content/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { BLOG_POSTS } from "@/content/blog";

export const metadata: Metadata = {
  title: "EndureQR Blog: QR Code Fixes, How-tos and Ideas",
  description: "Practical posts on QR codes: why a code won't scan and how to fix it, which link to put in a code, and ideas for print, packaging and events.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: "EndureQR Blog" }] } },
};

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

export default function BlogIndexPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd(CRUMBS)} />
      <JsonLd
        data={pageGraph(webPageLd({ path: "/blog", name: "EndureQR Blog", description: String(metadata.description), type: "CollectionPage", mainEntity: `${SITE}/blog#list` }), {
          "@type": "ItemList",
          "@id": `${SITE}/blog#list`,
          numberOfItems: BLOG_POSTS.length,
          itemListElement: BLOG_POSTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/blog/${p.slug}`, name: p.h1 })),
        })}
      />
      <section aria-labelledby="blog-title" className="noise bg-grid relative isolate overflow-hidden pb-24 pt-28 sm:pt-36 lg:pb-32">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumbs items={CRUMBS} />
          <SectionHeading
            as="h1"
            id="blog-title"
            immediate
            className="mt-6"
            title="The EndureQR *blog.*"
            intro="Fixes for codes that won't scan, the right link for each job, and ideas for putting QR codes to work. Every fact is checked against its source."
          />
          <div className="mt-16"><BlogCards posts={BLOG_POSTS} /></div>
        </div>
      </section>
      <CtaBand title="Make one now, free." body="No sign-up and no watermark. Add your logo, then download PNG, SVG, JPEG or PDF." href="/qr-code-generator" cta="Open the generator" />
    </main>
  );
}
