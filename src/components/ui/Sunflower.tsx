"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

/**
 * A small sunflower drawn entirely in code. The seed head uses the golden
 * angle (≈137.5°), the same spiral real sunflowers grow in (Vogel's model).
 * Clicking it asks "Do you want a sunflower?"; "Yes" reveals a message, "No" says "Good."
 */

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ≈ 137.508°
const SEEDS = Array.from({ length: 89 }, (_, i) => {
  const r = 1.75 * Math.sqrt(i + 0.5);
  const a = i * GOLDEN_ANGLE;
  return { x: +(r * Math.cos(a)).toFixed(2), y: +(r * Math.sin(a)).toFixed(2), dark: i % 3 !== 0 };
});
const PETALS = 16;

function SunflowerHead({ className }: { className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden className={className}>
      {/* two rings of petals, offset by half a step */}
      {[0, 1].map((ring) =>
        Array.from({ length: PETALS }, (_, i) => (
          <ellipse
            key={`${ring}-${i}`}
            cx="0"
            cy="-31"
            rx="7.5"
            ry="16"
            fill={ring ? "#f7c623" : "#e49b0f"}
            transform={`rotate(${(360 / PETALS) * (i + ring * 0.5)})`}
          />
        )),
      )}
      <circle r="18.5" fill="#4a2a0c" />
      {SEEDS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r="1.15" fill={s.dark ? "#2a1606" : "#b9772a"} />
      ))}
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
  const titleId = useId();

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("button[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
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
        className="group grid size-11 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <SunflowerHead className="size-9 transition-transform duration-700 ease-out group-hover:rotate-[40deg] group-focus-visible:rotate-[40deg] motion-reduce:transition-none motion-reduce:group-hover:rotate-0" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            role="dialog"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-full left-0 z-50 mb-3 w-72 border sm:left-1/2 sm:-translate-x-1/2 border-line-strong bg-surface p-5 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.35)]"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-2 right-2 grid size-8 place-items-center text-subtle hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X aria-hidden className="size-4" />
            </button>

            {step === "ask" && (
              <>
                <p id={titleId} className="pr-6 font-display text-xl tracking-tight">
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
              </>
            )}

            {step === "yes" && (
              <div className="relative text-center">
                {/* petal burst */}
                {!reduce &&
                  Array.from({ length: 12 }, (_, i) => {
                    const a = (i / 12) * Math.PI * 2;
                    return (
                      <motion.span
                        key={i}
                        aria-hidden
                        className="pointer-events-none absolute top-10 left-1/2 h-3 w-1.5 rounded-full"
                        style={{ background: i % 2 ? "#f7c623" : "#e49b0f" }}
                        initial={{ x: 0, y: 0, opacity: 1, rotate: (a * 180) / Math.PI + 90 }}
                        animate={{ x: Math.cos(a) * 90, y: Math.sin(a) * 60, opacity: 0 }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                      />
                    );
                  })}
                <motion.div
                  initial={reduce ? false : { scale: 0.4, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 14 }}
                  className="mx-auto size-20"
                >
                  <SunflowerHead className="size-20" />
                </motion.div>
                <p id={titleId} role="status" className="mt-4 font-display text-xl tracking-tight">
                  I am committed to Ms Chettri.
                </p>
                <button
                  type="button"
                  data-autofocus
                  onClick={close}
                  className={`${btn} mt-4 border-line-strong text-fg hover:border-fg`}
                >
                  Close
                </button>
              </div>
            )}

            {step === "no" && (
              <>
                <p id={titleId} role="status" className="pr-6 font-display text-xl tracking-tight">
                  Good.
                </p>
                <button
                  type="button"
                  data-autofocus
                  onClick={close}
                  className={`${btn} mt-4 border-line-strong text-fg hover:border-fg`}
                >
                  Close
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
