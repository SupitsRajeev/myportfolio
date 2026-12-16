"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Clip-path wipe for project visuals as they enter the viewport. */
export function ImageReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const inner = ref.current!.firstElementChild as HTMLElement;
        gsap.fromTo(
          ref.current,
          { clipPath: "inset(18% 6% 0% 6%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          inner,
          { scale: 1.12 },
          { scale: 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } },
        );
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
