import { Plus } from "lucide-react";
import type { Article } from "@/types/content";

/**
 * Article FAQ: native <details> disclosure (keyboard and screen-reader
 * friendly, no JS). Answers are in the HTML even when collapsed, so
 * crawlers see the same text the FAQPage schema declares.
 */
export function ArticleFaq({ id, faqs }: { id: string; faqs: NonNullable<Article["faqs"]> }) {
  return (
    <section aria-labelledby={`${id}-title`} className="mt-16 scroll-mt-[calc(var(--header-h)+2rem)]" id={id}>
      <h2 id={`${id}-title`} className="text-h3">
        Frequently asked questions
      </h2>
      <div className="mt-6 border-t border-line">
        {faqs.map((f, i) => (
          <details key={f.question} className="group border-b border-line" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-lg tracking-tight text-fg md:text-xl">{f.question}</h3>
              <Plus
                aria-hidden
                className="mt-1 size-5 shrink-0 text-subtle transition-transform duration-200 group-open:rotate-45 group-open:text-accent"
              />
            </summary>
            <p className="pb-6 text-muted">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
