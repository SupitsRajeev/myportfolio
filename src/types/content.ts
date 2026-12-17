/**
 * Content model.
 *
 * Shapes map 1:1 onto future Sanity document types (project, experience,
 * service, tool, client, article). Anything not yet verified by Rajeev is
 * marked `draft: true` (whole entry) or left `undefined` (single field).
 * Draft entries are rendered only when drafts are enabled (see lib/content).
 */

export type ISODate = string; // "2025-03" or "2025-03-14"

export interface Draftable {
  /** true = placeholder / unverified. Hidden in production. */
  draft?: boolean;
}

export interface Link {
  label: string;
  href: string;
}

export interface SocialLink extends Link {
  /** Short handle shown in UI, e.g. "in/rajeevneupane" */
  handle?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  description: string;
  location: { city: string; country: string; countryCode: string };
  /** Public contact email. undefined = not supplied yet → UI hidden. */
  email?: string;
  /** Path under /public, e.g. "/resume/rajeev-neupane-cv.pdf". undefined = hidden. */
  resumePath?: string;
  /** null = not confirmed → indicator hidden. */
  availability: null | { label: string };
  socials: SocialLink[];
  currentRole?: { title: string; organisation: string };
}

export interface Metric extends Draftable {
  value: string;
  label: string;
  /** Where the number comes from, e.g. "Google Search Console, Jan–Mar 2025" */
  source?: string;
}

export interface CaseStudySection {
  heading: string;
  body: string[]; // paragraphs
  bullets?: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface Project extends Draftable {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: ProjectCategory;
  services: string[];
  year?: string;
  role?: string;
  summary: string;
  thumbnail?: GalleryImage;
  /** Only verified, permission-cleared outcomes. */
  outcome?: Metric;
  featured?: boolean;
  externalUrl?: string;
  caseStudy: {
    overview: CaseStudySection;
    objectives: CaseStudySection;
    challenges: CaseStudySection;
    research: CaseStudySection;
    approach: CaseStudySection;
    implementation: CaseStudySection;
    results: CaseStudySection & { metrics?: Metric[] };
    learnings: CaseStudySection;
  };
  gallery?: GalleryImage[];
}

export type ProjectCategory = "SEO Strategy" | "Technical SEO" | "Local SEO" | "Content Strategy";

export interface Role extends Draftable {
  title: string;
  start?: ISODate;
  end?: ISODate | "present";
  type?: string;
  summary?: string;
  responsibilities?: string[];
  achievements?: string[];
  skills: string[];
}

export interface Experience extends Draftable {
  organisation: string;
  url?: string;
  location?: string;
  /** Roles, most recent first. */
  roles: Role[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface Tool extends Draftable {
  name: string;
}

export interface ToolGroup {
  category: string;
  tools: Tool[];
}

export interface Client extends Draftable {
  name: string;
  /** Logo under /public/images/clients. Only with written permission. */
  logo?: string;
  /** Intrinsic size of the logo file (px), so the marquee can measure before load. */
  logoSize?: [width: number, height: number];
  url?: string;
  permission: boolean;
}

export interface ArticleMeta extends Draftable {
  slug: string;
  /** On-page H1. Can be long and conversational. */
  title: string;
  /** `<title>` tag text, keyword first; the layout appends " | Rajeev Neupane". Falls back to `title`. */
  seoTitle?: string;
  /** Short label for breadcrumbs and compact links. Falls back to `title`. */
  shortTitle?: string;
  /** Meta description, about 150 characters. Also the intro under the H1. */
  description: string;
  /** Rendered as the article's FAQ section and as FAQPage JSON-LD (plain text, so both match). */
  faqs?: { question: string; answer: string }[];
  category: string;
  publishedAt: ISODate;
  updatedAt?: ISODate;
  image?: GalleryImage;
  tags?: string[];
}

export interface Article extends ArticleMeta {
  readingMinutes: number;
  toc: { id: string; text: string; level: 2 | 3 }[];
}

export type CertificationCategory = "Security" | "Cloud" | "SEO & Analytics" | "IT & Support" | "Other";

export interface Certification extends Draftable {
  name: string;
  issuer: string;
  category: CertificationCategory;
  issued?: ISODate;
  expires?: ISODate;
  credentialId?: string;
  /** Public verification link (Credly, issuer page, etc.) */
  url?: string;
}

export interface FocusArea {
  title: string;
  body: string;
  topics: string[];
}

export interface PracticeEntry extends Draftable {
  platform: string;
  detail: string;
  url?: string;
}
