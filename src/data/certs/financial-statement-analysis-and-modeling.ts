/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-finance-l2/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in financial-statement-analysis-and-modeling-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "Statements at Analyst Depth",
    "youtubeId": null,
    "coreConcepts": [
      "Foundations taught you to read the statements as reported. Analysts rarely analyze the reported number directly, because reported earnings mix the ongoing business with one time events.",
      "Normalizing (also called adjusting or cleaning) earnings means removing nonrecurring items so the number reflects the business that will still be there next year: gains on asset sales, restructuring charges, lawsuit settlements, natural disaster losses, and one off tax items (extra reading beyond the video: the video's own list names the other four).",
      "Adjustments are made after tax. A pretax gain of $900,000 at a 25 percent tax rate added $675,000 to net income, not $900,000, so removing it means subtracting $675,000.",
      "Recurring \"one time\" items are a red flag. A company that books a restructuring charge every year has a recurring cost wearing a costume; analysts stop removing it and treat it as a normal expense.",
      "The same cleaning applies to the balance sheet and cash flow statement: separate the operating core from investing one offs before computing ratios or trends.",
      "Normalized numbers are an analyst's estimate, not a fact. Two honest analysts can normalize differently, which is why the adjustments must always be listed, never buried."
    ],
    "keyTerms": [
      {
        "term": "Nonrecurring item",
        "definition": "a gain or loss not expected to repeat as part of normal operations."
      },
      {
        "term": "Normalized earnings",
        "definition": "reported earnings adjusted to remove nonrecurring items, stated after tax."
      },
      {
        "term": "Underlying performance",
        "definition": "the earning power of the ongoing business, which normalization tries to estimate."
      },
      {
        "term": "Core revenue",
        "definition": "revenue from the company's continuing operations, excluding one off sales of assets or divisions. (Extra reading beyond the video.)"
      },
      {
        "term": "Adjustment bridge",
        "definition": "a schedule that walks from the reported figure to the normalized figure, one item at a time."
      },
      {
        "term": "Earnings quality",
        "definition": "how well reported earnings reflect cash generating, repeatable business performance. (Extra reading beyond the video.)"
      }
    ],
    "anchorExample": "A company reports net income of $4,200,000. Inside it sit a one time pretax gain of $900,000 from selling land, and a pretax restructuring charge of $300,000. The tax rate is 25 percent. Remove the gain, after tax: $900,000 x (1 minus 0.25) = $675,000. Subtract: 4,200,000 minus 675,000 = 3,525,000. Add back the charge, after tax: $300,000 x (1 minus 0.25) = $225,000. Add: 3,525,000 plus 225,000 = $3,750,000 normalized net income. The ongoing business earns about $3.75 million, not $4.2 million. Any margin, growth rate, or multiple built on the reported figure overstates the business by 12 percent.",
    "walkAway": [
      "Analyze the business that repeats, not the year that happened. Normalize first, ratio second.",
      "Every adjustment is after tax. A pretax item never moves net income by its full pretax amount.",
      "If a \"one time\" item shows up every year, it is a cost of doing business. Treat it that way.",
      "Every adjustment gets listed in the open. A normalized number no one can audit is just another reported number."
    ]
  },
  {
    "video": 2,
    "title": "Advanced Ratio and Trend Analysis",
    "youtubeId": null,
    "coreConcepts": [
      "Foundations ratios describe a company. Advanced analysis explains why the numbers moved, by breaking ratios into their drivers.",
      "The DuPont decomposition splits ROE into three multiplicative parts: net profit margin (profitability) x asset turnover (efficiency) x equity multiplier (leverage). ROE can rise because the business improved, or because it borrowed more. DuPont tells you which.",
      "Common-size statements restate every line as a percent of one base: revenue on the income statement, total assets on the balance sheet. Size disappears, structure appears, and companies of different sizes become directly comparable.",
      "Trend analysis tracks a company's own ratios across years. A margin sliding 2 points over three years is a story no single year snapshot can tell. Direction is information: a current ratio of 1.4 means one thing if it was 1.9 three years ago, and something entirely different if it was 1.1. A single year is a photograph; three years is the beginning of a plot.",
      "The cash conversion cycle measures how long cash is trapped in operations: days inventory outstanding plus days sales outstanding minus days payables outstanding. A longer cycle means growth consumes more cash.",
      "Ratios still need benchmarks: the company's own history, its closest peers, and industry norms, in that order of trust."
    ],
    "keyTerms": [
      {
        "term": "DuPont decomposition",
        "definition": "expressing ROE as margin x asset turnover x equity multiplier."
      },
      {
        "term": "Asset turnover",
        "definition": "revenue divided by average total assets; how hard the asset base works."
      },
      {
        "term": "Equity multiplier",
        "definition": "average total assets divided by average equity; the leverage term in DuPont."
      },
      {
        "term": "Common-size statement",
        "definition": "a statement with every line expressed as a percent of a single base figure."
      },
      {
        "term": "Days inventory outstanding (DIO)",
        "definition": "inventory divided by COGS, times 365. (Extra reading beyond the video: the video teaches the cycle as three named clocks in plain words and uses neither the abbreviations nor the formulas.)"
      },
      {
        "term": "Days sales outstanding (DSO)",
        "definition": "receivables divided by revenue, times 365. (Extra reading beyond the video.)"
      },
      {
        "term": "Days payables outstanding (DPO)",
        "definition": "payables divided by COGS, times 365. (Extra reading beyond the video.)"
      },
      {
        "term": "Cash conversion cycle",
        "definition": "DIO plus DSO minus DPO, in days."
      }
    ],
    "anchorExample": "A company reports net income of $600,000, revenue of $5,000,000, average total assets of $4,000,000, and average equity of $2,500,000. Margin: 600,000 / 5,000,000 = 12 percent. Asset turnover: 5,000,000 / 4,000,000 = 1.25. Equity multiplier: 4,000,000 / 2,500,000 = 1.6. DuPont ROE: 0.12 x 1.25 x 1.6 = 24 percent. Direct check: 600,000 / 2,500,000 = 24 percent. The decomposition agrees. Reading: if next year ROE rises to 27 percent while margin falls to 11 percent, DuPont forces the question: turnover or leverage must have done the lifting, and leverage driven ROE is risk, not improvement.",
    "walkAway": [
      "Never quote ROE without its DuPont drivers. The same ROE can be earned three very different ways, at three very different risk levels.",
      "Common-size statements compare structure, not size. They are the fastest honest way to compare two companies.",
      "A lengthening cash conversion cycle is a cash warning even when profits look fine."
    ]
  },
  {
    "video": 3,
    "title": "Excel for Modeling",
    "youtubeId": null,
    "coreConcepts": [
      "A model is a machine for answering questions, not a picture of numbers. Its structure decides whether anyone, including you in three weeks, can trust or change it.",
      "Separate inputs from calculations. Every assumption lives once, in a clearly marked input cell. Formulas point at inputs; numbers are never typed inside formulas. Change the assumption once and the whole model updates.",
      "Consistent formulas across time. One formula per row, copied across every year. A row whose formula changes mid row hides a break that no one will find by reading.",
      "Formatting is communication. A common convention: blue font for hard coded inputs, black for formulas, shaded cells for links from other statements. The convention matters less than consistency, but a reader must be able to see at a glance what can be typed over and what must not be.",
      "Build checks in, do not bolt them on. A balance check cell that subtracts liabilities plus equity from assets and shows zero, a cash check that ties the cash flow statement to the balance sheet, and subtotal checks that re-add components. A check that fails must be loud: conditional formatting, an ERROR flag, anything a tired analyst cannot scroll past. A quiet check that a tired analyst can scroll past at midnight is not a check at all.",
      "Keep units, signs, and dates labeled on every block. Half of all model errors are unit errors (thousands mixed with millions) and sign errors (an outflow typed positive).",
      "Keep an audit trail. Any output should be traceable back through its formulas to the inputs that produced it. If you cannot walk that path, neither can the person reviewing your work, and unreviewable work is untrusted work.",
      "A model has a geography. Inputs sit at the front, calculations in the middle, outputs and checks at the end, so a reader's eye and a formula's references travel the same way. Nothing reaches backward, and nothing hides on a mystery tab. If you cannot tell within thirty seconds where the assumptions live, you are not looking at a model; you are looking at a junk drawer with formulas in it. Date and version your work, so the file you fixed is never confused with the file you presented."
    ],
    "keyTerms": [
      {
        "term": "Input cell",
        "definition": "a cell holding a typed assumption, the only place hard coded numbers belong."
      },
      {
        "term": "Formula cell",
        "definition": "a cell holding a calculation that references other cells."
      },
      {
        "term": "Hardcoding",
        "definition": "typing a number inside a formula, where it becomes invisible and unchangeable."
      },
      {
        "term": "Balance check",
        "definition": "a cell that verifies assets equal liabilities plus equity in every period."
      },
      {
        "term": "Roll-forward",
        "definition": "a schedule built as beginning balance plus additions minus subtractions equals ending balance. (Extra reading beyond the video: this term is taught in Video 5, where the PP&E schedule is built as one; it appears here as a forward reference.)"
      },
      {
        "term": "Audit trail",
        "definition": "the ability to trace any output back through formulas to the inputs that produced it."
      }
    ],
    "anchorExample": "A draft model shows total assets of $12,450,000 and total liabilities plus equity of $12,405,000 in the forecast year. Balance check: 12,450,000 minus 12,405,000 = $45,000, not zero. The model does not balance and every output downstream is suspect until the gap is found. The hunt order: first the newest schedule (the last thing edited is the likeliest break), then any row whose formula differs from its neighbors, then typed constants inside formulas. A model with no check cell would have shipped this error silently. The check cell cost one formula and caught a $45,000 break.",
    "walkAway": [
      "Inputs once, formulas everywhere else. A number typed inside a formula is a future error already scheduled.",
      "If the model has no check cells, it has not been checked. Build the balance check before the forecast, not after.",
      "Formatting conventions are a safety system: they tell the next reader what is safe to touch."
    ]
  },
  {
    "video": 4,
    "title": "Building the Income Statement Forecast",
    "youtubeId": null,
    "coreConcepts": [
      "The income statement forecast starts with revenue built from drivers, not from a growth percentage typed over last year's total. The two workhorse drivers are volume (units sold) and price. Revenue = units x price, and each driver gets its own assumption that a reviewer can argue with.",
      "Driver based forecasts expose the story: volume growth of 6 percent with price growth of 3 percent compounds to 9.18 percent revenue growth, and each piece can be challenged separately. A flat 9 percent growth assumption hides both.",
      "Below revenue, forecast each line by its own logic. COGS usually follows a gross margin assumption or unit costs (extra reading beyond the video: this lesson builds COGS from the margin route only), not revenue's growth rate. Operating expenses split into fixed lines (rent, salaries) that step up on their own schedule and variable lines that scale with revenue.",
      "Margins are assumptions, not outcomes. When a forecast shows margin expanding, the model must say why: price, mix, or cost. Unexplained margin expansion is the most common way forecasts lie.",
      "Forecast in the open: every projected line traces to a named driver or a named margin, so the whole statement can be rebuilt by a second analyst from the assumptions alone. A line that cannot be tied to a driver, a margin, or a schedule is not a forecast yet; it is a placeholder, and placeholders get labeled as such until they earn a real assumption.",
      "Source the drivers like you mean it. A volume assumption can be checked against the company's capacity, its order book, and the size of its market; a price assumption against competitors and against what customers actually paid last year. Run the cruelest sanity check of all: does the factory exist? A forecast that sells more units than the company's plants can physically produce is not optimistic, it is impossible. And compare last year's forecast to last year's actual before building this year's: a team that overshot volume by twenty percent last year has told you something important about this year's six percent."
    ],
    "keyTerms": [
      {
        "term": "Driver",
        "definition": "an operational quantity, like units or price, that determines a financial line."
      },
      {
        "term": "Driver based forecast",
        "definition": "a forecast built by projecting drivers and letting the financial lines follow."
      },
      {
        "term": "Gross margin assumption",
        "definition": "the forecast gross profit percent, from which COGS is derived."
      },
      {
        "term": "Fixed cost",
        "definition": "a cost that does not move with volume in the forecast period."
      },
      {
        "term": "Variable cost",
        "definition": "a cost that scales with volume or revenue."
      },
      {
        "term": "Mix",
        "definition": "the blend of products sold; a richer mix can lift margin with no price change. (Extra reading beyond the video: the video uses the word once, inside the margin explanation, without defining it as a term.)"
      }
    ],
    "anchorExample": "A company sells 120,000 units at $25 each. Next year volume grows 6 percent and price rises 3 percent. Gross margin is forecast at 40 percent. Units: 120,000 x 1.06 = 127,200. Price: $25 x 1.03 = $25.75. Revenue: 127,200 x $25.75 = $3,275,400. Growth check: 1.06 x 1.03 = 1.0918, so revenue grows 9.18 percent, matching 3,275,400 / 3,000,000. COGS at a 40 percent gross margin: 60 percent x 3,275,400 = $1,965,240. Gross profit: $1,310,160. Every number in the forecast can be defended or attacked one driver at a time. That is the point of building it this way.",
    "walkAway": [
      "Forecast drivers, not totals. Units and price can be researched and debated; a bare growth rate cannot.",
      "Margin is an assumption with a burden of proof. If it improves, the model must name the reason.",
      "Fixed and variable costs behave differently. Forecasting them with one growth rate guarantees both are wrong."
    ]
  },
  {
    "video": 5,
    "title": "Building the Balance Sheet",
    "youtubeId": null,
    "coreConcepts": [
      "The balance sheet forecast is a set of schedules, one per major line, each a roll-forward: beginning balance plus additions minus subtractions equals ending balance.",
      "Working capital lines are forecast from days assumptions tied to the income statement: receivables from DSO and revenue, inventory from DIO and COGS, payables from DPO and COGS. When revenue grows, these balances grow with it, and the growth consumes cash. Video 6 collects that bill.",
      "The PP&E schedule is the model's engine room: beginning net PP&E plus capital expenditures minus depreciation equals ending net PP&E. It produces two outputs at once, the depreciation line for the income statement and the capex line for the cash flow statement.",
      "Depreciation itself comes from a simple rule per asset or asset pool: cost divided by useful life, straight line, unless the problem states otherwise. New capex starts depreciating when placed in service, which is why a capex spike barely moves year one depreciation.",
      "Debt is a schedule too: beginning balance plus draws minus repayments equals ending balance, and the balance drives interest expense back on the income statement. That two way link is what makes a model integrated rather than three separate forecasts.",
      "The days assumptions are behavior forecasts, not just arithmetic. Rising DSO means customers are paying more slowly, which can mean the company loosened credit terms to chase sales, or that its customers are struggling themselves. Rising DIO means stock is piling up faster than it sells. Rising DPO means the company is stretching its suppliers, which works right up until the day a key supplier demands cash on delivery. Every days assumption should have an answer that is about the business, not about the spreadsheet.",
      "Line the debt repayment staircase up against the cash the model expects to generate. Repayments are promises with dates, and they do not shrink just because sales disappointed. The year the staircase stands taller than the cash is where refinancing risk lives, and finding it in a model is free. Interest then flows back to the income statement, which changes profit, which changes retained earnings, which changes the balance sheet again. That loop is not a flaw in the design; the loop is the design. It is what integrated means.",
      "Retained earnings rolls forward: beginning retained earnings plus net income minus dividends equals ending retained earnings. That is where the income statement plugs into the balance sheet. (Extra reading beyond the video: at the whole equity level, buybacks reduce equity and new share issues add to it; the video's roll-forward covers retained earnings only.)"
    ],
    "keyTerms": [
      {
        "term": "Schedule",
        "definition": "a supporting calculation block that rolls one balance sheet line forward over time."
      },
      {
        "term": "Working capital",
        "definition": "current assets excluding cash, minus current liabilities excluding debt; the operating investment in receivables, inventory, and payables. (Extra reading beyond the video: the video introduces working capital by naming its three lines and never states this formal definition.)"
      },
      {
        "term": "Capital expenditures (capex)",
        "definition": "cash spent on long lived assets, recorded on the balance sheet, not expensed at once."
      },
      {
        "term": "Straight line depreciation",
        "definition": "cost spread evenly over useful life: annual expense equals cost divided by life."
      },
      {
        "term": "Net PP&E",
        "definition": "gross property, plant, and equipment minus accumulated depreciation."
      },
      {
        "term": "Retained earnings roll-forward",
        "definition": "beginning retained earnings plus net income minus dividends equals ending retained earnings."
      }
    ],
    "anchorExample": "A company's net PP&E begins the year at $1,500,000. The plan calls for capex of $240,000, and the depreciation schedule charges $190,000 for the year. Ending net PP&E: 1,500,000 plus 240,000 minus 190,000 = $1,550,000. The same schedule hands the model its other two lines for free: depreciation of $190,000 lands on the income statement as an expense, and capex of $240,000 lands on the cash flow statement as an investing outflow. If a model's PP&E moves by any amount other than capex minus depreciation, a schedule is broken. The roll-forward identity is itself a check.",
    "walkAway": [
      "Every balance sheet line gets a schedule and every schedule is a roll-forward. Beginning plus in minus out equals end, no exceptions.",
      "Working capital growth is a cash cost of growth. Profitable growth can still drain the bank account.",
      "The PP&E schedule feeds three statements at once. Get it right and a third of the model's links are already correct."
    ]
  },
  {
    "video": 6,
    "title": "Building the Cash Flow Statement and Making the Model Balance",
    "youtubeId": null,
    "coreConcepts": [
      "The cash flow statement in a model is derived, not forecast directly. Operating cash flow starts from net income, adds back noncash charges (depreciation above all), and adjusts for working capital changes: an increase in receivables or inventory is cash out, an increase in payables is cash in.",
      "Investing cash flow is mostly the capex line from the PP&E schedule. Financing cash flow is the debt schedule's draws and repayments plus dividends and share issues from the equity roll-forward.",
      "The three sections sum to the change in cash, which added to beginning cash gives ending cash, and ending cash is a balance sheet line. That is the link that makes the balance sheet balance: the model balances by construction when every schedule is tied, and refuses to balance when one is not.",
      "Circularity appears when interest depends on the debt balance, the debt repayment depends on available cash, and cash depends on interest. Excel flags it as a circular reference. Modelers handle it with an interest calculation on beginning or average balances, or a deliberate circularity breaker switch, and they document which.",
      "When a model does not balance, debug in a fixed order: check the cash link first, then each roll-forward identity, then look for a line forecast on one statement and forgotten on another (the classic is depreciation expensed but never added back).",
      "Watch what ending cash tells you. If ending cash comes out negative in some future year, the model is not broken; it is warning you that on these assumptions the company runs out of money, and something has to change: more borrowing, less capex, smaller dividends, or a harder look at the assumptions themselves. That is a model doing its real job, surfacing a problem while it is still cheap to fix.",
      "Dividends are not a leftover. They are a decision competing with debt repayment and reinvestment for the same cash, and the financing section is where that competition becomes visible. A model that pays generous dividends while its debt schedule screams for repayment is telling an inconsistent story, and the integrated structure forces the inconsistency into the open.",
      "A balanced model is not necessarily a right model, but an unbalanced model is certainly a wrong one. Balancing is the entry fee, not the prize."
    ],
    "keyTerms": [
      {
        "term": "Indirect method",
        "definition": "building operating cash flow by adjusting net income for noncash items and working capital changes. (Extra reading beyond the video: the video builds exactly this method without ever naming it.)"
      },
      {
        "term": "Noncash charge",
        "definition": "an expense, like depreciation, that reduced net income without using cash."
      },
      {
        "term": "Change in working capital",
        "definition": "the cash effect of receivables, inventory, and payables growing or shrinking."
      },
      {
        "term": "Circularity",
        "definition": "a loop where a calculation depends on its own result, most often through interest, debt, and cash."
      },
      {
        "term": "Plug",
        "definition": "a forced number inserted to make a statement balance; a sign of a broken model, never a technique."
      },
      {
        "term": "Integrated model",
        "definition": "a model whose three statements are fully linked so a change anywhere flows everywhere."
      }
    ],
    "anchorExample": "A forecast year produces net income of $500,000 and depreciation of $190,000. Receivables increase by $30,000, payables increase by $20,000. Capex is $240,000. The company repays $100,000 of debt and pays $60,000 of dividends. Beginning cash is $120,000. Operating cash flow: 500,000 plus 190,000 minus 30,000 plus 20,000 = $680,000. Investing: minus $240,000. Financing: minus 100,000 minus 60,000 = minus $160,000. Change in cash: 680,000 minus 240,000 minus 160,000 = $280,000. Ending cash: 120,000 plus 280,000 = $400,000. That $400,000 is the cash line on the forecast balance sheet. If the balance sheet shows anything else, the statements are not linked and the model is not finished.",
    "walkAway": [
      "Cash flow is derived from the other two statements. If you are typing cash flow numbers directly, the model is not integrated.",
      "Increases in receivables and inventory are cash out, even in a profitable year. Growth eats cash before it makes cash.",
      "Never plug. A plug hides the exact error you most need to find."
    ]
  },
  {
    "video": 7,
    "title": "Forecasting Under Uncertainty",
    "youtubeId": null,
    "coreConcepts": [
      "Every forecast is wrong; the professional questions are by how much, and in which direction. Two measurements answer them: error (size of the miss) and bias (direction of the miss).",
      "Percent error is measured against the actual: (forecast minus actual) divided by actual. A forecast of 1,000 against an actual of 920 is an 8.7 percent overforecast, not 8 percent.",
      "Mean absolute percent error (MAPE) averages the absolute percent errors and measures typical miss size. Mean signed error keeps the signs and measures bias: a forecaster can average near zero bias with huge offsetting misses, or carry a small consistent bias with tiny misses. The two numbers together describe a forecaster; either alone misleads.",
      "Bias is fixable in a way randomness is not. A forecaster who runs 3 percent high on average gets a standing correction, and the correction is documented in the model, not applied silently.",
      "Seasonality is predictable error. A business with a December peak forecast flat across months will miss in a pattern, high some months and low others, and the pattern itself is the fix: seasonal indices per month.",
      "Forecast quality decays with horizon. A one year driver forecast is an estimate; a five year one is a story with numbers. Label long range outputs accordingly.",
      "Keep score on your own forecasts, in writing, where everyone can see. Amateurs defend their forecasts; professionals publish their own MAPE and bias. A forecaster who publishes their scorecard is one whose next number you can trust, because you know exactly how it tends to be wrong, and a known error is halfway to a corrected one. Keep the scorecard with the model, always."
    ],
    "keyTerms": [
      {
        "term": "Forecast error",
        "definition": "forecast minus actual, in units or percent."
      },
      {
        "term": "Bias",
        "definition": "the average signed error; a persistent tendency to forecast high or low."
      },
      {
        "term": "MAPE",
        "definition": "mean absolute percent error, the average size of misses regardless of direction."
      },
      {
        "term": "Seasonal index",
        "definition": "a factor per period expressing how far that period typically sits above or below the average period."
      },
      {
        "term": "Forecast horizon",
        "definition": "how far into the future a forecast reaches. (Extra reading beyond the video: the video teaches that forecast quality decays with distance without using this term.)"
      },
      {
        "term": "Tracking signal",
        "definition": "cumulative signed error divided by average absolute error, used to flag when bias has grown too large to ignore."
      }
    ],
    "anchorExample": "A forecaster projected quarterly unit sales of 1,000, 1,100, and 1,200. Actuals came in at 920, 1,155, and 1,140. Signed percent errors, (forecast minus actual) / actual: (1,000 minus 920) / 920 = plus 8.70 percent. (1,100 minus 1,155) / 1,155 = minus 4.76 percent. (1,200 minus 1,140) / 1,140 = plus 5.26 percent. MAPE: (8.70 plus 4.76 plus 5.26) / 3 = 6.24 percent. The typical miss is about 6 percent of actual. Mean signed error: (8.70 minus 4.76 plus 5.26) / 3 = plus 3.07 percent. On average this forecaster runs about 3 percent high: a real, correctable optimistic bias hiding inside a respectable MAPE.",
    "walkAway": [
      "Measure error against the actual, and report size and direction separately. MAPE without bias, or bias without MAPE, is half a diagnosis.",
      "Consistent bias is good news: it is the one forecasting flaw with a mechanical fix.",
      "A patterned miss is information. Seasonality you refuse to model is error you chose."
    ]
  },
  {
    "video": 8,
    "title": "Scenario and Sensitivity Analysis",
    "youtubeId": null,
    "coreConcepts": [
      "A single forecast pretends to know the future. Scenario analysis replaces the pretense with a small set of coherent futures: a base case (most likely), a bull case (drivers break favorably), and a bear case (drivers break badly), each moving several drivers together in a story that could actually happen.",
      "Scenarios are stories with numbers, and the drivers must move consistently. In a recession scenario, volume falls, pricing weakens, and customers pay slower together. Moving one driver down and leaving its partners untouched builds a future that cannot occur.",
      "Each case has a job. The base case gets the budget, because it is the most likely future. The bear case is the survival test: read it asking whether the company lives through it, and if it shows cash going negative, the plan needs a cushion, a credit line, or costs that can flex, arranged now, while arranging them is cheap. The bull case tells you what success would demand: the warehouse space and hiring it requires, met in a spreadsheet instead of in a stockout.",
      "Sensitivity analysis is the narrower tool: move one assumption at a time and record how much the output moves. It ranks assumptions by power. The assumption that swings operating income the most per point deserves research; the one that swings it by $800 deserves a shrug.",
      "A data table automates sensitivity across one or two variables at once, laying out outputs in a grid: operating income at every combination of price and volume, for example.",
      "Operating leverage is why scenarios bite. Costs that stay fixed while revenue falls turn a 10 percent revenue miss into a far larger profit miss, and the bear case exists to show that arithmetic before reality does."
    ],
    "keyTerms": [
      {
        "term": "Scenario",
        "definition": "a coherent set of driver assumptions describing one possible future."
      },
      {
        "term": "Base case",
        "definition": "the scenario judged most likely."
      },
      {
        "term": "Sensitivity analysis",
        "definition": "measuring how much an output changes when one input changes, holding the rest fixed."
      },
      {
        "term": "Data table",
        "definition": "an Excel grid that recalculates an output across combinations of one or two input values."
      },
      {
        "term": "Operating leverage",
        "definition": "the magnification of profit changes caused by fixed costs in the cost structure."
      },
      {
        "term": "Break-even",
        "definition": "the volume or revenue level at which profit equals zero."
      }
    ],
    "anchorExample": "Base case: revenue $5,000,000, gross margin 38 percent, operating expenses $1,400,000. Base: gross profit 5,000,000 x 0.38 = 1,900,000. Operating income: 1,900,000 minus 1,400,000 = $500,000. Bear case: revenue falls 10 percent to $4,500,000, margin compresses to 35 percent, expenses stay at $1,400,000 because most are fixed. Gross profit: 4,500,000 x 0.35 = 1,575,000. Operating income: $175,000. Bull case: revenue rises 10 percent to $5,500,000, margin reaches 40 percent, expenses grow to $1,450,000. Gross profit: $2,200,000. Operating income: $750,000. The lesson in one line: revenue moved 10 percent each way and operating income moved 65 percent down and 50 percent up. Fixed costs did that, and a single point forecast would have shown none of it. Sensitivity on the side: on base revenue, each point of gross margin is worth 1 percent x 5,000,000 = $50,000 of operating income.",
    "walkAway": [
      "A forecast without scenarios is a hope with formatting. Base, bull, and bear are the minimum honest set.",
      "Scenario drivers move together in a story. One driver moved alone is a sensitivity, and confusing the two produces futures that cannot happen.",
      "Rank your assumptions by sensitivity and spend your research time on the powerful ones."
    ]
  },
  {
    "video": 9,
    "title": "From Model to Decision",
    "youtubeId": null,
    "coreConcepts": [
      "A finished model is an input to a decision, not the decision. This closing lesson reads value off the model the student built, at survey depth: the full valuation treatment belongs to later study, but a modeler who cannot extract a first value from their own forecast has built a calculator, not an analysis.",
      "The bridge is free cash flow: operating cash flow minus capex, roughly the cash the business generates after maintaining itself. The model's own schedules produce it directly, which is the payoff for integrating the statements.",
      "A simple discounted cash flow read: discount forecast free cash flows at a required return, add a terminal value for the years beyond the forecast, and the sum is an estimate of enterprise value. The mechanics reuse Foundations' present value tools; the judgment is all in the discount rate and the terminal assumptions.",
      "Terminal value dominates. In most DCF reads, the value assigned to everything after the forecast period is more than half the total. A small change in terminal growth moves the answer more than a year of forecast detail, which is why terminal assumptions get challenged first.",
      "Cross-check with a multiple. Compare the model's implied value against what similar companies trade for per dollar of earnings or revenue. A model that values a business at three times every comparable is not automatically wrong, but it owes an explanation, and the explanation is usually an assumption. A decision made from a model should be able to say what would have to be true for the answer to flip, because that sentence is where the real discussion starts.",
      "Models fail in known ways: garbage inputs stated precisely, margin expansion without a cause, terminal growth above the growth of the economy itself, and checks never run. The final professional habit is a written list of the three assumptions your answer depends on most, attached to every model you hand over."
    ],
    "keyTerms": [
      {
        "term": "Free cash flow",
        "definition": "operating cash flow minus capital expenditures; cash available to all investors after the business maintains itself."
      },
      {
        "term": "Enterprise value",
        "definition": "the estimated total value of the business's operations, owed to all capital providers together."
      },
      {
        "term": "Terminal value",
        "definition": "the estimated value at the end of the forecast period of all cash flows beyond it."
      },
      {
        "term": "Perpetuity growth formula",
        "definition": "terminal value equals final year cash flow x (1 plus g) divided by (r minus g), where g is perpetual growth and r the discount rate."
      },
      {
        "term": "Implied multiple",
        "definition": "the ratio a model's valuation produces when divided by a current earnings or revenue figure, used for cross-checking. (Extra reading beyond the video: the video teaches the cross-check move without using this label.)"
      },
      {
        "term": "Sanity check",
        "definition": "an independent rough calculation or comparison used to test whether a model's output is plausible. (Extra reading beyond the video: the video teaches the habit without using this phrase.)"
      }
    ],
    "anchorExample": "A model forecasts free cash flow of $300,000, $340,000, and $380,000 over the next three years. The required return is 10 percent and perpetual growth after year 3 is 3 percent. Terminal value at the end of year 3: 380,000 x 1.03 / (0.10 minus 0.03) = 391,400 / 0.07 = $5,591,429. Present values: 300,000 / 1.10 = 272,727. 340,000 / 1.21 = 280,992. 380,000 / 1.331 = 285,499. Terminal value: 5,591,429 / 1.331 = 4,200,924. Enterprise value: 272,727 plus 280,992 plus 285,499 plus 4,200,924 = about $5,040,000. The cross-check writes itself: $4.2 million of the $5.0 million total, about 83 percent, sits in the terminal value. Anyone challenging this valuation should start with the 3 percent perpetual growth and the 10 percent discount rate, not with year 2's forecast.",
    "walkAway": [
      "The model is the beginning of the decision, not the end. Value is read off it, then argued about.",
      "Terminal value usually dominates a DCF. Spend your skepticism where the value actually is.",
      "Every model you hand over should name the assumptions it stands on. A number without its load bearing assumptions is an opinion in disguise."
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
        "prompt": "A company's reported net income jumped 30 percent this year, but the jump came mostly from a one time gain on selling its old headquarters. An analyst comparing this year with last year wants the underlying trend. What should the analyst do first?",
        "options": [
          "Use the reported figures, because audited numbers need no adjustment",
          "Remove the gain, after tax, to normalize earnings before comparing",
          "Average the two years so the gain washes out",
          "Compare revenue only and ignore profitability"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "Reported net income is $6,000,000. It includes a one time pretax gain of $800,000. The tax rate is 25 percent. What is normalized net income?",
        "options": [
          "$5,200,000",
          "$5,400,000",
          "$6,600,000",
          "$6,000,000"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Why do analysts normalize earnings before computing growth rates and multiples?",
        "options": [
          "Because reported earnings are usually fraudulent",
          "Because tax law requires it",
          "Because nonrecurring items distort the picture of the business that will repeat next year",
          "Because normalization always raises the earnings figure"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A company's ROE rose from 18 percent to 24 percent while its profit margin fell. A DuPont breakdown shows asset turnover flat and the equity multiplier up sharply. What is the best interpretation?",
        "options": [
          "Operations improved across the board",
          "The ROE gain was bought with more debt, so it came with more risk, not better operations",
          "The DuPont breakdown must be wrong, because ROE and margin always move together",
          "The company became more efficient with its assets"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A company has a net profit margin of 8 percent, asset turnover of 1.5, and an equity multiplier of 2.0. What is its ROE by the DuPont decomposition?",
        "options": [
          "11.5 percent",
          "12 percent",
          "24 percent",
          "30 percent"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Data",
        "video": 2,
        "prompt": "A company has days inventory outstanding of 60, days sales outstanding of 45, and days payables outstanding of 40. What is its cash conversion cycle?",
        "options": [
          "55 days",
          "65 days",
          "85 days",
          "145 days"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "Reviewing a junior analyst's model, you find the revenue growth rate typed as a constant inside several formulas, each copy slightly different. What is the core problem?",
        "options": [
          "None; constants are faster than cell references",
          "The file will be too large",
          "Hardcoded assumptions buried in formulas are invisible, inconsistent, and will not update when the assumption changes",
          "Growth rates should always be typed as percentages, not decimals"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Why do modelers put every assumption in a separate, clearly marked input cell instead of typing values into formulas?",
        "options": [
          "So the model prints more neatly",
          "So one change updates the entire model and a reviewer can audit every assumption in one place",
          "Because Excel cannot calculate otherwise",
          "So the file can be password protected"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Data",
        "video": 3,
        "prompt": "A model's balance check compares total assets of $8,250,000 with total liabilities plus equity of $8,190,000. What does the check report?",
        "options": [
          "The model balances, because the difference is small",
          "A difference of $6,000, which is rounding",
          "A difference of $600,000, a major break",
          "A difference of $60,000, so the model does not balance and must be fixed before use"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "What does a common-size income statement express?",
        "options": [
          "Every line as a percent of total assets",
          "Every line as a percent of revenue, so structure can be compared across companies of different sizes",
          "Every line in millions, rounded",
          "Every line as a percent of net income"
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
        "type": "Scenario",
        "video": 4,
        "prompt": "A forecaster projects a product's revenue by applying a flat 10 percent growth rate to last year's revenue. Her manager asks her to rebuild it. What is the strongest reason to rebuild from drivers instead?",
        "options": [
          "Flat growth always overstates revenue",
          "Driver forecasts are longer",
          "Separating volume and price exposes each assumption so it can be researched, challenged, and changed on its own",
          "Auditors require driver based forecasts"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "A company sold 50,000 units at $40 each last year. This year volume grows 4 percent and price rises 2 percent. What is forecast revenue?",
        "options": [
          "$2,000,000",
          "$2,080,000",
          "$2,120,000",
          "$2,121,600"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Data",
        "video": 4,
        "prompt": "Forecast revenue is $2,121,600. Gross margin is expected to fall from 45 percent to 42 percent. What is forecast gross profit?",
        "options": [
          "$891,072",
          "$954,720",
          "$1,230,528",
          "$890,000"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Why should COGS be forecast from a margin or unit cost assumption rather than simply grown at the same rate as revenue?",
        "options": [
          "Because COGS is not part of the income statement forecast",
          "Because growing COGS with revenue silently assumes the margin never changes, hiding one of the most important assumptions in the model",
          "Because revenue growth rates are always wrong",
          "Because tax rules require a separate COGS forecast"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Scenario",
        "video": 5,
        "prompt": "In a forecast, revenue grows 15 percent but the receivables schedule still holds receivables flat at last year's balance. What has the model missed?",
        "options": [
          "Nothing; receivables do not depend on revenue",
          "Receivables should grow with sales on credit terms, and the growth absorbs cash that the cash flow statement will otherwise overstate",
          "Receivables should be forecast as a percent of net income",
          "The depreciation schedule"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Data",
        "video": 5,
        "prompt": "Net PP&E begins the year at $2,300,000. Capex during the year is $350,000 and depreciation is $275,000. What is ending net PP&E?",
        "options": [
          "$2,025,000",
          "$2,325,000",
          "$2,375,000",
          "$2,575,000"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "Why are inventory days usually measured against COGS rather than against revenue?",
        "options": [
          "Because inventory is carried at cost, so it should be compared with the cost based flow that moves it, not with a price based figure",
          "Because revenue is not reported quarterly",
          "Because COGS is always larger than revenue",
          "Because auditors forbid using revenue"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "What does a PP&E and depreciation schedule accomplish in an integrated model?",
        "options": [
          "It sets the company's tax rate",
          "It produces the balance sheet PP&E balance, the income statement depreciation expense, and the cash flow capex line from one roll-forward, keeping all three statements tied",
          "It eliminates the need for a debt schedule",
          "It calculates the share price"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Scenario",
        "video": 6,
        "prompt": "A model balances in the first forecast year but drifts further out of balance each year after. Which check is most likely to find the break?",
        "options": [
          "Re-reading the historical statements",
          "Checking the price of the company's stock",
          "Increasing the number of decimal places",
          "Verifying each roll-forward schedule year by year, since a schedule that stops rolling or a link that only covers year one compounds silently"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Data",
        "video": 6,
        "prompt": "Net income is $750,000, depreciation is $120,000, receivables increase by $45,000, and payables increase by $30,000. What is operating cash flow under the indirect method?",
        "options": [
          "$795,000",
          "$855,000",
          "$945,000",
          "$655,000"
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
        "type": "Scenario",
        "video": 7,
        "prompt": "A forecaster has beaten her own estimates on the low side six quarters running: every forecast lands about 10 percent above the actual. Sales leadership calls it bad luck. What is the better diagnosis?",
        "options": [
          "Bad luck, since six quarters is a small sample",
          "A systematic optimistic bias in her assumptions, which should be measured and corrected rather than waited out",
          "The actuals must be reported wrong",
          "Random error, which averages to zero"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Data",
        "video": 7,
        "prompt": "A forecast called for 800 units and the actual was 760 units. What is the percent error, measured against the actual?",
        "options": [
          "5.0 percent overforecast",
          "5.26 percent overforecast",
          "4.0 percent overforecast",
          "40 percent overforecast"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "A forecaster's mean signed percent error is near zero, but her MAPE is 14 percent. How can both be true?",
        "options": [
          "It cannot happen; one of the measures must be miscalculated",
          "Her errors are large in both directions and cancel on average: low bias, poor accuracy",
          "It means her forecasts are excellent",
          "It means she only forecasts one period ahead"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Scenario",
        "video": 8,
        "prompt": "A CFO is shown a single forecast: operating income of exactly $2,000,000 next year. She asks what happens if the economy softens. What is she really asking for?",
        "options": [
          "A more precise single number",
          "A longer forecast period",
          "Scenario analysis: coherent alternative futures that show the range of outcomes and what drives them",
          "A different accounting method"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Data",
        "video": 8,
        "prompt": "In a bear case, revenue falls to $4,000,000, gross margin compresses to 30 percent, and operating expenses stay at $1,100,000. What is bear case operating income?",
        "options": [
          "$100,000",
          "$420,000",
          "$500,000",
          "$1,200,000"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Data",
        "video": 8,
        "prompt": "Revenue is $8,000,000. By how much does operating income change if gross margin moves by 1 percentage point, with everything else held fixed?",
        "options": [
          "$8,000",
          "$40,000",
          "$80,000",
          "$800,000"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "What is the difference between a scenario and a sensitivity?",
        "options": [
          "A scenario moves one variable; a sensitivity moves many",
          "A scenario moves several drivers together in a coherent story; a sensitivity moves one assumption at a time to measure its individual power",
          "Scenarios are for revenue and sensitivities are for costs",
          "There is no difference"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Scenario",
        "video": 9,
        "prompt": "A student's DCF read shows a company worth three times its market price. The model's terminal growth assumption is 4 percent, close to the growth rate of the whole economy. What is the first thing to challenge?",
        "options": [
          "The year 1 cash flow forecast",
          "The number formatting",
          "The terminal growth assumption, since no company outgrows the economy forever and terminal value dominates the answer",
          "The market price, which is clearly wrong"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Data",
        "video": 9,
        "prompt": "What is the present value of a free cash flow of $340,000 arriving at the end of year 2, discounted at 10 percent?",
        "options": [
          "$255,450",
          "$280,990",
          "$309,090",
          "$374,000"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "Why do modelers cross-check a DCF result against trading multiples?",
        "options": [
          "Because multiples are always more accurate than a DCF",
          "Because the two methods rest on different assumptions, so a large gap between them flags an assumption or an error that needs explaining",
          "Because regulators require both methods",
          "Because a DCF cannot be calculated without a multiple"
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
        "type": "Applied Concept",
        "video": 1,
        "prompt": "What does normalizing earnings mean?",
        "options": [
          "Restating earnings so they match the tax return",
          "Removing nonrecurring gains and losses, after tax, so the figure reflects the repeatable business",
          "Averaging earnings over five years",
          "Converting earnings to cash"
        ]
      },
      {
        "id": "final-q2",
        "type": "Data",
        "video": 1,
        "prompt": "Reported operating income is $1,200,000. It includes a one time pretax restructuring charge of $150,000. What is underlying operating income?",
        "options": [
          "$1,050,000",
          "$1,200,000",
          "$1,312,500",
          "$1,350,000"
        ]
      },
      {
        "id": "final-q3",
        "type": "Scenario",
        "video": 1,
        "prompt": "Two manufacturers report similar net income. One includes a large gain from selling a factory it no longer needed. You are comparing the core profitability of the two operating businesses. What do you do with the gain?",
        "options": [
          "Keep it, because selling assets is part of business",
          "Exclude it from the comparison, after tax, since it is not part of ongoing operations",
          "Exclude both companies' depreciation as well",
          "Compare only their share prices"
        ]
      },
      {
        "id": "final-q4",
        "type": "Scenario",
        "video": 1,
        "prompt": "A company has labeled a restructuring charge \"one time\" in each of the last five years, at roughly the same size each year. How should an analyst treat it?",
        "options": [
          "Remove it every year as nonrecurring",
          "Remove it only in the largest year",
          "Treat it as a recurring operating cost, because an annually repeated charge is part of the business's real cost structure",
          "Ignore the income statement entirely"
        ]
      },
      {
        "id": "final-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A company reports revenue of $6,000,000 and COGS of $3,900,000. On a common-size income statement, COGS appears as what percent?",
        "options": [
          "35 percent",
          "61.5 percent",
          "65 percent",
          "153 percent"
        ]
      },
      {
        "id": "final-q6",
        "type": "Data",
        "video": 2,
        "prompt": "A company's net margin is 10 percent, asset turnover is 0.8, and its equity multiplier is 2.5. What is ROE by DuPont?",
        "options": [
          "10.8 percent",
          "13.3 percent",
          "20 percent",
          "25 percent"
        ]
      },
      {
        "id": "final-q7",
        "type": "Scenario",
        "video": 2,
        "prompt": "A growing retailer's cash conversion cycle lengthens from 40 days to 70 days in a year when sales grew 20 percent and profit rose. Why might the company still face a cash squeeze?",
        "options": [
          "Profit always equals cash, so it cannot",
          "Each sales dollar now spends 30 more days trapped in inventory and receivables before returning as cash, so growth is consuming cash faster than profit supplies it",
          "A longer cycle means suppliers are paid too slowly",
          "The cycle only matters for manufacturers"
        ]
      },
      {
        "id": "final-q8",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "What does the DuPont decomposition add beyond computing ROE directly?",
        "options": [
          "A more accurate ROE",
          "It removes the effect of taxes",
          "It is required by accounting standards",
          "It shows whether ROE is being produced by margins, by asset efficiency, or by leverage, which carry very different risks"
        ]
      },
      {
        "id": "final-q9",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Which of these is a sound modeling convention?",
        "options": [
          "Type constants inside formulas wherever they are needed",
          "Use a different formula in each year of a row for flexibility",
          "Keep every assumption in a marked input cell, use one consistent formula per row, and include check cells that must read zero",
          "Hide the assumptions tab so reviewers are not distracted"
        ]
      },
      {
        "id": "final-q10",
        "type": "Data",
        "video": 3,
        "prompt": "A check cell re-adds a statement's components: $215,000 plus $340,000 plus $95,000. The statement's printed total is $640,000. What is the discrepancy?",
        "options": [
          "Zero; the statement is correct",
          "$10,000",
          "$65,000",
          "$650,000"
        ]
      },
      {
        "id": "final-q11",
        "type": "Scenario",
        "video": 3,
        "prompt": "Two analysts open the same model and get different answers because one of them once changed a growth rate that was typed inside a formula, and the copy she edited was not the only copy. What is the root cause?",
        "options": [
          "Excel version differences",
          "Rounding",
          "Hardcoded assumptions duplicated inside formulas instead of living in one input cell",
          "The model was too large"
        ]
      },
      {
        "id": "final-q12",
        "type": "Data",
        "video": 4,
        "prompt": "A product sells at $12 per unit and volume is forecast at 90,000 units. What is forecast revenue?",
        "options": [
          "$108,000",
          "$1,008,000",
          "$1,080,000",
          "$1,800,000"
        ]
      },
      {
        "id": "final-q13",
        "type": "Data",
        "video": 4,
        "prompt": "Revenue is forecast at $5,600,000 with a gross margin of 35 percent. What is forecast gross profit?",
        "options": [
          "$1,750,000",
          "$1,960,000",
          "$2,016,000",
          "$3,640,000"
        ]
      },
      {
        "id": "final-q14",
        "type": "Scenario",
        "video": 4,
        "prompt": "You must forecast revenue for a subscription software business. Which build is most defensible?",
        "options": [
          "Grow last year's revenue by the industry average rate",
          "Forecast subscribers and price per subscriber as drivers, with churn reducing the subscriber count, and let revenue follow",
          "Use the CEO's target as the forecast",
          "Copy the largest competitor's revenue"
        ]
      },
      {
        "id": "final-q15",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Why build revenue from drivers rather than from a single growth percentage?",
        "options": [
          "Drivers make the file bigger and more impressive",
          "A growth percentage is not allowed in a model",
          "Drivers expose the assumptions so each can be researched, debated, and flexed independently in scenarios",
          "Drivers guarantee the forecast will be accurate"
        ]
      },
      {
        "id": "final-q16",
        "type": "Data",
        "video": 5,
        "prompt": "A company has revenue of $7,300,000 and accounts receivable of $600,000. What is its days sales outstanding?",
        "options": [
          "12.2 days",
          "25 days",
          "30 days",
          "36.5 days"
        ]
      },
      {
        "id": "final-q17",
        "type": "Scenario",
        "video": 5,
        "prompt": "A forecast shows capex doubling this year while depreciation rises only slightly. A reviewer flags it as an error. Is it?",
        "options": [
          "Yes; depreciation must rise in proportion to capex immediately",
          "Not necessarily; new assets depreciate over their whole useful lives and often for only part of the first year, so a capex spike moves depreciation gradually",
          "Yes; capex and depreciation are the same number",
          "No; depreciation never changes"
        ]
      },
      {
        "id": "final-q18",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "Why is an increase in working capital a use of cash?",
        "options": [
          "Because working capital is an expense",
          "Because cash has been spent building receivables and inventory balances that have not yet turned back into cash",
          "Because taxes are calculated on working capital",
          "Because working capital increases net income"
        ]
      },
      {
        "id": "final-q19",
        "type": "Data",
        "video": 6,
        "prompt": "Beginning cash is $90,000. Operating cash flow is $420,000, investing cash flow is minus $150,000, and financing cash flow is minus $110,000. What is ending cash?",
        "options": [
          "$160,000",
          "$250,000",
          "$340,000",
          "$680,000"
        ]
      },
      {
        "id": "final-q20",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "In an integrated model, interest expense depends on the debt balance, debt repayment depends on available cash, and cash depends on interest expense. What is this problem and how do modelers handle it?",
        "options": [
          "A plug; they force the balance sheet to balance",
          "Circularity; they break it deliberately, for example by computing interest on beginning balances or with a documented breaker switch",
          "Depreciation; they add it back",
          "A formatting error; they change the font"
        ]
      },
      {
        "id": "final-q21",
        "type": "Scenario",
        "video": 6,
        "prompt": "A model's balance sheet balances in the historical years and in forecast year 1, then drifts out of balance in years 2 and 3. What is the most likely cause?",
        "options": [
          "The historical data was wrong",
          "Inflation",
          "A schedule or link that was built for year 1 and never rolled across the later years",
          "The discount rate"
        ]
      },
      {
        "id": "final-q22",
        "type": "Data",
        "video": 6,
        "prompt": "Net income is $400,000, depreciation is $60,000, and working capital increases by $25,000 during the year. What is operating cash flow?",
        "options": [
          "$385,000",
          "$435,000",
          "$460,000",
          "$485,000"
        ]
      },
      {
        "id": "final-q23",
        "type": "Data",
        "video": 7,
        "prompt": "The actual result was 950 units and the forecast was 1,045 units. By what percent did the forecast overshoot, measured against the actual?",
        "options": [
          "9.09 percent",
          "10 percent",
          "95 percent",
          "5 percent"
        ]
      },
      {
        "id": "final-q24",
        "type": "Scenario",
        "video": 7,
        "prompt": "A beach equipment company's forecaster uses the same sales figure for every month. Her errors are large, positive in winter and negative in summer, in the same pattern every year. What is the right fix?",
        "options": [
          "Average the errors and move on",
          "Fire the forecaster",
          "Build seasonality into the forecast with monthly seasonal indices, because the error is a predictable pattern, not noise",
          "Forecast annually instead so the errors are hidden"
        ]
      },
      {
        "id": "final-q25",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "Can a forecaster be unbiased and still inaccurate?",
        "options": [
          "No; unbiased means accurate",
          "Yes; errors can be large in both directions and cancel on average, giving near zero bias with a high MAPE",
          "Only if the data is wrong",
          "Only over one period"
        ]
      },
      {
        "id": "final-q26",
        "type": "Data",
        "video": 8,
        "prompt": "Base case operating income is $600,000 and base operating expenses are $1,000,000. In a sensitivity, operating expenses rise 5 percent with everything else unchanged. What is operating income?",
        "options": [
          "$550,000",
          "$570,000",
          "$630,000",
          "$650,000"
        ]
      },
      {
        "id": "final-q27",
        "type": "Scenario",
        "video": 8,
        "prompt": "An analyst builds a grid showing operating income for every combination of five price points and five volume levels. What has she built and what is it for?",
        "options": [
          "A plug, for forcing balance",
          "A data table, for seeing how two key drivers jointly move the result instead of guessing one combination at a time",
          "A common-size statement, for comparing companies",
          "A roll-forward, for tracking balances"
        ]
      },
      {
        "id": "final-q28",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "What makes a scenario internally consistent?",
        "options": [
          "Every driver moves by the same percentage",
          "The drivers move together the way they would in the real story being told, for example a downturn bringing lower volume, weaker pricing, and slower customer payments at once",
          "The base case is copied three times",
          "Only costs move, never revenue"
        ]
      },
      {
        "id": "final-q29",
        "type": "Data",
        "video": 9,
        "prompt": "A model's final forecast year free cash flow is $500,000. Perpetual growth is 3 percent and the discount rate is 11 percent. What is the terminal value at the end of the forecast?",
        "options": [
          "$4,545,455",
          "$5,150,000",
          "$6,250,000",
          "$6,437,500"
        ]
      },
      {
        "id": "final-q30",
        "type": "Scenario",
        "video": 9,
        "prompt": "Your DCF values a company's shares at roughly three times their market price. What is the most professional first conclusion?",
        "options": [
          "The market is wrong and the stock is a certain bargain",
          "Your assumptions are probably more optimistic than the market's, or contain an error; audit the load bearing assumptions, especially terminal growth and the discount rate, before claiming a bargain",
          "The model needs more decimal places",
          "Multiples should be ignored from now on"
        ]
      }
    ]
  }
];
