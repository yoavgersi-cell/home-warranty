import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";

// "Best home warranty for HVAC" (Nov 2026). Search Console (last 28 days):
// "best home warranty for hvac" 59 impressions at ~48 with no dedicated page,
// plus "for ac", "air conditioner replacement", "furnaces", "hvac
// replacements", and "which home warranty is best for appliances and home
// systems?" (~4). Edge: HVAC terms for 7 companies (limits, refrigerant,
// code, system types, ductwork, thermostats), 2026 repair vs replacement
// costs, the R-454B/SEER2 replacement question, worked claims, maintenance
// and denial prevention, climate notes.
export const hvacGuide: ArticleData = {
  slug: "best-home-warranty-for-hvac",
  title: "Best Home Warranty for HVAC (2026): AC & Furnace Coverage",
  description:
    "The best home warranty for HVAC: AC, furnace and ductwork limits for 7 companies, refrigerant and SEER2 rules, 2026 repair costs and how to avoid denials.",
  category: "Best For",
  readTime: "22 min read",
  publishedAt: "2026-11-30",
  updatedAt: "2026-11-30",
  heroColor: "#EAF6FF",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "First American has the strongest HVAC coverage where sold (no dollar limit on conventional systems); American Home Shield is the best nationwide option at $5,000 per system, with unlimited refrigerant and a tune-up on ShieldPlatinum.",
    "Most HVAC claims are repairs ($120-$3,500) that fit inside any plan's limit; replacements (about $4,800 for a furnace, $6,000 for central AC) often exceed $3,000-$5,000 limits.",
    "Refrigerant, code upgrades and mismatched-system clauses decide what a 2026 replacement costs you, as systems move to R-454B and SEER2 standards.",
    "Choice is a lower-cost fit for HVAC under about 10 years old; AC requires its Total plan, and annual maintenance records help prevent denials at any company.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2, ...part3],
};
