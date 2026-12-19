import type { ArticleSection } from "@/lib/config";

// Part 2: plumbing coverage by company (plans, stoppage reach, slab and line
// limits, add-ons with prices), worked examples. Sources: company sample
// contracts, terms pages and brochures (AHS July 2024; First American state
// contracts and 2025 brochure; HWA 2024 national brochure; Select terms;
// 2-10 plumbing pages; Choice CA/GA terms and realty brochure; HSC plan
// pages) and 2026 reviews from NerdWallet, This Old House, US News, Insurify,
// ConsumerAffairs and Retirement Living. Conflicts are stated in the text.
export const part2: ArticleSection[] = [
  {
    heading: "Plumbing coverage compared: 7 home warranty companies",
    body: `<p>This table summarizes what each company's sample contracts and plan pages say about plumbing. Terms vary by state and change often, so treat it as a starting point and read the sample contract for your address before you buy.</p>
<table>
<thead><tr><th>Company</th><th>Plans with plumbing</th><th>Mainline stoppages</th><th>Slab / concrete leaks</th><th>Exterior lines</th><th>Plumbing limit</th><th>Service fee</th></tr></thead>
<tbody>
<tr><td>Choice</td><td>Basic and Total (both)</td><td>Up to 100 ft from an accessible cleanout</td><td>Not specified in sources we found</td><td>Excluded outside the foundation</td><td>$3,000 per covered item</td><td>$100 or $125</td></tr>
<tr><td>American Home Shield</td><td>All 3 (ShieldSilver, Gold, Platinum)</td><td>Up to 100 ft via ground-level cleanout</td><td>$1,000 per term</td><td>ShieldPlatinum: up to $2,000 per line; add-on on ShieldGold</td><td>Sources conflict: $50,000 aggregate only vs $3,000-$5,000</td><td>$100 or $125</td></tr>
<tr><td>First American</td><td>All tiers (names vary by state)</td><td>Up to 125 ft, hydrojetting if cable fails</td><td>$500 (Essential), $1,000 (Premium); up to $1,500 with Plumbing Plus</td><td>Not confirmed in sources we found</td><td>No dollar cap on plumbing per NerdWallet and US News</td><td>About $100</td></tr>
<tr><td>Select</td><td>Gold and Platinum (stoppages on Platinum)</td><td>Up to 100 ft, auger or snake only</td><td>Excluded (no access)</td><td>Excluded</td><td>$500 per its terms</td><td>About $60-$75</td></tr>
<tr><td>Home Warranty of America</td><td>Mid and top tiers</td><td>Up to 125 ft incl. hydrojetting (2021 contract)</td><td>Not specified in sources we found</td><td>Add-ons: water line $125, sewer/septic line $125</td><td>$1,500 plumbing aggregate on one terms page</td><td>About $100</td></tr>
<tr><td>2-10 Home Buyers Warranty</td><td>Systems and Pinnacle</td><td>Up to 100 ft from existing access, no excavation</td><td>$1,000 per item</td><td>Excluded outside the home</td><td>Aggregate reported at $25,000-$50,000</td><td>About $65-$125</td></tr>
<tr><td>The Home Service Club</td><td>Standard (stoppages on Comprehensive)</td><td>Sink, tub, shower and toilet stoppages, incl. toilet removal</td><td>Not specified in sources we found</td><td>Separate utility and service line coverage</td><td>No plumbing-specific cap found; item caps $300-$2,000</td><td>$65-$125</td></tr>
</tbody>
</table>
<p>"Not specified" means we couldn't confirm the term in a contract or plan page. It doesn't mean the item is covered.</p>`,
  },
  {
    heading: "Plumbing coverage at each major home warranty company",
    body: `<h3>Choice Home Warranty</h3>
<p>Both of Choice's plans, Basic and Total, include the plumbing system, so you don't need a top tier to get it. Choice's California and Georgia terms cover clearing sink, tub, shower and toilet stoppages, and mainline and sewer stoppages through an accessible cleanout up to 100 feet from the access point. Third-party summaries of the Basic Plan also list leaks and breaks (except those from freezing or roots), toilet tanks, bowls and mechanisms, valves and whirlpool motors. Covered items are capped at $3,000 each, which is high enough for nearly any interior plumbing repair.</p>
<p>The limits are the usual ones: drain, vent and sewer lines outside the foundation and root stoppages are excluded. Choice sells well pump, septic and sump pump add-ons. Reported prices differ between reviews and Choice's realty brochure: roughly $8-$8.33 a month or $90-$100 a year for a well pump, $10 a month or $120-$150 a year for septic, and about $40 a year for a sump pump. Confirm the price in your quote. Choice also carries a significant regulatory record, including an $11.8 million consent judgment with Arizona's Attorney General in 2026, without admitting wrongdoing. Our <a href="/articles/choice-home-warranty">Choice review</a> covers it in full.</p>
<h3>American Home Shield</h3>
<p>AHS includes plumbing on all three plans. Its plumbing pages list toilets (all parts except seat and lid), faucets and valves including shower heads and arms, jetted tub motors, pressure regulators and permanently installed groundwater sump pumps. Mainline stoppages are covered through an accessible ground-level cleanout up to 100 feet. AHS also covers leaks in a concrete slab or walls, up to $1,000 per agreement term on all three plans.</p>
<p>AHS stands out on exterior lines. ShieldPlatinum includes water, sewer and gas lines outside the home at up to $2,000 per line, and AHS says the coverage can be added to ShieldGold. Its excluded list includes broken or collapsed sewer lines outside the foundation (without that coverage), roots, sinks and tubs, septic tanks and water softeners. Reported plumbing caps conflict: some reviewers cite only the $50,000 aggregate, while CNBC and This Old House report $3,000 or $5,000. Check the agreement for your state.</p>
<h3>First American</h3>
<p>First American has some of the strongest plumbing terms we found. Its contracts cover sewer and mainline stoppages up to 125 feet from a ground-level cleanout, including hydrojetting if a cable can't clear the line, which is further than the usual 100 feet. NerdWallet and US News report no dollar cap on plumbing repairs, though an older ConsumerAffairs page cites $500-$3,500 per item. Premium adds hose bibbs, shower heads and arms, faucets and an instant hot water dispenser.</p>
<p>Concrete-encased leaks are capped at $500 on Essential and $1,000 on Premium. The Plumbing Plus upgrade raises that to $1,500 combined ($2,500 in California). It also adds expansion tanks, up to $250 to install a ground-level cleanout and up to $250 to clear a root stoppage. First American doesn't publish the upgrade's price online. It sells in about 35-37 states plus Washington, D.C., so check availability first.</p>
<h3>Select Home Warranty</h3>
<p>Select is among the cheapest plans, and its plumbing coverage reflects that. Its terms cap appliances, plumbing and electrical at $500 per item. Stoppages are cleared within 100 feet of an accessible ground-level cleanout, using an auger or snake only. Access of any kind, roots, collapsed lines and camera inspections are excluded. Plumbing comes with Gold and Platinum, and stoppages with Platinum, according to most reviews. Well pump and sump pump add-ons are reported at about $3.33 a month, and septic at about $5.83 a month.</p>
<h3>Home Warranty of America</h3>
<p>HWA sells some of the cheapest exterior line add-ons we found. Its 2024 national brochure lists External Water Line Repair at $125 and External Sewer & Septic Line Repair at $125 (apparently a year), plus septic pumping at $75 and a well pump at $100. An older agreement caps the water service line at $5,000 per coverage period. Its 2021 contract covered stoppages up to 125 feet, including hydrojetting. One HWA terms page shows a $1,500 aggregate cap on plumbing. Plan names vary by sales channel, so match the plan in your quote to the sample contract.</p>
<h3>2-10 Home Buyers Warranty</h3>
<p>2-10's Systems and Pinnacle plans include plumbing and stoppages. Its plumbing pages list an unusually detailed set of parts: pressure regulators, shower and tub valves, risers, angle stops and gate valves, faucets and spouts, interior and exterior hose bibbs, and polybutylene and PEX manifold systems. Stoppages are cleared from existing access up to 100 feet, without excavation. Leaks in a concrete slab or walls are covered up to $1,000 per item. Stoppages from collapsed or broken lines outside the home are excluded.</p>
<h3>The Home Service Club</h3>
<p>The Home Service Club covers plumbing systems and water leaks on its Standard plan, and adds stoppages, including toilet removal to clear a clog, on Comprehensive. Outside lines fall under separate utility and service line coverage. We found no plumbing-specific dollar cap, but its item caps run $300-$2,000 and its annual totals about $6,000-$9,000.</p>`,
  },
  {
    heading: "Which home warranty is best for plumbing?",
    body: `<p>It depends on which plumbing risk you're worried about.</p>
<ul>
<li><strong>For everyday leaks and clogs inside the house:</strong> nearly every plan works. Choice includes plumbing in both plans with a $3,000 per-item cap, and AHS includes it on all three. Avoid very low caps such as Select's $500 if your plumbing is old.</li>
<li><strong>For the longest stoppage reach and the highest interior limits:</strong> First American, with 125-foot stoppages and no reported dollar cap on plumbing, where it's sold.</li>
<li><strong>For slab leaks:</strong> First American with Plumbing Plus ($1,500, or $2,500 in California) is the highest we found. AHS and 2-10 cover $1,000. None of them come close to the full cost of a major slab reroute.</li>
<li><strong>For the sewer or water line to the street:</strong> AHS ShieldPlatinum ($2,000 per line) or HWA's $125 add-ons. A utility service line plan often has higher limits; see below.</li>
<li><strong>For a home on a well or septic:</strong> check add-on prices. Choice, Select and HWA all sell well pump and septic options.</li>
</ul>
<p>We feature Choice Home Warranty because its plans include plumbing at both tiers with a solid per-item limit, at a moderate price. But it isn't the strongest choice for every plumbing risk, and it doesn't cover lines outside the foundation.</p>`,
  },
  {
    heading: "Three plumbing claims: what a warranty pays and what you pay",
    body: `<p>These examples use typical 2026 repair costs and the contract terms above. Your result depends on your contract, the technician's diagnosis and local prices.</p>
<h3>Example 1: A leaking pipe under the kitchen sink</h3>
<p>A supply line fitting leaks inside a cabinet. A plumber would charge about $250-$500. With a warranty, you pay the $100-$125 service fee and the company pays the rest. That's a clear win for the warranty, as long as the technician doesn't call it pre-existing.</p>
<h3>Example 2: A main line clog from tree roots</h3>
<p>The basement drain backs up and the plumber finds roots in the line. Clearing it costs about $150-$800, more with hydrojetting. Most contracts exclude root stoppages, so you'd likely pay the service fee and still get a bill. First American's Plumbing Plus pays up to $250 toward clearing roots. If roots have broken the line in the yard, replacing it (about $3,300 on average) falls outside standard coverage. AHS ShieldPlatinum's exterior line coverage would pay up to $2,000.</p>
<h3>Example 3: A slab leak in a 1980s ranch house</h3>
<p>Your water bill jumps and a leak detection service finds a break under the slab. Repair and access run about $2,300, and rerouting the line through the attic could cost more. With AHS or 2-10, the warranty pays up to $1,000. With First American Premium, $1,000, or $1,500 with Plumbing Plus. With a plan that excludes slab leaks, you pay the full bill. Drywall and flooring repairs are usually yours either way.</p>`,
  },
];
