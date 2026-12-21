import type { BlogPost } from "./blog";

/** Blog posts published in December 2026. */
export const BLOG_POSTS_2026_12: BlogPost[] = [
  {
    slug: "qr-code-metal-tag-not-scanning",
    title: "QR code on a metal tag won't scan? Causes and fixes",
    h1: "Why QR codes on metal tags won't scan, and how to fix them",
    description:
      "Engraved and anodised metal tags break QR codes in specific ways: glare, light-on-dark marks, low contrast, tight edges and curves. Here is what causes each and the fix.",
    category: "Fixes",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMinutes: 7,
    summary:
      "A QR code that scans perfectly on paper can fail once it's laser-marked on a pet tag, nameplate or asset tag. Metal adds five specific problems, and each one has a fix.",
    body: [
      {
        type: "p",
        text: "Metal tags are a natural home for QR codes: pet ID tags, equipment and asset tags, machine nameplates, keyrings, memorial plaques. They last for years, which is exactly why a code that won't scan is so annoying. The same code that reads instantly on paper often struggles on metal, and the reasons are specific to the material. Here they are in the order we'd check them.",
      },
      { type: "h2", id: "glare", text: "1. Glare: shiny metal blinds the camera" },
      {
        type: "p",
        text: "Paper scatters light evenly. Polished metal behaves like a mirror. GS1, the standards body behind barcodes on products, warns in its [DataMatrix guideline](https://ref.gs1.org/guidelines/datamatrix) that highly reflective metals should be avoided because the reflection can \"blind\" the scanner. Scanner maker Keyence [explains why](https://www.keyence.com/ss/products/auto_id/barcode_lecture/code_verification/faq-read-error): a reader held straight on to the surface receives an intense direct reflection, and because metal doesn't scatter light, bare metal can read as solid black.",
      },
      {
        type: "p",
        text: "Brushed (hairline) finishes are a problem of their own. Keyence notes that reading codes on them \"can be unstable because the reflection angle of the illumination light changes\".",
      },
      {
        type: "ul",
        items: [
          "**Fix for people scanning:** tilt the phone a little instead of holding it square to the tag, and turn the flash off if it creates a hotspot.",
          "**Fix at the design stage:** avoid a mirror-polished or brushed area behind the code.",
        ],
      },
      { type: "h2", id: "inverted", text: "2. Light-on-dark codes from laser engraving" },
      {
        type: "p",
        text: "Laser engraving on dark anodised aluminium usually removes the dyed layer and leaves a white mark. Laser makers [Trotec](https://www.troteclaser.com/en-us/helpcenter/materials/material-usage-hints/black-marking-anodized-aluminum) and [Epilog](https://www.epiloglaser.com/how-it-works/applications/laser-marking-anodized-aluminum-with-your-epilog-laser-machine/) both describe this. On a black or navy tag the result is a light code on a dark background, the opposite of what most codes look like.",
      },
      {
        type: "p",
        text: "The QR code standard does allow it. ISO/IEC 18004 includes \"reflectance reversal (light symbols on dark backgrounds)\". Allowed isn't the same as supported everywhere, though. GS1 UK [says](https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be) \"reversing QR colours is not recommended\", and we couldn't find Apple or Google documentation confirming that their phone cameras read inverted codes. Some phones may, but you can't count on all of them.",
      },
      {
        type: "ul",
        items: [
          "**Best fix:** get dark modules on a light background. Use a light-coloured or bare tag, or ask the engraver about black marking. Trotec describes black marks on anodised aluminium using a MOPA fibre laser with short pulses.",
          "**If it must be light-on-dark:** scan a sample on several iPhones and Android phones before you order the full batch.",
        ],
      },
      { type: "h2", id: "contrast", text: "3. Not enough contrast" },
      {
        type: "p",
        text: "Shallow etching, a dot-peen mark on bare steel, or a grey mark on grey metal can leave too little difference between dark and light modules. Industry treats this as its own discipline, called direct part marking. GS1 lists laser etching and dot peen among the methods, and Zebra adds chemical etching.",
      },
      {
        type: "p",
        text: "GS1 says the ordinary print-quality standard, ISO/IEC 15415, \"is not sufficient\" for grading direct marks. Direct marks are graded under a separate standard (ISO/IEC TR 29158, since replaced by ISO/IEC 29158), which, among other things, checks a minimum reflectance. You don't need a verifier for a pet tag. The lesson is simply that metal marks fail on contrast in ways printed codes don't, so the darker and crisper the mark, the better.",
      },
      { type: "h2", id: "quiet-zone", text: "4. The border gets cut off" },
      {
        type: "p",
        text: "A QR code needs empty space around it. DENSO WAVE, the company that invented the QR code, [states](https://www.qrcode.com/en/howto/code.html) that it \"requires a four-module wide margin at all sides\". On a small tag, designers often push the code right up to the edge, the hanging hole or a raised rim to make it bigger. That eats the margin, and many phones then can't find the code at all.",
      },
      {
        type: "tip",
        text: "Count the margin in modules (the small squares), not millimetres: four empty squares' width on every side. Our [QR code generator](/qr-code-generator) adds the margin to every download. Keep it when you send the file to the engraver.",
      },
      { type: "h2", id: "too-small", text: "5. Modules too small for the mark" },
      {
        type: "p",
        text: "DENSO WAVE [says](https://www.qrcode.com/en/howto/cell.html) that \"the larger the module is, the more stable and easier to read\" a code becomes. It gives about 0.25 mm per module as the limit for standard scanners. A laser spot, a dot-peen dot or etching that spreads also blurs small modules more than ink on paper does.",
      },
      {
        type: "ul",
        items: [
          "**Shorten what's in the code.** Fewer characters means fewer, larger modules on the same tag. A short link beats a long one, and a phone number beats a full contact card.",
          "**Use the full width of the tag**, minus the margin.",
          "**Check the numbers** with our [QR code size calculator](/qr-code-size-calculator) before ordering.",
        ],
      },
      { type: "h2", id: "curved", text: "Curved tags, rings and cylinders" },
      {
        type: "p",
        text: "A code wrapped around a curve gets distorted at the edges. The US military marking standard, [MIL-STD-130N](https://systemsengineeringstandardsandspecif.emilspec.com/MIL-STD-130/page38.html), limits a Data Matrix code on a curved surface to 16% of the diameter (5% of the circumference). That rule was written for Data Matrix, but it's a sensible ceiling for QR codes too. On a narrow cylinder, a flat area or a smaller code is safer than wrapping a big one round.",
      },
      { type: "h2", id: "industrial", text: "Industrial asset tags: QR or Data Matrix?" },
      {
        type: "p",
        text: "If only industrial handheld scanners will read the tag, Data Matrix is the usual choice. GS1's direct-marking guidance lists GS1 DataMatrix for these marks, and the ISO standard notes that Micro QR is also suited to direct marking. If the public will scan it with phones, as with pet tags, equipment with a manual link or plaques, a regular QR code is the right choice, because every phone camera reads it.",
      },
      { type: "h2", id: "checklist", text: "Checklist before you order a batch" },
      {
        type: "ol",
        items: [
          "Dark code on a light background where possible. Test light-on-dark samples on several phones.",
          "No mirror-polish or brushed finish behind the code.",
          "A clear margin of four modules on every side, away from holes, rims and edges.",
          "Modules as large as the tag allows, with as little data in the code as possible.",
          "On curves, keep the code within about 16% of the diameter.",
          "Scan the first physical sample on an iPhone and an Android phone, in the light where it will be used.",
        ],
      },
      {
        type: "p",
        text: "If the link on the tag might ever change (a new website for a pet's details, or an updated equipment manual), a [dynamic code](/dynamic-qr-code-generator) lets you change the destination without re-engraving. For more general causes, see our guide to [QR codes that won't scan](/guides/qr-code-not-scanning).",
      },
    ],
    faq: [
      {
        q: "Can a QR code be engraved on metal?",
        a: "Yes. Laser marking, etching and dot peen are all used to put codes on metal. The common failures are glare, light-on-dark marks, low contrast, a missing margin and modules that are too small.",
      },
      {
        q: "Will a phone scan a white QR code on a black tag?",
        a: "The QR standard allows light-on-dark codes, but GS1 UK advises against reversing colours, and we found no Apple or Google documentation confirming phone support. Test a sample on several phones before ordering.",
      },
      {
        q: "What size should a QR code on a pet tag be?",
        a: "As large as the tag allows after a four-module margin. Keep the data short (a short link or a phone number) so the modules stay large. DENSO WAVE gives about 0.25 mm per module as the limit for standard scanners.",
      },
      {
        q: "Why does my engraved QR code scan only at an angle?",
        a: "Straight on, shiny metal reflects the light straight back into the camera and washes the code out. Tilting the phone moves that reflection out of view.",
      },
    ],
    relatedTools: ["url", "vcard", "phone"],
    sources: [
      { label: "GS1 DataMatrix Guideline (direct part marking, reflective metals, ISO/IEC 15415 vs TR 29158)", url: "https://ref.gs1.org/guidelines/datamatrix" },
      { label: "Keyence: read errors and specular reflection", url: "https://www.keyence.com/ss/products/auto_id/barcode_lecture/code_verification/faq-read-error" },
      { label: "Keyence: code marking and reading risks (hairline metal)", url: "https://www.keyence.com/resources/code-marking-and-reading-risks_601370.jsp" },
      { label: "Trotec: black marking on anodised aluminium", url: "https://www.troteclaser.com/en-us/helpcenter/materials/material-usage-hints/black-marking-anodized-aluminum" },
      { label: "Epilog: laser marking anodised aluminium", url: "https://www.epiloglaser.com/how-it-works/applications/laser-marking-anodized-aluminum-with-your-epilog-laser-machine/" },
      { label: "ISO/IEC 18004:2015 preview (reflectance reversal, Micro QR for direct marking)", url: "https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec18004%7Bed3.0%7Den.pdf" },
      { label: "GS1 UK: what colour can my QR code be?", url: "https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be" },
      { label: "Zebra: what is direct part marking?", url: "https://www.zebra.com/gb/en/resource-library/faq/what-is-direct-part-marking-dpm.html" },
      { label: "DENSO WAVE: QR code margin (quiet zone)", url: "https://www.qrcode.com/en/howto/code.html" },
      { label: "DENSO WAVE: module size", url: "https://www.qrcode.com/en/howto/cell.html" },
      { label: "MIL-STD-130N §5.2.7.2.3 (symbols on curved surfaces)", url: "https://systemsengineeringstandardsandspecif.emilspec.com/MIL-STD-130/page38.html" },
    ],
  },
  {
    slug: "address-qr-code-which-map-link",
    title: "Address QR code: which map link to use",
    h1: "Address QR codes: which map link to put in the code",
    description:
      "An address QR code is only a map link. Compare Google Maps, Apple Maps, geo: and coordinate links, see what opens on iPhone and Android, and test before you print.",
    category: "How-to",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMinutes: 6,
    summary:
      "A QR code for an address doesn't hold a map. It holds a link, and the kind of link decides what opens on each phone. Here is which one to use, and when.",
    body: [
      {
        type: "p",
        text: "People search for an \"address QR code\" when they want a sign, flyer or invitation that opens a map with one scan. The code itself can't store a map. It stores text, and for an address that text is a link. So the real choice isn't the QR code at all, it's **which map link goes inside it**.",
      },
      {
        type: "tip",
        text: "**Short answer:** for a mixed audience, use a Google Maps URL that starts with `https://www.google.com/maps/search/?api=1`. Google documents it as one link that works on Android, iPhone and computers, and it needs no API key.",
      },
      { type: "h2", id: "google-maps-search", text: "1. Google Maps search link (the safe default)" },
      {
        type: "p",
        text: "Google's [Maps URLs documentation](https://developers.google.com/maps/documentation/urls/get-started) describes a \"universal, cross-platform URL\" whose syntax \"is the same regardless of the platform in use\". The search form looks like this:",
      },
      { type: "code", text: "https://www.google.com/maps/search/?api=1&query=Soho%20Square%2C%20London" },
      {
        type: "ul",
        items: [
          "**On Android**, it opens the Google Maps app if the app is installed and enabled, otherwise Google Maps in the browser.",
          "**On iPhone**, it opens the Google Maps app if it's installed, otherwise Google Maps in the browser.",
          "**On a computer** or any other device, it opens Google Maps in the browser.",
        ],
      },
      {
        type: "p",
        text: "The `query` value can be a place name, an address or a pair of coordinates. Google asks for the text to be URL-encoded: spaces as `%20` (or `+`) and commas as `%2C`. If you also know the place's ID, you can add `query_place_id`, and Google uses `query` only when it can't find that ID.",
      },
      { type: "h2", id: "directions", text: "2. Directions link (when people need to get there)" },
      {
        type: "p",
        text: "If the code sits on an invitation, a parking sign or a delivery note, people usually want a route rather than a pin. Google's directions form opens straight into navigation planning:",
      },
      { type: "code", text: "https://www.google.com/maps/dir/?api=1&destination=51.5153%2C-0.1321" },
      {
        type: "p",
        text: "`destination` accepts the same three kinds of value as `query`: a place name, an address or coordinates. Leave out the starting point and the phone uses where the person is standing.",
      },
      { type: "h2", id: "coordinates", text: "3. Coordinates: for gates, entrances and places without a clean address" },
      {
        type: "p",
        text: "A street address often points to the middle of a building, or to the wrong side of a large site. For a back gate, a loading bay, a field or a festival entrance, put coordinates in the link instead. Google's [coordinate guidance](https://support.google.com/maps/answer/18539) is short:",
      },
      {
        type: "ul",
        items: [
          "Use decimal degrees, with a full stop as the decimal mark: `41.40338, 2.17403` is right, `41,40338, 2,17403` is wrong.",
          "Latitude comes first, then longitude.",
          "Latitude must be between -90 and 90. A swapped pair is the most common mistake, and it can drop the pin on another continent.",
        ],
      },
      {
        type: "p",
        text: "To get the numbers, drop a pin on the exact spot in Google Maps and copy the coordinates it shows. Then paste them into the link as `latitude%2Clongitude`.",
      },
      { type: "h2", id: "plus-codes", text: "4. Plus Codes: for places with no street address" },
      {
        type: "p",
        text: "Google describes [Plus Codes](https://maps.google.com/pluscodes/) as \"like street addresses for people or places that don't have one\". They look like `JJXX+HR8, Seattle`, and you can [type one into the Google Maps search box](https://support.google.com/maps/answer/7047426). Outside your own town, add the town or city name.",
      },
      {
        type: "p",
        text: "Google documents searching for a Plus Code in the app. We haven't found it documented as a value for the `query` parameter of a link. For a printed code, the safer route is to open the Plus Code in Google Maps, copy the coordinates of that pin, and use a coordinate link as in step 3.",
      },
      { type: "h2", id: "apple-maps", text: "5. Apple Maps links: fine for Apple-only audiences" },
      {
        type: "p",
        text: "Apple Maps links have changed. The older `maps.apple.com/?q=…`, `address=`, `ll=` and `daddr=` parameters now appear only in Apple's archived 2017 \"Map Links\" document. Since iOS 18.4 and macOS 15.4, Apple documents a [new set of unified Maps URLs](https://developer.apple.com/documentation/mapkit/unified-map-urls) built around `/place`, `/search` and `/directions`.",
      },
      {
        type: "p",
        text: "On iPhone, iPad and Mac these open Apple Maps. Apple's [web version of Maps](https://www.apple.com/newsroom/2024/07/apple-maps-on-the-web-launches-in-beta/) launched in beta for Safari and Chrome on Mac and iPad, and Chrome and Edge on Windows. Apple's announcement doesn't mention Android phones, and we haven't seen Apple document what an Android phone does with these links. So an Apple Maps link only makes sense if you know nearly everyone scanning uses Apple devices.",
      },
      { type: "h2", id: "geo-links", text: "6. geo: links: Android-only" },
      {
        type: "p",
        text: "`geo:` is a standard way to write a location ([RFC 5870](https://www.rfc-editor.org/rfc/rfc5870.html)), for example `geo:13.4125,103.8667`, with latitude first in WGS-84 decimal degrees. Android documents [geo: intents](https://developer.android.com/guide/components/intents-common) that open a map, including `geo:0,0?q=my+street+address` for an address search.",
      },
      {
        type: "p",
        text: "We found no Apple documentation saying what the iPhone Camera does with a `geo:` code. Because a printed code has to work for everyone, we don't recommend `geo:` unless you're sure the audience uses Android.",
      },
      { type: "h2", id: "share-links", text: "7. What about the Share link from Google Maps?" },
      {
        type: "p",
        text: "Google Maps lets you [share a place](https://support.google.com/maps/answer/144361): tap the place, then Share, or on a computer click \"Share or embed map\" and copy the link. That's quick, and it shows the business listing with photos and reviews. It also gives you a short link, and Google doesn't publish a promise about how long those short links last. When Google closed its goo.gl shortener, it [said](https://developers.googleblog.com/en/google-url-shortener-links-will-no-longer-be-available/) that links made by Google apps \"such as Maps sharing\" would keep working. That's reassuring, but it isn't a guarantee.",
      },
      {
        type: "p",
        text: "For something you print once and leave up for years, the documented `api=1` link in steps 1 to 3 is the one with a written specification behind it.",
      },
      { type: "h2", id: "comparison", text: "Which link opens where" },
      {
        type: "table",
        head: ["Link type", "iPhone", "Android", "Computer", "Use it for"],
        rows: [
          ["Google Maps search or directions (`api=1`)", "Google Maps app, or browser", "Google Maps app, or browser", "Browser", "Almost everything"],
          ["Google link with coordinates", "Same as above", "Same as above", "Same as above", "Gates, entrances, rural sites"],
          ["Apple Maps (`maps.apple.com`)", "Apple Maps", "Not documented", "Mac app; web beta on Mac and Windows", "Apple-only audiences"],
          ["`geo:`", "Not documented", "Opens a map app", "Not documented", "Android-only audiences"],
        ],
      },
      { type: "h2", id: "before-printing", text: "Before you print it" },
      {
        type: "ol",
        items: [
          "**Scan the proof on an iPhone and an Android phone**, ideally one without the Google Maps app, so you see the browser fallback too.",
          "**Check the pin, not just the area.** Zoom in and make sure it lands on the right door, gate or car park.",
          "**Keep the link short.** Google's limit is 2,048 characters, but every extra character adds modules to the code, so it has to be printed larger to scan from the same distance. Our [size guide](/guides/qr-code-size-for-printing) shows the maths.",
          "**Think about whether the place might move.** A static code holds the address for ever. If the venue could change, a [dynamic code](/guides/static-vs-dynamic-qr-codes) lets you update the destination after printing.",
        ],
      },
      { type: "h2", id: "make-one", text: "Make an address QR code" },
      {
        type: "p",
        text: "Our free [location QR code generator](/qr-code-generator/location) builds the Google Maps search link from step 1. Type the address or place name, or fill in the latitude and longitude to use coordinates. It encodes the text for you, comma included. Download the code as PNG, SVG or PDF, with no sign-up and no watermark. If it won't scan, our [troubleshooting guide](/guides/qr-code-not-scanning) covers the usual causes.",
      },
    ],
    faq: [
      {
        q: "Can a QR code store an address without the internet?",
        a: "A QR code can hold plain text, so you can put the address itself in it, and phones will show it as text. To open a map, the code needs a map link, and the map app or website then loads the location.",
      },
      {
        q: "Will a Google Maps QR code open on an iPhone?",
        a: "Yes. Google documents that its Maps URLs open the Google Maps app on iPhone if it's installed, and Google Maps in the browser if it isn't.",
      },
      {
        q: "Should I use the address or coordinates?",
        a: "Use the address for a normal shopfront. Use coordinates when the entrance, gate or parking is away from where the address pin lands, or when the place has no street address.",
      },
      {
        q: "Does an address QR code expire?",
        a: "A static QR code with a Google Maps link doesn't expire: the link is in the code itself. It only stops working if the link stops working, which is why the documented api=1 format is the safest choice.",
      },
    ],
    relatedTools: ["location", "url", "event"],
    sources: [
      { label: "Google Maps Platform: Get started with Maps URLs", url: "https://developers.google.com/maps/documentation/urls/get-started" },
      { label: "Google Maps Help: Discover coordinates or search by latitude & longitude", url: "https://support.google.com/maps/answer/18539" },
      { label: "Google Maps: Plus Codes", url: "https://maps.google.com/pluscodes/" },
      { label: "Google Maps Help: Search for a Plus Code", url: "https://support.google.com/maps/answer/7047426" },
      { label: "Google Maps Help: Share directions, places and more", url: "https://support.google.com/maps/answer/144361" },
      { label: "Google Developers Blog: Google URL Shortener links will no longer be available", url: "https://developers.googleblog.com/en/google-url-shortener-links-will-no-longer-be-available/" },
      { label: "Apple Developer: Unified Map URLs", url: "https://developer.apple.com/documentation/mapkit/unified-map-urls" },
      { label: "Apple Newsroom: Apple Maps on the web launches in beta (July 2024)", url: "https://www.apple.com/newsroom/2024/07/apple-maps-on-the-web-launches-in-beta/" },
      { label: "RFC 5870: A Uniform Resource Identifier for Geographic Locations ('geo' URI)", url: "https://www.rfc-editor.org/rfc/rfc5870.html" },
      { label: "Android Developers: Common intents (Maps)", url: "https://developer.android.com/guide/components/intents-common" },
    ],
  },
];
