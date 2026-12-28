import type { Guide } from "@/content/guides";

export const GUIDES_USES: Guide[] = [
  // ── 1. Business card ────────────────────────────────────────────────
  {
    slug: "qr-code-business-card",
    title: "QR Code Business Card: How to Add One (Free vCard QR)",
    h1: "How to put a QR code on your business card",
    description:
      "Put a QR code on your business card with a vCard that saves your details or a link to a profile. Which fields to add, vCard 3.0, size and how to test it.",
    category: "Use cases",
    published: "2026-10-26",
    updated: "2026-11-02",
    readMinutes: 7,
    summary:
      "A QR code on a business card should save you into someone's phone in one scan. Here is how to choose between a vCard and a link, what to include and how to print it so it works.",
    body: [
      {
        type: "p",
        text: "To put a QR code on a business card, choose a vCard code, which saves your name, number and email straight to the phone's contacts with no internet (the free [vCard QR code generator](/qr-code-generator/vcard) makes one), or a link code that opens a profile page you can update later, such as a [LinkedIn QR code](/qr-code-generator/linkedin). Print it about 2.5 cm (1 in) wide on the back of an 85 x 55 mm or 3.5 x 2 in card, and test a printed proof on iPhone and Android.",
      },
      { type: "h2", id: "vcard-or-link", text: "vCard or a link to a profile page?" },
      {
        type: "p",
        text: "Both work well. They suit different people and different kinds of card.",
      },
      {
        type: "table",
        head: ["", "vCard QR code", "Link to a profile page"],
        rows: [
          ["What a scan does", "Offers to save a new contact", "Opens a web page"],
          ["Internet needed", "No", "Yes"],
          ["Change details after printing", "No, you reprint the cards", "Yes, edit the page"],
          ["What it can hold", "Contact fields only", "Anything a web page can show"],
          ["Pattern density", "Higher, and grows with each field", "Low with a short address"],
          ["Best for", "Networking and saving you to contacts", "Portfolios, changing roles, rich profiles"],
        ],
      },
      {
        type: "p",
        text: "A vCard is the better default for most people. The point of a business card is to end up in someone's contacts, and a vCard gets there in one step. Nobody has to hunt for a save button on a web page or type your number in by hand.",
      },
      {
        type: "p",
        text: "A link makes more sense when your details change often, or when the page does more to sell you than a contact entry could. A designer might link to a portfolio, a consultant to a booking page. If you take this route, put a clear save-contact option near the top of the page. A free [digital business card](/digital-business-card) gives you that page with a Save contact button, and you can edit it after the cards are printed. For a professional profile, the [LinkedIn QR code generator](/qr-code-generator/linkedin) makes a code that opens it directly.",
      },
      { type: "h2", id: "fields-to-include", text: "Which fields should a vCard QR code include?" },
      {
        type: "p",
        text: "Include only what someone needs to contact you again, and leave out the rest. Every field you add makes the code denser and the modules smaller.",
      },
      {
        type: "ul",
        items: [
          "**Name.** First name and surname, each in its own box, so the phone files you correctly.",
          "**Job title and company.** These help people remember where they met you and why.",
          "**Mobile number.** Write it in international format, such as +44 7700 900123, so it dials correctly from any country.",
          "**Email address.** One work address is enough.",
          "**Website.** A single short address. Your homepage or a profile page beats a long deep link.",
          "**Address.** Only if people visit you. A full postal address adds a lot of characters for little benefit.",
        ],
      },
      {
        type: "p",
        text: "Leave out photos, long notes and second or third phone numbers. A photo in particular can make the data far too large for a code that fits on a card. Social profiles are better reached through your website than squeezed into the vCard.",
      },
      {
        type: "p",
        text: "To see why this matters, compare sizes. A short web address produces a code around 29 modules wide. A vCard with name, title, company, mobile, email and website runs to roughly 200 characters, which needs a grid of around 57 modules. Printed at 2.5 cm, each of those modules is less than half a millimetre across.",
      },
      { type: "h2", id: "vcard-3-compatibility", text: "Which vCard version should you use?" },
      {
        type: "p",
        text: "Use vCard 3.0, the version phone scanners handle most consistently. A vCard is plain text with one field per line, and three versions are in common use: 2.1, 3.0 and 4.0. Version 3.0 is defined in [RFC 2426](https://www.rfc-editor.org/rfc/rfc2426). The iPhone camera, Android camera apps and most scanner apps read it.",
      },
      {
        type: "p",
        text: "[Version 4.0](https://www.rfc-editor.org/rfc/rfc6350) is newer, but support in phone scanners is less even, and it adds nothing a business card needs. The [vCard QR code generator](/qr-code-generator/vcard) on EndureQR writes vCard 3.0 for this reason.",
      },
      {
        type: "p",
        text: "A compact vCard 3.0 for a business card looks like this, one line at a time:",
      },
      {
        type: "ul",
        items: [
          "**BEGIN:VCARD** and **END:VCARD** mark the start and the end.",
          "**VERSION:3.0** tells the phone which format to expect.",
          "**N:Morgan;Alex** is the structured name, surname first, then first name.",
          "**FN:Alex Morgan** is the name as it should be displayed.",
          "**ORG:Example Studio** and **TITLE:Creative Director** add the company and role.",
          "**TEL;TYPE=CELL:+447700900123** is the mobile number.",
          "**EMAIL:alex@example.com** and **URL:https://example.com** add the email address and website.",
        ],
      },
      {
        type: "p",
        text: "A generator writes all of this for you. If you build the text by hand, two details cause most problems. The N field must hold the surname before the first name, or the phone saves you back to front. And accented letters or non-Latin scripts, while fine on recent phones, should be tested, because some older scanner apps mishandle them.",
      },
      { type: "h2", id: "size-and-placement", text: "How big should a QR code be on a business card?" },
      {
        type: "p",
        text: "About 2 to 3 cm (0.8 to 1.2 in) wide, depending on what the code holds. The standard UK and European business card is 85 x 55 mm. The common US size is 3.5 x 2 in, about 89 x 51 mm. Either way space is tight.",
      },
      {
        type: "ul",
        items: [
          "**Short link:** about 2 to 2.5 cm (0.8 to 1 in) wide is enough.",
          "**vCard:** about 2.5 to 3 cm (1 to 1.2 in) wide, because the grid is much finer.",
          "**Quiet zone:** keep a [clear, light margin of 4 modules](https://www.qrcode.com/en/howto/code.html) on every side, free of text and lines.",
          "**Safe area:** keep the code and its margin a few millimetres inside the trim line, so the cutting never clips it.",
        ],
      },
      {
        type: "p",
        text: "The back of the card is usually the best place. It leaves the front clean for your name and logo, and the code can sit at a generous size on its own. If it has to go on the front, put it in a corner opposite the logo, at the same size.",
      },
      { type: "h3", text: "Print quality and logos" },
      {
        type: "p",
        text: "Print quality matters as much as size. Use dark modules on white or very light stock, send your printer an SVG or PDF, and keep foil, embossing, spot gloss and heavy texture away from the code. Matte finishes scan more reliably than gloss. The [QR code size guide](/guides/qr-code-size-for-printing) explains the numbers behind these sizes.",
      },
      {
        type: "p",
        text: "A small logo in the centre is fine. Uploading one switches EndureQR codes to error correction level H, so the code still reads with the centre covered. On a dense vCard, though, every module counts, so keep the logo small or leave it out. Our guide to [error correction levels](/guides/qr-code-error-correction) explains the trade-off.",
      },
      { type: "h2", id: "test-on-iphone-and-android", text: "Test on iPhone and Android contacts" },
      {
        type: "p",
        text: "Test a printed proof, not the design on your screen. A code that scans from a monitor can fail at 2.5 cm on real card stock.",
      },
      {
        type: "ol",
        items: [
          "Scan with the camera on an iPhone. Tap the banner that appears to open a contact preview, then save it as a new contact.",
          "Scan with the camera on an Android phone, ideally two different brands. Depending on the camera app, you will see an option to add a contact or a card showing the details.",
          "Open the saved contact and check every field: name in the right order, job title, company, phone, email and website.",
          "Tap the phone number and the email address to check they start a call and a new message.",
          "Tap the website and check the page loads properly on a phone.",
          "Scan from the distance people hold a card, about 15 to 25 cm, in ordinary indoor light.",
        ],
      },
      {
        type: "p",
        text: "The wording on screen changes between phone software versions, so do not worry if the buttons look slightly different. What matters is that the contact saves with every field in the right place.",
      },
      {
        type: "tip",
        text: "Print one card at the final size on an office printer, or order a small proof run, before the full order. A mistake in a vCard is repeated on every card, and a wrong digit in a phone number is easy to miss on screen.",
      },
      { type: "h2", id: "add-a-call-to-action", text: "Tell people what the code does" },
      {
        type: "p",
        text: "A bare square on a card can look like decoration. Add a few words beside it, such as \"Scan to save my contact\" or \"Scan for my portfolio\", so people know what will happen. A frame with a short label does this neatly. Keep your name, number and email printed on the card as well. Some people prefer to type details by hand, and a card that relies only on a code fails the moment a phone will not scan. You can make a [business card QR code with your logo](/qr-code-with-logo) free, with no sign-up.",
      },
      {
        type: "p",
        text: "The [free QR code generator](/qr-code-generator) makes vCard and link codes with frames, colours and logos, and downloads PNG, SVG, JPEG or PDF with no sign-up and no watermark.",
      },
    ],
    faq: [
      {
        q: "Should I use a vCard or a LinkedIn link on my business card?",
        a: "Use a vCard if you want people to save you as a contact in one step. Use a LinkedIn or website link if your role changes often or the profile does more to sell you than a contact entry would.",
      },
      {
        q: "What size should a QR code be on a business card?",
        a: "About 2 to 2.5 cm wide for a short link and 2.5 to 3 cm for a full vCard, plus a clear margin of 4 modules on every side. Test a printed proof before ordering.",
      },
      {
        q: "Does a vCard QR code need the internet?",
        a: "No. The contact details are stored in the code itself, so the phone can save them offline. Only the website field needs a connection, and only when someone taps it.",
      },
      {
        q: "Can I update a vCard QR code after printing?",
        a: "No. The details are fixed in the printed pattern. If you expect them to change, link to a profile page you can edit instead.",
      },
      {
        q: "Why does my vCard save my name in the wrong order?",
        a: "The N field holds the surname first, then the first name. Check that each part of your name is in the correct box in the generator.",
      },
    ],
    relatedTools: ["vcard", "linkedin", "url"],
  },

  // ── 2. Error correction ─────────────────────────────────────────────
  {
    slug: "qr-code-error-correction",
    title: "QR code error correction levels: L, M, Q and H explained",
    h1: "QR code error correction: how the L, M, Q and H levels work",
    description:
      "QR codes have four error correction levels, L, M, Q and H, which recover about 7, 15, 25 and 30% of damage. Learn the density trade-off and which to use.",
    category: "Basics",
    published: "2026-10-26",
    updated: "2026-11-02",
    readMinutes: 6,
    summary:
      "Error correction is what lets a scratched, smudged or logo-covered QR code still scan. Choosing the right level is a balance between toughness and size.",
    body: [
      {
        type: "p",
        text: "QR codes have four error correction levels. **Level L** can restore about 7% of the data if the code is damaged, **M** about 15%, **Q** about 25% and **H** about 30%. Higher levels make a code more robust but add modules, so the pattern gets denser for the same content. M suits most printed codes, Q suits codes that face rough handling, and H is the right choice when a logo covers part of the code.",
      },
      { type: "h2", id: "how-error-correction-works", text: "How does QR code error correction work?" },
      {
        type: "p",
        text: "QR code error correction works by storing extra recovery data alongside your content, so a scanner can rebuild parts that are missing or misread. A QR code stores data as a sequence of [8-bit blocks called codewords](https://www.qrcode.com/en/about/error_correction.html). Alongside your data, it stores extra codewords calculated with Reed-Solomon coding, the same family of error correction used on CDs and DVDs. If some codewords are missing or misread, a scanner can work out the original from the ones that remain.",
      },
      {
        type: "p",
        text: "The level decides how many of these extra codewords the code carries. More recovery data means more codewords in total, and more codewords mean more modules in the grid. The level is recorded in the code's format information, next to the corner squares, so a scanner always knows which level it is reading. You only choose a level when you make a code, never when you scan one.",
      },
      { type: "h3", text: "What the percentages mean" },
      {
        type: "p",
        text: "Strictly, the percentages describe codewords, not area. In practice it is fair to think of them as the share of the code that can be dirty, scratched or covered and still scan. Two limits are worth knowing:",
      },
      {
        type: "ul",
        items: [
          "**The finder patterns are not protected.** The three large squares in the corners tell the scanner where the code is and which way up it sits. Cover or damage one and the code can fail at any level.",
          "**Where the damage falls matters.** A tear through the format information, or a dense patch of damage, can do more harm than the same amount of small specks spread across the code.",
        ],
      },
      { type: "h2", id: "the-four-levels", text: "The four levels compared" },
      {
        type: "table",
        head: ["Level", "Recovers about", "Density", "Typical use"],
        rows: [
          ["L (Low)", "7%", "Lowest", "Screens, large clean prints, very long content"],
          ["M (Medium)", "15%", "Moderate", "Most printed codes: flyers, menus, business cards"],
          ["Q (Quartile)", "25%", "Higher", "Outdoor signs, packaging, codes handled often"],
          ["H (High)", "30%", "Highest", "Codes with a logo, harsh conditions"],
        ],
      },
      {
        type: "p",
        text: "M is a common default in QR software, and for good reason. It survives everyday wear without making the code much denser than L.",
      },
      { type: "h2", id: "density-trade-off", text: "Does higher error correction make a QR code denser?" },
      {
        type: "p",
        text: "Yes. For the same content, a higher level means more modules, so the pattern gets denser. QR codes come in [40 versions](https://www.qrcode.com/en/about/version.html), each with a fixed grid, from 21 x 21 modules at version 1 to 177 x 177 at version 40. Raising the error correction level gives more of that grid to recovery data and less to your content, so the same content can need a larger version.",
      },
      {
        type: "p",
        text: "Here is what happens to a typical 50-character web address at each level:",
      },
      {
        type: "table",
        head: ["Level", "Version needed", "Grid size"],
        rows: [
          ["L", "3", "29 x 29 modules"],
          ["M", "4", "33 x 33 modules"],
          ["Q", "5", "37 x 37 modules"],
          ["H", "6", "41 x 41 modules"],
        ],
      },
      {
        type: "p",
        text: "Printed at the same 3 cm width, each module at level H is about 30% smaller than at level L. Smaller modules need sharper printing, a steadier hand and a closer scan. So higher error correction is not free. It buys resilience by spending print size.",
      },
      {
        type: "p",
        text: "The capacity limits show the same pattern at the extreme. The largest code, version 40, holds up to 2,953 bytes at level L but only 1,273 at level H. Real codes are nowhere near those limits, but the ratio holds at every size.",
      },
      {
        type: "p",
        text: "If a code needs to be small, the best fix is shorter content, not a lower level. The [print size guide](/guides/qr-code-size-for-printing) covers minimum sizes and scanning distance.",
      },
      { type: "h2", id: "when-to-choose-each-level", text: "Which error correction level should you use?" },
      {
        type: "p",
        text: "Use M for most print, Q for codes that take a beating, H whenever a logo covers part of the code, and L only for screens or very long content.",
      },
      { type: "h3", text: "Level L" },
      {
        type: "p",
        text: "Use L when the code is shown on a screen, printed large somewhere clean, or must hold a lot of data in a fixed space. A code on a slide or a web page rarely gets scratched. L leaves almost no margin for damage, so avoid it for anything handled, outdoors or printed small.",
      },
      { type: "h3", text: "Level M" },
      {
        type: "p",
        text: "Use M for most print: flyers, indoor posters, menus, business cards and labels. It copes with light smudges, small printing faults and a little glare.",
      },
      { type: "h3", text: "Level Q" },
      {
        type: "p",
        text: "Use Q when the code will take a beating: outdoor signs, shipping labels, product packaging, stickers on equipment, or anything likely to get wet, scuffed or partly covered. Accept a slightly larger print in return.",
      },
      { type: "h3", text: "Level H" },
      {
        type: "p",
        text: "Use H when part of the code will be covered on purpose, usually by a logo, or when conditions are harsh and the code can be printed large enough to absorb the extra density.",
      },
      { type: "h2", id: "logos-and-level-h", text: "Logos and why they need level H" },
      {
        type: "p",
        text: "A logo in the middle of a QR code hides real modules. The scanner treats them as damage and rebuilds the missing data from the error correction codewords. That is why logos work at all, and why they need the highest level. The free [QR code with a logo](/qr-code-with-logo) generator switches to level H as soon as you add one.",
      },
      {
        type: "p",
        text: "A logo also spends the recovery budget before the code has met any real-world wear. If the logo uses most of what level H can restore, there is little left for a scratch, a reflection or a slightly soft print. Follow a few rules:",
      },
      {
        type: "ul",
        items: [
          "Keep the logo to around 20 to 25% of the code's width at most, and smaller where you can.",
          "Place it in the centre, well away from the three corner squares.",
          "Give it a light border so its edge does not blur into the modules around it.",
          "Keep the content short, so the grid stays coarse even at level H.",
        ],
      },
      {
        type: "p",
        text: "On the [EndureQR generator](/qr-code-generator), uploading a logo switches error correction to H automatically, so a logo can never be paired with a low level by mistake. For more on logos, colour and contrast, read our [design best practices guide](/guides/qr-code-design-best-practices).",
      },
      { type: "h2", id: "setting-the-level", text: "Setting the level in practice" },
      {
        type: "p",
        text: "Many generators pick a level for you and never show it. The EndureQR generator has an Advanced panel where you can choose L, M, Q or H yourself when there is no logo. The same panel sets the quiet zone, the blank margin around the code, from 2 to 8 modules. The [standard recommends 4](https://www.qrcode.com/en/howto/code.html), which is the safe choice for print.",
      },
      {
        type: "ol",
        items: [
          "Start with M for a plain printed code.",
          "Move to Q if the code will live outdoors or be handled often.",
          "Use H whenever you add a logo. EndureQR does this for you.",
          "Drop to L only for screens, or when the content is long and the space is fixed.",
          "If the code becomes too dense at the level you need, shorten the content. A dynamic code holds only a short redirect link, which keeps the grid simple even at H. See [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes).",
        ],
      },
      {
        type: "tip",
        text: "If you are unsure, use M without a logo and H with one. Then print a proof at the final size and scan it with several phones. A test print tells you more than any rule of thumb.",
      },
    ],
    faq: [
      {
        q: "What is the best QR code error correction level?",
        a: "For most printed codes, M. Use Q for outdoor or heavily handled codes and H whenever a logo covers part of the code.",
      },
      {
        q: "Does higher error correction make a QR code easier to scan?",
        a: "Not by itself. It makes a code more tolerant of damage, but it also makes the modules smaller at the same print size, which can make a small code harder to read.",
      },
      {
        q: "Can I change the error correction level of a printed code?",
        a: "No. The level is part of the printed pattern. To change it, generate a new code and replace the old one.",
      },
      {
        q: "Why does adding a logo change the error correction level?",
        a: "A logo covers modules, which the scanner treats as damage. Level H restores the most data, so it gives the code the best chance of scanning with its centre covered.",
      },
      {
        q: "Does level H mean I can cover 30% of the code?",
        a: "Not safely. The figure refers to codewords, the corner squares are not protected at all, and some of the budget should be kept for wear and print faults.",
      },
    ],
    relatedTools: ["url", "text", "wifi"],
  },

  // ── 3. Google reviews ───────────────────────────────────────────────
  {
    slug: "qr-code-for-google-reviews",
    title: "Google Review QR Code: Get Your Link & Make a Free QR",
    h1: "How to get your Google review link and make a QR code",
    description:
      "Find your Google review link in your Business Profile and turn it into a free QR code. Where to place it, how to test it, and Google's review rules.",
    category: "Use cases",
    published: "2026-10-26",
    updated: "2026-11-23",
    readMinutes: 6,
    summary:
      "A review QR code takes customers straight to your Google review form. Here is how to get the link, where the code works best and which rules you must not break.",
    body: [
      {
        type: "p",
        text: "To make a QR code for Google reviews, open your Google Business Profile, find the option to ask for reviews and copy the review link it gives you. Paste that link into a URL QR code generator, download the code and print it where customers finish their visit, such as receipts, the counter or table tents. Scanning it opens your review form on Google, ready for the customer to rate and write.",
      },
      { type: "h2", id: "get-your-review-link", text: "Where do you find your Google review link?" },
      {
        type: "p",
        text: "You find it in your Google Business Profile, which gives each verified profile a short link that opens the review form directly. You need to be an owner or manager of the profile to see it.",
      },
      {
        type: "ol",
        items: [
          "Sign in to the Google account that manages your business.",
          "Search for your business name on Google, or open it in Google Maps, to bring up your profile and its management tools.",
          "Look for an option called something like **Ask for reviews**, **Get more reviews** or **Share review form**. Google changes this wording from time to time, but it usually sits near the reviews section.",
          "Copy the link it shows. It is a short web address made for sharing.",
          "Open the link on your phone to check it brings up the review form for the right business.",
        ],
      },
      {
        type: "p",
        text: "If you cannot find the option, check that the profile is verified and that you are signed in with the right account. [Google's Business Profile help pages](https://support.google.com/business/answer/3474122) describe the current steps.",
      },
      {
        type: "p",
        text: "Customers must be signed in to a Google account to post a review. Many Android users already are. Others will be asked to sign in first, which is normal and not a fault in your code.",
      },
      { type: "h2", id: "make-the-code", text: "Turn the review link into a QR code" },
      {
        type: "p",
        text: "A review link is an ordinary web address, so it needs a URL code.",
      },
      {
        type: "ol",
        items: [
          "Open the [URL QR code generator](/qr-code-generator/url) and paste your review link.",
          "Add a frame with a clear label, such as \"Review us on Google\" or \"How did we do?\".",
          "Add your logo and colours if you like, keeping the modules dark on a light background.",
          "Download SVG or PDF for a print shop, or a high resolution PNG for printing in house.",
          "Print one copy and scan it with an iPhone and an Android phone before printing more.",
        ],
      },
      {
        type: "p",
        text: "A static code is fine for this. Your review link should not change, and a static code never expires and has no scan limit. A dynamic code is worth considering if you want to count scans from each placement, or keep the option to point the code somewhere else later. Our guide on [how to track QR code scans](/guides/track-qr-code-scans) explains the options.",
      },
      { type: "h2", id: "test-like-a-customer", text: "Test it the way a customer would" },
      {
        type: "p",
        text: "Before you print in volume, test the whole journey, not just the scan.",
      },
      {
        type: "ol",
        items: [
          "Scan the printed code with a phone that is not signed in to your business account, so you see what a customer sees.",
          "Check the review form opens for the right business, especially if you manage more than one location.",
          "Try it on mobile data as well as on your own WiFi.",
          "Check that the label, the code and the page it opens all describe the same thing.",
        ],
      },
      {
        type: "p",
        text: "If you run several branches, give each one its own code made from that branch's review link. A single shared code sends every review to one profile. Recheck your codes every few months, too. Receipt layouts change, stickers fade, and it is worth confirming the link still opens the right form.",
      },
      { type: "h2", id: "where-to-place-it", text: "Where should you put a Google review QR code?" },
      {
        type: "p",
        text: "Put it where customers finish their visit, while the experience is fresh and they have a spare minute. That is usually at the end of the visit or soon after it. Our [printable review card template](/qr-code-templates) prints four cards per sheet for counters, receipts and bags.",
      },
      {
        type: "table",
        head: ["Placement", "Why it works", "Suggested code width"],
        rows: [
          ["Receipts", "Every customer gets one at the end of the visit", "2.5 to 3 cm"],
          ["Counter or till card", "Seen while paying or waiting", "4 to 5 cm"],
          ["Table tents", "Read while waiting for the bill", "4 to 5 cm"],
          ["Printed invoices", "Reach customers once a job is finished", "2.5 to 3 cm"],
          ["Packaging and thank-you cards", "Opened at home, with time to spare", "2.5 to 3 cm"],
          ["Door or window sticker", "Seen as customers leave", "10 cm or more"],
        ],
      },
      {
        type: "p",
        text: "Thermal receipt printers give lower contrast than office printers, and the paper fades over time. Print the code as large as the receipt layout allows, and test it on a real receipt, not on screen. The [print size guide](/guides/qr-code-size-for-printing) explains how scanning distance sets the minimum size.",
      },
      {
        type: "p",
        text: "On invoices sent by email, a clickable link works better than a code, because the customer is already on a device. Keep the code for the printed version. Cafés and restaurants can find more placement ideas on our page about [QR codes for restaurants](/industries/restaurants).",
      },
      { type: "h2", id: "google-review-rules", text: "What are Google's rules for asking for reviews?" },
      {
        type: "p",
        text: "Google does not allow incentives for reviews or review gating, and breaking its [review policies](https://support.google.com/contributionpolicy/answer/7400114) can cost you more than a few reviews. Those two rules matter most for any QR code campaign.",
      },
      { type: "h3", text: "Do not offer incentives" },
      {
        type: "p",
        text: "Google's policies prohibit offering anything in return for a review. That includes discounts, free items, prize draw entries, loyalty points and payment. It applies even if you ask for an honest review rather than a good one. A sign that says \"Leave a review, get 10% off\" breaks the rules.",
      },
      { type: "h3", text: "Do not gate or filter reviews" },
      {
        type: "p",
        text: "Review gating means sorting customers before you ask. A common example is a page that asks \"Did you enjoy your visit?\", sends happy customers to Google and sends unhappy ones to a private form. Google's policies prohibit selectively asking only satisfied customers for reviews. Give everyone the same link, the same way.",
      },
      {
        type: "p",
        text: "If you want private feedback as well, offer it alongside the Google link, to everyone, not as a filter in front of it. A few other things are also off limits:",
      },
      {
        type: "ul",
        items: [
          "Writing reviews of your own business, or asking staff, friends or family to.",
          "Posting a review on a customer's behalf, even if they ask you to.",
          "Buying reviews, or using a service that sells them.",
        ],
      },
      {
        type: "p",
        text: "Google can remove reviews and take action against a profile that breaks these rules. Consumer protection law in many countries also treats fake and misleading reviews seriously, as the [US Federal Trade Commission's rule on fake reviews](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials) shows. The safe approach is simple: ask every customer, in the same way, for an honest review.",
      },
      { type: "h2", id: "getting-more-reviews", text: "Getting more reviews the honest way" },
      {
        type: "ul",
        items: [
          "**Ask in person.** A short spoken request at the till, pointing to the code, works better than a sign on its own.",
          "**Ask everyone.** Train staff to ask every customer, not only regulars or people who seem pleased.",
          "**Keep it quick.** Tell people it takes a minute. Do not suggest a star rating or wording.",
          "**Reply to reviews.** Thank people for good reviews and answer criticism calmly and specifically. Future customers read the replies.",
          "**Keep codes in good shape.** Replace faded, torn or stained codes. A code that will not scan wastes the moment.",
        ],
      },
      {
        type: "tip",
        text: "Give the review code its own card or sticker, away from your menu or WiFi code. One code with one clear label means nobody scans the wrong thing, and staff can point to it without explaining.",
      },
      {
        type: "p",
        text: "You can make the code in a minute with the [free QR code generator](/qr-code-generator), with no sign-up and no watermark.",
      },
    ],
    faq: [
      {
        q: "How do I get a QR code for Google reviews?",
        a: "Copy the review link from your Google Business Profile, paste it into a URL QR code generator and download the code. Test it on a phone before printing.",
      },
      {
        q: "Can I offer a discount in exchange for a Google review?",
        a: "No. Google's policies prohibit offering incentives of any kind in exchange for reviews, including discounts, free items and prize draws.",
      },
      {
        q: "Can I send only happy customers to Google?",
        a: "No. Selectively asking satisfied customers for reviews, often called review gating, is prohibited by Google's policies. Ask every customer the same way.",
      },
      {
        q: "Do customers need a Google account to leave a review?",
        a: "Yes. Anyone can scan the code, but they must be signed in to a Google account to post a review.",
      },
      {
        q: "Will a Google review QR code expire?",
        a: "A static code never expires. It keeps working for as long as the review link stays valid, so scan it every few months to check.",
      },
    ],
    relatedTools: ["url", "location"],
  },

  // ── 4. Track scans ──────────────────────────────────────────────────
  {
    slug: "track-qr-code-scans",
    title: "How to track QR code scans: UTM links and analytics",
    h1: "How to track QR code scans",
    description:
      "Static QR codes cannot count scans. Track them with UTM tags and web analytics, or use dynamic codes that log time, city and device. Privacy tips included.",
    category: "Basics",
    published: "2026-10-26",
    updated: "2026-11-02",
    readMinutes: 6,
    summary:
      "Knowing whether a printed code gets scanned turns a guess into a decision. Here are the two ways to measure scans, what the numbers mean and what they cannot tell you.",
    body: [
      {
        type: "p",
        text: "To track QR code scans, you need something that records each scan, because a standard static code sends phones straight to the destination and nothing in between counts them. There are two practical options: add **UTM parameters** to the link so your web analytics can identify visits from the code, or use a **dynamic QR code**, which passes every scan through a redirect that logs the time, approximate location and device.",
      },
      { type: "h2", id: "why-static-codes-cannot-be-tracked", text: "Why can't a static QR code track scans?" },
      {
        type: "p",
        text: "Because nothing sits between the code and the destination to record the scan. A static QR code is data in a printed pattern. When a phone scans it, the phone reads the web address and opens it directly, and nobody is told the scan happened. The code has no memory and no connection.",
      },
      {
        type: "p",
        text: "That is also why static codes never expire and have no scan limit. The property that makes them durable makes them invisible to measurement. Anything you learn about a static code has to come from the place it sends people.",
      },
      {
        type: "p",
        text: "So there are two places to measure: at the destination, once the visitor arrives, or in the middle, with a redirect that sees every scan.",
      },
      { type: "h2", id: "utm-parameters", text: "Option 1: UTM parameters and web analytics" },
      {
        type: "p",
        text: "UTM parameters are tags added to the end of a web address. Analytics tools, including Google Analytics, read them and group visits under the source, medium and campaign you choose. A tagged link for a flyer might look like this: https://example.com/offer?utm_source=flyer&utm_medium=qr&utm_campaign=spring-sale",
      },
      {
        type: "p",
        text: "[Five parameters are standard](https://support.google.com/analytics/answer/10917952):",
      },
      {
        type: "ul",
        items: [
          "**utm_source**: where the visit came from, such as flyer, poster or packaging.",
          "**utm_medium**: the channel, such as qr or print.",
          "**utm_campaign**: the campaign name, such as spring-sale.",
          "**utm_content**: optional, to tell placements or versions apart, such as window or counter.",
          "**utm_term**: optional, and mainly used for paid search keywords.",
        ],
      },
      { type: "h3", text: "The limits of UTM tracking" },
      {
        type: "p",
        text: "This approach is free and works with a static code. It has real limits, though:",
      },
      {
        type: "ul",
        items: [
          "**It only works on your own website.** The destination must have your analytics installed. It cannot measure scans that lead to a social profile, an app store or a file hosted elsewhere.",
          "**It counts visits, not scans.** If a visitor declines analytics cookies, uses a blocker or leaves before the page loads, the visit may not be recorded.",
          "**It makes the code denser.** A longer link means more modules and smaller ones at the same size. Keep tags short. The [print size guide](/guides/qr-code-size-for-printing) explains why this matters.",
          "**It is fixed.** If you mistype a tag, every printed code carries the mistake.",
        ],
      },
      {
        type: "p",
        text: "Use lower case and keep naming consistent, because analytics tools treat Flyer and flyer as two different sources. Build the tagged link, open it in a browser to check it works, then paste it into the [URL QR code generator](/qr-code-generator/url).",
      },
      { type: "h2", id: "dynamic-qr-codes", text: "Option 2: dynamic QR codes with scan analytics" },
      {
        type: "p",
        text: "A dynamic QR code encodes a short link run by a QR service. Each scan reaches the service first, which records it and then forwards the phone to your destination. Because the measurement happens in the redirect, it counts scans whatever the destination is: your website, a menu PDF, a booking page or a social profile. A [dynamic QR code with scan analytics](/dynamic-qr-code-generator) counts scans for you, with no UTM setup.",
      },
      {
        type: "p",
        text: "Dynamic codes bring other benefits to a campaign. You can change the destination after printing, and the short link keeps the printed pattern simple. The trade-off is that the code depends on the provider keeping the redirect running, so check what happens to your codes if you stop paying. Our guide to [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes) covers the difference in detail.",
      },
      {
        type: "p",
        text: "EndureQR's paid plans include dynamic codes with scan analytics by device, city and time of day. If you cancel, the codes keep redirecting to the last destination you set, so printed material never goes dead. Pro is $3.99 a month or $29 a year, and Lifetime is $79 once. See [pricing](/pricing) for details.",
      },
      {
        type: "p",
        text: "You can also combine both methods. Point a dynamic code at a UTM-tagged address. The dynamic code counts every scan, the UTM tags show what visitors did on your site, and the printed pattern stays simple because it only holds the short link.",
      },
      { type: "h2", id: "what-scan-analytics-show", text: "What can QR code scan analytics tell you?" },
      {
        type: "p",
        text: "Scan analytics show how many scans a code gets, when, roughly where and on what kind of device, but not who scanned it.",
      },
      {
        type: "table",
        head: ["Data point", "Available?", "Where it comes from"],
        rows: [
          ["Number of scans", "Yes", "Each request to the redirect is logged"],
          ["Date and time", "Yes", "Recorded when the scan reaches the server"],
          ["Approximate city or region", "Yes, roughly", "Estimated from the connection's IP address"],
          ["Device type and operating system", "Yes", "Read from the browser's user agent"],
          ["Name, email or phone number", "No", "A phone does not send these when it scans"],
          ["Exact location", "No", "Not available from a scan alone"],
        ],
      },
      {
        type: "p",
        text: "Location is the figure people misread most often. It is based on the IP address of the phone's connection, and mobile networks often route traffic through a hub in another town. VPNs and privacy relay services move it further still. Treat city data as a pattern across many scans, not a fact about any one person.",
      },
      {
        type: "p",
        text: "Scan counts need context too. Your own test scans are counted. One person may scan twice. A unique scan figure, where a service offers one, is an estimate. And a scan is not a sale. It shows interest, not what happened next, which is where UTM tags and your web analytics fill the gap.",
      },
      {
        type: "p",
        text: "To compare placements, give each one its own code. A poster, a flyer and a receipt sharing one code produce one combined total. Separate codes, or separate utm_content values, show which placement earns its space.",
      },
      { type: "h2", id: "privacy-considerations", text: "Privacy considerations" },
      {
        type: "p",
        text: "Scan analytics does not reveal who someone is, but it can still involve personal data. IP addresses can count as personal data under laws such as the [UK and EU GDPR](https://www.legislation.gov.uk/eur/2016/679/introduction). Treat scan data with the same care as the rest of your analytics.",
      },
      {
        type: "ul",
        items: [
          "**Say what you collect.** Mention QR code analytics in your privacy notice if you use it.",
          "**Respect consent rules.** Analytics cookies on your own website usually need consent in the UK and EU, so UTM-based tracking depends on your cookie banner.",
          "**Do not try to identify people.** Combining scan data with other records to single out individuals goes beyond what visitors expect.",
          "**Collect what you will use.** Counts by day, city and device are enough for most campaigns.",
          "**Choose your provider with care.** Check where scan data is stored and how long it is kept.",
        ],
      },
      {
        type: "tip",
        text: "Before launch, scan each code yourself and check the result appears where you expect: in the dynamic code's dashboard, in your analytics under the right campaign, or both. Note how many test scans you made so you can discount them later.",
      },
      { type: "h2", id: "which-method-to-use", text: "Which method should you use?" },
      {
        type: "ul",
        items: [
          "**A static code with UTM tags** if the destination is your own website, the link will not change and visit numbers are enough. It costs nothing.",
          "**A dynamic code** if the destination is not your own site, if it might change, or if you want scan counts by time, city and device.",
          "**A dynamic code pointing to a UTM-tagged link** for campaigns where you want to follow the whole path from scan to sale.",
        ],
      },
    ],
    faq: [
      {
        q: "Can you track a static QR code?",
        a: "Not directly. Nothing records the scan, so the only option is to measure visits at the destination with UTM parameters and web analytics.",
      },
      {
        q: "Can a QR code show who scanned it?",
        a: "No. A scan does not send a name, email address or phone number. Analytics can show the time, approximate city, device and operating system, but not identity.",
      },
      {
        q: "How accurate is the location in QR code analytics?",
        a: "It is approximate. It comes from the IP address of the connection, which can point to a nearby town or a network hub rather than where the scan happened.",
      },
      {
        q: "Do UTM parameters make a QR code harder to scan?",
        a: "They make the link longer, so the code becomes denser. Keep the tags short, or use a dynamic code so the pattern only holds a short link.",
      },
      {
        q: "Do I need a paid plan to track QR code scans?",
        a: "Not if visit counts on your own website are enough, which UTM tags and free analytics can provide. To count every scan whatever the destination, you need a dynamic code, which is usually a paid feature.",
      },
    ],
    relatedTools: ["url", "instagram", "youtube"],
  },

  // ── 5. Events ───────────────────────────────────────────────────────
  {
    slug: "qr-code-for-events",
    title: "QR codes for events: tickets, agendas, WiFi and more",
    h1: "How to use QR codes at events, from invitations to feedback",
    description:
      "Use QR codes at events for agendas, venue WiFi, directions, calendar invites, badges and feedback forms, plus why dynamic codes suit changing schedules.",
    category: "Use cases",
    published: "2026-10-26",
    updated: "2026-11-02",
    readMinutes: 6,
    summary:
      "From the first invitation to the last feedback form, QR codes save attendees typing and save organisers reprinting. Here is which code to use at each stage.",
    body: [
      {
        type: "p",
        text: "Use QR codes at every stage of an event: on posters and invitations to open the event page or add the date to a calendar, at the venue for the agenda, WiFi and directions, and at the end for a feedback form. Tickets are different, because each attendee needs a unique code from a ticketing system. Use a dynamic code for anything that may change after printing.",
      },
      { type: "h2", id: "tickets-vs-information-codes", text: "What is the difference between ticket and information QR codes?" },
      {
        type: "p",
        text: "A ticket code is unique to each attendee and checked at the door, while an information code is the same for everyone. Event organisers use both, and they work in very different ways.",
      },
      {
        type: "ul",
        items: [
          "**Ticket codes** are unique to each attendee. A ticketing or registration system issues them, and staff scan them at the door against a guest list, so each one can only be used once. They belong on personal tickets and confirmation emails, never on a public poster.",
          "**Information codes** are the same for everyone. They point to the event page, the agenda, a venue map or a form. You make them once and print them anywhere.",
        ],
      },
      {
        type: "p",
        text: "A general QR code generator makes information codes. It cannot check entry or stop a screenshot being shared, so use proper ticketing software for admission. The rest of this guide is about information codes.",
      },
      { type: "h2", id: "before-the-event", text: "Before the event: posters, invitations and calendars" },
      {
        type: "p",
        text: "Promotional material has one job: get people from a printed page to a decision. Point the main code at the event page, where people can read the details and book.",
      },
      {
        type: "ul",
        items: [
          "**Posters and flyers.** Link to the event page. Size the code for the distance people walk past, at least one tenth of that distance in width.",
          "**Invitations.** Add an add-to-calendar code. The [event QR code generator](/qr-code-generator/event) creates a calendar event in the standard [VEVENT format](https://www.rfc-editor.org/rfc/rfc5545), with a title, start and end times, location and description. Scanning it lets a phone add the event straight to its calendar.",
          "**Save-the-date cards.** A calendar code works well here too, as long as the date, time and place are settled.",
        ],
      },
      {
        type: "p",
        text: "Test calendar codes on both iPhone and Android. Most recent phones recognise them, but on Android it depends on the camera or scanner app. Check the start time shows correctly, including on a phone set to a different time zone if guests are travelling. Print the date and time in text beside the code as well.",
      },
      { type: "h2", id: "at-the-venue", text: "At the venue: directions, agenda and WiFi" },
      { type: "h3", text: "Directions to the venue" },
      {
        type: "p",
        text: "A [location QR code](/qr-code-generator/location) stores map coordinates and [opens the phone's map app](https://developers.google.com/maps/documentation/urls/get-started) at that spot. Use it on tickets, joining instructions and car park signs. Drop the pin on the entrance people should use, not the middle of the building. Large venues, campuses and parks often have several gates, and the right pin saves a lot of walking.",
      },
      { type: "h3", text: "The agenda" },
      {
        type: "p",
        text: "Link one code to an agenda page that works well on a phone: session times, rooms, speakers and a simple map. Put it on entrance signs, badges, seat cards and the screen between sessions. A web page beats a PDF here, because it reads better on a small screen and you can update it without changing the address.",
      },
      { type: "h3", text: "Venue WiFi" },
      {
        type: "p",
        text: "A WiFi code lets attendees join without typing a password. The network name and password are stored in the code, so it is always static, and a new password means a new code. Use a separate guest network for the event, never the venue's main one. Our [WiFi QR code guide](/guides/wifi-qr-code) covers the format and security settings.",
      },
      {
        type: "p",
        text: "Codes on projected slides follow the same rules as print. Size them for the back row, not the front, and leave the slide up long enough for people to get their phones out.",
      },
      { type: "h2", id: "badges", text: "Should you put QR codes on name badges?" },
      {
        type: "p",
        text: "Yes, if attendees agree to share their details: badges are a natural home for networking codes. A code on an attendee's badge can open their contact card or professional profile, so a quick scan replaces swapping business cards.",
      },
      {
        type: "ul",
        items: [
          "**Use a vCard or a profile link.** A [vCard code](/qr-code-generator/vcard) saves contact details straight to the phone. A LinkedIn profile link keeps the code simpler and lets attendees control what they share.",
          "**Print on both sides.** Badges on lanyards flip round. A code on each side means one always faces out.",
          "**Keep it big enough.** Around 3 cm wide works for a badge scanned at arm's length. Keep the attendee's name the largest thing on the badge.",
          "**Ask first.** Only print personal contact details on a badge if the attendee has agreed to share them.",
          "**Separate entry codes.** If the badge also carries a ticket code for the doors, label each code clearly so people scan the right one.",
        ],
      },
      { type: "h2", id: "feedback-forms", text: "Feedback forms" },
      {
        type: "p",
        text: "Feedback is easiest to collect while people are still in the room. Put a code linking to a short form on the final slide, on seat cards, at the exit and in the follow-up email.",
      },
      {
        type: "ul",
        items: [
          "Keep the form short. A few questions answered on a phone beat a long survey nobody finishes.",
          "Make it work without signing in, unless you need to know who answered.",
          "Use a form per session if you want feedback on each speaker, with its own code on each room's signs.",
          "Give people time. Show the code before the final questions, not as the lights come up.",
        ],
      },
      { type: "h2", id: "dynamic-codes-for-changing-schedules", text: "What if the event schedule changes after printing?" },
      {
        type: "p",
        text: "Use a dynamic code, so you can point it at the new schedule without reprinting. Event plans change after the print deadline. Speakers drop out, rooms swap and sessions move. A static code that points at a specific PDF breaks the moment you upload a new file with a new name, and signs and badges printed weeks earlier then lead to the wrong agenda. With a dynamic code you can [update the agenda after printing](/dynamic-qr-code-generator) without new badges.",
      },
      {
        type: "p",
        text: "A dynamic code solves this. The printed code holds a short link, and you change where it points from your account. Before the event, it can open the booking page. On the day, the live agenda. Afterwards, the feedback form or session recordings. The same printed sign does all three jobs. For sign-ups and feedback, a free form works well: see [how to make a QR code for a Google Form](/guides/google-form-qr-code).",
      },
      {
        type: "p",
        text: "EndureQR's paid plans include dynamic codes you can edit after printing, with scan analytics by device, city and time of day that show which signs people actually used. Codes keep redirecting even if you cancel. See [pricing](/pricing), or read more about [QR codes for events](/industries/events).",
      },
      { type: "h2", id: "event-code-plan", text: "A simple code plan for your event" },
      {
        type: "p",
        text: "List every code before anything goes to print. A plan like this one keeps types, placements and update needs in one place:",
      },
      {
        type: "table",
        head: ["Code", "Type", "Where it goes", "Static or dynamic"],
        rows: [
          ["Event page", "URL", "Posters, flyers, social posts", "Dynamic if the page may move"],
          ["Add to calendar", "Event", "Invitations, save-the-dates", "Static, once details are fixed"],
          ["Directions", "Location", "Tickets, joining emails, car park", "Static"],
          ["Agenda", "URL", "Entrance signs, badges, slides", "Dynamic"],
          ["Venue WiFi", "WiFi", "Registration desk, tables", "Static"],
          ["Networking", "vCard or LinkedIn", "Name badges", "Static"],
          ["Feedback", "URL", "Final slide, seat cards, exit", "Dynamic"],
        ],
      },
      {
        type: "tip",
        text: "On the morning of the event, scan one of each code from the printed material itself, not from the design files. Printing, lamination and lighting can all change how a code behaves, and the morning is the last cheap moment to fix it.",
      },
    ],
    faq: [
      {
        q: "Can I use a free QR code generator for event tickets?",
        a: "Not for admission. Tickets need a unique code for each attendee and a system to check them at the door, which ticketing software provides. A free generator is ideal for information codes such as the agenda, WiFi and directions.",
      },
      {
        q: "How do I make a QR code that adds an event to a calendar?",
        a: "Use an event QR code with the title, start and end time, location and description. Phones that scan it offer to add the event to their calendar.",
      },
      {
        q: "What should an event QR code link to?",
        a: "Before the event, the event or booking page. At the venue, the agenda, WiFi and directions. Afterwards, a feedback form or recordings.",
      },
      {
        q: "What if the schedule changes after the signs are printed?",
        a: "With a dynamic code, point it at the new agenda and every printed code updates at once. With a static code, you need to reprint, unless it links to a page whose address never changes.",
      },
    ],
    relatedTools: ["event", "location", "wifi"],
  },
  // ── 6. QR code for a PDF ────────────────────────────────────────────
  {
    slug: "qr-code-for-pdf",
    title: "PDF to QR code: how to make a QR code for a PDF, free",
    h1: "PDF to QR code: how to make a QR code for a PDF",
    description:
      "To turn a PDF into a QR code, put the file online, copy a link anyone can open (PDF to link) and make it a QR code. Free steps for Google Drive or your site.",
    category: "Use cases",
    published: "2026-11-20",
    updated: "2026-11-23",
    readMinutes: 5,
    summary:
      "A QR code can't hold a PDF itself. It holds a link to the PDF, so the real work is putting the file somewhere that stays online and opens well on a phone.",
    body: [
      {
        type: "p",
        text: "To make a QR code for a PDF, upload the PDF somewhere anyone can open it, copy the file's link, and paste that link into a [URL QR code generator](/qr-code-generator/url). A QR code holds just under 3 KB of data at most, so the file never goes inside the code: the code opens a link, and the link opens the PDF. That makes where you host the file the most important decision.",
      },
      { type: "h2", id: "put-the-pdf-online", text: "Step 1: Turn the PDF into a link" },
      {
        type: "table",
        head: ["Where", "Good for", "Watch out for"],
        rows: [
          ["Your own website", "Menus, brochures and manuals you'll keep for years", "Keep the same file address when you update it"],
          ["Google Drive", "Quick sharing without a website", "Set access to \"Anyone with the link\"; it opens in Drive's viewer"],
          ["Dropbox or OneDrive", "Teams that already store files there", "Use a view link that doesn't need signing in"],
        ],
      },
      {
        type: "p",
        text: "Whichever you choose, open the link in a private browser window before you make the code. If it asks you to sign in or request access, everyone who scans will hit the same wall.",
      },
      { type: "h2", id: "copy-a-public-link", text: "Step 2: Copy a link that works for everyone" },
      {
        type: "p",
        text: "In Google Drive, the steps are (the same sharing steps work for a [Google Doc, Sheet or Slides file](/guides/qr-code-for-google-doc)):",
      },
      {
        type: "ol",
        items: [
          "Right-click the PDF and choose **Share**.",
          "Under **General access**, change **Restricted** to **Anyone with the link**, with the role set to **Viewer**.",
          "Click **Copy link**.",
          "Paste the link into a private browser window and check the PDF opens without signing in.",
        ],
      },
      {
        type: "p",
        text: "Dropbox and OneDrive work the same way: share the file, choose a link that anyone can view, and copy it.",
      },
      { type: "h2", id: "turn-the-link-into-a-qr-code", text: "Step 3: Turn the link into a QR code" },
      {
        type: "ol",
        items: [
          "Open the [URL QR code generator](/qr-code-generator/url) and paste the link.",
          "Add your logo and colours, and a frame with a clear call to action such as \"Scan for the brochure\".",
          "Scan the on-screen preview with your phone and check the PDF opens.",
          "Download SVG or PDF for print, or PNG for screens.",
        ],
      },
      {
        type: "p",
        text: "The generator is free, needs no sign-up and adds [no watermark](/qr-code-generator-no-watermark). The code it makes is static, so it never expires.",
      },
      { type: "h2", id: "updating-the-pdf", text: "Will the code still work if I update the PDF?" },
      {
        type: "p",
        text: "Only if the link stays the same. A static QR code stores the link itself, so if the new version of your PDF ends up at a new address, the printed code keeps opening the old file, or nothing at all if you deleted it. There are three ways to update the file without reprinting:",
      },
      {
        type: "ul",
        items: [
          "**On your own website,** upload the new file with exactly the same name and location, replacing the old one.",
          "**In Google Drive,** right-click the file, open **File information**, then **Manage versions**, and upload the new version. The link stays the same.",
          "**With a dynamic QR code,** point the code at whichever link is current and change it from your dashboard when the file moves. Your first [dynamic QR code](/dynamic-qr-code-generator) is free with an EndureQR account, and paid dynamic codes keep working even if you cancel.",
        ],
      },
      { type: "h2", id: "make-it-readable-on-a-phone", text: "Make the PDF easy to read on a phone" },
      {
        type: "p",
        text: "Most people will open your PDF on a phone, often on mobile data. A file designed for an A4 printer can be hard work on a small screen.",
      },
      {
        type: "ul",
        items: [
          "**Keep the file small.** Compress large photos so the PDF opens quickly; a few megabytes is plenty for most brochures and menus.",
          "**Use portrait pages and large text.** Tiny print and several columns force people to pinch and zoom.",
          "**Put the key information on page one.** Prices, opening times or the main instructions should not be on page six.",
          "**Give the file a clear name.** Some phones show the file name at the top of the viewer.",
          "**Consider a web page instead.** For things that change often, like a restaurant menu, a simple web page is easier to read and update. Our [restaurant menu guide](/guides/qr-code-for-restaurant-menu) compares the two.",
        ],
      },
      { type: "h2", id: "printing-the-code", text: "Printing the code" },
      {
        type: "p",
        text: "Print the code at least 2 cm (0.8 in) wide for something scanned up close, and larger for posters and signs; [QR code size for printing](/guides/qr-code-size-for-printing) has the distance rule. Use dark modules on a light background, leave a clear margin around the code, and tell people what they'll get, for example \"Scan for the full price list (PDF)\".",
      },
      {
        type: "tip",
        text: "Before a big print run, scan a test print with both an iPhone and an Android phone, on mobile data rather than WiFi, to see what customers will see.",
      },
    ],
    faq: [
      {
        q: "Can a QR code hold a PDF file directly?",
        a: "No. A QR code holds just under 3 KB of data at most, far too little for a PDF. It holds a link to the file instead.",
      },
      {
        q: "Is it free to make a QR code for a PDF?",
        a: "Yes. Host the file for free on Google Drive or your own website, then make the code with the free URL QR code generator, with no sign-up.",
      },
      {
        q: "Why does my PDF QR code ask people to sign in?",
        a: "The file's sharing setting is restricted. Change it to \"Anyone with the link\" with view access, then scan the code again.",
      },
      {
        q: "Can I change the PDF after printing the QR code?",
        a: "Yes, if the link stays the same: replace the file at the same address, or upload a new version in Google Drive. A dynamic QR code lets you point to a different link instead.",
      },
      {
        q: "Do PDF QR codes expire?",
        a: "A static code never expires, but it only works while the file stays online. Some services that host the PDF for you remove it when a trial or plan ends, so check before you print.",
      },
    ],
    relatedTools: ["url", "email"],
  },
  // ── 7. Text on a QR code ────────────────────────────────────────────
  {
    slug: "add-text-to-qr-code",
    title: "How to add text to a QR code (below, above or inside)",
    h1: "How to add text to a QR code without breaking it",
    description:
      "Add text below a QR code with a frame like \u201cScan for the menu\u201d, keep it out of the blank margin, and learn when text inside the code is safe. Free steps.",
    category: "Design",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 5,
    summary:
      "A line of text tells people why they should scan. Where you put it decides whether the code still works, so here's the safe way to do it, free.",
    body: [
      {
        type: "p",
        text: "To add text to a QR code, put it **below or above the code, outside the blank margin around it**, ideally in a frame. Text there never affects scanning. In the [free EndureQR generator](/qr-code-generator), open **Frame**, choose Label, Box or Pill, and type up to 28 characters, such as \u201cScan for the menu\u201d. The text is built into every download, PNG, SVG, JPEG or PDF, so it can't slip out of place in your layout.",
      },
      { type: "h2", id: "where-text-can-go", text: "Where can you put text on a QR code?" },
      {
        type: "table",
        head: ["Where", "Does it affect scanning?", "Best for"],
        rows: [
          ["Below or above the code, in a frame", "No", "A call to action, like \u201cScan to join our Wi-Fi\u201d"],
          ["Below the code, as plain text in your design", "No, if it stays outside the margin", "A short web address as a backup"],
          ["Inside the code, over the pattern", "Yes: it covers part of the code", "One short word or a logo, kept small"],
          ["In the blank margin around the code", "Yes: scanners need that margin empty", "Nothing. Keep it clear"],
        ],
      },
      {
        type: "p",
        text: "The blank margin is the **quiet zone**: a light border at least 4 modules wide on every side, which the [QR code standard](https://www.qrcode.com/en/howto/code.html) requires so scanners can find where the code starts. Text, lines or crop marks inside it are a common reason a well-made code fails. Frames solve this by adding space for the text outside the margin, so the code keeps its full border.",
      },
      { type: "h2", id: "add-text-free", text: "How to add text below a QR code for free" },
      {
        type: "ol",
        items: [
          "Open the [free QR code generator](/qr-code-generator) and choose what the code should open, such as a [website link](/qr-code-generator/url) or [Wi-Fi network](/qr-code-generator/wifi). No account is needed.",
          "Under **Frame**, choose **Label** for plain text under the code, or **Box** or **Pill** for a solid frame with the text reversed out in the background colour.",
          "Type your text in **Frame text**. It can be up to 28 characters, and the preview updates as you type.",
          "Pick colours, and add a logo if you like. The text uses the code's colours, so it always matches.",
          "Download as PNG, SVG, JPEG or a 300 dpi PDF. The frame and text are part of the same file, with [no watermark](/qr-code-generator-no-watermark).",
          "Scan a test print with an iPhone and an Android phone before printing the full run.",
        ],
      },
      {
        type: "tip",
        text: "If your layout already has a caption, you can skip the frame and type the text in your design tool instead. Leave a gap below the code at least as wide as its blank margin, and keep the text the same dark colour as the code.",
      },
      { type: "h2", id: "what-to-write", text: "What should the text say?" },
      {
        type: "p",
        text: "Say what happens when people scan, in a few words. \u201cScan me\u201d works, but it doesn't say why. Text that names the result tells people what they'll get, and it reassures anyone wary of scanning an unknown code.",
      },
      {
        type: "ul",
        items: [
          "**Restaurants:** \u201cScan for the menu\u201d or \u201cScan to order\u201d. See [QR code menus](/guides/qr-code-for-restaurant-menu).",
          "**Cafés and rentals:** \u201cScan to join our Wi-Fi\u201d. See the [Wi-Fi QR code guide](/guides/wifi-qr-code).",
          "**Shops and services:** \u201cScan to leave a review\u201d. See [QR codes for Google reviews](/guides/qr-code-for-google-reviews).",
          "**Events:** \u201cScan for tickets\u201d or \u201cScan to RSVP\u201d. See [RSVP QR codes](/guides/rsvp-qr-code) for wording and [wedding QR codes](/guides/wedding-qr-codes) for photo sharing.",
          "**Business cards:** \u201cScan to save my number\u201d. See [QR codes on business cards](/guides/qr-code-business-card).",
        ],
      },
      {
        type: "p",
        text: "On printed material, it also helps to add the web address in small text nearby, like example.com/menu. People whose camera won't scan, or who are reading a photo of your poster, can still get there.",
      },
      { type: "h2", id: "text-inside-the-code", text: "Can you put text inside a QR code?" },
      {
        type: "p",
        text: "Yes, but only a little, and it works the same way as a logo. Text over the pattern hides some modules, and the code relies on **error correction** to fill them back in. At [level H](https://www.qrcode.com/en/about/error_correction.html), a code can recover about 30% of its data, which is why generators switch to H when you add a logo.",
      },
      {
        type: "ul",
        items: [
          "**Save the word as an image** (PNG or SVG with a light background) and upload it as the logo. EndureQR then uses level H automatically.",
          "**Keep it small.** One short word or a monogram is fine. The logo size slider goes from 15% to 35% of the code's width; stay near the middle of that range for text.",
          "**Never cover the three corner squares.** Scanners use them to find and line up the code.",
          "**Test on several phones.** If any phone struggles, make the text smaller or move it below the code instead.",
        ],
      },
      { type: "h2", id: "text-vs-text-qr-code", text: "Adding text to a code vs a text QR code" },
      {
        type: "p",
        text: "These are different things. Adding text puts printed words **next to** the code for people to read. A **text QR code** stores a message **inside** the code, which appears on the phone when someone scans it, with no internet needed. To make one of those, use the [text QR code generator](/qr-code-generator/text). It suits short notes, serial numbers or instructions, up to a few hundred characters.",
      },
    ],
    faq: [
      {
        q: "Does adding text to a QR code stop it from scanning?",
        a: "Not if the text sits below or above the code, outside its blank margin. Text in the margin or over the pattern can stop it scanning, so keep it in a frame or with a clear gap.",
      },
      {
        q: "How do I put text under a QR code for free?",
        a: "In the free EndureQR generator, open Frame, choose Label, Box or Pill, and type up to 28 characters. The text is part of the PNG, SVG, JPEG or PDF you download, with no sign-up or watermark.",
      },
      {
        q: "What is the best text to put on a QR code?",
        a: "A short phrase that says what happens when people scan, like \u201cScan for the menu\u201d or \u201cScan to join our Wi-Fi\u201d. Adding the web address nearby helps people who can't scan.",
      },
      {
        q: "Can I change the text after printing?",
        a: "No. The printed words are fixed, like the rest of the print. With a dynamic QR code you can change where the code points, so the text can name a purpose, like \u201cToday's specials\u201d, while the page behind it changes.",
      },
    ],
    relatedTools: ["url", "wifi", "text"],
  },
  // ── 8. Google Form ──────────────────────────────────────────────────
  {
    slug: "google-form-qr-code",
    title: "How to make a QR code for a Google Form (free)",
    h1: "How to make a QR code for a Google Form",
    description:
      "Make a Google Form QR code in a minute: copy the short responder link, paste it into a free QR generator, test it, plus the settings that block people.",
    category: "Use cases",
    published: "2026-11-23",
    updated: "2026-12-09",
    readMinutes: 5,
    summary:
      "A QR code is the quickest way to get people from a poster, a slide or a classroom wall into your form. Here's how to make one, and the form settings to check so nobody hits a sign-in wall.",
    body: [
      {
        type: "p",
        text: "To make a QR code for a Google Form, publish the form, click **Published**, then **Copy responder link**, tick **Shorten URL** and copy the forms.gle link. Paste it into a free [URL QR code generator](/qr-code-generator/url), download the code and scan it with your phone before you print. The whole thing takes about a minute, and a static code made this way never expires.",
      },
      { type: "h2", id: "copy-the-form-link", text: "Step 1: Copy your form's link" },
      {
        type: "ol",
        items: [
          "Open the form in Google Forms and click **Publish** in the top-right corner. Under **Manage**, then **General access**, let anyone with the link respond.",
          "Once it's live, click **Published**, then **Copy responder link**.",
          "Tick **Shorten URL**. The link changes to a short forms.gle address, which makes a simpler, easier-to-scan QR code.",
          "Click **Copy**.",
        ],
      },
      {
        type: "tip",
        text: "Use **Copy responder link**, not your browser's address bar. The address bar shows the editing link, which only works for people you've shared the form with as editors.",
      },
      { type: "h2", id: "check-settings", text: "Step 2: Check the settings that block people" },
      {
        type: "p",
        text: "Most \"the QR code doesn't work\" complaints about forms are really settings problems. Open the form's **Settings** and **Responses** tabs and check these before you print:",
      },
      {
        type: "ul",
        items: [
          "**Limit to 1 response** makes everyone sign in to a Google account. Turn it off if people without one need to answer.",
          "**Restrict to users in your organisation** (work and school accounts) blocks everyone outside it.",
          "**Collect email addresses** set to verified also asks people to sign in.",
          "**Accepting responses** must be switched on in the Responses tab, or scanners see a \"no longer accepting responses\" page.",
        ],
      },
      { type: "h2", id: "make-the-code", text: "Step 3: Turn the link into a QR code" },
      {
        type: "ol",
        items: [
          "Open the free [QR code generator](/qr-code-generator/url) and paste the forms.gle link.",
          "Add your logo or colours if you like, and a frame with text such as \"Scan to sign up\". See [how to add text to a QR code](/guides/add-text-to-qr-code).",
          "Download SVG or PDF for print, or PNG for slides and screens. There's no sign-up and no watermark.",
          "Scan the code with your phone, in a private browser window if you can, to see exactly what respondents will see.",
        ],
      },
      {
        type: "p",
        text: "Check what your code really contains. Some free generators put their own short link in the code instead of your form's link, and that short link can stop working when a trial ends. When [we tested 20 free QR code generators](/guides/free-qr-code-generators-tested), 3 did this, and 11 asked for an account or email first. Drop your downloaded code into the [QR code scanner](/qr-code-scanner): it should show forms.gle or docs.google.com, not another company's address.",
      },
      {
        type: "p",
        text: "**What size to print it:** at least 2.5 cm (1 in) wide on a handout or worksheet, and about a tenth of the scanning distance on a poster, so 20 cm for a poster read from 2 metres away. The [QR code size calculator](/qr-code-size-calculator) works it out for any distance.",
      },
      { type: "h2", id: "prefilled-links", text: "Pre-fill answers for each poster or table" },
      {
        type: "p",
        text: "Google Forms can build a link with some answers already filled in. Open the form, click the three-dot menu, choose **Pre-fill form**, answer the questions you want to preset (a room number, a class or an event name) and click **Get link**. Make a separate QR code from each pre-filled link, so you know which poster or table every response came from, without asking people to type it.",
      },
      { type: "h2", id: "static-or-dynamic", text: "Static or dynamic code for a Google Form?" },
      {
        type: "p",
        text: "A static code is fine for one form that stays open. The forms.gle link keeps working as long as the form exists, and a static code never expires. Use a [dynamic QR code](/dynamic-qr-code-generator) if you'll replace the form later, such as a new sign-up sheet each term, or if you want to count scans per poster. You can then point the printed code at the new form instead of reprinting.",
      },
      { type: "h2", id: "add-on-or-generator", text: "A Google Forms add-on or a QR code generator?" },
      {
        type: "p",
        text: "The Google Workspace Marketplace has add-ons that put a QR code button inside Forms. They save a copy and paste, but an add-on asks for permission to access your Google account's forms, and its design and download options are whatever the add-on offers. A generator only needs the form's link, never your account, and gives you print-quality SVG or PDF files with your own colours and logo. For one or two forms, copying the link takes less time than installing an add-on.",
      },
      { type: "h2", id: "ideas", text: "Ways people use Google Form QR codes" },
      {
        type: "ul",
        items: [
          "**Event registration and check-in** at the door or on the invitation.",
          "**Feedback forms** on tables, receipts and the last slide of a talk.",
          "**Classroom quizzes, exit tickets and sign-up sheets** on the board or a worksheet.",
          "**Volunteer and waitlist sign-ups** on posters and flyers.",
          "**RSVPs** for parties and weddings. See [how to make an RSVP QR code](/guides/rsvp-qr-code).",
        ],
      },
    ],
    faq: [
      {
        q: "Does Google Forms have a QR code option?",
        a: "Not inside Forms itself. Copy the form's responder link and paste it into a QR code generator. In Chrome you can also open the form and use Share, then Create QR code, but that code has no logo or vector download.",
      },
      {
        q: "Why does my Google Form QR code ask people to sign in?",
        a: "The form is set to limit people to one response, restricted to your organisation, or set to collect verified email addresses. Each of those needs a Google sign-in. Change the setting and the same QR code will work without one.",
      },
      {
        q: "Will my Google Form QR code expire?",
        a: "A static code never expires. It keeps working while the form exists and is accepting responses. If you delete the form or stop accepting responses, scanners see an error or a closed message.",
      },
      {
        q: "Can I change the form after printing the QR code?",
        a: "Yes, edit the same form freely and the code still opens it. To switch to a completely different form, use a dynamic QR code, which you can point at the new link.",
      },
    ],
    relatedTools: ["url", "text", "event"],
  },
  // ── 9. Weddings ─────────────────────────────────────────────────────
  {
    slug: "wedding-qr-codes",
    title: "Wedding QR codes: RSVP, photos and schedule, free",
    h1: "Wedding QR codes for RSVPs, photos and the big day",
    description:
      "Use QR codes on wedding invitations and signs: RSVP, a shared photo album, the schedule, WiFi and the registry. Free to make, with printing tips.",
    category: "Use cases",
    published: "2026-11-23",
    updated: "2026-12-09",
    readMinutes: 6,
    summary:
      "A small QR code on the invitation can handle RSVPs, and one on the tables can collect every guest's photos. Here's what to link, how to set each one up for free, and how to print them so they scan.",
    body: [
      {
        type: "p",
        text: "Wedding QR codes link guests to something online: an RSVP form, a shared photo album, the day's schedule, the venue WiFi or your registry. Make each one by copying the link (or WiFi details) into a free [QR code generator](/qr-code-generator), then print it on the invitation, table cards or a welcome sign. Keep each code at least 2 cm wide, test it on a few phones, and add a line of text so guests know what it does.",
      },
      { type: "h2", id: "rsvp-qr-code", text: "How to make an RSVP QR code" },
      {
        type: "ol",
        items: [
          "Create your RSVP form. A free [Google Form](/guides/google-form-qr-code) works well; many wedding website builders also have an RSVP page.",
          "Copy the form's share link, not the editing link.",
          "Paste it into the [URL QR code generator](/qr-code-generator/url) and add a frame with text such as \"Scan to RSVP\".",
          "Print it on the invitation or the RSVP card, with the RSVP date and the web address underneath for guests who prefer to type.",
        ],
      },
      {
        type: "tip",
        text: "Check the form doesn't require a Google sign-in. Many guests, especially older relatives, won't have or want to use an account. In Google Forms, turn off \"Limit to 1 response\".",
      },
      {
        type: "p",
        text: "Our [RSVP QR code guide](/guides/rsvp-qr-code) covers what to ask, wording for the card, closing the form on your deadline and a personal code for each household.",
      },
      { type: "h2", id: "photo-sharing", text: "A QR code for sharing wedding photos" },
      {
        type: "p",
        text: "Put a QR code on each table that opens a shared album, and guests can add their photos from the day in one place. Create an album in Google Photos or iCloud Photos, turn on sharing and copy its link, then turn that link into a QR code. Viewing a shared album usually works in any browser; adding photos often needs the matching account, so say on the card how guests can send photos if they can't upload.",
      },
      { type: "h2", id: "other-ideas", text: "More ways to use QR codes at a wedding" },
      {
        type: "ul",
        items: [
          "**Wedding website or schedule:** directions, timings, dress code and accommodation on the invitation.",
          "**Venue WiFi:** a [WiFi QR code](/qr-code-generator/wifi) on a table sign lets guests join without typing a password.",
          "**Registry or gift list:** a code on the information card instead of a long web address.",
          "**Map to the venue:** a [location QR code](/qr-code-generator/location) that opens directions.",
          "**Song requests:** a code that opens a shared playlist or a short request form. [Spotify playlist QR codes](/guides/spotify-playlist-qr-code) covers the playlist settings that keep it working.",
          "**Order of service or menu:** a code for the full text, which saves printing long pages.",
        ],
      },
      { type: "h2", id: "one-code-two-jobs", text: "One printed code, two jobs" },
      {
        type: "p",
        text: "A [dynamic QR code](/dynamic-qr-code-generator) can be changed after printing. Print one code on the invitation that opens the RSVP form until the deadline, then switch it to the photo album after the wedding, so guests who keep the invitation can still find the pictures. EndureQR's dynamic codes keep redirecting even if you cancel the plan later, which matters for something people keep for years.",
      },
      { type: "h2", id: "printing", text: "Printing wedding QR codes so they scan" },
      {
        type: "ul",
        items: [
          "**Size:** at least 2 cm (0.8 in) wide on invitations, and about 5 cm on table cards read from a chair. Our [QR code size guide](/guides/qr-code-size-for-printing) has the details.",
          "**Contrast:** dark ink on a light card. Gold foil, pale blush or white-on-kraft codes often fail; test a proof first.",
          "**Finish:** avoid glossy foil over the code, which reflects phone lights.",
          "**Margin:** keep a clear border around the code, free of flourishes and lettering.",
          "**Test:** scan the printed proof with an iPhone and an Android phone before ordering the full run.",
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a QR code for wedding RSVPs?",
        a: "Create an RSVP form (a free Google Form works), copy its share link, paste it into a free QR code generator and print the code on the invitation with the RSVP date. Test it on a phone first.",
      },
      {
        q: "Can guests upload wedding photos with a QR code?",
        a: "Yes. Make a shared album in Google Photos or iCloud, copy its link and turn it into a QR code for the tables. Adding photos may need the matching account, so offer another way to send them too.",
      },
      {
        q: "How big should a QR code be on a wedding invitation?",
        a: "At least 2 cm (0.8 in) wide, with a clear margin around it, in dark ink on a light background. Print a proof and scan it before ordering.",
      },
      {
        q: "Will a wedding QR code still work years later?",
        a: "A static code never expires, as long as the page it opens stays online. Dynamic codes depend on the service; EndureQR's keep redirecting even if you cancel.",
      },
    ],
    relatedTools: ["url", "wifi", "location"],
  },
  // ── 10. Google Docs, Sheets and Drive ───────────────────────────────
  {
    slug: "qr-code-for-google-doc",
    title: "QR code for a Google Doc, Sheet or Drive file (free)",
    h1: "How to make a QR code for a Google Doc, Sheet or Drive file",
    description:
      "Make a QR code for a Google Doc, Sheet, Slides or Drive file: set sharing to anyone with the link, copy it and make the code. Fix 'request access' errors.",
    category: "Use cases",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 6,
    summary:
      "A QR code can open any Google Doc, Sheet, Slides deck or Drive file. The code is the easy part; the sharing setting decides whether people see your file or a \"You need access\" page. Here's how to get both right.",
    body: [
      {
        type: "p",
        text: "To make a QR code for a Google Doc, open the document, click **Share**, set **General access** to **Anyone with the link** with the role **Viewer**, and click **Copy link**. Paste that link into a free [URL QR code generator](/qr-code-generator/url), download the code and scan it on a phone that isn't signed in to your Google account. The same steps work for Sheets, Slides, Forms and any file or folder in Google Drive.",
      },
      { type: "h2", id: "share-settings", text: "Step 1: Set the sharing so anyone can open it" },
      {
        type: "ol",
        items: [
          "Open the file in Google Docs, Sheets or Slides, or right-click it in Google Drive and choose **Share**.",
          "Under **General access**, change **Restricted** to **Anyone with the link**.",
          "Set the role on the right to **Viewer**, unless you really want strangers to edit or comment.",
          "Click **Copy link**, then **Done**.",
        ],
      },
      {
        type: "tip",
        text: "If people see \"You need access\" or a request-access page after scanning, the file is still set to Restricted. Changing the sharing setting fixes it straight away; the printed code doesn't change.",
      },
      { type: "h2", id: "make-the-code", text: "Step 2: Make the QR code" },
      {
        type: "ol",
        items: [
          "Open the free [QR code generator](/qr-code-generator/url) and paste the link.",
          "Add a frame with text such as \"Scan for the timetable\" or \"Scan for the price list\", so people know what they'll get. See [how to add text to a QR code](/guides/add-text-to-qr-code).",
          "Download SVG or PDF for print, or PNG for slides and screens.",
          "Scan it with a phone in a private browser window, or one that's signed out of Google, to see what everyone else will see.",
        ],
      },
      { type: "h2", id: "link-tricks", text: "Open the file the way you want" },
      {
        type: "p",
        text: "Google Docs, Sheets and Slides links end in **/edit** followed by extra text. Change that ending before you make the code to control what people get:",
      },
      {
        type: "table",
        head: ["Change the end of the link to", "What people get", "Good for"],
        rows: [
          ["/preview", "A clean read-only view, without the editing toolbar", "Menus, timetables, notices"],
          ["/copy", "A prompt to make their own copy (they need a Google account)", "Templates, worksheets, planners"],
          ["/export?format=pdf (Docs and Sheets)", "A PDF download of the current version", "Handouts people want to keep"],
          ["/present (Slides)", "The deck opens straight into full-screen presentation mode", "Talks, kiosks, screens"],
        ],
      },
      {
        type: "p",
        text: "Test each changed link in a browser before making the code. Everything after **/edit**, such as ?usp=sharing, can be removed; that also makes the link shorter and the code simpler to scan.",
      },
      { type: "h2", id: "publish-to-web", text: "Sharing a Doc publicly without a Google sign-in" },
      {
        type: "p",
        text: "Some phones open Google links in the Docs or Sheets app and ask people to sign in. For a public notice, a menu or a price list, **Publish to the web** avoids that: in Docs, Sheets or Slides, open **File**, then **Share**, then **Publish to web**, and click **Publish**. You get a separate link to a plain web page that anyone can open, which updates when you edit the file. Use that link for the QR code.",
      },
      { type: "h2", id: "work-and-school-accounts", text: "Work and school accounts" },
      {
        type: "p",
        text: "If your Google account belongs to a company or school, the administrator may only allow sharing inside the organisation. In that case \"Anyone with the link\" won't appear, and the code will only work for colleagues or students who are signed in. Ask your administrator, or move the file to a personal account if it's meant for the public.",
      },
      { type: "h2", id: "static-or-dynamic", text: "Will the code keep working?" },
      {
        type: "p",
        text: "A Google Docs link never changes while the file exists, even as you edit it, so a free static code keeps working. It stops if you delete the file, move it out of a shared drive you don't own, or set sharing back to Restricted. If you'll replace the file with a new one each term or season, use a [dynamic QR code](/dynamic-qr-code-generator) and point the printed code at the new file. For PDFs, see [how to make a QR code for a PDF](/guides/qr-code-for-pdf); for sign-up forms, see [Google Form QR codes](/guides/google-form-qr-code).",
      },
    ],
    faq: [
      {
        q: "Why does my Google Doc QR code say I need access?",
        a: "The file's General access is still Restricted. Open Share, change it to Anyone with the link with the Viewer role, and the same QR code will open the file.",
      },
      {
        q: "Can I make a QR code for a Google Drive folder?",
        a: "Yes. Share the folder with Anyone with the link, copy its link and turn it into a QR code. People see the list of files and can open or download them.",
      },
      {
        q: "Do people need a Google account to open it?",
        a: "Not to view a file shared with Anyone with the link. Some phones open the Docs or Sheets app and ask to sign in; using Publish to web, or the /preview link, gives a plain page instead.",
      },
      {
        q: "Will the QR code update when I edit the Doc?",
        a: "Yes. The link points to the live document, so people always see the latest version without a new code.",
      },
      {
        q: "Can I stop people editing my file from the QR code?",
        a: "Yes. Set the sharing role to Viewer. Anyone who scans can read the file but not change it.",
      },
    ],
    relatedTools: ["url", "text", "event"],
  },

  // ── 11. Blurry / blurred QR codes ───────────────────────────────────
  {
    slug: "blurry-qr-code",
    title: "Blurry or blurred QR code? Why it happens and how to fix it",
    h1: "Blurry QR code: why it happens, how to fix it and when it still scans",
    description:
      "Why QR codes come out blurry, how much blur a code survives (we tested it) and how to fix a blurred QR code for print. Plus how to blur one in a photo.",
    category: "Basics",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 7,
    summary:
      "A blurry QR code usually still scans until the blur reaches about half the width of one of its little squares. Past that point, no amount of error correction saves it. Here's what causes blur, how to fix it for good, and how to blur a code you don't want scanned.",
    body: [
      {
        type: "p",
        text: "A QR code looks blurred when the edges of its squares (called **modules**) are soft instead of sharp. The usual causes are a small image stretched to a bigger size, a print made at too low a resolution, ink spreading on absorbent paper, or a phone camera that can't focus. The fix is almost never to sharpen the blurry image: make the code again as an **SVG or PDF**, or as a PNG big enough for the print size, and print it at 100%. If you only have a blurry photo of a code, try our free [QR code scanner](/qr-code-scanner), which reads codes from images in your browser.",
      },
      { type: "h2", id: "how-much-blur", text: "How much blur can a QR code take? We tested it" },
      {
        type: "p",
        text: "We made a standard QR code, blurred it in steps and tried to decode each version with jsQR, the open-source decoder our scanner uses. We measured blur against the width of one module, because that's what matters: the same blur ruins a code with tiny modules and barely touches one with big modules.",
      },
      {
        type: "figure",
        src: "/guides/blurry-qr-code-test.webp",
        alt: "The same QR code four times: sharp, blurred by 0.3 module, blurred by 0.5 module and blurred by 0.7 module. The first three scan, the last one fails.",
        width: 1600,
        height: 488,
        caption: "Our test, 3 Dec 2026: the code still decoded with a blur of half a module and failed at 0.7. Each code here holds this page's address.",
      },
      {
        type: "table",
        head: ["Test (decoded with jsQR)", "Result"],
        rows: [
          ["Gaussian blur up to 0.5 module wide", "Scans, at error correction L, M and H alike"],
          ["Gaussian blur of 0.6 module or more", "Fails, at every error correction level"],
          ["Same size, 42-character link vs 121-character link", "The longer link survived only about half as much blur (σ 3 px vs 6 px), because its modules were smaller"],
          ["Small JPEG at 3 pixels per module, quality down to 2%", "Still scans: heavy compression looks ugly but kept the pattern"],
          ["Tiny PNG (1–2 pixels per module) enlarged with smoothing", "Still scans on screen, but prints with soft, fuzzy edges"],
        ],
      },
      {
        type: "p",
        text: "Two lessons come out of this. First, **error correction doesn't help with blur.** It repairs a missing or damaged patch, such as a logo or a scratch, but blur softens every module at once, so a code at level H failed at exactly the same point as one at level L. (More on what it does cover in our guide to [QR code error correction](/guides/qr-code-error-correction).) Second, **shorter content gives you more room.** Fewer characters mean fewer, bigger modules at the same printed size, so the code tolerates more blur, more distance and a worse camera.",
      },
      {
        type: "tip",
        text: "Our test used a perfect digital image. A real phone adds its own blur from focus, movement and low light, so in practice you have less margin than this. Aim for a code that looks crisp, not one that just about scans.",
      },
      { type: "h2", id: "causes", text: "Why your QR code is blurry" },
      {
        type: "table",
        head: ["Where it blurs", "Common cause", "Fix"],
        rows: [
          ["The file", "A small PNG or a screenshot stretched to fit a poster or slide", "Download it again as SVG or PDF, or as a PNG at the final size"],
          ["The file", "Resizing with smoothing (the default in most editors)", "Scale by a whole number with \"nearest neighbour\", or use a vector file"],
          ["The print", "Printed at under 300 dpi, or \"fit to page\" enlarged a small image", "Export at 300 dpi for the printed size and print at 100%"],
          ["The print", "Ink spreads on absorbent paper, so dark squares bleed into light ones", "Use coated or smoother paper, or print the code bigger"],
          ["The print", "Rich black (four inks) slightly out of line on the press", "Ask for 100% black only (K) for the code"],
          ["The camera", "The phone is too close to focus, or the lens is dirty", "Step back to 15–30 cm, wipe the lens, tap the code to focus"],
          ["The camera", "Low light or a shaky hand", "Add light, hold steady, or use the camera's zoom instead of moving closer"],
          ["The screen", "A code on a monitor photographed at an angle, or shown very small", "Make it bigger on screen, or take a screenshot and scan that"],
        ],
      },
      { type: "h2", id: "fix-for-print", text: "How to fix a blurry QR code for print" },
      {
        type: "ol",
        items: [
          "Go back to the link or text the code holds. If you still have it, make a fresh code in the free [QR code generator](/qr-code-generator) instead of repairing the old image.",
          "Download **SVG** (or PDF) for anything printed. A vector code stays sharp at any size, from a business card to a banner.",
          "If you must use a PNG, size it for the print: about 300 pixels per inch (118 per cm) of printed width. A 5 cm code needs a PNG of about 600 × 600 px. Our [QR code size calculator](/qr-code-size-calculator) works out the pixels for you.",
          "Check the printed size is big enough for the scanning distance. As a rule of thumb, a code should be at least a tenth as wide as the distance people scan from. See [QR code size for printing](/guides/qr-code-size-for-printing).",
          "Keep the content short. A shorter link makes bigger modules, which is the best insurance against blur on cheap paper or old phones.",
          "Print one test copy at 100% and scan it with two different phones before you print the rest.",
        ],
      },
      { type: "h2", id: "unblur", text: "Can you unblur a QR code from a photo?" },
      {
        type: "p",
        text: "Sometimes. If the blur is mild, crop the photo tightly around the code, raise the contrast or switch it to black and white, and try our [QR code scanner](/qr-code-scanner) or your phone's camera again. Our test above shows why a black-and-white threshold helps: a code blurred by half a module still decoded after it was turned back into pure black and white, but one blurred by 0.7 module did not.",
      },
      {
        type: "p",
        text: "Be careful with AI \"unblur\" and upscaling tools. They can't recover detail that was never captured; they guess it. A QR code has checksums, so a wrongly guessed code usually just fails to scan instead of opening the wrong link, but if it does open something, check the address before you trust it. The reliable fix is always to get the original link and make a new code.",
      },
      { type: "h2", id: "blur-a-qr-code", text: "How to blur a QR code in a photo (so nobody can scan it)" },
      {
        type: "p",
        text: "People blur QR codes before posting photos of boarding passes, tickets, parcels, WiFi signs and screens, because the code can hold a booking reference, an address or a password. Our test shows the risk: **a light blur often still scans.** A code blurred by half a module decoded perfectly.",
      },
      {
        type: "ul",
        items: [
          "**Cover it completely** with a solid box in any photo editor or the markup tool on your phone. This is the only method that's always safe.",
          "If you prefer blur, use a strong one: make the code look like a grey smudge with no visible squares or corner markers. Then scan your edited image to check it no longer reads.",
          "Pixelation is only safe with big blocks, each several times wider than the code's squares. Small blocks can leave the pattern readable.",
          "Crop or cover the code before you post it. Blurring it afterwards in a story or reel doesn't remove the original from the people who already saw it.",
        ],
      },
      { type: "h2", id: "static-dynamic", text: "A sharp code that points to the wrong place is worse than a blurry one" },
      {
        type: "p",
        text: "If you're reprinting anyway, think about what the code links to. A **static** code holds your link itself and never expires. A **dynamic** code holds a short link you can change later, which saves a reprint if the page moves. Some services switch dynamic codes off when a plan ends, so check that first: our [test of 20 free QR code generators](/guides/free-qr-code-generators-tested) shows which ones do. EndureQR's [dynamic codes](/dynamic-qr-code-generator) keep working even if you cancel.",
      },
    ],
    faq: [
      {
        q: "Why is my QR code blurry?",
        a: "Usually because a small image was enlarged, the print resolution was too low, ink spread on absorbent paper, or the phone was too close to focus. Make the code again as an SVG or PDF, or as a PNG at about 300 pixels per inch of printed width, and print it at 100%.",
      },
      {
        q: "Will a blurry QR code still scan?",
        a: "Often, yes. In our test a code still decoded with blur up to half the width of one module and failed from about 0.6 module. A phone camera adds its own blur, so a code that is only just readable on screen may fail in real use.",
      },
      {
        q: "Does a higher error correction level fix blur?",
        a: "No. Error correction repairs a missing or damaged part of the code, such as a logo or a scratch. Blur affects every module at once, so in our test level H failed at the same blur as level L. Bigger modules (a shorter link or a larger print) help far more.",
      },
      {
        q: "How do I unblur a QR code?",
        a: "If you know the link, make a new code instead. If you only have a photo, crop it around the code, raise the contrast or make it black and white, and try a scanner such as our free online QR scanner. AI upscalers guess detail and are unreliable.",
      },
      {
        q: "How do I blur a QR code so it can't be scanned?",
        a: "Cover it with a solid box; that is always safe. A light blur often still scans, so if you blur it, make it heavy enough that no squares or corner markers are visible, then test that your edited photo no longer scans.",
      },
      {
        q: "What resolution should a QR code be for printing?",
        a: "Use SVG or PDF, which have no fixed resolution. For a PNG, aim for about 300 pixels per inch (118 per cm) of printed width: a 5 cm code needs about 600 × 600 pixels.",
      },
    ],
    relatedTools: ["url", "text", "wifi"],
  },

  // ── 12. QR codes in print ───────────────────────────────────────────
  {
    slug: "qr-codes-in-print",
    title: "QR codes in print: formats, sizes, paper and stickers",
    h1: "QR codes in print: how to print a QR code that always scans",
    description:
      "How to print QR codes: the right file format, size, colours, paper, stickers, 3D prints and a print-shop checklist, so your code scans first time.",
    category: "Printing",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 8,
    summary:
      "Printing a QR code is simple until it isn't: a fuzzy PNG, a code trimmed into its margin or a glossy finish that glares can stop it scanning. This is the checklist we use, from file format to stickers, signs and 3D prints.",
    body: [
      {
        type: "p",
        text: "To print a QR code that scans reliably, use a **vector file (SVG or PDF)**, print it **dark on a light background** at **100% scale**, make it at least **2 cm (0.8 in) wide** for close-up items and about a tenth of the scanning distance for signs, keep a **blank margin of four modules** around it, and **scan a test print** on two phones before printing the full run. The rest of this guide explains each step and the special cases: stickers, curved packaging, fabric and 3D printing.",
      },
      { type: "h2", id: "file-format", text: "1. Choose the right file format" },
      {
        type: "table",
        head: ["Format", "Use it for", "Watch out for"],
        rows: [
          ["SVG", "Print design ([Canva](/guides/qr-code-in-canva), Illustrator, InDesign, Affinity), signs, packaging", "Some office apps import SVG poorly; use PDF there"],
          ["PDF", "Sending to a print shop, Word and PowerPoint layouts", "Don't let the app rasterise it at low resolution"],
          ["EPS", "Older print workflows that ask for it", "Convert from SVG or PDF; most shops now accept PDF"],
          ["PNG", "Quick prints from a home printer", "Needs about 300 pixels per inch (118 per cm) of printed width"],
          ["JPEG", "Avoid for print", "Compression softens edges and adds noise around the squares"],
        ],
      },
      {
        type: "p",
        text: "The free [QR code generator](/qr-code-generator) downloads SVG, PDF, PNG and JPEG. If an old file looks soft or fuzzy, our guide to [blurry QR codes](/guides/blurry-qr-code) explains why, and why you should remake it rather than sharpen it.",
      },
      { type: "h2", id: "size", text: "2. Get the size right" },
      {
        type: "ul",
        items: [
          "**Close-up items** (business cards, labels, receipts, packaging): at least 2 cm (0.8 in) wide, including only the code, not the margin.",
          "**Posters and signs**: about one tenth of the scanning distance. A sign read from 2 m needs a code about 20 cm wide.",
          "**Long links need bigger codes.** More characters make more, smaller squares. Our [QR code size calculator](/qr-code-size-calculator) counts the real squares in your code and gives the minimum print size for your distance.",
        ],
      },
      {
        type: "p",
        text: "Our full table of sizes by distance is in [QR code size for printing](/guides/qr-code-size-for-printing).",
      },
      { type: "h2", id: "quiet-zone", text: "3. Keep the quiet zone" },
      {
        type: "p",
        text: "The QR code standard, [ISO/IEC 18004](https://www.qrcode.com/en/about/standards.html), asks for a blank border at least **four modules wide** on every side. Scanners use it to find where the code starts. Most print problems with the quiet zone happen at the last step: a designer crops the white border to save space, a guillotine trims into it, or a sticker, staple or fold lands on it. Leave the margin in the layout and tell the printer it's part of the code.",
      },
      { type: "h2", id: "colour", text: "4. Colours and inks" },
      {
        type: "ul",
        items: [
          "**Dark code, light background.** Black on white is safest. Dark colours on light ones work too, as long as the contrast is strong. Light codes on dark backgrounds fail on some older scanner apps.",
          "**Use 100% black (K) for the code**, not rich black made of four inks. On a press, four plates are never perfectly aligned, and small squares come out with coloured, fuzzy edges.",
          "**Avoid metallic and fluorescent inks** for the code itself. They reflect light unevenly, which confuses cameras.",
          "**Logos and colours are fine** if they leave enough contrast. See [QR code design best practices](/guides/qr-code-design-best-practices) and [QR code with logo](/qr-code-with-logo).",
        ],
      },
      { type: "h2", id: "paper", text: "5. Paper, finishes and materials" },
      {
        type: "table",
        head: ["Material", "What to know"],
        rows: [
          ["Uncoated paper", "Ink spreads a little, so squares grow. Print the code a bit larger and keep the link short"],
          ["Matte or silk coated paper", "The safest choice: sharp edges and no glare"],
          ["Gloss paper or gloss laminate", "Can reflect lights straight into the camera. Matte or soft-touch laminate is better for signs and menus"],
          ["Card for table tents", "160–300 gsm stays upright and survives wiping. Our [printable templates](/qr-code-templates) include a folding table tent"],
          ["Clear or coloured plastic", "Print a solid white layer under the code so it doesn't take the colour of whatever is behind it"],
        ],
      },
      { type: "h2", id: "stickers", text: "6. QR code stickers" },
      {
        type: "ul",
        items: [
          "Include the quiet zone inside the sticker. A die-cut sticker trimmed tight to the code often fails.",
          "For outdoor stickers, use vinyl with a UV-resistant laminate, or the code fades and the contrast goes.",
          "On bottles, cups and tubes, keep the code small enough that it sits on a gentle part of the curve. If it visibly wraps around the surface, make it smaller or move it to a flatter spot, and test it on the real object.",
          "For shop windows, print on the inside face with a white backing, so the code reads from outside with no reflection behind it.",
          "Public stickers can be covered by fake ones, a scam called quishing. Check your codes regularly; see [are QR codes safe?](/guides/are-qr-codes-safe)",
        ],
      },
      { type: "h2", id: "3d-print", text: "7. 3D printing, engraving and embroidery" },
      {
        type: "p",
        text: "A QR code can be 3D printed, laser engraved or stitched, but each one makes edges softer than ink, so give it bigger squares. As a starting point, aim for squares at least 1–2 mm wide, use a short link to keep the code at 21 × 21 or 25 × 25 squares, and make test pieces before the final one.",
      },
      {
        type: "ul",
        items: [
          "**3D printing**: change filament colour for the top layers (dark squares on a light base) rather than relying on raised squares of the same colour, which only show up in raking light. A finer nozzle or layer height gives sharper corners.",
          "**Laser engraving**: test on the real material. Engraved wood or anodised metal often comes out light on dark, which some scanners struggle with; fill or invert if needed.",
          "**Embroidery and patches**: thread can't make sharp square corners, so keep the code as large and simple as possible and test a sew-out.",
        ],
      },
      { type: "h2", id: "checklist", text: "8. The print-shop checklist" },
      {
        type: "ol",
        items: [
          "Send SVG or PDF, not a screenshot or a JPEG.",
          "Tell the printer the white border is part of the code and must not be trimmed or printed over.",
          "Ask for the code in 100% black, not rich black.",
          "Check the code's printed width against the distance people will scan from.",
          "Ask for a proof at actual size and scan it with an iPhone and an Android phone.",
          "Scan the first copies off the press, in the lighting where they'll be used.",
          "Keep the link or the page behind it working for as long as the print is in use.",
        ],
      },
      { type: "h2", id: "static-or-dynamic", text: "Static or dynamic for print?" },
      {
        type: "p",
        text: "Print can't be edited, so decide what the code holds before you send it. A **static** code stores the link itself and never expires, which is ideal when the page won't move. A **dynamic** code stores a short link you can point somewhere new after printing, which suits menus, catalogues and packaging with a long shelf life. Make sure the service keeps dynamic codes running: our [test of 20 free QR code generators](/guides/free-qr-code-generators-tested) found many that switch them off when a plan ends, while EndureQR's [dynamic codes](/dynamic-qr-code-generator) keep working even if you cancel. More in [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes).",
      },
    ],
    faq: [
      {
        q: "What file format is best for printing a QR code?",
        a: "SVG or PDF. Both are vector formats, so the code stays sharp at any size. Use a PNG only if it has about 300 pixels per inch of printed width, and avoid JPEG.",
      },
      {
        q: "What is the minimum size to print a QR code?",
        a: "About 2 cm (0.8 in) wide for items scanned up close, such as business cards and labels. For signs, make the code about a tenth of the scanning distance, and bigger if it holds a long link. Our size calculator gives the exact minimum for your code.",
      },
      {
        q: "Can I print a QR code in colour?",
        a: "Yes, as long as the code is dark on a light background with strong contrast. Print the dark squares in 100% black or one dark ink rather than a four-colour mix, and avoid metallic or fluorescent inks for the code.",
      },
      {
        q: "Why won't my printed QR code scan?",
        a: "The usual causes are a code printed too small, a cropped or covered white border, low contrast, glare from a glossy finish, or a blurry low-resolution file. Our guide to QR codes not scanning covers each fix.",
      },
      {
        q: "Can you 3D print a QR code?",
        a: "Yes. Use two filament colours so the squares contrast with the base, keep the link short so the squares are large (at least 1–2 mm), and test a small piece first. Raised squares in a single colour are hard for cameras to read.",
      },
      {
        q: "Should I use a static or dynamic QR code for print?",
        a: "Use static if the link will never change; it never expires. Use dynamic if you may need to change the destination after printing, and choose a service whose codes keep working if you stop paying.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard"],
  },

  // ── 13. Scan on Android ─────────────────────────────────────────────
  {
    slug: "scan-qr-code-android",
    title: "How to scan a QR code on Android (Samsung, Pixel & more)",
    h1: "How to scan a QR code on Android: Samsung, Pixel, Xiaomi and more",
    description:
      "Scan a QR code on any Android phone with the camera, Google Lens, Quick Settings or Circle to Search. Steps for Samsung, Pixel, Xiaomi, screenshots and WiFi.",
    category: "Basics",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
    summary:
      "Almost every Android phone can scan a QR code without an extra app. The menu names differ by brand, so here are the steps for Samsung, Google Pixel, Xiaomi and others, plus how to scan a code that's already on your screen.",
    body: [
      {
        type: "p",
        text: "To scan a QR code on Android, open the **Camera** app, point the back camera at the code and tap the link that pops up. If nothing appears, turn on QR scanning in the camera settings, or use the **Scan QR code** tile in Quick Settings (swipe down from the top of the screen) or **Google Lens**. To scan a code that's on your own screen, take a screenshot and open it with Lens in Google Photos, or use **Circle to Search** on phones that have it.",
      },
      { type: "h2", id: "by-brand", text: "Where the QR scanner is on each Android brand" },
      {
        type: "table",
        head: ["Phone", "Fastest way", "If it doesn't work"],
        rows: [
          ["Samsung Galaxy", "Camera app in Photo mode, or the **Scan QR code** button in the Quick panel", "Camera > Settings (gear) > turn on **Scan QR codes**. Older models: Bixby Vision"],
          ["Google Pixel", "Camera app (Lens suggestions), or the **Scan QR code** tile in Quick Settings", "Open Google Lens from the Google app or the home-screen search bar"],
          ["Xiaomi, Redmi, POCO", "The camera, or the pre-installed **Scanner** app (often in a Tools folder)", "Google Lens"],
          ["OnePlus, OPPO, realme, vivo, Motorola", "Camera app or Google Lens", "Look in camera settings for a QR or Google Lens option"],
          ["Any Android with Google", "**Circle to Search**: hold the home button or navigation bar, then circle the code", "Take a screenshot and open it in Google Photos > Lens"],
        ],
      },
      {
        type: "p",
        text: "Menu names change between software versions, so treat these as a guide and look for similar words on your phone. Samsung's own [support page](https://www.samsung.com/uk/support/mobile-devices/how-to-scan-qr-code-on-your-galaxy-phone-or-tablet) lists the camera setting and Quick panel button.",
      },
      { type: "h2", id: "camera", text: "Scan with the Camera app" },
      {
        type: "ol",
        items: [
          "Open the **Camera** app and use the back camera in normal Photo mode.",
          "Point it at the code so the whole square and its white border fit on screen, about 15–30 cm away.",
          "Hold still for a second. A link, a pop-up or a small Lens icon appears.",
          "Read the address before you tap it, then tap to open.",
        ],
      },
      {
        type: "tip",
        text: "On Samsung phones, scanning is sometimes switched off by default. Open Camera, tap the settings gear and turn on **Scan QR codes**. On other phones, look for a similar switch, or a Google Lens button in the camera's modes.",
      },
      { type: "h2", id: "quick-settings", text: "Use the Scan QR code tile in Quick Settings" },
      {
        type: "ol",
        items: [
          "Swipe down from the top of the screen once or twice to open Quick Settings (Samsung calls it the Quick panel).",
          "Tap **Scan QR code**. A full-screen scanner opens.",
          "If the tile isn't there, tap the pencil or edit icon and drag **Scan QR code** into your tiles.",
        ],
      },
      {
        type: "p",
        text: "The tile is handy because it works from the lock screen on many phones and always opens straight into a scanner, with no camera modes to tap through.",
      },
      { type: "h2", id: "screenshot", text: "Scan a QR code from a screenshot or photo on Android" },
      {
        type: "p",
        text: "Your camera can't point at its own screen, so for a code in a chat, email, ticket or web page, use one of these:",
      },
      {
        type: "ul",
        items: [
          "**Circle to Search**: on phones that support it, [press and hold the home button or the navigation handle](https://support.google.com/websearch/answer/14508957) and circle the code. No screenshot needed.",
          "**Google Photos**: take a screenshot, open it in Google Photos and tap **Lens**.",
          "**Google Lens**: open Lens from the Google app and pick the image from your gallery.",
          "**Samsung Gallery**: open the image and tap the Bixby Vision or scan icon if your model shows one.",
          "**On a computer**: drop the image into our free [QR code scanner](/qr-code-scanner), which reads it in your browser without uploading it.",
        ],
      },
      { type: "h2", id: "wifi", text: "Join WiFi by scanning a QR code on Android" },
      {
        type: "p",
        text: "Point the camera or Quick Settings scanner at a WiFi QR code and tap **Connect** or **Join**. Recent Android versions also have a QR icon next to **Add network** in the WiFi settings, which scans a code and joins straight away. Android can show your own network as a QR code too: in Settings, open your WiFi network and tap **Share**, as described in [Google's Android help](https://support.google.com/android/answer/9075847). To make a printable WiFi code for guests, use the free [WiFi QR code generator](/qr-code-generator/wifi), and see our [WiFi QR code guide](/guides/wifi-qr-code).",
      },
      { type: "h2", id: "not-working", text: "Android QR scanner not working? Try this" },
      {
        type: "table",
        head: ["Problem", "Fix"],
        rows: [
          ["Camera shows nothing when pointed at the code", "Turn on QR scanning in camera settings, or use the Quick Settings tile or Google Lens"],
          ["The code is too close or too small", "Move back until the whole code is in frame; use 2× zoom instead of moving closer"],
          ["It's dark or the screen glares", "Turn on the torch in the scanner, or tilt the phone slightly to lose the reflection"],
          ["Blurry or damaged code", "Clean the lens. If the print itself is fuzzy, see [blurry QR codes](/guides/blurry-qr-code)"],
          ["It scans but the page doesn't open", "The link may be broken or the service switched it off; see [QR code not scanning](/guides/qr-code-not-scanning)"],
        ],
      },
      { type: "h2", id: "apps", text: "Do you need a QR scanner app on Android?" },
      {
        type: "p",
        text: "Usually not. Phones from the last few years scan with the camera, Lens or the Quick Settings tile. If yours really has none, install Google Lens or a well-known scanner from the Play Store, and avoid scanner apps that ask for contacts, location or other permissions a scanner doesn't need. Some free scanner apps are full of ads or open links through their own tracking pages.",
      },
      { type: "h2", id: "safety", text: "Check before you tap" },
      {
        type: "p",
        text: "Android shows the address before it opens it. Check that it's the website you expect, especially for payment and login pages, and be wary of stickers placed over a real code. Our guide [are QR codes safe?](/guides/are-qr-codes-safe) explains the common scams. For iPhone steps, see [how to scan a QR code on iPhone](/guides/scan-qr-code-iphone).",
      },
    ],
    faq: [
      {
        q: "How do I scan a QR code on my Android phone?",
        a: "Open the Camera app, point it at the code and tap the link that appears. If nothing happens, use the Scan QR code tile in Quick Settings, Google Lens, or turn on QR scanning in the camera settings.",
      },
      {
        q: "How do I scan a QR code on a Samsung phone?",
        a: "Open Camera in Photo mode and point it at the code, or tap Scan QR code in the Quick panel. If it doesn't react, open Camera, tap the settings gear and turn on Scan QR codes.",
      },
      {
        q: "How do I scan a QR code from a screenshot on Android?",
        a: "Open the screenshot in Google Photos and tap Lens, or use Circle to Search to circle the code on screen. You can also drop the image into an online scanner such as ours.",
      },
      {
        q: "Does Android have a built-in QR scanner?",
        a: "Yes, on most phones from the last few years: in the Camera app, in Google Lens, and as a Scan QR code tile in Quick Settings. Very old phones may need Google Lens installed.",
      },
      {
        q: "How do I connect to WiFi with a QR code on Android?",
        a: "Scan the WiFi QR code with the camera or the Quick Settings scanner and tap Connect. Recent versions also have a QR icon next to Add network in the WiFi settings.",
      },
    ],
    relatedTools: ["wifi", "url", "vcard"],
  },

  // ── 14. Scan on iPhone ──────────────────────────────────────────────
  {
    slug: "scan-qr-code-iphone",
    title: "How to scan a QR code on iPhone (camera, photo & screenshot)",
    h1: "How to scan a QR code on iPhone: camera, Control Centre, photos and screenshots",
    description:
      "Scan a QR code on iPhone with the Camera app or Control Centre, or from a photo or screenshot with Live Text. Plus quick fixes when your iPhone won't scan.",
    category: "Basics",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 5,
    summary:
      "An iPhone scans QR codes with the Camera app, no app needed. Here's how, plus the faster Control Centre scanner, how to read a code from a photo or screenshot, and what to check when nothing happens.",
    body: [
      {
        type: "p",
        text: "To scan a QR code on an iPhone, open the **Camera** app, point the back camera at the code and tap the yellow link or banner that appears. If nothing happens, check that **Scan QR Codes** is switched on in **Settings > Camera**. For a code in a photo or screenshot, open the image in **Photos**, then press and hold the code or tap the **Live Text** button. The same steps work on an iPad. Apple's own instructions are in its guide to [scanning a QR code with iPhone](https://support.apple.com/en-us/102680).",
      },
      { type: "h2", id: "camera", text: "Scan with the iPhone Camera app" },
      {
        type: "ol",
        items: [
          "Open **Camera** from the Home Screen, the Lock Screen or Control Centre.",
          "Use the back camera in Photo mode and point it at the code. You don't need to press the shutter.",
          "Keep the whole code and its white border in view, about 15–30 cm away.",
          "A yellow QR button or a banner with the address appears. Read the address, then tap it.",
        ],
      },
      {
        type: "tip",
        text: "If the camera ignores QR codes, go to **Settings > Camera** and switch on **Scan QR Codes**. Then step back a little: the iPhone needs to see the code's corners and its blank border.",
      },
      { type: "h2", id: "code-scanner", text: "Use the code scanner in Control Centre" },
      {
        type: "p",
        text: "iOS also has a dedicated scanner, called **Code Scanner** or **Scan Code** depending on your iOS version. It opens a full-screen scanner with a torch button, which helps with small codes and dim rooms.",
      },
      {
        type: "ol",
        items: [
          "Swipe down from the top-right corner to open Control Centre and look for the scanner icon (a QR code in a viewfinder).",
          "If it isn't there on recent iOS, touch and hold an empty part of Control Centre, tap **Add a Control** and choose the code scanner.",
          "On older iOS, go to **Settings > Control Centre** and add **Code Scanner** from the list.",
        ],
      },
      { type: "h2", id: "photo-screenshot", text: "Scan a QR code from a photo or screenshot on iPhone" },
      {
        type: "p",
        text: "A phone can't point its camera at its own screen, so when a code arrives in a message, email or ticket, use the photo instead:",
      },
      {
        type: "ol",
        items: [
          "Take a screenshot (or save the image) so it's in your **Photos** library.",
          "Open it in Photos. On recent iOS, the iPhone detects the code automatically.",
          "Press and hold the code, or tap the **Live Text** button in the corner of the photo, then tap the link that appears.",
        ],
      },
      {
        type: "p",
        text: "If no Live Text button appears, check that **Live Text** is on under **Settings > General > Language & Region**. Older iPhones without Live Text can use Google Lens from the Google app, or you can drop the image into our free [online QR code scanner](/qr-code-scanner) on any computer.",
      },
      { type: "h2", id: "wifi-contacts", text: "WiFi, contacts and events" },
      {
        type: "ul",
        items: [
          "**WiFi QR code**: scan it with the Camera and tap **Join Network**. The iPhone joins without you typing the password. Make one for guests with the [WiFi QR code generator](/qr-code-generator/wifi).",
          "**Contact (vCard) QR code**: the iPhone offers to add the contact. Check the fields before saving. See [vCard QR codes](/qr-code-generator/vcard).",
          "**Calendar event**: the iPhone offers to add the event to Calendar.",
          "**Email, SMS or phone**: the iPhone opens a ready-to-send draft or the dialler; nothing is sent until you tap send or call.",
        ],
      },
      { type: "h2", id: "not-working", text: "iPhone not scanning QR codes? Check these" },
      {
        type: "table",
        head: ["Problem", "Fix"],
        rows: [
          ["Nothing appears in the Camera", "Settings > Camera > Scan QR Codes on; use Photo mode and the back camera"],
          ["Code too close, small or far", "Fit the whole code in frame; use the zoom instead of moving closer"],
          ["Dark room or glare", "Use the Control Centre scanner and its torch, or tilt the phone to lose reflections"],
          ["Code in a screenshot", "Open it in Photos and use Live Text, as above"],
          ["Fuzzy or damaged print", "Clean the lens; if the code itself is blurred, see [blurry QR codes](/guides/blurry-qr-code)"],
          ["It scans but the page is dead", "The link or the QR service may have stopped; see [do QR codes expire?](/guides/do-qr-codes-expire)"],
        ],
      },
      { type: "h2", id: "safety", text: "Check the address before you tap" },
      {
        type: "p",
        text: "The iPhone shows the address in the yellow button before opening it. Make sure it's the site you expect, especially for payments and logins, and watch out for stickers placed over real codes. More in [are QR codes safe?](/guides/are-qr-codes-safe) For Samsung, Pixel and other phones, see [how to scan a QR code on Android](/guides/scan-qr-code-android).",
      },
    ],
    faq: [
      {
        q: "How do I scan a QR code with my iPhone?",
        a: "Open the Camera app, point the back camera at the code and tap the yellow link that appears. No app is needed. If nothing happens, turn on Scan QR Codes in Settings > Camera.",
      },
      {
        q: "How do I scan a QR code from a photo or screenshot on iPhone?",
        a: "Open the image in Photos, then press and hold the code or tap the Live Text button, and tap the link. Live Text must be on in Settings > General > Language & Region.",
      },
      {
        q: "Why won't my iPhone scan a QR code?",
        a: "Check that Scan QR Codes is on in Settings > Camera, use the back camera in Photo mode, step back so the whole code fits, and add light. If it still fails, the code may be blurry, damaged or too small.",
      },
      {
        q: "Where is the QR scanner on iPhone?",
        a: "It's built into the Camera app. There's also a dedicated code scanner you can add to Control Centre, which opens straight into a full-screen scanner with a torch.",
      },
      {
        q: "Can an iPad scan QR codes?",
        a: "Yes. The iPad's Camera app and Control Centre scanner work the same way as on an iPhone.",
      },
    ],
    relatedTools: ["wifi", "url", "vcard"],
  },
  {
    slug: "qr-code-in-canva",
    title: "How to make a QR code in Canva (static, dynamic & WiFi)",
    h1: "How to make a QR code in Canva, and when to use a generator instead",
    description:
      "Make a QR code in Canva with its static or dynamic tool, step by step. Plus how to put WiFi or contact QR codes in a Canva design and print them so they scan.",
    category: "Design",
    published: "2026-12-04",
    updated: "2026-12-04",
    readMinutes: 6,
    summary:
      "Canva has two built-in QR code tools, one static and one dynamic, and both take a web link. Here's how to use each, what the free plan includes, how to bring in WiFi, contact or WhatsApp codes that Canva can't make, and how to size and export the design so the code scans.",
    body: [
      {
        type: "p",
        text: "To make a QR code in Canva, open your design, select **Apps** in the left panel and search for **QR code**. Choose **Static QR codes**, paste the web address into the URL field, optionally change the colours and margin, and select **Save**. The code drops into your design and you can resize it like any other element. You can also go to **Elements**, search \"QR code\" and pick **Create static** or **Create dynamic** from the banner. These steps follow Canva's own guide, [Create and manage QR codes in Canva](https://www.canva.com/help/create-qr-code/).",
      },
      { type: "h2", id: "static", text: "Make a static QR code in Canva" },
      {
        type: "ol",
        items: [
          "Open or create a design in the Canva editor.",
          "Select **Apps** in the left panel and search for **QR code**. Both **Static QR codes** and **Dynamic QR codes** appear; choose the static one.",
          "Paste the full web address into the **URL** field, including https://.",
          "Optionally set the background colour, foreground colour and margin. Keep a dark code on a light background.",
          "Select **Save**. Drag a corner handle to resize the code; don't stretch it from a side.",
        ],
      },
      {
        type: "p",
        text: "A static code stores your link inside the pattern itself. It has no Canva logo, works the same on every Canva plan and keeps working as long as the link does. The catch is that you can't change the link afterwards: a new link means a new code and a reprint. More on that in [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes).",
      },
      { type: "h2", id: "dynamic", text: "Make a dynamic QR code in Canva" },
      {
        type: "ol",
        items: [
          "In the editor, select **Apps**, search **QR code** and choose **Dynamic QR codes** (or use **Create dynamic** from Elements).",
          "Pick a pattern, then paste the web address into the **URL** field.",
          "Give the code a name so you can find it later, then select **Save**.",
          "To change the link later, select the code, select **Edit**, update the URL and select **Save**. The printed code doesn't change.",
        ],
      },
      {
        type: "p",
        text: "A dynamic code points to a short link on Canva's servers, which then forwards to your page. That's what makes the destination editable, but some features depend on your plan:",
      },
      {
        type: "table",
        head: ["Feature", "Static QR codes", "Dynamic QR codes"],
        rows: [
          ["Change the link after printing", "No", "Yes, on any plan"],
          ["Canva logo on the code", "No", "Yes on Free and Pro; removable on Business, Enterprise and Nonprofit"],
          ["Patterns and corner styles", "No", "Yes"],
          ["Upload your own logo", "No", "Business, Enterprise and Nonprofit"],
          ["Scan statistics (Insights)", "No", "Business, Enterprise and Nonprofit"],
          ["Expiry date", "No", "Business, Enterprise and Nonprofit"],
        ],
      },
      {
        type: "tip",
        text: "If a dynamic code has an expiry date and no \"URL after expiry\", Canva sends scanners to its own QR code error page once it expires. Deleting a dynamic code also stops it: Canva says it can restore codes created on or after 1 October 2026 if you contact support within 60 days.",
      },
      { type: "h2", id: "limits", text: "What Canva's QR code tools can't do" },
      {
        type: "ul",
        items: [
          "**Only web links.** Both tools take a URL. There's no option for a WiFi login, a contact card, an SMS, an email, a WhatsApp chat or a payment code.",
          "**Logo and branding on the free plan.** Dynamic codes carry the Canva logo unless you're on Business or above, and you can't add your own logo below that plan either.",
          "**No scan counts on Free or Pro.** Insights is limited to Business, Enterprise and Nonprofit.",
          "**An account is required.** Canva's free plan is enough for static codes, but you have to sign up. In our test of [20 free QR code generators](/guides/free-qr-code-generators-tested), Canva was one of the sites that wouldn't hand over a code without an account.",
        ],
      },
      { type: "h2", id: "upload", text: "Add a WiFi, contact or WhatsApp QR code to a Canva design" },
      {
        type: "p",
        text: "For anything other than a link, make the code in a generator and upload it to Canva as an image. Canva treats it like any other graphic, so you can place it on a flyer, menu or business card.",
      },
      {
        type: "ol",
        items: [
          "Make the code with a free generator, for example the [WiFi QR code generator](/qr-code-generator/wifi), [contact (vCard) QR code](/qr-code-generator/vcard) or [WhatsApp QR code](/qr-code-generator/whatsapp). EndureQR needs no sign-up and adds no watermark.",
          "Download it as **SVG**. An SVG is a vector file, so it stays sharp at any size. If a tool only gives PNG, download the largest size it offers.",
          "In Canva, select **Uploads**, then **Upload files**, and choose the file.",
          "Drag it onto the page and resize it from a corner handle only. Don't crop it: the blank border around the code is part of it.",
          "Scan it from the Canva preview with your phone before you share or print.",
        ],
      },
      {
        type: "p",
        text: "The same route works when you want your own logo in the middle of a code without a Business plan: make a [QR code with your logo](/qr-code-with-logo), download the SVG and upload it.",
      },
      { type: "h2", id: "design", text: "Design tips so a Canva QR code scans" },
      {
        type: "table",
        head: ["Do", "Why"],
        rows: [
          ["Print it at least 2 × 2 cm, and bigger for anything read from a distance", "Canva's own minimum is 2 cm. A good rule is width = scanning distance ÷ 10; see [QR code size for printing](/guides/qr-code-size-for-printing)"],
          ["Leave a blank margin around the code", "Scanners need a quiet zone of about four modules (the small squares) on every side"],
          ["Use a dark code on a light, plain background", "Light-on-dark, low contrast and transparency fail on many phones"],
          ["Keep photos, text and shapes off the code", "Anything overlapping the pattern breaks it; put a solid white box behind it on busy designs"],
          ["Keep the link short", "Fewer characters means bigger squares at the same size, which scan more easily"],
          ["Resize from a corner only", "Stretching a code out of square distorts the pattern"],
        ],
      },
      {
        type: "p",
        text: "For more on colours, frames and logos, see [QR code design best practices](/guides/qr-code-design-best-practices).",
      },
      { type: "h2", id: "export", text: "Download and print the design" },
      {
        type: "ul",
        items: [
          "**For a print shop**, use Canva's **PDF Print** download. It keeps text and vector graphics, including an uploaded SVG code, sharp at full size.",
          "**For screens and social posts**, PNG is fine. Avoid heavily compressed JPGs for small codes.",
          "**Test the file you actually send.** Open the downloaded PDF or PNG, scan the code on screen, then print one copy at true size and scan it from where people will stand. If it fails, our [QR code not scanning](/guides/qr-code-not-scanning) checklist covers the usual causes.",
        ],
      },
      {
        type: "p",
        text: "Printing on stickers, card or fabric? The [QR codes in print](/guides/qr-codes-in-print) guide covers paper, finishes and a checklist for the print shop. For ready-made layouts such as table tents and WiFi cards, try our free [QR code templates](/qr-code-templates).",
      },
      { type: "h2", id: "canva-or-generator", text: "Canva or a QR code generator?" },
      {
        type: "table",
        head: ["You need", "Best option"],
        rows: [
          ["A fixed link on a poster or flyer you're designing in Canva", "Canva's static QR code"],
          ["A link you might change later, and you're happy with the Canva logo", "Canva's dynamic QR code"],
          ["WiFi, contact card, WhatsApp, email, SMS or payment", "A generator, then upload the SVG to Canva"],
          ["Your own logo or brand colours without a Business plan", "A generator, then upload the SVG"],
          ["A design you're making in Adobe Express", "Its [built-in QR code generator](/guides/adobe-express-qr-code-generator), for links only"],
          ["An editable code with scan counts on a small budget", "A dynamic QR code from a generator; check what happens when the plan ends ([do QR codes expire?](/guides/do-qr-codes-expire))"],
        ],
      },
    ],
    faq: [
      {
        q: "Can you make a QR code in Canva for free?",
        a: "Yes. Static QR codes work the same on every Canva plan, including Free, and carry no Canva logo. Dynamic codes are also available on Free, but they show the Canva logo, and scan statistics and custom logos need a Business, Enterprise or Nonprofit plan.",
      },
      {
        q: "Where is the QR code generator in Canva?",
        a: "In the editor, select Apps in the left panel and search for QR code, then choose Static QR codes or Dynamic QR codes. You can also search \"QR code\" under Elements and pick Create static or Create dynamic.",
      },
      {
        q: "Do Canva QR codes expire?",
        a: "Static Canva QR codes don't expire: the link is stored in the code, so it works as long as the web page does. Dynamic codes run through Canva and stop if they're deleted or reach an expiry date you set.",
      },
      {
        q: "Can I edit a QR code in Canva after printing?",
        a: "Only a dynamic one. Select the code, select Edit, change the URL and save; the printed code then opens the new link. A static code's link is fixed, so a new link means a new code.",
      },
      {
        q: "Can I make a WiFi QR code in Canva?",
        a: "Not with Canva's built-in tools, which only take web links. Make the WiFi code in a free generator, download it as SVG, and upload it to Canva under Uploads.",
      },
      {
        q: "What size should a QR code be in Canva?",
        a: "At least 2 × 2 cm when printed, which is Canva's own minimum. For posters and signs read from further away, make the code about one tenth of the scanning distance.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard"],
  },
  {
    slug: "adobe-express-qr-code-generator",
    title: "Adobe Express QR code generator: free, limits & expiry",
    h1: "Adobe Express QR code generator: how to use it, and what it can't do",
    description:
      "How to make a QR code with Adobe Express, step by step. Are the codes free, do they expire, can you edit them, and what to use for WiFi or contact codes.",
    category: "Design",
    published: "2026-12-09",
    updated: "2026-12-23",
    readMinutes: 6,
    summary:
      "Adobe Express makes free static QR codes for web links, and they don't expire. It doesn't make WiFi or contact codes, and you can't change the link later. Here's how to use it, and what InDesign and Illustrator offer instead.",
    body: [
      {
        type: "p",
        text: "To make a QR code with Adobe's free QR maker, open the [Adobe Express QR code generator](https://www.adobe.com/express/feature/image/qr-code-generator), paste your web address, choose a style and colour, pick a file format and download the code. Adobe says its codes are free, static and never expire. They only hold web links, and the link can't be changed after you've made the code.",
      },
      {
        type: "table",
        head: ["Question", "Adobe Express"],
        rows: [
          ["Is it free?", "Yes, Adobe offers it as a free tool"],
          ["Do the codes expire?", "No, according to Adobe"],
          ["Static or dynamic?", "Static: the link is fixed once the code is made"],
          ["What can a code open?", "A web address only"],
          ["WiFi, contact card, SMS?", "No. Adobe says you need a different tool"],
          ["Your own logo or a frame?", "Yes, dragged into the Adobe Express editor"],
          ["Account needed?", "Yes, when we tested it on 21 November 2026"],
        ],
      },
      {
        type: "p",
        text: "The facts about Adobe Express come from its own generator page, read on 9 December 2026 and checked again on 23 December 2026. The account row comes from [our test of 20 free QR code generators](/guides/free-qr-code-generators-tested): Adobe Express was one of 11 that wanted an account or an email address before we could download a code.",
      },
      { type: "h2", id: "steps", text: "How to make a QR code in Adobe Express" },
      {
        type: "ol",
        items: [
          "On the Adobe Express home page, select the plus icon, then **Quick actions** and **Generate QR code**. You can also open the generator page directly.",
          "Paste the full web address, including https://.",
          "Choose a style and a colour. Keep the code dark on a light background.",
          "Pick a **file format** and download the code, or open it in the editor to place it in a design.",
          "Scan it with your phone before you share or print it. Check that the right page opens.",
        ],
      },
      {
        type: "p",
        text: "Already working on a flyer or a poster in Adobe Express? Search for **QR code** in the left panel and select **Generate QR code** to add one without leaving the design.",
      },
      {
        type: "tip",
        text: "Adobe's generator page lists PNG, JPEG and PDF downloads, while some of its other articles mention SVG. Check the format menu when you download. For print, choose PDF, or SVG if it's offered.",
      },
      { type: "h2", id: "logo", text: "Add your logo or a frame to an Adobe QR code" },
      {
        type: "p",
        text: "Adobe says you can build a colour palette that matches your brand, \"add a custom frame, or upload your logo directly into the center of your QR code using the drag-and-drop editor\". A logo covers part of the pattern, so the code relies on its built-in error correction to fill the gap. Three rules keep it scannable:",
      },
      {
        type: "ul",
        items: [
          "**Keep the logo small** and in the middle. Never cover the three large squares in the corners.",
          "**Keep strong contrast.** Dark code on a light background, and brand colours that stay dark enough next to white.",
          "**Test before you share.** Scan the finished design on an iPhone and an Android phone, from the distance people will really use.",
        ],
      },
      {
        type: "p",
        text: "If you'd rather set the logo size and frame text outside Adobe, our free [QR code generator with logo](/qr-code-with-logo) does both and downloads SVG or PDF for print, with no sign-up. Then place the file in your Adobe design.",
      },
      { type: "h2", id: "expire", text: "Do Adobe Express QR codes expire?" },
      {
        type: "p",
        text: "No. Adobe says codes made with Adobe Express never expire, and that fits how static codes work: your link is stored in the pattern itself, so there's nothing to switch off. The code can still lead nowhere if the page behind it is moved or deleted. [Do QR codes expire?](/guides/do-qr-codes-expire) explains the difference.",
      },
      {
        type: "p",
        text: "You can check any code yourself. Drop the downloaded image into our [QR code scanner](/qr-code-scanner) and read what it contains. If you see your own web address, the code doesn't rely on anyone else's link.",
      },
      { type: "h2", id: "edit", text: "Can you edit or track an Adobe QR code?" },
      {
        type: "p",
        text: "You can't change where it goes. If the link changes, you need a new code and a new print run. A static code can't count scans by itself either, because the phone goes straight to your page. There are two ways round this:",
      },
      {
        type: "ul",
        items: [
          "**To count visits:** add campaign tags (UTM parameters) to the link before you make the code, then look for them in your website analytics. [How to track QR code scans](/guides/track-qr-code-scans) shows how.",
          "**To change the link later:** use a [dynamic QR code](/dynamic-qr-code-generator). You can put it in an Adobe Express design as an image. Before you print, find out what happens to the code if you stop paying the service that made it.",
        ],
      },
      { type: "h2", id: "wifi-contact", text: "Make a WiFi or contact QR code for an Adobe design" },
      {
        type: "ol",
        items: [
          "Make the code in a generator that supports it, such as our free [WiFi QR code](/qr-code-generator/wifi), [contact card (vCard)](/qr-code-generator/vcard) or [WhatsApp](/qr-code-generator/whatsapp) generator. There's no sign-up and no watermark.",
          "Download it. Use SVG or PDF for Illustrator and InDesign, and a large PNG for Adobe Express.",
          "Add the file to your design like any other image, and resize it from a corner so it stays square.",
          "Leave the blank border in place, then scan the finished design.",
        ],
      },
      { type: "h2", id: "indesign-illustrator", text: "QR codes in InDesign and Illustrator" },
      {
        type: "p",
        text: "**InDesign** has its own QR code tool, and it handles more than links. Open a document, choose **Object > Generate QR Code**, and pick a type: web hyperlink, plain text, text message, email or business card. The **Color** tab sets the colour. By default the code is black on a transparent background, so put a white box behind it if the page is dark or busy. Adobe's [InDesign QR code help](https://helpx.adobe.com/indesign/desktop/interactive-elements-and-forms/qr-codes/generate-qr-codes.html) has the details.",
      },
      {
        type: "p",
        text: "**Illustrator**: we found no built-in QR code tool in Adobe's documentation. The usual answer on Adobe's forums is to make the code in InDesign and copy it across as vector art. Placing an SVG from a QR code generator does the same job.",
      },
      { type: "h2", id: "which-tool", text: "Which tool should you use?" },
      {
        type: "table",
        head: ["You need", "Best option"],
        rows: [
          ["A link that won't change, in an Adobe Express design", "Adobe Express"],
          ["A text, email or contact code in a print layout", "InDesign's Generate QR Code"],
          ["A WiFi or WhatsApp code", "A QR code generator, then place the file in your design"],
          ["A code without making an account", "A [no sign-up generator](/qr-code-generator-no-sign-up)"],
          ["A link you can change after printing, or scan counts", "A dynamic QR code"],
          ["A design you're making in Canva", "[Canva's own QR code tools](/guides/qr-code-in-canva)"],
        ],
      },
      { type: "h2", id: "print", text: "Print it so it scans" },
      {
        type: "p",
        text: "Adobe recommends at least 2 × 2 cm for scanning up close, and larger codes for posters and signs. A simple rule is one tenth of the scanning distance, so 20 cm for a poster read from 2 metres. Our [QR code size calculator](/qr-code-size-calculator) works it out for you. Keep a blank margin of four squares around the code, and scan a printed proof before you order the full run.",
      },
    ],
    faq: [
      {
        q: "Is the Adobe QR code generator free?",
        a: "Yes. Adobe offers the Adobe Express QR code generator as a free tool. When we tested it in November 2026, it asked for an account before we could download the code.",
      },
      {
        q: "Do Adobe Express QR codes expire?",
        a: "No. Adobe says they never expire. They're static, so your link is stored in the code itself. The code only stops being useful if the page it opens is moved or deleted.",
      },
      {
        q: "Can I change the link in an Adobe QR code?",
        a: "No. Adobe Express makes static codes with a fixed destination. If the link changes, make a new code. To change links after printing, use a dynamic QR code instead.",
      },
      {
        q: "Can Adobe Express make a WiFi QR code?",
        a: "No. Adobe says the generator works with web addresses only. Make the WiFi code in another generator, then add it to your Adobe design as an image.",
      },
      {
        q: "Can I put a logo in an Adobe QR code?",
        a: "Yes. Open the code in the Adobe Express editor and place your logo in the centre. Keep it small, leave the three corner squares clear, and test the result on a few phones.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard"],
  },
  {
    slug: "rsvp-qr-code",
    title: "RSVP QR code: how to make one free, with wording",
    h1: "How to make an RSVP QR code for any invitation",
    description:
      "Make a free RSVP QR code with Google Forms: what to ask, how to close it on your deadline, wording for the card, and how big to print it so guests can scan.",
    category: "Use cases",
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 7,
    summary:
      "An RSVP QR code opens a short form where guests say if they're coming. Here's how to set one up for free, what to ask, what to write on the invitation, and the print size that works.",
    body: [
      {
        type: "p",
        text: "To make an RSVP QR code, create a short form in Google Forms, publish it so anyone with the link can respond, and copy the shortened link. Paste that into a free [QR code generator](/qr-code-generator/url), download the code and put it on your invitation with the reply-by date. Print it at least 2 cm (0.8 in) wide, and scan a proof before you order.",
      },
      { type: "h2", id: "form", text: "Step 1: Build a short RSVP form" },
      {
        type: "p",
        text: "Ask only what you'll use. Guests answer on a phone, so five questions is plenty:",
      },
      {
        type: "table",
        head: ["Question", "Question type", "Why ask"],
        rows: [
          ["Your name(s)", "Short answer, required", "So you know who replied"],
          ["Will you be there?", "Multiple choice: Yes / Sorry, no", "The answer you need most"],
          ["How many of you are coming?", "Dropdown: 0 to 6", "A number you can add up for catering"],
          ["Any allergies or dietary needs?", "Short answer, optional", "For the caterer"],
          ["A message for the host", "Paragraph, optional", "Nice to keep"],
        ],
      },
      {
        type: "tip",
        text: "Use a dropdown for the number of guests, not a text box. \"Two plus the baby\" can't be added up in a spreadsheet.",
      },
      { type: "h2", id: "publish", text: "Step 2: Publish it and set a deadline" },
      {
        type: "ol",
        items: [
          "Click **Publish** at the top right, then **Manage**. Under **General access**, let anyone with the link respond. Click **Done**, then **Publish**.",
          "Open **Settings**, then **Responses**, and leave **Limit to 1 response** off. If it's on, every guest has to sign in to a Google account.",
          "Turn on **Allow response editing** if you'd like guests to be able to change their answer.",
          "To stop replies on your deadline, click **Published**, then **Set close date or response limit**, and choose **On a date**. Google [added this in January 2026](https://workspaceupdates.googleblog.com/2026/01/forms-stop-collecting-responses.html), and it works with personal accounts too.",
          "Click **Published**, then **Copy responder link**. Tick **Shorten URL** and click **Copy**.",
        ],
      },
      {
        type: "p",
        text: "These steps follow Google's help pages on [publishing a form](https://support.google.com/docs/answer/2839588?hl=en) and [managing responses](https://support.google.com/docs/answer/139706?hl=en). Already have a wedding website or an event page with an RSVP form? Use that page's link and go straight to step 3.",
      },
      { type: "h2", id: "make", text: "Step 3: Make the QR code" },
      {
        type: "ol",
        items: [
          "Paste the link into the free [URL QR code generator](/qr-code-generator/url). There's no sign-up and no watermark.",
          "Add a frame that says \"Scan to RSVP\", and match the colour to your invitation. Keep the code dark and the background light.",
          "Download SVG or PDF for a printer or a design app, or PNG for a digital invitation.",
          "Scan it on a phone that isn't signed in to your Google account. You should see the form, not a sign-in page. Send a test reply, then delete it.",
        ],
      },
      { type: "h2", id: "wording", text: "RSVP QR code wording" },
      {
        type: "p",
        text: "Say what the code does, give the date, and offer another way to reply. Swap in your own details:",
      },
      {
        type: "table",
        head: ["Occasion", "Wording"],
        rows: [
          ["Formal wedding", "Kindly reply by 1 May. Scan the code, or call Anna on 555 0100."],
          ["Relaxed wedding", "Are you in? Scan to RSVP by 1 May."],
          ["Birthday party", "Scan to say you're coming! Please reply by Friday 12 June."],
          ["Baby shower", "Scan to RSVP by 3 March and tell us about any allergies."],
          ["Work event", "Scan to reserve your place. Registration closes on 20 September."],
          ["Save the date", "Scan for details. RSVPs open in March."],
        ],
      },
      { type: "h2", id: "size", text: "How big should an RSVP QR code be?" },
      {
        type: "p",
        text: "The length of your link decides it. A longer link needs more squares, so each square gets smaller at the same print size. We made codes for three kinds of Google Forms link, at medium error correction, and worked out how wide each must be to keep its squares at 0.5 mm, a comfortable size for phone cameras:",
      },
      {
        type: "table",
        head: ["Link in the code", "Characters", "Squares per side", "Width for 0.5 mm squares"],
        rows: [
          ["Short link (forms.gle)", "35", "29 × 29", "1.5 cm"],
          ["Full link (docs.google.com)", "110", "45 × 45", "2.3 cm"],
          ["Pre-filled link with a name and guest count", "163", "53 × 53", "2.7 cm"],
        ],
      },
      {
        type: "p",
        text: "So a short link is comfortable at 2 cm, while a full link really needs 2.5 cm. The widths don't include the blank margin, which should be four squares on every side. A logo in the middle needs stronger error correction, which adds squares, so go a little bigger. Gold foil, pale ink and glossy finishes are the usual reasons invitation codes fail; [QR codes in print](/guides/qr-codes-in-print) covers finishes.",
      },
      { type: "h2", id: "personal", text: "A personal code for each household" },
      {
        type: "p",
        text: "Google Forms can fill in a guest's name for them. Click **More** (the three dots), choose **Pre-fill form**, type the household's name and click **Get link**. Make one QR code from each link, and \"The Martin family\" is already filled in when they scan. It suits small guest lists, and it stops unclear names. Guests can still edit the name, so it isn't a security check. Print these codes about 3 cm wide, because the links are long.",
      },
      { type: "h2", id: "replies", text: "Keep track of replies" },
      {
        type: "ul",
        items: [
          "**Get an email for each reply:** in the **Responses** tab, click **More**, then **Get email notifications for new responses**.",
          "**See everyone in one list:** click **Link to Sheets**. If the guest numbers are in column D, =SUM(D2:D) gives your headcount.",
          "**Chase the missing ones:** compare the list with your invitations a few days before the deadline.",
          "**Look for doubles:** couples sometimes both reply. Sort the sheet by name before you give numbers to the caterer.",
        ],
      },
      { type: "h2", id: "static-dynamic", text: "Static or dynamic?" },
      {
        type: "p",
        text: "A free static code is all most invitations need. It never expires, and you can keep editing the form after printing. Choose a [dynamic code](/dynamic-qr-code-generator) if you want the same printed code to open something else later, such as directions the week before and the photo album afterwards. EndureQR's free plan includes one dynamic code. For more ideas, see [wedding QR codes](/guides/wedding-qr-codes) and [QR codes for events](/guides/qr-code-for-events).",
      },
    ],
    faq: [
      {
        q: "How do I make a QR code for an RSVP for free?",
        a: "Make a form in Google Forms, publish it for anyone with the link, copy the shortened link and paste it into a free QR code generator. Download the code and add it to your invitation.",
      },
      {
        q: "Do guests need a Google account to RSVP?",
        a: "No, as long as the form is open to anyone with the link, \"Limit to 1 response\" is off and you aren't collecting verified email addresses. Any of those settings can make guests sign in.",
      },
      {
        q: "What do you write next to an RSVP QR code?",
        a: "Say what it does and when to reply, for example \"Scan to RSVP by 1 May\". Add a phone number or short web address for guests who would rather not scan.",
      },
      {
        q: "Is it rude to use a QR code for RSVPs?",
        a: "Most guests find it easier than posting a card. For a formal event or older guests, print a phone number next to the code or include a few traditional reply cards.",
      },
      {
        q: "Can I change the RSVP form after printing the code?",
        a: "Yes. Edit the questions in the same form and the printed code still opens it. To send guests to a different page, you need a dynamic QR code.",
      },
    ],
    relatedTools: ["url", "event", "location"],
  },
  {
    slug: "spotify-playlist-qr-code",
    title: "Spotify playlist QR code: make one free in 2 minutes",
    h1: "How to make a QR code for a Spotify playlist",
    description:
      "Make a free QR code for a Spotify playlist, album or song: copy the right link, keep the playlist public so the code keeps working, and print it big enough.",
    category: "Use cases",
    published: "2026-12-12",
    updated: "2026-12-12",
    readMinutes: 6,
    summary:
      "A QR code for a Spotify playlist opens it on any phone. Here's how to copy the right link, why the playlist must stay public, how a QR code differs from a Spotify Code, and what size to print.",
    body: [
      {
        type: "p",
        text: "To make a QR code for a Spotify playlist, open the playlist, tap **⋯**, then **Share** and **Copy link**. Paste the link into a free [QR code generator](/qr-code-generator/url) and download the code. Before you print, check that the playlist is **public**: Spotify blocks private playlists, so a code that links to one stops working for everyone else.",
      },
      { type: "h2", id: "copy-link", text: "Step 1: Copy the playlist link" },
      {
        type: "p",
        text: "These steps follow Spotify's help page on [sharing from Spotify](https://support.spotify.com/us/article/share-from-spotify/). They work the same way for an album, a song, an artist or a podcast.",
      },
      {
        type: "table",
        head: ["Where", "Steps"],
        rows: [
          ["Phone or tablet", "Open the playlist, tap **⋯**, tap **Share**, then **Copy link**."],
          ["Desktop app", "Right-click the playlist (or click **⋯** next to it), choose **Share**, then **Copy link**."],
          ["Web player", "Same as the desktop app. Copying a link is the only way to share from the web player."],
        ],
      },
      {
        type: "p",
        text: "A playlist link looks like **open.spotify.com/playlist/** followed by a code. Links copied from the app often end with **?si=** and a string of letters. That part only tags the share, so you can delete it from the question mark onwards. The playlist still opens, and the QR code gets smaller and easier to scan.",
      },
      { type: "h2", id: "public", text: "Step 2: Make sure the playlist is public" },
      {
        type: "p",
        text: "Spotify's page on [playlist privacy](https://support.spotify.com/us/article/playlist-privacy-and-access/) says new playlists are public by default. A private playlist is different: \"nobody can access it, even if they have a link to it\". You can still send someone a view link to a private playlist, but those links expire after 7 days. That's fine in a chat, but it's no good on a printed card.",
      },
      {
        type: "ol",
        items: [
          "Open the playlist and tap or click **⋯** at the top.",
          "If you see **Make public**, select it. If you see **Make private**, the playlist is already public.",
          "Copy the link again after the change, then make the QR code.",
        ],
      },
      { type: "h2", id: "make", text: "Step 3: Make and test the QR code" },
      {
        type: "ol",
        items: [
          "Paste the link into the free [URL QR code generator](/qr-code-generator/url). There's no sign-up and no watermark.",
          "Add a frame that says \"Scan to listen\" or \"Our playlist\". Spotify green works for the frame, but keep the code itself dark on a light background.",
          "Download SVG or PDF for print, or PNG for a screen or a social post.",
          "Scan it with a phone that isn't logged in to your Spotify account, or ask a friend to. It should open the playlist, not an error.",
        ],
      },
      {
        type: "p",
        text: "On most phones the link opens in the Spotify app if it's installed, and on Spotify's website if it isn't.",
      },
      { type: "h2", id: "size", text: "How big to print it" },
      {
        type: "p",
        text: "A longer link needs more squares, and more squares need more space. We made codes for three versions of the same playlist link at medium error correction, and worked out how wide each must be to keep its squares at 0.5 mm, a comfortable size for phone cameras:",
      },
      {
        type: "table",
        head: ["Link in the code", "Characters", "Squares per side", "Width for 0.5 mm squares"],
        rows: [
          ["Playlist link with **?si=** removed", "56", "33 × 33", "1.7 cm"],
          ["Link as copied, with **?si=**", "76", "37 × 37", "1.9 cm"],
          ["Link with **?si=** and an extra **&pi=** tag", "96", "41 × 41", "2.1 cm"],
        ],
      },
      {
        type: "p",
        text: "So 2 to 2.5 cm (about 1 inch) is plenty for a card or a sticker, and a poster read from a few metres away needs much more. The widths don't include the blank margin, which should be four squares on every side. The [QR code size calculator](/qr-code-size-calculator) works it out for any link and distance.",
      },
      { type: "h2", id: "spotify-code", text: "QR code or Spotify Code?" },
      {
        type: "p",
        text: "Spotify has its own scannable tag, the Spotify Code: a row of bars under the cover art. On a phone, tap **⋯** on a playlist and choose **Show Spotify Code**, or make a high-resolution one at spotifycodes.com. Spotify's own steps scan it with the camera in the Spotify app (**Search**, then the camera icon). [Spotify explains how they work](https://newsroom.spotify.com/2025-08-11/how-to-use-create-and-share-spotify-codes/).",
      },
      {
        type: "table",
        head: ["", "QR code", "Spotify Code"],
        rows: [
          ["Scanned with", "Any phone's camera", "The camera in the Spotify app"],
          ["Works for people without Spotify", "Yes, it opens the playlist on the web", "They need the app first"],
          ["Logo, colours, frame", "Yes", "Spotify's colours only"],
          ["Can point somewhere else later", "Only a dynamic QR code", "No"],
          ["Best for", "Print that anyone might scan", "Sharing between Spotify users"],
        ],
      },
      { type: "h2", id: "collaborative", text: "A playlist guests can add songs to" },
      {
        type: "p",
        text: "For a party or a wedding, a collaborative playlist lets friends add, remove and reorder songs. Open the playlist, tap **⋯** and choose **Invite collaborators**. Spotify's [collaborative playlists page](https://support.spotify.com/us/article/collaborative-playlists/) says that invite link is valid for 7 days. So don't print the invite link on an invitation that goes out months ahead. Send it in a group chat the week before, and print the normal playlist link for everyone else.",
      },
      { type: "h2", id: "ideas", text: "Where a Spotify QR code works well" },
      {
        type: "ul",
        items: [
          "**Weddings and parties:** put the playlist on the invitation or the table cards. See [wedding QR codes](/guides/wedding-qr-codes) and [RSVP QR codes](/guides/rsvp-qr-code).",
          "**Gifts:** a mixtape for the digital age. Print the code on a card or inside a photo book.",
          "**Musicians and podcasters:** posters, merch and business cards that open your artist profile, album or show.",
          "**Shops and cafés:** a code that lets customers save the playlist you're known for. Playing it out loud in a business is a separate question: Spotify says it's [only for personal, non-commercial use](https://support.spotify.com/us/article/spotify-public-commercial-use/), and points businesses to a commercial music service instead.",
        ],
      },
      { type: "h2", id: "static-dynamic", text: "Static or dynamic?" },
      {
        type: "p",
        text: "A free static code is fine for one playlist. It never expires, and Spotify updates the songs inside the playlist without changing the link. Choose a [dynamic QR code](/dynamic-qr-code-generator) if you want the same printed code to open a different playlist later, such as a new one each season or each event. EndureQR's free plan includes one dynamic code.",
      },
    ],
    faq: [
      {
        q: "How do I make a QR code for a Spotify playlist for free?",
        a: "In Spotify, tap ⋯ on the playlist, then Share and Copy link. Paste the link into a free QR code generator and download the code. Make sure the playlist is public first.",
      },
      {
        q: "Why does my Spotify QR code say the playlist isn't available?",
        a: "The playlist is probably private. Spotify blocks private playlists for everyone else, even with a link. Open it, tap ⋯ and choose Make public.",
      },
      {
        q: "Do Spotify QR codes expire?",
        a: "A static QR code never expires. It keeps working as long as the playlist is public and you don't delete it. View links to private playlists and collaborator invites expire after 7 days, so don't print those.",
      },
      {
        q: "Can people without Spotify scan the code?",
        a: "Yes. The code opens the playlist in the Spotify app if they have it, or on Spotify's website if they don't. To listen, they need a Spotify account, and a free one works.",
      },
      {
        q: "What's the difference between a Spotify Code and a QR code?",
        a: "A Spotify Code is Spotify's own tag, scanned with the camera in the Spotify app. A QR code works with any phone camera, can carry your logo and frame, and can be dynamic so you can change where it points later.",
      },
    ],
    relatedTools: ["url", "text", "event"],
  },
  {
    slug: "excel-qr-code-generator",
    title: "QR codes in Excel: make one or a whole column, free",
    h1: "How to make QR codes in Excel (one cell or a whole column)",
    description:
      "Excel has no QR code function, but you can still make them: one code in a minute, a QR code on every row with a tested IMAGE formula, or a ZIP of print files.",
    category: "Use cases",
    published: "2026-12-12",
    updated: "2026-12-12",
    readMinutes: 7,
    summary:
      "Excel can't make QR codes by itself. Here are three ways that work: one code from a free generator, a formula that puts a QR code next to every row, and print-ready files from a CSV.",
    body: [
      {
        type: "p",
        text: "Excel doesn't have a built-in QR code function. For one code, copy the cell, paste it into a free [QR code generator](/qr-code-generator/url) and insert the image. For a QR code on every row, Excel for Microsoft 365 can show one with the **IMAGE** function and a free QR image service. For hundreds of print-ready files, save the sheet as a CSV and upload it to a [bulk QR code generator](/bulk-qr-code-generator).",
      },
      { type: "h2", id: "methods", text: "Three ways to make QR codes from Excel" },
      {
        type: "table",
        head: ["Method", "Best for", "Excel version", "Cost"],
        rows: [
          ["1. Copy into a generator", "One to ten codes, with your logo and frame", "Any", "Free"],
          ["2. IMAGE formula", "A QR code next to every row, inside the sheet", "Microsoft 365, Excel 2024, Excel for the web", "Free"],
          ["3. CSV upload", "Hundreds of print files, editable later", "Any (save as CSV)", "EndureQR Pro, $29 a year"],
        ],
      },
      { type: "h2", id: "one-code", text: "Method 1: Make one QR code from a cell" },
      {
        type: "ol",
        items: [
          "Click the cell with the link or text and copy it (Ctrl+C, or Cmd+C on a Mac).",
          "Paste it into the free [URL QR code generator](/qr-code-generator/url), or the [text QR code generator](/qr-code-generator/text) for anything that isn't a link.",
          "Add a logo or a frame if you like, then download a PNG.",
          "In Excel, choose **Insert**, then **Pictures**, and pick the file. Drag a corner to resize it, never a side, so it doesn't stretch.",
        ],
      },
      {
        type: "p",
        text: "This is the best way for anything you'll print: you see the code before you use it, it doesn't depend on a website loading, and nothing else in your sheet leaves your computer.",
      },
      { type: "h2", id: "formula", text: "Method 2: A QR code for every row with IMAGE" },
      {
        type: "p",
        text: "Microsoft's [IMAGE function](https://support.microsoft.com/en-us/excel/functions/image-function) shows a picture from a web address inside a cell. Point it at a free QR image service, and it shows a QR code for whatever is in the cell next to it. With your links in column A, starting in A2, type this in B2 and fill it down:",
      },
      {
        type: "code",
        text: '=IMAGE("https://api.qrserver.com/v1/create-qr-code/?size=300x300&data="&ENCODEURL(A2))',
      },
      {
        type: "p",
        text: "Make the rows taller (about 80 pixels) so the codes are big enough to see. IMAGE works in Excel for Microsoft 365 on Windows and Mac, Excel 2024, and Excel for the web. It isn't in Excel 2021, 2019 or 2016.",
      },
      { type: "h3", text: "On a Mac or in Excel for the web" },
      {
        type: "p",
        text: "**ENCODEURL** doesn't work in Excel for the web or Excel for Mac, according to [Microsoft's ENCODEURL page](https://support.microsoft.com/en-us/office/encodeurl-function-07c7fb90-7c60-4bff-8687-fac50fe33d0e). Use this version instead. It swaps out the characters that would otherwise break the link:",
      },
      {
        type: "code",
        text: '=IMAGE("https://api.qrserver.com/v1/create-qr-code/?size=300x300&data="&SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(A2,"%","%25"),"&","%26"),"#","%23"),"+","%2B")," ","%20"))',
      },
      { type: "h3", text: "Why you can't skip the encoding" },
      {
        type: "p",
        text: "We tested it. We asked the service for a QR code of **https://shop.example.com/item?id=42&ref=excel #A+B** three ways and decoded each image. With ENCODEURL, and with the SUBSTITUTE version, the code held the whole link. With the cell pasted in as it was, the code stopped at **?id=42**, because the service reads **&** as the start of its own next setting. Any link with **&** in it breaks the same way, and you won't notice until someone scans the code.",
      },
      {
        type: "tip",
        text: "The formula sends each cell's contents to api.qrserver.com, a free public service from goQR.me, every time the sheet loads the image. Don't use it for passwords, customer details or anything private, and expect blank cells when you're offline. For codes you'll print, make them with method 1 or 3.",
      },
      { type: "h2", id: "csv", text: "Method 3: Hundreds of print-ready codes from a CSV" },
      {
        type: "p",
        text: "For labels, tables, assets or products, you usually need one image file per row, named so you can find it. EndureQR's [bulk QR code generator](/bulk-qr-code-generator) does that from a CSV:",
      },
      {
        type: "ol",
        items: [
          "Put three columns in your sheet with these headings: **name**, **destination** (the link) and, if you like, **folder**.",
          "Choose **File**, then **Save As** (or **Save a Copy**), and pick **CSV UTF-8**.",
          "Upload the file on the bulk page and check the rows. You can upload up to 500 rows at a time.",
          "Download a ZIP with one print-ready SVG per row, named after the row, plus a CSV that matches each name to its short link.",
        ],
      },
      {
        type: "p",
        text: "These are [dynamic codes](/dynamic-qr-code-generator), so you can change where any of them points after printing and see its scans. Bulk creation is part of EndureQR Pro ($29 a year). If you cancel, the codes keep redirecting.",
      },
      { type: "h2", id: "contents", text: "What to put in the cells" },
      {
        type: "table",
        head: ["You want the scan to...", "Put this in the cell", "Notes"],
        rows: [
          ["Open a web page", "The full link, starting with https://", "Phones open it straight away."],
          ["Show a product code or serial number", "The code itself, e.g. SKU-10442", "Phones show the text. Your stock app has to look it up."],
          ["Join a WiFi network", "=\"WIFI:T:WPA;S:\"&B2&\";P:\"&C2&\";;\" with the network name in B and the password in C", "Don't send WiFi passwords through method 2. Use the [WiFi QR code generator](/qr-code-generator/wifi)."],
          ["Save a contact", "Use the [vCard generator](/qr-code-generator/vcard) instead", "A vCard is too long and fiddly to build in a formula."],
        ],
      },
      { type: "h2", id: "scan", text: "Check the codes before you print" },
      {
        type: "ul",
        items: [
          "Scan a few rows at random, including the longest link, with a phone camera.",
          "Print at least 2 cm (0.8 in) wide. Longer links need more; the [QR code size calculator](/qr-code-size-calculator) gives the exact size.",
          "Keep the code dark on a light background, with a blank margin around it.",
          "If you shrink a column of formula codes to fit a page, check that the smallest still scans.",
        ],
      },
    ],
    faq: [
      {
        q: "Does Excel have a QR code generator?",
        a: "No. Excel has no QR code function. You can paste a cell into a free generator, use the IMAGE function with a QR image service in Microsoft 365, or upload a CSV to a bulk generator.",
      },
      {
        q: "What is the Excel formula for a QR code?",
        a: "In Excel for Microsoft 365 on Windows: =IMAGE(\"https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=\"&ENCODEURL(A2)). On a Mac or in Excel for the web, replace ENCODEURL with SUBSTITUTE functions, because ENCODEURL isn't available there.",
      },
      {
        q: "Why doesn't the IMAGE formula work in my Excel?",
        a: "IMAGE is only in Excel for Microsoft 365, Excel 2024 and Excel for the web. In Excel 2021, 2019 or 2016, make the codes in a generator and insert them as pictures, or use a CSV upload.",
      },
      {
        q: "Does the same formula work in Google Sheets?",
        a: "Google Sheets also has IMAGE and ENCODEURL, so the Windows version of the formula works there. Make the rows taller to see the codes.",
      },
      {
        q: "Can I make QR codes for a whole list of links at once?",
        a: "Yes. Fill the IMAGE formula down the column to see them in the sheet, or save the list as a CSV with name and destination columns and upload it to a bulk generator for print-ready files.",
      },
    ],
    relatedTools: ["url", "text", "wifi"],
  },
  {
    slug: "transparent-qr-code",
    title: "Transparent background QR code: free PNG and SVG",
    h1: "How to make a QR code with a transparent background",
    description:
      "Make a free QR code with a transparent background as a PNG or SVG, no sign-up. See which formats keep transparency and which surfaces it still scans on.",
    category: "Design",
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 6,
    summary:
      "A transparent QR code has no white box around it, so it sits cleanly on a flyer, slide or packaging design. Here's how to make one free, which file formats keep the transparency, and where it will and won't scan.",
    body: [
      {
        type: "p",
        text: "To make a QR code with a transparent background, open the free [QR code generator](/qr-code-generator/url), enter your link, and under **Colour** pick **Transparent** as the background. Download it as **PNG** or **SVG**: both keep the transparency. JPEG and PDF can't, so they come out on white. Then place the code only on a light, plain part of your design, because the code now shows whatever sits behind it.",
      },
      { type: "h2", id: "how-to-make-one", text: "How to make a transparent QR code, step by step" },
      {
        type: "ol",
        items: [
          "Open the [EndureQR generator](/qr-code-generator/url) and choose what the code should open: a link, [WiFi](/qr-code-generator/wifi), a contact card or plain text.",
          "Under **Style**, pick the module and corner shapes. Rounded modules look softer on a coloured design.",
          "Under **Colour**, set **Code** to a dark colour and **Background** to **Transparent** (the chequered swatch). The preview shows a chequerboard where the background will be see-through.",
          "Optional: add a logo or a **Label** or **Circle** frame. Both keep the transparent background. The **Box** and **Pill** frames put the code on a white panel, because the code would vanish against the solid frame colour otherwise.",
          "Pick **PNG** for documents, slides and the web, or **SVG** for print and design software. Download. There's no sign-up and no watermark.",
          "Place the code in your design, then scan it from the finished file or a printed proof with two different phones.",
        ],
      },
      {
        type: "tip",
        text: "The generator shows a warning under the colour swatches when the background is transparent. That's a reminder, not an error: the code is fine, it just needs a light surface behind it.",
      },
      { type: "h2", id: "file-formats", text: "Which file formats keep a transparent background?" },
      {
        type: "p",
        text: "Transparency is stored in the file itself, so the format you download decides whether it survives.",
      },
      {
        type: "table",
        head: ["Format", "Transparent?", "Best for"],
        rows: [
          ["**PNG**", "Yes", "Word, Google Docs, PowerPoint, Canva, websites, email signatures"],
          ["**SVG**", "Yes", "Print shops, Illustrator, Figma, Inkscape: scales to any size without blur"],
          ["**JPEG**", "No: saved on white", "Photos and places where file size matters more than transparency"],
          ["**PDF** (from EndureQR)", "No: saved on white", "Sending a ready-to-print file to a print shop"],
        ],
      },
      {
        type: "p",
        text: "If you open a transparent PNG in an app and see a white box, the app is usually showing a white page behind it, not adding one. Move the code over a coloured shape to check. If a print shop asks for a PDF with a transparent code, send them the SVG instead: their software can place it into the final PDF.",
      },
      { type: "h2", id: "will-it-scan", text: "Will a transparent QR code still scan?" },
      {
        type: "p",
        text: "Yes, if the surface behind it is light and plain. A phone reads the code by comparing dark modules with the light space between them. With a transparent background, that light space is whatever your design has there. A clean white or pale area works perfectly. A dark colour, a photo or a pattern does not.",
      },
      {
        type: "p",
        text: "Contrast is the number to check. The table shows the contrast ratio between a near-black code (#0B0D12) and different backgrounds, using the same formula as the web's [WCAG colour contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) rules. The EndureQR generator warns below 3:1. For print, aim for 7:1 or more.",
      },
      {
        type: "table",
        head: ["Surface behind the code", "Contrast with a black code", "Verdict"],
        rows: [
          ["White #FFFFFF", "19.4 : 1", "Ideal"],
          ["Cream #FEF3C7", "17.5 : 1", "Ideal"],
          ["Pale blue #E0F2FE", "16.9 : 1", "Ideal"],
          ["Light grey #D1D5DB", "13.2 : 1", "Good"],
          ["Mid grey #9CA3AF", "7.7 : 1", "OK in good light; test it"],
          ["Dark grey #4B5563", "2.6 : 1", "Too low: put the code on a light panel"],
          ["Navy #1E3A8A", "1.9 : 1", "Too low: put the code on a light panel"],
          ["A photo, pattern or texture", "Varies across the code", "Avoid"],
        ],
      },
      {
        type: "p",
        text: "We also placed one of our transparent codes over a busy, photo-like pattern of light and dark blocks. Even as a perfect digital image, with no camera blur or glare, the decoder could not read it. Plain backgrounds of every colour in the table decoded from the clean file. On a real phone, low contrast fails first, so treat the table as the limit, not the target.",
      },
      {
        type: "ul",
        items: [
          "**Keep the quiet zone clear.** The code needs a margin of about 4 modules of plain, light background on every side. With a transparent code, nothing in your design should cross into that margin.",
          "**Don't invert it on a dark design.** A light-coloured code on a dark background, often called an inverted code, fails on some older phones and scanner apps. On a dark design, add a white panel behind a dark code instead.",
          "**Check the whole area, not just the centre.** A gradient behind the code can be light on one side and too dark on the other.",
        ],
      },
      { type: "h2", id: "dark-backgrounds", text: "What about a dark or photo background?" },
      {
        type: "p",
        text: "Don't print the code straight onto it. Give the code its own light panel: a white rectangle, a rounded box or a circle, at least as big as the code plus its quiet zone. In EndureQR, keep the background **White** and pick the **Circle**, **Box** or **Pill** frame, then download a PNG: the frame carries its own light panel, and everything outside the frame (around the circle, past the rounded corners) stays transparent, so the code sits neatly on a dark or busy design. Our [QR code design guide](/guides/qr-code-design-best-practices) covers colours and frames in more detail.",
      },
      { type: "h2", id: "in-other-apps", text: "Using a transparent QR code in Canva, Word and Google Docs" },
      {
        type: "ul",
        items: [
          "**Canva:** upload the PNG or SVG with **Uploads**, then drag it onto your design. Canva keeps the transparency of an uploaded file on the free plan. Downloading your whole Canva design with a transparent background is a paid feature, per [Canva's help page](https://www.canva.com/help/transparent-background/). See our [Canva QR code guide](/guides/qr-code-in-canva) for the rest.",
          "**Word and PowerPoint:** insert the PNG with **Insert → Pictures**. Set the picture to **In Front of Text** in Word if you want it to sit over a coloured shape.",
          "**Google Docs and Slides:** use **Insert → Image → Upload from computer**. Slides is the easier of the two for placing a code on a coloured background.",
          "**Websites and email:** use the PNG. Some email apps switch to dark mode and swap a white page for a dark one, which can hide a transparent code. In email, a code with a white background is the safer choice.",
        ],
      },
      {
        type: "p",
        text: "If you want words next to the code, such as \"Scan for the menu\", see [how to add text to a QR code](/guides/add-text-to-qr-code). For print sizes, the [QR code size guide](/guides/qr-code-size-for-printing) has a table by scanning distance.",
      },
      { type: "h2", id: "remove-background", text: "Can I remove the background from a QR code I already have?" },
      {
        type: "p",
        text: "You can, but it's usually quicker to make a new one. Background removal tools work on photos and often leave a faint white edge around each module or eat into the corners of the code. If you have the original link or text, paste it into the generator and download a clean transparent PNG or SVG. If the code is a dynamic one from another service, scan it to find the short link it uses, and make the new code from that same short link so its tracking keeps working.",
      },
      {
        type: "tip",
        text: "Static codes from EndureQR store your content in the pattern itself, so a transparent copy works the same as the original, forever. If you might change the destination later, a [dynamic QR code](/guides/static-vs-dynamic-qr-codes) lets you do that after printing.",
      },
    ],
    faq: [
      {
        q: "How do I make a QR code with a transparent background for free?",
        a: "Open the EndureQR generator, enter your link, choose Transparent as the background colour and download a PNG or SVG. It's free, with no sign-up and no watermark.",
      },
      {
        q: "Why does my transparent QR code have a white background?",
        a: "Either the file is a JPEG or PDF, which can't store transparency, or the app is showing a white page behind it. Download a PNG or SVG and move it over a coloured shape to check.",
      },
      {
        q: "Will a QR code with a transparent background scan?",
        a: "Yes, on a light, plain surface. Keep the contrast between the code and whatever sits behind it high, keep 4 modules of clear space around it, and never place it over a photo or a dark colour.",
      },
      {
        q: "Is PNG or SVG better for a transparent QR code?",
        a: "Use PNG for documents, slides, websites and Canva. Use SVG for print and design software, because it stays sharp at any size.",
      },
      {
        q: "Can I make a transparent QR code with a logo?",
        a: "Yes. Upload the logo in the generator and keep the background set to Transparent. The generator switches to high error correction (H) so the code still scans with the logo in the middle.",
      },
    ],
    relatedTools: ["url", "wifi", "vcard"],
  },
];
