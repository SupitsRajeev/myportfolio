import { cn } from "@/lib/cn";

/**
 * Tiny pattern tiles used in place of nav numbers. Each one is an original
 * drawing of a traditional Japanese textile pattern (wagara, public domain),
 * tinted with a classic Japanese colour. Purely decorative.
 */
type Glyph = { name: string; color: string; art: React.ReactNode };

const S = { stroke: "currentColor", strokeWidth: 1, fill: "none", vectorEffect: "non-scaling-stroke" } as const;

const glyphs: Record<string, Glyph> = {
  // 市松 Ichimatsu: checkerboard
  Home: {
    name: "ichimatsu",
    color: "#7b9e87", // 青磁 seiji (celadon)
    art: (
      <g fill="currentColor">
        <rect x="0" y="0" width="4" height="4" />
        <rect x="8" y="0" width="4" height="4" />
        <rect x="4" y="4" width="4" height="4" />
        <rect x="0" y="8" width="4" height="4" />
        <rect x="8" y="8" width="4" height="4" />
      </g>
    ),
  },
  // 鱗 Uroko: scales of triangles
  About: {
    name: "uroko",
    color: "#d9a62e", // 山吹 yamabuki (golden yellow)
    art: (
      <g fill="currentColor">
        <polygon points="0,6 3,0 6,6" />
        <polygon points="6,6 9,0 12,6" />
        <polygon points="-3,12 0,6 3,12" />
        <polygon points="3,12 6,6 9,12" />
        <polygon points="9,12 12,6 15,12" />
      </g>
    ),
  },
  // 麻の葉 Asanoha: hemp-leaf star
  Expertise: {
    name: "asanoha",
    color: "#d97a8c", // 撫子 nadeshiko (pink)
    art: (
      <g {...S}>
        <polygon points="6,0.5 10.8,3.25 10.8,8.75 6,11.5 1.2,8.75 1.2,3.25" />
        <path d="M6 6 6 0.5M6 6 10.8 3.25M6 6 10.8 8.75M6 6 6 11.5M6 6 1.2 8.75M6 6 1.2 3.25" />
      </g>
    ),
  },
  // 亀甲 Kikkō: tortoiseshell hexagon
  Security: {
    name: "kikko",
    color: "#3f8f8a", // 青竹 aotake (green-teal)
    art: (
      <g {...S}>
        <polygon points="6,0.8 10.5,3.4 10.5,8.6 6,11.2 1.5,8.6 1.5,3.4" />
        <polygon points="6,3.6 8.1,4.8 8.1,7.2 6,8.4 3.9,7.2 3.9,4.8" />
      </g>
    ),
  },
  // 青海波 Seigaiha: waves
  Work: {
    name: "seigaiha",
    color: "#4d6fb3", // 瑠璃 ruri (lapis blue)
    art: (
      <g {...S}>
        <path d="M0 12a6 6 0 0 1 12 0M2.5 12a3.5 3.5 0 0 1 7 0M4.8 12a1.2 1.2 0 0 1 2.4 0" />
        <path d="M-6 6a6 6 0 0 1 12 0M6 6a6 6 0 0 1 12 0" />
      </g>
    ),
  },
  // 七宝 Shippō: interlocking circles
  Experience: {
    name: "shippo",
    color: "#8a6bb8", // 藤 fuji (wisteria)
    art: (
      <g {...S}>
        <circle cx="6" cy="6" r="3.6" />
        <circle cx="0" cy="0" r="3.6" />
        <circle cx="12" cy="0" r="3.6" />
        <circle cx="0" cy="12" r="3.6" />
        <circle cx="12" cy="12" r="3.6" />
      </g>
    ),
  },
  // 矢絣 Yagasuri: arrow feathers
  Journal: {
    name: "yagasuri",
    color: "#d9573b", // 朱 shu (vermilion)
    art: (
      <g fill="currentColor">
        <polygon points="0,0 3,2.5 3,6.5 0,4" />
        <polygon points="6,0 3,2.5 3,6.5 6,4" />
        <polygon points="6,6 9,8.5 9,12.5 6,10" />
        <polygon points="12,6 9,8.5 9,12.5 12,10" />
        <polygon points="6,-6 9,-3.5 9,0.5 6,-2" />
        <polygon points="12,-6 9,-3.5 9,0.5 12,-2" />
      </g>
    ),
  },
  // 鹿の子 Kanoko: dappled dots
  Contact: {
    name: "kanoko",
    color: "#c9a06b", // 香色 kōiro (incense)
    art: (
      <g fill="currentColor">
        <circle cx="3" cy="3" r="1.3" />
        <circle cx="9" cy="3" r="1.3" />
        <circle cx="6" cy="6" r="1.3" />
        <circle cx="3" cy="9" r="1.3" />
        <circle cx="9" cy="9" r="1.3" />
      </g>
    ),
  },
};

export function NavGlyph({ label, active, className }: { label: string; active?: boolean; className?: string }) {
  const g = glyphs[label];
  if (!g) return null;
  return (
    <span
      aria-hidden
      data-glyph={g.name}
      style={{ color: g.color }}
      className={cn(
        "relative inline-block size-3 shrink-0 overflow-hidden rounded-[3px] transition-[opacity,transform,box-shadow] duration-300",
        active ? "opacity-100 ring-1 ring-current ring-offset-1 ring-offset-bg" : "opacity-60 group-hover:opacity-100",
        "group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
        className,
      )}
    >
      <svg viewBox="0 0 12 12" className="absolute inset-0 size-full">
        <rect width="12" height="12" fill="currentColor" opacity="0.18" />
        {g.art}
      </svg>
    </span>
  );
}
