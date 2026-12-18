import type { ToolGroup } from "@/types/content";

/**
 * Only tools Rajeev genuinely uses. Entries marked draft are suggestions
 * awaiting confirmation and are hidden in production.
 */
export const toolGroups: ToolGroup[] = [
  {
    category: "Analytics",
    tools: [{ name: "Google Analytics 4" }, { name: "Google Search Console" }],
  },
  {
    category: "SEO & Research",
    tools: [
      { name: "Ahrefs" },
      { name: "Semrush" },
      { name: "Screaming Frog" },
      { name: "PageSpeed Insights", draft: true },
    ],
  },
  {
    category: "Development",
    tools: [
      { name: "HTML & CSS" },
      { name: "WordPress" },
      { name: "Python" },
    ],
  },
  {
    category: "Security",
    tools: [
      { name: "Kali Linux" },
      { name: "Nmap" },
      { name: "Wireshark" },
      { name: "Burp Suite" },
      { name: "Metasploit" },
    ],
  },
  {
    category: "IT & Support",
    tools: [
      { name: "Windows & macOS troubleshooting" },
      { name: "Networking basics" },
      { name: "Ticketing / helpdesk tools" },
    ],
  },
  {
    // The stack of this repo (see package.json, netlify.toml)
    category: "This site is built with",
    tools: [
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "GSAP" },
      { name: "Git & GitHub" },
      { name: "Netlify" },
    ],
  },
  {
    category: "Productivity",
    tools: [{ name: "Google Workspace", draft: true }, { name: "Notion", draft: true }],
  },
];
