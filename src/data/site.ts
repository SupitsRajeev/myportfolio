import type { SiteConfig } from "@/types/content";

/**
 * Verified identity details only.
 * Fields left undefined/empty are hidden in the UI until supplied.
 * See PROJECT_PROGRESS.md → "Missing-information checklist".
 */
export const site: SiteConfig = {
  name: "Rajeev Neupane",
  shortName: "RN",
  role: "SEO & Digital Growth Professional",
  headline: "Making the right pages findable — and worth finding.",
  description:
    "Rajeev Neupane is an SEO and digital growth professional in Kathmandu, Nepal, working across technical SEO, content strategy, local SEO and analytics — with a background in technical support and a growing focus on cybersecurity.",
  location: { city: "Kathmandu", country: "Nepal", countryCode: "NP" },
  email: "neupanerajeev203@gmail.com", // public email from LinkedIn, approved 2026-12-16
  resumePath: undefined, // TBC — drop PDF into /public/resume and set path
  availability: { label: "Open to remote SEO, cybersecurity & AI work" },
  socials: [
    // From LinkedIn profile PDF (2026-12-16)
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rajeev-neupane-304481286", handle: "in/rajeev-neupane" },
  ],
  currentRole: undefined, // left ThinkMove Solutions Dec 2026; hero shows the latest role as "Previously"
};

export const navItems = [
  { label: "About", href: "/#about", section: "about" },
  { label: "Expertise", href: "/#expertise", section: "expertise" },
  { label: "Security", href: "/#security", section: "security" },
  { label: "Work", href: "/#work", section: "work" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Journal", href: "/blog", section: null },
] as const;
