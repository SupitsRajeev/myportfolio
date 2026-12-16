"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Vertical progress line that fills as the timeline scrolls through the
 * viewport, and lights each marker `[data-node]` as it is reached.
 */
export function TimelineProgress({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        // Colour comes from CSS (theme-aware) via data-reached; GSAP only scales.
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
          gsap.fromTo(
            node,
            { scale: 0.6 },
            {
              scale: 1,
              duration: 0.4,
              scrollTrigger: {
                trigger: node,
                start: "top 62%",
                toggleActions: "play none none reverse",
                onToggle: (self) => {
                  node.dataset.reached = String(self.isActive || self.progress > 0);
                },
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
