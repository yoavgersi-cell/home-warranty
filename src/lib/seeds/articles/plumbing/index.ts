import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";

// "Does a home warranty cover plumbing?" (Dec 2026). Planned AI-question series
// topic (appliances + systems). Google autocomplete shows dense brand demand:
// "[company] home warranty plumbing coverage", "does home warranty cover
// plumbing leaks", "best home warranty for plumbing issues". No existing page
// covers it beyond a short FAQ. Edge: company-by-company plumbing terms (stoppage
// reach, slab and exterior-line limits, add-on prices) set against 2026 repair
// costs, with warranty vs insurance vs service line plans.
export const plumbingGuide: ArticleData = {
  slug: "does-a-home-warranty-cover-plumbing",
  title: "Does a Home Warranty Cover Plumbing? Leaks, Clogs and Sewer Lines (2026)",
  description:
    "What home warranties cover for plumbing: leaks, clogs, slab leaks and sewer lines, with limits and add-on prices for 7 companies and 2026 repair costs.",
  category: "Guides",
  readTime: "16 min read",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  heroColor: "#EAF4FB",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "Most home warranties cover plumbing inside the foundation: leaks and breaks, toilets, valves and clogs cleared through an existing cleanout (usually up to 100 feet).",
    "The costly failures are mostly excluded or capped: sewer and water lines outside the foundation, roots, slab leaks ($500-$1,500 caps), access and restoration, and water damage.",
    "First American has the strongest plumbing terms we found: 125-foot stoppages and no reported plumbing cap. Choice covers plumbing on both plans at $3,000 per item.",
    "For lines to the street, look at AHS ShieldPlatinum ($2,000 per line), HWA's $125 add-ons or a utility service line plan.",
    "Water damage from a burst pipe is a homeowners insurance claim; sewer backup needs an endorsement (about $30-$70 a year for $5,000).",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2, ...part3],
};
