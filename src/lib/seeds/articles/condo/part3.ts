import type { ArticleSection } from "@/lib/config";

// Part 3: repair costs, leaks and water heaters, worth-it math, buying
// checklist, FAQs, bottom line and sources. Sources: HomeGuide, Angi, Fixr,
// HomeAdvisor and This Old House cost guides (2024-2026); The Furnace Outlet
// (PTAC, 2025, vendor); Davis-Stirling.com and Becker (Florida) on condo leaks
// and deductible chargebacks; association rules on water heater age; HUB
// International on water heater life; Florida Statutes 718.111(5).
// Researched December 2026.
export const part3: ArticleSection[] = [
  {
    heading: "What do condo repairs cost in 2026?",
    body: `<table>
<thead><tr><th>Repair or replacement</th><th>Typical installed cost</th><th>Covered by a home warranty?</th></tr></thead>
<tbody>
<tr><td>Air handler replacement</td><td>$1,500-$3,400 (about $2,300 average)</td><td>Yes, on plans with heating/AC, up to the limit</td></tr>
<tr><td>AC condenser replacement</td><td>$2,500-$5,000 (about $2,900 average)</td><td>Yes, on plans with AC, up to the limit</td></tr>
<tr><td>Single-zone ductless mini-split</td><td>$2,200-$6,000</td><td>Depends on the company and plan</td></tr>
<tr><td>Through-the-wall AC</td><td>$700-$2,400</td><td>Ask - often treated as a wall unit</td></tr>
<tr><td>PTAC unit</td><td>About $900-$1,800 into an existing sleeve; up to $4,500 with a new sleeve</td><td>Ask - not named in contracts we found</td></tr>
<tr><td>40-gallon electric water heater</td><td>$600-$1,600</td><td>Yes</td></tr>
<tr><td>Electric tankless water heater</td><td>$850-$2,750</td><td>Usually, on many plans</td></tr>
<tr><td>Refrigerator</td><td>$675-$2,500 (built-in models far more)</td><td>Yes on upper plans, up to the limit</td></tr>
<tr><td>Dishwasher</td><td>$370-$1,500</td><td>Yes</td></tr>
<tr><td>Garbage disposal</td><td>$150-$950 (about $400-$500 average)</td><td>Yes</td></tr>
<tr><td>Stackable washer and dryer</td><td>$550-$3,000 for the units, plus $150-$300 to install</td><td>Yes on plans or add-ons with laundry</td></tr>
</tbody>
</table>
<p><em>Sources: Angi (2025), HomeGuide, HomeAdvisor (2024-2025), Fixr (2025) and This Old House cost guides; PTAC figures from a 2025 HVAC retailer guide. Prices vary by region and building, and high-rise access can add cost.</em></p>
<p>With a $3,000 per-item limit, most condo repairs fall under the cap. The exception is a full central AC replacement - condenser plus air handler - which can run past it.</p>`,
  },
  {
    heading: "Who pays when a water heater leaks into the unit below?",
    body: `<p>This is one of the most common - and most expensive - condo problems, and it's where owners most often misunderstand what a home warranty does.</p>
<ul>
<li><strong>The water heater itself:</strong> a home warranty can repair or replace it if it failed from normal wear and was maintained.</li>
<li><strong>Damage to your unit:</strong> usually your HO-6 policy and, for the structure, the master policy, depending on your declaration. In Florida, the owner of a damaged unit generally repairs their own unit unless the association's negligence caused the leak.</li>
<li><strong>Damage to other units:</strong> may be charged to you if your equipment caused it, especially if you were negligent. Many declarations let the association charge its master-policy deductible to the owner whose unit was the source. HO-6 liability and loss assessment coverage can help.</li>
<li><strong>What the warranty won't pay:</strong> the water damage, mold remediation, drywall, flooring or your neighbor's repairs.</li>
</ul>
<p>Some associations require owners to replace water heaters at a set age - we've seen 10-year and 20-year rules - and hold owners liable for damage from an overdue heater. A home warranty won't pay for a replacement that a building rule requires before the heater has failed. If your building has such a rule, check it against the age of your heater; see our <a href="/articles/best-home-warranty-for-water-heaters">water heater warranty guide</a>.</p>`,
  },
  {
    heading: "Is a home warranty worth it for a condo?",
    body: `<p>Condo owners have fewer systems to worry about than house owners, which makes the math tighter. Take a plan at about $550 a year with a $100 service fee:</p>
<table>
<thead><tr><th>Year</th><th>Without a warranty</th><th>With a warranty</th><th>Better off</th></tr></thead>
<tbody>
<tr><td>Quiet: one $250 dishwasher repair</td><td>$250</td><td>$550 + $100 = $650</td><td>No warranty, by $400</td></tr>
<tr><td>Moderate: water heater replaced ($1,200)</td><td>$1,200</td><td>$550 + $100 = $650</td><td>Warranty, by $550</td></tr>
<tr><td>Bad: AC condenser ($2,900) and refrigerator repair ($400)</td><td>$3,300</td><td>$550 + $200 = $750</td><td>Warranty, by $2,550</td></tr>
</tbody>
</table>
<p>A warranty is more likely to pay off if:</p>
<ul>
<li>Your AC, water heater and appliances are 10 years old or more.</li>
<li>Your unit has its own central AC, air handler or heat pump, which you're responsible for.</li>
<li>A $2,000-$3,000 repair would strain your budget, especially alongside HOA fees or a special assessment.</li>
<li>You rent the condo out and want one number to call (see our <a href="/articles/home-warranty-for-rental-property">rental property guide</a>).</li>
</ul>
<p>It's less likely to pay off if:</p>
<ul>
<li>The building provides heating and cooling from a central system.</li>
<li>Your appliances are new and still under manufacturer warranty.</li>
<li>You have savings to cover a repair.</li>
</ul>
<p>For the broader question, see <a href="/articles/is-a-home-warranty-worth-it">is a home warranty worth it</a>.</p>`,
  },
  {
    heading: "How to buy a home warranty for a condo",
    body: `<ol>
<li><strong>Read your declaration's maintenance section.</strong> List what's yours: AC and heating, the water heater, appliances, pipes inside your walls, a balcony or a rooftop condenser.</li>
<li><strong>Check your HOA's building rules.</strong> Ask about contractor access, certificates of insurance, approved hours and roof access for condensers. A warranty company's technician will have to follow them.</li>
<li><strong>Identify your equipment.</strong> Note whether you have central AC, a heat pump, a mini-split, a PTAC or window units, and the age of the water heater.</li>
<li><strong>Ask for a condo quote and the sample contract.</strong> Pick "condo" as the property type. In the contract, look for common-area and shared-system exclusions and whether your type of AC is listed.</li>
<li><strong>Check your HO-6 policy.</strong> Make sure it has enough loss assessment coverage and covers water damage to your finishes, since the warranty won't.</li>
<li><strong>Service and document.</strong> Have the AC and water heater serviced, and keep receipts to avoid a pre-existing or maintenance denial.</li>
</ol>
<p>When something breaks, follow our <a href="/articles/how-to-file-a-home-warranty-claim">guide to filing a claim</a>, and if a claim is denied, see <a href="/articles/home-warranty-claim-denied">what to do next</a>.</p>`,
  },
  {
    heading: "Does Choice Home Warranty cover condos?",
    body: `<p>Yes. Choice covers condos and townhomes under 5,000 square feet. Its realty brochure lists condo, townhome and mobile home prices of $420 a year for the Choice Plan, $550 for Choice Plus and $630 for Choice Ultimate. Shared systems and common areas aren't covered, and its $3,000 per-item limit applies.</p>`,
  },
  {
    heading: "Does American Home Shield cover condos?",
    body: `<p>Yes. AHS lists condos and townhomes as eligible property types. Its roof leak coverage isn't available for condos, townhomes or shared-roof properties, and pool and spa coverage isn't offered for condos.</p>`,
  },
  {
    heading: "Does a condo home warranty cover shared systems?",
    body: `<p>Generally no. Home warranties cover equipment inside your unit that serves only your unit. Central boilers, chillers, building water heaters, plumbing stacks and common areas are the association's responsibility and are excluded from condo plans.</p>`,
  },
  {
    heading: "Does my HOA fee cover appliance repairs?",
    body: `<p>Usually not. HOA fees typically pay for maintaining the building, common areas and shared systems, and for the master insurance policy. Appliances and, in most buildings, the AC and water heater that serve your unit are yours to repair. Check your declaration to be sure.</p>`,
  },
  {
    heading: "Does a home warranty cover water damage in a condo?",
    body: `<p>No. A home warranty may repair the pipe or replace the water heater that failed, but the resulting water damage - to your unit or to units below - falls under your HO-6 policy, the association's master policy or the responsible owner's liability coverage.</p>`,
  },
  {
    heading: "The bottom line",
    body: `<p>A home warranty fills a real gap for condo owners: the HOA covers the building, and HO-6 insurance covers sudden damage, but nobody else pays when your unit's AC, water heater or appliances wear out. Most major companies cover condos, and realty price lists often put condos below single-family homes.</p>
<p>The value depends on what you're responsible for. If your unit has its own HVAC and older appliances, a warranty can pay off with a single major repair. If the building handles heating and cooling, or your appliances are new, you may be better off saving the premium. Either way, read your declaration first, then the sample contract. Related guides: <a href="/articles/home-warranty-coverage-limits">coverage limits</a> and <a href="/articles/best-home-warranty-companies-compared">best home warranty companies compared</a>.</p>`,
  },
  {
    heading: "Sources and methodology",
    body: `<p>Company terms and prices come from American Home Shield's pricing, roof leak and AC pages; Choice Home Warranty's realty brochure (c. 2025) and a 2020 price supplement; First American's coverage pages and sample contracts; Select Home Warranty's terms; Home Warranty of America's terms; Cinch's partner FAQ and eligibility guidelines; Old Republic brochures; and Fidelity National price sheets. We cross-checked them against NerdWallet, This Old House, Money, CNN Underscored, CNBC Select, Benzinga and ConsumerAffairs (2020-2026). Many brochures are older or undated, and several company pages couldn't be opened directly; where sources conflict, we say so.</p>
<p>Responsibility rules come from Florida Statutes 718.111, California Civil Code 4775 and the Davis-Stirling Act, UCIOA sections 3-107 and 3-115 as enacted in North Carolina, Vermont and West Virginia, and Alexander v. Burkey (N.C. Ct. App. 2023). Insurance information comes from the Insurance Information Institute, the Washington and Maryland insurance regulators, Fannie Mae's Selling Guide (2026) and NerdWallet, ValuePenguin, HomeGuide, Insure.com and Insurance.com surveys. Market data comes from the Foundation for Community Association Research (2025 Statistical Review, April 2026) and the Census Bureau (2024 ACS, September 2025). Florida condo law changes come from the Florida Senate and the Governor's office (2022 and 2025). Repair costs come from Angi, HomeGuide, HomeAdvisor, Fixr and This Old House (2024-2026). Choice's settlement comes from the Arizona Attorney General (February 2026). Researched December 2026.</p>
<p>This article is general information, not legal advice; your condo declaration and state law control who is responsible for what. Choice Home Warranty is an affiliate partner of this site. That doesn't change the facts above, and we note where other companies may fit a condo better.</p>`,
  },
];
