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
    slug: "hacked-website-seo",
    title: "When a hacked website stops ranking: the security issues every SEO should recognise",
    seoTitle: "Hacked Website SEO: Signs, Fixes & Prevention",
    shortTitle: "Hacked website SEO",
    description:
      "A hacked website often shows up first as an SEO problem. Learn the warning signs in Search Console, how to clean up, and how to stop it happening again.",
    category: "Cybersecurity",
    publishedAt: "2026-12-17",
    tags: ["Cybersecurity", "Technical SEO", "Website Security", "Google Search Console"],
    image: {
      src: "/images/blog/hacked-website-seo/hacked-website-spam-pages-in-search.webp",
      alt: "Illustration of a site: search for a hacked website, where injected spam pages for cheap designer bags, replica watches and pills appear between the site's real pages, next to a Search Console chart showing a sudden spike in indexed pages.",
      width: 1600,
      height: 900,
      caption: "Illustration: injected spam pages show up in search while the homepage looks normal.",
    },
    faqs: [
      {
        question: "How do I know if my website has been hacked?",
        answer:
          "Look for a sudden jump in indexed pages, unfamiliar URLs or foreign-language titles in a site: search, queries you never targeted in Search Console, a Security issues notice, or a browser warning screen. Many hacks are invisible on the homepage, so check search data, not just the site itself.",
      },
      {
        question: "Can a hacked website lose its Google rankings?",
        answer:
          "Yes. Spam pages, cloaking and sneaky redirects break Google's spam policies, and sites flagged by Safe Browsing show visitors a full-page warning. Rankings, traffic and trust can all drop until the site is cleaned and reviewed.",
      },
      {
        question: "What is the Japanese keyword hack?",
        answer:
          "It is a spam injection attack that creates thousands of auto-generated pages, often in Japanese, selling counterfeit goods on your domain. The pages usually are not linked from your navigation, so owners tend to discover them through Search Console or a site: search.",
      },
      {
        question: "How long does it take to recover rankings after a hack?",
        answer:
          "There is no fixed timeline. Recovery starts once the site is fully cleaned, the entry point is closed, spam URLs return 404 or 410, and Google has reviewed the site through the Security issues report. Closing the original hole matters most, because re-infection restarts the process.",
      },
      {
        question: "Should I remove hacked spam pages with a 404 or a 410?",
        answer:
          "Either works. Both tell search engines the page is gone. A 410 states the removal is permanent, which can make the intent clearer. Never redirect spam URLs to real pages.",
      },
    ],
  },
  {
    slug: "ai-hallucination-seo-content",
    title: "Why AI writing tools make things up, and what content teams should do about it",
    seoTitle: "AI Hallucination: Fact-Checking SEO Content",
    shortTitle: "AI hallucination",
    description:
      "Why AI writing tools state false facts with confidence, what research says about detecting it, and a fact-check checklist for SEO and content teams.",
    category: "Artificial Intelligence",
    publishedAt: "2026-12-17",
    tags: ["AI", "Content Strategy", "E-E-A-T", "AI Hallucination"],
    image: {
      src: "/images/blog/ai-hallucination-seo-content/ai-draft-with-unverified-claim.webp",
      alt: "Illustration of fact-checking an AI-written trekking agency page: two sentences are marked as well documented, an invented founding year and customer count is flagged as having no source, and a permit price is flagged to verify before publishing.",
      width: 1600,
      height: 900,
      caption: "Fictional example: every sentence sounds equally confident. Only checking tells them apart.",
    },
    faqs: [
      {
        question: "What is AI hallucination?",
        answer:
          "AI hallucination is output from a language model that reads fluently and sounds believable but is false, unsupported, or contradicts the source material it was given.",
      },
      {
        question: "Why do AI writing tools make things up?",
        answer:
          "Language models are trained to predict plausible text, not to check facts. Research shows that even a well-calibrated model will hallucinate some facts, especially rare, long-tail ones such as local details, niche products, prices, dates and names.",
      },
      {
        question: "Does AI-generated content hurt SEO?",
        answer:
          "Using AI is not the problem. Publishing content that is inaccurate or unhelpful is. Google's guidance focuses on helpful, reliable, people-first content, and a single invented statistic undermines the trust that content depends on.",
      },
      {
        question: "How can content teams check AI content for hallucinations?",
        answer:
          "Verify every number, date, price and quote against a primary source, treat local and niche facts as high-risk, re-read the source behind any summary, confirm that citations exist and say what is claimed, and regenerate uncertain answers to see whether they stay consistent.",
      },
      {
        question: "Do bigger AI models hallucinate less?",
        answer:
          "Not reliably. On the TruthfulQA benchmark, larger models were sometimes less truthful, because they were better at repeating common misconceptions. Model size does not replace human fact-checking.",
      },
    ],
  },
];

const WORDS_PER_MINUTE = 225;

function analyse(slug: string): Pick<Article, "readingMinutes" | "toc"> {
  const file = path.join(process.cwd(), "src/content/blog", `${slug}.mdx`);
  const raw = fs.readFileSync(file, "utf8");
  const prose = raw
    .replace(/^import .*$/gm, "")
    .replace(/^export [\s\S]*?^}$/gm, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<Figure[\s\S]*?\/>/g, " ");
  const words = prose.split(/\s+/).filter(Boolean).length;
  const toc = [...raw.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => {
    const text = m[2].replace(/[*_`]/g, "").trim();
    return { id: slugify(text), text, level: m[1].length as 2 | 3 };
  });
  return { readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)), toc };
}

/** Anchor id of the FAQ section rendered by the article page. */
export const FAQ_ID = "faq";

export const articles: Article[] = registry.map((meta) => {
  const { readingMinutes, toc } = analyse(meta.slug);
  return {
    ...meta,
    readingMinutes,
    toc: meta.faqs?.length ? [...toc, { id: FAQ_ID, text: "FAQs", level: 2 as const }] : toc,
  };
});
