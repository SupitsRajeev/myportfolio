"use client";

import { SplitText } from "gsap/SplitText";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

const RADIUS = 190; // px around the cursor

/**
 * Hero name: letters near the cursor lift and take the accent colour.
 * The text is only split on the first mouse move over it, so page load,
 * LCP and touch devices are unaffected.
 */
export function NameWave({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const heading = root.closest("h1");
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
      let split: SplitText | undefined;
      let chars: { el: HTMLElement; move: (heat: number) => void }[] = [];

      const start = () => {
        // Keep the heading one readable phrase once its letters are separate.
        heading?.setAttribute("aria-label", heading.innerText.replace(/\s+/g, " ").trim());
        split = SplitText.create(root.querySelectorAll("[data-hero-line] > span"), {
          type: "chars",
          charsClass: "name-char",
          tag: "span",
          aria: "none",
        });
        chars = (split.chars as HTMLElement[]).map((el) => {
          const state = { heat: 0 };
          const tween = gsap.quickTo(state, "heat", {
            duration: 0.45,
            ease: "power3.out",
            onUpdate: () => {
              el.style.transform = `translateY(${-0.07 * state.heat}em)`;
              el.style.setProperty("--heat", String(state.heat));
            },
          });
          return { el, move: (heat) => void tween(heat) };
        });
      };

      const onMove = (e: PointerEvent) => {
        if (!split) start();
        for (const { el, move } of chars) {
          const box = el.getBoundingClientRect();
          const distance = Math.hypot(e.clientX - (box.left + box.width / 2), e.clientY - (box.top + box.height / 2));
          move(Math.max(0, 1 - distance / RADIUS));
        }
      };
      const onLeave = () => chars.forEach(({ move }) => move(0));

      root.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave);
      return () => {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        split?.revert();
        heading?.removeAttribute("aria-label");
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <span ref={ref} className="block w-fit">
      {children}
    </span>
  );
}
