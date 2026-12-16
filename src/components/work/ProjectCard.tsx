import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { DraftBadge, MaybeTbc } from "@/components/ui/DraftBadge";
import type { Project } from "@/types/content";
import { ProjectCover } from "./ProjectCover";

export function ProjectCard({ project, index, headingLevel = 3 }: { project: Project; index: number; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex flex-col">
      <ImageReveal>
        <ProjectCover project={project} index={index} />
      </ImageReveal>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-subtle">
            <span>{project.category}</span>
            <span aria-hidden>·</span>
            <span>{project.industry}</span>
            {project.year && (
              <>
                <span aria-hidden>·</span>
                <span>{project.year}</span>
              </>
            )}
          </p>
          <H className="mt-2 text-h3">
            {/* Stretched link: whole card is clickable, one link in the a11y tree */}
            <Link
              href={`/work/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
            >
              {project.title}
              <span className="sr-only"> — read case study</span>
            </Link>
          </H>
        </div>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-5 shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>
      <p className="mt-3 text-muted">
        <MaybeTbc text={project.summary} />
      </p>
      {project.outcome && !project.outcome.draft && (
        <p className="mt-4 flex items-baseline gap-3 border-t border-line pt-4">
          <span className="font-display text-2xl text-accent">{project.outcome.value}</span>
          <span className="text-sm text-muted">{project.outcome.label}</span>
        </p>
      )}
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services">
        {project.services.map((s) => (
          <li key={s} className="label border border-line px-2 py-1 text-subtle">
            {s}
          </li>
        ))}
        {project.draft && (
          <li>
            <DraftBadge />
          </li>
        )}
      </ul>
    </article>
  );
}
