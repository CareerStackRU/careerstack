import type { CatalogItem, RoadmapStep } from "@/components/CatalogCard";
import {
  BriefcaseIcon,
  CalculatorIcon,
  CameraIcon,
  ChartIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  GlobeIcon,
  MegaphoneIcon,
  NetworkIcon,
  PeopleIcon,
} from "@/components/icons";
import { DATASET_NOTE } from "./catalog";

const iconClass = "h-7 w-7 sm:h-8 sm:w-8";

/**
 * Per-major catalogs for the four majors beyond the Supply Chain launch
 * track (Dec 23, 2026 parity build). Each major mirrors the Supply Chain
 * structure in src/data/catalog.tsx: certifications and projects as
 * CatalogItem lists, cards in the major's hub, detail pages under
 * /<major>/projects/<slug> and /<major>/certifications/<slug>.
 *
 * These tracks are IN DEVELOPMENT. The catalog is published so students
 * can preview exactly what is coming; no copy anywhere may claim a
 * project or certification in these majors can be started or finished
 * today. The hubs and detail pages carry that framing.
 *
 * LEVEL 2 AND LEVEL 3 CERTIFICATES (appended Dec 23, 2026): each major
 * now lists three certificates, its Foundations certificate plus the
 * level 2 and level 3 certificates from the cert plans in
 * ~/workspace/goals/career-stack-launch/files/cert-<major>-l2 and -l3.
 * All three follow the same pathway (the roadmap helper below), and the
 * hub cards, detail routes, and generateStaticParams map over the
 * arrays, so every certificate gets a card and a page automatically.
 */

export type MajorKey = "finance" | "accounting" | "marketing" | "management";

export type MajorCatalog = {
  key: MajorKey;
  /** Display name, e.g. "Finance". */
  name: string;
  /** Route prefix, e.g. "/finance". */
  basePath: string;
  certifications: CatalogItem[];
  projects: CatalogItem[];
};

type VideoStep = { title: string; detail: string };

/**
 * The CareerStack Foundations pathway (founder, Dec 23, 2026): three
 * videos, a timed quiz, three videos, a timed quiz, three videos, a
 * timed quiz, then a timed 30-question final. Every new major's
 * Foundations certificate follows it exactly.
 */
function foundationsRoadmap(
  videos: VideoStep[],
  quizTopics: [string, string, string],
  certTitle: string,
): RoadmapStep[] {
  const video = (v: VideoStep): RoadmapStep => ({
    title: v.title,
    kind: "Video",
    detail: v.detail,
  });
  const quiz = (n: number, topics: string): RoadmapStep => ({
    title: `Quiz ${n}`,
    kind: "Quiz",
    detail: `10 questions on ${topics}. 15 minutes, timed.`,
  });
  return [
    ...videos.slice(0, 3).map(video),
    quiz(1, quizTopics[0]),
    ...videos.slice(3, 6).map(video),
    quiz(2, quizTopics[1]),
    ...videos.slice(6, 9).map(video),
    quiz(3, quizTopics[2]),
    {
      title: "Final Test",
      kind: "Final test",
      detail: `30 questions covering the full roadmap, 60 minutes, timed. Pass it to earn the ${certTitle}.`,
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Finance                                                             */
/* ------------------------------------------------------------------ */

const financeCertifications: CatalogItem[] = [
  {
    title: "CareerStack Certificate in Finance Foundations",
    slug: "finance-foundations",
    description: [
      "Learn how money, markets, and valuation work,",
      "from the three statements to a first stock valuation.",
    ],
    difficulty: 1,
    levelLabel: "Beginner",
    icon: <ChartIcon className={iconClass} />,
    overview:
      "The starting point for the Finance track. The CareerStack Certificate in Finance Foundations teaches the core machinery of finance in order: how money and markets work, how to read the three financial statements, the ratios analysts compute first, time value of money, valuation, portfolios, and the decisions companies make with all of it. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn.",
    highlights: [
      "How money moves through markets, and why a dollar today beats a dollar next year",
      "The three financial statements, and how they link together",
      "The core ratio set: liquidity, profitability, leverage, efficiency",
      "Time value of money, net present value, and internal rate of return",
      "Valuing a bond and a stock from the cash they produce",
      "Portfolios, diversification, and how companies choose debt vs. equity",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "How Money and Markets Work",
          detail:
            "What finance is, the time value of money, and how markets move money from savers to companies.",
        },
        {
          title: "Reading Financial Statements",
          detail:
            "The income statement, balance sheet, and cash flow statement, and how the three link together.",
        },
        {
          title: "Ratio Analysis",
          detail:
            "Liquidity, profitability, and leverage ratios, and how to spot a red flag in a company's numbers.",
        },
        {
          title: "Time Value of Money in Depth",
          detail:
            "Discounting streams of cash flows, net present value, and the decision rules companies actually use.",
        },
        {
          title: "Valuation Basics",
          detail:
            "What a bond and a stock are worth based on the cash they will produce, priced step by step.",
        },
        {
          title: "Stocks, Bonds, and Markets",
          detail:
            "How exchanges work, market vs. limit orders, indexes, and ETFs.",
        },
        {
          title: "Portfolio Basics",
          detail:
            "Diversification, asset allocation, and why a portfolio is judged as a whole, not asset by asset.",
        },
        {
          title: "Corporate Finance Decisions",
          detail:
            "Capital budgeting, cost of capital, and how companies choose between debt and equity financing.",
        },
        {
          title: "Personal and Career Finance Foundations",
          detail:
            "Budgeting, credit, and retirement accounts, plus where finance careers actually start.",
        },
      ],
      [
        "money and markets, the three statements, and ratio analysis",
        "time value of money, valuation, and how markets work",
        "portfolios, corporate finance decisions, and personal finance",
      ],
      "CareerStack Certificate in Finance Foundations",
    ),
  },
  {
    title: "CareerStack Certificate in Financial Statement Analysis and Modeling",
    slug: "financial-statement-analysis-and-modeling",
    description: [
      "Go past reading statements to modeling them,",
      "a linked three-statement model, forecasts, and scenarios.",
    ],
    difficulty: 3,
    levelLabel: "Intermediate",
    icon: <ClipboardListIcon className={iconClass} />,
    overview:
      "The intermediate step in the Finance track, taken after the CareerStack Certificate in Finance Foundations. This certificate goes from reading statements to working them: normalizing reported earnings, decomposing returns with DuPont, then building a real three-statement model in Excel, income statement, balance sheet, and cash flow statement linked so the model has to balance, and finishing with forecasting, scenarios, and a first valuation read off your own model. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. This is a CareerStack course completion certificate; it is not the FMVA designation, and it does not prepare you for the FMVA, CFA, or CFP exams.",
    highlights: [
      "Normalizing earnings: removing one-time items, after tax, before you analyze anything",
      "DuPont decomposition, common-size statements, and the cash conversion cycle",
      "Excel modeling craft: separated inputs, consistent formulas, and balance checks that catch errors",
      "Building the three linked statements: forecast, schedules, and the tie that makes it balance",
      "Forecast error and bias, and base, bull, and bear scenarios with sensitivity tables",
      "Reading a first DCF value off a finished model, cross-checked against a multiple",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Statements at Analyst Depth",
          detail:
            "Normalizing earnings and cleaning reported numbers, so you analyze the business that repeats.",
        },
        {
          title: "Advanced Ratio and Trend Analysis",
          detail:
            "DuPont decomposition, common-size statements, and the cash conversion cycle.",
        },
        {
          title: "Excel for Modeling",
          detail:
            "Model structure, formatting conventions, and the checks that flag a broken model.",
        },
        {
          title: "Building the Income Statement Forecast",
          detail:
            "Forecasting from price and volume drivers through margins to gross profit.",
        },
        {
          title: "Building the Balance Sheet",
          detail:
            "Working capital schedules, the PP&E roll-forward, depreciation, and debt.",
        },
        {
          title: "Building the Cash Flow Statement and Making the Model Balance",
          detail:
            "Linking the three statements, handling circularity, and finding the break when they disagree.",
        },
        {
          title: "Forecasting Under Uncertainty",
          detail:
            "Forecast error vs. bias, seasonality, and correcting a systematically biased forecast.",
        },
        {
          title: "Scenario and Sensitivity Analysis",
          detail:
            "Base, bull, and bear cases, one-variable data tables, and operating leverage.",
        },
        {
          title: "From Model to Decision",
          detail:
            "A first DCF read off your own model, a multiple cross-check, and the model's stated limits.",
        },
      ],
      [
        "statements at analyst depth, advanced ratios, and Excel modeling craft",
        "building the three linked statements",
        "forecasting, scenarios, and reading a decision off the model",
      ],
      "CareerStack Certificate in Financial Statement Analysis and Modeling",
    ),
  },
  {
    title: "CareerStack Certificate in Investment and Portfolio Analysis",
    slug: "investment-and-portfolio-analysis",
    description: [
      "Analyze securities and build portfolios,",
      "valuation, allocation, and a full capstone portfolio review.",
    ],
    difficulty: 4,
    levelLabel: "Advanced",
    icon: <GlobeIcon className={iconClass} />,
    overview:
      "The advanced capstone of the Finance track, taken after Finance Foundations. This certificate teaches how investment professionals analyze securities and review portfolios: fundamental analysis that ends in a stated view, DCF and multiples valuation, bond duration and credit, CAPM and the efficient frontier, asset allocation and rebalancing, hedging basics, the behavioral biases that make investors their own risk, and performance measurement, ending in a complete worked portfolio review. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. Be clear on what this is: a CareerStack course completion certificate. It is not investment advice, nothing in it recommends buying or selling any real security, every worked example uses invented teaching numbers, and it does not prepare you for the CFA, CIPM, or CAIA exams or qualify you to manage money or advise clients.",
    highlights: [
      "Security analysis in a fixed order: growth, profitability, cash quality, balance sheet, and the bear case",
      "DCF valuation with terminal value, and multiples that hold up under a sensitivity check",
      "Duration, yield, and credit spreads: what a bond's price is really telling you",
      "CAPM, portfolio beta, and what diversification can and cannot do",
      "Target allocations, rebalancing trades, and what a hedge costs and gives up",
      "Sharpe, Treynor, and alpha, plus a full capstone portfolio review against a benchmark",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Security Analysis: From Statements to a View",
          detail:
            "The analyst's checklist, free cash flow and cash conversion, moats, and stating the bear case.",
        },
        {
          title: "Equity Valuation in Depth: DCF and Multiples That Hold Up",
          detail:
            "Building a DCF with terminal value, and converting enterprise value to a per share value.",
        },
        {
          title: "Fixed Income Analysis: Yield, Duration, and Credit",
          detail:
            "Macaulay and modified duration, price moves from yield moves, and what a credit spread pays for.",
        },
        {
          title: "Portfolio Theory in Practice: CAPM and the Efficient Frontier",
          detail:
            "Expected return from beta, and the frontier that diversification actually reaches.",
        },
        {
          title: "Asset Allocation and Portfolio Construction",
          detail:
            "Turning an investor profile into a target allocation, and computing the rebalancing trades.",
        },
        {
          title: "Risk Management: Hedging and Derivatives Basics",
          detail:
            "How futures and options hedge a position, what the payoff looks like, and what hedging gives up.",
        },
        {
          title: "Behavioral Finance: The Investor Is the Risk",
          detail:
            "Loss aversion, overconfidence, herding, and anchoring, and the return needed to recover from a loss.",
        },
        {
          title: "Performance Measurement and Attribution",
          detail:
            "Sharpe, Treynor, and Jensen's alpha, fair benchmarks, and splitting returns into allocation and selection.",
        },
        {
          title: "The Full Portfolio Review",
          detail:
            "The capstone: performance, risk, and drift on one model portfolio, ending in rebalancing trades and a written verdict.",
        },
      ],
      [
        "security analysis, valuation, and fixed income",
        "portfolio theory, allocation, and hedging",
        "behavioral finance, performance measurement, and the capstone review",
      ],
      "CareerStack Certificate in Investment and Portfolio Analysis",
    ),
  },
];

const financeProjects: CatalogItem[] = [
  {
    title: "Apple in Excel",
    slug: "apple-in-excel",
    tool: "Excel",
    description: [
      "Model ten years of Apple's real 10-K filings in Excel,",
      "statements, ratios, and a first DCF valuation.",
    ],
    difficulty: 2,
    badge: "Real dataset",
    icon: <ClipboardListIcon className={iconClass} />,
    overview:
      "Apple is the most modeled company on earth, and its numbers are free. In this project you pull ten years of Apple's reported figures from its SEC 10-K filings on EDGAR, build a clean three-statement summary in Excel, calculate the core ratio set, and finish with a simple two-stage discounted cash flow model, with your growth and discount-rate assumptions stated and stress-tested in a sensitivity table. You finish with the workbook plus a one-page memo that says what your model concludes.",
    highlights: [
      "Follow the demo video: pull ten years of Apple figures from SEC EDGAR",
      "Build a linked three-statement summary in Excel, no pre-made template answers",
      "Calculate gross margin, net margin, ROE, current ratio, debt to equity, and free cash flow",
      "Chart ten years of trends and explain the moves that matter",
      "Build a two-stage DCF with stated assumptions and a sensitivity table",
      "Your turn: write the one-page conclusion memo an analyst would sign",
    ],
    kit: [
      "Starter data pack, Apple's reported figures from its SEC 10-K filings, structured and ready to model (Excel)",
      "Source sheet, every figure traced to its SEC filing, so you can check the raw numbers yourself",
      "Follow-along step sheet, every formula in the demo, in order (PDF)",
      "\"Your turn\" variation brief, rerun the model on a second company (PDF)",
      "Portfolio checklist, the one-page memo format your result ships in",
    ],
    toolsNeeded: [
      {
        name: "Microsoft Excel or Google Sheets",
        note: "Excel is free with most school Microsoft 365 accounts; Sheets is free with a Google account, the demo works in either",
      },
    ],
    resumeLine:
      "Built a 10-year financial statement, ratio, and discounted cash flow model of Apple Inc. in Excel from SEC EDGAR 10-K filings, with growth and discount-rate sensitivity analysis",
    datasetNote:
      "The figures are Apple Inc.'s own reported numbers from its SEC 10-K filings, pulled from EDGAR's free public data (data.sec.gov) and structured for learning. EDGAR filings are US government published material, free to access and reuse. " +
      DATASET_NOTE,
  },
  {
    title: "Yield Curve Dashboard",
    slug: "yield-curve-dashboard",
    tool: "Python",
    description: [
      "Build 30 years of Treasury yield curves in Python,",
      "and read the recession signal in the 10Y-2Y spread.",
    ],
    difficulty: 3,
    badge: "Government data",
    icon: <ChartIcon className={iconClass} />,
    overview:
      "Interest rates are the one core finance topic no single company dataset can teach, so this project works with the source itself: US Treasury and Federal Reserve data published through FRED. You pull 30 years of daily Treasury yields in Python, build today's yield curve against the curves from 2007, 2019, and 2022, and chart the 10-year minus 2-year spread with recessions shaded, then write up what an inverted curve has and has not predicted, using the actual dates. This is a markets and macro project, labeled as such, not a company project.",
    highlights: [
      "Follow the demo video: pull Treasury yield series from FRED into Python",
      "Build the current yield curve and compare it with 2007, 2019, and 2022",
      "Chart 30 years of the 10Y-2Y spread with recession shading",
      "Check the inversion record against the recessions that actually followed",
      "Your turn: write the one-page explainer a non-finance reader can follow",
    ],
    kit: [
      "Starter notebook, the FRED pulls set up and the first curve plotted (Jupyter)",
      "Series guide, which FRED series the project uses and why each is a government series (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, add a fourth comparison year and defend the pick (PDF)",
      "Portfolio checklist, the chart pack and explainer format your result ships in",
    ],
    toolsNeeded: [
      {
        name: "Python with pandas and matplotlib",
        note: "Free and open source; the demo runs in a Jupyter notebook, and FRED data downloads free with attribution",
        href: "https://www.python.org/downloads/",
      },
    ],
    resumeLine:
      "Built a 30-year US Treasury yield curve and recession-signal dashboard in Python from Federal Reserve FRED data, comparing curve shapes across four rate cycles",
    datasetNote:
      "The data is US Treasury and Federal Reserve series published through FRED (Federal Reserve Economic Data, Federal Reserve Bank of St. Louis). The project deliberately uses only Federal Reserve Board and US Treasury series, which are US government data, and shows FRED attribution; third-party series on FRED can carry their own copyright and are not used. Rates are government data, not one company's data, and the project is labeled that way. " +
      DATASET_NOTE,
  },
  {
    title: "Sector Screen in Python",
    slug: "sector-screen-in-python",
    tool: "Python",
    description: [
      "Screen every public filer in Python for one quarter,",
      "rank a peer group on margin and growth, explain the outliers.",
    ],
    difficulty: 4,
    badge: "Real dataset",
    icon: <GlobeIcon className={iconClass} />,
    overview:
      "The finance counterpart to the Walmart SQL project: a genuinely large, messy, real dataset. EDGAR's frames API returns one reported fact for every public company for one period in a single call. In this project you pull a quarter of revenue and net income figures for all filers, clean the result in pandas, filter to a defined industry peer group, rank the group on margin and growth, and then explain the top and bottom outliers from their actual filings. The deliverable is a notebook that runs end to end, plus a findings writeup.",
    highlights: [
      "Follow the demo video: call the EDGAR frames API and load a full quarter of filers",
      "Clean real-world XBRL data in pandas, units, duplicates, and all",
      "Define an industry peer group and rank it on margin and growth",
      "Open the actual filings behind the top and bottom outliers and explain them",
      "Your turn: rerun the screen on a second quarter and report what changed",
    ],
    kit: [
      "Starter notebook, the frames API call working and the raw frame loaded (Jupyter)",
      "Data notes, how EDGAR frames are structured and where they mislead (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, pick a second quarter and rerun the screen (PDF)",
      "Portfolio checklist, the ranked table, charts, and writeup your result ships with",
    ],
    toolsNeeded: [
      {
        name: "Python with pandas",
        note: "Free and open source; EDGAR asks automated users to declare a User-Agent and stay under 10 requests per second, the demo shows how",
        href: "https://www.python.org/downloads/",
      },
    ],
    resumeLine:
      "Screened SEC EDGAR XBRL frames data in Python across all public filers for a quarter, ranked an industry peer group on margin and growth, and documented outlier drivers from primary filings",
    datasetNote:
      "The data is reported financial facts from SEC EDGAR's frames API (data.sec.gov), covering every company that filed for the period. EDGAR filings are US government published material, free to access and reuse; the project follows the SEC's fair access rules. " +
      DATASET_NOTE,
  },
];

/* ------------------------------------------------------------------ */
/* Accounting                                                          */
/* ------------------------------------------------------------------ */

const accountingCertifications: CatalogItem[] = [
  {
    title: "CareerStack Certificate in Accounting Foundations",
    slug: "accounting-foundations",
    description: [
      "Learn the language of business, debits and credits,",
      "the three statements, and how to read a real 10-K.",
    ],
    difficulty: 1,
    levelLabel: "Beginner",
    icon: <CalculatorIcon className={iconClass} />,
    overview:
      "The starting point for the Accounting track. The CareerStack Certificate in Accounting Foundations teaches accounting the way the work actually flows: what accounting is, the cycle that turns transactions into statements, debits and credits, then each of the three statements in depth, and finally the professional layer, reading a real 10-K, internal controls, and audit and tax basics. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. This certificate teaches foundations; it does not prepare or qualify anyone for the CPA exam or any license.",
    highlights: [
      "The accounting equation and who actually uses financial information",
      "The accounting cycle, from transaction to finished statements",
      "Debits, credits, and double entry, with the normal balances cold",
      "The income statement, balance sheet, and cash flow statement, one at a time",
      "Where everything lives inside a real Form 10-K on EDGAR",
      "Internal controls, fraud red flags, and what an audit opinion really promises",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "What Accounting Actually Is",
          detail:
            "The system that records and summarizes a business's economic events, and the people who rely on its reports.",
        },
        {
          title: "The Accounting Cycle",
          detail:
            "Analyze, journalize, post, trial balance, adjust, close: the fixed order that turns transactions into statements.",
        },
        {
          title: "Debits, Credits, and Double Entry",
          detail:
            "Normal balances, why every entry balances, and the mistakes beginners make most.",
        },
        {
          title: "The Income Statement",
          detail:
            "Revenue, expenses, and net income over a period, and how the statement is structured.",
        },
        {
          title: "The Balance Sheet",
          detail:
            "Assets, liabilities, and equity at one instant, and the equation that must always balance.",
        },
        {
          title: "The Cash Flow Statement",
          detail:
            "Operating, investing, and financing cash flows, and why profit is not cash.",
        },
        {
          title: "Reading a Real 10-K",
          detail:
            "Where everything lives in a real SEC filing: MD&A, the statements, and the notes behind them.",
        },
        {
          title: "Internal Controls and Fraud Basics",
          detail:
            "Segregation of duties, reconciliations, and the red flags controls are built to catch.",
        },
        {
          title: "Audit and Tax Foundations",
          detail:
            "What an audit opinion actually promises, and how business taxes work at a foundation level.",
        },
      ],
      [
        "what accounting is, the accounting cycle, and double entry",
        "the income statement, the balance sheet, and the cash flow statement",
        "reading a 10-K, internal controls, and audit and tax foundations",
      ],
      "CareerStack Certificate in Accounting Foundations",
    ),
  },
  {
    title: "CareerStack Certificate in Financial Reporting in Depth",
    slug: "financial-reporting-in-depth",
    description: [
      "Learn the harder reporting rules, revenue, leases,",
      "bonds, and EPS, and how to read behind the numbers.",
    ],
    difficulty: 3,
    levelLabel: "Intermediate",
    icon: <ClipboardListIcon className={iconClass} />,
    overview:
      "The intermediate step in the Accounting track, taken after the CareerStack Certificate in Accounting Foundations. Foundations taught the statements; this certificate teaches the harder rules that produce them: the five-step revenue recognition model and its judgment calls, inventory methods and their effects, depreciation and impairment choices, leases under ASC 842, bond premiums and discounts, earnings per share, and finally earnings quality, reading statements the way someone hunting for managed numbers reads them. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. This certificate teaches intermediate reporting literacy; it does not prepare or qualify anyone for the CPA or CMA exams or any license.",
    highlights: [
      "The five-step revenue model run on a bundled contract, price allocated by standalone selling prices",
      "The classic revenue judgment calls: gross vs. net, variable consideration, returns, bill-and-hold",
      "FIFO, LIFO, and weighted average, and how the choice moves profit, taxes, and the balance sheet",
      "Depreciation methods, impairment, and disposals, from acquisition to the gain or loss on sale",
      "Lease classification under ASC 842, and bonds at a premium or discount, amortized properly",
      "Basic EPS, and the earnings management patterns: channel stuffing, cookie jar reserves, big baths",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Revenue Recognition: The Five-Step Model",
          detail:
            "Identify the contract and its obligations, price it, allocate, and recognize as you perform.",
        },
        {
          title: "Revenue Judgment Calls",
          detail:
            "Gross vs. net for agents, variable consideration, rights of return, and bill-and-hold arrangements.",
        },
        {
          title: "Inventory Methods and Their Effects",
          detail:
            "FIFO, LIFO, and weighted average, the LIFO reserve, and what the choice does to profit and taxes.",
        },
        {
          title: "Long-Lived Assets and Depreciation Choices",
          detail:
            "Capitalize the right costs, then straight line, double declining balance, and units of production.",
        },
        {
          title: "Impairment, Disposals, and Write-Downs",
          detail:
            "Testing for impairment, and recording the disposal gain or loss when an asset leaves.",
        },
        {
          title: "Leases at a Working Level",
          detail:
            "Finance vs. operating classification under ASC 842, the opening liability and right-of-use asset.",
        },
        {
          title: "Debt Reporting: Bonds, Premiums, and Discounts",
          detail:
            "Issuing bonds above or below face, effective interest amortization, and early retirement of debt.",
        },
        {
          title: "Equity Reporting and Earnings Per Share",
          detail:
            "Stock issuances, treasury stock, dividends, splits, and computing basic earnings per share.",
        },
        {
          title: "Earnings Quality: Reading Behind the Numbers",
          detail:
            "Profit vs. operating cash flow, and the classic earnings management patterns and their red flags.",
        },
      ],
      [
        "the revenue model, revenue judgment calls, and inventory methods",
        "long-lived assets, impairment, and leases",
        "debt and equity reporting, EPS, and earnings quality",
      ],
      "CareerStack Certificate in Financial Reporting in Depth",
    ),
  },
  {
    title: "CareerStack Certificate in Audit, Controls, and Forensic Accounting",
    slug: "audit-controls-and-forensic-accounting",
    description: [
      "Learn how audits actually work, evidence, sampling,",
      "controls, fraud schemes, and how real cases were caught.",
    ],
    difficulty: 4,
    levelLabel: "Advanced",
    icon: <ClipboardCheckIcon className={iconClass} />,
    overview:
      "The advanced capstone of the Accounting track, taken after Accounting Foundations. This certificate teaches the working methods of audit and forensic accounting: the audit risk model and materiality, evidence and assertions, sampling, testing internal controls, the fraud triangle, the major fraud schemes scheme by scheme, forensic techniques, data analytics over full populations, and finally how Enron, WorldCom, Wirecard, Luckin Coffee, and Madoff were actually caught, told from the public record. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. This is a CareerStack course completion certificate; it does not prepare or qualify anyone for the CFE, CIA, or CPA exams or any license, and signing audit opinions stays with licensed CPAs.",
    highlights: [
      "The audit risk model, and why detection risk is the only lever the auditor owns",
      "Materiality in depth: overall, performance, and the small numbers that are material anyway",
      "Evidence matched to assertions, and attribute and monetary unit sampling, worked end to end",
      "Testing controls, and the deficiency ladder from control deficiency to material weakness",
      "The fraud triangle, the major schemes, and journal entry tests aimed at management override",
      "Forensic techniques and audit analytics: chain of custody, Benford's law, full population testing",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Audit Risk and Materiality in Depth",
          detail:
            "The audit risk model, and overall vs. performance materiality, including qualitative materiality.",
        },
        {
          title: "Audit Evidence and Assertions",
          detail:
            "The assertion framework, the evidence reliability hierarchy, and why direction of testing matters.",
        },
        {
          title: "Sampling for Auditors",
          detail:
            "Attribute sampling for controls, monetary unit sampling for balances, and projecting misstatements.",
        },
        {
          title: "Testing Internal Controls",
          detail:
            "Design vs. operating effectiveness, walkthroughs, and the ladder from deficiency to material weakness.",
        },
        {
          title: "The Fraud Triangle and Fraud Risk Assessment",
          detail:
            "Pressure, opportunity, rationalization, and management override as a standing risk on every audit.",
        },
        {
          title: "Fraud Schemes in Depth",
          detail:
            "Fraudulent reporting, asset misappropriation, and corruption, scheme by scheme through the books.",
        },
        {
          title: "Forensic Accounting Techniques",
          detail:
            "Chain of custody, interview sequencing, and the net worth and source and application methods.",
        },
        {
          title: "Data Analytics in Audit",
          detail:
            "Full population testing, journal entry analytics, Benford's law and its limits, duplicate and gap tests.",
        },
        {
          title: "How Real Cases Were Caught",
          detail:
            "Enron, WorldCom, Wirecard, Luckin Coffee, and Madoff, and the procedure that would have caught each earlier.",
        },
      ],
      [
        "audit risk and materiality, evidence and assertions, and sampling",
        "testing controls, the fraud triangle, and fraud schemes",
        "forensic techniques, audit analytics, and how real cases were caught",
      ],
      "CareerStack Certificate in Audit, Controls, and Forensic Accounting",
    ),
  },
];

const accountingProjects: CatalogItem[] = [
  {
    title: "Apple Three-Statement Tie-Out",
    slug: "apple-three-statement-tie-out",
    tool: "Python",
    description: [
      "Build a three-statement tie-out for Apple in Python,",
      "every check tying to the filed totals, proven in code.",
    ],
    difficulty: 2,
    badge: "Real dataset",
    icon: <ClipboardCheckIcon className={iconClass} />,
    overview:
      "Accountants get hired to make numbers tie, and modern accounting teams prove it in code. In this project you load five fiscal years of Apple Inc.'s SEC EDGAR XBRL company facts into Python (pandas), build the income statement, balance sheet, and cash flow statement as linked tables, and write the tie-out as checks the notebook runs: the balance sheet balances every year, the cash flow statement ties to the actual change in cash, and net income agrees across statements. Every check prints zero before the model counts as done. You finish with the notebook plus a one-page memo naming the two ratio moves that matter most.",
    highlights: [
      "Follow the demo video: load Apple's XBRL company facts from EDGAR into Python with pandas",
      "Build five years of linked statements as tables, every total computed, no typed results",
      "Prove the tie-out in code: balance sheet balances, cash flow ties to the change in cash",
      "Compute the ratio set: gross margin, current ratio, return on assets, debt to equity, days sales outstanding",
      "Your turn: add a DuPont decomposition and write the memo naming the two ratio moves that matter most, and why",
    ],
    kit: [
      "Starter data pack, Apple's XBRL company facts from EDGAR, cleaned and ready to load (CSV)",
      "Filing map, which Form 10-K each year came from, so you can agree totals to the source (PDF)",
      "Follow-along step sheet, every step and check in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the DuPont decomposition and memo format (PDF)",
      "Portfolio checklist, the notebook and memo your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Python with pandas",
        note: "Free and open source; the demo runs in a Jupyter notebook, and the data pack is a CSV you load yourself",
        href: "https://www.python.org/downloads/",
      },
    ],
    resumeLine:
      "Built a three-statement tie-out for Apple Inc. in Python (pandas) from SEC EDGAR XBRL company facts and Form 10-K filings, verifying in code that the balance sheet balances and the cash flow statement ties to filed totals, and analyzing five years of margin, liquidity, and leverage ratios",
    datasetNote:
      "The data is Apple Inc.'s reported financial facts from the SEC's EDGAR XBRL company facts API (data.sec.gov) and its Form 10-K filings. EDGAR filing content is free to access and reuse with the SEC cited as the source; totals in the project are agreed back to the actual filings. " +
      DATASET_NOTE,
  },
  {
    title: "Costco Working Capital Audit Workpaper",
    slug: "costco-working-capital-audit-workpaper",
    tool: "Excel",
    description: [
      "Work Costco's filings like an audit workpaper in Excel,",
      "lead schedules, an exception log, and a controls memo.",
    ],
    difficulty: 3,
    badge: "Real dataset",
    icon: <ClipboardListIcon className={iconClass} />,
    overview:
      "Not a school report, a workpaper. Costco's working capital story is unusual and very teachable: huge merchandise inventories, large accounts payable, and membership fees collected before the service is delivered. In this project you reconcile net income to operating cash flow by the indirect method and agree every line to Costco's filing, build lead schedules for inventories, accounts payable, and deferred membership income, log every year-over-year move above your investigation threshold with its documented explanation from the filing, and finish with an internal controls memo over the procure-to-pay cycle.",
    highlights: [
      "Follow the demo video: set up the workpaper with tickmark references to the filing",
      "Reconcile net income to operating cash flow, indirect method, agreed line by line",
      "Build lead schedules for inventories, accounts payable, and deferred membership income",
      "Set an investigation threshold and document every exception from the filing's own notes",
      "Your turn: write the procure-to-pay controls memo, naming what breaks if each control is missing",
    ],
    kit: [
      "Starter data pack, Costco's XBRL company facts from EDGAR, cleaned and ready to build from (Excel)",
      "Filing map, the Form 10-K sections each schedule agrees to (PDF)",
      "Follow-along step sheet, every schedule in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the controls memo format (PDF)",
      "Portfolio checklist, the workpaper workbook your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Microsoft Excel or Google Sheets",
        note: "Excel is free with most school Microsoft 365 accounts; Sheets is free with a Google account, the demo works in either",
      },
    ],
    resumeLine:
      "Prepared audit-style Excel workpapers for Costco Wholesale from SEC EDGAR filings, reconciling net income to operating cash flow, testing working capital lead schedules against filed totals, and documenting exceptions and procure-to-pay internal controls",
    datasetNote:
      "The data is Costco Wholesale Corp's reported figures from its SEC Form 10-K filings and EDGAR XBRL company facts. EDGAR filing content is free to access and reuse with the SEC cited as the source. This is an educational workpaper built on public filings; it is not an audit of Costco. " +
      DATASET_NOTE,
  },
  {
    title: "Microsoft Tax Footnote: The Effective Rate",
    slug: "microsoft-tax-footnote-effective-rate",
    tool: "Power BI",
    description: [
      "Rebuild Microsoft's effective tax rate bridge in Power BI,",
      "from the SEC's statement and notes data, checked to the 10-K.",
    ],
    difficulty: 4,
    badge: "Real dataset",
    icon: <CalculatorIcon className={iconClass} />,
    overview:
      "The most technical project in the Accounting track. Microsoft's income tax footnote explains why its tax rate is not the statutory rate, and in this project you rebuild that story for five years in Power BI: you load a pre-extracted slice of the SEC's Financial Statement and Notes Data Sets, model income tax expense, current vs. deferred taxes, and the deferred tax balances, and build the effective tax rate reconciliation as a waterfall that bridges from the US federal statutory rate to Microsoft's actual rate, item by item, cross-checked against the actual Form 10-K footnote. You finish with the Power BI report plus a memo explaining the three biggest reasons the effective rate is not the statutory rate, and why tax expense is not cash taxes paid.",
    highlights: [
      "Follow the demo video: load a pre-extracted slice of the SEC notes data into Power BI",
      "Model five years of tax expense, current vs. deferred, and deferred tax balances",
      "Build the effective tax rate bridge as a waterfall, statutory rate to actual rate, item by item",
      "Cross-check every figure against Microsoft's actual Form 10-K tax footnote",
      "Your turn: write the memo on the three biggest reconciling items and the cash taxes gap",
    ],
    kit: [
      "Starter data pack, the Microsoft slice of the SEC Financial Statement and Notes Data Sets, pre-extracted (CSV)",
      "Footnote guide, where each figure lives in Microsoft's Form 10-K income tax footnote (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the memo format and what it has to explain (PDF)",
      "Portfolio checklist, the Power BI report and bridge chart your result ships with",
    ],
    toolsNeeded: [
      {
        name: "Power BI Desktop",
        note: "Free from Microsoft; the demo is recorded in it on Windows",
        href: "https://www.microsoft.com/en-us/power-platform/products/power-bi/desktop",
      },
    ],
    resumeLine:
      "Analyzed Microsoft's income tax footnote in Power BI using the SEC Financial Statement and Notes Data Sets, rebuilding the effective tax rate reconciliation from the statutory rate as a waterfall and explaining deferred taxes and the gap between tax expense and cash taxes paid",
    datasetNote:
      "The data comes from the SEC's Financial Statement and Notes Data Sets (the SEC's bulk extract of financial statements and their notes), filtered to Microsoft and cross-checked against Microsoft's Form 10-K income tax footnote. The raw SEC files run to hundreds of megabytes, so CareerStack pre-extracts the one-company slice. SEC data is free to access and reuse with the SEC cited as the source, and the SEC notes the data set is not a substitute for the filing, which is why the project requires the cross-check. " +
      DATASET_NOTE,
  },
];

/* ------------------------------------------------------------------ */
/* Marketing                                                           */
/* ------------------------------------------------------------------ */

const marketingCertifications: CatalogItem[] = [
  {
    title: "CareerStack Certificate in Marketing Foundations",
    slug: "marketing-foundations",
    description: [
      "Learn how marketing actually works, customers, brand,",
      "channels, and the analytics that prove what worked.",
    ],
    difficulty: 1,
    levelLabel: "Beginner",
    icon: <MegaphoneIcon className={iconClass} />,
    overview:
      "The starting point for the Marketing track. The CareerStack Certificate in Marketing Foundations teaches the discipline in the order the work happens: what marketing is, how to know the customer, brand, research that answers a real question, the digital channels and what each is for, then the analytics, campaign craft, and ethics that separate professionals from posters. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn.",
    highlights: [
      "What marketing is beyond promotion: value, exchange, and the four Ps as a working checklist",
      "Segmentation, targeting, and positioning, and writing a positioning statement",
      "What a brand is beyond a logo, and how consistency compounds into equity",
      "Research designed around a decision, and the sample traps that ruin it",
      "Paid, owned, and earned channels, and reading native analytics without vanity metrics",
      "The core metrics, conversion, acquisition cost, retention, lifetime value, reported with a recommendation",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "What Marketing Actually Is",
          detail:
            "Creating and delivering value customers choose, and why selling is only one step inside it.",
        },
        {
          title: "Knowing the Customer",
          detail:
            "Segmentation, targeting, and positioning, and what makes a segment worth serving.",
        },
        {
          title: "Brand",
          detail:
            "The associations customers hold before they buy, and how a positioning statement gets written.",
        },
        {
          title: "Market Research",
          detail:
            "Research that answers a real decision: objectives first, questions last, samples that do not lie.",
        },
        {
          title: "Digital Channels",
          detail:
            "Search, social, and email, what each channel is actually good at, and how customer intent sorts them.",
        },
        {
          title: "Social Media Marketing",
          detail:
            "What each platform is for, organic vs. paid, and reading native analytics honestly.",
        },
        {
          title: "Marketing Analytics",
          detail:
            "Funnels, conversion rates, customer acquisition cost, and lifetime value, read without fooling yourself.",
        },
        {
          title: "Campaigns",
          detail:
            "One objective, one audience, one deadline: how campaigns are planned, briefed, and tested.",
        },
        {
          title: "Ethics and Claims",
          detail:
            "Substantiation, honest comparisons, and why a claim you cannot prove is a liability.",
        },
      ],
      [
        "what marketing is, knowing the customer, and brand",
        "market research, digital channels, and social media marketing",
        "marketing analytics, campaigns, and ethics and claims",
      ],
      "CareerStack Certificate in Marketing Foundations",
    ),
  },
  {
    title: "CareerStack Certificate in Digital Marketing and Analytics",
    slug: "digital-marketing-and-analytics",
    description: [
      "Learn how digital channels actually work, ad auctions,",
      "SEO, email, and measurement that does not lie to you.",
    ],
    difficulty: 3,
    levelLabel: "Intermediate",
    icon: <ChartIcon className={iconClass} />,
    overview:
      "The intermediate step in the Marketing track, taken after the CareerStack Certificate in Marketing Foundations. Foundations taught the discipline; this certificate teaches the digital machinery underneath it: how ad auctions really price a click, search advertising built on intent, paid social and programmatic buying, how search engines rank, content run as a system, email lifecycle marketing, and then the measurement layer, social analytics, clean A/B testing, and attribution with its over-claiming named. The mechanics transfer across platforms, so this certificate names no platform and is not a Google or Meta credential. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn.",
    highlights: [
      "Ad auctions: bid times quality sets the rank, and the winner pays the runner-up's price",
      "Search campaigns structured around intent, match types, negatives, and the search terms report",
      "Paid social priced in CPM, reach and frequency, and fixing creative fatigue",
      "Crawl, index, rank: diagnosing whether a search problem is indexation, intent, or authority",
      "Content as a system and email as a lifecycle, triggered flows matched to subscriber stage",
      "A/B tests with honest significance, and attribution models, including why platforms over-claim",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Paid Media Mechanics: How Auctions Actually Work",
          detail:
            "Bid times quality sets ad rank, and the winner pays just enough to beat the next rank.",
        },
        {
          title: "Search Advertising in Depth",
          detail:
            "Campaigns structured around intent, match types and negative keywords used deliberately.",
        },
        {
          title: "Paid Social and Programmatic Buying",
          detail:
            "CPM pricing, reach and frequency, and recognizing and fixing creative fatigue.",
        },
        {
          title: "SEO: How Search Engines Rank",
          detail:
            "Crawl, index, rank, and diagnosing indexation, intent mismatch, and authority problems.",
        },
        {
          title: "Content Systems",
          detail:
            "Pillars, repurposing, and a calendar that compounds instead of filling dates.",
        },
        {
          title: "Email Lifecycle Marketing",
          detail:
            "Triggered flows matched to subscriber stage, segmentation, and deliverability that protects the list.",
        },
        {
          title: "Social Analytics in Depth",
          detail:
            "Reading performance by cohort and share of voice, and what a rising engagement rate can hide.",
        },
        {
          title: "Experimentation and A/B Testing",
          detail:
            "A real hypothesis, one variable, a pre-set run rule, and an honest read of significance.",
        },
        {
          title: "Attribution and Measurement Honesty",
          detail:
            "How attribution models split credit, why platform reports over-claim, and what incrementality proves.",
        },
      ],
      [
        "paid media mechanics, search advertising, and paid social",
        "SEO, content systems, and email lifecycle marketing",
        "social analytics, A/B testing, and attribution honesty",
      ],
      "CareerStack Certificate in Digital Marketing and Analytics",
    ),
  },
  {
    title: "CareerStack Certificate in Brand Strategy and Campaign Leadership",
    slug: "brand-strategy-and-campaign-leadership",
    description: [
      "Lead brand and campaign decisions, architecture,",
      "pricing, budgets, agencies, and measuring brand over time.",
    ],
    difficulty: 4,
    levelLabel: "Advanced",
    icon: <CameraIcon className={iconClass} />,
    overview:
      "The advanced capstone of the Marketing track, taken after Marketing Foundations. This certificate covers the decisions senior marketers own: brand architecture and portfolio roles, positioning defended under competition, pricing treated as a marketing decision, integrated campaign planning around one idea, budgets built by objective-and-task, leading agencies on briefs, fees, and scope, managing a live budget against kill criteria set in advance, and measuring brand over time instead of by last click. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. This is a CareerStack course completion certificate; it is not an AMA credential and claims no affiliation with the AMA or any other body.",
    highlights: [
      "Brand architecture chosen on transfer, conflict, and cost, and a portfolio role for every brand",
      "Defending a position, spotting the parity trap, and repositioning with its real costs named",
      "Pricing as a marketing decision: elasticity, good-better-best, and defending a premium with proof",
      "One idea across every touchpoint, and unduplicated reach computed across channels",
      "Budgets by objective-and-task, share of voice vs. share of market, and arguing spend through a dip",
      "Agency briefs and fee models, kill criteria set before launch, and brand trackers read for diagnosis",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Brand Architecture: Branded House, House of Brands, and Everything Between",
          detail:
            "Choosing the structure on transfer, conflict, and cost, and counting what every extra name costs.",
        },
        {
          title: "Portfolio Roles and Brand Stretch: Extensions, Flankers, and Cannibalization",
          detail:
            "Assigning each brand a job, judging extensions, and computing volume after cannibalization.",
        },
        {
          title: "Positioning Under Competition: Defending, Repositioning, and the Parity Trap",
          detail:
            "Defending a position against a challenger, and the real cost of moving one.",
        },
        {
          title: "Pricing as a Marketing Decision: Signal, Architecture, and the Premium Defense",
          detail:
            "Elasticity, good-better-best tiers, and protecting a premium with proof instead of discounts.",
        },
        {
          title: "Integrated Campaign Planning: One Idea, Every Touchpoint",
          detail:
            "Sequencing touchpoints around one idea, and computing unduplicated reach.",
        },
        {
          title: "Setting the Campaign Budget: Objective-and-Task, Share of Voice, and the Dip",
          detail:
            "Building the budget from the objective, and arguing it through a sales dip.",
        },
        {
          title: "Leading Agencies: Briefs, Fees, and Scope",
          detail:
            "Leadership-level briefs, fee models compared on real numbers, and scope controlled in writing.",
        },
        {
          title: "In-Flight Budget Management: Reallocation, Kill Criteria, and Contingency",
          detail:
            "Kill criteria set before launch, reallocating on evidence, and using contingency without panic.",
        },
        {
          title: "Measuring Brand Over Time: Trackers, Premium, and the Long Game",
          detail:
            "Reading a tracker for the real diagnosis, tracking price premium, and defending brand spend.",
        },
      ],
      [
        "brand architecture, portfolio roles, and positioning under competition",
        "pricing, integrated campaign planning, and setting the budget",
        "leading agencies, in-flight budget management, and measuring brand over time",
      ],
      "CareerStack Certificate in Brand Strategy and Campaign Leadership",
    ),
  },
];

const marketingProjects: CatalogItem[] = [
  {
    title: "Nike vs. Adidas: Meta Ad Library Audit",
    slug: "nike-vs-adidas-meta-ad-library-audit",
    tool: "Google Sheets",
    description: [
      "Audit 60+ live Nike and Adidas ads from the Meta Ad Library,",
      "code the strategy in Sheets, deliver the recommendation.",
    ],
    difficulty: 2,
    badge: "Live public data",
    icon: <CameraIcon className={iconClass} />,
    overview:
      "Competitor ad research is real junior strategist work, and the source is public: the Meta Ad Library, Meta's own archive of the ads running on Facebook and Instagram. In this project you capture every active US ad from Nike and Adidas over a set window, code at least 60 of them by hand in Google Sheets (start date, format, platform, hook, offer, call to action), and compare the two strategies: format mix, how long ads have been running, product lines pushed, and seasonal angles. Ordinary ads leave the library when they stop running, so the project teaches capturing evidence while it is live. You finish with an audit deck and a one-page memo: what a third brand entering this category should copy, and what it should avoid.",
    highlights: [
      "Follow the demo video: search the Meta Ad Library by advertiser and capture live ads",
      "Code 60+ ads by hand in a tracking sheet, format, hook, offer, call to action, longevity",
      "Compare format mix and ad longevity, the working proxy for what is performing",
      "Map the product lines and seasonal angles each brand is pushing",
      "Your turn: write the recommendation memo for a third brand entering the category",
    ],
    kit: [
      "Coding tracker, the sheet structure with the codebook for hook, offer, and format (Google Sheets)",
      "Capture guide, how to save ads and screenshots while they are live (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the recommendation memo format (PDF)",
      "Portfolio checklist, the audit deck your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Meta Ad Library",
        note: "Meta's public ad archive, free and no account needed; the project data is gathered there by hand, the way working strategists do it",
        href: "https://www.facebook.com/ads/library",
      },
      {
        name: "Google Sheets",
        note: "Free with a Google account, the coded tracker and comparison tables are built in it",
      },
    ],
    resumeLine:
      "Audited 60+ live Meta ads from Nike and Adidas in the Meta Ad Library; coded format, longevity, and offer strategy in Google Sheets and delivered a competitive advertising audit with positioning recommendations",
    datasetNote:
      "The source is the Meta Ad Library, Meta's public transparency archive of ads running on its platforms. It is a viewing tool, not a bulk download: students record their own coding, charts, and commentary, which are the student's own work, so nothing is redistributed. US ads leave the library when they stop running, so captures happen while ads are live. " +
      DATASET_NOTE,
  },
  {
    title: "What Makes a Video Trend",
    slug: "what-makes-a-video-trend",
    tool: "Tableau",
    description: [
      "Analyze YouTube trending data in Tableau, 200 top videos",
      "a day across 10 countries, and find what repeats.",
    ],
    difficulty: 3,
    badge: "Real dataset",
    icon: <ChartIcon className={iconClass} />,
    overview:
      "Everyone has a theory about why videos trend. This project tests the theories against the record: daily trending video data for 10 countries, with titles, channels, publish times, tags, views, likes, comments, and categories. In Tableau you test which categories trend most, how fast videos trend after publishing, and whether title length, tags, or publish timing separate the one-day appearances from the repeat trends. One honesty note, stated on purpose: the verified dataset is a fixed snapshot last updated in 2019, so the project teaches method on historical data, and says so in the deliverable. You finish with an interactive dashboard and a findings brief for a creator or brand channel.",
    highlights: [
      "Follow the demo video: clean the trending file in a spreadsheet and load it into Tableau",
      "Define repeat trending before measuring it, the decision the whole project turns on",
      "Compare categories, publish timing, and engagement ratios per view",
      "Test the folk claims about titles and tags against the data",
      "Your turn: write the findings brief, what a channel should do differently",
    ],
    kit: [
      "Student dataset, trending YouTube video statistics, per-country CSVs (CSV · 10 countries)",
      "Data notes, what each field means and where the snapshot ends (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the findings brief format (PDF)",
      "Portfolio checklist, the dashboard your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Tableau Desktop Public Edition",
        note: "Free, the demo is recorded in it, and your dashboard publishes to a free Tableau Public profile",
        href: "https://public.tableau.com/app/about",
      },
    ],
    resumeLine:
      "Analyzed YouTube trending video data (200 top videos per day across 10 countries) in Tableau; identified the category, timing, and engagement patterns that separate repeat trending videos from one day appearances",
    datasetNote:
      "The dataset is Trending YouTube Video Statistics, collected through the YouTube API and released under CC0 (public domain), so commercial and portfolio use is allowed. It is a fixed snapshot last updated in June 2019; the project frames it honestly as a methods project on historical data, not a claim about today's platform. " +
      DATASET_NOTE,
  },
  {
    title: "Netflix: What the World Watched",
    slug: "netflix-what-the-world-watched",
    tool: "Excel",
    description: [
      "Compare two of Netflix's own engagement reports in Excel,",
      "about 17,000 titles each, and write the strategy memo.",
    ],
    difficulty: 4,
    badge: "Published data",
    icon: <GlobeIcon className={iconClass} />,
    overview:
      "Twice a year Netflix publishes what the world actually watched: hours viewed and views for nearly every title on the service, about 17,000 titles per report. In this project you compare two report periods in Excel and answer the audience strategy questions: how concentrated is viewing (what share of hours goes to the top 1 percent of titles), do originals or licensed titles hold attention better over time, how much viewing is non-English, and which genres gain or lose between periods. The files are too big for casual scrolling, and one definition trap (Netflix computes views as hours viewed divided by runtime) has to be handled correctly. You finish with an Excel analytics report and a one-page summary written like an internal content strategy memo.",
    highlights: [
      "Follow the demo video: load both report periods and set up clean comparison tables",
      "Measure viewing concentration, the top 1 percent's share of all hours",
      "Compare originals vs. licensed titles across the two periods",
      "Measure the non-English share of viewing and the genres gaining or losing",
      "Your turn: write the content strategy memo, with the definition trap handled out loud",
    ],
    kit: [
      "Download guide, where the official reports live on Netflix's site and how to get both periods (PDF)",
      "Workbook starter, the comparison structure with the views definition documented (Excel)",
      "Follow-along step sheet, every pivot and chart in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the strategy memo format (PDF)",
      "Portfolio checklist, the analytics report your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Microsoft Excel or Google Sheets",
        note: "Excel is free with most school Microsoft 365 accounts; the reports are large files, and Excel handles them best",
      },
    ],
    resumeLine:
      "Analyzed Netflix's published engagement reports (about 17,000 titles per period) in Excel; measured viewing concentration, originals versus licensed performance, and non-English share to build a content strategy recommendation",
    datasetNote:
      "The data is Netflix's own published \"What We Watched\" engagement reports, released publicly twice a year. Flag, stated plainly: Netflix publishes the reports for public and press use but states no open license for them. Students download the files from Netflix directly, and CareerStack does not redistribute the raw Netflix files; the analysis, charts, and commentary a student produces are the student's own work. " +
      DATASET_NOTE,
  },
];

/* ------------------------------------------------------------------ */
/* Management                                                          */
/* ------------------------------------------------------------------ */

const managementCertifications: CatalogItem[] = [
  {
    title: "CareerStack Certificate in Management Foundations",
    slug: "management-foundations",
    description: [
      "Learn what managers actually do, structure, motivation,",
      "teams, decisions, and strategy from public filings.",
    ],
    difficulty: 1,
    levelLabel: "Beginner",
    icon: <PeopleIcon className={iconClass} />,
    overview:
      "The starting point for the Management track. The CareerStack Certificate in Management Foundations teaches the generalist discipline honestly: what managers do, how companies are structured, motivation and behavior at work with the famous theories' limits stated, teams and leadership, decisions and the biases that bend them, operations thinking, strategy, and the people processes. One difference from the other tracks, stated up front: management has no equivalent of a published company dataset to run, so its projects lean on government records about companies and public filings, and this certificate teaches students to read those records without overstating them. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn.",
    highlights: [
      "The four functions of management, and the shift from doing work to getting results through others",
      "Org structure: division of labor, hierarchy, spans of control, and decision rights",
      "Motivation theories that survive contact with real jobs, and where the famous ones break",
      "What makes a team a team, leadership vs. management, and a decision process that resists bias",
      "Processes and bottlenecks: why fixing the constraint beats pushing every step harder",
      "Strategy from public filings, and people processes, hiring, feedback, reviews, run on evidence",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "What Managers Actually Do",
          detail:
            "Planning, organizing, leading, controlling, and the shift from doing the work to getting results through others.",
        },
        {
          title: "How Companies Are Structured",
          detail:
            "Division of labor, hierarchy, spans of control, and who gets to decide what.",
        },
        {
          title: "Motivation and Behavior at Work",
          detail:
            "Maslow and Herzberg with their limits stated, and what actually drives effort on real jobs.",
        },
        {
          title: "Teams",
          detail:
            "What makes a team different from a group, Tuckman's stages, and why teams fail.",
        },
        {
          title: "Leadership",
          detail:
            "Management copes with complexity, leadership copes with change, and the behaviors that earn followership.",
        },
        {
          title: "Decisions and Bias",
          detail:
            "A usable decision process, expected value, and the biases that bend judgment.",
        },
        {
          title: "Operations and Process Thinking",
          detail:
            "Processes, bottlenecks, and why fixing the constraint beats pushing every step harder.",
        },
        {
          title: "Strategy Basics",
          detail:
            "Competitive advantage, SWOT done properly, and reading a company's strategy from its public filings.",
        },
        {
          title: "Managing People Processes",
          detail:
            "Hiring, feedback, and performance conversations run on evidence instead of gut feel.",
        },
      ],
      [
        "what managers do, company structure, and motivation at work",
        "teams, leadership, and decisions and bias",
        "operations thinking, strategy basics, and managing people processes",
      ],
      "CareerStack Certificate in Management Foundations",
    ),
  },
  {
    title: "CareerStack Certificate in Leading Teams and People",
    slug: "leading-teams-and-people",
    description: [
      "Lead people day to day, delegation, coaching,",
      "hard conversations, hiring, and change that sticks.",
    ],
    difficulty: 3,
    levelLabel: "Intermediate",
    icon: <NetworkIcon className={iconClass} />,
    overview:
      "The intermediate step in the Management track, taken after the CareerStack Certificate in Management Foundations. Foundations covered the discipline at a first pass; this certificate goes deeper on the daily craft of leading teams and people: delegation calibrated by authority level, coaching that builds capability instead of dependence, hard conversations landed and documented, conflict diagnosed before it is treated, hiring run in depth, performance systems run fairly, meetings that earn their cost, projects run day to day, and change led through its adoption curve. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. This is a certificate of completion in the people work every line manager does; it is not the ICPM Certified Supervisor credential, and it does not teach the HR profession's body of knowledge.",
    highlights: [
      "Delegation with the authority level named out loud, and reverse delegation coached, not absorbed",
      "Coaching conversations on the GROW structure, and development built into real assignments",
      "Hard conversations opened, landed, and documented, and conflict diagnosed as task, process, or relationship",
      "Hiring in depth: job analysis, independent scorecards, work samples, and a 30-60-90 plan",
      "Performance systems: cascaded goals, calibration, rating errors, and fair improvement plans",
      "Meetings that earn their time, projects run on RACI and a risk log, and change led to adoption",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Delegation That Actually Works",
          detail:
            "Authority levels named out loud, the brief as the work, and reverse delegation coached back.",
        },
        {
          title: "Coaching and Developing People",
          detail:
            "The GROW conversation, and development built into stretch assignments instead of courses.",
        },
        {
          title: "Feedback and Hard Conversations at Depth",
          detail:
            "Opening and landing a hard conversation, and leaving with an agreed, documented next step.",
        },
        {
          title: "Conflict: Diagnosis and Resolution",
          detail:
            "Task, process, or relationship: diagnosing the conflict before choosing how to resolve it.",
        },
        {
          title: "Hiring in Depth",
          detail:
            "Job analysis, independent scorecards, work samples, structured references, and onboarding.",
        },
        {
          title: "Performance Systems",
          detail:
            "Cascaded goals, calibration, common rating errors, and improvement plans with real support.",
        },
        {
          title: "Running Meetings That Earn Their Time",
          detail:
            "Designing meetings that earn their cost, and replacing the ones that should be documents.",
        },
        {
          title: "Running Projects Day to Day",
          detail:
            "Scope, milestones, RACI, a risk log, a critical path, and honest status.",
        },
        {
          title: "Leading Change",
          detail:
            "The adoption curve: diagnosing resistance, sequencing communication, and creating early wins.",
        },
      ],
      [
        "delegation, coaching, and hard conversations",
        "conflict, hiring in depth, and performance systems",
        "meetings, running projects, and leading change",
      ],
      "CareerStack Certificate in Leading Teams and People",
    ),
  },
  {
    title: "CareerStack Certificate in Strategy and Operations Management",
    slug: "strategy-and-operations-management",
    description: [
      "Run strategy and operations at the top level,",
      "five forces, capacity, quality, and an integrated capstone case.",
    ],
    difficulty: 4,
    levelLabel: "Advanced",
    icon: <BriefcaseIcon className={iconClass} />,
    overview:
      "The advanced capstone of the Management track, taken after Management Foundations. This certificate treats strategy and operations as analysis, not slogans: five forces and the value chain, growth judged by the better-off and best-owner tests, strategy execution, capacity and make-or-buy decisions, quality systems and the cost of quality, financial literacy for managers, change at scale, and governance and ethics, all threaded through one fictional company, Meridian Home Goods, whose invented numbers carry the worked examples and the final capstone case. Short, ordered lessons with a timed check at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn. This is a certificate of completion; it does not prepare you for the ICPM Certified Manager exams and claims no affiliation with ICPM or any university program.",
    highlights: [
      "Five forces and the value chain: finding where the industry's profit pool sits, and why",
      "Growth judged by the better-off and best-owner tests, with synergies named and priced",
      "Strategy execution: objectives, measures, and budgets that actually move",
      "Capacity and make-or-buy decisions made on utilization, constraint, and cost numbers",
      "Cost of quality and defects per million: where the next quality dollar should go",
      "One fictional company, Meridian Home Goods, analyzed across all nine videos into a capstone case",
    ],
    roadmap: foundationsRoadmap(
      [
        {
          title: "Competitive Strategy in Depth",
          detail:
            "Five forces rated from evidence, the profit pool, and advantage located in activities and their fit.",
        },
        {
          title: "Growth and Corporate Strategy",
          detail:
            "Diversification, vertical integration, and acquisitions judged by the better-off and best-owner tests.",
        },
        {
          title: "Strategy Execution and Measurement",
          detail:
            "Translating strategy into objectives, measures, and budgets, and spotting execution failures.",
        },
        {
          title: "Operations Strategy and Capacity Decisions",
          detail:
            "Utilization, constraints, and make-or-buy decided on numbers rather than instinct.",
        },
        {
          title: "Quality Systems and Lean at Scale",
          detail:
            "Cost of quality breakdowns and defects per million, and where the next quality dollar goes.",
        },
        {
          title: "Financial Literacy for Managers",
          detail:
            "The three statements read together, the cash conversion cycle, and NPV for project decisions.",
        },
        {
          title: "Leading Organizational Change at Scale",
          detail:
            "Change as a sequence: urgency, coalition, short-term wins, and anchoring what sticks.",
        },
        {
          title: "Governance, Ethics, and Risk",
          detail:
            "Governance weaknesses and incentive designs that predictably produce misconduct.",
        },
        {
          title: "The Capstone Case: Meridian Home Goods",
          detail:
            "One company from diagnosis to a sequenced, quantified recommendation with owners and risks.",
        },
      ],
      [
        "competitive strategy, growth and corporate strategy, and execution",
        "operations strategy, quality systems, and financial literacy for managers",
        "change at scale, governance and ethics, and the capstone case",
      ],
      "CareerStack Certificate in Strategy and Operations Management",
    ),
  },
];

const managementProjects: CatalogItem[] = [
  {
    title: "Walmart Workforce Tracker",
    slug: "walmart-workforce-tracker",
    tool: "Excel",
    description: [
      "Track six years of Walmart's workforce in Excel, from its",
      "own 10-K human capital disclosures on EDGAR.",
    ],
    difficulty: 2,
    badge: "Real dataset",
    icon: <BriefcaseIcon className={iconClass} />,
    overview:
      "Since 2020 the SEC has required public companies to describe their workforce in the annual 10-K, and Walmart's disclosures are unusually complete: total headcount, US vs. international, hourly share, full-time share. In this project you pull the human capital section from six or more years of Walmart 10-Ks on EDGAR, extract the figures into one clean Excel table, compute revenue per associate from the same filings, and chart the trend. The headline finding teaches the core skill: the international headcount drop is divestitures (the Asda and Seiyu sales), not layoffs, and your one-page memo has to prove that from the filings.",
    highlights: [
      "Follow the demo video: find the human capital section in Walmart's 10-K on EDGAR",
      "Extract six years of headcount, US vs. international, hourly and full-time shares",
      "Compute revenue per associate from the revenue line in the same filings",
      "Chart the headcount trend and the revenue per associate trend",
      "Your turn: write the memo separating divestitures from layoffs, with filing evidence",
    ],
    kit: [
      "Extraction sheet, the workforce table structure with the filing for each year named (Excel)",
      "Filing guide, where the human capital section sits in a 10-K and how its wording changes (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the memo format and the claim it has to prove (PDF)",
      "Portfolio checklist, the workbook and memo your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Microsoft Excel or Google Sheets",
        note: "Excel is free with most school Microsoft 365 accounts; Sheets is free with a Google account, the demo works in either",
      },
    ],
    resumeLine:
      "Built a six year workforce tracker for Walmart from its SEC 10-K human capital disclosures in Excel, calculating revenue per associate and identifying divestitures as the driver of a 200,000 person headcount decline",
    datasetNote:
      "The data is Walmart Inc.'s own Human Capital Management disclosures in its Form 10-K filings on SEC EDGAR (fiscal 2021 through fiscal 2026). SEC filings are public disclosure documents, free for student project and portfolio use; the figures are rounded by Walmart and the wording shifts slightly year to year, and the project teaches students to note that. " +
      DATASET_NOTE,
  },
  {
    title: "People Analytics Attrition Study",
    slug: "people-analytics-attrition-study",
    tool: "Power BI",
    description: [
      "Build a Power BI attrition dashboard on a 1,470-record",
      "HR practice dataset, and write the retention plan.",
    ],
    difficulty: 3,
    badge: "Practice data",
    icon: <ChartIcon className={iconClass} />,
    overview:
      "Read this first, because it is the honest difference in this project: the dataset is IBM's HR Analytics sample file, and it is fictional, created by IBM data scientists to teach people analytics. It is not IBM's real workforce data, and this project never presents it as analysis of IBM. What it does teach, on 1,470 employee records with 35 fields, is the actual people analytics workflow: load the data into Power BI, measure the overall attrition rate (16.1 percent in the file), cut it by department, role, overtime status, and tenure band, find where attrition concentrates (sales roles and overtime staff), and write retention recommendations that follow from the charts. You finish with the dashboard and a one-page recommendations memo.",
    highlights: [
      "Follow the demo video: load the practice dataset into Power BI and model the fields",
      "Measure overall attrition and cut it by department, role, overtime, and tenure",
      "Find the concentrations: which roles and schedules lose people fastest",
      "Label every output as practice data, the professional habit this project exists to teach",
      "Your turn: write the retention recommendations memo for HR leadership",
    ],
    kit: [
      "Download guide, the Kaggle page for the dataset and how to download it yourself (PDF)",
      "Dashboard starter, the page structure and measures list (Power BI)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the recommendations memo format (PDF)",
      "Portfolio checklist, the dashboard your result ships as, labeled as practice data",
    ],
    toolsNeeded: [
      {
        name: "Power BI Desktop",
        note: "Free from Microsoft; the demo is recorded in it on Windows",
        href: "https://www.microsoft.com/en-us/power-platform/products/power-bi/desktop",
      },
      {
        name: "Kaggle account",
        note: "Free; the dataset downloads from its Kaggle page, CareerStack links to it rather than redistributing the file",
        href: "https://www.kaggle.com/datasets/pavansubhasht/ibm-hr-analytics-attrition-dataset",
      },
    ],
    resumeLine:
      "Built a Power BI people analytics dashboard on a 1,470 record HR dataset, finding attrition concentrated in sales roles and overtime staff, and wrote retention recommendations for HR leadership",
    datasetNote:
      "Flag, stated plainly: the IBM HR Analytics Employee Attrition dataset on Kaggle is fictional sample data created by IBM data scientists. It is not IBM's real workforce data and contains no real employees. It is used here only as clearly labeled practice data for learning Power BI and the people analytics workflow, and any portfolio piece from it must carry that label. Its license terms are loosely specified (the Open Database License family), so CareerStack links students to the Kaggle page instead of redistributing the file. " +
      DATASET_NOTE,
  },
  {
    title: "Amazon Workplace Safety Audit",
    slug: "amazon-workplace-safety-audit",
    tool: "Tableau",
    description: [
      "Audit Amazon's OSHA inspection record in Tableau, US",
      "Department of Labor data, benchmarked against Walmart.",
    ],
    difficulty: 4,
    badge: "Government data",
    icon: <ClipboardCheckIcon className={iconClass} />,
    overview:
      "Every federal and state OSHA inspection is a public record: establishment name, date, inspection type, violations, penalties. In this project you download several years of OSHA inspections for Amazon establishments from the US Department of Labor, clean the establishment name variants (the unglamorous work real audits start with), and analyze inspections by year, state, and type, violation counts, and total penalties, benchmarked against Walmart establishments pulled the same way. The deliverable is a Tableau dashboard plus a short audit memo written like an operations manager's briefing, including the limits OSHA itself states: inspections show where OSHA looked, not a complete count of injuries, and open cases change as citations are contested.",
    highlights: [
      "Follow the demo video: pull OSHA inspection records from the Department of Labor data portal",
      "Clean establishment name variants so one company stops looking like forty",
      "Analyze inspections by year, state, and type: complaint, accident, planned",
      "Benchmark violation counts and penalties against Walmart, pulled the same way",
      "Your turn: write the audit memo, what the record shows, what it does not show, what to fix first",
    ],
    kit: [
      "Student data pack, OSHA inspection records for the project establishments, exported and ready to clean (CSV)",
      "Cleaning guide, the name variant patterns and how to resolve them honestly (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the audit memo format, limits section required (PDF)",
      "Portfolio checklist, the dashboard and memo your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Tableau Desktop Public Edition",
        note: "Free, the demo is recorded in it, and your dashboard publishes to a free Tableau Public profile",
        href: "https://public.tableau.com/app/about",
      },
    ],
    resumeLine:
      "Audited Amazon's OSHA inspection record in Tableau using US Department of Labor data, cleaning establishment name variants and benchmarking violation and penalty trends against Walmart",
    datasetNote:
      "The data is OSHA inspection and citation records published by the US Department of Labor (OSHA Establishment Search and the DOL Open Data Portal). It is US government work, public domain, with no redistribution restrictions. OSHA's own caveats apply and the project teaches them: establishment names are not unique, records for open cases change, and inspections record where OSHA looked, not a complete injury count. " +
      DATASET_NOTE,
  },
];

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

export const majorCatalogs: Record<MajorKey, MajorCatalog> = {
  finance: {
    key: "finance",
    name: "Finance",
    basePath: "/finance",
    certifications: financeCertifications,
    projects: financeProjects,
  },
  accounting: {
    key: "accounting",
    name: "Accounting",
    basePath: "/accounting",
    certifications: accountingCertifications,
    projects: accountingProjects,
  },
  marketing: {
    key: "marketing",
    name: "Marketing",
    basePath: "/marketing",
    certifications: marketingCertifications,
    projects: marketingProjects,
  },
  management: {
    key: "management",
    name: "Management",
    basePath: "/management",
    certifications: managementCertifications,
    projects: managementProjects,
  },
};

export const majorKeys = Object.keys(majorCatalogs) as MajorKey[];

export function getMajorProject(key: MajorKey, slug: string) {
  return majorCatalogs[key].projects.find((p) => p.slug === slug);
}

export function getMajorCertification(key: MajorKey, slug: string) {
  return majorCatalogs[key].certifications.find((c) => c.slug === slug);
}

export function majorProjectHref(key: MajorKey, item: CatalogItem) {
  return `${majorCatalogs[key].basePath}/projects/${item.slug}`;
}

export function majorCertificationHref(key: MajorKey, item: CatalogItem) {
  return `${majorCatalogs[key].basePath}/certifications/${item.slug}`;
}
