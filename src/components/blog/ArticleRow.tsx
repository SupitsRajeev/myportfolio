import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { ThemedImage } from "@/components/ui/ThemedImage";
import { formatDate } from "@/lib/format";
import type { Article } from "@/types/content";

/** Editorial list row: date · category · title · description · reading time. */
export function ArticleRow({ article, headingLevel = 2 }: { article: Article; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative grid gap-6 border-b border-line py-10 md:grid-cols-12">
      <div className="label flex flex-wrap gap-x-3 gap-y-1 text-subtle md:col-span-3 md:flex-col">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        <span>{article.category}</span>
        <span>{article.readingMinutes} min read</span>
        {article.draft && <DraftBadge className="w-fit" />}
      </div>
      <div className="md:col-span-7">
        <H className="text-h3 transition-colors group-hover:text-accent">
          <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </H>
        <p className="mt-3 max-w-2xl text-muted">{article.description}</p>
      </div>
      <div className="hidden justify-end md:col-span-2 md:flex">
        {article.image ? (
          <ThemedImage src={article.image.src} alt="" width={192} height={108} sizes="192px" className="h-auto w-full max-w-48 self-start border border-line" />
        ) : (
          <ArrowUpRight aria-hidden className="size-6 text-subtle transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
        )}
      </div>
    </article>
  );
}
