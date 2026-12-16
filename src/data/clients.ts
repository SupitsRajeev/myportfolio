import type { Client } from "@/types/content";

/**
 * Client names/logos appear publicly only with permission (`permission: true`).
 * 2026-12-15: Rajeev confirmed the client strip may be shown live.
 * 2026-12-16: Rajeev supplied these sites; logos taken from each brand's own
 * website, trimmed and converted to WebP (public/images/clients).
 */
export const clients: Client[] = [
  { name: "Bankrate Nepal", url: "https://bankratenepal.com/", permission: true }, // logo TBC (site blocks automated fetches)
  { name: "Uniglobe College", url: "https://uniglobe.edu.np/", logo: "/images/clients/uniglobe-college.webp", logoSize: [513, 160], permission: true },
  { name: "ThinkMove Solutions", url: "https://thinkmovesolutions.com/", logo: "/images/clients/thinkmove-solutions.webp", logoSize: [182, 160], permission: true },
  { name: "Enabling Communities", url: "https://enablingcommunities.com.au/", logo: "/images/clients/enabling-communities.webp", logoSize: [465, 160], permission: true },
  { name: "Explore Nepal Trails", url: "https://explorenepaltrails.com/", logo: "/images/clients/explore-nepal-trails.webp", logoSize: [638, 160], permission: true },
  { name: "Blue Lake Adventure", url: "https://travelagencyinnepal.com/", logo: "/images/clients/blue-lake-adventure.webp", logoSize: [130, 70], permission: true },
  { name: "Plan A Trek", url: "https://www.planatrek.com/", logo: "/images/clients/plan-a-trek.webp", logoSize: [184, 90], permission: true },
  { name: "TM Studio", url: "https://tmstuddio.com/", logo: "/images/clients/tm-studio.webp", logoSize: [300, 108], permission: true },
];
