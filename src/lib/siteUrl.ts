/**
 * Canonical site URL, resolved in this order:
 *  1. NEXT_PUBLIC_SITE_URL  (override, e.g. for preview environments)
 *  2. localhost in development
 *  3. the production domain, www.novadecorium.com
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  if (process.env.NODE_ENV === "development") return "http://localhost:3000";

  return "https://www.novadecorium.com";
}

export const SITE_URL = resolveSiteUrl();
