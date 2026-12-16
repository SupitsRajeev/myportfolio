import Image from "next/image";
import { ArrowDown, Check } from "lucide-react";
import portrait from "../../../public/images/rajeev-mountains.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { SHOW_DRAFTS } from "@/lib/drafts";
import { SITE_HOST } from "@/lib/url";

/**
 * Hero. Signature element: a search-result "snippet" of Rajeev himself —
 * the brand idea (being findable) expressed literally. Checks shown in the
 * snippet are true properties of this site, not invented metrics.
 */
export function Hero() {
  const latest = experience[0] && { organisation: experience[0].organisation, role: experience[0].roles[0] };
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-svh flex-col pt-(--header-h)">
      {/* Background grid — 12 hairline columns, decorative */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="container-site grid h-full grid-cols-4 md:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={`border-l border-line/40 ${i >= 4 ? "hidden md:block" : ""} last:border-r`} />
          ))}
        </div>
      </div>

      <div className="container-site flex flex-1 flex-col justify-between gap-12 pt-10 pb-8 md:pt-16">
        <div className="label flex flex-wrap items-center justify-between gap-4 text-subtle" data-hero-fade style={{ "--i": 0 } as React.CSSProperties}>
          <span>Portfolio / Index</span>
          <span className="flex items-center gap-3">
            {site.availability && (
              <span className="flex items-center gap-2 text-fg">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {site.availability.label}
              </span>
            )}
            <span>27.7172° N, 85.3240° E</span>
          </span>
        </div>

        <div className="grid items-end gap-8 md:grid-cols-12">
          <figure
            className="order-first w-36 sm:w-44 md:order-last md:col-span-4 md:col-start-9 md:w-full md:max-w-[17rem] md:justify-self-end lg:col-span-3 lg:col-start-10"
            data-hero-fade
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <div className="rounded-[50%] border border-line p-1.5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[50%]">
              <Image
                src={portrait}
                alt="Rajeev Neupane standing on a rocky trail beneath snow-capped Himalayan peaks, in black and white"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 12rem"
                className="object-cover object-[50%_65%] grayscale"
              />
            </div>
            </div>
            <figcaption className="label mt-3 flex justify-center gap-3 text-subtle">
              <span>Himalaya, Nepal</span>
              <span aria-hidden>·</span>
              <span>RN</span>
            </figcaption>
          </figure>
          <h1 id="hero-title" className="font-display font-medium md:col-span-8">
            <span data-hero-line className="split-line text-display" style={{ "--i": 0 } as React.CSSProperties}>
              <span>Rajeev</span>
            </span>
            <span data-hero-line className="split-line text-display" style={{ "--i": 1 } as React.CSSProperties}>
              <span>
                Neupane<span className="text-accent">.</span>
              </span>
            </span>
            <span data-hero-line className="split-line mt-5 text-h3 text-muted" style={{ "--i": 2 } as React.CSSProperties}>
              <span>{site.role}</span>
            </span>
          </h1>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-lead text-muted" data-hero-fade style={{ "--i": 1 } as React.CSSProperties}>
              I help organisations get found by the people already looking for them — through{" "}
              <span className="text-fg">technical SEO</span>, <span className="text-fg">search-led content</span> and{" "}
              <span className="text-fg">analytics</span> that turn rankings into decisions and decisions into organic growth.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3" data-hero-fade style={{ "--i": 2 } as React.CSSProperties}>
              <ButtonLink href="/#work">Explore work</ButtonLink>
              {site.resumePath ? (
                <ButtonLink
                  href={site.resumePath}
                  variant="ghost"
                  icon="download"
                  download
                  track="resume_download"
                  trackLabel="hero"
                >
                  Download CV
                </ButtonLink>
              ) : (
                SHOW_DRAFTS && <DraftBadge className="ml-1" />
              )}
            </div>
          </div>

          <figure
            className="border border-line bg-surface/80 p-5 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8"
            data-hero-fade
          >
            <figcaption className="label mb-4 flex justify-between text-subtle">
              <span>Search result preview</span>
              <span aria-hidden>01</span>
            </figcaption>
            <div className="flex items-center gap-3">
              <span aria-hidden className="grid size-7 place-items-center rounded-full bg-surface-2 font-mono text-[0.625rem]">
                RN
              </span>
              <div className="text-xs leading-tight">
                <p className="text-fg">{site.name}</p>
                <p className="text-subtle">
                  {SITE_HOST} › about
                </p>
              </div>
            </div>
            <p className="mt-3 font-display text-xl leading-snug tracking-tight text-serp">
              {site.name} — {site.role} in {site.location.city}
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Technical SEO, content strategy, local SEO and analytics — planned around how people actually search, and measured by what it changes.
            </p>
            <ul className="label mt-4 flex flex-wrap gap-x-4 gap-y-2 text-subtle">
              {["Indexed", "Mobile-friendly", "Structured data"].map((c) => (
                <li key={c} className="flex items-center gap-1.5">
                  <Check aria-hidden className="size-3 text-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </figure>
        </div>

        <div className="flex items-end gap-6 border-t border-line pt-5" data-hero-fade style={{ "--i": 3 } as React.CSSProperties}>
          <dl className="grid flex-1 grid-cols-2 gap-6 md:grid-cols-3">
          <div>
            <dt className="label text-subtle">Based in</dt>
            <dd className="mt-1 text-sm">
              {site.location.city}, {site.location.country}
            </dd>
          </div>
          {site.currentRole ? (
            <div>
              <dt className="label text-subtle">Currently</dt>
              <dd className="mt-1 text-sm">
                {site.currentRole.title}, {site.currentRole.organisation}
              </dd>
            </div>
          ) : (
            latest && (
              <div>
                <dt className="label text-subtle">Previously</dt>
                <dd className="mt-1 text-sm">
                  {latest.role.title}, {latest.organisation}
                </dd>
              </div>
            )
          )}
          <div className="hidden md:block">
            <dt className="label text-subtle">Focus</dt>
            <dd className="mt-1 text-sm">SEO · Analytics · Cybersecurity</dd>
          </div>
          
        </dl>
          <div className="flex shrink-0 items-end justify-end">
            <a href="#clients" className="label group inline-flex items-center gap-2 text-subtle hover:text-fg">
              Scroll
              <ArrowDown aria-hidden className="size-3.5 transition-transform group-hover:translate-y-0.5 motion-safe:animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
