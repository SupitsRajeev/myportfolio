import { Decode } from "@/components/animations/Decode";
import { TitleReveal } from "@/components/animations/TitleReveal";
import { ExpertiseList } from "@/components/sections/ExpertiseList";
import { services } from "@/data/services";

/** Sticky (CSS, not scroll-jacked) heading column + service index list. */
export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section container-site">
      <div className="grid gap-12 border-t border-line pt-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
            <p className="label flex gap-3 text-subtle">
              <span className="text-accent">§ 03</span> <Decode text="Expertise" />
            </p>
            <TitleReveal id="expertise-title" className="mt-8 text-h2">
              What I do<span className="text-accent">.</span>
            </TitleReveal>
            <p className="mt-6 max-w-sm text-muted">
              Six disciplines, one goal: make the right pages findable, then make them worth finding.
            </p>
          </div>
        </div>
        <ExpertiseList services={services} />
      </div>
    </section>
  );
}
