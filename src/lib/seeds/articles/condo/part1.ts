import type { ArticleSection } from "@/lib/config";

// Part 1: quick answer, who is responsible for what in a condo, master policy
// types, HO-6 vs home warranty, and the market numbers. Sources: Florida
// Statutes 718.111(5) and (11); California Civil Code 4775 (Davis-Stirling)
// and AB 968; UCIOA 3-107 and 3-115 as enacted (NC, VT, WV) and Alexander v.
// Burkey (N.C. Ct. App. 2023); Washington and Maryland insurance regulators;
// Fannie Mae Selling Guide B7-3-03 (2026); Insurance Information Institute;
// Foundation for Community Association Research 2025 Statistical Review (Apr
// 2026); Census Bureau ACS 2024 (Sept 2025). Researched December 2026.
export const part1: ArticleSection[] = [
  {
    heading: "Do you need a home warranty for a condo?",
    body: `<div class="qa"><strong>Quick answer</strong>Not always, but it can make sense. Your HOA usually maintains the building, roof and shared systems, and your HO-6 insurance covers sudden damage, but neither pays when your own unit's AC, water heater or appliances wear out. That's what a home warranty covers. Most major companies sell condo plans, and realty price lists often put condos below single-family homes: Choice lists $420 a year for its base condo plan, and Old Republic's brochures price condos $35-$55 a year below houses. Expect a $75-$125 service fee per repair. Warranties cover only equipment inside your unit that serves only your unit - not shared boilers, chillers, plumbing stacks or common areas - and American Home Shield's roof leak option excludes condos.</div>
<p>About 78 million Americans live in community associations, according to the Foundation for Community Association Research, and condominiums make up 35-40% of the roughly 373,000 associations in the US. Condo owners often assume their HOA fees cover repairs. Some do - but usually only for the building and the shared parts of it. The furnace in your closet, the condenser serving your unit and your kitchen appliances are typically yours.</p>
<p>This guide explains where the HOA's responsibility ends and yours starts, what a home warranty covers in a condo and what it doesn't, what condo plans cost from each company, what repairs cost in 2026, and when a warranty is - and isn't - worth it.</p>`,
  },
  {
    heading: "What does the HOA cover in a condo?",
    body: `<p>Your condo's declaration (the CC&Rs) decides who maintains what. State law sets a default the declaration can change. In general:</p>
<table>
<thead><tr><th>Part of the building</th><th>Usually maintained by</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Roof, exterior walls, structure, foundation</td><td>Association</td><td>Common elements</td></tr>
<tr><td>Hallways, lobby, elevators, pool, gym, grounds</td><td>Association</td><td>Common elements</td></tr>
<tr><td>Central boiler, chiller or building-wide water heater</td><td>Association</td><td>Shared systems serving several units</td></tr>
<tr><td>Plumbing stacks and pipes inside common walls</td><td>Usually the association</td><td>Pipes you can't reach from inside your unit are often treated as HOA property</td></tr>
<tr><td>Balconies, patios, a condenser or water heater serving only your unit</td><td>Depends on the declaration and state</td><td>Often "limited common elements" - the cost may be charged to you</td></tr>
<tr><td>Appliances, water heater, fixtures, cabinets and finishes inside the unit</td><td>Unit owner</td><td>Florida's statute names these as the owner's to insure</td></tr>
<tr><td>Furnace, air handler or AC serving only your unit</td><td>Usually the unit owner</td><td>Check your declaration</td></tr>
</tbody>
</table>
<p><em>Sources: Florida Statutes 718.111; California Civil Code 4775; UCIOA sections 3-107 and 3-115 as enacted in North Carolina, Vermont and West Virginia. Your declaration controls.</em></p>
<p>A few examples of how the defaults differ:</p>
<ul>
<li><strong>Florida.</strong> Section 718.111(11) leaves floor, wall and ceiling coverings, electrical fixtures, appliances, water heaters, water filters, built-in cabinets and countertops, and window treatments to the unit owner to insure. The association has a legal right to enter units to repair common elements.</li>
<li><strong>California.</strong> Under Civil Code 4775, the association repairs and maintains common areas unless the declaration says otherwise. Since 2017, owners maintain exclusive-use common areas like balconies and patios, while the association repairs and replaces them.</li>
<li><strong>States following the uniform act (UCIOA).</strong> The association maintains common elements, and costs for limited common elements can be assessed to the units they serve. Courts don't always agree on the default: a 2023 North Carolina appeals decision held that, absent other terms, the association maintains a limited common element and the cost is shared by all units.</li>
</ul>
<p>The practical takeaway: read the maintenance section of your declaration before you buy a warranty, especially for the water heater, the AC condenser (which may sit on the roof) and any pipes in the walls.</p>`,
  },
  {
    heading: "HOA master policy, HO-6 insurance and a home warranty: who pays for what",
    body: `<p>A condo owner can have three layers of protection, and they cover different things:</p>
<table>
<thead><tr><th></th><th>HOA master policy</th><th>HO-6 (condo) insurance</th><th>Home warranty</th></tr></thead>
<tbody>
<tr><td>Who buys it</td><td>The association (funded by your HOA fees)</td><td>You</td><td>You</td></tr>
<tr><td>Covers</td><td>The building and common elements; sometimes original fixtures</td><td>Your belongings, the parts of the unit you must insure, liability, loss of use, loss assessments</td><td>Repair or replacement of systems and appliances that break from normal wear</td></tr>
<tr><td>Your AC or water heater wears out</td><td>No</td><td>No - wear and tear is excluded</td><td>Yes, up to the plan's limit</td></tr>
<tr><td>A pipe bursts and floods your unit</td><td>The structure, depending on the policy type</td><td>Your finishes and belongings, depending on the policy type</td><td>Possibly the pipe repair; not the water damage</td></tr>
<tr><td>Typical cost</td><td>Included in HOA fees (median fee: $135 a month)</td><td>About $500-$750 a year; Florida much higher</td><td>About $35-$70 a month, plus service fees</td></tr>
</tbody>
</table>
<p><em>Sources: Insurance Information Institute; Washington and Maryland insurance regulators; Census Bureau (2024 ACS, published September 2025); NerdWallet, ValuePenguin, HomeGuide, Insure.com and Insurance.com condo insurance surveys (2025-2026).</em></p>
<h3>Master policy types</h3>
<ul>
<li><strong>Bare walls:</strong> covers the structure up to the unit's perimeter walls, floor and ceiling. You insure the drywall, flooring, cabinets and fixtures.</li>
<li><strong>Single entity (sometimes called "walls-in"):</strong> also covers the original fixtures and finishes.</li>
<li><strong>All-in:</strong> also covers improvements owners have made.</li>
</ul>
<p>None of these covers equipment breaking down from age. That gap - the AC that stops cooling, the water heater that stops heating - is the one a home warranty fills. Fannie Mae requires borrowers to carry HO-6 coverage when the master policy doesn't cover the unit's interior, but no lender requires a home warranty.</p>
<h3>Loss assessment coverage</h3>
<p>If the association has a big uninsured loss or a high master-policy deductible, it can charge every owner a special assessment. HO-6 policies typically include a small amount of loss assessment coverage (often $1,000-$2,000), which you can raise with an endorsement. A home warranty never covers assessments. For more on the insurance side, see <a href="/articles/home-warranty-vs-homeowners-insurance">home warranty vs homeowners insurance</a>.</p>`,
  },
  {
    heading: "Condos in 2026: the key numbers",
    body: `<table>
<thead><tr><th>Measure</th><th>Figure</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Community associations in the US</td><td>About 373,000 (end of 2025)</td><td>Foundation for Community Association Research (2026)</td></tr>
<tr><td>Residents</td><td>78.1 million, about 1 in 4 Americans</td><td>Same</td></tr>
<tr><td>Share of associations that are condominiums</td><td>35-40%</td><td>Same</td></tr>
<tr><td>Homeowners paying condo or HOA fees</td><td>21.6 million, about 25% of owner households</td><td>Census Bureau, 2024 ACS</td></tr>
<tr><td>Median condo/HOA fee</td><td>$135 a month ($184 without a mortgage)</td><td>Same</td></tr>
<tr><td>Highest state medians</td><td>New York $739, DC $505, Hawaii $470</td><td>Same</td></tr>
<tr><td>Average HO-6 premium</td><td>About $490-$750 a year (surveys differ)</td><td>NerdWallet, ValuePenguin, HomeGuide, Insure.com (2025-2026)</td></tr>
</tbody>
</table>
<p>In Florida, condo budgets have been squeezed since the 2021 Surfside collapse. SB 4-D (2022) required milestone inspections and structural integrity reserve studies, and a 2025 law (HB 913) narrowed and extended those rules. Some owners have faced large special assessments. A home warranty does nothing for these costs, but it can keep a surprise appliance or AC bill from landing in the same year.</p>`,
  },
];
