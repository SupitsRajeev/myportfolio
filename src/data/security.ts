import type { FocusArea, PracticeEntry } from "@/types/content";

/**
 * Cybersecurity is presented as Rajeev's main area of study (confirmed
 * 2026-12-15: "study so far", plus labs/CTFs and some security work at
 * ThinkMove — details TBC). Focus areas describe WHAT he is studying,
 * not claimed professional experience.
 */
export const securityFocus: FocusArea[] = [
  {
    title: "Web application security",
    body: "How common web vulnerabilities work, how they are found and how they are fixed — studied through the OWASP Top 10 and hands-on labs.",
    topics: ["OWASP Top 10", "Injection", "Authentication", "Access control"],
  },
  {
    title: "Networks & traffic analysis",
    body: "Protocols, ports and packets: understanding what normal traffic looks like so that unusual traffic stands out.",
    topics: ["TCP/IP", "DNS", "Packet analysis", "Scanning"],
  },
  {
    title: "Website hardening",
    body: "The practical layer every site needs: HTTPS, security headers, update hygiene, backups and sensible access control.",
    topics: ["TLS / HTTPS", "Security headers", "CMS hygiene", "Least privilege"],
  },
  {
    title: "Where security meets SEO",
    body: "Hacked sites lose rankings. Spam injection, malicious redirects and browser warnings are search problems as much as security problems — and I work on both sides.",
    topics: ["Hacked-site signals", "Search Console security issues", "Safe Browsing", "Recovery"],
  },
];

/** Labs / CTF platforms — TBC: platform, username/rank, profile link. */
export const practice: PracticeEntry[] = [
  {
    draft: true,
    platform: "[TBC] Lab / CTF platform (e.g. TryHackMe, Hack The Box)",
    detail: "[TBC] Rooms or challenges completed, rank, or badges",
  },
];
