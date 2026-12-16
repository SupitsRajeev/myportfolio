import { Reveal } from "@/components/animations/Reveal";
import { services } from "@/data/services";
import { pad } from "@/lib/format";

/** Sticky (CSS, not scroll-jacked) heading column + service index list. */
export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section container-site">
      <div className="grid gap-12 border-t border-line pt-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
            <p className="label flex gap-3 text-subtle">
              <span className="text-accent">§ 03</span> Expertise
            </p>
            <h2 id="expertise-title" className="mt-8 text-h2">
              What I do<span className="text-accent">.</span>
            </h2>
            <p className="mt-6 max-w-sm text-muted">
              Six disciplines, one goal: make the right pages findable, then make them worth finding.
            </p>
          </div>
        </div>
        <Reveal as="ol" className="md:col-span-8">
          {services.map((s, i) => (
            <li
              key={s.id}
              data-reveal
              className="group grid gap-4 border-b border-line py-8 first:pt-0 sm:grid-cols-[4rem_1fr] md:py-10 md:first:pt-0"
            >
              <span className="font-mono text-xs text-subtle transition-colors group-hover:text-accent sm:pt-2">
                {pad(i + 1)}
              </span>
              <div>
                <h3 className="text-h3 transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-2">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-xl text-muted">{s.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${s.title} deliverables`}>
                  {s.deliverables.map((d) => (
                    <li key={d} className="label border border-line px-2 py-1 text-subtle">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
