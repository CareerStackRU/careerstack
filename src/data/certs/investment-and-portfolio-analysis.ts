/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-finance-l3/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in investment-and-portfolio-analysis-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "Security Analysis: From Statements to a View",
    "youtubeId": null,
    "coreConcepts": [
      "Security analysis is the disciplined process of turning financial statements and business facts into an investment view: what is this company worth, and what could make that view wrong.",
      "Two starting directions. Top down starts with the economy and the industry, then picks companies. Bottom up starts with the company itself, its statements and competitive position, and checks the industry after. Most student work is bottom up, because the statements are what you can actually read.",
      "The analyst's checklist runs in a fixed order: growth (is revenue growing, and from volume, price, or acquisitions), profitability (margins and return on equity), cash quality (does profit turn into cash), and balance sheet strength (can the company survive a bad year).",
      "The raw material is the company's own filings: the annual report, the quarterly updates, and the notes behind the numbers, where management explains its choices and lists its risks in its own words. Professionals read those notes as carefully as the statements themselves, because that is where the fine print lives: how revenue was counted, what the debt promises, which customer matters most.",
      "Free cash flow is operating cash flow minus capital expenditures: the cash the business generates after maintaining and growing its asset base. It is the raw material of valuation in Video 2.",
      "Cash conversion compares free cash flow with net income. Persistently converting less than half of profit into free cash flow is a classic earnings quality warning, because profit is an accrual estimate while cash is a fact.",
      "A moat is a durable competitive advantage (brand, switching costs, network effects) that lets a company earn above average returns for years. Analysis asks whether returns are high, and then whether the moat can defend them. (Extra reading: cost leadership and patents are two further moat types the video does not name.)",
      "Every view needs its bear case stated in advance: the two or three facts that, if they changed, would kill the thesis. An analyst who cannot name what would change their mind is not analyzing, they are cheering."
    ],
    "keyTerms": [
      {
        "term": "Security analysis",
        "definition": "the process of evaluating a company or bond to form a view on its value and risk."
      },
      {
        "term": "Fundamental analysis (extra reading, not covered in this video)",
        "definition": "analysis built on financial statements and business fundamentals rather than price charts."
      },
      {
        "term": "Top down / bottom up",
        "definition": "starting from the economy and industry, versus starting from the individual company."
      },
      {
        "term": "Free cash flow (FCF)",
        "definition": "operating cash flow minus capital expenditures."
      },
      {
        "term": "Cash conversion",
        "definition": "free cash flow divided by net income; a measure of earnings quality."
      },
      {
        "term": "Moat",
        "definition": "a durable competitive advantage that protects a company's profits from competitors."
      },
      {
        "term": "Thesis (extra reading, not covered in this video)",
        "definition": "the analyst's stated reason a security is mispriced, including what evidence would disprove it."
      }
    ],
    "anchorExample": "An invented consumer products company, one year (millions of dollars): Revenue 2,000, up 9 percent from last year. Net income 240. Operating cash flow 310. Capital expenditures 110. Free cash flow = 310 minus 110 = 200. Cash conversion = 200 / 240 = 83 percent. Most of the reported profit became real free cash, a healthy earnings quality sign. Net margin = 240 / 2,000 = 12 percent. Total liabilities 600, equity 900, so debt to equity = 600 / 900 = 0.67, moderate leverage. View: growing, profitable, cash backed, and not over borrowed. The bear case to state before going further: growth bought with heavy discounting, or one customer making up most of the revenue. Those are the facts the analyst checks next.",
    "walkAway": [
      "Analysis follows a fixed order: growth, profitability, cash quality, balance sheet. Skipping the cash check is how analysts get fooled by pretty profits.",
      "Free cash flow and cash conversion separate real earnings from accounting earnings.",
      "A view without a stated bear case is not analysis. Name what would change your mind before you fall in love with the thesis."
    ]
  },
  {
    "video": 2,
    "title": "Equity Valuation in Depth: DCF and Multiples That Hold Up",
    "youtubeId": null,
    "coreConcepts": [
      "A discounted cash flow (DCF) valuation estimates a company's worth as the present value of the free cash flow it will produce in the future. It is the dividend growth model from Foundations grown up: cash flow instead of dividends, and an explicit forecast period.",
      "The forecast period covers the years an analyst is willing to project one by one, usually 3 to 10. Everything after that is compressed into a terminal value, most often a growing perpetuity: final year FCF x (1 + g) / (r minus g), where g is a modest long run growth rate.",
      "Terminal value is usually the largest single piece of a DCF, often more than half the total. That is a warning, not a convenience: the answer depends most on the part of the model furthest from today.",
      "DCF produces enterprise value, the value of the whole business to all funders. Subtract net debt (debt minus cash) to get equity value, then divide by shares outstanding for a per share value.",
      "Because small assumption changes swing the answer, professionals run sensitivity analysis: the same model at several discount rates and growth rates, reported as a range. A valuation stated to the penny is false precision.",
      "Multiples still have a role beside the DCF: they sanity check it. If the DCF says a stock is worth triple its peers' P/E, the burden of proof is on the DCF's assumptions, not on the market.",
      "Common failure modes: growth rates above the whole economy's growth forever, discount rates picked to reach a desired answer, and forgetting that enterprise value is not equity value."
    ],
    "keyTerms": [
      {
        "term": "DCF (discounted cash flow)",
        "definition": "a valuation that discounts forecast free cash flows back to today."
      },
      {
        "term": "Terminal value",
        "definition": "the value assigned to all cash flows beyond the explicit forecast period."
      },
      {
        "term": "Enterprise value (EV)",
        "definition": "the total value of the business to debt and equity holders together."
      },
      {
        "term": "Equity value",
        "definition": "enterprise value minus net debt; the value belonging to shareholders."
      },
      {
        "term": "Net debt",
        "definition": "total debt minus cash and equivalents."
      },
      {
        "term": "Sensitivity analysis",
        "definition": "rerunning a model across a range of assumptions to see how much the answer moves."
      },
      {
        "term": "Margin of safety (extra reading, not covered in this video)",
        "definition": "the gap a buyer demands between estimated value and price, as protection against being wrong."
      }
    ],
    "anchorExample": "An invented company. Forecast free cash flow: year 1, $100 million; year 2, $110 million; year 3, $121 million. Discount rate 10 percent. Terminal growth 3 percent. Net debt $210 million. Shares outstanding 100 million. Present value of the three forecast years: 100 / 1.10 = 90.91; 110 / 1.10^2 = 90.91; 121 / 1.10^3 = 90.91. Sum = 272.73. Terminal value at the end of year 3: year 4 FCF = 121 x 1.03 = 124.63. TV = 124.63 / (0.10 minus 0.03) = 124.63 / 0.07 = 1,780.43. Present value of the terminal value: 1,780.43 / 1.10^3 = 1,337.66. Note that this is 83 percent of the total value, the usual warning sign. Enterprise value = 272.73 + 1,337.66 = 1,610.39, about $1,610 million. Equity value = 1,610.39 minus 210 = 1,400.39, about $1,400 million. Per share: 1,400.39 / 100 = $14.00. Sensitivity check at an 11 percent discount rate: the same steps give an enterprise value of about $1,407 million and a per share value of about $11.97. One percentage point of discount rate cut the value by about 14 percent. That range, not either single number, is the honest output of the model.",
    "walkAway": [
      "A DCF is an argument, not an answer. Its output is a range driven by the discount rate and terminal growth.",
      "Terminal value usually dominates. Scrutinize the years you cannot forecast more than the ones you can.",
      "Enterprise value is not what shareholders own. Subtract net debt before dividing by shares."
    ]
  },
  {
    "video": 3,
    "title": "Fixed Income Analysis: Yield, Duration, and Credit",
    "youtubeId": null,
    "coreConcepts": [
      "Foundations priced a bond. This video measures how much that price moves and whether the issuer can pay at all: interest rate risk and credit risk, the two risks of every bond.",
      "Duration measures a bond's sensitivity to interest rates. Macaulay duration is the weighted average time until the bond's cash flows arrive, weighted by each payment's present value. Longer waits for your money mean more price risk.",
      "Modified duration converts that into a price estimate: percent price change is approximately minus modified duration times the change in yield. It is a straight line approximation of a curved relationship, so it works well for small yield moves and drifts for large ones; the gap is called convexity, and it works in the investor's favor.",
      "Bonds with lower coupons and longer maturities have higher duration. A zero coupon bond's Macaulay duration equals its maturity, the maximum for its term, because every dollar arrives at the end.",
      "Credit risk is the risk the issuer misses a payment. The market prices it as a credit spread: the extra yield over a government bond of the same maturity. Spreads widen when investors fear defaults and narrow when they feel safe, so a spread is a live fear gauge.",
      "Ratings agencies grade credit risk (investment grade versus high yield, informally called junk), but ratings lag markets. The spread usually moves first.",
      "Investors read the yield curve before they position anything. When the curve is steep, long bonds pay much more than short ones, because long bonds carry the high duration that punishes holders when rates rise. When the curve flattens or inverts, the market is saying something about where it thinks rates and the economy go next. Either way, the longer your money is committed, the more its value bends with every rate move, and duration is the number that measures the bend before it happens.",
      "Extra reading (not covered in this video): a bond portfolio's risk is summarized by its average duration and its average spread, the two numbers a fixed income analyst checks every morning."
    ],
    "keyTerms": [
      {
        "term": "Macaulay duration",
        "definition": "the present value weighted average time to receive a bond's cash flows, in years."
      },
      {
        "term": "Modified duration",
        "definition": "Macaulay duration divided by (1 + yield); converts a yield change into an approximate price change."
      },
      {
        "term": "Convexity",
        "definition": "the curvature in the price and yield relationship that makes duration estimates conservative for large moves."
      },
      {
        "term": "Credit spread",
        "definition": "the yield premium a risky bond pays over a government bond of the same maturity, usually quoted in basis points."
      },
      {
        "term": "Basis point",
        "definition": "one hundredth of a percentage point; 100 basis points = 1 percent. (Extra reading: the video uses basis points without stopping to define them.)"
      },
      {
        "term": "Investment grade / high yield",
        "definition": "rating categories above and below the line between them. (Extra reading: agencies draw that line at BBB minus / Baa3; the video does not name the threshold.)"
      },
      {
        "term": "Yield curve",
        "definition": "the line of yields across maturities at one moment, the map duration positions are set against."
      }
    ],
    "anchorExample": "A bond with a $1,000 face value, a 6 percent annual coupon, 3 years to maturity, and a 6 percent yield, so it prices at par, $1,000. Cash flows: 60, 60, 1,060. Present values at 6 percent: 60 / 1.06 = 56.60; 60 / 1.06^2 = 53.40; 1,060 / 1.06^3 = 890.00. Sum = 1,000.00. Macaulay duration = (1 x 56.60 + 2 x 53.40 + 3 x 890.00) / 1,000 = (56.60 + 106.80 + 2,670.00) / 1,000 = 2,833.40 / 1,000 = 2.83 years. Modified duration = 2.83 / 1.06 = 2.67. If yields rise 1 percentage point, the estimated price change is about minus 2.67 percent, giving a price near $973.27. The actual price at a 7 percent yield is $973.76: the bond fell slightly less than duration predicted, which is convexity helping the holder. Credit side: if a similar corporate bond yields 7.5 percent while the government bond yields 4.5 percent, the credit spread is 3.0 percentage points, or 300 basis points, the market's price for that issuer's default risk.",
    "walkAway": [
      "Duration turns \"rates might rise\" into a number: modified duration times the yield change is the approximate price change, with the sign flipped.",
      "Low coupons and long maturities mean high duration and high price risk, even on bonds that never default.",
      "The credit spread is the market's fear gauge. When spreads blow out, investors are pricing defaults, not just rate moves."
    ]
  },
  {
    "video": 4,
    "title": "Portfolio Theory in Practice: CAPM and the Efficient Frontier",
    "youtubeId": null,
    "coreConcepts": [
      "Foundations showed that diversification lowers risk. Portfolio theory asks the follow up: given every combination of assets, which portfolios are actually worth holding.",
      "The efficient frontier is the set of portfolios that deliver the highest expected return for each level of risk. Every portfolio below the frontier is dominated: another portfolio offers more return for the same risk or less risk for the same return, so a rational investor never holds it.",
      "Adding a risk free asset changes the picture. The best risky portfolio is the one with the highest Sharpe ratio, and every investor combines that portfolio with lending or borrowing at the risk free rate to reach their preferred risk level. In theory, which risky assets to hold and how much risk to take become two separate decisions.",
      "The capital asset pricing model (CAPM) prices individual assets inside that world: expected return = risk free rate + beta x (expected market return minus risk free rate). The term in parentheses is the market risk premium, the extra return the market as a whole is expected to pay for bearing risk.",
      "Beta measures an asset's sensitivity to the market: beta 1.0 moves with the market, 1.2 moves about 20 percent more, 0.5 about half as much. CAPM says only this market linked risk earns a premium, because company specific risk can be diversified away for free, and the market does not pay for risk you can remove at no cost.",
      "A portfolio's beta is simply the weighted average of its holdings' betas, which makes beta the steering wheel for dialing a portfolio's market exposure up or down.",
      "CAPM is a model, not a law. Real returns also reflect size, value, momentum, and plain luck. Professionals use CAPM as the starting estimate and argue about the adjustments, which is a healthier habit than treating any formula as truth."
    ],
    "keyTerms": [
      {
        "term": "Efficient frontier",
        "definition": "the set of portfolios offering the most expected return for each level of risk."
      },
      {
        "term": "Market portfolio (extra reading, not covered in this video)",
        "definition": "the portfolio of all risky assets, in practice approximated by a broad market index."
      },
      {
        "term": "CAPM",
        "definition": "the capital asset pricing model; expected return equals the risk free rate plus beta times the market risk premium."
      },
      {
        "term": "Beta",
        "definition": "an asset's sensitivity to market movements; the market's beta is 1.0 by definition."
      },
      {
        "term": "Market risk premium",
        "definition": "the expected return of the market minus the risk free rate."
      },
      {
        "term": "Alpha (preview, extra reading, not covered in this video)",
        "definition": "return earned beyond what CAPM predicts for the risk taken; measured properly in Video 8."
      },
      {
        "term": "Security market line (extra reading, not covered in this video)",
        "definition": "the graph of CAPM, expected return plotted against beta for every asset."
      }
    ],
    "anchorExample": "CAPM in one line: the risk free rate is 4 percent, the expected market return is 10 percent, and a stock has a beta of 1.2. Market risk premium = 10 percent minus 4 percent = 6 percent. Expected return = 4% + 1.2 x 6% = 4% + 7.2% = 11.2 percent. If your own analysis says the stock will return less than that, CAPM says you are not being paid for its market risk. Portfolio risk with imperfect correlation: two assets in equal weights. Asset A has a standard deviation of 25 percent, Asset B 15 percent, and their correlation is 0.2. Portfolio variance = 0.25 x 0.0625 + 0.25 x 0.0225 + 2 x 0.5 x 0.5 x 0.2 x 0.25 x 0.15 = 0.015625 + 0.005625 + 0.003750 = 0.025. Portfolio standard deviation = the square root of 0.025 = 15.8 percent, below the 20 percent simple average of the two risks and barely above the safer asset's 15 percent, while the expected return (A expects 12 percent, B expects 6 percent) is the full weighted average, 9 percent. That gap between averaged return and less than averaged risk is the entire case for portfolio theory.",
    "walkAway": [
      "Never hold a portfolio below the efficient frontier: by definition, something else beats it on return, on risk, or both.",
      "CAPM pays only for market risk. Beta is the price tag on that risk, and a portfolio's beta is just the weighted average of its parts.",
      "Diversification cuts risk without cutting expected return, as long as correlations stay below 1. In a crash, correlations rise, which is the frontier's known weak point."
    ]
  },
  {
    "video": 5,
    "title": "Asset Allocation and Portfolio Construction",
    "youtubeId": null,
    "coreConcepts": [
      "Asset allocation is where portfolio theory meets an actual person: choosing target weights for asset classes (stocks, bonds, cash, and beyond) from the investor's goals, time horizon, and ability and willingness to bear risk.",
      "Ability to bear risk is arithmetic: time until the money is needed, income stability, and the size of the investor's cushion. Willingness is psychology: the drawdown the investor can watch without panicking and selling at the bottom. The binding constraint is whichever is lower, and it is usually willingness. The willingness test is one blunt question: if this portfolio fell twenty percent in a year, what would you actually do?",
      "The decisions get written down in an investment policy statement (IPS): goals, target allocation, allowed ranges, and the rebalancing rule. The IPS exists so that decisions in a panic were already made in a calm room.",
      "Strategic allocation is the long run target. Tactical allocation is a deliberate, bounded, temporary tilt away from it based on a market view. Tactical moves are where most investors quietly underperform, because each tilt is a forecast, and forecasts are usually wrong.",
      "Time horizon drives the stock and bond mix more than age formulas do. Money needed in 2 years cannot ride out a stock market drawdown; money not needed for 30 years is hurt more by inflation and low returns than by volatility.",
      "Rebalancing is the maintenance trade: after markets move, weights drift from target, and the portfolio's risk quietly becomes a different portfolio than the one chosen. Selling what rose and buying what fell restores the target and builds in a buy low, sell high discipline.",
      "Construction details matter at the margin: use broad, low cost building blocks, hold each asset class in the account type where it is taxed least harshly, and never let one employer, one stock, or one property become the whole plan."
    ],
    "keyTerms": [
      {
        "term": "Asset allocation",
        "definition": "the target division of a portfolio among asset classes."
      },
      {
        "term": "Investment policy statement (IPS)",
        "definition": "the written document fixing goals, targets, ranges, and rules for a portfolio."
      },
      {
        "term": "Risk tolerance",
        "definition": "the combination of an investor's ability and willingness to bear losses."
      },
      {
        "term": "Strategic allocation",
        "definition": "the long term target mix."
      },
      {
        "term": "Tactical allocation",
        "definition": "a temporary, deliberate deviation from the strategic target."
      },
      {
        "term": "Rebalancing",
        "definition": "trading back to target weights after market moves drift the portfolio away from them."
      },
      {
        "term": "Drift",
        "definition": "the change in portfolio weights caused purely by differing asset returns."
      }
    ],
    "anchorExample": "An investor holds $200,000 with a target of 60 percent stocks and 40 percent bonds. Over one year stocks return 20 percent and bonds return 0 percent. Stocks grow from 120,000 to 120,000 x 1.20 = 144,000. Bonds stay at 80,000. Total = 224,000. The drifted stock weight is 144,000 / 224,000 = 64.3 percent. The portfolio is now riskier than the IPS allows, without the investor deciding anything. Rebalance to target: stocks should be 0.60 x 224,000 = 134,400; bonds should be 0.40 x 224,000 = 89,600. The trades: sell 9,600 of stocks and buy 9,600 of bonds. Note what rebalancing just did mechanically: it sold the asset that rose and bought the one that did not, the opposite of what instinct suggests in the moment.",
    "walkAway": [
      "Allocation is set by horizon and by the weaker of ability and willingness to bear risk, then written down in an IPS before markets test it.",
      "Drift is a silent decision. A portfolio that is never rebalanced eventually becomes whatever the last bull market wanted it to be.",
      "Rebalancing is risk control first and return enhancement second. Its mechanical buy low, sell high effect is a bonus, not the purpose."
    ]
  },
  {
    "video": 6,
    "title": "Risk Management: Hedging and Derivatives Basics",
    "youtubeId": null,
    "coreConcepts": [
      "A derivative is a contract whose value comes from something else: a stock, an index, a commodity, an interest rate. The main families are futures, forwards, options, and swaps. Derivatives exist to move risk from people who do not want it to people willing to carry it for a price.",
      "Hedging means taking a position that loses when your main position gains and gains when it loses, on purpose. A perfect hedge cancels both the loss and the gain; real hedges are partial, temporary, and chosen for the risks that would actually hurt.",
      "A futures contract obligates both sides to trade at a set price on a future date, is standardized and exchange traded, and settles gains and losses daily. An airline locking in fuel prices and a fund manager shorting index futures against a stock portfolio are running the same play: fixing a price today for a risk they cannot afford to float.",
      "An option is a right, not an obligation. A call is the right to buy at the strike price; a put is the right to sell at the strike price. The buyer pays a premium for that right. A put on a stock you own is portfolio insurance: it costs money every year and pays off exactly on the worst days.",
      "Two practical details separate real hedges from textbook ones. Futures settle daily, which means a hedge that is right over a year can still demand cash along the way when the market moves against it first. A hedger without a cash reserve can be forced out of a correct hedge at the worst moment, so liquidity is part of the hedge, not an afterthought. And every hedge has a cost beyond its price: the basis, the small gap between the thing you own and the thing the contract tracks. An index future hedges the market's moves, not your specific stocks' moves, and the difference shows up exactly when markets get strange. Knowing what your hedge does not cover is as much the skill as knowing what it does.",
      "The premium is the price of certainty. Hedging never creates value from nothing; it trades away upside to cut downside, or pays a steady small cost to remove a rare large one. Deciding which risks to keep is the actual skill.",
      "Derivatives cut both ways because of leverage: a small premium or margin controls a large exposure, so a hedge sized wrong, or a position taken to speculate, can lose more than the original risk. Every famous derivatives disaster is a hedging tool used as a bet.",
      "Risk management also includes non derivative tools: position sizing, diversification, liquidity reserves, and simply owing less. The cheapest hedge is often a smaller position."
    ],
    "keyTerms": [
      {
        "term": "Derivative",
        "definition": "a contract whose value is derived from an underlying asset, index, or rate."
      },
      {
        "term": "Hedge",
        "definition": "a position designed to offset losses in another position."
      },
      {
        "term": "Futures contract",
        "definition": "a standardized, exchange traded obligation to buy or sell at a set price on a future date."
      },
      {
        "term": "Option",
        "definition": "a contract giving the buyer the right, not the obligation, to buy (call) or sell (put) at a strike price."
      },
      {
        "term": "Strike price",
        "definition": "the price at which an option's underlying can be bought or sold."
      },
      {
        "term": "Premium",
        "definition": "the price paid for an option."
      },
      {
        "term": "Leverage",
        "definition": "controlling a large exposure with a small amount of committed cash, magnifying gains and losses alike."
      },
      {
        "term": "Basis",
        "definition": "the small gap between the thing you own and the thing a hedge contract tracks; the part of a move the hedge does not cover."
      }
    ],
    "anchorExample": "You own 1,000 shares of an invented stock at $50, a $50,000 position. You buy put options with a $45 strike for a premium of $2 per share, costing 1,000 x 2 = $2,000. The stock falls to $38. Unhedged loss: (50 minus 38) x 1,000 = $12,000. The puts pay (45 minus 38) = 7 per share, minus the 2 premium = 5 per share net, or $5,000. Hedged loss: 12,000 minus 5,000 = $7,000. The floor worked: below the $45 strike, every further dollar of fall is covered. The stock instead rises to $58. The puts expire worthless. Gain: (58 minus 50) x 1,000 = $8,000, minus the $2,000 premium = $6,000 net. The insurance cost 2,000 of upside. Same position, two outcomes: the hedge did not make money, it bought a smaller range of outcomes for a known price. That trade, not profit, is what risk management sells. Futures version, for scale: a $2,000,000 stock portfolio with a beta of 1.0 can be hedged with index futures worth $100,000 per contract by shorting 2,000,000 / 100,000 = 20 contracts, offsetting market wide moves while the hedge is on.",
    "walkAway": [
      "A hedge that makes money in good times is not a hedge, it is a second bet. Real hedges cost something: premium, upside, or both.",
      "Puts are insurance with a deductible (the gap to the strike) and a premium. Price them exactly that way before buying.",
      "Leverage is what turns hedging tools into disasters. Size the hedge to the exposure, never to an opinion."
    ]
  },
  {
    "video": 7,
    "title": "Behavioral Finance: The Investor Is the Risk",
    "youtubeId": null,
    "coreConcepts": [
      "Standard finance assumes investors are rational calculators. Behavioral finance studies what they actually do: systematic, predictable mistakes driven by how human brains handle risk, reward, and regret.",
      "Loss aversion is the founding finding: losses hurt roughly twice as much as equivalent gains feel good. It explains why investors hold losing positions too long (selling would make the loss real) and why a 10 percent fall scares people more than a 10 percent rise excites them.",
      "The disposition effect is loss aversion in a trading account: investors sell winners too early to lock in the pleasant feeling and ride losers too long to avoid the painful one, systematically pruning their flowers and watering their weeds.",
      "Overconfidence shows up as overtrading. Investors who trade most earn least, because each trade pays costs and taxes and because the trades themselves are usually coin flips dressed as insight. Confidence rises after wins regardless of whether the wins were skill or luck.",
      "Herding is buying because others are buying and selling because others are selling. It inflates bubbles and deepens crashes, and it feels like safety from the inside, which is exactly why it is dangerous.",
      "Anchoring ties decisions to an irrelevant number, usually the price paid. A stock does not know what you paid for it; judging it against your purchase price instead of its current value is letting a sunk cost run the analysis.",
      "Recency bias treats the recent past as the permanent future: after three good years, investors project good years forever and buy risk at its peak price.",
      "None of these biases feels like a mistake from the inside. Herding feels like prudence, anchoring feels like patience, overconfidence feels like skill, and holding a loser feels like loyalty. That is why information alone does not fix them: the bias is the emotional price tag attached to acting against the crowd, against your own purchase price, against your own story about yourself. The professionals who survive longest are not the ones who feel these pulls least; they are the ones who built systems that assume the pulls are coming.",
      "The defenses are structural, not motivational: written rules made in advance (the IPS from Video 5), automatic contributions, rebalancing bands, and judging decisions by the quality of the process rather than by the last outcome."
    ],
    "keyTerms": [
      {
        "term": "Behavioral finance",
        "definition": "the study of how psychology systematically distorts financial decisions."
      },
      {
        "term": "Loss aversion",
        "definition": "the tendency for losses to feel roughly twice as powerful as equal sized gains."
      },
      {
        "term": "Disposition effect",
        "definition": "selling winners too early and holding losers too long."
      },
      {
        "term": "Overconfidence",
        "definition": "overestimating the accuracy of one's own forecasts, leading to excess trading."
      },
      {
        "term": "Herding",
        "definition": "following the crowd's trades rather than one's own analysis."
      },
      {
        "term": "Anchoring",
        "definition": "overweighting an initial number, such as a purchase price, in later decisions."
      },
      {
        "term": "Recency bias",
        "definition": "projecting recent trends indefinitely into the future."
      }
    ],
    "anchorExample": "Two numbers make the whole video concrete. The recovery trap: a position falls 30 percent, from $100 to $70. To get back to $100 it must gain 100 / 70 minus 1 = 42.9 percent. Losses and gains are not symmetric: a 50 percent loss needs a 100 percent gain, and a 40 percent loss needs 66.7 percent. This asymmetry is why loss aversion is not entirely irrational, and why avoiding the deep loss matters more than chasing the extra gain. The overconfidence tax: two investors each put $10,000 into portfolios with the same 10 percent gross annual return. The calm investor keeps the full 10 percent. The frequent trader gives up 2 percent a year to trading costs and taxes, netting 8 percent. Over 20 years: the calm portfolio grows to 10,000 x 1.10^20 = $67,275; the busy one to 10,000 x 1.08^20 = $46,610. Same gross skill, a $20,665 difference, paid entirely to friction the trader's confidence created.",
    "walkAway": [
      "The biggest risk in most portfolios is the owner's behavior at the worst moment, not the assets in the account.",
      "Losses are mathematically heavier than gains: a 50 percent loss needs a 100 percent recovery. Protecting the downside is arithmetic, not timidity.",
      "You cannot willpower your way out of bias. Written rules, automation, and rebalancing bands are the working defenses."
    ]
  },
  {
    "video": 8,
    "title": "Performance Measurement and Attribution",
    "youtubeId": null,
    "coreConcepts": [
      "A return number alone answers nothing. Performance measurement asks three questions in order: How much did the portfolio earn? How much risk did it take to earn it? And compared with what it could have earned passively, was the result skill or luck?",
      "The benchmark is the passive alternative: an index matching the portfolio's asset mix. A large cap stock fund is judged against a large cap index, not against cash and not against a bond index it could never resemble. An unfair benchmark manufactures fake skill and hides real skill.",
      "Risk adjusted measures refine the Sharpe ratio from Foundations. Sharpe divides excess return by total risk (standard deviation). Treynor divides excess return by beta, the market risk only, which suits a portfolio that is one piece of a larger plan. Jensen's alpha is the return left over after CAPM takes its share: positive alpha means the portfolio beat what its market risk alone would predict.",
      "Attribution analysis splits an active result into its causes. The allocation effect rewards or blames the decision to overweight or underweight asset classes versus the benchmark. The selection effect measures picking better or worse securities inside each class. A manager can be right on allocation and wrong on selection in the same year, and the fix for each is different.",
      "One measurement trap: whose return are we quoting? When money moves in and out of a portfolio during the year, the return of the investments and the return the investor personally experienced can part ways. A manager is judged on the return of the strategy itself, with the timing of outside cash flows stripped out, because the manager does not control when clients add or withdraw money. The investor's own experience is shaped by exactly that timing: money added just before a fall earns a worse personal result than the strategy delivered. Both numbers are honest; they answer different questions, and mixing them up starts arguments that neither side deserves.",
      "One year proves almost nothing. Returns are noisy, and a lucky coin flipper looks like a genius for a year. Serious evaluation uses many years, checks whether the process stayed consistent, and asks whether the result survived fees.",
      "The industry answer to cherry picked performance claims is the GIPS standards, global rules for how firms calculate and present performance, the standards the professional CIPM designation is built on. Students do not need the rulebook; they need the instinct behind it: comparable, honest, fully disclosed numbers."
    ],
    "keyTerms": [
      {
        "term": "Benchmark",
        "definition": "a passive index portfolio representing what the investor could have earned without active decisions."
      },
      {
        "term": "Excess return",
        "definition": "portfolio return minus benchmark return (or, in Sharpe and Treynor, minus the risk free rate)."
      },
      {
        "term": "Treynor ratio",
        "definition": "excess return over the risk free rate divided by beta."
      },
      {
        "term": "Jensen's alpha",
        "definition": "actual return minus the return CAPM predicts for the portfolio's beta; the leftover credited to skill or luck."
      },
      {
        "term": "Attribution",
        "definition": "splitting an active return into allocation and selection effects. (Extra reading: professionals also name an interaction effect, the leftover when allocation and selection moves combine; the video does not use it.)"
      },
      {
        "term": "Allocation effect",
        "definition": "the part of an active return caused by weighting asset classes differently from the benchmark."
      },
      {
        "term": "Selection effect",
        "definition": "the part caused by the specific securities chosen within each asset class."
      },
      {
        "term": "GIPS standards",
        "definition": "the global rules for calculating and presenting investment performance honestly and comparably."
      }
    ],
    "anchorExample": "A portfolio returns 12 percent in a year. The risk free rate is 3 percent. The portfolio's standard deviation is 15 percent and its beta is 1.1. Its benchmark, a broad market index, returns 10 percent. Sharpe ratio = (12 minus 3) / 15 = 0.60. Treynor ratio = (12 minus 3) / 1.1 = 8.18 (percent per unit of beta). CAPM expected return = 3% + 1.1 x (10% minus 3%) = 3% + 7.7% = 10.7 percent. Jensen's alpha = 12 minus 10.7 = plus 1.3 percent. The portfolio beat what its market risk alone predicts by 1.3 points. One year of that is a hint, not a verdict. Attribution, allocation only: the benchmark holds 60 percent equities and 40 percent bonds. Equities return 12 percent, bonds 4 percent, so the benchmark returns 0.60 x 12 + 0.40 x 4 = 8.8 percent. A portfolio overweighted to 70 percent equities, earning the same asset class returns, earns 0.70 x 12 + 0.30 x 4 = 9.6 percent. The allocation effect is plus 0.8 percentage points, earned by the weighting decision alone, before any security picking gets credit or blame.",
    "walkAway": [
      "Judge performance in three steps: return, risk taken, and the passive alternative. Skipping any step manufactures conclusions.",
      "Sharpe uses total risk, Treynor uses market risk, alpha asks what is left after market risk is paid. They answer different questions; know which one you are being shown.",
      "Attribution separates the weighting decision from the picking decision, because fixing the wrong one makes performance worse."
    ]
  },
  {
    "video": 9,
    "title": "The Full Portfolio Review (capstone)",
    "youtubeId": null,
    "coreConcepts": [
      "The capstone runs the whole certificate on one model portfolio, in the order a professional review actually happens: restate the mandate, measure performance, check risk, measure drift, decide the trades, write the verdict.",
      "Step one, the mandate: the review is judged against the IPS, not against the year's best performing asset. A portfolio that was supposed to be 60/35/5 and made money acting like 80/20 failed its job while succeeding by accident.",
      "Step two, performance: total return, then the benchmark blended to the same target mix, then the gap. Explain the gap at headline level, naming its main cause in one line, as the worked example does: its stocks outran the index. The full allocation and selection split from Video 8 is the deeper tool; a routine review names the main cause and moves on.",
      "Step three, the risk check: current volatility versus the level the plan assumed (extra reading: beta can serve as the risk measure instead; the video uses volatility), concentration in any single holding or employer, liquidity (how much could be raised in cash within days), and whether any position exists that no one can still explain.",
      "Step four, drift and rebalancing: compare current weights with target weights and the IPS bands. Drift inside the band is monitored; drift outside it is traded back, with the exact trades computed, as in Video 5.",
      "Step five, the verdict: a short written statement a client could read: what the portfolio did, why, what changes and why, and what gets watched next. Writing the verdict is the skill. Every prior video exists so this paragraph can be honest and specific.",
      "The review also names what not to do: no chasing the year's winning asset class, no firing a sound strategy for one bad quarter, and no trade whose only justification is that something must be done."
    ],
    "keyTerms": [
      {
        "term": "Portfolio review",
        "definition": "the periodic, structured check of a portfolio against its mandate, benchmark, risk limits, and targets."
      },
      {
        "term": "Investment policy statement (IPS)",
        "definition": "the written document from Video 5 fixing a portfolio's goals, target allocation, allowed ranges, and rebalancing rule; the mandate a review is judged against."
      },
      {
        "term": "Blended benchmark",
        "definition": "a benchmark built from indexes in the same proportions as the portfolio's target allocation."
      },
      {
        "term": "Rebalancing band",
        "definition": "the permitted deviation from a target weight (for example plus or minus 5 percentage points) before a trade is triggered."
      },
      {
        "term": "Concentration risk",
        "definition": "the danger created when one holding, sector, or employer dominates a portfolio's outcome."
      },
      {
        "term": "Review verdict",
        "definition": "the written conclusion of a review: performance explained, changes decided, watch items named."
      }
    ],
    "anchorExample": "A model portfolio starts the year at $500,000, on target: stocks 300,000 (60 percent), bonds 175,000 (35 percent), cash 25,000 (5 percent). The IPS band is plus or minus 5 points. During the year stocks return 14 percent, bonds 2 percent, cash 1 percent. The risk free rate is 3 percent, and the portfolio's standard deviation is 11 percent. End values: stocks 300,000 x 1.14 = 342,000; bonds 175,000 x 1.02 = 178,500; cash 25,000 x 1.01 = 25,250. Total = 545,750. Portfolio return = 545,750 / 500,000 minus 1 = 9.15 percent. Cross check by weights: 0.60 x 14 + 0.35 x 2 + 0.05 x 1 = 8.40 + 0.70 + 0.05 = 9.15 percent. Agrees. Blended benchmark: the stock index returned 12 percent and the bond index 3 percent, blended at target weights with cash at the risk free 3 percent: 0.60 x 12 + 0.35 x 3 + 0.05 x 3 = 7.20 + 1.05 + 0.15 = 8.40 percent. The portfolio beat its benchmark by 0.75 percentage points, mainly because its stocks outran the index. Risk check: Sharpe ratio = (9.15 minus 3) / 11 = 0.56. Risk stayed near plan; no single holding exceeds 8 percent of the portfolio. Drift: end weights are stocks 342,000 / 545,750 = 62.7 percent, bonds 32.7 percent, cash 4.6 percent. Stocks are 2.7 points over target, inside the 5 point band but trending out after one more strong year, so this review rebalances anyway as planned maintenance. Rebalancing trades, back to 60/35/5 of 545,750: target stocks = 0.60 x 545,750 = 327,450, so sell 14,550 of stocks. Target bonds = 0.35 x 545,750 = 191,012.50, so buy 191,012.50 minus 178,500 = 12,512.50 of bonds. Target cash = 0.05 x 545,750 = 27,287.50, so add 27,287.50 minus 25,250 = 2,037.50 to cash. Check: 12,512.50 + 2,037.50 = 14,550, exactly the stock sale. The trades add up, which is the test every review's trade list must pass. Verdict: the portfolio beat its blended benchmark by 0.75 points with risk on plan, drift is corrected back to target, and the watch item for next year is the stock overweight rebuilding if equities run again.",
    "walkAway": [
      "A review is judged against the mandate and the blended benchmark, never against the best performing asset of the year.",
      "Measure in order: performance, risk, drift. Then trade only what the measurements and the IPS bands call for.",
      "The verdict is a written paragraph with numbers in it. If the trades do not add up, the review is not done."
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
        "prompt": "An invented company's net income rises 25 percent this year, but its operating cash flow falls, because accounts receivable grew much faster than revenue. What is the analyst's best interpretation?",
        "options": [
          "Earnings quality is a concern, because profit is being booked faster than customers are paying cash",
          "The company is definitely committing fraud",
          "Cash flow does not matter as long as net income grows",
          "The receivables growth proves revenue growth is strong"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "A company reports operating cash flow of $420 million, capital expenditures of $150 million, and net income of $300 million. What is its free cash flow, and what is its cash conversion?",
        "options": [
          "FCF $570 million; conversion 190 percent",
          "FCF $150 million; conversion 50 percent",
          "FCF $270 million; conversion 90 percent",
          "FCF $300 million; conversion 100 percent"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which of these is a moat, in the sense used in this course?",
        "options": [
          "A stock price that has doubled in a year",
          "Customers facing high switching costs if they move to a competitor",
          "One quarter of unusually strong sales",
          "A famous chief executive"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A student's DCF values a stock at three times its market price. What is the professional next step?",
        "options": [
          "Conclude the market is wrong and the model is right",
          "Publish the $3x target immediately",
          "Check the model's assumptions, especially terminal growth and the discount rate, and run sensitivities, because the burden of proof is on the model",
          "Raise the forecast growth rate until the gap gets bigger"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "Next year's free cash flow is forecast at $50 million, growing at 4 percent per year indefinitely. The discount rate is 9 percent. Using the growing perpetuity formula, what is the value of this cash flow stream?",
        "options": [
          "$555.6 million",
          "$1,000 million",
          "$625 million",
          "$1,250 million"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Why does a DCF subtract net debt from enterprise value to get the value per share?",
        "options": [
          "Because debt is not a real obligation",
          "Because enterprise value belongs to all funders, lenders included; equity value is only what remains for shareholders after debt holders' claim, net of cash",
          "Because shares are always worth less than the business",
          "Because cash is subtracted from share prices by the exchange"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "A bond fund loses 6 percent in a quarter in which no issuer defaulted and no issuer was downgraded, but market interest rates rose sharply. What most likely explains the loss?",
        "options": [
          "Credit risk",
          "Fraud inside the fund",
          "Duration: the fund's bonds fell in price because rates rose",
          "Bonds cannot lose value without a default, so the report must be wrong"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A bond priced at $1,000 has a modified duration of 2.67. Market yields rise by 0.5 percentage points. Approximately what is the new price?",
        "options": [
          "$1,013.35",
          "$986.65",
          "$973.30",
          "$1,000.00"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Credit spreads across corporate bonds widen sharply over a month. What is the market mainly saying?",
        "options": [
          "It expects interest rates to fall",
          "It is pricing a higher risk of defaults and demanding more compensation to bear it",
          "Corporate bonds have become safer",
          "The government is about to ban corporate bonds"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Scenario",
        "video": 1,
        "prompt": "An analyst presents a glowing view of a company. Asked what evidence would change their mind, they cannot name anything. What has gone wrong?",
        "options": [
          "Nothing; confidence is the mark of a good analyst",
          "They skipped the balance sheet check",
          "They have a conclusion, not a thesis: analysis requires a stated bear case that could, in principle, prove the view wrong",
          "They used a bottom up instead of a top down approach"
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
        "prompt": "The risk free rate is 3 percent, the expected market return is 11 percent, and a stock's beta is 0.8. Using CAPM, what is the stock's expected return?",
        "options": [
          "11.8 percent",
          "8.8 percent",
          "11.0 percent",
          "9.4 percent"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Scenario",
        "video": 4,
        "prompt": "A portfolio sits noticeably below the efficient frontier. What does that fact alone tell the investor?",
        "options": [
          "The portfolio is well diversified",
          "Another portfolio exists offering more expected return for the same risk, or the same return for less risk, so this one is dominated",
          "The portfolio will lose money next year",
          "Its beta must be above 1.0"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Under CAPM, why is an investor not paid a premium for bearing company specific (unsystematic) risk?",
        "options": [
          "Because company specific risk does not exist",
          "Because regulators set the premium to zero",
          "Because that risk can be diversified away at no cost, and markets do not pay for risk that can be removed for free",
          "Because beta cannot measure it"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Scenario",
        "video": 5,
        "prompt": "An investor has a 30 year horizon and a stable job, so her ability to bear risk is high. But in the last downturn she sold everything at the bottom and stayed in cash for two years. When setting her allocation, what binds?",
        "options": [
          "Her ability to bear risk, because the horizon is long",
          "Her willingness to bear risk, because the lower of ability and willingness is the binding constraint, and her behavior shows willingness is lower",
          "Neither; she should hold 100 percent stocks because she is young",
          "Her employer's retirement plan default, which decides for her"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Data",
        "video": 5,
        "prompt": "A $100,000 portfolio targets 70 percent stocks and 30 percent bonds. Over the year stocks rise 25 percent and bonds are flat. What rebalancing trade restores the target?",
        "options": [
          "Sell $17,500 of stocks",
          "Buy $5,250 more stocks",
          "Sell $5,250 of stocks and buy $5,250 of bonds",
          "Sell $12,500 of stocks"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "What is the main purpose of an investment policy statement?",
        "options": [
          "To predict next year's market returns",
          "To record goals, target allocation, allowed ranges, and rebalancing rules in advance, so decisions in a panic were already made calmly",
          "To guarantee the portfolio never loses money",
          "To replace the need for diversification"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Data",
        "video": 6,
        "prompt": "You bought a put option with a $60 strike for a premium of $3 per share. At expiry the stock trades at $48. What is your net gain per share on the option?",
        "options": [
          "$12",
          "$0, the option expires worthless",
          "$15",
          "$9"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Scenario",
        "video": 6,
        "prompt": "A manager says he hedged his stock portfolio. His hedge position makes money when the stock market rises and loses money when it falls, in the same direction as the portfolio itself. What is the correct assessment?",
        "options": [
          "It is a good hedge because it makes money in good times",
          "It is not a hedge at all; it moves with the portfolio, so it adds exposure instead of offsetting it",
          "It is a hedge as long as it uses derivatives",
          "It is a hedge because the manager intended it to be one"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "What turns derivatives from hedging tools into disasters, in case after case?",
        "options": [
          "The fact that they are traded on exchanges",
          "Leverage combined with speculation: positions sized to an opinion rather than to an exposure, so losses outgrow the original risk",
          "Paying a premium for an option",
          "Daily settlement of futures contracts"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Scenario",
        "video": 5,
        "prompt": "A portfolio's IPS allows tactical tilts of at most 5 percentage points from target. Convinced a crash is coming, the manager moves 40 points from stocks into cash. Whatever the forecast's merit, what is the problem?",
        "options": [
          "Cash earns no return",
          "The move breaks the policy the portfolio was promised to follow; tactical allocation is bounded by design, and a 40 point move is a new strategy adopted mid stream without a mandate",
          "There is no problem if the forecast turns out right",
          "Rebalancing should have been used instead of selling"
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
        "prompt": "A position falls 40 percent. What gain is required to get back to break even?",
        "options": [
          "40 percent",
          "60 percent",
          "66.7 percent",
          "140 percent"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Scenario",
        "video": 7,
        "prompt": "An investor reliably sells stocks soon after they rise 10 percent, saying she likes to lock in wins, while holding stocks down 40 percent for years because she does not want to admit the loss. What is this pattern called?",
        "options": [
          "Herding",
          "The disposition effect",
          "Anchoring",
          "Recency bias"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "Which defense against behavioral bias actually works, according to this course?",
        "options": [
          "Reading more market news every day",
          "Trying harder to stay calm",
          "Resolving to be rational from now on",
          "Written rules set in advance, automatic contributions, and rebalancing bands, which remove the decision from the emotional moment"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Data",
        "video": 8,
        "prompt": "A portfolio returns 15 percent. The risk free rate is 4 percent, the portfolio's beta is 1.25, and the market returns 12 percent. What is the portfolio's Jensen's alpha?",
        "options": [
          "Plus 3.0 percent",
          "Plus 1.0 percent",
          "0 percent",
          "Minus 1.0 percent"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Scenario",
        "video": 8,
        "prompt": "A small cap stock fund advertises that it beat the S&P 500 by 4 points last year and presents this as proof of manager skill. What is the first measurement objection?",
        "options": [
          "One year is plenty of time to prove skill",
          "The benchmark is wrong: a small cap fund must be judged against a small cap index, because the comparison has to represent the passive alternative the investor actually had",
          "Funds are not allowed to advertise returns",
          "The S&P 500 is a bond index"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "In attribution analysis, what does the selection effect measure?",
        "options": [
          "The return caused by weighting asset classes differently from the benchmark",
          "The fees charged by the fund",
          "The return caused by the specific securities chosen within each asset class, compared with that class's benchmark return",
          "The effect of the investor's deposits and withdrawals"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Data",
        "video": 9,
        "prompt": "A portfolio holds 50 percent in an asset returning 10 percent, 30 percent in an asset returning 4 percent, and 20 percent in an asset returning minus 2 percent. What is the portfolio's return?",
        "options": [
          "12.0 percent",
          "4.0 percent",
          "5.8 percent",
          "6.2 percent"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Scenario",
        "video": 9,
        "prompt": "A review finds a portfolio beat its blended benchmark for the year, but only because the manager quietly let the stock weight run to 85 percent against a 60 percent mandate. How should the review judge the year?",
        "options": [
          "A success, because the return beat the benchmark",
          "A failure of process: the portfolio took risk the mandate never approved, and the review judges performance against the mandate first",
          "A success, because mandates are guidelines",
          "Neither; returns are all that can be measured"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "What is the purpose of a rebalancing band, such as plus or minus 5 percentage points?",
        "options": [
          "To force a trade every month",
          "To guarantee the target allocation is never missed",
          "To define how far weights may drift before a trade is triggered, balancing risk control against needless trading costs",
          "To set the portfolio's expected return"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Scenario",
        "video": 7,
        "prompt": "A stock an investor bought at $80 now trades at $45. Its business has clearly deteriorated, but the investor refuses to sell, saying she will sell when it gets back to $80. Which bias is running this decision?",
        "options": [
          "Anchoring to the purchase price, which the market does not know or care about",
          "Herding",
          "Overconfidence",
          "Recency bias"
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
        "prompt": "A company reports net income of $180 million, operating cash flow of $120 million, and capital expenditures of $60 million. What is its free cash flow, and what does it signal?",
        "options": [
          "FCF $240 million; excellent cash conversion",
          "FCF $60 million; conversion of 33 percent, an earnings quality warning",
          "FCF $120 million; conversion of 67 percent, healthy",
          "FCF $180 million; conversion of 100 percent"
        ]
      },
      {
        "id": "final-q2",
        "type": "Scenario",
        "video": 1,
        "prompt": "An analyst starts by studying the economy, then the industry outlook, and only then picks individual companies in the favored industry. Which approach is this?",
        "options": [
          "Bottom up",
          "Technical analysis",
          "Top down",
          "Attribution analysis"
        ]
      },
      {
        "id": "final-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which fact pattern best supports the claim that a company has a moat?",
        "options": [
          "Earnings doubled in one unusually strong year",
          "The company earned returns well above its cost of capital for a decade while competitors with similar products could not take its customers",
          "The stock is widely discussed online",
          "The company is the largest in its industry this year"
        ]
      },
      {
        "id": "final-q4",
        "type": "Scenario",
        "video": 1,
        "prompt": "A company's revenue grows 30 percent, net income grows 35 percent, but accounts receivable grows 90 percent and operating cash flow is negative. What is the analyst's main concern?",
        "options": [
          "The company is growing too slowly",
          "Profit is not converting to cash; sales may be pushed onto customers who are not paying promptly, so earnings quality is suspect",
          "The company has too little debt",
          "Depreciation must be too high"
        ]
      },
      {
        "id": "final-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A stock will pay a dividend of $2.50 next year. Dividends grow at 5 percent per year and investors require an 11 percent return. Using the dividend growth model, what is the stock's value?",
        "options": [
          "$22.73",
          "$50.00",
          "$25.00",
          "$41.67"
        ]
      },
      {
        "id": "final-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "In most DCF valuations, the terminal value makes up more than half of the total value. What follows from that?",
        "options": [
          "The forecast years matter most, because they come first",
          "The assumptions about the distant future (terminal growth and discount rate) deserve the most scrutiny, because they drive the answer",
          "DCF should never be used",
          "Terminal value can safely be ignored"
        ]
      },
      {
        "id": "final-q7",
        "type": "Scenario",
        "video": 2,
        "prompt": "An analyst builds a DCF, dislikes that it values a stock far below the market price, and lowers the discount rate until the model matches the price. He then reports the stock as fairly valued. What went wrong?",
        "options": [
          "Nothing; calibrating to the market is standard practice",
          "The model stopped being an independent check: he reverse engineered the answer, so the valuation now just repeats the price it was supposed to test",
          "He should have raised the discount rate instead",
          "DCF cannot be used on stocks with dividends"
        ]
      },
      {
        "id": "final-q8",
        "type": "Data",
        "video": 2,
        "prompt": "A DCF produces an enterprise value of $2,400 million. The company has $500 million of debt, $100 million of cash, and 200 million shares outstanding. What is the value per share?",
        "options": [
          "$12.00",
          "$9.50",
          "$10.00",
          "$14.50"
        ]
      },
      {
        "id": "final-q9",
        "type": "Data",
        "video": 3,
        "prompt": "A bond portfolio has a modified duration of 5.2 and a value of $1,000,000. Market yields fall by 1 percentage point. Approximately what is the portfolio's new value?",
        "options": [
          "$948,000",
          "$1,005,200",
          "$1,520,000",
          "$1,052,000"
        ]
      },
      {
        "id": "final-q10",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "A zero coupon bond matures in 10 years and pays nothing until then. What is its Macaulay duration?",
        "options": [
          "Zero years, because it pays no coupons",
          "10 years, because every dollar of its value arrives at maturity",
          "5 years, halfway to maturity",
          "It cannot be computed without a coupon"
        ]
      },
      {
        "id": "final-q11",
        "type": "Scenario",
        "video": 3,
        "prompt": "Over one month, government bond yields barely move, but corporate bond yields jump and credit spreads widen sharply. What is the market pricing?",
        "options": [
          "A change in interest rate policy",
          "Higher expected default losses on corporate issuers; the move is credit fear, not a rate move",
          "A shortage of corporate bonds",
          "Lower inflation only"
        ]
      },
      {
        "id": "final-q12",
        "type": "Data",
        "video": 4,
        "prompt": "A portfolio holds 60 percent in a fund with a beta of 1.3 and 40 percent in a fund with a beta of 0.7. What is the portfolio's beta?",
        "options": [
          "1.00",
          "2.00",
          "1.06",
          "0.94"
        ]
      },
      {
        "id": "final-q13",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "What does a point on the efficient frontier represent?",
        "options": [
          "A portfolio guaranteed not to lose money",
          "The single best portfolio for every investor",
          "A portfolio that cannot be beaten on both return and risk at once: nothing offers more return for the same risk or less risk for the same return",
          "A portfolio with a beta of exactly 1.0"
        ]
      },
      {
        "id": "final-q14",
        "type": "Scenario",
        "video": 4,
        "prompt": "A stock has a beta of 0.5. The market rises 20 percent in a year. Ignoring company specific news, roughly what move does CAPM's logic lead you to expect from the stock, and why?",
        "options": [
          "About 20 percent, because all stocks follow the market equally",
          "About 10 percent, because a beta of 0.5 means the stock tends to move about half as much as the market",
          "About 40 percent, because low beta stocks catch up",
          "Nothing can be said, because beta describes dividends"
        ]
      },
      {
        "id": "final-q15",
        "type": "Data",
        "video": 4,
        "prompt": "Two assets each have a standard deviation of 20 percent and are held in equal weights. Their correlation is exactly 1.0. What is the portfolio's standard deviation?",
        "options": [
          "14.14 percent",
          "10.0 percent",
          "0 percent",
          "20.0 percent"
        ]
      },
      {
        "id": "final-q16",
        "type": "Scenario",
        "video": 5,
        "prompt": "A saver puts the entire deposit for a house purchase, needed in 18 months, into a stock fund because stocks have the best long run returns. What is the core mistake?",
        "options": [
          "Stocks are always a bad investment",
          "The time horizon is too short to ride out a drawdown; ability to bear risk is set by when the money is needed, not by long run averages",
          "He should have used a leveraged fund for a short horizon",
          "House deposits must legally be held in cash"
        ]
      },
      {
        "id": "final-q17",
        "type": "Data",
        "video": 5,
        "prompt": "A portfolio is worth $400,000. Stocks are $260,000 and the target stock weight is 60 percent. Ignoring price moves during the trade, what rebalancing trade restores the target?",
        "options": [
          "Sell $60,000 of stocks",
          "Sell $20,000 of stocks",
          "Buy $20,000 of stocks",
          "No trade; 65 percent rounds to 60 percent"
        ]
      },
      {
        "id": "final-q18",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "What is the difference between strategic and tactical allocation?",
        "options": [
          "Strategic is for stocks and tactical is for bonds",
          "Strategic allocation is the long term target mix; tactical allocation is a bounded, temporary tilt away from it based on a market view",
          "Tactical allocation is the long term target and strategic is the tilt",
          "There is no difference"
        ]
      },
      {
        "id": "final-q19",
        "type": "Data",
        "video": 6,
        "prompt": "A manager wants to hedge a $3,600,000 stock portfolio with a beta of 1.0 using index futures worth $120,000 per contract. How many contracts should she short?",
        "options": [
          "3 contracts",
          "300 contracts",
          "30 contracts",
          "36 contracts"
        ]
      },
      {
        "id": "final-q20",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "What does the buyer of a call option own?",
        "options": [
          "An obligation to buy the underlying at the strike price",
          "The right, not the obligation, to buy the underlying at the strike price, for which she paid a premium",
          "Shares of the underlying stock",
          "A guaranteed profit"
        ]
      },
      {
        "id": "final-q21",
        "type": "Scenario",
        "video": 6,
        "prompt": "An airline hedges next year's fuel with futures. Fuel prices fall, so the futures position shows a large loss, and a board member calls the hedge a costly mistake. What is the correct response?",
        "options": [
          "He is right; a hedge that loses money was a bad hedge",
          "The hedge did its job: it locked in the fuel cost, and the futures loss is offset by the cheaper fuel the airline now buys; the hedge must be judged together with the exposure it protected",
          "The airline should double the hedge to win the money back",
          "Futures should never be used by operating companies"
        ]
      },
      {
        "id": "final-q22",
        "type": "Data",
        "video": 7,
        "prompt": "An investment falls 25 percent. What gain is needed to break even?",
        "options": [
          "25 percent",
          "30 percent",
          "33.3 percent",
          "75 percent"
        ]
      },
      {
        "id": "final-q23",
        "type": "Scenario",
        "video": 7,
        "prompt": "An investor buys a cryptocurrency only after three coworkers describe doubling their money, without reading anything about it himself. Two weeks later he sells in a panic when they do. Which bias best explains the round trip?",
        "options": [
          "Anchoring",
          "Herding, buying and selling because the crowd did",
          "The disposition effect",
          "Loss aversion alone"
        ]
      },
      {
        "id": "final-q24",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "Loss aversion means that, for most people:",
        "options": [
          "Gains and losses of the same size feel equal",
          "Losses feel roughly twice as powerful as gains of the same size, which distorts decisions around selling and risk",
          "People refuse all risk after any loss",
          "People enjoy losses slightly"
        ]
      },
      {
        "id": "final-q25",
        "type": "Data",
        "video": 8,
        "prompt": "Fund A returns 11 percent with a standard deviation of 16 percent. Fund B returns 9 percent with a standard deviation of 10 percent. The risk free rate is 3 percent. Which fund has the higher Sharpe ratio?",
        "options": [
          "Fund A, 0.50 against 0.60",
          "Fund B, 0.60 against 0.50",
          "They are equal",
          "Sharpe ratios cannot compare funds with different returns"
        ]
      },
      {
        "id": "final-q26",
        "type": "Scenario",
        "video": 8,
        "prompt": "A manager beats her blended benchmark by 1.5 points. Attribution shows her overweight in bonds during a bond rally added 2.2 points, while her bond picks inside the portfolio subtracted 0.7 points. What is the correct reading?",
        "options": [
          "She is a skilled bond picker",
          "The win came from the allocation decision; her selection actually hurt, so the two skills must be judged and fixed separately",
          "Attribution must be wrong, because she beat the benchmark",
          "She should be judged only on the total"
        ]
      },
      {
        "id": "final-q27",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "What problem do the GIPS standards exist to solve?",
        "options": [
          "Low investment returns",
          "Firms cherry picking their best accounts and periods when advertising performance; the standards force comparable, fully disclosed performance presentation",
          "High fund fees",
          "Market volatility"
        ]
      },
      {
        "id": "final-q28",
        "type": "Data",
        "video": 9,
        "prompt": "A review covers a portfolio now worth $800,000. Stocks are $536,000, the target stock weight is 60 percent, and the IPS band is plus or minus 5 points. What does the review conclude and do?",
        "options": [
          "Stocks are 67 percent, outside the band; sell $56,000 of stocks to return to the $480,000 target weight",
          "Stocks are 67 percent, inside the band; do nothing",
          "Stocks are 60 percent; no drift occurred",
          "Buy $56,000 of stocks to use the full band"
        ]
      },
      {
        "id": "final-q29",
        "type": "Scenario",
        "video": 9,
        "prompt": "During a review, the team finds a sizable position that no one can explain: no thesis, no record of why it was bought, and it fits no part of the mandate. What does a proper review do with it?",
        "options": [
          "Leave it; selling might realize a loss",
          "Flag it as a mandate failure: a position that cannot be explained cannot be risk managed, and the review recommends removing it or formally re underwriting it against the IPS",
          "Average down to improve the entry price",
          "Move it to a different account so the review looks cleaner"
        ]
      },
      {
        "id": "final-q30",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "Which of these is a complete review verdict, in the sense taught in the capstone?",
        "options": [
          "\"The portfolio did fine this year.\"",
          "\"Returns were good, so no changes are needed.\"",
          "\"The portfolio returned 9.15 percent against a blended benchmark of 8.40 percent with risk on plan; drift took stocks to 62.7 percent against a 60 percent target, so we sold 14,550 of stocks to rebalance; the watch item is the stock overweight rebuilding if equities run again.\"",
          "\"We should move everything into last year's best performing fund.\""
        ]
      }
    ]
  }
];
