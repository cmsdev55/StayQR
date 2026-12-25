import qrcode from "qrcode-generator";
import { cardName, instagramUrl, linkedinUrl, mailUrl, mapsUrl, telUrl, websiteUrl, whatsappUrl, type CardData } from "@/lib/card";
import { CardShare } from "./card-share";

/** Readable text on the accent colour: dark on light accents, white on dark ones. */
export function onAccent(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? "#0B0D12" : "#FFFFFF";
}

/** A plain QR as SVG rects, so the card can show its own code without any client script. */
function QrSvg({ data, size = 168 }: { data: string; size?: number }) {
  const q = qrcode(0, "M");
  q.addData(data, "Byte");
  q.make();
  const n = q.getModuleCount();
  const cells: string[] = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) cells.push(`M${c + 4} ${r + 4}h1v1h-1z`);
  return (
    <svg viewBox={`0 0 ${n + 8} ${n + 8}`} width={size} height={size} role="img" aria-label="QR code for this card" shapeRendering="crispEdges">
      <rect width={n + 8} height={n + 8} fill="#fff" />
      <path d={cells.join("")} fill="#0B0D12" />
    </svg>
  );
}

const ICONS = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  whatsapp: "M3 21l1.6-4.8A8 8 0 1 1 8 19.6zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.5-1-2-2l1-1-1-2z",
  email: "M3 6h18v12H3zM3 7l9 6 9-6",
  web: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3",
  linkedin: "M4 4h16v16H4zM8 10v6M8 7.5v.01M11.5 16v-6M11.5 12.5c0-1.5 1-2.5 2.3-2.5S16 11 16 12.5V16",
  instagram: "M4 4h16v16H4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7v.01",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
};

type Row = { key: keyof typeof ICONS; label: string; value: string; href: string };

export type CardViewProps = {
  card: CardData;
  /** The code's short link: what the card's own QR opens, so it can be shown on screen to someone else. */
  shareUrl: string;
  /** The card page itself, for the share button. */
  pageUrl?: string;
  /** "Save contact" download; omitted in the editor preview. */
  vcardHref?: string;
  /** Editor preview: links do nothing, no footer. */
  preview?: boolean;
};

/** The public digital business card: light, phone-first, one accent colour, every action one tap away. */
export function CardView({ card, shareUrl, pageUrl, vcardHref, preview }: CardViewProps) {
  const name = cardName(card) || card.company;
  const sub = [card.title, cardName(card) ? card.company : ""].filter(Boolean).join(" · ");
  const fg = onAccent(card.accent);
  const initials = (name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
  const rows: Row[] = [
    { key: "phone" as const, label: "Call", value: card.phone, href: telUrl(card.phone) },
    { key: "whatsapp" as const, label: "WhatsApp", value: card.whatsapp, href: whatsappUrl(card.whatsapp) },
    { key: "email" as const, label: "Email", value: card.email, href: mailUrl(card.email) },
    { key: "web" as const, label: "Website", value: card.website.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, ""), href: websiteUrl(card.website) },
    { key: "linkedin" as const, label: "LinkedIn", value: linkedinUrl(card.linkedin).replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""), href: linkedinUrl(card.linkedin) },
    { key: "instagram" as const, label: "Instagram", value: card.instagram ? `@${instagramUrl(card.instagram).replace(/\/$/, "").split("/").pop()}` : "", href: instagramUrl(card.instagram) },
    { key: "pin" as const, label: "Address", value: card.address, href: mapsUrl(card.address) },
  ].filter((r) => r.value && r.href);
  const external = (href: string) => /^https?:/.test(href);
  // previews sit inside pages that already have their own h1
  const Name = preview ? "p" : "h1";

  return (
    <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[22px] bg-white text-[#0B0D12] shadow-[0_24px_60px_-24px_rgba(11,13,18,0.35)] ring-1 ring-black/5">
      <div className="h-24" style={{ background: card.accent }} aria-hidden />
      <div className="-mt-12 px-6 pb-6 text-center">
        {card.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.photo} alt={name ? `Photo of ${name}` : ""} width={96} height={96} className="mx-auto size-24 rounded-full bg-white object-cover ring-4 ring-white" />
        ) : (
          <span className="mx-auto grid size-24 place-items-center rounded-full font-display text-[30px] font-semibold ring-4 ring-white" style={{ background: card.accent, color: fg }} aria-hidden>
            {initials}
          </span>
        )}
        <Name className="mt-4 font-display text-[26px] font-semibold leading-tight">{name || "Your name"}</Name>
        {sub && <p className="mt-1 text-[15px] text-[#4B5262]">{sub}</p>}
        {card.bio && <p className="mx-auto mt-3 max-w-[34ch] whitespace-pre-line text-[15px] leading-relaxed text-[#4B5262]">{card.bio}</p>}

        <a
          href={preview ? undefined : vcardHref}
          download={preview ? undefined : true}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full text-[16px] font-semibold transition-opacity hover:opacity-90"
          style={{ background: card.accent, color: fg }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6" /></svg>
          Save contact
        </a>
      </div>

      {rows.length > 0 && (
        <ul className="border-t border-black/[0.07]">
          {rows.map((r) => (
            <li key={r.key} className="border-b border-black/[0.07] last:border-b-0">
              <a
                href={preview ? undefined : r.href}
                target={!preview && external(r.href) ? "_blank" : undefined}
                rel={external(r.href) ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-black/[0.03]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F2F3F5] text-[#0B0D12]" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[r.key]} /></svg>
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block text-[12px] font-medium uppercase tracking-[0.06em] text-[#6B7280]">{r.label}</span>
                  <span className="block truncate text-[15px] font-medium">{r.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <details className="group border-t border-black/[0.07]">
        <summary className="flex cursor-pointer list-none items-center justify-center gap-2 px-6 py-4 text-[15px] font-medium text-[#0B0D12] [&::-webkit-details-marker]:hidden">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4" /></svg>
          <span className="group-open:hidden">Show QR code</span>
          <span className="hidden group-open:inline">Hide QR code</span>
        </summary>
        <div className="flex flex-col items-center gap-3 px-6 pb-6">
          <QrSvg data={shareUrl} />
          <p className="text-center text-[13px] text-[#6B7280]">Let someone scan this from your screen to get this card.</p>
        </div>
      </details>

      {!preview && pageUrl && <CardShare url={pageUrl} title={name} />}
    </div>
  );
}
