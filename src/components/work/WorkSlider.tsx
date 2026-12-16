"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Children, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";

/**
 * Horizontal project slider built on native scrolling + CSS scroll-snap:
 * touch swipe and trackpad work natively, mouse users can drag, and there
 * are prev/next buttons, a counter and a progress bar. Keyboard: Tab into
 * the track, then ←/→ move one slide. Slides are server-rendered cards.
 */
export function WorkSlider({ children, label = "Featured projects" }: { children: React.ReactNode; label?: string }) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false, scrollable: false });
  const [dragging, setDragging] = useState(false);
  const reduce = useReducedMotion();

  const step = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 1;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? el.scrollLeft / max : 1;
    if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
    // At the far end every remaining slide is in view: show the last number.
    const atEnd = max > 0 && el.scrollLeft >= max - 2;
    setIndex(atEnd ? slides.length - 1 : Math.min(slides.length - 1, Math.round(el.scrollLeft / step())));
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2, scrollable: max > 2 });
  }, [slides.length, step]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  function go(dir: 1 | -1) {
    track.current?.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  }

  // Mouse drag (touch/pen use native scrolling).
  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { active: true, startX: e.clientX, startScroll: track.current.scrollLeft, moved: false };
  }
  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d.active || !track.current) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      setDragging(true);
      track.current.setPointerCapture(e.pointerId);
    }
    if (d.moved) track.current.scrollLeft = d.startScroll - dx;
  }
  function endDrag(e: React.PointerEvent) {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (track.current?.hasPointerCapture(e.pointerId)) track.current.releasePointerCapture(e.pointerId);
    if (d.moved) {
      setDragging(false);
      // Snap to the nearest slide after a drag.
      const el = track.current!;
      const target = Math.round(el.scrollLeft / step()) * step();
      el.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
    }
  }
  // Swallow the click that ends a drag so cards don't open accidentally.
  function onClickCapture(e: React.MouseEvent) {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  }
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.target !== e.currentTarget) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go(e.key === "ArrowRight" ? 1 : -1);
  }

  const navBtn =
    "inline-flex size-12 items-center justify-center border border-line-strong text-fg transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="relative">
      <div className="mb-8 flex items-center justify-between gap-6">
        <p className="label text-subtle" aria-hidden>
          <span className="text-fg">{pad(index + 1)}</span> / {pad(slides.length)}
        </p>
        {edges.scrollable && (
          <div className="flex gap-2">
            <motion.button type="button" whileTap={{ scale: 0.92 }} onClick={() => go(-1)} disabled={edges.start} className={navBtn} aria-label="Previous project">
              <ArrowLeft aria-hidden className="size-4" />
            </motion.button>
            <motion.button type="button" whileTap={{ scale: 0.92 }} onClick={() => go(1)} disabled={edges.end} className={navBtn} aria-label="Next project">
              <ArrowRight aria-hidden className="size-4" />
            </motion.button>
          </div>
        )}
      </div>

      <div
        ref={track}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${label} — use arrow keys to move between projects`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={cn(
          "flex gap-6 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden",
          dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory md:cursor-grab",
        )}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="w-[86%] shrink-0 snap-start sm:w-[62%] lg:w-[41%]"
          >
            {slide}
          </div>
        ))}
      </div>

      {edges.scrollable && (
        <div aria-hidden className="mt-10 h-px w-full bg-line">
          <div ref={bar} className="h-px origin-left bg-accent transition-transform duration-150 ease-out" style={{ transform: "scaleX(0.08)" }} />
        </div>
      )}
    </div>
  );
}
