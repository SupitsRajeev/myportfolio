import { Decode } from "@/components/animations/Decode";
import { TitleReveal } from "@/components/animations/TitleReveal";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";

interface Props {
  index?: number;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
  aside?: React.ReactNode;
}

/**
 * Section opener: hairline rule, mono index ("§ 03"), eyebrow, large title.
 * The index numbering is the "Indexed" identity's signature device.
 */
export function SectionHeader({ index, eyebrow, title, intro, id, as = "h2", className, aside }: Props) {
  return (
    <header className={cn("grid gap-8 border-t border-line pt-6 md:grid-cols-12", className)}>
      <p className="label flex gap-3 text-subtle md:col-span-3" data-reveal>
        {index !== undefined && <span className="text-accent">§ {pad(index)}</span>}
        <Decode text={eyebrow} />
      </p>
      <div className="md:col-span-9">
        <TitleReveal as={as} id={id} className="text-h2 max-w-[18ch]">
          {title}
        </TitleReveal>
        {(intro || aside) && (
          <div className="mt-8 grid gap-6 md:grid-cols-9 md:items-end">
            {intro && (
              <div className="text-lead text-muted md:col-span-6" data-reveal>
                {intro}
              </div>
            )}
            {aside && <div className="md:col-span-3 md:justify-self-end" data-reveal>{aside}</div>}
          </div>
        )}
      </div>
    </header>
  );
}
