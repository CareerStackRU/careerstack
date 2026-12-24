import type { CatalogItem } from "@/components/CatalogCard";
import {
  CartIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  GlobeIcon,
  NetworkIcon,
  TruckIcon,
} from "@/components/icons";

const iconClass = "h-7 w-7 sm:h-8 sm:w-8";

/**
 * Honest dataset framing for every project (founder rule): projects are
 * built from real company data drawn from public sources, never imply a
 * partnership with, or employment by, the companies behind the data.
 */
export const DATASET_NOTE =
  "This project is built from real company data drawn from public filings and published reports. You work with the same kinds of numbers the company's own teams publish, cleaned and structured for learning. Working a CareerStack project does not mean you worked for that company, and CareerStack is not affiliated with the companies whose public data is used.";

/** Supply Chain certifications from the founder's hub sketch. */
export const certifications: CatalogItem[] = [
  {
    title: "CareerStack Certificate in Supply Chain Foundations",
    slug: "supply-chain-fundamentals",
    description: [
      "Learn the core principles of supply chain management,",
      "from planning to delivery.",
    ],
    difficulty: 1,
    levelLabel: "Beginner",
    icon: <TruckIcon className={iconClass} />,
    overview:
      "The starting point for the Supply Chain track. The CareerStack Certificate in Supply Chain Foundations walks the full flow of a supply chain, planning, sourcing, inventory, logistics, and delivery, in short, ordered lessons with a check on what you've learned at each stage. Finish the roadmap and pass the final exam to earn the certificate for your portfolio and LinkedIn.",
    highlights: [
      "How supply chains are structured, from suppliers to end customers",
      "The core ideas behind planning and demand forecasting",
      "How sourcing and procurement decisions get made",
      "Inventory basics: stock levels, reorder points, and holding costs",
      "How logistics and delivery move products to the customer",
      "The metrics supply chain teams use to judge performance",
    ],
    roadmap: [
      {
        title: "What a Supply Chain Actually Is",
        kind: "Video",
        detail:
          "The flows of goods, money, and information, the tiers of suppliers, and the bullwhip effect.",
      },
      {
        title: "Demand Planning and Forecasting",
        kind: "Video",
        detail:
          "Forecast methods, forecast error, and why forecasts are always wrong and still necessary.",
      },
      {
        title: "Sourcing and Procurement",
        kind: "Video",
        detail:
          "Supplier selection, total cost of ownership, and the make or buy decision.",
      },
      {
        title: "Quiz 1",
        kind: "Quiz",
        detail:
          "10 questions on supply chain structure, forecasting, and sourcing. 15 minutes, timed.",
      },
      {
        title: "Production and Operations",
        kind: "Video",
        detail: "Capacity, bottlenecks, lean basics, and quality at the source.",
      },
      {
        title: "Inventory Management",
        kind: "Video",
        detail:
          "Why inventory exists, economic order quantity, safety stock, and inventory turns.",
      },
      {
        title: "Warehousing and Distribution",
        kind: "Video",
        detail: "What warehouses actually do, cross-docking, and network design basics.",
      },
      {
        title: "Quiz 2",
        kind: "Quiz",
        detail:
          "10 questions on production, inventory, and warehousing. 15 minutes, timed.",
      },
      {
        title: "Transportation and Logistics",
        kind: "Video",
        detail: "The modes, the cost versus speed trade-offs, and Incoterms basics.",
      },
      {
        title: "Supply Chain Data and KPIs",
        kind: "Video",
        detail: "The core metrics, what a useful dashboard shows, and good data habits.",
      },
      {
        title: "Risk, Resilience, and Sustainability",
        kind: "Video",
        detail:
          "Disruption types, resilience strategies, and how ethics failures become supply chain failures.",
      },
      {
        title: "Quiz 3",
        kind: "Quiz",
        detail:
          "10 questions on transportation, data, and risk. 15 minutes, timed.",
      },
      {
        title: "Final Exam",
        kind: "Final exam",
        detail:
          "30 questions covering the full roadmap, 60 minutes, timed. Pass it to earn the CareerStack Certificate in Supply Chain Foundations.",
      },
    ],
  },
  {
    title: "CareerStack Certificate in Inventory Planning and Control",
    slug: "inventory-management",
    description: [
      "Master inventory tracking, control methods,",
      "and optimization strategies.",
    ],
    difficulty: 3,
    levelLabel: "Intermediate",
    icon: <ClipboardCheckIcon className={iconClass} />,
    overview:
      "A focused certificate on the discipline behind the J&J vs. Pfizer inventory project: how inventory is tracked, controlled, and improved. It goes deeper than Foundations on the day-to-day decisions, how much to hold, when to reorder, and how to spot stock that is quietly costing money.",
    highlights: [
      "How inventory is tracked and counted in practice",
      "Control methods: reorder points, safety stock, and review cycles",
      "The real cost of holding inventory, and of running out",
      "Finding slow-moving and excess stock before it becomes waste",
      "Simple optimization strategies you can apply to a real dataset",
    ],
    roadmap: [
      {
        title: "Why Inventory Exists and What It Costs",
        kind: "Video",
        detail:
          "The functions inventory performs, and carrying, ordering, and stockout cost priced in depth.",
      },
      {
        title: "Demand Patterns and ABC Classification",
        kind: "Video",
        detail:
          "Ranking SKUs by annual dollar usage, and matching control effort to class and demand pattern.",
      },
      {
        title: "Forecasting for Inventory Decisions",
        kind: "Video",
        detail:
          "Forecast methods through the inventory lens: bias, scatter, and how forecast error becomes safety stock.",
      },
      {
        title: "Quiz 1",
        kind: "Quiz",
        detail:
          "10 questions on inventory costs, ABC classification, and forecasting for inventory. 15 minutes, timed.",
      },
      {
        title: "Reorder Points and Safety Stock in Depth",
        kind: "Video",
        detail:
          "Service levels, the z value, and buffering demand and lead time variability together.",
      },
      {
        title: "Lot Sizing: EOQ, EPQ, and Quantity Discounts",
        kind: "Video",
        detail:
          "EOQ as a baseline, EPQ for in-house production, and total cost at quantity discount price breaks.",
      },
      {
        title: "Periodic Review and Multi-Item Systems",
        kind: "Video",
        detail:
          "Continuous versus periodic review, order-up-to levels, joint replenishment, and pooled stock.",
      },
      {
        title: "Quiz 2",
        kind: "Quiz",
        detail:
          "10 questions on reorder points and safety stock, lot sizing, and review systems. 15 minutes, timed.",
      },
      {
        title: "Inventory Accuracy: Cycle Counting and Record Integrity",
        kind: "Video",
        detail:
          "Why the count on paper rarely matches the shelf, and the counting discipline that keeps records true.",
      },
      {
        title: "Slow, Excess, and Obsolete Inventory",
        kind: "Video",
        detail:
          "Finding stock that will never sell through, pricing the wait, and exiting while recovery value exists.",
      },
      {
        title: "Inventory KPIs and Continuous Improvement",
        kind: "Video",
        detail:
          "The inventory scoreboard read as a set: GMROI, targets by class, and the improvement loop.",
      },
      {
        title: "Quiz 3",
        kind: "Quiz",
        detail:
          "10 questions on cycle counting, slow and excess stock, and inventory KPIs. 15 minutes, timed.",
      },
      {
        title: "Final Exam",
        kind: "Final exam",
        detail:
          "30 questions covering the full roadmap, 60 minutes, timed. Pass it to earn the CareerStack Certificate in Inventory Planning and Control.",
      },
    ],
  },
  {
    title: "CareerStack Certificate in Logistics and Distribution Management",
    slug: "logistics-and-distribution",
    description: [
      "Understand logistics networks, transportation,",
      "and distribution strategies.",
    ],
    difficulty: 4,
    levelLabel: "Advanced",
    icon: <GlobeIcon className={iconClass} />,
    overview:
      "The most advanced certificate in the Supply Chain track. This certificate covers how products physically move, transportation modes, warehouse and distribution center roles, and the network design choices that trade cost against speed and service. Best taken after the Supply Chain Foundations certificate.",
    highlights: [
      "Transportation modes and when each one makes sense",
      "What warehouses and distribution centers actually do",
      "How delivery promises shape the network behind them",
      "Cost vs. service level: the central trade-off in distribution",
      "How network design decisions get evaluated",
    ],
    roadmap: [
      {
        title: "Distribution Network Design in Depth",
        kind: "Video",
        detail:
          "How facility count, location, and the square root law trade cost against service.",
      },
      {
        title: "Warehouse Operations in Depth",
        kind: "Video",
        detail:
          "How warehouses actually run: receiving, storage, picking, and cross-docking at working depth.",
      },
      {
        title: "Warehouse Technology and Automation",
        kind: "Video",
        detail:
          "WMS, scanning, and the automation tiers, from conveyors to goods-to-person systems.",
      },
      {
        title: "Quiz 1",
        kind: "Quiz",
        detail:
          "10 questions on network design, warehouse operations, and warehouse technology. 15 minutes, timed.",
      },
      {
        title: "Transportation Procurement and Carrier Management",
        kind: "Video",
        detail:
          "How freight gets bought: bids, contracts, and managing the carriers who move it.",
      },
      {
        title: "Freight Cost, Rates, and Accessorials",
        kind: "Video",
        detail:
          "How a freight bill is built: linehaul, fuel surcharges, and the accessorials that surprise budgets.",
      },
      {
        title: "Last-Mile and Delivery Models",
        kind: "Video",
        detail:
          "The last mile, where delivery promises meet their cost, and the models companies use to serve it.",
      },
      {
        title: "Quiz 2",
        kind: "Quiz",
        detail:
          "10 questions on transportation procurement, freight rates, and last-mile models. 15 minutes, timed.",
      },
      {
        title: "Cold Chain and Special Handling",
        kind: "Video",
        detail:
          "Temperature controlled freight: how the cold chain holds, where it breaks, and what a break costs.",
      },
      {
        title: "Reverse Logistics and Returns",
        kind: "Video",
        detail:
          "Returns flowing backward: grading, restocking, resale, and recovering value from what comes back.",
      },
      {
        title: "Logistics KPIs, Audits, and Improvement",
        kind: "Video",
        detail:
          "The logistics scoreboard, auditing an operation against it, and running the improvement loop.",
      },
      {
        title: "Quiz 3",
        kind: "Quiz",
        detail:
          "10 questions on cold chain, reverse logistics, and logistics KPIs. 15 minutes, timed.",
      },
      {
        title: "Final Exam",
        kind: "Final exam",
        detail:
          "30 questions covering the full roadmap, 60 minutes, timed. Pass it to earn the CareerStack Certificate in Logistics and Distribution Management.",
      },
    ],
  },
];

/**
 * Supply Chain projects, each one pairs a real tool with a big company's
 * real public data (founder format, Nov 30 + Dec 13, 2026): a demo video
 * works the dataset in the tool, students get the same dataset, copy the
 * demo, then complete a variation of their own. Difficulties are spread
 * 2 / 3 / 4 so the three projects read as clearly different.
 */
export const projects: CatalogItem[] = [
  {
    title: "Nike Supplier Network",
    slug: "nike-supplier-network",
    tool: "Tableau",
    description: [
      "Build Tableau visuals from Nike's real factory data,",
      "719 factories across 38 countries.",
    ],
    difficulty: 2,
    badge: "Real dataset",
    icon: <NetworkIcon className={iconClass} />,
    overview:
      "Nike doesn't own its factories, it runs one of the most watched supplier networks on earth, and it publishes the map. In this project you follow the demo video in Tableau, working Nike's real factory dataset: every contract factory, what it makes, where it sits, and how many people work there. You build the supplier map, measure where production concentrates, and finish with a dashboard and a sourcing-risk take a recruiter can actually read.",
    highlights: [
      "Follow the demo video: clean Nike's factory export and load it into Tableau",
      "Build an interactive map of 719 factories by country and product type",
      "Measure concentration, Vietnam alone holds 44.1% of Nike's footwear workers",
      "Rank the supplier groups Nike depends on most (Taekwang, Changshin, Pou Chen, Feng Tay)",
      "Your turn: pick a product line or region and write its sourcing-risk brief",
      "Publish the finished dashboard to your portfolio",
    ],
    kit: [
      "Student dataset, Nike supplier factories (CSV · 719 factories, 38 countries)",
      "Follow-along step sheet, every click in the demo, in order (PDF)",
      "\"Your turn\" variation brief, the sourcing-risk write-up (PDF)",
      "Portfolio checklist, what to publish, and where the resume bullet goes",
    ],
    toolsNeeded: [
      {
        name: "Tableau Desktop Public Edition",
        note: "Free, the demo is recorded in it, and your dashboard publishes to a free Tableau Public profile",
        href: "https://public.tableau.com/app/about",
      },
    ],
    resumeLine:
      "Built interactive Tableau dashboards analyzing Nike's published global supplier network, 719 factories across 38 countries, quantifying country concentration and supplier-group dependence",
    datasetNote:
      "The dataset is Nike's own published Manufacturing Map data (October 2026 export): factory names, locations, product types, supplier groups, and workforce figures for its Tier 1 contract factories, cleaned and structured for learning. " +
      DATASET_NOTE,
  },
  {
    title: "J&J vs. Pfizer: Inventory Efficiency",
    slug: "jnj-vs-pfizer-inventory-efficiency",
    tool: "Excel",
    description: [
      "Model real SEC filing data in Excel, inventory turns,",
      "days on hand, and the cash conversion cycle.",
    ],
    difficulty: 3,
    badge: "Real dataset",
    icon: <ClipboardListIcon className={iconClass} />,
    overview:
      "Two pharma giants, billions of dollars of inventory, one question: who runs it tighter? In this project you pull Johnson & Johnson's and Pfizer's real reported numbers from their SEC filings and build the Excel model an analyst would build, inventory turnover, days of inventory on hand, and the full cash conversion cycle, across ten years including the COVID demand shock. You finish with a one-page benchmark memo that takes a position and defends it with your model.",
    highlights: [
      "Follow the demo video: pull inventory, COGS, and revenue from SEC EDGAR filings",
      "Build a clean Excel model from raw filing data, no pre-made template answers",
      "Calculate inventory turns and days of inventory on hand for both companies",
      "Add receivables and payables to complete the cash conversion cycle",
      "Chart the ten-year trend and explain the COVID-era inventory spike",
      "Your turn: add a third pharma company and rerun the benchmark",
    ],
    kit: [
      "Starter workbook, both companies' filing data, structured and ready to model (Excel)",
      "Source sheet, every figure traced to its SEC filing, so you can check the raw numbers yourself",
      "Follow-along step sheet, every formula in the demo, in order (PDF)",
      "\"Your turn\" variation brief, add a third company and rerun the benchmark (PDF)",
      "Portfolio checklist, the one-page memo format your result ships in",
    ],
    toolsNeeded: [
      {
        name: "Microsoft Excel or Google Sheets",
        note: "Excel is free with most school Microsoft 365 accounts; Sheets is free with a Google account, the demo works in either",
      },
    ],
    resumeLine:
      "Modeled 10 years of Johnson & Johnson and Pfizer inventory data from SEC filings in Excel, benchmarking inventory turnover, days on hand, and cash conversion cycle",
    datasetNote:
      "The numbers are Johnson & Johnson's and Pfizer's own reported figures from their SEC 10-K and 10-Q filings, pulled from EDGAR's public data and structured into a workbook for learning. " +
      DATASET_NOTE,
  },
  {
    title: "Walmart Demand Patterns",
    slug: "walmart-demand-patterns",
    tool: "SQL",
    description: [
      "Query 420,000+ rows of real Walmart sales data,",
      "holidays, markdowns, and department demand.",
    ],
    difficulty: 4,
    badge: "Real dataset",
    icon: <CartIcon className={iconClass} />,
    overview:
      "SQL is the language supply chain data actually lives in, and this is a dataset worth querying. Walmart released real weekly sales for 45 stores and their departments, along with the holidays, markdown events, fuel prices, and local conditions around them. You download the dataset from Kaggle yourself, free under your own account, and build your own queryable database with the schema and loader in your kit. Then you join the tables and answer the questions a demand planner asks: how much do holidays really lift sales, what do markdowns do to a department, and which stores behave nothing alike? The most technical project in the track, and the strongest line on the page when it's done.",
    highlights: [
      "Follow the demo video: build your database from your Kaggle download and write your first joins",
      "Query weekly sales by store, department, and week across 420,000+ rows",
      "Measure the holiday effect, Super Bowl, Thanksgiving, Christmas weeks vs. normal weeks",
      "Test what promotional markdowns actually do to department sales",
      "Rank stores and departments, and find the ones that break the pattern",
      "Your turn: pick one store and build its demand profile from your own queries",
    ],
    kit: [
      "Download guide, get the dataset from Kaggle under your own free account",
      "Database schema and loader, build your own queryable SQLite database (420,000+ rows)",
      "Starter queries, the demo's first joins, saved as a .sql file",
      "Follow-along step sheet, every query in the demo, in order (PDF)",
      "\"Your turn\" variation brief, build one store's demand profile (PDF)",
      "Portfolio checklist, the queries and charts your result ships with",
    ],
    toolsNeeded: [
      {
        name: "DB Browser for SQLite",
        note: "Free and open source, the demo is recorded in it; runs on Windows, Mac, and Linux",
        href: "https://sqlitebrowser.org/dl/",
      },
      {
        name: "Kaggle account",
        note: "Free; the dataset is downloaded from Kaggle under your own account and the competition terms you accept there",
      },
    ],
    resumeLine:
      "Analyzed 420,000+ rows of Walmart store sales data in SQL, quantifying holiday and markdown effects on department-level demand across 45 stores",
    datasetNote:
      "The dataset is Walmart's historical store sales data (2010 to 2012, 45 stores, store and department identifiers anonymized), released by Walmart for its recruiting forecasting competition on Kaggle. You download it from Kaggle yourself, under your own free account and your own acceptance of the competition terms. CareerStack provides the database schema, the loader, and the query set, and never hosts or redistributes the dataset. " +
      DATASET_NOTE,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getCertification(slug: string) {
  return certifications.find((c) => c.slug === slug);
}

export function projectHref(item: CatalogItem) {
  return `/supply-chain/projects/${item.slug}`;
}

export function certificationHref(item: CatalogItem) {
  return `/supply-chain/certifications/${item.slug}`;
}
