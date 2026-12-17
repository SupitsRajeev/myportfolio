import { Flame, Flower2, Hand, House, Origami, Scroll, Volleyball, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Tiny anime-flavoured motif icons used in place of nav numbers: generic
 * objects (a volleyball, a flame, a kunai…), not characters. Lucide icons (ISC)
 * plus one original drawing (the kunai). Purely decorative.
 */
function Kunai({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* blade */}
      <path d="M20.5 3.5 12 8.5l3.5 3.5z" fill="currentColor" fillOpacity="0.35" />
      {/* guard */}
      <path d="m10.5 10-1.5 1.5M12.5 12 11 13.5" />
      {/* wrapped grip */}
      <path d="m11.5 12.5-5 5" />
      <path d="m9.6 13.4 1 1M8.1 14.9l1 1" />
      {/* ring pommel */}
      <circle cx="4.75" cy="19.25" r="2" />
    </svg>
  );
}

type Glyph = { Icon: LucideIcon | typeof Kunai; color: string; light: string };

const glyphs: Record<string, Glyph> = {
  Home: { Icon: House, color: "#9bb0a0", light: "#4f6b57" },
  About: { Icon: Volleyball, color: "#f2a93b", light: "#b86e00" }, // a volleyball mid-rally
  Expertise: { Icon: Flame, color: "#5b8cff", light: "#2f5fe0" }, // a blue flame
  Security: { Icon: Kunai, color: "#b9c2cc", light: "#56616b" }, // a kunai
  Work: { Icon: Hand, color: "#e8735a", light: "#c4472c" }, // a raised hand sign
  Experience: { Icon: Flower2, color: "#f08fb0", light: "#c03a72" }, // a blossom
  Journal: { Icon: Scroll, color: "#d9b26f", light: "#946512" }, // a scroll
  Contact: { Icon: Origami, color: "#c6f04f", light: "#4d8a00" }, // a paper crane
};

export function NavGlyph({ label, active, className }: { label: string; active?: boolean; className?: string }) {
  const g = glyphs[label];
  if (!g) return null;
  const { Icon } = g;
  return (
    <span
      aria-hidden
      style={{ "--glyph": g.color, "--glyph-light": g.light } as React.CSSProperties}
      className={cn(
        "text-(--glyph) in-data-[theme=light]:text-(--glyph-light)",
        "relative grid size-4 shrink-0 place-items-center rounded-[4px] transition-[opacity,transform,box-shadow] duration-300",
        "before:absolute before:inset-0 before:rounded-[inherit] before:bg-current before:opacity-15",
        active ? "opacity-100 ring-1 ring-current ring-offset-1 ring-offset-bg" : "opacity-70 group-hover:opacity-100",
        "group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none",
        className,
      )}
    >
      <Icon strokeWidth={2.25} className="relative size-[11px]" />
    </span>
  );
}
