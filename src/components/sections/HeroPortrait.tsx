"use client";

import Image, { type StaticImageData } from "next/image";
import { Gamepad2, MountainSnow, Tv } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Hero portrait in a clean arched frame: a lime duotone of the photo
 * (pre-rendered per theme, shadows→bg tone, highlights→lime), with
 * - a tiny original spider hanging from the arch's keystone on a silk thread,
 *   bobbing and swaying (an ordinary spider, not any character),
 * - click/tap the photo: the spider drops off its thread and four smaller ones
 *   follow, running laps of the photo's edge in both directions,
 * - a 3D tilt + light glare that follow the cursor,
 * - a slow scan line sweeping the photo,
 * - hobby chips underneath.
 * Motion only runs with prefers-reduced-motion: no-preference; tilt only for mouse.
 */

// SVG overlay is 1.2× the photo (10% margin each side) → 120 × 160 units; photo at (10,13.3)–(110,146.7).
const R = 56; // outline arch radius (6 units outside the photo)
const CX = 60;
const CY = 13.33 + 50; // centre of the photo's semicircular top
const BOTTOM = 150;
const OUTLINE = `M ${CX - R},${BOTTOM} L ${CX - R},${CY} A ${R},${R} 0 0,1 ${CX + R},${CY} L ${CX + R},${BOTTOM}`;
const ANCHOR_Y = CY - R; // keystone at the top of the outline
const HANG = 30; // resting thread length

const hobbies = [
  { label: "Trekking", Icon: MountainSnow },
  { label: "Anime", Icon: Tv },
  { label: "Gaming", Icon: Gamepad2 },
];

/** Original little spider, ~7 units wide, centred on (0,0), hanging from its top. */
function Spider({ motion, speed = 1 }: { motion: boolean; speed?: number }) {
  const wiggle = (deg: number, dur: string) =>
    motion ? (
      <animateTransform
        attributeName="transform"
        type="rotate"
        values={`0;${deg};0`}
        dur={`${parseFloat(dur) / speed}s`}
        repeatCount="indefinite"
      />
    ) : null;
  const legs = (side: 1 | -1) => (
    <g stroke="currentColor" strokeWidth="0.45" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <g>
        <path d={`M ${0.6 * side},-0.2 L ${2.4 * side},-1.8 L ${3.3 * side},-0.4`} />
        {wiggle(8 * side, "0.9s")}
      </g>
      <g>
        <path d={`M ${0.7 * side},0.3 L ${2.7 * side},-0.6 L ${3.5 * side},1`} />
        {wiggle(-6 * side, "1.1s")}
      </g>
      <g>
        <path d={`M ${0.7 * side},0.8 L ${2.6 * side},1.2 L ${3.2 * side},2.8`} />
        {wiggle(7 * side, "1s")}
      </g>
      <g>
        <path d={`M ${0.6 * side},1.2 L ${2.1 * side},2.5 L ${2.4 * side},4`} />
        {wiggle(-8 * side, "0.8s")}
      </g>
    </g>
  );
  return (
    <g className="text-accent-fill-ink">
      {legs(1)}
      {legs(-1)}
      <circle cx="0" cy="-0.3" r="0.9" fill="currentColor" />
      <ellipse cx="0" cy="1.6" rx="1.35" ry="1.7" fill="currentColor" />
    </g>
  );
}


/* ── Spider walk (click/tap the photo) ─────────────────────────────────────
   Walkers trace the photo's edge, 2 units inside it, in SVG units.        */
const REST_Y = ANCHOR_Y + HANG + 1; // where the hanging spider rests
const EDGE = { top: 15.33, right: 108, left: 12, bottom: 144.67, mid: CY, r: 48 };
const LAP = {
  cw: `A ${EDGE.r} ${EDGE.r} 0 0 1 ${EDGE.right} ${EDGE.mid} L ${EDGE.right} ${EDGE.bottom} L ${EDGE.left} ${EDGE.bottom} L ${EDGE.left} ${EDGE.mid} A ${EDGE.r} ${EDGE.r} 0 0 1 ${CX} ${EDGE.top}`,
  ccw: `A ${EDGE.r} ${EDGE.r} 0 0 0 ${EDGE.left} ${EDGE.mid} L ${EDGE.left} ${EDGE.bottom} L ${EDGE.right} ${EDGE.bottom} L ${EDGE.right} ${EDGE.mid} A ${EDGE.r} ${EDGE.r} 0 0 0 ${CX} ${EDGE.top}`,
};
/** Drop off the thread, run a lap, then return to the thread (main) or vanish into the keystone. */
const walkPath = (dir: "cw" | "ccw", home: boolean) =>
  `M ${CX} ${REST_Y} L ${CX} ${EDGE.top} ${LAP[dir]} L ${CX} ${home ? REST_Y : ANCHOR_Y}`;

const WALKERS = [
  { dir: "cw", delay: 0, dur: 6.5, scale: 1, home: true },
  { dir: "ccw", delay: 0.35, dur: 5.6, scale: 0.7, home: false },
  { dir: "cw", delay: 0.8, dur: 6.2, scale: 0.6, home: false },
  { dir: "ccw", delay: 1.2, dur: 7, scale: 0.75, home: false },
  { dir: "cw", delay: 1.6, dur: 5.8, scale: 0.55, home: false },
] as const;
const WALK_MS = Math.max(...WALKERS.map((w) => w.delay + w.dur)) * 1000 + 150;

function Walker({ dir, delay, dur, scale, home, halo }: (typeof WALKERS)[number] & { halo: string }) {
  const motionRef = useRef<SVGAnimateMotionElement>(null);
  const fadeRef = useRef<SVGAnimateElement>(null);
  useEffect(() => {
    // SMIL `begin` is relative to page load, so start explicitly once mounted.
    motionRef.current?.beginElementAt(delay);
    fadeRef.current?.beginElementAt(delay);
  }, [delay]);
  return (
    <g opacity="0" filter={`url(#${halo})`}>
      <animate
        ref={fadeRef}
        attributeName="opacity"
        begin="indefinite"
        dur={`${dur}s`}
        values={home ? "1;1;1" : "0;1;1;0"}
        keyTimes={home ? "0;0.5;1" : "0;0.04;0.94;1"}
        fill="freeze"
      />
      <animateMotion ref={motionRef} begin="indefinite" dur={`${dur}s`} path={walkPath(dir, home)} rotate="auto" fill="freeze" />
      {/* rotate so the head (−y) leads along the path (+x) */}
      <g transform={`rotate(90) scale(${scale})`}>
        <Spider motion speed={2.6} />
      </g>
    </g>
  );
}

export function HeroPortrait({
  src,
  lightSrc,
  alt,
  caption,
}: {
  src: StaticImageData;
  lightSrc: StaticImageData;
  alt: string;
  caption: React.ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const [motion, setMotion] = useState(false);
  const [walking, setWalking] = useState(false);
  const halo = `spider-halo-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (!walking) return;
    const t = window.setTimeout(() => setWalking(false), WALK_MS);
    return () => window.clearTimeout(t);
  }, [walking]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (!motion || e.pointerType !== "mouse") return;
    const el = root.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const onLeave = () => {
    root.current!.style.setProperty("--rx", "0deg");
    root.current!.style.setProperty("--ry", "0deg");
  };

  // Bob: thread length and spider position share the same keyframes.
  const bob = `${HANG};${HANG + 9};${HANG - 3};${HANG}`;
  const bobTimes = "0;0.45;0.8;1";

  return (
    <figure ref={root} onPointerMove={onMove} onPointerLeave={onLeave} className="group/portrait [perspective:900px]">
      <div className="relative transition-transform duration-500 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d]">
        {/* Arched photo */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-full [transform:translateZ(0)]">
          {/* One file per theme; CSS shows the matching one. Both lazy + high priority,
              so the hidden theme's file is never downloaded (a preload would fetch it). */}
          {[
            { img: src, cls: "theme-dark-only" },
            { img: lightSrc, cls: "theme-light-only" },
          ].map(({ img, cls }) => (
            <Image
              key={cls}
              src={img}
              alt={alt}
              fill
              loading="lazy"
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 12rem"
              className={cn(
                cls,
                "object-cover object-[50%_62%] transition-transform duration-700 ease-out group-hover/portrait:scale-[1.06]",
              )}
            />
          ))}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-px bg-accent/80 shadow-[0_0_12px_2px_var(--color-accent)] mix-blend-screen",
              motion ? "animate-[portrait-scan_7s_ease-in-out_infinite]" : "hidden",
            )}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/portrait:opacity-100"
            style={{
              background: "radial-gradient(circle at var(--gx,50%) var(--gy,30%), rgb(255 255 255 / 0.22), transparent 50%)",
            }}
          />
          {motion && (
            <button
              type="button"
              onClick={() => setWalking(true)}
              disabled={walking}
              aria-label="Send the spiders on a walk around the photo"
              className="absolute inset-0 z-[5] cursor-pointer rounded-t-full outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset disabled:cursor-default"
            />
          )}
        </div>

        {/* Outline, keystone and hanging spider (above the photo) */}
        <svg
          aria-hidden
          viewBox="0 0 120 160"
          className="pointer-events-none absolute -inset-[10%] z-10 size-[120%] overflow-visible"
        >
          <defs>
            {/* thin lime outline so dark spiders stay visible over the photo's dark areas */}
            <filter id={halo} x="-50%" y="-50%" width="200%" height="200%">
              <feMorphology in="SourceAlpha" operator="dilate" radius="0.18" result="grow" />
              <feFlood style={{ floodColor: "var(--color-accent-fill)" }} result="lime" />
              <feComposite in="lime" in2="grow" operator="in" result="edge" />
              <feMerge>
                <feMergeNode in="edge" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d={OUTLINE} fill="none" className="stroke-line-strong" strokeWidth="0.4" />
          <path d={`M ${CX - R - 2.5},${BOTTOM} h 5 M ${CX + R - 2.5},${BOTTOM} h 5`} className="stroke-line-strong" strokeWidth="0.4" />
          <rect x={CX - 1.6} y={ANCHOR_Y - 1.6} width="3.2" height="3.2" transform={`rotate(45 ${CX} ${ANCHOR_Y})`} className="fill-accent" />

          <g className={walking ? "invisible" : undefined}>
            {motion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                values={`-5 ${CX} ${ANCHOR_Y};5 ${CX} ${ANCHOR_Y};-5 ${CX} ${ANCHOR_Y}`}
                dur="3.6s"
                repeatCount="indefinite"
                calcMode="spline"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              />
            )}
            {/* silk thread */}
            <line x1={CX} y1={ANCHOR_Y} x2={CX} y2={ANCHOR_Y + HANG} className="stroke-muted" strokeOpacity="0.9" strokeWidth="0.2">
              {motion && (
                <animate attributeName="y2" values={bob.split(";").map((h) => ANCHOR_Y + Number(h)).join(";")} keyTimes={bobTimes} dur="5s" repeatCount="indefinite" />
              )}
            </line>
            <g transform={`translate(${CX} ${ANCHOR_Y + HANG + 1})`}>
              {motion && (
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values={bob.split(";").map((h) => `${CX} ${ANCHOR_Y + Number(h) + 1}`).join(";")}
                  keyTimes={bobTimes}
                  dur="5s"
                  repeatCount="indefinite"
                />
              )}
              <g filter={`url(#${halo})`}>
                <Spider motion={motion} />
              </g>
            </g>
          </g>

          {walking && WALKERS.map((w, i) => <Walker key={i} {...w} halo={halo} />)}
        </svg>
      </div>

      <figcaption className="mt-[14%] flex flex-col items-center gap-3">
        <span className="label flex justify-center gap-2 whitespace-nowrap text-subtle sm:gap-3">{caption}</span>
        <ul aria-label="Hobbies" className="flex flex-wrap justify-center gap-1.5">
          {hobbies.map(({ label, Icon }) => (
            <li
              key={label}
              className="label inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[0.625rem] text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Icon aria-hidden className="size-3" />
              {label}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
