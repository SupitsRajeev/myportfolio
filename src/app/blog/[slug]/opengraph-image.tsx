import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { getArticle, getArticles } from "@/lib/content";

/** Per-article share card: category, headline and byline in the site's "Indexed" style. */
export const alt = "Article by Rajeev Neupane";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export default async function ArticleOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  const title = article?.title ?? site.name;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101010",
          color: "#f5f5f5",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a0a0a0", letterSpacing: 2 }}>
          <span>JOURNAL / {(article?.category ?? "Article").toUpperCase()}</span>
          {article && <span>{article.readingMinutes} MIN READ</span>}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 60 : 72, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#a0a0a0" }}>
            {site.name}
            <span style={{ color: "#b7ff5a" }}>.</span>
          </div>
          <div style={{ display: "flex", height: 8, width: 120, background: "#b7ff5a" }} />
        </div>
      </div>
    ),
    size,
  );
}
