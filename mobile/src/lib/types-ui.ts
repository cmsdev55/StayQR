/** How the app groups and labels the website's 19 QR types (src/lib/qr-types.ts). */
import { qrType, type QrTypeDef, type QrTypeSlug } from "@/lib/qr-types";

export const GROUPS: { label: string; slugs: QrTypeSlug[] }[] = [
  { label: "Popular", slugs: ["url", "wifi", "vcard", "whatsapp"] },
  { label: "Social", slugs: ["instagram", "facebook", "youtube", "linkedin", "x", "tiktok"] },
  { label: "Messages", slugs: ["text", "email", "sms", "phone"] },
  { label: "Places, events, payments", slugs: ["location", "event", "paypal", "venmo", "upi"] },
];

/** Short names for the picker tiles. */
export const SHORT: Partial<Record<QrTypeSlug, string>> = { url: "Link", wifi: "Wi-Fi", vcard: "Contact", "phone": "Phone", event: "Event", x: "X" };

/** Types whose content is a web link, so they can be dynamic (the short link redirects there). */
export const DYNAMIC_OK = new Set<QrTypeSlug>(["url", "whatsapp", "location", "instagram", "facebook", "youtube", "linkedin", "x", "tiktok", "paypal", "venmo"]);

export const typeName = (t: QrTypeDef) => SHORT[t.slug] ?? t.name;
export const getType = (slug: string) => qrType(slug);
