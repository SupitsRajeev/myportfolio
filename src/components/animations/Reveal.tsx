"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll reveal for a section. Animates every descendant marked
 * `data-reveal` (or the wrapper itself if none) as it enters the viewport.
 * Content is fully visible without JS and with reduced motion: GSAP only
 * applies the "from" state when animation is allowed.
 */
export function Reveal({
  children,
  className,
  y = 32,
  stagger = 0.08,
  as: Tag = "div",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
  as?: "div" | "section" | "article" | "ul" | "ol";
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = ref.current!;
        const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");
        const items = targets.length ? Array.from(targets) : [root];
        gsap.set(items, { autoAlpha: 0, y });
        // Batch so items revealing together stagger, independent of DOM depth.
        const triggers = ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "expo.out",
              stagger,
              overwrite: true,
            }),
        });
        return () => triggers.forEach((t) => t.kill());
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className} {...rest}>
      {children}
    </Tag>
  );
}
