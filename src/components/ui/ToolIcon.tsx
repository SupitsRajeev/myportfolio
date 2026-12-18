import { Bug, MonitorCog, Network, Ticket, Wrench, type LucideIcon } from "lucide-react";
import {
  siBurpsuite,
  siCss,
  siGit,
  siGoogle,
  siGoogleanalytics,
  siGooglesearchconsole,
  siGsap,
  siHtml5,
  siKalilinux,
  siMetasploit,
  siNetlify,
  siNextdotjs,
  siNotion,
  siPagespeedinsights,
  siPython,
  siReact,
  siSemrush,
  siTailwindcss,
  siTypescript,
  siWireshark,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/cn";

/**
 * Small monochrome icon for a tool, drawn in the current text colour so it
 * follows dark/light theme. Brand marks come from Simple Icons (CC0 SVG data);
 * tools without one get a matching Lucide line icon. Unknown tools render nothing.
 */
const brand: Record<string, SimpleIcon> = {
  "Google Analytics 4": siGoogleanalytics,
  "Google Search Console": siGooglesearchconsole,
  Semrush: siSemrush,
  "PageSpeed Insights": siPagespeedinsights,
  "HTML & CSS": siHtml5,
  CSS: siCss,
  WordPress: siWordpress,
  Python: siPython,
  "Kali Linux": siKalilinux,
  Wireshark: siWireshark,
  "Burp Suite": siBurpsuite,
  Metasploit: siMetasploit,
  "Google Workspace": siGoogle,
  Notion: siNotion,
  "Next.js": siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  "Tailwind CSS": siTailwindcss,
  GSAP: siGsap,
  "Git & GitHub": siGit,
  Netlify: siNetlify,
};

/** Real marks not in Simple Icons: single-colour alpha masks taken from each brand's own site. */
const mask: Record<string, { src: string; hex: string }> = {
  Ahrefs: { src: "/images/tools/ahrefs.png", hex: "FF8800" }, // orange "a" from ahrefs.com
  Nmap: { src: "/images/tools/nmap.png", hex: "4FA3D1" }, // eye blue from nmap.org logo
};

/**
 * Brand colour shown on hover, or undefined when the brand has none or its
 * colour is too dark to read on the dark theme (e.g. Notion's black); callers
 * then fall back to the foreground colour.
 */
export function toolBrandColor(name: string): string | undefined {
  const hex = brand[name]?.hex ?? mask[name]?.hex;
  if (!hex) return undefined;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.12 ? undefined : `#${hex}`;
}

const generic: Record<string, LucideIcon> = {
  "Screaming Frog": Bug, // site crawler ("SEO Spider"); real logo TBC (site blocks automated fetches)
  "Windows & macOS troubleshooting": Wrench,
  "Networking basics": Network,
  "Ticketing / helpdesk tools": Ticket,
};

export function ToolIcon({ name, className }: { name: string; className?: string }) {
  const si = brand[name];
  if (si) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={cn("size-4 shrink-0", className)}>
        <path d={si.path} />
      </svg>
    );
  }
  const m = mask[name]?.src;
  if (m) {
    return (
      <span
        aria-hidden
        className={cn("size-4 shrink-0 bg-current", className)}
        style={{ mask: `url(${m}) center / contain no-repeat`, WebkitMask: `url(${m}) center / contain no-repeat` }}
      />
    );
  }
  const Icon = generic[name] ?? MonitorCog;
  return <Icon aria-hidden strokeWidth={1.75} className={cn("size-4 shrink-0", className)} />;
}
