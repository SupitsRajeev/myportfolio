"use client";

import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

/** Section title whose words rise out of a mask as it scrolls into view. */
export function TitleReveal({
  as: Tag = "h2",
  children,
  ...rest
}: { as?: "h1" | "h2"; children: React.ReactNode } & React.HTMLAttributes<HTMLHeadingElement>) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // SplitText labels the heading with its full text for screen readers.
        const split = SplitText.create(ref.current, { type: "words", mask: "words", wordsClass: "title-word", tag: "span" });
        gsap.from(split.words, {
          yPercent: 125,
          rotate: 5,
          transformOrigin: "0% 100%",
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
