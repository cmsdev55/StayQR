import type { GuideBlock } from "./guides";

export type Industry = {
  slug: string;
  name: string;
  /** Short line used in the marquee. */
  line: string;
  /** The search phrase, shown above the headline inside the H1 ("Menu QR codes"). */
  keyword: string;
  /** <title>, without the brand suffix when that would pass 60 characters. */
  seoTitle: string;
  /** Meta description, 140–155 characters. */
  metaDescription: string;
  headline: string;
  intro: string;
  /** 40–80 word answer to "How do {industry} use QR codes?", the first section after the hero. */
  answer: string;
  /** Destinations the code points at over time (the URL morph). */
  destinations: string[];
  useCases: { title: string; body: string }[];
  stat: { value: string; label: string };
  /** A worked example: one realistic scenario told as 3–5 short steps (no real business names, no statistics). */
  example: { title: string; steps: string[] };
  faq: { q: string; a: string }[];
  /** Optional long-form section (practical detail) for the industries people actually search for. */
  inDepth?: GuideBlock[];
  /** Sitemap lastmod when this page's copy changed after the shared marketing date. */
  updated?: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "restaurants",
    updated: "2026-12-04",
    answer: "Restaurants use QR codes to open the menu, ordering page, WiFi and review page from table tents, receipts and windows. A dynamic code lets you print the table card once and change the menu it opens, for brunch, a new season or new prices, without reprinting. A free static WiFi code lets guests join without asking for the password. Keep printed menus for guests who prefer them.",
    keyword: "Restaurant QR codes",
    seoTitle: "Restaurant QR Codes: Menus, WiFi, Reviews & Ordering",
    metaDescription: "QR codes for restaurants: a menu code you can update without reprinting, free WiFi and Google review codes, and scans by table. First dynamic code free.",
    name: "Restaurants",
    line: "Menus that change nightly",
    headline: "Print the table tent once. Change the menu every night.",
    intro: "Point one code at today's menu, swap it for the brunch menu on Sunday, and see which tables scan most, without reprinting a thing.",
    destinations: ["menu.osteria.co/dinner", "menu.osteria.co/brunch", "menu.osteria.co/winter-specials"],
    useCases: [
      { title: "Seasonal menus", body: "Switch the destination when the menu changes. The code on every table stays the same." },
      { title: "Order and pay", body: "Send guests straight to your ordering page, then back to the menu after service." },
      { title: "Reviews after the meal", body: "Put a code on the receipt that asks for a review, and change the review site whenever you like." },
    ],
    stat: { value: "1 print", label: "for every menu change this year" },
    example: {
      title: "Example: one code for a whole season of menus",
      steps: [
        "A café owner creates a dynamic code, adds the café logo and points it at the current menu page. They download a print-ready SVG and put it on every table card.",
        "In spring the menu changes. The owner pastes in the link to the new menu, and the next guest who scans sees it. The table cards stay where they are.",
        "On Sunday mornings they switch the destination to the brunch menu from their phone, then switch it back after service.",
        "At the end of the month they open the weekday-by-hour heatmap to see when guests look at the menu, and export the scans as CSV.",
        "When the café closes for a winter break, they pause the code. Anyone who scans sees a short message and the date the café reopens.",
      ],
    },
    faq: [
      { q: "Can each table have its own code?", a: "Yes. Create one code per table from a CSV and see scans by table in analytics." },
      { q: "What if we close for the season?", a: "Pause the code and guests see a friendly page with your reopening date." },
      { q: "Do guests need an app to scan the menu?", a: "No. The camera on a modern iPhone or Android phone opens the link directly." },
      { q: "Can EndureQR take orders or payments at the table?", a: "No. EndureQR sends guests to the page you choose, such as your existing ordering or payment page. It is not an ordering system itself." },
      { q: "Can guests join our Wi-Fi with a code?", a: "Yes. The free Wi-Fi code connects a phone to your network without typing the password, with no sign-up or watermark. The password is stored in the code itself, so make a new code if you change it." },
    ],
    inDepth: [
      { type: "h2", id: "which-codes", text: "Which QR codes does a restaurant need?" },
      {
        type: "p",
        text: "Most restaurants end up with four or five codes, each doing one job. Keeping them separate, with a short label under each, works better than one code that opens a page of buttons.",
      },
      {
        type: "table",
        head: ["Code", "Opens", "Static or dynamic", "Where it goes"],
        rows: [
          ["Menu", "Your menu page or PDF", "Dynamic if the menu file or link changes; static if you edit one menu page on your own site", "Table tents, the window, takeaway bags"],
          ["WiFi", "Joins your guest network", "Static (free). Reprint it if you change the password", "Table cards, the counter"],
          ["Google reviews", "Your Google review form", "Static is fine; the review link doesn't change", "Receipts, the bill folder, the door"],
          ["Ordering or payment", "Your existing ordering or payment page", "Dynamic, so you can switch providers without reprinting", "Tables, flyers, delivery bags"],
          ["Instagram or TikTok", "Your profile", "Static", "Menus, cups, the counter"],
        ],
      },
      {
        type: "p",
        text: "Each one can be made free in the [QR code generator](/qr-code-generator): the [WiFi QR code](/qr-code-generator/wifi), a [Google review QR code](/guides/qr-code-for-google-reviews) and the [Instagram QR code](/qr-code-generator/instagram). For feedback after a meal, a [Google Form QR code](/guides/google-form-qr-code) is a quick, free option.",
      },
      { type: "h2", id: "static-or-dynamic-menu", text: "Menu QR code: static or dynamic?" },
      {
        type: "p",
        text: "A **static** code stores the menu link itself and is free forever. It's enough if your menu lives on one page of your own website that you edit, such as yoursite.com/menu, because the link never changes. A **dynamic** code stores a short link that you can point somewhere new. Choose it when the menu is a PDF you replace, when you switch between lunch, dinner and brunch menus, or when you want to see scans by table.",
      },
      {
        type: "table",
        head: ["", "Static menu code", "Dynamic menu code"],
        rows: [
          ["Price", "Free, no account", "First one free with an account; unlimited on Pro"],
          ["Change the menu link after printing", "No", "Yes, from your phone"],
          ["Scans by day and hour (and by table, with one code per table)", "No", "Yes"],
          ["Pause for a holiday closure", "No", "Yes, with your reopening date"],
          ["Keeps working if you stop paying", "Yes", "Yes: EndureQR codes keep redirecting to the last link you set"],
        ],
      },
      { type: "h2", id: "placement-size", text: "Where to place restaurant QR codes, and how big" },
      {
        type: "ul",
        items: [
          "**Table tents and stickers:** at least 3 cm (1.2 in) wide, because guests scan from their seat. Our step-by-step guide on [how to make a QR code for a restaurant menu](/guides/qr-code-for-restaurant-menu) recommends 5 cm or more for table tents.",
          "**Front window:** about 15–20 cm wide so people can scan from the pavement, at eye level, away from glare.",
          "**Receipts:** 2.5 cm is enough at arm's length. Thermal printers blur fine detail, so use a short link, which makes a simpler code.",
          "**Always add a label** such as \"Scan for the menu\" or \"Scan to join WiFi\". People scan more when they know what they'll get.",
        ],
      },
      {
        type: "p",
        text: "The [QR code size calculator](/qr-code-size-calculator) works out the minimum size for any distance, and the [printable QR code templates](/qr-code-templates) include ready-made table cards.",
      },
      { type: "h2", id: "phone-friendly-menu", text: "Make the menu easy to read on a phone" },
      {
        type: "ul",
        items: [
          "**A web page beats a big PDF.** It loads faster on weak signal and the text reflows to the screen. If you use a PDF, keep it small and in portrait; see [how to make a QR code for a PDF](/guides/qr-code-for-pdf).",
          "**Put prices and allergens on the menu page itself**, not in a separate download.",
          "**Keep printed menus available.** Some guests can't or don't want to use a phone.",
          "**Test on cellular data from a table**, not on the office WiFi, before you print.",
        ],
      },
    ],
  },
  {
    slug: "real-estate",
    updated: "2026-12-04",
    answer: "Estate agents use QR codes on sign riders, flyers and brochures to open a listing's photos, price and viewing times. With a dynamic code, the same printed sign rider can point at each new listing, or at your available-properties page once a home goes under offer, and scan counts show which signs draw interest. A free vCard code lets buyers save your contact details.",
    keyword: "Real estate QR codes",
    seoTitle: "Real Estate QR Codes for Yard Signs and Listings",
    metaDescription: "Put one QR code on your sign rider, point it at the current listing, then switch to the next one when it sells. See which signs bring buyers. Start free.",
    name: "Real estate",
    line: "Signs that outlive the listing",
    headline: "One yard sign. Every listing you'll ever have.",
    intro: "Put a code on your sign rider and point it at the current listing. When it sells, point it at the next one, and see which signs bring buyers in.",
    destinations: ["homes.co/42-elm-street", "homes.co/9-harbor-view", "homes.co/agent/maria-lopez"],
    useCases: [
      { title: "Sign riders", body: "Reuse the same sign for every property by changing where the code points." },
      { title: "Open house sign-in", body: "Send visitors to a sign-in form and follow up with the ones who scanned." },
      { title: "Flyers and brochures", body: "Link to a video tour today and the price update tomorrow." },
    ],
    stat: { value: "0 reprints", label: "when a listing goes under offer" },
    example: {
      title: "Example: one sign rider for every listing",
      steps: [
        "An estate agent creates a dynamic code, adds a frame that says \"Scan for details\" and downloads a print-ready SVG for the sign rider.",
        "They point the code at the listing page for the house on sale. Buyers who scan from the pavement see the photos, price and viewing times.",
        "When the house goes under offer, the agent points the code at their page of available properties. The sign can stay up a little longer and still be useful.",
        "For the next instruction, they move the rider to the new property and point the code at its listing.",
        "Each month they check daily scans and the city breakdown for each sign, and export the figures as CSV for their own records.",
      ],
    },
    faq: [
      { q: "Can I see which sign was scanned?", a: "Yes. Give each sign its own code and compare scans by sign, city and time of day." },
      { q: "Does it work on printed brochures?", a: "Yes. Download print-ready SVG and the code stays sharp at any size." },
      { q: "Can buyers save my contact details from a code?", a: "Yes. The free contact card (vCard) code saves your name, number and email to a buyer's phone, and it never expires. Your details are stored in the code, so if they change, either make a new code or use a dynamic code that points at your profile page." },
      { q: "How big should the code be on a sign?", a: "Bigger than on a brochure, because people scan signs from the pavement. Test a printed proof from where a buyer would stand, and leave a clear margin around the code." },
    ],
    inDepth: [
      { type: "h2", id: "what-to-link", text: "What should a real estate QR code open?" },
      {
        type: "table",
        head: ["Printed on", "Best destination", "Why"],
        rows: [
          ["For-sale sign or sign rider", "The listing page with photos, price and viewing times", "Buyers walking past want the details now, without calling"],
          ["Window card at the agency", "The listing, or a search page for that area", "Works after hours"],
          ["Flyer or brochure", "A video or 3D tour, or the floor plan PDF", "More than fits on paper"],
          ["Open house sign-in", "A short sign-in form", "Collects visitors' details without a clipboard"],
          ["Business card", "Your contact card (vCard) or agent profile", "Saves your number in one scan"],
          ["After the sale", "Your available-properties page", "The sign keeps working for you"],
        ],
      },
      {
        type: "p",
        text: "Use a dynamic code on anything that outlives one listing, such as sign riders and agency window cards, so you can point it at the next property. A free static code is fine for a one-off brochure. For the open house form, a [Google Form QR code](/guides/google-form-qr-code) is the quickest free option, and the [vCard QR code generator](/qr-code-generator/vcard) makes a contact code for your [business card](/guides/qr-code-business-card).",
      },
      { type: "h2", id: "sign-size", text: "How big should the QR code be on a for-sale sign?" },
      {
        type: "p",
        text: "Size it for the distance people scan from. A good rule is about one tenth of the scanning distance: a sign read from the pavement 3 metres away needs a code around 30 cm (12 in) wide, and a sign rider scanned from 1.5 metres needs about 15 cm (6 in). Keep the link short so the code has fewer, bigger squares, leave a white margin around it, and test a printed proof from where a buyer would actually stand. The [QR code size calculator](/qr-code-size-calculator) works it out for any distance.",
      },
      { type: "h2", id: "tracking", text: "Find out which signs bring buyers" },
      {
        type: "p",
        text: "Give each sign, flyer batch and portal ad its own dynamic code and you can compare scans by day, time and approximate city. That shows which streets and which kinds of print actually drive interest, without asking buyers how they found you. Our guide to [tracking QR code scans](/guides/track-qr-code-scans) explains what scan data can and can't tell you.",
      },
      { type: "h2", id: "tips", text: "Tips for real estate QR codes" },
      {
        type: "ul",
        items: [
          "**Add a call to action** such as \"Scan for photos and price\". A bare code gets far fewer scans.",
          "**Check the listing page works on a phone** and loads quickly on mobile data.",
          "**Keep the brokerage and agent details on the sign itself.** Local advertising rules often require them, whatever the code opens.",
          "**Choose weatherproof materials** for outdoor signs; faded or glossy codes scan badly in sunlight.",
          "**Don't rely on the code alone.** Print a phone number or a short web address next to it.",
        ],
      },
    ],
  },
  {
    slug: "events",
    answer: "Event organisers use QR codes on posters, badges and signs to open the agenda, venue map, WiFi and feedback form. Because schedules change after the print deadline, a dynamic code lets the same printed badge open the live agenda during the event and the recordings afterwards. Tickets need a unique code per attendee from a ticketing system. EndureQR makes information codes, not tickets.",
    keyword: "Conference QR codes",
    seoTitle: "QR Codes for Conferences: Badges, Agendas, Maps",
    metaDescription: "Print QR codes on badges, posters and lanyards that always open the latest agenda, venue map or feedback form, even after the schedule changes. Start free.",
    name: "Events",
    line: "Schedules that move with the day",
    headline: "The schedule changed. Your badges didn't need to.",
    intro: "Codes on badges, posters and lanyards that always open the latest agenda, map or feedback form, even after the event ends.",
    destinations: ["summit.io/agenda", "summit.io/map/hall-b", "summit.io/feedback"],
    useCases: [
      { title: "Live agendas", body: "Room changes and late speakers update instantly behind the same code." },
      { title: "Sponsor booths", body: "Give every sponsor a code and a report of who scanned it." },
      { title: "After the event", body: "Point the code at recordings and next year's early-bird tickets." },
    ],
    stat: { value: "1 code", label: "per badge, from the first session to the recordings" },
    example: {
      title: "Example: one badge code from first morning to recordings",
      steps: [
        "The events team creates a dynamic code, adds the event logo and colours, and sends the print-ready PDF to the badge printer weeks ahead.",
        "On the day, the code opens the live agenda. When a speaker moves rooms, the team updates the agenda page and the printed badges stay correct.",
        "On the last afternoon, one of the team changes the destination to the feedback form from their phone. The next scan of any badge opens the form.",
        "After the event, they point the code at the recordings page, and later at early-bird tickets for next year.",
        "They check the weekday-by-hour heatmap to see when attendees used their badges most, and export the scans as CSV for the post-event review.",
      ],
    },
    faq: [
      { q: "Can I schedule a destination change?", a: "Scheduled switching is on our roadmap. Today you change the destination in a few seconds from your phone, and every printed badge follows straight away." },
      { q: "Is there a scan limit for big events?", a: "No. Every plan has unlimited scans." },
      { q: "Can we create codes for every session or sponsor at once?", a: "Yes. Upload a CSV of up to 500 rows to create the codes in one go, and download a ZIP of print-ready SVGs, one per row." },
      { q: "Can attendees add the event to their calendar?", a: "Yes. The free event code adds the date, time and place to a phone's calendar. The details are stored in the code, so if the date might move, use a dynamic code that points at your event page instead." },
      { q: "What happens to the codes after the event?", a: "They keep working. Point them at recordings or next year's page, or pause them with a message until registration opens." },
    ],
  },
  {
    slug: "retail",
    answer: "Retailers use QR codes on packaging, shelf talkers and windows to open care guides, manuals, promotions and app downloads. Packaging stays on shelves long after a web page changes, so a dynamic code lets you update where on-pack codes point without new packaging, and send iPhone and Android shoppers to different app stores. Send the printer an SVG or PDF so the code stays sharp.",
    keyword: "Packaging QR codes",
    seoTitle: "QR Codes for Product Packaging and Retail",
    metaDescription: "Put QR codes on packaging, shelves and windows that open the right page today and next season. Edit the link after printing; see scans by city and device.",
    name: "Retail",
    line: "Packaging that stays current",
    headline: "Packaging lasts for years. Your links should too.",
    intro: "Put codes on products, shelves and windows that open the right page today and the right page next season.",
    destinations: ["shop.nord.com/care-guide", "shop.nord.com/restock", "shop.nord.com/winter-sale"],
    useCases: [
      { title: "On-pack codes", body: "Link to care guides, recipes or warranty pages, and update them without new packaging." },
      { title: "Shelf talkers", body: "Run a promotion this week and a different one next week, same printed card." },
      { title: "Window displays", body: "Let passers-by shop the window after hours." },
    ],
    stat: { value: "5 years", label: "of shelf life, one code" },
    example: {
      title: "Example: on-pack codes that outlast the packaging",
      steps: [
        "A homeware brand creates a dynamic code for a new product line, points it at the care guide and sends the print-ready SVG to the packaging printer with the artwork.",
        "Months later the care guide moves to a new page on their website. They update the destination, and every box already on the shelf opens the new page on the next scan.",
        "For a shelf talker in their own shop, they make a second code with separate iPhone and Android links, so each shopper lands in the right app store for the brand's app.",
        "When the product line is replaced, they point the on-pack code at the new range, so older stock still leads somewhere useful.",
        "They check the device and country breakdown to see where packs are being scanned, and export it as CSV for the next packaging review.",
      ],
    },
    faq: [
      { q: "Can I add our logo?", a: "Yes, on every plan, including free static codes. The code switches to its highest error correction so it still scans with the logo in place." },
      { q: "What if a product is discontinued?", a: "Redirect its code to the replacement product so old packaging still sells." },
      { q: "Will packaging codes still work if we cancel?", a: "Yes. Codes keep redirecting to their last destination after you cancel. Editing and new analytics pause until you resume." },
      { q: "Which file should we send to the packaging printer?", a: "SVG or PDF. Both are vector formats, so the code stays sharp at any size. PNG and JPG suit screens and digital use." },
      { q: "Can iPhone and Android shoppers go to different places?", a: "Yes. Smart redirects let you set a separate iPhone link and Android link, such as the right app store for each." },
    ],
  },
  {
    slug: "healthcare",
    answer: "Clinics and practices use QR codes on posters, leaflets and appointment cards to open public pages: check-in forms on their own systems, booking pages, aftercare guidance and directions. A dynamic code keeps every printed leaflet pointing at the current version. Keep personal and clinical details out of the code and its link. EndureQR counts only anonymous scans and holds no compliance certification such as HIPAA.",
    keyword: "Healthcare QR codes",
    seoTitle: "Healthcare QR Codes for Patient Forms and Leaflets",
    metaDescription: "QR codes on leaflets, waiting-room posters and appointment cards that always open the current form, guidance or booking page. Update them, no reprinting.",
    name: "Healthcare",
    line: "Forms and guidance that update",
    headline: "Patient leaflets that never point to an old form.",
    intro: "Codes on leaflets, waiting-room posters and appointment cards that always open the current form, guidance or booking page.",
    destinations: ["clinic.health/check-in", "clinic.health/flu-season", "clinic.health/book"],
    useCases: [
      { title: "Digital check-in", body: "Patients scan at reception and fill in the current intake form." },
      { title: "Up-to-date guidance", body: "Update aftercare instructions without reprinting every leaflet." },
      { title: "Booking", body: "Send people to your booking page, or to a phone number out of hours." },
    ],
    stat: { value: "Always", label: "the current form, from every leaflet already printed" },
    example: {
      title: "Example: one waiting-room poster that always opens the current form",
      steps: [
        "A practice manager creates a dynamic code for the waiting-room poster and points it at the check-in form, which runs on the practice's own system.",
        "When the form is replaced with a new version, they change the destination. The poster on the wall opens the new form on the next scan.",
        "A second code on appointment cards opens the online booking page. While the building is closed for refurbishment, they point it at a page with directions to the temporary site.",
        "In flu season, the code on the patient leaflet opens the vaccination information page. Afterwards, it goes back to the general guidance page.",
        "They check daily scans to see whether patients use the poster. The figures are anonymous counts, and no IP addresses are stored.",
      ],
    },
    faq: [
      { q: "Do you collect patient data?", a: "No. EndureQR only counts anonymous scans: device type, city and time. Forms stay on your own systems." },
      { q: "Can staff edit codes?", a: "Team seats with their own logins are on our roadmap. Today one account manages your codes, and an update from any device takes seconds." },
      { q: "Should we put patient information in a QR code?", a: "No. Use codes only to open public pages, such as booking, opening hours, directions, leaflets or a check-in form hosted on your own system. Keep personal and clinical details out of the code and its link." },
      { q: "Does EndureQR hold a healthcare compliance certification?", a: "No. EndureQR holds no compliance certification, such as HIPAA. It redirects scans to the pages you choose and counts them anonymously, so any form that collects patient details should stay on your own approved systems." },
      { q: "Can patients call the practice by scanning?", a: "Yes. The free phone code opens the dialler with your number filled in. It needs no sign-up and never expires, so it suits posters and appointment cards." },
    ],
  },
  {
    slug: "hotels",
    updated: "2026-12-04",
    answer: "Hotels use QR codes on room cards, lift posters and reception signs to open guest information, WiFi, spa or restaurant bookings and checkout pages. With dynamic codes, one card per room stays in place all year while the page it opens changes, and room codes can be created in bulk from a CSV. A free WiFi code connects guests without typing, but needs reprinting when the password changes.",
    keyword: "Hotel QR codes",
    seoTitle: "Hotel QR Codes for Room Cards, WiFi and Check-Out",
    metaDescription: "One QR code per room card for WiFi, breakfast hours, spa bookings and check-out. Change what it opens from your phone, with no reprinting. Start free.",
    name: "Hotels",
    line: "Room cards guests actually use",
    headline: "Every room card, always up to date.",
    intro: "Wi-Fi details, breakfast hours, spa bookings and checkout: one code per room that you can change from your phone.",
    destinations: ["stay.harbourhotel.com/room-info", "stay.harbourhotel.com/spa", "stay.harbourhotel.com/checkout"],
    useCases: [
      { title: "Room information", body: "Replace the printed binder with a page you can edit any time." },
      { title: "Upsells", body: "Promote the spa in winter and the rooftop bar in summer from the same card." },
      { title: "Reviews at checkout", body: "Point the code at your review page on the morning of departure." },
    ],
    stat: { value: "1 card", label: "per room, kept current all year" },
    example: {
      title: "Example: one card per room, all year round",
      steps: [
        "The front-office manager uploads a CSV of room numbers and downloads a ZIP of print-ready SVGs, one code per room, for the in-room cards.",
        "Every code opens the guest information page with breakfast hours, Wi-Fi details and checkout times. When breakfast hours change, they edit the page and nothing is reprinted.",
        "A separate code on the lift poster opens the spa booking page in winter. In summer they point it at the rooftop bar instead.",
        "The room codes live in their own folder. When one room needs a different link, such as a guide for an accessible room, the manager searches for the room number and changes that code alone.",
        "They check the weekday-by-hour heatmap to see when guests look for information, and plan front-desk messages around it.",
      ],
    },
    faq: [
      { q: "Can we use one code per room?", a: "Yes. Create them in bulk from a CSV with room numbers." },
      { q: "Do guests need an app?", a: "No. The phone camera opens the link directly." },
      { q: "Can guests join the Wi-Fi by scanning?", a: "Yes. The free Wi-Fi code connects a phone to your network without typing the password. The password is stored in the code itself, so you need a new code when the password changes." },
      { q: "What if part of the hotel is closed?", a: "Pause the codes for that area. Guests who scan see a friendly page with your message and an optional date when the code is back on." },
      { q: "Can a code open our app on both iPhone and Android?", a: "Yes. Smart redirects send iPhone users to one link and Android users to another, such as the right app store for each." },
    ],
    inDepth: [
      { type: "h2", id: "where-hotels-use-qr", text: "Where hotels use QR codes" },
      {
        type: "table",
        head: ["Place", "What the code opens", "Static or dynamic"],
        rows: [
          ["In-room card or desk tent", "Guest information: WiFi, breakfast hours, checkout time, house rules", "Dynamic, so the page can change without new cards"],
          ["Bedside or bathroom", "Room service menu, housekeeping request form", "Dynamic"],
          ["WiFi card", "Joins the guest network directly", "Static (free); reprint when the password changes"],
          ["Lift and lobby posters", "Spa, restaurant or bar booking, today's events", "Dynamic, to promote something different each season"],
          ["Reception and checkout", "Your Google or Tripadvisor review page, invoice request", "Static or dynamic"],
          ["Key card sleeve", "Map, directions, local guide, parking information", "Dynamic"],
        ],
      },
      { type: "h2", id: "guest-information-page", text: "Replace the room binder with one guest page" },
      {
        type: "p",
        text: "The most useful hotel QR code opens a single guest page with everything a guest asks at reception: the WiFi name, breakfast times, checkout time, how to call reception, spa hours and nearby places to eat. Write it as a normal page on your website, or a shared document, and point every room's code at it. When breakfast hours change, you edit the page once instead of reprinting a card for every room.",
      },
      {
        type: "ul",
        items: [
          "**Lead with the questions guests ask most:** WiFi, breakfast, checkout and parking.",
          "**Offer the main languages your guests speak** on the same page, with links at the top, so one code serves everyone.",
          "**Keep it light.** Guests often scan on roaming data, so avoid large PDFs and auto-playing video.",
          "**Keep a printed summary in the room** for guests who don't use a phone.",
        ],
      },
      { type: "h2", id: "hotel-wifi-qr", text: "Hotel WiFi QR codes" },
      {
        type: "p",
        text: "A [WiFi QR code](/qr-code-generator/wifi) joins a phone to your network without typing the password. It's free and static: the network name and password are stored in the code itself, so it can't be changed after printing. If you rotate the guest password every month, print the WiFi code on a small card that's cheap to replace, or show the current password on the dynamic guest page instead. The [WiFi QR code guide](/guides/wifi-qr-code) explains which security settings to choose.",
      },
      { type: "h2", id: "safety", text: "Keep guests safe from fake codes" },
      {
        type: "p",
        text: "QR code scams target hotels too: fake stickers on parking signs or in lifts that lead to payment pages. Use codes that open your own domain, add your logo and a clear label such as \"Harbour Hotel guest information\", check public codes regularly, and never ask for card details through a code in a public area. Guests can check any code with the [QR code scanner](/qr-code-scanner) before opening it, and our guide to [whether QR codes are safe](/guides/are-qr-codes-safe) covers the warning signs.",
      },
      { type: "h2", id: "size", text: "What size to print hotel QR codes" },
      {
        type: "p",
        text: "In-room cards and desk tents work at 2.5–3 cm (about 1 in), because guests hold them. Lift and lobby posters need more: about a tenth of the scanning distance, so 15 cm for people scanning from 1.5 metres. The [QR code size calculator](/qr-code-size-calculator) gives the exact size, and [bulk creation](/bulk-qr-code-generator) makes one code per room from a list of room numbers.",
      },
    ],
  },
  {
    slug: "education",
    answer: "Schools and universities use QR codes on handouts, noticeboards and slides to open reading lists, timetables, sign-up forms and open-day pages. A dynamic code lets a handout printed once point at each new term's resources, and pausing it shows a message when a link should stop working. Scanning needs no app or account, and EndureQR analytics record anonymous counts, not student details.",
    keyword: "QR codes for schools",
    seoTitle: "QR Codes for Schools and Teachers: Reuse Every Term",
    metaDescription: "QR codes on worksheets, noticeboards and textbooks that open this term's reading list, timetable or sign-up form. Update the link and keep the printout.",
    name: "Education",
    line: "Handouts that point to this term",
    headline: "Handouts that point to this term, not last year's.",
    intro: "Codes on worksheets, noticeboards and textbooks that open the current reading list, timetable or sign-up form.",
    destinations: ["school.edu/timetable", "school.edu/reading-list", "school.edu/open-day"],
    useCases: [
      { title: "Course materials", body: "Link to this term's resources from printed handouts you reuse every year." },
      { title: "Noticeboards", body: "Club sign-ups, timetables and open days, always current." },
      { title: "Open days", body: "Track which posters and leaflets bring families in." },
    ],
    stat: { value: "Every term", label: "same handout, new link" },
    example: {
      title: "Example: one handout code reused every term",
      steps: [
        "A head of department creates a dynamic code for a course handout and points it at this term's reading list.",
        "The handout is printed once and used again the following year. At the start of each term, they change the destination to the new reading list.",
        "A second code on the noticeboard opens the club sign-up form in September. Later in the year they point it at the exam timetable.",
        "For an open day, the admissions team creates one code per poster and leaflet from a CSV and keeps them together in a folder.",
        "Afterwards, they compare scans across those codes to see which posters and leaflets families used, and export the results as CSV.",
      ],
    },
    faq: [
      { q: "Is there an education discount?", a: "There isn't a separate education plan. Many schools choose Lifetime: $79 once, with no renewals to budget for." },
      { q: "Can students scan without an account?", a: "Yes. Scanning never needs an account or an app." },
      { q: "Do you collect information about the students who scan?", a: "No personal details. Analytics show anonymous counts by day, device, approximate city and country, and time. No IP addresses are stored." },
      { q: "Can we show a code on a slide or screen?", a: "Yes. Download a PNG for slides and screens, or an SVG or PDF for print. Students can scan straight from the projector." },
      { q: "What if a link should stop working after term ends?", a: "Pause the code. Anyone who scans sees a friendly page with your message and an optional date when it is back on." },
    ],
  },
  {
    slug: "agencies",
    answer: "Agencies use QR codes across client print campaigns, moving one printed code from a teaser page to the launch page to a thank-you page. EndureQR lets an agency keep each client's codes in a folder, create a campaign's codes from a CSV of up to 500 rows, and export scans as CSV for client reports. Codes keep redirecting if the agency stops paying.",
    keyword: "QR codes for agencies",
    seoTitle: "QR Code Generator for Agencies: Codes by Client",
    metaDescription: "Create QR codes for every campaign, sort them by client and send the analytics. Unlimited codes, $29 a year; if a client leaves, their codes keep working.",
    name: "Agencies",
    line: "Client codes you can hand over",
    headline: "Run every client's codes from one place.",
    intro: "Create codes for every campaign, organise them by client, and send the analytics. If a client leaves, their codes keep working.",
    destinations: ["campaign.brand.com/launch", "campaign.brand.com/contest", "brand.com/thank-you"],
    useCases: [
      { title: "Folders per client", body: "Keep every client's codes and destinations in their own folder." },
      { title: "Campaign switches", body: "Move a printed campaign from teaser to launch to thank-you page." },
      { title: "Client-safe", body: "Codes never break if you or the client stop paying, so print runs are never at risk." },
    ],
    stat: { value: "Unlimited", label: "codes across every client" },
    example: {
      title: "Example: one print campaign from teaser to thank-you",
      steps: [
        "An agency creates a folder for a client and makes the campaign code inside it, with the client's logo, frame and colours.",
        "Before launch, the code on posters and flyers opens a teaser page. On launch day, someone at the agency switches it to the launch page from their phone.",
        "When the competition closes, they point the code at a thank-you page, so late scans still land somewhere useful.",
        "At the end of each month, they export the code's scans as CSV and add them to the client's report.",
        "If the agency later cancels its plan, the printed code keeps redirecting to its last destination, so the client's print run is never wasted.",
      ],
    },
    faq: [
      { q: "Can I export analytics for clients?", a: "Yes. Export any code's scans as CSV. Shareable read-only report links are on our roadmap." },
      { q: "Can clients edit their own codes?", a: "Not yet. Client access to their own folder, with edit or view-only rights, is on our roadmap." },
      { q: "Can we create a whole campaign's codes at once?", a: "Yes. Upload a CSV of up to 500 rows to create the codes in one go, and download a ZIP of print-ready SVGs." },
      { q: "Can several people at the agency log in?", a: "Not yet. Team seats with their own logins are on our roadmap. Today one account manages every client's codes." },
      { q: "Can we use our own domain for the short links?", a: "Not at the moment. Every dynamic code uses an EndureQR short link, which keeps working whichever destination you choose." },
    ],
  },
];

export const industryBySlug = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
