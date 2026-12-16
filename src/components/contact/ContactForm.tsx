"use client";

import { Check, ChevronDown, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact } from "@/app/contact/actions";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { contactSchema, type ContactInput, type ContactState } from "@/lib/contact";

const topics = contactSchema.shape.subject.options;

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [startedAt, setStartedAt] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- timestamp must be client-side
  useEffect(() => setStartedAt(String(Date.now())), []);

  useEffect(() => {
    if (state.status === "success") track("form_submit", { form: "contact" });
    if (state.status === "error") track("form_error", { form: "contact" });
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const errors = { ...(state.status === "error" ? state.fieldErrors : {}), ...clientErrors };
  const values = state.status === "error" ? state.values ?? {} : {};

  function validateField(name: keyof ContactInput, value: string) {
    const r = contactSchema.shape[name].safeParse(value);
    setClientErrors((e) => ({ ...e, [name]: r.success ? undefined : r.error.issues[0]?.message }));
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
        <p className="mt-4 text-h3">Message sent — thank you.</p>
        <p className="mt-2 text-muted">I&apos;ll get back to you at the email you provided.</p>
      </motion.div>
    );
  }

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
    defaultValue: values[name],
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
    <form action={action} noValidate className="space-y-6">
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

      {/* Spam traps — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company website
          <input type="text" name="company_site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="started_at" value={startedAt} />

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
        {/* key: remount so the kept value survives React's post-action form reset */}
        <div className="relative" key={values.subject ?? "empty"}>
        <select {...field("subject")} required className={cn(inputCls("subject"), "appearance-none pr-8")} defaultValue={values.subject ?? ""}>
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
        className="inline-flex min-h-12 items-center gap-3 bg-accent px-6 font-medium text-accent-ink transition-colors hover:bg-fg disabled:opacity-60"
      >
        {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {pending ? "Sending…" : "Send message"}
      </motion.button>
    </form>
  );
}
