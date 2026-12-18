import { Decode } from "@/components/animations/Decode";
import { TitleReveal } from "@/components/animations/TitleReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { site } from "@/data/site";
import { pad } from "@/lib/format";

export function ContactCta({ index = 6 }: { index?: number }) {
  const linkedin = site.socials.find((s) => /linkedin/i.test(s.href));
  return (
    <Reveal as="section" id="contact" aria-labelledby="contact-title" className="section container-site">
      <div className="border-t border-line pt-6">
        <p className="label flex gap-3 text-subtle" data-reveal>
          <span className="text-accent">§ {pad(index)}</span> <Decode text="Contact" />
        </p>
        <TitleReveal id="contact-title" className="mt-10 text-h1 max-w-[16ch]">
          Have a site that deserves to be found<span className="text-accent">?</span>
        </TitleReveal>
        <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="text-lead text-muted md:col-span-5" data-reveal>
            Whether it&apos;s a role, a project or a question about search, I&apos;d like to hear about it. I usually
            reply within a couple of working days.
          </p>
          <div className="flex flex-col gap-6 md:col-span-6 md:col-start-7" data-reveal>
            {site.email && <CopyEmail email={site.email} large />}
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" track="contact_click" trackLabel="home-cta">
                Get in touch
              </ButtonLink>
              {linkedin && (
                <ButtonLink href={linkedin.href} variant="ghost" external track="contact_click" trackLabel="linkedin">
                  LinkedIn
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
