import type { BattleData, BattleFeatureRow, SiteConfig } from "@/lib/config";
import { applyArticleImages } from "@/lib/article-images";
import { homeWarrantyGuide } from "./articles/home-warranty-guide";
import { refrigerantTransitionGuide } from "./articles/refrigerant-transition";
import { applianceInsuranceGuide } from "./articles/appliance-insurance";
import { claimDeniedGuide } from "./articles/claim-denied";
import { coverageGuide } from "./articles/coverage";
import { insuranceTrendsGuide } from "./articles/insurance-trends";
import { buyersSellersGuide } from "./articles/buyers-sellers";
import { olderHomesGuide } from "./articles/older-homes";
import { coverageLimitsGuide } from "./articles/coverage-limits";
import { scamLettersGuide } from "./articles/scam-letters";
import { hvacGuide } from "./articles/hvac";
import { bestCompaniesGuide } from "./articles/best-companies";
import { waitingPeriodGuide } from "./articles/waiting-period";
import { cancellationGuide } from "./articles/cancellation";
import { customerServiceGuide } from "./articles/customer-service";
import { plumbingGuide } from "./articles/plumbing";
import { builderWarrantyGuide } from "./articles/builder-warranty";
import { rentalPropertyGuide } from "./articles/rental-property";
import { mobileHomeGuide } from "./articles/mobile-homes";
import { condoGuide } from "./articles/condo";
import { worthItGuide } from "./articles/worth-it";
import { costGuide } from "./articles/cost";
import { ahsAlternativesGuide } from "./articles/ahs-alternatives";
import { warrantyVsInsuranceGuide } from "./articles/warranty-vs-insurance";
import { stateHubGuide, texasGuide, californiaGuide, floridaGuide, arizonaGuide, georgiaGuide, northCarolinaGuide } from "./articles/states";
import { bestForWaterHeaters, bestForHeatPumps } from "./articles/best-for/water-heaters-heat-pumps";
import { bestForElectrical, bestForDishwashers } from "./articles/best-for/electrical-dishwashers";
import { mostComprehensive, noDeductible } from "./articles/best-for/comprehensive-deductible";
import { choiceReviews, choiceVoice } from "./trustpilot/choice-home-warranty";
import { ahsReviews, ahsVoice } from "./trustpilot/american-home-shield";
import { selectReviews, selectVoice } from "./trustpilot/select-home-warranty";
import { firstAmericanReviews, firstAmericanVoice } from "./trustpilot/first-american";
import { hwaReviews, hwaVoice } from "./trustpilot/home-warranty-of-america";

// ─────────────────────────────────────────────────────────────────────────────
// Home warranty vertical content - thetophomewarranty.com
//
// Launch content for the single-vertical home warranty comparison site, built
// on the same template as hrtwomen.com. Seven providers, in operator order:
// Choice Home Warranty, American Home Shield, Select Home Warranty, First
// American Home Warranty, Home Warranty of America (HWA), The Home Service
// Club and 2-10 Home Buyers Warranty.
//
// Editorial rules (same as the HRT build): no invented figures, no invented
// customer quotes, prices always written as approximate with their condition,
// and every limit or exclusion stated the same way for partners and
// non-partners.
//
// Facts researched 2026-10-12. Provider sites, Trustpilot and BBB could not be
// fetched directly from the build environment, so every figure below comes
// from search-surfaced provider pages, regulator releases and third-party
// reviews (NerdWallet, CNBC, U.S. News, Insurify, This Old House, Top10,
// ConsumerAffairs). Key facts:
//  - Choice: founded 2008, New Jersey. Basic (systems + kitchen appliances)
//    and Total (adds AC, refrigerator, washer/dryer). ~$46-$49/mo Basic,
//    ~$55-$58/mo Total (2025 quotes). Service fee ~$100 (lower reported in
//    some markets). $3,000 per covered item per term. 30-day waiting period.
//    Not sold in Washington. 30-day workmanship guarantee (user agreement).
//    Arizona AG $11.8M consent judgment (Jan 23, 2026; announced Feb 10,
//    2026; no admission of wrongdoing). NJ AG settlement 2015 (~$780K).
//    Owns HWA since 2022.
//  - American Home Shield: founded 1971, Memphis; Frontdoor, Inc. (NASDAQ:
//    FTDR). ShieldSilver (systems), ShieldGold (+ appliances), ShieldPlatinum
//    (+ roof leak, HVAC tune-up, permits/code). Reported ~$30-$40 / $50-$60 /
//    $80-$90 per month. Service fee $100 or $125. Appliances $2,000 each
//    (Gold) / $4,000 each (Platinum); HVAC $5,000; roof leak $1,000. 30-day
//    waiting period (none on real-estate plans or renewals). Not in AK, HI.
//    Own contractor only with prior "outside authorization".
//  - Select: selling since ~2012. Bronze / Gold / Platinum Care. ~$36-$64/mo
//    before promos. Service fee ~$60-$75 typical. Caps ~$500 per item for
//    appliances, electrical, plumbing; HVAC ~$3,000 per term; add-ons ~$400.
//    Promos: "$150 off + 2 months free + free roof coverage" (annual plans).
//    Reported not available in NV, WA, WI. BBB B-, not accredited.
//  - First American: Santa Rosa, CA; First American Financial. 2026 sources
//    list Starter / Essential / Premium (older: Basic / Premier). ~$37-$142/mo.
//    Service fee $75 / $100 / $125. Appliance caps $3,500 (lower tiers) /
//    $7,000 (Premium). Refrigerant (FAQ): 100% on Premium and real estate
//    plans, up to $20/lb on Starter and Essential.
//    Roughly 35-37 states + DC; not in AK, CT, DE, HI, LA among others.
//    Trustpilot 4.0 / 19,350 reviews (Oct 26, 2026).
//  - HWA: founded 1996; acquired by Choice Feb 2022. Premier (no AC) and
//    Premier Plus. Sample quote ~$48 / ~$61 per month with a $100 fee. Up to
//    $5,000 on most approved repairs. 13-month contracts. All 50 states.
//    30-day workmanship guarantee. Trustpilot 4.0 / 3,403 reviews (Oct 26, 2026).
//  - The Home Service Club: since ~2008-2009. Standard (18 items) and
//    Comprehensive (33 items). ~$54 / ~$67 per month. Service fee ~$65-$125.
//    Per-item caps mostly $300-$2,000; annual aggregate $6,000 / $9,000. No
//    age limit on covered items. No Trustpilot profile (operator-confirmed).
//  - 2-10 HBW: since ~1980; Frontdoor acquired it Dec 2024 ($585M). Best
//    known for builder structural warranties. From ~$27-$35/mo. Service fee
//    $65-$125. 2025 sample contract: $5,000 AC limit incl. $10/lb refrigerant
//    (some reviews cite $2,000 system limits); $50,000 aggregate per term per 2-10's help center (older materials: $25,000). Reported not
//    available in AK, HI, MT, ND, NH, OK, SD, WY (sources vary).
//
// PLACEHOLDERS / OPERATOR TO VERIFY:
//  - affiliateUrl values point to each provider's homepage. Replace them with
//    your real tracking links.
//  - Trustpilot figures are third-party snapshots; refresh them from each
//    live profile. The Home Service Club and 2-10 have no Trustpilot
//    profile (operator-confirmed Oct 26, 2026), so no rating is shown. Verbatim review text and theme
//    tallies live in ./trustpilot/<provider>.ts, assembled from Trustpilot
//    page captures (Choice, AHS, Select, First American and HWA; Oct 26, 2026).
//  - Plan names for First American and 2-10 and all state exclusions should
//    be confirmed on each provider's site.
// ─────────────────────────────────────────────────────────────────────────────

const UPDATED = "2026-10-12";

// One row of comparable facts per provider - feeds every head-to-head
// "Feature" table so values stay identical across comparisons.
export type FactKey = "price" | "fee" | "plans" | "caps" | "wait" | "states" | "since";
export const FACTS: Record<string, Record<FactKey, string>> = {
  "choice-home-warranty": {
    price: "~$46-$58/mo (reported)",
    fee: "~$100 per visit",
    plans: "Basic, Total",
    caps: "$3,000 per covered item",
    wait: "30 days",
    states: "Washington",
    since: "2008",
  },
  "american-home-shield": {
    price: "~$30-$90/mo by tier (reported)",
    fee: "$100 or $125 (you choose)",
    plans: "ShieldSilver, ShieldGold, ShieldPlatinum",
    caps: "$2,000-$4,000 per appliance; $5,000 HVAC",
    wait: "30 days",
    states: "Alaska, Hawaii",
    since: "1971",
  },
  "select-home-warranty": {
    price: "~$36-$64/mo before promos",
    fee: "~$60-$75 typical",
    plans: "Bronze, Gold, Platinum Care",
    caps: "~$500 per item; ~$3,000 HVAC per term",
    wait: "30 days",
    states: "Nevada, Washington, Wisconsin (reported)",
    since: "2012",
  },
  "first-american": {
    price: "~$40-$140/mo by plan & state",
    fee: "$100 or $125 (older reviews: $75)",
    plans: "Starter, Essential, Premium",
    caps: "$3,500-$7,000 appliances; high HVAC limits",
    wait: "30 days",
    states: "AK, CT, DE, HI, LA and others",
    since: "1984",
  },
  "home-warranty-of-america": {
    price: "~$48-$61/mo (sample quote)",
    fee: "~$100 per visit",
    plans: "Premier, Premier Plus",
    caps: "Up to $5,000 on most repairs",
    wait: "30 days (reported)",
    states: "None - all 50 states",
    since: "1996",
  },
  "home-service-club": {
    price: "~$54-$67/mo",
    fee: "~$65-$125",
    plans: "Standard, Comprehensive",
    caps: "$300-$2,000 per item; $6,000-$9,000 per year",
    wait: "30 days (reported)",
    states: "None reported",
    since: "~2008",
  },
  "2-10-home-buyers-warranty": {
    price: "From ~$27-$35/mo",
    fee: "$65-$125",
    plans: "Systems & combo tiers (check site)",
    caps: "$5,000 AC limit; $50,000 per term",
    wait: "30 days",
    states: "AK, HI, MT, ND, NH, OK, SD, WY (reported; sources vary)",
    since: "~1980",
  },
};

export const FEATURE_LABELS: [FactKey, string][] = [
  ["price", "Starting price"],
  ["fee", "Service call fee"],
  ["plans", "Plans"],
  ["caps", "Coverage caps"],
  ["wait", "Waiting period"],
  ["states", "Not available in"],
  ["since", "In business since"],
];

function features(
  p1: string,
  p2: string,
  highlights: Partial<Record<FactKey, BattleFeatureRow["highlight"]>> = {},
): BattleFeatureRow[] {
  return FEATURE_LABELS.map(([key, label]) => ({
    feature: label,
    provider1Value: FACTS[p1][key],
    provider2Value: FACTS[p2][key],
    highlight: highlights[key] ?? "none",
  }));
}

const battles: BattleData[] = [
  {
    slug: "american-home-shield-vs-choice-home-warranty",
    provider1Id: "choice-home-warranty",
    provider2Id: "american-home-shield",
    title: "American Home Shield vs Choice Home Warranty",
    matchupLabel: "American Home Shield vs Choice Home Warranty",
    subtitle: "Two simple, lower-cost plans vs the industry's oldest name and highest caps",
    description:
      "Compare American Home Shield and Choice Home Warranty - plans, monthly cost, service fees, coverage caps, availability and which fits your home.",
    intro:
      "American Home Shield and Choice Home Warranty are two of the most searched home warranty brands. Choice keeps things simple with two plans, a single service fee level in most markets and a $3,000 per-item cap. American Home Shield, founded in 1971 and owned by Frontdoor, offers three tiers, a choice of service fee and higher limits on its top plan. Here's how they compare.",
    verdict:
      "Choice is our pick for most buyers who want straightforward, budget-friendly coverage with a solid $3,000 per-item cap. American Home Shield is the better choice if you want the highest limits and extras such as roof leak and code-upgrade coverage, and you're willing to pay more for ShieldPlatinum. Note Choice's 2026 Arizona settlement and read either company's sample contract before buying.",
    verdictWinnerPoints: [
      "Two easy-to-compare plans",
      "$3,000 per covered item",
      "Typically lower monthly price than comparable AHS tiers",
    ],
    verdictLoserPoints: [
      "Higher appliance limits on ShieldPlatinum ($4,000 each)",
      "Permits, code upgrades and roof leak on top tier",
      "50+ years in business; publicly traded parent",
    ],
    winnerId: "choice-home-warranty",
    categories: [
      {
        name: "Pricing & value",
        winner: "provider1",
        explanation:
          "Choice's reported prices for its full Total plan sit in the mid-$50s per month, while AHS's comparable all-in tiers generally cost more, especially ShieldPlatinum.",
        supportingPoints: ["Total plan ~$55-$58/mo (reported)", "ShieldPlatinum ~$80-$90/mo (reported)"],
      },
      {
        name: "Coverage caps",
        winner: "provider2",
        explanation:
          "AHS's ShieldPlatinum allows up to $4,000 per appliance and $5,000 for HVAC; Choice caps covered items at $3,000.",
        supportingPoints: ["$4,000 per appliance on ShieldPlatinum", "$3,000 per item at Choice"],
      },
      {
        name: "Plan simplicity",
        winner: "provider1",
        explanation:
          "Choice's two plans are easy to understand: Basic for systems and kitchen appliances, Total to add AC, refrigerator and laundry.",
        supportingPoints: ["Two plans at Choice", "Three tiers plus add-ons at AHS"],
      },
      {
        name: "Track record & reputation",
        winner: "provider2",
        explanation:
          "AHS has operated since 1971 under a publicly traded parent. Choice has a larger Trustpilot review base but agreed to an $11.8 million consent judgment with the Arizona Attorney General in 2026.",
        supportingPoints: ["AHS founded 1971", "Choice AZ settlement (2026)"],
      },
      {
        name: "Availability",
        winner: "tie",
        explanation: "Both sell in nearly every state: Choice is not sold in Washington; AHS is not available in Alaska or Hawaii.",
        supportingPoints: ["Choice: not in WA", "AHS: not in AK or HI"],
      },
    ],
    features: features("choice-home-warranty", "american-home-shield", { price: "provider1", caps: "provider2", since: "provider2" }),
    updatedAt: UPDATED,
  },
  {
    slug: "choice-home-warranty-vs-select-home-warranty",
    provider1Id: "choice-home-warranty",
    provider2Id: "select-home-warranty",
    title: "Choice Home Warranty vs Select Home Warranty",
    matchupLabel: "Choice vs Select Home Warranty",
    subtitle: "Higher per-item caps vs the lowest promotional prices",
    description:
      "Compare Choice Home Warranty and Select Home Warranty - plans, cost, promotions, coverage caps and which is the better value.",
    intro:
      "Choice and Select are both budget-focused home warranty companies that sell direct to homeowners online. Select is known for aggressive promotions - free months and free roof coverage - while Choice offers a much higher per-item cap. Here's how they compare.",
    verdict:
      "Choice wins this matchup on coverage: its $3,000 per-item cap is far higher than the roughly $500 per-item limits reported for Select, which can leave you paying most of an appliance replacement. Select can still make sense if a low premium matters most and you understand the limits. Compare the annual cost, not just the promotion.",
    verdictWinnerPoints: ["$3,000 per covered item", "Simple two-plan lineup", "Not sold only in Washington"],
    verdictLoserPoints: ["Frequent free-months promotions", "Free roof leak coverage in promos", "Low starting price"],
    winnerId: "choice-home-warranty",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider1",
        explanation: "Choice caps covered items at $3,000; third-party reviews report Select's caps at about $500 per item for many appliances, plumbing and electrical repairs.",
        supportingPoints: ["$3,000 at Choice", "~$500 per item at Select"],
      },
      {
        name: "Pricing & promotions",
        winner: "provider2",
        explanation: "Select regularly advertises $150 off, free months and free roof coverage on annual plans, which can push its first-year cost below Choice's.",
        supportingPoints: ["Free months on annual plans", "Free roof coverage promo"],
      },
      {
        name: "Service call fee",
        winner: "provider2",
        explanation: "Select's typical service fee (~$60-$75) is lower than Choice's typical ~$100.",
        supportingPoints: ["~$60-$75 at Select", "~$100 at Choice"],
      },
      {
        name: "Availability",
        winner: "provider1",
        explanation: "Choice is reported as unavailable only in Washington; Select is reported as unavailable in Nevada, Washington and Wisconsin.",
        supportingPoints: ["Choice: 49 states", "Select: 47 states (reported)"],
      },
    ],
    features: features("choice-home-warranty", "select-home-warranty", { caps: "provider1", fee: "provider2", states: "provider1" }),
    updatedAt: UPDATED,
  },
  {
    slug: "american-home-shield-vs-select-home-warranty",
    provider1Id: "american-home-shield",
    provider2Id: "select-home-warranty",
    title: "American Home Shield vs Select Home Warranty",
    matchupLabel: "American Home Shield vs Select",
    subtitle: "Premium coverage and high caps vs a low-cost, promotion-driven plan",
    description:
      "Compare American Home Shield and Select Home Warranty - coverage, caps, price, promotions and which home warranty fits your budget.",
    intro:
      "American Home Shield and Select sit at opposite ends of the market. AHS charges more but offers some of the highest caps and broadest top-tier coverage in the industry. Select is one of the cheapest options, especially with its frequent promotions, but its limits are low. Here's how they compare.",
    verdict:
      "American Home Shield wins for anyone worried about a big repair: its appliance caps of $2,000-$4,000 and $5,000 HVAC limit dwarf Select's reported ~$500 per-item caps. Select is the budget pick for homeowners who mainly want help with smaller repairs and accept the limits.",
    verdictWinnerPoints: ["Up to $4,000 per appliance (ShieldPlatinum)", "$5,000 HVAC limit", "Founded 1971"],
    verdictLoserPoints: ["Much lower starting price", "Free months and roof coverage promos", "Lower service fee"],
    winnerId: "american-home-shield",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider1",
        explanation: "AHS's appliance and HVAC caps are several times higher than the limits reported for Select.",
        supportingPoints: ["$2,000-$4,000 per appliance at AHS", "~$500 per item at Select"],
      },
      {
        name: "Price",
        winner: "provider2",
        explanation: "Select's prices and promotions make it one of the cheapest plans available; AHS's top tier costs considerably more.",
        supportingPoints: ["~$36-$64/mo at Select before promos", "~$30-$90/mo at AHS by tier"],
      },
      {
        name: "Top-tier extras",
        winner: "provider1",
        explanation: "ShieldPlatinum adds permits and code-violation coverage, roof leak repair and an HVAC tune-up.",
        supportingPoints: ["Permits & code upgrades", "Roof leak up to $1,000"],
      },
      {
        name: "Reputation",
        winner: "provider1",
        explanation: "AHS is BBB-accredited and has a long track record; Select is not BBB-accredited and its BBB file shows a high complaint volume.",
        supportingPoints: ["AHS: BBB accredited", "Select: BBB B-, not accredited"],
      },
    ],
    features: features("american-home-shield", "select-home-warranty", { caps: "provider1", price: "provider2", since: "provider1" }),
    updatedAt: UPDATED,
  },
  {
    slug: "american-home-shield-vs-first-american",
    provider1Id: "american-home-shield",
    provider2Id: "first-american",
    title: "American Home Shield vs First American Home Warranty",
    matchupLabel: "American Home Shield vs First American",
    subtitle: "Nationwide reach vs a real-estate favorite with high limits",
    description:
      "Compare American Home Shield and First American Home Warranty - plans, cost, caps, state availability and which is better for buyers and homeowners.",
    intro:
      "American Home Shield and First American are two of the most established home warranty brands, and both are widely sold through real estate transactions. AHS serves 48 states; First American serves fewer states but is known for generous HVAC terms and high appliance limits on its Premium plan. Here's how they compare.",
    verdict:
      "American Home Shield wins for most homeowners because it is available almost everywhere and offers three clear tiers with optional extras. First American is an excellent choice if you live in a state it serves and want high limits, particularly on HVAC, and a large base of positive Trustpilot reviews.",
    verdictWinnerPoints: ["Available in 48 states", "Three clear tiers", "Permits & code coverage on ShieldPlatinum"],
    verdictLoserPoints: ["Up to $7,000 appliance limit on Premium", "No dollar limit on AC refrigerant (per contracts)", "4.0 on Trustpilot across 19,000+ reviews"],
    winnerId: "american-home-shield",
    categories: [
      {
        name: "Availability",
        winner: "provider1",
        explanation: "AHS is unavailable only in Alaska and Hawaii; First American serves roughly 35-37 states plus D.C.",
        supportingPoints: ["AHS: 48 states", "First American: ~35-37 states"],
      },
      {
        name: "Coverage caps",
        winner: "provider2",
        explanation: "First American's Premium plan reportedly raises appliance limits to $7,000 and covers 100% of refrigerant costs (Starter and Essential: up to $20 per pound).",
        supportingPoints: ["$7,000 appliances (Premium)", "Generous HVAC terms"],
      },
      {
        name: "Customer reviews",
        winner: "provider2",
        explanation: "First American shows 4.0 on Trustpilot across roughly 19,000 reviews; AHS sits in the mid-3s.",
        supportingPoints: ["First American: 4.0 across 19,350", "AHS: 3.5 across 16,329"],
      },
      {
        name: "Plan options",
        winner: "provider1",
        explanation: "AHS's three tiers plus add-ons (pool/spa, well pump, septic, guest unit, electronics) offer more ways to build a plan.",
        supportingPoints: ["Systems-only option", "Wide add-on menu"],
      },
    ],
    features: features("american-home-shield", "first-american", { states: "provider1", caps: "provider2" }),
    updatedAt: UPDATED,
  },
  {
    slug: "choice-home-warranty-vs-first-american",
    provider1Id: "choice-home-warranty",
    provider2Id: "first-american",
    title: "Choice Home Warranty vs First American Home Warranty",
    matchupLabel: "Choice vs First American",
    subtitle: "Simple direct-to-consumer plans vs a real-estate brand with higher limits",
    description:
      "Compare Choice Home Warranty and First American Home Warranty - cost, plans, caps, availability and which suits your home.",
    intro:
      "Choice sells mainly direct to homeowners with two simple plans; First American is backed by First American Financial and is a staple of real estate closings. Here's how they compare on price, coverage and availability.",
    verdict:
      "Choice wins for broad availability and simplicity - it sells in 49 states with two easy plans. First American is worth a look if you live in one of its states, especially if you want high appliance limits or generous HVAC coverage.",
    verdictWinnerPoints: ["Sold in 49 states", "Two simple plans", "$3,000 per item"],
    verdictLoserPoints: ["Higher limits on Premium", "4.0 Trustpilot score", "Strong real-estate channel"],
    winnerId: "choice-home-warranty",
    categories: [
      {
        name: "Availability",
        winner: "provider1",
        explanation: "Choice is reported unavailable only in Washington; First American serves roughly 35-37 states.",
        supportingPoints: ["Choice: 49 states", "First American: ~35-37 states"],
      },
      {
        name: "Coverage caps",
        winner: "provider2",
        explanation: "First American's Premium plan reportedly allows up to $7,000 for appliances, above Choice's $3,000 per item.",
        supportingPoints: ["$7,000 (Premium)", "$3,000 at Choice"],
      },
      {
        name: "Plan simplicity",
        winner: "provider1",
        explanation: "Choice's Basic and Total plans are easy to compare online.",
        supportingPoints: ["Two plans", "Clear add-on menu"],
      },
      {
        name: "Service fee options",
        winner: "provider2",
        explanation: "First American lets you choose a $75, $100 or $125 fee to balance premium against per-visit cost.",
        supportingPoints: ["Three fee levels", "Higher fee, lower premium"],
      },
    ],
    features: features("choice-home-warranty", "first-american", { states: "provider1", caps: "provider2", fee: "provider2" }),
    updatedAt: UPDATED,
  },
  {
    slug: "choice-home-warranty-vs-home-warranty-of-america",
    provider1Id: "choice-home-warranty",
    provider2Id: "home-warranty-of-america",
    title: "Choice Home Warranty vs Home Warranty of America",
    matchupLabel: "Choice vs Home Warranty of America",
    subtitle: "Sister brands with different plans, caps and contract lengths",
    description:
      "Compare Choice Home Warranty and Home Warranty of America (HWA) - same owner, different plans, caps, contract terms and availability.",
    intro:
      "Choice Home Warranty bought Home Warranty of America in 2022, but the two still sell separate plans. Choice offers Basic and Total plans with a $3,000 per-item cap; HWA offers Premier and Premier Plus with up to $5,000 on most approved repairs and 13-month contracts. Here's how they compare.",
    verdict:
      "Choice edges this matchup on its simpler plans and a much larger base of customer reviews at a similar price. HWA is a strong alternative if you want higher repair limits, a 13-month term or you live in Washington, where Choice doesn't sell plans.",
    verdictWinnerPoints: ["Larger customer review base", "Two simple plans", "Frequent first-month promotions"],
    verdictLoserPoints: ["Up to $5,000 on most repairs", "Available in all 50 states", "13-month contracts"],
    winnerId: "choice-home-warranty",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider2",
        explanation: "HWA reportedly pays up to $5,000 on most approved repairs; Choice caps covered items at $3,000.",
        supportingPoints: ["$5,000 at HWA", "$3,000 at Choice"],
      },
      {
        name: "Availability",
        winner: "provider2",
        explanation: "HWA sells in all 50 states; Choice is not sold in Washington.",
        supportingPoints: ["HWA: 50 states", "Choice: 49 states"],
      },
      {
        name: "Customer reviews",
        winner: "provider1",
        explanation: "Choice has a far larger Trustpilot review base (60,000+) at a similar average score.",
        supportingPoints: ["Choice: 3.9 across 63,234", "HWA: 4.0 across 3,403"],
      },
      {
        name: "Price",
        winner: "tie",
        explanation: "Reported prices are similar: HWA's sample quote was ~$48-$61/mo and Choice's plans ~$46-$58/mo.",
        supportingPoints: ["Similar monthly cost", "Both ~$100 service fee"],
      },
    ],
    features: features("choice-home-warranty", "home-warranty-of-america", { caps: "provider2", states: "provider2" }),
    updatedAt: UPDATED,
  },
  {
    slug: "select-home-warranty-vs-home-warranty-of-america",
    provider1Id: "select-home-warranty",
    provider2Id: "home-warranty-of-america",
    title: "Select Home Warranty vs Home Warranty of America",
    matchupLabel: "Select vs Home Warranty of America",
    subtitle: "Promotion-driven low prices vs much higher repair limits",
    description:
      "Compare Select Home Warranty and Home Warranty of America - price, promotions, coverage caps, availability and which is better value.",
    intro:
      "Select and HWA both sell affordable direct-to-consumer plans, but their coverage limits are very different. Here's how they compare.",
    verdict:
      "Home Warranty of America wins this matchup: its reported $5,000 limit on most repairs is roughly ten times Select's reported ~$500 per-item caps, and it sells in all 50 states. Select's promotions can make its first year cheaper, but a single large repair can erase that saving.",
    verdictWinnerPoints: ["Up to $5,000 on most repairs", "All 50 states", "13-month contracts"],
    verdictLoserPoints: ["Free months on annual plans", "Free roof leak coverage in promos", "Lower typical service fee"],
    winnerId: "home-warranty-of-america",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider2",
        explanation: "HWA's reported $5,000 limit on most approved repairs is far above Select's reported ~$500 per-item caps.",
        supportingPoints: ["$5,000 at HWA", "~$500 at Select"],
      },
      {
        name: "Promotions",
        winner: "provider1",
        explanation: "Select regularly offers free months, $150 off and free roof coverage on annual plans.",
        supportingPoints: ["Free months", "Free roof coverage"],
      },
      {
        name: "Availability",
        winner: "provider2",
        explanation: "HWA sells in all 50 states; Select is reported unavailable in Nevada, Washington and Wisconsin.",
        supportingPoints: ["HWA: 50 states", "Select: 47 states (reported)"],
      },
      {
        name: "Service call fee",
        winner: "provider1",
        explanation: "Select's typical fee (~$60-$75) is below HWA's ~$100.",
        supportingPoints: ["~$60-$75 at Select", "~$100 at HWA"],
      },
    ],
    features: features("select-home-warranty", "home-warranty-of-america", { caps: "provider2", states: "provider2", fee: "provider1" }),
    updatedAt: UPDATED,
  },
  {
    slug: "american-home-shield-vs-2-10-home-buyers-warranty",
    provider1Id: "american-home-shield",
    provider2Id: "2-10-home-buyers-warranty",
    title: "American Home Shield vs 2-10 Home Buyers Warranty",
    matchupLabel: "American Home Shield vs 2-10",
    subtitle: "Sister brands under Frontdoor - a home warranty leader vs a structural-warranty specialist",
    description:
      "Compare American Home Shield and 2-10 Home Buyers Warranty - both owned by Frontdoor - on plans, cost, caps and availability.",
    intro:
      "Since December 2024, American Home Shield and 2-10 Home Buyers Warranty have shared a parent company, Frontdoor, Inc. They remain separate brands: AHS is the largest consumer home warranty company, while 2-10 is best known for new-home structural warranties sold through builders. Here's how their home warranty plans compare.",
    verdict:
      "American Home Shield wins for homeowners shopping on their own: higher caps, more add-ons, 48-state availability and a much larger customer record. 2-10 is a reasonable option if a builder or agent offers it, and its starting price is low - but check its caps and state list first.",
    verdictWinnerPoints: ["Higher appliance and HVAC caps", "48-state availability", "Wide add-on menu"],
    verdictLoserPoints: ["Low starting price", "$50,000 aggregate per term", "Strong builder and real-estate presence"],
    winnerId: "american-home-shield",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider1",
        explanation: "Both list a $5,000 AC limit, but AHS offers up to $4,000 per appliance and covers all refrigerant on ShieldPlatinum, while 2-10 limits refrigerant to $10 per pound and some reviews cite $2,000 limits on other systems.",
        supportingPoints: ["All refrigerant on AHS ShieldPlatinum", "$10/lb refrigerant at 2-10"],
      },
      {
        name: "Price",
        winner: "provider2",
        explanation: "2-10's plans reportedly start around $27-$35 a month, below most AHS tiers.",
        supportingPoints: ["From ~$27-$35/mo at 2-10"],
      },
      {
        name: "Availability",
        winner: "provider1",
        explanation: "AHS is unavailable only in Alaska and Hawaii; 2-10 is reported unavailable in six states.",
        supportingPoints: ["AHS: 48 states", "2-10: 44 states (reported)"],
      },
      {
        name: "Reputation",
        winner: "provider1",
        explanation: "AHS has a large public review record to check; 2-10 has no Trustpilot profile, so there is far less public feedback on its consumer plans.",
        supportingPoints: ["AHS: 3.5 across 16,329 Trustpilot reviews", "2-10: no Trustpilot profile"],
      },
    ],
    features: features("american-home-shield", "2-10-home-buyers-warranty", { caps: "provider1", price: "provider2", states: "provider1" }),
    updatedAt: UPDATED,
  },
  {
    slug: "first-american-vs-2-10-home-buyers-warranty",
    provider1Id: "first-american",
    provider2Id: "2-10-home-buyers-warranty",
    title: "First American vs 2-10 Home Buyers Warranty",
    matchupLabel: "First American vs 2-10",
    subtitle: "Two real-estate favorites compared for buyers and sellers",
    description:
      "Compare First American Home Warranty and 2-10 Home Buyers Warranty for real estate transactions - plans, cost, caps and availability.",
    intro:
      "First American and 2-10 are both heavily used in real estate transactions - First American through its title and settlement parent, 2-10 through its builder and agent network. Here's how their home warranty plans compare.",
    verdict:
      "First American wins on coverage limits and customer reviews, with a 4.0 Trustpilot score across 19,350 reviews. 2-10 is the cheaper starting point and covers some states First American doesn't, so check which is offered at your closing.",
    verdictWinnerPoints: ["Higher appliance limits", "4.0 on Trustpilot", "Generous HVAC terms"],
    verdictLoserPoints: ["Lower starting price", "Builder structural-warranty expertise", "Frontdoor-owned"],
    winnerId: "first-american",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider1",
        explanation: "First American reportedly offers $3,500-$7,000 appliance limits; 2-10's 2025 sample contract sets a $5,000 AC limit and some reviews cite $2,000 limits on other systems.",
        supportingPoints: ["Up to $7,000 at First American", "$10/lb refrigerant at 2-10"],
      },
      {
        name: "Customer reviews",
        winner: "provider1",
        explanation: "First American has a large, positive Trustpilot record; 2-10 has no Trustpilot profile to compare.",
        supportingPoints: ["4.0 across 19,350", "2-10: no Trustpilot profile"],
      },
      {
        name: "Price",
        winner: "provider2",
        explanation: "2-10's plans reportedly start lower than First American's.",
        supportingPoints: ["From ~$27-$35/mo at 2-10"],
      },
      {
        name: "Availability",
        winner: "tie",
        explanation: "Neither is available everywhere: First American serves ~35-37 states, 2-10 roughly 44. Check your state for both.",
        supportingPoints: ["Both have state gaps"],
      },
    ],
    features: features("first-american", "2-10-home-buyers-warranty", { caps: "provider1", price: "provider2" }),
    updatedAt: UPDATED,
  },
  {
    slug: "choice-home-warranty-vs-home-service-club",
    provider1Id: "choice-home-warranty",
    provider2Id: "home-service-club",
    title: "Choice Home Warranty vs The Home Service Club",
    matchupLabel: "Choice vs The Home Service Club",
    subtitle: "Higher per-item caps vs no age limits on covered items",
    description:
      "Compare Choice Home Warranty and The Home Service Club, sister brands under Rely Home: plans, cost, caps, age limits and customer reviews.",
    intro:
      "Choice and The Home Service Club both sell direct to homeowners. The Home Service Club's standout feature is no age limit on covered systems and appliances; Choice's is a higher, simpler $3,000 per-item cap. Here's how they compare.",
    verdict:
      "Choice wins: its $3,000 per-item cap beats The Home Service Club's mostly $300-$2,000 item caps and $6,000-$9,000 annual limits, and its customer record is much stronger. The Home Service Club's no-age-limit policy is appealing for very old equipment, but read the caps carefully.",
    verdictWinnerPoints: ["$3,000 per covered item", "No annual aggregate cap reported", "Much larger public review record"],
    verdictLoserPoints: ["No age limit on covered items", "Lower service fee options", "Two simple plans"],
    winnerId: "choice-home-warranty",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider1",
        explanation: "Choice's $3,000 per-item cap is higher than most of The Home Service Club's per-item caps, which also sit under an annual aggregate.",
        supportingPoints: ["$3,000 at Choice", "$300-$2,000 per item at HSC"],
      },
      {
        name: "Older equipment",
        winner: "provider2",
        explanation: "The Home Service Club advertises no age limit on covered systems and appliances.",
        supportingPoints: ["No age limit at HSC"],
      },
      {
        name: "Customer reviews",
        winner: "provider1",
        explanation: "Choice has a large public review record (3.9 across 63,234 Trustpilot reviews); The Home Service Club has no Trustpilot profile.",
        supportingPoints: ["Choice: 3.9 on Trustpilot", "HSC: no Trustpilot profile"],
      },
      {
        name: "Price",
        winner: "tie",
        explanation: "Both land in a similar ~$45-$70/mo range depending on plan.",
        supportingPoints: ["Similar monthly cost"],
      },
    ],
    features: features("choice-home-warranty", "home-service-club", { caps: "provider1" }),
    updatedAt: UPDATED,
  },
  {
    slug: "american-home-shield-vs-home-service-club",
    provider1Id: "american-home-shield",
    provider2Id: "home-service-club",
    title: "American Home Shield vs The Home Service Club",
    matchupLabel: "American Home Shield vs The Home Service Club",
    subtitle: "Industry leader vs a smaller, no-age-limit plan",
    description:
      "Compare American Home Shield and The Home Service Club side by side: plans, monthly price, coverage caps, age limits and reputation.",
    intro:
      "American Home Shield is the largest home warranty company in the US; The Home Service Club is a smaller provider that stands out for covering items regardless of age. Here's how they compare.",
    verdict:
      "American Home Shield wins clearly on caps, plan options and reputation. The Home Service Club is only worth considering if you have very old equipment and accept its low per-item and annual limits.",
    verdictWinnerPoints: ["$5,000 HVAC cap", "Up to $4,000 per appliance", "BBB accredited"],
    verdictLoserPoints: ["No age limit on items", "Simple two-plan lineup", "Comparable mid-range price"],
    winnerId: "american-home-shield",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider1",
        explanation: "AHS's caps are substantially higher than The Home Service Club's mostly $300-$2,000 item limits.",
        supportingPoints: ["$5,000 HVAC at AHS", "$6,000-$9,000 annual cap at HSC"],
      },
      {
        name: "Older equipment",
        winner: "provider2",
        explanation: "The Home Service Club covers items regardless of age.",
        supportingPoints: ["No age limit"],
      },
      {
        name: "Reputation",
        winner: "provider1",
        explanation: "AHS has a long track record and a large public review record; The Home Service Club has no Trustpilot profile, so there is less public feedback to check.",
        supportingPoints: ["AHS since 1971", "HSC: no Trustpilot profile"],
      },
      {
        name: "Plan options",
        winner: "provider1",
        explanation: "AHS offers three tiers and a long add-on list.",
        supportingPoints: ["Three tiers", "Many add-ons"],
      },
    ],
    features: features("american-home-shield", "home-service-club", { caps: "provider1", since: "provider1" }),
    updatedAt: UPDATED,
  },
  {
    slug: "home-warranty-of-america-vs-home-service-club",
    provider1Id: "home-warranty-of-america",
    provider2Id: "home-service-club",
    title: "Home Warranty of America vs The Home Service Club",
    matchupLabel: "HWA vs The Home Service Club",
    subtitle: "Higher repair limits vs no age limits",
    description:
      "Compare Home Warranty of America and The Home Service Club, sister brands under Rely Home: plans, price, caps, availability and reviews.",
    intro:
      "HWA and The Home Service Club are mid-priced alternatives to the biggest brands. HWA offers higher repair limits and nationwide availability; The Home Service Club covers items regardless of age. Here's how they compare.",
    verdict:
      "Home Warranty of America wins on limits (up to $5,000 on most repairs), 50-state availability and a public Trustpilot record (4.0). The Home Service Club suits homes with very old equipment, within its lower caps.",
    verdictWinnerPoints: ["Up to $5,000 on most repairs", "All 50 states", "4.0 on Trustpilot"],
    verdictLoserPoints: ["No age limit on items", "Lower service fee options", "Comprehensive plan covers 33 items"],
    winnerId: "home-warranty-of-america",
    categories: [
      {
        name: "Coverage caps",
        winner: "provider1",
        explanation: "HWA's reported $5,000 repair limit beats The Home Service Club's mostly $300-$2,000 per-item caps.",
        supportingPoints: ["$5,000 at HWA", "$300-$2,000 at HSC"],
      },
      {
        name: "Older equipment",
        winner: "provider2",
        explanation: "The Home Service Club covers items regardless of age.",
        supportingPoints: ["No age limit"],
      },
      {
        name: "Customer reviews",
        winner: "provider1",
        explanation: "HWA shows 4.0 across 3,403 Trustpilot reviews; The Home Service Club has no Trustpilot profile.",
        supportingPoints: ["HWA: 4.0 on Trustpilot", "HSC: no Trustpilot profile"],
      },
      {
        name: "Price",
        winner: "tie",
        explanation: "Both sit in a similar ~$48-$67/mo range.",
        supportingPoints: ["Similar monthly cost"],
      },
    ],
    features: features("home-warranty-of-america", "home-service-club", { caps: "provider1", states: "provider1" }),
    updatedAt: UPDATED,
  },
  {
    slug: "american-home-shield-vs-home-warranty-of-america",
    provider1Id: "american-home-shield",
    provider2Id: "home-warranty-of-america",
    title: "American Home Shield vs Home Warranty of America",
    subtitle: "The biggest national brand vs a $5,000-per-item plan sold in all 50 states",
    description:
      "American Home Shield vs Home Warranty of America (HWA): plans, prices, coverage limits, service fees, availability and which is better for your home in 2026.",
    intro:
      "American Home Shield, founded in 1971 and owned by Frontdoor, sells three tiers with clearly published limits. Home Warranty of America, owned by Choice Home Warranty since 2022, sells two plans with up to $5,000 per covered item and is available in every state. Here's how they compare on the terms that decide a claim.",
    verdict:
      "American Home Shield is the better pick for most homes: $5,000 per HVAC system, a $50,000 total cap, unlimited refrigerant on ShieldPlatinum and the most complete top tier. Home Warranty of America is worth a look if you live in Alaska or Hawaii (where AHS isn't sold) or want a single high per-item limit, but its $15,000 total cap and sub-limits on items like tankless water heaters are lower.",
    verdictWinnerPoints: ["$5,000 per HVAC system on every plan", "$50,000 total cap per term", "Unlimited refrigerant and code coverage on ShieldPlatinum"],
    verdictLoserPoints: ["Up to $5,000 per covered item", "Sold in all 50 states", "AC included only on Premier Plus"],
    winnerId: "american-home-shield",
    categories: [
      { name: "Coverage limits", winner: "provider1", explanation: "Both advertise up to $5,000 on major items, but AHS's $50,000 total cap is far above HWA's $15,000, and HWA has reported sub-limits such as $1,000 for tankless water heaters.", supportingPoints: ["AHS: $50,000 per term", "HWA: $15,000 per term"] },
      { name: "Top-tier extras", winner: "provider1", explanation: "ShieldPlatinum adds unlimited refrigerant, an annual HVAC tune-up, roof leak repair up to $1,000 and $250 for permits and code. HWA sells code coverage as an add-on.", supportingPoints: ["ShieldPlatinum extras", "HWA code coverage optional"] },
      { name: "Availability", winner: "provider2", explanation: "HWA is sold in all 50 states; AHS isn't available in Alaska or Hawaii.", supportingPoints: ["HWA: all 50 states", "AHS: not in AK or HI"] },
      { name: "Price", winner: "tie", explanation: "AHS ranges from about $30 a month (systems only) to $90 (Platinum); HWA's sample quotes run about $48-$61. Comparable combined plans cost about the same.", supportingPoints: ["AHS ~$30-$90/mo", "HWA ~$48-$61/mo"] },
    ],
    features: features("american-home-shield", "home-warranty-of-america", { caps: "provider1", states: "provider2", since: "provider1" }),
    updatedAt: "2026-12-10",
  },
  {
    slug: "choice-home-warranty-vs-2-10-home-buyers-warranty",
    provider1Id: "choice-home-warranty",
    provider2Id: "2-10-home-buyers-warranty",
    title: "Choice Home Warranty vs 2-10 Home Buyers Warranty",
    subtitle: "Two simple plans with a $3,000 per-item limit vs a builder and real estate specialist",
    description:
      "Choice Home Warranty vs 2-10 Home Buyers Warranty: plans, prices, coverage limits, service fees and which is better for homeowners and home buyers in 2026.",
    intro:
      "Choice Home Warranty sells two straightforward plans directly to homeowners with a $3,000 limit on every covered item. 2-10 Home Buyers Warranty, owned by Frontdoor since 2024, is best known in real estate and new construction, with published limits of $5,000 per HVAC system and $2,000 per appliance. Here's how they compare.",
    verdict:
      "Choice is our pick for most existing homeowners: simple plans, a $3,000 limit on every covered item (above 2-10's $2,000 appliance limit) and availability in 49 states. 2-10 is the better fit for buyers of new construction or homes sold through its real estate partners, and its $5,000 HVAC limit is higher than Choice's $3,000.",
    verdictWinnerPoints: ["$3,000 per covered item, including appliances", "Two easy-to-compare plans", "Sold in 49 states"],
    verdictLoserPoints: ["$5,000 per HVAC system", "Strong builder and real estate programs", "$50,000 total cap per term"],
    winnerId: "choice-home-warranty",
    categories: [
      { name: "Appliance limits", winner: "provider1", explanation: "Choice pays up to $3,000 per covered appliance; 2-10's help center lists $2,000 per appliance.", supportingPoints: ["Choice: $3,000", "2-10: $2,000"] },
      { name: "HVAC limits", winner: "provider2", explanation: "2-10 lists $5,000 per covered HVAC system (with $10 per pound of refrigerant inside the limit); Choice's limit is $3,000.", supportingPoints: ["2-10: $5,000 per system", "Choice: $3,000"] },
      { name: "Plan simplicity", winner: "provider1", explanation: "Choice's Basic and Total plans are easy to compare; 2-10's plan names vary by sales channel and changed in 2026.", supportingPoints: ["Choice: two plans", "2-10: names vary by channel"] },
      { name: "Home buyers and new construction", winner: "provider2", explanation: "2-10 has deep builder and real estate relationships, and buyer coverage starts at closing.", supportingPoints: ["Builder warranties", "Real estate programs"] },
      { name: "Availability", winner: "provider1", explanation: "Choice is sold everywhere except Washington; 2-10 is reported as unavailable in several states, including Alaska and Hawaii.", supportingPoints: ["Choice: not in WA", "2-10: several states excluded"] },
    ],
    features: features("choice-home-warranty", "2-10-home-buyers-warranty", { states: "provider1", caps: "provider2" }),
    updatedAt: "2026-12-10",
  },
  {
    slug: "select-home-warranty-vs-first-american",
    provider1Id: "first-american",
    provider2Id: "select-home-warranty",
    title: "Select Home Warranty vs First American",
    matchupLabel: "Select Home Warranty vs First American",
    subtitle: "The lowest prices vs the highest HVAC and appliance limits",
    description:
      "Select Home Warranty vs First American: prices, coverage limits, service fees, availability and which home warranty is better value in 2026.",
    intro:
      "Select Home Warranty and First American sit at opposite ends of the market. Select is one of the cheapest plans we track, with limits of about $500 per appliance. First American costs more but has no dollar limit on conventional HVAC and $3,500-$7,000 per appliance, in the roughly 35-37 states where it's sold.",
    verdict:
      "First American is the better home warranty where it's available: its limits are many times higher than Select's, which matters on any real replacement. Select is only the better choice if you want the lowest monthly price for small repairs and accept low caps and possible cash payouts at depreciated value.",
    verdictWinnerPoints: ["No dollar limit on conventional HVAC", "$3,500-$7,000 per appliance", "No annual total cap"],
    verdictLoserPoints: ["Among the lowest monthly prices", "Cheap add-ons and frequent promotions", "Sold in more states"],
    winnerId: "first-american",
    categories: [
      { name: "Coverage limits", winner: "provider1", explanation: "First American: no dollar limit on conventional HVAC and $3,500-$7,000 per appliance. Select: about $500 per appliance and about $2,000-$3,000 for HVAC.", supportingPoints: ["FA: high limits", "Select: ~$500 per item"] },
      { name: "Price", winner: "provider2", explanation: "Select's plans run about $36-$64 a month before promotions; First American's run about $37-$142 depending on plan and state.", supportingPoints: ["Select ~$36-$64/mo", "FA ~$37-$142/mo"] },
      { name: "How replacements are paid", winner: "provider1", explanation: "First American pays cash at negotiated supplier rates; Select's terms allow cash at the item's depreciated value, which can be a small fraction of a new item's cost.", supportingPoints: ["FA: supplier rates", "Select: depreciated value"] },
      { name: "Availability", winner: "provider2", explanation: "Select is reported unavailable in only a few states; First American sells in about 35-37 states plus D.C.", supportingPoints: ["Select: most states", "FA: ~35-37 states + DC"] },
    ],
    features: features("first-american", "select-home-warranty", { caps: "provider1", price: "provider2" }),
    updatedAt: "2026-12-15",
  },
  {
    slug: "select-home-warranty-vs-home-service-club",
    provider1Id: "select-home-warranty",
    provider2Id: "home-service-club",
    title: "Select Home Warranty vs The Home Service Club",
    subtitle: "Two budget plans: low monthly prices vs coverage regardless of age",
    description:
      "Select Home Warranty vs The Home Service Club: prices, coverage limits, service fees and which budget home warranty is better in 2026.",
    intro:
      "Select Home Warranty and The Home Service Club both sell lower-limit plans. Select is cheaper per month and frequently runs promotions; The Home Service Club covers items regardless of age, make or model but caps each item at $300-$2,000 and the whole plan at about $6,000-$9,000 a year.",
    verdict:
      "Select is the better budget pick for most homes thanks to its lower prices and cheap add-ons. The Home Service Club suits homeowners with very old appliances who value its age-agnostic coverage, but both plans have low limits - if replacements are your worry, a higher-limit plan such as Choice ($3,000 per item) is worth comparing.",
    verdictWinnerPoints: ["Lower monthly price", "Cheap add-ons and frequent promotions", "Three plans to fit systems, appliances or both"],
    verdictLoserPoints: ["Covers items regardless of age, make or model", "Higher per-item caps on some items", "Comprehensive plan covers 33 items"],
    winnerId: "select-home-warranty",
    categories: [
      { name: "Price", winner: "provider1", explanation: "Select runs about $36-$64 a month before promotions; The Home Service Club about $54-$67.", supportingPoints: ["Select ~$36-$64/mo", "HSC ~$54-$67/mo"] },
      { name: "Coverage limits", winner: "provider2", explanation: "Select caps many items at about $500; The Home Service Club's caps run $300-$2,000 by item, though its annual totals are only about $6,000-$9,000.", supportingPoints: ["Select ~$500 per item", "HSC $300-$2,000 per item"] },
      { name: "Older equipment", winner: "provider2", explanation: "The Home Service Club says it covers items regardless of age, make or model.", supportingPoints: ["Age-agnostic coverage"] },
      { name: "Plan options", winner: "provider1", explanation: "Select's Bronze, Gold and Platinum Care map neatly to appliances, systems or both.", supportingPoints: ["Three clear tiers"] },
    ],
    features: features("select-home-warranty", "home-service-club", { price: "provider1" }),
    updatedAt: "2026-12-15",
  },
  {
    slug: "select-home-warranty-vs-2-10-home-buyers-warranty",
    provider1Id: "2-10-home-buyers-warranty",
    provider2Id: "select-home-warranty",
    title: "Select Home Warranty vs 2-10 Home Buyers Warranty",
    matchupLabel: "Select Home Warranty vs 2-10 Home Buyers Warranty",
    subtitle: "A low-price plan vs clear $5,000 HVAC and $2,000 appliance limits",
    description:
      "Select Home Warranty vs 2-10 Home Buyers Warranty: prices, coverage limits, service fees and which home warranty is better value in 2026.",
    intro:
      "Select Home Warranty competes on price, with limits of about $500 per appliance. 2-10 Home Buyers Warranty, owned by Frontdoor, publishes higher limits - $5,000 per HVAC system, $2,000 per appliance and $50,000 per term - and is strong in real estate and new construction.",
    verdict:
      "2-10 is the better home warranty for most people: its published limits are several times higher than Select's on the items that cost the most to fix. Select is only the better pick if the lowest monthly price matters most and you mainly expect small repairs.",
    verdictWinnerPoints: ["$5,000 per HVAC system", "$2,000 per appliance", "$50,000 total cap per term"],
    verdictLoserPoints: ["Lower monthly price", "Cheap add-ons and promotions", "Sold in more states"],
    winnerId: "2-10-home-buyers-warranty",
    categories: [
      { name: "Coverage limits", winner: "provider1", explanation: "2-10: $5,000 per HVAC system and $2,000 per appliance. Select: about $500 per appliance and about $2,000-$3,000 for HVAC.", supportingPoints: ["2-10: $5,000 HVAC", "Select: ~$500 per item"] },
      { name: "Price", winner: "provider2", explanation: "Select's plans run about $36-$64 a month before promotions; 2-10 prices by address, with plans reported from about $27-$35 a month at the low end.", supportingPoints: ["Select ~$36-$64/mo", "2-10 quoted by address"] },
      { name: "How replacements are paid", winner: "provider1", explanation: "Select's terms allow cash at depreciated value; we found no depreciation clause in 2-10's published materials.", supportingPoints: ["Select: depreciated value"] },
      { name: "Home buyers", winner: "provider1", explanation: "2-10's buyer plans start at closing and it has strong builder relationships.", supportingPoints: ["Real estate and builder programs"] },
    ],
    features: features("2-10-home-buyers-warranty", "select-home-warranty", { caps: "provider1" }),
    updatedAt: "2026-12-20",
  },
  {
    slug: "first-american-vs-home-warranty-of-america",
    provider1Id: "first-american",
    provider2Id: "home-warranty-of-america",
    title: "First American vs Home Warranty of America",
    subtitle: "The highest HVAC limits vs a $5,000-per-item plan in all 50 states",
    description:
      "First American vs Home Warranty of America (HWA): prices, coverage limits, service fees, availability and which home warranty is better in 2026.",
    intro:
      "First American Home Warranty has no dollar limit on conventional HVAC and high appliance limits, but sells in only about 35-37 states. Home Warranty of America, owned by Choice since 2022, offers up to $5,000 per covered item with a $15,000 total cap and sells in every state.",
    verdict:
      "First American is the better choice where it's sold, especially for older or expensive HVAC systems: no dollar limit on conventional HVAC and no annual total cap. Home Warranty of America is the better option if First American isn't available in your state.",
    verdictWinnerPoints: ["No dollar limit on conventional HVAC", "No annual total cap", "$3,500-$7,000 per appliance"],
    verdictLoserPoints: ["Sold in all 50 states", "Up to $5,000 per covered item", "Simple two-plan lineup"],
    winnerId: "first-american",
    categories: [
      { name: "HVAC coverage", winner: "provider1", explanation: "First American has no dollar limit on conventional HVAC; HWA covers up to $5,000 per item, with some heating systems capped at $1,500 per reviewers.", supportingPoints: ["FA: no dollar limit", "HWA: up to $5,000"] },
      { name: "Total cap", winner: "provider1", explanation: "First American has no annual total cap; HWA's is $15,000 per term.", supportingPoints: ["FA: none", "HWA: $15,000"] },
      { name: "Availability", winner: "provider2", explanation: "HWA sells in all 50 states; First American in about 35-37 states plus D.C.", supportingPoints: ["HWA: 50 states", "FA: ~35-37 states + DC"] },
      { name: "Price", winner: "tie", explanation: "HWA's sample quotes run about $48-$61 a month; First American ranges about $37-$142 by plan and state.", supportingPoints: ["Similar for comparable plans"] },
    ],
    features: features("first-american", "home-warranty-of-america", { caps: "provider1", states: "provider2" }),
    updatedAt: "2026-12-20",
  },
  {
    slug: "first-american-vs-home-service-club",
    provider1Id: "first-american",
    provider2Id: "home-service-club",
    title: "First American vs The Home Service Club",
    subtitle: "High limits and no annual cap vs low caps with age-agnostic coverage",
    description:
      "First American vs The Home Service Club: prices, coverage limits, service fees and which home warranty is better for your home in 2026.",
    intro:
      "First American offers some of the highest limits we track - no dollar limit on conventional HVAC and no annual total cap. The Home Service Club covers items regardless of age but caps most items at $300-$2,000 and the whole plan at about $6,000-$9,000 a year.",
    verdict:
      "First American is the clear pick where it's sold: a single HVAC replacement can exhaust much of The Home Service Club's annual total, while First American has no dollar limit on conventional HVAC. The Home Service Club is an option where First American isn't available and your main need is small repairs on older items.",
    verdictWinnerPoints: ["No dollar limit on conventional HVAC", "No annual total cap", "$3,500-$7,000 per appliance"],
    verdictLoserPoints: ["Covers items regardless of age", "Comprehensive plan covers 33 items"],
    winnerId: "first-american",
    categories: [
      { name: "Coverage limits", winner: "provider1", explanation: "First American: no dollar limit on conventional HVAC, $3,500-$7,000 per appliance, no annual cap. HSC: $300-$2,000 per item and $6,000-$9,000 per year.", supportingPoints: ["FA: high limits", "HSC: low caps"] },
      { name: "Older equipment", winner: "provider2", explanation: "The Home Service Club advertises coverage regardless of age, make or model; First American also covers older items that are working when coverage starts.", supportingPoints: ["Age-agnostic coverage"] },
      { name: "Availability", winner: "provider2", explanation: "First American sells in about 35-37 states plus D.C.; The Home Service Club reports no excluded states.", supportingPoints: ["FA: ~35-37 states + DC"] },
    ],
    features: features("first-american", "home-service-club", { caps: "provider1" }),
    updatedAt: "2026-12-22",
  },
  {
    slug: "home-warranty-of-america-vs-2-10-home-buyers-warranty",
    provider1Id: "home-warranty-of-america",
    provider2Id: "2-10-home-buyers-warranty",
    title: "Home Warranty of America vs 2-10 Home Buyers Warranty",
    subtitle: "Up to $5,000 per item in all 50 states vs a real estate and builder specialist",
    description:
      "Home Warranty of America vs 2-10 Home Buyers Warranty: prices, coverage limits, service fees, availability and which is better in 2026.",
    intro:
      "Home Warranty of America, owned by Choice, offers up to $5,000 per covered item and sells in every state. 2-10 Home Buyers Warranty, owned by Frontdoor, lists $5,000 per HVAC system, $2,000 per appliance and $50,000 per term, and focuses on home buyers and new construction.",
    verdict:
      "Home Warranty of America is the better pick for most existing homeowners: up to $5,000 per item (including appliances, above 2-10's $2,000) and availability in all 50 states. 2-10 is better for buyers of new construction and for anyone who wants its higher $50,000 total cap.",
    verdictWinnerPoints: ["Up to $5,000 per covered item", "Sold in all 50 states", "Simple two-plan lineup"],
    verdictLoserPoints: ["$50,000 total cap per term", "Builder and real estate programs", "Published, clear limits"],
    winnerId: "home-warranty-of-america",
    categories: [
      { name: "Per-item limits", winner: "provider1", explanation: "HWA advertises up to $5,000 per covered item; 2-10 lists $5,000 for HVAC but $2,000 per appliance.", supportingPoints: ["HWA: up to $5,000", "2-10: $2,000 appliances"] },
      { name: "Total cap", winner: "provider2", explanation: "2-10's total cap is $50,000 per term; HWA's is $15,000.", supportingPoints: ["2-10: $50,000", "HWA: $15,000"] },
      { name: "Availability", winner: "provider1", explanation: "HWA sells in all 50 states; 2-10 is reported as unavailable in several states.", supportingPoints: ["HWA: 50 states"] },
      { name: "Home buyers", winner: "provider2", explanation: "2-10 is a specialist in builder and real estate warranties, with buyer coverage starting at closing.", supportingPoints: ["Builder programs"] },
    ],
    features: features("home-warranty-of-america", "2-10-home-buyers-warranty", { states: "provider1" }),
    updatedAt: "2026-12-22",
  },
  {
    slug: "home-service-club-vs-2-10-home-buyers-warranty",
    provider1Id: "2-10-home-buyers-warranty",
    provider2Id: "home-service-club",
    title: "The Home Service Club vs 2-10 Home Buyers Warranty",
    matchupLabel: "The Home Service Club vs 2-10 Home Buyers Warranty",
    subtitle: "Low caps with age-agnostic coverage vs published $5,000 HVAC limits",
    description:
      "The Home Service Club vs 2-10 Home Buyers Warranty: prices, coverage limits, service fees and which home warranty is better value in 2026.",
    intro:
      "The Home Service Club covers items regardless of age, make or model, with caps of $300-$2,000 per item and $6,000-$9,000 per year. 2-10 Home Buyers Warranty lists $5,000 per HVAC system, $2,000 per appliance and $50,000 per term.",
    verdict:
      "2-10 is the better choice for most homes: its HVAC limit and annual total are far higher, which matters on any major failure. The Home Service Club suits homeowners who mainly want small repairs on very old items.",
    verdictWinnerPoints: ["$5,000 per HVAC system", "$50,000 total cap per term", "Strong real estate and builder programs"],
    verdictLoserPoints: ["Covers items regardless of age", "Comprehensive plan covers 33 items"],
    winnerId: "2-10-home-buyers-warranty",
    categories: [
      { name: "Coverage limits", winner: "provider1", explanation: "2-10: $5,000 per HVAC system, $2,000 per appliance, $50,000 per term. HSC: $300-$2,000 per item and $6,000-$9,000 per year.", supportingPoints: ["2-10: higher limits", "HSC: low caps"] },
      { name: "Older equipment", winner: "provider2", explanation: "The Home Service Club advertises coverage regardless of age, make or model.", supportingPoints: ["Age-agnostic coverage"] },
      { name: "Price", winner: "tie", explanation: "HSC runs about $54-$67 a month; 2-10 starts around $27-$35 a month but prices by address and plan.", supportingPoints: ["Compare quotes"] },
    ],
    features: features("2-10-home-buyers-warranty", "home-service-club", { caps: "provider1" }),
    updatedAt: "2026-12-29",
  },];

/**
 * Comparison pages written but not yet published. They are released two a
 * week (move the first two entries into `battles` above, set updatedAt to the
 * release date) so new pages reach Google gradually rather than all at once.
 * Exported so it isn't flagged as unused; nothing renders it.
 */
export const battleQueue: BattleData[] = [
  // Remaining matchups among our seven companies. Facts mirror FACTS above,
  // our reviews and the coverage-limits / HVAC guides (Nov-Dec 2026).
];

const AUTHOR = "Top Home Warranty Editorial Team";
const DISCLAIMER =
  "<p><em>This article is general information, not legal, insurance or financial advice. Coverage, prices and terms vary by company, plan and state - always read the full sample contract before you buy.</em></p>";

export const homeWarrantyConfig: SiteConfig = {
  siteName: "Top Home Warranty",
  disclosureText:
    "Some providers featured on this site may compensate us. This may affect the order and placement of listings but does not influence our editorial ratings or reviews.",

  hero: {
    backgroundImageUrl: "",
    imageAlt: "Home warranty coverage for home systems and appliances",
    updatedLabel: "Last Updated: October 2026",
    h1: "Best Home Warranty Companies of 2026",
    h2: "The top home warranty plans, ranked and reviewed",
    description:
      "Compare home warranty companies by coverage, price, service fees, coverage caps and real claims experience.",
  },

  sidebar: {
    socialProofNumber: "12,600+",
    socialProofText: "homeowners compared home warranty plans on our platform this month.",
    secureTitle: "Independent & Unbiased",
    secureText:
      "We compare published plans and contracts side by side - and we never sell your information to warranty companies.",
    featuredImageUrl: "/sidebar-featured.webp",
    featuredImageAlt: "Home warranty plans compared",
    featuredImageLink: "#",
    blockOrder: ["secureBadge", "editorialReviews", "rankingMethodology", "disclosure"],
  },

  ranking: {
    providerOrder: [
      "choice-home-warranty",
      "american-home-shield",
      "select-home-warranty",
      "first-american",
      "home-warranty-of-america",
      "home-service-club",
      "2-10-home-buyers-warranty",
    ],
    positions: [
      { score: 9.6, starRating: 5, label: "Exceptional", badge: "Our Top Pick" },
      { score: 9.4, starRating: 5, label: "Excellent" },
      { score: 9.1, starRating: 5, label: "Excellent" },
      { score: 8.9, starRating: 4, label: "Very Good" },
      { score: 8.7, starRating: 4, label: "Very Good" },
      { score: 8.3, starRating: 4, label: "Very Good" },
      { score: 8.1, starRating: 4, label: "Very Good" },
    ],
  },

  providers: [
    {
      id: "choice-home-warranty",
      websiteUrl: "https://www.choicehomewarranty.com/",
      foundingYear: "2008",
      name: "Choice Home Warranty",
      tagline:
        "Two simple plans covering home systems and appliances, with a $3,000 per-item cap and coverage in 49 states",
      logo: "/logos/choice-home-warranty.png",
      smallLogo: "/logos/choice-home-warranty.png",
      highlights: [
        "Basic & Total plans",
        "$3,000 per covered item",
        "Online claims, 24/7",
        "Available in 49 states",
      ],
      // Commission Junction (CJ) tracking link, Nov 2026 - CJ redirects to
      // Choice and attaches its own click ID.
      affiliateUrl: "https://www.tkqlhce.com/click-101808691-12343542",
      ctaText: "Get a Quote",
      excludedStates: ["WA"],
      // Trustpilot profile header captured Oct 26, 2026: 3.9 across 63,234
      // reviews (claimed profile, paid Trustpilot subscription).
      trustpilotRating: "3.9",
      trustpilotReviewCount: "63,234",
      trustpilotReviews: choiceReviews,
      customerVoice: choiceVoice,
    },
    {
      id: "american-home-shield",
      websiteUrl: "https://www.ahs.com/",
      foundingYear: "1971",
      name: "American Home Shield",
      tagline:
        "The industry's oldest home warranty company - three plan tiers, a choice of service fee and some of the highest coverage caps",
      logo: "/logos/american-home-shield.png",
      smallLogo: "/logos/american-home-shield.png",
      highlights: [
        "ShieldSilver, Gold & Platinum",
        "Up to $5,000 HVAC coverage",
        "Choose a $100 or $125 fee",
        "In business since 1971",
      ],
      affiliateUrl: "https://www.ahs.com/",
      ctaText: "Get a Quote",
      excludedStates: ["AK", "HI"],
      // Trustpilot profile header captured Oct 26, 2026: 3.5 across 16,329
      // reviews (claimed profile, paid Trustpilot subscription).
      trustpilotRating: "3.5",
      trustpilotReviewCount: "16,329",
      trustpilotReviews: ahsReviews,
      customerVoice: ahsVoice,
    },
    {
      id: "select-home-warranty",
      websiteUrl: "https://www.selecthomewarranty.com/",
      foundingYear: "2012",
      name: "Select Home Warranty",
      tagline:
        "One of the lowest-cost plans available, with frequent free-month and free roof coverage promotions",
      logo: "/logos/select-home-warranty.png",
      smallLogo: "/logos/select-home-warranty.png",
      highlights: [
        "Bronze, Gold & Platinum Care",
        "Low starting price",
        "Free roof leak coverage promo",
        "Multi-year plan options",
      ],
      affiliateUrl: "https://www.selecthomewarranty.com/",
      ctaText: "Get a Quote",
      excludedStates: ["NV", "WA", "WI"],
      // Trustpilot profile header captured Oct 26, 2026: 3.2 across 6,413
      // reviews (claimed profile; no paid-subscription badge shown).
      trustpilotRating: "3.2",
      trustpilotReviewCount: "6,413",
      trustpilotReviews: selectReviews,
      customerVoice: selectVoice,
    },
    {
      id: "first-american",
      websiteUrl: "https://homewarranty.firstam.com/",
      foundingYear: "1984",
      name: "First American Home Warranty",
      tagline:
        "A real-estate favorite backed by First American Financial, with high appliance limits and generous HVAC terms",
      logo: "/logos/first-american.png",
      smallLogo: "/logos/first-american.png",
      highlights: [
        "Up to $7,000 appliance limit",
        "Choose a $75-$125 service fee",
        "Popular with buyers & sellers",
        "4.0 on Trustpilot",
      ],
      affiliateUrl: "https://homewarranty.firstam.com/",
      ctaText: "Get a Quote",
      // Trustpilot profile header captured Oct 26, 2026: 4.0 across 19,350
      // reviews (claimed profile, paid Trustpilot subscription).
      trustpilotRating: "4.0",
      trustpilotReviewCount: "19,350",
      trustpilotReviews: firstAmericanReviews,
      customerVoice: firstAmericanVoice,
    },
    {
      id: "home-warranty-of-america",
      websiteUrl: "https://www.hwahomewarranty.com/",
      foundingYear: "1996",
      name: "Home Warranty of America",
      tagline:
        "Nationwide coverage with up to $5,000 on most approved repairs and 13-month contracts",
      logo: "/logos/home-warranty-of-america.png",
      smallLogo: "/logos/home-warranty-of-america.png",
      highlights: [
        "Premier & Premier Plus plans",
        "Up to $5,000 on most repairs",
        "Available in all 50 states",
        "13-month contracts",
      ],
      affiliateUrl: "https://www.hwahomewarranty.com/",
      ctaText: "Get a Quote",
      // Trustpilot profile header captured Oct 26, 2026: 4.0 across 3,403
      // reviews (claimed profile, paid Trustpilot subscription).
      trustpilotRating: "4.0",
      trustpilotReviewCount: "3,403",
      trustpilotReviews: hwaReviews,
      customerVoice: hwaVoice,
    },
    {
      id: "home-service-club",
      websiteUrl: "https://hscwarranty.com/",
      name: "The Home Service Club",
      tagline:
        "Two straightforward plans with no age limit on covered systems and appliances",
      logo: "/logos/home-service-club.png",
      smallLogo: "/logos/home-service-club.png",
      highlights: [
        "Standard & Comprehensive plans",
        "No age limit on covered items",
        "Up to 33 covered items",
        "30-day money-back guarantee",
      ],
      affiliateUrl: "https://hscwarranty.com/",
      ctaText: "Get a Quote",
    },
    {
      id: "2-10-home-buyers-warranty",
      websiteUrl: "https://www.2-10.com/",
      name: "2-10 Home Buyers Warranty",
      tagline:
        "A structural-warranty specialist owned by Frontdoor, with low-cost home warranty plans for buyers and homeowners",
      logo: "/logos/2-10-home-buyers-warranty.png",
      smallLogo: "/logos/2-10-home-buyers-warranty.png",
      highlights: [
        "Low starting price",
        "$50,000 total coverage per term",
        "Builder & real-estate expertise",
        "Owned by Frontdoor, Inc.",
      ],
      affiliateUrl: "https://www.2-10.com/",
      ctaText: "Get a Quote",
      excludedStates: ["AK", "HI", "MT", "ND", "NH", "OK", "SD", "WY"],
    },
  ],

  reviews: [
    {
      slug: "choice-home-warranty",
      providerId: "choice-home-warranty",
      shortSummary:
        "A budget-friendly home warranty with two simple plans, a $3,000 per-item cap and coverage in every state except Washington - plus a regulatory history worth knowing about.",
      reviewIntro:
        "Choice Home Warranty has sold home warranties since 2008 and is one of the most heavily advertised brands in the industry. Its lineup is deliberately simple: a Basic Plan for core systems and kitchen appliances, and a Total Plan that adds air conditioning, the refrigerator and laundry machines. Optional add-ons cover items such as pools, spas, well pumps and septic systems. This review covers what Choice includes, what it costs, the limits in its contract and who it suits best.",
      keyFeatures: [
        "Two plans: Basic and Total",
        "$3,000 cap per covered item per term",
        "Online and phone claims",
        "Add-ons for pool/spa, well pump, sump pump, septic and roof leak",
        "30-day workmanship guarantee on repairs",
        "Sold in every state except Washington",
      ],
      pricingSummary:
        "Approximate only - prices depend on your address and promotions. Third-party quotes from 2025 put Choice's Basic Plan at roughly $46-$49 a month and the Total Plan at roughly $55-$58 a month. The service call fee is typically about $100 per claim (lower in some markets), and it is generally owed when a technician visits even if the claim is denied. Choice frequently advertises first-month-free and dollar-off promotions. Get a quote for your address before buying.",
      pricingPlans: [
        {
          name: "Basic Plan",
          medication: "Heating, plumbing, electrical, water heater, ductwork + kitchen appliances",
          price: "~$46-$49",
          unit: "/mo",
          cadence: "Reported",
          highlights: ["Systems + kitchen appliances", "$3,000 per covered item"],
        },
        {
          name: "Total Plan",
          medication: "Everything in Basic + AC, refrigerator, clothes washer and dryer",
          price: "~$55-$58",
          unit: "/mo",
          cadence: "Reported",
          highlights: ["Adds AC and laundry", "Most popular for full coverage"],
        },
      ],
      treatmentOptions: [
        "Basic Plan - heating, plumbing, electrical, water heater, ductwork and kitchen appliances",
        "Total Plan - adds air conditioning, refrigerator, clothes washer and dryer",
        "Optional add-ons - pool/spa, well pump, sump pump, septic, roof leak and more",
      ],
      pros: [
        "Simple, easy-to-compare plans",
        "$3,000 per-item cap is solid for the price",
        "Available in 49 states",
        "Large customer review base on Trustpilot",
      ],
      cons: [
        "$11.8 million consent judgment with the Arizona Attorney General in 2026 over claim-handling allegations (no admission of wrongdoing)",
        "Service fee generally owed even if a claim is denied",
        "Not sold in Washington",
        "Low BBB customer review average, typical of the industry",
      ],
      bestFor: [
        "Homeowners who want simple, affordable systems-and-appliance coverage",
        "Buyers who want a solid per-item cap without paying premium-tier prices",
        "Anyone comfortable reading the contract's exclusions before signing",
      ],
      finalVerdict:
        "Choice Home Warranty is our top pick for value: two clear plans, a $3,000 per-item cap and availability in 49 states at prices that typically undercut comparable tiers from the biggest competitors. The caveat is its regulatory history - most recently an $11.8 million consent judgment with the Arizona Attorney General in 2026 over allegations about claim handling and disclosures, which Choice did not admit. As with any home warranty, read the sample contract's limits and exclusions, keep maintenance records, and confirm current pricing for your address before you buy.",
      howItWorks: [
        { timing: "Step 1", title: "Choose a plan", detail: "Pick Basic or Total and any add-ons, and get a price for your address online." },
        { timing: "Step 2", title: "Wait out the 30-day period", detail: "Coverage for new plans begins 30 days after purchase." },
        { timing: "Step 3", title: "File a claim", detail: "When a covered item fails, file online or by phone; Choice assigns a technician and you pay the service fee at the visit." },
      ],
      trustBadges: ["Since 2008", "$3,000 per item", "49 states"],
      updatedAt: UPDATED,
    },
    {
      slug: "american-home-shield",
      providerId: "american-home-shield",
      shortSummary:
        "The largest and oldest home warranty company, with three tiers, a choice of service fee and some of the highest caps available - at a higher price on its top plan.",
      reviewIntro:
        "American Home Shield (AHS) has been selling home warranties since 1971 and is owned by Frontdoor, Inc., a publicly traded company that also owns 2-10 Home Buyers Warranty. AHS offers three main tiers - ShieldSilver for systems, ShieldGold to add appliances, and ShieldPlatinum for the broadest coverage - plus a menu of add-ons. This review covers what each tier includes, what it costs, the caps that matter and who AHS suits best.",
      keyFeatures: [
        "Three tiers: ShieldSilver, ShieldGold, ShieldPlatinum",
        "Appliance caps of $2,000 (Gold) to $4,000 (Platinum) per item",
        "$5,000 HVAC limit",
        "ShieldPlatinum adds roof leak repair, an HVAC tune-up and permits/code coverage",
        "Choose a $100 or $125 service fee",
        "Online, app and phone claims",
      ],
      pricingSummary:
        "Approximate only - AHS prices vary by address and promotion. Reported ranges are roughly $30-$40 a month for ShieldSilver, $50-$60 for ShieldGold and $80-$90 for ShieldPlatinum. You choose a $100 or $125 service fee per request (a higher fee lowers the premium). Add-ons such as pool/spa, well pump and septic are reported at roughly $5-$18 a month each. AHS runs rotating promotions, so check the current offer.",
      pricingPlans: [
        {
          name: "ShieldSilver",
          medication: "Home systems - heating, cooling, ductwork, plumbing, electrical, water heater and more",
          price: "~$30-$40",
          unit: "/mo",
          cadence: "Reported",
          highlights: ["Systems only"],
        },
        {
          name: "ShieldGold",
          medication: "ShieldSilver + 9 kitchen and laundry appliances",
          price: "~$50-$60",
          unit: "/mo",
          cadence: "Reported",
          highlights: ["Systems + appliances", "$2,000 per appliance"],
        },
        {
          name: "ShieldPlatinum",
          medication: "ShieldGold + roof leak, HVAC tune-up, permits & code violations",
          price: "~$80-$90",
          unit: "/mo",
          cadence: "Reported",
          highlights: ["$4,000 per appliance", "Roof leak up to $1,000"],
        },
      ],
      treatmentOptions: [
        "ShieldSilver - home systems",
        "ShieldGold - systems plus kitchen and laundry appliances",
        "ShieldPlatinum - adds roof leak repair, HVAC tune-up, permits and code violations",
        "Add-ons - pool/spa, well pump, septic pump, guest unit, electronics and more",
      ],
      pros: [
        "Some of the highest coverage caps in the industry",
        "Top tier covers permits and code upgrades - a common source of denials elsewhere",
        "50+ years in business under a publicly traded parent",
        "Choice of service fee to balance premium and per-visit cost",
      ],
      cons: [
        "ShieldPlatinum is among the more expensive plans we track",
        "Using your own contractor requires prior approval",
        "Not available in Alaska or Hawaii",
        "Low BBB customer review average despite accreditation",
      ],
      bestFor: [
        "Homeowners who want the highest limits and broadest coverage",
        "Older homes where code upgrades and permits could come up",
        "Anyone who values a long track record over the lowest price",
      ],
      finalVerdict:
        "American Home Shield is the benchmark the rest of the industry is measured against: three clear tiers, high caps - up to $4,000 per appliance and $5,000 for HVAC - and top-tier extras such as permits, code upgrades and roof leak repair that reduce common reasons for denial. It ranks second because its best plan costs noticeably more than our top pick, and like every home warranty company it draws complaints about denials. Read the sample contract for your state and confirm current pricing before buying.",
      howItWorks: [
        { timing: "Step 1", title: "Pick a tier and service fee", detail: "Choose ShieldSilver, Gold or Platinum, add any extras, and select a $100 or $125 fee." },
        { timing: "Step 2", title: "Coverage begins", detail: "New direct plans have a 30-day waiting period; real-estate plans and renewals generally don't." },
        { timing: "Step 3", title: "Request service", detail: "File online, in the app or by phone; AHS assigns a pro from its network and you pay the service fee per request." },
      ],
      trustBadges: ["Since 1971", "Up to $5,000 HVAC", "48 states"],
      updatedAt: UPDATED,
    },
    {
      slug: "select-home-warranty",
      providerId: "select-home-warranty",
      shortSummary:
        "One of the cheapest home warranties available, with frequent free-month and roof coverage promotions - but low per-item caps.",
      reviewIntro:
        "Select Home Warranty has sold plans since about 2012 and competes hard on price. Its three plans - Bronze Care (appliances), Gold Care (systems) and Platinum Care (both, plus extras) - are frequently advertised with free months, dollar-off discounts and free roof leak coverage. This review covers what Select includes, what it really costs, the limits in its contract and who it suits.",
      keyFeatures: [
        "Three plans: Bronze, Gold and Platinum Care",
        "Frequent promotions: free months, $150 off, free roof coverage",
        "Low add-on prices (e.g. pool ~$8/mo, well pump ~$3/mo reported)",
        "Multi-year plan options",
        "Typical service fee around $60-$75",
        "Reported per-item caps around $500",
      ],
      pricingSummary:
        "Approximate only. Select's plans are reported at roughly $36-$64 a month before promotions, and around $480-$525 a year with them. Promotional free months typically require paying for the year upfront. The service fee is usually about $60-$75 but Select's own materials describe a range depending on the contract, and the terms list a $75 cancellation fee. Compare the annual total, not just the promotion.",
      treatmentOptions: [
        "Bronze Care - appliances",
        "Gold Care - home systems",
        "Platinum Care - systems and appliances plus ceiling fans, garage door opener and plumbing stoppages",
        "Add-ons - pool, spa, septic, well pump, sump pump, central vacuum, sprinklers, standalone freezer",
      ],
      pros: [
        "Among the lowest prices we track, especially with promotions",
        "Low-cost add-ons",
        "Roof leak coverage frequently included free",
        "Lower typical service fee than many competitors",
      ],
      cons: [
        "Low per-item caps (around $500 for many items, per third-party reviews)",
        "Promotional free months require annual prepayment",
        "BBB B- rating, not accredited, with a high complaint volume",
        "Reported unavailable in Nevada, Washington and Wisconsin",
      ],
      bestFor: [
        "Budget-conscious homeowners who mainly want help with smaller repairs",
        "Homes with newer major systems",
        "Buyers who will read the limits table before signing",
      ],
      finalVerdict:
        "Select Home Warranty is the budget pick: low prices, cheap add-ons and promotions that can make the first year very affordable. The trade-off is coverage - per-item caps reported around $500 can leave you paying most of a major appliance or system replacement, and its BBB record shows many complaints. It ranks third because value at Select depends heavily on what breaks. Read the contract's limits section and compare the annual total before buying.",
      howItWorks: [
        { timing: "Step 1", title: "Choose a plan and promotion", detail: "Pick Bronze, Gold or Platinum Care and check which promotion applies to annual or monthly billing." },
        { timing: "Step 2", title: "30-day waiting period", detail: "Coverage begins 30 days after payment is received." },
        { timing: "Step 3", title: "File a claim", detail: "File online or by phone and pay the service fee when the technician visits." },
      ],
      trustBadges: ["Low starting price", "Free roof coverage promo", "Multi-year options"],
      updatedAt: UPDATED,
    },
    {
      slug: "first-american",
      providerId: "first-american",
      shortSummary:
        "A long-established, real-estate-focused home warranty backed by First American Financial, with high appliance limits - but available in fewer states.",
      reviewIntro:
        "First American Home Warranty is part of First American Financial, the title and settlement company, and is one of the most common warranties offered at real estate closings. It also sells directly to homeowners. 2026 sources describe three tiers - Starter, Essential and Premium - with Premium raising appliance limits and its contracts noting generous HVAC terms. This review covers what First American offers, what it costs and who it suits.",
      keyFeatures: [
        "Tiered plans (Starter, Essential, Premium per 2026 sources)",
        "Appliance limits of $3,500 (lower tiers) to $7,000 (Premium), reported",
        "100% refrigerant coverage on Premium and real estate plans",
        "Choose a $75, $100 or $125 service fee",
        "Real estate plans for buyers and sellers",
        "4.0 on Trustpilot across roughly 19,000 reviews",
      ],
      pricingSummary:
        "Approximate only. Reported prices range from about $37 to $142 a month depending on plan and state, with typical averages in the $50-$90 range. You choose a $75, $100 or $125 service fee - a higher fee lowers the premium. Real estate plans are priced separately. Get a quote for your address to confirm.",
      treatmentOptions: [
        "Starter - core coverage (check current plan names on the site)",
        "Essential - adds air conditioning, washer/dryer, water heater and garage door opener",
        "Premium - higher appliance limits",
        "Add-ons - pool/spa, well pump, septic and more",
      ],
      pros: [
        "High appliance limits on the top plan",
        "Generous HVAC terms",
        "Strong Trustpilot record",
        "Flexible service fee choice",
      ],
      cons: [
        "Available in only about 35-37 states plus D.C.",
        "Plan names and details vary by state and over time",
        "Low BBB customer review average",
        "Repair delays while waiting for parts are a common complaint",
      ],
      bestFor: [
        "Home buyers and sellers whose agent offers it",
        "Homeowners in served states who want high limits",
        "Anyone prioritizing HVAC coverage",
      ],
      finalVerdict:
        "First American Home Warranty is a solid, established choice with high limits on its top plan, strong HVAC terms and one of the better Trustpilot records in the industry. It ranks fourth mainly because it isn't available in many states and its plan details vary by location. If you live in a state it serves - especially if you're buying or selling a home - it deserves a quote.",
      howItWorks: [
        { timing: "Step 1", title: "Check your state and plan", detail: "Confirm First American serves your state and compare the tiers available there." },
        { timing: "Step 2", title: "Pick a service fee", detail: "Choose $75, $100 or $125 to balance premium against per-visit cost." },
        { timing: "Step 3", title: "Request service", detail: "File online or by phone; First American dispatches a contractor from its network." },
      ],
      trustBadges: ["First American Financial", "Up to $7,000 appliances", "4.0 Trustpilot"],
      updatedAt: UPDATED,
    },
    {
      slug: "home-warranty-of-america",
      providerId: "home-warranty-of-america",
      shortSummary:
        "A nationwide home warranty with two consumer plans, up to $5,000 on most approved repairs and 13-month contracts - owned by Choice since 2022.",
      reviewIntro:
        "Home Warranty of America (HWA) has operated since 1996 and was acquired by Choice Home Warranty in 2022, though it still sells its own plans. For homeowners it offers Premier (which excludes air conditioning) and Premier Plus (which covers all major systems and appliances including AC); real estate plans are sold through agents. This review covers HWA's plans, cost, limits and who it suits.",
      keyFeatures: [
        "Premier and Premier Plus consumer plans",
        "Up to $5,000 on most approved repairs (lower limits on some items)",
        "13-month contracts",
        "Available in all 50 states",
        "24/7 online and phone claims",
        "30-day workmanship guarantee",
      ],
      pricingSummary:
        "Approximate only. A ConsumerAffairs sample quote (Texas, $100 service fee) put Premier at about $550 a year (~$48/mo) and Premier Plus at about $700 a year (~$61/mo). Reported cancellation terms allow a full refund within 30 days and a prorated refund after that, minus the lesser of $30 or 10%. Get a quote for your address.",
      pricingPlans: [
        {
          name: "Premier",
          medication: "Major systems and appliances, excluding air conditioning",
          price: "~$48",
          unit: "/mo",
          cadence: "Sample quote",
          highlights: ["No AC coverage"],
        },
        {
          name: "Premier Plus",
          medication: "All major systems and appliances including AC",
          price: "~$61",
          unit: "/mo",
          cadence: "Sample quote",
          highlights: ["Includes AC", "Up to $5,000 most repairs"],
        },
      ],
      treatmentOptions: [
        "Premier - systems and appliances without air conditioning",
        "Premier Plus - all major systems and appliances including AC",
        "Real estate plans (Gold, Platinum, Diamond) through agents",
        "Add-ons - limited roof leak repair, pool/spa and more",
      ],
      pros: [
        "Available in every state",
        "Higher repair limit than many budget brands",
        "13-month contract gives an extra month",
        "Simple two-plan consumer lineup",
      ],
      cons: [
        "Short 30-day workmanship guarantee",
        "Poor ratings on some review sites (e.g. ConsumerAffairs)",
        "Lower limits on rust- and corrosion-related plumbing and electrical repairs",
        "Waiting-period details vary by source - confirm in your contract",
      ],
      bestFor: [
        "Homeowners in states other brands don't serve",
        "Buyers who want a higher repair limit at a mid-range price",
        "Anyone who wants a simple two-plan choice",
      ],
      finalVerdict:
        "Home Warranty of America offers a useful combination: nationwide availability, a reported $5,000 limit on most approved repairs and simple plans at a mid-range price. It ranks fifth because of its short workmanship guarantee and weak scores on some review sites. Read the limits section - especially for plumbing and electrical - and confirm pricing for your address.",
      howItWorks: [
        { timing: "Step 1", title: "Choose Premier or Premier Plus", detail: "Pick Premier Plus if you want air conditioning covered." },
        { timing: "Step 2", title: "Coverage starts", detail: "Check your contract for the waiting period that applies to your plan." },
        { timing: "Step 3", title: "File a claim 24/7", detail: "File online or by phone; HWA assigns a technician from its network." },
      ],
      trustBadges: ["Since 1996", "All 50 states", "Up to $5,000 per repair"],
      updatedAt: UPDATED,
    },
    {
      slug: "home-service-club",
      providerId: "home-service-club",
      shortSummary:
        "A smaller home warranty with no age limit on covered items and two simple plans - but low per-item caps and weak recent reviews.",
      reviewIntro:
        "The Home Service Club has sold home warranties since around 2008-2009. Its pitch is simplicity and inclusiveness: two plans - Standard (18 items) and Comprehensive (33 items) - and no age limit on covered systems and appliances. This review covers its plans, cost, limits and who it suits.",
      keyFeatures: [
        "Standard (18 items) and Comprehensive (33 items) plans",
        "No age limit on covered systems and appliances",
        "Per-item caps mostly $300-$2,000",
        "Annual aggregate cap of ~$6,000 (Standard) or ~$9,000 (Comprehensive)",
        "30-day money-back guarantee",
        "Online and phone claims",
      ],
      pricingSummary:
        "Approximate only. The Standard plan has been listed from about $54 a month ($650 a year) and Comprehensive from about $67 a month ($799 a year). Service fees range from about $65 to $125. Confirm current pricing on the company's site.",
      pricingPlans: [
        {
          name: "Standard",
          medication: "18 systems and appliances including HVAC, plumbing, refrigerator, washer/dryer",
          price: "~$54",
          unit: "/mo",
          cadence: "Listed",
          highlights: ["~$6,000 annual cap"],
        },
        {
          name: "Comprehensive",
          medication: "33 systems and appliances",
          price: "~$67",
          unit: "/mo",
          cadence: "Listed",
          highlights: ["~$9,000 annual cap"],
        },
      ],
      treatmentOptions: [
        "Standard - 18 systems and appliances",
        "Comprehensive - 33 systems and appliances",
        "Optional add-ons",
      ],
      pros: [
        "No age limit on covered items",
        "Simple two-plan structure",
        "30-day money-back guarantee",
        "Comprehensive plan covers a long item list",
      ],
      cons: [
        "Low per-item caps, plus an annual aggregate cap",
        "Recent Trustpilot snapshots are low",
        "Complaints about low cash-out offers and slow refunds",
        "Waiting period and state details not clearly published",
      ],
      bestFor: [
        "Homes with very old systems or appliances",
        "Homeowners who want a long covered-item list",
        "Buyers who understand and accept the caps",
      ],
      finalVerdict:
        "The Home Service Club stands out for covering items regardless of age, which can matter in older homes. But its per-item caps are low, an annual aggregate limit applies, and it has no Trustpilot profile, so there is little public review data to check. It ranks sixth: consider it only after comparing caps against the bigger brands, and read the contract carefully.",
      howItWorks: [
        { timing: "Step 1", title: "Choose a plan", detail: "Pick Standard or Comprehensive and any add-ons." },
        { timing: "Step 2", title: "Coverage begins", detail: "Check your contract for the waiting period." },
        { timing: "Step 3", title: "File a claim", detail: "File online or by phone; the company assigns a vendor from its network." },
      ],
      trustBadges: ["No age limits", "Two simple plans", "30-day money-back"],
      updatedAt: UPDATED,
    },
    {
      slug: "2-10-home-buyers-warranty",
      providerId: "2-10-home-buyers-warranty",
      shortSummary:
        "A long-running structural-warranty specialist, now owned by Frontdoor, that also sells low-cost home warranty plans - with modest caps.",
      reviewIntro:
        "2-10 Home Buyers Warranty has operated since around 1980 and is best known for new-home structural warranties that builders provide to buyers. In December 2024, Frontdoor, Inc. - the parent of American Home Shield - completed its $585 million acquisition of 2-10. The company also sells home warranties covering systems and appliances through agents and directly. This review covers those plans, what they cost and who they suit.",
      keyFeatures: [
        "Home warranty plans for systems and appliances",
        "$5,000 AC limit with a $10-per-pound refrigerant limit (2025 sample contract)",
        "$50,000 aggregate limit per term (2-10 help center)",
        "Service fee options of about $65-$125",
        "Network of 6,000+ independent contractors",
        "Owned by Frontdoor, Inc. since 2024",
      ],
      pricingSummary:
        "Approximate only. Reported starting prices are around $27-$35 a month, with service fee options from about $65 to $125. Plan names and prices vary by source and state, so check 2-10's site for your address. Cancellation within 30 days is refunded minus claim costs; after that, refunds are prorated minus an admin fee and claim costs (terms vary by state).",
      treatmentOptions: [
        "Systems-focused plan (check current plan names on 2-10.com)",
        "Combination systems and appliances plans",
        "Real estate plans for buyers and sellers",
        "New-home structural warranties through builders",
      ],
      pros: [
        "Low starting price",
        "Decades of experience in builder and real estate warranties",
        "Backed by Frontdoor, Inc.",
        "Waiting period waived for renewals and real estate coverage",
      ],
      cons: [
        "Refrigerant limited to $10 per pound; some reviews cite $2,000 limits on other systems",
        "No Trustpilot profile for its consumer plans",
        "Reported unavailable in six states",
        "Plan names and details are hard to pin down",
      ],
      bestFor: [
        "Buyers of new construction whose builder uses 2-10",
        "Home buyers offered a 2-10 plan at closing",
        "Budget shoppers who accept lower caps",
      ],
      finalVerdict:
        "2-10 Home Buyers Warranty is a respected name in builder structural warranties and now shares a parent with American Home Shield. Its consumer home warranty plans start cheap, but a $10-per-pound refrigerant limit, limits on other systems that some reviews put at $2,000, and a thin customer record keep it seventh on our list. If it's offered through your builder or agent it's a reasonable option; if you're shopping on your own, compare caps first.",
      howItWorks: [
        { timing: "Step 1", title: "Get a plan", detail: "Buy directly, through your agent at closing, or receive structural coverage from your builder." },
        { timing: "Step 2", title: "Coverage begins", detail: "Direct plans have a 30-day waiting period; seller and buyer coverage start at enrollment and closing." },
        { timing: "Step 3", title: "Request service 24/7", detail: "2-10 dispatches a contractor from its independent network." },
      ],
      trustBadges: ["Since ~1980", "Frontdoor-owned", "Builder warranty specialist"],
      updatedAt: UPDATED,
    },
  ],

  battles,

  articles: [
    bestCompaniesGuide,
    homeWarrantyGuide,
    claimDeniedGuide,
    coverageGuide,
    insuranceTrendsGuide,
    olderHomesGuide,
    coverageLimitsGuide,
    scamLettersGuide,
    hvacGuide,
    waitingPeriodGuide,
    cancellationGuide,
    customerServiceGuide,
    plumbingGuide,
    builderWarrantyGuide,
    rentalPropertyGuide, mobileHomeGuide, condoGuide,
    stateHubGuide,
    texasGuide,
    californiaGuide,
    floridaGuide,
    arizonaGuide,
    georgiaGuide,
    northCarolinaGuide,
    refrigerantTransitionGuide,
    applianceInsuranceGuide,
    bestForWaterHeaters,
    bestForHeatPumps,
    bestForElectrical,
    bestForDishwashers,
    mostComprehensive,
    noDeductible,
    {
      slug: "what-is-a-home-warranty",
      title: "What Is a Home Warranty? Coverage, Cost & How It Works",
      description:
        "What a home warranty is, what it covers and excludes, what it costs in 2026 ($40-$85 a month plus a service fee), how claims work and who should buy one.",
      category: "Guides",
      readTime: "9 min read",
      publishedAt: "2026-10-12",
      updatedAt: "2026-12-04",
      heroColor: "#FFEBDD",
      author: AUTHOR,
      keyTakeaways: [
        "A home warranty is a one-year service contract that repairs or replaces covered home systems and appliances that fail from normal wear and tear.",
        "Most plans cost about $40 to $85 a month ($480 to $1,000 a year) in 2026, plus a service fee of about $65 to $150 per claim.",
        "It is not insurance: homeowners insurance covers sudden damage like fire or storms; a warranty covers breakdowns from age and use.",
        "Coverage caps, exclusions and the 30-day waiting period on new plans matter as much as the price - read the sample contract before you buy.",
      ],
      sections: [
        {
          heading: "What is a home warranty?",
          body: `<div class="qa"><strong>Quick answer</strong>A home warranty is a one-year service contract that pays to repair or replace covered home systems (heating, cooling, plumbing, electrical, the water heater) and appliances when they fail from normal wear and tear. Most plans cost about $40 to $85 a month in 2026, plus a service fee of about $65 to $150 each time a technician comes out. It isn't insurance: it doesn't cover fire, storm or water damage.</div><p>A <strong>home warranty</strong> - also called a home service contract or home protection plan - is sold by companies such as <a href="/reviews/choice-home-warranty">Choice Home Warranty</a>, <a href="/reviews/american-home-shield">American Home Shield</a> and <a href="/reviews/first-american">First American</a>. You pay a premium; when a covered item breaks, you file a claim, pay a fixed service fee, and the company sends a technician from its network to repair or replace it.</p><p>Home warranties are bought directly by homeowners and also during home sales, often paid by the seller to reassure the buyer. Most last one year and renew annually.</p>`,
        },
        {
          heading: "What does a home warranty cover?",
          body: `<p>Most plans cover two groups of items, sold separately or together:</p>
<table>
<thead><tr><th>Systems plans usually cover</th><th>Appliance plans usually cover</th><th>Usually optional add-ons</th></tr></thead>
<tbody>
<tr><td>Heating and furnace</td><td>Refrigerator</td><td>Pool and spa equipment</td></tr>
<tr><td>Air conditioning</td><td>Oven, range and cooktop</td><td>Well pump</td></tr>
<tr><td>Ductwork</td><td>Dishwasher</td><td>Septic system</td></tr>
<tr><td>Plumbing (leaks, stoppages)</td><td>Built-in microwave</td><td>Limited roof leak repair</td></tr>
<tr><td>Electrical system</td><td>Garbage disposal</td><td>Second refrigerator or freezer</td></tr>
<tr><td>Water heater</td><td>Clothes washer and dryer</td><td>Central vacuum</td></tr>
</tbody>
</table>
<p>Each covered item has a dollar limit - commonly $2,000 to $5,000 per item, and no dollar limit on conventional HVAC at First American. See our <a href="/articles/what-does-a-home-warranty-cover">item-by-item coverage guide</a> and <a href="/articles/home-warranty-coverage-limits">coverage limits comparison</a>.</p>`,
        },
        {
          heading: "What doesn't a home warranty cover?",
          body: `<p>Home warranties don't cover pre-existing problems, failures from missed maintenance or improper installation, damage from fire, storms or water (that's insurance), code upgrades and permits on most plans, or costs above the plan's limit. The roof, foundation, windows and structural items are also excluded, and new plans have a 30-day waiting period. Our <a href="/articles/home-warranty-claim-denied">claim denial guide</a> explains each exclusion.</p>`,
        },
        {
          heading: "How does a home warranty work?",
          body: `<p>You file a claim when something covered breaks, pay the service fee, and the company sends a contractor who repairs or replaces the item up to the plan's limit.</p>
<ol>
<li><strong>Something breaks.</strong> Stop using it if it's unsafe.</li>
<li><strong>File a claim</strong> online, in the app or by phone - not with your own contractor, or the claim can be denied.</li>
<li><strong>A contractor is assigned</strong> from the company's network, usually within 24-48 hours for non-emergencies.</li>
<li><strong>You pay the service fee</strong> (about $65-$150) and the technician diagnoses the problem.</li>
<li><strong>The company decides</strong>: repair, replace, offer cash instead, or deny if the failure isn't covered.</li>
<li><strong>You pay any extra</strong> - costs above the limit or excluded parts such as code upgrades.</li>
</ol>
<p>See our step-by-step guide to <a href="/articles/how-to-file-a-home-warranty-claim">filing a home warranty claim</a>.</p>`,
        },
        {
          heading: "How much does a home warranty cost?",
          body: `<p>Most home warranties cost about $40 to $85 a month ($480 to $1,000 a year) in 2026, plus a service fee of about $65 to $150 per claim.</p>
<table>
<thead><tr><th>Cost</th><th>Typical range (2026)</th></tr></thead>
<tbody>
<tr><td>Systems-only or basic plan</td><td>About $30-$45 a month</td></tr>
<tr><td>Systems and appliances combined</td><td>About $55-$90 a month</td></tr>
<tr><td>Service fee per claim</td><td>About $65-$150</td></tr>
<tr><td>Add-ons (pool, well, septic, roof)</td><td>About $5-$30 a month each</td></tr>
<tr><td>One-year plan bought at closing</td><td>About $400-$850</td></tr>
</tbody>
</table>
<p>Prices vary by company, state, home size and the service fee you choose. Our <a href="/articles/how-much-does-a-home-warranty-cost">home warranty cost guide</a> has 2026 prices for each company.</p>`,
        },
        {
          heading: "Is a home warranty insurance?",
          body: `<p>No. A home warranty is a service contract, not an insurance policy - though some states regulate warranty companies through their insurance departments, which is why people often call it "home warranty insurance." Homeowners insurance pays for sudden damage from events like fire, storms and burst pipes; a home warranty pays to repair or replace covered systems and appliances that wear out. Most homeowners who have a warranty also need insurance, and your lender requires insurance - never a warranty. Our <a href="/articles/home-warranty-vs-homeowners-insurance">home warranty vs homeowners insurance guide</a> maps exactly who pays for what.</p>`,
        },
        {
          heading: "Is a home warranty worth it?",
          body: `<p>For some homeowners, yes: it's most useful if your systems and appliances are 8+ years old and a surprise $1,000-$7,000 repair would strain your budget. If your home is new, your equipment is under manufacturer warranty, or you have a solid emergency fund, you may do better saving the premium. Our <a href="/articles/is-a-home-warranty-worth-it">is a home warranty worth it</a> guide works through the math with real repair costs.</p>`,
        },
        {
          heading: "Who should buy a home warranty?",
          body: `<table>
<thead><tr><th>Usually a good fit</th><th>Usually not needed</th></tr></thead>
<tbody>
<tr><td>Buyers of an older home with aging HVAC, water heater or appliances</td><td>Owners of a new home under builder and manufacturer warranties</td></tr>
<tr><td>Homeowners who want one number to call and predictable repair costs</td><td>Homeowners with a large emergency fund who prefer their own contractors</td></tr>
<tr><td>Landlords who want repairs handled quickly</td><td>Anyone whose main worry is storm, fire or water damage (that's insurance)</td></tr>
</tbody>
</table>
<p>Buying a home? See <a href="/articles/home-warranty-for-home-buyers-and-sellers">home warranties for buyers and sellers</a> and <a href="/articles/best-home-warranty-for-older-homes">the best home warranty for older homes</a>.</p>`,
        },
        {
          heading: "How do I choose a home warranty company?",
          body: `<p>Compare the coverage limits on your most expensive items first (usually HVAC), then the exclusions, service fee, availability in your state and price. Read the sample contract for your state before buying, and check complaint records. Our <a href="/articles/best-home-warranty-companies-compared">comparison of the best home warranty companies</a> ranks seven companies; for most homeowners who want simple, moderately priced coverage, <a href="/reviews/choice-home-warranty">Choice Home Warranty</a> is our featured pick, and <a href="/reviews/american-home-shield">American Home Shield</a> and <a href="/reviews/first-american">First American</a> offer higher limits. Be wary of "final notice" letters about warranties - see our <a href="/articles/home-warranty-scam-letters">scam letter guide</a>.</p><p class="cta-row"><a href="/articles/home-warranty-guide">→ Read the complete home warranty guide</a></p>`,
        },
        {
          heading: "Sources",
          body: `<p>Prices and limits are from our <a href="/articles/how-much-does-a-home-warranty-cost">2026 cost research</a> (company listings, This Old House's analysis of more than 4,000 quotes and NerdWallet's 2026 analysis) and our <a href="/articles/home-warranty-coverage-limits">coverage limits comparison</a> (company plan pages and sample agreements). Coverage descriptions reflect the published plans of the seven companies we track. Terms vary by state and contract version.</p>${DISCLAIMER}`,
        },
      ],
    },
    warrantyVsInsuranceGuide,
    worthItGuide,
    costGuide,
    ahsAlternativesGuide,
    buyersSellersGuide,
    {
      slug: "how-to-file-a-home-warranty-claim",
      title: "How to File a Home Warranty Claim: Step by Step",
      description:
        "How to file a home warranty claim in 7 steps: what to have ready, what it costs, how long it takes, what happens after, and what to do if it's denied.",
      category: "Claims",
      readTime: "9 min read",
      publishedAt: "2026-10-12",
      updatedAt: "2026-12-04",
      heroColor: "#FFF3EA",
      author: AUTHOR,
      keyTakeaways: [
        "File as soon as a covered item stops working - online, in the app or by phone - and never hire your own contractor first.",
        "You'll pay a service fee (about $65-$150) when the technician visits; service usually starts within 24-48 hours.",
        "The company decides whether to repair, replace or pay cash, up to the plan's limit; you pay anything above the limit or excluded.",
        "If a claim is denied, get the reason and the contract clause in writing, then escalate to a supervisor and your state regulator.",
      ],
      sections: [
        {
          heading: "How do I file a home warranty claim?",
          body: `<div class="qa"><strong>Quick answer</strong>To file a home warranty claim, confirm the item is covered and you're past the waiting period, file online, in the app or by phone as soon as the problem starts, pay the service fee when the technician visits, and let the company decide whether to repair, replace or pay cash. Don't hire your own contractor first - unauthorized repairs are a common reason claims are denied.</div>
<ol>
<li><strong>Stop using the item</strong> if it's unsafe (gas smell, sparking, flooding) and handle the emergency first.</li>
<li><strong>Check your contract</strong> for coverage, limits and the waiting period.</li>
<li><strong>Gather your details</strong>: contract number, item make, model and age, and a description of the problem.</li>
<li><strong>File the claim</strong> online, in the app or by phone.</li>
<li><strong>Schedule the technician</strong> the company assigns, and pay the service fee at the visit.</li>
<li><strong>Get the decision</strong>: repair, replacement, cash offer or denial - ideally in writing.</li>
<li><strong>Keep records</strong> of every call, work order and receipt.</li>
</ol>`,
        },
        {
          heading: "What do I need before filing a claim?",
          body: `<table>
<thead><tr><th>Have ready</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Contract or account number</td><td>Speeds up the claim and confirms your plan</td></tr>
<tr><td>Item make, model and approximate age</td><td>Helps the company assign the right contractor and order parts</td></tr>
<tr><td>A clear description of the symptoms and when they started</td><td>Shows the failure is new, not pre-existing</td></tr>
<tr><td>Photos or a short video</td><td>Documents the condition before anyone touches it</td></tr>
<tr><td>Maintenance records (HVAC tune-ups, water heater flushes)</td><td>Your best defense against a "lack of maintenance" denial</td></tr>
</tbody>
</table>`,
        },
        {
          heading: "How much does it cost to file a home warranty claim?",
          body: `<p>You pay the service fee - commonly about $65-$150 - per claim or visit, plus any costs the plan doesn't cover, such as amounts above the item's limit, refrigerant beyond a per-pound cap, or code upgrades. Some companies charge the fee even if the claim is denied. See our <a href="/articles/best-home-warranty-no-deductible">service fee guide</a> and <a href="/articles/home-warranty-coverage-limits">coverage limits comparison</a>.</p>`,
        },
        {
          heading: "How long does a home warranty claim take?",
          body: `<p>Usually 24-48 hours to schedule a technician for a standard request, with faster handling promised for emergencies such as no heat in winter or no AC in extreme heat. Repairs can take longer if parts are on backorder, and replacements often take a week or more. Texas requires residential service contracts to state that service normally begins within 48 hours. If a repair stalls, ask for a written timeline and escalate.</p>`,
        },
        {
          heading: "What happens during the technician visit?",
          body: `<p>The company assigns a contractor from its network, who contacts you to schedule. At the visit you pay the service fee, and the technician diagnoses the problem and reports to the warranty company, which decides coverage. Ask the technician to note the cause of failure and the item's condition on the work order - that record matters if coverage is disputed.</p>`,
        },
        {
          heading: "Will the company repair, replace or pay cash?",
          body: `<p>The company chooses. It usually repairs first, replaces when repair isn't practical, and sometimes offers cash instead - often at its own cost, not retail. Replacements are with an item of similar features and efficiency, not necessarily the same brand. Before accepting cash, ask how the amount was calculated and read any check endorsement, which may close the claim. Our <a href="/articles/home-warranty-coverage-limits">coverage limits guide</a> compares how each company values cash payouts.</p>`,
        },
        {
          heading: "Can I use my own contractor?",
          body: `<p>Usually only with the company's approval before work starts. Some plans allow you to choose your own licensed contractor and reimburse you up to a set amount; others require their network. Paying for a repair first and asking to be reimbursed later is one of the most common reasons claims are denied.</p>`,
        },
        {
          heading: "What should I do if my home warranty claim is denied?",
          body: `<p>Ask for the reason and the exact contract clause in writing, then respond with evidence - maintenance records, photos, a second opinion from an independent contractor. Escalate to a supervisor or the company's claims review team. If you still disagree, file a complaint with your state's home warranty regulator or attorney general and the Better Business Bureau. Our <a href="/articles/home-warranty-claim-denied">claim denial guide</a> has a full appeal plan and the 10 most common denial reasons.</p>`,
        },
        {
          heading: "Tips for a faster, fuller payout",
          body: `<ul>
<li>File as soon as you notice a problem - waiting can turn a covered failure into "secondary damage" or a pre-existing condition.</li>
<li>Keep annual maintenance receipts, especially for HVAC.</li>
<li>Be present for the visit and ask the technician to document the cause.</li>
<li>Get every decision, cash offer and timeline in writing.</li>
<li>Know your limits before the visit so you can budget for any overage.</li>
<li>Escalate politely but quickly if scheduling stalls past 48 hours.</li>
</ul>
<p class="cta-row"><a href="/articles/home-warranty-guide">→ Read the complete home warranty guide</a></p>${DISCLAIMER}`,
        },
      ],
    },
    {
      slug: "american-home-shield-plans",
      title: "American Home Shield Plans: Silver vs Gold vs Platinum",
      description:
        "American Home Shield's ShieldSilver, ShieldGold and ShieldPlatinum compared: what each covers, 2026 prices, limits, service fees, add-ons and which to choose.",
      category: "Provider Guides",
      readTime: "10 min read",
      publishedAt: "2026-10-12",
      updatedAt: "2026-12-04",
      heroColor: "#FDE1CB",
      author: AUTHOR,
      keyTakeaways: [
        "ShieldSilver covers home systems only; ShieldGold adds kitchen and laundry appliances; ShieldPlatinum adds roof leak repair, an HVAC tune-up, permits and code coverage and unlimited refrigerant.",
        "Reported prices are roughly $30-$40 (Silver), $50-$60 (Gold) and $80-$90 (Platinum) a month, plus a $100 or $125 service fee.",
        "HVAC is capped at $5,000 per system on all three; appliances at $2,000 each on Gold and $4,000 on Platinum; the total cap is $50,000 per term.",
        "ShieldGold fits most homes; ShieldPlatinum is worth it for older HVAC systems or high-end appliances. Real estate plans use different names (ShieldEssential, ShieldPlus, ShieldComplete).",
      ],
      sections: [
        {
          heading: "What are American Home Shield's plans?",
          body: `<div class="qa"><strong>Quick answer</strong>American Home Shield sells three consumer plans. ShieldSilver covers home systems only (about $30-$40 a month). ShieldGold adds kitchen and laundry appliances with a $2,000 limit per appliance (about $50-$60). ShieldPlatinum adds roof leak repair up to $1,000, an annual HVAC tune-up, $250 for permits and code, unlimited refrigerant and a $4,000 appliance limit (about $80-$90). All three cap HVAC at $5,000 per system, and you choose a $100 or $125 service fee.</div>
<table>
<thead><tr><th></th><th>ShieldSilver</th><th>ShieldGold</th><th>ShieldPlatinum</th></tr></thead>
<tbody>
<tr><td>Reported monthly price</td><td>About $30-$40</td><td>About $50-$60</td><td>About $80-$90</td></tr>
<tr><td>Home systems (HVAC, plumbing, electrical, water heater)</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Kitchen and laundry appliances</td><td>No</td><td>Yes</td><td>Yes</td></tr>
<tr><td>HVAC limit</td><td>$5,000 per system</td><td>$5,000 per system</td><td>$5,000 per system</td></tr>
<tr><td>Appliance limit</td><td>-</td><td>$2,000 each</td><td>$4,000 each</td></tr>
<tr><td>Refrigerant</td><td>$10 per pound</td><td>$10 per pound</td><td>Unlimited</td></tr>
<tr><td>Roof leak repair</td><td>No</td><td>No</td><td>Up to $1,000</td></tr>
<tr><td>Annual HVAC tune-up</td><td>No</td><td>No</td><td>Yes</td></tr>
<tr><td>Permits, code violations, modifications</td><td>No</td><td>No</td><td>Up to $250</td></tr>
<tr><td>Total limit per term</td><td>$50,000</td><td>$50,000</td><td>$50,000</td></tr>
<tr><td>Service fee options</td><td>$100 or $125</td><td>$100 or $125</td><td>$100 or $125</td></tr>
</tbody>
</table>
<p><em>Sources: American Home Shield plan pages; NerdWallet, Forbes and This Old House reviews (2025-2026). Prices are reported ranges and vary by state, home size and service fee; terms vary by state.</em></p>`,
        },
        {
          heading: "What does the AHS ShieldSilver plan cover?",
          body: `<p>ShieldSilver covers home systems only: heating, air conditioning, ductwork, plumbing, the water heater (including tankless), and the electrical system, including ceiling fans, doorbells and exhaust fans, plus the garage door opener. It's reported at roughly $30-$40 a month. It's the cheapest way to get AHS's $5,000-per-system HVAC limit, and it fits homes with newer appliances or appliances still under manufacturer warranty.</p>`,
        },
        {
          heading: "What does the AHS ShieldGold plan cover?",
          body: `<p>ShieldGold covers everything in ShieldSilver plus the refrigerator (including the ice maker), range, oven and cooktop, dishwasher, built-in microwave, garbage disposal, clothes washer and dryer, each up to $2,000. It's reported at roughly $50-$60 a month and is the most balanced AHS tier for most homes.</p>`,
        },
        {
          heading: "What does the AHS ShieldPlatinum plan cover?",
          body: `<p>ShieldPlatinum covers everything in ShieldGold and adds roof leak repair up to $1,000, an annual HVAC tune-up, up to $250 for permits, code violations and modifications, unlimited refrigerant and a higher $4,000 limit per appliance. It's reported at roughly $80-$90 a month and is the most complete consumer plan we track at a national company.</p>`,
        },
        {
          heading: "AHS ShieldGold vs ShieldPlatinum: which is better?",
          body: `<p>ShieldGold is the better value for most homes; ShieldPlatinum is worth the extra $25-$30 a month if your AC is more than about 8 years old, you have high-end appliances, or you want roof leak coverage.</p>
<table>
<thead><tr><th>Choose ShieldGold if...</th><th>Choose ShieldPlatinum if...</th></tr></thead>
<tbody>
<tr><td>Your HVAC is newer and unlikely to need refrigerant</td><td>Your AC is older: unlimited refrigerant can save hundreds of dollars on a single leak repair</td></tr>
<tr><td>Your appliances cost under about $2,000 to replace</td><td>You have high-end or built-in appliances that cost more than $2,000</td></tr>
<tr><td>You don't need roof coverage</td><td>You want limited roof leak repair and a yearly HVAC tune-up</td></tr>
<tr><td>You want the lower premium</td><td>Your home is older and code or permit work is likely on a replacement</td></tr>
</tbody>
</table>
<p>If you'd book an annual tune-up anyway, Platinum's included visit offsets part of the price difference - and it gives you maintenance records that help prevent denials. See our <a href="/articles/best-home-warranty-for-hvac">best home warranty for HVAC</a> guide.</p>`,
        },
        {
          heading: "What are ShieldEssential, ShieldPlus and ShieldComplete?",
          body: `<p>They're American Home Shield's real estate plans - bought as part of a home sale, usually paid at closing, with buyer coverage that starts at closing rather than after a waiting period. Their contents and limits differ from the consumer Silver, Gold and Platinum plans (one AHS real estate page lists HVAC coverage up to $15,000), so compare a real estate brochure only with other real estate plans. ShieldComplete is AHS's top real estate tier and the closest match to ShieldPlatinum. See <a href="/articles/home-warranty-for-home-buyers-and-sellers">home warranties for buyers and sellers</a>.</p>`,
        },
        {
          heading: "How much does American Home Shield cost?",
          body: `<p>American Home Shield is reported at roughly $30-$40 a month for ShieldSilver, $50-$60 for ShieldGold and $80-$90 for ShieldPlatinum, plus a $100 or $125 service fee per request. Choosing the $125 fee lowers the monthly price. Add-ons such as pool and spa, well pump, septic pump, guest unit and electronics are reported at roughly $5-$18 a month each. Your quote depends on your address and home size. Compare prices across companies in our <a href="/articles/how-much-does-a-home-warranty-cost">home warranty cost guide</a>.</p>`,
        },
        {
          heading: "What are the limits and exclusions to know about?",
          body: `<ul>
<li><strong>HVAC:</strong> $5,000 per system on every plan - below the cost of many full AC replacements (about $6,000 on average in 2026). See our <a href="/articles/home-warranty-coverage-limits">coverage limits comparison</a>.</li>
<li><strong>Refrigerant:</strong> $10 per pound on Silver and Gold, inside the HVAC limit; unlimited on Platinum or as an add-on.</li>
<li><strong>Waiting period:</strong> 30 days on new consumer plans; real estate plans start at closing. See <a href="/articles/home-warranty-no-waiting-period">waiting periods explained</a>.</li>
<li><strong>Availability:</strong> AHS isn't sold in Alaska or Hawaii.</li>
<li><strong>Exclusions:</strong> pre-existing problems, damage from outside causes, and code and permit work beyond Platinum's $250 allowance.</li>
</ul>`,
        },
        {
          heading: "Is American Home Shield worth it compared with other companies?",
          body: `<p>AHS is a strong choice if you want high, clearly published limits and the broadest top tier; it's not the cheapest. Choice Home Warranty is usually less expensive and pays up to $3,000 per covered item on both of its plans, which is higher than ShieldGold's $2,000 appliance limit but lower than AHS's $5,000 HVAC limit. First American has higher HVAC limits where it's sold. Compare <a href="/american-home-shield-vs-choice-home-warranty">AHS vs Choice</a>, <a href="/american-home-shield-vs-first-american">AHS vs First American</a> and <a href="/american-home-shield-vs-select-home-warranty">AHS vs Select</a>, read the full <a href="/reviews/american-home-shield">American Home Shield review</a>, or see the <a href="/articles/american-home-shield-alternatives">best American Home Shield alternatives</a>.</p>`,
        },
        {
          heading: "Sources",
          body: `<p>American Home Shield plan pages (ShieldSilver, ShieldGold, ShieldPlatinum), coverage pages and real estate plan pages; NerdWallet, Forbes Advisor and This Old House reviews (2025-2026); Angi 2026 cost guides for AC replacement costs. Prices are reported ranges; confirm current pricing and the sample agreement for your state before buying.</p>${DISCLAIMER}`,
        },
      ],
    },
  ],

  faqs: [
    {
      question: "What is a home warranty?",
      answer:
        "A home warranty is a service contract that pays to repair or replace covered home systems (such as heating, air conditioning, plumbing and electrical) and appliances when they break down from normal wear and tear. You pay a premium plus a service call fee each time a technician visits.",
    },
    {
      question: "How much does a home warranty cost?",
      answer:
        "Most plans cost roughly $300-$700 a year, with premium tiers and add-ons costing more. You also pay a service call fee, commonly $60-$150, per visit. Prices vary by company, plan, state and ZIP code.",
    },
    {
      question: "Is a home warranty the same as homeowners insurance?",
      answer:
        "No. Homeowners insurance covers sudden, accidental damage such as fire, storms and theft, plus liability. A home warranty covers breakdowns of systems and appliances from normal wear and tear. Many homeowners carry both.",
    },
    {
      question: "What does a home warranty not cover?",
      answer:
        "Common exclusions include pre-existing conditions, damage from lack of maintenance or improper installation, code upgrades and permits (unless your plan includes them), and costs above the plan's coverage cap. Most new plans also have a 30-day waiting period.",
    },
    {
      question: "Is there a waiting period?",
      answer:
        "Most home warranties bought directly have a 30-day waiting period before coverage begins. Plans bought during a real estate closing and renewals often have no waiting period.",
    },
    {
      question: "Can I choose my own contractor?",
      answer:
        "It depends on the company. Most assign a technician from their network; some allow you to use your own contractor, usually with approval first and reimbursement up to the plan's limits.",
    },
    {
      question: "Which home warranty company is the best?",
      answer:
        "It depends on your home and priorities. In our rankings, Choice Home Warranty is our top pick for value, American Home Shield offers the highest caps and broadest top-tier coverage, and Select is the lowest-cost option. Compare coverage caps and exclusions, not just price.",
    },
    {
      question: "Do I pay the service fee if my claim is denied?",
      answer:
        "Often, yes. At many companies the service call fee is owed when the technician visits, regardless of whether the claim is ultimately approved. Check your contract.",
    },
  ],

  quiz: {
    welcomeTitle: "Find Your Best Home Warranty Match",
    welcomeSubtitle:
      "Answer a few quick questions and we'll compare trusted home warranty companies based on your home, budget and coverage needs.",
    welcomeTrustPoints: [
      "Takes less than 1 minute",
      "Personalized plan recommendations",
      "Completely free",
    ],
    welcomeCta: "Find My Match",
    midFlowMessage: "Great - we're narrowing down the best options for you.",
    pageTitle: "Find Your Home Warranty Match",
    pageSubtitle:
      "Answer a few quick questions to help us compare home warranty companies based on your home, budget and preferred coverage.",
    resultsTitle: "Your Best Match",
    resultsSubtitle: "Based on your answers, this company is the strongest fit for your home.",
    resultsOthersTitle: "Other Companies You May Want to Consider",
    trustStrip: ["Updated Monthly", "Editorially Reviewed", "Independent Comparison"],
    loadingMessages: [
      "Comparing trusted companies...",
      "Reviewing coverage options...",
      "Finding your best match...",
      "Preparing your recommendation...",
    ],
    questions: [],
    providerProfiles: [],
  },

  experts: [
    {
      id: "editorial",
      name: AUTHOR,
      role: "Editorial & Research",
      bio: "Our editorial team researches and compares home warranty companies, reads their published plans and sample contracts, and writes plain-English guides. We prioritize accuracy over hype - including being clear about coverage caps, exclusions and each company's complaint and regulatory record.",
      specialties: [
        "Home warranty plan comparison",
        "Contract and coverage analysis",
        "Consumer protection research",
        "Homeowner education",
      ],
    },
  ],

  landingPages: [],
  sidebars: [],
};

// Attach generated article images (public/article-images + article-images.json).
homeWarrantyConfig.articles = applyArticleImages(homeWarrantyConfig.articles ?? []);
