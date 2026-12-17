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
 * - click/tap the photo: a swarm of spiders crawls in from the edges and
 *   wanders all over it (the hanging one joins and returns); each click adds
 *   another wave, up to three at once,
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


/* ── Spider swarm (click/tap the photo) ────────────────────────────────────
   Each click releases a wave of spiders that crawl in from the photo's edge,
   wander across it on smooth random paths and leave again. SVG units.      */
const REST_Y = ANCHOR_Y + HANG + 1; // where the hanging spider rests
const PHOTO = { left: 10, right: 110, top: 13.33, bottom: 146.67, r: 50 };
const SPEED = 30; // SVG units per second
const clampDur = (d: number) => Math.min(8, Math.max(4, d)); // seconds per spider
const PER_WAVE = 24;
const MAX_WAVES = 3;

type Pt = [number, number];
type WalkerSpec = { path: string; dur: number; delay: number; scale: number; home: boolean };
type Wave = { id: number; walkers: WalkerSpec[]; ms: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);
// Spread the swarm's entrances over ~2.5 s so it streams in rather than popping.
const ENTRY_SPREAD = 2.5;

/** Top of the arched photo at x (semicircle over the rectangle). */
const archTop = (x: number) => CY - Math.sqrt(Math.max(0, PHOTO.r ** 2 - (x - CX) ** 2));

/** A random point inside the photo, `pad` units in from the edge. */
function inside(pad = 6): Pt {
  const x = rand(PHOTO.left + pad, PHOTO.right - pad);
  return [x, rand(archTop(x) + pad, PHOTO.bottom - pad)];
}

/** A random point on the photo's edge (arch or sides or bottom), just inside it. */
function onEdge(): Pt {
  const side = Math.floor(rand(0, 4));
  if (side === 0) {
    const a = rand(Math.PI * 1.05, Math.PI * 1.95); // along the arch
    return [CX + (PHOTO.r - 1.5) * Math.cos(a), CY + (PHOTO.r - 1.5) * Math.sin(a)];
  }
  if (side === 1) return [PHOTO.left + 1.5, rand(CY, PHOTO.bottom - 2)];
  if (side === 2) return [PHOTO.right - 1.5, rand(CY, PHOTO.bottom - 2)];
  return [rand(PHOTO.left + 4, PHOTO.right - 4), PHOTO.bottom - 1.5];
}

/** Smooth path through points (Catmull-Rom → cubic Bézier) and its approximate length. */
function smooth(pts: Pt[]) {
  const f = (n: number) => n.toFixed(2);
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  let len = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
    len += Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 1.1;
  }
  return { d, len };
}

function makeWave(id: number, withMain: boolean): Wave {
  const walkers: WalkerSpec[] = [];
  if (withMain) {
    // The hanging spider: drops off its thread, roams, and climbs back.
    const { d, len } = smooth([[CX, REST_Y], inside(), inside(), inside(), inside(), [CX, REST_Y + 6], [CX, REST_Y]]);
    walkers.push({ path: d, dur: clampDur(len / SPEED), delay: 0, scale: 1, home: true });
  }
  for (let i = 0; i < PER_WAVE; i++) {
    const stops = Array.from({ length: Math.floor(rand(2, 5)) }, () => inside());
    const { d, len } = smooth([onEdge(), ...stops, onEdge()]);
    const scale = rand(0.4, 0.8);
    walkers.push({ path: d, dur: clampDur(len / (SPEED * rand(0.8, 1.35))), delay: rand(0.1, ENTRY_SPREAD), scale, home: false });
  }
  const ms = Math.max(...walkers.map((w) => w.delay + w.dur)) * 1000 + 200;
  return { id, walkers, ms };
}

function Walker({ path, delay, dur, scale, home }: WalkerSpec) {
  const motionRef = useRef<SVGAnimateMotionElement>(null);
  const fadeRef = useRef<SVGAnimateElement>(null);
  useEffect(() => {
    // SMIL `begin` is relative to page load, so start explicitly once mounted.
    motionRef.current?.beginElementAt(delay);
    fadeRef.current?.beginElementAt(delay);
  }, [delay]);
  return (
    <g opacity="0">
      <animate
        ref={fadeRef}
        attributeName="opacity"
        begin="indefinite"
        dur={`${dur}s`}
        values={home ? "1;1" : "0;1;1;0"}
        keyTimes={home ? "0;1" : "0;0.06;0.92;1"}
        fill="freeze"
      />
      <animateMotion ref={motionRef} begin="indefinite" dur={`${dur}s`} path={path} rotate="auto" fill="freeze" />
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
  const [waves, setWaves] = useState<Wave[]>([]);
  const nextWave = useRef(0);
  const halo = `spider-halo-${useId().replace(/:/g, "")}`;
  // The hanging spider is away while a wave it joined is still running.
  const mainAway = waves.some((w) => w.walkers.some((k) => k.home));

  const release = () => {
    if (waves.length >= MAX_WAVES) return;
    const wave = makeWave(nextWave.current++, !mainAway);
    setWaves((ws) => [...ws, wave]);
    window.setTimeout(() => setWaves((ws) => ws.filter((w) => w.id !== wave.id)), wave.ms);
  };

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
              onClick={release}
              aria-label="Release a swarm of spiders across the photo"
              className="absolute inset-0 z-[5] cursor-pointer rounded-t-full outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset "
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

          <g className={mainAway ? "invisible" : undefined}>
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

          {/* one halo filter for the whole swarm (cheaper than one per spider) */}
          <g filter={`url(#${halo})`}>
            {waves.map((wave) => wave.walkers.map((w, i) => <Walker key={`${wave.id}-${i}`} {...w} />))}
          </g>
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
