import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";

// "How to cancel a home warranty" (Dec 2026). Planned AI-question series topic
// (cancellation). Google autocomplete shows dense question demand: "can I
// cancel my home warranty at any time", "...and get a refund", "after closing",
// and brand-specific "how do I cancel my Choice / American Home Shield / First
// American / Select home warranty". No existing page covers it. Edge: the
// three-part refund formula, company-by-company terms with conflicts shown,
// worked dollar examples, state law that overrides contracts, monthly and
// real estate plans, and an escalation path for missing refunds.
export const cancellationGuide: ArticleData = {
  slug: "how-to-cancel-a-home-warranty",
  title: "How to Cancel a Home Warranty and Get a Refund (2026)",
  description:
    "How to cancel a home warranty: refund rules and cancellation fees for 7 companies, real dollar examples, state laws, and what to do if a refund never comes.",
  category: "Guides",
  readTime: "16 min read",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  heroColor: "#FFF4EC",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "You can cancel any major home warranty at any time; within 30 days most companies refund in full minus any service costs.",
    "After 30 days you get a pro rata refund minus repair costs and an admin fee: about $30-$75, or up to one month's plan fee at AHS and 2-10.",
    "Repairs already paid matter more than the fee: after a large claim the refund is often zero, so it can make sense to keep the plan to term.",
    "State law can override the contract, including Texas ($50 fee cap, full refund within 30 days), Florida, Arizona and Illinois.",
    "Cancel through the channel your contract names, get a confirmation number, confirm in writing and watch for further charges.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2],
};
