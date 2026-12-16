"use client";

import { track as vercelTrack } from "@vercel/analytics";

/**
 * Single entry point for custom events → GA4 (if consented & configured)
 * and Vercel Analytics. Keeps event names consistent and prevents
 * double-firing from multiple call sites.
 */
export type AnalyticsEvent =
  | "resume_download"
  | "contact_click"
  | "email_copy"
  | "outbound_click"
  | "project_view"
  | "form_submit"
  | "form_error";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const clean = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== undefined),
  ) as Record<string, string | number | boolean>;
  window.gtag?.("event", event, clean);
  try {
    vercelTrack(event, clean);
  } catch {
    /* analytics must never break the UI */
  }
}
