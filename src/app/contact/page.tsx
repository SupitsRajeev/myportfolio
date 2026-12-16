import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { contactDeliveryConfigured } from "@/lib/contact";
import { SHOW_DRAFTS } from "@/lib/drafts";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Rajeev Neupane about SEO roles, projects or collaborations.",
  path: "/contact",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  const formEnabled = contactDeliveryConfigured();
  const hasDirect = Boolean(site.email || site.socials.length);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about search."
        intro="Roles, projects, collaborations or a question about SEO — send a note and I'll reply as soon as I can."
        crumbs={crumbs}
      />
      <section aria-label="Contact options" className="container-site grid gap-16 border-t border-line pt-12 pb-32 md:grid-cols-12">
        <div className="md:col-span-7">
          {formEnabled ? (
            <ContactForm />
          ) : (
            SHOW_DRAFTS && (
              <div className="border border-dashed border-draft/50 p-6 text-sm text-muted">
                <DraftBadge />
                <p className="mt-3">
                  Contact form is hidden until delivery is configured (RESEND_API_KEY, CONTACT_TO_EMAIL,
                  CONTACT_FROM_EMAIL). See README → Contact form.
                </p>
              </div>
            )
          )}
          {!formEnabled && !hasDirect && !SHOW_DRAFTS && (
            <p className="text-lead text-muted">Contact details will be published here shortly.</p>
          )}
        </div>
        <aside className="space-y-10 md:col-span-4 md:col-start-9">
          {site.email && (
            <div>
              <h2 className="label text-subtle">Email</h2>
              <CopyEmail email={site.email} className="mt-3" />
            </div>
          )}
          {site.socials.length > 0 && (
            <div>
              <h2 className="label text-subtle">Elsewhere</h2>
              <ul className="mt-3 space-y-2">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      data-track="contact_click"
                      data-track-label={s.label}
                      className="text-lg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                    >
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="label text-subtle">Location</h2>
            <p className="mt-3 text-lg">
              {site.location.city}, {site.location.country}
            </p>
            <p className="text-sm text-muted">Nepal Time (UTC+5:45)</p>
          </div>
        </aside>
      </section>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </>
  );
}
