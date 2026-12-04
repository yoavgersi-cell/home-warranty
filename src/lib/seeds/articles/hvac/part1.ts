import type { ArticleSection } from "@/lib/config";

// Part 1: quick answer, HVAC numbers (EIA RECS 2020, AHRI shipments, lifespans,
// DOE SEER2 minimums, refrigerant transition price moves), repair vs
// replacement costs, and the company-by-company HVAC comparison. Sources:
// EIA Today in Energy on RECS 2020; ACHR News on AHRI shipments (2024-2026)
// and OEM earnings / Honeywell R-454B pricing (2025); InterNACHI life
// expectancy chart; ServiceTitan equipment replacement data; Angi (2025-2026)
// and Fixr (2026) repair costs; HomeGuide; company plan pages and sample
// agreements (AHS July 2024 samples, First American coverage pages, 2-10
// NC/SC and FL agreements and SEER/refrigerant flyers), NerdWallet, This Old
// House, CNN Underscored, HouseMethod, money.com reviews. Researched Nov 2026.
export const part1: ArticleSection[] = [
  {
    heading: "What is the best home warranty for HVAC?",
    body: `<div class="qa"><strong>Quick answer</strong>For heating and air conditioning, First American has the strongest coverage where it's sold: no dollar limit on conventional HVAC, covered ductwork and thermostats, and an upgrade that pays toward code and permit work. Where First American isn't available, American Home Shield is the best national choice - $5,000 per HVAC system on every plan, separate limits for each unit, broad system types (including mini-splits and boilers) and, on ShieldPlatinum, unlimited refrigerant and an annual tune-up. Choice is a solid lower-cost option for newer systems, with a $3,000 limit and heating and ductwork on its Basic plan, but air conditioning requires its Total plan and a full AC replacement will usually exceed its limit.</div>
<p>Heating and cooling is the reason most people buy a home warranty. It's the most expensive system in most homes, it fails at the worst times - the first heat wave or cold snap - and it's where home warranty contracts differ most. Two plans that both "cover HVAC" can pay very different amounts on the same claim, depending on the dollar limit, how refrigerant is handled, whether code upgrades are included and whether each unit gets its own limit.</p>
<p>This guide compares the seven companies we track on every HVAC term that matters, sets their limits against 2026 repair and replacement costs, explains how the refrigerant transition and efficiency standards affect claims, and shows how to keep an HVAC claim from being denied. If you have a heat pump, also read our <a href="/articles/best-home-warranty-for-heat-pumps">heat pump guide</a>; for limits across every item, see our <a href="/articles/home-warranty-coverage-limits">coverage limits comparison</a>.</p>`,
  },
  {
    heading: "HVAC by the numbers: why it dominates home warranty claims",
    body: `<table>
<thead><tr><th>Measure</th><th>Figure</th><th>Source</th></tr></thead>
<tbody>
<tr><td>US households using air conditioning</td><td>88%</td><td>EIA Residential Energy Consumption Survey (RECS) 2020</td></tr>
<tr><td>Households whose main AC is central air or a heat pump</td><td>About two-thirds (82.7 million of 123.5 million)</td><td>EIA RECS 2020</td></tr>
<tr><td>Heat pumps vs. gas furnaces shipped, 2025</td><td>3.64 million heat pumps vs. 3.25 million gas furnaces</td><td>AHRI data via ACHR News</td></tr>
<tr><td>AC and heat pump shipments, 2025</td><td>Down about 20% from 2024</td><td>AHRI data via ACHR News</td></tr>
<tr><td>Typical life: central AC / heat pump / furnace</td><td>7-15 / 10-15 / 15-25 years</td><td>InterNACHI life expectancy chart</td></tr>
<tr><td>Median age at replacement: AC / heat pump</td><td>15.3 / 13.3 years</td><td>ServiceTitan equipment data</td></tr>
<tr><td>Equipment price change from the refrigerant switch</td><td>Manufacturers expected roughly 10%-20% increases over 2024-2026</td><td>Carrier and Lennox earnings commentary, via ACHR News (2025)</td></tr>
<tr><td>Federal minimum efficiency for new split AC (since 2023)</td><td>13.4 SEER2 in the North; 14.3 SEER2 (under 45,000 Btu/h) in the Southeast and Southwest</td><td>U.S. Department of Energy standards</td></tr>
</tbody>
</table>
<p>Companies don't publish exact claim shares, but HVAC is consistently described as the biggest category: 2-10 Home Buyers Warranty says heating and cooling account for nearly a third of its claims, and Frontdoor (American Home Shield's parent) cited about $9 million in unfavorable HVAC weather costs in the third quarter of 2026 alone. Hot summers and cold snaps move these companies' results - and the claims that drive them are yours.</p>
<p>Two trends make HVAC coverage more valuable in 2026 than a few years ago. First, replacement equipment costs more: the switch from R-410A to lower-impact refrigerants (R-454B and R-32) raised equipment prices, and a 2025 shortage of refrigerant cylinders pushed service costs up further. Second, more homes now have heat pumps, which handle both heating and cooling - so one failure takes out both. Our <a href="/articles/r-410a-phase-out-home-warranty">R-410A phase-out guide</a> explains the refrigerant change in detail.</p>`,
  },
  {
    heading: "How much do HVAC repairs and replacements cost in 2026?",
    body: `<p>Most HVAC claims are repairs, and most repairs fall well inside any plan's limit. Replacements are where limits matter.</p>
<table>
<thead><tr><th>Repair or replacement</th><th>Typical cost</th><th>Inside a $3,000 limit?</th><th>Inside a $5,000 limit?</th></tr></thead>
<tbody>
<tr><td>Capacitor</td><td>About $120-$475</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Contactor</td><td>About $200-$450</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Condenser fan motor</td><td>About $200-$700</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Blower motor</td><td>About $250-$800 (up to $2,000 high-end)</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Refrigerant leak repair</td><td>About $250-$1,500</td><td>Yes (refrigerant may be capped separately)</td><td>Yes (same caveat)</td></tr>
<tr><td>Evaporator coil</td><td>About $600-$2,000; some guides higher</td><td>Usually</td><td>Yes</td></tr>
<tr><td>Compressor</td><td>About $1,000-$3,500</td><td>Often</td><td>Yes</td></tr>
<tr><td>Typical AC repair overall</td><td>About $375 average ($250-$700)</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Furnace replacement</td><td>About $4,800 average; gas $3,800-$10,000</td><td>Rarely</td><td>Sometimes</td></tr>
<tr><td>Central AC replacement</td><td>About $6,000 average; most $3,900-$8,100</td><td>Rarely</td><td>Sometimes</td></tr>
<tr><td>Heat pump replacement</td><td>About $8,350 average (Fixr)</td><td>No</td><td>Rarely</td></tr>
</tbody>
</table>
<p><em>Sources: Angi HVAC repair and installation guides (2025-2026 data), Fixr (2026), HomeGuide and Modernize repair guides. Local prices vary widely.</em></p>
<p>The practical takeaway: almost any plan will pay for the common failures - capacitors, contactors, motors, small leaks. The plan you choose matters most for the day your system needs a compressor, a coil or a full replacement.</p>`,
  },
  {
    heading: "HVAC coverage by company: the full comparison",
    body: `<table>
<thead><tr><th>Company</th><th>HVAC limit</th><th>AC on which plans</th><th>Refrigerant</th><th>Code / permits / modifications</th><th>Notable HVAC terms</th></tr></thead>
<tbody>
<tr><td><a href="/reviews/first-american">First American</a></td><td>No dollar limit on conventional HVAC</td><td>Essential and Premium; add-on (about $9/mo) on Starter</td><td>Varies by state; 100% on Premium</td><td>"Advantage" allowance on Essential ($500) and Premium ($1,000)</td><td>Ductwork (unit to register), thermostats and refrigerant lines covered; geothermal capped at $1,500</td></tr>
<tr><td><a href="/reviews/american-home-shield">American Home Shield</a></td><td>$5,000 per system, per term</td><td>All three plans</td><td>$10/lb (Silver, Gold); unlimited (Platinum)</td><td>$250 on ShieldPlatinum</td><td>Covers central, package, mini-split, wall units, boilers; ductwork up to $5,000; annual tune-up on Platinum; geothermal and hydronic capped lower</td></tr>
<tr><td><a href="/reviews/2-10-home-buyers-warranty">2-10</a></td><td>$5,000 per system ($1,500 hydronic/steam)</td><td>Systems and combination plans</td><td>$10/lb inside limit; unlimited refrigerant sold as an option</td><td>Not standard</td><td>Up to 2 systems; SEER matching on repairs per its materials; ductwork covered; mini-splits excluded in some contracts</td></tr>
<tr><td><a href="/reviews/choice-home-warranty">Choice</a></td><td>$3,000 (reviewers describe it as per item or combined)</td><td>Total plan only (heating and ductwork on Basic)</td><td>Excluded on homeowner plans</td><td>Excluded on homeowner plans</td><td>Simple single limit; sold in 49 states; lower price</td></tr>
<tr><td><a href="/reviews/select-home-warranty">Select</a></td><td>About $2,000-$3,000 (sources differ)</td><td>Gold Care and Platinum Care</td><td>Not confirmed</td><td>Excluded; cash at depreciated value if code blocks repair</td><td>Units up to 5 tons; window, wall and geothermal excluded</td></tr>
<tr><td><a href="/reviews/home-warranty-of-america">Home Warranty of America</a></td><td>Up to $5,000 per item; some heating $1,500</td><td>Premier Plus only</td><td>Not confirmed</td><td>Optional add-on</td><td>Ductwork on base plan; plan names have changed</td></tr>
<tr><td><a href="/reviews/home-service-club">The Home Service Club</a></td><td>About $2,000-$2,500</td><td>Standard and Comprehensive</td><td>Not confirmed</td><td>Reported excluded</td><td>Annual total cap $6,000-$9,000</td></tr>
</tbody>
</table>
<p><em>Sources: company plan and coverage pages and sample agreements (AHS July 2024 samples; First American coverage pages and contracts; 2-10 NC/SC and Florida agreements and SEER/refrigerant materials); NerdWallet, This Old House, CNN Underscored, HouseMethod and money.com reviews (2025-2026). Terms vary by state and contract version; where sources conflict we show the range.</em></p>`,
  },
];
