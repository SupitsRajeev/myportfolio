import type { Metadata } from "next";
import Link from "next/link";
import { Gamepad2, MountainSnow, Tv } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Certifications } from "@/components/sections/Certifications";
import { ContactCta } from "@/components/sections/ContactCta";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Tools } from "@/components/sections/Tools";
import { site } from "@/data/site";
import { pad } from "@/lib/format";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Rajeev Neupane, an SEO professional in Kathmandu who moved from technical support into SEO research and strategy, and is now focusing on cybersecurity.",
  path: "/about",
  type: "profile",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

const principles = [
  {
    title: "Start with the searcher",
    body: "Rankings are a means, not the goal. Every recommendation starts with what real people are trying to find and whether the page actually helps them.",
  },
  {
    title: "Fix the foundations first",
    body: "Great content can't perform on a site search engines struggle to crawl. Technical health comes before scale.",
  },
  {
    title: "Measure honestly",
    body: "Clear baselines, clean tracking and reports that show what changed, including what didn't work.",
  },
  {
    title: "Keep learning",
    body: "Search changes constantly. I treat every project as research and every result as data for the next decision.",
  },
];

// From LinkedIn profile PDF, structure confirmed by Rajeev 2026-12-16.
const education = [
  {
    qualification: "MSc Information Technology: Computer Networking & IT Security",
    institution: "Islington College, Kathmandu",
    period: "2025 – present",
  },
  {
    qualification: "BSc (Hons) Computer Science",
    institution: "London Metropolitan University, via Islington College",
    period: "2022 – 2025",
  },
];

// Confirmed by Rajeev 2026-12-16.
const hobbies = [
  { label: "Trekking & hiking", Icon: MountainSnow },
  { label: "Anime", Icon: Tv },
  { label: "Gaming", Icon: Gamepad2 },
];

const interests = ["Cybersecurity", "Web application security", "Networking", "Web development", "Artificial intelligence", "Machine learning", "Data analysis"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="From fixing systems to growing search."
        intro={
          <>
            I&apos;m {site.name}, an SEO professional based in {site.location.city}, {site.location.country}. My work sits
            where technical understanding, research and content meet.
          </>
        }
        crumbs={crumbs}
      />

      <Reveal as="section" aria-labelledby="journey-title" className="container-site section-stack">
        <SectionHeader index={1} eyebrow="Journey" id="journey-title" title="How I got here." />
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="prose-site md:col-span-7 md:col-start-4">
            <p data-reveal>
              My career began in technical support at ThinkMove Solutions: troubleshooting, documenting and learning how
              websites and systems behave when things go wrong. That curiosity about how things work led me to SEO.
            </p>
            <p data-reveal>
              As an SEO &amp; Research Analyst I spent my days in keyword data, competitor research and audits, learning
              to connect what people search for with what a site offers. As SEO Officer, I went on to plan and deliver
              SEO work across technical, on-page, content and local search.
            </p>
            <p data-reveal>
              Cybersecurity is where my focus is growing. Technical support showed me how systems fail; SEO showed me
              how visibility attracts attention, including the wrong kind. I&apos;m now studying security seriously,
              through coursework and hands-on labs, alongside interests in web development and AI/ML.
            </p>
            <p data-reveal>
              I write about where these fields meet in the{" "}
              <Link href="/blog" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                journal
              </Link>
              , from{" "}
              <Link
                href="/blog/hacked-website-seo"
                className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
              >
                spotting a hacked website through its SEO
              </Link>{" "}
              to{" "}
              <Link
                href="/blog/ai-hallucination-seo-content"
                className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
              >
                fact-checking AI-written content
              </Link>
              .
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="principles-title" className="container-site section-stack">
        <SectionHeader index={2} eyebrow="Philosophy" id="principles-title" title="How I work." />
        <ol className="mt-12 grid border-t border-l border-line sm:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title} data-reveal className="border-r border-b border-line p-6 md:p-10">
              <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
              <h3 className="mt-6 text-h3">{p.title}</h3>
              <p className="mt-3 text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" aria-labelledby="education-title" className="container-site section-end">
        <SectionHeader index={3} eyebrow="Learning" id="education-title" title="Education & interests." />
        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-4" data-reveal>
            <h3 className="label text-subtle">Education</h3>
            <ul className="mt-4 space-y-6">
              {education.map((e) => (
                <li key={e.qualification}>
                  <p className="text-xl">{e.qualification}</p>
                  <p className="mt-1 text-muted">
                    {e.institution} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4" data-reveal>
            <h3 className="label text-subtle">Interests</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((i) => (
                <li key={i} className="border border-line px-3 py-1.5 text-sm">
                  {i}
                </li>
              ))}
            </ul>
            <h3 className="label mt-10 text-subtle">Off the clock</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {hobbies.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon aria-hidden className="size-4 text-subtle transition-colors group-hover:text-accent" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <ExperienceTimeline index={4} />
      <Certifications index={5} />
      <Tools index={6} />

      {site.resumePath && (
        <div className="container-site pb-12">
          <ButtonLink href={site.resumePath} download icon="download" track="resume_download" trackLabel="about">
            Download CV
          </ButtonLink>
        </div>
      )}
      <ContactCta index={7} />
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </>
  );
}
