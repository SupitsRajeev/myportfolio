import { Reveal } from "@/components/animations/Reveal";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ToolIcon, toolBrandColor } from "@/components/ui/ToolIcon";
import { getToolGroups } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Tools({ index = 2 }: { index?: number }) {
  const groups = getToolGroups();
  return (
    <Reveal as="section" id="tools" aria-labelledby="tools-title" className="section container-site">
      <SectionHeader index={index} eyebrow="Toolkit" id="tools-title" title="The tools behind the work." />
      <div className="mt-16 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.category} data-reveal data-spot className="spot border-r border-b border-line p-6 md:p-8">
            <h3 className="label text-subtle">{g.category}</h3>
            <ul className="mt-6 space-y-3">
              {g.tools.map((t) => (
                <li key={t.name} className={cn("group/tool flex items-center gap-3 font-display text-xl tracking-tight", t.draft && "text-muted")}>
                  <span
                    style={{ "--brand": toolBrandColor(t.name) ?? "var(--color-fg)" } as React.CSSProperties}
                    className="grid size-8 shrink-0 place-items-center rounded-lg border border-line text-subtle transition-colors duration-300 group-hover/tool:border-(--brand)/40 group-hover/tool:bg-(--brand)/10 group-hover/tool:text-(--brand)"
                  >
                    <ToolIcon name={t.name} />
                  </span>
                  {t.name}
                  <DraftBadge show={!!t.draft} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
