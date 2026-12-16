import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { securityHeaders } from "./src/lib/security-headers";

/**
 * Cache Components is intentionally OFF: the site is fully static content
 * (no request-time data), and classic SSG lets us use `dynamicParams = false`
 * for clean 404s on unknown case-study / article slugs.
 */
const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders.map(({ key, value }) => ({ key, value })),
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
