import Image from "next/image";
import type { Project } from "@/types/content";
import { cn } from "@/lib/cn";

/**
 * Project visual. Uses the real thumbnail when supplied; otherwise a
 * typographic cover (never a stock/fake screenshot).
 */
export function ProjectCover({
  project,
  index,
  priority,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
}: {
  project: Project;
  index: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  if (project.thumbnail) {
    return (
      <div className={cn("relative aspect-4/3 overflow-hidden bg-surface", className)}>
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn(
        "relative flex aspect-4/3 flex-col justify-between overflow-hidden border border-line bg-surface p-5 md:p-6",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:2.5rem_2.5rem] opacity-60" />
      <div className="label relative flex justify-between text-subtle">
        <span>{project.industry}</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <p className="relative font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.92] tracking-[-0.04em] text-fg transition-transform duration-700 ease-(--ease-out-expo) group-hover:-translate-y-1">
        {project.title}
      </p>
      <span className="absolute right-0 bottom-0 size-10 origin-bottom-right scale-50 bg-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-100" />
    </div>
  );
}
