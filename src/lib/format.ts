const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-03" → "Mar 2025"; "2025-03-14" → "14 Mar 2025"; "present" → "Present" */
export function formatDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  if (iso === "present") return "Present";
  const [y, m, d] = iso.split("-").map(Number);
  if (!m) return String(y);
  const base = `${months[m - 1]} ${y}`;
  return d ? `${d} ${base}` : base;
}

export function formatPeriod(start?: string, end?: string): string | undefined {
  if (!start && !end) return undefined;
  if (!start) return end === "present" ? "Current" : formatDate(end);
  return `${formatDate(start)} – ${formatDate(end ?? "present")}`;
}

export const pad = (n: number) => String(n).padStart(2, "0");
