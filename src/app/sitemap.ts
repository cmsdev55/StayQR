import type { MetadataRoute } from "next";
import { COMPETITORS } from "@/content/competitors";
import { FEATURE_PAGES } from "@/content/feature-pages";
import { BLOG_POSTS } from "@/content/blog";
import { BARCODE_HUB, BARCODE_PAGES } from "@/content/barcodes";
import { GUIDES } from "@/content/guides";
import { INDUSTRIES } from "@/content/industries";
import { QR_TYPES } from "@/lib/qr-types";

import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

/** When the marketing pages' copy last changed. Bump it with the content, not on every deploy (guides carry their own date). */
const PAGES_UPDATED = "2026-11-23";
/** Type pages that got new in-depth content after PAGES_UPDATED. */
const TYPE_UPDATED: Partial<Record<string, string>> = { text: "2026-12-28", vcard: "2026-12-29", instagram: "2026-12-30", facebook: "2026-12-30" };
/** Terms and Privacy follow their effective date. */
const LEGAL_UPDATED = "2026-11-19";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified = PAGES_UPDATED) => ({ url: `${BASE}${path}`, lastModified });
  return [
    page(""),
    page("/pricing"),
    page("/qr-code-generator", "2026-11-25"),
    page("/qr-code-scanner", "2026-12-04"),
    page("/sample-qr-codes", "2026-12-04"),
    page("/qr-code-templates", "2026-11-24"),
    page("/qr-code-size-calculator", "2026-11-26"),
    page("/whatsapp-link-generator", "2026-11-26"),
    page("/embed-qr-code-generator", "2026-12-16"),
    page("/app", "2026-12-29"),
    page("/barcode-generator", BARCODE_HUB.updated),
    ...BARCODE_PAGES.map((p) => page(`/barcode-generator/${p.slug}`, p.updated)),
    ...FEATURE_PAGES.map((p) => page(`/${p.slug}`)),
    ...QR_TYPES.map((t) => page(`/qr-code-generator/${t.slug}`, TYPE_UPDATED[t.slug])),
    page("/qr-code-generator/rick-roll", "2026-12-04"),
    page("/guides", GUIDES.reduce((a, g) => (g.updated > a ? g.updated : a), "")),
    ...GUIDES.map((g) => page(`/guides/${g.slug}`, g.updated)),
    page("/blog", BLOG_POSTS.reduce((a, p) => (p.updated > a ? p.updated : a), "")),
    ...BLOG_POSTS.map((p) => page(`/blog/${p.slug}`, p.updated)),
    page("/about"),
    page("/contact"),
    page("/terms", LEGAL_UPDATED),
    page("/privacy", "2026-12-28"),
    ...INDUSTRIES.map((i) => page(`/industries/${i.slug}`, i.updated)),
    ...COMPETITORS.map((c) => page(`/alternatives/${c.slug}`)),
  ];
}
