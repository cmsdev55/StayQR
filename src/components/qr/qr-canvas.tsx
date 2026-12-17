"use client";

import { useEffect, useRef } from "react";

/**
 * A QR matrix drawn on a <canvas> (square modules, no quiet zone, dark modules in `color`).
 * Tool previews use this instead of an inline SVG: session recordings (Microsoft Clarity) copy the DOM, so an SVG
 * of someone's code could be scanned from a replay, while canvas pixels are never recorded.
 */
export function QrCanvas({ m, color = "#0B0D12", className }: { m: boolean[][]; color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const n = m.length;
    // whole pixels per module keep the edges sharp; the browser scales the canvas to the box
    const unit = Math.max(4, Math.ceil(720 / n));
    c.width = c.height = n * unit;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = color;
    m.forEach((row, y) => row.forEach((on, x) => on && ctx.fillRect(x * unit, y * unit, unit, unit)));
  }, [m, color]);
  return <canvas ref={ref} className={className} aria-hidden />;
}

/** Paint an SVG (markup or Blob) onto `canvas` at `cssWidth` × devicePixelRatio, keeping its aspect ratio. */
export async function paintSvg(canvas: HTMLCanvasElement, svg: string | Blob, cssWidth: number, cssHeight: number): Promise<void> {
  const blob = typeof svg === "string" ? new Blob([svg], { type: "image/svg+xml" }) : svg;
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  } finally {
    URL.revokeObjectURL(url);
  }
}
