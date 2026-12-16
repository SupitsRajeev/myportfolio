import fs from "node:fs";
import path from "node:path";
import { slugify } from "@/lib/slugify";
import type { Article, ArticleMeta } from "@/types/content";

/**
 * Article registry. Each entry has a matching `<slug>.mdx` file in this
 * folder. Body copy lives in MDX; metadata lives here so listing pages,
 * the sitemap and structured data never need to compile MDX.
 * (Maps directly onto a future Sanity "article" document.)
 */
const registry: ArticleMeta[] = [
  {
    slug: "hacked-sites-and-seo",
    draft: true,
    title: "When a hacked website stops ranking: security issues every SEO should recognise",
    description:
      "Spam injection, cloaked pages and malicious redirects are security incidents that show up first as SEO problems. How to spot them, respond, and prevent the next one.",
    category: "Cybersecurity",
    publishedAt: "2026-12-15",
    tags: ["Cybersecurity", "Technical SEO", "Website Security"],
  },
  {
    slug: "llm-hallucination-for-seo-teams",
    draft: true,
    title: "Why AI writing tools make things up — and what content teams should do about it",
    description:
      "A practical look at LLM hallucination research — why fluent answers can be false, how researchers detect it, and the checks content and SEO teams should build in.",
    category: "Artificial Intelligence",
    publishedAt: "2026-12-15",
    tags: ["AI", "Content Strategy", "E-E-A-T"],
  },
];

const WORDS_PER_MINUTE = 225;

function analyse(slug: string): Pick<Article, "readingMinutes" | "toc"> {
  const file = path.join(process.cwd(), "src/content/blog", `${slug}.mdx`);
  const raw = fs.readFileSync(file, "utf8");
  const prose = raw
    .replace(/^import .*$/gm, "")
    .replace(/^export [\s\S]*?^}$/gm, "")
    .replace(/```[\s\S]*?```/g, " ");
  const words = prose.split(/\s+/).filter(Boolean).length;
  const toc = [...raw.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => {
    const text = m[2].replace(/[*_`]/g, "").trim();
    return { id: slugify(text), text, level: m[1].length as 2 | 3 };
  });
  return { readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)), toc };
}

export const articles: Article[] = registry.map((meta) => ({ ...meta, ...analyse(meta.slug) }));
