"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/types/content";
import { cn } from "@/lib/cn";

/**
 * Accessible, URL-synced project filter. Cards are rendered on the server
 * and passed in as nodes, so only the filter logic ships as client JS.
 */
export function WorkGrid({
  projects,
  cards,
  categories,
}: {
  projects: Pick<Project, "slug" | "category">[];
  cards: Record<string, React.ReactNode>;
  categories: string[];
}) {
  const [filter, setFilter] = useState<string>("All");
  const reduce = useReducedMotion();

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync from URL once on mount
    if (c && categories.includes(c)) setFilter(c);
  }, [categories]);

  function select(c: string) {
    setFilter(c);
    const url = new URL(window.location.href);
    if (c === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", c);
    window.history.replaceState(null, "", url);
  }

  const shown = useMemo(
    () => projects.filter((p) => filter === "All" || p.category === filter),
    [projects, filter],
  );

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {["All", ...categories].map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          const on = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => select(c)}
              className={cn(
                "label relative isolate inline-flex min-h-10 items-center gap-2 border px-3 transition-colors",
                on ? "border-accent-fill text-accent-fill-ink" : "border-line text-muted hover:border-fg hover:text-fg",
              )}
            >
              {on && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 bg-accent-fill"
                  transition={{ duration: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              {c}
              <span className={on ? "text-accent-fill-ink/70" : "text-subtle"}>{count}</span>
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        {filter !== "All" ? ` in ${filter}` : ""}
      </p>

      <LayoutGroup>
        <motion.ul layout={!reduce} className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                {cards[p.slug]}
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </div>
  );
}
