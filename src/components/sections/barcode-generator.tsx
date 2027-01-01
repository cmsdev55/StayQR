"use client";

/**
 * Barcode generator: EAN-13, UPC-A, EAN-8, UPC-E, ISBN, Code 128, Code 39, ITF-14, PDF417 and Data Matrix,
 * drawn with bwip-js (MIT) in the browser and downloaded as SVG or PNG. The encoder (~100 KB gzipped) is
 * loaded on first use, so other pages never pay for it. Nothing is sent anywhere.
 */
import Link from "@/components/link";
import { useEffect, useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Bw = typeof import("bwip-js/browser");
type RenderOpts = Parameters<Bw["toSVG"]>[0];

export type SymbologyId = "ean13" | "upca" | "ean8" | "upce" | "isbn" | "code128" | "code39" | "itf14" | "pdf417" | "datamatrix";

type Symbology = {
  id: SymbologyId;
  name: string;
  use: string;
  sample: string;
  placeholder: string;
  hint: string;
  twoD?: boolean;
  digitsOnly?: boolean;
};

export const SYMBOLOGIES: Symbology[] = [
  { id: "ean13", name: "EAN-13", use: "Retail products worldwide", sample: "5901234123457", placeholder: "590123412345", hint: "12 digits, and we add the check digit, or all 13 digits.", digitsOnly: true },
  { id: "upca", name: "UPC-A", use: "Retail products in the US and Canada", sample: "012345678905", placeholder: "01234567890", hint: "11 digits, and we add the check digit, or all 12 digits.", digitsOnly: true },
  { id: "ean8", name: "EAN-8", use: "Small retail packs", sample: "96385074", placeholder: "9638507", hint: "7 digits, and we add the check digit, or all 8.", digitsOnly: true },
  { id: "upce", name: "UPC-E", use: "Small packs in the US and Canada", sample: "01234565", placeholder: "0123456", hint: "7 or 8 digits, starting with 0 or 1.", digitsOnly: true },
  { id: "isbn", name: "ISBN", use: "Books", sample: "978-3-16-148410-0", placeholder: "978-3-16-148410-0", hint: "Type it with its hyphens, exactly as on your copyright page." },
  { id: "code128", name: "Code 128", use: "Shipping, inventory, any text", sample: "SKU-10042", placeholder: "Any text or numbers", hint: "Letters, numbers and symbols. Short values make a shorter barcode." },
  { id: "code39", name: "Code 39", use: "Badges, assets, automotive", sample: "ASSET-0042", placeholder: "A-Z, 0-9 and - . $ / + % space", hint: "Capital letters, digits, spaces and - . $ / + %. Small letters are made capitals." },
  { id: "itf14", name: "ITF-14", use: "Cartons and outer cases", sample: "15400141288763", placeholder: "1540014128876", hint: "13 digits, and we add the check digit, or all 14.", digitsOnly: true },
  { id: "pdf417", name: "PDF417", use: "IDs, boarding passes, documents", sample: "EndureQR PDF417 sample", placeholder: "Any text", hint: "Up to about 1,800 characters of text.", twoD: true },
  { id: "datamatrix", name: "Data Matrix", use: "Small parts, electronics, healthcare", sample: "https://endureqr.com", placeholder: "Any text or link", hint: "Up to about 2,300 characters in a tiny square.", twoD: true },
];

const HEIGHTS = { short: 10, standard: 18, tall: 28 } as const; // bar height in mm (1D only)
type Height = keyof typeof HEIGHTS;

/** GS1 mod-10 check digit for EAN, UPC and ITF-14 (digits without the check digit). */
export function gs1CheckDigit(digits: string) {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    const d = Number(digits[digits.length - 1 - i]);
    sum += i % 2 === 0 ? d * 3 : d;
  }
  return String((10 - (sum % 10)) % 10);
}

const CHECK_LEN: Partial<Record<SymbologyId, number>> = { ean13: 12, upca: 11, ean8: 7, itf14: 13 };

/** bwip-js errors look like "bwipp.ean13badLength#6878: EAN-13 must be 12 or 13 digits": keep the sentence. */
function cleanError(e: unknown) {
  const m = String(e instanceof Error ? e.message : e);
  return m.replace(/^bwip(p|-js)\.[\w]+#\d+:\s*/, "").replace(/^bwip-js:\s*/, "");
}

function hex(c: string) {
  return c.replace("#", "").toUpperCase();
}

function luminance(c: string) {
  const n = parseInt(hex(c), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

export function BarcodeGenerator({ initial = "ean13", only }: { initial?: SymbologyId; only?: SymbologyId[] }) {
  const uid = useId();
  const list = only ? only.map((id) => SYMBOLOGIES.find((x) => x.id === id)!) : SYMBOLOGIES;
  const [bw, setBw] = useState<Bw | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [sym, setSym] = useState<SymbologyId>(initial);
  const [values, setValues] = useState<Partial<Record<SymbologyId, string>>>({});
  const [addon, setAddon] = useState("");
  const [showText, setShowText] = useState(true);
  const [checkChar, setCheckChar] = useState(false);
  const [height, setHeight] = useState<Height>("standard");
  const [bar, setBar] = useState("#0B0D12");
  const [bg, setBg] = useState("#FFFFFF");
  const [transparent, setTransparent] = useState(false);

  const s = SYMBOLOGIES.find((x) => x.id === sym)!;
  const value = values[sym] ?? s.sample;

  useEffect(() => {
    let live = true;
    import("bwip-js/browser").then((m) => live && setBw(m)).catch(() => live && setLoadError(true));
    return () => {
      live = false;
    };
  }, []);

  const opts = useMemo(() => {
    let text = value.trim();
    if (sym === "code39") text = text.toUpperCase();
    if (s.digitsOnly) text = text.replace(/[\s-]/g, "");
    if (sym === "isbn" && addon.trim()) text = `${text} ${addon.trim()}`;
    const o: RenderOpts & Record<string, unknown> = { bcid: sym, text, barcolor: hex(bar) };
    if (!transparent) o.backgroundcolor = hex(bg);
    if (!s.twoD) {
      o.includetext = showText;
      // EAN/UPC/ISBN print their digits in the standard positions (first digit in the left margin); others centre them
      if (!["ean13", "upca", "ean8", "upce", "isbn"].includes(sym)) o.textxalign = "center";
      // retail, book and carton codes keep their standard proportions unless a height is chosen
      if (height !== "standard" || !["ean13", "upca", "ean8", "upce", "isbn", "itf14"].includes(sym)) o.height = HEIGHTS[height];
      if (["ean13", "upca", "ean8", "upce", "isbn"].includes(sym)) {
        o.guardwhitespace = showText; // the < > quiet-zone marks printed on retail and book barcodes
        o.paddingwidth = showText ? 2 : 11;
        o.paddingheight = 2;
        // GS1 allows a 7-12 module gap before an add-on; bwip-js defaults to 12, which zxing-cpp
        // (used by many scanner apps) failed to read in our 1 Jan 2027 test. 9 read at every scale.
        if (sym === "isbn" && addon.trim()) o.addongap = 9;
      } else if (sym !== "itf14") {
        o.paddingwidth = 10;
        o.paddingheight = 2;
      } else {
        o.paddingwidth = 4;
        o.paddingheight = 4;
      }
      if (sym === "code39" && checkChar) {
        o.includecheck = true;
        o.includecheckintext = true;
      }
    } else {
      o.paddingwidth = sym === "pdf417" ? 4 : 2;
      o.paddingheight = sym === "pdf417" ? 4 : 2;
      if (sym === "pdf417") o.eclevel = 4;
    }
    return o;
  }, [value, sym, s, addon, bar, bg, transparent, showText, height, checkChar]);

  const isbnNoDashes = sym === "isbn" && /^\d{9,13}[\dXx]?$/.test(value.trim());
  const addonBad = sym === "isbn" && addon.trim() !== "" && !/^(\d{2}|\d{5})$/.test(addon.trim());
  // Code 128 and Code 39 scanners expect plain keyboard characters; accents, € and other alphabets come out garbled
  const nonAscii = (sym === "code128" || sym === "code39") && /[^\x20-\x7E]/.test(value.trim());

  const result = useMemo((): { svg: string; error: string } => {
    if (!bw || !value.trim()) return { svg: "", error: "" };
    if (isbnNoDashes) return { svg: "", error: "Add the hyphens, for example 978-3-16-148410-0. Where they go depends on your country and publisher, so copy them from your ISBN record." };
    if (nonAscii) return { svg: "", error: `${s.name} holds plain keyboard characters only: no accents, € or other alphabets. For those, use Data Matrix or a QR code.` };
    if (addonBad) return { svg: "", error: "The add-on is 5 digits for a price (like 52499 for US $24.99, or 90000 for no price) or 2 digits for an issue number." };
    try {
      return { svg: bw.toSVG(opts), error: "" };
    } catch (e) {
      return { svg: "", error: cleanError(e) };
    }
  }, [bw, opts, value, isbnNoDashes, addonBad, nonAscii, s.name]);

  const digits = value.replace(/[\s-]/g, "");
  const needLen = CHECK_LEN[sym];
  const addedCheck = needLen && /^\d+$/.test(digits) && digits.length === needLen ? gs1CheckDigit(digits) : "";

  const contrast = (() => {
    if (transparent) return luminance(bar) > 0.4 ? "With a transparent background, keep the bars dark and print on a light surface: scanners need dark bars on light." : "";
    const lb = luminance(bar);
    const lg = luminance(bg);
    if (lb >= lg) return "Scanners need dark bars on a light background. Swap the colours.";
    if ((lg + 0.05) / (lb + 0.05) < 3) return "The bars and background are too close in colour, so scanners may not read it.";
    const n = parseInt(hex(bar), 16);
    if (((n >> 16) & 255) > 160 && ((n >> 8) & 255) < 110) return "Red bars look dark to people but disappear under a scanner's red light. Use black or dark blue.";
    return "";
  })();

  const fileBase = `${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-barcode`;

  const save = (blob: Blob, name: string) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const downloadSvg = () => {
    if (!result.svg) return;
    save(new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${result.svg}`], { type: "image/svg+xml" }), `${fileBase}.svg`);
  };

  const downloadPng = () => {
    if (!result.svg) return;
    const vb = result.svg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
    const w = Number(vb?.[1] ?? 200);
    const h = Number(vb?.[2] ?? 100);
    // a whole-number scale keeps every bar edge on a pixel; aim for about 1,600 px wide (sharp at 300 DPI on labels)
    const k = Math.max(2, Math.round(1600 / w));
    const img = new Image();
    const url = URL.createObjectURL(new Blob([result.svg.replace("<svg ", `<svg width="${w * k}" height="${h * k}" `)], { type: "image/svg+xml" }));
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = w * k;
      canvas.height = h * k;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((b) => b && save(b, `${fileBase}.png`), "image/png");
    };
    img.src = url;
  };

  const chip = (on: boolean) =>
    cn("rounded-sm border px-3 py-2 text-left text-body-sm transition-colors", on ? "border-accent bg-glass-strong text-fg" : "border-line text-fg-muted hover:border-line-strong hover:text-fg");

  return (
    // what people type stays out of Clarity session recordings
    <div data-clarity-mask="true" className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12">
      <div className="glass flex flex-col gap-6 rounded-lg p-5 sm:p-7">
        {list.length > 1 && (
          <fieldset>
            <legend className="text-body-sm font-medium text-fg">Barcode type</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {list.map((x) => (
                <button key={x.id} type="button" onClick={() => setSym(x.id)} aria-pressed={sym === x.id} className={chip(sym === x.id)}>
                  <span className="block font-medium">{x.name}</span>
                  <span className="block text-[12px] leading-snug text-fg-subtle">{x.use}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-val`} className="text-body-sm font-medium text-fg">
            {sym === "isbn" ? "ISBN" : s.digitsOnly ? "Number" : "Text or number"}
          </label>
          {s.twoD ? (
            <textarea id={`${uid}-val`} value={value} onChange={(e) => setValues((v) => ({ ...v, [sym]: e.target.value }))} rows={3} maxLength={1800} placeholder={s.placeholder} className={cn(fieldClass, "resize-y px-4 py-3 text-body-sm")} />
          ) : (
            <input id={`${uid}-val`} value={value} onChange={(e) => setValues((v) => ({ ...v, [sym]: e.target.value }))} inputMode={s.digitsOnly ? "numeric" : "text"} autoComplete="off" spellCheck={false} placeholder={s.placeholder} maxLength={80} className={cn(fieldClass, "h-12 px-4 font-mono text-body")} />
          )}
          <p className="text-[13px] text-fg-subtle">
            {s.hint}
            {addedCheck && <> Check digit added: <span className="font-mono text-fg">{addedCheck}</span>.</>}
          </p>
        </div>

        {sym === "isbn" && (
          <div className="flex flex-col gap-2">
            <label htmlFor={`${uid}-addon`} className="text-body-sm font-medium text-fg">Price add-on (optional)</label>
            <input id={`${uid}-addon`} value={addon} onChange={(e) => setAddon(e.target.value)} inputMode="numeric" maxLength={5} placeholder="52499" className={cn(fieldClass, "h-12 px-4 font-mono text-body")} />
            <p className="text-[13px] text-fg-subtle">The small barcode to the right. First digit is the currency (5 = US dollars, 6 = Canadian dollars), then the price: 52499 is $24.99, and 90000 means no price.</p>
          </div>
        )}

        {!s.twoD && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <label className="flex items-center gap-2 text-body-sm text-fg">
                <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} className="h-4 w-4 accent-[var(--color-accent)]" />
                Show the numbers under the bars
              </label>
              {sym === "code39" && (
                <label className="flex items-center gap-2 text-body-sm text-fg">
                  <input type="checkbox" checked={checkChar} onChange={(e) => setCheckChar(e.target.checked)} className="h-4 w-4 accent-[var(--color-accent)]" />
                  Add a check character (mod 43)
                </label>
              )}
            </div>
            <fieldset>
              <legend className="text-body-sm font-medium text-fg">Bar height</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(Object.keys(HEIGHTS) as Height[]).map((h) => (
                  <button key={h} type="button" onClick={() => setHeight(h)} aria-pressed={height === h} className={chip(height === h)}>
                    {h[0].toUpperCase() + h.slice(1)}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        <fieldset className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <legend className="sr-only">Colours</legend>
          <label className="flex items-center gap-2 text-body-sm text-fg">
            <input type="color" value={bar} onChange={(e) => setBar(e.target.value)} className="h-9 w-12 cursor-pointer rounded-sm border border-line bg-transparent" />
            Bars
          </label>
          <label className={cn("flex items-center gap-2 text-body-sm", transparent ? "text-fg-subtle" : "text-fg")}>
            <input type="color" value={bg} disabled={transparent} onChange={(e) => setBg(e.target.value)} className="h-9 w-12 cursor-pointer rounded-sm border border-line bg-transparent disabled:opacity-40" />
            Background
          </label>
          <label className="flex items-center gap-2 text-body-sm text-fg">
            <input type="checkbox" checked={transparent} onChange={(e) => setTransparent(e.target.checked)} className="h-4 w-4 accent-[var(--color-accent)]" />
            Transparent background
          </label>
        </fieldset>
        {contrast && <p className="text-[13px] text-fg">{contrast}</p>}
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="glass w-full max-w-[420px] rounded-lg p-6">
          <div
            className={cn("grid min-h-[180px] place-items-center rounded-md p-4", transparent ? "bg-[repeating-conic-gradient(#e5e7eb_0%_25%,#fff_0%_50%)] [background-size:16px_16px]" : "bg-white")}
          >
            {result.svg ? (
              <div role="img" aria-label={`${s.name} barcode for ${value.trim()}`} className="w-full [&>svg]:mx-auto [&>svg]:block [&>svg]:h-auto [&>svg]:max-h-[260px] [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: result.svg }} />
            ) : (
              <p className="text-center text-body-sm text-[#4B5160]" aria-live="polite">
                {loadError ? "The barcode tool didn't load. Check your connection and refresh the page." : result.error || (bw ? "Type a value to see your barcode" : "Loading…")}
              </p>
            )}
          </div>
          <p className="mt-4 text-center text-body-sm text-fg-muted">{s.name}: {s.use.toLowerCase()}.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={downloadPng} disabled={!result.svg}>Download PNG</Button>
          <Button type="button" variant="secondary" onClick={downloadSvg} disabled={!result.svg}>Download SVG</Button>
        </div>
        <p className="max-w-[420px] text-center text-[13px] text-fg-subtle">
          PNG for labels and documents, SVG for print and design apps. Need a code that opens a link? Use the{" "}
          <Link href="/qr-code-generator" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">QR code generator</Link>.
        </p>
      </div>
    </div>
  );
}
