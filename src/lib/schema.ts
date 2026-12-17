import { site } from "@/data/site";
import { getCertifications } from "@/lib/content";
import type { Article, Project } from "@/types/content";
import { absoluteUrl, SITE_URL } from "@/lib/url";

/**
 * JSON-LD builders. Every property reflects content visible on the page.
 * Properties whose source data is missing are omitted, never guessed.
 */

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;

export function personSchema() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: SITE_URL,
    jobTitle: site.currentRole?.title,
    ...(site.currentRole
      ? { worksFor: { "@type": "Organization", name: site.currentRole.organisation } }
      : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    knowsAbout: [
      "Search Engine Optimisation",
      "Technical SEO",
      "Content Strategy",
      "Local SEO",
      "Google Analytics",
      "Google Search Console",
      "Cybersecurity",
      "Web Application Security",
      "Technical Support",
    ],
    ...(() => {
      // Only published (non-draft) certifications, mirroring what the page shows.
      const creds = getCertifications().filter((c) => !c.draft);
      return creds.length
        ? {
            hasCredential: creds.map((c) => ({
              "@type": "EducationalOccupationalCredential",
              name: c.name,
              credentialCategory: "certificate",
              recognizedBy: { "@type": "Organization", name: c.issuer },
              ...(c.issued ? { dateCreated: c.issued } : {}),
              ...(c.url ? { url: c.url } : {}),
            })),
          }
        : {};
    })(),
    ...(site.email ? { email: `mailto:${site.email}` } : {}),
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: SITE_URL,
    name: site.name,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(article: Article) {
  const url = absoluteUrl(`/blog/${article.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@id": personId },
    publisher: { "@id": personId },
    mainEntityOfPage: url,
    url,
    inLanguage: "en",
    articleSection: article.category,
    timeRequired: `PT${article.readingMinutes}M`,
    ...(article.tags?.length ? { keywords: article.tags.join(", ") } : {}),
    image: article.image
      ? {
          "@type": "ImageObject",
          url: absoluteUrl(article.image.src),
          width: article.image.width,
          height: article.image.height,
          caption: article.image.caption ?? article.image.alt,
        }
      : `${url}/opengraph-image`,
    isPartOf: { "@id": websiteId },
  };
}

/** FAQPage for an article's visible FAQ section (question/answer text matches the page exactly). */
export function faqSchema(article: Article) {
  if (!article.faqs?.length) return null;
  const url = absoluteUrl(`/blog/${article.slug}`);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    isPartOf: { "@id": websiteId },
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function caseStudySchema(project: Project) {
  return {
    "@type": "CreativeWork",
    name: `${project.title}: case study`,
    description: project.summary,
    url: absoluteUrl(`/work/${project.slug}`),
    creator: { "@id": personId },
    about: project.services,
    ...(project.year ? { dateCreated: project.year } : {}),
    isPartOf: { "@id": websiteId },
  };
}

export function graph(...nodes: (object | null)[]) {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}
