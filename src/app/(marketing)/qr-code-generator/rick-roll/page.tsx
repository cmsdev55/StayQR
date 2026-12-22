import type { Metadata } from "next";
import Link from "@/components/link";
import { Block } from "@/components/content/blocks";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { JsonLd, breadcrumbLd, pageGraph, toolLd } from "@/components/content/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { GeneratorApp } from "@/components/sections/generator-app";
import { SectionHeading } from "@/components/ui/section-heading";
import type { GuideBlock } from "@/content/guides";
import { qrMatrix } from "@/lib/qr";

const PATH = "/qr-code-generator/rick-roll";
const TITLE = "Rick Roll QR Code Generator: Free, Ad-Free Prank QR";
const DESCRIPTION =
  "Download a ready-made Rick Roll QR code or make your own in seconds. Free, no sign-up, never expires. Tips to make the prank code look less obvious.";
/** The official "Never Gonna Give You Up" music video on Rick Astley's YouTube channel. */
const VIDEO = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

const BODY: GuideBlock[] = [
  { type: "h2", id: "how-to-make", text: "How to make a Rick Roll QR code" },
  {
    type: "ol",
    items: [
      "The generator above already holds the official **Never Gonna Give You Up** video link, so the code is ready as soon as the page loads.",
      "Pick colours, a dot style or a frame if you like. A frame label such as \"Scan me\" makes people more curious than a bare code.",
      "Press **Download** and choose PNG for screens and chat, or SVG or PDF for printing.",
      "Scan it once with your own phone before you share it, to check it opens the video.",
    ],
  },
  {
    type: "p",
    text: "The code is static: the YouTube link is stored in the pattern itself, so it works forever, with no account, no scan limit and no ad page in between. Scanning opens YouTube directly.",
  },
  { type: "h2", id: "less-obvious", text: "How to make the prank less obvious" },
  {
    type: "p",
    text: "When you scan a QR code, the phone shows the link before opening it, and many people now recognise **youtube.com/watch?v=dQw4w9WgXcQ** on sight. A few ways to hide it:",
  },
  {
    type: "ul",
    items: [
      "**Use a dynamic code.** A [dynamic QR code](/dynamic-qr-code-generator) holds a short EndureQR link instead of the YouTube address, so the preview gives nothing away. A free account includes one, and you can point it somewhere else after the prank.",
      "**Use the short YouTube link.** Paste **youtu.be/dQw4w9WgXcQ** into the field instead. The code gets smaller and simpler, although the video ID is still visible.",
      "**Start the video later.** Add **&t=43s** to the link to skip straight to the chorus, which keeps the first second from giving it away.",
      "**Give it a believable frame.** A label like \"Scan for the Wi-Fi\" or \"Scan for the playlist\" on a party flyer gets far more scans than a plain code.",
    ],
  },
  { type: "h2", id: "ideas", text: "Rick Roll QR code ideas" },
  {
    type: "ul",
    items: [
      "**Party invitations and birthday cards**, as a \"secret message\" code.",
      "**Stickers** on a friend's laptop or water bottle. Print the SVG on sticker paper at 2 cm or larger so it still scans.",
      "**Presentation slides**, as the last slide's \"scan for the bonus material\" code.",
      "**Office or classroom notice boards**, on a fake \"free pizza\" poster. Our [printable QR code templates](/qr-code-templates) give you a ready-made layout.",
      "**T-shirts and mugs.** Use the SVG so the print shop gets sharp edges, and keep the code at least 3 cm wide.",
    ],
  },
  {
    type: "p",
    text: "Keep it harmless: don't put prank codes on payment signs, parking meters, menus people rely on or safety notices. People are right to be wary of QR codes in those places, and swapping real codes there is how QR code scams work. Our guide to [whether QR codes are safe](/guides/are-qr-codes-safe) explains what to look out for.",
  },
  { type: "h2", id: "size", text: "What size to print it" },
  {
    type: "p",
    text: "With the generator's default settings, the full YouTube link makes a 33 × 33 code and the shorter youtu.be link a 29 × 29 one, so both scan well even when fairly small. As a rule of thumb, make it at least 2 cm (0.8 in) wide for something held in the hand, and about a tenth of the scanning distance for posters: 30 cm wide for people scanning from 3 metres. The [QR code size calculator](/qr-code-size-calculator) works it out for any distance.",
  },
  { type: "h2", id: "what-is-a-rickroll", text: "What is a Rick Roll?" },
  {
    type: "p",
    text: "Rickrolling is an internet prank that dates back to 2007: you promise someone a link to one thing, and it opens the music video for Rick Astley's 1987 hit **Never Gonna Give You Up** instead. QR codes are perfect for it, because nobody can tell where a code leads just by looking at it. If you want a normal code for your own channel or video instead, use the [YouTube QR code generator](/qr-code-generator/youtube).",
  },
];

const FAQ = [
  { q: "Is this Rick Roll QR code free?", a: "Yes. It's a free static QR code with no sign-up, no watermark and no scan limit, and it never expires, because the YouTube link is stored in the code itself." },
  { q: "Which video does the code open?", a: "The official music video for Rick Astley's Never Gonna Give You Up on YouTube (youtube.com/watch?v=dQw4w9WgXcQ). You can replace the link in the field with any other video." },
  { q: "Will people see that it's a Rick Roll before it opens?", a: "Most phone cameras show the link before opening it, and the video ID is well known. A dynamic QR code hides it behind a short EndureQR link, and a free account includes one." },
  { q: "Can I change the code after printing it?", a: "Not a static one: what's in the pattern is fixed. A dynamic code can be pointed at a new link at any time, so the same sticker can Rick Roll people today and open something else next week." },
  { q: "Does the code show ads before the video?", a: "No. EndureQR doesn't put a page between the scan and the video. YouTube itself may show an ad before the video, as it does for any link." },
];

export default function RickRollQrPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "QR code generator", path: "/qr-code-generator" },
    { name: "Rick Roll QR code", path: PATH },
  ];
  const placeholder = qrMatrix(VIDEO, 0).map((r) => r.map((on) => (on ? "1" : "0")).join(""));
  return (
    <main>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={pageGraph(...toolLd({ path: PATH, name: "EndureQR Rick Roll QR code generator", description: DESCRIPTION }))} />

      <section aria-labelledby="type-title" className="noise bg-grid relative isolate overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            id="type-title"
            immediate
            className="mt-6"
            title="Rick Roll *QR code generator*"
            intro="A ready-made QR code that opens Never Gonna Give You Up. Download it as it is, or change the colours and add a frame first. Free, no sign-up, and the code never expires."
          />
          <h2 className="sr-only">Download your Rick Roll QR code</h2>
          <div className="mt-12">
            <GeneratorApp placeholder={placeholder} initialType="youtube" initialValues={{ handle: VIDEO }} collapseTypes />
          </div>
        </div>
      </section>

      <section aria-label="In depth" className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto flex max-w-[68ch] flex-col gap-5 px-4 sm:px-6">
          {BODY.map((b, i) => <Block key={i} b={b} />)}
          <p className="text-body-sm text-fg-muted">
            More fun and test codes:{" "}
            <Link href="/sample-qr-codes" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">sample and random QR codes</Link>
            {" · "}
            <Link href="/qr-code-generator/youtube" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">YouTube QR code generator</Link>
            {" · "}
            <Link href="/qr-code-scanner" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">check where a QR code goes before opening it</Link>
          </p>
        </div>
      </section>

      <Faq items={FAQ} title="Rick Roll QR code *questions.*" />
      <CtaBand
        title="Want to change it after the prank?"
        body="A dynamic code can point somewhere new any time, hides the link behind a short URL, and keeps working even if you cancel."
        href="/dynamic-qr-code-generator"
        cta="Make a dynamic code"
      />
    </main>
  );
}
