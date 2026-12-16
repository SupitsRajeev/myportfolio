import { TimelineProgress } from "@/components/animations/TimelineProgress";
import { DraftBadge, MaybeTbc } from "@/components/ui/DraftBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { getExperience, visibleText } from "@/lib/content";
import { formatPeriod } from "@/lib/format";

export function ExperienceTimeline({ index = 5, headingAs = "h2" }: { index?: number; headingAs?: "h1" | "h2" }) {
  const orgs = getExperience();
  return (
    <section id="experience" aria-labelledby="experience-title" className="section container-site">
      <Reveal>
        <SectionHeader
          index={index}
          eyebrow="Experience"
          id="experience-title"
          as={headingAs}
          title="Growing with the work."
          intro="From troubleshooting systems to shaping search strategy — each role built on the one before it."
        />
      </Reveal>

      {orgs.map((org) => (
        <div key={org.organisation} className="mt-16 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <h3 className="text-h3">{org.organisation}</h3>
              {org.location && <p className="label mt-3 text-subtle">{org.location}</p>}
              <p className="label mt-1 text-subtle">{org.roles.length} roles · progression</p>
            </div>
          </div>

          <TimelineProgress className="relative md:col-span-8">
            {/* Track + animated fill */}
            <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
            <div aria-hidden data-progress className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-accent" />

            <ol className="space-y-14">
              {org.roles.map((role, i) => {
                const period = formatPeriod(role.start, role.end);
                const responsibilities = visibleText(role.responsibilities);
                const achievements = visibleText(role.achievements);
                return (
                  <li key={role.title} className="relative pl-10">
                    <span
                      aria-hidden
                      data-node
                      className={`absolute top-2 left-0 size-[11px] border border-accent transition-colors duration-300 data-[reached=true]:bg-accent ${i === 0 ? "bg-accent" : "bg-bg"}`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                      <h4 className="font-display text-2xl tracking-tight">{role.title}</h4>
                      <p className="label flex items-center gap-2 text-subtle">
                        {period ?? <DraftBadge />}
                        {role.type && <span>· {role.type}</span>}
                      </p>
                    </div>
                    {role.summary && <p className="mt-3 text-muted">{role.summary}</p>}
                    {responsibilities.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-muted">
                        {responsibilities.map((r) => (
                          <li key={r} className="flex gap-3">
                            <span aria-hidden className="text-subtle">—</span>
                            <MaybeTbc text={r} />
                          </li>
                        ))}
                      </ul>
                    )}
                    {achievements.length > 0 && (
                      <div className="mt-5">
                        <p className="label text-subtle">Achievements</p>
                        <ul className="mt-2 space-y-1.5">
                          {achievements.map((a) => (
                            <li key={a} className="flex gap-3">
                              <span aria-hidden className="text-accent">+</span>
                              <MaybeTbc text={a} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
                      {role.skills.map((s) => (
                        <li key={s} className="label border border-line px-2 py-1 text-subtle">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </TimelineProgress>
        </div>
      ))}
    </section>
  );
}
