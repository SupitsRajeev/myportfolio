import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    id: "seo-strategy",
    title: "SEO Strategy",
    description:
      "A search plan tied to business goals, not vanity rankings. I map what your audience searches for, where you can realistically win, and the order of work that moves revenue-relevant pages first.",
    deliverables: ["Search opportunity audit", "Prioritised roadmap", "KPI framework"],
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Making sure search engines can crawl, render and index the pages that matter. Site architecture, internal linking, Core Web Vitals, structured data and the fixes developers can actually ship.",
    deliverables: ["Crawl & indexation audit", "Structured data", "Core Web Vitals review"],
  },
  {
    id: "content-strategy",
    title: "Content Strategy",
    description:
      "Content planned around search intent and topical depth. Briefs that writers can follow, clusters that build authority, and refreshes that bring decaying pages back.",
    deliverables: ["Keyword & intent research", "Topic clusters", "Content briefs"],
  },
  {
    id: "organic-growth",
    title: "Organic Growth",
    description:
      "Compounding traffic that keeps working after the campaign ends. On-page optimisation, conversion-aware landing pages and steady iteration based on what the data says.",
    deliverables: ["On-page optimisation", "Landing page improvements", "Growth experiments"],
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Visibility where proximity matters. Google Business Profile, local landing pages, citations and reviews — structured so service businesses show up for the people near them.",
    deliverables: ["Business Profile optimisation", "Location pages", "Citation consistency"],
  },
  {
    id: "analytics-reporting",
    title: "Analytics & Reporting",
    description:
      "Measurement you can trust and decisions you can explain. Clean GA4 and Search Console setups, event tracking, and reports that show what changed and why.",
    deliverables: ["GA4 & Search Console setup", "Event tracking", "Performance reporting"],
  },
];
