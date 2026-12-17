import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "text";

interface Props {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: "arrow" | "download" | "none";
  external?: boolean;
  download?: boolean;
  className?: string;
  /** Analytics event name, picked up by the global click listener. */
  track?: string;
  trackLabel?: string;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-accent-fill text-accent-fill-ink hover:bg-fg hover:text-bg border border-accent-fill hover:border-fg",
  ghost: "border border-line-strong text-fg hover:border-fg",
  text: "text-fg underline decoration-line-strong underline-offset-[6px] hover:decoration-accent px-0!",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon = "arrow",
  external,
  download,
  className,
  track,
  trackLabel,
}: Props) {
  const cls = cn(
    "group inline-flex min-h-12 items-center gap-3 px-5 text-sm font-medium tracking-tight transition-colors duration-300",
    styles[variant],
    className,
  );
  const Icon = icon === "download" ? Download : icon === "arrow" ? ArrowUpRight : null;
  const inner = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          aria-hidden
          className={cn(
            "size-4 transition-transform duration-300 ease-out",
            icon === "arrow" && "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            icon === "download" && "group-hover:translate-y-0.5",
          )}
        />
      )}
    </>
  );
  const data = track ? { "data-track": track, "data-track-label": trackLabel } : {};

  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
        {...data}
      >
        {inner}
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...data}>
      {inner}
    </Link>
  );
}
