import type { Metadata } from "next";
import { ArticleRow } from "@/components/blog/ArticleRow";
import { BlogList } from "@/components/blog/BlogList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getArticles } from "@/lib/content";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Journal: SEO, Cybersecurity & AI Articles",
  description:
    "Articles by Rajeev Neupane on SEO, technical SEO, website security and AI in content: practical notes from where search meets cybersecurity.",
  path: "/blog",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Journal", path: "/blog" },
];

export default function BlogPage() {
  const articles = getArticles();
  const categories = [...new Set(articles.map((a) => a.category))];
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes on search, data and the web."
        intro="Practical writing on SEO, cybersecurity and AI: what I'm learning, testing and applying."
        crumbs={crumbs}
      />
      <section aria-label="Articles" className="container-site section-end">
        {articles.length > 0 ? (
          <BlogList
            categories={categories}
            items={articles.map((a) => ({ slug: a.slug, category: a.category, node: <ArticleRow article={a} /> }))}
          />
        ) : (
          <div className="border border-dashed border-line-strong p-8 md:p-12">
            <p className="text-h3">The first articles are on their way.</p>
            <p className="mt-4 text-muted">Check back soon for notes on SEO, analytics and AI.</p>
          </div>
        )}
      </section>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </>
  );
}
