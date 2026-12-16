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
      { name: "HTML & CSS", draft: true },
      { name: "WordPress", draft: true },
      { name: "Python", draft: true },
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
      { name: "Windows & macOS troubleshooting", draft: true },
      { name: "Networking basics", draft: true },
      { name: "Ticketing / helpdesk tools", draft: true },
    ],
  },
  {
    category: "Productivity",
    tools: [{ name: "Google Workspace", draft: true }, { name: "Notion", draft: true }],
  },
];
