import type { ArticleSection } from "@/lib/config";

// Part 3: repair laws, the worth-it math, landlord insurance vs home warranty,
// taxes, lease setup, FAQs, bottom line and sources. Sources: Cal. Civ. Code
// 1941-1942; Tex. Prop. Code 92.056; Fla. Stat. 83.51/83.60; NYC HPD heat
// rules; Chicago RLTO 5-12-110; RCW 59.18.070; A.R.S. 33-1361/1363/1364;
// O.C.G.A. 44-7-13 and Georgia HB 404 (2024); IRS Pub 527, Pub 334, Topic 414,
// tangible property regulations and Treas. Reg. 1.263(a)-4(f); Steadily,
// Policygenius, RentalRealEstate (Jul 2026) and HomeGuide on landlord
// insurance; iPropertyManagement and Apartment List on management fees;
// HomeGuide, Fixr, Angi, HomeAdvisor and CBS/Pearl on repair costs; Census
// RHFS. Researched December 2026.
export const part3: ArticleSection[] = [
  {
    heading: "How fast must a landlord fix broken appliances and systems?",
    body: `<p>A home warranty doesn't change your legal duty to keep a rental habitable. If the warranty company is slow, the clock still runs against you. These examples show how short some deadlines are:</p>
<table>
<thead><tr><th>Where</th><th>Rule</th><th>What happens if you're late</th></tr></thead>
<tbody>
<tr><td>California</td><td>Landlords must keep rentals habitable (Civil Code 1941). 30 days after notice is presumed reasonable; less for urgent problems</td><td>Tenant may repair and deduct up to one month's rent, twice a year (1942). These rights can't be waived in the lease</td></tr>
<tr><td>Texas</td><td>7 days after notice is presumed a reasonable time to repair (Property Code 92.056)</td><td>Tenant remedies, including repair and deduct, for conditions affecting health or safety</td></tr>
<tr><td>Florida</td><td>Tenant may withhold rent as a defense 7 days after written notice (83.60)</td><td>Single-family and duplex landlords can shift some duties in writing (83.51)</td></tr>
<tr><td>Washington</td><td>Start repairs within 24 hours for no heat, water or electricity, or an imminent hazard; 10 days for most other defects (RCW 59.18.070)</td><td>Tenant remedies, including repair and deduct</td></tr>
<tr><td>Arizona</td><td>Essential services such as heat, cooling and water must be supplied (33-1364); 5-day notice for health and safety problems (33-1361)</td><td>Tenant may repair and deduct up to $300 or half a month's rent, whichever is greater, after 10 days (33-1363)</td></tr>
<tr><td>Chicago</td><td>14 days after written notice (RLTO 5-12-110)</td><td>Repair and deduct, with a cap; owner-occupied buildings with 6 or fewer units are exempt</td></tr>
<tr><td>New York City</td><td>Heat season Oct 1-May 31: at least 68°F by day when it's below 55°F outside, and at least 62°F at night</td><td>HPD violations and penalties</td></tr>
<tr><td>Georgia</td><td>Landlord must keep the premises in repair (44-7-13); 2024's Safe at Home Act added a habitability duty</td><td>No fixed statutory repair deadline</td></tr>
</tbody>
</table>
<p><em>Sources: state statutes and official guides. Rules have exceptions and change; check your state and city before relying on a deadline.</em></p>
<p>Home warranty companies often take a few days to dispatch a technician and longer to source parts or approve a replacement. For heat, water and AC in hot climates, have a backup plan: most contracts let you request emergency service, and if the company can't act in time, you may have to pay a contractor yourself and seek reimbursement, which some contracts allow only with prior approval. Read the "emergency service" and "reimbursement" sections before you need them.</p>`,
  },
  {
    heading: "Is a home warranty worth it for a rental property?",
    body: `<p>Start with what you would spend anyway. The Census Bureau's Rental Housing Finance Survey puts median maintenance on a single-unit rental at about $1,800 a year, according to Landlord Studio's analysis. A home warranty only covers part of that - breakdowns of systems and appliances, not paint, turnover, landscaping or tenant damage.</p>
<p>Here's what a year can look like on a single-family rental with a $650-a-year plan and a $100 service fee:</p>
<table>
<thead><tr><th>Scenario</th><th>Without a warranty</th><th>With a warranty</th><th>Better off</th></tr></thead>
<tbody>
<tr><td>Quiet year: one $250 dishwasher repair</td><td>$250</td><td>$650 + $100 = $750</td><td>No warranty, by $500</td></tr>
<tr><td>Typical year: AC repair ($375) and water heater repair ($600)</td><td>$975</td><td>$650 + $200 = $850</td><td>Warranty, by $125</td></tr>
<tr><td>Bad year: furnace replacement ($4,800) and refrigerator repair ($300)</td><td>$5,100</td><td>$650 + $200 + any amount over the cap = about $850-$2,650</td><td>Warranty, by $2,450 or more</td></tr>
</tbody>
</table>
<p><em>Repair costs from Fixr, HomeGuide and Angi (2025-2026). The bad-year range depends on the plan's cap: with a $3,000 per-item limit, you'd pay about $1,800 of a $4,800 furnace yourself.</em></p>
<p>Two landlord-specific factors change the math. First, <strong>your time and distance</strong>: if you live far from the rental or don't have a reliable contractor, one phone number is worth something. Second, <strong>tax treatment</strong>: on a rental, the premium and the service fees are generally deductible expenses, which lowers their real cost (see below).</p>
<p>A warranty tends to make sense for older homes with original appliances, out-of-state owners without a manager, and landlords who'd struggle with a surprise $3,000-$5,000 bill. It makes less sense for new or recently renovated homes, owners with a trusted handyman, and landlords with a healthy reserve. Property managers typically charge 8%-12% of rent and often mark up maintenance invoices 10%-15%, so a warranty can also be a way to control repair costs through a manager, if the manager will work with the warranty company.</p>
<p>For the general case, see <a href="/articles/is-a-home-warranty-worth-it">is a home warranty worth it</a>, and for older properties, our guide to the <a href="/articles/best-home-warranty-for-older-homes">best home warranty for older homes</a>.</p>`,
  },
  {
    heading: "Home warranty vs landlord insurance: what's the difference?",
    body: `<p>Landlords need insurance; a home warranty is optional. The two cover different problems:</p>
<table>
<thead><tr><th></th><th>Landlord insurance (DP-3)</th><th>Home warranty</th></tr></thead>
<tbody>
<tr><td>Covers</td><td>Sudden damage to the building from covered perils (fire, wind, burst pipes), plus lost rent while it's repaired</td><td>Repair or replacement of systems and appliances that wear out</td></tr>
<tr><td>Liability</td><td>Usually available, often by endorsement</td><td>None</td></tr>
<tr><td>Wear and tear, mechanical breakdown</td><td>Excluded (an equipment breakdown endorsement is available from some insurers)</td><td>Covered, within limits</td></tr>
<tr><td>Tenant damage</td><td>Sometimes, for sudden damage; not for wear and tear</td><td>Excluded</td></tr>
<tr><td>Typical cost</td><td>About $1,500-$4,500 a year depending on state (RentalRealEstate, July 2026)</td><td>About $550-$1,100 a year plus service fees</td></tr>
<tr><td>Required?</td><td>Usually by your lender</td><td>No</td></tr>
</tbody>
</table>
<p>A homeowners policy (HO-3) generally isn't meant for a home you rent out full time, so if you've converted your old home into a rental, tell your insurer. Our <a href="/articles/home-warranty-vs-homeowners-insurance">home warranty vs homeowners insurance guide</a> explains the split in more detail.</p>`,
  },
  {
    heading: "Is a home warranty tax deductible on a rental property?",
    body: `<p>On a rental, generally yes; on your own home, no. The IRS lets landlords deduct the ordinary and necessary expenses of managing and maintaining a rental on Schedule E (IRS Publication 527). The IRS doesn't name home warranties specifically, but tax professionals generally treat the premium as an operating expense. Because a home warranty is a service contract, not insurance, many preparers report it under "Other" expenses with a description; others use insurance or repairs. Ask your preparer which they use and stay consistent.</p>
<ul>
<li><strong>Service fees</strong> are generally deductible as repair costs.</li>
<li><strong>Prepaid multi-year plans</strong> generally have to be deducted over the years they cover. Under the IRS "12-month rule," a plan whose benefit ends within 12 months of starting, and before the end of the following tax year, can usually be deducted when paid; a two- or three-year contract is spread across its term.</li>
<li><strong>Replacements can be improvements.</strong> If the warranty pays part of a new furnace and you pay the rest, your share may need to be capitalized and depreciated rather than deducted, because replacing a building system is generally an improvement. The de minimis safe harbor lets you deduct items up to $2,500 per invoice if you make the annual election.</li>
<li><strong>Partial personal use</strong> (a home you live in part of the year) limits what you can deduct.</li>
</ul>
<p>This is general information, not tax advice. Talk to a tax professional about your situation.</p>`,
  },
  {
    heading: "How to set up a home warranty for a rental",
    body: `<ol>
<li><strong>Buy before the tenant moves in.</strong> That gets you past the 30-day waiting period and lets the company record the home's condition while it's empty.</li>
<li><strong>Document the condition.</strong> Service the HVAC system, photograph each appliance and its model label, and keep the receipts. Maintenance records are your best defense against a "lack of maintenance" denial.</li>
<li><strong>Add authorized contacts.</strong> If the company allows it, add your tenant and property manager so they can file claims and schedule visits.</li>
<li><strong>Put it in the lease.</strong> Explain how tenants report problems, who pays the service fee and what happens if the tenant causes the damage. Some landlords pass the service fee to tenants for tenant-caused or minor repairs, but repair and habitability duties often can't be shifted to tenants by lease - in California, for example, those rights can't be waived. Check your state's rules before charging tenants.</li>
<li><strong>Keep an emergency contractor.</strong> Have a plumber and an HVAC company you can call directly if the warranty company can't meet a legal deadline.</li>
<li><strong>Track every claim.</strong> Note the dates, the fee, the outcome and how long the tenant waited. At renewal, compare that with what the same repairs would have cost you.</li>
</ol>`,
  },
  {
    heading: "Can a tenant file a home warranty claim?",
    body: `<p>Often, if you allow it. Many companies let the owner add a tenant or property manager as an authorized contact, and Choice's user agreement says a breakdown may be reported by the owner "or an agent, including a tenant." Others, such as Cinch, say the homeowner requests service. Confirm the rule with the company and tell your tenant how to file in the lease.</p>`,
  },
  {
    heading: "Who pays the service fee on a rental property?",
    body: `<p>The plan holder - the landlord - is billed under the contract. Whether you can pass the fee to a tenant depends on your lease and state law. Charging for tenant-caused damage is common, but leases usually can't shift the landlord's basic duty to keep the home habitable.</p>`,
  },
  {
    heading: "Does a home warranty cover a duplex?",
    body: `<p>Usually, with conditions. First American, Old Republic, Fidelity National, Home Warranty of America and The Home Service Club cover duplexes to fourplexes, typically priced per unit. Choice requires each unit to have its own contract, and many companies exclude systems shared between units unless every unit is enrolled.</p>`,
  },
  {
    heading: "Does a home warranty cover an Airbnb or short-term rental?",
    body: `<p>Rarely. Most companies exclude short-term rentals and business use. NerdWallet reports that Old Republic was the only company it reviewed that covers short-term rentals. Disclose short-term rental use when you buy; a claim on a home used that way can be denied if the contract excludes it.</p>`,
  },
  {
    heading: "Can a property manager buy a home warranty for a rental?",
    body: `<p>Usually not in their own name. American Home Shield, for example, requires the plan buyer to own the property. The owner buys the plan and can usually add the manager as an authorized contact. First American has a portfolio team for owners with several properties.</p>`,
  },
  {
    heading: "Does a home warranty cover damage caused by tenants?",
    body: `<p>No. Home warranties cover breakdowns from normal wear and tear and exclude misuse and abuse. Tenant-caused damage is typically paid from the security deposit, by the tenant, or, for sudden damage, possibly by landlord insurance.</p>`,
  },
  {
    heading: "The bottom line",
    body: `<p>A home warranty can work on a rental property, but it's a convenience and cash-flow tool, not a substitute for a repair reserve, landlord insurance or knowing your state's repair deadlines. It makes the most sense for small landlords with older systems, owners who live far from the property and anyone who'd be squeezed by a sudden $3,000 bill. It makes the least sense for newer homes and owners with a reliable contractor.</p>
<p>If you buy one, check five things in the sample contract: that rentals are eligible, how multi-unit and shared systems are handled, who can file a claim, the per-item caps, and the emergency service rules. Then set it up before a tenant moves in, with maintenance records in hand. To compare prices, see <a href="/articles/how-much-does-a-home-warranty-cost">how much a home warranty costs</a> and our guide to <a href="/articles/home-warranty-coverage-limits">coverage limits</a>.</p>`,
  },
  {
    heading: "Sources and methodology",
    body: `<p>Company terms come from American Home Shield's FAQ, guest-unit and plan pages; Choice Home Warranty's user agreement and realty brochure; First American's FAQ and April 2025 brochure; Select Home Warranty, Home Warranty of America and The Home Service Club plan pages; 2-10 Home Buyers Warranty; Old Republic's rental property blog and Louisiana brochure; Liberty Home Guard; and Cinch's partner FAQ. We cross-checked them against 2024-2026 reviews from NerdWallet, US News, This Old House, Forbes Advisor, ConsumerAffairs, CNN Underscored, Money and House Method, and landlord discussions on BiggerPockets. Several company and review pages couldn't be opened directly; where sources conflict, we say so.</p>
<p>Market data comes from the Census Bureau's Rental Housing Finance Survey (2021 and 2024, via the Congressional Research Service, Chandan Economics and Landlord Studio), Harvard JCHS, BatchData, CRE Daily, the Urban Institute, HUD PD&amp;R and Zillow (October 2026). Landlord laws come from California Civil Code 1941-1942, Texas Property Code 92.056, Florida Statutes 83.51 and 83.60, NYC HPD, the Chicago Residential Landlord and Tenant Ordinance, RCW 59.18.070, Arizona Revised Statutes 33-1361, 33-1363 and 33-1364, and Georgia Code 44-7-13 and HB 404 (2024). Tax information comes from IRS Publication 527, Publication 334, Tax Topic 414, the IRS tangible property regulations and Treasury Regulation 1.263(a)-4(f). Insurance and management figures come from Steadily, Policygenius, RentalRealEstate (July 2026), HomeGuide, iPropertyManagement and Apartment List. Repair costs come from Fixr, HomeGuide, Angi and HomeAdvisor (2025-2026). Choice's settlement comes from the Arizona Attorney General (February 2026). Researched December 2026.</p>
<p>This guide is general information, not legal or tax advice. Choice Home Warranty is an affiliate partner of this site. That doesn't change the facts above, and we note where other companies fit some landlords better.</p>`,
  },
];
