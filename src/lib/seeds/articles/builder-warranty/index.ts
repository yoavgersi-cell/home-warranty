import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";

// "New home builder warranty" (Dec 2026). Google autocomplete shows steady
// question demand ("what does new home warranty cover", "what does a builder
// warranty cover", "do I need a home warranty on new construction") and the
// site only touched it in a section of the coverage guide. Timely: NAHB shows
// 68% of builders using incentives in Nov 2026, so buyers are weighing new
// homes. Edge: 1-2-10 explained with real exclusions, state-law table,
// corrected FHA/VA rules, manufacturer labor gaps and when a home warranty
// starts to make sense.
export const builderWarrantyGuide: ArticleData = {
  slug: "new-home-builder-warranty",
  title: "New Home Builder Warranty: What It Covers and When You Need More (2026)",
  description:
    "How 1-2-10 builder warranties work, what they exclude, state new-home warranty laws, FHA and VA rules, and when a home warranty makes sense on a new home.",
  category: "Guides",
  readTime: "17 min read",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  heroColor: "#F1F5EC",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "Most builder warranties follow 1-2-10: 1 year for workmanship and materials, 2 years for plumbing, electrical and HVAC systems, 10 years for major structural defects.",
    "Structural coverage only applies when a load-bearing defect makes the home unsafe or unlivable - most cracks and settling don't qualify.",
    "Appliances and HVAC equipment go to manufacturers, which usually stop paying for labor after year one.",
    "FHA dropped its 10-year warranty requirement in 2018-2019; it now requires a one-year builder warranty on all new construction.",
    "A home warranty adds little in year one. Start one, if at all, as builder coverage ends, usually year two.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2, ...part3],
};
