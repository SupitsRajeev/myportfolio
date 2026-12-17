import { Reveal } from "@/components/animations/Reveal";
import { ArticleRow } from "@/components/blog/ArticleRow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getArticles } from "@/lib/content";

/** Latest journal articles on the homepage: passes link equity from "/" to each post. */
export function LatestArticles({ index, limit = 3 }: { index?: number; limit?: number }) {
  const articles = getArticles().slice(0, limit);
  if (articles.length === 0) return null;

  return (
    <section id="journal" aria-labelledby="journal-title" className="section container-site">
      <Reveal>
        <SectionHeader
          index={index}
          eyebrow="Journal"
          id="journal-title"
          title={
            <>
              Notes on search, security and AI<span className="text-accent">.</span>
            </>
          }
          intro="Practical writing from where SEO meets cybersecurity and AI."
          aside={
            <ButtonLink href="/blog" variant="ghost">
              All articles
            </ButtonLink>
          }
        />
      </Reveal>
      <div className="mt-16 border-t border-line">
        {articles.map((a) => (
          <ArticleRow key={a.slug} article={a} headingLevel={3} />
        ))}
      </div>
    </section>
  );
}
