import Link from "next/link";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Sunflower } from "@/components/ui/Sunflower";
import { site } from "@/data/site";
import { BackToTop } from "./BackToTop";

export function SiteFooter() {
  return (
    <footer className="border-t border-line pt-16 pb-8">
      <div className="container-site">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label text-subtle">Rajeev Neupane · {site.role}</p>
            {site.email ? (
              <CopyEmail email={site.email} className="mt-6" />
            ) : (
              <Link href="/contact" className="mt-6 inline-block text-lg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                Start a conversation
              </Link>
            )}
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label mb-4 text-subtle">Index</p>
            <ul className="space-y-2 text-sm">
              <li><Link className="text-muted hover:text-fg" href="/">Home</Link></li>
              <li><Link className="text-muted hover:text-fg" href="/about">About</Link></li>
              <li><Link className="text-muted hover:text-fg" href="/work">Work</Link></li>
              <li><Link className="text-muted hover:text-fg" href="/blog">Journal</Link></li>
              <li><Link className="text-muted hover:text-fg" href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label mb-4 text-subtle">Elsewhere</p>
            {site.socials.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer me" className="text-muted hover:text-fg">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-subtle">{site.location.city}, {site.location.country}</p>
            )}
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden
          className="mt-20 select-none whitespace-nowrap font-display text-[clamp(2.5rem,10.8vw,13rem)] leading-[0.85] font-medium tracking-[-0.055em] text-fg/95"
        >
          Rajeev Neupane<span className="text-accent">.</span>
        </p>

        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-subtle">
            © {new Date().getFullYear()} {site.name} · {site.location.city}, {site.location.country}
          </p>
          <Sunflower />
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
