import type { Metadata } from "next";
import Link from "@/components/link";
import { Block } from "@/components/content/blocks";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { APP_ID, JsonLd, breadcrumbLd, pageGraph, webPageLd } from "@/components/content/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { EmbedSnippet } from "@/components/sections/embed-snippet";
import { Faq } from "@/components/sections/faq";
import { SectionHeading } from "@/components/ui/section-heading";
import type { GuideBlock } from "@/content/guides";
import { QR_TYPES } from "@/lib/qr-types";

const TITLE = "Embed a Free QR Code Generator on Your Website";
const DESCRIPTION =
  "Add a free QR code generator to your website with one copy-paste snippet. No sign-up, no watermark, no API key, and it runs in your visitor's browser.";
const TYPES = QR_TYPES.length;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/embed-qr-code-generator" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/embed-qr-code-generator", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

const BENEFITS = [
  {
    title: "One snippet, no account",
    body: "Copy two lines of HTML and paste them into your page. There's no sign-up, no API key and nothing to install.",
  },
  {
    title: "Private by design",
    body: "The widget makes each code in your visitor's browser. What they type is never sent to EndureQR or to you.",
  },
  {
    title: "Print-ready files",
    body: `${TYPES} code types, custom colors, logos and frames, and downloads as PNG up to 4096 px, SVG or PDF, all without a watermark.`,
  },
];

const BODY: GuideBlock[] = [
  { type: "h2", id: "who-its-for", text: "Who it's for" },
  {
    type: "p",
    text: "The widget suits any site whose visitors need a QR code now and then, without you building or paying for a tool:",
  },
  {
    type: "ul",
    items: [
      "**Schools and teachers:** a class page where students turn a worksheet, form or video link into a code for handouts and posters.",
      "**Libraries:** a help page where patrons make WiFi and link codes for flyers and event notices.",
      "**Restaurants, cafes and shops:** a resources page for staff or partner businesses making menu and review codes.",
      "**Bloggers and tutorial sites:** a post about QR codes, with a working generator right under the explanation.",
      "**Small-business and community sites:** a tools page for members, tenants or volunteers.",
    ],
  },
  { type: "h2", id: "what-it-does", text: "What the widget does" },
  {
    type: "p",
    text: `It's the same free generator as our [QR code generator](/qr-code-generator) page, in a compact layout. Visitors pick one of ${TYPES} types, including links, WiFi, contact cards (vCard), email, SMS, phone, WhatsApp, locations, calendar events, social profiles and payment links, then style the code and download it. Every code is **static**: the content is stored in the code itself, so it works without EndureQR and never expires.`,
  },
  {
    type: "p",
    text: "There are no ads and no session recording inside the widget, and it doesn't ask your visitors to sign up. A small \"Made with EndureQR\" line at the bottom of the widget opens our site in a new tab.",
  },
  { type: "h2", id: "size", text: "Width, height and theme" },
  {
    type: "ul",
    items: [
      "**Width:** the snippet sets the width to 100%, up to 900 px, so it fills a normal content column. From 768 px wide, the settings and the preview sit side by side and the preview stays in view while people scroll.",
      "**Height:** 900 px suits most pages. The widget scrolls inside its frame, so a shorter height still works. On pages built mainly for phones, try 1,000 px or more.",
      "**Theme:** pick Light or Dark above and the snippet updates. Light fits most sites.",
    ],
  },
  { type: "h2", id: "credit", text: "About the credit line" },
  {
    type: "p",
    text: "The second line of the snippet is a short, visible credit with a normal link to EndureQR. It's how other site owners find the widget, so we'd be grateful if you keep it, but it's your page: you're free to edit the wording, restyle it, make it nofollow or remove it. The widget works the same either way.",
  },
  {
    type: "tip",
    text: "After you paste the snippet, open the page on your phone, make a code and scan it with the camera app before you share the page.",
  },
];

const FAQ = [
  {
    q: "Is the embeddable QR code generator free?",
    a: "Yes. The widget is free to use on personal, school, nonprofit and commercial sites. There's no sign-up, no API key and no usage limit.",
  },
  {
    q: "Do I need to keep the link to EndureQR?",
    a: "No. We'd appreciate it, because it's how other people find the widget, but you can edit or remove the credit line and the widget keeps working.",
  },
  {
    q: "Does the widget collect my visitors' data?",
    a: "The codes are made in your visitor's browser, so what they type is never sent to EndureQR. The widget shows no ads and doesn't record sessions. We count page views without cookies, as described in our privacy policy.",
  },
  {
    q: "Will the QR codes stop working?",
    a: "No. The widget makes static codes, which store the content itself. They don't depend on EndureQR or on your website, and they never expire.",
  },
  {
    q: "Can I change the size or colors of the widget?",
    a: "You can change the iframe's width and height in the snippet and choose a light or dark theme. The layout inside adapts to the width you give it.",
  },
];

export default function EmbedGeneratorLandingPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Embed a QR code generator", path: "/embed-qr-code-generator" },
  ];
  const toc = BODY.filter((b): b is Extract<GuideBlock, { type: "h2" }> => b.type === "h2");
  return (
    <main>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={pageGraph(webPageLd({ path: "/embed-qr-code-generator", name: TITLE, description: DESCRIPTION, about: APP_ID }))} />

      <section aria-labelledby="embed-title" className="noise bg-grid relative isolate overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            id="embed-title"
            immediate
            className="mt-6"
            eyebrow="Free widget"
            title="Embed a free QR code *generator*"
            intro={`Give your visitors a QR code generator on your own site. Copy the snippet below and paste it into any page. It makes ${TYPES} kinds of static codes with no sign-up and no watermark, and everything happens in the visitor's browser.`}
          />
          <div className="mt-12">
            <EmbedSnippet />
          </div>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <h2 id="benefits-title" className="sr-only">Why use the widget</h2>
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {BENEFITS.map((b, i) => (
              <li key={b.title} className="glass rounded-lg p-6 sm:p-8" data-reveal="" style={{ ["--stagger" as string]: i }}>
                <h3 className="font-display text-h4 font-semibold text-fg">{b.title}</h3>
                <p className="mt-3 text-body-sm text-fg-muted">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="In depth" className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">On this page</p>
            <ol className="mt-4 flex flex-col gap-2.5 border-l border-line pl-4">
              {toc.map((h) => (
                <li key={h.id}><a href={`#${h.id}`} className="text-body-sm text-fg-muted transition-colors hover:text-fg">{h.text}</a></li>
              ))}
            </ol>
            <p className="mt-8 text-body-sm text-fg-muted">
              Related:{" "}
              <Link href="/qr-code-generator" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">QR code generator</Link>
              {" · "}
              <Link href="/qr-code-templates" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">Printable templates</Link>
            </p>
          </nav>
          <div className="flex max-w-[68ch] flex-col gap-5">
            {BODY.map((b, i) => <Block key={i} b={b} />)}
          </div>
        </div>
      </section>

      <Faq items={FAQ} title="Widget *questions.*" />
      <CtaBand
        title="Need codes you can edit after printing?"
        body="Dynamic codes let you change the link any time, show every scan, and keep working even if you cancel."
        href="/dynamic-qr-code-generator"
        cta="See dynamic codes"
      />
    </main>
  );
}
