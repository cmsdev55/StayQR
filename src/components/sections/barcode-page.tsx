import Link from "@/components/link";
import { Block } from "@/components/content/blocks";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { APP_ID, JsonLd, breadcrumbLd, pageGraph, webPageLd } from "@/components/content/json-ld";
import { BarcodeGenerator } from "@/components/sections/barcode-generator";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { SectionHeading } from "@/components/ui/section-heading";
import { BARCODE_HUB, BARCODE_PAGES, type BarcodePage } from "@/content/barcodes";
import type { GuideBlock } from "@/content/guides";

export const barcodePath = (p: BarcodePage) => (p.slug ? `/barcode-generator/${p.slug}` : "/barcode-generator");

/** Shared layout for the barcode generator hub and its per-type pages. */
export function BarcodePageView({ page }: { page: BarcodePage }) {
  const path = barcodePath(page);
  const crumbs = [
    { name: "Home", path: "/" },
    ...(page.slug ? [{ name: BARCODE_HUB.crumb, path: "/barcode-generator" }] : []),
    { name: page.crumb, path },
  ];
  // H2 sections, plus the in-depth H3 topic and its H4 subtopics (indented) when a page has them.
  const toc = page.body.filter(
    (b): b is Extract<GuideBlock, { type: "h2" | "h3" | "h4" }> & { id: string } =>
      (b.type === "h2" || b.type === "h3" || b.type === "h4") && !!b.id,
  );
  const others = [BARCODE_HUB, ...BARCODE_PAGES].filter((p) => p.slug !== page.slug);
  return (
    <main>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={pageGraph(webPageLd({ path, name: page.title, description: page.description, about: APP_ID }))} />

      <section aria-labelledby="bc-title" className="noise bg-grid relative isolate overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumbs items={crumbs} />
          <SectionHeading as="h1" id="bc-title" immediate className="mt-6" eyebrow="Free tool" title={page.h1} intro={page.intro} />
          <div className="mt-12">
            <h2 className="sr-only">Create your barcode</h2>
            <BarcodeGenerator initial={page.initial} only={page.only} />
          </div>
        </div>
      </section>

      <section aria-label="In depth" className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
            <p className="eyebrow">On this page</p>
            <ol className="mt-4 flex flex-col gap-2.5 border-l border-line pl-4">
              {toc.map((h) => (
                <li key={h.id} className={h.type === "h4" ? "hidden pl-3 lg:block" : undefined}>
                  <a href={`#${h.id}`} className={`text-body-sm transition-colors hover:text-fg ${h.type === "h4" ? "text-fg-subtle" : "text-fg-muted"}`}>{h.text}</a>
                </li>
              ))}
            </ol>
            <p className="eyebrow mt-10">More barcode tools</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {others.map((p) => (
                <li key={p.slug || "hub"}>
                  <Link href={barcodePath(p)} className="text-body-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{p.slug ? `${p.crumb} generator` : "All barcode types"}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex max-w-[68ch] flex-col gap-5">
            {page.body.map((b, i) => <Block key={i} b={b} />)}
          </div>
        </div>
      </section>

      <Faq items={page.faq} title="Barcode *questions.*" />
      <CtaBand
        title="Need a code that opens a link?"
        body="Make a free QR code for your website, menu, WiFi or reviews, with your logo and colours, or a dynamic one you can change after printing."
        href="/qr-code-generator"
        cta="Make a QR code"
      />
    </main>
  );
}
