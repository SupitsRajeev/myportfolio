"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Hero portrait in an arched "gallery window" frame, with
 * - a line of text that flows up, over and down the outside of the arch,
 * - a tiny original running figure (hood, scarf, swinging limbs) wall-running along it,
 * - a 3D tilt + light glare that follow the cursor,
 * - a slow scan line sweeping the photo.
 * Motion only runs with prefers-reduced-motion: no-preference; tilt only for mouse.
 */

// SVG box is 1.2× the photo (10% margin each side) → 120 × 160 units, photo at (10,13.3)–(110,146.7).
// The arch path runs 6 units outside the photo: up the left side, over the top, down the right.
const BOTTOM = 150;
const R = 56;
const CX = 60;
const CY = 13.33 + 50; // centre of the photo's semicircular top
const LEFT = CX - R;
const RIGHT = CX + R;
const ARCH = `M ${LEFT},${BOTTOM} L ${LEFT},${CY} A ${R},${R} 0 0,1 ${RIGHT},${CY} L ${RIGHT},${BOTTOM}`;
const LAP = 2 * (BOTTOM - CY) + Math.PI * R;
const PHRASE = "RAJEEV NEUPANE • SEO • SECURITY • TREKKING • ANIME • GAMING • ";

/** Original running figure, ~9 units tall, feet at y=0, facing +x (the path direction). */
function Runner({ motion }: { motion: boolean }) {
  const swing = (from: number, to: number) =>
    motion ? (
      <animateTransform
        attributeName="transform"
        type="rotate"
        values={`${from};${to};${from}`}
        dur="0.42s"
        repeatCount="indefinite"
      />
    ) : null;
  return (
    <g className="text-accent" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* scarf trailing behind */}
      <path d="M -0.2,-7.3 C -2,-7.6 -3.2,-6.6 -4.8,-7.2" strokeWidth="0.7">
        {motion && (
          <animate
            attributeName="d"
            dur="0.42s"
            repeatCount="indefinite"
            values="M -0.2,-7.3 C -2,-7.6 -3.2,-6.6 -4.8,-7.2;M -0.2,-7.3 C -2,-7 -3.2,-8 -4.8,-7.6;M -0.2,-7.3 C -2,-7.6 -3.2,-6.6 -4.8,-7.2"
          />
        )}
      </path>
      {/* head (hood) */}
      <circle cx="0.9" cy="-8.1" r="1.25" fill="currentColor" stroke="none" />
      {/* torso, leaning forward */}
      <path d="M 0.6,-6.8 L -0.4,-3.4" strokeWidth="1.1" />
      {/* arms */}
      <g transform="translate(0.4 -6)">
        <path d="M 0,0 L 1.6,1.4" strokeWidth="0.75">{swing(-50, 40)}</path>
        <path d="M 0,0 L -1.6,1.4" strokeWidth="0.75">{swing(40, -50)}</path>
      </g>
      {/* legs */}
      <g transform="translate(-0.4 -3.4)">
        <path d="M 0,0 L 1.4,1.7 L 1.1,3.4" strokeWidth="0.85">{swing(-35, 35)}</path>
        <path d="M 0,0 L -1.2,1.8 L -0.6,3.4" strokeWidth="0.85">{swing(35, -35)}</path>
      </g>
    </g>
  );
}

export function HeroPortrait({ src, alt, caption }: { src: StaticImageData; alt: string; caption: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [motion, setMotion] = useState(false);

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

  return (
    <figure ref={root} onPointerMove={onMove} onPointerLeave={onLeave} className="group/portrait [perspective:900px]">
      <div className="relative transition-transform duration-500 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d]">
        <svg
          aria-hidden
          viewBox="0 0 120 160"
          className="pointer-events-none absolute -inset-[10%] size-[120%] overflow-visible text-subtle"
        >
          <defs>
            <path id="portrait-arch" d={ARCH} />
          </defs>
          {/* faint track line */}
          <use href="#portrait-arch" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.3" />
          <text className="font-mono uppercase" fontSize="3.9" letterSpacing="0.5" fill="currentColor" dy="-1.2">
            <textPath href="#portrait-arch" startOffset="0" textLength={LAP * 2} lengthAdjust="spacing">
              {PHRASE.repeat(2) + PHRASE.repeat(2)}
              {motion && <animate attributeName="startOffset" from="0" to={-LAP} dur="55s" repeatCount="indefinite" />}
            </textPath>
          </text>
          {/* the runner: wall-runs up, over and down the arch */}
          {motion ? (
            <g>
              <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
                <mpath href="#portrait-arch" />
              </animateMotion>
              <g transform="translate(0 -0.6)">
                <Runner motion />
              </g>
            </g>
          ) : (
            <g transform={`translate(${CX} ${CY - R - 0.6})`}>
              <Runner motion={false} />
            </g>
          )}
        </svg>

        {/* Arched photo */}
        <div className="rounded-t-full border border-line p-1.5 transition-colors duration-500 group-hover/portrait:border-line-strong">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full [transform:translateZ(0)]">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 12rem"
              className="object-cover object-[50%_62%] grayscale transition-transform duration-700 ease-out group-hover/portrait:scale-[1.06]"
            />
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
                background:
                  "radial-gradient(circle at var(--gx,50%) var(--gy,30%), rgb(255 255 255 / 0.22), transparent 50%)",
              }}
            />
          </div>
        </div>
      </div>
      <figcaption className="label mt-[12%] flex justify-center gap-2 whitespace-nowrap text-subtle sm:gap-3">
        {caption}
      </figcaption>
    </figure>
  );
}
