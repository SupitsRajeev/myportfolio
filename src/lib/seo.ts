import type { Metadata } from "next";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/url";

interface PageSeo {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/** Per-page metadata: unique title/description, canonical, OG, Twitter. */
export function pageMetadata({
  title,
  description = site.description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noindex,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: title ?? `${site.name} — ${site.role}`,
      description,
      siteName: site.name,
      locale: "en_GB",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.role}` }],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [site.name] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? `${site.name} — ${site.role}`,
      description,
      images: ["/opengraph-image"],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
