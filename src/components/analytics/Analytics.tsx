"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import { useEffect, useState } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
// Vercel's scripts are served by the Vercel edge only; skip them elsewhere.
const ON_VERCEL = Boolean(process.env.NEXT_PUBLIC_VERCEL_ENV);
const CONSENT_KEY = "rn-consent-v1";
type Consent = "granted" | "denied" | null;

/**
 * Analytics shell.
 * - Vercel Analytics + Speed Insights: cookieless, always on.
 * - GA4 + Microsoft Clarity: only if their IDs are configured AND the
 *   visitor accepts. No consent → nothing loads, no cookies are set.
 * - One delegated click listener emits events for `[data-track]` elements
 *   and outbound links, so components don't each need client JS.
 */
export function Analytics() {
  const needsConsent = Boolean(GA_ID || CLARITY_ID);
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY) as Consent;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once
    setConsent(stored === "granted" || stored === "denied" ? stored : null);
    setReady(true);
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button");
      if (!el) return;
      const event = el.dataset.track as AnalyticsEvent | undefined;
      if (event) {
        track(event, { label: el.dataset.trackLabel, href: el.getAttribute("href") ?? undefined });
        return;
      }
      if (el instanceof HTMLAnchorElement && el.host && el.host !== window.location.host && el.protocol.startsWith("http")) {
        track("outbound_click", { href: el.href, host: el.host });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  function decide(value: Exclude<Consent, null>) {
    localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  }

  return (
    <>
      {ON_VERCEL && (
        <>
          <VercelAnalytics />
          <SpeedInsights />
        </>
      )}

      {consent === "granted" && GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      {consent === "granted" && CLARITY_ID && (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(CLARITY_ID)});`}
        </Script>
      )}

      {needsConsent && ready && consent === null && (
        <div
          role="region"
          aria-label="Cookie preferences"
          className="fixed inset-x-3 bottom-3 z-60 border border-line-strong bg-surface p-5 sm:left-auto sm:max-w-md"
        >
          <p className="text-sm text-muted">
            I use optional analytics (Google Analytics, Microsoft Clarity) to understand how this site is used.
            They only load if you allow them.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => decide("granted")}
              className="min-h-10 bg-accent-fill px-4 text-sm font-medium text-accent-fill-ink hover:bg-fg hover:text-bg"
            >
              Allow analytics
            </button>
            <button
              type="button"
              onClick={() => decide("denied")}
              className="min-h-10 border border-line-strong px-4 text-sm hover:border-fg"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
