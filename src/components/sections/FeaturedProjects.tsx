import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/work/ProjectCard";
import { WorkSlider } from "@/components/work/WorkSlider";
import { getFeaturedProjects } from "@/lib/content";

export function FeaturedProjects({ index = 5 }: { index?: number }) {
  const projects = getFeaturedProjects();
  return (
    <section id="work" aria-labelledby="work-title" className="section container-site">
      <Reveal>
        <SectionHeader
          index={index}
          eyebrow="Selected work"
          id="work-title"
          title="Case studies in organic growth."
          intro="Real projects, documented honestly: the problem, the research, what was shipped and what it changed."
          aside={projects.length > 0 ? <ButtonLink href="/work" variant="ghost">All work</ButtonLink> : undefined}
        />
      </Reveal>
      {projects.length > 0 ? (
        <div className="mt-16">
          <WorkSlider>
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </WorkSlider>
        </div>
      ) : (
        <div className="mt-16 border border-dashed border-line-strong p-8 md:p-12">
          <p className="text-h3 max-w-2xl">Detailed case studies are being prepared for publication.</p>
          <p className="mt-4 max-w-xl text-muted">
            Client work is only published with permission and verified results. In the meantime, I&apos;m happy to
            walk you through recent projects directly.
          </p>
          <ButtonLink href="/contact" className="mt-8" track="contact_click" trackLabel="work-empty">
            Ask about my work
          </ButtonLink>
        </div>
      )}
    </section>
  );
}
