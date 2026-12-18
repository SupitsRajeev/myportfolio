"use client";

import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

if (typeof window !== "undefined") gsap.registerPlugin(ScrambleTextPlugin);

/** Short mono label that "decodes" into its text once, on scroll into view. */
export function Decode({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(ref.current, {
        duration: 1.1,
        ease: "none",
        scrambleText: { text, chars: "01<>/#$_*", speed: 0.5 },
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  });
  return <span ref={ref}>{text}</span>;
}
