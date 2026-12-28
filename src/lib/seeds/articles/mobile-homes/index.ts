import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";

// "Home warranty for mobile homes" (Dec 2026). Google autocomplete shows dense
// question demand ("can you get a home warranty for a mobile home", "does
// choice home warranty cover mobile homes", "does american home shield cover
// mobile homes", "best home warranty for manufactured homes") and the site had
// no page on it. Edge: company eligibility rules (size, foundation, age),
// manufactured-home exclusions, real repair costs, state and HUD warranty
// rules, and how insurance fits in.
export const mobileHomeGuide: ArticleData = {
  slug: "home-warranty-for-mobile-homes",
  title: "Home Warranty for Mobile and Manufactured Homes (2026)",
  description:
    "Which home warranty companies cover mobile and manufactured homes, what they exclude, what plans and repairs cost, and how they fit with HUD and insurance.",
  category: "Guides",
  readTime: "15 min read",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  heroColor: "#EEF2F6",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "Most major home warranty companies cover mobile and manufactured homes, usually under 5,000 sq ft; some require a permanent foundation.",
    "Plans cover the furnace, AC, water heater, plumbing, electrical and appliances, at about $40-$70 a month plus a $75-$125 service fee.",
    "The roof, skirting, underbelly, piers, tie-downs and leveling aren't covered - and AHS's roof leak option excludes mobile homes.",
    "New homes usually have a 1-year manufacturer warranty, and HUD's dispute program can help with defects reported in the first year.",
    "Choice covers mobile homes up to 5,000 sq ft with a $3,000 per-item limit.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2, ...part3],
};
