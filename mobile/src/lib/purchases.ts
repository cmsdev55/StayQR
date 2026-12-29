/**
 * Buying Pro inside the app: Google Play Billing through RevenueCat. Android only for now (no App Store yet).
 *
 * RevenueCat's app user id is our account id, so its webhook (api/src/lib/store.ts) can put the purchase on the
 * right account. That is why buying needs a signed-in account. The server, not this file, decides who is Pro:
 * after a purchase the app asks /v1/me again until the webhook has landed.
 */
import { useEffect } from "react";
import { Platform } from "react-native";
import Purchases, { PACKAGE_TYPE, PURCHASES_ERROR_CODE, type PurchasesPackage } from "react-native-purchases";

/** Public SDK key of the "EndureQR (Google Play)" app in RevenueCat. Public by design: it can only read offerings. */
const GOOGLE_KEY = "goog_qktovpBCcGsovffldSEOEqeseJW";

export const CAN_BUY = Platform.OS === "android";

let configured = false;
function ensure() {
  if (!CAN_BUY || configured) return CAN_BUY;
  Purchases.configure({ apiKey: GOOGLE_KEY });
  configured = true;
  return true;
}

/** Keep RevenueCat's user in step with who is signed in. Call once, high in the tree. */
export function usePurchasesUser(userId: string | null | undefined) {
  useEffect(() => {
    if (!ensure()) return;
    if (userId) Purchases.logIn(userId).catch(() => {});
    else Purchases.isAnonymous().then((anon) => (anon ? undefined : Purchases.logOut())).catch(() => {});
  }, [userId]);
}

export type Choice = { kind: "monthly" | "yearly" | "lifetime"; pkg: PurchasesPackage };

const KIND: Partial<Record<PACKAGE_TYPE, Choice["kind"]>> = {
  [PACKAGE_TYPE.MONTHLY]: "monthly",
  [PACKAGE_TYPE.ANNUAL]: "yearly",
  [PACKAGE_TYPE.LIFETIME]: "lifetime",
};

/** The current offering's packages, in the order the screen shows them. Empty when the store has nothing to sell. */
export async function loadChoices(): Promise<Choice[]> {
  if (!ensure()) return [];
  const offerings = await Purchases.getOfferings();
  const order = { yearly: 0, monthly: 1, lifetime: 2 } as const;
  return (offerings.current?.availablePackages ?? [])
    .map((pkg) => ({ kind: KIND[pkg.packageType], pkg }))
    .filter((c): c is Choice => !!c.kind)
    .sort((a, b) => order[a.kind] - order[b.kind]);
}

/** Opens Google Play's purchase sheet. Resolves false if the person backed out. */
export async function buy(pkg: PurchasesPackage): Promise<boolean> {
  ensure();
  try {
    await Purchases.purchasePackage(pkg);
    return true;
  } catch (e) {
    const err = e as { code?: string; userCancelled?: boolean | null };
    if (err.userCancelled || err.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return false;
    throw e;
  }
}

/** Asks Google Play for purchases made with this Google account and moves them onto the signed-in account. */
export async function restore(): Promise<void> {
  ensure();
  await Purchases.restorePurchases();
}
