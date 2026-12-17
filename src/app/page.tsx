import type { Metadata } from "next";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { Clients } from "@/components/sections/Clients";
import { ContactCta } from "@/components/sections/ContactCta";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Expertise } from "@/components/sections/Expertise";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Certifications } from "@/components/sections/Certifications";
import { Hero } from "@/components/sections/Hero";
import { LatestArticles } from "@/components/sections/LatestArticles";
import { Security } from "@/components/sections/Security";
import { Tools } from "@/components/sections/Tools";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ path: "/", type: "profile" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <AboutIntro />
      <Tools />
      <Expertise />
      <Security index={4} />
      <FeaturedProjects index={5} />
      <ExperienceTimeline index={6} />
      <Certifications index={7} />
      <LatestArticles index={8} />
      <ContactCta index={9} />
    </>
  );
}
