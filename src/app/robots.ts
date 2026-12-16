import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "@/lib/url";

export default function robots(): MetadataRoute.Robots {
  // Preview / branch deploys are not indexable.
  // Netlify sets CONTEXT ("production" | "deploy-preview" | "branch-deploy"); Vercel sets VERCEL_ENV.
  const ctx = process.env.CONTEXT ?? process.env.VERCEL_ENV;
  const isProd = !ctx || ctx === "production";
  return {
    rules: isProd ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
