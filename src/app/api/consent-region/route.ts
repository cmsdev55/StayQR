/**
 * Tells the cookie banner whether this visitor is somewhere that needs opt-in consent before analytics cookies:
 * the EEA, the UK and Switzerland, the regions where Microsoft Clarity enforces consent. Vercel adds the
 * visitor's country as a header; when it is missing (local dev, unknown IP) we ask for consent to be safe.
 */
const CONSENT_COUNTRIES = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // rest of the EEA, the UK and Switzerland
  "IS", "LI", "NO", "GB", "CH",
]);

export const runtime = "edge";

export function GET(req: Request) {
  const country = req.headers.get("x-vercel-ip-country")?.toUpperCase() ?? "";
  return Response.json({ consentRequired: !country || CONSENT_COUNTRIES.has(country) }, { headers: { "Cache-Control": "private, no-store" } });
}
