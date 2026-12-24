import "server-only";

/**
 * SERVER-ONLY answer key for the financial-reporting-in-depth assessments.
 * Generated from the approved question bank. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export const KEY: Record<string, { answer: number; explanation: string }> = {
  "quiz-1-q1": {
    "answer": 1,
    "explanation": "Contract first, then obligations, then price, then allocation, then recognition as obligations are satisfied. Tempting wrong answer: A puts the price before the obligations exist on paper, but there is nothing to price until the contract and its promises are identified."
  },
  "quiz-1-q2": {
    "answer": 3,
    "explanation": "Standalone prices total $1,000, so the product's share is $800 / $1,000 = 80 percent, and 80 percent of $900 is $720. Tempting wrong answer: A is the standalone price itself; the bundle discount must be spread across both items, not ignored."
  },
  "quiz-1-q3": {
    "answer": 1,
    "explanation": "Each item is distinct: the machine benefits the customer on its own, the plan is sold separately, and neither transforms the other. Tempting wrong answer: A, because one signature feels like one promise, but the model counts obligations, not contracts."
  },
  "quiz-1-q4": {
    "answer": 2,
    "explanation": "The platform is an agent: the host controls the stay and bears fulfillment, so the platform reports only its $30 fee, net. Tempting wrong answer: A reports the gross $200, which is principal treatment, and would inflate the platform's revenue almost sevenfold on identical profit."
  },
  "quiz-1-q5": {
    "answer": 1,
    "explanation": "Revenue is booked only on units expected to stay sold: 500 × $40 × 95 percent = $19,000, with a $1,000 refund liability for the rest. Tempting wrong answer: A books the full shipment and treats returns as a future problem, exactly what the standard forbids."
  },
  "quiz-1-q6": {
    "answer": 2,
    "explanation": "Variable amounts enter the price only when a significant reversal is not probable. Tempting wrong answer: A sets the bar at any chance at all, which would let sellers book hopeful bonuses and reverse them later."
  },
  "quiz-1-q7": {
    "answer": 1,
    "explanation": "FIFO charges the oldest costs first: 50 × $8 + 10 × $10 = $400 + $100 = $500. Tempting wrong answer: A is the LIFO figure (50 × $10 + 10 × $8 = $580), built from the newest costs instead."
  },
  "quiz-1-q8": {
    "answer": 0,
    "explanation": "LIFO charges recent, higher costs to cost of goods sold, which lowers gross profit and the tax bill, while ending inventory keeps old, low costs. Tempting wrong answer: D reverses the balance sheet effect; it is FIFO that leaves inventory near current cost."
  },
  "quiz-1-q9": {
    "answer": 1,
    "explanation": "The LIFO reserve is exactly the cumulative gap between the two methods, so adding it to LIFO inventory reconstructs the FIFO figure. Tempting wrong answer: A; MD&A ratios are outputs of the statements, not a bridge between two cost flow assumptions."
  },
  "quiz-1-q10": {
    "answer": 2,
    "explanation": "When net realizable value falls below cost, the loss is recognized now by writing the inventory down to $21,000. Tempting wrong answer: A waits for the sale, but the value is already gone, and delaying the loss overstates both inventory and current profit. ---"
  },
  "quiz-2-q1": {
    "answer": 1,
    "explanation": "Freight and installation are necessary to bring the asset to the condition and location for its intended use, so they join its cost. Tempting wrong answer: A; a maintenance contract buys future upkeep, a period cost, not part of the machine itself."
  },
  "quiz-2-q2": {
    "answer": 2,
    "explanation": "Depreciable base is $48,000 − $4,000 = $44,000, and $44,000 / 8 = $5,500. Tempting wrong answer: A divides the full cost by the life and forgets that salvage value is recovered, not depreciated."
  },
  "quiz-2-q3": {
    "answer": 2,
    "explanation": "The engine extends life beyond the original estimate, creating future benefit, so it is capitalized; routine servicing only maintains, so it is expensed. Tempting wrong answer: A lumps both together because both involve fixing trucks, but the test is future benefit, not the wrench used."
  },
  "quiz-2-q4": {
    "answer": 1,
    "explanation": "A life revision from new information is a change in estimate: no restatement, just a new rate on the remaining book value going forward. Tempting wrong answer: A treats the revision like an error correction, but the original estimate was reasonable with what was known then."
  },
  "quiz-2-q5": {
    "answer": 2,
    "explanation": "Undiscounted cash flows screen for a problem first; fair value only measures the loss after the screen fails. Tempting wrong answer: B skips the screen, which would force write downs on assets that will still earn back their carrying value in use."
  },
  "quiz-2-q6": {
    "answer": 3,
    "explanation": "The asset fails step 1 because $210,000 of undiscounted flows is below the $250,000 carrying value, so the loss is $250,000 − $180,000 = $70,000. Tempting wrong answer: A uses the undiscounted flows as the measuring stick ($250,000 − $210,000), but those flows only open the door; fair value sets the loss."
  },
  "quiz-2-q7": {
    "answer": 1,
    "explanation": "Book value is $36,000 − $30,000 = $6,000, and proceeds of $4,000 fall $2,000 short, so the sale books a $2,000 loss. Tempting wrong answer: A treats the whole $4,000 received as gain, forgetting the $6,000 of value still sitting on the books."
  },
  "quiz-2-q8": {
    "answer": 2,
    "explanation": "ASC 842 puts a right-of-use asset and a lease liability on the lessee's balance sheet for finance and operating leases alike. Tempting wrong answer: B describes the pre-842 world, where operating leases lived in the footnotes and leverage hid off the balance sheet."
  },
  "quiz-2-q9": {
    "answer": 2,
    "explanation": "Present value: $5,000 / 1.10 + $5,000 / 1.21 = $4,545 + $4,132 = $8,678 (rounded). Tempting wrong answer: A is the undiscounted sum of the payments; a liability is recorded at present value, never at the total of future cash."
  },
  "quiz-2-q10": {
    "answer": 2,
    "explanation": "A finance lease combines interest on a shrinking liability with straight amortization, so its total expense starts high and falls; the operating lease charges one level amount. Tempting wrong answer: B; the cash is identical, but the expense patterns are the entire reason classification still matters. ---"
  },
  "quiz-3-q1": {
    "answer": 1,
    "explanation": "Investors discount the bond until its yield matches the market; a coupon below the market rate only sells below face. Tempting wrong answer: A describes a premium, the mirror image: an above market coupon is worth more than face."
  },
  "quiz-3-q2": {
    "answer": 2,
    "explanation": "Interest expense is carrying value times the market rate: $96,000 × 10 percent = $9,600. The extra $1,600 over the cash paid amortizes the discount. Tempting wrong answer: A is the cash interest, which follows the stated rate on the face, not the economics of the borrowing."
  },
  "quiz-3-q3": {
    "answer": 3,
    "explanation": "Retiring debt for less than its carrying value books a gain: $102,000 − $99,000 = $3,000. Tempting wrong answer: A flips the sign; paying less than the book amount to settle an obligation is a gain to the borrower, not a loss."
  },
  "quiz-3-q4": {
    "answer": 1,
    "explanation": "Each period the premium amortization (cash interest minus expense) trims the carrying value down toward face, where it must arrive at maturity. Tempting wrong answer: A describes a discount bond, where expense exceeds the cash coupon and the carrying value climbs."
  },
  "quiz-3-q5": {
    "answer": 2,
    "explanation": "Earnings available to common holders are $300,000 − $30,000 = $270,000, and $270,000 / 90,000 = $3.00. Tempting wrong answer: A divides the full net income by the shares and forgets that preferred shareholders are paid first."
  },
  "quiz-3-q6": {
    "answer": 1,
    "explanation": "Treasury shares are issued but not outstanding, they reduce equity as a contra account, and they carry no votes or dividends while held. Tempting wrong answer: A; a company cannot own an investment in itself, which is why treasury stock sits inside equity as a negative, never in assets."
  },
  "quiz-3-q7": {
    "answer": 2,
    "explanation": "A split is a relabeling: twice the shares at half the par value, with every equity total untouched. Tempting wrong answer: B describes a small stock dividend, which does move market value out of retained earnings; a split moves nothing."
  },
  "quiz-3-q8": {
    "answer": 1,
    "explanation": "The reissue takes in 500 × $26 = $13,000 of cash; treasury stock is relieved at cost, 500 × $20 = $10,000; the $3,000 excess is credited to APIC from treasury stock. Tempting wrong answer: A credits the whole cash receipt to APIC, forgetting the treasury shares leave the contra account at their $20 cost."
  },
  "quiz-3-q9": {
    "answer": 1,
    "explanation": "The reserve is deliberately overbuilt when results are strong and released when they are weak, moving income across periods without any cash moving. Tempting wrong answer: A imagines a hidden cash stash, but the jar is a liability estimate, not an asset, which is what makes it easy to build quietly."
  },
  "quiz-3-q10": {
    "answer": 2,
    "explanation": "Shipping unordered product to hit a number is channel stuffing: the channel cannot absorb it, returns reverse the sale, and receivables spike in the meantime. Tempting wrong answer: B; a legitimate bill-and-hold requires the buyer's request and a substantive reason, the opposite of a seller pushing product out the door. ---"
  },
  "final-q1": {
    "answer": 1,
    "explanation": "A monthly service is consumed as it is provided, so the obligation is satisfied over time and revenue follows the calendar. Tempting wrong answer: A looks similar because a customer walks out with something, but the jacket transfers at one moment, the point in time pattern."
  },
  "final-q2": {
    "answer": 2,
    "explanation": "Standalone prices total $15,000, so equipment takes $10,000 / $15,000 = two thirds of the $12,000 price, which is $8,000. Tempting wrong answer: A is the standalone price; the contract's built in discount must be allocated, not ignored."
  },
  "final-q3": {
    "answer": 1,
    "explanation": "A gift card sale is a customer prepayment for future performance, so December shows cash and a contract liability, and no revenue until cards are redeemed (or breakage becomes estimable). Tempting wrong answer: A repeats the cash equals revenue error the accrual model exists to prevent."
  },
  "final-q4": {
    "answer": 2,
    "explanation": "The asset has no alternative use and the builder has an enforceable right to payment for performance to date, two of the over time criteria, so revenue follows progress. Tempting wrong answer: A is the delivery instinct from point in time goods, but it would hide six months of earned revenue in one day."
  },
  "final-q5": {
    "answer": 1,
    "explanation": "Bill-and-hold recognition needs all the criteria at once: the buyer's substantive reason, separate identification, readiness, and the seller's inability to redirect the goods. Tempting wrong answer: A names the motive that makes auditors suspicious of exactly this arrangement, not a criterion for it."
  },
  "final-q6": {
    "answer": 3,
    "explanation": "Expected keep rate is 94 percent: 2,000 × $25 × 0.94 = $47,000, with a $3,000 refund liability. Tempting wrong answer: A books the gross shipment total and leaves the returns for later, overstating revenue at the moment of sale."
  },
  "final-q7": {
    "answer": 1,
    "explanation": "The platform arranges rides that drivers control and provide; it never controls the ride before the rider gets it, so it is an agent earning a fee. Tempting wrong answer: A leans on the platform setting prices, but price input alone does not create control of the underlying service."
  },
  "final-q8": {
    "answer": 2,
    "explanation": "Total cost available is $2,000 + $2,600 = $4,600 over 200 units, an average of $23 per unit, so cost of goods sold is 120 × $23 = $2,760. Tempting wrong answer: A is the FIFO result ($2,520) and B is the LIFO result ($3,000); the average must be computed before it is applied."
  },
  "final-q9": {
    "answer": 2,
    "explanation": "The conformity rule ties the two statements together: LIFO on the tax return requires LIFO in the published financial statements. Tempting wrong answer: A is exactly the split the rule forbids, taking the tax benefit while showing investors different numbers."
  },
  "final-q10": {
    "answer": 1,
    "explanation": "With rising prices, LIFO pushes the newest, highest costs into cost of goods sold, leaving older, lower costs in inventory and a smaller tax bill. Tempting wrong answer: C; identical physical flows are the point of the example, because the assumption, not the warehouse, drives the difference."
  },
  "final-q11": {
    "answer": 2,
    "explanation": "The reserve is the amount by which FIFO exceeds LIFO, so LIFO inventory is $310,000 − $45,000 = $265,000. Tempting wrong answer: A adds the reserve to the FIFO figure, double counting the gap in the wrong direction."
  },
  "final-q12": {
    "answer": 1,
    "explanation": "The rate is ($90,000 − $10,000) / 200,000 units = $0.40 per unit, and 30,000 units gives $12,000. Tempting wrong answer: A skips the salvage value in the rate ($90,000 / 200,000 = $0.45), depreciating value the company expects to recover."
  },
  "final-q13": {
    "answer": 1,
    "explanation": "Extending an asset's life creates future benefit and is capitalized; keeping it merely running is a period expense. Tempting wrong answer: A is the earnings management move from Video 4's warning, dressing ordinary repairs as assets to lift current profit."
  },
  "final-q14": {
    "answer": 0,
    "explanation": "Capitalizing period costs moves them off the income statement and onto the balance sheet, inflating both assets and this year's income while future depreciation quietly bleeds them back. Tempting wrong answer: C; the cash is the same, but classification is the whole game in accrual accounting, which is why this trick works."
  },
  "final-q15": {
    "answer": 1,
    "explanation": "Held for sale assets are carried at the lower of carrying value or fair value less cost to sell, and depreciation stops because the asset's value will be recovered by selling it, not by using it. Tempting wrong answer: A keeps depreciating, which double counts the decline once the sale price is also marked down."
  },
  "final-q16": {
    "answer": 3,
    "explanation": "Book value is $75,000 − $60,000 = $15,000, and $10,000 of proceeds against $15,000 of book value is a $5,000 loss. Tempting wrong answer: B charges the entire book value as a loss and forgets the $10,000 that came back in the sale."
  },
  "final-q17": {
    "answer": 1,
    "explanation": "The recoverability test comes first: undiscounted cash flows of $1,200,000 exceed the $1,000,000 carrying value, so no impairment is recognized, however low the appraisal sits. Tempting wrong answer: A jumps straight to fair value, skipping the screen that exists precisely for assets that still pay for themselves in use."
  },
  "final-q18": {
    "answer": 2,
    "explanation": "A term covering the major part of the asset's remaining economic life is one of the five finance lease tests. Tempting wrong answer: D; branding the asset changes nothing about control, term, or payments, which are all the standard looks at."
  },
  "final-q19": {
    "answer": 1,
    "explanation": "Interest for the year is $50,000 × 6 percent = $3,000, so the payment splits into $3,000 of interest and $9,000 of principal, leaving $50,000 − $9,000 = $41,000. Tempting wrong answer: A subtracts the whole payment from the liability, which pretends none of the payment was interest."
  },
  "final-q20": {
    "answer": 1,
    "explanation": "The lease term includes renewals that are reasonably certain to be exercised, and a decade of renewals on stores the business needs makes that case on its face. Tempting wrong answer: A overcorrects; short leases are legal and common, they just do not stay short when renewal is a foregone conclusion."
  },
  "final-q21": {
    "answer": 2,
    "explanation": "The premium is extra cash collected up front that is handed back through above market coupons, so each period's premium amortization offsets part of the cash interest, leaving expense below the cash paid. Tempting wrong answer: B describes the discount pattern, where the shortfall at issue is made up through extra expense."
  },
  "final-q22": {
    "answer": 0,
    "explanation": "Interest expense is $48,500 × 8 percent = $3,880; cash interest is $3,000; the $880 difference amortizes discount and lifts the carrying value to $48,500 + $880 = $49,380. Tempting wrong answer: D moves the carrying value down, but a discount bond's carrying value always climbs toward face, never away from it."
  },
  "final-q23": {
    "answer": 2,
    "explanation": "Debt carried at amortized cost is not marked to market; rate movements change the bonds' trading price, not the issuer's books. Tempting wrong answer: B is economically intuitive (the debt could be settled cheaply) but no gain exists until the company actually retires the debt, which is the extinguishment rule from this video."
  },
  "final-q24": {
    "answer": 1,
    "explanation": "The company paid $204,000 to remove a liability carried at $196,000, a loss of $8,000. Tempting wrong answer: A flips the comparison; gains happen when you settle for less than carrying value, and 102 was more than the bonds were carried at."
  },
  "final-q25": {
    "answer": 2,
    "explanation": "Cash is 5,000 × $14 = $70,000; common stock takes par, 5,000 × $2 = $10,000; APIC takes the remaining $60,000. Tempting wrong answer: A credits the entire proceeds to APIC and erases the par split that the equity section is built on."
  },
  "final-q26": {
    "answer": 2,
    "explanation": "The board's declaration creates the legal obligation, so the liability and the retained earnings reduction land on the declaration date. Tempting wrong answer: B; the record date only identifies who gets paid and needs no journal entry at all."
  },
  "final-q27": {
    "answer": 2,
    "explanation": "A split multiplies shares and divides par so that every dollar total in equity is exactly where it was. Tempting wrong answer: B again confuses a split with a small stock dividend, which does transfer market value out of retained earnings; the distinction is a favorite test of this material."
  },
  "final-q28": {
    "answer": 1,
    "explanation": "A big bath concentrates every available charge into a period that is already lost, clearing future periods to look like recoveries. Tempting wrong answer: D describes ordinary deleveraging, which improves a balance sheet but does nothing to the pattern of reported earnings."
  },
  "final-q29": {
    "answer": 1,
    "explanation": "Profit rising while operating cash flow and collections deteriorate is the divergence pattern from Video 9: accruals, not cash, are carrying the growth story. Tempting wrong answer: A reads the headline number only, which is precisely the habit this certificate trains out of a reader."
  },
  "final-q30": {
    "answer": 2,
    "explanation": "The accrual gap is $5,000,000 − $3,200,000 = $1,800,000 of profit not yet backed by operating cash. Tempting wrong answer: A adds the two figures; the question asks for the distance between them, and that distance is the earnings quality signal. ---"
  }
};
