import Link from "next/link";

/** Inner-page opener with breadcrumb, eyebrow and masked title reveal. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="container-site pt-[calc(var(--header-h)+3rem)] pb-12 md:pt-[calc(var(--header-h)+5rem)] md:pb-20">
      <div>
        <nav aria-label="Breadcrumb" data-hero-fade style={{ "--i": 0 } as React.CSSProperties}>
          <ol className="label flex flex-wrap gap-2 text-subtle">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex gap-2">
                {i < crumbs.length - 1 ? (
                  <>
                    <Link href={c.path} className="hover:text-fg">
                      {c.name}
                    </Link>
                    <span aria-hidden>/</span>
                  </>
                ) : (
                  <span aria-current="page" className="text-muted">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="label mt-10 text-accent" data-hero-fade style={{ "--i": 1 } as React.CSSProperties}>
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-[20ch] text-h1">
          <span data-hero-line className="split-line">
            <span>{title}</span>
          </span>
        </h1>
        {intro && (
          <div className="mt-8 max-w-2xl text-lead text-muted" data-hero-fade style={{ "--i": 2 } as React.CSSProperties}>
            {intro}
          </div>
        )}
        {children && <div data-hero-fade style={{ "--i": 3 } as React.CSSProperties}>{children}</div>}
      </div>
    </section>
  );
}
