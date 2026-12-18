"use client";

import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

/**
 * Lights up each word of its paragraphs (`p`) as they scroll through the
 * viewport. Unlit words keep the normal muted colour, so text is always
 * readable. Colours come from CSS (.lit-word), so they follow the theme.
 */
export function ReadingLight({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(gsap.utils.toArray<HTMLElement>("p", ref.current), {
          type: "words",
          wordsClass: "lit-word",
          tag: "span",
          aria: "none", // whole words in reading order; aria-label is not allowed on <p>
        });
        gsap.fromTo(
          split.words,
          { "--lit": 0 },
          {
            "--lit": 1,
            ease: "none",
            stagger: 0.3,
            scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 55%", scrub: 0.4 },
          },
        );
        return () => split.revert();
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
