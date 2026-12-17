"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Dancing_Script } from "next/font/google";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * A sunflower drawn entirely in code, hidden in the footer.
 * - Petals: three layers of shaped, gradient-filled petals with small
 *   deterministic variations in length and angle, so it looks grown, not stamped.
 * - Seed head: 144 seeds on the golden angle (≈137.5°), Vogel's model of how
 *   real sunflower heads pack their seeds, growing towards the rim.
 * Clicking asks "Do you want a sunflower?". Yes grows a full sunflower
 * (stem, leaves, petals, seeds) and reveals the note; No makes it droop.
 * Growth animations are CSS (globals.css, .sf-*), off for reduced motion.
 */

const script = Dancing_Script({ subsets: ["latin"], weight: ["600"], display: "swap", preload: false });

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ≈ 137.508°
/** Deterministic pseudo-random in [0,1): identical on server and client. */
const hash = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const SEEDS = Array.from({ length: 144 }, (_, i) => {
  const r = 1.38 * Math.sqrt(i + 0.6);
  const a = i * GOLDEN_ANGLE;
  return { x: +(r * Math.cos(a)).toFixed(2), y: +(r * Math.sin(a)).toFixed(2), s: +(0.55 + (i / 144) * 0.75).toFixed(2), tone: i % 5 };
});
const SEED_TONES = ["#2a1405", "#3b1d07", "#5a320c", "#8a5518", "#2a1405"];

/** A petal pointing up from the disc: base at r=17, tip at r=17+len. */
const petalPath = (len: number, w: number) => {
  const f = (n: number) => n.toFixed(2);
  return `M0,-17 C${f(w)},-${f(17 + len * 0.25)} ${f(w * 0.9)},-${f(17 + len * 0.8)} 0,-${f(17 + len)} C-${f(w * 0.9)},-${f(17 + len * 0.8)} -${f(w)},-${f(17 + len * 0.25)} 0,-17 Z`;
};

const LAYERS = [
  { n: 21, len: 37, w: 7.5, off: 0.5, fill: "back" },
  { n: 21, len: 33, w: 7, off: 0, fill: "mid" },
  { n: 13, len: 24, w: 6, off: 0.25, fill: "front" },
] as const;

const PETALS = LAYERS.flatMap((L, li) =>
  Array.from({ length: L.n }, (_, i) => {
    const j = hash(li * 100 + i);
    return {
      key: `${li}-${i}`,
      angle: +((360 / L.n) * (i + L.off) + (j - 0.5) * 6).toFixed(2),
      d: petalPath(L.len * (0.9 + j * 0.18), L.w * (0.9 + hash(i + 7) * 0.2)),
      fill: L.fill,
      vein: li === 2,
      order: li * 21 + i,
    };
  }),
);

const GRADIENTS = [
  ["back", "#b85a00", "#e89a12", "#f9c74a"],
  ["mid", "#d97706", "#f6b80f", "#ffe066"],
  ["front", "#e88a0a", "#fcc419", "#fff3a3"],
] as const;

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function SunflowerArt({ uid, grow = false, droop = false, className }: { uid: string; grow?: boolean; droop?: boolean; className?: string }) {
  const g = (id: string) => `${uid}-${id}`;
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden className={cn("overflow-visible", className)}>
      <defs>
        {GRADIENTS.map(([id, a, b, c]) => (
          <linearGradient key={id} id={g(id)} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={a} />
            <stop offset="0.45" stopColor={b} />
            <stop offset="1" stopColor={c} />
          </linearGradient>
        ))}
        <radialGradient id={g("disc")} cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#7a4a17" />
          <stop offset="0.6" stopColor="#4a2709" />
          <stop offset="1" stopColor="#231004" />
        </radialGradient>
        <radialGradient id={g("glow")}>
          <stop offset="0" stopColor="#ffd54a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffd54a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className={cn("sf-head", droop && "sf-droop")}>
        <circle r="58" fill={`url(#${g("glow")})`} className="sf-glow" />
        {PETALS.map((p) => (
          <g key={p.key} transform={`rotate(${p.angle})`}>
            <g className={cn(grow && "sf-petal-grow")} style={grow ? delay(0.9 + p.order * 0.022) : undefined}>
              <path d={p.d} fill={`url(#${g(p.fill)})`} />
              {p.vein && <path d="M0,-18 L0,-35" stroke="#b86a00" strokeOpacity="0.35" strokeWidth="0.5" strokeLinecap="round" />}
            </g>
          </g>
        ))}
        <circle r="18.5" fill={`url(#${g("disc")})`} />
        <circle r="18.5" fill="none" stroke="#9a6220" strokeOpacity="0.55" strokeWidth="0.8" />
        {SEEDS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.s}
            fill={SEED_TONES[s.tone]}
            className={cn(grow && "sf-seed-grow")}
            style={grow ? delay(1.6 + i * 0.008) : undefined}
          />
        ))}
        <ellipse cx="-5" cy="-6" rx="7" ry="4.5" fill="#fff" opacity="0.07" transform="rotate(-30)" />
      </g>
    </svg>
  );
}

/** Stem and leaves that grow up into the head (the "yes" card). */
function Stem() {
  return (
    <svg viewBox="0 0 60 90" aria-hidden className="absolute top-[5.5rem] left-1/2 h-24 w-16 -translate-x-1/2">
      <path d="M30 90 C 28 70, 33 45, 30 0" fill="none" stroke="#3f7d1a" strokeWidth="3.2" strokeLinecap="round" pathLength={1} className="sf-stem" />
      <path d="M30 62 C 14 58, 6 46, 4 38 C 16 40, 26 48, 30 58 Z" fill="#4f9a22" className="sf-leaf sf-leaf-l" />
      <path d="M30 48 C 46 44, 54 32, 56 24 C 44 26, 34 34, 30 44 Z" fill="#5aab28" className="sf-leaf sf-leaf-r" />
    </svg>
  );
}

type Step = "ask" | "yes" | "no";

export function Sunflower() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("ask");
  const reduce = useReducedMotion();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const titleId = `${uid}-title`;

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("button[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node) && !trigger.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, step]);

  const btn =
    "label min-h-10 border px-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="A sunflower. Open it"
        onClick={() => {
          setStep("ask");
          setOpen((o) => !o);
        }}
        className="group sf-trigger grid size-12 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <SunflowerArt uid={`${uid}-t`} className="size-10" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            role="dialog"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="sf-card absolute bottom-full left-0 z-50 mb-3 w-80 overflow-hidden border border-transparent p-6 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.45)] sm:left-1/2 sm:-translate-x-1/2"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-2 right-2 z-10 grid size-8 place-items-center text-subtle hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X aria-hidden className="size-4" />
            </button>

            {step === "ask" && (
              <div className="flex items-center gap-4">
                <SunflowerArt uid={`${uid}-a`} className="sf-bob size-16 shrink-0" />
                <div>
                  <p id={titleId} className="pr-4 font-display text-xl leading-tight tracking-tight">
                    Do you want a sunflower?
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      data-autofocus
                      onClick={() => setStep("yes")}
                      className={`${btn} border-accent-fill bg-accent-fill text-accent-fill-ink hover:border-fg hover:bg-fg hover:text-bg`}
                    >
                      Yes
                    </button>
                    <button type="button" onClick={() => setStep("no")} className={`${btn} border-line-strong text-fg hover:border-fg`}>
                      No
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === "yes" && (
              <div className="relative text-center">
                {/* petals drifting down through the card */}
                {Array.from({ length: 14 }, (_, i) => (
                  <span
                    key={i}
                    aria-hidden
                    className="sf-fall pointer-events-none absolute -top-6 h-3 w-1.5 rounded-full"
                    style={
                      {
                        left: `${4 + hash(i + 31) * 92}%`,
                        background: i % 3 ? "#fcc419" : "#e88a0a",
                        "--d": `${2.6 + hash(i + 3) * 2.2}s`,
                        "--fall": `${4 + hash(i + 11) * 3}s`,
                        "--sway": `${((hash(i + 5) - 0.5) * 60).toFixed(1)}px`,
                      } as React.CSSProperties
                    }
                  />
                ))}

                <div className="relative mx-auto h-48 w-32">
                  <Stem />
                  <div className="sf-head-rise absolute top-0 left-1/2 -translate-x-1/2">
                    <SunflowerArt uid={`${uid}-y`} grow className="size-28 drop-shadow-[0_6px_18px_rgb(252_196_25/0.35)]" />
                  </div>
                </div>

                <p className="sf-note label mt-1 text-subtle" style={delay(2.6)}>
                  A note from Rajeev
                </p>
                <p id={titleId} role="status" className="mt-2">
                  <span className="sf-note block font-display text-lg tracking-tight text-muted" style={delay(2.8)}>
                    I am committed to
                  </span>
                  <span className={cn(script.className, "sf-note sf-gold relative inline-block px-2 text-5xl leading-tight")} style={delay(3.1)}>
                    Ms Khadka.
                    <svg aria-hidden viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-1 left-2 h-3 w-[calc(100%-1rem)]">
                      <path
                        d="M4 10 C 50 2, 120 14, 196 5"
                        fill="none"
                        stroke="#e8a20c"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        pathLength={1}
                        className="sf-underline"
                      />
                    </svg>
                  </span>
                </p>

                <button
                  type="button"
                  data-autofocus
                  onClick={close}
                  className={`${btn} sf-note mt-6 border-line-strong text-fg hover:border-fg`}
                  style={delay(3.6)}
                >
                  Close
                </button>
              </div>
            )}

            {step === "no" && (
              <div className="flex items-center gap-4">
                <SunflowerArt uid={`${uid}-n`} droop className="size-16 shrink-0" />
                <div>
                  <p id={titleId} role="status" className="font-display text-2xl tracking-tight">
                    Good.
                  </p>
                  <button type="button" data-autofocus onClick={close} className={`${btn} mt-3 border-line-strong text-fg hover:border-fg`}>
                    Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
