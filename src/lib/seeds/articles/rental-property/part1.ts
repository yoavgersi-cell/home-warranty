import type { ArticleSection } from "@/lib/config";

// Part 1: quick answer, rental market numbers, how a home warranty works on a
// rental and what it won't cover. Sources: company FAQs and contracts (AHS,
// Choice user agreement, First American FAQ and 2025 brochure, Cinch partner
// FAQ, Old Republic blog, Liberty Home Guard); NerdWallet, US News, This Old
// House and Forbes Advisor rental-property guides (2026); Census Rental Housing
// Finance Survey (2021, 2024) via CRS, Chandan Economics and CRE Daily; HUD
// PD&R; BatchData; Urban Institute; Zillow ZORI (Oct 2026). Researched Dec 2026.
export const part1: ArticleSection[] = [
  {
    heading: "Can you get a home warranty for a rental property?",
    body: `<div class="qa"><strong>Quick answer</strong>Yes. Most major home warranty companies, including American Home Shield, Choice, First American, Select, Home Warranty of America and Old Republic, cover rental homes owned by an individual landlord. Expect roughly $45-$90 a month per home plus a $65-$125 service fee per visit. The plan has to be in the owner's name, and you'll usually need one plan per property; duplexes to fourplexes are priced per unit. Damage caused by tenants, shared systems in multi-unit buildings, commercial use and, at most companies, short-term rentals are excluded. A warranty doesn't replace landlord insurance, and it doesn't change how fast state law says you must make repairs. The premium is generally a deductible rental expense.</div>
<p>For a landlord, a broken water heater isn't just a repair bill. It's a tenant without hot water, a legal clock that starts ticking, and a contractor you have to find, often from far away. That's the problem home warranty companies pitch to landlords: one phone number, a fixed service fee, and someone else's network of technicians.</p>
<p>Whether that pitch holds up depends on the property. Landlords on forums like BiggerPockets are mostly skeptical: they report slow repairs, contract loopholes and below-average technicians, and many prefer to put the same $50-$70 a month into a repair reserve. A minority, often out-of-state owners or owners of homes with older systems, find a warranty worth it.</p>
<p>This guide gives you the facts to decide. It covers which companies insure rentals and on what terms, what multi-unit plans cost, what they exclude, how fast landlords must fix things under state law, how a warranty compares with landlord insurance, and how the IRS treats the premium.</p>`,
  },
  {
    heading: "Rental property in 2026: the numbers that matter",
    body: `<table>
<thead><tr><th>Measure</th><th>Figure</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Single-family rental homes in the US</td><td>About 14.6-15.7 million (estimates vary)</td><td>CRE Daily (2025); BatchData</td></tr>
<tr><td>Share of single-family rentals owned by landlords with 1-5 properties</td><td>About 90%</td><td>BatchData</td></tr>
<tr><td>Share owned by large institutions</td><td>About 3.8%</td><td>Urban Institute</td></tr>
<tr><td>Rental properties owned by individuals</td><td>About 59% (down from 70% in 2021, largely a shift to LLCs)</td><td>Census Rental Housing Finance Survey 2024, via Chandan Economics</td></tr>
<tr><td>Taxpayers reporting rental income</td><td>About 10.6 million (2015)</td><td>HUD PD&amp;R</td></tr>
<tr><td>Median maintenance cost, single-unit rental</td><td>About $1,800 a year (2023), roughly 8% of rent</td><td>Landlord Studio analysis of Census RHFS</td></tr>
<tr><td>Typical single-family rent</td><td>$2,243 a month (+3.2% year over year, Oct 2026)</td><td>Zillow Observed Rent Index</td></tr>
</tbody>
</table>
<p>The picture is clear: rental homes are mostly owned by small landlords, who don't have a maintenance crew on staff. That's the audience home warranties target, and also the audience most likely to feel a $1,500 water heater or a $5,000 AC repair.</p>`,
  },
  {
    heading: "How does a home warranty work on a rental property?",
    body: `<p>A home warranty on a rental works much like one on your own home, with a few landlord-specific rules:</p>
<ul>
<li><strong>The owner buys the plan.</strong> American Home Shield's FAQ says you must own the rental property to buy a plan, and it sells a separate plan for each property. A property manager can't buy one in their own name for a client's home.</li>
<li><strong>One plan per home, priced per unit for multi-units.</strong> Duplexes, triplexes and fourplexes are usually covered unit by unit. Buildings with five or more units are generally limited to items inside the covered unit.</li>
<li><strong>Someone has to file the claim.</strong> Many companies let the owner add a tenant or property manager as an authorized contact. Choice's user agreement, for example, says the owner "or an agent, including a tenant" must notify the company of a breakdown. Cinch's partner FAQ says the homeowner requests service. Check this before you buy, because it decides whether a tenant can get a repair started at 9 p.m. without reaching you.</li>
<li><strong>Someone pays the service fee.</strong> Each visit costs a fee of about $65-$125, sometimes per trade. The contract charges it to whoever holds the plan; whether you pass it on to the tenant is a lease question (see below).</li>
<li><strong>Waiting periods still apply.</strong> Most plans have a 30-day wait before coverage starts, unless bought through a home sale. Buy before a tenant moves in, not after something breaks.</li>
</ul>
<p>The technician is assigned by the warranty company, not chosen by you. Some landlords see that as a feature (no vetting) and others as the main drawback (no control over quality or speed). Our <a href="/articles/how-to-file-a-home-warranty-claim">claims guide</a> explains the process in detail.</p>`,
  },
  {
    heading: "What doesn't a home warranty cover on a rental?",
    body: `<p>Rental properties run into the standard home warranty exclusions more often than owner-occupied homes. These are the ones that matter most to landlords:</p>
<ul>
<li><strong>Tenant-caused damage.</strong> Contracts exclude failures caused by misuse or abuse. AHS's agreement, for example, excludes malfunctions from "misuse, abuse, or mistreatment" by people, pests or pets. A tenant who breaks a dishwasher door or flushes something into the sewer line isn't covered; that's a security deposit or tenant-damage question.</li>
<li><strong>Shared systems in multi-unit buildings.</strong> Choice's agreement doesn't cover duplex, triplex or fourplex units unless each unit has its own contract, and for buildings with five or more units it covers only items inside the unit. First American excludes common systems outside individual units, apart from some pool coverage. Old Republic covers shared systems only if every unit is on an Old Republic plan.</li>
<li><strong>Commercial and business use.</strong> Choice excludes commercial property, homes used as a business and commercial-grade equipment. First American covers "owned or rented residential property," not commercial property.</li>
<li><strong>Short-term rentals.</strong> Most companies don't cover Airbnb or similar short-term rentals. NerdWallet reports Old Republic was the only company it considered that does.</li>
<li><strong>Code upgrades, permits and access.</strong> When an old system must be brought up to code to be repaired, the upgrade cost is usually excluded or capped.</li>
<li><strong>Pre-existing problems and poor maintenance.</strong> If the furnace hasn't been serviced in years, a claim can be denied. Keep maintenance records, especially between tenants.</li>
<li><strong>The damage the failure causes.</strong> A home warranty fixes the leaking water heater, not the ruined flooring. That's a landlord insurance claim.</li>
</ul>
<p>See our guide to <a href="/articles/home-warranty-claim-denied">why home warranty claims get denied</a> for how these exclusions play out in practice.</p>`,
  },
];
