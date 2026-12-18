import { ArrowDown } from "lucide-react";
import portraitDark from "../../../public/images/profile/rajeev-mountains-duotone-dark.webp";
import portraitLight from "../../../public/images/profile/rajeev-mountains-duotone-light.webp";
import { NameWave } from "@/components/animations/NameWave";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroPortrait } from "@/components/sections/HeroPortrait";
import { HeroSearch } from "@/components/sections/HeroSearch";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { SHOW_DRAFTS } from "@/lib/drafts";
import { getSearchIndex } from "@/lib/search";
import { SITE_HOST } from "@/lib/url";

/**
 * Hero. Signature element: a working search box whose default result is
 * Rajeev himself — the brand idea (being findable) expressed literally.
 * Checks shown are true properties of this site, not invented metrics.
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
          <span className="flex min-w-0 flex-wrap items-center justify-end gap-x-3 gap-y-1">
            {site.availability && (
              <span className="flex items-center gap-2 text-fg">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {site.availability.label}
              </span>
            )}
            <span className="hidden sm:inline">27.7172° N, 85.3240° E</span>
          </span>
        </div>

        <div className="grid items-end gap-8 md:grid-cols-12">
          <div
            className="order-first mx-auto w-44 py-6 sm:w-52 md:order-last md:col-span-4 md:col-start-9 md:w-full md:max-w-[18rem] md:self-center md:justify-self-center md:py-0 lg:max-w-[19rem]"
            data-hero-fade
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <HeroPortrait
              src={portraitDark}
              lightSrc={portraitLight}
              alt="Rajeev Neupane standing on a rocky trail beneath snow-capped Himalayan peaks, toned in lime green"
            />
          </div>
          <h1 id="hero-title" className="font-display font-medium md:col-span-8">
            <NameWave>
              <span data-hero-line className="split-line name-line text-display" style={{ "--i": 0 } as React.CSSProperties}>
                <span>Rajeev</span>
              </span>
              <span data-hero-line className="split-line name-line text-display" style={{ "--i": 1 } as React.CSSProperties}>
                <span>
                  Neupane<span className="text-accent">.</span>
                </span>
              </span>
            </NameWave>
            <span data-hero-line className="split-line mt-5 text-h3 text-muted" style={{ "--i": 2 } as React.CSSProperties}>
              <span>{site.role}</span>
            </span>
          </h1>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-lead text-muted" data-hero-fade style={{ "--i": 1 } as React.CSSProperties}>
              I help organisations get found by the people already looking for them through{" "}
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

          <div className="min-w-0 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8" data-hero-fade>
            <HeroSearch
              index={getSearchIndex()}
              host={SITE_HOST}
              name={site.name}
              title={`${site.name} | ${site.role} in ${site.location.city}`}
            />
          </div>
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
