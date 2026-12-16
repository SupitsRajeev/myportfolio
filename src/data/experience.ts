import type { Experience } from "@/types/content";

/**
 * Verified: organisation, role titles, order, dates (LinkedIn profile PDF, 2026-12-16).
 * TBC: employment type, responsibilities, achievements.
 */
export const experience: Experience[] = [
  {
    organisation: "ThinkMove Solutions",
    location: "Kupondole, Lalitpur, Nepal",
    roles: [
      {
        title: "SEO Officer",
        start: "2025-09",
        end: "2026-12", // Rajeev has left ThinkMove (confirmed 2026-12-16)
        skills: ["Technical SEO", "Content Strategy", "Local SEO", "Google Search Console", "GA4"],
        responsibilities: [
          "[TBC] Key responsibilities as SEO Officer.",
          "[TBC] Security-related work (e.g. website hardening, hacked-site cleanup, HTTPS/SSL).",
        ],
        achievements: ["[TBC] Verified achievements (with source)."],
      },
      {
        title: "SEO & Research Analyst",
        start: "2024-12",
        end: "2025-09",
        skills: ["Keyword Research", "On-page SEO", "Competitor Analysis", "Reporting"],
        responsibilities: ["[TBC] Key responsibilities as SEO & Research Analyst."],
      },
      {
        title: "Technical Support",
        start: "2024-09",
        end: "2024-12",
        skills: ["Technical Support", "Troubleshooting", "Documentation", "IT Systems"],
        responsibilities: [
          "[TBC] Key responsibilities as Technical Support.",
          "[TBC] Systems, tools or user issues you supported.",
        ],
      },
    ],
  },
];
