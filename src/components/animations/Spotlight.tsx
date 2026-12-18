"use client";

import { useEffect } from "react";

/**
 * One listener for every `.spot[data-spot]` card: passes the pointer
 * position to CSS, which draws a soft glow there (see globals.css).
 */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>("[data-spot]");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - box.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
