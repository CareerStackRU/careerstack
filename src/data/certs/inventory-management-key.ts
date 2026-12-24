import "server-only";

/**
 * SERVER-ONLY answer key for the inventory-management assessments.
 * Generated from the approved question bank. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export const KEY: Record<string, { answer: number; explanation: string }> = {
  "quiz-1-q1": {
    "answer": 1,
    "explanation": "Stockout cost is item specific: it was high for the promoted cereal and near zero for the slow flavors, so a blanket doubling bought carrying cost and spoilage where no protection was needed. The tempting wrong answer is A: reacting to a stockout is right, but the reaction has to land on the item whose stockout cost justified it."
  },
  "quiz-1-q2": {
    "answer": 2,
    "explanation": "Annual carrying cost equals average inventory value times the carrying rate: 450,000 times 0.22, which is 99,000 dollars. The tempting wrong answer is A: 9,900 comes from using 2.2 percent instead of 22 percent, a decimal slip that understates the cost of stock by a factor of ten."
  },
  "quiz-1-q3": {
    "answer": 1,
    "explanation": "ABC concentrates scarce control effort where the money and the stockout consequences are: the A items. The tempting wrong answer is D: one high service target for everything spends the most buffer money on the items that need it least, which is the blanket policy error in a new form."
  },
  "quiz-1-q4": {
    "answer": 1,
    "explanation": "P plus Q is 48,000 plus 27,000, which is 75,000 dollars, or 75 percent of the 100,000 total, squarely in the A band. The tempting wrong answer is C: adding R takes the group to 87 percent, past the A band and into what should be B territory, diluting the tight control A items are supposed to get."
  },
  "quiz-1-q5": {
    "answer": 2,
    "explanation": "Ordering cost is charged per order, not per unit: five times the deliveries means roughly five times the orders, receipts, and inspections to pay for, traded against the carrying cost saved. The tempting wrong answer is B: annual volume is unchanged, but ordering cost never depended on volume in the first place."
  },
  "quiz-1-q6": {
    "answer": 1,
    "explanation": "The moving average is (300 plus 340 plus 320) divided by 3, which is 960 divided by 3, or 320 units. The tempting wrong answer is D: 340 is the single biggest month, and picking a peak month is not an average at all."
  },
  "quiz-1-q7": {
    "answer": 1,
    "explanation": "A miss that lands in the same direction for six months is bias, a process problem with a process fix; scatter is what safety stock exists to absorb. The tempting wrong answer is A: random error bounces around zero, while this pattern is systematic, and buffering it locks the overstock in place."
  },
  "quiz-1-q8": {
    "answer": 2,
    "explanation": "With no history, statistical methods have nothing to work on, so judgment, comparable products, and test data carry the first estimate, and a modest first buy with a fast review cycle limits the cost of being wrong. The tempting wrong answer is D: a moving average of a product that has never sold is an average of nothing."
  },
  "quiz-1-q9": {
    "answer": 1,
    "explanation": "The stock exists because replenishment timing is unreliable, which is the safety stock function aimed at lead time variability, and what it buys is protection against a line stoppage. The tempting wrong answer is A: batch size is not the driver here; the buffer would be needed even with small, frequent orders, because the wait itself is what swings."
  },
  "quiz-1-q10": {
    "answer": 1,
    "explanation": "A repeating calendar spike is seasonality: the forecast should rise into December through a seasonal index and fall back after, so stock follows the pattern instead of sitting at peak level for twelve months. The tempting wrong answer is A: the flat buffer pays peak carrying cost all year to solve a four week problem."
  },
  "quiz-2-q1": {
    "answer": 1,
    "explanation": "The reorder point covered the average wait and nothing else; lead time variability is a separate exposure with its own term in the safety stock calculation, and ignoring it leaves long lead times unbuffered. The tempting wrong answer is C: order quantity sets how often you order, not how much protection you carry during the wait."
  },
  "quiz-2-q2": {
    "answer": 1,
    "explanation": "The standard deviation of demand during lead time is 12 times the square root of 9, which is 12 times 3, or 36. Safety stock is 1.65 times 36, which is 59.4, about 59 units. The tempting wrong answer is D: 178 multiplies daily sigma by the full 9 days and then by z, treating variability as if it grows in a straight line instead of with the square root of time."
  },
  "quiz-2-q3": {
    "answer": 2,
    "explanation": "Reorder point equals demand during lead time plus safety stock: 50 times 4 is 200, plus 85, which is 285 units. The tempting wrong answer is B: 200 covers the average wait with no buffer at all, so any delay or demand bump stocks the item out."
  },
  "quiz-2-q4": {
    "answer": 1,
    "explanation": "A discount is decided on total annual cost at the quantity it demands: purchase, ordering, and holding, with obsolescence exposure counted honestly. The tempting wrong answer is D: the biggest break is sometimes the right answer, as the video's own worked example shows, but only after the full year is priced, never on unit price alone."
  },
  "quiz-2-q5": {
    "answer": 2,
    "explanation": "EOQ equals the square root of (2 times 18,000 times 45, divided by 3), which is the square root of 540,000, about 735 units. The tempting wrong answer is A: 520 is the square root of 270,000, which is what the formula gives if the factor of 2 is dropped."
  },
  "quiz-2-q6": {
    "answer": 1,
    "explanation": "Under EPQ the stockpile grows only at (p minus d) while the run proceeds, so peak inventory for a run of Q is Q times (1 minus d over p), lower than the Q an instant delivery would stack up; that lower holding cost is what allows the larger economical run. The tempting wrong answer is C: EPQ charges holding cost on that lower average inventory; it does not skip it."
  },
  "quiz-2-q7": {
    "answer": 1,
    "explanation": "The network owns enough units; they are fragmented across levels, each location buffering alone while stock sits where demand is not. Pooling the buffer centrally, or rebalancing placement, protects every store with less total stock. The tempting wrong answer is D: more local stock at every store deepens the duplication that caused the problem."
  },
  "quiz-2-q8": {
    "answer": 1,
    "explanation": "A fixed review interval with a combined order up to target levels is periodic review, and joint replenishment across one supplier's range is exactly where it beats item by item continuous review on cost. The tempting wrong answer is A: checking on a schedule is the definition of periodic review; continuous review watches the position constantly and orders at the reorder point whenever it is hit."
  },
  "quiz-2-q9": {
    "answer": 1,
    "explanation": "The z value is the price tag of a service promise: 1.65 at 95 percent and 2.33 at 99 percent, about 41 percent more buffer for four points of service, applied here to items whose stockouts barely matter. The tempting wrong answer is D: 99 percent is a probability per cycle, not a guarantee; stockouts still occur, just less often."
  },
  "quiz-2-q10": {
    "answer": 0,
    "explanation": "Inventory position was 40 on hand plus 150 on order, which is 190, so the order to reach 300 was 110 units; ordering from the shelf count double bought the inbound delivery. The tempting wrong answer is C: periodic review was not the failure; the arithmetic inside it was."
  },
  "quiz-3-q1": {
    "answer": 1,
    "explanation": "Counts reset the records to true on one day; the error producing processes then refill them at the old rate. Cycle counting paired with root cause work is the course's fix, because it attacks the causes continuously. The tempting wrong answer is D: a bigger version of the same one time correction changes nothing about the three months that follow it."
  },
  "quiz-3-q2": {
    "answer": 2,
    "explanation": "Record accuracy equals exact matches divided by records checked: 218 divided by 250, which is 87.2 percent. The tempting wrong answer is A: 12.8 percent is the error rate, the share that did not match, which is the opposite of what the question asks."
  },
  "quiz-3-q3": {
    "answer": 1,
    "explanation": "Accuracy is created or destroyed at the moment stock moves; a transaction recorded at the point of work, ideally scanned, prevents the error instead of detecting it months later. The tempting wrong answer is C: adjustments from memory are themselves a documented cause of record errors, not a protection against them."
  },
  "quiz-3-q4": {
    "answer": 1,
    "explanation": "The stock's remaining life ends at the redesign, its recovery value falls every month, and carrying cost accrues the whole time, so exiting early at a markdown beats holding for a full price hope. The tempting wrong answer is A: it prices the hope and ignores both the carrying meter and the version change that ends the item's demand."
  },
  "quiz-3-q5": {
    "answer": 1,
    "explanation": "Demand before the replacement is 600 times 10, which is 6,000 units. Excess is 9,000 minus 6,000, which is 3,000 units. The tempting wrong answer is C: 6,000 is the amount that will sell, not the excess; the question asks for the part demand cannot absorb."
  },
  "quiz-3-q6": {
    "answer": 2,
    "explanation": "Excess is location relative: stock that is dead in one store is full price merchandise in another, so a transfer recovers the most value and should be checked before any markdown or disposal route. The tempting wrong answer is A: markdown is the right tool when the item is slow everywhere, and using it first here gives away margin on stock that did not need discounting."
  },
  "quiz-3-q7": {
    "answer": 1,
    "explanation": "Turns, fill rate, and expedite cost are one story: the cut traded service for speed and paid for the difference in emergency freight. The tempting wrong answer is A: it reads the single improved number as the result, which is exactly the dashboard habit the course warns against."
  },
  "quiz-3-q8": {
    "answer": 2,
    "explanation": "GMROI equals gross margin divided by average inventory: 1,800,000 divided by 900,000, which is 2.0. The tempting wrong answer is A: 0.5 inverts the division, and it would mean each dollar of inventory returns only fifty cents of margin, the opposite of this retailer's position."
  },
  "quiz-3-q9": {
    "answer": 1,
    "explanation": "Improvement works on drivers: a 20 percent low bias and 88 percent records mean the system understates demand and misstates stock, so added buffer gets spent in the wrong places. The tempting wrong answer is A: safety stock is sized from variability around an honest forecast and fired by accurate records; with both broken, more stock is a more expensive version of the same failure."
  },
  "quiz-3-q10": {
    "answer": 1,
    "explanation": "Any single metric tied to money will be optimized at the expense of its unmeasured partners; pairing turns with service metrics in one reviewed set is what keeps the improvement real. The tempting wrong answer is C: days on hand is the same information as turns inverted, and it can be gamed in exactly the same ways."
  },
  "final-q1": {
    "answer": 1,
    "explanation": "Production economics want long campaigns and customers want small daily amounts; decoupling stock is what lets both sides run at their natural speed. The tempting wrong answer is C: nothing in the scenario involves supplier unreliability, and safety stock is sized against variability, not against a rhythm mismatch."
  },
  "final-q2": {
    "answer": 2,
    "explanation": "Ordering cost is 24 times 85, which is 2,040 dollars. Holding cost is 3,400 times 4.20, which is 14,280 dollars. Total relevant cost is 2,040 plus 14,280, which is 16,320 dollars. The tempting wrong answer is B: it prices only the holding line and forgets the orders, which is how stock policies get misjudged one cost at a time."
  },
  "final-q3": {
    "answer": 1,
    "explanation": "Lost future business and goodwill are real costs that resist exact measurement, so the practical method is to choose the protection level deliberately and let the safety stock math convert it into stock and dollars. The tempting wrong answer is A: stockouts are managed precisely because they are costly, not because they are negligible."
  },
  "final-q4": {
    "answer": 1,
    "explanation": "Annual dollar usage: X is 5,000 times 3, which is 15,000 dollars. Y is 400 times 90, which is 36,000 dollars. Z is 12,000 times 0.80, which is 9,600 dollars. Y ranks first on money despite moving the fewest units. The tempting wrong answer is D: unit volume is the classic ABC trap, and it would give the tightest control to the cheapest stock in the building."
  },
  "final-q5": {
    "answer": 1,
    "explanation": "ABC spends scarce attention where value and stockout cost concentrate, and pays for it by simplifying the C tail, where elaborate control costs more than the stock is worth. The tempting wrong answer is D: chasing the most recent stockout is recency, not classification, and it leaves the system as unbalanced as before."
  },
  "final-q6": {
    "answer": 1,
    "explanation": "Dollar class says how much attention the item deserves; demand pattern says which tools work. Intermittent demand breaks averages and standard lot formulas, so the treatment is judgment, review, and buffer logic suited to bursts. The tempting wrong answer is C: low frequency does not make an expensive, line stopping part a C item; class follows annual dollar usage and consequence."
  },
  "final-q7": {
    "answer": 1,
    "explanation": "A launch forecast is an estimate with no data behind it, so the defense is a small commitment and a fast correction loop, not confidence. The tempting wrong answer is A: the error itself is normal, but the size of the first commitment is a choice, and that choice is what turned an ordinary forecast miss into a warehouse of aging stock."
  },
  "final-q8": {
    "answer": 1,
    "explanation": "Known future events are judgmental information the statistical method cannot see: adjust for the promotion, stock ahead of it, and mark the period so the spike does not corrupt later forecasts. The tempting wrong answer is A: a moving average reacts only after the promotion weeks have already stocked out and then overcorrects when they end."
  },
  "final-q9": {
    "answer": 1,
    "explanation": "The absolute percentage errors are 20 over 220, about 9.1 percent; 10 over 240, about 4.2 percent; and 30 over 330, about 9.1 percent. Their average is about 7.45 percent, which rounds to 7.5 percent. The tempting wrong answer is D: 22.5 percent is roughly the sum of the three errors, not their mean; MAPE is an average."
  },
  "final-q10": {
    "answer": 1,
    "explanation": "Safety stock is variability converted into units, and forecast error is how the planner measures that variability (MAD feeding sigma), so error size directly sets buffer size at any service level. The tempting wrong answer is A: lead time matters, but it multiplies the variability; it does not replace it."
  },
  "final-q11": {
    "answer": 2,
    "explanation": "With lead time variability only, the standard deviation of demand during lead time is average daily demand times sigma L: 60 times 2, which is 120. Safety stock is 1.28 times 120, which is 153.6, about 154 units. The tempting wrong answer is B: 120 is the variability itself before the service factor is applied, so it understates the buffer the 90 percent target requires."
  },
  "final-q12": {
    "answer": 1,
    "explanation": "The two service measures count different things: cycles versus units. Large orders failing inside otherwise clean cycles is exactly the blind spot fill rate exists to expose. The tempting wrong answer is A: it assumes the two measures are interchangeable, which is the confusion that produced the misleading report."
  },
  "final-q13": {
    "answer": 1,
    "explanation": "Variability accumulates with the square root of the exposure window: 18 days versus 2 days is nine times the time and about three times the standard deviation, so about three times the safety stock. The tempting wrong answer is D: nine times would be true only if variability grew in a straight line with time, which double counts days that partly offset each other."
  },
  "final-q14": {
    "answer": 1,
    "explanation": "A cycle service level is a probability per replenishment cycle: at 95 percent, about 5 cycles in 100 should expect a stockout event, by design. The tempting wrong answer is A: treating a probability as a guarantee is how service targets get promised to customers in a form operations never agreed to."
  },
  "final-q15": {
    "answer": 1,
    "explanation": "The base term is the square root of (2 times 24,000 times 120, divided by 4), which is the square root of 1,440,000, or 1,200. The production factor is the square root of (300 divided by 204), about 1.213. EPQ is 1,200 times 1.213, about 1,455 units. The tempting wrong answer is A: 1,200 is the plain EOQ, which ignores that stock builds gradually while the line runs."
  },
  "final-q16": {
    "answer": 1,
    "explanation": "The discount decision is a total cost decision: at the discount quantity, holding and obsolescence belong on the same page as the price saving. The tempting wrong answer is A: another supplier's price says nothing about what the chosen quantity costs to hold and strand."
  },
  "final-q17": {
    "answer": 1,
    "explanation": "EOQ balances ordering against holding under steady demand; a seasonal pattern violates that premise, so the fixed quantity is wrong in both halves of the year. The tempting wrong answer is D: EOQ is a model with stated assumptions, and using it where its core assumption fails is a method error, not bad luck."
  },
  "final-q18": {
    "answer": 2,
    "explanation": "Purchase cost is 5,000 times 16, which is 80,000 dollars. Ordering cost is 5 orders times 50, which is 250 dollars. Holding cost uses H of 25 percent of 16 dollars, which is 4 dollars, on average inventory of 500 units: 2,000 dollars. Total is 80,000 plus 250 plus 2,000, which is 82,250 dollars. The tempting wrong answer is A: 80,250 forgets the holding cost entirely, which is precisely the line discount decisions most often drop."
  },
  "final-q19": {
    "answer": 1,
    "explanation": "The protection period is 14 plus 5, which is 19 days. Expected demand is 30 times 19, which is 570 units. The order up to level is 570 plus the given safety stock of about 50, which is 620. Inventory position is 390 plus 120, which is 510. The order is 620 minus 510, which is 110 units. The tempting wrong answer is C: 230 orders against the shelf alone and double buys the 120 units already on order."
  },
  "final-q20": {
    "answer": 1,
    "explanation": "Joint replenishment on a periodic rhythm turns 40 trickling shipments into one planned delivery, sharing the fixed costs that made the separate schedules expensive. The tempting wrong answer is C: a year of everything trades the freight problem for a holding and obsolescence problem many times its size."
  },
  "final-q21": {
    "answer": 1,
    "explanation": "Fixed rhythm, variable quantity, target level: that is the P system, and the changing quantity is the visible signature. The tempting wrong answer is A: that describes continuous review with a fixed order quantity, the opposite pairing of what is fixed and what varies."
  },
  "final-q22": {
    "answer": 1,
    "explanation": "The records are symptoms; unrecorded damage and unchecked receiving are the disease. Fixing the transactions at the point of work stops new errors, while counting alone just re-measures them. The tempting wrong answer is A: daily counting of one aisle is a permanent tax paid to avoid a one time process fix, and the errors would continue everywhere else."
  },
  "final-q23": {
    "answer": 0,
    "explanation": "Accuracy is 414 divided by 450, which is 92 percent: respectable, but under the 95 percent benchmark the course uses for strong operations, so the remaining error causes are still worth hunting. The tempting wrong answer is C: 8 percent is the error share, not the accuracy, and reporting it as accuracy would invert the warehouse's real position."
  },
  "final-q24": {
    "answer": 1,
    "explanation": "Cycle counting's advantage is timing and causation: small counts during operations, weighted toward A items, keep records continuously close and let each variance be traced while people still remember the transaction. The tempting wrong answer is A: labor matters, but a cheaper version of a decaying annual correction would still decay; the point is the continuous loop."
  },
  "final-q25": {
    "answer": 2,
    "explanation": "The stock cost 1,500 times 28, which is 42,000 dollars. The liquidator returns 1,500 times 6, which is 9,000 dollars. The loss recognized is 42,000 minus 9,000, which is 33,000 dollars. The tempting wrong answer is D: 42,000 is the full cost with no recovery counted, which overstates the loss once the salvage value is real."
  },
  "final-q26": {
    "answer": 1,
    "explanation": "People optimize what they are measured on: a price only incentive made the total cost of the decision invisible, so the system got exactly the behavior it paid for. The tempting wrong answer is A: the discount was real; the failure was evaluating it on one line of the cost page."
  },
  "final-q27": {
    "answer": 1,
    "explanation": "Months of supply against remaining life, plus no movement flags, surfaces problem stock while exits still have value; every other option discovers it after the value is gone. The tempting wrong answer is A: the annual count is the latest possible warning, and by then the recovery options have usually narrowed to liquidation or scrap."
  },
  "final-q28": {
    "answer": 2,
    "explanation": "Turns equal 14,600,000 divided by 2,000,000, which is 7.3. Days of inventory on hand equal 365 divided by 7.3, which is 50 days. The tempting wrong answer is D: it pairs the right turns with the days figure that belongs to 5 turns, a reminder that the two measures are inverses and must be computed, not remembered in pairs."
  },
  "final-q29": {
    "answer": 1,
    "explanation": "Improvement starts at the driver: biased forecasts understate what to buy and 88 percent records misstate what is on hand, so the buffer increase would be spent through a broken system. Pilot the fixes on A items, then judge on the full KPI set. The tempting wrong answer is A: stock is the symptom treatment; with these two drivers unfixed, stockouts persist at a higher inventory bill."
  },
  "final-q30": {
    "answer": 1,
    "explanation": "The pair works because the metrics trade off: one can only be improved dishonestly at the other's expense, and reviewing them together makes the trade visible in the same meeting. The tempting wrong answer is C: fill rate can be gamed too, by narrowing what counts as demand; the protection is the pairing and the review, not any single pure metric."
  }
};
