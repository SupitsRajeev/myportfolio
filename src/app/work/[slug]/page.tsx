import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DraftBadge, MaybeTbc } from "@/components/ui/DraftBadge";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ProjectCover } from "@/components/work/ProjectCover";
import { ProjectViewTracker } from "@/components/work/ProjectViewTracker";
import { getProject, getProjects, getRelatedProjects } from "@/lib/content";
import { pad } from "@/lib/format";
import { breadcrumbSchema, caseStudySchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import type { CaseStudySection, Metric } from "@/types/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — ${project.category} Case Study`,
    description: project.summary.startsWith("[TBC]")
      ? `${project.category} case study for ${project.client} (${project.industry}) by Rajeev Neupane.`
      : project.summary,
    path: `/work/${project.slug}`,
    type: "article",
    noindex: project.draft,
  });
}

function Section({ n, section, children }: { n: number; section: CaseStudySection; children?: React.ReactNode }) {
  const id = section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <Reveal as="section" aria-labelledby={id} className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:py-16">
      <p className="label text-subtle md:col-span-3" data-reveal>
        <span className="text-accent">{pad(n)}</span> — {section.heading}
      </p>
      <div className="md:col-span-8 md:col-start-5">
        <h2 id={id} className="text-h3" data-reveal>
          {section.heading}
        </h2>
        <div className="prose-site mt-6" data-reveal>
          {section.body.map((p) => (
            <p key={p}>
              <MaybeTbc text={p} />
            </p>
          ))}
          {section.bullets && (
            <ul>
              {section.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
        {children}
      </div>
    </Reveal>
  );
}

function Metrics({ metrics }: { metrics: Metric[] }) {
  const shown = metrics.filter((m) => !m.draft);
  if (!shown.length) return null;
  return (
    <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2" data-reveal>
      {shown.map((m) => (
        <div key={m.label} className="bg-bg p-6">
          <dt className="text-sm text-muted">{m.label}</dt>
          <dd className="mt-2 font-display text-5xl tracking-tight text-accent">{m.value}</dd>
          {m.source && <dd className="label mt-3 text-subtle">Source: {m.source}</dd>}
        </div>
      ))}
    </dl>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = getProjects().findIndex((p) => p.slug === slug);
  const related = getRelatedProjects(slug);
  const cs = project.caseStudy;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: project.title, path: `/work/${project.slug}` },
  ];

  const facts: [string, string | undefined][] = [
    ["Client", project.client],
    ["Industry", project.industry],
    ["Discipline", project.category],
    ["Role", project.role],
    ["Year", project.year],
  ];

  return (
    <article>
      <ProjectViewTracker slug={project.slug} />
      <PageHero
        eyebrow={`Case study · ${project.category}`}
        title={project.title}
        intro={<MaybeTbc text={project.summary} />}
        crumbs={crumbs}
      >
        {project.draft && <DraftBadge className="mt-6" />}
      </PageHero>

      <div className="container-site">
        <ImageReveal>
          <ProjectCover project={project} index={index} priority sizes="100vw" className="aspect-video md:aspect-[21/9]" />
        </ImageReveal>

        {/* Client & industry context */}
        <dl className="grid grid-cols-2 gap-6 border-b border-line py-10 md:grid-cols-6">
          {facts
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k}>
                <dt className="label text-subtle">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          <div className="col-span-2 md:col-span-1">
            <dt className="label text-subtle">Services</dt>
            <dd className="mt-1">{project.services.join(", ")}</dd>
          </div>
        </dl>

        <Section n={1} section={cs.overview} />
        <Section n={2} section={cs.objectives} />
        <Section n={3} section={cs.challenges} />
        <Section n={4} section={cs.research} />
        <Section n={5} section={cs.approach} />
        <Section n={6} section={cs.implementation} />
        <Section n={7} section={cs.results}>
          {cs.results.metrics && <Metrics metrics={cs.results.metrics} />}
        </Section>

        {project.gallery && project.gallery.length > 0 && (
          <section aria-label="Project gallery" className="grid gap-6 border-t border-line py-12 md:grid-cols-2">
            {project.gallery.map((img) => (
              <figure key={img.src} className="first:md:col-span-2">
                <ImageReveal className="overflow-hidden border border-line">
                  <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
                </ImageReveal>
                {img.caption && <figcaption className="label mt-3 text-subtle">{img.caption}</figcaption>}
              </figure>
            ))}
          </section>
        )}

        <Section n={8} section={cs.learnings} />

        {project.externalUrl && (
          <div className="border-t border-line py-10">
            <ButtonLink href={project.externalUrl} external variant="ghost">
              Visit {project.client}
            </ButtonLink>
          </div>
        )}
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section container-site">
          <div className="flex items-end justify-between gap-6 border-t border-line pt-6">
            <h2 id="related-title" className="text-h2">More work</h2>
            <ButtonLink href="/work" variant="text">All projects</ButtonLink>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} index={getProjects().indexOf(p)} />
            ))}
          </div>
        </section>
      )}

      <JsonLd data={graph(breadcrumbSchema(crumbs), caseStudySchema(project))} />
    </article>
  );
}
