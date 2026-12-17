import { z } from "zod";

/** Contact form fields. Names must match public/__forms.html (Netlify Forms detection). */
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
  | { status: "sending" }
  | { status: "success" }
  | { status: "error"; message: string };

/** Static path Netlify registers the form from, and the path submissions are POSTed to. */
export const NETLIFY_FORM_PATH = "/__forms.html";
export const NETLIFY_FORM_NAME = "contact";

/**
 * The form is shown only where it can deliver: Netlify sets NETLIFY=true
 * during its builds. In local dev it's shown for testing (submissions fail
 * with an honest error there, since only Netlify processes the POST).
 */
export function contactFormAvailable(showDrafts: boolean) {
  return process.env.NETLIFY === "true" || showDrafts;
}
