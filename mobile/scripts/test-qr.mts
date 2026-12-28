// Renders every dot style x corner style x frame, with and without a logo, for plain, Wi-Fi and
// non-Latin text, and checks each one scans back to the exact text. Run: npm test (Node 22.18+).
// Uses sharp and jsqr from the website's node_modules (run npm install in the repo root first).
import { createRequire, registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const src = new URL("../src/", import.meta.url);
// Resolve the app's "@/..." alias and extension-less imports the way Metro does.
registerHooks({
  resolve(spec, ctx, next) {
    const inApp = ctx.parentURL?.startsWith(src.href) || ctx.parentURL === import.meta.url;
    const base = spec.startsWith("@/") ? new URL(spec.slice(2), src) : inApp && spec.startsWith(".") ? new URL(spec, ctx.parentURL) : null;
    if (!base) return next(spec, ctx);
    const file = fileURLToPath(base);
    const found = next(!existsSync(file) && existsSync(file + ".ts") ? pathToFileURL(file + ".ts").href : base.href, ctx);
    return found.url.endsWith(".ts") ? { ...found, format: "module-typescript" } : found;
  },
});

const root = createRequire(new URL("../../package.json", import.meta.url));
const sharp = root("sharp");
const jsQR = root("jsqr");
const { artwork, toSvg } = await import("@/lib/qr-art");

const DOTS = ["square", "rounded", "extra-rounded", "dots", "classy"];
const CORNERS = ["square", "extra-rounded", "dot"];
const FRAMES = ["none", "label", "box", "pill", "circle"];
const TEXTS = ["https://endureqr.com/r/k3xb9", "WIFI:T:WPA;S:Café Guest ☕;P:coffee2026;;", "Привет मुझे बताओ 你好 🎉"];
const logo = "data:image/png;base64," + (await sharp({ create: { width: 64, height: 64, channels: 4, background: "#C93636" } }).png().toBuffer()).toString("base64");

// jsQR is a weaker reader than phone cameras, so try a few render sizes before calling it a failure.
async function decode(svg: string) {
  for (const w of [800, 640, 1000, 1200, 500]) {
    const { data, info } = await sharp(Buffer.from(svg)).flatten({ background: "#ffffff" }).resize(w).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const got = jsQR(new Uint8ClampedArray(data), info.width, info.height)?.data;
    if (got) return got;
  }
}

let ok = 0;
const bad: string[] = [];
for (const text of TEXTS) for (const dots of DOTS) for (const corners of CORNERS) for (const frame of FRAMES) for (const withLogo of [false, true]) {
  const design = { dots, corners, fg: "#0B0D12", bg: "#FFFFFF", frame, frameLabel: "SCAN ME", ...(withLogo ? { logo, logoSize: 0.28 } : {}) };
  const got = await decode(toSvg(artwork(text, design as never)));
  if (got === text) ok++;
  else bad.push(`${dots}/${corners}/${frame}/${withLogo ? "logo" : "no logo"}: got ${JSON.stringify(got)} for ${JSON.stringify(text)}`);
}
console.log(`Scanned ${ok} of ${ok + bad.length} codes correctly.`);
if (bad.length) {
  console.error(bad.join("\n"));
  process.exit(1);
}
