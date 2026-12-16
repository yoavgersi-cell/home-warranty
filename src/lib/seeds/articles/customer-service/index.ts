import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";

// "Home warranty customer service and complaints" (Dec 2026). Planned series
// topic. Google autocomplete shows heavy brand demand for "[company] home
// warranty customer service" and "[company] home warranty complaints", plus
// "which home warranty has the best customer service". Edge: one scorecard
// joining Trustpilot, BBB, contract service promises and regulatory actions,
// with honest caveats; an escalation ladder with state regulators.
export const customerServiceGuide: ArticleData = {
  slug: "home-warranty-customer-service",
  title: "Which Home Warranty Has the Best Customer Service? (2026 Data)",
  description:
    "Home warranty customer service compared: Trustpilot and BBB records, service-time promises and regulatory actions for 7 companies, plus where to complain.",
  category: "Guides",
  readTime: "15 min read",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  heroColor: "#EEF4FF",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "No home warranty company has clearly great service: every large one has thousands of complaints, and the public scores disagree.",
    "First American and Home Warranty of America lead on Trustpilot (4.0); 2-10 has the best BBB record (A+, about 800 complaints in three years).",
    "Choice (3.9 on nearly 65,000 reviews) agreed to an $11.8M Arizona consent judgment in 2026; Select signed a Georgia assurance in 2025. Neither admitted wrongdoing.",
    "Most complaints involve denied claims, slow service, low cash-out offers and coverage caps, usually on expensive claims.",
    "Escalate in order: the company in writing, then BBB, your state regulator, the attorney general and the FTC.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2],
};
