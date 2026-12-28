import type { GuideBlock } from "@/content/guides";
import type { QrTypeSlug } from "@/lib/qr-types";

/**
 * SEO landing-page copy for each free generator type (/qr-code-generator/[slug] style pages).
 * Facts here must match src/lib/qr-types.ts (what each type encodes) and the plans (free static,
 * paid dynamic). No statistics, no customer names, no competitor names.
 */


export type QrTypePage = {
  slug: QrTypeSlug;
  /** <title>, max 60 chars, include the primary keyword, e.g. "WiFi QR Code Generator: Free, No Sign-Up" */
  title: string;
  /** meta description, 140–158 chars */
  description: string;
  h1: string;
  /** 2–3 sentences under the H1 */
  intro: string;
  /** 3–4 steps for "How to create a … QR code" (used for HowTo schema) */
  steps: { title: string; body: string }[];
  /** exactly 4 */
  useCases: { title: string; body: string }[];
  /** 4–6 practical tips (printing size, contrast, testing, field-specific gotchas) */
  tips: string[];
  /** 5–6 questions people actually search for this type; answers 1–3 sentences, factual */
  faq: { q: string; a: string }[];
  /** 3–4 other slugs from the list below, most related first */
  related: QrTypeSlug[];
  /** optional long-form section under the tips (app's own code vs ours, which link to use…) */
  inDepth?: GuideBlock[];
};

export const QR_TYPE_PAGES: QrTypePage[] = [
  // ── url ──────────────────────────────────────────────────────────────
  {
    slug: "url",
    title: "URL QR Code Generator: Free, Never Expires, No Sign-Up",
    description:
      "Turn any link into a QR code for free. No sign-up, no watermark, unlimited scans and no expiry. Add your logo and colours, then download PNG, SVG or PDF.",
    h1: "URL QR code generator",
    intro:
      "A URL QR code stores a web address in the pattern itself, so any phone camera opens that page in one scan. Made with EndureQR's free generator, it is a static code with no sign-up, no watermark, no scan limit and no expiry, though it only works while the page it points to stays online. Shorter links make simpler patterns. Changing the link after printing needs a dynamic code.",
    steps: [
      { title: "Paste your link", body: "Copy the full address from your browser and paste it into the website field. Open it once to check it lands on the exact page you want, not a login screen or a search result." },
      { title: "Style the code", body: "Pick your colours, dot and corner styles, and add your logo or a \"Scan me\" frame. Keep the dots clearly darker than the background so every phone can read them." },
      { title: "Test the preview", body: "Scan the preview with your phone's camera before you download. If you can, try both an iPhone and an Android phone." },
      { title: "Download", body: "Choose SVG or PDF for print, or PNG or JPEG for websites, slides and documents. Sizes run from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Packaging and labels", body: "Link to setup guides, ingredients or care instructions without crowding the box with small print." },
      { title: "Posters and flyers", body: "Send people to a ticket page, sign-up form or menu instead of asking them to type an address from a wall." },
      { title: "Business cards", body: "Point to your portfolio or booking page so new contacts land on your work, not just your name." },
      { title: "Slides and handouts", body: "Put a code on your last slide so the audience can open the resources page while you're still talking." },
    ],
    tips: [
      "Shorter links make simpler codes. A long address full of tracking parameters creates a denser pattern that has to be printed larger to scan well.",
      "Print the code at least 2 cm (0.8 in) wide on a card or label. For posters, allow roughly 1 cm of code for every 10 cm of scanning distance.",
      "Use a dark colour on a light background. Light codes on dark backgrounds fail on some phone cameras.",
      "Leave a clear margin around the code. Text or artwork pressed against its edges makes it harder to scan.",
      "Link to a page you control and expect to keep. A free static code can't be pointed somewhere new once it's printed.",
      "Check the page works well on a phone. The scan is only as good as the page it opens.",
    ],
    faq: [
      { q: "Do free URL QR codes expire?", a: "No. A static code stores the link inside the pattern itself, so there's nothing to switch off. It works for as long as the website it points to is online." },
      { q: "Is there a scan limit?", a: "No. Static codes from the free generator have unlimited scans." },
      { q: "Does this QR code use a redirect?", a: "No. A free static code from this generator holds your link itself, with no redirect or short link in between, so phones open your website directly and nothing can switch it off. Only dynamic codes go through a short redirect link, which is what lets you change them later." },
      { q: "Can I change the link after printing?", a: "Not on a static code, because the link is part of the pattern. If you need to change it later, a dynamic code (Pro, $29 a year) lets you edit the destination after printing and keeps working even if you cancel." },
      { q: "Can I see how many people scanned my code?", a: "Static codes open the link directly, so they can't count scans. Dynamic codes include scan analytics by city, device and time." },
      { q: "Which file format should I download?", a: "SVG or PDF for print, because they stay sharp at any size. PNG or JPEG work well on websites, in emails and in documents." },
      { q: "Will adding a logo stop the code from scanning?", a: "Not if the logo is kept small and centred. QR codes have built-in error correction, but always scan the final design before you print it." },
    ],
    related: ["text", "youtube", "instagram", "paypal"],
    inDepth: [
      { type: "h2", id: "pdf-or-document", text: "QR code for a PDF, document or file" },
      {
        type: "p",
        text: "A QR code can't hold a file, only a link to it. Put the file online somewhere anyone can open it, copy that link and paste it above as a URL code. The step-by-step guides cover the details: [PDF to QR code](/guides/qr-code-for-pdf) (Google Drive, Dropbox or your own website) and [QR code for a Google Doc, Sheet or Drive file](/guides/qr-code-for-google-doc) (sharing settings, so people don't see \"You need access\").",
      },
      {
        type: "ul",
        items: [
          "**Check the link in a private window** before you print. If it asks you to sign in or request access, the people scanning will see the same.",
          "**Keep the address when you update the file.** Replacing the file under the same link keeps a printed code working; uploading a new copy with a new link breaks it.",
          "**If the file will move,** use a [dynamic QR code](/dynamic-qr-code-generator) so you can point the printed code at the new link later.",
        ],
      },
    ],
  },

  // ── text ─────────────────────────────────────────────────────────────
  {
    slug: "text",
    title: "Text to QR Code Generator: Free Plain-Text QR Codes",
    description:
      "Put a short message inside a QR code. It shows on screen when scanned and works with no internet. Free, no sign-up, no watermark, up to 300 characters.",
    h1: "Text QR code generator",
    intro:
      "A text QR code stores a short plain-text message in the pattern, and a phone shows that message on screen when it scans the code. Nothing opens and no internet is needed, because the words are inside the code. EndureQR's free text codes hold up to 300 characters; the QR standard allows far more, about 3 KB, but long messages make dense patterns that are hard to scan from print.",
    steps: [
      { title: "Write your message", body: "Type up to 300 characters into the text field. Words, numbers and line breaks all work." },
      { title: "Style it", body: "Add your colours, logo or a \"Scan me\" frame. Simple styling helps, because longer messages already make a busier pattern." },
      { title: "Scan and proofread", body: "Scan the preview and read the message on your phone. Fix typos now, because the text can't be edited once the code is printed." },
      { title: "Download", body: "Save it as PNG, JPEG, SVG or PDF, at any size from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Equipment and asset labels", body: "Store a serial number, a short set of instructions or an internal extension on a sticker that never needs a network." },
      { title: "Treasure hunts and games", body: "Hide clues in codes around a classroom, office or garden. Each scan reveals the next hint, with no website to build." },
      { title: "Notes beside objects", body: "Add a short description next to an exhibit, plant or product for people who want more than the label shows." },
      { title: "Places with no signal", body: "Basements, boats and remote sites: a text code still shows its message where there's no mobile data." },
    ],
    tips: [
      "Keep it short. Every extra character adds dots, so a 300-character message needs printing larger than a 30-character one, ideally at least 3 cm (1.2 in) wide.",
      "If you want a link to open, use a URL code instead. A link pasted into a text code may show as plain text rather than a tappable link.",
      "Don't store anything private. Anyone who scans the code can read the whole message.",
      "Put the most important words first. Some phones show the text in a small preview before the full message.",
      "Emoji and accented letters may display differently on older phones. If you use them, scan on more than one device.",
    ],
    faq: [
      { q: "How much text can a QR code hold?", a: "EndureQR's text codes take up to 300 characters. QR codes can technically hold more, but long messages produce dense patterns that are hard to scan from print." },
      { q: "Does a text QR code need internet to work?", a: "No. The message is stored in the pattern, so the phone can show it with no signal or WiFi." },
      { q: "What happens when someone scans a text QR code?", a: "The phone shows the message on screen. It doesn't open a website or an app." },
      { q: "Can I edit the text after printing?", a: "No. The text is part of the pattern, so changing it means making a new code. For content you'll want to update, point a URL code at a page you control instead." },
      { q: "Do text QR codes expire?", a: "No. They work for as long as the printed code is readable, with no scan limit." },
    ],
    inDepth: [
      { type: "h3", id: "text-to-qr-code", text: "Text To QR Code" },
      { type: "h4", id: "what-actually-happens-when-a-phone-reads-a-text", text: "What Actually Happens When A Phone Reads A Text QR Code" },
      { type: "p", text: "The surprising part of a text QR code is what it skips. There are no **redirects**, no **external server** and no **landing page**. The **scannable pattern** holds every letter, and the **phone screen** displays them." },
      { type: "p", text: "Because the **black-and-white grid** carries the **plain text** itself, the code works **100% offline**. Our decoding tests ran on a laptop with no network, which is exactly how a phone treats it: camera, decoder, message." },
      { type: "p", text: "**Offline** design has a **privacy** side people overlook. **No server** is contacted, so nobody logs **scan locations** or **device details**. The flip side is that anyone with a camera reads everything, so keep secrets out." },
      { type: "p", text: "It explains why text **codes** are **[always static](/guides/static-vs-dynamic-qr-codes)**. The **words** are the **pattern**, so changing one letter rearranges the squares. A **dynamic QR code** stores a link instead, which is why only links can change." },
      { type: "p", text: "Phones present the result differently. Some show a small preview banner, others open a text box with copy or search options. Put the most important **words** first, because a short preview can hide the rest." },
      { type: "h4", id: "how-much-text-fits-and-how-much-should", text: "How Much Text Fits, And How Much Should" },
      { type: "p", text: "Many generators quote **4,296 alphanumeric characters**, but that mode only covers **digits**, capital letters and a few symbols. Ordinary **sentences** with lower-case letters use byte mode, where a **[Version 40](/guides/what-is-a-qr-code#versions-and-capacity)** code stops at **2,953 bytes**." },
      { type: "p", text: "Bytes and characters are not quite the same thing either. In **UTF-8**, plain English letters take one byte each, most **accented characters** take two, and most **emojis** take four, so emoji-heavy **messages** fill **codes** quickly." },
      { type: "p", text: "The limit is the camera, not the standard. More text creates a **high-density grid** of tiny squares, and tiny squares need a **larger print size**. That is why EndureQR caps text **codes** at **300 characters**." },
      { type: "p", text: "Try a comparison. **SAVE20** produces an open, **low-density grid** you can **scan from a distance**. A **long paragraph** near the cap produces a crowded **pattern** that needs about 3 cm on paper and steady hands." },
      { type: "p", text: "If you are tempted to squeeze a manual into one code, stop. Past a few hundred characters, a **[URL QR code](/qr-code-generator/url)** pointing at a web page is kinder to readers and far easier to **scan**." },
      { type: "h4", id: "text-qr-code-or-url-qr-code-decide-before-you-pr", text: "Text QR Code Or URL QR Code: Decide Before You Print" },
      { type: "p", text: "The difference is **where the information is stored**. A text code keeps the message inside the **pattern**, while a URL code stores an **address** and fetches the content online. Everything else follows from that choice." },
      { type: "p", text: "Choose text when the content is short, **permanent** and useful without a signal: a **batch number**, a **Wi-Fi password** **note** for staff, **care instructions** on a tag, or **warranty details** printed once and never changed." },
      { type: "p", text: "Choose a URL code when content changes often, runs long, needs **images** or **video**, or asks people to **complete an action** like **filling out a form**. Those jobs need a web page behind the code." },
      { type: "p", text: "Need editable **words** **after printing**? That calls for a **[dynamic QR code](/dynamic-qr-code-generator)**, where the printed code holds a link and you change its destination. You can also **track scan counts**, which text **codes** never offer." },
      { type: "p", text: "A hybrid works well on **product packaging**. **Print** a text code with the essential **product specifications** and a URL code beside it for the full guide. **Label** both, so shoppers know which one does what." },
      { type: "h4", id: "where-plain-text-qr-codes-quietly-earn-their-pla", text: "Where Plain Text QR Codes Quietly Earn Their Place" },
      { type: "p", text: "**Equipment labels** and **asset labels** are the classic home. A **serial number**, short **maintenance notes** or an internal phone extension sit on a **sticker** that still reads in plant rooms where **cellular data** never reaches." },
      { type: "p", text: "Shops use them for **coupon codes**. A **discount code** hidden behind a **scan** feels like a reward, and there is **no app download** or **account sign-in** in the way, which keeps the checkout queue moving." },
      { type: "p", text: "Teachers and event organisers use them for games. **Classroom prompts** or treasure hunt clues around a room reveal the next step with each **scan**, with no **website** to build and nothing for anyone to install." },
      { type: "p", text: "**Verification** is a lesser-known job. A printed **number** is easy to change with a pen, but the same **number** encoded beside it is harder to fake, so inspectors **in the field** get a second check." },
      { type: "p", text: "Then come personal touches: a **gift tag** with a hidden **note**, an **assembly instruction** taped inside a flat-pack box, or a welcome message at a **small event**. Short, **permanent** and **offline** is where text shines." },
      { type: "h4", id: "printing-a-text-qr-code-that-scans-the-first-tim", text: "Printing A Text QR Code That Scans The First Time" },
      { type: "p", text: "Size follows distance. A code should be roughly a tenth as wide as the scanning distance, the **[10:1 scan-distance-to-size ratio](/qr-code-size-calculator)**, and at least 2 cm on close-up items such as **labels**, **cards** and swing **tags**." },
      { type: "p", text: "Keep strong **dark-on-light contrast** and a clear **quiet zone** on all **four edges**. DENSO WAVE, which invented the QR code, specifies a margin four modules wide, and busy backgrounds creeping into it cause many failures." },
      { type: "p", text: "Turn on **higher error correction** for **tags** that get handled. In our own [damage test](/blog/qr-code-damage-test), level H **codes** survived a 19% **sticker** over the middle, yet every code failed once a corner square was covered." },
      { type: "p", text: "A **thermal label printer** needs extra care. It prints lower contrast than an office printer and the paper fades, so **print** larger, raise the darkness setting and **scan** a real **label** rather than the screen." },
      { type: "p", text: "Finally, test the way your readers will. **Scan** the **printed proof** with the **built-in camera** on an iPhone and an **Android** phone, not a **dedicated scanner app**, and proofread every **word** before **mass production** starts." },
      { type: "h4", id: "what-you-can-actually-put-inside-a-text-qr-code", text: "What You Can Actually Put Inside A Text QR Code" },
      { type: "p", text: "Almost **any text** works: **simple words**, **sentences**, **phrases**, **short paragraphs**, **digits** and **special characters**. The **QR code with text** stores **raw text** exactly as typed, so **every character**, space and line break comes back **unchanged**." },
      { type: "p", text: "**Numeric information** suits it best. **Serial numbers**, **item codes**, **SKU codes**, **reference IDs** and **internal codes** are short, so the **pattern** stays open. A single **number** or **string** scans faster than **descriptions** or long **messages**." },
      { type: "p", text: "**Instructions** are the other big family. **Usage steps**, **safety instructions**, **product care steps**, **operational guidelines** and **internal notes** fit neatly, as long as each one reads like a **short note** rather than a **full manual**." },
      { type: "p", text: "Teachers lean on **educational prompts** and **classroom activities**, while venues **print** **event details**, **offline notices** or **Wi-Fi instructions** for staff. Each works as one of those **short information blocks** people read in seconds and remember." },
      { type: "p", text: "Whatever goes in the **text field**, **test before printing**. **Short offline messages** and **labels** with **any text** you like will **view instantly** on most phones, but a quick **scan** catches typos before the **print** run." },
      { type: "h4", id: "making-one-in-four-steps-and-about-a-minute", text: "Making One In Four Steps And About A Minute" },
      { type: "p", text: "With our **text QR code generator**, it takes **four steps** and **about a minute**. **Select plain text**, **type or paste** the message into the **message field**, adjust the design, then **download**. **No sign-up** is needed." },
      { type: "p", text: "**Customize the design** to match your **branding** without hurting the **scan**. Pick **colors** and a **background** with strong contrast, add a **logo**, or choose a **frame** with **text below** the code, such as **Scan** me." },
      { type: "p", text: "A **logo** covers some squares, so the **generator** switches **error correction** to level H automatically. That keeps the **cleanest pattern** possible for a **permanent offline code**, even when **design elements** sit on top of it." },
      { type: "p", text: "**Download** formats depend on the job. A **PNG** or **JPG** **image file** suits **digital placements** on any **computer** or **device**, while **SVG** and **PDF** **vectors** stay sharp for **large-format print** and a **professional print shop**." },
      { type: "p", text: "Before you **share digitally** or **print on materials**, run a **test-scan** on **iOS** and **Android cameras**, then a **test print**. Nothing can be changed afterwards, so this **note** to yourself matters: proofread twice, then **encode**." },
      { type: "h4", id: "why-offline-text-beats-a-web-page-for-some-jobs", text: "Why Offline Text Beats A Web Page For Some Jobs" },
      { type: "p", text: "A text code has no **web server**, no **hosted page** and no **destination pages** behind it. The message is **stored inside the QR code**, so there is no **upkeep**, **infrastructure** or **maintenance** to pay for." },
      { type: "p", text: "That makes it the code that **always works** where reception is unreliable: **basements**, **elevators**, **warehouses**, **factories**, **remote locations** and **flights**. With no **cellular signal** and **no internet connection**, the message still appears on screen instantly." },
      { type: "p", text: "Speed is the quiet advantage. People **share text instantly** and **view immediately**, which makes **quick information sharing** **simple**. **Offline messages** are **lightweight**, because there is **no web page** loading, **no redirect server** and no waiting." },
      { type: "p", text: "Text **codes** are also **faster to generate** **at scale**. **Hundreds of codes** for **tags** or **labels** need no links set up, and **information that never changes** stays **unchanged** for as long as the **print** survives." },
      { type: "p", text: "Some people call that limitation a weakness. **Set in stone** sounds rigid, yet for a fixed warning sign or a museum **label** it is exactly the point: nobody can break it by moving a page." },
      { type: "h4", id: "privacy-passwords-and-what-never-belongs-in-plai", text: "Privacy, Passwords And What Never Belongs In Plain Text" },
      { type: "p", text: "**Privacy** cuts both ways with **plain text**. Because **no server** is involved, there is **no record** of who scanned or where, which suits **privacy-sensitive** uses such as a **personal note** left with a birthday gift." },
      { type: "p", text: "The same openness is the risk. Anyone with a camera can read the message, so **confidential** details, **sensitive personal data**, **passwords** for important accounts or a home **address** should never sit in a text code." },
      { type: "p", text: "There is also no **access control** at all. Some services offer **password-protected** **codes** that ask for a **passcode** before showing content, but that needs a server, which means a link, not a **plain text** code." },
      { type: "p", text: "**Hidden codes** are fine when the stakes are low: a treasure hunt answer, a puzzle clue or a guest network **note**. If losing the secret would cost money or trust, keep it off the code." },
      { type: "p", text: "A useful habit is to **scan** your finished code with a stranger's eyes. If you would be uncomfortable seeing that text pinned to a public notice board, it does not belong in **plain text** either." },
      { type: "h4", id: "text-wi-fi-pdf-or-link-picking-the-right-qr-type", text: "Text, Wi-Fi, PDF Or Link: Picking The Right QR Type" },
      { type: "p", text: "A text code **displays the encoded text** and **does not open a web page**, **unless the encoded text itself is a URL**. To **redirect users to the web**, a **dedicated QR type** does it better." },
      { type: "p", text: "Choose a link when you have a **large amount of content**, a **lot of information**, or **frequently updated content**. **Host the content online** and the code sends people to a **live webpage** or **online destination**." },
      { type: "p", text: "If people need to **join Wi-Fi**, a **[Wi-Fi QR code](/qr-code-generator/wifi)** lets phones **join a network** in **one tap**. To **download a file** such as a **full manual**, a **[PDF QR code](/guides/qr-code-for-pdf)** points at the file." },
      { type: "p", text: "**Contact information**, a **phone number**, an **email** or your **name** and **profile** belong in a [contact card code](/qr-code-generator/vcard). A **location** with **latitude** and **longitude** **coordinates** should open a **map application**, which a **[location](/qr-code-generator/location)** code does." },
      { type: "p", text: "Keep **plain text** for **permanent offline text**. If the **message may change**, or **information changes frequently** **after printing**, use a **dynamic** link instead, because you cannot **change after printing** what lives inside the **pattern** itself." },
      { type: "h4", id: "action-prefixes-that-turn-text-into-a-call-messa", text: "Action Prefixes That Turn Text Into A Call, Message Or Email" },
      { type: "p", text: "Here is something most generators never mention: a few **action prefixes** turn **plain text** into **native phone actions**. The phone reads the start of the text and offers to call, message or write an **email**." },
      { type: "p", text: "Starting the text with **tel:** followed by a **phone number**, such as **tel:**+442079460321, opens the **dialer** with the **number** ready. Nothing dials by itself; the person still has to tap call on their own **handset**." },
      { type: "p", text: "The **smsto:** prefix **pre-fills** a message, for example **smsto:**+447700900123:JOIN, which fills in the **recipient** and the text. A **mailto:** prefix opens a **draft email**, and adding a **subject** line saves the reader from typing it." },
      { type: "p", text: "Behaviour varies a little between handsets and camera apps, which is why dedicated phone, SMS and **email** **codes** exist. They write these prefixes for you in the formats phones recognise, so the action works consistently." },
      { type: "p", text: "Prefixes are worth knowing when you troubleshoot. If a scanned code shows **tel:** or **mailto:** as plain **words** instead of acting, the **scanner** app is reading it as text, so try the phone's own camera." },
      { type: "h4", id: "retail-packaging-and-product-labels", text: "Retail, Packaging And Product Labels" },
      { type: "p", text: "**Retail promotions** love text **codes** because the **coupon** lives inside it. A **six-digit coupon code** on a **flyer**, **poster** or **product display** appears after **one tap**, ready to **redeem** at the till without any account." },
      { type: "p", text: "**Discount coupons** work best with a short **description** beside the code, such as **Scan** for your discount. An **actionable** line tells shoppers what they get, and people **scan more frequently** when they know the reward." },
      { type: "p", text: "**Packaging** is the other natural home. **Offer terms**, **terms and conditions** or **usage instructions** that would **clutter** a **product label** can move into a code, keeping the printed **label** clean while the details stay readable." },
      { type: "p", text: "**Consumer electronics** brands often **print** model and **batch** details on a small **sticker** or **decal**. A text code beside the printed figures gives support staff the exact **string** without squinting at type on the **label**." },
      { type: "p", text: "**Posters**, **cards** and **manuals** can carry text **codes** too, but stay realistic. If the text needs updating every season, a link to a page you control will save you **reprinting** thousands of packs later on." },
      { type: "h4", id: "warehouses-inventory-and-handheld-scanners", text: "Warehouses, Inventory And Handheld Scanners" },
      { type: "p", text: "In a **warehouse** the phone is often not the reader. A **handheld 2D barcode scanner** or **2D area-imager scanners** read the code and type the **exact text string** into an **inventory** system or **POS field**." },
      { type: "p", text: "That makes text **codes** a tidy way to carry **equipment IDs**, **internal reference numbers** and other **IDs** on **warehouse labels**. The **scanner** simply types what is encoded, so there is nothing extra to configure anywhere." },
      { type: "p", text: "Industrial **labels** take a real beating. **Scuffs**, **grease** and **outdoor weather** wear printed **codes** down, so **outdoor tags** and anything likely to be **scuffed** should use **higher error correction** and sit under a protective laminate." },
      { type: "p", text: "**Codes** also help with **anti-counterfeit** checks. **Vehicle permit decals** could carry their **permit number**, **VIN** and **expiration date**, so **enforcement officers** can see whether the printed **numbers** have been **altered** or **copied** from another **decal**." },
      { type: "p", text: "The logic: printed figures can be changed with a pen, but **counterfeits** rarely bother to match the encoded copy. The code becomes a second **source of truth** that takes seconds to compare **in the field**." },
      { type: "h4", id: "schools-events-and-exhibitions", text: "Schools, Events And Exhibitions" },
      { type: "p", text: "**Educational institutes** use text **codes** on **classroom materials**, worksheets and **notices**. A teacher can **print** **practical examples**, answers or extra hints that students reveal with a **scan**, so the page itself stays uncluttered and focused." },
      { type: "p", text: "**Events** and **exhibitions** use them for short **labels** next to objects. Visitors **scan** for the title, the maker and one or two lines of **background**, while the wall stays clean for the work on **display**." },
      { type: "p", text: "Office life has its own **practical examples**. A **sticker** saying **return this package to reception**, a **setup instruction** on a shared printer, or a **one-time message** for a team day is **immediately readable** after scanning." },
      { type: "p", text: "These **codes** work because each holds a **short piece of information** that **does not need to change**. When the content needs updating, or you want replies, a link to a **form** is the better choice." },
      { type: "p", text: "**Digital files** and **documents** can carry text **codes** as well, for example a reference code in a slide deck. Readers point a phone at the screen and copy the text, instead of typing a **string**." },
      { type: "h4", id: "testing-sizing-and-print-checks-before-the-full", text: "Testing, Sizing And Print Checks Before The Full Run" },
      { type: "p", text: "Get it right the **first time** by testing at the **final print size**. A code that scans from a **laptop screen** can fail at **1 cm** on a **product label**, so check the **smallest size**." },
      { type: "p", text: "Stay well under the **300-character limit** for anything **scanned quickly**. **Dense text** creates **denser squares**, takes longer to **read on-screen**, and an **abandoned scan** means a lost reader, so **keep under 300 characters** whenever possible." },
      { type: "p", text: "Use **sample text** of different **character lengths** to **test your scanner**, **camera distance** and **print contrast**. Comparing **scan speed** across **short text** and long text reveals **module density** changes before committing to a **print batch**." },
      { type: "p", text: "**Codes** on **small labels** or **printed cards** need at least **2 × 2 cm**, about **0.8 × 0.8 in**. **Smaller labels** and **older phone cameras** struggle to **focus instantly**, so a **printed proof** beats estimates." },
      { type: "p", text: "**Scan** the proof with **native camera apps** on different devices, the way **real-world readers** do. Only after it passes should **production** start, and go **static only if the message will never change**; otherwise **start dynamic**." },
      { type: "h4", id: "static-free-and-never-expiring-what-that-really", text: "Static, Free And Never Expiring: What That Really Means" },
      { type: "p", text: "A **plain text QR code** is **always static**. With **characters built into the pattern**, the **encoded text cannot be changed**, it **cannot be edited after printing**, and you **create a new text QR code** instead." },
      { type: "p", text: "The upside: permanence. A **static** code **never expires**, offers **unlimited scans** and works for as long as the **print** is readable, because the text is **stored directly inside the QR pattern** with nothing to renew." },
      { type: "p", text: "There is no way to **upgrade later**. If you need **edits**, **scan tracking** or the chance to **update a message** **after printing**, start with a **dynamic** link code, since a printed **static** code cannot change." },
      { type: "p", text: "**Dynamic codes** add **scan analytics**, such as **locations** and **device types**, and let you **update the text later** **without reprinting**. EndureQR's **free** account includes one, so you can test it before deciding on anything bigger." },
      { type: "p", text: "When choosing the **best text QR code generator**, look for a **tool** that **converts text** **free**, needs **no sign-up** and offers **custom colors**, **logos** and **PDF vector downloads**. Good **QR code design** helps scanning too." },
      { type: "h4", id: "how-people-share-and-scan-text-codes", text: "How People Share And Scan Text Codes" },
      { type: "p", text: "Most people need no **app to scan**. **Android** and **iOS devices** read **codes** with the built-in **smartphone camera**, and the text **appears after scanning**. Some readers prefer a **scanning app**, **compatible** with the same **codes**." },
      { type: "p", text: "Because the message is **encoded directly** in the **black-and-white pattern**, a **scanner** or **text reader** can **view the attached text** instantly, **offline**. That **simplicity** and **efficiency** is why text **codes** suit **accessibility** **notes** and reminders." },
      { type: "p", text: "To share a **QR code with text** inside, send the **image file**. If you want to **text a QR code to someone**, attach the **PNG**; they can **scan** it from another screen or open it." },
      { type: "p", text: "People often ask how to **scan** a **QR code with text** below it. The caption is only for humans, so the camera reads the **pattern** and ignores the **words**, so the caption can say anything." },
      { type: "p", text: "**Instant information** is the whole appeal of the **digitized** notice. **One scan**, **no link** and **no internet**, and the **short message** is on the screen, ready to copy, **convert** or **display** wherever it is needed." },
      { type: "h4", id: "quick-answers-to-the-questions-people-ask-most", text: "Quick Answers To The Questions People Ask Most" },
      { type: "p", text: "Can you **convert text to QR code online** for **free**? Yes. **Enter your text**, **generate** the code, **customize** the colours and **shape**, then **download** it. Each **static QR code** made this way will **never expire**." },
      { type: "p", text: "How long can **messages** be? Our limit is **300 characters**, **including spaces**, more than one **post** of **280 characters**. The **QR code specification** allows more, but **UTF-8 text** with **extra bytes** may not **scan cleanly**." },
      { type: "p", text: "Can you **edit later** or **upgrade to dynamic**? No. You **can't change** the **linked text** once it is printed, so check the wording **before printing**, **scan from different devices**, and then send the **full run**." },
      { type: "p", text: "Will **phone cameras** and a **2D barcode scanner** read it? Yes, they **view the text instantly** as **offline text**. It cannot **open a webpage**, a **blog** or **social media**, and it will never track scans." },
      { type: "p", text: "Searches like **share QR code with text inside** or **scan QR code with text below** have **simple** answers: send the image for **digital use**, and point the phone camera at the **pattern** for **quick access**." },
    ],
    related: ["url", "wifi", "vcard", "email"],
  },

  // ── wifi ─────────────────────────────────────────────────────────────
  {
    slug: "wifi",
    title: "WiFi QR Code Generator: Free, Private, No Sign-Up",
    description:
      "Make a WiFi QR code guests join in one scan, no password to type. Your password never leaves your browser. Works on iPhone and Android. Free, no sign-up.",
    h1: "WiFi QR code generator",
    intro:
      "A WiFi QR code stores your network name, password and security type as text in the format WIFI:T:WPA;S:NetworkName;P:password;; which iPhone and Android cameras recognise and offer to join. Nobody types the password, and reading the code needs no internet. Because the password is inside the code, anyone who can see it can join, so use a guest network and reprint whenever the password changes.",
    steps: [
      { title: "Enter the network name", body: "Type the network name (SSID) exactly as it appears in your phone's WiFi list. Capital letters and spaces count." },
      { title: "Add the password and security type", body: "Enter the password and choose WPA/WPA2/WPA3, WEP, or none for an open network. Turn on hidden network if your router doesn't broadcast its name." },
      { title: "Style and test", body: "Add your colours, logo or a \"Scan me\" frame, then scan the preview and check that your phone offers to join." },
      { title: "Download and print", body: "Download PDF or PNG and print it for the wall, the table or the welcome folder." },
    ],
    useCases: [
      { title: "Holiday rentals and guesthouses", body: "Frame the code by the door or in the welcome book so guests are online before they've unpacked." },
      { title: "Cafés and restaurants", body: "Put it on table cards or the counter instead of writing the password on a chalkboard and repeating it all day." },
      { title: "Offices and meeting rooms", body: "Give visitors guest network access at reception without anyone walking them through the settings." },
      { title: "At home", body: "Stick it on the fridge or inside a cupboard door for friends, family and babysitters." },
    ],
    tips: [
      "Use a guest network. Anyone with the code can join, and a QR reader app can display the password, so treat the printed code like the password itself.",
      "Change the password, change the code. The password is stored inside the code, so reprint whenever you update your router.",
      "Match the security type to your router. If the code says WEP and the router uses WPA2, phones won't connect.",
      "EndureQR escapes symbols such as ; : , and \" in passwords, but phones vary, so test the printed code on both an iPhone and an Android phone.",
      "Print it at least 3 cm (1.2 in) wide on a table card, and larger on a wall sign that people scan from across the room.",
      "Write the network name in plain text under the code so people know which network they're joining.",
    ],
    faq: [
      { q: "How do I scan a WiFi QR code on iPhone?", a: "Open the Camera app, point it at the code and tap the banner that appears. The iPhone asks to join the network and connects without anyone typing the password." },
      { q: "Does it work on Android?", a: "Yes. Most Android phones read WiFi codes from the camera. On some models you scan from the WiFi settings screen or with Google Lens instead." },
      { q: "Does it work with WPA3 or hidden networks?", a: "Yes. EndureQR supports WPA, WPA2 and WPA3 personal networks, WEP, open networks and hidden networks. It doesn't support WPA-Enterprise networks that need a username." },
      { q: "Can I make a WiFi QR code without a password?", a: "Yes, for an open network. Choose None (open network) as the security type and any password is left out; the code holds only the network name, so phones join without asking for one. A network that has a password needs it in the code, because the phone can't join without it." },
      { q: "Is a WiFi QR code secure?", a: "It's as secure as sharing the password, because the password is inside the code. Use a guest network and display the code only where guests can see it." },
      { q: "What happens if I change my WiFi password?", a: "The old code stops working, because it holds the old password. Make a new code with the new password and reprint it." },
      { q: "Do I need internet to scan it?", a: "No. The details are stored in the code, so a phone can read it and join the network without mobile data." },
    ],
    related: ["text", "vcard", "location"],
  },

  // ── vcard ────────────────────────────────────────────────────────────
  {
    slug: "vcard",
    title: "vCard QR Code Generator: Free Contact QR Codes",
    description:
      "Create a vCard QR code that saves your name, phone, email and company to contacts in one scan. Free, no sign-up, no watermark, and the code never expires.",
    h1: "vCard QR code generator",
    intro:
      "A vCard QR code stores a contact card, with your name, phone, email, company, job title, website, LinkedIn profile and address, in the vCard 3.0 text format defined in RFC 2426. When scanned, iPhone and Android phones show the details and offer to save them to contacts, with no internet needed. The details are fixed once printed, and each extra field adds modules, so include only what people need.",
    steps: [
      { title: "Fill in your details", body: "Enter your name, phone, email, company, job title, website and address. Leave out anything you don't want strangers to have." },
      { title: "Check the formats", body: "Write your phone number with the + and country code so it works for contacts abroad, and double-check the spelling of your email address." },
      { title: "Style it to match your card", body: "Use your brand colours and logo. A \"Scan me\" frame helps when the code sits beside other text." },
      { title: "Test and download", body: "Scan the preview, tap Add to contacts and check every field lands in the right place. Download SVG or PDF for your printer." },
    ],
    useCases: [
      { title: "Business cards", body: "Put the code on the back so new contacts save you in seconds instead of typing from the card later, or never." },
      { title: "Conference badges and stands", body: "Let people at a busy stand save your details while the conversation is still going." },
      { title: "Email signatures and slides", body: "Add the code as an image so people on a video call can scan it straight from their screen." },
      { title: "Reception and service desks", body: "Display a code with the main office number and email so visitors leave with the right details." },
    ],
    tips: [
      "Fewer fields make a simpler code. If you fill in everything, print it larger: at least 2.5 cm (1 in) on a business card.",
      "Always use the + country code. Without it, the number may not dial correctly from another country.",
      "Scan with both an iPhone and an Android phone. Contacts apps lay out fields slightly differently, and it's worth seeing both.",
      "Print your name in text next to the code, so people know whose card it is before they scan.",
      "Brand colours are fine as long as the dots stay clearly darker than the background.",
    ],
    faq: [
      { q: "What is a vCard QR code?", a: "It's a QR code that contains a contact card in the vCard format. When scanned, the phone shows the details and offers to add them to contacts." },
      { q: "Which fields can I include?", a: "First and last name, phone, email, company, job title, website, LinkedIn profile, and a street address with city, postcode and country. Fill in only what you want to share." },
      { q: "Can I add my LinkedIn profile?", a: "Yes. Type your LinkedIn username or paste your profile link in the LinkedIn field, and it is saved with the contact alongside your phone and email. Unlike LinkedIn's own Business Card, the person scanning doesn't need a LinkedIn account." },
      { q: "Does it work on iPhone and Android?", a: "Yes. The built-in camera on both reads vCard codes and offers to save the contact. EndureQR uses vCard 3.0, which contacts apps widely support." },
      { q: "Can I update my details after printing?", a: "Not in a vCard code, because the details are stored in the pattern. Make a new code when your details change, or use a URL code that points to an online profile you can edit." },
      { q: "Does the person scanning need internet?", a: "No. The details are inside the code, so they can be saved with no connection." },
      { q: "Why does my vCard code look so dense?", a: "Each field adds characters, and more characters mean more dots. Remove fields you don't need or print the code larger." },
    ],
    related: ["phone", "email", "linkedin", "whatsapp"],
  },

  // ── email ────────────────────────────────────────────────────────────
  {
    slug: "email",
    title: "Email QR Code Generator: Prefill Subject and Body",
    description:
      "Make an email QR code that opens a new message with your address, subject and text already filled in. Free, no account needed, no watermark and no expiry.",
    h1: "Email QR code generator",
    intro:
      "An email QR code stores a mailto: link, the standard email address format defined in RFC 6068, with an optional subject and message. Scanning it opens the phone's mail app with a new draft addressed to you. Nothing is sent until the person taps send, and it only works if they have a mail app set up, so print your email address beside the code as well.",
    steps: [
      { title: "Enter the recipient", body: "Type the address that should receive the emails. Check the spelling carefully, because it can't be corrected after printing." },
      { title: "Add a subject and message", body: "Both are optional. A clear subject helps you sort replies, and the message can be up to 400 characters." },
      { title: "Style and test", body: "Add your colours, logo or a \"Scan me\" frame, then scan the preview and watch the draft open in your mail app." },
      { title: "Download", body: "Choose PNG, JPEG, SVG or PDF, from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Feedback", body: "Put a code on receipts or the counter with the subject \"Feedback\" so messages arrive already labelled." },
      { title: "Support requests", body: "Add one to a product manual with the model name in the subject, so your team knows what's being asked about." },
      { title: "Enquiries and waiting lists", body: "Let people ask for a brochure or join a list by sending a prefilled email from their own phone." },
      { title: "Lost property", body: "Label equipment with a code that opens an email to its owner with \"Found your item\" as the subject." },
    ],
    tips: [
      "Make the subject filterable. A unique subject such as \"Shop window enquiry\" tells you which code each email came from.",
      "Keep the prefilled message short. Long text makes the code denser, and people often delete it anyway.",
      "The email sends from the scanner's own account, so they need a mail app set up. Print the address as text too, for anyone who doesn't.",
      "Print the code at least 2 cm (0.8 in) wide and keep a clear border around it.",
      "Use an address you'll keep for years. A static code can't be changed once printed.",
    ],
    faq: [
      { q: "What happens when someone scans an email QR code?", a: "Their phone opens the default mail app with a new message addressed to you, including your subject and message. Nothing is sent until they press send." },
      { q: "Can I prefill the subject and body?", a: "Yes. Both are optional, and the person scanning can edit them before sending." },
      { q: "What if the person has no mail app set up?", a: "Their phone may not be able to open the draft. Print your address under the code so they can still reach you." },
      { q: "Can I see who scanned it?", a: "A static email code can't count scans. You'll see who wrote to you in your inbox, and a unique subject line shows which code they used." },
      { q: "Do email QR codes expire?", a: "No. Email codes are static: they hold the address themselves, so they never expire and have no scan limit." },
    ],
    related: ["sms", "vcard", "phone", "whatsapp"],
  },

  // ── sms ──────────────────────────────────────────────────────────────
  {
    slug: "sms",
    title: "SMS QR Code Generator: Free Prefilled Texts",
    description:
      "Create an SMS QR code that opens a text message with your number and message ready to send. Works on iPhone and Android. Free, no sign-up, no watermark.",
    h1: "SMS QR code generator",
    intro:
      "An SMS QR code stores a phone number and an optional message in the SMSTO: format that phone scanners recognise. Scanning it opens the messaging app with the number and text filled in; the person still has to tap send, and pays their usual rate. Write the number with the + and country code, and keep the message short so the code stays simple to scan.",
    steps: [
      { title: "Enter the number", body: "Type the mobile number that should receive the texts, with the + and country code, for example +44." },
      { title: "Write the message", body: "Add up to 300 characters to prefill, such as a keyword, a booking request or \"Please call me back\". Short is better." },
      { title: "Style and test", body: "Choose your colours and frame, then scan the preview and check the messaging app opens with both the number and the message filled in." },
      { title: "Download", body: "Save it in PNG, JPEG, SVG or PDF, from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Text-to-join lists", body: "Prefill a keyword like JOIN so people sign up for updates with a single tap." },
      { title: "Callback requests", body: "Put a code on a shop door or van that sends \"Please call me back\" to your mobile." },
      { title: "Reporting problems", body: "Label vending machines, washrooms or hire equipment with a code that texts the site ID to your maintenance number." },
      { title: "Votes and entries", body: "Prefill an entry code or vote so people can't mistype it." },
    ],
    tips: [
      "Include the location or product in the prefilled message, so you know where each text came from.",
      "Tell people what will happen. A short line like \"Scan to text us\" beside the code sets expectations.",
      "Use a number that can receive texts. Many landlines can't.",
      "Make sure someone reads the replies. A code that texts an unanswered number does more harm than good.",
      "Print it at least 2 cm (0.8 in) wide, and larger on signs people scan from a few steps away.",
    ],
    faq: [
      { q: "What does an SMS QR code do?", a: "It opens the phone's messaging app with your number and message already filled in. The person can edit the message and taps send themselves." },
      { q: "Does the text send automatically?", a: "No. A QR code can't send a text on its own. The person always has to tap send." },
      { q: "Does it work on iPhone and Android?", a: "Yes. Both read SMS codes with the built-in camera and open the default messaging app." },
      { q: "Who pays for the text?", a: "The person sending it, at their usual messaging rates." },
      { q: "Can I change the number or message later?", a: "Not on a static code, because both are stored in the pattern. Make a new code if either changes." },
      { q: "How long can the prefilled message be?", a: "Up to 300 characters. Shorter messages make simpler codes that scan more easily, and people are less likely to trim them before sending." },
    ],
    related: ["whatsapp", "phone", "email"],
  },

  // ── phone ────────────────────────────────────────────────────────────
  {
    slug: "phone",
    title: "Phone Number QR Code Generator: Tap to Call, Free",
    description:
      "Make a phone number QR code that offers to call you as soon as it's scanned. No typing and no misdialled digits. Free, no sign-up, and it never expires.",
    h1: "Phone number QR code generator",
    intro:
      "A phone QR code stores a number as a tel: link, the standard telephone address format defined in RFC 3966. When scanned, the phone shows the number and asks whether to call it; it never dials automatically. Include the + and country code so it works from foreign SIMs. The code holds very little data, so it scans well when small, but a new number means a new code.",
    steps: [
      { title: "Enter the number", body: "Type the full number with the + and country code, such as +1 for the US or +44 for the UK. That way it dials correctly from any phone." },
      { title: "Style the code", body: "Add your colours, logo or a \"Scan me\" frame to match your sign, card or advert." },
      { title: "Test it", body: "Scan the preview. Your phone should show the number and ask whether you want to call it." },
      { title: "Download", body: "Pick PNG, JPEG, SVG or PDF, from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Vans and site boards", body: "Put a code on vehicles and building-site signs so people can call without memorising the number." },
      { title: "Support and out-of-hours lines", body: "Label equipment with the number for the helpline or the emergency contact." },
      { title: "Print adverts", body: "Add a call code to flyers and local press ads for people who'd rather talk than fill in a form." },
      { title: "Pet tags and luggage", body: "A small code with your mobile number helps whoever finds them reach you quickly." },
    ],
    tips: [
      "Always include the country code. A number in local format may not dial from a foreign SIM.",
      "Show the number as text beside the code for anyone who can't scan.",
      "Phone codes hold very little data, so they scan well even when small. Still keep them at least 2 cm (0.8 in) wide on print.",
      "On vehicles and signs, make the code big enough to scan from where people will actually stand, and test it from that spot before printing.",
      "Point the code at a line that gets answered, with voicemail set up for outside opening hours.",
    ],
    faq: [
      { q: "Does a phone QR code call automatically?", a: "No. The phone shows the number and asks the person to confirm before calling." },
      { q: "Does it work on iPhone and Android?", a: "Yes. The built-in camera on both reads phone codes and offers to call the number." },
      { q: "Can I use a landline or freephone number?", a: "Yes. Any number you can dial works. Freephone numbers may not be reachable from abroad, so add a standard number for international audiences." },
      { q: "Do I need the country code?", a: "It's strongly recommended. With the + and country code, the number dials correctly from any phone, including visitors on foreign SIMs." },
      { q: "What if my number changes?", a: "The number is stored in the code, so you'll need to make a new one and reprint it." },
    ],
    related: ["sms", "whatsapp", "vcard", "email"],
  },

  // ── whatsapp ─────────────────────────────────────────────────────────
  {
    slug: "whatsapp",
    title: "Free WhatsApp QR Code Generator With Message",
    description:
      "Free WhatsApp QR code generator: people scan and a chat with you opens, your message already typed. No sign-up, no watermark, and the code never expires.",
    h1: "Free WhatsApp QR code generator",
    intro:
      "Make a free WhatsApp QR code that opens a chat with you, with a message already typed. The code stores a wa.me click-to-chat link containing your number in international format and an optional prefilled message. Scanning it opens a WhatsApp chat with you, without the person saving your number first. They can edit the message before tapping send. It works with personal and WhatsApp Business numbers, and opens in the browser if WhatsApp is not installed.",
    steps: [
      { title: "Enter your WhatsApp number", body: "Type the number registered to WhatsApp in international format: country code first, without the leading 0 of a local number, for example +44 7700 900123, not 07700 900123. EndureQR removes spaces, dashes and the + for you." },
      { title: "Write an opening message", body: "Add up to 300 characters, such as \"Hi, I'd like to book a table\". It's optional, and people can edit it before sending." },
      { title: "Style and test", body: "Add your colours, logo or a \"Scan me\" frame, then scan the preview and check WhatsApp opens a chat with the right number." },
      { title: "Download", body: "Save as PNG, JPEG, SVG or PDF, from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Shop windows and flyers", body: "Let customers message you without saving your number first." },
      { title: "Bookings and orders", body: "Prefill \"I'd like to order\" or \"Booking for\" so chats arrive with the context you need." },
      { title: "Customer support", body: "Add a code to product inserts so buyers can ask for help in an app they already use." },
      { title: "Event organisers", body: "Let attendees message you for directions or questions on the day." },
    ],
    tips: [
      "Write the opening message as the customer would say it, for example \"Hi, I saw your poster at the station\".",
      "Use a different message for each location, such as \"Hi, from the market stall\", so you can tell where each chat started.",
      "Make sure someone is watching the number before the code goes up. People expect a fast reply on WhatsApp.",
      "A long prefilled message makes the code denser. Keep it to a sentence and print the code at least 2.5 cm (1 in) wide.",
      "Test with the phone's normal camera, not the camera inside WhatsApp. WhatsApp's in-app scanner only reads WhatsApp's own codes, so tell people to use their camera app.",
      "Need to change the message or number later? A dynamic code lets you edit where the code points after printing.",
    ],
    faq: [
      { q: "How does a WhatsApp QR code work?", a: "It holds a wa.me link with your number and an optional message. Scanning it opens WhatsApp with a chat to you and the message ready to send." },
      { q: "Does the person need to save my number first?", a: "No. The chat opens directly, without adding you as a contact." },
      { q: "What if they don't have WhatsApp installed?", a: "The link opens in their browser instead, on a WhatsApp page that offers ways to continue. Show your number in text too, for people who'd rather call." },
      { q: "Does it work with WhatsApp Business?", a: "Yes. A wa.me link works with any WhatsApp number, personal or business." },
      { q: "Can I change the message after printing?", a: "Not on a free static code, because the link is stored in the pattern. A dynamic code (Pro from $3.99 a month) lets you change the destination after printing." },
      { q: "WhatsApp already has a QR code. Why make one here?", a: "WhatsApp's own code, in Settings next to your name, shares your profile, and resetting it in the app stops the old code working. A code made here is a wa.me link that opens a chat with your chosen message, and you can add your logo, colours and a frame, then download print-ready SVG or PDF." },
      { q: "Is this WhatsApp QR code generator free?", a: "Yes. Making and downloading a WhatsApp QR code is free, with no sign-up and no watermark, and the code never expires or runs out of scans. You only pay if you want a dynamic code you can edit after printing." },
      { q: "Why does the code say the phone number is invalid?", a: "The number is almost always in local format. A wa.me link needs the country code first and no leading 0, so 07700 900123 in the UK becomes 447700900123. Also check the number is registered on WhatsApp." },
      { q: "Can I scan it with the camera inside WhatsApp?", a: "No. WhatsApp's help centre says its in-app camera can only scan official WhatsApp QR codes. Scan a code made here with the phone's normal camera or Google Lens, and it opens the chat in WhatsApp." },
      { q: "Can I make a QR code for a WhatsApp group?", a: "Yes. In the group, open Group info, choose Invite via link and copy the link, then paste it into the URL QR code generator. Anyone who scans can ask to join or join directly, and resetting the link in WhatsApp switches the old code off." },
    ],
    related: ["sms", "phone", "facebook", "instagram"],
    inDepth: [
      { type: "h2", id: "whatsapp-number-format", text: "Write your number in international format" },
      {
        type: "p",
        text: "This is the mistake behind most WhatsApp QR codes that don't work. The link inside the code needs your full international number: the country code, then the number without the leading 0 you dial at home. Spaces, dashes and the + don't matter, because the generator removes them. If you type a local number starting with 0, the generator above warns you before you download.",
      },
      {
        type: "table",
        head: ["Country", "Written locally", "Type it as", "In the code"],
        rows: [
          ["United States / Canada", "(555) 123-4567", "+1 555 123 4567", "wa.me/15551234567"],
          ["United Kingdom", "07700 900123", "+44 7700 900123", "wa.me/447700900123"],
          ["Germany", "0151 23456789", "+49 151 23456789", "wa.me/4915123456789"],
          ["India", "098765 43210", "+91 98765 43210", "wa.me/919876543210"],
          ["United Arab Emirates", "050 123 4567", "+971 50 123 4567", "wa.me/971501234567"],
          ["Saudi Arabia", "050 123 4567", "+966 50 123 4567", "wa.me/966501234567"],
          ["Nigeria", "0803 123 4567", "+234 803 123 4567", "wa.me/2348031234567"],
        ],
      },
      {
        type: "p",
        text: "Two more things to watch. A UK number written as +44 (0) 7700 900123 must lose the (0). A number that starts with 00, such as 0044 7700 900123, is fine: the generator treats the 00 like a +.",
      },
      { type: "h2", id: "whatsapp-app-qr-code", text: "Where to find WhatsApp's own QR code" },
      {
        type: "p",
        text: "WhatsApp has a QR code built in, and you may not need a generator at all. According to WhatsApp's help centre:",
      },
      {
        type: "ul",
        items: [
          "**WhatsApp on Android:** tap More options (three dots) > **Settings**, then tap the QR code next to your name.",
          "**WhatsApp on iPhone:** open **Settings** and tap the QR code next to your name.",
          "**WhatsApp Business:** go to **Tools** > **Short link** > **View QR code**. You can turn on a default message of up to 140 characters, which customers can edit before sending.",
        ],
      },
      {
        type: "p",
        text: "A personal code shares your contact, and WhatsApp warns that anyone you forward it to can add you by scanning it. Both kinds stop working if you reset the code in the app. Menu names change between app versions, so yours may look slightly different.",
      },
      { type: "h2", id: "whatsapp-app-vs-generator", text: "WhatsApp's QR code or one made here?" },
      {
        type: "table",
        head: ["", "WhatsApp app code", "EndureQR generator"],
        rows: [
          ["Opens", "Your contact (personal) or a chat with your business (Business app)", "A chat with your number, personal or business"],
          ["Prefilled message", "Business app only, up to 140 characters", "Personal or business number, up to 300 characters"],
          ["Design", "WhatsApp's own layout", "Your colours, your logo and a frame with text such as \"Chat with us\""],
          ["Download", "Image shared from the phone", "PNG, JPEG, SVG or PDF up to 4096 px, for sharp print"],
          ["Stops working", "When you reset it in the app", "Never, while the number stays on WhatsApp"],
          ["One code per location or poster", "No, one code per account", "Yes, a different message on each code"],
        ],
      },
      {
        type: "p",
        text: "Use WhatsApp's code to let a friend add you in person. Use a generator for anything printed, or when you want each poster, table or flyer to start the chat with its own message.",
      },
      { type: "h2", id: "whatsapp-link-only", text: "Need the WhatsApp link without a QR code?" },
      {
        type: "p",
        text: "For your Instagram bio, a website button or an ad, you need the link itself, not a code. Our free [WhatsApp link generator](/whatsapp-link-generator) makes the same wa.me link with your message, with a copy button and a test button, and checks the number is in international format. Use this page when the link is going on paper: posters, flyers, menus, packaging or a shop window.",
      },
    ],
  },

  // ── location ─────────────────────────────────────────────────────────
  {
    slug: "location",
    title: "Location QR Code Generator: Address or Map Pin, Free",
    description:
      "Make a location QR code that opens a map at your address or exact coordinates, ready for directions. Free, no sign-up, no watermark, and it never expires.",
    h1: "Location QR code generator",
    intro:
      "A location QR code opens a map at an address or exact coordinates, so the person scanning can get directions. EndureQR encodes it as a Google Maps search link, which opens in the maps app or browser on both iPhone and Android; the older geo: format is ignored by the iPhone camera. Coordinates give the most precise pin. Enter latitude first, then longitude.",
    steps: [
      { title: "Choose the spot", body: "Decide where people should arrive. For large venues, that's usually the entrance or car park, not the middle of the building." },
      { title: "Enter an address or coordinates", body: "Type an address or place name, or leave that empty and enter the latitude and longitude for a precise pin." },
      { title: "Style and test", body: "Add your colours and a frame, then scan the preview and check the pin lands exactly where you expect." },
      { title: "Download", body: "Choose PNG, JPEG, SVG or PDF, from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Invitations", body: "Print a code on wedding and party invites so guests don't end up at a venue with a similar name." },
      { title: "Hard-to-find entrances", body: "Point to the side door, loading bay or staff car park rather than the street address." },
      { title: "Outdoor meeting points", body: "Mark a trailhead, campsite or start line that has no street address at all." },
      { title: "Welcome packs", body: "Show rental guests the property, the nearest shop or where to park." },
    ],
    tips: [
      "Coordinates beat addresses for precision. Press and hold on a map to drop a pin, then copy the two numbers it shows.",
      "Latitude comes first, longitude second. Swap them and the pin lands somewhere else entirely.",
      "Place names can match more than one result. If yours is common, add the town or use coordinates.",
      "Print the address in text near the code for people who'd rather type it.",
      "Print at least 2 cm (0.8 in) wide on cards, and larger on signs that people scan from a car park or across a field.",
    ],
    faq: [
      { q: "What does a location QR code open?", a: "A map link centred on your address or coordinates, where the person can get directions. It opens in the maps app or browser, depending on the phone." },
      { q: "Should I use an address or coordinates?", a: "An address is quick and fine for most buildings. Coordinates are better for exact entrances, outdoor spots and places with no address." },
      { q: "How do I find my coordinates?", a: "In most maps apps, press and hold on the spot to drop a pin, then copy the numbers shown. The first number is latitude, the second is longitude." },
      { q: "Does it work without internet?", a: "The phone can read the code offline, but showing the map and directions usually needs a data connection." },
      { q: "Can I change the location after printing?", a: "Not on a static code. If the venue might change, a dynamic code lets you edit the destination after printing." },
    ],
    related: ["event", "url", "wifi"],
  },

  // ── event ────────────────────────────────────────────────────────────
  {
    slug: "event",
    title: "Event QR Code Generator: Add to Calendar, Free",
    description:
      "Create an event QR code that adds your event to a phone's calendar with the title, time, place and details filled in. Free, no sign-up and no watermark.",
    h1: "Event QR code generator",
    intro:
      "An event QR code stores a calendar entry (title, start and end time, place and details) in the iCalendar VEVENT format defined in RFC 5545. The iPhone Camera offers to add it to the calendar directly; on Android, support varies and Google Lens is often needed. Reading it needs no internet, but the details are fixed once printed, so link to an event page if plans might change.",
    steps: [
      { title: "Enter the event details", body: "Add a title, start time, end time, location and up to 300 characters of details. Only the title and start time are required." },
      { title: "Check the date and times", body: "These are the details people rely on most. Read them back twice, including am and pm." },
      { title: "Style and test", body: "Scan the preview and add the event to your own calendar to check every field." },
      { title: "Download", body: "Save it as PNG, JPEG, SVG or PDF, from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Invitations", body: "Add a code to printed invites so guests save the date the moment they open the envelope." },
      { title: "Conferences and talks", body: "Put a code on each session poster so attendees can add it to their own schedule." },
      { title: "Appointments and courses", body: "Give clients a card with a code for their next appointment or the first class of a course." },
      { title: "Community notices", body: "Pin a code to the noticeboard for the next meeting, fair or open day." },
    ],
    tips: [
      "Test on an iPhone and an Android phone. The iPhone camera adds events directly, while some Android cameras need Google Lens to read calendar codes.",
      "Times are saved without a time zone, so the event shows the same clock time wherever the phone is. For online events with an international audience, write the time zone in the details.",
      "Keep the details short. A long description makes a dense code, so link to a full page with a separate URL code if you need more.",
      "Print the date and time in text beside the code, for anyone who can't scan it.",
      "Print at least 2.5 cm (1 in) wide, because event codes hold more data than a simple link.",
    ],
    faq: [
      { q: "What happens when someone scans an event QR code?", a: "Their phone reads the event and offers to add it to their calendar, with the title, times, location and details filled in." },
      { q: "Does it work on Android?", a: "Support varies. Many Android phones read calendar codes through Google Lens, while some built-in camera apps only show the raw text. The iPhone Camera app handles them directly." },
      { q: "What format does the code use?", a: "It uses the iCalendar VEVENT format, the standard that calendar apps understand." },
      { q: "Can I change the event time after printing?", a: "No. The details are stored in the code, so a new time means a new code. If plans might change, a dynamic code pointing to an event page you can edit is the safer choice." },
      { q: "Does it need internet to work?", a: "No. The phone can read the event and save it to the calendar without a connection." },
    ],
    related: ["location", "url", "email"],
  },

  // ── instagram ────────────────────────────────────────────────────────
  {
    slug: "instagram",
    title: "Instagram QR Code Generator: Free Profile, Post & Reel QR",
    description:
      "Instagram QR code generator: make a QR code for your Instagram profile, post or reel, with your logo and colours. No sign-up, no watermark, never expires.",
    h1: "Instagram QR code generator",
    intro:
      "An Instagram QR code stores a link to your Instagram profile, post or reel and opens it in the Instagram app if installed, or in the browser if not. Unlike the code inside the Instagram app, EndureQR's version uses your own colours, logo and frame and downloads as PNG, SVG, JPEG or PDF for print. If you change your username, a static code stops reaching you.",
    steps: [
      { title: "Enter your username", body: "Type your Instagram username, with or without the @, or paste a link to your profile, a post or a reel." },
      { title: "Check the account is public", body: "If the account is private, people who scan will only see a follow request screen, not your posts." },
      { title: "Style it", body: "Use your brand colours, add your logo, and add a \"Scan me\" frame so people know what the code is for." },
      { title: "Test and download", body: "Scan the preview to confirm it opens the right account, then download PNG, JPEG, SVG or PDF." },
    ],
    useCases: [
      { title: "Product packaging", body: "Invite buyers to follow for styling ideas, recipes or new releases." },
      { title: "Cafés, salons and shops", body: "Put a code by the till or the mirror for customers who'd follow you if it took one tap." },
      { title: "Markets and pop-ups", body: "Let browsers follow your stall so they can find you again after the weekend." },
      { title: "Creator merch and cards", body: "Add your profile code to stickers, prints and business cards." },
    ],
    tips: [
      "If you change your username, the old code stops reaching you, and someone else could claim the old name. Need to change it later? A dynamic code lets you update the link after printing.",
      "Give a reason to scan. \"Follow for weekly recipes\" beside the code says more than a logo on its own.",
      "Link to a single post or reel when one piece of content matters most, such as a how-to for the product in the box.",
      "On packaging, keep the code at least 2 cm (0.8 in) wide and test it on the real glossy or curved surface.",
      "Choose contrast over brand colour. A pale pink code on white may look good and scan badly.",
    ],
    faq: [
      { q: "Does scanning open the Instagram app?", a: "If the app is installed, the phone usually opens your profile in it. Otherwise it opens in the browser." },
      { q: "Can people without an Instagram account see my profile?", a: "They can usually see a public profile in the browser, though Instagram may ask them to log in to see more." },
      { q: "Can I link to a specific post or reel?", a: "Yes. Paste the post or reel link instead of your username." },
      { q: "What happens if I change my username?", a: "A static code keeps pointing at the old username. Make a new code, or use a dynamic code so you can change the destination without reprinting." },
      { q: "How is this different from the code inside the Instagram app?", a: "EndureQR lets you use your own colours, logo, dot styles and frame, and download print files in PNG, SVG, JPEG or PDF up to 4096 px." },
      { q: "Do Instagram QR codes expire?", a: "No. Static codes from EndureQR never expire and have unlimited scans." },
      { q: "Where is my Instagram QR code in the app?", a: "Go to your profile and tap Share profile, or on some versions open the menu and choose QR code. It's quick for sharing on screen; use a generator for print files and your own logo." },
      { q: "Can I put my logo in an Instagram QR code?", a: "Yes. Upload your logo in the generator above and it sits in the middle of the code. Keep good contrast and scan the preview before printing." },
      { q: "Does it work for business and creator accounts?", a: "Yes. A QR code just opens your profile link, so it works the same for personal, business and creator accounts, as long as the account is public." },
    ],
    related: ["tiktok", "facebook", "youtube", "url"],
    inDepth: [
      { type: "h2", id: "instagram-app-qr-code", text: "How to find your QR code in the Instagram app" },
      {
        type: "ol",
        items: [
          "Open Instagram and go to your profile.",
          "Tap **Share profile** under your bio. On some app versions, open the menu (three lines, top right) and choose **QR code** instead.",
          "Tap the colour or emoji background to change the style, then save the image or share it.",
          "For a single post or reel, tap the share or three-dot menu on it and look for **QR code**.",
        ],
      },
      {
        type: "p",
        text: "Menu names change between app versions, so yours may look slightly different. Instagram's own code is fine for a phone screen or a quick share. For anything you print, a code from a generator gives you more control.",
      },
      { type: "h2", id: "instagram-app-vs-generator", text: "Instagram's own QR code or a generator?" },
      {
        type: "table",
        head: ["", "Instagram app code", "EndureQR generator"],
        rows: [
          ["Opens", "Your profile, a post or a reel", "Your profile, a post, a reel, or any link you choose"],
          ["Design", "Instagram's styles and backgrounds", "Your colours, your logo, dot styles and a frame with text"],
          ["Download", "Image saved from the app", "PNG, JPEG, SVG or PDF up to 4096 px, for sharp print"],
          ["Made on", "Phone only", "Phone or computer, no account needed"],
          ["Change the link later", "No", "Yes, with a dynamic code"],
          ["Scan counts", "No", "Yes, with a dynamic code"],
        ],
      },
      { type: "h2", id: "which-instagram-link", text: "Which Instagram link should the QR code open?" },
      {
        type: "table",
        head: ["To open", "Enter or paste", "Best for"],
        rows: [
          ["Your profile", "Your username, e.g. **@yourname**, or instagram.com/yourname", "Shop counters, business cards, packaging"],
          ["One post", "The post link, instagram.com/p/…", "A product launch, an offer, a menu photo"],
          ["One reel", "The reel link, instagram.com/reel/…", "A how-to or a recipe for the product in the box"],
          ["Several places at once", "Your link-in-bio page, with the [URL QR code generator](/qr-code-generator/url)", "When you want followers to also reach your shop or booking page"],
        ],
      },
      {
        type: "p",
        text: "To get a post or reel link, tap the share button on it and choose **Copy link**, then paste it into the generator above. The username box accepts full links too.",
      },
      { type: "h2", id: "scan-instagram-qr-code", text: "How people scan an Instagram QR code" },
      {
        type: "p",
        text: "With the phone's normal camera: point it at the code and tap the link that appears. It opens in the Instagram app if it's installed. If someone sends you an Instagram QR code as a screenshot, you can read it with our [QR code scanner from image](/qr-code-scanner). More ways in [how to scan a QR code](/guides/how-to-scan-a-qr-code).",
      },
    ],
  },

  // ── facebook ─────────────────────────────────────────────────────────
  {
    slug: "facebook",
    title: "Free Facebook QR Code Generator for FB Pages and Groups",
    description:
      "Create a free QR code for your Facebook page, profile, group or event. Type your page name, add a logo, download PNG, SVG or PDF. No sign-up, no watermark.",
    h1: "Facebook QR code generator",
    intro:
      "To make a QR code for your Facebook page, type your page username or paste the page link below, then download the code. It opens your page, profile, group, event or post in the Facebook app or the browser. It is a standard URL QR code, so it is free, never expires and has no scan limit. Check what logged-out visitors see before you print, because groups and private profiles need an account.",
    steps: [
      { title: "Copy your link", body: "Type your page username, or open the page, group or event on Facebook and copy its address." },
      { title: "Check what visitors see", body: "Open the link in a private browser window. If you can't see it while logged out, some people who scan won't either." },
      { title: "Style it", body: "Add your colours, logo or a \"Scan me\" frame so the code fits your printed materials." },
      { title: "Test and download", body: "Scan the preview with your phone, then download in PNG, JPEG, SVG or PDF." },
    ],
    useCases: [
      { title: "Local businesses", body: "Put a code on receipts and counters so regulars can follow your page for opening hours and offers." },
      { title: "Community groups", body: "Help new members find the group from a noticeboard, newsletter or village hall poster." },
      { title: "Events", body: "Link to a Facebook event so people can say they're going and get updates." },
      { title: "Clubs and societies", body: "Print the code on membership cards and fixture lists so members find your page for news." },
    ],
    tips: [
      "Set a page username first. A short facebook.com/yourname link makes a cleaner code than a long number-based address.",
      "Pick the right destination: a page for followers, a group for members, an event for RSVPs.",
      "Private groups show a join request rather than posts. Say so near the code if that's what people will see.",
      "Print at least 2 cm (0.8 in) wide on a receipt, and much larger on a window poster read from the street.",
      "Rename your page and the old link may stop working. A dynamic code lets you update the destination without reprinting.",
    ],
    faq: [
      { q: "What can a Facebook QR code link to?", a: "Any Facebook address: a page, profile, group, event or post. Type the page username or paste the link." },
      { q: "Does it open the Facebook app?", a: "If the app is installed, the phone usually opens the link in it. If not, it opens in the browser." },
      { q: "Can people see my page without a Facebook account?", a: "Public pages can usually be viewed in the browser, though Facebook may prompt visitors to log in. Groups and private profiles need an account." },
      { q: "Can I track how many people scan it?", a: "Static codes can't count scans. A dynamic code adds scan analytics by city, device and time." },
      { q: "Are Facebook QR codes free?", a: "Yes. The free generator makes static codes with no sign-up, no watermark, unlimited scans and no expiry." },
      { q: "How do I find my Facebook page link?", a: "On your phone, open your page, tap Share, then Copy link. On a computer, open the page and copy the address from the browser bar. If your page has a username, facebook.com/yourusername is the shortest link." },
      { q: "Will the code break if I rename my page?", a: "It can. If the username in the link changes, the old address may stop working. A dynamic QR code lets you point the same printed code at the new link." },
    ],
    related: ["instagram", "whatsapp", "event", "url"],
    inDepth: [
      { type: "h2", id: "which-facebook-link", text: "Which Facebook link should the QR code open?" },
      {
        type: "table",
        head: ["To open", "Enter or paste", "Best for"],
        rows: [
          ["Your page", "Your page username, e.g. **yourbusiness**, or facebook.com/yourbusiness", "Shop counters, receipts, packaging"],
          ["A group", "The group link, facebook.com/groups/…", "Community noticeboards, clubs, parents' groups"],
          ["An event", "The event link, facebook.com/events/…", "Posters and flyers for one date"],
          ["One post", "The post link (Share, then Copy link)", "An offer, an announcement, a menu photo"],
          ["A Messenger chat", "Your page's m.me/yourbusiness link, with the [URL QR code generator](/qr-code-generator/url)", "Customer questions and bookings"],
        ],
      },
      {
        type: "p",
        text: "To find any of these links, open the page, group, event or post on Facebook, tap **Share** and choose **Copy link**, then paste it into the generator above. For a page, setting a username first gives you a short facebook.com/yourbusiness link that makes a cleaner, easier-to-scan code.",
      },
      { type: "h2", id: "facebook-qr-logged-out", text: "What people see when they scan" },
      {
        type: "p",
        text: "If the Facebook app is installed, the link usually opens in it. If not, it opens in the browser, where Facebook may ask people to log in to see more than the first part of a page. Public pages work best. Private groups show a join request, and private profiles show very little, so check the link in a private browser window before you print.",
      },
      {
        type: "p",
        text: "Want people to message you instead? A [WhatsApp QR code](/qr-code-generator/whatsapp) or an m.me Messenger link opens a chat straight away, without needing to find your page first.",
      },
    ],
  },

  // ── youtube ──────────────────────────────────────────────────────────
  {
    slug: "youtube",
    title: "YouTube QR Code Generator: Free Channel, Video & Shorts QR",
    description:
      "Make a YouTube QR code for your channel, a video, a Short or a playlist, with your logo. Free, no sign-up, no watermark, and static codes never expire.",
    h1: "YouTube QR code generator",
    intro:
      "A YouTube QR code stores a link to a YouTube channel, video, Short or playlist and opens it in the YouTube app or the browser. Link a specific video when the code has one job, such as a setup guide on packaging, and your channel for discovery. Unlisted videos play for anyone with the link, but private ones do not, and a deleted video leaves the code opening an unavailable page.",
    steps: [
      { title: "Choose a channel or a video", body: "Type your channel handle, such as @yourchannel, or paste a video link to send people straight to one video." },
      { title: "Check the video is viewable", body: "Unlisted videos play for anyone with the link. Private videos won't play for the people who scan." },
      { title: "Style it", body: "Add your colours, logo or a \"Scan me\" frame." },
      { title: "Test and download", body: "Scan the preview to check it opens the right video, then download PNG, JPEG, SVG or PDF." },
    ],
    useCases: [
      { title: "Assembly and setup guides", body: "Print a code on the packaging that opens the setup video, so customers watch instead of puzzling over a leaflet." },
      { title: "Recipes and lessons", body: "Link each printed recipe card or worksheet to the video that shows how it's done." },
      { title: "Posters and trailers", body: "Let people watch the trailer for your film, gig or launch straight from the poster." },
      { title: "Channel growth", body: "Put your channel code on merch, stickers and the end of printed handouts." },
    ],
    tips: [
      "Use a video link for a specific job and the channel for discovery. One code per purpose works better than one code for everything.",
      "To start a video at a certain moment, use YouTube's share option with the start time ticked, then paste that link.",
      "Unlisted suits customer-only content such as setup guides: anyone with the code can watch, but the video won't appear in search.",
      "If you might replace the video with a newer version, a dynamic code lets you change the link after printing.",
      "Print at least 2 cm (0.8 in) wide and test the scan in the real lighting, such as a shop shelf or a dim venue.",
    ],
    faq: [
      { q: "Can I link to a specific video instead of my channel?", a: "Yes. Paste the video link. Enter your channel handle to open your channel instead." },
      { q: "Does it open the YouTube app?", a: "On most phones with the app installed, the link opens in it. Otherwise the video plays in the browser." },
      { q: "Can I link to a playlist or a Short?", a: "Yes. Paste the full link, and check the preview opens it on your phone." },
      { q: "What happens if I delete the video?", a: "The code still scans, but it opens a video that's no longer available. Keep the video live, or use a dynamic code so you can point it at a replacement." },
      { q: "Can I see how many people scanned it?", a: "Static codes can't count scans. Dynamic codes add scan analytics by city, device and time." },
      { q: "Does YouTube have a QR code for my channel?", a: "Yes. In the YouTube app tap You, then Share channel, then QR code. It only covers channels and YouTube's own design; use a generator for videos, Shorts, playlists or your own logo." },
      { q: "Is a YouTube QR code free?", a: "Yes. The generator above makes static YouTube QR codes for free, with no sign-up, no watermark, unlimited scans and no expiry." },
      { q: "Can a QR code make people subscribe to my channel?", a: "It can open a subscribe prompt: add ?sub_confirmation=1 to your channel link before making the code. In the app it may just open the channel, so test it first." },
    ],
    related: ["tiktok", "instagram", "url"],
    inDepth: [
      { type: "h2", id: "youtube-app-qr-code", text: "Does YouTube have its own QR code?" },
      {
        type: "p",
        text: "Yes, for channels. In the YouTube app, tap **You**, then **Share channel** under your handle, and choose **QR code**. To share someone else's channel, open it, tap the three-dot menu, then **Share** and **QR code**. Menu names can vary by app version.",
      },
      {
        type: "p",
        text: "YouTube's code only opens a channel, comes in YouTube's own design and is saved as an image from the phone. To make a QR code for one video, a Short or a playlist, or to use your own logo and print files, use the generator above.",
      },
      { type: "h2", id: "youtube-app-vs-generator", text: "YouTube's own QR code or a generator?" },
      {
        type: "table",
        head: ["", "YouTube app code", "EndureQR generator"],
        rows: [
          ["Opens", "A channel", "A channel, video, Short, playlist or a video at a set time"],
          ["Design", "YouTube's layout with the channel picture", "Your colours, your logo, dot styles and a frame with text"],
          ["Download", "Image saved from the app", "PNG, JPEG, SVG or PDF up to 4096 px"],
          ["Made on", "Phone app only", "Phone or computer, no account needed"],
          ["Change the link later", "No", "Yes, with a dynamic code"],
          ["Scan counts", "No", "Yes, with a dynamic code"],
        ],
      },
      { type: "h2", id: "which-youtube-link", text: "Which YouTube link should the QR code open?" },
      {
        type: "table",
        head: ["To open", "Enter or paste", "Best for"],
        rows: [
          ["Your channel", "Your handle, e.g. **@yourchannel**", "Merch, business cards, shop windows"],
          ["One video", "The video link, youtu.be/… or youtube.com/watch?v=…", "Setup guides on packaging, recipe cards, trailers"],
          ["A Short", "The Short link, youtube.com/shorts/…", "Quick tips and product demos"],
          ["A playlist", "The playlist link, youtube.com/playlist?list=…", "A course, a lesson series, every video for one product"],
          ["A video at a set moment", "A share link with **Start at** ticked (it ends in ?t=…)", "Skipping straight to the step that matters"],
        ],
      },
      {
        type: "p",
        text: "To get a link, tap **Share** under the video, Short or playlist and choose **Copy link**, then paste it into the box above, which accepts full links as well as handles. Planning a prank instead? The [Rick Roll QR code generator](/qr-code-generator/rick-roll) comes with the video link already filled in.",
      },
      { type: "h3", text: "A QR code that asks people to subscribe" },
      {
        type: "p",
        text: "Add **?sub_confirmation=1** to the end of your channel link, for example youtube.com/@yourchannel?sub_confirmation=1, and paste the whole link into the generator. In a browser this usually opens a subscribe prompt; in the YouTube app it may simply open your channel. Test it on your own phone before printing.",
      },
      { type: "h2", id: "youtube-qr-ideas", text: "Where YouTube QR codes work best" },
      {
        type: "ul",
        items: [
          "**On the box:** a setup or unboxing video saves support emails. An unlisted video keeps it for customers only.",
          "**In classrooms:** a code on a worksheet that opens the lesson video. See [QR codes for teachers](/industries/education) for more ideas.",
          "**At events and on posters:** a trailer or a highlights reel, printed large enough to scan from a few steps away. Our [QR code size guide](/guides/qr-code-size-for-printing) has the numbers.",
          "**On menus and recipe cards:** a short video of the dish being made.",
        ],
      },
    ],
  },

  // ── linkedin ─────────────────────────────────────────────────────────
  {
    slug: "linkedin",
    title: "LinkedIn QR Code Generator: Free Profile & Company QR Codes",
    description:
      "Create a LinkedIn QR code for your profile or company page, so people you meet can connect in one scan. Free, no sign-up, no watermark, never expires.",
    h1: "LinkedIn QR code generator",
    intro:
      "A LinkedIn QR code stores the link to your LinkedIn profile (linkedin.com/in/your-name) or company page (linkedin.com/company/name), so people you meet can open it and connect in one scan. It opens in the LinkedIn app if installed, otherwise in the browser, showing what your public profile settings allow. Set a custom public profile URL before printing, because changing it later breaks a static code.",
    steps: [
      { title: "Choose profile or company page", body: "Pick personal profile or company page, then type your username, the part after linkedin.com/in/ or linkedin.com/company/. You can also paste the full link." },
      { title: "Tidy your URL first", body: "If your profile address ends in a string of numbers, set a custom public URL in LinkedIn before you make the code. It's cleaner and makes a simpler pattern." },
      { title: "Style it", body: "Professional settings suit a plain, high-contrast code. Add your logo if it appears on your other materials." },
      { title: "Test and download", body: "Scan the preview to check it opens the right profile, then download SVG or PDF for print." },
    ],
    useCases: [
      { title: "Business cards", body: "Add your LinkedIn code next to your details so new contacts connect in one step." },
      { title: "Conference badges and stands", body: "Make it easy for people to find you without spelling your name into a search box." },
      { title: "Printed CVs and portfolios", body: "Put a small code on your CV that opens your full profile, recommendations included." },
      { title: "Recruitment materials", body: "Link job ads, brochures and office signage to your company page so candidates can follow it." },
    ],
    tips: [
      "Set your custom URL before printing. Changing it later breaks a static code.",
      "Check your public profile settings so people who aren't logged in can still see your name and headline.",
      "On a CV, keep the code at least 2 cm (0.8 in) wide and write your profile address next to it.",
      "On a stand, print the code large enough to scan from a step back, with your name above it.",
      "One code per card is clearest. If people also need your phone and email, a [contact card (vCard) code](/qr-code-generator/vcard) with your LinkedIn profile in the LinkedIn field covers both.",
    ],
    faq: [
      { q: "How do I find my LinkedIn profile URL?", a: "Open your profile and check Contact info or the address bar. It looks like linkedin.com/in/your-name." },
      { q: "Can I link to a company page?", a: "Yes. Choose company page and enter the name from its address, linkedin.com/company/name, or paste the full link." },
      { q: "Does it open the LinkedIn app?", a: "If the app is installed, the phone usually opens the profile in it. Otherwise it opens in the browser." },
      { q: "Can people see my profile without logging in?", a: "They see what your public profile settings allow. LinkedIn may ask them to sign in to see more or to connect." },
      { q: "What if I change my custom URL?", a: "The static code will keep pointing at the old address. Make a new code, or use a dynamic code so you can change the link after printing." },
    ],
    related: ["vcard", "x", "email", "url"],
    inDepth: [
      { type: "h2", id: "linkedin-app-qr-code", text: "Where is my QR code in the LinkedIn app?" },
      {
        type: "p",
        text: "LinkedIn has turned its profile QR code into the **LinkedIn Business Card**, which it is rolling out to members over the coming months. In the mobile app, tap your **profile photo**, then the **QR code at the top of your profile** to open your card. You can change its design and add it to Apple Wallet or Google Wallet. It's in the mobile app only, in English for now, and it doesn't hold your phone number or email. Our guide to the [LinkedIn Business Card](/blog/linkedin-business-card) covers its limits and how to work around them.",
      },
      {
        type: "table",
        head: ["", "LinkedIn Business Card", "EndureQR generator"],
        rows: [
          ["Opens", "Your personal profile, in LinkedIn", "A profile, company page, post, event or newsletter"],
          ["Phone and email", "No", "Yes, with a [contact card code](/qr-code-generator/vcard) that also holds your LinkedIn link"],
          ["Made on", "Phone app only", "Phone or computer, no account needed"],
          ["Design", "LinkedIn's layouts, colours and stickers", "Your colours, your logo, dot styles and a frame with text"],
          ["Download", "Card in the app or your phone's wallet", "PNG, JPEG, SVG or PDF up to 4096 px, sharp for print"],
          ["Change the link later", "Updates with your profile", "Yes, with a dynamic code"],
        ],
      },
      { type: "h2", id: "which-linkedin-link", text: "Which LinkedIn link should the QR code open?" },
      {
        type: "table",
        head: ["To open", "Enter or paste", "Best for"],
        rows: [
          ["Your profile", "Your username, or linkedin.com/in/yourname", "Business cards, CVs, name badges, slides"],
          ["A company page", "Choose Company page above, or paste linkedin.com/company/yourcompany", "Office reception, brochures, job fairs"],
          ["One post or article", "The post link (Share, then Copy link)", "A launch post, a case study, an event recap"],
          ["An event or newsletter", "The event or newsletter link", "Invitations, posters, conference handouts"],
        ],
      },
      {
        type: "p",
        text: "Set a custom public profile URL first (in LinkedIn, open your profile and choose **Edit public profile & URL**). A short linkedin.com/in/yourname makes a simpler code than the default name with random numbers, and it looks better printed under the code. For networking events, a [business card QR code](/guides/qr-code-business-card) can hold your full contact details as well.",
      },
    ],
  },

  // ── x ────────────────────────────────────────────────────────────────
  {
    slug: "x",
    title: "X (Twitter) QR Code Generator: Free Profile QR",
    description:
      "Make an X (Twitter) QR code that opens your profile or a single post in one scan. Add your logo and colours. Free, no sign-up, no watermark, no expiry.",
    h1: "X (Twitter) QR code generator",
    intro:
      "An X (Twitter) QR code stores a link to an X profile or a single post and opens it in the X app or the browser. EndureQR builds x.com links from a handle, and older twitter.com links currently redirect to x.com. Link a profile for follows and a post for one specific message. Renaming the handle breaks a static code, so use a dynamic code if it might change.",
    steps: [
      { title: "Enter your handle", body: "Type your username, with or without the @, or paste a link to your profile or a post." },
      { title: "Check what visitors see", body: "Open the link in a private browser window. Protected accounts only show posts to approved followers." },
      { title: "Style it", body: "Add your colours, logo or a \"Scan me\" frame." },
      { title: "Test and download", body: "Scan the preview, then download in PNG, JPEG, SVG or PDF, from 512 to 4096 px." },
    ],
    useCases: [
      { title: "Speakers and panels", body: "Put your handle code on the closing slide so the audience can follow and tag you during the session." },
      { title: "Live updates", body: "Point a code at the account that posts live news from a conference, match or launch." },
      { title: "Announcements", body: "Link to one post with the full details of an offer, release or statement." },
      { title: "Press kits", body: "Add your profile code to printed press materials and name cards." },
    ],
    tips: [
      "Link to a profile for follows and to a post for one specific message. A post link stays on that post however much you post afterwards.",
      "Handles change more often than people expect. If you might rename the account, a dynamic code lets you update the link after printing.",
      "On slides, make the code large. People scan from their seats, often several rows back.",
      "Write your handle in text under the code so people can search for you if the scan fails.",
      "Keep the code dark on a light background, even if your slides use a dark theme.",
    ],
    faq: [
      { q: "Do old twitter.com links still work?", a: "twitter.com links currently redirect to x.com. EndureQR builds x.com links when you type a username." },
      { q: "Does it open the X app?", a: "If the app is installed, the phone usually opens the profile in it. Otherwise it opens in the browser." },
      { q: "Can I link to a single post?", a: "Yes. Copy the post's link from the share menu and paste it in place of your username." },
      { q: "Can people see my profile without an account?", a: "X may ask visitors to log in before showing much. Open the link in a private browser window to see what they'll get." },
      { q: "Do X QR codes expire?", a: "No. Static codes never expire and have unlimited scans, as long as the profile or post still exists." },
      { q: "Is the X QR code generator free?", a: "Yes. There's no sign-up and no watermark, and you can add your logo, colours and a \"Scan me\" frame before downloading PNG, SVG, JPEG or PDF." },
    ],
    related: ["linkedin", "instagram", "tiktok", "url"],
    inDepth: [
      { type: "h2", id: "twitter-or-x-links", text: "Twitter or X: which link to use?" },
      {
        type: "p",
        text: "Both work. Twitter is now called X, and old twitter.com links redirect to x.com, so a Twitter QR code printed years ago still opens the profile. For anything new, use x.com links: they're the current address and avoid an extra redirect. Type your handle in the generator above and it builds the x.com link for you.",
      },
      {
        type: "table",
        head: ["To open", "Enter or paste", "Best for"],
        rows: [
          ["Your profile", "Your handle, e.g. **@yourname**", "Business cards, slides, merch"],
          ["One post", "The post link (Share, then Copy link), x.com/yourname/status/…", "An announcement, a launch, a pinned offer"],
          ["A list or community", "The list or community link", "Events and meetups"],
        ],
      },
      {
        type: "p",
        text: "If you change your handle, old links stop pointing at you and someone else can claim the name. If that might happen, use a [dynamic QR code](/dynamic-qr-code-generator) so you can update the link after printing.",
      },
    ],
  },

  // ── tiktok ───────────────────────────────────────────────────────────
  {
    slug: "tiktok",
    title: "TikTok QR Code Generator: Free, No Watermark",
    description:
      "Create a TikTok QR code that opens your profile or a video in one scan. Use it on products, packaging and merch. Free, no sign-up, no watermark, no expiry.",
    h1: "TikTok QR code generator",
    intro:
      "A TikTok QR code stores a link to your TikTok profile (tiktok.com/@username) or a single video and opens it in the TikTok app if installed, otherwise in the browser. Unlike the code in the TikTok app, EndureQR's version uses your colours, logo and frame and downloads as PNG, SVG, JPEG or PDF for print, free and without a watermark. Private accounts show little to people who scan.",
    steps: [
      { title: "Enter your username or a video link", body: "Type your username, with or without the @, and EndureQR builds the tiktok.com/@username link. To open one video, paste its link instead." },
      { title: "Check the account is public", body: "Private accounts only show videos to approved followers, so people who scan may see very little." },
      { title: "Style it", body: "Bold colours are fine, but keep the dots dark on a light background so the code scans reliably." },
      { title: "Test and download", body: "Scan the preview, then download PNG, JPEG, SVG or PDF for your print job." },
    ],
    useCases: [
      { title: "Product inserts", body: "Link to a video showing the product in use, or to your profile for more ideas." },
      { title: "Shop counters and windows", body: "Turn people browsing in person into followers who'll see your next drop." },
      { title: "Events and pop-ups", body: "Show a code on a banner so visitors can follow you and find videos from the day." },
      { title: "Creator merch", body: "Add your profile code to stickers, tote bags and phone cases." },
    ],
    tips: [
      "Printing on fabric or curved items? Make the code bigger than you would on paper and test the finished product, because stretch and folds distort the pattern.",
      "Point to a single video when it explains the product, and to the profile when you want follows.",
      "When linking a video, copy the link from the share menu and check it opens that clip, not your feed.",
      "Write your @username next to the code so people can search for you if they can't scan.",
      "Keep codes at least 2 cm (0.8 in) wide on small labels and test them under shop lighting.",
    ],
    faq: [
      { q: "Does a TikTok QR code open the app?", a: "If TikTok is installed, the link usually opens in the app. Otherwise it opens in the browser, where TikTok may prompt the viewer to log in or get the app." },
      { q: "Can I link to one video?", a: "Yes. Paste the video link instead of your username." },
      { q: "How is this different from the code in the TikTok app?", a: "EndureQR gives you a code in your own colours with your logo and frame, downloaded in PNG, SVG, JPEG or PDF up to 4096 px for print." },
      { q: "Can I swap the video later?", a: "Not on a static code. If you want to switch to a newer video, a dynamic code lets you change the destination after printing." },
      { q: "Do free TikTok QR codes have a watermark?", a: "No. EndureQR's free codes have no watermark, never expire and have unlimited scans." },
    ],
    related: ["instagram", "youtube", "x", "facebook"],
    inDepth: [
      { type: "h2", id: "tiktok-app-qr-code", text: "Where is my QR code in the TikTok app?" },
      {
        type: "p",
        text: "TikTok makes a profile QR code in the app: go to your profile, open the menu and choose **My QR code** (on some versions it's under **Settings and privacy**). It opens your profile only, in TikTok's design, and you save it as an image from your phone. Menu names change between app versions.",
      },
      {
        type: "table",
        head: ["", "TikTok app code", "EndureQR generator"],
        rows: [
          ["Opens", "Your profile", "Your profile or one video"],
          ["Design", "TikTok's styles", "Your colours, your logo, dot styles and a frame with text"],
          ["Download", "Image saved from the app", "PNG, JPEG, SVG or PDF up to 4096 px"],
          ["Made on", "Phone app only", "Phone or computer, no account needed"],
          ["Change the link later", "No", "Yes, with a dynamic code"],
        ],
      },
      { type: "h2", id: "which-tiktok-link", text: "Which TikTok link should the QR code open?" },
      {
        type: "table",
        head: ["To open", "Enter or paste", "Best for"],
        rows: [
          ["Your profile", "Your username, e.g. **@yourname**", "Packaging, stickers, shop windows"],
          ["One video", "The video link (Share, then Copy link)", "A product demo, a how-to, a recipe"],
        ],
      },
      {
        type: "p",
        text: "A code made here is a normal link, so any phone camera can scan it, not just the TikTok app. Add a frame with text such as \"Follow us on TikTok\" so people know what they'll get; see [how to add text to a QR code](/guides/add-text-to-qr-code).",
      },
    ],
  },

  // ── paypal ───────────────────────────────────────────────────────────
  {
    slug: "paypal",
    title: "PayPal QR Code Generator: Free PayPal.Me QR Codes",
    description:
      "Make a PayPal QR code that opens your PayPal.Me link, with or without a set amount. Great for stalls, tips and invoices. Free, no sign-up, no watermark.",
    h1: "PayPal QR code generator",
    intro:
      "A PayPal QR code stores your PayPal.Me link, optionally with a fixed amount and currency, and opens your PayPal payment page in the PayPal app or the browser. The payment happens entirely in PayPal: EndureQR never sees it or takes a cut, and any fees are PayPal's. Leave the amount blank for tips and donations, and check codes on public display regularly for stickers.",
    steps: [
      { title: "Find your PayPal.Me username", body: "Check you have a PayPal.Me link set up in your PayPal account. Your username is the part after paypal.me/." },
      { title: "Add an amount and currency", body: "Enter an amount and pick USD, EUR, GBP, AUD or CAD for a fixed price. Leave the amount empty to let people choose." },
      { title: "Style and test", body: "Add your colours and a \"Scan me\" frame, then scan the preview and check it opens your PayPal page with the right name and amount. You don't need to complete a payment to test it." },
      { title: "Download", body: "Save as PDF or SVG for signs, or PNG for invoices and emails." },
    ],
    useCases: [
      { title: "Market stalls and craft fairs", body: "Take payments from people who don't carry cash, with a code on the table." },
      { title: "Tips and donations", body: "Leave the amount blank on a tip jar, busking sign or charity poster." },
      { title: "Invoices", body: "Add a code with the exact amount to a printed invoice so clients can pay without typing details." },
      { title: "Shared costs", body: "Collect money for a group gift, club fees or a shared dinner with one code." },
    ],
    tips: [
      "Use one code per price. A set amount suits a fixed price, and for anything that varies, leave the amount out.",
      "Print your PayPal name and the amount in text next to the code, so payers can confirm they're paying the right person.",
      "On public displays, check regularly that nobody has stuck a different code over yours.",
      "Laminate signs for outdoor stalls and print at least 3 cm (1.2 in) wide so people can scan from across the table.",
      "Keep your PayPal.Me username stable. If you change it, codes with the old name stop reaching you.",
    ],
    faq: [
      { q: "What is a PayPal QR code?", a: "It's a QR code that holds your PayPal.Me link, optionally with an amount and currency. Scanning it opens your PayPal payment page on the person's phone." },
      { q: "Can I set a fixed amount?", a: "Yes. Add an amount and currency and they're included in the link. Leave the amount blank and the payer enters their own." },
      { q: "Does EndureQR process the payment?", a: "No. The code only opens your PayPal.Me link. The payment happens in PayPal, and EndureQR never sees it or takes a cut." },
      { q: "Does the payer need the PayPal app?", a: "No. The link opens in the PayPal app if it's installed, or in the browser if not." },
      { q: "Are PayPal QR codes free to make?", a: "Yes. The code is free, never expires and has unlimited scans. Any PayPal fees are set by PayPal." },
    ],
    related: ["venmo", "upi", "url", "whatsapp"],
  },

  // ── venmo ────────────────────────────────────────────────────────────
  {
    slug: "venmo",
    title: "Venmo QR Code Generator: Free, Printable, No Sign-Up",
    description:
      "Make a Venmo QR code that opens your profile so people can pay you. Add colours and a frame, then print it for stalls, tips and events. Free, no sign-up.",
    h1: "Venmo QR code generator",
    intro:
      "A Venmo QR code holds your Venmo profile link (venmo.com/u/your-username). Anyone who scans it with their phone camera lands on your profile, taps Pay and sends the amount. The payment happens entirely in Venmo: EndureQR never sees it or takes a cut. Make the code here when you want a print-ready version with your colours, a frame and an SVG or PDF file.",
    steps: [
      { title: "Find your Venmo username", body: "Open the Venmo app and tap the Me tab. Your username is shown under your name, after the @. Business profiles have their own username." },
      { title: "Enter it above", body: "Type the username without the @, or paste your venmo.com/u/ profile link. The code updates as you type." },
      { title: "Style and test", body: "Add colours and a \"Pay with Venmo\" frame, then scan the preview with your phone. It should open your own Venmo profile with your name and photo." },
      { title: "Download and print", body: "Save SVG or PDF for signs and table cards, or PNG for screens and social posts." },
    ],
    useCases: [
      { title: "Market stalls and pop-ups", body: "A code on the table lets customers pay without cash or a card reader." },
      { title: "Tips", body: "Tip jars, buskers, hairdressers, delivery and event staff." },
      { title: "Group costs", body: "Club fees, a shared dinner, a team gift or a carpool, collected with one code." },
      { title: "Fundraisers and school events", body: "Bake sales, raffles and sports clubs, alongside a cash box." },
    ],
    tips: [
      "Print your Venmo username and name in text next to the code, so payers can check they've reached the right profile before paying.",
      "Check signs on public display regularly. A sticker over your code would send payments to someone else.",
      "Print at least 3 cm (1.2 in) wide for a table and larger on a wall. Our free size calculator gives the exact size for any scanning distance.",
      "If you change your Venmo username, the old code stops reaching you. Make and print a new one.",
      "Selling goods or services? Venmo expects you to use a business profile for that, which has its own username and fees.",
    ],
    faq: [
      { q: "What is a Venmo QR code?", a: "It's a QR code that opens a Venmo profile. Scan it with a phone camera or the Venmo app, and the profile opens so you can tap Pay and send money." },
      { q: "How do I find my own Venmo QR code?", a: "In the Venmo app, go to the Me tab, tap the QR code button on your profile picture and choose Venmo me. You can share that image, or make a print-ready version here from your username." },
      { q: "Can I set an amount in a Venmo QR code?", a: "Not reliably. Venmo's own QR code opens your profile and the payer types the amount, and Venmo doesn't document a link that pre-fills one. Print the price next to the code instead." },
      { q: "Does EndureQR process the payment?", a: "No. The code only opens your Venmo profile. The payment happens in Venmo, and EndureQR never sees it or takes a cut." },
      { q: "Does a Venmo QR code expire?", a: "No. It's a static code that holds your profile link, so it keeps working as long as your Venmo username stays the same." },
      { q: "Can people outside the US pay with Venmo?", a: "No. Venmo works only in the US. For international payers, add a PayPal QR code next to it." },
    ],
    related: ["paypal", "upi", "url"],
    inDepth: [
      { type: "h2", id: "venmo-code-vs-this", text: "Venmo's own QR code or this one?" },
      {
        type: "p",
        text: "Both open the same profile. Venmo's code, under **Me > QR code > Venmo me** in the app, is the quickest to show on your phone screen. Venmo's help centre says it can be scanned with the Venmo app or a phone camera ([Personal QR codes on Venmo](https://help.venmo.com/cs/articles/personal-qr-codes-on-venmo-faq-vhel316)). A code made here holds your **venmo.com/u/** profile link, and adds what a printed sign needs:",
      },
      {
        type: "table",
        head: ["", "Venmo app code", "Code made here"],
        rows: [
          ["Opens your Venmo profile", "Yes", "Yes"],
          ["Scans with a phone camera", "Yes", "Yes"],
          ["Files", "Image from the app", "PNG, SVG, JPEG or PDF"],
          ["Your colours, logo and a frame", "No", "Yes"],
          ["Printable sign with your name under the code", "No", "Yes, with our [QR code templates](/qr-code-templates)"],
          ["Pre-filled amount", "No", "No"],
        ],
      },
      { type: "h2", id: "venmo-business", text: "Personal or business profile?" },
      {
        type: "p",
        text: "Friends paying you back, or tips, can go to a personal profile. If you sell goods or services, Venmo asks you to use a business profile, which you can add from your existing account. Business profiles have their own username, so make the code from that username. Venmo lists its fee for QR code and direct payments to business profiles as 1.9% + 10¢ ([Venmo business profiles](https://venmo.com/business/profiles)); fees can change, so check that page.",
      },
      {
        type: "p",
        text: "Whichever you use, print your name and username under the code and check public signs for stickers. More in [are QR codes safe?](/guides/are-qr-codes-safe)",
      },
    ],
  },

  // ── upi ──────────────────────────────────────────────────────────────
  {
    slug: "upi",
    title: "UPI QR Code Generator: Free, With Amount and Note",
    description:
      "Free UPI QR code generator: enter your UPI ID to get a payment QR code that works with GPay, PhonePe, Paytm and BHIM. Add an amount and note. No sign-up.",
    h1: "UPI QR code generator",
    intro:
      "Make a free UPI QR code for your UPI ID. People scan it with any UPI app, such as Google Pay, PhonePe, Paytm, BHIM or their bank's app, and the payment screen opens with your UPI ID and name filled in. You can also set a fixed amount and a note, such as an order or table number. The code is made in your browser and never expires.",
    steps: [
      { title: "Enter your UPI ID", body: "Type the UPI ID you receive money on, such as yourname@okaxis or 9876543210@ybl. You'll find it in your UPI app's profile." },
      { title: "Add your name", body: "Use the name on your bank account. Payers see the bank's verified name on their screen, so a matching name builds trust." },
      { title: "Set an amount (optional)", body: "Leave the amount empty for a code customers can pay any amount with, or set a fixed price for one product, fee or ticket." },
      { title: "Test and print", body: "Scan the code with your own UPI app to check the name, but stop before entering your PIN. Then download PNG, SVG or PDF." },
    ],
    useCases: [
      { title: "Shops and stalls", body: "A counter or stall sign customers scan to pay any amount, with no card machine." },
      { title: "Fixed-price items", body: "A code with the amount already set for a ticket, a class fee or a set menu." },
      { title: "Invoices and bills", body: "Print a code on an invoice so clients can pay the exact amount in one scan." },
      { title: "Donations and collections", body: "Temple, school and community collections, or splitting the cost of an event." },
    ],
    tips: [
      "Print your name under the code, so customers can check it matches the name their UPI app shows before they pay.",
      "Check your sign every day. Scammers sometimes stick their own QR code over a shop's code; a laminated sign behind the counter is harder to tamper with.",
      "Leave the amount empty for a counter sign. Set an amount only when the price is always the same.",
      "Test with your own UPI app before printing, and stop at the PIN screen. You should see your name and, if set, the amount.",
      "Print at least 3 cm (1.2 in) wide for a counter, and larger on a wall sign. Our printable scan-to-pay template is already sized for this.",
    ],
    faq: [
      { q: "Which apps can scan a UPI QR code?", a: "Any UPI app: Google Pay, PhonePe, Paytm, BHIM, Amazon Pay and the apps from most Indian banks. The code uses the standard UPI payment format, so it isn't tied to one app." },
      { q: "Is this UPI QR code free?", a: "Yes. It's free with no sign-up, no fees and no expiry. EndureQR never handles the money: payments go straight from the payer's bank to yours through UPI." },
      { q: "Can I set a fixed amount?", a: "Yes. Enter an amount and the payment screen opens with it filled in. Leave it empty and the payer types the amount." },
      { q: "Does a UPI QR code expire?", a: "No. A static code holds your UPI ID itself, so it keeps working as long as that UPI ID is active. If you change banks or UPI ID, make a new code." },
      { q: "Is it safe to share my UPI QR code?", a: "Yes, it only lets people send you money, the same as sharing your UPI ID. You never need to scan a code or enter your PIN to receive money; anyone asking you to do that is attempting a scam." },
      { q: "Should a business use this or a merchant QR from the bank?", a: "For small sellers this works well. Larger businesses often use a merchant QR from their bank or payment provider, which adds settlement reports and a verified business name." },
    ],
    related: ["paypal", "whatsapp", "url"],
    inDepth: [
      { type: "h2", id: "what-is-in-a-upi-qr-code", text: "What's inside a UPI QR code?" },
      {
        type: "p",
        text: "A UPI QR code holds a short payment link in the standard UPI format, for example **upi://pay?pa=yourname@okaxis&pn=Your%20Name&cu=INR**. When someone scans it, their UPI app reads the link and opens the payment screen with those details filled in. Nothing passes through EndureQR: the code only tells the payer's app where to send the money.",
      },
      {
        type: "table",
        head: ["Part", "What it means", "Example"],
        rows: [
          ["pa", "Payee address: your UPI ID", "yourname@okaxis"],
          ["pn", "Payee name shown to the payer", "Your%20Name"],
          ["am", "Amount in rupees (optional)", "250.00"],
          ["cu", "Currency, always INR for UPI", "INR"],
          ["tn", "Transaction note (optional)", "Table%204"],
        ],
      },
      { type: "h2", id: "upi-qr-safety", text: "Staying safe with UPI QR codes" },
      {
        type: "ul",
        items: [
          "**You never scan to receive money.** Scanning a QR code and entering your PIN always sends money. If a buyer asks you to scan their code to receive a payment, it's a scam.",
          "**Payers should check the name.** The UPI app shows the name registered with the bank before the PIN screen. Print your name under the code so customers can compare.",
          "**Watch for stickers.** A fake code stuck over yours sends payments to someone else. Check your sign each day, and keep it behind glass or at the counter. More in [are QR codes safe?](/guides/are-qr-codes-safe)",
        ],
      },
      { type: "h2", id: "print-a-upi-sign", text: "Print a scan-to-pay sign" },
      {
        type: "p",
        text: "Our free [printable QR code templates](/qr-code-templates) include a scan-to-pay sign with your name under the code. Paste your UPI link from the generator above (it starts with upi://), or download this code as SVG and place it in your own design. For other countries, the [PayPal QR code generator](/qr-code-generator/paypal) works the same way with a PayPal.Me link.",
      },
    ],
  },
];

export const qrTypePage = (slug: string) => QR_TYPE_PAGES.find((p) => p.slug === slug);
