/**
 * Drafts (unverified placeholders) render in development and on any
 * deployment with NEXT_PUBLIC_SHOW_DRAFTS=true. Production never shows them
 * unless explicitly enabled. Safe to import from client components.
 */
export const SHOW_DRAFTS =
  process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true" ||
  (process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_SHOW_DRAFTS !== "false");

export const isTbc = (s?: string | null) => !!s && /^\[TBC\]/.test(s);
