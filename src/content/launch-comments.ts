/**
 * Comments people left on EndureQR's launch pages (StartupBase, 14 Dec 2026; Fazier, Nov 2026), quoted word for word:
 * whole sentences only, with a follow-up question or a closing "congrats" sometimes left off. Name as shown on the
 * launch site, no location. These are launch-community comments, not customer reviews: never give them stars or call
 * them customers. Leave out comments that advertise another product, that state facts that are no longer true, and
 * our own maker comments. `source` is only the blockquote cite attribute; the page doesn't name the launch sites.
 */
const SOURCES = {
  startupbase: "https://startupbase.io/products/endureqr",
  fazier: "https://fazier.com/launches/endureqr",
} as const;

export type LaunchComment = { name: string; quote: string; source: string };

export const LAUNCH_COMMENTS: LaunchComment[] = [
  { name: "Sanjay Singh", source: SOURCES.startupbase, quote: "Keeping printed QR codes active post-cancellation is a massive pain point solved. Love the option for high-res downloads without watermarks too!" },
  { name: "Akilam Info Tech", source: SOURCES.fazier, quote: "The promise that dynamic codes keep redirecting after cancellation solves a real trust problem for printed packaging and menus — most generators effectively hold the redirect hostage. For small shops printing codes on packaging or flyers, that plus free static codes with no watermark is compelling." },
  { name: "Shawn Darke", source: SOURCES.startupbase, quote: "Dynamic QR codes that keep redirecting even after a subscription ends is a really thoughtful touch — that removes a big worry for anyone printing codes on packaging." },
  { name: "Dear John S.", source: SOURCES.fazier, quote: "You don't wanna know how many times I've ran into this exact problem. Thanks for solving this!" },
  { name: "Threem", source: SOURCES.startupbase, quote: "Printed QR codes that stop working when a subscription ends are a real pain for small businesses, so a code that stays valid is a clear selling point. Good that you say it right in the tagline." },
  { name: "John Meyer", source: SOURCES.startupbase, quote: "Keeping printed QR codes working after cancellation is a useful distinction, especially for signs and packaging that are expensive to replace." },
  { name: "Reloh Team", source: SOURCES.startupbase, quote: "Nice that static codes stay free with no sign-up or scan limit, and that printed codes keep redirecting after cancelling." },
  { name: "José Alves", source: SOURCES.fazier, quote: "Free static QR codes!" },
  { name: "Sean Li", source: SOURCES.startupbase, quote: "Codes that keep redirecting after someone cancels is a rare promise in this category." },
  { name: "Johan", source: SOURCES.startupbase, quote: "Printed codes that keep redirecting after you cancel is how it should work." },
  { name: "Jonathan Lam", source: SOURCES.startupbase, quote: "Static codes with no sign-up and no expiry is the right default." },
  { name: "Duc Huynh Van", source: SOURCES.startupbase, quote: "SVG and PDF exports that scale to any size are handy for print work." },
];
