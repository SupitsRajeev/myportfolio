import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { DraftBadge, MaybeTbc } from "@/components/ui/DraftBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCertifications } from "@/lib/content";
import { formatDate } from "@/lib/format";

/** Certifications — rendered only when at least one is visible. */
export function Certifications({ index = 7 }: { index?: number }) {
  const certs = getCertifications();
  if (certs.length === 0) return null;
  const categories = [...new Set(certs.map((c) => c.category))];

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section container-site">
      <Reveal>
        <SectionHeader
          index={index}
          eyebrow="Certifications"
          id="certifications-title"
          title="Credentials & continuous learning."
          intro="Verified certifications across security, search and IT. Each links to its issuer where a public credential exists."
        />
      </Reveal>

      <div className="mt-16 space-y-12">
        {categories.map((cat) => (
          <Reveal key={cat} className="grid gap-6 md:grid-cols-12">
            <h3 className="label text-subtle md:col-span-3" data-reveal>
              {cat}
            </h3>
            <ul className="border-t border-line md:col-span-9">
              {certs
                .filter((c) => c.category === cat)
                .map((c) => {
                  const inner = (
                    <>
                      <BadgeCheck aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                      <div className="flex-1">
                        <p className="font-display text-xl tracking-tight">
                          <MaybeTbc text={c.name} />
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          <MaybeTbc text={c.issuer} />
                          {c.issued && <> · Issued {formatDate(c.issued)}</>}
                          {c.expires && <> · Expires {formatDate(c.expires)}</>}
                        </p>
                        {c.credentialId && <p className="label mt-2 text-subtle">ID {c.credentialId}</p>}
                      </div>
                      <DraftBadge show={!!c.draft} />
                      {c.url && (
                        <span className="label flex items-center gap-1 text-subtle transition-colors group-hover:text-accent">
                          Verify <ArrowUpRight aria-hidden className="size-3.5" />
                        </span>
                      )}
                    </>
                  );
                  return (
                    <li key={`${c.issuer}-${c.name}`} data-reveal className="border-b border-line">
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start gap-4 py-5 transition-colors hover:bg-surface/60"
                        >
                          {inner}
                          <span className="sr-only">(verify credential, opens in a new tab)</span>
                        </a>
                      ) : (
                        <div className="flex items-start gap-4 py-5">{inner}</div>
                      )}
                    </li>
                  );
                })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
