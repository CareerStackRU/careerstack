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
 * built from real company data drawn from public sources — never imply a
 * partnership with, or employment by, the companies behind the data.
 */
export const DATASET_NOTE =
  "This project is built from real company data drawn from public filings and published reports. You work with the same kinds of numbers the company's own teams publish — cleaned and structured for learning. Working a CareerStack project does not mean you worked for that company, and CareerStack is not affiliated with the companies whose public data is used.";

/** Supply Chain certifications from the founder's hub sketch. */
export const certifications: CatalogItem[] = [
  {
    title: "Supply Chain Fundamentals",
    slug: "supply-chain-fundamentals",
    description: [
      "Learn the core principles of supply chain management,",
      "from planning to delivery.",
    ],
    difficulty: 1,
    levelLabel: "Beginner",
    icon: <TruckIcon className={iconClass} />,
    overview:
      "The starting point for the Supply Chain track. Supply Chain Fundamentals walks the full flow of a supply chain — planning, sourcing, inventory, logistics, and delivery — in short, ordered lessons with a check on what you've learned at each stage. Finish the roadmap and pass the final test to earn the certificate for your portfolio and LinkedIn.",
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
        title: "What Is a Supply Chain?",
        kind: "Video",
        detail:
          "The end-to-end flow of goods, information, and money — and the roles that keep it moving.",
      },
      {
        title: "Planning & Demand Forecasting",
        kind: "Video",
        detail:
          "Why planning comes first, and how companies form a first estimate of future demand.",
      },
      {
        title: "Quiz 1",
        kind: "Quiz",
        detail: "10 questions on supply chain structure and planning.",
      },
      {
        title: "Sourcing & Procurement",
        kind: "Video",
        detail:
          "How companies choose suppliers, negotiate, and manage what they buy.",
      },
      {
        title: "Inventory Fundamentals",
        kind: "Video",
        detail:
          "Stock levels, reorder points, safety stock, and what it costs to hold inventory.",
      },
      {
        title: "Quiz 2",
        kind: "Quiz",
        detail: "10 questions on sourcing and inventory.",
      },
      {
        title: "Logistics & Delivery",
        kind: "Video",
        detail:
          "Transportation, warehousing, and getting the product to the customer on time.",
      },
      {
        title: "Supply Chain Metrics",
        kind: "Video",
        detail:
          "The numbers that show whether a supply chain is healthy — cost, speed, and service level.",
      },
      {
        title: "Final Test",
        kind: "Final test",
        detail:
          "25 questions covering the full roadmap, 60 minutes. Pass it to earn the Supply Chain Fundamentals certificate.",
      },
    ],
  },
  {
    title: "Inventory Management",
    slug: "inventory-management",
    description: [
      "Master inventory tracking, control methods,",
      "and optimization strategies.",
    ],
    difficulty: 3,
    levelLabel: "Intermediate",
    icon: <ClipboardCheckIcon className={iconClass} />,
    overview:
      "A focused certification on the discipline behind the Inventory Optimization project: how inventory is tracked, controlled, and improved. Shorter than Fundamentals, it goes deeper on the day-to-day decisions — how much to hold, when to reorder, and how to spot stock that is quietly costing money.",
    highlights: [
      "How inventory is tracked and counted in practice",
      "Control methods: reorder points, safety stock, and review cycles",
      "The real cost of holding inventory — and of running out",
      "Finding slow-moving and excess stock before it becomes waste",
      "Simple optimization strategies you can apply to a real dataset",
    ],
    roadmap: [
      {
        title: "Tracking & Counting Inventory",
        kind: "Video",
        detail: "SKUs, stock records, and why the count on paper rarely matches the shelf.",
      },
      {
        title: "Inventory Control Methods",
        kind: "Video",
        detail: "Reorder points, safety stock, and review cycles explained with worked numbers.",
      },
      {
        title: "Quiz 1",
        kind: "Quiz",
        detail: "10 questions on tracking and control methods.",
      },
      {
        title: "The Cost of Holding Stock",
        kind: "Video",
        detail: "Holding costs, stockouts, and the trade-off every inventory decision balances.",
      },
      {
        title: "Optimization Strategies",
        kind: "Video",
        detail: "Practical ways to cut excess stock and improve availability at the same time.",
      },
      {
        title: "Final Test",
        kind: "Final test",
        detail:
          "25 questions covering the full roadmap, 60 minutes. Pass it to earn the Inventory Management certificate.",
      },
    ],
  },
  {
    title: "Logistics & Distribution",
    slug: "logistics-and-distribution",
    description: [
      "Understand logistics networks, transportation,",
      "and distribution strategies.",
    ],
    difficulty: 4,
    levelLabel: "Advanced",
    icon: <GlobeIcon className={iconClass} />,
    overview:
      "The most advanced certification in the Supply Chain track. Logistics & Distribution covers how products physically move — transportation modes, warehouse and distribution center roles, and the network design choices that trade cost against speed and service. Best taken after Supply Chain Fundamentals.",
    highlights: [
      "Transportation modes and when each one makes sense",
      "What warehouses and distribution centers actually do",
      "How delivery promises shape the network behind them",
      "Cost vs. service level: the central trade-off in distribution",
      "How network design decisions get evaluated",
    ],
    roadmap: [
      {
        title: "Transportation Modes",
        kind: "Video",
        detail: "Truck, rail, air, and ocean — cost, speed, and capacity trade-offs.",
      },
      {
        title: "Warehouses & Distribution Centers",
        kind: "Video",
        detail: "Storage, cross-docking, and the role each facility plays in the network.",
      },
      {
        title: "Quiz 1",
        kind: "Quiz",
        detail: "10 questions on transportation and facilities.",
      },
      {
        title: "Distribution Strategy",
        kind: "Video",
        detail: "How companies decide where stock sits and how orders get fulfilled.",
      },
      {
        title: "Network Design Trade-offs",
        kind: "Video",
        detail: "Evaluating a network on total cost and service level, not just distance.",
      },
      {
        title: "Final Test",
        kind: "Final test",
        detail:
          "25 questions covering the full roadmap, 60 minutes. Pass it to earn the Logistics & Distribution certificate.",
      },
    ],
  },
];

/** Supply Chain projects from the founder's hub sketch — all use real datasets. */
export const projects: CatalogItem[] = [
  {
    title: "Inventory Optimization",
    slug: "inventory-optimization",
    description: [
      "Analyze inventory data to reduce holding costs",
      "and improve efficiency.",
    ],
    difficulty: 3,
    badge: "Real dataset",
    icon: <ClipboardListIcon className={iconClass} />,
    overview:
      "Too much stock ties up cash; too little loses sales. In this project you take a real inventory dataset and do the analysis an inventory planner would do: find where holding costs are hiding, decide what healthy stock levels look like, and back your recommendations with the numbers. You finish with a portfolio-ready summary of your findings and the policy changes you'd make.",
    highlights: [
      "Clean and explore a real inventory dataset in a spreadsheet",
      "Calculate holding costs and identify where they concentrate",
      "Flag slow-moving and excess stock using turnover analysis",
      "Set reorder points and safety stock for key items",
      "Write up recommendations a manager could act on",
      "Package the finished analysis for your portfolio",
    ],
    datasetNote: DATASET_NOTE,
  },
  {
    title: "Procurement Spend Analysis",
    slug: "procurement-spend-analysis",
    description: [
      "Evaluate procurement spending patterns and",
      "identify cost-saving opportunities.",
    ],
    difficulty: 2,
    badge: "Real dataset",
    icon: <CartIcon className={iconClass} />,
    overview:
      "Every company buys thousands of things from hundreds of suppliers — and few students ever see what that spending actually looks like. In this project you work through real procurement spend data, organize it the way a sourcing analyst would, and surface the savings opportunities hiding in it. A strong first project if you're newer to data work.",
    highlights: [
      "Organize raw spend data by category, supplier, and time period",
      "Find the suppliers and categories where spend concentrates",
      "Spot patterns like duplicate suppliers and off-contract buying",
      "Estimate realistic cost-saving opportunities from the data",
      "Present your findings in a clear, portfolio-ready summary",
    ],
    datasetNote: DATASET_NOTE,
  },
  {
    title: "Logistics Network Design",
    slug: "logistics-network-design",
    description: [
      "Design an efficient logistics network to minimize",
      "transportation costs and improve service levels.",
    ],
    difficulty: 5,
    badge: "Real dataset",
    icon: <NetworkIcon className={iconClass} />,
    overview:
      "Where should a company put its warehouses? The answer moves millions of dollars. In this project you use real location, demand, and transportation data to design a distribution network, compare design options side by side, and defend your recommendation on both cost and service level. The most advanced project in the track — and the most impressive in a portfolio.",
    highlights: [
      "Map demand and facility locations from a real dataset",
      "Build and compare multiple network design options",
      "Estimate transportation cost for each design",
      "Weigh cost against delivery speed and service level",
      "Recommend a design and defend the trade-offs you chose",
      "Package the finished design study for your portfolio",
    ],
    datasetNote: DATASET_NOTE,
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
