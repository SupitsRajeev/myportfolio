import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { DraftBadge, MaybeTbc } from "@/components/ui/DraftBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { securityFocus } from "@/data/security";
import { getPractice } from "@/lib/content";
import { pad } from "@/lib/format";
import { securityHeaders } from "@/lib/security-headers";
import { SITE_HOST } from "@/lib/url";

/**
 * Cybersecurity section. Signature element: the real security headers this
 * site sends (same constant that configures the server), shown as a
 * terminal readout — a claim the visitor can verify themselves.
 */
export function Security({ index = 4 }: { index?: number }) {
  const practice = getPractice();
  return (
    <section id="security" aria-labelledby="security-title" className="section container-site">
      <Reveal>
        <SectionHeader
          index={index}
          eyebrow="Security"
          id="security-title"
          title={
            <>
              Visibility makes a site a target<span className="text-accent">.</span>
            </>
          }
          intro={
            <>
              Alongside SEO, cybersecurity is my main area of study. Technical support and search work taught me how websites break
              and how they get found. Security is learning how they get attacked, and how to stop it. Read more in{" "}
              <Link
                href="/blog/hacked-website-seo"
                className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
              >
                when a hacked website stops ranking
              </Link>
              .
            </>
          }
        />
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal as="ol" className="grid min-w-0 self-start border-t border-l border-line sm:grid-cols-2 lg:col-span-7">
          {securityFocus.map((area, i) => (
            <li key={area.title} data-reveal className="flex flex-col border-r border-b border-line p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
                <span className="label border border-line px-2 py-0.5 text-[0.625rem] text-subtle">Studying</span>
              </div>
              <h3 className="mt-6 font-display text-2xl tracking-tight">{area.title}</h3>
              <p className="mt-3 flex-1 text-sm text-muted">{area.body}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${area.title} topics`}>
                {area.topics.map((t) => (
                  <li key={t} className="label px-1.5 py-0.5 text-[0.625rem] text-subtle ring-1 ring-line">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </Reveal>

        <div className="min-w-0 space-y-10 lg:col-span-5">
          <Reveal>
            <figure data-reveal className="border border-line bg-surface font-mono text-[0.8125rem] leading-relaxed">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span aria-hidden className="size-2.5 rounded-full bg-line-strong" />
                <span aria-hidden className="size-2.5 rounded-full bg-line-strong" />
                <span aria-hidden className="size-2.5 rounded-full bg-line-strong" />
                <span className="label ml-2 text-subtle">response headers</span>
              </div>
              <div className="overflow-x-auto p-5" tabIndex={0} role="region" aria-label="Security headers sent by this site">
                <p className="text-subtle">
                  <span className="text-accent">$</span> curl -sI https://{SITE_HOST}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {securityHeaders.map((h) => (
                    <li key={h.key} className="flex gap-2 whitespace-nowrap">
                      <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-accent" />
                      <span>
                        <span className="text-fg">{h.key.toLowerCase()}</span>
                        <span className="text-subtle">: {h.value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption className="border-t border-line px-5 py-3 font-sans text-xs text-muted">
                The security headers this site actually sends. Check them in your browser&apos;s dev tools.
              </figcaption>
            </figure>
          </Reveal>

          {practice.length > 0 && (
            <Reveal>
              <h3 className="label text-subtle" data-reveal>
                Hands-on practice
              </h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {practice.map((p) => (
                  <li key={p.platform} data-reveal className="py-4">
                    <p className="flex flex-wrap items-center gap-3 font-display text-lg tracking-tight">
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                          <MaybeTbc text={p.platform} />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <MaybeTbc text={p.platform} />
                      )}
                      <DraftBadge show={!!p.draft} />
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      <MaybeTbc text={p.detail} />
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
