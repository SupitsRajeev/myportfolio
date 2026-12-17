import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { ThemedImage } from "@/components/ui/ThemedImage";
import { slugify, textOf } from "@/lib/slugify";

function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} {...props} />;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

/**
 * In-article image: <figure> + <figcaption>, explicit width/height (no layout
 * shift), responsive `sizes`, lazy-loaded, served as AVIF/WebP by next/image, with a light-theme variant.
 */
function Figure({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption?: string }) {
  return (
    <figure className="my-10">
      <ThemedImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 680px, 100vw"
        className="h-auto w-full border border-line"
      />
      {caption && <figcaption className="mt-3 text-sm text-subtle">{caption}</figcaption>}
    </figure>
  );
}

const components: MDXComponents = {
  Figure,
  h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  h3: ({ children }) => <h3 id={slugify(textOf(children))}>{children}</h3>,
  a: Anchor,
  table: (props) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
