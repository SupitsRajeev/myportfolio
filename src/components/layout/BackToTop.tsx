"use client";

import { ArrowUp } from "lucide-react";
import { motion } from "motion/react";

export function BackToTop() {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        // Move focus to the top for keyboard / screen-reader users.
        document.getElementById("top")?.focus({ preventScroll: true });
      }}
      className="label inline-flex min-h-11 items-center gap-2 border border-line-strong px-4 text-fg transition-colors hover:border-accent hover:text-accent"
    >
      Back to top <ArrowUp aria-hidden className="size-3.5" />
    </motion.button>
  );
}
