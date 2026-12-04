"use client";

import { useState } from "react";
import { QrSvg } from "@/components/qr/qr-svg";
import { Button } from "@/components/ui/button";
import { qrMatrix } from "@/lib/qr";
import { DEFAULT_DESIGN } from "@/lib/qr-design";
import { downloadQr } from "@/lib/qr-export";

/** Safe filler only: example.com is reserved for examples (RFC 2606), so random links never reach a real site. */
const WORDS = ["apple", "river", "orbit", "maple", "pixel", "cobalt", "lantern", "harbor", "velvet", "comet", "meadow", "quartz", "ember", "willow", "nimbus", "saffron", "tundra", "falcon", "lagoon", "marble"];
const KINDS = ["Link", "Text", "Number", "Long link"] as const;
type Kind = (typeof KINDS)[number];

const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
const token = (n: number) => Array.from({ length: n }, () => "abcdefghjkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 31)]).join("");

function randomPayload(kind: Kind): string {
  switch (kind) {
    case "Link":
      return `https://example.com/${pick(WORDS)}-${token(6)}`;
    case "Long link":
      return `https://example.com/test/${pick(WORDS)}/${pick(WORDS)}?id=${token(12)}&utm_source=qr&utm_medium=random-test&ref=${token(8)}`;
    case "Number":
      return String(Math.floor(1e11 + Math.random() * 9e11));
    default:
      return `Random QR code: ${pick(WORDS)} ${pick(WORDS)} ${pick(WORDS)} #${token(5)}`;
  }
}

/** A new random (but harmless) QR code on every click, with PNG/SVG download. The first code is fixed so server and client render the same thing. */
export function RandomQr() {
  const [kind, setKind] = useState<Kind>("Link");
  const [data, setData] = useState("https://example.com/random-qr-code");
  const [busy, setBusy] = useState(false);
  const m = qrMatrix(data, 0);

  const next = (k: Kind = kind) => {
    setKind(k);
    setData(randomPayload(k));
  };
  const save = async (format: "png" | "svg") => {
    setBusy(true);
    try {
      await downloadQr(data, DEFAULT_DESIGN, format, 1024, "random-qr-code");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="glass grid gap-8 rounded-lg p-6 sm:p-8 md:grid-cols-[240px_1fr] md:items-center">
      <div className="mx-auto w-full max-w-[240px] rounded-md bg-white p-4 text-[#0B0D12]">
        <QrSvg m={m} className="block aspect-square w-full" />
      </div>
      <div>
        <div role="group" aria-label="What the random code holds" className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={k === kind}
              onClick={() => next(k)}
              className={`rounded-sm border px-3 py-1.5 text-body-sm transition-colors ${k === kind ? "border-fg text-fg" : "border-line text-fg-muted hover:text-fg"}`}
            >
              {k}
            </button>
          ))}
        </div>
        <p className="mt-4 text-body-sm text-fg-muted">
          Contains ({m.length} × {m.length} modules):
        </p>
        <p className="mt-1 break-all font-mono text-[13px] text-fg" aria-live="polite">{data}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" onClick={() => next()}>Generate random QR code</Button>
          <Button type="button" variant="secondary" disabled={busy} onClick={() => save("png")}>Download PNG</Button>
          <Button type="button" variant="secondary" disabled={busy} onClick={() => save("svg")}>SVG</Button>
        </div>
      </div>
    </div>
  );
}
