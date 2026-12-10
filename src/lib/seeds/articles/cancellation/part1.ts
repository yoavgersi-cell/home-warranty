import type { ArticleSection } from "@/lib/config";

// Part 1: quick answer, how cancellation refunds work, the company-by-company
// policy table and worked refund examples. Sources: Choice user agreement and
// California/Georgia resident pages; AHS FAQ and July 2024 DTC/real estate
// sample agreements (2022 national sample); Select terms and Georgia page; First
// American terms, FAQ and Texas brochure; HWA 30-day money-back page, 2022 DTC
// contract, 2023 real estate contract and brochure; 2-10 help-center FAQ and
// 2025 sample agreement; Home Service Club FAQ and sample contract; NerdWallet,
// CNBC Select, money.com and BBB records. Researched December 2026.
export const part1: ArticleSection[] = [
  {
    heading: "Can you cancel a home warranty at any time?",
    body: `<div class="qa"><strong>Quick answer</strong>Yes. Every major home warranty company lets you cancel at any time, and every one we reviewed gives a refund. Cancel within the first 30 days and you usually get your money back in full, minus the cost of any repairs the company paid for. After 30 days you get a pro rata refund for the unused months, minus repair costs and an administrative fee: up to one month's plan price at American Home Shield, $50 at First American, $75 at Select, up to $45 at The Home Service Club and the lesser of $30 or 10% at Home Warranty of America (terms vary by contract version and state). Most companies cancel by phone or through your online account. Ask for a confirmation number, and check that the next payment doesn't go through. If you've had an expensive claim paid, the refund is often zero.</div>
<p>A home warranty is a one-year (or month-to-month) service contract, not a lifetime commitment, and you can walk away from it. What people mean when they ask "can I cancel my home warranty?" is really two questions: <em>how do I do it</em>, and <em>how much money will I get back</em>. The second one depends on when you cancel, what the company has already paid for, the fee in your contract and the state you live in.</p>
<p>This guide covers both. It lays out the cancellation terms of the seven companies we track, with real dollar examples. It covers the state laws that override contracts in Texas, Florida, Arizona, Illinois and other states, and how to cancel monthly plans and real estate plans. It also covers what to do if a company keeps charging you after you cancel. Where companies' own documents disagree (and several do), we show both versions rather than pick one.</p>`,
  },
  {
    heading: "How do home warranty cancellation refunds work?",
    body: `<p>Almost every home warranty contract uses the same three-part formula. Once you understand it, you can estimate your refund before you call.</p>
<h3>1. The free-look period: usually 30 days</h3>
<p>Most companies give a full refund if you cancel within 30 days of buying or of the coverage start date. That's the same 30 days as the <a href="/articles/home-warranty-no-waiting-period">waiting period</a>, so in practice you can buy a plan, read the contract and cancel before coverage starts for little or nothing. The catch: "full refund" almost always means <em>minus any service costs</em>. If the company sent a technician or paid a claim during those 30 days, that cost comes off first. Select Home Warranty's terms go further: the full refund applies only if no service was provided.</p>
<h3>2. After 30 days: a pro rata refund</h3>
<p>Once the free-look window closes, you get back the unused share of what you paid. Most companies calculate it by month: cancel with eight months left on a 12-month plan and the starting point is eight-twelfths of the price. Choice Home Warranty's user agreement says the pro-rating is calculated at the end of the month in which you cancel. Select's terms say it pro-rates at the <em>non-discounted</em> annual price, which can shrink the refund if you bought a discounted or multi-year plan.</p>
<h3>3. Minus repair costs and an admin fee</h3>
<p>From that pro rata amount, the company subtracts two things:</p>
<ul>
<li><strong>What it has paid for service.</strong> This is the big one. Most contracts deduct the cost of covered repairs and replacements from your refund, and First American's terms say that if claims exceed the unused fee, there's no refund. A single furnace repair can wipe out a refund on a mid-priced plan.</li>
<li><strong>An administrative (cancellation) fee.</strong> Typically $30 to $75, or up to one month's plan fee at American Home Shield. Several states cap this fee by law, and a few contracts charge none.</li>
</ul>
<p>The refund can't go below zero, so you won't owe money for cancelling. One Home Warranty of America contract version is an exception: it says that if service costs exceed the refund, you may owe the difference, up to the fees you haven't yet paid. That matters most on monthly plans.</p>
<p><strong>The service fee you paid per visit isn't refunded.</strong> The trade call fee (usually $75 to $125) is your share of each repair, not part of the plan price, so it doesn't come back when you cancel. Our <a href="/articles/how-much-does-a-home-warranty-cost">home warranty cost guide</a> breaks down plan prices and service fees.</p>`,
  },
  {
    heading: "Home warranty cancellation policies by company",
    body: `<table>
<thead><tr><th>Company</th><th>Within 30 days</th><th>After 30 days</th><th>How to cancel</th></tr></thead>
<tbody>
<tr><td><a href="/reviews/choice-home-warranty">Choice Home Warranty</a></td><td>Refund of the fee paid, minus service costs</td><td>Pro rata (calculated at month end), minus service costs; fee varies by version: one version charges no admin fee, older ones the lesser of $50 or the legal maximum</td><td>Phone (888-531-5403) or online customer portal</td></tr>
<tr><td><a href="/reviews/american-home-shield">American Home Shield</a></td><td>Plan fees refunded minus service and claims costs</td><td>Pro rata, minus service costs and an admin fee of up to one month's plan fee (or the state limit)</td><td>Phone; sample agreements list 800-776-4663, effective immediately</td></tr>
<tr><td><a href="/reviews/first-american">First American</a></td><td>Full refund if you haven't used the plan</td><td>Pro rata minus a $50 admin fee and all service costs; no refund if claims exceed the unused fee</td><td>Phone (customer care, ext. 7521) or in writing; the Texas contract lists cancellationsupport@firstam.com</td></tr>
<tr><td><a href="/reviews/select-home-warranty">Select Home Warranty</a></td><td>Full refund only if no service was provided</td><td>Pro rata at the non-discounted annual price, minus a $75 fee and service costs</td><td>Phone or email; ask for written confirmation</td></tr>
<tr><td><a href="/reviews/home-warranty-of-america">Home Warranty of America</a></td><td>Full refund within 30 days of the start date if no claim was made</td><td>Pro rata minus service costs and an admin fee: the lesser of $30 or 10% on its current page (some versions $50, one none)</td><td>Phone (888-492-7359), customer portal or email</td></tr>
<tr><td><a href="/reviews/2-10-home-buyers-warranty">2-10 Home Buyers Warranty</a></td><td>Refund minus service and claims costs</td><td>Pro rata minus claims costs and an admin fee of up to one month's payment where allowed (Illinois: lesser of 10% or $50)</td><td>Phone; use the number on your agreement or billing page</td></tr>
<tr><td><a href="/reviews/home-service-club">The Home Service Club</a></td><td>Full refund minus service and claims costs</td><td>Pro rata minus service costs and an admin fee of up to $45 where permitted</td><td>Phone (800-601-1009) or online in your account</td></tr>
</tbody>
</table>
<p><em>Sources: company user agreements, sample contracts, FAQs and terms pages (Choice, AHS July 2024 and 2022 samples, Select, First American, HWA, 2-10 2025 sample, Home Service Club), cross-checked against NerdWallet, CNBC Select, money.com and BBB complaint records, December 2026. Phone numbers are as listed in company documents; use the number on your own contract if it differs. Terms vary by state and contract version.</em></p>
<p>Three things stand out. First, <strong>nobody locks you in</strong>: every company allows cancellation with a pro rata refund after the first month. Second, <strong>the fee differences are real but small</strong>. On a typical $600 plan, the gap between Home Warranty of America's $30 and Select's $75 is $45. Third, <strong>the deduction for repairs matters far more than the fee</strong>: the company that paid for your $1,800 AC compressor will keep the rest of your premium, whoever it is.</p>
<p><strong>Where sources conflict:</strong> NerdWallet reports that Choice's $50 fee always applies, while a newer version of Choice's agreement says it charges no administrative or cancellation fee. NerdWallet also reports First American's $50 fee applies even inside 30 days, while First American's own terms promise a full refund if the plan hasn't been used. First American's FAQ also says plans aren't cancelable after the review period except by mutual agreement or where state law allows, which conflicts with the pro rata clause in its terms. Your own contract is the deciding document, so read its cancellation section before you call.</p>`,
  },
  {
    heading: "How much will I get back if I cancel my home warranty?",
    body: `<p>Here's what the formula looks like on a typical plan: a $600-a-year plan ($50 a month), cancelled after four months with eight months unused. The pro rata amount before deductions is $400.</p>
<table>
<thead><tr><th>Company (fee in its terms)</th><th>No claims made</th><th>After one $250 repair</th><th>After a $1,500 AC repair</th></tr></thead>
<tbody>
<tr><td>Home Warranty of America (lesser of $30 or 10%)</td><td>$370</td><td>$120</td><td>$0</td></tr>
<tr><td>The Home Service Club (up to $45)</td><td>$355</td><td>$105</td><td>$0</td></tr>
<tr><td>American Home Shield (up to one month: $50)</td><td>$350</td><td>$100</td><td>$0</td></tr>
<tr><td>First American ($50)</td><td>$350</td><td>$100</td><td>$0</td></tr>
<tr><td>Choice ($0 to $50, by contract version)</td><td>$350-$400</td><td>$100-$150</td><td>$0</td></tr>
<tr><td>Select ($75)</td><td>$325*</td><td>$75*</td><td>$0</td></tr>
</tbody>
</table>
<p><em>Illustrative calculation based on each company's published cancellation terms; "repair" means the cost the company paid, not your service fee. *Select pro-rates at the non-discounted price, so the result depends on your price list. State law can change the fee (see below). Your contract governs.</em></p>
<p>Two practical lessons follow:</p>
<ul>
<li><strong>Cancel early if you're going to cancel.</strong> In the free-look window you get your money back in full if nothing was claimed. After that, every month you wait costs one-twelfth of the annual price.</li>
<li><strong>After a big claim, cancelling rarely pays.</strong> Once the company has spent more than the unused premium, the refund is zero. You'd be giving up coverage you've effectively already paid for. Keep the plan to the end of the term and simply don't renew.</li>
</ul>`,
  },
  {
    heading: "How to cancel a home warranty: step by step",
    body: `<ol>
<li><strong>Find your contract and read the cancellation section.</strong> Look for "Cancellation", "Termination" or "Refunds". Note the fee, how the refund is calculated, and whether cancellation must be by phone, in writing or online. If you can't find it, your online account usually has a copy, or the company must send one.</li>
<li><strong>Check the dates.</strong> Write down your purchase date, the coverage start date and the renewal date. If you're within 30 days, say so on the call: it changes the refund.</li>
<li><strong>Check for open claims.</strong> Ask whether any work orders are still open. Cancelling mid-claim can leave a repair half-finished, and the claim cost is deducted anyway.</li>
<li><strong>Cancel through the channel the contract names.</strong> Most companies cancel by phone. Choice, Home Warranty of America and The Home Service Club also accept cancellation through the online account. Expect a retention offer, such as a discount or a cheaper plan. Say clearly that you want to cancel, and give the effective date.</li>
<li><strong>Get proof.</strong> Ask for a cancellation confirmation number and an email confirming the effective date and the expected refund. Write down the date, time and the representative's name.</li>
<li><strong>Follow up in writing.</strong> Send a short email or letter confirming the cancellation, even after a phone call. Use the template below. It creates a dated record if there's a dispute later.</li>
<li><strong>Watch your statements.</strong> Make sure no further payments go through and the refund arrives. Choice's and 2-10's agreements both say the company pays a 10%-a-month penalty if it doesn't refund within 45 days, and Texas law has a similar rule.</li>
</ol>
<h3>Cancellation letter template</h3>
<p>Copy this into an email, or into a letter sent with tracking, and fill in the brackets:</p>
<blockquote><p>Subject: Cancellation of home warranty contract [contract number]</p>
<p>I am cancelling my home warranty contract [contract number] for the property at [address], effective [date]. I spoke with [name] on [date] and received confirmation number [number].</p>
<p>Please confirm the cancellation in writing, stop all future charges to my payment method, and send the refund due under the cancellation terms of my contract and applicable state law, with a breakdown showing the pro rata amount, any service costs deducted and any administrative fee.</p>
<p>[Name, phone, email]</p></blockquote>
<p>Asking for a breakdown is the most useful line. It makes the company show its math, and it's the fastest way to spot a wrong fee or a deduction for a claim that was denied.</p>`,
  },
];
