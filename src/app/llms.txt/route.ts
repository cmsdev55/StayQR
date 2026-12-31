import { COMPANY } from "@/content/company";
import { COMPETITORS } from "@/content/competitors";
import { FEATURE_PAGES } from "@/content/feature-pages";
import { INDUSTRIES } from "@/content/industries";
import { GUIDES } from "@/content/guides";
import { QR_TYPES } from "@/lib/qr-types";
import { QR_TYPE_PAGES } from "@/content/qr-type-pages";
import { LIFETIME, PRO } from "@/content/plans";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Headings mark accent words with *stars*; plain text here. */
const plain = (s: string) => s.replace(/\*/g, "");

/** llms.txt (llmstxt.org): a plain map of the site for AI assistants. Optional; search engines ignore it. */
export function GET() {
  const body = `# EndureQR

> EndureQR makes QR codes that keep working. The free generator creates static QR codes (links, WiFi, contact cards, WhatsApp and ${QR_TYPES.length - 4} more types) with no sign-up, no watermark and no expiry. Dynamic codes can be edited after printing and come with scan analytics and iPhone/Android smart redirects; a free account includes one, paid plans make them unlimited, and dynamic codes keep redirecting even after you cancel.

Pricing: free static codes and one free dynamic code; Pro $${PRO.monthly}/month or $${PRO.yearly}/year; Lifetime $${LIFETIME} once. Contact: ${COMPANY.email.hello}.

## Free QR code generators

- [QR code generator](${SITE_URL}/qr-code-generator): every type, logo, frames, PNG/SVG/JPEG/PDF downloads
- [QR code scanner](${SITE_URL}/qr-code-scanner): read a QR code from an image or screenshot in the browser (nothing uploaded) and see whether it is a direct code or a QR service's short link
- [Sample QR codes](${SITE_URL}/sample-qr-codes): free static test codes for every type (link, WiFi, vCard, email, phone, SMS, location, event, text) with placeholder data
- [Printable QR code templates](${SITE_URL}/qr-code-templates): free print-ready signs made in the browser: WiFi sign, folding table tent for menus, review cards (4 per sheet), scan-to-pay sign; A4 or US Letter, print/PDF or SVG
- [QR code size calculator](${SITE_URL}/qr-code-size-calculator): minimum print size from the real module count of your content and the scanning distance (10:1 rule; 0.8 mm modules everyday, 0.4 mm professional), with margin and 300 DPI pixels
- [WhatsApp link generator](${SITE_URL}/whatsapp-link-generator): makes a wa.me click-to-chat link (number in international format, optional prefilled message, or a no-number share link) with copy, test and a QR code
- [Barcode generator](${SITE_URL}/barcode-generator): free EAN-13, UPC-A, EAN-8, UPC-E, ISBN (with price add-on), Code 128, Code 39 (optional mod 43), ITF-14, PDF417 and Data Matrix barcodes, check digit added, PNG or SVG download, in the browser; per-type pages for [ISBN](${SITE_URL}/barcode-generator/isbn), [PDF417](${SITE_URL}/barcode-generator/pdf417) and [Code 39](${SITE_URL}/barcode-generator/code-39)
${QR_TYPE_PAGES.map((p) => `- [${p.h1}](${SITE_URL}/qr-code-generator/${p.slug}): ${p.description}`).join("\n")}

## Dynamic codes and features

${FEATURE_PAGES.map((p) => `- [${plain(p.h1)}](${SITE_URL}/${p.slug}): ${p.description}`).join("\n")}

## Guides

- [All QR code guides](${SITE_URL}/guides): every guide, grouped by topic
${GUIDES.map((g) => `- [${g.h1}](${SITE_URL}/guides/${g.slug}): ${g.description}`).join("\n")}

## By industry

${INDUSTRIES.map((i) => `- [QR codes for ${i.name.toLowerCase()}](${SITE_URL}/industries/${i.slug}): ${i.metaDescription}`).join("\n")}

## Compared with other QR services

${COMPETITORS.map((c) => `- [${c.name} alternative](${SITE_URL}/alternatives/${c.slug}): ${plain(c.headline)}`).join("\n")}

## Product

- [Pricing](${SITE_URL}/pricing): plans, feature matrix and billing FAQ
- [About](${SITE_URL}/about): why EndureQR exists, who runs it and what it promises
- [Contact](${SITE_URL}/contact): support and privacy email
- [Terms](${SITE_URL}/terms) and [Privacy](${SITE_URL}/privacy)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
