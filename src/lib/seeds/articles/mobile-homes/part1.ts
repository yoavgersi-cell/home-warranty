import type { ArticleSection } from "@/lib/config";

// Part 1: quick answer, definitions (mobile vs manufactured vs modular vs park
// model), market numbers and what a home warranty covers on a manufactured
// home. Sources: 24 CFR 3280/3282 and HUD MHS FAQs; HUD 2018 park model rule;
// Census ACS 2024 and AHS 2023 via NAHB and NLIHC; MHI fact sheet (2025);
// MHI/MHARR shipment data; Census Manufactured Housing Survey via HUD CHMA
// 2026; Pew (2025); Urban Institute; company contracts and plan pages (AHS,
// Choice, First American, Select, 2-10, Cinch, Old Republic, Fidelity
// National, Liberty Home Guard). Researched December 2026.
export const part1: ArticleSection[] = [
  {
    heading: "Can you get a home warranty for a mobile home?",
    body: `<div class="qa"><strong>Quick answer</strong>Yes. American Home Shield, Choice, First American, Select, Home Warranty of America, Old Republic, Liberty Home Guard and Fidelity National all sell plans for mobile and manufactured homes, usually for homes under 5,000 square feet. Some companies, including 2-10 and Select, require the home to sit on a permanent foundation, and Cinch limits coverage to newer homes. Plans cover the same systems and appliances as a site-built home - furnace, AC, water heater, plumbing, electrical and kitchen appliances - for roughly $40-$70 a month plus a $75-$125 service fee. What they usually don't cover are the parts unique to manufactured homes: the roof (AHS excludes mobile homes from its roof leak option), skirting, the underbelly, tie-downs, piers and the chassis. Park model RVs and travel trailers don't qualify.</div>
<p>About 16.6 million Americans live in manufactured homes, according to the Manufactured Housing Institute, and the homes make up about 5% of US housing. They're also aging: about a quarter of occupied manufactured homes were built before 1980, and roughly 72% before 2000. That makes repair costs a real concern for owners, and many of them ask the same question: will a home warranty company even cover my home?</p>
<p>Most will. But the details differ from a site-built home in ways that matter, from foundation and size rules to which manufactured-home parts are excluded. This guide explains who qualifies, what each company covers and charges, what's left out, how a home warranty fits with the manufacturer's warranty and mobile home insurance, and what common repairs cost in 2026.</p>`,
  },
  {
    heading: "Mobile home vs manufactured home: why the difference matters",
    body: `<p>People use the terms interchangeably, but warranty companies, insurers and lenders don't. The dividing line is a federal building code:</p>
<table>
<thead><tr><th>Type</th><th>What it is</th><th>Building standard</th><th>Home warranty eligibility</th></tr></thead>
<tbody>
<tr><td>Mobile home</td><td>Factory-built home made before June 15, 1976</td><td>None (pre-HUD Code)</td><td>Often eligible on paper, but older equipment and parts can lead to denials or caps</td></tr>
<tr><td>Manufactured home</td><td>Factory-built on a permanent steel chassis, on or after June 15, 1976</td><td>Federal HUD Code (24 CFR 3280)</td><td>Eligible at most major companies, often with size and foundation conditions</td></tr>
<tr><td>Modular home</td><td>Factory-built in sections, set on a permanent foundation</td><td>Same state and local codes as site-built homes</td><td>Treated like a site-built single-family home</td></tr>
<tr><td>Park model RV</td><td>Single-chassis unit of 400 sq ft or less</td><td>RV standard (ANSI A119.5)</td><td>Generally not eligible</td></tr>
</tbody>
</table>
<p><em>Sources: HUD; 24 CFR 3280 and 3282; HUD final rule on park model RVs (2018).</em></p>
<p>A manufactured home has two pieces of ID you may need when you buy a warranty, insurance or a loan. The red <strong>HUD certification label</strong> is fixed to the outside of each section. The <strong>data plate</strong>, inside the home and often in a kitchen cabinet, utility room or bedroom closet, lists the manufacturer, serial number, model and date of manufacture. HUD doesn't issue labels for homes built before June 1976, and it says those homes can't be brought into compliance with modifications.</p>`,
  },
  {
    heading: "Manufactured homes in 2026: the key numbers",
    body: `<table>
<thead><tr><th>Measure</th><th>Figure</th><th>Source</th></tr></thead>
<tbody>
<tr><td>People living in manufactured homes</td><td>16.6 million (2023)</td><td>Manufactured Housing Institute, citing Census ACS</td></tr>
<tr><td>Share of US housing units</td><td>About 5.4%</td><td>Census ACS (2024); American Housing Survey (2023, via NAHB)</td></tr>
<tr><td>Occupied manufactured homes</td><td>6.7-7.2 million (sources differ)</td><td>NLIHC; NAHB</td></tr>
<tr><td>New homes shipped in 2025</td><td>About 102,700, roughly 10% of new single-family homes</td><td>MHI and MHARR data</td></tr>
<tr><td>Average new home price, 2025</td><td>$127,200 overall; $85,600 single-section; $157,100 double-section</td><td>Census Manufactured Housing Survey, via HUD (2026)</td></tr>
<tr><td>Owners who own the land too</td><td>53%; 29% own the home but rent the land</td><td>Pew (2025)</td></tr>
<tr><td>Pre-1976 mobile homes still in use</td><td>At least 1.2 million</td><td>Urban Institute</td></tr>
</tbody>
</table>
<p>Two numbers explain why warranties for these homes are a real question rather than an afterthought. A manufactured home costs a fraction of a site-built one, so a $5,000 HVAC replacement is a much bigger share of its value. And with so much of the stock decades old, the original manufacturer's warranty is long gone for most owners.</p>`,
  },
  {
    heading: "What does a home warranty cover on a mobile home?",
    body: `<p>On an eligible mobile or manufactured home, a home warranty covers the same systems and appliances it would on a site-built house, subject to the same limits and exclusions:</p>
<ul>
<li><strong>Heating.</strong> Electric and gas furnaces, including the down-flow units made for manufactured homes (Intertherm, Miller and Coleman, for example). We found no contract that excludes these brands.</li>
<li><strong>Air conditioning.</strong> Central split systems and heat pumps on plans that include AC. Window units are excluded by some companies (AHS, according to reviewers) and covered on First American's Premium plan.</li>
<li><strong>Water heater.</strong> Tank and, on many plans, tankless units.</li>
<li><strong>Plumbing.</strong> Leaks and breaks in supply and drain lines, toilets, faucet parts and stoppages. Liberty Home Guard lists polybutylene and galvanized pipe as covered; terms elsewhere vary, so check the plumbing section if your home has gray polybutylene pipe.</li>
<li><strong>Electrical.</strong> The panel, wiring, outlets and switches.</li>
<li><strong>Ductwork.</strong> Often covered with a limit, such as $1,000 at First American. Crushed, disconnected or collapsed ducts and moisture damage are commonly excluded, which matters because most manufactured homes run thin ducts under the floor.</li>
<li><strong>Appliances.</strong> Refrigerator, range, dishwasher, microwave, washer and dryer, depending on the plan.</li>
</ul>
<p>For a full checklist, see <a href="/articles/what-does-a-home-warranty-cover">what a home warranty covers</a>.</p>`,
  },
  {
    heading: "What isn't covered on a mobile home?",
    body: `<p>The exclusions that matter most on a manufactured home are the parts that site-built homes don't have:</p>
<ul>
<li><strong>The roof.</strong> American Home Shield's roof leak repair option isn't available for mobile homes, condos or townhomes, and reviewers report Liberty Home Guard excludes mobile-home roof leaks too. Roof coatings and roof-overs are maintenance, not covered repairs.</li>
<li><strong>Skirting, underbelly and insulation.</strong> The belly board (bottom board), insulation and skirting are generally treated as structure, not systems.</li>
<li><strong>Piers, tie-downs, anchors and leveling.</strong> These are part of the installation and foundation, which home warranties exclude. Releveling is the owner's cost.</li>
<li><strong>Chassis, axles and hitch.</strong> Never covered.</li>
<li><strong>Mobile home park common areas.</strong> First American's contract says common areas and facilities of mobile home parks aren't covered. Utilities the park maintains, such as the water line to your lot, are usually the park's responsibility.</li>
<li><strong>Add-ons.</strong> Some optional coverage is off-limits: Fidelity National's pipe-leak add-on and some Old Republic options aren't available for mobile homes, and an older AHS plan barred ductwork leak repair for them.</li>
<li><strong>Standard exclusions.</strong> Pre-existing problems, poor maintenance, code upgrades and damage from storms or fire (an insurance matter).</li>
</ul>
<p>We found no major company contract that excludes homes built before 1976 by name, though some smaller sites claim it. Older homes do face more practical problems: hard-to-find parts and equipment that may need code upgrades to repair. See our guide to <a href="/articles/best-home-warranty-for-older-homes">home warranties for older homes</a>.</p>`,
  },
];
