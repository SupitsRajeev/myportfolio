/**
 * Canonical site origin. Set NEXT_PUBLIC_SITE_URL once the domain is known.
 * Falls back to the host's production URL (Netlify `URL`, Vercel
 * `VERCEL_PROJECT_PRODUCTION_URL`), then localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL || // Netlify: primary site URL, set at build time
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");
