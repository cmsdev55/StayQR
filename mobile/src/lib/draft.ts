/**
 * The code being made, shared between Create → Customize → Export without squeezing a logo data URL
 * through route params. Lives in memory only.
 */
import { useSyncExternalStore } from "react";

import { DEFAULT_DESIGN, type QrDesign } from "@/lib/qr-design";

export type Draft = {
  /** Exactly what the QR encodes. */
  data: string;
  design: QrDesign;
  /** File name stem, e.g. "wifi-cafe-guest". */
  name: string;
  /** Set when this is a saved dynamic code. */
  codeId?: string;
  shortUrl?: string;
  dynamic: boolean;
};

let draft: Draft = { data: "", design: DEFAULT_DESIGN, name: "qr-code", dynamic: false };
const subs = new Set<() => void>();

export const getDraft = () => draft;
export function setDraft(d: Partial<Draft>) {
  draft = { ...draft, ...d };
  subs.forEach((s) => s());
}
export const useDraft = () =>
  useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => draft,
  );

export const fileStem = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").slice(0, 40) || "qr-code";
