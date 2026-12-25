/**
 * Digital business cards. A card is a dynamic code whose design carries a `card` object: the printed QR
 * points at the short link (so scans are counted), which redirects to the public card page /c/<slug>.
 * Shared by the dashboard editor (client) and the server, so nothing here may import server-only code.
 */

export type CardData = {
  first: string;
  last: string;
  title: string;
  company: string;
  bio: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  linkedin: string;
  instagram: string;
  address: string;
  /** Small square photo or logo, a data URL (JPEG/PNG/WebP), resized in the browser before saving. */
  photo?: string;
  /** Card accent colour (#rrggbb). */
  accent: string;
};

export const EMPTY_CARD: CardData = {
  first: "",
  last: "",
  title: "",
  company: "",
  bio: "",
  phone: "",
  whatsapp: "",
  email: "",
  website: "",
  linkedin: "",
  instagram: "",
  address: "",
  accent: "#B8F24A",
};

export const CARD_ACCENTS = [
  { value: "#B8F24A", label: "Lime" },
  { value: "#2563EB", label: "Blue" },
  { value: "#0F766E", label: "Teal" },
  { value: "#B91C1C", label: "Red" },
  { value: "#7C3AED", label: "Violet" },
  { value: "#EA580C", label: "Orange" },
  { value: "#0B0D12", label: "Black" },
];

/** Biggest photo data URL we store (the editor resizes to 320 px JPEG, usually 15 to 40 KB). */
export const CARD_PHOTO_MAX = 120_000;

const LIMITS: Record<Exclude<keyof CardData, "photo">, number> = {
  first: 60,
  last: 60,
  title: 80,
  company: 80,
  bio: 280,
  phone: 30,
  whatsapp: 30,
  email: 120,
  website: 200,
  linkedin: 200,
  instagram: 120,
  address: 200,
  accent: 7,
};

/** Trim and cap every field; drop anything unexpected. Safe to call on untrusted input. */
export function cleanCard(raw: unknown): CardData {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out = { ...EMPTY_CARD };
  for (const k of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    const v = r[k];
    if (typeof v === "string") out[k] = v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, LIMITS[k]);
  }
  if (!/^#[0-9a-f]{6}$/i.test(out.accent)) out.accent = EMPTY_CARD.accent;
  if (typeof r.photo === "string" && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(r.photo) && r.photo.length <= CARD_PHOTO_MAX) out.photo = r.photo;
  return out;
}

export const cardName = (c: Pick<CardData, "first" | "last">) => [c.first, c.last].filter(Boolean).join(" ");

const withScheme = (u: string) => (!u ? "" : /^https?:\/\//i.test(u) ? u : `https://${u}`);
const digits = (s: string) => s.replace(/[^\d+]/g, "");

/** LinkedIn: a username or any linkedin.com link. */
export const linkedinUrl = (v: string) => {
  const h = v.trim();
  if (!h) return "";
  if (/linkedin\.com\//i.test(h)) return withScheme(h.replace(/^https?:\/\//i, ""));
  return `https://www.linkedin.com/in/${h.replace(/^@/, "").replace(/\/+$/, "")}`;
};
/** Instagram: a username or an instagram.com link. */
export const instagramUrl = (v: string) => {
  const h = v.trim();
  if (!h) return "";
  if (/instagram\.com\//i.test(h)) return withScheme(h.replace(/^https?:\/\//i, ""));
  return `https://www.instagram.com/${h.replace(/^@/, "").replace(/\/+$/, "")}`;
};
export const websiteUrl = (v: string) => withScheme(v.trim());
export const telUrl = (v: string) => (digits(v) ? `tel:${digits(v)}` : "");
/** WhatsApp click-to-chat needs the full international number, digits only. */
export const whatsappUrl = (v: string) => {
  const n = v.replace(/\D/g, "").replace(/^00/, "");
  return n.length >= 7 ? `https://wa.me/${n}` : "";
};
export const mailUrl = (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? `mailto:${v.trim()}` : "");
export const mapsUrl = (v: string) => (v.trim() ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.trim())}` : "");

/** Web links on a card that are worth a Safe Browsing check before saving. */
export const cardLinks = (c: CardData) => [websiteUrl(c.website), linkedinUrl(c.linkedin), instagramUrl(c.instagram)].filter(Boolean);

const vEscape = (s: string) => s.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** vCard 3.0 for "Save contact". `cardUrl` is the card page itself, so the saved contact links back to it. */
export function cardVcard(c: CardData, cardUrl?: string): string {
  const fn = cardName(c) || c.company || "Contact";
  const photo = c.photo?.match(/^data:image\/(png|jpeg|webp);base64,(.+)$/);
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${vEscape(c.last)};${vEscape(c.first)};;;`,
    `FN:${vEscape(fn)}`,
    c.company && `ORG:${vEscape(c.company)}`,
    c.title && `TITLE:${vEscape(c.title)}`,
    c.phone && `TEL;TYPE=CELL:${digits(c.phone)}`,
    c.whatsapp && digits(c.whatsapp) !== digits(c.phone) && `TEL;TYPE=WhatsApp:${digits(c.whatsapp)}`,
    c.email && `EMAIL;TYPE=INTERNET:${c.email}`,
    c.website && `URL:${websiteUrl(c.website)}`,
    c.linkedin && `URL:${linkedinUrl(c.linkedin)}`,
    c.instagram && `URL:${instagramUrl(c.instagram)}`,
    cardUrl && `URL:${cardUrl}`,
    c.address && `ADR;TYPE=WORK:;;${vEscape(c.address)};;;;`,
    c.bio && `NOTE:${vEscape(c.bio)}`,
    // iPhone and Android read an inline JPEG or PNG photo; WebP is skipped as support is patchy
    photo && photo[1] !== "webp" && `PHOTO;ENCODING=b;TYPE=${photo[1].toUpperCase()}:${photo[2]}`,
    "END:VCARD",
  ];
  // fold long lines (the photo) at 75 characters, as RFC 2425 asks
  const fold = (l: string) => {
    const cp = Array.from(l); // split on characters, never inside an emoji
    if (cp.length <= 75) return l;
    const parts: string[] = [];
    for (let i = 0; i < cp.length; i += 74) parts.push(cp.slice(i, i + 74).join(""));
    return parts.join("\r\n ");
  };
  return lines.filter((l): l is string => !!l).map(fold).join("\r\n") + "\r\n";
}

/** A card needs a name or a company to be saved. */
export const cardProblem = (c: CardData): string | null => {
  if (!c.first && !c.last && !c.company) return "Add your name or company.";
  if (c.email && !mailUrl(c.email)) return "That email address doesn't look right.";
  if (c.whatsapp && !whatsappUrl(c.whatsapp)) return "Write the WhatsApp number with its country code, like +44 7700 900123.";
  return null;
};
