import "server-only";

/**
 * SERVER-ONLY answer key for the financial-statement-analysis-and-modeling assessments.
 * Generated from the approved question bank. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export const KEY: Record<string, { answer: number; explanation: string }> = {
  "quiz-1-q1": {
    "answer": 1,
    "explanation": "Normalizing removes the one off gain, after tax, so the comparison reflects the business that repeats. The tempting answer A fails because audited means the numbers follow the rules, not that they are all recurring; a real gain can still be a nonrecurring one."
  },
  "quiz-1-q2": {
    "answer": 1,
    "explanation": "The gain added $800,000 x (1 minus 0.25) = $600,000 to net income, so normalized net income is 6,000,000 minus 600,000 = $5,400,000. The tempting answer A subtracts the full pretax $800,000, forgetting the gain was taxed."
  },
  "quiz-1-q3": {
    "answer": 2,
    "explanation": "Growth rates and multiples built on unadjusted earnings inherit the one off items and misstate the repeatable business. The tempting answer D fails because normalization cuts both ways; removing a one time charge raises earnings, removing a one time gain lowers them."
  },
  "quiz-1-q4": {
    "answer": 1,
    "explanation": "With margin down and turnover flat, the multiplier did the work: more debt per dollar of equity lifted ROE while adding fixed obligations. The tempting answer A fails because a higher ROE alone says nothing about how it was produced."
  },
  "quiz-1-q5": {
    "answer": 2,
    "explanation": "ROE = 0.08 x 1.5 x 2.0 = 0.24, or 24 percent. The tempting answer B, 12 percent, multiplies only margin and turnover and drops the leverage term."
  },
  "quiz-1-q6": {
    "answer": 1,
    "explanation": "Cash conversion cycle = DIO plus DSO minus DPO = 60 plus 45 minus 40 = 65 days. The tempting answer C adds the payables days instead of subtracting them; payables are the one part of the cycle where someone else funds you."
  },
  "quiz-1-q7": {
    "answer": 2,
    "explanation": "A typed constant inside a formula cannot be seen from the inputs, cannot be changed in one place, and here is not even consistent across copies. The tempting answer A fails because the seconds saved are repaid the first time the assumption changes and one copy is missed."
  },
  "quiz-1-q8": {
    "answer": 1,
    "explanation": "Central inputs make the model update from one change and give reviewers a single audit point. The tempting answer A fails because neatness is a side benefit; the real stakes are correctness and auditability."
  },
  "quiz-1-q9": {
    "answer": 3,
    "explanation": "8,250,000 minus 8,190,000 = 60,000, and a balance check has exactly one passing value: zero. The tempting answer A fails because a small imbalance is still a broken link somewhere, and the broken link corrupts outputs beyond the $60,000 itself."
  },
  "quiz-1-q10": {
    "answer": 1,
    "explanation": "Revenue is the base on an income statement, so each line becomes a share of sales and structure becomes comparable across sizes. The tempting answer A uses total assets, which is the base for a common-size balance sheet, not the income statement. ---"
  },
  "quiz-2-q1": {
    "answer": 2,
    "explanation": "Drivers turn one unarguable number into two arguable ones: volume can be checked against the market, price against competitors and contracts. The tempting answer A fails because flat growth can understate just as easily; the flaw is opacity, not direction."
  },
  "quiz-2-q2": {
    "answer": 3,
    "explanation": "Units: 50,000 x 1.04 = 52,000. Price: $40 x 1.02 = $40.80. Revenue: 52,000 x $40.80 = $2,121,600. The tempting answer C rounds the compounding away; the two growth rates multiply (1.04 x 1.02 = 1.0608), they do not add."
  },
  "quiz-2-q3": {
    "answer": 0,
    "explanation": "Gross profit = 42 percent x $2,121,600 = $891,072. The tempting answer B applies last year's 45 percent margin, which is exactly the change the question told you about."
  },
  "quiz-2-q4": {
    "answer": 1,
    "explanation": "If COGS grows at revenue's rate, gross margin is frozen by construction and the model can never express a margin view. The tempting answer D invents a rule; the requirement comes from honest modeling, not tax law."
  },
  "quiz-2-q5": {
    "answer": 1,
    "explanation": "Receivables are created by sales on credit, so a flat balance against 15 percent revenue growth quietly assumes customers suddenly pay far faster, and the missing receivable growth inflates forecast cash. The tempting answer A fails because DSO exists precisely because receivables track revenue."
  },
  "quiz-2-q6": {
    "answer": 2,
    "explanation": "Ending net PP&E = 2,300,000 plus 350,000 minus 275,000 = $2,375,000. The tempting answer D adds depreciation instead of subtracting it; depreciation reduces the asset's book value."
  },
  "quiz-2-q7": {
    "answer": 0,
    "explanation": "Inventory sits on the shelf at what it cost, and COGS is the cost based flow through it, so the days ratio compares like with like. The tempting answer C fails on its face, since COGS is normally smaller than revenue; that is what gross profit means."
  },
  "quiz-2-q8": {
    "answer": 1,
    "explanation": "One schedule, three statements: ending PP&E to the balance sheet, depreciation to the income statement, capex to investing cash flow. The tempting answer C fails because the debt schedule is a separate roll-forward that drives interest, and nothing in the PP&E schedule replaces it."
  },
  "quiz-2-q9": {
    "answer": 3,
    "explanation": "A break that grows every year lives in something that rolls: a schedule that stops after year one or a formula that was never copied across. The tempting answer A fails because the historical statements are actuals; they cannot cause a forecast year drift."
  },
  "quiz-2-q10": {
    "answer": 1,
    "explanation": "Operating cash flow = 750,000 plus 120,000 minus 45,000 plus 30,000 = $855,000. The tempting answer A subtracts the payables increase; when payables grow, the company kept cash by paying later, so it is a source of cash, not a use. ---"
  },
  "quiz-3-q1": {
    "answer": 1,
    "explanation": "Six straight misses in the same direction at the same size is a pattern, not luck; bias that stable can be measured and corrected. The tempting answer D fails because random error scatters around the actual instead of landing on the same side every time."
  },
  "quiz-3-q2": {
    "answer": 1,
    "explanation": "Error = (800 minus 760) / 760 = 40 / 760 = 5.26 percent overforecast. The tempting answer A divides by the forecast (40 / 800 = 5.0 percent); errors are measured against the actual, the thing you were trying to predict."
  },
  "quiz-3-q3": {
    "answer": 1,
    "explanation": "Signed errors cancel: plus 15 and minus 15 average to zero bias while each miss was large, which is exactly what a 14 percent MAPE records. The tempting answer A fails because the two measures answer different questions, size versus direction, and both can be right at once."
  },
  "quiz-3-q4": {
    "answer": 2,
    "explanation": "She wants the distribution of outcomes under different conditions, not a false point estimate. The tempting answer A fails because more precision on one scenario does nothing to answer her question about a softer economy."
  },
  "quiz-3-q5": {
    "answer": 0,
    "explanation": "Gross profit = 30 percent x $4,000,000 = $1,200,000. Operating income = 1,200,000 minus 1,100,000 = $100,000. The tempting answer B keeps a healthier margin (it uses 38 percent: 1,520,000 minus 1,100,000 = 420,000); the bear case specifies margin compression, and skipping it skips the bear."
  },
  "quiz-3-q6": {
    "answer": 2,
    "explanation": "One point of margin on $8,000,000 of revenue is 1 percent x 8,000,000 = $80,000, and with everything else fixed it flows straight to operating income. The tempting answer D confuses a percentage point with the whole revenue base times ten; the tempting answer B halves it without cause."
  },
  "quiz-3-q7": {
    "answer": 1,
    "explanation": "Scenarios are coherent multi driver stories; sensitivities isolate one input's power. The tempting answer A has the two exactly backwards."
  },
  "quiz-3-q8": {
    "answer": 2,
    "explanation": "Terminal value is usually the largest part of a DCF, and a 4 percent perpetual growth rate implies the company eventually becomes larger than the economy that contains it. The tempting answer D fails because the market price aggregates thousands of judgments; a student model disagreeing by 3x is a reason to audit the model first."
  },
  "quiz-3-q9": {
    "answer": 1,
    "explanation": "PV = 340,000 / 1.10^2 = 340,000 / 1.21 = $280,990 (rounded). The tempting answer C discounts only one year (340,000 / 1.10 = 309,090); the tempting answer A discounts three years (340,000 / 1.331 = about 255,450)."
  },
  "quiz-3-q10": {
    "answer": 1,
    "explanation": "Independent methods disagreeing is diagnostic: the gap points at the assumption doing the damage. The tempting answer A fails because multiples carry the market's mood and accounting differences; neither method is automatically the accurate one. ---"
  },
  "final-q1": {
    "answer": 1,
    "explanation": "Normalization strips out items that will not repeat, on an after tax basis, leaving the earnings of the ongoing business. The tempting answer C fails because averaging blends good and bad years without identifying which items do not belong in either."
  },
  "final-q2": {
    "answer": 3,
    "explanation": "The charge sits above operating income and is stated pretax, so underlying operating income = 1,200,000 plus 150,000 = $1,350,000. The tempting answer C tax adjusts the add back (1,200,000 plus 112,500), but operating income is a pretax line; the tax effect belongs further down, in net income."
  },
  "final-q3": {
    "answer": 1,
    "explanation": "The gain is real but it is not operations, so after tax it comes out of a comparison of operating businesses. The tempting answer A fails because \"part of business\" is doing quiet work there: selling a surplus factory happens, but it is not the manufacturing business being compared."
  },
  "final-q4": {
    "answer": 2,
    "explanation": "Five straight years at a similar size is a pattern of operations, whatever the label says; the label is management's, the repetition is the analyst's evidence. The tempting answer A fails because it lets the label overrule the record."
  },
  "final-q5": {
    "answer": 2,
    "explanation": "3,900,000 / 6,000,000 = 65 percent. The tempting answer A, 35 percent, is the gross margin, which is what remains after COGS, not COGS itself."
  },
  "final-q6": {
    "answer": 2,
    "explanation": "ROE = 0.10 x 0.8 x 2.5 = 0.20, or 20 percent. The tempting answer D multiplies margin and leverage but forgets turnover entirely (0.10 x 2.5 = 25 percent); all three DuPont terms must be present and multiplied."
  },
  "final-q7": {
    "answer": 1,
    "explanation": "Profit is recorded at sale; cash returns only after inventory is sold and receivables are collected, and that round trip now takes 70 days instead of 40. The tempting answer C has the direction wrong: slower payment to suppliers (higher DPO) shortens the cycle and helps cash; it is DIO and DSO that trap it."
  },
  "final-q8": {
    "answer": 3,
    "explanation": "DuPont is a diagnostic: it separates profitability, efficiency, and financing so the analyst can price the risk of how the ROE was earned. The tempting answer A fails because the decomposition returns the identical ROE; it adds insight, not accuracy."
  },
  "final-q9": {
    "answer": 2,
    "explanation": "One input home per assumption, consistent formulas, and live checks are the conventions that make a model auditable. The tempting answer B fails because a formula that changes across a row is precisely where hidden breaks live."
  },
  "final-q10": {
    "answer": 1,
    "explanation": "The components sum to 215,000 plus 340,000 plus 95,000 = 650,000, against a printed total of 640,000, a discrepancy of $10,000. The tempting answer D is the component sum itself, not the discrepancy the question asks for."
  },
  "final-q11": {
    "answer": 2,
    "explanation": "The assumption existed in several invisible copies, so editing one left the others stale. The tempting answer A fails because the software computed exactly what each copy told it to; the defect was structural, not technical."
  },
  "final-q12": {
    "answer": 2,
    "explanation": "Revenue = $12 x 90,000 = $1,080,000. The tempting answer B is an arithmetic slip (it prices 84,000 units); the tempting answer D prices the product at $20 instead of $12."
  },
  "final-q13": {
    "answer": 1,
    "explanation": "Gross profit = 35 percent x $5,600,000 = $1,960,000. The tempting answer D, $3,640,000, is COGS (65 percent), the complement of the margin, not the profit."
  },
  "final-q14": {
    "answer": 1,
    "explanation": "Subscriber count, price, and churn are the actual mechanics of subscription revenue, so the forecast can be debated driver by driver. The tempting answer A fails because a blended growth rate hides churn entirely, the single most important force in the business."
  },
  "final-q15": {
    "answer": 2,
    "explanation": "Drivers turn a conclusion into an argument that can be examined piece by piece, and they are what scenarios flex. The tempting answer D fails because no structure guarantees accuracy; drivers only guarantee that the assumptions are visible."
  },
  "final-q16": {
    "answer": 2,
    "explanation": "DSO = 600,000 / 7,300,000 x 365 = 30 days (daily sales are 7,300,000 / 365 = 20,000, and 600,000 / 20,000 = 30). The tempting answer D, 36.5 days, comes from rounding receivables to a tenth of revenue and taking a tenth of the year; the real share is about 8.2 percent, and the days formula punishes the rounding."
  },
  "final-q17": {
    "answer": 1,
    "explanation": "Depreciation spreads each asset's cost over its life, so this year's capex contributes only a part year slice now and full charges later; the schedule shows exactly that. The tempting answer A fails because it assumes depreciation tracks spending one for one, which would expense assets immediately, the opposite of what depreciation is."
  },
  "final-q18": {
    "answer": 1,
    "explanation": "The cash is not gone, it is parked inside receivables and inventory the business now owns; until those convert back, the bank balance is lower. The tempting answer A fails because working capital changes are balance sheet movements, not expenses; they reach cash without passing through net income."
  },
  "final-q19": {
    "answer": 1,
    "explanation": "Ending cash = 90,000 plus 420,000 minus 150,000 minus 110,000 = $250,000. The tempting answer D adds all three flows as positives, ignoring that investing and financing were outflows."
  },
  "final-q20": {
    "answer": 1,
    "explanation": "The loop is circularity, and the professional fixes are deliberate and documented: interest on beginning balances, or an iteration switch the modeler controls. The tempting answer A is the one forbidden move: a plug forces balance by hiding the error instead of resolving it."
  },
  "final-q21": {
    "answer": 2,
    "explanation": "A drift that starts after year 1 points at something built once and not rolled: a schedule ending early, a formula never copied across, a link covering one column. The tempting answer A fails because the model balances on the historicals, which proves those links work."
  },
  "final-q22": {
    "answer": 1,
    "explanation": "Operating cash flow = 400,000 plus 60,000 minus 25,000 = $435,000. The tempting answer C forgets the working capital use of cash entirely; the tempting answer A subtracts depreciation instead of adding it back."
  },
  "final-q23": {
    "answer": 1,
    "explanation": "Overshoot = (1,045 minus 950) / 950 = 95 / 950 = 10 percent. The tempting answer A divides by the forecast (95 / 1,045 = 9.09 percent); errors are measured against the actual."
  },
  "final-q24": {
    "answer": 2,
    "explanation": "Errors that repeat in a pattern are a missing structure in the forecast, and seasonality is that structure. The tempting answer D hides the error inside an annual total while leaving every monthly decision, staffing, stocking, cash, just as wrong."
  },
  "final-q25": {
    "answer": 1,
    "explanation": "Bias is the average signed error and accuracy is the average size; offsetting errors give the first without the second. The tempting answer A treats two different measurements as one word."
  },
  "final-q26": {
    "answer": 0,
    "explanation": "Expenses rise by 5 percent x 1,000,000 = 50,000, so operating income falls to 600,000 minus 50,000 = $550,000. The tempting answer B takes 5 percent of operating income (30,000) as the expense increase; the percentage applies to the expense base, not to the result."
  },
  "final-q27": {
    "answer": 1,
    "explanation": "A data table recalculates one output across combinations of two inputs, which is how joint driver risk gets seen. The tempting answer D names a different tool: a roll-forward tracks a balance over time, it does not grid two drivers."
  },
  "final-q28": {
    "answer": 1,
    "explanation": "Consistency means the drivers obey the story's economics together, not that they move in lockstep percentages. The tempting answer A fails because uniform percentages are usually the least realistic combination of all."
  },
  "final-q29": {
    "answer": 3,
    "explanation": "Terminal value = 500,000 x 1.03 / (0.11 minus 0.03) = 515,000 / 0.08 = $6,437,500. The tempting answer C divides by 0.08 but forgets to grow the cash flow one more year; the tempting answer A skips the growth adjustment in the denominator as well (500,000 / 0.11)."
  },
  "final-q30": {
    "answer": 1,
    "explanation": "A model that disagrees with the market by 3x is evidence about the model first: its terminal and discount assumptions are where the value lives, so they get audited first. The tempting answer A reverses the burden of proof; markets can be wrong, but the claim requires the model to survive audit before it is believed. ---"
  }
};
