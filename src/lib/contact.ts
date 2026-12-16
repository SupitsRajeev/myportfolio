import { z } from "zod";

/** Shared between server action and client form. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  subject: z.enum(["Job opportunity", "SEO project", "Collaboration", "Other"], {
    error: "Please choose a topic.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so I can help.")
    .max(5000, "Message is too long (5,000 characters max)."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<keyof ContactInput, string>>; values?: Partial<Record<keyof ContactInput, string>> };

/** Server-only: delivery is enabled only when all three vars are set. */
export function contactDeliveryConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
}
