import type { ArticleSection } from "@/lib/config";

// Part 1: quick answer, method, the customer service scorecard, service-speed
// promises and company-by-company verdicts. Sources: Trustpilot profiles
// (fetched December 14, 2026); BBB profiles for Choice (Bedminster NJ), AHS
// (Memphis TN), Select (Mahwah NJ), HWA (Edison NJ), 2-10 (Aurora CO) and The
// Home Service Club (Las Vegas NV) as shown in December 2026; company sample
// contracts and FAQs (AHS, Select, First American, 2-10, Choice); Arizona AG
// (Feb 10, 2026), Georgia AG Assurance of Voluntary Compliance (June 2025),
// Georgia OCI orders (2024); This Old House, CNN Underscored, CNBC Select,
// money.com and Bob Vila reviews. Researched December 2026.
export const part1: ArticleSection[] = [
  {
    heading: "Which home warranty company has the best customer service?",
    body: `<div class="qa"><strong>Quick answer</strong>No home warranty company has clearly great customer service. Every large one has thousands of complaints, and the public scores disagree. On customer reviews, First American and Home Warranty of America lead with 4.0 out of 5 on Trustpilot, followed by Choice (3.9 across nearly 65,000 reviews), American Home Shield (3.5) and Select (3.0). On the Better Business Bureau, 2-10 Home Buyers Warranty stands out with an A+ rating, accreditation and about 800 complaints in three years, far fewer than AHS (about 18,000) or Choice (about 11,000). Those raw counts aren't adjusted for company size. Regulatory history matters too: Choice agreed to an $11.8 million consent judgment with Arizona's Attorney General in 2026, and Select signed an assurance with Georgia's in 2025, both without admitting wrongdoing. Pick on contract terms first, then use these signals to break ties.</div>
<p>"Best customer service" is the question every home warranty shopper asks. It's also the hardest one to answer honestly. Companies don't publish claim approval rates, average repair times or satisfaction scores. Review sites rank them on criteria they rarely disclose. And nearly every company in the industry has an online reputation that looks alarming when you first read it.</p>
<p>So instead of a ranking we can't back up, this guide puts the evidence side by side:</p>
<ul>
<li>customer review scores and BBB records for the seven companies we track</li>
<li>the service timelines each company promises in its own contract</li>
<li>regulatory actions from the last few years</li>
<li>what customers most often complain about</li>
</ul>
<p>Then it explains how to get better service from whichever company you choose, and exactly where to complain when that fails.</p>`,
  },
  {
    heading: "How we judged home warranty customer service",
    body: `<p>We used four kinds of evidence, because each one alone is misleading:</p>
<ol>
<li><strong>Customer review scores (Trustpilot).</strong> Large samples, but companies that invite every customer to review tend to score higher than those that don't. We captured each profile's score and review count on December 14, 2026.</li>
<li><strong>Better Business Bureau records.</strong> BBB letter grades measure how a company responds to complaints, not how many customers are happy. Complaint counts are rolling three-year totals and change daily. They also aren't adjusted for company size: a company with ten times the customers will have more complaints. We report what BBB profiles showed in December 2026.</li>
<li><strong>Contract service promises.</strong> How quickly each company says it will contact a technician, and whether you can use your own contractor. We took these from sample contracts and company FAQs.</li>
<li><strong>Regulatory and legal record.</strong> Settlements, consent judgments and orders by state attorneys general and insurance regulators since 2022, with outcomes. Most were resolved without any admission of wrongdoing, and we say so.</li>
</ol>
<p><strong>What we can't measure:</strong> claim approval rates, average time to repair or the share of claims settled with cash instead of a repair. No company publishes these, and no regulator collects them nationally. Be wary of any ranking that claims to know them. J.D. Power, the best-known customer satisfaction study firm, doesn't publish a home warranty study.</p>`,
  },
  {
    heading: "Home warranty customer service compared: 2026 scorecard",
    body: `<table>
<thead><tr><th>Company</th><th>Trustpilot (Dec 14, 2026)</th><th>BBB grade and accreditation</th><th>BBB complaints, last 3 years</th><th>Regulatory note</th></tr></thead>
<tbody>
<tr><td><a href="/reviews/choice-home-warranty">Choice Home Warranty</a></td><td>3.9 (64,699 reviews)</td><td>B, not accredited</td><td>About 11,360</td><td>$11.8M Arizona AG consent judgment, 2026 (no admission)</td></tr>
<tr><td><a href="/reviews/american-home-shield">American Home Shield</a></td><td>3.5 (16,856)</td><td>B (as reported by review sites)</td><td>About 18,100-18,250</td><td>None found 2022-2026</td></tr>
<tr><td><a href="/reviews/first-american">First American</a></td><td>4.0 (19,694)</td><td>B+, accredited (reported July 2025)</td><td>Not found</td><td>None found</td></tr>
<tr><td><a href="/reviews/home-warranty-of-america">Home Warranty of America</a></td><td>4.0 (3,509)</td><td>Not accredited</td><td>About 1,480</td><td>None found</td></tr>
<tr><td><a href="/reviews/select-home-warranty">Select Home Warranty</a></td><td>3.0 (6,470)</td><td>B on BBB listings (reviewers report B- to C-), not accredited</td><td>About 5,670</td><td>Georgia AG assurance, 2025 (no admission); investigation ongoing</td></tr>
<tr><td><a href="/reviews/2-10-home-buyers-warranty">2-10 Home Buyers Warranty</a></td><td>No main consumer profile found*</td><td>A+, accredited</td><td>About 800</td><td>None found</td></tr>
<tr><td><a href="/reviews/home-service-club">The Home Service Club</a></td><td>1.1 (357; doesn't invite reviews)</td><td>C+ (as reported by reviewers), not accredited</td><td>Profile counts conflict</td><td>None found</td></tr>
</tbody>
</table>
<p><em>Sources: Trustpilot profiles fetched December 14, 2026; BBB profiles as shown in December 2026 (Choice: Bedminster, NJ; AHS: Memphis, TN; Select: Mahwah, NJ; HWA: Edison, NJ; 2-10: Aurora, CO; Home Service Club: Las Vegas, NV). We couldn't load every BBB page directly. Where we relied on review sites (AHS, First American and Home Service Club grades) or sources disagreed, we say so. *A 2-10 Trustpilot page shows 1.3 from 99 reviews, but it may not be the company's main profile. BBB figures change daily; check the live profile before you buy.</em></p>
<h3>What the scorecard tells you</h3>
<ul>
<li><strong>Review scores cluster between 3 and 4.</strong> That's typical of the industry. The best-reviewed companies, First American and Home Warranty of America, are a full point ahead of Select, but a 4.0 still includes thousands of one-star reviews.</li>
<li><strong>BBB complaint counts mostly track size.</strong> AHS and Choice are among the biggest companies in the industry, so their totals are the largest. 2-10's low count and A+ rating are notable. Much of its business comes through real estate transactions and builders, and BBB flagged a pattern of service complaints at 2-10 in 2021.</li>
<li><strong>Accreditation is a commitment, not a quality score.</strong> Accredited companies agree to BBB standards and pay a fee. Choice, Select and Home Warranty of America aren't accredited; 2-10 is.</li>
<li><strong>Regulatory history is the strongest negative signal.</strong> A complaint is one customer's account. A multimillion-dollar consent judgment means a regulator collected many complaints and pursued them. It doesn't prove wrongdoing, though, and both of the recent cases were settled without an admission.</li>
</ul>`,
  },
  {
    heading: "How fast will a home warranty company send a technician?",
    body: `<p>Speed is the most common service complaint, so here's what each company promises in writing. "Contact a technician" means the company passes your claim to a contractor. The contractor then schedules the visit, which can take days longer.</p>
<table>
<thead><tr><th>Company</th><th>Service timeline it states</th><th>How to file a claim</th><th>Can you use your own contractor?</th></tr></thead>
<tbody>
<tr><td>Choice</td><td>"Attempts" to handle claims within 48 hours; its contract doesn't guarantee a time</td><td>Phone, online portal or app; reviewers report 24/7 claims</td><td>Not stated in the sources we found; ask before hiring anyone</td></tr>
<tr><td>American Home Shield</td><td>A contractor will contact you within 48 hours (another AHS page says 24-48 hours)</td><td>Online, app or phone; video chat for ShieldPlus/ShieldComplete members</td><td>AHS says members can't choose their own contractor</td></tr>
<tr><td>First American</td><td>Contractor typically gets the request within 4 business hours; service normally starts within 48 hours</td><td>Online or phone</td><td>Using an outside contractor without approval can void coverage for that claim</td></tr>
<tr><td>Select</td><td>Contacts a technician within 48 hours "under normal circumstances"; not liable for delays</td><td>Online or phone</td><td>No published policy; call before any work, including emergencies</td></tr>
<tr><td>Home Warranty of America</td><td>Reported as dispatch within 48 hours, sooner for emergencies</td><td>24/7 claims line; online portal</td><td>Not stated in the sources we found; ask before hiring anyone</td></tr>
<tr><td>2-10</td><td>Contacts a contractor within 4 business hours (48 hours on weekends and holidays)</td><td>Online portal; status updates and escalation after 24 hours</td><td>Has an out-of-network process; pre-approval required</td></tr>
<tr><td>The Home Service Club</td><td>Not published</td><td>Phone or online</td><td>Reviewers say using your own technician means paying out of pocket</td></tr>
</tbody>
</table>
<p><em>Sources: AHS service request pages; Choice contract terms via Bob Vila's review; First American sample contract; Select sample agreement; 2-10 service request FAQ and out-of-network contractor page; This Old House on Home Warranty of America and The Home Service Club; money.com on Select. Verify against your own contract, because terms vary by plan and state.</em></p>
<p>The fine print matters more than the headline. Nearly every contract says the company isn't responsible for delays caused by contractor availability, parts or weather. That's why summer AC failures are the most common source of complaints. If a claim stalls, Texas residents can also go to the state's residential service company ombudsman (see our <a href="/articles/best-home-warranty-texas">Texas guide</a>); elsewhere, the escalation steps below apply.</p>`,
  },
  {
    heading: "Customer service at each major home warranty company",
    body: `<h3>Choice Home Warranty</h3>
<p>Choice has the largest public review base in the industry, nearly 65,000 Trustpilot reviews averaging 3.9. That's a solid score at that volume. It also has one of the heaviest complaint records: about 11,360 BBB complaints in three years, a B grade and no accreditation. In January 2026 it agreed to an $11.8 million consent judgment with the Arizona Attorney General. The case resolved a 2019 lawsuit alleging that Choice failed to replace covered AC units and appliances and misrepresented coverage. Choice didn't admit wrongdoing, and it agreed to change its sales practices and disclosures. A 2024 Georgia insurance order against Choice was fully rescinded once the state confirmed its bond had been on file all along.</p>
<p><strong>Our take:</strong> many customers report good experiences, and Choice's coverage terms and pricing are why we feature it. But the regulatory record is real. Read the contract's exclusions and coverage limits before you buy, and keep records of every claim.</p>
<h3>American Home Shield</h3>
<p>AHS is the largest home warranty company and has the most BBB complaints in absolute terms: about 18,100 to 18,250 in three years, depending on the snapshot. Its Trustpilot score is 3.5 across nearly 17,000 reviews. It offers the most claim channels, including an app and video chat on higher plans, and promises contractor contact within 48 hours. Its contracts include mandatory arbitration and a class-action waiver, which limits your options in a serious dispute.</p>
<h3>First American</h3>
<p>First American scores well on reviews: 4.0 on Trustpilot across about 19,700 reviews, and 4.0 on ConsumerAffairs. It also has one of the faster written service promises: the contractor typically gets your request within four business hours. Most of its business comes through real estate closings. Its coverage limits are also among the highest we track, including no dollar cap on conventional HVAC, but it isn't sold in every state.</p>
<h3>Home Warranty of America</h3>
<p>HWA matches First American's 4.0 Trustpilot score, on a much smaller base of about 3,500 reviews. Its BBB complaint count is moderate, about 1,480 in three years, and it isn't accredited. Some third-party sites show much lower ConsumerAffairs ratings, so the picture is mixed. Its contract language offering a waiting-period waiver with proof of prior coverage is a customer-friendly detail.</p>
<h3>Select Home Warranty</h3>
<p>Select has the lowest Trustpilot score of the large companies (3.0) and about 5,670 BBB complaints in three years. In 2025 it signed an Assurance of Voluntary Compliance with Georgia's Attorney General, without admitting wrongdoing, and the state says its investigation continues. Reviewers report BBB grades from B down to C-. Its prices are among the lowest, which is part of the trade-off.</p>
<h3>2-10 Home Buyers Warranty</h3>
<p>2-10 has the strongest BBB record of the group: A+, accredited, with about 800 complaints in three years. Its 2-10 portal lets you check status, change contractors and escalate a claim after 24 hours. Two caveats apply. BBB recorded a pattern of customer service complaints in 2021, and 2-10 has little public consumer review data, because most of its customers come through builders and real estate agents.</p>
<h3>The Home Service Club</h3>
<p>The Home Service Club has very little review data to judge it by: a 1.1 Trustpilot score from 357 reviews, with only a handful in the past year, and reviewers report a C+ BBB grade. It doesn't publish a service timeline, and if you use your own technician you pay out of pocket. That's not proof of poor service, but it gives you little to go on.</p>`,
  },
];
