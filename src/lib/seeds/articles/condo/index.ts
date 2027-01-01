import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";

// "Home warranty for a condo" (Dec 2026). Google autocomplete shows dense
// question demand ("home warranty for condo", "choice home warranty for
// condo", "is a home warranty worth it for a condo", "how much does a home
// warranty cost for a condo") and the site had no page on it. Edge: who is
// responsible for what (HOA vs owner vs insurance), shared-system exclusions,
// condo pricing from realty brochures, condo-specific HVAC and real costs.
export const condoGuide: ArticleData = {
  slug: "home-warranty-for-condo",
  title: "Home Warranty for a Condo: What It Covers and Costs (2026)",
  description:
    "Do you need a home warranty for a condo? What the HOA, HO-6 insurance and a warranty each cover, which companies insure condos, condo prices and 2026 repair costs.",
  category: "Guides",
  readTime: "14 min read",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  heroColor: "#EEF3F1",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "The HOA usually maintains the building and shared systems; your unit's AC, water heater and appliances are typically yours.",
    "HO-6 insurance covers sudden damage, not wear and tear - the gap a home warranty fills.",
    "Most major companies cover condos, but only equipment inside your unit that serves only your unit.",
    "Realty price lists often put condos below single-family homes, e.g., Choice's base condo plan at $420 a year.",
    "A warranty won't pay for water damage to your unit or units below - that's insurance.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2, ...part3],
};
