import "server-only";

/**
 * SERVER-ONLY answer key for the Supply Chain Foundations assessments.
 * Generated from the approved question bank. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export const FOUNDATIONS_KEY: Record<string, { answer: number; explanation: string }> = {
  "quiz-1-q1": {
    "answer": 0,
    "explanation": "Each tier ordered against the signal it saw rather than real consumer demand, so a small promotion amplified upstream, which is the bullwhip effect. The tempting wrong answer is D: a bad forecast can contribute, but the core problem here is distorted orders moving tier to tier, not the choice of forecasting method."
  },
  "quiz-1-q2": {
    "answer": 1,
    "explanation": "Tiers count outward from the focal company: direct suppliers are tier 1, their suppliers are tier 2, and so on, and disruptions at deep tiers still stop production. The tempting wrong answer is C: having no direct contract with a tier 3 mill does not remove the risk, it makes it harder to see."
  },
  "quiz-1-q3": {
    "answer": 0,
    "explanation": "Error equals actual minus forecast: 1,250 minus 1,000 equals 250. Absolute percentage error equals 250 divided by actual demand of 1,250, which is 20 percent. The tempting wrong answer is B: dividing by the forecast instead of actual demand gives 25 percent, which is not how percentage error is defined in the course."
  },
  "quiz-1-q4": {
    "answer": 1,
    "explanation": "The 3 month moving average is (90 plus 120 plus 150) divided by 3, which equals 120. The tempting wrong answer is D: 150 is just the most recent month, and using it alone is a naive forecast, not a moving average."
  },
  "quiz-1-q5": {
    "answer": 1,
    "explanation": "A consistent one direction miss is bias, and here it is driven by an incentive, so measuring average error alone hides it and adding stock treats the symptom. The tempting wrong answer is A: random error bounces around zero, while this pattern is systematic and always high."
  },
  "quiz-1-q6": {
    "answer": 1,
    "explanation": "Supplier A totals 50,000 plus 4,000 plus 3,000, which is 57,000 dollars. Supplier B totals 54,000 plus 2,000 plus 500, which is 56,500 dollars, so B is cheaper by 500 dollars despite the higher unit price. The tempting wrong answer is A: it follows the unit price and misses that shipping and defect costs erase A's price advantage."
  },
  "quiz-1-q7": {
    "answer": 1,
    "explanation": "Buying costs 30,000 times 2.10, which is 63,000 dollars. Making costs 30,000 times 1.40 plus 14,000, which is 42,000 plus 14,000, or 56,000 dollars, so making wins at this volume. The tempting wrong answer is C: fixed costs that only exist if you make the item are part of the comparison and cannot be ignored."
  },
  "quiz-1-q8": {
    "answer": 1,
    "explanation": "Forecasts and sales data moving between partners are information flow; trucks are goods flow, and invoices and card payments are money flow. The tempting wrong answer is C: an invoice travels on paper or by email, but in supply chain terms it belongs to the money flow because it triggers payment."
  },
  "quiz-1-q9": {
    "answer": 1,
    "explanation": "Forecasts are planning inputs for decisions that must be made before demand is known, and the professional response to error is to measure it and buffer for it. The tempting wrong answer is D: no method removes genuine uncertainty, so promising perfect accuracy is itself a red flag."
  },
  "quiz-1-q10": {
    "answer": 2,
    "explanation": "Total cost of ownership says the real cost of a supplier includes fees, reliability, and quality failures, not just the quoted price. The tempting wrong answer is A: the bullwhip effect is about order amplification between tiers, not about how one buyer evaluates a supplier."
  },
  "quiz-2-q1": {
    "answer": 1,
    "explanation": "A line moves at the speed of its slowest step, so capping at 800 per hour sets plant output, and speeding up any other step only piles work in front of capping. The tempting wrong answer is A: the filler is not the constraint, so adding filler capacity cannot raise total output."
  },
  "quiz-2-q2": {
    "answer": 2,
    "explanation": "Utilization equals actual output divided by design capacity: 400 divided by 500 equals 80 percent. The tempting wrong answer is A: it flips the division, and utilization above 100 percent against design capacity should be a warning sign that the math is backwards."
  },
  "quiz-2-q3": {
    "answer": 1,
    "explanation": "Quality at the source means defects are caught and corrected at the step that creates them, so bad units are never built or passed on. The tempting wrong answer is A: end of line inspection finds defects after the cost of making them has already been spent, which is exactly what lean tries to avoid."
  },
  "quiz-2-q4": {
    "answer": 2,
    "explanation": "EOQ equals the square root of (2 times 10,000 times 50, divided by 2), which is the square root of 500,000, about 707 units. The tempting wrong answer is B: 500 comes from dropping the factor of 2 or mishandling the holding cost, and it understates the balance point between ordering and holding costs."
  },
  "quiz-2-q5": {
    "answer": 0,
    "explanation": "Turns equal cost of goods sold divided by average inventory: 600,000 divided by 100,000 equals 6 turns. Days of inventory equals 365 divided by 6, about 61 days. The tempting wrong answer is D: it keeps the correct turns but forgets to convert turns into days."
  },
  "quiz-2-q6": {
    "answer": 1,
    "explanation": "Safety stock is a buffer against variability, so it should be sized by how uncertain demand and lead time are and by how costly a stockout is for that item. The tempting wrong answer is A: an equal policy is simple but wastes cash protecting slow items while under protecting the ones customers actually buy."
  },
  "quiz-2-q7": {
    "answer": 1,
    "explanation": "Cross-docking moves inbound product across the dock to outbound vehicles with little or no storage, which matches same day sort and ship. The tempting wrong answer is C: safety stock is about how much inventory to hold, and this scenario is specifically about not holding it."
  },
  "quiz-2-q8": {
    "answer": 1,
    "explanation": "Network design balances transport cost and delivery speed against the facility and inventory costs that each added node creates. The tempting wrong answer is D: more warehouses cut outbound distance but duplicate stock and overhead, so total cost can rise."
  },
  "quiz-2-q9": {
    "answer": 1,
    "explanation": "Inventory exists because supply and demand do not arrive in perfect sync: lead times, variability, and batch economics make some buffer rational. The tempting wrong answer is C: holding more inventory lowers turns, not raises them, since turns fall as average inventory grows."
  },
  "quiz-2-q10": {
    "answer": 1,
    "explanation": "Waiting, unnecessary transport, and overproduction are classic lean wastes: they consume resources without adding value the customer wants. The tempting wrong answer is C: a check at the source prevents waste rather than creating it."
  },
  "quiz-3-q1": {
    "answer": 1,
    "explanation": "Mode choice is a cost versus speed tradeoff: heavy, low value, flexible timing freight belongs on the cheapest adequate mode, and paying air rates buys speed nobody needs. The tempting wrong answer is A: early arrival has no value here and can even add storage cost at the destination."
  },
  "quiz-3-q2": {
    "answer": 0,
    "explanation": "Ocean totals 3,000 plus 30 times 40, which is 3,000 plus 1,200, or 4,200 dollars. Air totals 4,100 plus 3 times 40, which is 4,220 dollars, so ocean wins narrowly once transit inventory cost is counted. The tempting wrong answer is D: comparing freight rates alone ignores the cost of inventory sitting in transit, which is the whole point of the exercise."
  },
  "quiz-3-q3": {
    "answer": 1,
    "explanation": "Under EXW the seller's job is basically to make the goods available at its premises, and the buyer carries cost and risk from there. The tempting wrong answer is D: DDP sits at the opposite end of the Incoterms range, with the seller carrying nearly everything to the buyer's destination."
  },
  "quiz-3-q4": {
    "answer": 1,
    "explanation": "The perfect order rate is 920 divided by 1,000, which is 92 percent. The tempting wrong answer is D: 8 percent is the failure rate, not the success rate the question asks for."
  },
  "quiz-3-q5": {
    "answer": 1,
    "explanation": "KPIs trade off against each other, and a cost gain bought with late and damaged shipments is a worse operation, not a better one, so metrics must be read together. The tempting wrong answer is A: it treats one green number as the whole story, which is exactly the dashboard habit the video warns against."
  },
  "quiz-3-q6": {
    "answer": 1,
    "explanation": "Leading indicators move before the outcome does, so late supplier orders today predict missed deliveries next week while there is still time to act. The tempting wrong answer is A: last quarter's cost is a lagging indicator, useful for reporting but too late to prevent anything."
  },
  "quiz-3-q7": {
    "answer": 1,
    "explanation": "Dual sourcing across regions and targeted buffers for critical parts directly reduce single point of failure risk, which is what stopped production here. The tempting wrong answer is D: a longer contract with the same supplier deepens the dependence that caused the stoppage."
  },
  "quiz-3-q8": {
    "answer": 0,
    "explanation": "The largest supplier provides 8,000 of 10,000 dollars, which is 80 percent, and that concentration means one failure disrupts most of supply. The tempting wrong answer is D: counting suppliers instead of spend share hides the risk, because the other two suppliers are too small to cover a failure."
  },
  "quiz-3-q9": {
    "answer": 1,
    "explanation": "The course treats supplier labor conditions as part of a brand's supply chain responsibility, and continued buying after known audit failures is an active decision with ethical and business consequences. The tempting wrong answer is A: legal employment boundaries do not settle ethical or reputational responsibility for how a product is made."
  },
  "quiz-3-q10": {
    "answer": 1,
    "explanation": "A sudden demand spike and collapse originates on the customer side, so it is a demand side disruption. The tempting wrong answer is A: a port strike feels dramatic, but it blocks supply, which makes it a supply side disruption."
  },
  "final-q1": {
    "answer": 1,
    "explanation": "Household use never changed, so the huge upstream swings came from each tier reacting to fear and orders rather than real demand, the bullwhip pattern. The tempting wrong answer is A: consumer buying doubled briefly, but that small, short change cannot explain five times factory orders."
  },
  "final-q2": {
    "answer": 2,
    "explanation": "Payment for delivered goods is money flow; shipping is goods flow, schedules are information flow, and returns are reverse goods flow. The tempting wrong answer is B: a schedule travels like a message because it is information, not money."
  },
  "final-q3": {
    "answer": 1,
    "explanation": "The weighted forecast is 0.2 times 100, plus 0.3 times 120, plus 0.5 times 110, which is 20 plus 36 plus 55, or 111. The tempting wrong answer is A: 110 is the simple average, which ignores the weights the planner chose."
  },
  "final-q4": {
    "answer": 1,
    "explanation": "Statistical methods need history that a new category does not have, so judgment, comparable products, and test data carry the early forecast until real sales accumulate. The tempting wrong answer is C: waiting a year means launching with no purchasing or capacity plan at all."
  },
  "final-q5": {
    "answer": 1,
    "explanation": "Supplier A totals 20 plus 2 plus 1, or 23 dollars. Supplier B totals 22 plus 0.50 plus 0.20, or 22.70 dollars, so B is lower on total cost despite the higher price. The tempting wrong answer is A: it is the correct total for A but the wrong conclusion, because it never completes the same calculation for B."
  },
  "final-q6": {
    "answer": 1,
    "explanation": "Supplier selection for critical items weighs delivery, service, and quality alongside price, because failures cost more than the price gap. The tempting wrong answer is A: lowest price is one criterion, not a professional rule, and it fails exactly on critical purchases like this one."
  },
  "final-q7": {
    "answer": 1,
    "explanation": "Only costs that change with the decision are relevant: avoidable in house labor, materials, and equipment costs belong in the comparison. The tempting wrong answer is C: sunk costs are already spent and identical under both options, so including them distorts the decision."
  },
  "final-q8": {
    "answer": 1,
    "explanation": "Throughput equals the slowest step, 45 per hour. Raising step 2 to 70 makes step 1 the constraint at 60 per hour, so output rises to 60, not 70 or 90. The tempting wrong answer is A: averaging or adding step capacities never gives line throughput."
  },
  "final-q9": {
    "answer": 1,
    "explanation": "Producing without orders is overproduction, the waste lean attacks first, and big batches mean a defect pattern repeats many times before anyone sees it. The tempting wrong answer is A: quality at the source is a solution, not a problem, and cross-docking is a warehouse flow method."
  },
  "final-q10": {
    "answer": 1,
    "explanation": "Source quality prevents defects where work happens; end inspection detects them afterward, after the company has paid to make good and bad units alike. The tempting wrong answer is D: more end inspection is still inspection, not prevention at the source."
  },
  "final-q11": {
    "answer": 1,
    "explanation": "EOQ equals the square root of (2 times 7,200 times 40, divided by 3), which is the square root of 192,000, about 438 units. The tempting wrong answer is D: 960 comes from errors such as forgetting to divide by holding cost, and it would order far past the balance point."
  },
  "final-q12": {
    "answer": 2,
    "explanation": "Reorder point equals demand during lead time plus safety stock: 20 times 5 equals 100, plus 30, which is 130 units. The tempting wrong answer is B: 100 covers average lead time demand but leaves no buffer, so any delay or demand spike causes a stockout before the order arrives."
  },
  "final-q13": {
    "answer": 1,
    "explanation": "ABC analysis concentrates control effort where the money is: a small share of items usually carries most of the value, while C items get simple, loose controls. The tempting wrong answer is A: equal control sounds fair but spends scarce time counting cheap items as carefully as critical ones."
  },
  "final-q14": {
    "answer": 1,
    "explanation": "Turns equal sales driven flow divided by average inventory, so with flat sales, falling turns mean average inventory rose and cash is tied up longer. The tempting wrong answer is A: faster selling would raise turns, not lower them."
  },
  "final-q15": {
    "answer": 2,
    "explanation": "900 divided by 1,200 equals 75 percent cross-docked. The tempting wrong answer is A: 25 percent is the share that went into storage, the opposite of what was asked."
  },
  "final-q16": {
    "answer": 1,
    "explanation": "For bulky, low value goods, outbound shipping cost and delivery speed dominate, so regional stocking points near customers usually beat one distant site despite duplicated inventory. The tempting wrong answer is A: one site saves facility cost but loses more on long distance deliveries of bulky items."
  },
  "final-q17": {
    "answer": 1,
    "explanation": "A distribution center is a flow through point for receiving, sorting, and shipping, while long term holding is the storage warehouse role. The tempting wrong answer is A: holding for price speculation is not the operating role taught in the course and ties up cash."
  },
  "final-q18": {
    "answer": 2,
    "explanation": "Duty is 5 percent of 10,000, which is 500 dollars. Landed cost is 10,000 plus 1,200 plus 200 plus 500, or 11,900 dollars. The tempting wrong answer is A: it leaves out the duty, which is a real part of what the goods cost by the time they arrive."
  },
  "final-q19": {
    "answer": 1,
    "explanation": "Mode choice weighs freight cost against the cost of lateness; here a launch stockout costs more than the air premium, so paying for speed is the economical decision. The tempting wrong answer is A: cheapest mode is only right when time has little value, which is not true in launch week."
  },
  "final-q20": {
    "answer": 1,
    "explanation": "DDP places maximum responsibility on the seller, including delivery to destination and import duties. The tempting wrong answer is A: that describes EXW, the opposite end of the Incoterms range."
  },
  "final-q21": {
    "answer": 1,
    "explanation": "OTIF counts orders both on time and in full against all orders: 170 divided by 200 equals 85 percent. The tempting wrong answer is A: 90 percent is only the on time rate and ignores the 10 on time orders that were incomplete."
  },
  "final-q22": {
    "answer": 1,
    "explanation": "Turns were 900,000 divided by 150,000, or 6, giving about 61 days. Now turns are 900,000 divided by 300,000, or 3, giving about 122 days. The tempting wrong answer is D: when turns fall, days of inventory rise, because the two measures move in opposite directions."
  },
  "final-q23": {
    "answer": 1,
    "explanation": "Dashboards display data; they do not fix conflicting definitions, wrong codes, or late entry, so data habits come before tooling. The tempting wrong answer is C: more KPIs built on bad data just produce more conflicting numbers."
  },
  "final-q24": {
    "answer": 1,
    "explanation": "Reliability shows up in delivery performance, quality, and lead time consistency measured over time, which is what scorecards track. The tempting wrong answer is A: price alone measures cost, not reliability, and a cheap supplier who delivers late is not reliable."
  },
  "final-q25": {
    "answer": 1,
    "explanation": "Resilience is built before the event: alternate routing, earlier shipments, and backup capacity are the standard moves when a disruption is foreseeable. The tempting wrong answer is A: waiting converts a forecast problem into a peak season stockout, the exact failure the course teaches students to avoid."
  },
  "final-q26": {
    "answer": 1,
    "explanation": "Without mitigation, expected cost is 10 percent of 500,000, or 50,000 dollars. With mitigation, it is 2 percent of 500,000, or 10,000, plus the 30,000 dollar cost, totaling 40,000, so mitigation is cheaper in expectation. The tempting wrong answer is D: it compares the full 500,000 dollar impact as if it were certain, instead of weighting it by probability."
  },
  "final-q27": {
    "answer": 1,
    "explanation": "An environmental claim with no measurement or evidence behind it is greenwashing, and it exposes the company to regulators and to trust loss when checked. The tempting wrong answer is A: a sustainability program is defined by measured performance, not by the claim itself."
  },
  "final-q28": {
    "answer": 1,
    "explanation": "Errors that cancel produce low bias but high absolute error, and operations feel each month's miss individually as stockouts or excess. The tempting wrong answer is A: the zero sum is an arithmetic accident of offsetting misses, not accuracy."
  },
  "final-q29": {
    "answer": 3,
    "explanation": "Total supply chain cost adds product cost and the logistics costs around it: 200,000 plus 30,000 plus 15,000 plus 10,000 equals 255,000 dollars. The tempting wrong answer is A: product cost alone ignores the transport, warehousing, and carrying costs the video includes in supply chain cost."
  },
  "final-q30": {
    "answer": 1,
    "explanation": "The course treats verified labor and environmental performance as part of supplier value, and a small unit premium can be the lower total cost once reputation and disruption risk count. The tempting wrong answer is C: copying another supplier's credentials into marketing is misrepresentation, not a sourcing strategy."
  }
};
