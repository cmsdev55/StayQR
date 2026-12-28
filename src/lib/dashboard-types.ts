/** Shapes shared by the dashboard's server loaders and client components. */
import type { CardData } from "@/lib/card";
import type { QrDesign } from "@/lib/qr-design";

export type Folder = { id: string; name: string; count: number };

export type DashCode = {
  id: string;
  slug: string;
  name: string;
  folderId: string | null;
  folderName: string | null;
  destination: string;
  shortUrl: string; // "endureqr.com/r/k3xb9"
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
  design: QrDesign;
  /** Set when the code is a digital business card. */
  card: CardData | null;
};

export type Plan = {
  tier: "free" | "pro" | "lifetime";
  plan: "pro-monthly" | "pro-yearly" | "lifetime" | null;
  status: string | null; // subscription status (see billing.ts localStatus)
  renewsAt: string | null;
  endsAt: string | null;
  /** Pro or Lifetime: unlimited codes, folders and bulk create. */
  pro: boolean;
  /** May edit existing dynamic codes (a paid plan, or a free account within its free allowance). */
  canEdit: boolean;
  /** May create another dynamic code. */
  canCreate: boolean;
  /** May edit business cards (a paid plan, or a free account within its free card). */
  canEditCards: boolean;
  /** May create another business card. */
  canCreateCard: boolean;
  /** Had a plan that has ended: codes keep working, editing is paused. */
  lapsed: boolean;
  /**
   * Where the current plan is billed: "web" (Polar, or a Lifetime order) or an app store, where only the user can
   * cancel or change it (in their phone's settings). Null on the free plan.
   */
  source: BillingSource | null;
};

export type BillingSource = "web" | "app_store" | "play_store";
export const STORE_NAME: Record<Exclude<BillingSource, "web">, string> = { app_store: "the App Store", play_store: "Google Play" };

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
