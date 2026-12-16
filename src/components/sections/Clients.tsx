import { Marquee } from "@/components/animations/Marquee";
import { DraftBadge } from "@/components/ui/DraftBadge";
import { LogoTile } from "@/components/ui/LogoTile";
import { getClients } from "@/lib/content";

/** Only clients with written permission are shown (drafts in dev). */
export function Clients() {
  const clients = getClients();
  if (clients.length === 0) return <div id="clients" />;

  return (
    <section id="clients" aria-labelledby="clients-title" className="border-y border-line py-10">
      <div className="container-site mb-8 flex items-center justify-between gap-4">
        <h2 id="clients-title" className="label text-subtle">
          Brands &amp; organisations I&apos;ve worked with
        </h2>
        <DraftBadge show={clients.some((c) => c.draft)} />
      </div>
      <Marquee
        items={clients.map((c) => <LogoTile key={c.name} name={c.name} logo={c.logo} logoSize={c.logoSize} />)}
      />
    </section>
  );
}
