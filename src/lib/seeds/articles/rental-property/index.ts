import type { ArticleData } from "@/lib/config";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";

// "Home warranty for rental property" (Dec 2026). Google autocomplete shows
// dense question demand ("best home warranty for rental property", "choice
// home warranty for rental property", "is a home warranty on a rental tax
// deductible", "home warranty for a duplex"); the site only had two short
// sections on landlords. Edge: company rental and multi-unit terms, per-unit
// prices, state repair deadlines, the worth-it math, landlord insurance and
// IRS treatment in one place.
export const rentalPropertyGuide: ArticleData = {
  slug: "home-warranty-for-rental-property",
  title: "Home Warranty for Rental Property: A Landlord's Guide (2026)",
  description:
    "Which home warranties cover rentals and duplexes, what they cost per unit, what they exclude, state repair deadlines, taxes and whether it's worth it.",
  category: "Guides",
  readTime: "16 min read",
  publishedAt: "2026-12-24",
  updatedAt: "2026-12-24",
  heroColor: "#F4EFE8",
  author: "Top Home Warranty Editorial Team",
  keyTakeaways: [
    "Most major home warranty companies cover rentals, at roughly $45-$90 a month per home plus a $65-$125 service fee.",
    "Duplexes to fourplexes are priced per unit (about $210-$540 per unit a year on basic plans); shared systems are often excluded.",
    "Tenant-caused damage, commercial use and, at most companies, short-term rentals aren't covered.",
    "A warranty doesn't pause state repair deadlines - as short as 24 hours for no heat or water in Washington.",
    "On a rental, the premium and service fees are generally deductible; multi-year plans are deducted over their term.",
  ],
  topProviders: { afterSection: 0, limit: 1 },
  sections: [...part1, ...part2, ...part3],
};
