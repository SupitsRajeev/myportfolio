import { SHOW_DRAFTS } from "@/lib/drafts";
import { cn } from "@/lib/cn";

/** Visible only when drafts are shown — flags unverified placeholder content. */
export function DraftBadge({ show = true, className }: { show?: boolean; className?: string }) {
  if (!SHOW_DRAFTS || !show) return null;
  return (
    <span
      className={cn(
        "label inline-flex items-center gap-1.5 border border-draft/50 px-1.5 py-0.5 text-[0.625rem] text-draft",
        className,
      )}
      title="Placeholder — hidden in production until verified"
    >
      <span aria-hidden className="size-1.5 bg-draft" />
      Draft · TBC
    </span>
  );
}

/** Renders text; "[TBC] …" strings get a dashed draft style. */
export function MaybeTbc({ text, className }: { text: string; className?: string }) {
  const tbc = text.startsWith("[TBC]");
  return (
    <span className={cn(className, tbc && "text-draft/90 decoration-draft/40 decoration-dashed underline underline-offset-4")}>
      {text}
    </span>
  );
}
