import type { MetadataRoute } from "next";
import { getArticles, getProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["/", "/about", "/work", "/blog", "/contact"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
  // Drafts are noindex and must never appear in the sitemap.
  const projects = getProjects()
    .filter((p) => !p.draft)
    .map((p) => ({ url: absoluteUrl(`/work/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.7 }));
  const articles = getArticles()
    .filter((a) => !a.draft)
    .map((a) => ({
      url: absoluteUrl(`/blog/${a.slug}`),
      lastModified: a.updatedAt ?? a.publishedAt,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));
  return [...pages, ...projects, ...articles];
}
