import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Terminal } from "@/components/sections/Terminal";
import { DraftBadge, MaybeTbc } from "@/components/ui/DraftBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { securityFocus } from "@/data/security";
import { site } from "@/data/site";
import { getArticles, getCertifications, getPractice, getToolGroups } from "@/lib/content";
import { pad } from "@/lib/format";
import { securityHeaders } from "@/lib/security-headers";
import { SITE_HOST } from "@/lib/url";

/** Terminal output, taken from the same data the page renders. */
function terminalCommands() {
  return {
    help: [
      { label: "whoami", text: "who I am" },
      { label: "headers", text: "security headers this site sends" },
      { label: "focus", text: "what I'm studying" },
      { label: "tools", text: "what I work with" },
      { label: "certs", text: "certifications" },
      { label: "articles", text: "what I've written" },
      { label: "contact", text: "how to reach me" },
      { label: "clear", text: "empty the screen" },
    ],
    whoami: [{ text: site.description }],
    headers: securityHeaders.map((h) => ({ label: h.key.toLowerCase(), text: h.value })),
    focus: securityFocus.map((f) => ({ label: f.title, text: f.topics.join(", ") })),
    tools: getToolGroups().map((g) => ({ label: g.category, text: g.tools.map((t) => t.name).join(", ") })),
    certs: getCertifications().map((c) => ({ label: c.issuer, text: c.name })),
    articles: getArticles().map((a) => ({ text: a.title, href: `/blog/${a.slug}` })),
    contact: [
      ...(site.availability ? [{ text: site.availability.label }] : []),
      { text: "Send me a message", href: "/contact" },
    ],
  };
}

/**
 * Cybersecurity section. Signature element: the real security headers this
 * site sends (same constant that configures the server), shown in a small
 * working terminal — a claim the visitor can verify themselves.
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
            <li key={area.title} data-reveal data-spot className="spot flex flex-col border-r border-b border-line p-6 md:p-8">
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
            <div data-reveal>
              <Terminal host={SITE_HOST} commands={terminalCommands()} />
            </div>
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
