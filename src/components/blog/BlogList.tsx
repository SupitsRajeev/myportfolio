"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/** Category filter for the journal; rows are server-rendered and passed in. */
export function BlogList({
  items,
  categories,
}: {
  items: { slug: string; category: string; node: React.ReactNode }[];
  categories: string[];
}) {
  const [filter, setFilter] = useState("All");
  const shown = items.filter((i) => filter === "All" || i.category === filter);
  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter articles by category" className="mb-6 flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                "label min-h-10 border px-3 transition-colors",
                filter === c ? "border-accent-fill bg-accent-fill text-accent-fill-ink" : "border-line text-muted hover:border-fg hover:text-fg",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <p role="status" aria-live="polite" className="sr-only">
        Showing {shown.length} articles
      </p>
      <div className="border-t border-line">
        {shown.map((i) => (
          <div key={i.slug}>{i.node}</div>
        ))}
      </div>
    </>
  );
}
