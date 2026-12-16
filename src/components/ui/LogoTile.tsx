"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Client logo tile: black & white by default, real colours on hover.
 * Touch screens have no hover, so a tap toggles colour as well.
 * Deliberately not focusable: the marquee renders hidden duplicate copies,
 * and the colour swap is a visual flourish, not content.
 */
export function LogoTile({
  name,
  logo,
  logoSize,
}: {
  name: string;
  logo?: string;
  logoSize?: [number, number];
}) {
  const [active, setActive] = useState(false);

  return (
    <span
      onClick={() => setActive((a) => !a)}
      onMouseLeave={() => setActive(false)}
      data-active={active || undefined}
      className="group/logo flex h-16 w-44 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-line bg-white px-5 select-none md:h-20 md:w-52"
    >
      {logo && logoSize ? (
        <Image
          src={logo}
          alt={name}
          width={logoSize[0]}
          height={logoSize[1]}
          sizes="13rem"
          draggable={false}
          className={cn(
            "max-h-10 w-auto max-w-full object-contain md:max-h-12",
            "opacity-80 grayscale transition-[filter,opacity] duration-300 ease-out",
            "group-hover/logo:opacity-100 group-hover/logo:grayscale-0",
            "group-data-[active]/logo:opacity-100 group-data-[active]/logo:grayscale-0",
            "motion-reduce:transition-none",
          )}
        />
      ) : (
        <span className="font-display text-lg font-medium tracking-tight whitespace-nowrap text-neutral-500 transition-colors duration-300 group-hover/logo:text-neutral-900 group-data-[active]/logo:text-neutral-900">
          {name}
        </span>
      )}
    </span>
  );
}
