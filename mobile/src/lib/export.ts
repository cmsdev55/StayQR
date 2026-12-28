/** Save, share and print a code: PNG/JPEG drawn natively from the SVG, SVG as text, PDF via the print engine. */
import { File, Paths } from "expo-file-system";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { Asset, requestPermissionsAsync } from "expo-media-library/next";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

import { toSvg, type Artwork } from "@/lib/qr-art";

export type Format = "PNG" | "SVG" | "PDF" | "JPEG";

/** Draws artwork as a base64 PNG about `width` pixels wide: components/raster's useRaster. */
export type Rasteriser = (art: Artwork, width: number) => Promise<string>;

function cacheFile(name: string) {
  const f = new File(Paths.cache, name);
  if (f.exists) f.delete();
  return f;
}

async function pngFile(raster: Rasteriser, art: Artwork, px: number, stem: string) {
  const b64 = await raster(art, px);
  if (!b64) throw new Error("Couldn't draw the code. Try a smaller size.");
  // the file people see (in Photos, Files, a share sheet) is always "<name>-<px>.png"
  const final = cacheFile(`${stem}-${px}.png`);
  const drawn = cacheFile(`${stem}-${px}-draw.png`);
  await drawn.write(b64, { encoding: "base64" });
  // screen scales aren't always whole numbers: land on exactly the size that was asked for
  const img = await ImageManipulator.manipulate(drawn.uri).renderAsync();
  if (img.width === px) {
    await drawn.copy(final);
  } else {
    const fixed = await ImageManipulator.manipulate(drawn.uri).resize({ width: px }).renderAsync();
    const out = await fixed.saveAsync({ format: SaveFormat.PNG });
    await new File(out.uri).copy(final);
  }
  drawn.delete();
  return final.uri;
}

async function jpegFile(raster: Rasteriser, art: Artwork, px: number, stem: string) {
  const png = await pngFile(raster, art, px, `${stem}-tmp`);
  const img = await ImageManipulator.manipulate(png).renderAsync();
  const out = await img.saveAsync({ format: SaveFormat.JPEG, compress: 0.92 });
  // give it a friendly name for the share sheet
  const f = cacheFile(`${stem}-${px}.jpg`);
  await new File(out.uri).copy(f);
  return f.uri;
}

async function svgFile(art: Artwork, stem: string) {
  const f = cacheFile(`${stem}.svg`);
  await f.write(toSvg(art));
  return f.uri;
}

/** A print page: the code centred on A4/Letter with margins, at a physical size that scans from a metre away. */
/** 120 mm wide on A4 / Letter; on smaller paper (a 4x6 card, a label) it shrinks to fit the page instead of being cut off. */
function printHtml(art: Artwork) {
  const svg = toSvg(art).replace(/width="\d+" height="\d+"/, 'width="100%" height="100%"');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@page{margin:18mm}html,body{margin:0;height:100%}body{display:flex;align-items:center;justify-content:center}
.c{width:120mm;max-width:100%;max-height:100%;aspect-ratio:${art.width}/${art.height}}</style></head><body><div class="c">${svg}</div></body></html>`;
}

async function pdfFile(art: Artwork, stem: string) {
  const { uri } = await Print.printToFileAsync({ html: printHtml(art) });
  const f = cacheFile(`${stem}.pdf`);
  await new File(uri).copy(f);
  return f.uri;
}

export async function makeFile(format: Format, raster: Rasteriser, art: Artwork, px: number, stem: string) {
  if (format === "SVG") return svgFile(art, stem);
  if (format === "PDF") return pdfFile(art, stem);
  if (format === "JPEG") return jpegFile(raster, art, px, stem);
  return pngFile(raster, art, px, stem);
}

const MIME: Record<Format, string> = { PNG: "image/png", JPEG: "image/jpeg", SVG: "image/svg+xml", PDF: "application/pdf" };
const UTI: Record<Format, string> = { PNG: "public.png", JPEG: "public.jpeg", SVG: "public.svg-image", PDF: "com.adobe.pdf" };

export async function shareFile(uri: string, format: Format) {
  if (!(await Sharing.isAvailableAsync())) throw new Error("Sharing isn't available on this device.");
  await Sharing.shareAsync(uri, { mimeType: MIME[format], UTI: UTI[format], dialogTitle: "Share your QR code" });
}

/** Photos only takes pictures, so SVG and PDF go to the share sheet instead (Save to Files). */
export async function saveToPhotos(raster: Rasteriser, art: Artwork, px: number, stem: string, format: Format) {
  const perm = await requestPermissionsAsync(true);
  if (!perm.granted) throw new Error("Allow EndureQR to add photos in Settings to save codes to Photos.");
  const uri = format === "JPEG" ? await jpegFile(raster, art, px, stem) : await pngFile(raster, art, px, stem);
  await Asset.create(uri);
}

export async function printArt(art: Artwork) {
  await Print.printAsync({ html: printHtml(art) });
}
