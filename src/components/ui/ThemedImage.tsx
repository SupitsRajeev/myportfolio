import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

/** Journal diagrams ship as a pair: name.webp (dark) and name-light.webp. */
export function lightVariant(src: string) {
  return src.startsWith("/images/blog/") ? src.replace(/\.webp$/, "-light.webp") : null;
}

/**
 * Renders the dark and light versions of an image; CSS shows the one that
 * matches the active theme (see .theme-dark-only / .theme-light-only in
 * globals.css). Both are lazy, so the hidden one is never downloaded;
 * a preload would fetch the wrong theme's file, so for pairs `priority`
 * becomes fetchPriority="high" on both instead.
 */
export function ThemedImage({ src, alt, className, priority, ...props }: ImageProps & { src: string }) {
  const light = lightVariant(src);
  if (!light) return <Image src={src} alt={alt} className={className} priority={priority} {...props} />;
  return (
    <>
      <Image src={src} alt={alt} className={cn("theme-dark-only", className)} loading="lazy" fetchPriority={priority ? "high" : undefined} {...props} />
      <Image src={light} alt={alt} className={cn("theme-light-only", className)} loading="lazy" fetchPriority={priority ? "high" : undefined} {...props} />
    </>
  );
}
