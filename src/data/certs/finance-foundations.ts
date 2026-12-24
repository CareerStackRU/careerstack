/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-finance/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in finance-foundations-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "How Money and Markets Work",
    "youtubeId": null,
    "coreConcepts": [
      "Finance is the study of how people and companies decide what to do with money over time: raise it, invest it, spend it, and get it back with a return.",
      "A dollar today is worth more than a dollar next year, because today's dollar can be invested and grow. This is the time value of money, the single most important idea in the course.",
      "Future value (FV) moves money forward: FV = PV x (1 + r)^n, where r is the rate per period and n is the number of periods.",
      "Present value (PV) moves money backward: PV = FV / (1 + r)^n. Discounting is just future value run in reverse.",
      "Compounding means earning interest on interest already earned. Over long horizons, compounding does most of the work.",
      "Risk and return travel together. Investments that promise higher expected returns expose the investor to a wider range of outcomes, including losses.",
      "Financial markets connect savers (who have extra money) with borrowers and companies (who need money), and set the prices, interest rates, at which money changes hands."
    ],
    "keyTerms": [
      {
        "term": "Principal",
        "definition": "the original amount of money invested or borrowed, before any interest."
      },
      {
        "term": "Interest rate",
        "definition": "the price of borrowing money, expressed as a percent per period."
      },
      {
        "term": "Compounding",
        "definition": "earning interest on both the principal and on interest already earned."
      },
      {
        "term": "Discounting",
        "definition": "computing what a future amount is worth today."
      },
      {
        "term": "Risk",
        "definition": "the chance that an investment's actual return differs from what was expected, including the chance of loss."
      },
      {
        "term": "Return",
        "definition": "the gain or loss on an investment over a period, usually expressed as a percent of the amount invested."
      },
      {
        "term": "Liquidity",
        "definition": "how quickly an asset can be turned into cash without a big loss in value."
      }
    ],
    "anchorExample": "You invest $1,000 at 6 percent per year for 5 years. Year by year growth factor: 1.06^5 = 1.338226 (rounded). FV = $1,000 x 1.338226 = $1,338.23. Total interest earned: $338.23. Simple interest would have paid only 5 x $60 = $300, so compounding added $38.23.",
    "walkAway": [
      "Every finance decision is a comparison of money at different points in time, so convert everything to the same date before comparing.",
      "Compounding is why starting early beats investing more later.",
      "Higher expected return always comes with higher risk. Anyone promising high return with no risk is selling something false."
    ]
  },
  {
    "video": 2,
    "title": "Reading Financial Statements",
    "youtubeId": null,
    "coreConcepts": [
      "Companies report their finances in three linked statements. Together they answer three questions: Did it make money? What does it own and owe? Where did the cash go?",
      "The income statement covers a period (a quarter, a year). Revenue minus expenses equals net income. It is built on accrual accounting, so it records sales when earned, not when cash arrives.",
      "The balance sheet is a snapshot at one date. Assets = Liabilities + Equity. It must balance by construction.",
      "The cash flow statement tracks actual cash in and out, split into operating, investing, and financing activities.",
      "The statements connect: net income flows into equity on the balance sheet, and the cash flow statement explains why the cash balance changed.",
      "Depreciation spreads the cost of a long lived asset across its useful life. It reduces net income but is not a cash payment, which is why profitable companies can still run out of cash and unprofitable looking ones can generate plenty."
    ],
    "keyTerms": [
      {
        "term": "Revenue",
        "definition": "the total value of goods and services sold during a period."
      },
      {
        "term": "COGS (cost of goods sold)",
        "definition": "the direct costs of producing what was sold."
      },
      {
        "term": "Gross profit",
        "definition": "revenue minus COGS."
      },
      {
        "term": "Operating income",
        "definition": "gross profit minus operating expenses such as salaries, rent, and marketing."
      },
      {
        "term": "Net income",
        "definition": "what remains after all expenses, interest, and taxes. The bottom line."
      },
      {
        "term": "Assets",
        "definition": "what the company owns or controls that has value."
      },
      {
        "term": "Liabilities",
        "definition": "what the company owes to others."
      },
      {
        "term": "Equity",
        "definition": "the owners' residual claim: assets minus liabilities."
      },
      {
        "term": "Depreciation",
        "definition": "an accounting charge that spreads an asset's cost over its useful life; not a cash outflow."
      }
    ],
    "anchorExample": "One year for a small company (thousands of dollars): Income statement: Revenue 500, COGS 300, gross profit 200. Operating expenses 120, so operating income 80. Interest 10, pretax income 70. Tax at 20 percent is 14. Net income = 56. Balance sheet: cash 40, accounts receivable 60, inventory 90, equipment 310. Total assets 500. Accounts payable 50, debt 150, total liabilities 200. Equity 300. Check: 200 + 300 = 500. It balances. Cash flow, simplified: start with net income 56, add back depreciation 30 (a noncash charge inside the expenses above), giving about 86 of operating cash flow before working capital changes. Cash generated is higher than profit because depreciation never left the bank account.",
    "walkAway": [
      "Profit is an opinion shaped by accounting rules; cash is a fact. Read both.",
      "The balance sheet always balances: Assets = Liabilities + Equity.",
      "Net income is the bridge between the income statement and the balance sheet's equity."
    ]
  },
  {
    "video": 3,
    "title": "Ratio Analysis",
    "youtubeId": null,
    "coreConcepts": [
      "A ratio turns two statement numbers into one comparable figure, so companies of different sizes can be compared to each other and to their own past.",
      "Liquidity ratios ask whether the company can pay bills due soon. Current ratio = current assets / current liabilities. Quick ratio removes inventory from current assets, because inventory is the hardest current asset to turn into cash quickly.",
      "Profitability ratios ask how much profit each dollar produces. Net profit margin = net income / revenue. Return on equity (ROE) = net income / equity. Return on assets (ROA) = net income / total assets.",
      "Leverage ratios ask how much of the company is funded by debt. Debt to equity = total liabilities / equity. More debt means fixed interest payments and more risk in bad years.",
      "A ratio means nothing alone. It gets meaning from three comparisons: the company's own history, its closest competitors, and the norms of its industry.",
      "Ratios can be gamed or distorted by one time events, so analysts look at a set of ratios together, never one in isolation."
    ],
    "keyTerms": [
      {
        "term": "Current ratio",
        "definition": "current assets divided by current liabilities."
      },
      {
        "term": "Quick ratio",
        "definition": "current assets minus inventory, divided by current liabilities."
      },
      {
        "term": "Net profit margin",
        "definition": "net income divided by revenue."
      },
      {
        "term": "ROE",
        "definition": "net income divided by shareholders' equity."
      },
      {
        "term": "Debt to equity",
        "definition": "total liabilities divided by equity."
      },
      {
        "term": "Inventory turnover",
        "definition": "COGS divided by average inventory; how many times stock is sold and replaced in a period."
      },
      {
        "term": "Benchmarking",
        "definition": "comparing a company's ratios against peers or industry norms."
      }
    ],
    "anchorExample": "Two companies, same revenue of $500,000 (Company A is the Video 2 company): Company A: net income 56,000; current assets 190,000; current liabilities 50,000; equity 300,000; total liabilities 200,000. Net margin: 56,000 / 500,000 = 11.2 percent Current ratio: 190,000 / 50,000 = 3.8 ROE: 56,000 / 300,000 = 18.7 percent Debt to equity: 200,000 / 300,000 = 0.67 Company B: net income 25,000; current assets 120,000; current liabilities 80,000; equity 250,000; total liabilities 250,000. Net margin: 5.0 percent; current ratio: 1.5; ROE: 10.0 percent; debt to equity: 1.0 Reading: A earns more per sales dollar, holds far more short term cushion, earns more for its owners, and leans less on debt. On these four ratios, A is the stronger business. A real analyst would then ask why, and check whether A's high current ratio means idle cash or unsold inventory.",
    "walkAway": [
      "Compute the ratio, then compare it: to history, to peers, to the industry. A number without a comparison is trivia.",
      "Profitability, liquidity, and leverage are three different questions. A company can pass one and fail another.",
      "Very high ratios are not automatically good. A huge current ratio can mean lazy cash or dead inventory."
    ]
  },
  {
    "video": 4,
    "title": "Time Value of Money in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "Video 1 handled one cash flow. Real decisions involve streams of cash flows at different dates, each discounted back at the same rate.",
      "Net present value (NPV) adds up every discounted cash flow, including the initial cost as a negative. NPV above zero means the project creates value after paying for the time and risk of the money. Accept it. Below zero, reject it.",
      "The discount rate is not arbitrary. It is the return the investor could earn elsewhere at similar risk, called the opportunity cost of capital.",
      "Internal rate of return (IRR) is the discount rate that makes NPV exactly zero. Rule of thumb: accept when IRR exceeds the required return (hurdle rate).",
      "NPV and IRR usually agree. When they fight over mutually exclusive projects of very different sizes, NPV wins, because it measures total dollars of value created, not a percentage.",
      "The payback period (how long until the initial cost is recovered) is simple and popular, but it ignores the time value of money and every cash flow after payback. Use it as a rough risk check, never as the decision.",
      "Small changes in the discount rate can flip a decision, which is why analysts test NPV at several rates instead of trusting one estimate."
    ],
    "keyTerms": [
      {
        "term": "Discount rate",
        "definition": "the rate used to convert future cash flows into today's dollars."
      },
      {
        "term": "Opportunity cost of capital",
        "definition": "the return given up by not investing in the best alternative of similar risk."
      },
      {
        "term": "NPV",
        "definition": "the sum of all discounted cash flows of a project, including its cost."
      },
      {
        "term": "IRR",
        "definition": "the discount rate at which a project's NPV equals zero."
      },
      {
        "term": "Hurdle rate",
        "definition": "the minimum acceptable return a company requires before funding a project."
      },
      {
        "term": "Payback period",
        "definition": "the time needed for cumulative cash flows to repay the initial investment."
      },
      {
        "term": "Annuity",
        "definition": "a series of equal cash flows at regular intervals."
      }
    ],
    "anchorExample": "A machine costs $10,000 today and returns $4,000 at the end of each of the next 3 years. At a 10 percent discount rate, the annuity factor is 0.909091 + 0.826446 + 0.751315 = 2.486852. Present value of the returns: $4,000 x 2.486852 = $9,947.41. NPV = $9,947.41 minus $10,000 = minus $52.59. Reject at 10 percent. At an 8 percent discount rate, the factor is 0.925926 + 0.857339 + 0.793832 = 2.577097. Present value: $4,000 x 2.577097 = $10,308.39. NPV = plus $308.39. Accept at 8 percent. The project's IRR sits between 8 and 10 percent, near 9.7 percent. Same project, two verdicts: the discount rate is a decision input, not a detail.",
    "walkAway": [
      "NPV is the gold standard: positive NPV means value created after fully charging for time and risk.",
      "IRR is a percentage; NPV is dollars. For choosing between projects, dollars win.",
      "Always ask what discount rate was used and whether the answer survives a different one."
    ]
  },
  {
    "video": 5,
    "title": "Valuation Basics",
    "youtubeId": null,
    "coreConcepts": [
      "Valuation asks what an asset is worth based on the cash it will produce, not what someone happens to be asking for it today.",
      "A bond is a loan the investor makes: fixed coupon payments plus the face value back at maturity. Its price is the present value of those payments, discounted at the market rate for similar risk (the yield to maturity).",
      "Bond prices and interest rates move in opposite directions. When market rates rise above a bond's coupon rate, the bond's price falls below face value so its total return can compete.",
      "A stock is a claim on a company's future earnings and dividends, which are not fixed, so stock valuation carries more uncertainty than bond valuation.",
      "The dividend growth model values a stock as P = D1 / (r minus g): next year's dividend divided by the required return minus the dividend growth rate. Small changes in g swing the answer hard.",
      "Multiples shortcut the full model. The price to earnings (P/E) ratio is price per share divided by earnings per share. Comparing a company's P/E with peers gives a fast relative value check, not a final answer.",
      "Prices move when expectations change: earnings surprises, interest rate moves, and news about growth or risk all reprice assets before any cash actually changes hands."
    ],
    "keyTerms": [
      {
        "term": "Coupon",
        "definition": "the fixed interest payment a bond makes each period."
      },
      {
        "term": "Face value (par)",
        "definition": "the amount a bond repays at maturity, typically $1,000."
      },
      {
        "term": "Yield to maturity (YTM)",
        "definition": "the total return an investor earns buying a bond at today's price and holding it to maturity."
      },
      {
        "term": "Premium and discount",
        "definition": "a bond priced above face value trades at a premium; below face value, at a discount."
      },
      {
        "term": "Dividend",
        "definition": "cash a company pays out to shareholders from profits."
      },
      {
        "term": "P/E ratio",
        "definition": "share price divided by earnings per share."
      },
      {
        "term": "Intrinsic value",
        "definition": "an estimate of what an asset is worth based on its future cash flows, as opposed to its market price."
      }
    ],
    "anchorExample": "Bond: face value $1,000, 5 percent annual coupon ($50 a year), 3 years to maturity, market yield 6 percent. Price = 50/1.06 + 50/1.06^2 + 1,050/1.06^3 = 47.17 + 44.50 + 881.60 = $973.27. The bond trades at a discount because its 5 percent coupon cannot match the 6 percent the market now demands; the lower price makes up the difference. Stock, two ways: (extra reading beyond the video: a company earns $4.00 per share and peers trade at a P/E of 15, implying a value near 4.00 x 15 = $60 per share.) The same company pays a dividend of $2.00 next year, growing 3 percent a year, and investors require 9 percent: P = 2.00 / (0.09 minus 0.03) = $33.33. Different models, different answers. Valuation is a range argued from assumptions, not a single true number.",
    "walkAway": [
      "Price is what you pay; value is what you get. Valuation is the discipline of comparing the two.",
      "Bond prices fall when interest rates rise. This inverse relationship is the most tested idea in fixed income.",
      "Every valuation is only as good as its assumptions. State them, then test how the answer changes when they move."
    ]
  },
  {
    "video": 6,
    "title": "Stocks, Bonds, and Markets",
    "youtubeId": null,
    "coreConcepts": [
      "Primary markets are where companies raise new money by issuing stocks and bonds. Secondary markets (the stock exchanges) are where investors trade existing securities with each other. The company gets no money from secondary trades.",
      "Extra reading beyond the video: a market order executes immediately at the best available price. A limit order sets a maximum buy price or minimum sell price and executes only if the market reaches it, so it may never fill. The video itself teaches bids, asks, and the spread, not order types.",
      "An index tracks a basket of securities as one number. Most major indexes, including the S&P 500, are weighted by market capitalization, so big companies move the index more than small ones.",
      "Market capitalization is share price times shares outstanding. It measures the market's total value for a company, not the price of one share.",
      "An ETF is a fund that trades on an exchange like a stock and usually tracks an index. It gives instant diversification in one purchase.",
      "Funds charge an expense ratio, a percent of assets taken each year. It looks small and compounds into a large cost over decades.",
      "Bid and ask prices differ by the spread, a hidden transaction cost paid on every trade."
    ],
    "keyTerms": [
      {
        "term": "Primary market",
        "definition": "where new securities are sold by the issuer to raise capital."
      },
      {
        "term": "Secondary market",
        "definition": "where existing securities trade between investors."
      },
      {
        "term": "Market order",
        "definition": "an order to buy or sell immediately at the best available price. (Extra reading beyond the video.)"
      },
      {
        "term": "Limit order",
        "definition": "an order that executes only at a specified price or better. (Extra reading beyond the video.)"
      },
      {
        "term": "Index",
        "definition": "a basket of securities used to measure the performance of a market or segment."
      },
      {
        "term": "Market capitalization",
        "definition": "share price multiplied by shares outstanding."
      },
      {
        "term": "ETF",
        "definition": "an exchange traded fund holding a basket of securities, usually tracking an index."
      },
      {
        "term": "Expense ratio",
        "definition": "the annual fee a fund charges, as a percent of assets invested."
      },
      {
        "term": "Bid ask spread",
        "definition": "the gap between the highest price a buyer offers and the lowest price a seller accepts."
      }
    ],
    "anchorExample": "A two stock index, weighted by market capitalization (extra reading beyond the video: the video teaches indexes qualitatively and works no index numbers): Stock A: price $50, 10 million shares, market cap $500 million. Stock B: price $25, 30 million shares, market cap $750 million. Total index value: $1,250 million. A's weight: 40 percent. B's weight: 60 percent. A rises 10 percent to $55: its cap becomes $550 million, the total becomes $1,300 million, and the index rises (1,300 / 1,250) minus 1 = 4 percent. A 10 percent move in the smaller company moved the index only 4 percent because weight, not price, rules a cap weighted index. Why fees matter: invest $10,000 growing at 7 percent a year for 30 years. In a fund charging almost nothing, 0.03 percent, you end with roughly $75,500. In a fund charging 0.75 percent a year for the same basket, you end with roughly $61,700. Same market, same thirty years. The fee quietly ate about $13,800, more than the original $10,000 investment, without ever appearing on a statement as a charge.",
    "walkAway": [
      "In the secondary market your money goes to another investor, not to the company.",
      "Market cap, not share price, tells you how big a company is and how much it moves a cap weighted index.",
      "Costs compound just like returns do, in the wrong direction. Low fees are a real performance edge."
    ]
  },
  {
    "video": 7,
    "title": "Portfolio Basics",
    "youtubeId": null,
    "coreConcepts": [
      "A portfolio is judged as a whole, not asset by asset. What matters is the combined return and the combined risk.",
      "Diversification means holding assets that do not all move together, so a bad year for one holding is cushioned by the others. It reduces risk without necessarily reducing expected return.",
      "Risk splits in two. The swing of one company or one industry (a recall, a lost lawsuit, a bankruptcy) can be diversified to nearly zero, so the market pays you nothing extra for carrying it. Market wide risk (recessions, interest rates, the whole economy falling) cannot be diversified away, and it is precisely the risk investors get paid to bear, through higher expected returns on stocks. (Extra reading beyond the video: the formal names for these two families are unsystematic risk and systematic risk. The video teaches the split in plain words and uses neither term.)",
      "Correlation measures how two assets move together, from plus 1 (identical) to minus 1 (opposite). The lower the correlation, the stronger the diversification benefit.",
      "Asset allocation, the split among stocks, bonds, and cash, drives most of a portfolio's behavior over time, more than picking individual winners.",
      "Each holding contributes its return in proportion to its share: half of one stock's return plus half of another's is the combined return, as the worked example shows. The combined risk is not a simple average of the two risks, which is exactly why diversification works.",
      "Portfolios drift. Say you choose 60 percent stocks and 40 percent bonds, and stocks rally hard: a year later the same portfolio might sit at 75 percent stocks and 25 percent bonds, quietly riskier than the plan you chose. Rebalancing means trimming the winner and topping up the laggard until the target split is restored, which forces you to sell high and buy low on a schedule and keeps your risk where your plan put it.",
      "Match the portfolio to its horizon. Money needed next year has no business riding stock market swings; money not needed for thirty years can endure storms that would be reckless for short-term money. Target-date funds automate this, gliding from bold to cautious as the goal approaches. The closer the goal, the less swing you can afford.",
      "Extra reading beyond the video: the Sharpe ratio measures return earned per unit of risk: (portfolio return minus risk free rate) / portfolio standard deviation. Higher is better. The video never names it; it is worked in the extra reading examples below."
    ],
    "keyTerms": [
      {
        "term": "Portfolio",
        "definition": "the collection of investments one investor holds."
      },
      {
        "term": "Diversification",
        "definition": "spreading investments across assets that respond differently to events."
      },
      {
        "term": "Systematic risk",
        "definition": "market wide risk that affects nearly all assets at once. (Extra reading beyond the video.)"
      },
      {
        "term": "Unsystematic risk",
        "definition": "risk specific to a single company or industry. (Extra reading beyond the video.)"
      },
      {
        "term": "Correlation",
        "definition": "a measure, from minus 1 to plus 1, of how two assets move relative to each other."
      },
      {
        "term": "Asset allocation",
        "definition": "how a portfolio is divided among asset classes such as stocks, bonds, and cash."
      },
      {
        "term": "Rebalancing",
        "definition": "trimming the winner and topping up the laggard to restore the target split you chose."
      },
      {
        "term": "Horizon matching",
        "definition": "matching the portfolio to when the money is needed, so short-term money takes little swing and long-term money can endure storms."
      },
      {
        "term": "Target-date fund",
        "definition": "a fund that automates horizon matching, gliding from bold to cautious as the goal approaches."
      },
      {
        "term": "Standard deviation",
        "definition": "a measure of how widely returns vary around their average; the standard measure of total risk. (Extra reading beyond the video: the video calls this swing volatility and defines it in plain words.)"
      },
      {
        "term": "Sharpe ratio",
        "definition": "excess return over the risk free rate, divided by standard deviation. (Extra reading beyond the video.)"
      }
    ],
    "anchorExample": "Stock A has two equally likely years: up 20 percent, or down 10 percent. Stock B is its mirror: down 5 percent when A is up, up 15 percent when A is down. Stock A alone averages (20% + (minus 10%)) / 2 = plus 5 percent, swinging 15 points to either side. Stock B alone averages ((minus 5%) + 15%) / 2 = plus 5 percent, swinging 10 points to either side. Hold half A and half B. First scenario: 0.5 x 20% + 0.5 x (minus 5%) = 10% minus 2.5% = plus 7.5 percent. Second scenario: 0.5 x (minus 10%) + 0.5 x 15% = minus 5% + 7.5% = plus 2.5 percent. The half and half portfolio averages the same plus 5 percent, but it swings only 2.5 points, and both outcomes are positive. The average return barely moved; the disaster scenario vanished. (Extra reading beyond the video: three formula examples using two terms the video never names, standard deviation and the Sharpe ratio. Expected return: a portfolio holds 60 percent in a stock fund expecting 8 percent and 40 percent in a bond fund expecting 4 percent. Expected return = 0.60 x 8% + 0.40 x 4% = 4.8% + 1.6% = 6.4 percent. Diversification math: two stocks each have a standard deviation of 20 percent and a correlation of 0.3, held in equal weights. Portfolio variance = 0.25 x 0.04 + 0.25 x 0.04 + 2 x 0.5 x 0.5 x 0.3 x 0.2 x 0.2 = 0.010 + 0.010 + 0.006 = 0.026. Portfolio standard deviation = the square root of 0.026 = 16.1 percent, well below the 20 percent of either stock alone, even though both are risky. Imperfect correlation did that. Sharpe ratio: a portfolio returns 9 percent, the risk free rate is 3 percent, standard deviation is 12 percent. Sharpe = (9 minus 3) / 12 = 0.50.)",
    "walkAway": [
      "Diversification is the one free lunch in finance: less risk for roughly the same expected return.",
      "You can diversify away company specific risk, never market risk. Know which one you are being paid to bear.",
      "Judge investments on return per unit of risk, not return alone."
    ]
  },
  {
    "video": 8,
    "title": "Corporate Finance Decisions",
    "youtubeId": null,
    "coreConcepts": [
      "Corporate finance asks three questions: What long term investments should the company make? How should it pay for them? How much cash should it return to owners?",
      "Capital budgeting is the first question, answered with the tools from Video 4: forecast the project's cash flows, discount them, accept positive NPV projects.",
      "The discount rate for those decisions is the company's weighted average cost of capital (WACC): the blended return demanded by everyone funding the company, lenders and shareholders, weighted by how much each provides.",
      "Debt interest is tax deductible, so the cost of debt used in WACC is the after tax rate: pretax rate x (1 minus tax rate). Dividends get no such deduction, one reason debt often looks cheaper.",
      "Cheaper is not free. More debt means fixed payments in bad years too, which raises the risk of financial distress. The right mix balances cheapness against survival, trading the tax benefit of debt against the danger of too much of it. (Extra reading beyond the video: the formal name for that funding mix is capital structure. The video teaches the mix in plain words and uses neither that term nor tax shield for interest's tax deduction.)",
      "When projects do earn more than their funding costs, managers face the happiest argument in finance: reinvest the profits into more positive NPV projects, or return cash to owners as dividends and buybacks. Growing firms usually reinvest, because their opportunity list is rich. Mature firms with few good projects should hand the cash back, because money parked in a company without good uses tends to find bad ones.",
      "Good teams interrogate their own forecasts before trusting them. They ask which single assumption the NPV depends on most, rerun the numbers with that assumption at its pessimistic end, and see whether the project survives. If a five percent dip in sales flips the sign, the honest conclusion is not that the project is bad. It is that the decision is really a bet on that one assumption, and it should be debated as a bet, openly, instead of hiding inside an average.",
      "Two traps ambush even careful teams. The first is the sunk cost: money already spent feels like a reason to continue, and it is not. A half-built project that no longer clears the bar should be stopped, because the spent money is gone under every future. Only future cash counts.",
      "The second trap is ignoring what the chosen project displaces: the warehouse expansion that consumes the land the future factory needed. Good capital budgeting prices the road not taken, every time, or the spreadsheet quietly lies by omission.",
      "Extra reading beyond the video: money already inside the company is not free either. Retained earnings carry an opportunity cost: shareholders could have received that cash and invested it themselves. The video touches internal cash only in passing and names neither retained earnings nor opportunity cost.",
      "Extra reading beyond the video: financing choices signal information. Managers who issue new shares may be telling the market they think the stock is fully priced, which is why share prices often dip on new stock issues. The video never mentions signaling or issuing shares."
    ],
    "keyTerms": [
      {
        "term": "Capital budgeting",
        "definition": "the process of evaluating and selecting long term investments."
      },
      {
        "term": "WACC",
        "definition": "the weighted average of the costs of debt and equity, used as the discount rate for projects of average risk."
      },
      {
        "term": "Cost of debt",
        "definition": "the interest rate a company pays on its borrowing, adjusted for taxes."
      },
      {
        "term": "Cost of equity",
        "definition": "the return shareholders require for the risk of owning the stock."
      },
      {
        "term": "Capital structure",
        "definition": "the mix of debt and equity a company uses to fund itself. (Extra reading beyond the video.)"
      },
      {
        "term": "Tax shield",
        "definition": "the tax saving created because interest payments are tax deductible. (Extra reading beyond the video.)"
      },
      {
        "term": "Retained earnings",
        "definition": "profits kept inside the company instead of being paid out as dividends."
      },
      {
        "term": "Dividend",
        "definition": "a cash payment from the company to its shareholders."
      },
      {
        "term": "Buyback",
        "definition": "the company buying back its own shares, one of the two ways (with dividends) to return cash to owners."
      },
      {
        "term": "Sunk cost",
        "definition": "money already spent, gone under every future. Only future cash counts in a decision."
      }
    ],
    "anchorExample": "A company is funded 60 percent by equity costing 9 percent and 40 percent by debt costing 5 percent before tax. The tax rate is 25 percent. After tax cost of debt: 5% x (1 minus 0.25) = 3.75 percent. WACC = 0.60 x 9% + 0.40 x 3.75% = 5.4% + 1.5% = 6.9 percent. Meaning: a new project of average risk must earn more than 6.9 percent a year to create value. A project returning 6 percent destroys value even though 6 percent sounds like a good return, because the investors funding it demand 6.9. Second act, the factory run (the same teaching example, continued in the video): a factory project costs 100,000 today and is expected to return 30,000 a year for five years, discounted at the WACC from the blend above. Discount rate: the firm's WACC, 6.9 percent, from the blend. Present value of the five receipts: discounting five equal payments of 30,000 at 6.9 percent gives each year less weight; together they are worth about 123,336 in today's dollars. NPV = about 123,336 minus 100,000 = about plus 23,336. Meaning: the project clears the bar with room to spare, so it earns approval. The size of that cushion tells the board how much forecasting error the decision can survive. A project with NPV near zero is a coin flip wearing a spreadsheet; a project with a fat cushion is a decision you can defend.",
    "walkAway": [
      "WACC is the hurdle every project must clear. It is set by the market's demands, not by management's hopes.",
      "Debt's tax shield makes it cheaper, and its fixed payments make it dangerous. Both facts are always true at once.",
      "Extra reading beyond the video: internal cash has an opportunity cost. \"We already have the money\" is never a reason to fund a weak project."
    ]
  },
  {
    "video": 9,
    "title": "Personal and Career Finance Foundations",
    "youtubeId": null,
    "coreConcepts": [
      "Personal finance uses the same machinery as corporate finance, pointed at one household: cash flows, time value, risk, and cost of capital (for a person, the interest rate on their debts).",
      "Compounding rewards time more than it rewards amounts. Two workers saving the same $200 a month at the same return end about $596,000 apart purely because one started ten years earlier. Time in the market is the ingredient you can never buy back later.",
      "Employer retirement plans such as a 401(k) often match contributions. The match is an instant 100 percent return on the matched dollars, and no market strategy reliably beats free money, so capturing the full match comes before almost every other financial move.",
      "A Roth IRA works the other way from a traditional account: you pay tax on contributions now, while your tax rate is likely low, and withdrawals in retirement come out tax free, sheltering decades of compounding from tax entirely.",
      "Debt is compounding running against you. A credit card balance at 24 percent annual interest doubles in about three years if left alone. The order of operations for most people: build a small emergency fund so surprises stop going on the card, capture the full employer match, kill high interest debt, then invest steadily.",
      "An emergency fund is a small cash buffer held so one bad event does not force high interest borrowing. (Extra reading beyond the video: how large the fund should be is covered in the extra reading below; the video says only a small emergency fund and never sizes it.)",
      "A budget is a cash flow plan, and the fuel for compounding is the gap between what you earn and what you spend. A common starter framework is 50/30/20: roughly 50 percent of take home pay to needs, 30 percent to wants, and 20 percent to savings and extra debt payments. The percentages are training wheels, not law; the principle underneath is law: pay your future self first, automatically, on payday, before spending gets a vote.",
      "Paying only the minimum on a credit card can trap a balance forever: when the payment equals the month's interest, none of it touches the principal.",
      "Finance careers cluster into families: banking and corporate finance advise companies and fund deals; investments and asset management run portfolios; accounting-adjacent paths guard the numbers; financial planning guides households through exactly the decisions in this video. Each family rewards the same core skills practiced in this certificate: reading statements, valuing cash flows, and explaining numbers so clearly that people act on them.",
      "The master question: before any money decision, ask what the cash flows are, when they arrive, and what they are worth today. That one question prices bonds, judges projects, exposes bad deals, and builds retirement accounts.",
      "Insurance protects all the other foundations. Investing builds wealth slowly; a single uninsured disaster can erase a decade of discipline in a week. Insurance is not an investment and should never be sold to you as one. It is the moat around the plan: priced risk transfer that keeps rare catastrophes from becoming permanent ones. Cover the disasters first, with health, disability, and liability protection matched to your life.",
      "Extra reading beyond the video: emergency fund sizing. A common convention is 3 to 6 months of essential expenses, held in cash. The video calls for a small emergency fund and never sizes it.",
      "Extra reading beyond the video: traditional account tax treatment. A traditional 401(k) or IRA defers tax until withdrawal, so contributions lower taxable income now and withdrawals are taxed later. The video teaches the Roth treatment in depth and names traditional accounts only in passing.",
      "Extra reading beyond the video: credential benchmarking. The professional credentials on these career paths (CFA, CFP, FMVA and others) sit years after this certificate, which is a first step, not a qualification. The video names no credential anywhere."
    ],
    "keyTerms": [
      {
        "term": "Budget",
        "definition": "a plan that assigns income to spending, saving, and debt payments."
      },
      {
        "term": "50/30/20 rule",
        "definition": "a starter budget framework dividing take home pay into roughly 50 percent needs, 30 percent wants, and 20 percent savings and extra debt payments."
      },
      {
        "term": "Emergency fund",
        "definition": "cash reserved so a surprise expense does not go on a credit card during an income disruption."
      },
      {
        "term": "APR",
        "definition": "annual percentage rate, the yearly cost of borrowing, including the effect of monthly compounding."
      },
      {
        "term": "401(k)",
        "definition": "an employer sponsored retirement plan allowing pretax contributions, often with an employer match."
      },
      {
        "term": "Employer match",
        "definition": "money an employer adds to a retirement account in proportion to the employee's own contribution."
      },
      {
        "term": "IRA",
        "definition": "an individual retirement account, traditional (tax deferred) or Roth (taxed now, tax free in retirement)."
      },
      {
        "term": "Insurance",
        "definition": "priced risk transfer that protects a financial plan against rare catastrophes; it is not an investment."
      },
      {
        "term": "Credit score",
        "definition": "a numerical summary of a borrower's repayment history used by lenders to price loans. (Extra reading beyond the video.)"
      },
      {
        "term": "Fiduciary",
        "definition": "a person legally and ethically required to act in a client's best interest, as CFP professionals must. (Extra reading beyond the video.)"
      }
    ],
    "anchorExample": "The two workers: both save $200 a month at an 8 percent average annual return. One starts at twenty-two, the other at thirty-two. Monthly rate: 0.08 / 12 = 0.6667 percent. Early starter: 45 years is 540 monthly deposits, contributed $200 x 540 = $108,000, future value = $200 x [((1.006667)^540 minus 1) / 0.006667] = about $1,054,908. Late starter: 35 years is 420 monthly deposits, contributed $200 x 420 = $84,000, future value = about $458,777. Waiting ten years cost about $596,131 of ending wealth ($1,054,908 minus $458,777), on only $24,000 less contributed. The starter budget: take home pay of $3,200 a month under the 50/30/20 framework. Needs, 50 percent: $1,600. Wants, 30 percent: $960. Savings and extra debt payments, 20 percent: $640. The savings slice moves first, automatically, on payday. The minimum payment trap: a $3,000 credit card balance at 24 percent APR is 2 percent a month, so the first month's interest is $3,000 x 0.02 = $60. Pay only $60 a month and the payment exactly equals the interest, so the balance never falls. Raise the payment to $150 and the balance clears in about 26 months (25 full payments of $150, then a final payment of $119.62), at a total interest cost of about $870. Extra reading beyond the video: a second compounding example. You save $300 a month earning 7 percent a year for 40 years. Monthly rate: 0.07 / 12 = 0.5833 percent. Months: 480. Future value = $300 x [((1.0058333)^480 minus 1) / 0.0058333] = $300 x 2,624.8 = about $787,000. You contributed $300 x 480 = $144,000; compounding supplied the other roughly $643,000.",
    "walkAway": [
      "Never leave an employer match unclaimed. It is a 100 percent instant return; nothing else you can buy does that.",
      "High interest debt is a negative investment compounding against you. Kill it before chasing returns.",
      "The habits in this video, budget, buffer, match, low cost investing, are worth more to most graduates than any stock pick."
    ]
  }
];

export const ASSESSMENTS: Assessment[] = [
  {
    "id": "quiz-1",
    "title": "Quiz 1",
    "minutes": 15,
    "passPercent": 80,
    "questions": [
      {
        "id": "quiz-1-q1",
        "type": "Scenario",
        "video": 1,
        "prompt": "Maya can take $5,000 today or $5,600 in exactly 2 years. Her bank pays 5 percent per year, compounded annually. Which choice is worth more?",
        "options": [
          "The $5,000 today, because money in hand is always worth more",
          "The $5,600 in 2 years",
          "They are worth exactly the same",
          "The $5,000 today, because inflation will erase the difference"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "What is the present value of $2,000 to be received in 3 years, discounted at 8 percent per year?",
        "options": [
          "$1,587.66",
          "$2,519.42",
          "$1,851.85",
          "$1,612.90"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which statement about risk and return is correct?",
        "options": [
          "Investments with higher expected returns generally carry higher risk",
          "The safest investments always offer the highest returns over long periods",
          "Careful stock picking can remove all risk from investing",
          "Return is guaranteed as long as the investor is patient"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A company's net income looks weak this year, but its operating cash flow is strong. The main reason is a very large depreciation charge. What is the best interpretation?",
        "options": [
          "The company is failing, because profit is all that matters",
          "Depreciation is a noncash expense, so a company can generate healthy cash even when accounting profit is low",
          "One of the statements must contain an error",
          "Depreciation is a cash payment the company made to the government"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A company reports revenue of $800, COGS of $480, operating expenses of $200, interest of $20, and a tax rate of 25 percent (all figures in thousands). What is net income?",
        "options": [
          "$100 thousand",
          "$120 thousand",
          "$75 thousand",
          "$95 thousand"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Which item appears on the balance sheet?",
        "options": [
          "Revenue",
          "Cost of goods sold",
          "Interest expense",
          "Inventory"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "Two retailers report the same revenue. Company A has a current ratio of 2.5. Company B has a current ratio of 0.9 and just missed a payment to a supplier. What is the most likely explanation?",
        "options": [
          "Company B has too little short term liquidity relative to the bills coming due",
          "Company B is more profitable than Company A",
          "Company A's inventory must be obsolete",
          "Current ratios cannot be compared between two companies in the same industry"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A company has net income of $120,000, average equity of $800,000, and revenue of $1,500,000. What is its return on equity?",
        "options": [
          "8 percent",
          "12 percent",
          "15 percent",
          "20 percent"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Data",
        "video": 3,
        "prompt": "Current assets are $450,000, current liabilities are $300,000, and inventory is $150,000. What is the quick ratio?",
        "options": [
          "1.5",
          "0.67",
          "2.0",
          "1.0"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Why do analysts compare a company's ratios with industry norms instead of judging each ratio on its own?",
        "options": [
          "Because regulators require every company to match its industry average",
          "Because the highest ratio in the industry is always the best target",
          "Because a ratio's meaning depends on the business model; a level that is safe for one industry can be dangerous in another",
          "Because ratios are calculated with different formulas in each industry"
        ]
      }
    ]
  },
  {
    "id": "quiz-2",
    "title": "Quiz 2",
    "minutes": 15,
    "passPercent": 80,
    "questions": [
      {
        "id": "quiz-2-q1",
        "type": "Data",
        "video": 4,
        "prompt": "A project costs $20,000 today and returns $7,000 at the end of each of the next 4 years. At a 10 percent discount rate, the annuity factor is 3.169865. What is the project's NPV, and what is the decision?",
        "options": [
          "Plus $2,189; accept",
          "Minus $2,189; reject",
          "Plus $8,000; accept",
          "Plus $1,540; accept"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Scenario",
        "video": 4,
        "prompt": "A project has an IRR of 11 percent. The company's hurdle rate is 13 percent. What should the company do?",
        "options": [
          "Accept it, because a positive IRR means the project is profitable",
          "Accept it, if the payback period is under 3 years",
          "Reject it, because the IRR is below the return the company requires",
          "Accept it, because IRR is always more reliable than the hurdle rate"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "What is the main weakness of the payback period as a decision tool?",
        "options": [
          "It is too difficult to calculate",
          "It requires knowing the company's cost of capital",
          "It always rejects projects that would have created value",
          "It ignores the time value of money and every cash flow that arrives after payback"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Data",
        "video": 5,
        "prompt": "A bond has a face value of $1,000, a 4 percent annual coupon, and 2 years left to maturity. The market yield for similar bonds is 5 percent. What is the bond's price?",
        "options": [
          "$1,000.00",
          "$981.41",
          "$1,019.13",
          "$943.31"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Scenario",
        "video": 5,
        "prompt": "A stock trades at $48 per share and has earnings per share of $3.20. Comparable companies trade at an average P/E of 12, which implies a value of $38.40 for this stock. What does the comparison suggest?",
        "options": [
          "The stock looks expensive relative to its peers",
          "The stock looks cheap relative to its peers",
          "The stock is exactly fairly priced because its P/E is above 10",
          "Multiples cannot be used on companies with positive earnings"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "If market interest rates rise, what happens to the prices of existing bonds with fixed coupons?",
        "options": [
          "They rise, because bonds become more attractive",
          "They stay the same until maturity",
          "They fall, because their fixed coupons are worth less compared with newly issued bonds",
          "They convert into stock"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Scenario",
        "video": 6,
        "prompt": "Jordan wants to buy a stock currently trading near $31, but refuses to pay more than $30 per share. Which order fits her goal?",
        "options": [
          "A market order, placed immediately",
          "A limit order to buy at $30",
          "A market order, placed at the end of the day",
          "No order type can express a maximum price"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Data",
        "video": 6,
        "prompt": "Stock X trades at $80 per share with 5 million shares outstanding. Stock Y trades at $20 per share with 40 million shares outstanding. In a market capitalization weighted index, which stock has the larger weight?",
        "options": [
          "Stock X, because its share price is higher",
          "They have equal weight",
          "Stock Y, because its market capitalization is $800 million versus $400 million for Stock X",
          "Whichever stock trades the most shares each day"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "An ETF charges an expense ratio of 0.40 percent. What does that mean for an investor?",
        "options": [
          "A one time fee of 0.40 percent is charged when the ETF is purchased",
          "The investor pays 0.40 percent of the invested assets each year, taken out of the fund's returns",
          "The investor is guaranteed a return of 0.40 percent per year",
          "The investor owes 0.40 percent in taxes on every trade"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Scenario",
        "video": 6,
        "prompt": "A company is added to a major stock index. In the weeks around the announcement, its share price often rises. What is the most likely reason?",
        "options": [
          "The company receives the money investors pay for its shares",
          "Index funds that track the index must buy the stock, creating extra demand for it",
          "The company's earnings automatically increase",
          "The index provider pays a bonus to the company's shareholders"
        ]
      }
    ]
  },
  {
    "id": "quiz-3",
    "title": "Quiz 3",
    "minutes": 15,
    "passPercent": 80,
    "questions": [
      {
        "id": "quiz-3-q1",
        "type": "Data",
        "video": 7,
        "prompt": "A portfolio holds 70 percent in a stock fund with an expected return of 9 percent and 30 percent in a bond fund with an expected return of 3 percent. What is the portfolio's expected return?",
        "options": [
          "6.0 percent",
          "7.2 percent",
          "9.0 percent",
          "12.0 percent"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Scenario",
        "video": 7,
        "prompt": "An investor holds only one airline stock. A fuel price spike hits airlines, the stock falls 30 percent, and the broad market is roughly flat. What does this loss mainly illustrate?",
        "options": [
          "Market risk, which affects all stocks at once",
          "Interest rate risk, which only affects bonds",
          "Unsystematic risk specific to one company and industry, which diversification can reduce",
          "Proof that diversification increases risk"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "What does the Sharpe ratio measure?",
        "options": [
          "The maximum loss a portfolio can suffer in one year",
          "The correlation between two assets",
          "The dividend yield of a portfolio",
          "The return earned per unit of total risk, measured above the risk free rate"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Data",
        "video": 8,
        "prompt": "A company is funded 50 percent by equity costing 11 percent and 50 percent by debt costing 5 percent before tax. The tax rate is 20 percent. What is its WACC?",
        "options": [
          "8.0 percent",
          "7.5 percent",
          "16.0 percent",
          "5.5 percent"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Scenario",
        "video": 8,
        "prompt": "A manager argues that a project funded with cash already in the bank is effectively free, because no interest will be paid on it. What is the flaw in that argument?",
        "options": [
          "There is no flaw; internal cash carries no cost",
          "Cash has an opportunity cost, since it could earn a return elsewhere, so the project must still beat the cost of capital",
          "Companies are not allowed to fund projects with cash",
          "Only projects funded with new debt can create value"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "What is the cost of capital, in plain terms?",
        "options": [
          "The interest rate on the company's bank loans only",
          "Last year's profit margin",
          "The minimum return an investment must earn to compensate all of the investors who funded it for their risk",
          "The salary of the chief financial officer"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Data",
        "video": 9,
        "prompt": "A credit card balance is $2,000 and the APR is 26 percent, charged monthly. How much interest accrues in the first month, before any payment?",
        "options": [
          "$520.00",
          "$52.00",
          "$43.33",
          "$16.67"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Scenario",
        "video": 9,
        "prompt": "An employer matches 401(k) contributions dollar for dollar up to 4 percent of salary. An employee currently contributes 2 percent of salary. What is the highest value move available to her?",
        "options": [
          "Stop contributing and put the money in a savings account instead",
          "Raise her contribution to at least 4 percent to capture the full match, an immediate 100 percent return on those extra dollars",
          "Ignore the match, because it cannot be used until retirement anyway",
          "Take a loan from the 401(k) to invest in individual stocks"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Data",
        "video": 9,
        "prompt": "Monthly essential expenses are $2,400. The goal is a 3 month emergency fund, and the saver can set aside $400 per month. How many months will it take to build the fund?",
        "options": [
          "6 months",
          "12 months",
          "18 months",
          "24 months"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "A new graduate has extra cash each month, a credit card balance at 25 percent APR, no emergency fund, and an employer 401(k) match she is not using. Which plan follows the priority order taught in this course?",
        "options": [
          "Invest everything extra in a stock fund for maximum growth",
          "Build a full 6 month emergency fund before paying anything beyond card minimums",
          "Contribute enough to capture the full employer match, build a small starter emergency fund, then pay the card down aggressively",
          "Take a 401(k) loan and use it to buy stocks"
        ]
      }
    ]
  },
  {
    "id": "final",
    "title": "Final Exam",
    "minutes": 60,
    "passPercent": 80,
    "questions": [
      {
        "id": "final-q1",
        "type": "Data",
        "video": 1,
        "prompt": "What is the future value of $3,000 invested at 7 percent per year for 4 years, compounded annually?",
        "options": [
          "$3,840.00",
          "$3,932.39",
          "$3,600.00",
          "$4,207.66"
        ]
      },
      {
        "id": "final-q2",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Compounding means an investor earns:",
        "options": [
          "Interest only on the original principal",
          "A fixed dollar amount of interest each year",
          "Interest on the principal plus interest on interest already earned",
          "Interest that is never taxed"
        ]
      },
      {
        "id": "final-q3",
        "type": "Scenario",
        "video": 1,
        "prompt": "You are offered $7,500 today or $10,000 in 5 years. Your discount rate is 6 percent, and the present value of the $10,000 works out to $7,472.58. Which offer is worth more, and why?",
        "options": [
          "The $10,000, because it is the larger number",
          "They are worth the same",
          "The $10,000, because waiting always pays more",
          "The $7,500 today, because it exceeds the present value of the future payment"
        ]
      },
      {
        "id": "final-q4",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "In a present value calculation, the discount rate represents:",
        "options": [
          "The opportunity cost of capital: the return available elsewhere at similar risk",
          "The inflation rate, and nothing else",
          "A fee charged by the bank for the calculation",
          "The tax rate on investment gains"
        ]
      },
      {
        "id": "final-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A balance sheet shows cash of $25,000, accounts receivable of $45,000, inventory of $60,000, and equipment of $170,000. Liabilities total $150,000. What is shareholders' equity?",
        "options": [
          "$300,000",
          "$130,000",
          "$150,000",
          "$115,000"
        ]
      },
      {
        "id": "final-q6",
        "type": "Scenario",
        "video": 2,
        "prompt": "A company's revenue grows 20 percent, but its operating cash flow falls sharply because accounts receivable ballooned. What is the best interpretation?",
        "options": [
          "The company must be committing fraud",
          "Depreciation must have increased",
          "Profit must have fallen by the same amount",
          "Sales are being booked faster than customers are paying, so cash is tied up in receivables"
        ]
      },
      {
        "id": "final-q7",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Which transaction appears in the financing section of the cash flow statement?",
        "options": [
          "Buying inventory for cash",
          "Repaying a bank loan",
          "Paying employee wages",
          "Collecting payment from a customer"
        ]
      },
      {
        "id": "final-q8",
        "type": "Data",
        "video": 2,
        "prompt": "Revenue is $2,000,000 and COGS is $1,300,000. What is the gross profit margin?",
        "options": [
          "65 percent",
          "53.8 percent",
          "35 percent",
          "70 percent"
        ]
      },
      {
        "id": "final-q9",
        "type": "Data",
        "video": 3,
        "prompt": "A company has total liabilities of $600,000 and equity of $400,000. What is its debt to equity ratio?",
        "options": [
          "0.67",
          "1.5",
          "0.6",
          "2.5"
        ]
      },
      {
        "id": "final-q10",
        "type": "Data",
        "video": 3,
        "prompt": "COGS for the year is $900,000 and average inventory is $150,000. What is the inventory turnover?",
        "options": [
          "0.17 times",
          "60.8 times",
          "5 times",
          "6 times"
        ]
      },
      {
        "id": "final-q11",
        "type": "Scenario",
        "video": 3,
        "prompt": "Over two years, a retailer's inventory turnover falls from 8 to 5 while its sales stay flat. What is the most likely signal?",
        "options": [
          "Inventory is piling up relative to sales, which can mean weakening demand or stock that will not sell",
          "The retailer has become more profitable",
          "Liquidity has clearly improved",
          "Nothing; turnover is not meant to be tracked over time"
        ]
      },
      {
        "id": "final-q12",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Return on assets is calculated as:",
        "options": [
          "Revenue divided by total assets",
          "Net income divided by equity",
          "Net income divided by total assets",
          "Operating income divided by revenue"
        ]
      },
      {
        "id": "final-q13",
        "type": "Data",
        "video": 4,
        "prompt": "What is the present value of receiving $1,500 at the end of each of the next 5 years, discounted at 6 percent? The annuity factor is 4.212364.",
        "options": [
          "$7,500.00",
          "$5,989.07",
          "$6,318.55",
          "$6,900.00"
        ]
      },
      {
        "id": "final-q14",
        "type": "Scenario",
        "video": 4,
        "prompt": "Two projects are mutually exclusive. Project A has an NPV of $5,000 and an IRR of 20 percent. Project B has an NPV of $12,000 and an IRR of 15 percent. The discount rate is 10 percent. Which project should the company choose?",
        "options": [
          "Project A, because the highest IRR always wins",
          "Project B, because it creates more total value in dollars",
          "Neither, because both IRRs exceed the discount rate",
          "Whichever project has the shorter payback period"
        ]
      },
      {
        "id": "final-q15",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "The internal rate of return is best defined as:",
        "options": [
          "The average accounting profit of a project divided by its cost",
          "The interest rate a bank charges the company",
          "The company's overall cost of debt",
          "The discount rate that makes a project's NPV exactly zero"
        ]
      },
      {
        "id": "final-q16",
        "type": "Data",
        "video": 4,
        "prompt": "What is $5,000 to be received in 2 years worth today at a 10 percent discount rate?",
        "options": [
          "$4,545.45",
          "$4,132.23",
          "$4,000.00",
          "$6,050.00"
        ]
      },
      {
        "id": "final-q17",
        "type": "Data",
        "video": 5,
        "prompt": "A stock will pay a dividend of $3.00 next year, dividends grow at 3 percent per year, and investors require a 9 percent return. Using the dividend growth model, what is the stock's value?",
        "options": [
          "$33.33",
          "$100.00",
          "$50.00",
          "$37.50"
        ]
      },
      {
        "id": "final-q18",
        "type": "Scenario",
        "video": 5,
        "prompt": "A bond pays a 7 percent coupon. Newly issued bonds of similar risk now pay 5 percent. How will the older bond trade?",
        "options": [
          "Below face value, at a discount",
          "Exactly at face value",
          "It cannot be sold until maturity",
          "Above face value, at a premium, because its coupon beats what new bonds offer"
        ]
      },
      {
        "id": "final-q19",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "The price to earnings (P/E) ratio tells an investor:",
        "options": [
          "How much investors are paying for each dollar of the company's current earnings",
          "The dividend the company will pay next year",
          "The total debt the company carries",
          "The return the stock is guaranteed to produce"
        ]
      },
      {
        "id": "final-q20",
        "type": "Data",
        "video": 6,
        "prompt": "A market capitalization weighted index holds two stocks: Stock P with a market cap of $2 billion and Stock Q with a market cap of $3 billion. What is Stock P's weight in the index?",
        "options": [
          "50 percent",
          "60 percent",
          "40 percent",
          "66.7 percent"
        ]
      },
      {
        "id": "final-q21",
        "type": "Scenario",
        "video": 6,
        "prompt": "A stock splits 2 for 1 and its price falls from $90 to $45, while its total market value is unchanged. What happens to its influence in a price weighted index?",
        "options": [
          "Its influence doubles",
          "Its influence is unchanged, because nothing about the company changed",
          "Its influence falls, because price weighted indexes key off the share price, which halved",
          "The index itself must fall by half"
        ]
      },
      {
        "id": "final-q22",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "How does a market order differ from a limit order?",
        "options": [
          "A market order seeks immediate execution at the best available price; a limit order sets a price boundary and may never execute",
          "A limit order always executes immediately",
          "A market order is only available to institutions",
          "A limit order guarantees the best possible price"
        ]
      },
      {
        "id": "final-q23",
        "type": "Data",
        "video": 7,
        "prompt": "Two assets are held in equal weights. Each has a standard deviation of 20 percent, and their correlation is 0. What is the portfolio's standard deviation?",
        "options": [
          "20.0 percent",
          "14.14 percent",
          "10.0 percent",
          "0 percent"
        ]
      },
      {
        "id": "final-q24",
        "type": "Scenario",
        "video": 7,
        "prompt": "A well diversified portfolio falls 15 percent during a market wide crash in which nearly all stocks decline together. What kind of risk is mainly responsible?",
        "options": [
          "Unsystematic risk from one company's bad news",
          "A sign that diversification completely failed",
          "Systematic risk, which diversification cannot remove",
          "Liquidity risk only"
        ]
      },
      {
        "id": "final-q25",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "Asset allocation refers to:",
        "options": [
          "Picking the individual stocks most likely to beat the market",
          "Timing purchases to buy at market bottoms",
          "The fees a mutual fund charges its investors",
          "How a portfolio is divided among asset classes such as stocks, bonds, and cash"
        ]
      },
      {
        "id": "final-q26",
        "type": "Data",
        "video": 8,
        "prompt": "A company's debt costs 8 percent before tax and its tax rate is 30 percent. What is the after tax cost of debt?",
        "options": [
          "8.0 percent",
          "2.4 percent",
          "5.6 percent",
          "10.4 percent"
        ]
      },
      {
        "id": "final-q27",
        "type": "Scenario",
        "video": 8,
        "prompt": "A company turns down a project with a clearly positive NPV only because funding it would require issuing new shares this quarter. From a capital budgeting standpoint, what is wrong with that reasoning?",
        "options": [
          "Nothing; NPV only applies to debt funded projects",
          "The NPV calculation already charges the project the full cost of capital, so the timing of one financing choice should not kill a value creating project",
          "The project should be split into two smaller projects",
          "Positive NPV projects must always be funded with retained earnings"
        ]
      },
      {
        "id": "final-q28",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "Capital budgeting is the process of:",
        "options": [
          "Preparing the company's annual operating budget",
          "Deciding how large the dividend should be",
          "Managing the company's daily cash balances",
          "Evaluating and selecting long term investments"
        ]
      },
      {
        "id": "final-q29",
        "type": "Data",
        "video": 9,
        "prompt": "An employee earns $60,000. Her employer matches 401(k) contributions dollar for dollar up to 3 percent of salary. She contributes $100 per month. How much employer match money is she leaving unclaimed each year?",
        "options": [
          "$0, because any contribution earns the full match",
          "$600",
          "$1,800",
          "$300"
        ]
      },
      {
        "id": "final-q30",
        "type": "Scenario",
        "video": 9,
        "prompt": "A new graduate has $800 a month of extra cash, a $4,000 credit card balance at 25 percent APR, no emergency fund, and an unused employer 401(k) match. Which order of moves is best?",
        "options": [
          "Invest all $800 a month in individual stocks for growth",
          "Capture the full employer match, build a small starter emergency fund, then attack the credit card balance",
          "Save a full 6 months of expenses before paying anything beyond the card's minimum payment",
          "Skip the match and pay the card first, because retirement is decades away"
        ]
      }
    ]
  }
];
