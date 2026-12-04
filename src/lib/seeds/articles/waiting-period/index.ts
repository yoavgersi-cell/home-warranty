import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";

// "Home warranty with no waiting period" (Dec 2026). Planned AI-question
// series topic; Search Console (last 28 days) shows "home warranty without
// 30 day waiting period" at ~14 and "home warranty (with/without) no waiting
// period" variants at ~50-83 with no dedicated page. Edge: company-by-company
// waiting periods (with conflicts), the four legitimate ways around the wait,
// what to do if something already broke, protection during the wait, state
// law, a gap-free switching plan and red flags.
export const waitingPeriodGuide: ArticleData = {
  slug: "home-warranty-no-waiting-period",
  title: "Home Warranty With No Waiting Period? 2026 Guide",
  description:
    "Is there a home warranty with no waiting period? Waiting periods for 11 companies, 4 legit ways to start coverage sooner, and how to switch without a gap.",
  category: "Guides",
  readTime: "14 min read",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-03",
  heroColor: "#F0F7EE",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "New direct-to-consumer home warranties almost always have a 30-day waiting period, including AHS, Choice, First American, Select and HWA; failures during the wait aren't covered.",
    "Coverage can start sooner with a real estate plan at closing, a renewal without a gap, a transferred plan, or proof of continuous prior coverage at companies that accept it.",
    "A plan bought after something breaks won't cover that failure; check manufacturer and credit card warranties, or homeowners insurance for sudden damage.",
    "No state law we found caps waiting periods - read the start-date clause in the contract, and treat verbal 'no waiting period' promises with caution.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2],
};
