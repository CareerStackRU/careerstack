import "server-only";

/**
 * SERVER-ONLY answer key for the finance-foundations assessments.
 * Generated from the approved question bank. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export const KEY: Record<string, { answer: number; explanation: string }> = {
  "quiz-1-q1": {
    "answer": 1,
    "explanation": "$5,000 growing at 5 percent for 2 years becomes $5,000 x 1.1025 = $5,512.50, which is less than $5,600, so waiting wins. The tempting answer A fails because \"money now is worth more\" is only true after you actually compare the grown value; here growth does not close the gap."
  },
  "quiz-1-q2": {
    "answer": 0,
    "explanation": "PV = $2,000 / 1.08^3 = $2,000 / 1.259712 = $1,587.66. The tempting answer B, $2,519.42, is the future value of $2,000, which runs the calculation in the wrong direction."
  },
  "quiz-1-q3": {
    "answer": 0,
    "explanation": "Higher expected return is compensation for bearing more risk; the two move together across investments. The tempting answer C fails because stock picking cannot remove risk entirely, especially market wide risk."
  },
  "quiz-1-q4": {
    "answer": 1,
    "explanation": "Depreciation reduces accounting profit but no cash leaves the company, so cash flow can be strong while net income is low. The tempting answer A fails because it treats profit as the only measure of health and ignores the profit versus cash distinction."
  },
  "quiz-1-q5": {
    "answer": 2,
    "explanation": "Gross profit is 800 minus 480 = 320; operating income is 320 minus 200 = 120; pretax income is 120 minus 20 = 100; tax is 25 percent of 100 = 25; net income is $75 thousand. The tempting answer A, $100 thousand, stops one step early and forgets the tax."
  },
  "quiz-1-q6": {
    "answer": 3,
    "explanation": "Inventory is an asset, and assets live on the balance sheet. The tempting answers A to C are all income statement items covering a period, while the balance sheet is a snapshot of what is owned and owed."
  },
  "quiz-1-q7": {
    "answer": 0,
    "explanation": "A current ratio below 1 means current liabilities exceed current assets, a classic short term liquidity squeeze, which fits the missed payment. The tempting answer D fails because same industry comparison is exactly what ratios are for."
  },
  "quiz-1-q8": {
    "answer": 2,
    "explanation": "ROE = $120,000 / $800,000 = 15 percent. The tempting answer A, 8 percent, divides net income by revenue, which is the profit margin, not return on equity."
  },
  "quiz-1-q9": {
    "answer": 3,
    "explanation": "Quick ratio = ($450,000 minus $150,000) / $300,000 = 1.0. The tempting answer A, 1.5, is the current ratio, which wrongly counts inventory as immediately available cash."
  },
  "quiz-1-q10": {
    "answer": 2,
    "explanation": "Business models differ, so a healthy level in one industry can signal trouble in another; context gives the number meaning. The tempting answer B fails because extreme ratios can signal problems of their own, such as idle cash or dead inventory, not excellence. ---"
  },
  "quiz-2-q1": {
    "answer": 0,
    "explanation": "Present value of the returns is $7,000 x 3.169865 = $22,189.06; NPV = $22,189.06 minus $20,000 = plus $2,189, so accept. The tempting answer C, plus $8,000, adds the undiscounted cash flows ($28,000 minus $20,000) and ignores the time value of money."
  },
  "quiz-2-q2": {
    "answer": 2,
    "explanation": "An IRR below the hurdle rate means the project earns less than the required return, so its NPV at that rate is negative; reject. The tempting answer A fails because a positive IRR only says the project returns something, not that it returns enough."
  },
  "quiz-2-q3": {
    "answer": 3,
    "explanation": "Payback counts only until the cost is recovered, treats a dollar in year 3 as equal to a dollar today, and ignores later cash flows entirely. The tempting answer B describes NPV and IRR, which do use the cost of capital; payback does not."
  },
  "quiz-2-q4": {
    "answer": 1,
    "explanation": "Price = 40/1.05 + 1,040/1.05^2 = 38.10 + 943.31 = $981.41. The tempting answer A fails because a bond prices at par only when its coupon rate equals the market yield; here the 4 percent coupon is below the 5 percent yield, so the price must fall below par."
  },
  "quiz-2-q5": {
    "answer": 0,
    "explanation": "At $48, the stock trades at a P/E of 15 (48 / 3.20), above the peer average of 12 and above the peer implied value of $38.40, so it looks expensive relative to peers. The tempting answer B reverses the comparison, treating a higher price than the implied value as a bargain."
  },
  "quiz-2-q6": {
    "answer": 2,
    "explanation": "New bonds pay the higher rates, so existing lower coupon bonds must drop in price until their total return competes. The tempting answer B fails because bond prices adjust continuously in the market; waiting for maturity does not freeze them."
  },
  "quiz-2-q7": {
    "answer": 1,
    "explanation": "A limit order sets a maximum price and executes only at $30 or better, which is exactly Jordan's condition, though it may never fill. The tempting answer A fails because a market order buys immediately at the going price near $31, above her limit."
  },
  "quiz-2-q8": {
    "answer": 2,
    "explanation": "Market cap is price times shares: X is $80 x 5 million = $400 million; Y is $20 x 40 million = $800 million, so Y carries the larger weight. The tempting answer A fails because share price alone says nothing about a company's total size."
  },
  "quiz-2-q9": {
    "answer": 1,
    "explanation": "The expense ratio is an annual charge on assets, quietly deducted from fund returns each year, which is why it compounds into a large cost over decades. The tempting answer A fails because the fee is not one time; it is charged every year the investor holds the fund."
  },
  "quiz-2-q10": {
    "answer": 1,
    "explanation": "Index funds must hold the index's members, so inclusion creates mechanical buying demand regardless of anyone's opinion of the company. The tempting answer A fails because secondary market purchases pay other investors, not the company. ---"
  },
  "quiz-3-q1": {
    "answer": 1,
    "explanation": "Expected return = 0.70 x 9% + 0.30 x 3% = 6.3% + 0.9% = 7.2 percent. The tempting answer A, 6.0 percent, is the simple average of 9 and 3, which ignores that most of the money sits in the stock fund."
  },
  "quiz-3-q2": {
    "answer": 2,
    "explanation": "The loss came from an industry specific shock, not a market wide event, which is unsystematic risk, the kind holding many different companies and industries can cushion. The tempting answer A fails because the broad market was flat, so this was not market risk at work."
  },
  "quiz-3-q3": {
    "answer": 3,
    "explanation": "The Sharpe ratio divides excess return (return above the risk free rate) by standard deviation, giving return per unit of risk. The tempting answer B describes correlation, a separate concept used in diversification."
  },
  "quiz-3-q4": {
    "answer": 1,
    "explanation": "After tax cost of debt is 5% x (1 minus 0.20) = 4.0 percent. WACC = 0.50 x 11% + 0.50 x 4.0% = 5.5% + 2.0% = 7.5 percent. The tempting answer A, 8.0 percent, uses the pretax cost of debt and forgets the tax shield."
  },
  "quiz-3-q5": {
    "answer": 1,
    "explanation": "Cash sitting in the bank could be invested or returned to shareholders, so spending it gives up that return; a project must still clear the cost of capital. The tempting answer A is the flaw itself: no interest payment does not mean no cost."
  },
  "quiz-3-q6": {
    "answer": 2,
    "explanation": "The cost of capital blends what lenders and shareholders demand for the risk they bear; a project must beat it to create value. The tempting answer A fails because it counts only debt and ignores the shareholders who also funded the company."
  },
  "quiz-3-q7": {
    "answer": 2,
    "explanation": "Monthly interest = $2,000 x 0.26 / 12 = $43.33. The tempting answer A, $520, is a full year of interest at 26 percent, not one month."
  },
  "quiz-3-q8": {
    "answer": 1,
    "explanation": "Contributing the extra 2 percent earns an instant 100 percent match on those dollars, a return no market investment can promise. The tempting answer C fails because money locked up until retirement is still real money, and leaving the match unclaimed is leaving pay on the table."
  },
  "quiz-3-q9": {
    "answer": 2,
    "explanation": "The target is 3 x $2,400 = $7,200. At $400 per month, $7,200 / $400 = 18 months. The tempting answer B, 12 months, would only save $4,800, two thirds of the target."
  },
  "quiz-3-q10": {
    "answer": 2,
    "explanation": "The match first (an instant 100 percent return), a starter buffer second (so a surprise does not go back on the card), then aggressive repayment of the 25 percent APR balance. The tempting answer B fails because every month spent building the full fund first lets a 25 percent APR balance keep compounding against her. ---"
  },
  "final-q1": {
    "answer": 1,
    "explanation": "FV = $3,000 x 1.07^4 = $3,000 x 1.31079601 = $3,932.39. The tempting answer A, $3,840, uses simple interest ($3,000 x 1.28) and misses the interest earned on interest."
  },
  "final-q2": {
    "answer": 2,
    "explanation": "Compounding pays interest on accumulated interest as well as principal, which is what makes long term growth accelerate. The tempting answer A describes simple interest, the thing compounding is defined against."
  },
  "final-q3": {
    "answer": 3,
    "explanation": "The $7,500 in hand beats the future payment's present value of $7,472.58, so taking the cash today is worth more. The tempting answer A fails because it compares face numbers across different dates without discounting."
  },
  "final-q4": {
    "answer": 0,
    "explanation": "The discount rate is the opportunity cost of capital, the return forgone by not taking the best similar risk alternative. The tempting answer B fails because inflation is only one ingredient in that rate, alongside real return and risk."
  },
  "final-q5": {
    "answer": 2,
    "explanation": "Total assets are 25,000 + 45,000 + 60,000 + 170,000 = $300,000. Equity = assets minus liabilities = $300,000 minus $150,000 = $150,000. The tempting answer A reports total assets, not the owners' residual claim."
  },
  "final-q6": {
    "answer": 3,
    "explanation": "When receivables balloon, sales are recorded before customers pay, so profit can rise while cash drains into unpaid invoices. The tempting answer B fails because depreciation does not explain a receivables surge; it is a noncash charge unrelated to collections."
  },
  "final-q7": {
    "answer": 1,
    "explanation": "Repaying a loan is a financing activity: it changes how the company is funded. The tempting answer A, buying inventory, is an operating activity, part of the day to day business of selling goods."
  },
  "final-q8": {
    "answer": 2,
    "explanation": "Gross profit is $2,000,000 minus $1,300,000 = $700,000; margin = $700,000 / $2,000,000 = 35 percent. The tempting answer A, 65 percent, is the COGS share of revenue, the mirror image of the margin."
  },
  "final-q9": {
    "answer": 1,
    "explanation": "Debt to equity = $600,000 / $400,000 = 1.5. The tempting answer A, 0.67, inverts the fraction and divides equity by liabilities."
  },
  "final-q10": {
    "answer": 3,
    "explanation": "Turnover = COGS / average inventory = $900,000 / $150,000 = 6 times per year. The tempting answer B, 60.8, is roughly the days of inventory held (365 / 6), a related but different measure."
  },
  "final-q11": {
    "answer": 0,
    "explanation": "Falling turnover on flat sales means inventory is growing faster than it sells, a warning sign for weak demand or obsolete stock. The tempting answer C fails because unsold inventory ties up cash and adds storage cost; it is a liquidity drag, not an improvement."
  },
  "final-q12": {
    "answer": 2,
    "explanation": "ROA divides net income by total assets, measuring how hard the asset base works. The tempting answer A computes asset turnover (revenue over assets), which measures sales activity, not profit earned on assets."
  },
  "final-q13": {
    "answer": 2,
    "explanation": "PV = $1,500 x 4.212364 = $6,318.55. The tempting answer A, $7,500, simply adds the five payments without discounting any of them."
  },
  "final-q14": {
    "answer": 1,
    "explanation": "Both projects clear the 10 percent hurdle, and the choice between mutually exclusive projects is made on NPV, the total dollars of value created; B creates $12,000 against A's $5,000. The tempting answer A fails because IRR is a percentage that ignores project scale."
  },
  "final-q15": {
    "answer": 3,
    "explanation": "IRR is defined as the discount rate at which NPV equals zero; above it NPV turns negative, below it positive. The tempting answer A describes the accounting rate of return, a different and weaker measure that ignores the time value of money."
  },
  "final-q16": {
    "answer": 1,
    "explanation": "PV = $5,000 / 1.10^2 = $5,000 / 1.21 = $4,132.23. The tempting answer C, $4,000, subtracts a flat 20 percent, which is not how discounting works; interest compounds."
  },
  "final-q17": {
    "answer": 2,
    "explanation": "P = D1 / (r minus g) = $3.00 / (0.09 minus 0.03) = $3.00 / 0.06 = $50.00. The tempting answer A, $33.33, divides by the required return alone and ignores dividend growth entirely."
  },
  "final-q18": {
    "answer": 3,
    "explanation": "Its 7 percent coupon beats the 5 percent on new bonds, so investors bid its price above face value until its yield matches the market. The tempting answer B fails because a bond trades at par only when its coupon equals the current market yield."
  },
  "final-q19": {
    "answer": 0,
    "explanation": "P/E is price per share divided by earnings per share: the price paid for one dollar of current earnings. The tempting answer D fails because no ratio can guarantee a future return; it is a snapshot of price versus earnings, not a promise."
  },
  "final-q20": {
    "answer": 2,
    "explanation": "Weight = $2 billion / ($2 billion + $3 billion) = 40 percent. The tempting answer A, 50 percent, assumes two stocks always split an index evenly, which is only true of equal weighted indexes."
  },
  "final-q21": {
    "answer": 2,
    "explanation": "A price weighted index responds to share prices, so halving the price halves the stock's pull on the index even though the company is worth exactly what it was before. The tempting answer B fails because it assumes the index cares about total company value; that describes cap weighting, not price weighting."
  },
  "final-q22": {
    "answer": 0,
    "explanation": "A market order prioritizes speed at the best available price; a limit order prioritizes a price boundary and accepts the risk of never filling. The tempting answer B reverses the limit order's nature: it fills only if the market reaches the set price."
  },
  "final-q23": {
    "answer": 1,
    "explanation": "With equal weights and zero correlation, portfolio variance = 0.25 x 0.04 + 0.25 x 0.04 = 0.02, so standard deviation = the square root of 0.02 = 14.14 percent. The tempting answer A, 20 percent, assumes no diversification benefit at all, which would only hold if the assets moved in perfect lockstep."
  },
  "final-q24": {
    "answer": 2,
    "explanation": "A market wide crash is systematic risk, the kind that hits diversified and undiversified portfolios alike. The tempting answer B fails because diversification did its job against company specific risk; it was never able to remove market risk."
  },
  "final-q25": {
    "answer": 3,
    "explanation": "Asset allocation is the division of the portfolio among asset classes, the decision that drives most long term portfolio behavior. The tempting answer A describes security selection, which research shows matters far less than the allocation itself."
  },
  "final-q26": {
    "answer": 2,
    "explanation": "After tax cost of debt = 8% x (1 minus 0.30) = 5.6 percent, because interest is tax deductible. The tempting answer A uses the pretax rate and throws away the tax shield; answer B, 2.4 percent, is the size of the tax saving, not the cost."
  },
  "final-q27": {
    "answer": 1,
    "explanation": "NPV already charges the project the blended cost of all capital, debt and equity together, so how this quarter's funding is raised does not change whether the project creates value. The tempting answer D fails because retained earnings carry an opportunity cost just like new capital; they are not a free pass for weak funding logic."
  },
  "final-q28": {
    "answer": 3,
    "explanation": "Capital budgeting evaluates long term investments such as plants, equipment, and new product lines. The tempting answer A confuses it with the operating budget, the short term spending plan, which is a separate process."
  },
  "final-q29": {
    "answer": 1,
    "explanation": "The full match is 3 percent of $60,000 = $1,800 a year. She contributes $100 x 12 = $1,200, which the employer matches dollar for dollar, so she receives $1,200 and leaves $1,800 minus $1,200 = $600 unclaimed. The tempting answer A fails because the match is capped as a percent of salary; contributing something is not the same as contributing enough."
  },
  "final-q30": {
    "answer": 1,
    "explanation": "Match first for the instant 100 percent return, a small buffer second so surprises do not go back on the card, then aggressive repayment of a 25 percent APR balance. The tempting answer C fails because building the full fund first means many months of paying 25 percent interest with only minimum payments going the other way."
  }
};
