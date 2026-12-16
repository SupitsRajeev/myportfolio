"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Infinite horizontal marquee. The track is rendered twice and moved by a
 * per-frame ticker, wrapped at exactly one copy's width so the loop is seamless.
 *
 * Interactive behaviour (motion-OK only). By default it just cruises at
 * `speed` px/s and eases to a stop while hovered. Speed only changes when the
 * visitor takes hold of it:
 * - drag / swipe to scrub it, release to fling with momentum that decays back
 *   to cruising speed. A drag never counts as a click on an item;
 * - a sideways trackpad swipe (horizontal wheel) over it scrubs it too.
 *   Vertical wheel is left alone so the page still scrolls normally.
 * Static (wrapping) list under reduced motion.
 */
export function Marquee({
  items,
  className,
  speed = 40, // px per second
}: {
  items: React.ReactNode[];
  className?: string;
  speed?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  // Short lists are repeated so one copy is always wider than the viewport
  // (otherwise the loop shows a gap). Repeats are hidden from assistive tech
  // and from the static, reduced-motion layout.
  const repeats = Math.max(1, Math.ceil(8 / Math.max(items.length, 1)));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current!;
        const track = el.querySelector<HTMLElement>("[data-track]")!;
        const copy = track.querySelector<HTMLElement>("[data-copy]")!;
        el.dataset.animated = "true";

        let distance = copy.offsetWidth;
        const ro = new ResizeObserver(() => (distance = copy.offsetWidth || distance));
        ro.observe(copy);

        const setX = gsap.quickSetter(track, "x", "px") as (v: number) => void;
        const clamp = gsap.utils.clamp(-3000, 3000);
        const DRAG_THRESHOLD = 6;

        let x = 0;
        const dir = -1; // cruising direction: leftwards, always
        let boost = 0; // extra signed px/s from scrolling or a fling; decays
        let hoverTarget = 1;
        let hover = 1;
        let dragging = false;
        let captured = false;
        let pointerId = -1;
        let lastX = 0;
        let lastT = 0;
        let vel = 0;
        let moved = 0;
        let suppressClick = false;

        const wrapX = (v: number) => (distance > 0 ? gsap.utils.wrap(-distance, 0, v) : 0);

        const tick = (_time: number, deltaMs: number) => {
          const dt = Math.min(deltaMs / 1000, 0.05);
          hover += (hoverTarget - hover) * Math.min(1, dt * 5);
          if (!dragging) {
            x += (dir * speed * hover + boost) * dt;
            boost *= Math.exp(-dt * 2.2);
            if (Math.abs(boost) < 1) boost = 0;
          }
          setX(wrapX(x));
        };
        gsap.ticker.add(tick);

        // Sideways trackpad swipe over the strip: scrub + a little momentum.
        const onWheel = (e: WheelEvent) => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical → page scroll
          e.preventDefault();
          x -= e.deltaX;
          boost = clamp(boost * 0.5 - e.deltaX * 12);
        };

        // Drag / swipe with momentum.
        const onDown = (e: PointerEvent) => {
          if (e.button !== 0) return;
          dragging = true;
          captured = false;
          suppressClick = false;
          pointerId = e.pointerId;
          lastX = e.clientX;
          lastT = performance.now();
          vel = 0;
          moved = 0;
          boost = 0;
        };
        const onMove = (e: PointerEvent) => {
          if (!dragging || e.pointerId !== pointerId) return;
          const now = performance.now();
          const dx = e.clientX - lastX;
          const dtm = Math.max(now - lastT, 1);
          x += dx;
          moved += Math.abs(dx);
          vel = vel * 0.6 + (dx / dtm) * 1000 * 0.4; // smoothed px/s
          lastX = e.clientX;
          lastT = now;
          // Capture only once it is clearly a drag, so plain taps still click items.
          if (!captured && moved > DRAG_THRESHOLD) {
            captured = true;
            el.setPointerCapture(pointerId);
            el.dataset.dragging = "true";
          }
        };
        const onUp = (e: PointerEvent) => {
          if (!dragging || e.pointerId !== pointerId) return;
          dragging = false;
          if (captured) {
            suppressClick = true;
            if (el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId);
            delete el.dataset.dragging;
            // A flick that ended long ago has no momentum left.
            const idle = performance.now() - lastT;
            const fling = idle > 120 ? 0 : clamp(vel);
            boost = fling - dir * speed * hover;
          }
        };
        const onClickCapture = (e: MouseEvent) => {
          if (!suppressClick) return;
          suppressClick = false;
          e.stopPropagation();
          e.preventDefault();
        };
        const onEnter = (e: PointerEvent) => {
          if (e.pointerType === "mouse") hoverTarget = 0;
        };
        const onLeave = () => (hoverTarget = 1);

        el.addEventListener("pointerdown", onDown);
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
        el.addEventListener("pointercancel", onUp);
        el.addEventListener("click", onClickCapture, true);
        el.addEventListener("wheel", onWheel, { passive: false });
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);

        return () => {
          gsap.ticker.remove(tick);
          ro.disconnect();
          el.removeEventListener("pointerdown", onDown);
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerup", onUp);
          el.removeEventListener("pointercancel", onUp);
          el.removeEventListener("click", onClickCapture, true);
          el.removeEventListener("wheel", onWheel);
          el.removeEventListener("pointerenter", onEnter);
          el.removeEventListener("pointerleave", onLeave);
          gsap.set(track, { x: 0 });
          delete el.dataset.animated;
          delete el.dataset.dragging;
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [speed] },
  );

  return (
    <div
      ref={root}
      className={cn(
        "group/marquee relative overflow-hidden select-none data-[animated=true]:cursor-grab data-[animated=true]:touch-pan-y data-[dragging=true]:cursor-grabbing data-[animated=true]:[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]",
        className,
      )}
    >
      <div data-track className="flex flex-wrap justify-center group-data-[animated=true]/marquee:w-max group-data-[animated=true]/marquee:flex-nowrap">
        <ul data-copy className="flex shrink-0 flex-wrap items-center justify-center gap-y-6 group-data-[animated=true]/marquee:flex-nowrap">
          {items.map((item, i) => (
            <li key={i} className="shrink-0 px-8 md:px-14">
              {item}
            </li>
          ))}
          {Array.from({ length: repeats - 1 }).flatMap((_, r) =>
            items.map((item, i) => (
              <li key={`r${r}-${i}`} aria-hidden className="hidden shrink-0 px-8 group-data-[animated=true]/marquee:block md:px-14">
                {item}
              </li>
            )),
          )}
        </ul>
        {/* Duplicate for the seamless loop — hidden from assistive tech. Only shown when animating. */}
        <ul aria-hidden className="hidden shrink-0 items-center group-data-[animated=true]/marquee:flex">
          {Array.from({ length: repeats }).flatMap((_, r) =>
            items.map((item, i) => (
              <li key={`d${r}-${i}`} className="shrink-0 px-8 md:px-14">
                {item}
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  );
}
