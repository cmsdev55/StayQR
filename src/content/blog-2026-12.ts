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
  {
    slug: "qr-code-domain-expired",
    title: "Domain expired? What happens to your printed QR codes",
    h1: "What happens to your printed QR codes when your domain expires",
    description:
      "A QR code pointing to your website fails with your domain. See what people get when they scan, how long you have to renew and how to protect printed codes.",
    category: "Explainers",
    published: "2026-12-22",
    updated: "2026-12-22",
    readMinutes: 6,
    summary:
      "A static QR code never expires, but the web address inside it can. If your domain registration lapses, every printed code sends people somewhere else. Here is the timeline, and how to make sure it never happens to you.",
    body: [
      {
        type: "p",
        text: "A static QR code on your menu, packaging or business card holds your web address itself, for example `https://yourshop.com/menu`. Nothing about the code can expire. But the code is only as alive as the domain in it. If the registration for `yourshop.com` isn't renewed, every copy you ever printed stops reaching you, and after a few weeks the address can belong to someone else.",
      },
      {
        type: "p",
        text: "Below is what happens, step by step, under the rules ICANN sets for generic domains such as .com, .net, .org and .shop. Country-code domains such as .co.uk, .de or .fr follow their own registry's rules, so check your registrar's terms for those.",
      },
      { type: "h2", id: "before-expiry", text: "Before expiry: at least two reminders" },
      {
        type: "p",
        text: "ICANN's [Expired Registration Recovery Policy](https://www.icann.org/resources/pages/errp-2013-02-28-en) requires registrars to warn you at least twice: about one month before the domain expires and about one week before. If you haven't renewed within five days after expiry, they must send at least one more notice with renewal instructions.",
      },
      {
        type: "tip",
        text: "Check which email address your registrar has on file. If it's an address on the same domain, such as you@yourshop.com, the reminders sent after expiry may never reach you, because your email stops working along with the website.",
      },
      { type: "h2", id: "after-expiry", text: "The domain expires: scans stop reaching you" },
      {
        type: "p",
        text: "The policy lets registrars delete an expired registration at any time, but it also requires them to cut off the domain's normal DNS, the system that sends visitors to your website and email to your inbox. If they delete it within eight days of expiry, the cut-off runs from the expiry date. If they keep it longer, it must be cut off for at least the last eight days you can still renew. So depending on the registrar, your site may keep working for a few days or stop at once.",
      },
      {
        type: "p",
        text: "Once it's cut off, someone scanning your code gets an error page, or a page from your registrar. ICANN requires that page to say clearly that the domain has expired and how to renew it. Either way, they don't get your menu, booking page or product information.",
      },
      { type: "h2", id: "renew", text: "Renew in time and the codes work again" },
      {
        type: "p",
        text: "Until the registrar deletes the domain, it must let you renew it, and once you do, it must restore your settings \"immediately or as soon as is commercially reasonable\". Your printed codes start working again without any change, because the address inside them never changed. Registrars may charge more for a late renewal, and they must publish those fees on their website.",
      },
      { type: "h2", id: "redemption", text: "After deletion: 30 days to buy it back" },
      {
        type: "p",
        text: "Deletion isn't the end yet. Generic domain registries must offer a **30-day Redemption Grace Period**, during which the registrar that deleted the domain must let you restore it. Expect a restore fee on top of the renewal. In a domain lookup this shows as the status `redemptionPeriod`.",
      },
      { type: "h2", id: "released", text: "After that: anyone can register it" },
      {
        type: "p",
        text: "ICANN's [status code guide](https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en) explains the last step. Five calendar days after the redemption period ends, the domain is purged from the registry and \"becomes available for registration\". During those days it shows as `pendingDelete`.",
      },
      {
        type: "p",
        text: "This is the step that matters for printed codes. Whoever registers the name next receives every scan of every code you printed, on every flyer, box, sign and card still out there. It might become a parked page full of ads, a competitor's site or something worse, and you can't take back the copies already in people's hands.",
      },
      {
        type: "table",
        head: ["Stage", "What a scan shows", "Can you fix it?"],
        rows: [
          ["Before expiry", "Your site", "Yes: renew as normal"],
          ["Expired, not yet deleted", "Your site for a few days, then an error or the registrar's expiry page", "Yes: renew, possibly with a late fee"],
          ["Redemption period (30 days)", "An error or the registrar's page", "Yes: restore through the registrar, with a fee"],
          ["Pending delete (5 days)", "An error", "Usually not. Contact the registrar at once"],
          ["Released", "Whatever the new owner puts there", "Only if you can buy it back from them"],
        ],
      },
      { type: "h2", id: "dynamic-codes", text: "Dynamic QR codes: whose domain matters?" },
      {
        type: "p",
        text: "A [dynamic QR code](/guides/static-vs-dynamic-qr-codes) holds the generator's short link, not your address. If your own domain lapses, the code still reaches the generator, and you can point it at a new site without reprinting. That's one real advantage of dynamic codes for long print runs.",
      },
      {
        type: "p",
        text: "The weak point moves to the short link's domain. If your dynamic codes use a custom short domain, that domain has to be renewed too. Bitly, for example, [says](https://support.bitly.com/hc/en-us/articles/360029870551-What-happens-when-I-downgrade-to-a-lower-subscription-plan) that if you downgrade to a plan without a custom domain, \"We won't renew the registration for your complimentary domain. When that registration expires, any links using that domain will stop working.\" The generator's own plan rules matter as well, which our [guide to expiring QR codes](/guides/do-qr-codes-expire) covers.",
      },
      { type: "h2", id: "protect", text: "How to protect codes you've printed" },
      {
        type: "ol",
        items: [
          "**Turn on auto-renew** at your registrar, and keep the payment card on file up to date. If the card expires, auto-renew can fail without you noticing.",
          "**Renew for several years at once** for any domain that appears on long-lasting print: packaging, signs, engraved tags, vehicle wraps.",
          "**Use a contact email on another domain**, such as a Gmail or Outlook address, so the registrar's warnings still reach you if the domain goes down.",
          "**Add your own calendar reminder** a month before the expiry date. Treat the registrar's emails as a backup.",
          "**Moving to a new domain? Keep the old one** and redirect it to the new site, so codes already in circulation keep landing somewhere useful.",
          "**Before you print, scan the code** and read the address. It should be a domain you control. Our free [QR code scanner](/qr-code-scanner) reads a photo or screenshot of a code if you want to check one you didn't make.",
        ],
      },
      { type: "h2", id: "already-lapsed", text: "Already lapsed? What to do now" },
      {
        type: "p",
        text: "Look the domain up in ICANN's free [lookup tool](https://lookup.icann.org/en) and check its status. If it's expired but not yet deleted, or shows `redemptionPeriod`, contact your registrar today: you can still get it back, and your codes will work again. If it's in `pendingDelete` or already gone, register a new domain, make new codes and replace the printed ones you can reach, starting with the places that get the most scans.",
      },
      {
        type: "p",
        text: "When you make the new codes, choose static codes on a domain you'll keep. Use a dynamic code only where the destination really needs to change. Our [QR code generator](/qr-code-generator) makes static codes with no sign-up, and EndureQR's [dynamic codes](/dynamic-qr-code-generator) keep redirecting even if you cancel your plan.",
      },
    ],
    faq: [
      {
        q: "Does a QR code stop working when the website's domain expires?",
        a: "The code itself still scans, but the address inside it stops working. Depending on the registrar, the site may load for a few more days or stop at once. After that, people get an error or the registrar's expiry page. Once the domain is released, whoever registers it next gets your scans.",
      },
      {
        q: "How long after expiry can I renew a .com domain?",
        a: "Until your registrar deletes it, it must let you renew. After deletion, the registry keeps it in a 30-day redemption period, when you can restore it through the registrar for a fee. Five days after that, it becomes available to anyone.",
      },
      {
        q: "Will my QR codes work again after I renew?",
        a: "Yes. A static code holds your address, not a copy of the site, so it works again as soon as the domain does. It can take a short while for every network to pick up the restored settings.",
      },
      {
        q: "Are dynamic QR codes safe from domain expiry?",
        a: "From your own domain's expiry, mostly: you can point the code at a new address. But they depend on the short link's domain and on the generator's plan, so check both before you print.",
      },
    ],
    relatedTools: ["url", "vcard", "text"],
    sources: [
      { label: "ICANN: Expired Registration Recovery Policy (ERRP)", url: "https://www.icann.org/resources/pages/errp-2013-02-28-en" },
      { label: "ICANN: EPP status codes, what do they mean?", url: "https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en" },
      { label: "ICANN Lookup", url: "https://lookup.icann.org/en" },
      { label: "Bitly Support: What happens when I downgrade to a lower subscription plan?", url: "https://support.bitly.com/hc/en-us/articles/360029870551-What-happens-when-I-downgrade-to-a-lower-subscription-plan" },
    ],
  },
  {
    slug: "qr-code-on-shop-window",
    title: "QR code on a shop window won't scan? Fixes",
    h1: "Why QR codes on shop windows don't scan, and how to fix them",
    description:
      "Window QR codes fail for reasons paper doesn't: glare, decals printed for the wrong side, see-through backgrounds, tinted glass and distance. Here's each fix.",
    category: "Fixes",
    published: "2026-12-22",
    updated: "2026-12-22",
    readMinutes: 6,
    summary:
      "A shop window is a great spot for a QR code: opening hours, a menu or bookings for people walking past after closing time. Glass adds five problems paper doesn't have, and each one has a fix.",
    body: [
      {
        type: "p",
        text: "A code in the window works when the shop is shut, which is exactly when people want your hours, menu or booking page. But many window codes are hard to scan, and the cause is usually the glass, not the code. Here are the five problems we'd check, in order.",
      },
      { type: "h2", id: "reflections", text: "1. Reflections on the glass" },
      {
        type: "p",
        text: "Glass reflects the street: sky, car headlights, the shop opposite and the person holding the phone. A bright reflection across the code washes out the contrast the camera needs. Scanner maker Keyence [explains](https://www.keyence.com/ss/products/auto_id/barcode_lecture/code_verification/faq-read-error) that a reader facing a shiny surface straight on picks up an intense direct reflection, and the same thing happens to a phone in front of a window.",
      },
      {
        type: "ul",
        items: [
          "**For people scanning:** step slightly to one side so the bright patch moves off the code, and turn the flash off.",
          "**For the shop:** place the code where an awning or the window frame shades it, and choose a matte finish for the print. A matte sticker on the outside of the glass avoids the reflection from the glass itself.",
        ],
      },
      { type: "h2", id: "mirrored", text: "2. A decal printed for the wrong side" },
      {
        type: "p",
        text: "Stickers for the inside of a window are often printed on clear film that faces outward through the glass. For text and logos to read correctly from the street, the printer has to reverse the artwork. If that goes wrong, the QR code ends up mirrored.",
      },
      {
        type: "p",
        text: "Some scanners can still read a mirrored code. The open-source ZXing library, which many scanning apps are built on, [tries a mirrored reading](https://github.com/zxing/zxing/blob/master/core/src/main/java/com/google/zxing/qrcode/decoder/Decoder.java) when a normal one fails. We couldn't find Apple or Google documentation saying their phone cameras do the same, so don't rely on it.",
      },
      {
        type: "ul",
        items: [
          "**Tell the printer how it will be mounted**, for example \"inside the glass, read from outside\", and ask for a proof.",
          "**Test the finished decal from the street side** with an iPhone and an Android phone before you put up the whole set.",
          "**An opaque card or poster facing out from inside** needs no reversing. Only see-through film does.",
        ],
      },
      { type: "h2", id: "see-through", text: "3. A see-through background" },
      {
        type: "p",
        text: "On clear vinyl, only the dark squares are printed. The light squares are just glass, so they take on whatever is behind them: a dark shop interior at night, shelves, people walking past. The code loses its contrast, and against a dark interior it can even look inverted, with light squares darker than the dark ones.",
      },
      {
        type: "p",
        text: "The QR code standard, ISO/IEC 18004, does allow \"light symbols on dark backgrounds\", but support isn't universal. GS1 UK [advises](https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be) that \"reversing QR colours is not recommended\".",
      },
      {
        type: "tip",
        text: "Give the code a solid white background. On clear film, ask for a white layer behind the code area, or mount the code on white card. Then the light squares stay light whatever is behind the glass.",
      },
      { type: "h2", id: "tint-and-night", text: "4. Tinted glass and night-time" },
      {
        type: "p",
        text: "Tinted or solar-control glass darkens everything behind it, including a code mounted on the inside. At night it gets harder. With the shop lights off, a code inside the glass sits in the dark, while streetlights reflect off the front. With the lights on, they can shine through thin paper or film from behind.",
      },
      {
        type: "ul",
        items: [
          "**On tinted glass, put the code on the outside face**, or use a weatherproof outdoor sticker.",
          "**Check it after dark** from where people actually stand. If it fails, light the code from the street side or move it closer to a light.",
          "**Use thick, opaque material** so light from inside doesn't shine through the white squares.",
        ],
      },
      { type: "h2", id: "size-and-margin", text: "5. Too small for the pavement, or squeezed by the frame" },
      {
        type: "p",
        text: "People scan a window from the pavement, often a metre or two away, not from 15 cm like a table card. Use the 10:1 rule from our [print size guide](/guides/qr-code-size-for-printing): the code should be about one tenth as wide as the scanning distance, so roughly 10 to 20 cm for a typical shopfront. Our [size calculator](/qr-code-size-calculator) works it out for any distance.",
      },
      {
        type: "p",
        text: "Leave the empty margin too. DENSO WAVE, the company that invented the QR code, [states](https://www.qrcode.com/en/howto/code.html) that it needs \"a four-module wide margin at all sides\". Window frames, door handles and other stickers often crowd right up to the code and eat that margin.",
      },
      { type: "h2", id: "checklist", text: "Checklist before you stick it up" },
      {
        type: "ol",
        items: [
          "Dark code on a solid white background, never on bare clear film.",
          "Printed the right way round for how it's mounted.",
          "Matte finish, in a spot the glass doesn't fill with reflections.",
          "About one tenth of the scanning distance wide, with a four-module margin all round.",
          "Tested from the street on an iPhone and an Android phone, in daylight and after dark.",
        ],
      },
      {
        type: "p",
        text: "Make the code with our free [QR code generator](/qr-code-generator) and download it as SVG or PDF, so the printer can scale it to any size without blur. The margin is already included. For other surfaces, see our guide to [QR codes in print](/guides/qr-codes-in-print) and our post on [metal tags](/blog/qr-code-metal-tag-not-scanning).",
      },
    ],
    faq: [
      {
        q: "Can you scan a QR code through glass?",
        a: "Yes, if the glass is clean and clear and the reflection isn't covering the code. Tilt the phone slightly so glare moves off the code. Tinted glass and a dark shop interior make it harder.",
      },
      {
        q: "Should a window QR code go on the inside or the outside of the glass?",
        a: "Outside is easier to scan: no reflection from the glass itself and no tint. Inside is better protected from weather and tampering. If it goes inside on clear film, it must be printed reversed and have a white background.",
      },
      {
        q: "How big should a QR code in a shop window be?",
        a: "About one tenth of the distance people scan from. For people a metre or two away on the pavement, that's roughly 10 to 20 cm wide, plus a four-module empty margin all round.",
      },
      {
        q: "Will a mirrored QR code scan?",
        a: "Sometimes. The open-source ZXing library tries a mirrored reading when a normal one fails, but Apple and Google don't document this for their phone cameras, so reprint a mirrored code the right way round.",
      },
    ],
    relatedTools: ["url", "location", "phone"],
    sources: [
      { label: "Keyence: read errors and specular reflection", url: "https://www.keyence.com/ss/products/auto_id/barcode_lecture/code_verification/faq-read-error" },
      { label: "ZXing: QR code decoder source (mirrored reading)", url: "https://github.com/zxing/zxing/blob/master/core/src/main/java/com/google/zxing/qrcode/decoder/Decoder.java" },
      { label: "ISO/IEC 18004:2015 preview (reflectance reversal)", url: "https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec18004%7Bed3.0%7Den.pdf" },
      { label: "GS1 UK: what colour can my QR code be?", url: "https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be" },
      { label: "DENSO WAVE: QR code margin (quiet zone)", url: "https://www.qrcode.com/en/howto/code.html" },
    ],
  },
  {
    slug: "qr-code-in-email-signature",
    title: "QR code in your email signature: is it worth it?",
    h1: "Should you put a QR code in your email signature?",
    description:
      "A QR code in an email signature often can't be scanned or doesn't even show. Here's when it helps, when a link is better, and how to add one that works.",
    category: "Ideas",
    published: "2026-12-23",
    updated: "2026-12-23",
    readMinutes: 5,
    summary:
      "Most people read email on the phone they'd scan with, and some email apps hide the image entirely. A QR code in a signature still earns its place in a few situations. Here's which ones, and how to set it up so it works.",
    body: [
      {
        type: "p",
        text: "Adding a QR code to your email signature sounds like an easy win: one scan to save your contact details, book a call or open a WhatsApp chat. In practice it often fails, for two reasons that have nothing to do with the code. Here's what goes wrong, when a code is still worth it, and how to add one properly.",
      },
      { type: "h2", id: "same-screen", text: "Problem 1: you can't scan the screen you're reading on" },
      {
        type: "p",
        text: "A phone camera can't point at its own screen. If someone reads your email on their phone, a QR code asks them to find a second device, or to take a screenshot and scan that (our [scanning guide](/guides/how-to-scan-a-qr-code) explains how on iPhone and Android). A plain link takes one tap. So for anyone reading on a phone, the QR code is the slower option.",
      },
      { type: "h2", id: "blocked-images", text: "Problem 2: the code may not show at all" },
      {
        type: "p",
        text: "Signature images are usually pictures downloaded from the internet, and many email apps hold those back. Microsoft says classic Outlook \"is configured by default to block automatic picture downloads from the Internet\" ([Microsoft Support](https://support.microsoft.com/en-us/office/block-or-unblock-automatic-picture-downloads-in-email-messages-15e08854-6808-49b1-9a0a-50b81f2d617a)). Gmail shows images by default, but its [help centre](https://support.google.com/mail/answer/145919?hl=en) adds that if Gmail \"thinks a sender or message is suspicious, you won't see images automatically\".",
      },
      {
        type: "p",
        text: "When the image is blocked, the reader sees an empty box or just the image's description. That's why a code should never be the only way to reach you.",
      },
      { type: "h2", id: "when-it-helps", text: "When a QR code in a signature does make sense" },
      {
        type: "ul",
        items: [
          "**Saving your contact to a phone from a laptop.** Someone reading on a computer can scan a [contact card QR code](/qr-code-generator/vcard) and get your name, number and email in their phone's contacts in one go, with no typing. This is the strongest use.",
          "**Emails that get printed or turned into PDFs.** Quotes, invoices, letters and statements are often printed. On paper, a link can't be tapped but a code can be scanned.",
          "**Screens shown to other people.** On a video call or a shared screen, everyone else can scan the code with their phone.",
          "**Recipients who use desktops all day**, such as office-based clients, where the phone is the second device anyway.",
        ],
      },
      {
        type: "p",
        text: "If most of your recipients read on their phones, skip the code and use a clear text link such as \"Book a call\" or \"Message me on WhatsApp\".",
      },
      { type: "h2", id: "what-to-link", text: "What to put in the code" },
      {
        type: "table",
        head: ["Goal", "Code type", "Why"],
        rows: [
          ["Save your details", "[Contact card (vCard)](/qr-code-generator/vcard)", "Adds you to the phone's contacts without typing"],
          ["Start a chat", "[WhatsApp](/qr-code-generator/whatsapp)", "Opens a chat with your number, with an optional first message"],
          ["Book a meeting or see your work", "[URL](/qr-code-generator/url)", "Opens your booking page or portfolio"],
        ],
      },
      {
        type: "tip",
        text: "Keep the content short. A signature code is shown small, and less data means fewer, larger squares that are easier to scan from a screen.",
      },
      { type: "h2", id: "how-to-add", text: "How to add one that works" },
      {
        type: "ol",
        items: [
          "**Make the code** with a free generator. Ours makes [contact card](/qr-code-generator/vcard), [WhatsApp](/qr-code-generator/whatsapp) and [link](/qr-code-generator/url) codes with no sign-up and no watermark.",
          "**Download a PNG** at least twice the size it will be shown, so it stays sharp on high-resolution screens. Keep it dark on white, with the blank margin around it.",
          "**Add alt text** that says what the code does, such as \"QR code: save my contact details\". The W3C's [accessibility guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) asks for a text alternative for every image, and it's also what people see when the image is blocked.",
          "**Put a text link next to it** that does the same job, so phone readers and blocked-image readers still have a way in.",
          "**Test it.** Send an email to yourself, open it in Outlook and Gmail, on a computer and a phone, and scan the code from the computer screen.",
        ],
      },
      {
        type: "p",
        text: "A static code made this way never expires: your contact details or link are stored in the code itself. If the link might change, point it at a page on your own website and update that page instead.",
      },
    ],
    faq: [
      {
        q: "Is a QR code in an email signature a good idea?",
        a: "Sometimes. It helps people reading on a computer save your contact to their phone, and it helps on printed emails and shared screens. For people reading on a phone, a tappable link is better.",
      },
      {
        q: "Why doesn't my QR code show in Outlook?",
        a: "Classic Outlook blocks automatic downloads of pictures from the internet by default, and signature images are usually downloaded that way. The reader has to choose to download pictures. Always include a text link as well.",
      },
      {
        q: "What size should a QR code in an email signature be?",
        a: "Show it at a modest size that fits the signature, but upload an image at least twice that size so it stays sharp on high-resolution screens. Keep the data short so the squares stay large.",
      },
      {
        q: "Can I scan a QR code from an email on the same phone?",
        a: "Not with the camera. Take a screenshot, then scan it from your photos with Google Lens or your phone's photo app, or upload it to an online scanner. A link is quicker.",
      },
    ],
    relatedTools: ["vcard", "whatsapp", "url"],
    sources: [
      { label: "Microsoft Support: Block or unblock automatic picture downloads in classic Outlook email messages", url: "https://support.microsoft.com/en-us/office/block-or-unblock-automatic-picture-downloads-in-email-messages-15e08854-6808-49b1-9a0a-50b81f2d617a" },
      { label: "Gmail Help: Turn images on or off in Gmail", url: "https://support.google.com/mail/answer/145919?hl=en" },
      { label: "W3C: Understanding WCAG 2.2, Non-text Content", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content" },
    ],
  },
  {
    slug: "qr-code-on-van",
    title: "QR code on a van or car: size, placement and tips",
    h1: "QR codes on vans and cars: how big, where to put them and what to link",
    description:
      "A QR code on a van is read from metres away, often by people walking past a parked vehicle. Here's how big to make it, where it scans best, and what to link.",
    category: "How-to",
    published: "2026-12-23",
    updated: "2026-12-23",
    readMinutes: 6,
    summary:
      "A vehicle QR code has to survive distance, curves, dirt and glare, and nobody should scan it while driving. Here's how to size it, place it and choose what it opens.",
    body: [
      {
        type: "p",
        text: "A van with your name on it is advertising that goes wherever you work. Adding a QR code lets people go from \"who's that?\" to your phone number or booking page in one scan. But a vehicle is a tough place for a code: it's read from a distance, its panels curve, it gets dirty, and the people around it are often driving. Here's how to make one that actually gets scanned.",
      },
      { type: "h2", id: "who-scans", text: "Who will actually scan it" },
      {
        type: "p",
        text: "Mostly people on foot: neighbours watching you work outside a house, shoppers in a car park, passengers in other cars. Not drivers. In the UK, the Highway Code's [rule 149](https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158) says drivers \"MUST NOT use a hand-held mobile phone, or similar device, capable of interactive communication (such as a tablet) for any purpose when driving\", and many other countries have similar laws. So design for someone standing next to a parked vehicle, a few metres away.",
      },
      { type: "h2", id: "size", text: "How big it needs to be" },
      {
        type: "p",
        text: "Use the 10:1 rule from our [print size guide](/guides/qr-code-size-for-printing): make the code about one tenth as wide as the distance people scan it from.",
      },
      {
        type: "table",
        head: ["Scanning distance", "Minimum code width"],
        rows: [
          ["1 m (3 ft)", "10 cm (4 in)"],
          ["2 m (6.5 ft)", "20 cm (8 in)"],
          ["3 m (10 ft)", "30 cm (12 in)"],
          ["5 m (16 ft)", "50 cm (20 in)"],
        ],
      },
      {
        type: "p",
        text: "For most vans, 20 to 30 cm on the side and rear doors is a sensible target. Our [size calculator](/qr-code-size-calculator) works out any other distance. Keep the content short, such as a phone number or a short web address, so the squares stay large.",
      },
      { type: "h2", id: "placement", text: "Where to put it" },
      {
        type: "ul",
        items: [
          "**On a flat panel.** Avoid door gaps, handles, fuel caps, wheel arches, ribs and rivets. A code bent around a curve or split by a door seam is much harder to read.",
          "**At about eye level** on the side, and on the rear doors, which people see most when the vehicle is parked.",
          "**Not on the windows.** One-way vision film is perforated with small holes, and glass reflects the sky. Our post on [QR codes on shop windows](/blog/qr-code-on-shop-window) explains why see-through backgrounds fail.",
          "**With the blank margin intact.** DENSO WAVE, the inventor of the QR code, [says](https://www.qrcode.com/en/howto/code.html) it needs \"a four-module wide margin at all sides\". Don't let the logo, phone number or panel edge crowd it.",
        ],
      },
      { type: "h2", id: "dirt-glare", text: "Dirt, weather and glare" },
      {
        type: "p",
        text: "Road grime and rain spots cover parts of the code. QR codes have built-in error correction for exactly this, and DENSO WAVE [notes](https://www.qrcode.com/en/about/error_correction.html) that \"Level Q or H may be selected for factory environment where QR Code get dirty\". A van is a similar case, so choose level Q or H if your generator lets you. Our [error correction guide](/guides/qr-code-error-correction) explains the trade-off: higher levels make the code denser, so it may need to be a little bigger.",
      },
      {
        type: "ul",
        items: [
          "**Choose a matte finish.** Gloss vinyl reflects sunlight straight into the camera. Scanner maker Keyence [explains](https://www.keyence.com/ss/products/auto_id/barcode_lecture/code_verification/faq-read-error) how direct reflection washes out a code.",
          "**Dark code on a light background**, even on a dark van. Put the code on a white panel. GS1 UK [advises](https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be) that \"reversing QR colours is not recommended\".",
          "**Keep it clean.** Wipe the code when you wash the van, and replace the vinyl when it starts to fade or peel.",
        ],
      },
      { type: "h2", id: "what-to-link", text: "What the code should open" },
      {
        type: "table",
        head: ["You want people to", "Use"],
        rows: [
          ["Call you", "A [phone QR code](/qr-code-generator/phone)"],
          ["Message you", "A [WhatsApp QR code](/qr-code-generator/whatsapp) with a first message such as \"Hi, I saw your van\""],
          ["Book or get a quote", "A [link](/qr-code-generator/url) to your booking or quote page"],
        ],
      },
      {
        type: "p",
        text: "A van stays on the road for years, so make sure the code keeps working. A static code holds the number or link itself and never expires. For a link, point it at a page on your own website so you can change the page without changing the van. To see how many people scan it, add campaign tags to the link, as our guide to [tracking QR code scans](/guides/track-qr-code-scans) shows.",
      },
      {
        type: "tip",
        text: "Add a few words above the code, such as \"Scan to book\" or \"Scan for a free quote\", and print the phone number as well for people who won't scan.",
      },
      { type: "h2", id: "checklist", text: "Before the wrap goes on" },
      {
        type: "ol",
        items: [
          "About one tenth of the scanning distance wide: 20 to 30 cm for most vans.",
          "On a flat panel at eye level, away from seams, handles and windows.",
          "Dark on a light, matte background, with a four-module margin.",
          "Short content, with error correction level Q or H if available.",
          "Printed at full size on paper first, taped to the van and scanned from 2 to 3 metres on an iPhone and an Android phone.",
        ],
      },
    ],
    faq: [
      {
        q: "How big should a QR code on a van be?",
        a: "About one tenth of the distance people scan it from. For people standing 2 to 3 metres away, that's 20 to 30 cm wide, plus a blank margin of four squares all round.",
      },
      {
        q: "Where is the best place for a QR code on a van?",
        a: "A flat panel at eye level on the side or the rear doors, away from door seams, handles and windows. People mostly scan vans that are parked.",
      },
      {
        q: "Can you put a QR code on a car window?",
        a: "It's not a good idea. Glass reflects the sky, and perforated one-way vision film leaves holes in the code. Use a solid body panel instead.",
      },
      {
        q: "Should a van QR code be static or dynamic?",
        a: "A static code never expires and is fine for a phone number or a page on your own site. Use a dynamic code only if you need to change the destination often, and check what happens to it if you stop paying.",
      },
    ],
    relatedTools: ["phone", "whatsapp", "url"],
    sources: [
      { label: "GOV.UK: The Highway Code, rules 103 to 158 (rule 149, mobile phones)", url: "https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158" },
      { label: "DENSO WAVE: error correction feature", url: "https://www.qrcode.com/en/about/error_correction.html" },
      { label: "DENSO WAVE: QR code margin (quiet zone)", url: "https://www.qrcode.com/en/howto/code.html" },
      { label: "Keyence: read errors and specular reflection", url: "https://www.keyence.com/ss/products/auto_id/barcode_lecture/code_verification/faq-read-error" },
      { label: "GS1 UK: what colour can my QR code be?", url: "https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be" },
    ],
  },
  {
    slug: "qr-code-damage-test",
    title: "How much damage can a QR code take? We tested it",
    h1: "How much damage can a QR code take? We tested all four levels",
    description:
      "We covered, cut, scratched and dirtied QR codes at levels L, M, Q and H and decoded every one. The corner squares and scattered dirt matter far more than the 30% figure.",
    category: "Explainers",
    published: "2026-12-24",
    updated: "2026-12-24",
    readMinutes: 7,
    summary:
      "Level H is sold as \"30% damage tolerance\". In our test it survived a 19% sticker in the middle, failed when one corner square was covered, and gave up on scattered dirt at about 3%.",
    body: [
      {
        type: "p",
        text: "Every QR code has error correction: spare data that lets a scanner rebuild the parts it can't read. The four levels are usually quoted as L 7%, M 15%, Q 25% and H 30%, and those numbers are often read as \"you can cover 30% of the code\". We wanted to know how true that is, so we damaged codes on purpose and tried to decode every one.",
      },
      {
        type: "figure",
        src: "/blog/qr-code-damage-test.webp",
        alt: "Four copies of the same level H QR code: one with 19% of its area covered in the centre, which scans; one with 25% covered, which fails; one with a corner square covered, which fails; and one with 2% of its squares flipped like dirt, which scans.",
        width: 1600,
        height: 500,
        caption: "The same level H code, damaged four ways and decoded with jsQR. A large sticker in the middle is fine; one missing corner square is not.",
      },
      { type: "h2", id: "how-we-tested", text: "How we tested" },
      {
        type: "ul",
        items: [
          "**One link, four levels.** We encoded the same 45-character web address at L, M, Q and H with the open-source qrcode-generator library. Higher levels need more squares, so the codes came out at 29 × 29 (L), 33 × 33 (M and Q) and 41 × 41 (H).",
          "**Six kinds of damage.** A white sticker in the centre, a dark stain in the centre, a strip cut off one edge, straight scratches, scattered dirt (squares flipped at random) and one corner square covered.",
          "**Fine steps.** Centre blocks and edge strips grew in steps of 0.5%. For the random damage we ran 25 trials per level and report the median.",
          "**One decoder.** Each image was decoded with [jsQR](https://github.com/cozmo/jsQR), the open-source decoder our [online scanner](/qr-code-scanner) uses. A result only counted if it returned the exact link.",
        ],
      },
      {
        type: "p",
        text: "The raw results are in a [CSV file](/research/qr-code-damage-test-2026-12.csv) you can download and reuse.",
      },
      { type: "h2", id: "results", text: "The results" },
      {
        type: "table",
        head: ["Damage (largest amount that still scanned)", "L", "M", "Q", "H"],
        rows: [
          ["White sticker in the centre (% of the code's area)", "4%", "9.5%", "13.5%", "19%"],
          ["Dark stain in the centre (% of area)", "4%", "8.5%", "13.5%", "19%"],
          ["Strip cut off one edge (% of width)", "3%", "2.5%", "2.5%", "2%"],
          ["Straight scratches, anywhere", "1", "1", "2", "3"],
          ["Straight scratches that miss the corner squares", "0", "1", "2", "4"],
          ["Scattered dirt, anywhere (% of squares)", "1%", "1%", "1.5%", "1%"],
          ["Scattered dirt outside the corner squares (% of squares)", "1%", "2%", "3%", "3%"],
          ["One corner square fully covered", "Fails", "Fails", "Fails", "Fails"],
        ],
      },
      { type: "h2", id: "not-30-percent", text: "Finding 1: 30% doesn't mean you can cover 30%" },
      {
        type: "p",
        text: "The level percentages describe how many codewords (the 8-bit chunks of data) can be rebuilt, not how much of the picture you can hide. A square block in the middle cuts through codewords at its edges, and part of each code is fixed patterns and format information that error correction doesn't protect. So in our test level H survived a 19% centre block, about two thirds of its headline 30%, and the other levels showed a similar gap.",
      },
      {
        type: "p",
        text: "That's why our [logo guide](/qr-code-with-logo) pairs a logo with level H and keeps it to around 20 to 25% of the code's width. That's only 4 to 6% of the code's area, which leaves room for dirt and blur on top. A logo covering a quarter of the area is past the limit we measured even at H.",
      },
      { type: "h2", id: "corner-squares", text: "Finding 2: the corner squares are the weak point" },
      {
        type: "p",
        text: "The three big squares in the corners, called finder patterns, are how a scanner locates the code and works out its angle. They aren't covered by error correction. When we hid just one of them, every level failed, including H with 30% correction. Cutting a strip off the edge also failed early, at only 2 to 3% of the width, because the strip ran through two corner squares. Higher levels did no better here, as the bigger codes have smaller squares, so the same strip cuts deeper into them.",
      },
      {
        type: "tip",
        text: "Never let a sticker, fold, staple, frame or price label touch a corner square. Damage in the middle is far easier for a scanner to recover from.",
      },
      { type: "h2", id: "dirt", text: "Finding 3: scattered dirt is worse than one big block" },
      {
        type: "p",
        text: "Flipping squares at random, the way mud, rain spots or wear do, broke codes very quickly: 1 to 1.5% of all squares at any level, and 3% at best when the dirt missed the corner squares. Random dirt touches many different codewords at once, and each damaged codeword uses up correction, however small the mark. One clean block of the same size touches far fewer codewords.",
      },
      {
        type: "p",
        text: "For codes outdoors or on equipment, higher levels still help, as Q and H coped with roughly twice as much dirt as L outside the corners. But the real fix is physical: a laminated or matte surface that can be wiped, and replacing the code when it wears. Our posts on [QR codes on vans](/blog/qr-code-on-van) and [metal tags](/blog/qr-code-metal-tag-not-scanning) cover this in more detail.",
      },
      { type: "h2", id: "trade-off", text: "Finding 4: more protection means a denser code" },
      {
        type: "p",
        text: "The same link needed 29 × 29 squares at L but 41 × 41 at H. Printed at the same size, H's squares are about 30% smaller, so it needs better print quality and a steadier camera, and it scans from less far away. That's the trade-off explained in our [error correction guide](/guides/qr-code-error-correction). If you raise the level, raise the print size too, or keep the content short.",
      },
      {
        type: "table",
        head: ["Where the code will live", "Level we'd pick"],
        rows: [
          ["Screens, clean indoor print, very long links", "L or M"],
          ["Menus, flyers, packaging, general use", "M"],
          ["Outdoors, vehicles, workshops, labels that get handled", "Q"],
          ["A logo in the middle", "H, with the logo kept small"],
        ],
      },
      { type: "h2", id: "limits", text: "What this test doesn't show" },
      {
        type: "ul",
        items: [
          "**Real cameras.** We decoded perfect digital images. A phone also has to cope with blur, glare, angles and low light, which use up some of the same margin. Our [blurry QR code test](/guides/blurry-qr-code) looks at blur on its own.",
          "**Other scanners.** iPhone and Android cameras use different decoders from jsQR, and some are better at recovering damaged codes. Treat our numbers as a cautious guide, not exact limits.",
          "**Every pattern.** Random damage depends on exactly where it lands, which is why we report medians. A small mark in an unlucky place can break a code that would survive a bigger one elsewhere.",
        ],
      },
      { type: "h2", id: "checklist", text: "How to make a code that survives" },
      {
        type: "ol",
        items: [
          "Keep the three corner squares and the blank margin completely clear.",
          "Use level Q for codes that will get dirty or scratched, and H only when you add a logo.",
          "Keep any logo or sticker in the middle, and no wider than about a quarter of the code's width.",
          "Print a little bigger when you raise the level, and use a matte or laminated finish.",
          "Test the finished print on an iPhone and an Android phone, then check it again after a few weeks of use.",
        ],
      },
    ],
    faq: [
      {
        q: "How much of a QR code can be damaged and still scan?",
        a: "Less than the error correction percentage suggests. In our test a level H code (30% correction) survived a 19% block in the centre, but failed when one corner square was covered or when about 3% of its squares were dirtied at random.",
      },
      {
        q: "Can a QR code scan if a corner is missing?",
        a: "Usually not. The three corner squares are how the scanner finds the code, and error correction doesn't protect them. In our test, covering one made every level fail.",
      },
      {
        q: "Is level H always the best choice?",
        a: "No. H makes the code denser, so it needs better printing and closer scanning. Use Q for codes that will get dirty and H when you put a logo in the middle.",
      },
      {
        q: "Can I use your data?",
        a: "Yes. The CSV file is free to download and reuse. Please link to this page if you publish it.",
      },
    ],
    relatedTools: ["url", "vcard", "text"],
    sources: [
      { label: "DENSO WAVE: QR code error correction feature", url: "https://www.qrcode.com/en/about/error_correction.html" },
      { label: "jsQR: open-source QR code decoder (GitHub)", url: "https://github.com/cozmo/jsQR" },
      { label: "qrcode-generator: open-source QR code encoder (GitHub)", url: "https://github.com/kazuhikoarase/qrcode-generator" },
      { label: "EndureQR: raw results of this test (CSV)", url: "https://endureqr.com/research/qr-code-damage-test-2026-12.csv" },
    ],
  },
  {
    slug: "qr-code-on-t-shirt",
    title: "QR code on a T-shirt: size, printing and placement",
    h1: "QR codes on T-shirts and clothing: size, printing method and placement",
    description:
      "Fabric stretches, folds and goes through the wash, so a QR code on a T-shirt needs more care than one on paper. Here's the size, print method and placement that work.",
    category: "How-to",
    published: "2026-12-24",
    updated: "2026-12-24",
    readMinutes: 6,
    summary:
      "A shirt code is read from a metre or two away, on a surface that moves. Make it big and simple, print it dark on light, keep it on a flat panel and test it on the real garment.",
    body: [
      {
        type: "p",
        text: "QR codes turn up on event T-shirts, staff uniforms, band merch and charity runs. They're a good idea: the person wearing the shirt is a walking poster. But fabric is the hardest surface a QR code can live on. It stretches, creases and curves over the body, and it goes through the wash again and again. Here's how to make a shirt code that people can actually scan.",
      },
      { type: "h2", id: "size", text: "How big to make it" },
      {
        type: "p",
        text: "People scan a shirt from across a table, a queue or a stand, usually 1 to 2 metres away. A QR code should be about one tenth as wide as the scanning distance, as our [print size guide](/guides/qr-code-size-for-printing) explains, so:",
      },
      {
        type: "table",
        head: ["Where on the shirt", "Typical scan distance", "Code width"],
        rows: [
          ["Small chest print", "Up to 1 m (3 ft)", "8 to 10 cm (3 to 4 in)"],
          ["Large front print", "1 to 1.5 m (3 to 5 ft)", "12 to 15 cm (5 to 6 in)"],
          ["Back print", "1.5 to 2.5 m (5 to 8 ft)", "20 to 25 cm (8 to 10 in)"],
        ],
      },
      {
        type: "p",
        text: "Keep the content short so the squares stay large. A short web address can fit in a 25 × 25 code; a long tracking link can almost double the squares across, and every square gets smaller and harder to print cleanly on cloth.",
      },
      { type: "h2", id: "print-method", text: "Which printing method works best" },
      {
        type: "table",
        head: ["Method", "How well it holds a QR code"],
        rows: [
          ["Screen printing", "Good. Solid, opaque ink with crisp edges, and it lasts well in the wash. Best for runs of 20 shirts or more."],
          ["Heat transfer vinyl", "Good for a few shirts. Very sharp edges and a flat, smooth surface. Thin vinyl can crack after many washes, so check it over time."],
          ["Direct to garment (DTG)", "Fine on light cotton. On dark shirts it needs a white underbase, and fine detail can soften as the ink soaks into the fabric. Order a sample."],
          ["Sublimation", "Very sharp, but only on light polyester. It doesn't work on cotton or dark fabric."],
          ["Embroidery", "Hardest. Thread can't make sharp square corners, so the code must be large, short and tested with a sew-out first."],
        ],
      },
      {
        type: "p",
        text: "Whichever method you use, send the printer a vector file (SVG or PDF) rather than a screenshot, so the edges stay sharp at any size. Our guide to [QR codes in print](/guides/qr-codes-in-print) has a checklist for the print shop.",
      },
      { type: "h2", id: "placement", text: "Where to put it on the shirt" },
      {
        type: "ul",
        items: [
          "**On a flat panel.** The upper chest and the upper back stay the flattest when someone moves. Avoid the stomach, where the fabric folds when people sit, and the sides, which curve away from view.",
          "**Away from seams, pockets and buttons.** A seam through the code splits it into two pieces at different angles.",
          "**Not across a stretch zone on fitted tops.** Stretch makes squares uneven. A loose fit or a less stretchy panel holds the code's shape.",
          "**Keep the corners clear.** The three big corner squares are how a phone finds the code. In our [QR code damage test](/blog/qr-code-damage-test), covering just one made every code fail, so keep them away from collars, hems and fold lines.",
        ],
      },
      { type: "h2", id: "colour", text: "Colour, dark shirts and the margin" },
      {
        type: "p",
        text: "Print the code dark on a light background. GS1 UK, the barcode standards body, [advises](https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be) that \"reversing QR colours is not recommended\", and many phone cameras struggle with a light code on a dark shirt. On a black or navy shirt, print a white or pale panel first and put a dark code on top of it.",
      },
      {
        type: "p",
        text: "That panel also gives you the blank margin. DENSO WAVE, the inventor of the QR code, [says](https://www.qrcode.com/en/howto/code.html) a code needs \"a four-module wide margin at all sides\". A busy shirt design or a printed pattern running right up to the code takes that margin away.",
      },
      { type: "h2", id: "error-correction", text: "Error correction for creases and wear" },
      {
        type: "p",
        text: "Creases, wrinkles and fading damage a code in small scattered spots, which is the hardest kind of damage to recover from. Choose error correction level Q if your generator offers it. Our [error correction guide](/guides/qr-code-error-correction) explains the trade-off: higher levels add squares, so keep the link short or make the print slightly bigger.",
      },
      {
        type: "tip",
        text: "To make the print last, wash the shirt inside out on a cool cycle and don't iron directly over the code.",
      },
      { type: "h2", id: "what-to-link", text: "What the code should open" },
      {
        type: "p",
        text: "A printed shirt can be worn for years, so the link has to keep working. Point a static code at a page on your own website, such as your event page, shop or donation page, so you can update the page without reprinting the shirts. Static codes never expire. To see how many people scan it, add campaign tags to the link, as our guide to [tracking QR code scans](/guides/track-qr-code-scans) shows. You can also link to an [Instagram profile](/qr-code-generator/instagram) for a band or brand.",
      },
      { type: "h2", id: "checklist", text: "Before you print the whole run" },
      {
        type: "ol",
        items: [
          "Short link, error correction level Q, exported as SVG or PDF.",
          "About one tenth of the scanning distance wide: 8 to 15 cm on the front, 20 to 25 cm on the back.",
          "Dark code on a light panel, with a four-square blank margin.",
          "On the upper chest or upper back, away from seams, pockets and folds.",
          "One sample shirt printed, worn, washed once and scanned on an iPhone and an Android phone before the full order.",
        ],
      },
    ],
    faq: [
      {
        q: "Do QR codes work on T-shirts?",
        a: "Yes, if the code is big enough, printed dark on a light background and placed on a flat part of the shirt. Fabric folds and stretches, so always test a sample shirt before ordering the full run.",
      },
      {
        q: "How big should a QR code be on a shirt?",
        a: "About 8 to 10 cm for a small chest print scanned up close, 12 to 15 cm for a large front print, and 20 to 25 cm on the back, plus a blank margin of four squares.",
      },
      {
        q: "Can you put a QR code on a black T-shirt?",
        a: "Yes, but print a white or pale panel behind it and keep the code itself dark. A white code printed straight onto black fabric is reversed, which many phone cameras find hard to read.",
      },
      {
        q: "Can you embroider a QR code?",
        a: "It's possible but difficult, because thread rounds off the square corners. Use a very short link, make the code large, and test a sew-out before ordering.",
      },
    ],
    relatedTools: ["url", "instagram", "text"],
    sources: [
      { label: "DENSO WAVE: QR code margin (quiet zone)", url: "https://www.qrcode.com/en/howto/code.html" },
      { label: "DENSO WAVE: error correction feature", url: "https://www.qrcode.com/en/about/error_correction.html" },
      { label: "GS1 UK: what colour can my QR code be?", url: "https://gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/what-colour-can-my-qr-code-be" },
    ],
  },
  {
    slug: "linkedin-business-card",
    title: "LinkedIn Business Card: how to get it, limits & fixes",
    h1: "LinkedIn Business Card: how to get it, what it can't do, and how to fix that",
    description:
      "LinkedIn's new Business Card lives in your phone's wallet and shares your profile with a scan. Here's how to set it up, what it leaves out, and how to add your phone and email.",
    category: "Explainers",
    published: "2026-12-24",
    updated: "2026-12-24",
    readMinutes: 6,
    summary:
      "LinkedIn's Business Card is a free, designable card with a QR code that you can keep in Apple or Google Wallet. It shares your profile, not your phone number or email, and it works best when the other person uses LinkedIn too.",
    body: [
      {
        type: "p",
        text: "LinkedIn has turned its little-known profile QR code into a digital business card. In LinkedIn's words, \"You can now design and personalize your LinkedIn business card to express who you are professionally, add it to your digital wallet, and easily stay connected with people you meet in person. Rolling out globally over the coming months.\" Here's how to get it, what it's good at, and where it falls short.",
      },
      { type: "h2", id: "what-it-is", text: "What the LinkedIn Business Card is" },
      {
        type: "p",
        text: "It's a card made from your LinkedIn profile, with your photo, headline and a QR code. You can change its look, keep it in Apple Wallet or Google Wallet, and show the QR code to someone you meet so they can scan it and get your LinkedIn details. It's free for every member. [Social Media Today](https://www.socialmediatoday.com/news/linkedin-adds-digital-business-cards/833306/) notes that LinkedIn first added profile QR codes in 2018, and this is the same idea with design options and wallet storage added.",
      },
      { type: "h2", id: "how-to-get-it", text: "How to get your LinkedIn Business Card" },
      {
        type: "p",
        text: "These steps are from [Digital Trends](https://www.digitaltrends.com/social-media/linkedin-now-lets-you-make-your-own-snazzy-business-card-heres-how-to-make-one/), based on LinkedIn's announcement:",
      },
      {
        type: "ol",
        items: [
          "Open the LinkedIn mobile app, tap your **profile photo** in the top-left corner, then tap the **QR code** at the top of your profile.",
          "Tap the **Edit** icon and change the layout, font, colours, pattern, stickers and doodle. Swipe the card to check both sides, then tap **Save**.",
          "Tap **Add to Wallet** and follow the steps to save it to Apple Wallet or Google Wallet.",
          "To share it, show your QR code and let the other person scan it. To swap cards in one scan, tap **More**, then **Share settings**, and turn on **Auto-swap when you scan**.",
        ],
      },
      {
        type: "p",
        text: "Swapping cards doesn't send a connection request or follow anyone. Cards you collect are under the business card icon in the bottom-right corner, or in **My Network**, **Manage my network**, **Business Cards**. If you can't see the card yet, update the app: it's rolling out gradually, and for now it's only in the mobile app, in English.",
      },
      { type: "h2", id: "limits", text: "What the LinkedIn Business Card can't do" },
      {
        type: "ul",
        items: [
          "**No phone number or email.** The design options are layout, font, colours, pattern, stickers and doodle. There's nowhere to add a number, an email address or your website, so the card only leads to your LinkedIn profile.",
          "**It's built for LinkedIn members.** Digital card maker Wave Connect [reports](https://wavecnct.com/blogs/linkedin-business-card-vs-digital-business-card) that when it opened a card's QR code in a browser that wasn't signed in to LinkedIn, it got LinkedIn's sign-in page. Customers, suppliers and neighbours who don't use LinkedIn may not see your details at all.",
          "**It doesn't save you to their phone's contacts.** Collected cards stay inside LinkedIn, so when someone wants to call or message you, they have to open the app and find you.",
          "**Mobile app only, English only, for now.** LinkedIn says it will reach more devices and languages later, but you can't make or edit the card on a computer yet.",
          "**Notes cost extra.** LinkedIn brought back private notes about your connections at the same time, but [SocialDay](https://socialday.live/features/linkedin-ships-free-digital-business-card-with-wallet-integration-while-locking) reports they're only for Premium Business and Premium All-in-One subscribers.",
        ],
      },
      { type: "h2", id: "add-phone-email", text: "How to share your phone, email and LinkedIn in one scan" },
      {
        type: "p",
        text: "If you want people to be able to call, email and find you on LinkedIn, use a contact card QR code, also called a vCard code. It holds your name, phone, email, company, website and LinkedIn profile inside the code itself. When someone scans it with a normal phone camera, iPhone and Android offer to save you straight to their contacts. They don't need LinkedIn, an app or even an internet connection.",
      },
      {
        type: "p",
        text: "Our free [contact card QR code generator](/qr-code-generator/vcard) has a LinkedIn field: type your username or paste your profile link and it's saved with the contact. There's no sign-up, no watermark, and the code never expires.",
      },
      {
        type: "table",
        head: ["", "LinkedIn Business Card", "Contact card (vCard) QR code"],
        rows: [
          ["Who can open it", "Works best for LinkedIn members", "Any phone camera, no account needed"],
          ["Phone and email", "No", "Yes"],
          ["Saves to phone contacts", "No, it stays in LinkedIn", "Yes, in one tap"],
          ["Needs internet", "Yes, to open LinkedIn", "No, the details are inside the code"],
          ["Updates when you change jobs", "Yes, it follows your profile", "No, make a new code"],
          ["For printed cards", "Built for screens and wallets", "Download SVG or PDF for print"],
          ["Cost", "Free", "Free"],
        ],
      },
      {
        type: "p",
        text: "Many people will want both: the LinkedIn card for quick swaps with other members at events, and a contact card QR code on paper business cards, badges and slides for everyone else.",
      },
      {
        type: "p",
        text: "If you'd like a card you can update after printing, a [digital business card](/digital-business-card) does both jobs: its page opens for anyone, its Save contact button adds your phone, email and LinkedIn to their address book, and you can change the details without reprinting the QR code.",
      },
      { type: "h2", id: "paper-card", text: "How to put LinkedIn on a paper business card" },
      {
        type: "ol",
        items: [
          "**Set a custom profile URL first.** In LinkedIn, open your profile and choose Edit public profile & URL, so your address is a short linkedin.com/in/yourname rather than your name and a string of numbers.",
          "**Write the short address in text,** without https:// or www, so people can type it if they don't scan.",
          "**Add one QR code.** Use a [LinkedIn QR code](/qr-code-generator/linkedin) if you only want people to find your profile, or a [contact card code](/qr-code-generator/vcard) with your LinkedIn link if you want them to save your phone and email too.",
          "**Size it for a card:** at least 2 to 2.5 cm (about 1 in) wide, with a blank margin around it. Our [business card QR code guide](/guides/qr-code-business-card) covers layout and printing.",
          "**Test a printed proof** on an iPhone and an Android phone before ordering the full box.",
        ],
      },
      {
        type: "tip",
        text: "One code per card is clearest. If you print two, label them, for example \"Save my contact\" and \"Connect on LinkedIn\", so people know which to scan.",
      },
    ],
    faq: [
      {
        q: "Does LinkedIn have a digital business card?",
        a: "Yes. The LinkedIn Business Card is made from your profile, has a QR code, and can be added to Apple Wallet or Google Wallet. It's free and rolling out to members in the LinkedIn mobile app, in English for now.",
      },
      {
        q: "How do I find my LinkedIn Business Card?",
        a: "In the LinkedIn mobile app, tap your profile photo, then the QR code at the top of your profile. If you don't see it, update the app, as it's still rolling out.",
      },
      {
        q: "Can I add my phone number to my LinkedIn Business Card?",
        a: "No. Its edit options cover the design, not contact details. To share your phone and email as well, use a contact card (vCard) QR code that includes your LinkedIn link.",
      },
      {
        q: "Can people without LinkedIn scan my LinkedIn Business Card?",
        a: "They can scan the code, but they may be asked to sign in to LinkedIn before seeing your details. A contact card QR code works for anyone, with no account.",
      },
      {
        q: "Is the LinkedIn Business Card free?",
        a: "Yes, for every member. Private notes about your connections, which LinkedIn launched at the same time, need a Premium subscription.",
      },
    ],
    relatedTools: ["vcard", "linkedin", "url"],
    sources: [
      { label: "Social Media Today: LinkedIn adds digital business cards", url: "https://www.socialmediatoday.com/news/linkedin-adds-digital-business-cards/833306/" },
      { label: "Digital Trends: how to make a LinkedIn Business Card", url: "https://www.digitaltrends.com/social-media/linkedin-now-lets-you-make-your-own-snazzy-business-card-heres-how-to-make-one/" },
      { label: "SocialDay: LinkedIn's free business card and Premium-only notes", url: "https://socialday.live/features/linkedin-ships-free-digital-business-card-with-wallet-integration-while-locking" },
      { label: "Wave Connect: LinkedIn Business Card vs digital business card apps", url: "https://wavecnct.com/blogs/linkedin-business-card-vs-digital-business-card" },
    ],
  },
  {
    slug: "how-to-make-a-digital-business-card",
    title: "How to make a digital business card (free, with QR)",
    h1: "How to make a digital business card that works on any phone",
    description:
      "Make a digital business card that opens on any phone, saves to contacts in one tap and prints on paper. What to include, the steps and free options compared.",
    category: "How-to",
    published: "2026-12-28",
    updated: "2026-12-28",
    readMinutes: 7,
    summary:
      "A digital business card is a small web page with your details that opens from a QR code or a link. The good ones open for anyone, save to contacts in one tap, and can be updated after you've printed the code.",
    body: [
      {
        type: "p",
        text: "A paper card ends up in a drawer. A digital business card ends up in the other person's phone, which is the whole point of handing one over. It's a page with your name, job, phone, email and links, opened by scanning a QR code or tapping a link, with a button that saves you as a contact. Here's what to put on one, how to make it for free, and how the main options compare.",
      },
      { type: "h2", id: "what-makes-a-good-one", text: "What a good digital business card does" },
      {
        type: "ul",
        items: [
          "**It opens for everyone.** No app, no account and no sign-in for the person scanning. If they hit a login screen, you've lost them.",
          "**It saves to contacts in one tap.** Reading your details is nice; having them in the phone's address book is what makes people call you later.",
          "**It can change after printing.** New job, new number, new website: the printed QR code should keep working and show the new details.",
          "**It works on paper too.** You'll still meet people at a stand or a meeting. The same card should print as a normal card with the QR code on the back.",
        ],
      },
      { type: "h2", id: "what-to-include", text: "What to put on it" },
      {
        type: "table",
        head: ["Field", "Tips"],
        rows: [
          ["Name and job title", "Your name as people will search for it in their contacts. Add the company if you have one."],
          ["Mobile number", "Always with the country code, such as +44 7700 900123, so it works when someone abroad saves it."],
          ["WhatsApp", "Only if you want messages there. It should be the same international number format."],
          ["Email", "A work address you check every day."],
          ["Website and LinkedIn", "Your own site first. LinkedIn is useful, but not everyone you meet uses it."],
          ["Short bio", "One or two lines: what you do and for whom. It reminds people where they met you."],
          ["Photo", "A clear head-and-shoulders photo or your logo. People remember faces better than names."],
          ["Address", "Only for a shop, office or studio people visit. Leave out your home address."],
        ],
      },
      { type: "h2", id: "steps", text: "How to make one for free with EndureQR" },
      {
        type: "ol",
        items: [
          "[Create a free account](/signup?next=%2Fdashboard%2Fcodes%2Fnew%3Ftype%3Dcard). The free plan includes one digital business card.",
          "Choose **New business card** and fill in your details. The preview beside the form shows the card page as people will see it.",
          "Add a photo and pick a card colour. Photos are resized automatically, so the page stays quick to open.",
          "Click **Create card**. You get a page link and a QR code that opens it. Every scan is counted.",
          "Turn the 3D preview to check the front and back, then download the print files if you want paper cards too.",
          "Scan the code with an iPhone and an Android phone, tap **Save contact** on each, and check the details look right in the address book.",
        ],
      },
      {
        type: "p",
        text: "When something changes, edit the card in your dashboard. The QR code stays the same, so printed cards, email signatures and slides that already carry it show the new details on the next scan. The [digital business card page](/digital-business-card) shows what the card looks like and what's included.",
      },
      { type: "h2", id: "print", text: "Printing it as a normal business card" },
      {
        type: "p",
        text: "Paper isn't dead, it just works better as a way in to the digital card. The download gives you the front with your details, the back with the QR code and \"Scan to save my contact\", and a two-page print PDF with 3 mm bleed for a print shop. You can pick the US size (3.5 × 2 in) or the UK and European size (85 × 55 mm). For QR code size and placement on a printed card, see our guide to [putting a QR code on a business card](/guides/qr-code-business-card).",
      },
      { type: "h2", id: "options", text: "Other ways to share your contact, compared" },
      {
        type: "table",
        head: ["Option", "Opens for anyone", "Edit after printing", "Good for"],
        rows: [
          ["Hosted card page (like EndureQR's)", "Yes, in any browser", "Yes", "Printed cards, signatures, events, sharing a link"],
          ["[vCard QR code](/qr-code-generator/vcard)", "Yes, no internet needed", "No, the details are in the code", "A card you'll never need to change"],
          ["NameDrop on iPhone", "Only between nearby iPhones or Apple Watches", "Uses your current contact card", "Meeting another iPhone user in person"],
          ["[LinkedIn Business Card](/blog/linkedin-business-card)", "LinkedIn members", "Yes, from your profile", "Networking with people already on LinkedIn"],
        ],
      },
      {
        type: "p",
        text: "NameDrop is built into the iPhone, but [Apple's guide](https://support.apple.com/en-gb/guide/iphone/iph1b6c664b7/ios) describes it as a way to share contact information \"with a nearby iPhone or Apple Watch\": you hold the two devices close together. It doesn't help with Android users, with people you meet at a distance, or with anything printed. A vCard QR code works offline and needs no account, but the details are fixed into the pattern, so a new phone number means new cards.",
      },
      { type: "h2", id: "on-iphone", text: "Making a digital business card on an iPhone" },
      {
        type: "p",
        text: "You don't need an app. Open the sign-up page in Safari, create the card on your phone and add a photo straight from your camera roll. To show it at a meeting, open your card's page and let the other person scan the QR code from the \"Show QR code\" section, or tap Share to send the link by message or AirDrop.",
      },
      { type: "h2", id: "privacy", text: "Privacy: what you're publishing" },
      {
        type: "p",
        text: "Anyone with your QR code or link can open the card, so only add details you're happy to hand to a stranger at a conference. EndureQR card pages are hidden from search engines, so your card doesn't turn up in Google results for your name. If you stop using it, pause the card from your dashboard, or delete it and the details are deleted with it.",
      },
      {
        type: "tip",
        text: "Use the same card link everywhere: your email signature, conference badge, slides and social profiles. One link means one place to update and one scan count.",
      },
    ],
    faq: [
      {
        q: "Can I make a digital business card for free?",
        a: "Yes. EndureQR's free plan includes one digital business card with its own page, a Save contact button, a QR code, scan counts and print files for the front and back.",
      },
      {
        q: "Do people need an app to open a digital business card?",
        a: "Not with a hosted card page. It opens in the phone's normal browser after a scan, and the Save contact button adds your details to their address book.",
      },
      {
        q: "Can I change my digital business card after printing the QR code?",
        a: "Yes, if the code points to a hosted card page. Edit the card in your dashboard and the same printed code shows the new details on the next scan. A vCard QR code can't be changed because the details are stored in the code itself.",
      },
      {
        q: "What size is a business card?",
        a: "In the US it's 3.5 by 2 inches (88.9 by 50.8 mm). In the UK and most of Europe it's 85 by 55 mm. Print shops usually want 3 mm of bleed on each side.",
      },
    ],
    relatedTools: ["vcard", "linkedin", "whatsapp"],
    sources: [
      { label: "Apple Support: use NameDrop on iPhone to share your contact info", url: "https://support.apple.com/en-gb/guide/iphone/iph1b6c664b7/ios" },
      { label: "IETF RFC 6350: vCard format specification", url: "https://www.rfc-editor.org/rfc/rfc6350" },
    ],
  },
  {
    slug: "qr-code-luggage-tag",
    title: "QR code luggage tag: what to put on it, and what not to",
    h1: "QR code luggage tags: what to put in the code, and how to make it last",
    description:
      "A QR code luggage tag lets whoever finds your bag reach you without showing your home address. What to put in the code, how to make it last and what to skip.",
    category: "How-to",
    published: "2026-12-28",
    updated: "2026-12-28",
    readMinutes: 6,
    summary:
      "Put a way to reach you in the code, not your life story: a WhatsApp link or phone number plus an email. Use a code you can change or switch off after the trip, print it large with high error correction, and keep your name and number on the tag in plain text too.",
    body: [
      {
        type: "p",
        text: "A luggage tag has one job: if your bag goes missing, whoever finds it should be able to reach you fast. A QR code makes that easier, because a finder can scan it and message you in seconds, and it lets you keep details like your home address off the outside of the bag. Here's what to put in the code, which kind of code to use, and how to make it survive baggage handling.",
      },
      { type: "h2", id: "official-advice", text: "What the official advice says" },
      {
        type: "p",
        text: "The US Department of Transportation's [baggage tips](https://www.transportation.gov/airconsumer/plane-talk-tips-avoiding-baggage-issues) say to \"put a tag on the outside of your baggage with your name, home address, and home and work phone numbers\", and add that most airlines offer \"privacy tags\" which \"conceal this information from passersby\". They also say to put the same information inside each bag, with an address and phone number where you can be reached at your destination.",
      },
      {
        type: "p",
        text: "A QR code works like a privacy tag: the details aren't readable at a glance, but anyone holding the bag can scan them. Keep your name and mobile number printed on the tag as well, though. Baggage staff may simply read the tag rather than scan it, and a scratched code shouldn't be your only way back.",
      },
      { type: "h2", id: "what-to-put-in-it", text: "What to put in the code" },
      {
        type: "table",
        head: ["Code content", "What the finder gets", "Verdict"],
        rows: [
          ["WhatsApp link with a message", "A chat with you, with \"I've found your bag\" already typed", "Best for travel: works over hotel or airport Wi-Fi and across borders"],
          ["Phone number", "A ready-to-dial call", "Good, but a call abroad may cost the finder money"],
          ["Email address", "A new email to you", "Good as a backup; slower to get a reply"],
          ["Contact card (vCard)", "Your name, number and email saved in one go", "Fine, but keep it short and leave out your address"],
          ["Home address", "Where you live, while you're away", "Leave it out"],
        ],
      },
      {
        type: "p",
        text: "WhatsApp's [click-to-chat links](https://faq.whatsapp.com/5913398998672934) can carry a pre-filled message: the format is wa.me/ followed by your full number in international format, then ?text= and the message. Our free [WhatsApp link generator](/whatsapp-link-generator) builds the link and the QR code for you. Write the number with its country code and without the leading zero, or the link won't open for anyone outside your country.",
      },
      { type: "h2", id: "static-or-dynamic", text: "Static or dynamic code?" },
      {
        type: "p",
        text: "A static code stores the details in the pattern itself. It never expires and needs no account, but you can't change it: a new phone number means a new tag. A dynamic code holds a short link instead, and you choose where that link goes. For luggage that has two real benefits:",
      },
      {
        type: "ul",
        items: [
          "**You can update it per trip.** Point it at your WhatsApp before you fly, then at a note with your hotel's phone number while you're there.",
          "**You can switch it off.** Between trips, pause the code so a stranger scanning your bag in a hotel lobby gets nothing useful. Turn it back on before the next flight.",
        ],
      },
      {
        type: "p",
        text: "EndureQR's free account includes one [dynamic QR code](/dynamic-qr-code-generator) with a scan count, so you also see if anyone has scanned the tag. Our guide to [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes) explains the difference in more detail.",
      },
      { type: "h2", id: "make-it-last", text: "Making the code survive baggage handling" },
      {
        type: "p",
        text: "Checked bags get dragged across belts, squashed in holds and rained on. In our [QR code damage test](/blog/qr-code-damage-test), a level H code still decoded with a 19% sticker over its middle, but every code failed when one of its three corner squares was covered, and scattered dirt broke codes at about 3% of the squares. So:",
      },
      {
        type: "ul",
        items: [
          "**Use error correction level H.** It's the most forgiving level for scuffs and scratches. Our [error correction guide](/guides/qr-code-error-correction) explains the trade-off.",
          "**Make it at least 2.5 cm (1 in) wide**, plus a blank margin. A finder scans from up close, but a bigger code tolerates more wear. Keep the content short so the squares stay large.",
          "**Print it dark on a light background** and put it under a clear plastic window or laminate it.",
          "**Keep the corner squares clear** of the tag's hole, strap and any printed design.",
          "**Use a tough tag.** Leather or hard plastic tags with a metal or cable loop last longer than paper ones. Remove old airline stickers that might cover the code.",
        ],
      },
      { type: "h2", id: "qr-vs-tracker", text: "QR code tag or Bluetooth tracker?" },
      {
        type: "p",
        text: "They solve different problems. A Bluetooth tracker shows roughly where your bag is. A QR code doesn't track anything; it helps the person who already has your bag contact you. Many travellers use both: a tracker inside the bag and a QR tag outside it.",
      },
      { type: "h2", id: "checklist", text: "Checklist before you travel" },
      {
        type: "ol",
        items: [
          "Code content: WhatsApp link with a short message, or your mobile number, plus an email. No home address.",
          "Dynamic code if you want to update it between trips or switch it off; static if you never want to touch it again.",
          "Error correction level H, at least 2.5 cm wide, dark on light, under plastic.",
          "Name and mobile number printed in plain text on the tag too.",
          "Full contact details and your destination address on a card inside the bag.",
          "Scanned once with an iPhone and once with an Android phone, after the tag is attached.",
        ],
      },
    ],
    faq: [
      {
        q: "Are QR code luggage tags safe?",
        a: "Yes, if the code holds only a way to reach you, such as a WhatsApp link or a mobile number, and not your home address. A dynamic code is safer still, because you can switch it off between trips.",
      },
      {
        q: "What should I put on a luggage tag?",
        a: "Your name and a mobile number with its country code, plus an email if there's space. Keep your home address on a card inside the bag rather than on the outside.",
      },
      {
        q: "Can I make a QR code luggage tag for free?",
        a: "Yes. Make a WhatsApp, phone or contact QR code with a free generator, download it, and print it onto a tag insert or sticker. EndureQR's free account also includes one dynamic code you can edit or pause later.",
      },
      {
        q: "How big should a QR code be on a luggage tag?",
        a: "At least 2.5 cm (1 inch) wide, plus a blank margin around it. Use error correction level H so scuffs and scratches don't stop it scanning.",
      },
    ],
    relatedTools: ["whatsapp", "phone", "vcard"],
    sources: [
      { label: "US Department of Transportation: tips on avoiding baggage problems", url: "https://www.transportation.gov/airconsumer/plane-talk-tips-avoiding-baggage-issues" },
      { label: "WhatsApp Help Center: how to use click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
      { label: "DENSO WAVE: error correction feature", url: "https://www.qrcode.com/en/about/error_correction.html" },
    ],
  },
];
