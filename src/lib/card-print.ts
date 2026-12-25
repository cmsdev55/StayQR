/**
 * The printed business card: front and back drawn on a canvas, so the 3D preview and the print files are the
 * same pixels. Browser only. Sizes follow the two common standards; print files add a 3 mm bleed on every side.
 */
import qrcode from "qrcode-generator";
import { cardName, instagramUrl, linkedinUrl, type CardData } from "@/lib/card";

export type CardSize = "us" | "eu";
export const CARD_SIZES: { value: CardSize; label: string; w: number; h: number }[] = [
  { value: "us", label: "US · 3.5 × 2 in", w: 88.9, h: 50.8 },
  { value: "eu", label: "UK/EU · 85 × 55 mm", w: 85, h: 55 },
];
export const BLEED_MM = 3;
const SAFE_MM = 4; // keep text this far inside the trim line

export type Side = "front" | "back";

/** Text colour that reads on the accent: dark on light accents, white on dark ones. */
export function inkOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.4 ? "#0B0D12" : "#FFFFFF";
}

/** The page's own fonts (next/font gives them hashed family names), with safe fallbacks for the canvas. */
function fonts() {
  const css = typeof document !== "undefined" ? getComputedStyle(document.documentElement) : null;
  const pick = (v: string, f: string) => (css?.getPropertyValue(v).trim() ? `${css.getPropertyValue(v).trim()}, ${f}` : f);
  return { display: pick("--font-display", "Helvetica Neue, Arial, sans-serif"), sans: pick("--font-sans", "Helvetica Neue, Arial, sans-serif") };
}

const ICON: Record<string, string> = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  email: "M3 6h18v12H3zM3 7l9 6 9-6",
  web: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3",
  linkedin: "M4 4h16v16H4zM8 10v6M8 7.5v.01M11.5 16v-6M11.5 12.5c0-1.5 1-2.5 2.3-2.5S16 11 16 12.5V16",
  instagram: "M4 4h16v16H4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7v.01",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
};

/** Shrink to fit, then cut with an ellipsis if even the smallest size is too wide. */
function fit(ctx: CanvasRenderingContext2D, text: string, maxW: number, size: number, min: number, font: (s: number) => string) {
  let s = size;
  ctx.font = font(s);
  while (s > min && ctx.measureText(text).width > maxW) ctx.font = font((s -= 0.5));
  let t = text;
  while (t.length > 1 && ctx.measureText(t).width > maxW) t = t.slice(0, -2) + "…";
  return t;
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export type DrawOptions = { size: CardSize; side: Side; /** px per mm */ scale: number; bleed?: boolean; qrData: string };

/** Contact lines for the front, most useful first (four fit comfortably). */
export function frontLines(c: CardData) {
  const strip = (u: string) => u.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
  return [
    c.phone && { icon: "phone", text: c.phone },
    c.email && { icon: "email", text: c.email },
    c.website && { icon: "web", text: strip(c.website) },
    c.linkedin && { icon: "linkedin", text: strip(linkedinUrl(c.linkedin)) },
    c.instagram && { icon: "instagram", text: `@${strip(instagramUrl(c.instagram)).split("/").pop()}` },
    c.address && { icon: "pin", text: c.address },
  ]
    .filter((l): l is { icon: string; text: string } => !!l)
    .slice(0, 4);
}

/** Draw one side onto a new canvas. With bleed, the canvas is 3 mm bigger on every side and the art runs off it. */
export async function drawCardSide(card: CardData, o: DrawOptions): Promise<HTMLCanvasElement> {
  const dim = CARD_SIZES.find((s) => s.value === o.size)!;
  const b = o.bleed ? BLEED_MM : 0;
  const k = o.scale;
  const c = document.createElement("canvas");
  c.width = Math.round((dim.w + 2 * b) * k);
  c.height = Math.round((dim.h + 2 * b) * k);
  const ctx = c.getContext("2d")!;
  if (typeof document !== "undefined" && document.fonts) await document.fonts.ready;
  const F = fonts();
  const mm = (v: number) => v * k;
  const X = (v: number) => mm(b + v); // trim-box coordinates in mm → canvas px
  const W = dim.w, H = dim.h;
  const ink = inkOn(card.accent);
  const name = cardName(card) || card.company || "Your name";

  if (o.side === "front") {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, c.width, c.height);
    // accent band down the left edge, running into the bleed
    const band = W * 0.075;
    ctx.fillStyle = card.accent;
    ctx.fillRect(0, 0, X(band), c.height);

    let x = band + SAFE_MM + 1;
    const top = SAFE_MM + 1.5;
    if (card.photo) {
      try {
        const img = await loadImage(card.photo);
        const d = 13;
        ctx.save();
        ctx.beginPath();
        ctx.arc(X(x + d / 2), X(top + d / 2), mm(d / 2), 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, X(x), X(top), mm(d), mm(d));
        ctx.restore();
        x += d + 3;
      } catch {}
    }
    const textW = W - x - SAFE_MM;
    ctx.fillStyle = "#0B0D12";
    ctx.textBaseline = "alphabetic";
    const nm = fit(ctx, name, mm(textW), mm(4.6), mm(3), (s) => `600 ${s}px ${F.display}`);
    ctx.fillText(nm, X(x), X(top + 5));
    const sub = [card.title, cardName(card) ? card.company : ""].filter(Boolean).join(" · ");
    if (sub) {
      ctx.fillStyle = "#4B5262";
      ctx.fillText(fit(ctx, sub, mm(textW), mm(2.7), mm(2), (s) => `500 ${s}px ${F.sans}`), X(x), X(top + 9.5));
    }

    // contact lines at the bottom
    const lines = frontLines(card);
    const lh = 4.6;
    const lx = band + SAFE_MM + 1;
    let ly = H - SAFE_MM - 1 - (lines.length - 1) * lh;
    for (const l of lines) {
      ctx.save();
      ctx.translate(X(lx), X(ly - 2.6));
      const ic = 3.1 / 24;
      ctx.scale(mm(ic), mm(ic));
      // dark accents read well on white; light ones (lime) don't, so their icons go near-black
      ctx.strokeStyle = inkOn(card.accent) === "#FFFFFF" ? card.accent : "#0B0D12";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke(new Path2D(ICON[l.icon]));
      ctx.restore();
      ctx.fillStyle = "#0B0D12";
      ctx.fillText(fit(ctx, l.text, mm(W - lx - 5 - SAFE_MM), mm(2.6), mm(1.9), (s) => `500 ${s}px ${F.sans}`), X(lx + 4.6), X(ly));
      ly += lh;
    }
  } else {
    // back: accent all over, QR in a white tile, one line telling people what scanning does
    ctx.fillStyle = card.accent;
    ctx.fillRect(0, 0, c.width, c.height);
    const q = qrcode(0, "M");
    q.addData(o.qrData, "Byte");
    q.make();
    const n = q.getModuleCount();
    const tile = H - 2 * SAFE_MM - 6; // square tile, leaves room for the caption
    const tx = (W - tile) / 2, ty = SAFE_MM;
    ctx.fillStyle = "#FFFFFF";
    roundRect(ctx, X(tx), X(ty), mm(tile), mm(tile), mm(2.2));
    ctx.fill();
    const quiet = 2.4; // mm of white round the modules inside the tile
    const cell = (tile - 2 * quiet) / n;
    ctx.fillStyle = "#0B0D12";
    for (let r = 0; r < n; r++)
      for (let col = 0; col < n; col++)
        if (q.isDark(r, col)) ctx.fillRect(Math.floor(X(tx + quiet + col * cell)), Math.floor(X(ty + quiet + r * cell)), Math.ceil(mm(cell)), Math.ceil(mm(cell)));
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    ctx.fillText(fit(ctx, "Scan to save my contact", mm(W - 2 * SAFE_MM), mm(2.8), mm(2), (s) => `600 ${s}px ${F.sans}`), X(W / 2), X(H - SAFE_MM - 0.6));
    ctx.textAlign = "start";
  }
  return c;
}

const toBlob = (c: HTMLCanvasElement, type: "image/png" | "image/jpeg") =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Canvas export failed"))), type, 0.95));

/** Two-page print PDF (front, back) with each JPEG at 300 dpi, plus TrimBox and BleedBox so print shops cut in the right place. */
function pdfTwoPages(pages: { jpeg: Uint8Array; px: [number, number] }[], trimPt: [number, number], bleedPt: number): Blob {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (v: Uint8Array | string) => {
    const bytes = typeof v === "string" ? enc.encode(v) : v;
    chunks.push(bytes);
    length += bytes.length;
  };
  const obj = (n: number, body: () => void) => {
    offsets[n] = length;
    push(`${n} 0 obj\n`);
    body();
    push("\nendobj\n");
  };
  const pw = trimPt[0] + 2 * bleedPt, ph = trimPt[1] + 2 * bleedPt;
  const f = (v: number) => v.toFixed(2);
  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj(1, () => push("<< /Type /Catalog /Pages 2 0 R >>"));
  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ");
  obj(2, () => push(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`));
  pages.forEach((p, i) => {
    const pageN = 3 + i * 3, imgN = pageN + 1, contN = pageN + 2;
    const content = `q ${f(pw)} 0 0 ${f(ph)} 0 0 cm /Im0 Do Q`;
    obj(pageN, () =>
      push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(pw)} ${f(ph)}] /BleedBox [0 0 ${f(pw)} ${f(ph)}] /TrimBox [${f(bleedPt)} ${f(bleedPt)} ${f(pw - bleedPt)} ${f(ph - bleedPt)}] /Resources << /XObject << /Im0 ${imgN} 0 R >> >> /Contents ${contN} 0 R >>`,
      ),
    );
    obj(imgN, () => {
      push(`<< /Type /XObject /Subtype /Image /Width ${p.px[0]} /Height ${p.px[1]} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`);
      push(p.jpeg);
      push("\nendstream");
    });
    obj(contN, () => push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`));
  });
  const xref = length;
  const count = 3 + pages.length * 3;
  push(`xref\n0 ${count}\n0000000000 65535 f \n${offsets.slice(1, count).map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`);
  push(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(chunks as BlobPart[], { type: "application/pdf" });
}

const PX_PER_MM_300DPI = 300 / 25.4;

/** Files for printing and sharing: PNG of either side (no bleed, rounded nothing) or the print-ready PDF. */
export async function exportCard(card: CardData, qrData: string, size: CardSize, what: "front" | "back" | "pdf"): Promise<Blob> {
  if (what !== "pdf") return toBlob(await drawCardSide(card, { size, side: what, scale: PX_PER_MM_300DPI, qrData }), "image/png");
  const dim = CARD_SIZES.find((s) => s.value === size)!;
  const pages = [];
  for (const side of ["front", "back"] as const) {
    const cv = await drawCardSide(card, { size, side, scale: PX_PER_MM_300DPI, bleed: true, qrData });
    pages.push({ jpeg: new Uint8Array(await (await toBlob(cv, "image/jpeg")).arrayBuffer()), px: [cv.width, cv.height] as [number, number] });
  }
  const pt = (v: number) => (v / 25.4) * 72;
  return pdfTwoPages(pages, [pt(dim.w), pt(dim.h)], pt(BLEED_MM));
}

export async function downloadCard(card: CardData, qrData: string, size: CardSize, what: "front" | "back" | "pdf", base: string) {
  const blob = await exportCard(card, qrData, size, what);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${base}-${what === "pdf" ? "print" : what}.${what === "pdf" ? "pdf" : "png"}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
