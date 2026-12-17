"use client";

import { Check, ChevronDown, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import {
  contactSchema,
  NETLIFY_FORM_NAME,
  NETLIFY_FORM_PATH,
  type ContactInput,
  type ContactState,
} from "@/lib/contact";

const topics = contactSchema.shape.subject.options;
const MIN_FILL_MS = 3000;
const SEND_FAILED = "Your message couldn't be sent right now. Please try again or email me directly.";

/**
 * Contact form delivered by Netlify Forms. Validates with the shared Zod
 * schema, then POSTs URL-encoded data to the static form definition
 * (public/__forms.html). Success is shown only after Netlify accepts it.
 */
export function ContactForm() {
  const [state, setState] = useState<ContactState>({ status: "idle" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "success") track("form_submit", { form: "contact" });
    if (state.status === "error") track("form_error", { form: "contact" });
    if (state.status === "success" || state.status === "error") statusRef.current?.focus();
  }, [state]);

  function validateField(name: keyof ContactInput, value: string) {
    const r = contactSchema.shape[name].safeParse(value);
    setErrors((e) => ({ ...e, [name]: r.success ? undefined : r.error.issues[0]?.message }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const parsed = contactSchema.safeParse({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof ContactInput;
        fieldErrors[k] ??= issue.message;
      }
      setErrors(fieldErrors);
      setState({ status: "error", message: "Please check the highlighted fields." });
      return;
    }

    // Bots: honeypot filled, or a valid form completed implausibly fast.
    // Checked after validation so a person clicking early sees field errors, not a fake success.
    if (data.get("company_site") || Date.now() - startedAt.current < MIN_FILL_MS) {
      setState({ status: "success" });
      return;
    }

    setErrors({});
    setState({ status: "sending" });
    const body = new URLSearchParams({ "form-name": NETLIFY_FORM_NAME, company_site: "", ...parsed.data });
    try {
      const res = await fetch(NETLIFY_FORM_PATH, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        signal: AbortSignal.timeout(15_000),
      });
      setState(res.ok ? { status: "success" } : { status: "error", message: SEND_FAILED });
    } catch {
      setState({ status: "error", message: SEND_FAILED });
    }
  }

  if (state.status === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-accent/50 p-8 outline-none"
      >
        <Check aria-hidden className="size-6 text-accent" />
        <p className="mt-4 text-h3">Message sent. Thank you!</p>
        <p className="mt-2 text-muted">I&apos;ll get back to you at the email you provided.</p>
      </motion.div>
    );
  }

  const pending = state.status === "sending";

  const field = (name: keyof ContactInput) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      if (e.target.value) validateField(name, e.target.value);
    },
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      if (errors[name]) validateField(name, e.target.value);
    },
  });

  const inputCls = (name: keyof ContactInput) =>
    cn(
      "mt-2 block w-full border-b bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-subtle focus:border-accent",
      errors[name] ? "border-danger" : "border-line-strong",
    );

  // Space is always reserved so clearing an error never shifts the layout
  // (a shift between mousedown and mouseup would swallow the submit click).
  const err = (name: keyof ContactInput) => (
    <p id={`contact-${name}-error`} className="mt-2 min-h-5 text-sm text-danger">
      {errors[name] ?? ""}
    </p>
  );

  return (
    <form name={NETLIFY_FORM_NAME} onSubmit={onSubmit} noValidate className="space-y-6">
      <div ref={statusRef} tabIndex={-1} role="alert" className="outline-none">
        <AnimatePresence>
          {state.status === "error" && (
            <motion.p
              key={state.message}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border border-danger/50 p-4 text-sm text-danger"
            >
              {state.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Spam trap, hidden from people and assistive tech (also Netlify's honeypot field) */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company website
          <input type="text" name="company_site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label text-subtle">Name</label>
          <input {...field("name")} type="text" autoComplete="name" required className={inputCls("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="label text-subtle">Email</label>
          <input {...field("email")} type="email" autoComplete="email" required className={inputCls("email")} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="label text-subtle">Topic</label>
        <div className="relative">
          <select {...field("subject")} required className={cn(inputCls("subject"), "appearance-none pr-8")} defaultValue="">
            <option value="" disabled className="bg-surface">Choose a topic</option>
            {topics.map((t) => (
              <option key={t} value={t} className="bg-surface">{t}</option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-subtle" />
        </div>
        {err("subject")}
      </div>
      <div>
        <label htmlFor="contact-message" className="label text-subtle">Message</label>
        <textarea {...field("message")} rows={6} required className={cn(inputCls("message"), "resize-y")} />
        {err("message")}
      </div>
      <motion.button
        type="submit"
        disabled={pending}
        whileTap={{ scale: 0.98 }}
        className="inline-flex min-h-12 items-center gap-3 bg-accent-fill px-6 font-medium text-accent-fill-ink transition-colors hover:bg-fg hover:text-bg disabled:opacity-60"
      >
        {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {pending ? "Sending…" : "Send message"}
      </motion.button>
    </form>
  );
}
