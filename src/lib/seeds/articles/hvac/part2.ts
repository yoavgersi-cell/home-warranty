import type { ArticleSection } from "@/lib/config";

// Part 2: our picks with reasoning, what HVAC coverage includes and excludes
// (system types, ductwork, thermostats, humidifiers, window units), the
// refrigerant and SEER2 replacement question, and worked claim examples.
// Sources as in part1. Researched November 2026.
export const part2: ArticleSection[] = [
  {
    heading: "Our picks for HVAC coverage",
    body: `<h3>Best overall for HVAC: First American (where available)</h3>
<p>No dollar limit on conventional heating and cooling is the single most valuable HVAC term in the industry, because it removes the gap between a $5,000 cap and a $7,000 replacement. First American's coverage pages also include ductwork from the unit to the register, thermostats (including the base) and refrigerant lines, and its Essential and Premium tiers add an "Advantage" allowance for code violations, permits, crane fees and similar extras - $500 on Essential and $1,000 on Premium per First American's own materials. The catches: it's sold in about 35-37 states plus D.C., plan contents vary by state, its Starter plan leaves out AC unless you add it, and geothermal systems are capped at $1,500. <a href="/reviews/first-american">Read our First American review.</a></p>
<h3>Best national option: American Home Shield</h3>
<p>AHS covers HVAC on every plan with a $5,000 limit per system, so a home with two AC units gets two limits. Its system list is unusually broad - central split and package units, mini-splits, wall units, evaporative coolers, forced-air and floor furnaces, wall heaters and hot-water or steam boilers - and ductwork is covered up to $5,000. ShieldPlatinum adds unlimited refrigerant, an annual HVAC tune-up and $250 for code and permit work. AHS also says it pays for the parts needed to meet current efficiency and refrigerant standards when it replaces a covered unit. The catches: refrigerant is $10 a pound on Silver and Gold, geothermal and hydronic systems carry lower sub-limits, and AHS isn't sold in Alaska or Hawaii. <a href="/reviews/american-home-shield">Read our AHS review</a> or compare <a href="/articles/american-home-shield-plans">AHS's three plans</a>.</p>
<h3>Best value for newer systems: Choice Home Warranty</h3>
<p>Choice's Basic plan includes heating and ductwork, and its Total plan adds air conditioning, at prices that typically undercut comparable tiers - roughly $46-$58 a month. Its $3,000 limit comfortably covers the repairs that make up most HVAC claims (capacitors, motors, coils, many compressors) and is easy to understand. The trade-offs are real, though: a full AC or furnace replacement usually costs more than $3,000; refrigerant, code upgrades and permits aren't covered on homeowner plans; and some customers report HVAC claims denied for lack of maintenance. Choice fits best when your HVAC system is under about 10 years old and you mainly want protection from repair bills. <a href="/reviews/choice-home-warranty">Read our Choice review.</a></p>
<h3>Best for two-system homes: 2-10 Home Buyers Warranty</h3>
<p>2-10 covers up to two HVAC systems at $5,000 each, and its materials describe matching the system to current required efficiency levels when a covered repair needs it, plus an unlimited-refrigerant option. Some 2-10 contracts exclude mini-splits, high-velocity systems and condensate drain lines, and 2-10's own pages differ on details, so check the agreement for your state. <a href="/reviews/2-10-home-buyers-warranty">Read our 2-10 review.</a></p>`,
  },
  {
    heading: "How much does a home warranty with HVAC coverage cost?",
    body: `<p>Heating is included on nearly every plan; air conditioning often isn't. Here's what the plans that include both typically cost.</p>
<table>
<thead><tr><th>Company</th><th>Plan that includes heating and AC</th><th>Typical monthly price (2026)</th><th>Typical service fee</th><th>HVAC limit</th></tr></thead>
<tbody>
<tr><td><a href="/reviews/choice-home-warranty">Choice</a></td><td>Total</td><td>About $55-$58</td><td>About $100</td><td>$3,000</td></tr>
<tr><td><a href="/reviews/american-home-shield">American Home Shield</a></td><td>ShieldSilver (systems only), ShieldGold, ShieldPlatinum</td><td>About $30-$40 (Silver), $50-$60 (Gold), $80-$90 (Platinum)</td><td>$100 or $125</td><td>$5,000 per system</td></tr>
<tr><td><a href="/reviews/first-american">First American</a></td><td>Essential or Premium (AC add-on on Starter)</td><td>About $37-$142 by plan and state</td><td>$75, $100 or $125</td><td>No dollar limit (conventional)</td></tr>
<tr><td><a href="/reviews/select-home-warranty">Select</a></td><td>Gold Care or Platinum Care</td><td>About $36-$64 before promotions</td><td>About $75-$100 (sources vary)</td><td>About $2,000-$3,000</td></tr>
<tr><td><a href="/reviews/home-warranty-of-america">Home Warranty of America</a></td><td>Premier Plus</td><td>About $61 (sample quote)</td><td>About $75-$125</td><td>Up to $5,000 per item</td></tr>
<tr><td><a href="/reviews/home-service-club">The Home Service Club</a></td><td>Standard or Comprehensive</td><td>About $54-$67</td><td>About $65-$125</td><td>About $2,000-$2,500</td></tr>
<tr><td><a href="/reviews/2-10-home-buyers-warranty">2-10</a></td><td>Systems or combination plans</td><td>Quoted by address</td><td>Varies</td><td>$5,000 per system</td></tr>
</tbody>
</table>
<p><em>Prices are approximate, from 2025-2026 company listings and third-party quotes; your price depends on your address, home size and service fee. See our <a href="/articles/how-much-does-a-home-warranty-cost">cost guide</a> for details.</em></p>
<p>If HVAC is your main concern, AHS ShieldSilver is the cheapest way to get a $5,000 HVAC limit from a national company, because it covers systems without appliances. If you also want appliances covered, compare Choice Total and AHS ShieldGold: Choice is usually cheaper and has a higher appliance limit ($3,000 vs. $2,000), while AHS has the higher HVAC limit ($5,000 vs. $3,000).</p>`,
  },
  {
    heading: "What HVAC coverage includes - and what it excludes",
    body: `<p>"HVAC" in a home warranty usually means three covered items: the heating system, the cooling system and the ductwork. Here's how specific components are typically treated.</p>
<table>
<thead><tr><th>Component</th><th>Usually covered?</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Central AC (split or package), up to 5 tons</td><td>Yes, on plans that include AC</td><td>The standard covered item; larger commercial-size units are excluded</td></tr>
<tr><td>Gas, electric or oil furnace</td><td>Yes</td><td>Oil tanks and fuel lines are often excluded</td></tr>
<tr><td>Heat pump (ducted)</td><td>Yes</td><td>See our <a href="/articles/best-home-warranty-for-heat-pumps">heat pump guide</a></td></tr>
<tr><td>Ductless mini-split</td><td>Varies</td><td>AHS covers them; some 2-10 and First American contracts exclude them</td></tr>
<tr><td>Boiler (hot water or steam)</td><td>Often, with a lower cap</td><td>Hydronic systems are commonly capped around $1,500</td></tr>
<tr><td>Geothermal</td><td>Sometimes, with a lower cap</td><td>Underground loops and piping are excluded</td></tr>
<tr><td>Ductwork</td><td>Usually</td><td>Covered from unit to register; registers, grills, insulation and collapsed or improperly sized ducts often excluded</td></tr>
<tr><td>Thermostat</td><td>Often</td><td>Mechanical and electrical failures yes; smart features and app connectivity no</td></tr>
<tr><td>Refrigerant</td><td>Often limited</td><td>$10/lb at several companies; unlimited only on top tiers or as add-ons</td></tr>
<tr><td>Humidifiers, dehumidifiers, air cleaners, filters</td><td>Usually no</td><td>Sometimes listed as an optional item</td></tr>
<tr><td>Window, wall-sleeve and portable AC units</td><td>Usually no</td><td>AHS covers some wall units</td></tr>
<tr><td>Condensate drain lines</td><td>Often no</td><td>A common cause of water damage that isn't covered</td></tr>
<tr><td>Crane fees for rooftop units</td><td>Rarely</td><td>First American's Advantage allowance is an exception</td></tr>
</tbody>
</table>
<p>Two exclusions catch the most people. <strong>Mismatched systems</strong> - an indoor coil and outdoor unit that don't match, often from an earlier partial replacement - are excluded or limited in many contracts when the mismatch existed before coverage began. And <strong>damage from water</strong>, including a clogged condensate line that floods a ceiling, is a homeowners insurance question, not a warranty one; see <a href="/articles/home-warranty-vs-homeowners-insurance">home warranty vs. homeowners insurance</a>.</p>`,
  },
  {
    heading: "Does a home warranty pay for a new R-454B or SEER2 system?",
    body: `<p>Usually yes, up to your plan's HVAC limit, at companies that cover efficiency and refrigerant upgrades (such as American Home Shield); plans that exclude code and mandated upgrades (such as Choice and Select) may leave matching parts to you. Almost every 2026 AC or heat pump replacement involves both a new refrigerant and a higher efficiency standard.</p>
<p><strong>The rules changed.</strong> Since January 2023, new central AC systems must meet DOE minimums of 13.4 SEER2 in the North and 14.3 SEER2 (for most residential sizes) in the Southeast and Southwest. And under the EPA's refrigerant transition, new residential AC and heat pump systems have moved from R-410A to lower-impact refrigerants such as R-454B and R-32. A failed R-410A condenser often can't simply be swapped for an identical unit; the matching indoor coil, line set or both may need to change too.</p>
<p><strong>How companies handle it:</strong></p>
<ul>
<li><strong>American Home Shield</strong> says its plans pay for the parts needed to meet current efficiency and refrigerant standards when it replaces a covered HVAC unit - within the $5,000 limit. It replaces with a similar model, and notes new R-454B and R-32 equipment must be designed for those refrigerants.</li>
<li><strong>2-10</strong> describes SEER matching and refrigerant retrofits in its materials. Those flyers predate the 2025 refrigerant switch, so confirm how current agreements apply them.</li>
<li><strong>First American</strong> covers the replacement with no dollar limit on conventional HVAC; its Advantage allowance helps with code-related extras, and some materials mention efficiency-standard requirements.</li>
<li><strong>Choice and Select</strong> exclude code and government-mandated upgrades on homeowner plans, so matching components required by a new standard may fall to you, on top of any amount above the limit.</li>
</ul>
<p>Before buying, search the sample agreement for "SEER," "efficiency," "refrigerant," "mismatch" and "code." Those clauses decide how much a replacement costs you.</p>`,
  },
  {
    heading: "What an HVAC claim really costs you: three examples",
    body: `<p>Each example assumes a covered failure and a $100 service fee.</p>
<h3>1. Failed capacitor on a 6-year-old AC: $300 repair</h3>
<p>Every plan with AC coverage pays it. You pay the $100 fee. Without a warranty you'd pay $300 - this is the kind of claim where a warranty's value is small but steady.</p>
<h3>2. Compressor failure on a 9-year-old AC: $2,800 repair plus 6 lb of R-410A at $60/lb ($360)</h3>
<table>
<thead><tr><th>Plan</th><th>Plan pays</th><th>You pay</th></tr></thead>
<tbody>
<tr><td>Choice ($3,000; refrigerant excluded)</td><td>$2,800</td><td>$100 fee + $360 refrigerant = $460</td></tr>
<tr><td>AHS ShieldGold ($5,000; $10/lb)</td><td>$2,860</td><td>$100 fee + $300 refrigerant = $400</td></tr>
<tr><td>AHS ShieldPlatinum (unlimited refrigerant)</td><td>$3,160</td><td>$100 fee</td></tr>
<tr><td>First American Premium</td><td>$3,160</td><td>$100 fee</td></tr>
</tbody>
</table>
<h3>3. A 14-year-old AC needs replacing: $7,200 installed, including $600 of required matching and code work</h3>
<table>
<thead><tr><th>Plan</th><th>Plan pays (approx.)</th><th>You pay (approx.)</th></tr></thead>
<tbody>
<tr><td>Choice ($3,000; code excluded)</td><td>$3,000</td><td>$4,300</td></tr>
<tr><td>AHS ShieldGold ($5,000)</td><td>$5,000</td><td>$2,300</td></tr>
<tr><td>2-10 ($5,000)</td><td>$5,000</td><td>$2,300</td></tr>
<tr><td>First American Premium (no dollar limit; $1,000 Advantage)</td><td>About $7,200</td><td>$100</td></tr>
</tbody>
</table>
<p><em>Illustrations, not quotes. Actual payouts depend on your contract, your state and whether the company replaces the unit or offers cash; see our <a href="/articles/home-warranty-coverage-limits">coverage limits guide</a> for how cash offers are valued.</em></p>`,
  },
];
