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
 * FOLLOW-UP SLOT (8 more certifications): each major currently lists one
 * Foundations certificate. The planned level 2 and level 3 certificates
 * (2 per major, 8 total) append to the END of that major's
 * `certifications` array below, nothing else changes: the hub cards,
 * the detail routes, and generateStaticParams all map over the array,
 * so appended certificates get cards and pages automatically.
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
  // Level 2 and level 3 Finance certificates append here (see header note).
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
  // Level 2 and level 3 Accounting certificates append here (see header note).
];

const accountingProjects: CatalogItem[] = [
  {
    title: "Apple Three-Statement Tie-Out",
    slug: "apple-three-statement-tie-out",
    tool: "Excel",
    description: [
      "Build a linked three-statement workbook for Apple in Excel,",
      "every check figure tying to the filed totals.",
    ],
    difficulty: 2,
    badge: "Real dataset",
    icon: <ClipboardCheckIcon className={iconClass} />,
    overview:
      "Accountants get hired to make numbers tie. In this project you build a linked three-statement workbook for Apple Inc. from its SEC EDGAR XBRL company facts and Form 10-K filings: five fiscal years of income statement, balance sheet, and cash flow statement that link to each other, where the balance sheet balances every year and the cash flow statement ties to the actual change in cash. A check page proves it, every check figure shows zero. You finish with the workbook plus a one-page memo naming the two ratio moves that matter most.",
    highlights: [
      "Follow the demo video: pull Apple's XBRL company facts from EDGAR",
      "Build five years of linked statements with formulas throughout, no pasted values",
      "Prove the tie-out: balance sheet balances, cash flow ties to the change in cash",
      "Build the ratio page: gross margin, current ratio, return on assets, debt to equity, days sales outstanding",
      "Your turn: write the memo naming the two ratio moves that matter most, and why",
    ],
    kit: [
      "Starter data pack, Apple's XBRL company facts from EDGAR, cleaned and ready to build from (Excel)",
      "Filing map, which Form 10-K each year came from, so you can agree totals to the source (PDF)",
      "Follow-along step sheet, every link and formula in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the memo format and what it has to name (PDF)",
      "Portfolio checklist, the workbook and memo your result ships as",
    ],
    toolsNeeded: [
      {
        name: "Microsoft Excel or Google Sheets",
        note: "Excel is free with most school Microsoft 365 accounts; Sheets is free with a Google account, the demo works in either",
      },
    ],
    resumeLine:
      "Built a linked three-statement Excel model for Apple Inc. from SEC EDGAR XBRL company facts and Form 10-K filings, tying the balance sheet and cash flow statement to filed totals and analyzing five years of margin, liquidity, and leverage ratios",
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
    tool: "Excel",
    description: [
      "Rebuild Microsoft's effective tax rate bridge in Excel,",
      "from the SEC's statement and notes data, checked to the 10-K.",
    ],
    difficulty: 4,
    badge: "Real dataset",
    icon: <CalculatorIcon className={iconClass} />,
    overview:
      "The most technical project in the Accounting track. Microsoft's income tax footnote explains why its tax rate is not the statutory rate, and in this project you rebuild that story for five years: income tax expense, current vs. deferred taxes, and the effective tax rate reconciliation that bridges from the US federal statutory rate to Microsoft's actual rate, item by item, from the SEC's Financial Statement and Notes Data Sets, cross-checked against the actual Form 10-K footnote. You finish with the workbook plus a memo explaining the three biggest reasons the effective rate is not the statutory rate, and why tax expense is not cash taxes paid.",
    highlights: [
      "Follow the demo video: work with a pre-extracted slice of the SEC notes data for one company",
      "Pull five years of tax expense, current vs. deferred, and deferred tax balances",
      "Recreate the effective tax rate bridge, statutory rate to actual rate, item by item",
      "Cross-check every figure against Microsoft's actual Form 10-K tax footnote",
      "Your turn: write the memo on the three biggest reconciling items and the cash taxes gap",
    ],
    kit: [
      "Starter data pack, the Microsoft slice of the SEC Financial Statement and Notes Data Sets, pre-extracted (Excel)",
      "Footnote guide, where each figure lives in Microsoft's Form 10-K income tax footnote (PDF)",
      "Follow-along step sheet, every step in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the memo format and what it has to explain (PDF)",
      "Portfolio checklist, the workbook and bridge chart your result ships with",
    ],
    toolsNeeded: [
      {
        name: "Microsoft Excel or Google Sheets",
        note: "Excel is free with most school Microsoft 365 accounts; Sheets is free with a Google account, the demo works in either",
      },
    ],
    resumeLine:
      "Analyzed Microsoft's income tax footnote using the SEC Financial Statement and Notes Data Sets, rebuilding the effective tax rate reconciliation from the statutory rate and explaining deferred taxes and the gap between tax expense and cash taxes paid in Excel",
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
  // Level 2 and level 3 Marketing certificates append here (see header note).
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
  // Level 2 and level 3 Management certificates append here (see header note).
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
      "The data is Walmart Inc.'s own Human Capital Management disclosures in its Form 10-K filings on SEC EDGAR (fiscal 2019 through the latest filing). SEC filings are public disclosure documents, free for student project and portfolio use; the figures are rounded by Walmart and the wording shifts slightly year to year, and the project teaches students to note that. " +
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
