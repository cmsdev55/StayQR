/** API shapes. DashCode and Folder match stayqr src/lib/dashboard-types.ts, plus a few fields the app needs. */
import type { CardData } from "../shared/card.js";
import type { QrDesign } from "../shared/qr-design.js";

export type Folder = { id: string; name: string; count: number };

export type DashCode = {
  id: string;
  slug: string;
  kind: "link" | "card";
  name: string;
  folderId: string | null;
  folderName: string | null;
  destination: string;
  shortUrl: string; // "endureqr.com/r/k3xb9"
  /** What the printed QR encodes: always the short link, so the destination can change later. */
  qrValue: string; // "https://endureqr.com/r/k3xb9"
  /** Business cards: the public card page. */
  pageUrl: string | null;
  iosUrl: string | null;
  androidUrl: string | null;
  paused: boolean;
  pauseMessage: string | null;
  pauseUntil: string | null; // yyyy-mm-dd
  disabled: boolean;
  scans30: number;
  delta: number; // % vs previous 30 days
  spark: number[]; // last 14 days
  created: string; // "12 Mar 2026"
  updated: string; // "2 hours ago"
  createdAt: string; // ISO
  updatedAt: string; // ISO
  design: QrDesign;
  card: CardData | null;
};

export type Range = 7 | 30 | 90;
export type Analytics = {
  range: Range;
  code: string; // "all" or a code id
  series: { date: string; label: string; current: number; previous: number }[];
  total: number;
  previousTotal: number;
  codesScanned: number;
  devices: { label: string; value: number }[];
  cities: { label: string; sub?: string; value: number }[];
  heatmap: number[][]; // [Mon..Sun][0..23], 0–1
  top: { id: string; name: string; shortUrl: string; design: QrDesign; scans: number }[];
  /** Plan ended: numbers stop at this date. */
  until: string | null;
};
