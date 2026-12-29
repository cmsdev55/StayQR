import type { Metadata } from "next";
import Link from "@/components/link";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { JsonLd, breadcrumbLd, pageGraph, webPageLd } from "@/components/content/json-ld";
import { Faq } from "@/components/sections/faq";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { COMPANY } from "@/content/company";

/**
 * The EndureQR Android app, before it is public on Google Play. Keep every claim in step with what the app
 * really does (mobile/store/google-play.md). When the Play listing goes live, swap the early-access button
 * for the Play link and drop "coming soon".
 */
const TITLE = "EndureQR app for Android: QR scanner and maker, coming soon";
const DESCRIPTION =
  "The EndureQR app is coming soon to Google Play: scan QR codes with a link safety check, make 19 kinds of QR code with no watermark, and manage dynamic codes and business cards.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/app" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/app", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Android app", path: "/app" },
];

const EARLY_ACCESS = `mailto:${COMPANY.email.hello}?subject=${encodeURIComponent("EndureQR Android app: early access")}&body=${encodeURIComponent(
  "Hi, I'd like to try the EndureQR app before launch.\n\nThe Google account (Gmail) on my Android phone is: ",
)}`;

const SHOTS = [
  { src: "/app/home.webp", alt: "EndureQR app home screen with Scan a code, Create a code and quick create buttons for link, Wi-Fi and contact" },
  { src: "/app/scan-result.webp", alt: "Scan result in the EndureQR app showing where the code opens, a safety check and an Open link button" },
  { src: "/app/design.webp", alt: "Designing a QR code in the EndureQR app with colours, a logo and a Scan for the menu frame" },
  { src: "/app/export.webp", alt: "Saving a QR code from the EndureQR app as PNG, SVG, PDF or JPEG at up to 4096 px, with no watermark" },
  { src: "/app/types.webp", alt: "The 19 kinds of QR code in the EndureQR app, from link and Wi-Fi to WhatsApp, events and payments" },
];

const FEATURES = [
  {
    title: "Scan with a safety check",
    body: "Point your camera at a code or pick a photo. Before you open a link, the app shows where it really leads, follows any redirects and warns you about signs of phishing. Your scan history stays on your phone.",
  },
  {
    title: "Make any kind of QR code",
    body: "Links, Wi-Fi, contacts, WhatsApp, email, text, phone, SMS, location, events, payments and more: 19 types in all, free and without an account.",
  },
  {
    title: "Design it your way",
    body: "Choose the dot style, corner shape and colours, add your logo, and put a frame with a call to action around the code.",
  },
  {
    title: "Save and print",
    body: "Save as PNG, JPEG, SVG or PDF in print quality, share it, or print it straight from your phone. No watermark, ever.",
  },
  {
    title: "Dynamic codes you can change",
    body: "Change where a printed code goes at any time, see how many people scan it, send iPhone and Android users to their own app store, or pause it. Your first dynamic code is free.",
  },
  {
    title: "Digital business card",
    body: "Make a card with your photo, contact details and links. People scan it and save you to their contacts in one tap.",
  },
];

const FAQ = [
  {
    q: "When will the EndureQR app be on Google Play?",
    a: "Soon. The app is built and in testing on Google Play now. Google asks new apps to finish a testing period before they go public, and we'll open it to everyone as soon as that's done.",
  },
  {
    q: "Can I try the app before it launches?",
    a: `Yes. Email ${COMPANY.email.hello} with the Google account (Gmail) you use on your Android phone, and we'll add you to the test group and send you the install link.`,
  },
  {
    q: "Is there an iPhone version?",
    a: "Not yet. We're starting with Android. On an iPhone, everything works on endureqr.com in Safari: the QR code generator, the scanner, dynamic codes and business cards.",
  },
  {
    q: "Is the app free?",
    a: "Yes, it's free to download. Scanning and making static QR codes are free and need no account. A free account adds one dynamic code and one business card, the same as on the website.",
  },
  {
    q: "Can I use my endureqr.com account in the app?",
    a: "Yes. It's one account everywhere: sign in with the same email, and your codes, cards and scan stats are in the app and on the website. A Pro plan bought on endureqr.com works in the app too.",
  },
  {
    q: "Does the app have ads or tracking?",
    a: "No. There are no ads in the app and no tracking. Camera frames and photos you scan are read on your phone and never sent to us.",
  },
];

const link = "text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg";

export default function AppPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd(CRUMBS)} />
      <JsonLd data={pageGraph(webPageLd({ path: "/app", name: TITLE, description: DESCRIPTION }))} />

      <section aria-labelledby="app-title" className="noise bg-grid relative isolate overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumbs items={CRUMBS} />
          <div className="mt-6 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/app/icon.webp" alt="" width={48} height={48} className="h-12 w-12 rounded-[12px]" />
            <Badge variant="accent">Coming soon on Google Play</Badge>
          </div>
          <SectionHeading
            as="h1"
            id="app-title"
            immediate
            className="mt-6"
            title="The EndureQR app, *coming soon to Android.*"
            intro="Scan QR codes safely and make QR codes that keep working, right from your phone. The app is in testing on Google Play now and opens to everyone soon. Want it early? Send us the Gmail you use on your Android phone."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={EARLY_ACCESS} size="lg" prefetch={false}>Get early access</ButtonLink>
            <ButtonLink href="/qr-code-generator" size="lg" variant="secondary">Use it on the web now</ButtonLink>
          </div>
          <p className="mt-4 text-body-sm text-fg-muted">Android only for now. On iPhone, use endureqr.com in Safari.</p>

          <h2 className="sr-only">Screenshots</h2>
          <ul className="-mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {SHOTS.map((s, i) => (
              <li key={s.src} className="w-[220px] shrink-0 snap-start lg:w-auto" data-reveal="" style={{ ["--stagger" as string]: i }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  width={540}
                  height={960}
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-auto w-full rounded-lg border border-line"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="features-title" className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading id="features-title" eyebrow="What's in the app" title="Everything from the website, *in your pocket.*" />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {FEATURES.map((f, i) => (
              <li key={f.title} className="glass flex flex-col rounded-lg p-6 sm:p-8" data-reveal="" style={{ ["--stagger" as string]: i }}>
                <h3 className="font-display text-h4 font-semibold text-fg">{f.title}</h3>
                <p className="mt-3 text-body-sm text-fg-muted">{f.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid max-w-[64ch] gap-4 text-body text-fg-muted">
            <h2 className="font-display text-h4 font-semibold text-fg">One account, codes that never expire</h2>
            <p>
              Use the same account in the app and on endureqr.com: your codes, cards and stats are on both. Static codes work forever, and{" "}
              <Link href="/dynamic-qr-code-generator" className={link}>dynamic codes</Link> keep redirecting to their last link even if you stop paying.
              See <Link href="/pricing" className={link}>pricing</Link> for what the free plan includes.
            </p>
            <p>
              Need a code before the app is out? The <Link href="/qr-code-generator" className={link}>QR code generator</Link> and the{" "}
              <Link href="/qr-code-scanner" className={link}>QR code scanner</Link> work in any phone browser today, and so does the{" "}
              <Link href="/digital-business-card" className={link}>digital business card</Link>.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQ} title="About the *app.*" />
    </main>
  );
}
