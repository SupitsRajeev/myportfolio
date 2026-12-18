"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";
import { ScrollTrigger } from "@/lib/gsap";
import type { Service } from "@/types/content";

/** Service rows that open and close independently. Closed text stays in the HTML. */
export function ExpertiseList({ services }: { services: Service[] }) {
  const [open, setOpen] = useState<string[]>(services.slice(0, 1).map((s) => s.id));
  const toggle = (id: string) => setOpen((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <Reveal as="ol" className="md:col-span-8">
      {services.map((s, i) => {
        const isOpen = open.includes(s.id);
        return (
          <li key={s.id} data-reveal data-spot className="spot border-b border-line">
            <h3 className="text-h3">
              <button
                type="button"
                id={`${s.id}-button`}
                aria-expanded={isOpen}
                aria-controls={`${s.id}-panel`}
                onClick={() => toggle(s.id)}
                className="group flex w-full items-center gap-4 py-6 text-left sm:gap-0 md:py-7"
              >
                <span
                  aria-hidden
                  className={cn(
                    "shrink-0 font-mono text-xs transition-colors group-hover:text-accent sm:w-16",
                    isOpen ? "text-accent" : "text-subtle",
                  )}
                >
                  {pad(i + 1)}
                </span>
                <span className="flex-1 transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-2">
                  {s.title}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mr-1 grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-(--ease-out-expo)",
                    isOpen
                      ? "rotate-45 border-accent-fill bg-accent-fill text-accent-fill-ink"
                      : "border-line-strong text-muted group-hover:border-accent group-hover:text-accent",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={`${s.id}-panel`}
              role="region"
              aria-labelledby={`${s.id}-button`}
              inert={!isOpen}
              data-open={isOpen}
              className="fold"
              onTransitionEnd={(e) => {
                // Page height changed: re-measure scroll animations further down.
                if (e.target === e.currentTarget) ScrollTrigger.refresh();
              }}
            >
              <div className="overflow-hidden">
                <div className="pb-8 sm:pl-16">
                  <p className="max-w-xl text-muted">{s.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${s.title} deliverables`}>
                    {s.deliverables.map((d) => (
                      <li key={d} className="label border border-line px-2 py-1 text-subtle">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </Reveal>
  );
}
