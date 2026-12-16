"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Fires one `project_view` per case-study visit (GA4 page_view is automatic). */
export function ProjectViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    track("project_view", { project: slug });
  }, [slug]);
  return null;
}
