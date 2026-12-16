import type { CaseStudySection, Project } from "@/types/content";

/**
 * ALL projects are drafts until Rajeev confirms: permission to disclose,
 * his role, period, approach, screenshots and any verified results.
 *
 * Do not add metrics without a source. The Bankrate Nepal "+488% organic
 * traffic in two months" figure stays OUT until timeframe, measurement
 * source, baseline and client permission are confirmed.
 */

const tbc = (heading: string, prompt: string): CaseStudySection => ({
  heading,
  body: [`[TBC] ${prompt}`],
});

const caseStudyTemplate = (client: string): Project["caseStudy"] => ({
  overview: tbc("Overview", `What ${client} does, the scope of the engagement and Rajeev's role.`),
  objectives: tbc("Business objectives", "What the business needed search to achieve."),
  challenges: tbc("Initial challenges", "The state of the site and search visibility at the start."),
  research: tbc("Research & analysis", "Audits, keyword research and competitor analysis performed."),
  approach: tbc("Strategic approach", "The strategy chosen and why."),
  implementation: tbc("Implementation", "What was actually shipped, in what order."),
  results: tbc("Results & performance", "Verified outcomes with source, baseline and timeframe."),
  learnings: tbc("Key learnings", "What worked, what didn't, what you'd do next."),
});

export const projects: Project[] = [
  {
    slug: "bankrate-nepal",
    draft: true,
    title: "Bankrate Nepal",
    client: "Bankrate Nepal",
    industry: "Finance",
    category: "SEO Strategy",
    services: ["SEO Strategy", "Technical SEO", "Content Strategy"],
    summary: "[TBC] One-sentence summary of the Bankrate Nepal SEO engagement.",
    featured: true,
    caseStudy: caseStudyTemplate("Bankrate Nepal"),
  },
  {
    slug: "uniglobe-college",
    draft: true,
    title: "Uniglobe College",
    client: "Uniglobe College",
    industry: "Education",
    category: "Technical SEO",
    services: ["Technical SEO", "On-page SEO", "Local SEO"],
    summary: "[TBC] One-sentence summary of the Uniglobe College SEO engagement.",
    featured: true,
    caseStudy: caseStudyTemplate("Uniglobe College"),
  },
  {
    slug: "ndis-local-seo",
    draft: true,
    title: "NDIS Local SEO",
    client: "NDIS service providers (name TBC)",
    industry: "Disability services",
    category: "Local SEO",
    services: ["Local SEO", "Google Business Profile", "Content Strategy"],
    summary: "[TBC] Summary of the selected NDIS local SEO projects.",
    featured: true,
    caseStudy: caseStudyTemplate("the NDIS providers"),
  },
];
