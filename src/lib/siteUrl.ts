/**
 * Canonical site URL, resolved in this order:
 *  1. NEXT_PUBLIC_SITE_URL   — set this to your custom domain in production
 *  2. VERCEL_PROJECT_PRODUCTION_URL — provided automatically by Vercel
 *  3. localhost fallback for local development
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
