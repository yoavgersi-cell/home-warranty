import type { ArticleSection } from "@/lib/config";

// Part 2: what to do if something breaks now, protection during the wait
// (equipment breakdown endorsements, manufacturer and credit card extended
// warranties), state law, how to time a switch, red flags, FAQ (question H2s
// feed FAQPage schema), bottom line and sources. Sources: NerdWallet and
// Policygenius on equipment breakdown coverage; Visa Signature extended
// warranty terms; Cal. Ins. Code 12740/12762/12764 and CDI consumer page; Fla.
// Stat. 634.312; Texas Occupations Code ch. 1304 and 16 TAC ch. 77 (TDLR);
// BBB complaint records. Researched December 2026.
export const part2: ArticleSection[] = [
  {
    heading: "Something just broke - can a home warranty help?",
    body: `<p>Not for that failure. A plan bought after something breaks won't cover it: the failure happens before coverage begins, and it would be a known pre-existing condition afterward. Trying to hide it usually backfires, because technicians can often tell how long a problem has existed, and a denied claim still costs you the service fee.</p>
<p>Here's what to do instead:</p>
<table>
<thead><tr><th>Situation</th><th>Best option</th></tr></thead>
<tbody>
<tr><td>The item is under 1-10 years old</td><td>Check the manufacturer's warranty - parts are often covered for 5-10 years on HVAC equipment if registered, and 1 year on most appliances</td></tr>
<tr><td>You bought it with a credit card</td><td>Check your card's extended warranty benefit, which can add up to a year to an eligible manufacturer warranty</td></tr>
<tr><td>The failure was sudden and caused damage (fire, burst pipe, storm)</td><td>Call your homeowners insurance; some damage is an insurance claim, not a warranty one</td></tr>
<tr><td>You just bought the house and the seller didn't disclose a known defect</td><td>Talk to your agent about disclosure obligations; a warranty won't cover a known pre-existing problem</td></tr>
<tr><td>Nothing applies</td><td>Pay for the repair, get two quotes, then buy a warranty for future breakdowns if it makes sense</td></tr>
</tbody>
</table>
<p>Once the repair is done and the system works, a home warranty can still protect it from the next failure - as long as the new problem isn't the same unresolved one.</p>`,
  },
  {
    heading: "How to protect your home during the 30-day wait",
    body: `<p>The waiting period is a gap, but a few inexpensive options can cover part of it.</p>
<table>
<thead><tr><th>Option</th><th>Typical cost</th><th>What it covers</th><th>Catch</th></tr></thead>
<tbody>
<tr><td>Equipment breakdown endorsement on homeowners insurance</td><td>About $25-$50 a year</td><td>Sudden mechanical or electrical breakdown of systems and appliances, often up to about $50,000</td><td>Typically a deductible around $500, and wear and tear is excluded - closer to insurance than a warranty</td></tr>
<tr><td>Manufacturer warranty</td><td>Included</td><td>Defective parts, sometimes labor in year one</td><td>Often requires registration; rarely covers labor after year one</td></tr>
<tr><td>Credit card extended warranty</td><td>Included with eligible cards</td><td>Extends an eligible manufacturer warranty, often by up to a year (for example, Visa Signature on warranties of 3 years or less)</td><td>Not every card or issuer offers it; claims need receipts</td></tr>
<tr><td>Emergency repair fund</td><td>Your savings</td><td>Anything</td><td>Needs discipline; a $300-$500 cushion covers most single repairs</td></tr>
</tbody>
</table>
<p><em>Sources: NerdWallet and Policygenius on equipment breakdown coverage; Visa Signature extended warranty terms. Coverage varies by insurer and card.</em></p>
<p>An equipment breakdown endorsement is worth a look even after your warranty starts: it's cheap, and it covers sudden breakdowns that some warranty plans exclude or cap. Our <a href="/articles/home-warranty-vs-homeowners-insurance">home warranty vs. homeowners insurance</a> guide explains how the two fit together.</p>`,
  },
  {
    heading: "Do state laws regulate home warranty waiting periods?",
    body: `<p>We found no state statute that sets, caps or bans home warranty waiting periods; the wait is a contract term. What state laws do regulate is disclosure and timing around it:</p>
<ul>
<li><strong>California</strong> (Insurance Code section 12740 and following): the contract must state its coverage period, and the term runs a year from the contract's effective date; initial-term cancellation by the company is restricted.</li>
<li><strong>Florida</strong> (section 634.312): contracts must disclose exclusions and limitations in bold type and allow assignment after a sale.</li>
<li><strong>Texas</strong> (Occupations Code chapter 1304, administered by TDLR): residential service companies are licensed and contracts must state that service normally begins within 48 hours of a request; we found no waiting-period rule.</li>
</ul>
<p>Because the waiting period is set by contract, it's the start-date clause in the sample agreement - not the sales page - that tells you when coverage begins. Our <a href="/articles/home-warranty-by-state">state-by-state guide</a> lists each state's regulator.</p>`,
  },
  {
    heading: "How to switch home warranty companies without a coverage gap",
    body: `<ol>
<li><strong>Find your current plan's end date</strong> and whether it renews automatically.</li>
<li><strong>Ask the new company, in writing, whether it waives or shortens the waiting period with proof of continuous coverage</strong> - and what proof it accepts (usually the old contract and a statement showing the coverage dates).</li>
<li><strong>If it waives the wait,</strong> start the new plan on the day after the old one ends, and send the proof before that date.</li>
<li><strong>If it doesn't,</strong> buy the new plan about 30 days before the old one ends, or choose a later start date where the company allows it, so the waiting period runs while you're still covered.</li>
<li><strong>Only then cancel the old plan</strong> - or let it expire. Cancelling first creates the lapse that voids most waivers.</li>
<li><strong>Keep the old company's paperwork</strong> for any claim on a failure that started before the switch.</li>
</ol>
<p>Expect a short overlap to cost you one month of double premium at most. That's usually cheaper than a single uncovered repair.</p>`,
  },
  {
    heading: "Red flags: when \"no waiting period\" isn't what it seems",
    body: `<ul>
<li><strong>The promise is verbal only.</strong> If the contract says 30 days, the contract wins. Ask for the start date in writing before paying.</li>
<li><strong>It's tied to an immediate claim.</strong> A seller who suggests buying now to cover something already broken is setting you up for a denial.</li>
<li><strong>It comes from an unsolicited mailer.</strong> "Final notice" letters about warranties you never bought are marketing, not renewals; see our <a href="/articles/home-warranty-scam-letters">guide to home warranty scam letters</a>.</li>
<li><strong>The company isn't licensed in your state.</strong> Check the regulator before buying.</li>
</ul>`,
  },
  {
    heading: "How long is the waiting period for a home warranty?",
    body: `<p>Usually 30 days for a new plan bought directly. A few contracts say 31 days, one company has been reported at 10 days, and some plans have longer waits for specific items - HomeServe, for example, lists up to 90 days for water heater replacement. Real estate plans bought at closing generally have no waiting period.</p>`,
  },
  {
    heading: "Does American Home Shield have a waiting period?",
    body: `<p>Yes. AHS consumer plans have a 30-day waiting period. Real estate plans bought through a home sale start at closing, and renewals continue without a new wait.</p>`,
  },
  {
    heading: "Does Choice Home Warranty have a waiting period?",
    body: `<p>Yes. Choice says coverage begins 30 days after enrollment and receipt of the contract fee; a realtor brochure lists 31 days. Real estate plans start at closing. Reviewers report Choice may waive the wait with proof of prior coverage and no lapse - ask for that in writing before you buy. <a href="/reviews/choice-home-warranty">Read our Choice review.</a></p>`,
  },
  {
    heading: "Can I file a claim during the waiting period?",
    body: `<p>You can report a problem, but a failure that happens during the waiting period isn't covered, and the same failure will usually be treated as pre-existing afterward. Some companies still charge the service fee for a visit that ends in a denial.</p>`,
  },
  {
    heading: "Do I pay for the home warranty during the waiting period?",
    body: `<p>Usually yes. At most companies the waiting period starts when the first payment is received, so you pay for the first month before coverage begins. Most companies refund in full if you cancel within the first 30 days, sometimes minus a small fee.</p>`,
  },
  {
    heading: "Does a home warranty bought at closing have a waiting period?",
    body: `<p>Generally no. Real estate plans ordered as part of a home sale start on the closing date at AHS, Home Warranty of America, 2-10 and most other companies. That's one of the main advantages of buying a plan through the transaction rather than after you move in.</p>`,
  },
  {
    heading: "The bottom line",
    body: `<p>There's no such thing as an ordinary new home warranty that covers a breakdown today: the industry standard is a 30-day wait, and it exists to stop plans being bought after something has already failed. You can avoid the wait by buying a real estate plan at closing, renewing without a gap, taking over a transferred plan or switching with proof of continuous coverage at companies that allow it. In the meantime, check manufacturer and credit card warranties, consider a low-cost equipment breakdown endorsement, and keep a small repair fund. Then choose a plan on its coverage and limits - not on a "no waiting period" promise.</p>
<p><strong>Related guides:</strong> <a href="/articles/what-does-a-home-warranty-cover">what a home warranty covers</a>, <a href="/articles/home-warranty-coverage-limits">coverage limits compared</a>, <a href="/articles/how-much-does-a-home-warranty-cost">home warranty costs</a>, <a href="/articles/home-warranty-for-home-buyers-and-sellers">home warranties for buyers and sellers</a> and <a href="/articles/is-a-home-warranty-worth-it">whether a home warranty is worth it</a>.</p>`,
  },
  {
    heading: "Sources and methodology",
    body: `<p>We compared the waiting-period terms of the companies we track and other national providers using company FAQs, brochures and sample agreements, cross-checked against 2025-2026 independent reviews. Where a company's own documents disagree (for example, 30 vs. 31 days at Choice and Home Warranty of America) or reviewers report different terms (The Home Service Club), we show both. Terms vary by state and contract version.</p>
<p><strong>Company sources:</strong> American Home Shield waiting-period and real estate pages; Choice Home Warranty common questions and realtor brochure; Home Warranty of America 2022 direct-to-consumer contract and 2024 national brochure; 2-10 Home Buyers Warranty FAQ and 2025 sample agreement; Cinch, ServicePlus and Liberty Home Guard FAQs and blog; HomeServe plan materials.</p>
<p><strong>Independent reviews:</strong> money.com, NerdWallet (2026), CNN Underscored, House Method, Bob Vila, This Old House and ConsumerAffairs.</p>
<p><strong>Law and other sources:</strong> California Insurance Code sections 12740, 12762 and 12764 and the Department of Insurance home protection page; Florida Statutes section 634.312 and Department of Financial Services home warranty overview; Texas Occupations Code chapter 1304 and TDLR rules (16 TAC chapter 77); NerdWallet and Policygenius on equipment breakdown coverage; Visa Signature extended warranty terms; Better Business Bureau complaint records.</p>
<p>This guide is general information, not legal or insurance advice. We may earn a commission from some links on this site, which never changes the facts we report. See our <a href="/editorial-policy">editorial policy</a>.</p>`,
  },
];
