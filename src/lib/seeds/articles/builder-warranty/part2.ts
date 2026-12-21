import type { ArticleSection } from "@/lib/config";

// Part 2: state new-home warranty laws, FHA/VA/USDA rules, manufacturer
// warranties in a new home, the year-by-year coverage gap and 2025-2026 repair
// costs. Sources: NJ DCA homeowners booklet and N.J.A.C. 5:25; Cal. Civ. Code
// 895-945.5 (SB 800) summaries; Minn. Stat. 327A; Va. Code 55.1-357; Md. Real
// Prop. 10-203/10-204; La. R.S. 9:3144; Miss. Code 83-58-5; Ind. Code
// 32-27-2-8; Conn. Gen. Stat. 47-116 to 47-121; Tex. Prop. Code ch. 27 and
// Texas Sunset Commission; HUD final rule (Dec 2018), ML 2019-05, ML 2020-36;
// VA Form 26-1859; USDA RD new-construction guide; Carrier, Trane, Lennox,
// Rheem, A.O. Smith, Samsung, GAF, Owens Corning and LiftMaster warranty pages;
// HomeAdvisor, Angi, HomeGuide and Fixr cost guides. Researched December 2026.
export const part2: ArticleSection[] = [
  {
    heading: "Do state laws give new home buyers a warranty?",
    body: `<p>In most states, your protection comes from the builder's written warranty plus "implied warranties" that courts recognize - that the home is habitable and built in a workmanlike way. A handful of states go further and set warranty periods in law. Here are the ones buyers ask about most:</p>
<table>
<thead><tr><th>State</th><th>Law</th><th>Coverage periods</th><th>Worth knowing</th></tr></thead>
<tbody>
<tr><td>New Jersey</td><td>New Home Warranty and Builders' Registration Act</td><td>1 year workmanship, materials and fixtures; 2 years mechanical and electrical systems; 10 years major structural defects</td><td>Builders must register and enroll homes in the state plan or an approved private plan</td></tr>
<tr><td>California</td><td>Right to Repair Act (SB 800), Civil Code 895-945.5</td><td>Building standards with an outer limit of 10 years after substantial completion; shorter periods for some items (e.g., 5 years for paint and stains)</td><td>Mandatory pre-lawsuit process: builder acknowledges in 14 days, may offer repairs within 30 days of inspecting, and should finish within 120 days</td></tr>
<tr><td>Minnesota</td><td>Statutes chapter 327A</td><td>1 year workmanship and materials; 2 years plumbing, electrical, heating and cooling installation; 10 years major construction defects</td><td>Passes to later owners; sue within 2 years of discovering the problem</td></tr>
<tr><td>Indiana</td><td>Code 32-27-2-8 (optional)</td><td>2 years workmanship and materials; 4 years roof; 10 years major structural defects</td><td>The builder may choose to offer it; it's not mandatory</td></tr>
<tr><td>Louisiana</td><td>New Home Warranty Act, R.S. 9:3141 et seq.</td><td>1 year workmanship and materials; 2 years plumbing, electrical and HVAC; 5 years major structural defects</td><td>Written notice to the builder is required before you sue</td></tr>
<tr><td>Mississippi</td><td>New Home Warranty Act, Code 83-58-5</td><td>1 year workmanship and materials; 6 years major structural defects</td><td>Written notice required; damages are capped</td></tr>
<tr><td>Virginia</td><td>Code 55.1-357 (implied warranties)</td><td>1 year from transfer or possession; 5 years for foundation structural defects</td><td>Sue within 2 years of the breach; can be waived only by conspicuous contract language; condos excluded</td></tr>
<tr><td>Maryland</td><td>Real Property 10-203 and 10-204</td><td>1 year implied warranties; 2 years structural defects</td><td>Sue within 2 years of discovery or expiry, whichever comes first</td></tr>
<tr><td>Connecticut</td><td>General Statutes 47-116 to 47-121</td><td>1 year implied warranties</td><td>Covers the original buyer; can't be excluded in the contract or deed</td></tr>
<tr><td>Texas</td><td>Property Code chapter 27</td><td>No state warranty program since the Residential Construction Commission closed in 2009</td><td>Send written notice by certified mail at least 60 days before suing; the builder may inspect and offer repairs</td></tr>
</tbody>
</table>
<p><em>Sources: state statutes and official summaries listed below. Laws change and courts interpret them; check the current text or ask a local real estate attorney before relying on a deadline.</em></p>
<p>Two points cut across every state. First, a warranty period isn't the same as the deadline to sue - several states give you only two years after you discover a problem, even inside a 10-year period. Second, the notice steps in these laws are usually conditions of recovery. If you skip the written notice, you can lose a claim you would otherwise win.</p>`,
  },
  {
    heading: "Do FHA and VA loans require a builder warranty?",
    body: `<p>This is where a lot of online advice is out of date.</p>
<p><strong>FHA.</strong> FHA used to require a 10-year insured protection plan on some new homes bought with less than 10% down. HUD removed that requirement in a final rule published December 14, 2018, and dropped the language from its handbook in Mortgagee Letter 2019-05. Since Mortgagee Letter 2020-36, FHA requires the builder to sign a one-year Warranty of Completion of Construction (form HUD-92544) on all new construction, whatever the down payment, along with the builder's certification (HUD-92541).</p>
<p><strong>VA.</strong> VA generally expects new construction to come with either a one-year VA builder's warranty (VA Form 26-1859) or an acceptable 10-year insured protection plan. VA is clear that it guarantees your loan, not the condition of your home, and it points buyers to the builder for defects.</p>
<p><strong>USDA.</strong> USDA Rural Development limits a new home to a 90% loan-to-value ratio if the required construction inspections, certifications and warranty documents aren't provided.</p>
<p>Lender rules change often, so ask your loan officer which warranty documents your loan needs. In practice the loan requirement is a floor, not a ceiling: an insured 10-year structural warranty is worth asking for even if your loan doesn't require one.</p>`,
  },
  {
    heading: "What do manufacturer warranties cover in a new home?",
    body: `<p>Builders hand off appliances and equipment to their manufacturers. Those warranties are often longer than people expect for parts, and much shorter for labor - and labor is often most of the bill.</p>
<table>
<thead><tr><th>Item</th><th>Typical manufacturer warranty</th><th>The catch</th></tr></thead>
<tbody>
<tr><td>Air conditioner, heat pump, furnace</td><td>Carrier: 10-year parts if registered within 90 days (else 5 years). Trane and Lennox: longer parts coverage if registered within 60 days.</td><td>Labor generally isn't covered after year one unless you buy a labor plan or the dealer opted in (Carrier offers a 5-year parts/3-year labor option through participating dealers)</td></tr>
<tr><td>Tank water heater</td><td>Commonly 6 years on the tank and parts (Rheem Performance, many A.O. Smith models)</td><td>Labor usually only in the first year</td></tr>
<tr><td>Tankless water heater</td><td>A.O. Smith: 15 years heat exchanger, 5 years parts, 1 year labor</td><td>Labor is the expensive part of a tankless repair</td></tr>
<tr><td>Refrigerator, dishwasher, range, washer, dryer</td><td>Usually 1 year parts and labor</td><td>Some compressors carry 10 years on the part (Samsung's 2026 builder sheet also lists 5 years of labor on its digital inverter compressor); other parts end at year one</td></tr>
<tr><td>Roof shingles</td><td>GAF and Owens Corning "lifetime" limited warranties with about 10 years of non-prorated coverage</td><td>After the non-prorated period, coverage is prorated and typically excludes labor; installation errors are the roofer's or builder's responsibility</td></tr>
<tr><td>Garage door opener</td><td>LiftMaster premium models: lifetime motor, several years on other parts, 1 year on accessories</td><td>The door, springs, rollers and hinges aren't covered</td></tr>
</tbody>
</table>
<p><em>Sources: manufacturer warranty pages and documents (Carrier, Trane, Lennox, Rheem, A.O. Smith, Samsung, GAF, Owens Corning, LiftMaster), accessed December 2026. Terms vary by model; check your own paperwork.</em></p>
<p>Two habits protect these warranties. Register every major appliance and the HVAC system within the deadline - it can be the difference between 5 and 10 years of parts coverage. And keep the installation dates, model and serial numbers together with your closing documents, because many claims start with "when was this installed?"</p>`,
  },
  {
    heading: "When does new home coverage run out?",
    body: `<p>Put the builder and manufacturer warranties on one timeline and the gaps become obvious:</p>
<table>
<thead><tr><th>Time after closing</th><th>Construction defects</th><th>Systems (pipes, wires, ducts)</th><th>Appliances and equipment</th><th>Who pays for labor on a breakdown</th></tr></thead>
<tbody>
<tr><td>0-12 months</td><td>Builder</td><td>Builder</td><td>Manufacturer (parts and labor)</td><td>Builder or manufacturer</td></tr>
<tr><td>Year 2</td><td>Structural only</td><td>Builder (defects)</td><td>Manufacturer (parts only, on longer-warranty parts)</td><td>Mostly you</td></tr>
<tr><td>Years 3-10</td><td>Structural only (insurer)</td><td>None for defects; breakdowns are yours</td><td>Parts on some HVAC, water heater and compressor components</td><td>You</td></tr>
<tr><td>After year 10</td><td>None</td><td>None</td><td>Little or none</td><td>You</td></tr>
</tbody>
</table>
<p>The first year is well covered. From year two, the gap is mostly <strong>labor and wear-and-tear breakdowns</strong>: a dishwasher pump at month 18, a refrigerator ice maker at month 26, an AC capacitor in the third summer. None of these are construction defects, so the builder won't pay, and the manufacturer pays only for the part, if anything.</p>
<p>That gap is what a home warranty is designed to fill. It's also why buying one on day one usually wastes money.</p>`,
  },
  {
    heading: "What do repairs cost once the warranties end?",
    body: `<p>These are the repairs new-home owners most often face in years two through five, at national 2025-2026 prices:</p>
<table>
<thead><tr><th>Repair</th><th>Typical cost</th><th>Source</th></tr></thead>
<tbody>
<tr><td>HVAC repair (average)</td><td>$350 average; most pay $130-$2,000</td><td>HomeAdvisor (2025)</td></tr>
<tr><td>AC capacitor</td><td>$100-$500</td><td>Angi (2025)</td></tr>
<tr><td>AC compressor</td><td>$750-$2,000 or more</td><td>Angi (2025)</td></tr>
<tr><td>Heat pump repair</td><td>$409 average; $161-$660 typical</td><td>HomeAdvisor (2025)</td></tr>
<tr><td>Furnace repair</td><td>$317 average; $132-$501 typical</td><td>HomeAdvisor (2025)</td></tr>
<tr><td>Water heater repair</td><td>$616 average</td><td>Angi (2026)</td></tr>
<tr><td>Water heater replacement (tank)</td><td>$881-$1,826; $1,346 average</td><td>Angi</td></tr>
<tr><td>Refrigerator repair</td><td>$125-$500 for common fixes</td><td>HomeGuide; This Old House</td></tr>
<tr><td>Dishwasher repair</td><td>$100-$300</td><td>Fixr (2025); HomeGuide</td></tr>
<tr><td>Garage door opener repair</td><td>$232 average; $124-$366 typical</td><td>HomeAdvisor</td></tr>
</tbody>
</table>
<p>A typical home warranty costs roughly $500-$800 a year plus a service fee of about $75-$125 per visit. In the early years of a new home, one or two of the repairs above in a year can make that worthwhile; in a quiet year, you'd have been better off putting the premium in savings. We look at that math in the next section.</p>`,
  },
];
