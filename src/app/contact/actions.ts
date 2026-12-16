"use server";

import { headers } from "next/headers";
import { contactDeliveryConfigured, contactSchema, type ContactState } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
// Best-effort, per-instance limiter. For stronger protection add Vercel
// Firewall rate limiting or Cloudflare Turnstile (see README).
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // Spam: honeypot + minimum fill time. Respond like success so bots learn nothing.
  const honeypot = String(formData.get("company_site") ?? "");
  const startedAt = Number(formData.get("started_at") ?? 0);
  if (honeypot || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "success" };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0]);
      fieldErrors[k] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many messages in a short time. Please try again later.", values };
  }

  if (!contactDeliveryConfigured()) {
    return { status: "error", message: "The contact form isn't connected yet. Please use email or LinkedIn instead.", values };
  }

  const { name, email, subject, message } = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `[Portfolio] ${subject} from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${subject}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact delivery failed", res.status, await res.text().catch(() => ""));
      return { status: "error", message: "Your message couldn't be sent right now. Please try again or email me directly.", values };
    }
  } catch (err) {
    console.error("Contact delivery error", err);
    return { status: "error", message: "Your message couldn't be sent right now. Please try again or email me directly.", values };
  }

  return { status: "success" };
}
