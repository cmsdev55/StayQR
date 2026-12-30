import type { Metadata } from "next";
import Link from "@/components/link";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { JsonLd, breadcrumbLd, pageGraph, webPageLd } from "@/components/content/json-ld";
import { AppScreensCarousel, type AppScreen } from "@/components/sections/app-screens-carousel";
import { EarlyAccessForm } from "@/components/sections/early-access-form";
import { Faq } from "@/components/sections/faq";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * The EndureQR Android app, before it is public on Google Play. Keep every claim in step with what the app
 * really does (mobile/store/google-play.md). When the Play listing goes live, swap the early-access form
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

/** Real screens from the app (1.0.0 on a Pixel-size Android phone). */
const SCREENS: AppScreen[] = [
  {
    src: "/app/screens/home.webp",
    alt: "EndureQR app home screen with Scan a code, Create a code and quick create buttons for link, Wi-Fi and contact",
    title: "Everything one tap away",
    body: "Scan a code, make a new one, or jump straight to a link, Wi-Fi or contact code.",
  },
  {
    src: "/app/screens/scan-result.webp",
    alt: "Scan result in the EndureQR app: no problems found, the code opens endureqr.com over a secure connection, with an Open link button",
    title: "See where a code leads",
    body: "Before you open a link, the app shows the real destination and checks it for phishing.",
  },
  {
    src: "/app/screens/types.webp",
    alt: "The Create a code screen in the EndureQR app listing link, Wi-Fi, contact, WhatsApp, social, message, location, event and payment codes",
    title: "19 kinds of QR code",
    body: "Links, Wi-Fi, contacts, WhatsApp, social profiles, events and payments, free and without an account.",
  },
  {
    src: "/app/screens/style.webp",
    alt: "Styling a QR code in the EndureQR app: code colour, background colour, dot shape and corner options",
    title: "Make it match your brand",
    body: "Pick the colours, dot shape and corners, and add your logo in the middle.",
  },
  {
    src: "/app/screens/frame.webp",
    alt: "Adding a Scan for the menu label frame around a QR code in the EndureQR app",
    title: "Add a call to action",
    body: "Put a frame like \u201cScan for the menu\u201d around the code so people know why to scan it.",
  },
  {
    src: "/app/screens/export.webp",
    alt: "Saving a QR code from the EndureQR app as PNG, SVG, PDF or JPEG at up to 4096 px, with no watermark",
    title: "Save it in print quality",
    body: "PNG, SVG, PDF or JPEG at up to 4096 px. Share it or print it from your phone, with no watermark.",
  },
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
    a: "Yes. Enter the Google account email from your Android phone at the top of this page. We'll add you as a tester and email you a Google Play link: open it on your phone, tap Become a tester, then install the app from Google Play.",
  },
  {
    q: "Is there an iPhone version?",
    a: "Not yet. We're starting with Android. On an iPhone, everything works on endureqr.com in Safari: the QR code generator, the scanner, dynamic codes and business cards.",
  },
  {
    q: "Is the app free?",
    a: "Yes, it's free to download. Scanning and making static QR codes are free and need no account. A free account adds one dynamic code and one business card, the same as on the website. For more, you can upgrade to Pro inside the app through Google Play, or on endureqr.com.",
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
          <div className="mt-6 grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div>
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/app/icon.webp" alt="" width={48} height={48} className="h-12 w-12 rounded-[12px]" />
                <Badge variant="accent">
                  <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                  Coming soon on Google Play
                </Badge>
              </div>
              <SectionHeading
                as="h1"
                id="app-title"
                immediate
                className="mt-6"
                title="The EndureQR app, *coming soon to Android.*"
                intro="Scan QR codes safely and make QR codes that keep working, right from your phone. The app is in testing on Google Play now and opens to everyone soon. Want it early? Leave the Google account email from your Android phone and we'll send you an invite."
              />
              <div id="early-access" className="mt-8 scroll-mt-28">
                <EarlyAccessForm />
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-label uppercase text-fg-subtle">
                {["Free to download", "No ads", "No watermark", "One account with the website"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent-text" aria-hidden>
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-body-sm text-fg-muted">
                Android only for now. On iPhone, or until the app is out, <Link href="/qr-code-generator" className={link}>use endureqr.com in your browser</Link>.
              </p>
            </div>

            {/* the mockup: three real screens, the home screen in front */}
            <div className="relative mx-auto w-full max-w-[540px]">
              <div aria-hidden className="absolute inset-x-[18%] bottom-[8%] top-[14%] -z-10 rounded-full bg-accent/25 blur-[90px]" />
              <div className="flex items-center justify-center">
                <div className="relative z-0 -mr-[18%] w-[40%] sm:-mr-[13%] sm:w-[37%] translate-y-[9%] -rotate-[9deg]" data-reveal="" style={{ ["--stagger" as string]: 1 }}>
                  <PhoneFrame src="/app/screens/scan-result.webp" alt="EndureQR scan result: no problems found, the code opens endureqr.com" className="brightness-[0.8]" />
                </div>
                <div className="relative z-10 w-[56%] sm:w-[46%]" data-reveal="">
                  <PhoneFrame src="/app/screens/home.webp" alt="EndureQR app home screen with Scan a code and Create a code" priority />
                </div>
                <div className="relative z-0 -ml-[18%] w-[40%] sm:-ml-[13%] sm:w-[37%] translate-y-[9%] rotate-[9deg]" data-reveal="" style={{ ["--stagger" as string]: 2 }}>
                  <PhoneFrame src="/app/screens/frame.webp" alt="Designing a QR code with a Scan for the menu frame in the EndureQR app" className="brightness-[0.8]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="screens-title" className="relative overflow-hidden border-t border-line py-20 lg:py-28">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading id="screens-title" eyebrow="Screenshots" title="A closer look, *screen by screen.*" align="center" />
        </div>
        <div className="mt-10">
          <AppScreensCarousel screens={SCREENS} />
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

      <section aria-labelledby="cta-title" className="border-t border-line py-20 lg:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="glass relative isolate flex flex-col items-start gap-6 overflow-hidden rounded-xl p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div aria-hidden className="absolute -right-16 -top-24 -z-10 size-72 rounded-full bg-accent/20 blur-[80px]" />
            <div className="max-w-[46ch]">
              <h2 id="cta-title" className="font-display text-display-md font-semibold text-fg">Be one of the first to try it.</h2>
              <p className="mt-3 text-body text-fg-muted">Testers get every new version first and help shape what comes next. It takes one email address.</p>
            </div>
            <ButtonLink href="#early-access" size="lg" className="shrink-0">
              Get early access
            </ButtonLink>
          </div>
        </div>
      </section>

      <Faq items={FAQ} title="About the *app.*" />
    </main>
  );
}
