import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleFaq } from "@/components/blog/ArticleFaq";
import { ArticleRow } from "@/components/blog/ArticleRow";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { ThemedImage } from "@/components/ui/ThemedImage";
import { site } from "@/data/site";
import { FAQ_ID } from "@/content/blog";
import { getArticle, getArticles, getRelatedArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { articleSchema, breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle ?? article.title,
    socialTitle: article.title,
    description: article.description,
    path: `/blog/${slug}`,
    image: { path: `/blog/${slug}/opengraph-image`, alt: article.title },
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    noindex: article.draft,
  });
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);
  const related = getRelatedArticles(slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Journal", path: "/blog" },
    { name: article.shortTitle ?? article.title, path: `/blog/${slug}` },
  ];

  return (
    <article>
      <PageHero eyebrow={article.category} title={article.title} intro={article.description} crumbs={crumbs}>
        <p className="label mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-subtle">
          <span>By {site.name}</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <span>{article.readingMinutes} min read</span>
          {article.draft && <DraftBadge />}
        </p>
      </PageHero>

      {article.image && (
        <figure className="container-site pb-12 md:pb-16">
          <ThemedImage
            src={article.image.src}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            sizes="(min-width: 1440px) 1376px, calc(100vw - 3rem)"
            priority
            className="h-auto w-full border border-line"
          />
          {article.image.caption && <figcaption className="mt-3 text-sm text-subtle">{article.image.caption}</figcaption>}
        </figure>
      )}

      <div className="container-site grid gap-12 border-t border-line pt-12 pb-24 lg:grid-cols-12">
        {article.toc.length > 0 && (
          <aside className="lg:col-span-3">
            <nav aria-labelledby="toc-title" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p id="toc-title" className="label text-subtle">On this page</p>
              <ol className="mt-4 space-y-2 border-l border-line text-sm">
                {article.toc.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-8" : "pl-4"}>
                    <a href={`#${h.id}`} className="text-muted transition-colors hover:text-fg">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        )}
        <div className="max-w-[68ch] lg:col-span-7 lg:col-start-5">
          <div className="prose-site">
            <Body />
          </div>
          {article.faqs && article.faqs.length > 0 && <ArticleFaq id={FAQ_ID} faqs={article.faqs} />}
        </div>
      </div>

      {/* Author */}
      <section aria-label="About the author" className="container-site">
        <div className="grid gap-6 border-y border-line py-10 md:grid-cols-12">
          <p className="label text-subtle md:col-span-3">Written by</p>
          <div className="md:col-span-7 md:col-start-5">
            <p className="font-display text-2xl tracking-tight">{site.name}</p>
            <p className="mt-2 text-muted">
              {site.role} based in {site.location.city}.{" "}
              <Link href="/about" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                More about me
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section container-site">
          <h2 id="related-title" className="text-h2">Keep reading</h2>
          <div className="mt-10 border-t border-line">
            {related.map((a) => (
              <ArticleRow key={a.slug} article={a} headingLevel={3} />
            ))}
          </div>
        </section>
      )}

      <JsonLd data={graph(breadcrumbSchema(crumbs), articleSchema(article), faqSchema(article))} />
    </article>
  );
}
