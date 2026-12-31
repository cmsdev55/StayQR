import type { SymbologyId } from "@/components/sections/barcode-generator";
import type { GuideBlock } from "@/content/guides";

/** The barcode generator hub (/barcode-generator) and its per-type pages (/barcode-generator/<slug>). */
export type BarcodePage = {
  slug: string; // "" = the hub
  title: string; // <title>, absolute
  description: string;
  crumb: string;
  h1: string; // SectionHeading markup: *word* = accent
  intro: string;
  initial: SymbologyId;
  only?: SymbologyId[];
  body: GuideBlock[];
  faq: { q: string; a: string }[];
  updated: string;
};

const HUB: BarcodePage = {
  slug: "",
  title: "Free Barcode Generator: UPC, EAN, ISBN & Code 128",
  description:
    "Free online barcode generator for EAN-13, UPC-A, ISBN, Code 128, Code 39, ITF-14, PDF417 and Data Matrix. Download a PNG or SVG barcode, no sign-up.",
  crumb: "Barcode generator",
  h1: "Free barcode *generator*",
  intro:
    "Make EAN-13, UPC-A, ISBN, Code 128, Code 39, ITF-14, PDF417 and Data Matrix barcodes and download them as a high-resolution PNG or a vector SVG. It's free, needs no account, adds the check digit for you and runs in your browser, so nothing you type is uploaded.",
  initial: "ean13",
  updated: "2026-12-31",
  body: [
    { type: "h2", id: "which-barcode", text: "Which barcode type do you need?" },
    {
      type: "p",
      text: "The right barcode depends on who will scan it. Shops scan **EAN-13** and **UPC-A**, warehouses read **ITF-14** and **Code 128**, and ID cards and boarding passes carry **PDF417**. Pick the one your retailer, courier or software asks for.",
    },
    {
      type: "table",
      head: ["Barcode", "Holds", "Used for"],
      rows: [
        ["EAN-13", "13 digits", "Products sold in shops almost everywhere outside North America"],
        ["UPC-A", "12 digits", "Products sold in the US and Canada"],
        ["EAN-8 / UPC-E", "8 digits", "Small packs with no room for a full barcode"],
        ["[ISBN](/barcode-generator/isbn)", "ISBN + optional price", "The back cover of books"],
        ["Code 128", "Any text, very compact", "Shipping labels, inventory, serial numbers"],
        ["[Code 39](/barcode-generator/code-39)", "A–Z, 0–9 and a few symbols", "ID badges, asset tags, automotive and defence labels"],
        ["ITF-14", "14 digits", "Cartons and outer cases of products"],
        ["[PDF417](/barcode-generator/pdf417)", "Up to about 1,800 characters", "Driving licences, boarding passes, documents"],
        ["Data Matrix", "Up to about 2,300 characters", "Tiny parts, electronics, medicine packs"],
      ],
    },
    { type: "h2", id: "how-to", text: "How to make a barcode" },
    {
      type: "ol",
      items: [
        "Choose the barcode type above.",
        "Type your number or text. For EAN, UPC and ITF-14 you can leave out the last digit: the generator works out the **check digit** and shows it under the box.",
        "Choose whether to show the numbers under the bars, the bar height and the colours.",
        "Press **Download PNG** for labels, documents and websites, or **Download SVG** for print and design apps.",
        "Print one and scan it with the scanner that will really read it, such as the shop's till or your warehouse app, before you print the whole run.",
      ],
    },
    { type: "h2", id: "gs1", text: "Do I need a GS1 number to sell my product?" },
    {
      type: "p",
      text: "For shops and big marketplaces, yes. An EAN or UPC barcode is only a picture of a number, called a **GTIN**. The number itself must be licensed to your company by **GS1**, the non-profit that runs the system, through your country's GS1 office. Most big retailers and Amazon check product numbers against GS1's database, so a made-up or resold number can get a listing blocked.",
    },
    {
      type: "p",
      text: "Once you have your numbers from GS1, this generator draws the barcodes for free. For things that never go through a shop till, such as stock in your own warehouse, library books, tickets or asset tags, use **Code 128** or **Code 39** with any numbering you like: no licence is needed.",
    },
    { type: "h2", id: "png-or-svg", text: "Barcode PNG or SVG?" },
    {
      type: "ul",
      items: [
        "**PNG** is a picture made of pixels. The download is about 1,600 pixels wide, sharp enough for labels and documents printed at 300 DPI. Use it in Word, Excel, Google Docs, label software and websites. Tick **Transparent background** for a PNG without the white box.",
        "**SVG** is a vector file, so it stays sharp at any size. Use it for packaging, book covers and anything sent to a printer, in apps like Illustrator, Affinity, Inkscape, Figma or Canva.",
        "Don't stretch a PNG to make it bigger: download it again or use the SVG.",
      ],
    },
    { type: "h2", id: "printing", text: "Printing barcodes that scan" },
    {
      type: "ul",
      items: [
        "**Dark bars on a light background.** Black on white is safest. Red, orange and yellow bars vanish under a scanner's red light, and light bars on a dark background don't scan.",
        "**Keep the blank margin.** Scanners need clear space either side, called the quiet zone. The downloads include it, so don't crop it off or print text right up to the bars. The small < and > marks on EAN and ISBN barcodes show where it ends.",
        "**Don't shrink retail barcodes too far.** An EAN-13 is about 37.3 × 25.9 mm at its standard size, and GS1 allows from 80% to 200% of that. Cutting the bars shorter than standard also makes them harder to scan.",
        "**Print sharp.** On thermal label printers, match the image to the printer's resolution. Avoid glossy wrap that bends over curved bottles in a way that distorts the bars.",
      ],
    },
    { type: "h2", id: "excel", text: "Barcodes in Excel, Word or Google Sheets" },
    {
      type: "p",
      text: "Excel, Word and Google Sheets don't have a barcode maker built in. The simplest way is to download a PNG here and insert it with **Insert > Pictures**. For a long list of codes, a barcode font can turn a column of text into Code 39 (the text must start and end with *), but fonts can't work out the check digits that EAN and UPC need, so images are more reliable for retail codes.",
    },
    { type: "h2", id: "barcode-vs-qr", text: "Barcode or QR code?" },
    {
      type: "p",
      text: "A barcode stores a short number or text for a scanner to look up, which is what shops, warehouses and libraries need. A QR code holds much more, such as a full web link, WiFi details or a contact card, and any phone camera opens it. To send people to a website, a menu or a review page, make a [QR code](/qr-code-generator) instead, or a [dynamic QR code](/dynamic-qr-code-generator) if the link might change after printing.",
    },
  ],
  faq: [
    {
      q: "Is this barcode generator free?",
      a: "Yes. Every barcode type, the PNG and SVG downloads and commercial use are free, with no sign-up and no watermark.",
    },
    {
      q: "Can I use these barcodes on products I sell?",
      a: "Yes, as long as the number is yours. For shops and marketplaces the EAN or UPC number must be licensed to your company by GS1. The barcode image you make here is yours to use however you like.",
    },
    {
      q: "How do I get a barcode number for my product?",
      a: "Join your country's GS1 office (GS1 US in the United States, GS1 UK in Britain and so on). They give you a company prefix and the numbers that go with it. Then type each number here to draw the barcode.",
    },
    {
      q: "What is a check digit?",
      a: "The last digit of an EAN, UPC or ITF-14 number. It's worked out from the other digits so a scanner can tell when it misread one. Type the number without it and the generator adds it; type the full number and it checks that the last digit is right.",
    },
    {
      q: "Do barcodes expire?",
      a: "No. A barcode is just a printed pattern, so it works for as long as the print lasts. Your GS1 membership is what has to be renewed to keep the numbers licensed.",
    },
    {
      q: "Which barcode type should I use for inventory?",
      a: "Code 128 is the usual choice: it holds letters and numbers and stays compact. Code 39 is wider but older systems and some badge readers ask for it.",
    },
    {
      q: "Can I make a barcode with a transparent background?",
      a: "Yes. Tick Transparent background and download the PNG or SVG. Keep the bars dark and put it on a light surface so it still scans.",
    },
  ],
};

const ISBN: BarcodePage = {
  slug: "isbn",
  title: "Free ISBN Barcode Generator With Price Add-On",
  description:
    "Free ISBN barcode generator for book covers: ISBN-13 or ISBN-10 with the optional 5-digit price add-on. Download a print-ready SVG or PNG, no sign-up.",
  crumb: "ISBN barcode",
  h1: "ISBN barcode *generator*",
  intro:
    "Make the barcode for the back cover of your book from its ISBN, with the optional price add-on that US bookshops use. Download a vector SVG for your cover designer or printer, or a PNG. It's free, needs no account and works with ISBN-13 and ISBN-10.",
  initial: "isbn",
  only: ["isbn", "ean13"],
  updated: "2026-12-31",
  body: [
    { type: "h2", id: "what-is", text: "What is an ISBN barcode?" },
    {
      type: "p",
      text: "An ISBN barcode is an **EAN-13** barcode of your book's 13-digit ISBN, with the ISBN printed above it in readable form. ISBN-13 numbers start with 978 or 979, which tells shop scanners the product is a book. An older 10-digit ISBN is turned into its 13-digit form automatically.",
    },
    { type: "h2", id: "how-to", text: "How to make your ISBN barcode" },
    {
      type: "ol",
      items: [
        "Copy your ISBN **with its hyphens**, exactly as it appears in your ISBN record or on the copyright page, for example 978-3-16-148410-0. The hyphens split the number into its parts (prefix, country or language group, publisher, title and check digit), and their positions differ from book to book, so they can't be guessed.",
        "Add the 5-digit price add-on if your distributor or bookshops want one (see below), or leave it empty.",
        "Download the **SVG** for the cover file. Your designer or printer can scale it without losing sharpness.",
        "Place it on the back cover, usually near the bottom on the right, on a white or light area, and scan a printed proof.",
      ],
    },
    { type: "h2", id: "price-add-on", text: "The price add-on (EAN-5)" },
    {
      type: "p",
      text: "The small extra barcode to the right is a 5-digit add-on. Many US bookshops and distributors expect it. The first digit is the currency and the other four are the price:",
    },
    {
      type: "table",
      head: ["Add-on", "Means"],
      rows: [
        ["52499", "US $24.99"],
        ["51500", "US $15.00"],
        ["61999", "Canadian $19.99"],
        ["90000", "No suggested price"],
      ],
    },
    {
      type: "p",
      text: "Outside North America the add-on is often left off. If your price may change, 90000 avoids printing a price that goes out of date.",
    },
    { type: "h2", id: "get-isbn", text: "Where to get an ISBN" },
    {
      type: "p",
      text: "ISBNs come from your country's ISBN agency: Bowker in the United States, Nielsen in the UK and Ireland, and national libraries or agencies in many other countries, some of which give them free. Self-publishing platforms can also give you one, but then they're listed as the publisher. Each format of a book (paperback, hardback, ebook) needs its own ISBN, so each gets its own barcode.",
    },
    { type: "h2", id: "size", text: "ISBN barcode size on a book cover" },
    {
      type: "p",
      text: "The barcode itself is an EAN-13, which is about 37.3 × 25.9 mm at standard size, and GS1 allows from 80% to 200% of that. With the ISBN text above and a price add-on, the whole block is about 50 mm wide. Keep black bars on a white box, and leave the blank margin around it that the download includes.",
    },
  ],
  faq: [
    {
      q: "Is this ISBN barcode generator free?",
      a: "Yes, free with no sign-up and no watermark, including for books you sell.",
    },
    {
      q: "Why does it ask for the hyphens?",
      a: "The hyphens are printed above the barcode and their positions depend on your country and publisher, so they can't be worked out from the digits alone. Copy the ISBN exactly as your agency or copyright page shows it.",
    },
    {
      q: "Can I make an ISBN barcode from an ISBN-10?",
      a: "Yes. Type the 10-digit ISBN with its hyphens, such as 0-306-40615-2, and it's turned into the 13-digit 978 form that shops scan.",
    },
    {
      q: "Do I need the price add-on?",
      a: "Only if your distributor or bookshops ask for it, which is common in the US. Use 90000 if you want the add-on without a price.",
    },
    {
      q: "Does an ebook need a barcode?",
      a: "No. An ebook needs its own ISBN but no barcode, because nothing is scanned at a till.",
    },
  ],
};

const PDF417: BarcodePage = {
  slug: "pdf417",
  title: "Free PDF417 Barcode Generator (PNG & SVG)",
  description:
    "Free PDF417 barcode generator: turn text into a PDF417 2D barcode with error correction and download it as PNG or SVG. No sign-up, runs in your browser.",
  crumb: "PDF417 barcode",
  h1: "PDF417 barcode *generator*",
  intro:
    "Turn text into a PDF417 barcode, the stacked 2D code on driving licences, boarding passes and many documents, and download it as a PNG or SVG. It's free, needs no account and runs in your browser, so the text you type never leaves your device.",
  initial: "pdf417",
  only: ["pdf417", "datamatrix", "code128"],
  updated: "2026-12-31",
  body: [
    { type: "h2", id: "what-is", text: "What is a PDF417 barcode?" },
    {
      type: "p",
      text: "PDF417 is a **stacked 2D barcode**: rows of short barcodes on top of each other, so it's wide and flat rather than square. It has nothing to do with PDF files. The name stands for Portable Data File, and each symbol is 17 units long, made of 4 bars and 4 spaces. It holds up to about 1,800 characters of text and has built-in error correction, so a scratched or partly covered code can still be read.",
    },
    { type: "h2", id: "uses", text: "Where PDF417 is used" },
    {
      type: "ul",
      items: [
        "**Driving licences and ID cards** in the US and Canada, which store the holder's details in a PDF417 code on the back under the AAMVA standard.",
        "**Boarding passes**, where airlines' bar-coded boarding pass standard allows PDF417 along with Aztec and QR codes.",
        "**Shipping labels and forms**, such as some courier labels, customs and tax forms, where the whole record travels with the paper.",
        "**Documents and certificates** that need to be checked offline, because the data is in the code itself, not on a website.",
      ],
    },
    { type: "h2", id: "how-to", text: "How to make a PDF417 barcode" },
    {
      type: "ol",
      items: [
        "Type or paste your text. Line breaks are kept.",
        "Check the preview: more text makes the code longer and taller.",
        "Download the **PNG** for documents and labels, or the **SVG** for print.",
        "Scan a printed copy with the reader or app that will really use it.",
      ],
    },
    {
      type: "p",
      text: "This generator uses error correction **level 4**, a good balance between toughness and size. If the system you're making it for asks for a set format, such as a licence or a form, follow its specification exactly: readers expect fields in a fixed order.",
    },
    { type: "h2", id: "vs-qr", text: "PDF417 or QR code?" },
    {
      type: "p",
      text: "Use PDF417 when a system asks for it, or when a long, narrow strip fits better than a square, such as along the edge of a card or label. For anything people scan with their phone, a [QR code](/qr-code-generator) is better: every phone camera reads QR codes, while PDF417 usually needs a scanner app. For tiny labels, **Data Matrix** (also above) fits the same text in a smaller square.",
    },
  ],
  faq: [
    {
      q: "Is this PDF417 generator free?",
      a: "Yes, free for personal and commercial use, with no sign-up and no watermark.",
    },
    {
      q: "How much data can a PDF417 barcode hold?",
      a: "Up to about 1,850 text characters, 2,710 digits or 1,108 bytes in one symbol. In practice, keep it to what you need: shorter text makes a smaller code that scans more easily.",
    },
    {
      q: "Can phones scan PDF417?",
      a: "Most phone camera apps only open QR codes, but many free barcode scanner apps read PDF417.",
    },
    {
      q: "Can I make a driving licence barcode here?",
      a: "The generator makes any PDF417 code from text, but making or copying an ID document is illegal. Use it for your own labels, forms and test data.",
    },
  ],
};

const CODE39: BarcodePage = {
  slug: "code-39",
  title: "Free Code 39 Barcode Generator, With Check Digit",
  description:
    "Free Code 39 barcode generator for badges, asset tags and labels, with an optional mod 43 check character. Download PNG or SVG, no sign-up.",
  crumb: "Code 39 barcode",
  h1: "Code 39 barcode *generator*",
  intro:
    "Make Code 39 barcodes for ID badges, asset tags, library cards and parts labels, with an optional mod 43 check character, and download them as PNG or SVG. It's free, needs no account and runs in your browser.",
  initial: "code39",
  only: ["code39", "code128"],
  updated: "2026-12-31",
  body: [
    { type: "h2", id: "what-is", text: "What is Code 39?" },
    {
      type: "p",
      text: "Code 39, also called Code 3 of 9, is one of the oldest barcodes still in everyday use. It can hold **43 characters**: the digits 0–9, the capital letters A–Z, the space and the symbols - . $ / + %. Each character is drawn separately, so it's simple for any scanner to read, and it starts and ends with an asterisk (*) that scanners use but don't show.",
    },
    { type: "h2", id: "uses", text: "Where Code 39 is used" },
    {
      type: "ul",
      items: [
        "**ID badges and membership cards**, because nearly every scanner and door reader supports it.",
        "**Asset tags** on laptops, tools and furniture.",
        "**Automotive and defence labels**, where industry standards such as the US military's LOGMARS ask for it.",
        "**Libraries and healthcare**, in older systems and in the HIBC healthcare labelling standard.",
      ],
    },
    { type: "h2", id: "check-character", text: "The mod 43 check character" },
    {
      type: "p",
      text: "Code 39 doesn't need a check character, but some systems ask for one. Tick **Add a check character (mod 43)** and the generator adds it to the end of the barcode and the text below. The rule: give each character its value (0–9 are 0–9, A–Z are 10–35, then - . space $ / + % are 36–42), add them up, and the remainder after dividing by 43 is the check character. Only turn it on if your scanner or software expects it, or the scanned value will have an extra character at the end.",
    },
    { type: "h2", id: "vs-128", text: "Code 39 or Code 128?" },
    {
      type: "p",
      text: "Code 128 holds small letters and every keyboard symbol, and fits the same value in a much shorter barcode, so it's the better choice for new labels. Choose Code 39 when your scanner, software or industry standard asks for it, or when you need a barcode font: a Code 39 font in Word or Excel just needs the text wrapped in asterisks, like *ASSET42*.",
    },
  ],
  faq: [
    {
      q: "Is this Code 39 generator free?",
      a: "Yes, free for any use, with no sign-up and no watermark.",
    },
    {
      q: "Can Code 39 have small letters?",
      a: "Standard Code 39 has capital letters only, so the generator turns small letters into capitals. If you need small letters, use Code 128.",
    },
    {
      q: "Do I need to type the asterisks?",
      a: "No. The generator adds the start and stop asterisks itself. Only type them when you use a Code 39 font in Word or Excel.",
    },
    {
      q: "Why is my Code 39 barcode so long?",
      a: "Each character takes a fixed width, so long values make wide barcodes. Shorten the value, lower the height, or use Code 128, which is more compact.",
    },
  ],
};

export const BARCODE_HUB = HUB;
export const BARCODE_PAGES: BarcodePage[] = [ISBN, PDF417, CODE39];
export const barcodePageBySlug = (slug: string) => BARCODE_PAGES.find((p) => p.slug === slug);
