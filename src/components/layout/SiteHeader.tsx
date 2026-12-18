"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navItems, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { NavGlyph } from "@/components/ui/NavGlyph";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const ids = navItems.map((n) => n.section).filter(Boolean) as string[];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes (state-from-props pattern).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const isCurrent = (href: string, section: string | null) =>
    section ? isHome && active === section : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-(--header-h) border-b transition-colors duration-500",
        scrolled ? "border-line bg-bg" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-site flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex items-center gap-3 font-display text-base font-medium tracking-tight"
          aria-label={`${site.name}, home`}
        >
          <span
            aria-hidden
            className="grid size-9 place-items-center border border-line-strong font-mono text-xs transition-colors group-hover:border-accent group-hover:text-accent"
          >
            {site.shortName}
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => {
              const current = isCurrent(item.href, item.section);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? (item.section ? "location" : "page") : undefined}
                    className={cn(
                      "group flex items-center gap-2 text-sm transition-colors",
                      current ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    <NavGlyph label={item.label} active={current} />
                    <span className="roll">
                      <span>{item.label}</span>
                      <span aria-hidden>{item.label}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            data-track="contact_click"
            data-track-label="header"
            className="group hidden min-h-10 items-center gap-2 border border-line-strong px-4 text-sm transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            Get in touch
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="label inline-flex min-h-10 items-center gap-2 border border-line-strong px-4 text-fg lg:hidden"
              aria-label="Open menu"
            >
              <span aria-hidden className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
              Menu
            </Dialog.Trigger>
            <AnimatePresence>
              {open && (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      className="fixed inset-0 z-50 bg-bg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { delay: 0.15 } }}
                      transition={{ duration: reduce ? 0 : 0.3 }}
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild forceMount aria-describedby={undefined}>
                    <motion.div
                      className="fixed inset-0 z-50 flex flex-col overflow-y-auto"
                      initial="closed"
                      animate="open"
                      exit="closed"
                    >
                      <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                      <div className="container-site flex h-(--header-h) shrink-0 items-center justify-between">
                        <span className="label text-subtle">Menu</span>
                        <Dialog.Close
                          className="label inline-flex min-h-10 items-center gap-2 border border-line-strong px-4"
                          aria-label="Close menu"
                        >
                          <X aria-hidden className="size-4" /> Close
                        </Dialog.Close>
                      </div>
                      <nav aria-label="Mobile" className="container-site flex flex-1 flex-col justify-center py-10">
                        <ul className="border-t border-line">
                          {[{ label: "Home", href: "/" }, ...navItems, { label: "Contact", href: "/contact" }].map(
                            (item, i) => (
                              <motion.li
                                key={item.href}
                                className="overflow-hidden border-b border-line"
                                variants={{
                                  closed: { opacity: 0, y: reduce ? 0 : 24 },
                                  open: { opacity: 1, y: 0 },
                                }}
                                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.08 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                              >
                                <Link
                                  href={item.href}
                                  onClick={() => setOpen(false)}
                                  className="group flex items-center justify-between py-4 font-display text-[clamp(2rem,9vw,3.5rem)] leading-none tracking-tight transition-colors hover:text-accent"
                                >
                                  {item.label}
                                  <NavGlyph label={item.label} className="size-6 [&>svg]:size-4" />
                                </Link>
                              </motion.li>
                            ),
                          )}
                        </ul>
                      </nav>
                      <div className="container-site label flex shrink-0 flex-wrap items-center justify-between gap-4 py-6 text-subtle">
                        <span>
                          {site.location.city}, {site.location.country}
                        </span>
                        <ThemeToggle withLabel />
                        {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </div>
      <div aria-hidden className="scroll-progress pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-accent" />
    </header>
  );
}
