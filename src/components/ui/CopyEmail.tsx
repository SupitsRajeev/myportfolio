"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/** Email as a mailto link + a copy button with an announced confirmation. */
export function CopyEmail({ email, className, large }: { email: string; className?: string; large?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      track("email_copy", { location: large ? "contact" : "footer" });
    } catch {
      setState("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}>
      <a
        href={`mailto:${email}`}
        data-track="contact_click"
        data-track-label="email"
        className={cn(
          "font-display tracking-tight underline decoration-line-strong underline-offset-[0.2em] transition-colors hover:text-accent hover:decoration-accent",
          large ? "text-h3" : "text-base",
        )}
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="label inline-flex min-h-10 items-center gap-2 border border-line px-3 text-muted transition-colors hover:border-fg hover:text-fg"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state}
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2"
          >
            {state === "copied" ? <Check aria-hidden className="size-3.5 text-accent" /> : <Copy aria-hidden className="size-3.5" />}
            {state === "copied" ? "Copied" : state === "error" ? "Copy failed" : "Copy email"}
          </motion.span>
        </AnimatePresence>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? "Email address copied to clipboard" : state === "error" ? "Could not copy. Select the address to copy it manually." : ""}
      </span>
    </div>
  );
}
