import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[80svh] flex-col justify-center pt-(--header-h)">
      <p className="label text-accent">Error 404 · Not indexed</p>
      <h1 className="mt-6 text-display">
        404<span className="text-accent">.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lead text-muted">
        This page isn&apos;t in the index — it may have moved, or the link may be wrong. Even good sites have the odd
        broken URL.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="ghost">See work</ButtonLink>
        <ButtonLink href="/contact" variant="ghost">Report a broken link</ButtonLink>
      </div>
    </section>
  );
}
