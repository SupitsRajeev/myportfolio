import type { Metadata } from "next";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/url";

interface PageSeo {
  title?: string;
  /** OG/Twitter title when it should differ from the `<title>` tag. */
  socialTitle?: string;
  description?: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  /** Share image path; defaults to the site-wide generated card. */
  image?: { path: string; alt: string };
}

/** Per-page metadata: unique title/description, canonical, OG, Twitter. */
export function pageMetadata({
  title,
  socialTitle,
  description = site.description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noindex,
  image = { path: "/opengraph-image", alt: `${site.name} | ${site.role}` },
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const shareTitle = socialTitle ?? title ?? `${site.name} | ${site.role}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: shareTitle,
      description,
      siteName: site.name,
      locale: "en_GB",
      images: [{ url: image.path, width: 1200, height: 630, alt: image.alt }],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [site.name] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image.path],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
