/** Server configuration. Each integration switches on when its variables are present (see .env.example). */
const list = (v: string | undefined) => (v ?? "").split(",").map((s) => s.trim()).filter(Boolean);

export const env = {
  port: Number(process.env.PORT ?? 8787),
  production: process.env.NODE_ENV === "production",
  databaseUrl: process.env.DATABASE_URL,
  /** The website: short links (/r/), card pages (/c/), and the verify / reset pages that emailed links open. */
  siteUrl: (process.env.SITE_URL ?? "https://endureqr.com").replace(/\/$/, ""),
  resendKey: process.env.RESEND_API_KEY,
  emailFrom: process.env.EMAIL_FROM ?? "EndureQR <hello@endureqr.com>",
  replyTo: process.env.EMAIL_REPLY_TO ?? "hello@endureqr.com",
  /** Every OAuth client id whose Google ID tokens we accept: web, iOS and Android clients. */
  googleClientIds: list(process.env.GOOGLE_CLIENT_IDS),
  /** Bundle id (native Sign in with Apple) and, optionally, the Services id (Android / web flow). */
  appleAudiences: list(process.env.APPLE_AUDIENCES),
  safeBrowsingKey: process.env.GOOGLE_SAFE_BROWSING_KEY,
  /** Needed only to cancel a web (Polar) subscription when the account is deleted from the app. */
  polarToken: process.env.POLAR_ACCESS_TOKEN,
  polarApi: process.env.POLAR_SERVER === "sandbox" ? "https://sandbox-api.polar.sh/v1" : "https://api.polar.sh/v1",
  /** RevenueCat sends this exact value in the Authorization header of every webhook. */
  revenuecatWebhookAuth: process.env.REVENUECAT_WEBHOOK_AUTH,
  /** Oldest app build allowed to run; older builds are asked to update (GET /v1/config). */
  minAppVersion: process.env.MIN_APP_VERSION ?? "1.0.0",
};

export const shortHost = () => env.siteUrl.replace(/^https?:\/\//, "");
