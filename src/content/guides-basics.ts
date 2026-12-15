import type { Guide } from "@/content/guides";
import { QR_TYPES } from "@/lib/qr-types";

export const GUIDES_BASICS: Guide[] = [
  // ── 1. What is a QR code? ───────────────────────────────────────────
  {
    slug: "what-is-a-qr-code",
    title: "What is a QR code (Quick Response code)? How it works",
    h1: "What is a QR code? How the pattern works and what it can hold",
    description:
      "A QR code is a square barcode that stores links, text or data in a grid of modules. Learn how it works, its parts, versions and error correction levels.",
    category: "Basics",
    published: "2026-10-26",
    updated: "2026-12-03",
    readMinutes: 7,
    summary:
      "QR codes look like random noise, but every square has a job. Here is how the pattern stores data, how a phone reads it and why a damaged code can still scan.",
    body: [
      {
        type: "p",
        text: "A QR code (Quick Response code) is a two-dimensional barcode that stores data in a square grid of dark and light modules. A phone camera decodes the pattern back into text, such as a web address, WiFi login or contact card. Denso Wave developed it in 1994 to track car parts, and the format is an international standard, ISO/IEC 18004. The largest version holds up to 7,089 digits or 2,953 bytes.",
      },
      { type: "h2", id: "how-a-qr-code-works", text: "How does a QR code work?" },
      {
        type: "p",
        text: "A QR code stores data in both directions, across and down, and a phone camera decodes that pattern back into text. A traditional barcode stores data in one direction only, as a row of lines of different widths, so a QR code holds far more in the same space. A product barcode carries a short number. A QR code can carry thousands of characters.",
      },
      {
        type: "p",
        text: "When you make a code, the generator turns your content into a stream of bits, adds extra error correction data, and lays the result out in a grid that follows the international standard [ISO/IEC 18004](https://www.qrcode.com/en/about/standards.html). It then applies one of eight mask patterns, which shuffles light and dark modules so the code avoids large blank areas or shapes that could confuse a scanner.",
      },
      { type: "h3", text: "How a phone reads a QR code" },
      {
        type: "p",
        text: "Reading a code reverses the process:",
      },
      {
        type: "ol",
        items: [
          "The camera captures an image and the software looks for the three large squares in the corners.",
          "From their positions it works out the size, angle and orientation of the code. This is why a QR code scans upside down or at a slant.",
          "It reads the format information to learn which error correction level and mask were used.",
          "It samples every module as dark or light and removes the mask.",
          "It uses the error correction data to repair anything missing or misread, then decodes the content.",
        ],
      },
      {
        type: "p",
        text: "All of this happens on the phone, without an internet connection. You only need to be online if the content is a web address and you choose to open it.",
      },
      { type: "h2", id: "parts-of-a-qr-code", text: "The parts of a QR code" },
      {
        type: "p",
        text: "Every QR code contains the same set of functional patterns. They do not hold your data. They help the scanner find and read the parts that do.",
      },
      {
        type: "table",
        head: ["Part", "What it looks like", "What it does"],
        rows: [
          ["Modules", "The small dark and light squares", "Each one stores a single bit"],
          ["Finder patterns", "Three large squares in the top-left, top-right and bottom-left corners", "Let the scanner locate the code and tell which way up it is"],
          ["Separators", "A thin light band around each finder pattern", "Keep the finder patterns distinct from the data"],
          ["Timing patterns", "A row and a column of alternating dark and light modules between the finder patterns", "Show the scanner how large each module is and where the grid lines fall"],
          ["Alignment patterns", "Smaller squares with a dot in the centre, from version 2 upwards", "Correct for distortion when the code is tilted or on a slightly curved surface"],
          ["Format information", "Strips of modules beside the finder patterns", "Record the error correction level and mask pattern"],
          ["Version information", "Small blocks near two corners, from version 7 upwards", "Record the version number of larger codes"],
          ["Quiet zone", "A plain light margin 4 modules wide", "Separates the code from anything printed around it"],
        ],
      },
      {
        type: "p",
        text: "Everything else in the grid is your data and its error correction codewords. The empty fourth corner is deliberate: it is how the scanner knows which way round the code is.",
      },
      {
        type: "p",
        text: "In practice, the finder patterns and the quiet zone are the parts that custom designs most often damage. Shapes that disguise the corner squares, or a layout that crops the margin, are common reasons a code looks fine but will not scan. Our guide to [QR code design best practices](/guides/qr-code-design-best-practices) covers what is safe to change.",
      },
      { type: "h2", id: "versions-and-capacity", text: "How much data can a QR code hold?" },
      {
        type: "p",
        text: "The largest QR code can hold up to 7,089 digits or 2,953 bytes of general text, though most real codes hold far less. QR codes come in **40 versions**. The version describes the size of the grid, not a newer edition of the format. Version 1 is 21 by 21 modules, and each version adds 4 modules per side, up to 177 by 177 for version 40.",
      },
      {
        type: "p",
        text: "How much a code can hold depends on its version, its error correction level and the kind of characters you store. The standard has four main encoding modes: numeric (digits only), alphanumeric (digits, capital letters and a few symbols), byte (any text, including lower case and accented characters) and kanji. The limits for the largest code at the lowest error correction level are:",
      },
      {
        type: "table",
        head: ["Content", "Maximum in a version 40 code at level L"],
        rows: [
          ["Digits only", "7,089 characters"],
          ["Alphanumeric", "4,296 characters"],
          ["Byte (general text)", "2,953 bytes"],
          ["Kanji", "1,817 characters"],
        ],
      },
      {
        type: "p",
        text: "Real codes rarely come close to these limits. A generator picks the smallest version that fits your content. More content means more modules, which means smaller modules at the same print size. That is why a long web address needs a larger print than a short one. See [QR code size for printing](/guides/qr-code-size-for-printing) for the numbers.",
      },
      { type: "h2", id: "error-correction", text: "Why do damaged QR codes still scan?" },
      {
        type: "p",
        text: "Damaged QR codes still scan because they carry extra error correction data that lets the scanner rebuild what is missing. QR codes use [Reed-Solomon error correction](https://www.qrcode.com/en/about/error_correction.html), a well-established method also used in CDs and other digital storage. The generator adds extra codewords calculated from your data. If part of the code is scratched, dirty or covered, the scanner uses those codewords to fill the gaps. There are four levels.",
      },
      {
        type: "table",
        head: ["Level", "Data that can be restored", "Typical use"],
        rows: [
          ["L (low)", "About 7%", "Clean screens and codes that must hold a lot of data"],
          ["M (medium)", "About 15%", "General use and a common default"],
          ["Q (quartile)", "About 25%", "Labels and signs that may get dirty or worn"],
          ["H (high)", "About 30%", "Codes with a logo, or harsh conditions"],
        ],
      },
      {
        type: "p",
        text: "Higher levels are more robust, but the extra codewords take up space, so the same content produces a denser pattern. A centre logo works only because error correction fills in the modules it covers. The EndureQR [free QR code generator](/qr-code-generator) switches to level H automatically as soon as you upload a logo.",
      },
      {
        type: "tip",
        text: "Error correction has to cover real-world damage as well as design choices. If a logo uses up most of the recovery budget, a scratch or a reflection can be enough to stop the code scanning. Keep logos small and leave some headroom.",
      },
      { type: "h2", id: "what-does-qr-stand-for", text: "What does QR code stand for?" },
      {
        type: "p",
        text: "**QR stands for Quick Response.** A QR code is a Quick Response code: a barcode designed to be read quickly, from any angle, by a camera instead of a laser scanner. The full name is rarely used today, but \"QR code\", \"QR-code\" and \"Quick Response code\" all mean the same thing. \"QR Code\" is a registered trademark of Denso Wave, the company that invented it.",
      },
      {
        type: "table",
        head: ["Term", "Meaning"],
        rows: [
          ["QR", "Quick Response"],
          ["QR code", "A two-dimensional (matrix) barcode, standardised as ISO/IEC 18004"],
          ["Module", "One of the small black or white squares that make up the code"],
          ["Static QR code", "Holds the link or text itself; never expires"],
          ["Dynamic QR code", "Holds a short link that a service redirects, so the destination can change. See [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes)"],
        ],
      },
      { type: "h2", id: "history-of-the-qr-code", text: "Who invented the QR code?" },
      {
        type: "p",
        text: "The QR code was [developed in 1994 by Denso Wave](https://www.qrcode.com/en/history/), then part of the Japanese automotive parts maker Denso, by a team led by engineer Masahiro Hara. Factories tracked car parts with ordinary barcodes, which held little data and often had to be scanned several times per box. The team wanted a code that could hold more and be read quickly from any angle, which is where the name Quick Response comes from.",
      },
      {
        type: "p",
        text: "Denso Wave holds a patent on the format but chose not to enforce it for standard codes, so anyone could create and read them without a licence fee. \"QR Code\" itself is a [registered trademark of Denso Wave](https://www.qrcode.com/en/faq.html). The format was later published as the international standard ISO/IEC 18004, which is why codes from any generator work with any scanner.",
      },
      {
        type: "p",
        text: "From factories, QR codes spread to tickets, packaging, advertising and payments. They became an everyday tool once phone cameras could read them directly, without a separate scanning app: see how to [scan a QR code on Android](/guides/scan-qr-code-android) or [on iPhone](/guides/scan-qr-code-iphone), or try one of our [sample and random QR codes](/sample-qr-codes).",
      },
      { type: "h2", id: "static-and-dynamic-qr-codes", text: "Static and dynamic QR codes" },
      {
        type: "p",
        text: "Every QR code is read in the same way. What differs is the content stored inside. You can try a [dynamic QR code generator](/dynamic-qr-code-generator) free for one code.",
      },
      {
        type: "ul",
        items: [
          "**A static code** holds the final content itself: a full web address, a WiFi password, a phone number or plain text. It works without any service behind it, has no scan limit and never expires. It also cannot be changed after printing.",
          "**A dynamic code** holds a short redirect link run by a QR service. The service forwards each scan to a destination you can change at any time, and it can count scans. It works only while the service keeps the redirect running.",
        ],
      },
      {
        type: "p",
        text: "Static codes suit content that will not change. Dynamic codes suit menus, campaigns and anything you may need to update after printing. Read [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes) for a full comparison, or follow our guide on [how to make a QR code](/guides/how-to-make-a-qr-code) to create your first one.",
      },
    ],
    faq: [
      {
        q: "What does QR stand for?",
        a: "QR stands for Quick Response. The name reflects the original goal of a code that a scanner could read quickly and from any angle.",
      },
      {
        q: "Do you need the internet to read a QR code?",
        a: "No. The phone decodes the pattern on its own. You only need a connection to open a web address stored in the code.",
      },
      {
        q: "Is the QR code format free to use?",
        a: "Yes. Denso Wave, which invented it, chose not to enforce its patent on standard QR codes, so anyone can make and print them without paying a licence fee.",
      },
      {
        q: "How much information can a QR code hold?",
        a: "The largest version can hold up to 7,089 digits or 2,953 bytes of general text at the lowest error correction level. Practical codes hold far less, because smaller codes scan more easily.",
      },
      {
        q: "Can a QR code be read upside down?",
        a: "Yes. The three corner squares tell the scanner the code's orientation, so it can be read at any rotation.",
      },
    ],
    relatedTools: ["url", "text", "wifi"],
  },

  // ── 2. How to scan a QR code ────────────────────────────────────────
  {
    slug: "how-to-scan-a-qr-code",
    title: "How to scan a QR code on your phone or screen",
    h1: "How to scan a QR code on any phone, tablet or computer",
    description:
      "To scan a QR code, open your phone's camera, point it at the code and tap the link. Steps for iPhone, Android, codes on your phone screen and laptops.",
    category: "Basics",
    published: "2026-10-26",
    updated: "2026-12-16",
    readMinutes: 7,
    summary:
      "Most phones can scan a QR code with the built-in camera. Here is how to read a code that is on your own phone's screen, how to scan with an iPhone or Android camera, and what to do on a laptop.",
    body: [
      {
        type: "p",
        text: "To scan a QR code, open your phone's Camera app, point it at the code so the whole square and its margin are in view, and hold still. A link or button appears; check the address, then tap it. iPhones and most Android phones do this without an extra app. If the code is on your own phone's screen, take a screenshot and open it in Photos (iPhone) or Google Photos with Lens (Android), as [explained below](/guides/how-to-scan-a-qr-code#scan-from-a-screenshot).",
      },
      { type: "h2", id: "scan-from-a-screenshot", text: "How to scan a QR code on your phone screen" },
      {
        type: "p",
        text: "To scan a QR code that is on your own phone screen, take a screenshot, then let the phone read the code from the picture: open it in Photos on an iPhone, or tap **Lens** in Google Photos on Android. Your camera can't point at its own screen, so this is the way to open a code someone sent you in a chat or email, or a ticket or boarding pass that arrived as an image.",
      },
      { type: "h3", text: "On an iPhone" },
      {
        type: "ol",
        items: [
          "Take a screenshot of the code, or save the image the code came in.",
          "Open it in the **Photos** app.",
          "Touch and hold the code, or tap the **Live Text** button in the corner of the photo. Live Text needs to be on under **Settings > General > Language & Region**, as [Apple's Live Text guide](https://support.apple.com/guide/iphone/live-text-interact-content-a-photo-video-iph37fdd714b/ios) explains.",
          "Tap the link or action that appears.",
        ],
      },
      {
        type: "p",
        text: "If Photos doesn't pick up the code, open the screenshot in the Google app and tap Lens, or drop it into our free [QR code scanner](/qr-code-scanner), which works in Safari.",
      },
      { type: "h3", text: "On Android, including Samsung" },
      {
        type: "ul",
        items: [
          "**Circle to Search:** on phones that have it, [press and hold the home button or the navigation handle](https://support.google.com/websearch/answer/14508957), then circle or tap the code. It reads codes inside apps, videos and web pages, so you don't even need a screenshot.",
          "**Google Photos:** open the screenshot, tap **Lens**, then tap the code in the picture.",
          "**Samsung Gallery:** open the image in Gallery and press and hold the code until a link appears. On older models, tap the Bixby Vision button instead. If neither works, open the **Scan QR code** tile in Quick Settings and pick the image from the gallery icon. [Samsung's QR code help page](https://www.samsung.com/uk/support/mobile-devices/how-to-scan-qr-code-on-your-galaxy-phone-or-tablet/) shows these steps.",
        ],
      },
      { type: "h3", text: "On a laptop or computer screen" },
      {
        type: "ul",
        items: [
          "**Point your phone at it.** This is the quickest way. Turn up the screen brightness if the camera hesitates, and tilt the phone a little to avoid glare.",
          "**Paste a screenshot into a web scanner.** Take a screenshot (Windows: Snipping Tool; Mac: Shift+Command+4), then paste it into our [QR code scanner](/qr-code-scanner). It reads the code in your browser and doesn't upload the image.",
          "**Use Google Lens in Chrome.** Right-click the image on the web page and choose to search it with Google Lens.",
        ],
      },
      {
        type: "p",
        text: "No second device? Show the image full screen on one device and scan it with any other phone, such as a friend's.",
      },
      { type: "h2", id: "scan-on-iphone", text: "How to scan a QR code on an iPhone" },
      {
        type: "ol",
        items: [
          "Open the **Camera** app from the Home Screen, the Lock Screen or Control Centre.",
          "Use the rear camera in Photo mode and point it at the code. You do not need to press the shutter button.",
          "Hold the phone steady until a QR code button or banner with the address appears.",
          "Read the address, then tap the button to open it.",
        ],
      },
      {
        type: "p",
        text: "If the camera does not react, open **Settings**, go to **Camera**, and check that the option to scan QR codes is switched on. Then try again from a little further away, so the code and its white border both fit in the frame.",
      },
      { type: "h3", text: "Use the Code Scanner in Control Centre" },
      {
        type: "p",
        text: "Recent versions of iOS also include a dedicated **Code Scanner**, which [Apple's iPhone User Guide](https://support.apple.com/en-gb/guide/iphone/iphe8bda8762/ios) lists as a Control Centre option. It opens a full-screen scanner with a torch button for dim rooms, which is handy for small or awkwardly placed codes. To find it, open Control Centre and look for the Code Scanner icon. If it is not there, add it from the Control Centre editing screen, or from **Settings > Control Centre** on older versions. You can also find it by searching for \"Code Scanner\" in Spotlight.",
      },
      {
        type: "p",
        text: "The same steps work on an iPad. Its camera reads codes in the same way, and the Code Scanner is available in Control Centre on recent versions. More detail, including scanning from photos and fixes, in [how to scan a QR code on iPhone](/guides/scan-qr-code-iphone).",
      },
      { type: "h2", id: "scan-on-android", text: "How to scan a QR code on Android" },
      {
        type: "p",
        text: "Android phones vary by maker and software version, so menu names differ. Most recent phones offer at least one of the options below. For brand-by-brand steps (Samsung, Pixel, Xiaomi and more), see [how to scan a QR code on Android](/guides/scan-qr-code-android).",
      },
      {
        type: "ul",
        items: [
          "**The Camera app.** Open the camera, point it at the code and tap the link that appears. If nothing happens, open the camera settings and look for an option to scan QR codes or barcodes.",
          "**Google Lens.** Open the Google app and tap the Lens icon in the search bar, or use the Lens button that some camera apps include. Point it at the code and tap the result.",
          "**Quick Settings.** Many recent Android versions include a **Scan QR code** tile. Swipe down from the top of the screen to open Quick Settings. If the tile is missing, tap the edit (pencil) icon and drag it into place.",
          "**Circle to Search.** On phones that support it, [press and hold the home button or the navigation handle](https://support.google.com/websearch/answer/14508957), then circle or tap the code on screen. This reads codes inside apps, videos and web pages without a screenshot.",
        ],
      },
      {
        type: "p",
        text: "Older Android phones may need a scanner app. Choose a well-known one from the official app store, and avoid apps that ask for permissions a scanner should not need, such as access to your contacts.",
      },
      { type: "h2", id: "scan-on-a-laptop", text: "Can you scan a QR code on a laptop or desktop?" },
      {
        type: "p",
        text: "Yes, but scanning with your phone is usually quicker. Laptops are not built for scanning. Webcams face the user and often struggle to focus on something held close. For a code that is already on the laptop's screen, use the [screenshot methods above](/guides/how-to-scan-a-qr-code#scan-from-a-screenshot). For a code on paper, these options work.",
      },
      {
        type: "ul",
        items: [
          "**The Windows Camera app.** Recent versions of the Camera app on Windows 11 include a barcode or QR scanning option. Hold the code steady in front of the webcam, close enough to fill much of the frame.",
          "**On a Mac,** the simplest choices are your phone or Google Lens in Chrome.",
        ],
      },
      { type: "h2", id: "what-happens-after-you-scan", text: "What happens after you scan a QR code?" },
      {
        type: "p",
        text: "Your phone looks at the type of content in the code and offers a matching action, such as opening a web page. It always waits for you to tap before doing anything.",
      },
      {
        type: "table",
        head: ["What the code contains", "What your phone offers to do"],
        rows: [
          ["Web address", "Open the page in your browser"],
          ["WiFi details", "Join the network"],
          ["Contact card", "Add a new contact"],
          ["Phone number", "Show the number ready to call"],
          ["Text message or email", "Open a pre-filled draft for you to send"],
          ["Location", "Open the place in a maps app"],
          ["Calendar event", "Add the event to your calendar"],
          ["Plain text", "Show the text so you can read or copy it"],
        ],
      },
      {
        type: "p",
        text: "That pause before you tap is your chance to check where a code leads. Read the address in the preview and make sure it matches the business or organisation you expect. Our guide [are QR codes safe?](/guides/are-qr-codes-safe) explains what to look for.",
      },
      {
        type: "p",
        text: "On many recent Android phones you can also scan a WiFi code from the WiFi settings screen. Look for a small QR icon next to the option to add a network. Android can also [show a code for the network you are connected to](https://support.google.com/android/answer/9075847), under the network's share option, so a friend can scan it from your screen.",
      },
      {
        type: "p",
        text: "WiFi codes are a good example of how much typing a scan saves. Learn how they work in our [WiFi QR code guide](/guides/wifi-qr-code), or make one with the free [WiFi QR code generator](/qr-code-generator/wifi).",
      },
      { type: "h2", id: "tips-for-scanning", text: "Tips for a quick, reliable scan" },
      {
        type: "ul",
        items: [
          "**Frame the whole code.** Include the white border around it. If you are too close, step back.",
          "**Hold still.** Give the camera a second or two to focus.",
          "**Find better light.** Move out of your own shadow, or turn on the torch.",
          "**Avoid glare.** Tilt the phone slightly if light reflects off glossy paper, glass or a screen.",
          "**Clean the lens.** A smudged lens blurs small codes. If the code itself looks fuzzy, see [why QR codes come out blurry](/guides/blurry-qr-code).",
          "**Try another method.** If the camera fails, try the Code Scanner, Google Lens or a second phone.",
        ],
      },
      {
        type: "p",
        text: "If a code still will not scan, the problem may be the code rather than your phone. Work through our [QR code not scanning checklist](/guides/qr-code-not-scanning) to find out why.",
      },
      {
        type: "tip",
        text: "If a code is on a sticker in a public place, look closely before you scan. Check that it has not been stuck over another code, and that the address in the preview belongs to the organisation named on the sign.",
      },
    ],
    faq: [
      {
        q: "How do I scan a QR code on my screen?",
        a: "If the code is on another screen, such as a laptop or TV, point your phone's camera at it. If it's on your own phone, take a screenshot and open it in Photos (iPhone) or Google Photos with Lens (Android). On a computer, paste the screenshot into a free online QR code scanner.",
      },

      {
        q: "How do I scan a QR code on my phone without another phone?",
        a: "Take a screenshot of the code. On an iPhone, open it in Photos and touch and hold the code. On Android, use Circle to Search, or open the screenshot in Google Photos and tap Lens. Samsung phones can also read it by pressing and holding the code in Gallery.",
      },
      {
        q: "Do I need an app to scan a QR code?",
        a: "Usually not. Recent iPhones and most recent Android phones scan codes with the built-in camera. Older phones may need a scanner app from the official app store, or you can use a free online QR code scanner in the browser.",
      },
      {
        q: "How do I open a QR code on my phone?",
        a: "Open the Camera app and point it at the code. When the link appears, read the address and tap it. If nothing appears, try the Code Scanner in Control Centre on iPhone or the Scan QR code tile in Quick Settings on Android.",
      },
      {
        q: "Why won't my iPhone camera scan a QR code?",
        a: "Check that QR scanning is switched on under Settings > Camera, clean the lens and step back so the whole code fits on screen. If it still fails, try the Code Scanner in Control Centre.",
      },
      {
        q: "Can I scan a QR code without an internet connection?",
        a: "Yes. The phone reads the code offline, and content such as WiFi details, contact cards and plain text works without a connection. You need to be online to open a web address.",
      },
      {
        q: "How do I scan a QR code someone sent me?",
        a: "Save the image, then open it in Photos on an iPhone or in Google Photos with Lens on Android. The phone reads the code from the image and shows the link.",
      },
      {
        q: "Is it safe to scan any QR code?",
        a: "Scanning only reads the content. The risk comes from opening a link you do not trust, so always check the address in the preview before you tap.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard"],
  },

  // ── 3. How to make a QR code ────────────────────────────────────────
  {
    slug: "how-to-make-a-qr-code",
    title: "How to make a QR code: free step-by-step guide",
    h1: "How to make a QR code: a step-by-step guide",
    description:
      "Make a QR code in minutes: pick a type, enter your link or details, style it, add a logo, test it and download PNG, SVG or PDF. Free, with no sign-up.",
    category: "Basics",
    published: "2026-10-26",
    updated: "2026-12-16",
    readMinutes: 8,
    summary:
      "Making a QR code takes a few minutes. Making one that scans first time, looks right and prints sharply takes a few extra checks. Here is the whole process.",
    body: [
      {
        type: "p",
        text: "To make a QR code, open a QR code generator, choose what the code should do (open a link, join WiFi, save a contact), enter the content, and download the image as SVG or PDF for print or PNG for screens. Before printing, add a short call to action, keep a clear margin and test it on an iPhone and an Android phone. A static code made this way never expires.",
      },
      { type: "h2", id: "steps-at-a-glance", text: "What are the steps to make a QR code?" },
      {
        type: "p",
        text: "There are eight steps, from deciding what the code should do to checking a printed proof:",
      },
      {
        type: "ol",
        items: [
          "Decide what should happen when someone scans, and whether the content will change.",
          "Open the [free QR code generator](/qr-code-generator) and choose a code type.",
          "Enter your link, text or details.",
          "Set the colours, dot style and corner style.",
          "Add a logo if you want one.",
          "Add a frame with a short call to action.",
          "Test the code with more than one phone.",
          "Download the right format and size, then check a printed proof.",
        ],
      },
      { type: "h2", id: "make-a-qr-code-on-your-phone-or-computer", text: "Quick ways to make a QR code on your phone or computer" },
      {
        type: "p",
        text: "If you only need a code for the web page you have open, your browser can make one in a few taps. For anything else, such as WiFi, a contact card, a logo or a print-ready file, use a QR code generator.",
      },
      {
        type: "table",
        head: ["Where you are", "How to make the code"],
        rows: [
          ["Chrome on a computer", "Open the page, click **Share** in the address bar, then **QR code**. ([Google Chrome Help](https://support.google.com/chrome/answer/9979877))"],
          ["Chrome on Android", "Tap the three-dot menu, then **Share**, then **QR code**."],
          ["Chrome on iPhone or iPad", "Tap **Share** at the top, then **Create a QR code**."],
          ["Microsoft Edge", "Right-click an empty part of the page and choose to create a QR code for it. ([Microsoft Edge](https://www.microsoft.com/en-us/edge/learning-center/how-to-generate-qr-codes))"],
          ["Google Docs, Canva, Excel or Adobe Express", "See our guides for [Google Docs](/guides/qr-code-for-google-doc), [Canva](/guides/qr-code-in-canva), [Excel](/guides/excel-qr-code-generator) and [Adobe Express](/guides/adobe-express-qr-code-generator)."],
          ["Any phone or computer", "Open the [free QR code generator](/qr-code-generator) in your browser. It works the same on iPhone, Android, Windows and Mac, with no app or sign-up."],
        ],
      },
      {
        type: "p",
        text: "Browser codes are handy for sharing a page across the room, but they only link to the current page, offer no logo or colours, and download as a small PNG. For anything you will print, follow the steps below.",
      },
      { type: "h2", id: "decide-what-the-code-should-do", text: "Step 1: decide what the code should do" },
      {
        type: "p",
        text: "Start with the person scanning. What should happen on their phone? Opening a web page, joining a WiFi network and saving a contact all need different code types. Then decide whether the code should be static or dynamic.",
      },
      {
        type: "ul",
        items: [
          "**Will the destination change?** Menus, event pages and listings often do. A static code cannot be edited after printing.",
          "**Do you need to know how often it is scanned?** Static codes cannot count scans.",
          "**How long will the print last?** Signs and packaging can stay in use for years.",
        ],
      },
      {
        type: "p",
        text: "If you answered no to the first two questions, a free static code is all you need. If not, a dynamic code lets you change the destination after printing and see scan analytics. EndureQR offers dynamic codes on [paid plans](/pricing), and they keep redirecting even if you cancel. Our comparison of [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes) goes into more detail.",
      },
      { type: "h2", id: "choose-a-type-and-enter-content", text: "Steps 2 and 3: choose a type and enter your content" },
      {
        type: "p",
        text: `The EndureQR generator has ${QR_TYPES.length} code types. The type decides how your content is formatted inside the code, and so what the phone offers to do with it.`,
      },
      {
        type: "table",
        head: ["What you want", "Type to choose"],
        rows: [
          ["Open a website, online menu or [hosted PDF](/guides/qr-code-for-pdf)", "URL"],
          ["Let guests join your WiFi", "WiFi"],
          ["Share your contact details", "vCard"],
          ["Start a message or call", "SMS, Email, [WhatsApp](/qr-code-generator/whatsapp) or Phone"],
          ["Show a place on a map", "Location"],
          ["Add an event to a calendar", "Event"],
          ["Grow a social profile", "Instagram, Facebook, YouTube, LinkedIn, X or TikTok"],
          ["Receive a payment", "PayPal, Venmo or UPI"],
          ["Show a short note or serial number", "Text"],
        ],
      },
      {
        type: "p",
        text: "Then enter your content carefully. A static code cannot be corrected later.",
      },
      {
        type: "ul",
        items: [
          "**For a link,** paste the full address, including https://, into the [URL QR code generator](/qr-code-generator/url). Remove tracking parameters you do not need. Shorter content makes a simpler pattern that scans more easily.",
          "**For WiFi,** type the network name exactly as it appears, including capitals and spaces, and choose the right security type.",
          "**For a contact card,** fill in only the fields people need. Every extra field makes the code denser.",
          "**Check before moving on.** Open the link in a browser to confirm it works and is the page you meant.",
        ],
      },
      {
        type: "p",
        text: "Everything in the EndureQR generator is processed in your browser, and nothing you type is sent to a server. That matters when the content is a WiFi password or personal contact details.",
      },
      { type: "h2", id: "style-logo-and-frame", text: "Steps 4 to 6: style it, add a logo and a frame" },
      {
        type: "h3",
        text: "Colours, dots and corners",
      },
      {
        type: "p",
        text: "Scanners read brightness, not colour. Keep the modules dark and the background light, with strong contrast between them. A deep navy or dark green on white works as well as black. Avoid light modules on a dark background, which some scanners cannot read. Rounded dots and softened corner squares usually scan well, but keep the three corner squares easy to recognise. To brand it, [add a logo](/qr-code-with-logo) in the centre; the generator raises error correction automatically.",
      },
      {
        type: "h3",
        text: "Logo",
      },
      {
        type: "p",
        text: "A logo in the centre covers some modules, and error correction fills in the gaps. When you upload a logo, the generator switches to [error correction level H](https://www.qrcode.com/en/about/error_correction.html), which can restore about 30% of the data. Do not spend all of that on the logo. Keep it small, use a simple mark instead of a long wordmark, and never place it over the corner squares.",
      },
      {
        type: "h3",
        text: "Frame and call to action",
      },
      {
        type: "p",
        text: "A frame with a short label tells people what they will get. \"Scan me\" is a start, but a specific label like \"Scan for the menu\" or \"Scan to join WiFi\" works better. Keep the frame outside the plain margin around the code. Our guide to [QR code design best practices](/guides/qr-code-design-best-practices) has more on safe styling.",
      },
      { type: "h2", id: "test-and-download", text: "Steps 7 and 8: test it, then download" },
      {
        type: "p",
        text: "Test before you download the final file, and again after every design change.",
      },
      {
        type: "ol",
        items: [
          "Scan the code from your screen with an iPhone and an Android phone.",
          "Check that it opens the right page or action, not just that it scans.",
          "Open the destination on a phone over mobile data and check that it loads quickly and reads well.",
          "If any phone hesitates, reduce the logo, raise the contrast or shorten the content.",
          "No second phone to hand? Drop the downloaded file into our [QR code scanner](/qr-code-scanner) to confirm what the code contains. See [how to scan a QR code](/guides/how-to-scan-a-qr-code) for every phone.",
        ],
      },
      {
        type: "p",
        text: "Then choose a format and size. The generator exports four formats at sizes from 512 to 4096 pixels.",
      },
      {
        type: "table",
        head: ["Format", "Best for", "Notes"],
        rows: [
          ["SVG", "Professional print, signs, packaging", "Vector, so it stays sharp at any size"],
          ["PDF", "Sending to a print shop", "Exported at 300 dpi and easy to place in layouts"],
          ["PNG", "Websites, documents, office printing", "Keeps hard edges with no compression blur"],
          ["JPEG", "Systems that only accept JPEG", "Compression can soften edges, so check it"],
        ],
      },
      {
        type: "p",
        text: "For print in PNG, allow 300 pixels per inch of final width. A 2048 pixel PNG prints at about 17 cm (6.8 in) wide at that resolution, and a 1024 pixel PNG at about 8.7 cm (3.4 in). For screens and email, 512 to 1024 pixels is plenty.",
      },
      { type: "h2", id: "can-you-draw-a-qr-code", text: "Can you draw a QR code by hand?" },
      {
        type: "p",
        text: "Yes, but you can't invent the pattern yourself. Every square is worked out from your content with error correction math, so a freehand drawing won't scan. What works is making a small code with a generator and copying it square by square onto a grid. Our guide on [how to draw a QR code](/guides/how-to-draw-a-qr-code) has a free printable grid and the full method. For anything people need to scan reliably, print the generated file instead.",
      },
      { type: "h2", id: "common-mistakes", text: "What are the most common QR code mistakes?" },
      {
        type: "p",
        text: "The most common mistakes are linking to a page that will move, testing only on a screen and trimming the margin. Here is the full list:",
      },
      {
        type: "ul",
        items: [
          "**Linking to a page that will move.** A static code is only as good as its destination. Link to a stable address on a site you control.",
          "**Using a code that depends on a trial.** Some free tools make dynamic codes that stop working when a trial ends. Check what kind of code you are getting before you print.",
          "**Testing only on a screen.** Ink, paper and lighting change how a code reads. Always test a printed proof.",
          "**Trimming the margin.** Cropping the plain border to fit a layout is one of the most common reasons a code fails.",
          "**Stretching a small image.** Enlarging a small PNG blurs the edges. Download a larger size or a vector file instead.",
          "**Leaving out the call to action.** A bare code gives people no reason to scan it.",
        ],
      },
      { type: "h2", id: "print-checks", text: "What should you check before you print a QR code?" },
      {
        type: "p",
        text: "Check the size, the margin, the finish and the surface, then scan a printed proof where the code will live:",
      },
      {
        type: "ul",
        items: [
          "**Size it for the distance.** A code should be at least about one tenth as wide as the distance people scan from, and around 2 cm (0.8 in) at minimum. See [QR code size for printing](/guides/qr-code-size-for-printing).",
          "**Keep the quiet zone.** Leave a [plain light margin of 4 modules](https://www.qrcode.com/en/howto/code.html) on every side.",
          "**Choose a matte finish.** Gloss and lamination can reflect light into the camera.",
          "**Keep it flat.** Avoid folds, seams and tight curves.",
          "**Print a proof.** Put it where the code will live and scan it from where people will stand.",
          "**Add a fallback.** Print a short web address under the code for anyone who prefers to type.",
        ],
      },
      {
        type: "tip",
        text: "Keep a simple record of every code you print: what it points to, where it is displayed and the file you used. Save the SVG with a clear file name. When something changes later, you will know exactly which codes to update or replace.",
      },
    ],
    faq: [
      {
        q: "Is it free to make a QR code?",
        a: "Yes. Static codes are free to make and never expire. The EndureQR generator needs no sign-up and adds no watermark.",
      },
      {
        q: "How do I make a QR code for a website?",
        a: "Copy the page's full address, open a QR code generator, choose the URL or link type and paste the address. Test the code with your phone, then download it as SVG or PDF for print or PNG for screens.",
      },
      {
        q: "How do I make a QR code on my phone?",
        a: "Open a QR code generator such as EndureQR in your phone's browser, enter your link or details and download the image. To share the web page you are on, Chrome can also make a code from its Share menu.",
      },
      {
        q: "How long does it take to make a QR code?",
        a: "About a minute for a plain code. Allow a few more minutes to add a logo and a call to action and to test the code on two phones before you print it.",
      },
      {
        q: "Can I change a QR code after printing it?",
        a: "Not a static code, because its content is fixed in the pattern. A dynamic code lets you change the destination at any time without reprinting.",
      },
      {
        q: "What size should I download my QR code?",
        a: "For screens, 512 to 1024 pixels is enough. For print, use SVG or PDF, or a PNG with about 300 pixels per inch of final printed width.",
      },
      {
        q: "How do I make a QR code for a PDF?",
        a: "Upload the PDF to a website or file host you control, copy its link and create a URL code. Keep the file's address the same when you update it, or the code will break.",
      },
      {
        q: "Do I need a logo on my QR code?",
        a: "No. A logo can make a code look more trustworthy and on brand, but a plain code scans just as well. If you add one, keep it small.",
      },
    ],
    relatedTools: ["url", "vcard", "event"],
  },

  // ── 4. QR code not scanning ─────────────────────────────────────────
  {
    slug: "qr-code-not-scanning",
    title: "QR code not scanning? A checklist of common fixes",
    h1: "QR code not working or not scanning? A troubleshooting checklist",
    description:
      "QR code not scanning? Work through this checklist: contrast, size, quiet zone, data density, logo size, glare, curves, blur, dead links and expired codes.",
    category: "Printing",
    published: "2026-10-26",
    updated: "2026-11-02",
    readMinutes: 6,
    summary:
      "Most scanning problems come down to a handful of causes. Work through this checklist in order to find yours, from the phone to the print to the link behind the code.",
    body: [
      {
        type: "p",
        text: "When a QR code will not scan, the cause is usually one of a few things: **too little contrast**, a code that is **too small for the distance**, a **missing white margin**, too much data or a logo that covers too much. If the code scans but nothing useful opens, the problem is the **destination**: a broken link, or a dynamic code whose subscription has ended. Work through the checklist below in order, starting with the quick checks.",
      },
      { type: "h2", id: "quick-checks", text: "Start here: quick checks on the phone" },
      {
        type: "p",
        text: "Rule out the phone first. These checks take a minute and solve many problems.",
      },
      {
        type: "ol",
        items: [
          "**Clean the camera lens.** A fingerprint is enough to blur a small code.",
          "**Move back.** The whole code and its white border must fit in the frame. Many people hold the phone too close.",
          "**Hold still for a second or two.** The camera needs time to focus.",
          "**Improve the light.** Step out of your own shadow, or turn on the torch.",
          "**Check the scanning setting.** On some phones QR scanning can be switched off in the camera settings. Try the [iPhone Code Scanner](https://support.apple.com/en-gb/guide/iphone/iphe8bda8762/ios) or Google Lens instead. Our guide on [how to scan a QR code](/guides/how-to-scan-a-qr-code) lists every method, with step-by-step guides to [scan a QR code on Android](/guides/scan-qr-code-android) and [on iPhone](/guides/scan-qr-code-iphone). To check the phone itself, scan one of our [sample QR codes](/sample-qr-codes) first.",
          "**Try a second phone.** If one phone reads the code and another does not, the code is marginal and worth fixing, because many of your visitors will have the phone that struggles.",
        ],
      },
      { type: "h2", id: "check-the-design", text: "Why won't a QR code scan on any phone?" },
      {
        type: "p",
        text: "If several phones fail, the design of the code is the most likely cause. Look at the code itself before anything else.",
      },
      { type: "h3", text: "Colour and background" },
      {
        type: "ul",
        items: [
          "**Low contrast.** Scanners see brightness, not colour. Pale modules, a tinted background or a gradient that fades out can make the code unreadable. Fix: make the modules darker or the background lighter. If the code blends in when you squint, it is too faint.",
          "**Inverted colours.** Light modules on a dark background fail on some phones and scanner apps. Fix: use dark modules on a light background.",
          "**A busy background.** A code printed over a photo or pattern confuses the scanner. Fix: place the code on a plain white or very light box.",
        ],
      },
      { type: "h3", text: "Margin, logo and shapes" },
      {
        type: "ul",
        items: [
          "**A missing quiet zone.** The standard calls for a [plain margin 4 modules wide](https://www.qrcode.com/en/howto/code.html) on every side. Text, borders or a crop too close to the code remove it. Fix: restore the margin and keep everything else outside it.",
          "**A logo that is too big.** A logo covers modules and uses up error correction. Fix: shrink it to no more than about 20 to 25% of the code's width, keep it off the corner squares and use [level H error correction](https://www.qrcode.com/en/about/error_correction.html). The EndureQR generator sets level H automatically when you add a logo.",
          "**Unusual shapes.** Tiny dots, gaps between modules or corner squares redrawn as other shapes can defeat older scanners. Fix: return to square or rounded modules and standard corners.",
        ],
      },
      {
        type: "p",
        text: "Our guide to [QR code design best practices](/guides/qr-code-design-best-practices) explains which styling choices are safe.",
      },
      { type: "h2", id: "check-size-and-data", text: "Check the size and the amount of data" },
      {
        type: "ul",
        items: [
          "**Too small for the distance.** A code should be about one tenth as wide as the distance people scan from. A code read from 1 metre needs to be about 10 cm wide, and nothing should be much smaller than 2 cm. Fix: print it larger, or put it where people can get closer. See [QR code size for printing](/guides/qr-code-size-for-printing).",
          "**Too much data.** Long web addresses with tracking parameters, contact cards with every field filled and long passages of text all push the code to a higher version with more, smaller modules. Fix: shorten the link, trim the fields or move the text onto a web page. A dynamic code also helps, because it stores only a short redirect link.",
          "**A low-resolution file.** A small PNG stretched to a large size prints with fuzzy edges. Fix: use an SVG or PDF, or a PNG with about 300 pixels per inch of final width. Our guide to [blurry QR codes](/guides/blurry-qr-code) shows how much blur a code survives.",
        ],
      },
      { type: "h2", id: "check-the-print-and-surface", text: "Can glare, curves or wear stop a QR code scanning?" },
      {
        type: "p",
        text: "Yes. A code that looks fine in the design file can fail once it is printed, laminated, wrapped round a bottle or left in the sun:",
      },
      {
        type: "ul",
        items: [
          "**Glare and lamination.** Gloss paper, laminate, plastic sleeves and glass reflect lights straight into the camera. Fix: choose a matte finish, angle the sign or move the light.",
          "**Curved surfaces.** Bottles, cups and pillars bend the grid. Fix: make the code small relative to the curve, place it on the flattest area, or move it to a flat label or tag.",
          "**Blur and ink spread.** Absorbent paper and low-quality printing let ink spread, so small modules merge. Fix: print larger, use a better printer or paper, and check a proof up close.",
          "**Wear and damage.** Scratches, sun fading, dirt, creases and peeling stickers all remove modules. Fix: reprint and protect the code, or move it out of harm's way.",
          "**Codes on screens.** A dim screen, reflections or a code shown too small can all fail. Fix: raise the brightness and show the code larger.",
        ],
      },
      { type: "h2", id: "check-the-destination", text: "Why does a QR code scan but the page not work?" },
      {
        type: "p",
        text: "Because the problem lies with where the code points, not with the pattern. If the phone reads the code and shows a link, the pattern is fine.",
      },
      {
        type: "ul",
        items: [
          "**A broken link.** The page was moved or deleted, the address had a typing error, or a PDF was replaced with a file of a different name. Fix: restore the page at its old address or set up a redirect from it. A static code cannot be edited.",
          "**An expired dynamic code.** Some services switch codes off when a trial or subscription ends, so scans land on an error or upgrade page. Fix: renew the plan, or cover the code with a new one. Our guide [do QR codes expire?](/guides/do-qr-codes-expire) explains how to check. EndureQR dynamic codes keep redirecting even if you cancel.",
          "**WiFi that will not connect.** The code scans but the phone cannot join. The security type may be wrong, the password may have changed, or a special character may not have been [escaped with a backslash](https://github.com/zxing/zxing/wiki/Barcode-Contents). Fix: make a new code with the current details.",
          "**A page that will not load.** The page needs a login, is blocked on some networks, or is too heavy for mobile data. Fix: test it on a phone over mobile data and simplify it.",
        ],
      },
      { type: "h2", id: "symptoms-at-a-glance", text: "Symptoms and likely causes at a glance" },
      {
        type: "table",
        head: ["Symptom", "Likely cause", "First thing to try"],
        rows: [
          ["The camera does not react at all", "Low contrast, missing margin, glare or too small", "Step back, then check contrast and margin"],
          ["Works on some phones but not others", "A marginal code: dense data, big logo or low contrast", "Simplify the design and test again"],
          ["Scans on screen but not when printed", "Print size, ink spread, paper colour or gloss", "Print a larger matte proof"],
          ["Scans close up but not from where people stand", "Too small for the distance", "Apply the 10:1 rule and reprint"],
          ["Scans, then shows an error page", "Broken link or expired dynamic code", "Open the link in a browser and check the account"],
          ["Scans, but WiFi will not join", "Wrong security type, old password or special characters", "Make a new code with current details"],
        ],
      },
      {
        type: "tip",
        text: "Change one thing at a time. Make a plain black and white version of the same content with no logo in the [free QR code generator](/qr-code-generator). If the plain version scans and your styled one does not, the design is the problem. If neither scans, look at the size, the data and the print.",
      },
    ],
    faq: [
      {
        q: "Why does my QR code scan on screen but not when printed?",
        a: "Printing adds problems a screen does not have: ink spread, paper colour, glossy finishes and a smaller physical size. Print a proof at the final size on matte paper and test it where it will be used.",
      },
      {
        q: "Why does a QR code work on one phone but not another?",
        a: "Phones use different cameras and scanning software, and some are less forgiving than others. A code that only works on some phones is marginal, so improve the contrast, size or density.",
      },
      {
        q: "Can a QR code stop working on its own?",
        a: "A static code does not change, but the print can wear out and the page it links to can disappear. A dynamic code can also stop if the provider switches it off.",
      },
      {
        q: "Can I fix a printed QR code without reprinting everything?",
        a: "Yes. Print a new code at the same size or larger and stick it squarely over the old one. If it is a dynamic code that still works, you can simply change its destination.",
      },
      {
        q: "Will removing the logo help a code scan?",
        a: "Often, yes. A large logo is a common cause of failed scans. Shrinking it, or testing a version without it, quickly shows whether it is the problem.",
      },
    ],
    relatedTools: ["url", "wifi", "text"],
  },

  // ── 5. Are QR codes safe? ───────────────────────────────────────────
  {
    slug: "are-qr-codes-safe",
    title: "Are QR codes safe? How to spot QR code scams",
    h1: "Are QR codes safe? How to spot and avoid QR code scams",
    description:
      "QR codes are safe to scan; the link can be risky. Learn how quishing and fake parking codes work, what to check before you tap and how to protect yours.",
    category: "Basics",
    published: "2026-10-26",
    updated: "2026-11-02",
    readMinutes: 6,
    summary:
      "A QR code is just a way of storing text. The risk is where that text sends you. Here is how QR code scams work, what to check before you tap, and how businesses can protect their codes.",
    body: [
      {
        type: "p",
        text: "Scanning a QR code is generally safe in itself: a QR code only stores text, usually a web address, and your phone shows it before anything opens. The risk is the destination. Scammers place fake codes, often stickers over real ones, that lead to look-alike sites that steal logins or card details, a scam called quishing. Check the address in the preview, and be most careful with codes that ask you to pay or log in.",
      },
      { type: "h2", id: "what-a-qr-code-can-do", text: "What can a QR code do to your phone?" },
      {
        type: "p",
        text: "On its own, very little: a QR code is data, not software. When you scan one, the phone decodes the text and offers an action based on it. If you want to know how the pattern stores that text, see [what is a QR code?](/guides/what-is-a-qr-code)",
      },
      {
        type: "p",
        text: "**A QR code can:**",
      },
      {
        type: "ul",
        items: [
          "Offer to open a web address in your browser.",
          "Offer to join a WiFi network.",
          "Offer to save a contact or a calendar event.",
          "Open a pre-filled text message, email or phone number, ready for you to send or call.",
          "Show a piece of plain text.",
        ],
      },
      {
        type: "p",
        text: "**A QR code cannot:**",
      },
      {
        type: "ul",
        items: [
          "Install an app by itself.",
          "Run a program on your phone.",
          "Take money from your account by itself.",
          "Send a message or place a call without you tapping send or call.",
        ],
      },
      {
        type: "p",
        text: "The danger starts after you tap. The page you land on may ask you to log in, pay, download a file or app, or allow notifications. Treat it as you would a link in an unexpected email.",
      },
      {
        type: "p",
        text: "[Keep your phone and browser updated](https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information), because a malicious page can occasionally take advantage of flaws in old software. Be careful with WiFi codes in public places too, since a code could connect you to a network run by someone you do not know.",
      },
      { type: "h2", id: "what-is-quishing", text: "What is quishing?" },
      {
        type: "p",
        text: "Quishing is phishing with a QR code. Instead of a suspicious written link, the victim gets a code that leads to a fake page made to look like a real login, delivery or payment page. It works for a few reasons. People cannot read a QR code by eye. Phone screens show less of a web address than a computer does. And a link hidden inside an image can be harder for some email filters to inspect than a written one.",
      },
      {
        type: "p",
        text: "Common forms include:",
      },
      {
        type: "ul",
        items: [
          "**Emails and letters** claiming there is a problem with your account, a parcel or a payment, and asking you to scan a code to sort it out.",
          "**Fake codes on parking meters and pay stations** that lead to copycat payment pages.",
          "**Stickers over genuine codes** on menus, posters and flyers.",
          "**Messages offering prizes, refunds or discounts** if you scan and enter your details.",
        ],
      },
      {
        type: "p",
        text: "The common thread is urgency. A real organisation rarely needs you to act within minutes through a code you did not expect.",
      },
      { type: "h2", id: "stickers-over-real-codes", text: "Can scammers put stickers over real QR codes?" },
      {
        type: "p",
        text: "Yes, and it is the simplest trick, needing nothing more than a printer and a sheet of stickers. A scammer prints a code that points to their own site and sticks it over the real one on a sign, a menu or a machine. To anyone passing by, it looks like part of the design.",
      },
      {
        type: "ul",
        items: [
          "Look for raised or peeling edges, a code that sits slightly crooked, or a finish that differs from the rest of the sign.",
          "Watch for a code that looks newer or brighter than the material around it.",
          "Be suspicious of two codes where you would expect one.",
          "After scanning, check that the address matches the organisation named on the sign.",
        ],
      },
      { type: "h2", id: "parking-and-payment-scams", text: "Are QR codes on parking meters safe?" },
      {
        type: "p",
        text: "Not always, and payments are where fake codes do the most harm. Councils, police and consumer bodies in several countries, including the [US Federal Trade Commission](https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information), have warned about fake codes on parking meters and pay stations. The victim pays on a copycat site, the card details are stolen, and the parking is not actually paid, so a fine can follow.",
      },
      {
        type: "ol",
        items: [
          "Use the parking operator's official app from your phone's app store, or type its website address yourself.",
          "If the sign prints a web address, compare it with the one in the scan preview.",
          "Be wary of a page that asks for card details straight away or looks generic.",
          "If in doubt, pay at the machine, by phone, or with another method shown on the sign.",
          "If you think you have paid a fake site, contact your bank straight away.",
        ],
      },
      {
        type: "tip",
        text: "If a QR code takes you to a login page, close it. Open the official app or type the website address yourself and log in from there. A genuine request will still be waiting for you.",
      },
      { type: "h2", id: "check-before-you-tap", text: "How to check a QR code before you open it" },
      {
        type: "ol",
        items: [
          "**Read the preview.** Recent iPhone and Android cameras show the address before opening it. Our guide on [how to scan a QR code](/guides/how-to-scan-a-qr-code) shows where to look.",
          "**Check the domain name.** This is the part just before the first single slash. Look for misspellings, extra words, swapped letters or a name that has nothing to do with the organisation.",
          "**Be careful with unfamiliar short links.** A short link hides the final destination. Many businesses use them honestly, but they deserve more care when the code is in a public place.",
          "**Look at what the page asks for.** A menu should not need a password. A poster should not need your card details.",
          "**Install apps only from the official store.** If a page tells you to download an app, [search for it in the store yourself](https://www.ic3.gov/PSA/2022/PSA220118).",
          "**When unsure, do not scan.** Type the organisation's address into your browser instead.",
        ],
      },
      { type: "h2", id: "advice-for-businesses", text: "How businesses can protect their QR codes" },
      {
        type: "p",
        text: "If customers scan your codes, you can make fake ones much easier to spot and keep control of where they lead.",
      },
      { type: "h3", text: "Make fake codes easy to spot" },
      {
        type: "ul",
        items: [
          "**Make tampering obvious.** Print codes directly onto signs, menus and packaging, not on loose stickers. Put codes in public places behind glass or acrylic, or use tamper-evident labels that show when they have been peeled.",
          "**Use a short, branded domain.** When the scan preview shows your own name, customers can check it. Print the same address as text under the code.",
          "**Check printed codes regularly.** Ask staff to scan each code on a schedule and look for stickers that should not be there. With dynamic codes on a [paid plan](/pricing), a sudden drop in scans at one location can be a sign that a code has been covered.",
          "**Tell customers what to expect.** A line such as \"Our codes only lead to our own website\" helps people spot fakes. Never ask for passwords through a code.",
        ],
      },
      { type: "h3", text: "Protect the codes you control" },
      {
        type: "ul",
        items: [
          "**Protect the account behind dynamic codes.** Whoever controls that login controls where every printed code points. Use a strong, unique password.",
          "**Choose a generator you can trust.** A static code shows exactly what it contains and depends on no outside service. The [EndureQR free generator](/qr-code-generator) creates codes in your browser, and nothing you type is sent to a server.",
        ],
      },
      {
        type: "p",
        text: "If you are deciding which kind of code to use, our guide to [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes) covers the trade-offs.",
      },
    ],
    faq: [
      {
        q: "Can scanning a QR code hack my phone?",
        a: "Scanning only reads the text in the code, and a code cannot install anything by itself. The risk is the page or action you choose to open, so check the preview and keep your phone updated.",
      },
      {
        q: "How can I tell if a QR code is fake?",
        a: "Check the address in the scan preview against the organisation you expect. In public places, look for stickers placed over the original code and be wary of any page that asks you to log in or pay straight away.",
      },
      {
        q: "Is it safe to pay with a QR code?",
        a: "It can be, when you scan inside a trusted banking or payment app or at a counter you trust. For street payments such as parking, the operator's official app or a website you type yourself is safer.",
      },
      {
        q: "What should I do if I entered my details on a fake site?",
        a: "Contact your bank straight away if you entered card details. Change any password you typed, switch on two-factor sign-in where you can, and report the fake code to the organisation it imitated.",
      },
    ],
    relatedTools: ["url", "paypal", "wifi"],
  },

  // ── 6. How to draw a QR code by hand ────────────────────────────────
  {
    slug: "how-to-draw-a-qr-code",
    title: "How to Draw a QR Code by Hand (Free Printable Grid)",
    h1: "How to draw a QR code by hand that actually scans",
    description:
      "Yes, you can draw a working QR code by hand. Generate a 21×21 code, copy it square by square onto our free printable grid, then test it with your phone.",
    category: "Design",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    summary:
      "A hand-drawn QR code scans just like a printed one, as long as every square is in the right place. The trick is to copy a real code rather than invent one, and to keep it small.",
    body: [
      {
        type: "p",
        text: "You can draw a QR code by hand, and it will scan, but you shouldn't try to work out the pattern yourself. Make a small code with a generator, then copy it square by square onto a grid. The smallest QR code is 21 × 21 squares, and our free printable grid already has 203 of those 441 squares filled in, so you only copy the rest. The whole job takes about 20 to 40 minutes.",
      },
      { type: "h2", id: "can-you-draw-a-qr-code", text: "Can you draw a QR code by hand?" },
      {
        type: "p",
        text: "Yes. A phone camera doesn't care whether the squares were printed or coloured in with a pen. It looks for three large corner squares, measures the grid between them and reads each square as dark or light. If your drawing has the right squares filled in, with enough contrast and a clear border, it scans like any other code.",
      },
      {
        type: "p",
        text: "What is hard is designing the pattern from scratch. The data is protected by Reed-Solomon error correction, then one of eight mask patterns is applied and scored, and the result is written into 15 bits of format information. You can do it with pen and paper, and [Thonky's QR code tutorial](https://www.thonky.com/qr-code-tutorial/) walks through every step, but it takes hours of arithmetic and one mistake breaks the code. Copying a generated code avoids all of that.",
      },
      { type: "h2", id: "what-you-need", text: "What you need" },
      {
        type: "ul",
        items: [
          "**A small code to copy.** Short text of up to 14 characters fits the smallest 21 × 21 size. The steps below show how to make one.",
          "**A grid.** Print our [21 × 21 drawing grid](/guides/qr-code-drawing-grid-21x21.svg), or use graph paper. On 5 mm squares the code is about 10.5 cm wide.",
          "**A black fine-liner or marker.** Pencil and coloured pens often lack the contrast cameras need.",
          "**A ruler**, to keep your place along each row.",
        ],
      },
      {
        type: "figure",
        src: "/guides/qr-code-drawing-grid-21x21.svg",
        href: "/guides/qr-code-drawing-grid-21x21.svg",
        alt: "A 21 by 21 grid with the three corner squares, the dotted timing lines and one dark square already filled in, and the format information squares shaded blue",
        width: 698,
        height: 732,
        caption: "The printable grid. Black squares are the same in every 21 × 21 code. Blue squares change from code to code, so copy them too. Select the image to download the SVG and print it.",
      },
      { type: "h2", id: "step-by-step", text: "How to draw a QR code, step by step" },
      {
        type: "ol",
        items: [
          "**Make the code.** Open the [text QR code generator](/qr-code-generator/text) and type a short message, such as a name or \"Table 12\". Keep it to 14 characters or fewer at the default error correction.",
          "**Make it easy to copy.** Under style, choose square dots and square corners, black on white, and no logo or frame. Scan the preview to check it reads your text.",
          "**Check the size.** Count the squares along the top edge. You want 21. If you count 25 or more, shorten the text.",
          "**Print the grid** and download the code as a large PNG so you can zoom in on screen.",
          "**Copy one row at a time.** Lay the ruler under the row you're working on, read the row from left to right on screen and fill in the dark squares. Tick the row number when it's done.",
          "**Don't skip the blue squares.** They hold the format information: the error correction level and the mask. If they're wrong, scanners can't read anything else.",
          "**Fill each square completely**, right to its edges, without spilling into the next one. Leave the white margin inside the dashed line empty.",
        ],
      },
      {
        type: "figure",
        src: "/guides/qr-code-drawing-example-21x21.svg",
        alt: "A finished 21 by 21 QR code drawn on the numbered grid, which reads Drawn by hand when scanned",
        width: 698,
        height: 732,
        caption: "A finished example. Scan it with your phone: it reads \"Drawn by hand\".",
      },
      { type: "h2", id: "how-much-fits", text: "How much fits in a hand-drawn QR code?" },
      {
        type: "p",
        text: "The smallest QR code, Version 1, has 208 squares left for your data once the fixed patterns and format information are in place. That is 26 bytes, shared between your text and the error correction that lets damaged codes still scan. The more error correction you choose, the less text fits:",
      },
      {
        type: "table",
        head: ["Error correction", "Characters in a 21 × 21 code", "Damage it can recover"],
        rows: [
          ["L (low)", "17", "About 7%"],
          ["M (medium, our default)", "14", "About 15%"],
          ["Q (quartile)", "11", "About 25%"],
          ["H (high)", "7", "About 30%"],
        ],
      },
      {
        type: "p",
        text: "For hand drawing, more error correction forgives a few wobbly squares. If your text is 7 characters or fewer, choose H in the generator's style options. A web link takes more room: \"https://\" alone uses 8 characters, so most links need a 25 × 25 code or larger. That size adds a small 5 × 5 alignment square near the bottom-right corner. It can still be drawn; it just takes longer. The [error correction guide](/guides/qr-code-error-correction) explains the levels in more detail.",
      },
      { type: "h2", id: "test-it", text: "Test your drawing" },
      {
        type: "p",
        text: "Scan the finished drawing with your phone camera in good, even light, holding the phone flat above the paper. You can also take a photo and upload it to our free [QR code scanner](/qr-code-scanner), which shows exactly what the code contains. If it doesn't scan, check these in order:",
      },
      {
        type: "ul",
        items: [
          "**A shifted row.** The most common mistake is one row drawn a square to the left or right. Compare each row's first and last dark square with the original.",
          "**The blue format squares.** Check every one, top-left, top-right and bottom-left.",
          "**Contrast.** Go over light or patchy squares again with a darker pen.",
          "**The border.** Stray marks in the four-square quiet zone around the code confuse scanners. See [why QR codes don't scan](/guides/qr-code-not-scanning) for more fixes.",
        ],
      },
      { type: "h2", id: "ideas", text: "Ideas for hand-drawn QR codes" },
      {
        type: "ul",
        items: [
          "**Teaching.** Drawing a code is a hands-on way to show how binary data and error correction work: smudge a few squares and watch it still scan.",
          "**Cross-stitch, mosaics and pixel art.** Each square becomes one stitch, tile or block. Keep strong contrast and square shapes.",
          "**Chalkboards and window signs.** Draw at a large size with a ruler, and test from where people will stand.",
          "**Puzzles and treasure hunts.** A short hidden message makes a good clue.",
        ],
      },
      {
        type: "p",
        text: "A hand-drawn code is a static code: the text is in the pattern itself, so it never expires and works with no internet connection. If you just need a code to print, it's quicker to [make one with the free generator](/qr-code-generator) and download it with [no watermark](/qr-code-generator-no-watermark).",
      },
    ],
    faq: [
      {
        q: "Can a hand-drawn QR code really scan?",
        a: "Yes. Phones read the pattern of dark and light squares, not how it was made. If every square matches a real code and the contrast is strong, a drawing scans like a printed code.",
      },
      {
        q: "What is the smallest QR code I can draw?",
        a: "21 × 21 squares, called Version 1. It holds up to 17 characters at the lowest error correction, or 14 at the default medium level.",
      },
      {
        q: "Can I draw a QR code for a website link?",
        a: "Yes, but a link usually needs a 25 × 25 code or larger, because \"https://\" alone uses 8 characters. A very short address can still fit 21 × 21 at low error correction.",
      },
      {
        q: "Do I have to copy the blue squares on the grid?",
        a: "Yes. They hold the format information that tells the scanner which error correction level and mask the code uses. They differ from code to code, so copy them from your generated code.",
      },
      {
        q: "How long does it take to draw a QR code?",
        a: "About 20 to 40 minutes for a 21 × 21 code on our grid, since 203 of the 441 squares are already printed. A 25 × 25 code on blank graph paper takes longer.",
      },
      {
        q: "Will a hand-drawn QR code expire?",
        a: "No. The text is stored in the drawing itself, so it works for as long as the squares stay readable.",
      },
    ],
    relatedTools: ["text", "url", "wifi"],
  },
];
