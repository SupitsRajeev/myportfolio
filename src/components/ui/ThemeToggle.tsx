"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

type Theme = "dark" | "light";
const STORAGE_KEY = "rn-theme";

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerTheme = (): Theme => "dark";

function applyTheme(next: Theme) {
  const root = document.documentElement;
  root.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode — theme still applies for this visit */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f4f3ef" : "#101010");
}

/**
 * Dark/light switch. Uses the View Transitions API for a circular reveal
 * from the button; falls back to a short colour cross-fade; instant under
 * reduced motion. The saved choice is applied pre-paint by layout.tsx.
 */
export function ThemeToggle({ className, withLabel }: { className?: string; withLabel?: boolean }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const reduce = useReducedMotion();
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (reduce) return applyTheme(next);

    if (typeof document.startViewTransition === "function") {
      const r = e.currentTarget.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty("--vt-x", `${x}px`);
      root.style.setProperty("--vt-y", `${y}px`);
      root.style.setProperty("--vt-r", `${radius}px`);
      document.startViewTransition(() => applyTheme(next));
      return;
    }
    root.classList.add("theme-switching");
    applyTheme(next);
    window.setTimeout(() => root.classList.remove("theme-switching"), 450);
  }

  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "label inline-flex min-h-10 min-w-10 items-center justify-center gap-2 overflow-hidden border border-line-strong px-2.5 text-fg transition-colors hover:border-accent hover:text-accent",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={reduce ? false : { y: 14, rotate: -45, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: -14, rotate: 45, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex"
        >
          <Icon aria-hidden className="size-4" />
        </motion.span>
      </AnimatePresence>
      {withLabel && <span>{next === "light" ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}
