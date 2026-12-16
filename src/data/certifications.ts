import type { Certification } from "@/types/content";

/**
 * Certifications — copied exactly as they appear on LinkedIn / the issuer.
 * Only add entries Rajeev supplies. Each needs at least name + issuer;
 * add `url` (verification link) wherever one exists.
 */
export const certifications: Certification[] = [
  // Names copied exactly from the LinkedIn profile PDF (2026-12-16).
  // Issue dates and credential links TBC.
  {
    name: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    category: "Cloud",
  },
  {
    name: "AWS Academy Graduate – AWS Academy Data Center Technician",
    issuer: "Amazon Web Services (AWS)",
    category: "Cloud",
  },
  {
    name: "Foundations of Cybersecurity",
    issuer: "Google (Coursera)", // confirmed by Rajeev 2026-12-16
    category: "Security",
  },
  {
    name: "Introduction to Network Analysis",
    issuer: "Security Blue Team", // Rajeev: "Blue labs" (2026-12-16)
    category: "Security",
  },
];
