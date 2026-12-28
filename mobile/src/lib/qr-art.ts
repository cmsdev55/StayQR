/**
 * QR artwork for the app: the module matrix, the dot and corner styles, the logo hole and the frame,
 * as a flat list of SVG shapes. The same list draws the on-screen preview (react-native-svg) and the
 * exported SVG/PNG/PDF, so what you see is what you save. Frame geometry follows the website's
 * src/lib/qr-export.ts (keep in step); dot styles follow qr-code-styling, which the website uses.
 */
// eslint-disable-next-line import/no-named-as-default -- the default export is the factory we configure below
import qrcode from "qrcode-generator";

import { effectiveEcl, isTransparent, solidBg, TRANSPARENT, type QrDesign } from "@/lib/qr-design";

// The library's default encoder keeps only the low byte of each character, which garbles anything
// outside Latin-1 (names, Hindi, emoji). Phones read QR byte mode as UTF-8, so encode it that way.
// eslint-disable-next-line import/no-named-as-default-member -- addData reads this property at call time
qrcode.stringToBytes = (s: string) => {
  const out: number[] = [];
  for (const ch of s) {
    let c = ch.codePointAt(0)!;
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else {
      c = Math.min(c, 0x10ffff);
      out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
  }
  return out;
};

export function qrMatrix(text: string, ecl: QrDesign["ecl"] = "M"): boolean[][] {
  const qr = qrcode(0, ecl ?? "M");
  qr.addData(text || " ");
  qr.make();
  const n = qr.getModuleCount();
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => qr.isDark(r, c)));
}

export type Shape =
  | { t: "path"; d: string; fill: string; fillRule?: "evenodd" }
  | { t: "rect"; x: number; y: number; w: number; h: number; rx?: number; fill: string; stroke?: string; sw?: number }
  | { t: "circle"; cx: number; cy: number; r: number; fill: string; stroke?: string; sw?: number }
  | { t: "text"; x: number; y: number; text: string; size: number; fill: string }
  | { t: "image"; x: number; y: number; w: number; h: number; href: string };

export type Artwork = { width: number; height: number; shapes: Shape[]; modules: number };

const QR_BASE = 1000;
const CIRCLE = { size: 1400, ring: 28, inner: 672, textY: 1275 } as const;
const f = (n: number) => Math.round(n * 100) / 100;

/** One module as a path, rounding only the corners that face empty space (as qr-code-styling does). */
function modulePath(x: number, y: number, s: number, r: [number, number, number, number]): string {
  const [tl, tr, br, bl] = r.map((k) => k * s);
  return (
    `M${f(x + tl)} ${f(y)}H${f(x + s - tr)}` +
    (tr ? `A${f(tr)} ${f(tr)} 0 0 1 ${f(x + s)} ${f(y + tr)}` : "") +
    `V${f(y + s - br)}` +
    (br ? `A${f(br)} ${f(br)} 0 0 1 ${f(x + s - br)} ${f(y + s)}` : "") +
    `H${f(x + bl)}` +
    (bl ? `A${f(bl)} ${f(bl)} 0 0 1 ${f(x)} ${f(y + s - bl)}` : "") +
    `V${f(y + tl)}` +
    (tl ? `A${f(tl)} ${f(tl)} 0 0 1 ${f(x + tl)} ${f(y)}` : "") +
    "Z"
  );
}

const rrect = (x: number, y: number, w: number, h: number, r: number) =>
  r <= 0
    ? `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`
    : `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`;
const circlePath = (cx: number, cy: number, r: number) =>
  `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;

/** The code alone, in a QR_BASE square (quiet zone included). */
function codeShapes(data: string, d: QrDesign, ox: number, oy: number): { shapes: Shape[]; modules: number } {
  const m = qrMatrix(data, effectiveEcl(d));
  const n = m.length;
  const quiet = d.quietZone ?? 4;
  const s = QR_BASE / (n + quiet * 2);
  const x0 = ox + quiet * s;
  const y0 = oy + quiet * s;
  const shapes: Shape[] = [];
  if (!isTransparent(d.bg)) shapes.push({ t: "rect", x: ox, y: oy, w: QR_BASE, h: QR_BASE, fill: d.bg });

  const inFinder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  // logo: clear a centred square of modules so the logo sits on a clean patch
  const logo = d.logo ? Math.min(0.35, Math.max(0.15, d.logoSize ?? 0.28)) : 0;
  const hole = logo ? Math.ceil(n * logo) + (Math.ceil(n * logo) % 2 === n % 2 ? 0 : 1) : 0;
  const h0 = (n - hole) / 2;
  const inHole = (r: number, c: number) => hole > 0 && r >= h0 && r < h0 + hole && c >= h0 && c < h0 + hole;
  const dark = (r: number, c: number) => r >= 0 && c >= 0 && r < n && c < n && m[r][c] && !inFinder(r, c) && !inHole(r, c);

  let path = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!dark(r, c)) continue;
      const x = x0 + c * s;
      const y = y0 + r * s;
      if (d.dots === "square") {
        path += `M${f(x)} ${f(y)}h${f(s)}v${f(s)}h${f(-s)}Z`;
        continue;
      }
      if (d.dots === "dots") {
        path += circlePath(x + s / 2, y + s / 2, s * 0.5);
        continue;
      }
      const up = dark(r - 1, c), dn = dark(r + 1, c), lf = dark(r, c - 1), rt = dark(r, c + 1);
      const k = d.dots === "extra-rounded" ? 0.5 : d.dots === "classy" ? 0.5 : 0.35;
      const tl = !up && !lf ? k : 0, tr = !up && !rt ? k : 0, br = !dn && !rt ? k : 0, bl = !dn && !lf ? k : 0;
      // classy rounds only the top-left and bottom-right corners
      path += modulePath(x, y, s, d.dots === "classy" ? [tl, 0, br, 0] : [tl, tr, br, bl]);
    }
  }
  if (path) shapes.push({ t: "path", d: path, fill: d.fg });

  // finder patterns: a 7×7 ring and a 3×3 centre
  for (const [fr, fc] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
    const x = x0 + fc * s;
    const y = y0 + fr * s;
    if (d.corners === "dot") {
      shapes.push({ t: "path", d: circlePath(x + 3.5 * s, y + 3.5 * s, 3.5 * s) + circlePath(x + 3.5 * s, y + 3.5 * s, 2.5 * s), fill: d.fg, fillRule: "evenodd" });
      shapes.push({ t: "path", d: circlePath(x + 3.5 * s, y + 3.5 * s, 1.5 * s), fill: d.fg });
    } else {
      const r = d.corners === "extra-rounded" ? 2.5 * s : 0;
      shapes.push({ t: "path", d: rrect(x, y, 7 * s, 7 * s, r) + rrect(x + s, y + s, 5 * s, 5 * s, r ? 1.6 * s : 0), fill: d.fg, fillRule: "evenodd" });
      shapes.push({ t: "path", d: rrect(x + 2 * s, y + 2 * s, 3 * s, 3 * s, 0), fill: d.fg });
    }
  }
  if (d.logo && hole) {
    const pad = s * 0.6;
    shapes.push({ t: "image", x: x0 + h0 * s + pad, y: y0 + h0 * s + pad, w: hole * s - pad * 2, h: hole * s - pad * 2, href: d.logo });
  }
  return { shapes, modules: n };
}

/** Frame + code + label as one picture. `opaque` forces a solid background (JPEG and PDF have no transparency). */
export function artwork(data: string, design: QrDesign, opaque = false): Artwork {
  const d = opaque ? { ...design, bg: solidBg(design.bg) } : design;
  const frame = d.frame ?? "none";
  const label = (d.frameLabel || "Scan me").slice(0, 28);
  if (frame === "none") {
    const { shapes, modules } = codeShapes(data, d, 0, 0);
    return { width: QR_BASE, height: QR_BASE, shapes, modules };
  }
  if (frame === "circle") {
    const c = CIRCLE.size / 2;
    const pad = (CIRCLE.size - QR_BASE) / 2;
    const bg = d.bg;
    const inner = codeShapes(data, { ...d, bg: TRANSPARENT }, pad, pad);
    const fs = Math.min(72, Math.round(540 / (label.length * 0.66)));
    return {
      width: CIRCLE.size, height: CIRCLE.size, modules: inner.modules,
      shapes: [
        { t: "circle", cx: c, cy: c, r: CIRCLE.inner + CIRCLE.ring / 2, fill: isTransparent(bg) ? "none" : bg, stroke: d.fg, sw: CIRCLE.ring },
        ...inner.shapes,
        { t: "text", x: c, y: CIRCLE.textY, text: label, size: fs, fill: d.fg },
      ],
    };
  }
  const pad = 60;
  const lab = 190;
  const width = QR_BASE + pad * 2;
  const height = QR_BASE + pad * 2 + lab;
  const r = frame === "pill" ? 120 : 64;
  if (frame === "label") {
    const inner = codeShapes(data, d, pad, pad);
    return {
      width, height, modules: inner.modules,
      shapes: [
        { t: "rect", x: 0, y: 0, w: width, h: height, rx: r, fill: isTransparent(d.bg) ? "none" : d.bg },
        ...inner.shapes,
        { t: "text", x: width / 2, y: QR_BASE + pad * 2 + lab * 0.52, text: label, size: 96, fill: d.fg },
      ],
    };
  }
  // box / pill: a solid frame in the code colour with the label reversed out
  const bg = solidBg(d.bg);
  const inner = codeShapes(data, { ...d, bg }, pad, pad);
  return {
    width, height, modules: inner.modules,
    shapes: [
      { t: "rect", x: 0, y: 0, w: width, h: height, rx: r, fill: d.fg },
      { t: "rect", x: pad * 0.5, y: pad * 0.5, w: QR_BASE + pad, h: QR_BASE + pad, rx: r * 0.6, fill: bg },
      ...inner.shapes,
      { t: "text", x: width / 2, y: QR_BASE + pad * 2 + lab * 0.45, text: label, size: 96, fill: bg },
    ],
  };
}

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]!);
export const FONT_STACK = "Helvetica, Arial, sans-serif";

/** A standalone SVG file. */
export function toSvg(a: Artwork): string {
  const body = a.shapes
    .map((s) => {
      switch (s.t) {
        case "path":
          return `<path d="${s.d}" fill="${s.fill}"${s.fillRule ? ` fill-rule="${s.fillRule}"` : ""}/>`;
        case "rect":
          return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}"${s.rx ? ` rx="${s.rx}"` : ""} fill="${s.fill}"${s.stroke ? ` stroke="${s.stroke}" stroke-width="${s.sw}"` : ""}/>`;
        case "circle":
          return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="${s.fill}"${s.stroke ? ` stroke="${s.stroke}" stroke-width="${s.sw}"` : ""}/>`;
        case "text":
          return `<text x="${s.x}" y="${s.y}" font-family="${FONT_STACK}" font-weight="700" font-size="${s.size}" fill="${s.fill}" text-anchor="middle" dominant-baseline="middle" letter-spacing="2">${esc(s.text)}</text>`;
        case "image":
          return `<image x="${f(s.x)}" y="${f(s.y)}" width="${f(s.w)}" height="${f(s.h)}" href="${s.href}" xlink:href="${s.href}" preserveAspectRatio="xMidYMid meet"/>`;
      }
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${a.width}" height="${a.height}" viewBox="0 0 ${a.width} ${a.height}">${body}</svg>`;
}
