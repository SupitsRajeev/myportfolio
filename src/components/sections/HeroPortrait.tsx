"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Hero portrait: oval photo with
 * - a ring of text that flows around the oval, with a small accent dot orbiting it,
 * - a 3D tilt + light glare that follow the cursor,
 * - a slow "scan line" sweeping the photo (a nod to the security focus).
 * Motion only runs with prefers-reduced-motion: no-preference; tilt only on fine pointers.
 */

// Ring geometry (SVG units). The SVG sits 10% outside the oval on every side,
// so its box is 1.2× the oval and keeps the same 3:4 ratio (120 × 160).
const RX = 56;
const RY = 74;
const CX = 60;
const CY = 80;
// Starts at the bottom so the loop's seam sits under the photo, not at the top.
const RING = `M ${CX},${CY + RY} a ${RX},${RY} 0 1,1 0,${-RY * 2} a ${RX},${RY} 0 1,1 0,${RY * 2}`;
// Ramanujan's approximation of the ellipse perimeter.
const LAP = Math.PI * (3 * (RX + RY) - Math.sqrt((3 * RX + RY) * (RX + 3 * RY)));
const PHRASE = "RAJEEV NEUPANE • SEO • SECURITY • KATHMANDU • ";
const LAP_TEXT = PHRASE.repeat(3);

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
    const x = (e.clientX - r.left) / r.width; // 0..1
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const onLeave = () => {
    const el = root.current!;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <figure
      ref={root}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group/portrait [perspective:900px]"
    >
      <div className="relative transition-transform duration-500 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d]">
        {/* Text ring + orbiting dot */}
        <svg
          aria-hidden
          viewBox="0 0 120 160"
          className="pointer-events-none absolute -inset-[10%] size-[120%] overflow-visible text-subtle"
        >
          <defs>
            <path id="portrait-ring" d={RING} />
          </defs>
          <text
            className="font-mono uppercase"
            fontSize="4.1"
            letterSpacing="0.6"
            fill="currentColor"
            textLength={LAP * 2}
            lengthAdjust="spacing"
          >
            <textPath href="#portrait-ring" startOffset="0">
              {LAP_TEXT + LAP_TEXT}
              {motion && (
                <animate attributeName="startOffset" from="0" to={-LAP} dur="48s" repeatCount="indefinite" />
              )}
            </textPath>
          </text>
          <circle r="1.6" className="fill-accent" cx={motion ? 0 : CX} cy={motion ? 0 : CY + RY}>
            {motion && (
              <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
                <mpath href="#portrait-ring" />
              </animateMotion>
            )}
          </circle>
        </svg>

        {/* Photo */}
        <div className="rounded-[50%] border border-line p-1.5 transition-colors duration-500 group-hover/portrait:border-line-strong">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[50%] [transform:translateZ(0)]">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 12rem"
              className="object-cover object-[50%_65%] grayscale transition-transform duration-700 ease-out group-hover/portrait:scale-[1.06]"
            />
            {/* Scan line */}
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 h-px bg-accent/80 shadow-[0_0_12px_2px_var(--color-accent)] mix-blend-screen",
                motion ? "animate-[portrait-scan_7s_ease-in-out_infinite]" : "hidden",
              )}
            />
            {/* Cursor glare */}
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
      <figcaption className="label mt-[14%] flex justify-center gap-2 whitespace-nowrap text-subtle sm:gap-3">{caption}</figcaption>
    </figure>
  );
}
