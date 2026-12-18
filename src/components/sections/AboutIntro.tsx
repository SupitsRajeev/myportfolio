import { ReadingLight } from "@/components/animations/ReadingLight";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { pad } from "@/lib/format";

const path = ["Technical Support", "SEO & Research Analyst", "SEO Officer"];

export function AboutIntro() {
  return (
    <Reveal as="section" id="about" aria-labelledby="about-title" className="section container-site">
      <SectionHeader
        index={1}
        eyebrow="About"
        id="about-title"
        title={
          <>
            Curious about how search works, <span className="text-muted">and obsessed with making it work.</span>
          </>
        }
      />
      <div className="mt-16 grid gap-12 md:grid-cols-12">
        <div className="space-y-6 text-lead text-muted md:col-span-6 md:col-start-4">
          <ReadingLight className="space-y-6">
          <p data-reveal>
            I&apos;m Rajeev, an SEO professional based in Kathmandu. I started in technical support at ThinkMove
            Solutions, moved into SEO research and analysis, and went on to become the company&apos;s SEO Officer. It was a path
            that taught me to look at websites the way both people and search engines do.
          </p>
          <p data-reveal>
            My approach is simple: understand what the audience is searching for, make sure the right pages can be
            crawled and understood, and measure what actually changes. Beyond SEO, cybersecurity is my main focus of
            study: the natural next step for someone who started out keeping systems running.
          </p>
          </ReadingLight>
          <div data-reveal className="pt-2">
            <ButtonLink href="/about" variant="text" className="text-base">
              More about me
            </ButtonLink>
          </div>
        </div>
        <aside className="md:col-span-3" aria-label="Career path">
          <p className="label mb-4 text-subtle" data-reveal>Career path</p>
          <ol className="border-l border-line">
            {path.map((role, i) => (
              <li key={role} data-reveal className="relative py-3 pl-6">
                <span
                  aria-hidden
                  className={`absolute top-1/2 -left-[4.5px] size-2 -translate-y-1/2 ${i === path.length - 1 ? "bg-accent" : "border border-line-strong bg-bg"}`}
                />
                <span className="font-mono text-[0.625rem] text-subtle">{pad(i + 1)}</span>
                <span className={`block ${i === path.length - 1 ? "text-fg" : "text-muted"}`}>{role}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </Reveal>
  );
}
