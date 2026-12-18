"use client";

import { Check, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { SearchEntry } from "@/lib/search";

const SUGGESTIONS = ["technical seo", "hacked website", "tools", "contact"];
const MAX_RESULTS = 3;

/** Every typed word must match somewhere; title matches rank highest. */
function search(index: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const keywords = `${entry.keywords} ${entry.path}`.toLowerCase();
      const description = entry.description.toLowerCase();
      let score = 0;
      for (const w of words) {
        const s =
          (title.startsWith(w) ? 2 : 0) +
          (title.includes(w) ? 4 : 0) +
          (keywords.includes(w) ? 2 : 0) +
          (description.includes(w) ? 1 : 0);
        if (!s) return { entry, score: 0 };
        score += s;
      }
      return { entry, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry);
}

/**
 * The hero's search-result card, made usable: type and it searches this
 * site. Empty, it shows Rajeev's own result (server-rendered).
 */
export function HeroSearch({
  index,
  host,
  name,
  title,
}: {
  index: SearchEntry[];
  host: string;
  name: string;
  title: string;
}) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const active = query.trim().length > 0;
  const matches = search(index, query);
  const results = matches.slice(0, MAX_RESULTS);

  return (
    <div data-spot className="spot border border-line bg-surface/80 p-5">
      <form
        role="search"
        aria-label="Search this portfolio"
        onSubmit={(e) => {
          e.preventDefault();
          if (results[0]) router.push(results[0].href);
        }}
        className="flex items-center gap-3 rounded-full border border-line-strong bg-bg px-4 transition-colors focus-within:border-accent"
      >
        <Search aria-hidden className="size-4 shrink-0 text-subtle" />
        <input
          ref={input}
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          maxLength={60}
          aria-label="Search this portfolio"
          placeholder="Search my portfolio"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setQuery("")}
          className="h-11 min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-subtle"
        />
        {active && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
            className="-mr-2 grid size-8 shrink-0 place-items-center rounded-full text-subtle hover:text-fg"
          >
            <X aria-hidden className="size-4" />
          </button>
        )}
      </form>

      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Suggested searches">
        {SUGGESTIONS.map((s) => (
          <li key={s}>
            <button
              type="button"
              aria-pressed={query === s}
              onClick={() => setQuery(query === s ? "" : s)}
              className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-fg aria-pressed:border-accent-fill aria-pressed:bg-accent-fill aria-pressed:text-accent-fill-ink"
            >
              {s}
            </button>
          </li>
        ))}
      </ul>

      <p role="status" className="sr-only">
        {active ? `${matches.length} ${matches.length === 1 ? "result" : "results"}` : ""}
      </p>

      {/* Fixed minimum height so the hero doesn't jump while typing */}
      <div className="mt-5 min-h-67 sm:min-h-52">
        {!active ? (
          <>
            <div className="flex items-center gap-3">
              <span aria-hidden className="grid size-7 place-items-center rounded-full bg-surface-2 font-mono text-[0.625rem]">
                RN
              </span>
              <div className="min-w-0 text-xs leading-tight">
                <p className="text-fg">{name}</p>
                <p className="truncate text-subtle">{host} › about</p>
              </div>
            </div>
            <Link
              href="/about"
              className="mt-3 block font-display text-xl leading-snug tracking-tight text-serp underline-offset-4 hover:underline"
            >
              {title}
            </Link>
            <p className="mt-1.5 text-sm text-muted">
              Technical SEO, content strategy, local SEO and analytics, planned around how people actually search, and measured by
              what it changes.
            </p>
            <ul className="label mt-4 flex flex-wrap gap-x-4 gap-y-2 text-subtle">
              {["Indexed", "Mobile-friendly", "Structured data"].map((c) => (
                <li key={c} className="flex items-center gap-1.5">
                  <Check aria-hidden className="size-3 text-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </>
        ) : results.length ? (
          <ol className="space-y-3">
            {results.map((r, i) => (
              <li key={r.title} className="pop-in" style={{ "--i": i } as React.CSSProperties}>
                <Link href={r.href} className="group/result block">
                  <span className="block truncate text-xs text-subtle">
                    {host} › {r.path}
                  </span>
                  <span className="block truncate font-display text-lg leading-snug tracking-tight text-serp underline-offset-4 group-hover/result:underline">
                    {r.title}
                  </span>
                  <span className="block truncate text-sm text-muted">{r.description}</span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-muted">
            Nothing here for <span className="break-all text-fg">“{query.trim()}”</span>. Try one of the suggestions, or{" "}
            <Link href="/contact" className="text-fg underline decoration-accent underline-offset-4">
              ask me directly
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
