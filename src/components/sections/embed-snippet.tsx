"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedToggle } from "@/components/ui/toggle";
import { SITE_URL } from "@/lib/site";

type Theme = "light" | "dark";

/** Live preview of the generator widget plus the copy-paste snippet for it (the attribution link sits outside the iframe). */
export function EmbedSnippet() {
  const [theme, setTheme] = useState<Theme>("light");
  const [copied, setCopied] = useState(false);
  const path = `/embed/qr-code-generator${theme === "dark" ? "?theme=dark" : ""}`;
  const snippet = [
    `<iframe src="${SITE_URL}${path}" width="100%" height="900" style="border:0;max-width:900px" loading="lazy" title="Free QR code generator"></iframe>`,
    `<p style="font-size:13px">Free QR code generator by <a href="${SITE_URL}">EndureQR</a></p>`,
  ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the snippet is selectable in the box */
    }
  };

  return (
    <div className="grid gap-8">
      <div className="glass rounded-xl p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-h3 font-semibold text-fg">Copy the code</h2>
          <SegmentedToggle
            label="Widget theme"
            size="sm"
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
            value={theme}
            onChange={(t) => setTheme(t as Theme)}
          />
        </div>
        <p className="mt-2 text-body-sm text-fg-muted">
          Paste it into any page that accepts HTML: a WordPress Custom HTML block, a Squarespace or Wix code block, or your own template.
        </p>
        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap break-all rounded-sm border border-line bg-bg-raised p-4 font-mono text-[12px] leading-relaxed text-fg">
          <code>{snippet}</code>
        </pre>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button type="button" size="sm" onClick={copy}>
            {copied ? "Copied" : "Copy code"}
          </Button>
          <span className="text-body-sm text-fg-subtle" aria-live="polite">
            {copied ? "Now paste it into your page." : "Free to use. You can edit or remove the credit line."}
          </span>
        </div>
      </div>

      <div>
        <p className="eyebrow">Live preview</p>
        <div className="mt-3 overflow-hidden rounded-xl border border-line">
          <iframe key={theme} src={path} width="100%" height={900} style={{ border: 0, display: "block" }} loading="lazy" title="Free QR code generator (preview)" />
        </div>
      </div>
    </div>
  );
}
