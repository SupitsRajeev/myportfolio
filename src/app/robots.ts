import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "@/lib/url";

export default function robots(): MetadataRoute.Robots {
  // Non-production Vercel deployments (previews) are not indexable.
  const isProd = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
  return {
    rules: isProd ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
