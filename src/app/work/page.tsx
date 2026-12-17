import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/work/ProjectCard";
import { WorkGrid } from "@/components/work/WorkGrid";
import { getProjectCategories, getProjects } from "@/lib/content";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work: SEO Case Studies",
  description:
    "SEO case studies by Rajeev Neupane: technical SEO, content strategy, local SEO and analytics projects, documented with the research, approach and verified results.",
  path: "/work",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
];

export default function WorkPage() {
  const projects = getProjects();
  const categories = getProjectCategories();
  const cards = Object.fromEntries(
    projects.map((p, i) => [p.slug, <ProjectCard key={p.slug} project={p} index={i} headingLevel={2} />]),
  );

  return (
    <>
      <PageHero
        eyebrow="Index of work"
        title="Search, made measurable."
        intro="Selected SEO projects, each one documented from the starting problem to the verified outcome."
        crumbs={crumbs}
      />
      <section aria-label="Projects" className="container-site section-end">
        {projects.length > 0 ? (
          <WorkGrid
            projects={projects.map(({ slug, category }) => ({ slug, category }))}
            cards={cards}
            categories={categories}
          />
        ) : (
          <div className="border border-dashed border-line-strong p-8 md:p-12">
            <p className="text-h3 max-w-2xl">Case studies are being prepared for publication.</p>
            <p className="mt-4 max-w-xl text-muted">
              Client work is published only with permission and verified results.
            </p>
            <ButtonLink href="/contact" className="mt-8">
              Ask about recent work
            </ButtonLink>
          </div>
        )}
      </section>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </>
  );
}
