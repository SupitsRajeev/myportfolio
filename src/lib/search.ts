import { navItems, site } from "@/data/site";
import { securityFocus } from "@/data/security";
import { services } from "@/data/services";
import { getArticles, getCertifications, getFeaturedProjects, getToolGroups } from "@/lib/content";

export type SearchEntry = {
  title: string;
  href: string;
  path: string;
  description: string;
  /** Extra words that should match but are not shown. */
  keywords: string;
};

/**
 * Index for the hero search. Built on the server from the same data the
 * pages render, so every result is real, published content.
 */
export function getSearchIndex(): SearchEntry[] {
  const tools = getToolGroups().flatMap((g) => g.tools.map((t) => t.name));
  const certs = getCertifications();
  const has = (section: string) => navItems.some((n) => n.section === section);

  return [
    ...services.map((s) => ({
      title: s.title,
      href: "/#expertise",
      path: "expertise",
      description: s.description,
      keywords: s.deliverables.join(" "),
    })),
    ...getArticles().map((a) => ({
      title: a.seoTitle ?? a.title,
      href: `/blog/${a.slug}`,
      path: "journal",
      description: a.description,
      keywords: `${a.title} ${a.category} article blog`,
    })),
    ...securityFocus.map((f) => ({
      title: f.title,
      href: "/#security",
      path: "security",
      description: f.body,
      keywords: `${f.topics.join(" ")} cybersecurity cyber`,
    })),
    ...getFeaturedProjects().map((p) => ({
      title: p.title,
      href: `/work/${p.slug}`,
      path: "work",
      description: p.summary,
      keywords: `${p.industry} ${p.services.join(" ")} project case study`,
    })),
    {
      title: `About ${site.name}`,
      href: "/about",
      path: "about",
      description: site.description,
      keywords: "who bio education background",
    },
    {
      title: "Tools I work with",
      href: "/#tools",
      path: "tools",
      description: tools.join(", "),
      keywords: "toolkit software stack",
    },
    ...(has("experience")
      ? [
          {
            title: "Experience",
            href: "/#experience",
            path: "experience",
            description: "Roles so far, from technical support to SEO.",
            keywords: "job career history work thinkmove",
          },
        ]
      : []),
    ...(certs.length
      ? [
          {
            title: "Certifications",
            href: "/#certifications",
            path: "certifications",
            description: certs.map((c) => c.name).join(", "),
            keywords: `certificate credentials ${certs.map((c) => c.issuer).join(" ")}`,
          },
        ]
      : []),
    {
      title: `Contact ${site.name}`,
      href: "/contact",
      path: "contact",
      description: site.availability?.label ?? "Get in touch.",
      keywords: "hire email message available remote linkedin",
    },
  ];
}
