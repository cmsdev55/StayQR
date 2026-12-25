import type { GuideBlock } from "@/content/guides";
import { QR_TYPES, type QrTypeSlug } from "@/lib/qr-types";

/**
 * Landing pages for features EndureQR already has (from the SEO audit's content gaps).
 * Facts must match the product: see docs/ROADMAP.md. No statistics, customer names or competitor names.
 */
export type FeatureSlug =
  | "qr-code-with-logo"
  | "dynamic-qr-code-generator"
  | "app-download-qr-code"
  | "bulk-qr-code-generator"
  | "qr-code-generator-no-watermark"
  | "qr-code-generator-no-expiration"
  | "qr-code-generator-no-sign-up"
  | "digital-business-card";

export type FeaturePage = {
  slug: FeatureSlug;
  /** <title>, max 60 characters, includes the primary keyword */
  title: string;
  /** meta description, 140–158 characters */
  description: string;
  eyebrow: string;
  /** H1; wrap words in *asterisks* to set them in the accent colour */
  h1: string;
  /** 2–3 sentences under the H1, answering the search directly */
  intro: string;
  /** true: the free generator is embedded under the hero (only for features the free tool has) */
  tool: boolean;
  cta: { label: string; href: string };
  /** exactly 3 */
  benefits: { title: string; body: string }[];
  /** 3–4 */
  steps: { title: string; body: string }[];
  /** long-form body (650–1,000 words), same block format as guides; ids unique */
  body: GuideBlock[];
  /** 5–6 */
  faq: { q: string; a: string }[];
  relatedTools: QrTypeSlug[];
  /** slugs from src/content/guides*.ts */
  relatedGuides: string[];
};

export const FEATURE_PAGES: FeaturePage[] = [
  // ── 1. QR code with logo ────────────────────────────────────────────
  {
    slug: "qr-code-with-logo",
    title: "QR Code with Logo in the Middle: Free, No Sign-Up",
    description:
      "Put your logo in the centre of a free QR code. Upload PNG, SVG or JPEG and pick colours. Error correction goes to H so it still scans. No watermark.",
    eyebrow: "Free logo QR codes",
    h1: "Make a QR code with *your logo*",
    intro:
      "Upload your logo, place it in the middle of the code, choose your colours and download a custom QR code that still scans on any phone. The generator below is free, needs no sign-up and adds no watermark. Error correction switches to level H as soon as you add a logo, so the code keeps plenty of spare data.",
    tool: true,
    cta: { label: "Make a QR code with your logo", href: "#generator" },
    benefits: [
      {
        title: "Your logo stays private",
        body: "The code is built in your browser. Nothing you type or upload, including your logo file, is sent to a server.",
      },
      {
        title: "Built to scan",
        body: "Adding a logo switches error correction to level H automatically, and a contrast warning flags colour pairs that phones may struggle to read.",
      },
      {
        title: "Free and permanent",
        body: "No sign-up, no watermark and unlimited scans. Static codes never expire, so the code you print today keeps working.",
      },
    ],
    steps: [
      {
        title: "Enter your content",
        body: "Choose a type, such as a website link, WiFi network or contact card, and fill in the details.",
      },
      {
        title: "Upload your logo",
        body: "Add a PNG, JPEG, SVG or WebP file up to 1 MB, then set its size between about 15% and 35% of the code width.",
      },
      {
        title: "Style and check",
        body: "Pick colours, dot and corner styles and an optional frame. Watch for the contrast warning, then scan the preview with your phone.",
      },
      {
        title: "Download",
        body: "Save SVG or PDF for print, or PNG or JPEG for screens, at 512, 1024, 2048 or 4096 px.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A QR code with a logo is an ordinary QR code with an image placed in the middle. It still scans because every QR code carries **error correction**: spare data that lets a phone rebuild the content when part of the pattern is hidden or damaged. Keep the logo modest, keep the contrast strong and test the result, and a custom QR code scans as reliably as a plain black-and-white one.",
      },
      { type: "h2", id: "how-a-logo-fits", text: "How a logo fits inside a QR code" },
      {
        type: "p",
        text: "QR codes have four error correction levels. Each one sets how much of the code can be lost before it stops scanning. Higher levels add more spare data, which makes the pattern denser.",
      },
      {
        type: "table",
        head: ["Level", "Recovers roughly", "Typical use"],
        rows: [
          ["L", "7% of the data", "Clean screens and documents, no logo"],
          ["M", "15% of the data", "Everyday print with no logo"],
          ["Q", "25% of the data", "Codes that may get scuffed or dirty"],
          ["H", "30% of the data", "Codes with a logo in the centre"],
        ],
      },
      {
        type: "p",
        text: "When you add a logo, the EndureQR generator switches to **level H** automatically and clears the dots behind the image, so the logo sits on a clean patch instead of on top of half-hidden modules. Without a logo, you can pick any level yourself in the advanced panel. The [error correction guide](/guides/qr-code-error-correction) explains the levels in more detail.",
      },
      { type: "h2", id: "logo-size", text: "How big should the logo be?" },
      {
        type: "p",
        text: "The logo size setting runs from about 15% to 35% of the code's width. Because the logo covers a square patch, even the largest setting hides only around an eighth of the pattern's area, which is within what level H can recover. That margin is still worth protecting, because real prints also suffer from glare, curved surfaces and wear.",
      },
      {
        type: "ul",
        items: [
          "**Start at 20% to 25%.** This reads clearly as a brand mark and leaves plenty of spare data.",
          "**Go larger only after testing.** If you push towards 35%, scan with several phones, including an older one.",
          "**Keep the corners clear.** The three large squares in the corners tell the phone where the code is. The generator keeps the logo in the centre, so never add artwork over the corners afterwards.",
          "**Keep the content short.** A long link makes a denser pattern with smaller modules, which leaves less room for a logo. A short, clean address helps.",
        ],
      },
      { type: "h2", id: "preparing-your-logo-file", text: "Preparing your logo file" },
      {
        type: "p",
        text: "You can upload PNG, JPEG, SVG or WebP files up to 1 MB. The file is read in your browser and placed into the code there, so it never leaves your device.",
      },
      {
        type: "table",
        head: ["Format", "Good for", "Watch out for"],
        rows: [
          ["SVG", "Vector logos that need to stay sharp", "Very detailed artwork can look busy at small sizes"],
          ["PNG", "Logos with a transparent background", "Low-resolution files look soft in large prints"],
          ["WebP", "Small files exported from web tools", "Check that transparency survived the export"],
          ["JPEG", "Simple marks on a plain background", "No transparency, so the background shows as a box"],
        ],
      },
      {
        type: "p",
        text: "A simple mark works better than a full wordmark. A square icon, monogram or symbol stays readable when the code is only a few centimetres wide, while a long company name shrinks into lines nobody can read. Trim empty space from the edges of the file so the logo fills the area you give it.",
      },
      { type: "h2", id: "colours-styles-frames", text: "Colours, styles and frames" },
      {
        type: "p",
        text: "Phones read a QR code by telling dark modules from light ones, so contrast matters more than any other design choice. Use a dark colour for the code and a light background. Brand colours work well for the code if they are deep enough, such as navy, dark green or burgundy. The generator shows a contrast warning when a pair of colours may be hard to scan.",
      },
      {
        type: "ul",
        items: [
          "**Avoid inverted codes.** Light dots on a dark background fail on some phone cameras.",
          "**Pick a dot style that suits your brand.** Square, rounded, soft, dots and classy all scan well when the contrast is strong.",
          "**Match the corners.** Square, rounded or circle corner styles let the code echo the shape of your logo.",
          "**Add a frame.** A label, box or pill frame with your own text, such as \"Scan me\" or \"See the menu\", tells people what to expect. See [how to add text to a QR code](/guides/add-text-to-qr-code).",
        ],
      },
      {
        type: "p",
        text: "For more on layout and placement, read our [QR code design best practices](/guides/qr-code-design-best-practices).",
      },
      { type: "h2", id: "downloading-the-right-file", text: "Downloading the right file" },
      {
        type: "p",
        text: "Choose the format for where the code will appear. **SVG** and **PDF** stay sharp at any size, so use them for print and for sending to a designer. The PDF is set at 300 dpi. **PNG** and **JPEG** suit websites, emails, slides and documents. Each format is available at 512, 1024, 2048 or 4096 px, so pick the largest size you might need.",
      },
      {
        type: "p",
        text: "Leave a clear border around the code, called the quiet zone. The advanced panel lets you set it from 2 to 8 modules wide. Keep text and artwork outside it. The printed code also needs to be large enough for the distance people scan from; see [QR code size for printing](/guides/qr-code-size-for-printing).",
      },
      { type: "h2", id: "test-before-you-print", text: "Test before you print" },
      {
        type: "ol",
        items: [
          "Scan the on-screen preview with your phone's camera and check it opens the right content.",
          "Try at least one iPhone and one Android phone, and an older phone if you have one.",
          "Print a single proof at the real size, on the real material, and scan it in the light where it will be used.",
          "Scan from the distance and angle people will use, not just up close.",
        ],
      },
      {
        type: "p",
        text: "If a code is slow to read, make the logo smaller, raise the contrast or print it larger. Our [checklist for codes that won't scan](/guides/qr-code-not-scanning) covers the other common causes.",
      },
      {
        type: "p",
        text: "Codes from the free generator are static, so the content is fixed once printed and the code never expires. If you need to change the destination later or count scans, a [dynamic QR code](/dynamic-qr-code-generator) is the paid upgrade, with the same logo and frame options.",
      },
    ],
    faq: [
      {
        q: "Will a logo stop my QR code from scanning?",
        a: "Not if the logo is a sensible size and the colours have strong contrast. A code with a logo uses level H error correction, which can recover about 30% of the data. Always scan the final design before printing.",
      },
      {
        q: "What size should my logo be?",
        a: "Around 20% to 25% of the code width is a safe start. The generator allows about 15% to 35%, so test larger sizes on several phones before you print.",
      },
      {
        q: "Which logo file format works best?",
        a: "SVG, or a PNG with a transparent background. JPEG works too, but it has no transparency, so the logo's background shows as a box.",
      },
      {
        q: "Is the custom QR code really free?",
        a: "Yes. There is no sign-up and no watermark, scans are unlimited, and static codes never expire.",
      },
      {
        q: "Is my logo uploaded anywhere?",
        a: "No. The code is generated in your browser, and nothing you type or upload is sent to a server.",
      },
      {
        q: "Can I use my brand colours?",
        a: "Yes, as long as the code stays clearly darker than the background. The generator warns you when a colour pair may be hard to scan.",
      },
    ],
    relatedTools: ["url", "vcard", "wifi", "instagram"],
    relatedGuides: ["qr-code-design-best-practices", "qr-code-error-correction", "qr-code-size-for-printing"],
  },

  // ── 2. Dynamic QR code generator ────────────────────────────────────
  {
    slug: "dynamic-qr-code-generator",
    title: "Dynamic QR Code Generator: Free Code, Edit After Printing",
    description:
      "Your first dynamic QR code is free: edit the link after printing and see its scans. Pro is $29 a year for unlimited codes, and they work after you cancel.",
    eyebrow: "Dynamic QR codes",
    h1: "Dynamic QR codes you can *edit after printing*",
    intro:
      "EndureQR's dynamic QR codes point to a short link, so you can change where they go after printing and see how often they are scanned. A free account includes one dynamic code; Pro costs $3.99 a month or $29 a year for unlimited codes and scans, and Lifetime is $79 once. If you cancel, codes keep redirecting to their last destination.",
    tool: false,
    cta: { label: "Create a free dynamic code", href: "/signup?next=%2Fdashboard%2Fcodes%2Fnew&from=dynamic" },
    benefits: [
      {
        title: "Change the link any time",
        body: "Edit the destination in your dashboard and the next scan goes to the new page. Nothing needs reprinting.",
      },
      {
        title: "See what gets scanned",
        body: "Daily scans, devices, approximate city and country, and a weekday-by-hour heatmap. No IP addresses are stored.",
      },
      {
        title: "Codes outlive your plan",
        body: "If you cancel, codes keep redirecting to their last destination, with no service page and no ads.",
      },
    ],
    steps: [
      {
        title: "Create a free account",
        body: "Your first dynamic code is free. Pro, at $3.99 a month or $29 a year, adds unlimited codes, folders and bulk create. Lifetime is $79, paid once.",
      },
      {
        title: "Create a code",
        body: "Name it and paste the destination. Optionally add separate iPhone/iPad and Android links, then style it with a logo, frame and colours.",
      },
      {
        title: "Download and print",
        body: "Save it as PNG, SVG, JPG or PDF. The code holds a short link, so the pattern stays simple.",
      },
      {
        title: "Edit and track",
        body: "Change the destination whenever you need to, and watch scans arrive in your analytics.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A dynamic QR code stores a short redirect link instead of your final address. When someone scans it, their phone opens the short link and EndureQR forwards them to the destination you have set. Because that destination lives in your account and not in the printed pattern, you can change it whenever you like. A static code cannot do this. Once it is printed, its content is fixed.",
      },
      { type: "h2", id: "how-dynamic-codes-work", text: "How a dynamic QR code works" },
      {
        type: "p",
        text: "Every EndureQR dynamic code holds a short link made of /r/ and a unique code. The printed pattern never changes. What changes is the destination saved against that short link.",
      },
      {
        type: "ol",
        items: [
          "You create a code and set its destination, such as a menu, a booking page or a product page.",
          "You print the code. It contains only the short link, so the pattern stays simple and easy to scan.",
          "Later, you edit the destination in your dashboard.",
          "The next scan goes to the new page. Nobody reprints anything.",
        ],
      },
      {
        type: "p",
        text: "Because each scan passes through EndureQR first, scans can be counted and different phones can be sent to different links. The [static vs dynamic guide](/guides/static-vs-dynamic-qr-codes) covers the trade-offs in depth.",
      },
      { type: "h2", id: "static-vs-dynamic", text: "Static and dynamic codes compared" },
      {
        type: "table",
        head: ["Feature", "Static (free)", "Dynamic (1 free; unlimited on Pro or Lifetime)"],
        rows: [
          ["Change the destination after printing", "No", "Yes, from the next scan"],
          ["Scan analytics", "No", "Daily scans, devices, location, time of day"],
          ["Separate iPhone and Android links", "No", "Yes"],
          ["Pause with a message", "No", "Yes"],
          ["Account needed", "No", "Yes"],
          ["Relies on a redirect service", "No", "Yes, and keeps redirecting if you cancel"],
          ["Cost", "Free", "One free, then from $3.99 a month"],
        ],
      },
      {
        type: "p",
        text: "Static codes are the right choice for content that never changes, like a WiFi password or a contact card. You can make those for free in the [QR code generator](/qr-code-generator), with no sign-up and no watermark.",
      },
      { type: "h2", id: "whats-included", text: "What you get with EndureQR dynamic codes" },
      {
        type: "ul",
        items: [
          "**Unlimited codes and scans.** There is no cap on how many codes you create or how often they are scanned, and no throttling.",
          "**Scan analytics.** Daily scans, devices (iPhone and iPad, Android, computers), approximate city and country, and a weekday-by-hour heatmap in your time zone. No IP addresses are stored, and you can export scans as CSV. See [how to track QR code scans](/guides/track-qr-code-scans).",
          "**Smart redirects.** Send iPhone and iPad users to one link and Android users to another. Everyone else gets the main link.",
          "**Pause a code.** Scanners see a friendly page with your message and, if you add one, the date the code will be back.",
          "**Folders and search.** Keep codes for different sites, clients or campaigns apart, and find any code quickly.",
          "**Bulk create.** Upload a CSV of up to 500 rows and download every code at once with the [bulk QR code generator](/bulk-qr-code-generator).",
          "**Full design options.** Logo, frame, colours, dot and corner styles, with PNG, SVG, JPG and PDF downloads.",
        ],
      },
      { type: "h2", id: "when-to-use-dynamic", text: "When a dynamic code is worth it" },
      {
        type: "p",
        text: "Choose dynamic when the thing you print will outlast the page it points to.",
      },
      {
        type: "ul",
        items: [
          "**Menus and price lists.** Swap in a new seasonal menu without touching the table cards. Our page for [restaurants](/industries/restaurants) shows common setups.",
          "**Property signs and brochures.** Point the same sign at a new listing when a home sells.",
          "**Packaging.** Update a manual or support page after the boxes have shipped.",
          "**Posters and events.** Move a code from the ticket page to the photo gallery once the event is over.",
          "**Anything you want to measure.** Static codes cannot count scans, so a dynamic code is the way to see what a print run achieved.",
        ],
      },
      { type: "h2", id: "if-you-cancel", text: "What happens if you cancel" },
      {
        type: "p",
        text: "Some dynamic QR services switch codes off when a plan ends, which is a common reason printed codes stop working. EndureQR does not. **Your codes keep redirecting to their last destination after you cancel**, with no service page and no ads in between. Editing and new analytics pause until you resume your plan. Read more in [do QR codes expire?](/guides/do-qr-codes-expire)",
      },
      { type: "h2", id: "pricing", text: "Pricing" },
      {
        type: "table",
        head: ["Plan", "Price (USD, before tax)", "Billing"],
        rows: [
          ["Pro monthly", "$3.99", "Every month"],
          ["Pro yearly", "$29", "Every year"],
          ["Lifetime", "$79", "Once"],
        ],
      },
      {
        type: "p",
        text: "Pro and Lifetime both include unlimited dynamic codes and unlimited scans. You pay by card through Polar, and you can get a refund within 14 days of your first Pro payment or a Lifetime purchase. Full details are on the [pricing page](/pricing).",
      },
    ],
    faq: [
      {
        q: "What is the difference between a static and a dynamic QR code?",
        a: "A static code stores its content in the pattern, so it cannot change after printing. A dynamic code stores a short link, so you can change the destination at any time and count scans.",
      },
      {
        q: "Do EndureQR dynamic QR codes expire?",
        a: "No. Your codes keep redirecting to their last destination even if you cancel, with no service page and no ads.",
      },
      {
        q: "Is there a limit on codes or scans?",
        a: "No. Pro and Lifetime include unlimited dynamic codes and unlimited scans, with no caps or throttling.",
      },
      {
        q: "How quickly does a change take effect?",
        a: "On the next scan. The printed code stays the same; only the destination behind the short link changes.",
      },
      {
        q: "What do the scan analytics record?",
        a: "Daily scan counts, device type, approximate city and country, and the weekday and hour of each scan. IP addresses are not stored, and you can export scans as CSV.",
      },
      {
        q: "Can I get a refund?",
        a: "Yes, within 14 days of your first Pro payment or a Lifetime purchase.",
      },
    ],
    relatedTools: ["url", "vcard", "event"],
    relatedGuides: ["static-vs-dynamic-qr-codes", "do-qr-codes-expire", "track-qr-code-scans"],
  },

  // ── 3. App download QR code ─────────────────────────────────────────
  {
    slug: "app-download-qr-code",
    title: "App Download QR Code for App Store and Google Play",
    description:
      "One QR code sends iPhones to the App Store and Android phones to Google Play. Your first one is free; edit the store links after printing and track scans.",
    eyebrow: "App download codes",
    h1: "One QR code for the *App Store and Google Play*",
    intro:
      "An app download QR code sends each person to the right store: iPhone and iPad users to the App Store, Android users to Google Play, and everyone else to a web page you choose. You make it as an EndureQR dynamic code with smart redirects, so one printed code works for every phone. You can change any of the links after printing.",
    tool: false,
    cta: { label: "Create an app download code", href: "/signup?plan=pro-yearly" },
    benefits: [
      {
        title: "One code, the right store",
        body: "Set separate iPhone/iPad and Android links. Computers and other devices go to your main link.",
      },
      {
        title: "Links you can update",
        body: "Change a store link or the fallback page after printing. The change applies on the next scan.",
      },
      {
        title: "Scans by device",
        body: "See how many scans came from iPhone/iPad, Android and computers, by day and by approximate location.",
      },
    ],
    steps: [
      {
        title: "Copy your store links",
        body: "Copy your app's App Store link and Google Play link from the store listings.",
      },
      {
        title: "Create a dynamic code",
        body: "Set the main link to a web page about your app, then paste the iPhone/iPad and Android links.",
      },
      {
        title: "Brand and download",
        body: "Add your app icon as the logo and a frame such as \"Get the app\", then download SVG or PDF for print.",
      },
      {
        title: "Test on each device",
        body: "Scan with an iPhone and an Android phone, and open the short link on a computer, before you print.",
      },
    ],
    body: [
      {
        type: "p",
        text: "An app download QR code is one code that opens the App Store on an iPhone or iPad and Google Play on an Android phone. A standard QR code cannot do this by itself, because it holds a single fixed link. The device has to be checked at the moment of scanning, which is what a dynamic code with smart redirects does.",
      },
      { type: "h2", id: "why-one-static-code-is-not-enough", text: "Why one static code is not enough" },
      {
        type: "p",
        text: "A static QR code contains one address. If you print a code for your App Store link, Android users land on a page they cannot use, and a Google Play link has the same problem in reverse. There are two free workarounds, and both have a cost.",
      },
      {
        type: "ul",
        items: [
          "**Two codes side by side.** Print one code for each store with a clear label. It works, but it takes twice the space and people sometimes scan the wrong one.",
          "**One code to a web page.** Point a static code at a page on your site that shows both store badges. It works on every device, but everyone has to make an extra tap.",
        ],
      },
      {
        type: "p",
        text: "Both are reasonable on a zero budget, and you can make either with the free [URL QR code generator](/qr-code-generator/url). A smart redirect removes the extra step.",
      },
      { type: "h2", id: "how-smart-redirects-work", text: "How smart redirects work" },
      {
        type: "p",
        text: "An EndureQR [dynamic QR code](/dynamic-qr-code-generator) holds a short link. When someone scans it, EndureQR checks what kind of device opened the link and forwards it to the matching address.",
      },
      {
        type: "table",
        head: ["Device that scans", "Where it goes"],
        rows: [
          ["iPhone or iPad", "Your iPhone/iPad link, usually the App Store listing"],
          ["Android phone or tablet", "Your Android link, usually the Google Play listing"],
          ["Computer or any other device", "Your main link"],
        ],
      },
      {
        type: "p",
        text: "The code opens your store listing, not the app itself. If the app is already installed, the store page usually offers to open it. If you leave the iPhone/iPad or Android link empty, those devices get the main link instead.",
      },
      { type: "h2", id: "finding-your-store-links", text: "Finding your store links" },
      {
        type: "p",
        text: "Copy each link from your store listing, either with the share option in the store app or from the address bar when the listing is open in a web browser.",
      },
      {
        type: "ul",
        items: [
          "**App Store** links start with apps.apple.com and include your app's name and its numeric id.",
          "**Google Play** links start with play.google.com/store/apps/details?id= followed by your app's package name, such as com.example.app.",
          "**Check both on a phone.** Open each link before you save it, to make sure it shows the right app in the right store.",
          "**Only on one store?** Leave the other link empty and use the main link for a page that explains when the other version is coming.",
        ],
      },
      { type: "h2", id: "choosing-the-main-link", text: "Choosing the main link" },
      {
        type: "p",
        text: "The main link catches every scan that does not come from an iPhone, iPad or Android device. Make it a page on your website about the app, with a short description and both store badges. Nobody hits a dead end, and someone who opens the link on a laptop can still find the app and install it on their phone.",
      },
      { type: "h2", id: "designing-and-placing-the-code", text: "Designing and placing the code" },
      {
        type: "p",
        text: "Your app icon makes a natural logo, because it is already square and recognisable. Add it in the dashboard editor along with your colours and a frame with a clear call to action, such as \"Get the app\". The same rules as for any [QR code with a logo](/qr-code-with-logo) apply: keep the icon modest in size and the contrast high.",
      },
      {
        type: "ul",
        items: [
          "**Packaging and inserts.** Put the code where the customer first uses the product.",
          "**Shop counters and windows.** A code by the till invites people to install a loyalty or ordering app. Our page for [retail](/industries/retail) has more ideas.",
          "**Posters and event signs.** Make the code large enough to scan from a distance; see [QR code size for printing](/guides/qr-code-size-for-printing).",
          "**Receipts and business cards.** Small codes work if they are printed sharply with a clear margin around them.",
        ],
      },
      { type: "h2", id: "measuring-scans-and-installs", text: "Measuring scans and installs" },
      {
        type: "p",
        text: "EndureQR analytics show how many people scanned the code, split by iPhone and iPad, Android and computers, along with daily totals, approximate location and the busiest times of the week. That tells you which placements create interest. Scans are not installs, though. The stores report downloads in App Store Connect and the Google Play Console, so compare the two to see how many scanners go on to install. Our guide on [how to track QR code scans](/guides/track-qr-code-scans) has more on reading the numbers.",
      },
      {
        type: "p",
        text: "If you withdraw the app for a while, you can pause the code. Scanners then see a friendly page with your message and an optional date when it will be back. Smart redirects are part of Pro, at $3.99 a month or $29 a year, and Lifetime, at $79 once; see [pricing](/pricing) for details.",
      },
    ],
    faq: [
      {
        q: "Can one QR code link to both the App Store and Google Play?",
        a: "Yes, with a dynamic code that checks the device when it is scanned. EndureQR sends iPhone and iPad users to your App Store link, Android users to your Google Play link, and everyone else to your main link.",
      },
      {
        q: "Can I do this with a free static QR code?",
        a: "Not with a single link. The free options are a static code to a web page that shows both store badges, or two separate codes printed side by side.",
      },
      {
        q: "Does the code open my app if it is already installed?",
        a: "The code opens your store listing, not the app itself. If the app is already installed, the store page usually offers to open it.",
      },
      {
        q: "What happens when someone opens the code on a computer?",
        a: "They go to your main link. A web page about your app with both store badges works well here.",
      },
      {
        q: "Can I change the store links after printing?",
        a: "Yes. Edit any of the three links in your dashboard and the change applies on the next scan.",
      },
      {
        q: "Can EndureQR tell me how many people installed the app?",
        a: "EndureQR counts scans, split by iPhone/iPad, Android and computers. Installs are reported by the stores in App Store Connect and the Google Play Console.",
      },
    ],
    relatedTools: ["url", "youtube", "instagram"],
    relatedGuides: ["static-vs-dynamic-qr-codes", "track-qr-code-scans", "qr-code-design-best-practices"],
  },

  // ── 4. Bulk QR code generator ───────────────────────────────────────
  {
    slug: "bulk-qr-code-generator",
    title: "Bulk QR Code Generator: 500 Codes from One CSV",
    description:
      "Upload a CSV and create up to 500 dynamic QR codes at once. Get a ZIP of print-ready SVGs and a CSV of short links; edit any code later. Pro, $29 a year.",
    eyebrow: "Bulk creation",
    h1: "Bulk QR code generator: *hundreds of codes from one CSV*",
    intro:
      "Upload a CSV with a name and a destination on each row, and EndureQR creates one dynamic QR code per row, up to 500 per upload. You then download a ZIP of print-ready SVG files and a CSV of the short links. Every code can be edited after printing and has its own scan analytics.",
    tool: false,
    cta: { label: "Start bulk creating", href: "/signup?plan=pro-yearly" },
    benefits: [
      {
        title: "Up to 500 codes per upload",
        body: "A name, a destination and an optional folder on each row. Upload again for more; there is no cap on total codes.",
      },
      {
        title: "Print-ready files",
        body: "A ZIP of SVGs named after each row, plus a CSV that matches every name to its short link.",
      },
      {
        title: "Every code stays editable",
        body: "Each code is dynamic, so you can change its destination, pause it or check its scans later.",
      },
    ],
    steps: [
      {
        title: "Prepare your CSV",
        body: "Add columns for name, destination and, if you like, folder. Put one code on each row.",
      },
      {
        title: "Upload and check",
        body: "Upload the file and review the rows before you create anything.",
      },
      {
        title: "Create the codes",
        body: "EndureQR creates one dynamic code per row and files each one in its folder.",
      },
      {
        title: "Download the ZIP",
        body: "Get a print-ready SVG for every code and a CSV of the short links.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A bulk QR code generator creates many QR codes at once from a list, instead of one at a time. With EndureQR, you upload a CSV file with a name and a destination link on each row, and you get one dynamic QR code per row, up to 500 rows per upload. You then download a ZIP of print-ready SVG files and a CSV of the short links, ready for a printer or a designer.",
      },
      { type: "h2", id: "preparing-your-csv", text: "Preparing your CSV file" },
      {
        type: "p",
        text: "Any spreadsheet app can save a CSV. Put a header row at the top, then one row per code.",
      },
      {
        type: "p",
        text: "In Excel, use Save As and choose CSV UTF-8. In Google Sheets, use File, then Download, then Comma-separated values. In Numbers, use Export To and choose CSV. Saving as UTF-8 keeps accented letters in names intact. To see a QR code next to each row inside Excel itself, see [QR codes in Excel](/guides/excel-qr-code-generator).",
      },
      {
        type: "table",
        head: ["Column", "Needed", "What it holds"],
        rows: [
          ["name", "Recommended", "A label for the code, such as Table 12 or Room 204. It also names the SVG file."],
          ["destination", "Yes", "The full link the code should open, starting with https://"],
          ["folder", "Optional", "The folder to file the code in. New folders are created for you."],
        ],
      },
      { type: "p", text: "A short example looks like this:" },
      {
        type: "table",
        head: ["name", "destination", "folder"],
        rows: [
          ["Table 01", "https://example.com/menu?table=1", "Restaurant"],
          ["Table 02", "https://example.com/menu?table=2", "Restaurant"],
          ["Room 101", "https://example.com/rooms/101", "Hotel"],
        ],
      },
      {
        type: "ul",
        items: [
          "**Use distinct names.** Each SVG in the ZIP is named after its code, so clear names save sorting later.",
          "**Pad numbers.** Table 01 to Table 40 sorts in order. Table 1 to Table 40 may not.",
          "**Check the links first.** Open a few destinations in a browser before you upload. You can fix a wrong link later, but it is easier before printing.",
          "**Split long lists.** A list of more than 500 rows goes up in several uploads.",
        ],
      },
      { type: "h2", id: "what-you-download", text: "What you download" },
      {
        type: "p",
        text: "Once the codes are created, one click downloads a ZIP file containing:",
      },
      {
        type: "ul",
        items: [
          "**One SVG per code**, named after the name column. SVG is a vector format, so each code stays sharp at any print size.",
          "**A CSV of short links** that matches each name to its short link. Keep it for your records or pass it to whoever handles the print job.",
        ],
      },
      {
        type: "p",
        text: "Codes in the ZIP use a plain dark-on-white design that scans well. To add a logo, frame or brand colours to a particular code, open it in the dashboard editor and download it as PNG, SVG, JPG or PDF. For sizing advice, see [QR code size for printing](/guides/qr-code-size-for-printing).",
      },
      { type: "h2", id: "why-every-bulk-code-is-dynamic", text: "Why every bulk code is dynamic" },
      {
        type: "p",
        text: "Each row gets its own short link, so every code is a full [dynamic QR code](/dynamic-qr-code-generator). That matters more at scale than for a single code. If one destination in a batch of 300 has a typo, you fix that one link in the dashboard instead of reprinting the batch.",
      },
      {
        type: "ul",
        items: [
          "Change any code's destination after printing. The next scan follows the new link.",
          "See scans for each code: daily totals, devices, approximate location and time of day.",
          "Pause a single code with a friendly message, for example while a room is being refurbished.",
          "Codes keep redirecting to their last destination even if you cancel your plan.",
        ],
      },
      { type: "h2", id: "common-uses", text: "Common uses for bulk QR codes" },
      {
        type: "ul",
        items: [
          "**Restaurant tables.** One code per table, each pointing to the menu with the table number in the link. See our page for [restaurants](/industries/restaurants).",
          "**Hotel rooms.** A code per room for guest information, room service or feedback. See our page for [hotels](/industries/hotels).",
          "**Shelf labels and products.** A code per product line, linking to specifications, care guides or reviews.",
          "**Event signs and badges.** A code for each session room, stand or speaker page.",
          "**Client work.** Agencies can create a client's whole campaign in one upload and keep it in its own folder. See our page for [agencies](/industries/agencies).",
        ],
      },
      { type: "h2", id: "organising-large-sets", text: "Organising and tracking large sets" },
      {
        type: "p",
        text: "Hundreds of codes need structure. The folder column files codes as they are created, and search helps you find any code later. Each code has its own analytics, and you can export scans as CSV to combine them in a spreadsheet. Read [how to track QR code scans](/guides/track-qr-code-scans) for ways to compare placements.",
      },
      {
        type: "p",
        text: "Bulk create is part of Pro, at $3.99 a month or $29 a year, and Lifetime, at $79 once. There is no limit on the total number of codes or scans. See the [pricing page](/pricing) for details.",
      },
    ],
    faq: [
      {
        q: "How many QR codes can I create at once?",
        a: "Up to 500 rows per CSV upload. You can upload as many files as you need, and there is no cap on the total number of dynamic codes.",
      },
      {
        q: "What columns does the CSV need?",
        a: "A name and a destination for each row, plus an optional folder. Start the file with a header row that uses those column names.",
      },
      {
        q: "Can I bulk create static QR codes for free?",
        a: "No. Bulk creation makes dynamic codes and is part of Pro and Lifetime. The free generator makes one static code at a time.",
      },
      {
        q: "What file format are the bulk codes?",
        a: "Each code comes as an SVG inside a ZIP, together with a CSV that lists every name and short link. SVG stays sharp at any print size.",
      },
      {
        q: "Can I add my logo to bulk-created codes?",
        a: "Yes, one code at a time. Open a code in the dashboard editor to add a logo, frame and colours, then download it as PNG, SVG, JPG or PDF.",
      },
      {
        q: "Can I change a destination after printing?",
        a: "Yes. Every bulk-created code is dynamic, so you can edit its destination in the dashboard and the next scan follows the new link.",
      },
    ],
    relatedTools: ["url", "vcard", "location"],
    relatedGuides: ["qr-code-size-for-printing", "qr-code-for-restaurant-menu", "track-qr-code-scans"],
  },
  // ── 5. QR code generator with no watermark ──────────────────────────
  {
    slug: "qr-code-generator-no-watermark",
    title: "QR Code Generator With No Watermark: Free, Full Quality",
    description:
      "Make QR codes with no watermark and no sign-up. Download full-size PNG, SVG or PDF free, use them commercially without credit, and they never expire.",
    eyebrow: "No-watermark QR codes",
    h1: "A free QR code generator with *no watermark*",
    intro:
      "Make a QR code below and download it clean: no watermark, no generator logo, no sign-up and no account. Every download is full quality, up to 4096 px or vector SVG and PDF, and you can use the code commercially without crediting anyone. The codes are static, so they never expire and have no scan limit.",
    tool: true,
    cta: { label: "Make a QR code", href: "#generator" },
    benefits: [
      {
        title: "Nothing added to your code",
        body: "No watermark, no badge in the frame and no generator logo in the centre. The only logo in your code is one you upload yourself.",
      },
      {
        title: "Full quality without an account",
        body: "PNG, JPEG, SVG and PDF at 512 to 4096 px, straight away. There is no sign-up wall and no low-resolution preview to pay your way out of.",
      },
      {
        title: "Yours to use, for good",
        body: "Static codes never expire and have no scan limit. Use them on products, packaging and ads without crediting EndureQR.",
      },
    ],
    steps: [
      { title: "Pick a type", body: `Choose from ${QR_TYPES.length} types, including website links, WiFi, contact cards, WhatsApp, email and social profiles.` },
      { title: "Enter your content", body: "Fill in the link or details. The preview updates as you type, and nothing you enter leaves your browser." },
      { title: "Make it yours", body: "Add your own logo, brand colours and a frame with your own text, such as \"Scan for the menu\"." },
      { title: "Download", body: "Save SVG or PDF for print, or PNG or JPEG for screens and documents, with no watermark on any of them." },
    ],
    body: [
      {
        type: "p",
        text: "Yes, you can make a QR code with no watermark for free, and without creating an account. The EndureQR generator above builds the code in your browser and lets you download it at full quality in four formats. Nothing is stamped on the code or its frame, and because it is a **static** code, it holds your content directly and works without us.",
      },
      { type: "h2", id: "what-counts-as-a-watermark", text: "What counts as a watermark on a QR code?" },
      {
        type: "p",
        text: "On QR codes, a watermark is anything that puts the generator's brand on your printed code, or keeps a clean version behind a paywall. It is not always a faint logo across the image.",
      },
      {
        type: "ul",
        items: [
          "**A logo in the centre.** Some free tools put their own icon where your logo would go.",
          "**A branded frame or caption.** A line such as \"made with\" printed under the code, or a frame that can only be removed on a paid plan.",
          "**A low-resolution download.** A small, blurry PNG for free, with SVG, PDF or large sizes only after you sign up or pay.",
          "**A branded redirect.** The code points to the generator's own short link instead of your content. Scanners may see the generator's name, a splash page or ads before they reach you, and the code can stop working when a trial ends.",
        ],
      },
      { type: "h2", id: "how-to-check-a-generator", text: "How to check a generator before you print" },
      {
        type: "ol",
        items: [
          "Download the largest size you can without signing in, and zoom in on the code and its frame.",
          "Scan the download with your phone camera and read the preview before you tap. Your own address means a static code; an unfamiliar short link means the code depends on that service.",
          "Check which formats are free. Print work needs SVG or PDF, so a free plan that only offers a small PNG is a hidden cost.",
          "Read the terms for two things: whether commercial use is allowed, and what happens to your codes when a trial or plan ends.",
        ],
      },
      { type: "h2", id: "why-static-codes-are-clean", text: "Why static codes have nothing to remove" },
      {
        type: "p",
        text: "A static QR code stores its content in the pattern itself: the full web address, the WiFi password or the contact details. When someone scans it, their phone acts on that content directly. There is no short link, no server in between and nothing that could add branding later. Once you have downloaded it, the code works without EndureQR, and we have no way to change, track or disable it.",
      },
      {
        type: "p",
        text: "That is also why static codes never expire and have no scan limit: nothing is counting. The [static vs dynamic guide](/guides/static-vs-dynamic-qr-codes) explains the difference in more detail.",
      },
      { type: "h2", id: "which-file-to-download", text: "Which file to download" },
      {
        type: "table",
        head: ["Format", "Best for", "Good to know"],
        rows: [
          ["SVG", "Print, signage and sending to a designer", "Vector, so it stays sharp at any size"],
          ["PDF", "Print shops and documents", "Set at 300 dpi"],
          ["PNG", "Websites, slides and email", "Pick 2048 or 4096 px if it may be printed later"],
          ["JPEG", "Apps and tools that only accept JPEG", "No transparency"],
        ],
      },
      {
        type: "p",
        text: "Every format is free at 512, 1024, 2048 or 4096 px. Leave a clear border around the code when you place it, and print it large enough for the scanning distance; [QR code size for printing](/guides/qr-code-size-for-printing) has the numbers.",
      },
      { type: "h2", id: "adding-your-own-branding", text: "Adding your own branding instead" },
      {
        type: "p",
        text: "The space other tools use for their brand is yours. Upload a PNG, JPEG, SVG or WebP logo and the generator places it in the centre, switching error correction to level H so the code still scans. Pick dark brand colours on a light background, add a frame with your own call to action, and watch the contrast warning while you design. The [QR code with logo](/qr-code-with-logo) page covers sizes and file formats.",
      },
      { type: "h2", id: "when-you-need-more", text: "When you need more than a static code" },
      {
        type: "p",
        text: "A static code can't be changed after printing, and it can't count scans. If you need either, a [dynamic QR code](/dynamic-qr-code-generator) points to a short endureqr.com link that you can redirect any time, with scan analytics. Scanners go straight to your page, with no splash page or ads in between. A free account includes one dynamic code; Pro makes them unlimited, and the codes keep working even if you cancel.",
      },
    ],
    faq: [
      {
        q: "Is this QR code generator really free with no watermark?",
        a: "Yes. There is no watermark on any download, no generator logo in the code or frame, and no sign-up. You can make as many static codes as you like.",
      },
      {
        q: "Do I need an account to download?",
        a: "No. Every format and size downloads straight from this page without an account.",
      },
      {
        q: "Can I use the QR codes commercially?",
        a: "Yes. Free static codes can be used for any lawful purpose, including products, packaging and advertising, with no credit to EndureQR.",
      },
      {
        q: "Will people see ads when they scan my code?",
        a: "No. A static code opens your content directly, so there is no page in between where ads or branding could appear.",
      },
      {
        q: "Do the codes expire or have a scan limit?",
        a: "No. Static codes store your content in the pattern, so nothing can switch them off and nothing counts the scans.",
      },
      {
        q: "Can I get a high-resolution or vector file for free?",
        a: "Yes. SVG and PDF are vector-ready for print, and PNG and JPEG go up to 4096 px, all free.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard", "whatsapp"],
    relatedGuides: ["static-vs-dynamic-qr-codes", "qr-code-design-best-practices", "qr-code-size-for-printing"],
  },

  // ── 6. QR code generator with no expiration ─────────────────────────
  {
    slug: "qr-code-generator-no-expiration",
    title: "Free QR Code Generator, No Expiration: Permanent Codes",
    description:
      "Create free QR codes that never expire and have no redirect. Your link is stored in the pattern itself: no trial, no scan limit, nothing to switch off.",
    eyebrow: "Permanent QR codes",
    h1: "Free QR codes that *never expire*",
    intro:
      "Codes from this generator are static: your link, WiFi password or contact details are stored in the pattern itself. There is no redirect, no trial, no subscription and no server that can switch them off, and nothing counts the scans. Phones read them without ever contacting EndureQR. Make one below without signing up.",
    tool: true,
    cta: { label: "Make a permanent QR code", href: "#generator" },
    benefits: [
      {
        title: "No trial to run out",
        body: "There is no account and no countdown. The code you download today scans exactly the same way years from now.",
      },
      {
        title: "No redirect in between",
        body: "No short link and no splash page. The phone acts on what is in the pattern, so the code doesn't depend on any service staying online.",
      },
      {
        title: "Unlimited scans",
        body: "Nothing counts or caps the scans, so a code on a busy poster, menu or package never hits a limit.",
      },
    ],
    steps: [
      { title: "Pick a type", body: `Choose a website link, WiFi network, contact card, text, email or one of ${QR_TYPES.length - 5} other types.` },
      { title: "Enter content that lasts", body: "For links, use a page on your own website that you plan to keep, rather than a temporary or shortened address." },
      { title: "Style and test", body: "Add your logo, colours and a frame, then scan the preview and check it opens the right thing." },
      { title: "Download and print", body: "Save SVG or PDF for print, or PNG or JPEG for screens. The file is yours to keep and reprint." },
    ],
    body: [
      {
        type: "p",
        text: "A QR code with no expiration is a **static** code: the content is written into the pattern of squares, so there is nothing to renew and nothing that can be switched off. Every code made with the free generator on this page is static. It keeps scanning as long as the print is readable and, for links, as long as the page it points to stays online.",
      },
      { type: "h2", id: "why-free-codes-expire", text: "Why some free QR codes expire" },
      {
        type: "p",
        text: "When a QR code \"expires\", the code itself hasn't changed. It was a **dynamic** code that pointed to a short link on the generator's server, and the service stopped forwarding scans. That usually happens for one of these reasons:",
      },
      {
        type: "ul",
        items: [
          "The generator made a dynamic code by default, and the free trial behind it ended.",
          "The plan has a scan limit, and the code stopped once it was reached.",
          "The subscription was cancelled or the account was closed, and the short links went with it.",
          "The service shut down, taking its short domain with it.",
        ],
      },
      {
        type: "p",
        text: "A static code avoids all four, because it never depends on a service. When [we tested 20 free QR code generators](/guides/free-qr-code-generators-tested), only 6 gave a direct code without an account; two gave codes that stop after 7 days or 100 scans. Our guide [Do QR codes expire?](/guides/do-qr-codes-expire) goes through each case and how to check a code you already have.",
      },
      { type: "h2", id: "no-redirect", text: "A QR code with no redirect: how to check" },
      {
        type: "p",
        text: "A QR code with no redirect opens your link directly: the phone reads your own address from the pattern and goes straight there. A code with a redirect holds someone else's short link instead, so every scan passes through their server first. That server is what lets a code be edited or tracked, and also what lets it be switched off.",
      },
      {
        type: "p",
        text: "To check any code, scan it and read the address your phone shows before you tap. Your own domain means no redirect. A short address you don't recognise means the code depends on that service. You can also upload a photo or screenshot of the code to our free [QR code scanner](/qr-code-scanner), which shows the full content and flags well-known short-link services. Every code made on this page encodes your link exactly as you typed it.",
      },
      { type: "h2", id: "how-to-make-a-permanent-code", text: "How to make sure a QR code never expires" },
      {
        type: "ol",
        items: [
          "Use a static code whenever the content won't change, such as your main website, a WiFi network or a contact card.",
          "Scan your download and read the preview. It should show your own content, not an unfamiliar short link.",
          "For links, point to a stable page on a domain you own, and keep the domain renewed.",
          "If the page moves, set up a redirect from the old address on your own site, so the printed code keeps landing somewhere useful.",
          "Print a test at the real size and scan it before the full run.",
        ],
      },
      { type: "h2", id: "what-a-permanent-code-can-hold", text: "What a permanent QR code can hold" },
      {
        type: "table",
        head: ["Type", "What it stores", "Works offline?"],
        rows: [
          ["Website link", "The full web address", "No, it opens a web page"],
          ["WiFi", "Network name, password and security type", "Yes, the phone joins directly"],
          ["Contact card", "Name, phone, email and address", "Yes, it saves to contacts"],
          ["Text", "Up to 300 characters", "Yes, it shows on screen"],
          ["Email, SMS and phone", "Address or number, and an optional message", "Yes, it opens the right app"],
          ["WhatsApp", "A wa.me chat link with your number", "No, it opens a chat online"],
        ],
      },
      {
        type: "p",
        text: "WiFi, contact and text codes work even with no signal, which makes them a good fit for printed materials that will be around for years.",
      },
      { type: "h2", id: "where-permanent-codes-work-best", text: "Where permanent QR codes work best" },
      {
        type: "p",
        text: "Static codes suit anything printed once and expected to last, where the content stays the same:",
      },
      {
        type: "ul",
        items: [
          "**WiFi signs** in holiday rentals, offices and waiting rooms, as long as the password stays the same.",
          "**Business cards and name badges** with a contact card, so people save your details in one scan.",
          "**Product packaging and labels** that link to your main website or a manual page you'll keep online.",
          "**Equipment and asset labels** with short text instructions or a support email, which work even with no signal.",
          "**Plaques, signs and engraved items**, where reprinting is expensive or impossible.",
        ],
      },
      { type: "h2", id: "what-can-still-break", text: "The one thing that can still break: the destination" },
      {
        type: "p",
        text: "A permanent code is only as permanent as what it points to. If a link code leads to a page that is deleted, moved or left on a domain that lapses, the code still scans but lands on an error. A WiFi code stops connecting if you change the network password. Plan for this before you print: use addresses you control, and keep a note of where each code is and what it holds.",
      },
      { type: "h2", id: "permanent-and-editable", text: "Permanent and editable: dynamic codes that survive cancelling" },
      {
        type: "p",
        text: "If the destination will change, such as a menu, an event page or a listing, a static code means reprinting. A [dynamic QR code](/dynamic-qr-code-generator) lets you change the link after printing and see scan analytics. Some services switch dynamic codes off when you stop paying. EndureQR doesn't: if you cancel, your dynamic codes keep sending scans to the last destination you set. Your first dynamic code is free with an account.",
      },
    ],
    faq: [
      {
        q: "Do QR codes from this generator expire?",
        a: "No. They are static codes with your content stored in the pattern, so there is no trial, subscription or server that can switch them off.",
      },
      {
        q: "Is there a free QR code generator that doesn't expire?",
        a: "Yes: this one. Codes made here are static and free, with no sign-up and no trial, so they never expire. Generators that make dynamic codes by default can switch them off when a trial or plan ends, so check before you print.",
      },
      {
        q: "Is there a scan limit?",
        a: "No. Nothing counts the scans of a static code, so it works no matter how many times it's scanned.",
      },
      {
        q: "How long does a QR code last?",
        a: "A static QR code has no time limit built in. It lasts as long as the print stays readable and, for a link, as long as the page it opens stays online. Only dynamic codes, which depend on a service, can be switched off.",
      },
      {
        q: "What happens to my codes if EndureQR shuts down?",
        a: "Nothing. Static codes don't contact EndureQR when scanned, so they keep working without us.",
      },
      {
        q: "Can I change a permanent QR code after printing?",
        a: "No. The content is fixed in the pattern. Make a new code, or use a dynamic code if you expect the destination to change.",
      },
      {
        q: "Do I need an account to make one?",
        a: "No. Make and download as many permanent codes as you like without signing up.",
      },
      {
        q: "What is a QR code with no redirect?",
        a: "It's the same thing as a static code: scanning opens your link directly, with no short link or service in between.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard", "text"],
    relatedGuides: ["do-qr-codes-expire", "static-vs-dynamic-qr-codes", "qr-code-not-scanning"],
  },
  // ── 7. QR code generator with no sign-up ────────────────────────────
  {
    slug: "qr-code-generator-no-sign-up",
    title: "QR Code Generator With No Sign-Up, No Account, No Login",
    description:
      "Make a QR code with no sign-up, no account and no email. Download PNG, SVG or PDF straight away, free. Codes never expire and work without us.",
    eyebrow: "No account needed",
    h1: "A free QR code generator with *no sign-up*",
    intro:
      "Make a QR code below and download it straight away: no account, no email address, no login and no trial. Every format is free at full quality, the code is built in your browser, and it never expires because it doesn't depend on an account that could be closed.",
    tool: true,
    cta: { label: "Make a QR code now", href: "#generator" },
    benefits: [
      {
        title: "No email, no password",
        body: "Nothing to fill in except your content. There is no sign-up form between you and the download, and no account to remember later.",
      },
      {
        title: "Your details stay with you",
        body: "The code is built in your browser. The link, WiFi password or contact details you type are not sent to us or stored anywhere.",
      },
      {
        title: "Codes that don't need an account",
        body: "Static codes hold your content directly, so they keep working whether or not you ever sign up, and even if EndureQR disappears.",
      },
    ],
    steps: [
      { title: "Pick a type", body: `Website link, WiFi, contact card, WhatsApp, email, text or one of ${QR_TYPES.length - 6} other types.` },
      { title: "Enter your content", body: "The preview updates as you type. Scan it with your phone to check it opens the right thing." },
      { title: "Style it", body: "Choose colours and dot styles, upload your logo and add a frame with your own text." },
      { title: "Download", body: "Save PNG, JPEG, SVG or PDF at up to 4096 px. No account, no email, no watermark." },
    ],
    body: [
      {
        type: "p",
        text: "Yes, you can make a QR code without signing up. The generator on this page works with no account, no email address and no login: choose a type, enter your content and download the file. It is free for any number of codes, and the codes are **static**, so they keep working without an account behind them.",
      },
      { type: "h2", id: "why-generators-ask-you-to-sign-up", text: "Why do so many QR code generators ask you to sign up?" },
      {
        type: "p",
        text: "Usually because the code they make is **dynamic**. Instead of your link, it holds a short link on the generator's server, and the account is how they keep track of it. That model works when you need it, but it also means the code depends on the account. When [we tested 20 free QR code generators](/guides/free-qr-code-generators-tested), 11 needed an account before you could download anything, and only 6 gave a direct code without one.",
      },
      {
        type: "p",
        text: "A sign-up wall often comes with other strings: a free trial that ends, a scan limit, a low-resolution download unless you upgrade, or marketing emails. None of that is needed for a code that only has to open a link or share details.",
      },
      { type: "h2", id: "what-you-get-without-an-account", text: "What you get without an account" },
      {
        type: "table",
        head: ["Feature", "Without an account", "With a free account"],
        rows: [
          [`Static QR codes, all ${QR_TYPES.length} types`, "Unlimited", "Unlimited"],
          ["PNG, JPEG, SVG and PDF up to 4096 px", "Yes", "Yes"],
          ["Logo, colours, dot styles and frames", "Yes", "Yes"],
          ["Watermark", "None", "None"],
          ["Codes kept in a dashboard", "No, keep your files", "Your dynamic code"],
          ["Edit the link after printing", "No", "One dynamic code"],
          ["Scan analytics", "No", "For your dynamic code"],
        ],
      },
      {
        type: "p",
        text: "Most people never need the right-hand column. If your content won't change, a static code made here is the simplest and most durable option.",
      },
      { type: "h2", id: "what-people-make", text: "What you can make in a minute, without signing up" },
      {
        type: "ul",
        items: [
          "**A link to your website or online menu**, for flyers, table tents and shop windows. Start with the [URL QR code generator](/qr-code-generator/url).",
          "**A WiFi sign** so guests join without typing the password, using the [WiFi QR code generator](/qr-code-generator/wifi).",
          "**A contact card** for business cards and name badges that saves your details in one scan, with the [vCard generator](/qr-code-generator/vcard).",
          "**A WhatsApp chat link** with your message already typed, from the [WhatsApp QR code generator](/qr-code-generator/whatsapp), or an email draft or text message that opens ready to send.",
          "**A one-off code** for a school project, a wedding table or a test print, where an account would be overkill.",
        ],
      },
      { type: "h2", id: "is-it-safe", text: "Is a no-sign-up QR code safe to use?" },
      {
        type: "p",
        text: "Yes. Check two things with any generator, including this one. First, scan the download and read the preview: it should show your own link or details, not an unfamiliar short link that redirects through someone else's server. Second, check whether the tool needs to send your content anywhere. Here it doesn't. The code is drawn in your browser, which matters for things like WiFi passwords and personal contact details.",
      },
      {
        type: "p",
        text: "For people scanning your code, a static code is also the safer kind: it opens your content directly, with no page in between where ads or tracking could appear. Our guide [are QR codes safe?](/guides/are-qr-codes-safe) covers how to spot a fake code.",
      },
      { type: "h2", id: "keep-your-files", text: "Without an account, keep your own copy" },
      {
        type: "p",
        text: "Because nothing is saved to an account, the downloaded file is your record. A few habits help:",
      },
      {
        type: "ul",
        items: [
          "Download an **SVG or PDF** as your master copy, since vector files scale to any print size.",
          "Name the file after what the code does, such as \"wifi-guest-2026.svg\", and keep it with the design files it appears in.",
          "Write down what each printed code contains and where it's used, so you know which ones to reprint if a link or password changes.",
          "If you lose the file, you can make an identical code again by entering the same content and settings.",
        ],
      },
      { type: "h2", id: "when-an-account-helps", text: "When an account is worth it" },
      {
        type: "p",
        text: "Create a free account only if you need to change where a code points after printing, or want to see how often it's scanned. That needs a [dynamic QR code](/dynamic-qr-code-generator), and the free account includes one. Pro makes them unlimited and adds [bulk creation](/bulk-qr-code-generator). If you ever cancel, your dynamic codes keep redirecting to their last destination.",
      },
      {
        type: "p",
        text: "For everything else, stay here: make the code, download it [with no watermark](/qr-code-generator-no-watermark), and print it knowing it [will never expire](/qr-code-generator-no-expiration).",
      },
    ],
    faq: [
      {
        q: "Can I make a QR code without signing up?",
        a: "Yes. Choose a type, enter your content and download. There is no account, email or login step anywhere on this page.",
      },
      {
        q: "Is it really free?",
        a: "Yes. Static codes are free with no limit on how many you make, in every format and size, with no watermark and no trial.",
      },
      {
        q: "Will my QR code stop working because I don't have an account?",
        a: "No. A static code holds your content in the pattern itself and never contacts EndureQR when scanned, so it doesn't depend on any account.",
      },
      {
        q: "Do you store what I type?",
        a: "No. The code is generated in your browser, so your links, passwords and contact details are not sent to our servers.",
      },
      {
        q: "Can I edit the QR code later without an account?",
        a: "No. A static code is fixed once downloaded. To change it, make a new one. If you need to edit after printing, a free account includes one dynamic code.",
      },
      {
        q: "Can I use the codes for my business?",
        a: "Yes. You can use them commercially, on products, menus, packaging and ads, with no credit to EndureQR.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard", "text"],
    relatedGuides: ["free-qr-code-generators-tested", "are-qr-codes-safe", "static-vs-dynamic-qr-codes"],
  },

  // ── 8. Digital business card ─────────────────────────────────────────
  {
    slug: "digital-business-card",
    title: "Free Digital Business Card with a QR Code",
    description:
      "Make a free digital business card with a QR code. People scan it to call, email, WhatsApp or save you to contacts, with no app. Edit it any time after printing.",
    eyebrow: "Digital business cards",
    h1: "A free *digital business card* with a QR code",
    intro:
      "Your digital business card is a page with your photo, name, job and every way to reach you, opened by scanning a QR code. People tap to call, email, message you on WhatsApp or save you straight to their phone's contacts. It opens in any phone's browser, with no app and no account for the person scanning. Your first card is free, and you can change it any time without reprinting the code.",
    tool: false,
    cta: { label: "Make your free card", href: "/signup?next=%2Fdashboard%2Fcodes%2Fnew%3Ftype%3Dcard" },
    benefits: [
      {
        title: "Opens for everyone",
        body: "The card opens in the phone's browser. The person scanning doesn't need an app, an account or any particular social network.",
      },
      {
        title: "Save contact in one tap",
        body: "A Save contact button adds your name, numbers, email, website and photo to their contacts, so they can find you later.",
      },
      {
        title: "Change it after printing",
        body: "New job, new number? Edit the card and the printed QR code shows the new details on the next scan.",
      },
    ],
    steps: [
      { title: "Create a free account", body: "Sign up with your email. Your free plan includes one digital business card and one dynamic QR code." },
      { title: "Add your details", body: "Name, job title, company, a short intro, phone, WhatsApp, email, website, LinkedIn, Instagram and address. Fill in only what you want to share." },
      { title: "Add a photo and colour", body: "Upload a photo or logo, choose your card colour and check the live preview as you type." },
      { title: "Download the QR code", body: "Download PNG, SVG, JPEG or PDF for your printed cards, badges and slides, or show the code on your phone screen." },
    ],
    body: [
      { type: "h2", id: "what-is-it", text: "What is a digital business card?" },
      {
        type: "p",
        text: "A digital business card is a business card that lives online. Instead of a name and number printed on paper, you share a link or a QR code that opens a page with all your details and one-tap buttons to contact you. You can still print the QR code on a paper card, so people who prefer paper get both.",
      },
      {
        type: "p",
        text: "EndureQR cards are built for the person receiving them. The card opens in a normal browser on any iPhone or Android phone. There's nothing to install, and nobody has to sign in to see your details.",
      },
      { type: "h2", id: "whats-on-the-card", text: "What you can put on your card" },
      {
        type: "table",
        head: ["Field", "What it does when tapped"],
        rows: [
          ["Phone", "Calls you"],
          ["WhatsApp", "Opens a chat with you"],
          ["Email", "Starts an email to you"],
          ["Website", "Opens your site"],
          ["LinkedIn and Instagram", "Opens your profile"],
          ["Address", "Opens it in maps"],
          ["Save contact", "Adds everything, with your photo, to their contacts"],
        ],
      },
      {
        type: "p",
        text: "Every card can also show its own QR code on screen, so you can let someone scan it from your phone, and a Share button sends the card link through any messaging app.",
      },
      { type: "h2", id: "card-or-vcard", text: "Digital card or contact QR code?" },
      {
        type: "p",
        text: "There are two ways to put your contact details in a QR code, and both are free on EndureQR.",
      },
      {
        type: "table",
        head: ["", "Digital business card", "Contact card (vCard) QR code"],
        rows: [
          ["What the code holds", "A short link to your card page", "Your details themselves"],
          ["Change details after printing", "Yes", "No, make a new code"],
          ["Photo, intro and buttons", "Yes", "No"],
          ["See how many scans", "Yes", "No"],
          ["Works with no internet", "No, it opens a web page", "Yes"],
          ["Account needed to make it", "Yes, free", "No"],
        ],
      },
      {
        type: "p",
        text: "If your details rarely change and you want something that works offline, the free [contact card QR code generator](/qr-code-generator/vcard) is enough. If you want a card you can update, with your photo and scan counts, use a digital business card.",
      },
      { type: "h2", id: "where-to-use", text: "Where to use it" },
      {
        type: "ul",
        items: [
          "**Paper business cards.** Print the QR code on the back. Our [business card QR code guide](/guides/qr-code-business-card) covers size and layout: at least 2 to 2.5 cm wide, with a blank margin around it.",
          "**Events and trade shows.** Show the card's QR on your phone screen, or print it on your badge or stand.",
          "**Email signatures and slides.** Add the code as an image, or link to your card directly.",
          "**Shop counters, vans and invoices.** Anywhere a customer might want to save your number for later.",
        ],
      },
      {
        type: "p",
        text: "LinkedIn now has its own business card, but it can't share a phone number or email and works best for LinkedIn members. Our guide to the [LinkedIn Business Card](/blog/linkedin-business-card) compares the two.",
      },
      { type: "h2", id: "privacy", text: "Privacy" },
      {
        type: "p",
        text: "Your card is only shown to people who scan its code or open its link. Card pages are hidden from search engines, and you choose every field that appears. Scan counts record the date, device type and approximate city, never IP addresses. You can pause the card or delete it at any time.",
      },
      { type: "h2", id: "pricing", text: "Pricing" },
      {
        type: "p",
        text: "Your first digital business card is free, with no time limit, alongside your free dynamic QR code. For more cards, for example one per person on your team, [Pro](/pricing) includes unlimited cards and dynamic codes for $3.99 a month or $29 a year. Cards keep working if you cancel.",
      },
    ],
    faq: [
      { q: "Is the digital business card really free?", a: "Yes. Your free account includes one digital business card with no time limit, plus one dynamic QR code. Pro adds unlimited cards." },
      { q: "Does the person scanning need an app?", a: "No. The card opens in their phone's browser, and they don't need an account. The Save contact button works on iPhone and Android." },
      { q: "Can I change my card after printing the QR code?", a: "Yes. Edit the card in your dashboard and the same printed code shows the new details on the next scan." },
      { q: "Can I see who scanned my card?", a: "You see how many scans it gets, with the date, device type and approximate city. No names or IP addresses are recorded." },
      { q: "Will my card show up on Google?", a: "No. Card pages are hidden from search engines, so only people with the code or link see them." },
      { q: "What happens if I stop paying for Pro?", a: "Your cards and codes keep working. If you have more cards than the free plan includes, editing them pauses until you resume a plan." },
    ],
    relatedTools: ["vcard", "linkedin", "whatsapp"],
    relatedGuides: ["qr-code-business-card", "static-vs-dynamic-qr-codes", "track-qr-code-scans"],
  },
];

export const featurePage = (slug: FeatureSlug) => FEATURE_PAGES.find((p) => p.slug === slug)!;
