/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-supply-chain-l2/ (Dec 24, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in inventory-management-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "Why Inventory Exists and What It Costs",
    "youtubeId": null,
    "coreConcepts": [
      "Inventory performs five functions: decoupling (letting steps that run at different speeds work independently), cycle stock (the working quantity between replenishments, created by batch ordering and batch production), safety stock (the buffer against variability), pipeline stock (everything you have paid for that is still moving: on a truck, on a ship; you own it, but you cannot sell it yet), and anticipation stock (built ahead of a season, promotion, or shutdown).",
      "Stock is never free and never pointless by default. Every pile of inventory is performing one of those functions, or it is waste left over from a function that ended. The planner's first question about any stock is which function it serves now.",
      "Carrying cost (holding cost) has more lines than rent: cost of capital tied up in the stock, storage space, handling, insurance, taxes, shrinkage, and obsolescence. It is quoted as a carrying rate, a percentage of inventory value per year; 20 to 30 percent is the common teaching range.",
      "Ordering cost is the fixed cost of placing and receiving one order: paperwork, approval, receiving, inspection, and any per shipment charges. It does not depend on order size, so it falls per unit as orders get bigger, which is the pressure toward large orders.",
      "Stockout cost is what an empty shelf costs: lost margin on the missed sale, expediting and premium freight to recover, production downtime when the missing item is a component, and customers who do not come back. It is the hardest of the three to measure, so many companies manage it indirectly through a service level target instead of a dollar figure (Video 4).",
      "The three costs trade against each other. Cutting stock raises stockout exposure; ordering in bulk cuts ordering cost and raises carrying cost. An inventory policy is a chosen balance of the three, and it should be chosen with all three priced, not by minimizing whichever one is loudest this quarter.",
      "Total relevant cost for a policy: annual carrying cost on average inventory, plus annual ordering cost, plus expected annual stockout cost. (Extra reading beyond the video: purchase cost joins the comparison only when the price itself changes with the policy, which is exactly the quantity discount case in Video 5. The video prices exactly these three lines and never adds purchase cost.)"
    ],
    "keyTerms": [
      {
        "term": "Carrying cost",
        "definition": "the full annual cost of holding inventory, capital, space, handling, insurance, shrinkage, and obsolescence."
      },
      {
        "term": "Carrying rate",
        "definition": "carrying cost expressed as a percentage of inventory value per year."
      },
      {
        "term": "Ordering cost",
        "definition": "the fixed cost of placing and receiving one order, independent of its size."
      },
      {
        "term": "Stockout cost",
        "definition": "the cost of demand arriving when no stock is available, lost margin, recovery cost, and lost goodwill."
      },
      {
        "term": "Decoupling stock",
        "definition": "inventory that lets two steps run at their own speeds instead of in lockstep."
      },
      {
        "term": "Cycle stock",
        "definition": "the working pile between replenishments, created by batch ordering; it rises when a delivery lands and drains until the next one."
      },
      {
        "term": "Safety stock",
        "definition": "the buffer held against variability, so a bad week of demand or a late truck does not become an empty shelf."
      },
      {
        "term": "Pipeline stock",
        "definition": "everything you have paid for that is still moving, on a truck or on a ship; you own it, but you cannot sell it yet."
      },
      {
        "term": "Anticipation stock",
        "definition": "inventory built ahead of a predictable demand peak or supply shutdown."
      },
      {
        "term": "Total relevant cost",
        "definition": "carrying plus ordering plus stockout cost for a policy, the basis for comparing policies."
      }
    ],
    "anchorExample": "One item: unit cost 25 dollars, average inventory 1,000 units, so 25,000 dollars of stock on average. Carrying rate 24 percent, so carrying cost is 24 percent of 25,000, which is 6,000 dollars a year (equivalently, 6 dollars per unit per year on 1,000 units). The item is ordered 4 times a year at an ordering cost of 75 dollars per order: 300 dollars a year. Stockouts are expected 6 times a year at an estimated 400 dollars each in lost margin and expediting: 2,400 dollars a year. Total relevant cost: 6,000 plus 300 plus 2,400, which is 8,700 dollars a year. Notice the shape: carrying dominates here, so this policy's argument is about stock levels, but six more stockout events would make the stockout line the second largest cost on the page. Which line dominates decides which lever matters.",
    "walkAway": [
      "Name the function every pile of stock is performing; stock serving no current function is waste.",
      "Price all three costs before changing a policy; the easiest line to cut is usually the one that raises the other two.",
      "Stockout cost is real even when it is hard to measure; the service level in Video 4 is how companies put a working number on it."
    ]
  },
  {
    "video": 2,
    "title": "Demand Patterns and ABC Classification",
    "youtubeId": null,
    "coreConcepts": [
      "ABC classification ranks SKUs by annual dollar usage: annual unit demand multiplied by unit cost. Money, not movement, sets the rank, because money is what is sitting on the shelf.",
      "The typical shape follows the Pareto pattern: A items are roughly 10 to 20 percent of SKUs carrying roughly 70 to 80 percent of the value; B items are roughly 30 percent of SKUs carrying 15 to 25 percent; C items are the remaining half or more of SKUs carrying 5 to 10 percent. The exact cutoffs are a policy choice; the shape is the point.",
      "Control follows class. A items get frequent review, careful forecasts, tight records, and deliberate service targets. C items get simple, cheap rules: two bin systems. (Extra reading beyond the video: generous reorder points and infrequent review for C items; the video keeps C treatment to simple rules and the two bin system and never mentions reorder points or review frequency.) B items sit between. Equal treatment of all SKUs is not fairness; it is a budget spent in the wrong places.",
      "Class is only half the picture. Demand pattern decides the method: stable demand suits averages and standard formulas; trend and seasonal demand need adjusted forecasts; lumpy or intermittent demand (zero in many periods, then a burst) breaks standard methods and needs its own treatment, especially for spare parts.",
      "The XYZ overlay refines the grid: X items have steady demand, Y items variable, Z items erratic. An A-X item and an A-Z item are both valuable, but the first can run on tight formulas while the second needs judgment and buffer thinking. Nine cells, nine treatments.",
      "Classification expires. Demand shifts, prices change, products launch and die. Reclassify on a cycle, annually at least, or the control system is steering by last year's map.",
      "Unit volume alone misleads: a SKU moving 10,000 units at 0.80 dollars (8,000 dollars a year) can tie up less cash than one moving 100 units at 900 dollars (90,000 dollars a year), and it is the cash and the stockout consequence that control should follow."
    ],
    "keyTerms": [
      {
        "term": "Annual dollar usage",
        "definition": "annual unit demand times unit cost; the ranking measure for ABC."
      },
      {
        "term": "ABC classification",
        "definition": "grouping SKUs into A, B, and C classes by annual dollar usage."
      },
      {
        "term": "Pareto pattern",
        "definition": "the pattern where a small share of items accounts for most of the value."
      },
      {
        "term": "Intermittent demand",
        "definition": "demand that is zero in many periods and arrives in irregular bursts."
      },
      {
        "term": "XYZ analysis",
        "definition": "classifying SKUs by demand variability, X steady, Y variable, Z erratic."
      },
      {
        "term": "Two bin system",
        "definition": "a simple C item control where emptying the first bin triggers the reorder."
      }
    ],
    "anchorExample": "Ten SKUs, ranked by annual dollar usage: 60,000; 32,000; 16,000; 9,000; 6,300; 4,500; 3,000; 2,000; 600; and 200 dollars, for a total of 133,600 dollars a year. The top two SKUs total 92,000 dollars, which is 68.9 percent of all value from 20 percent of the SKUs: those are the A items. The next three total 31,300 dollars, 23.4 percent: B items, 30 percent of the SKUs. The last five total 10,300 dollars, 7.7 percent of value from 50 percent of the SKUs: C items. Half the warehouse's part numbers carry less than a twelfth of the money. Counting, forecasting, and review effort should be spent in that order: A first, B second, C last and lightly.",
    "walkAway": [
      "Rank by annual dollar usage, never by unit volume alone.",
      "Control effort is a budget; ABC is how you decide where it gets spent.",
      "Class plus pattern (ABC with XYZ) sets the treatment, and the classification itself expires."
    ]
  },
  {
    "video": 3,
    "title": "Forecasting for Inventory Decisions",
    "youtubeId": null,
    "coreConcepts": [
      "Inventory consumes forecasts. Order quantities, safety stock, and warehouse capacity are all set from the forecast, so a forecast error does not stay in the planning meeting; it arrives at the dock as too much stock or an empty shelf.",
      "The methods from Foundations Video 2 (moving average, weighted moving average, exponential smoothing, trend and seasonal adjustments) are read here for what they do to stock: smooth methods lag turning points, responsive methods chase noise, and either failure shows up as inventory. (Extra reading beyond the video: the naive method is also a Foundations method, but this video never names it; the video names only the four methods above.)",
      "Error has two separate components. Bias is the average error with its sign: a consistent direction, forecasts always high or always low. If your forecasts run 12 percent high for six straight months, that is not bad luck. That is a tilted process: an optimistic sales team, a method mismatched to a trend, an incentive quietly pushing numbers up. Scatter is the average size of the miss regardless of direction, measured by MAD (mean absolute deviation) or MAPE (mean absolute percentage error). They have different fixes: bias is fixed in the process and the incentives; scatter is buffered with safety stock.",
      "MAD converts into the demand standard deviation safety stock needs: sigma is approximately 1.25 times MAD. This is the bridge between the forecast meeting and the reorder point in Video 4.",
      "Aggregation helps: a forecast for a product family or a whole region is more accurate in percentage terms than a forecast for one SKU at one store, because random swings cancel. Make stock decisions at the level where the forecast is trustworthy, and allocate downward.",
      "History can lie. Sales recorded during a stockout understate true demand, because the shelf capped what could be sold; this is censored demand, and forecasting from it plans the next stockout. Promotions and one time events also pollute history unless they are flagged, because the methods will treat the event as normal demand.",
      "Forecast over the lead time is the number inventory actually uses. A monthly forecast error figure has to be scaled to the exposure window (lead time, or review period plus lead time in Video 6) before it can size a buffer."
    ],
    "keyTerms": [
      {
        "term": "Forecast bias",
        "definition": "the average signed error; a consistent tendency to forecast high or low."
      },
      {
        "term": "MAD",
        "definition": "mean absolute deviation, the average absolute forecast error in units."
      },
      {
        "term": "MAPE",
        "definition": "mean absolute percentage error, the average absolute error as a percentage of actual demand."
      },
      {
        "term": "Tracking signal",
        "definition": "cumulative signed error divided by MAD, a standard alarm for bias."
      },
      {
        "term": "Censored demand",
        "definition": "true demand hidden because stockouts capped recorded sales."
      },
      {
        "term": "Lead time forecast (extra reading: this term is the notes' name for the concept; the video teaches the concept without using this term)",
        "definition": "the forecast of demand over the replenishment exposure window."
      }
    ],
    "anchorExample": "Exponential smoothing with alpha 0.3. January demand is 480 and the starting forecast is 480, so the February forecast is 480. February actual is 520, an error of 40, so the March forecast becomes 480 plus 0.3 times 40, which is 492. March actual is 500, an error of 8, so the April forecast becomes 492 plus 0.3 times 8, which is 494.4. April actual is 560, an error of 65.6, so the May forecast becomes 494.4 plus 0.3 times 65.6, about 514. Error over February to April: MAD is (40 plus 8 plus 65.6) divided by 3, about 37.9 units. MAPE is about 7.0 percent. All three errors are positive, demand beat the forecast every month, so there is also a small upward bias to investigate. For the inventory file: sigma is approximately 1.25 times 37.9, about 47 units per month, ready to feed the safety stock calculation in Video 4.",
    "walkAway": [
      "Bias is a process problem; scatter is a stock problem. Measure them separately or fix neither.",
      "Forecast error is an input to safety stock, not just a report card on the planner.",
      "Sales history is not demand history when the shelf was empty."
    ]
  },
  {
    "video": 4,
    "title": "Reorder Points and Safety Stock in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "The reorder point has two parts: expected demand during lead time, plus safety stock. Foundations Video 5 built that frame. This video prices the safety stock term properly, because it is where the money and the stockouts both live.",
      "Demand varies and lead time varies, and they are separate problems. Demand variability means each day's demand swings around its average (sigma d). Lead time variability means the replenishment itself arrives early or late (sigma L). A buffer sized for only one of them is undersized by design.",
      "Demand variability only: the standard deviation of demand during lead time is sigma d times the square root of lead time. Safety stock is z times that. Variability grows with the square root of time, not in a straight line, which is why long lead times are so expensive in stock.",
      "Lead time variability only: the standard deviation of demand during lead time is average daily demand times sigma L. Both together: sigma during lead time equals the square root of (lead time times sigma d squared, plus average daily demand squared times sigma L squared). The anchor example shows lead time variability dominating, which is common and commonly missed.",
      "The service level is the promise the buffer keeps. Cycle service level is the probability of no stockout during one replenishment cycle. The z value (safety factor) converts the promise into units: 90 percent takes z of 1.28, 95 percent takes 1.65, 97.5 percent takes 1.96, 99 percent takes 2.33.",
      "Safety stock grows faster than the service level: moving from 95 to 99 percent raises z from 1.65 to 2.33, about 41 percent more safety stock, for four points of protection. The last points of service are the most expensive stock a company owns, which is why service levels are set by item, weighing stockout cost and class, never as one blanket number.",
      "Cycle service level is not fill rate. Fill rate is the share of demand units filled from stock. A cycle can contain a stockout and still fill 98 percent of its units. Before accepting or setting a service target, establish which measure it names; the two need different buffers.",
      "Lead time reduction is an inventory strategy: because variability scales with the square root of lead time, cutting lead time from 12 days to 6 cuts the demand variability part of safety stock by about 29 percent, permanently, with no service loss."
    ],
    "keyTerms": [
      {
        "term": "Cycle service level",
        "definition": "the probability of no stockout in a replenishment cycle."
      },
      {
        "term": "Fill rate",
        "definition": "the percentage of demand units satisfied immediately from stock."
      },
      {
        "term": "Safety factor (z)",
        "definition": "the number of standard deviations of buffer implied by a chosen service level."
      },
      {
        "term": "Demand during lead time",
        "definition": "expected demand over the replenishment wait, the center of the reorder point."
      },
      {
        "term": "Lead time variability",
        "definition": "the standard deviation of replenishment lead time, sigma L."
      },
      {
        "term": "Safety stock",
        "definition": "the buffer quantity, z times the standard deviation of demand during lead time."
      }
    ],
    "anchorExample": "Average daily demand 40 units with sigma d of 8 units. Average lead time 6 days with sigma L of 1.5 days. Target cycle service level 95 percent, so z is 1.65. Expected demand during lead time: 40 times 6, which is 240 units. Combined variability: the square root of (6 times 64, plus 1,600 times 2.25), which is the square root of (384 plus 3,600), the square root of 3,984, about 63.1 units. Safety stock: 1.65 times 63.1, about 104 units. Reorder point: 240 plus 104, which is 344 units. Now the comparison that makes the video: buffer demand variability alone and you get 1.65 times 8 times the square root of 6, about 32 units, less than a third of the buffer the real exposure needs. The lead time term contributed 3,600 of the 3,984 under the root. This supplier's lateness, not the customers, is what the buffer is mostly paying for.",
    "walkAway": [
      "Buffer both variabilities; the one you ignore is the one that stocks you out.",
      "A service level is a purchase: the z value turns it into units and dollars, and the last points cost the most.",
      "Cutting lead time cuts safety stock by a square root, permanently; negotiate lead time like money."
    ]
  },
  {
    "video": 5,
    "title": "Lot Sizing: EOQ, EPQ, and Quantity Discounts",
    "youtubeId": null,
    "coreConcepts": [
      "EOQ from Foundations Video 5 is the baseline: the order quantity where annual ordering cost and annual holding cost meet, square root of (2 times annual demand times ordering cost, divided by holding cost per unit per year). Its assumptions are the lesson: constant demand, constant lead time, no quantity discounts, and the whole order arriving at once.",
      "EPQ, the economic production quantity, covers the make it yourself case: the item is produced on equipment the company owns and is consumed while production continues, so inventory builds gradually at the rate (p minus d), production rate minus usage rate, instead of arriving in one lump. Peak inventory is Q times (1 minus d over p), and average inventory is half of that.",
      "The EPQ formula: square root of (2DS over H), multiplied by the square root of (p over (p minus d)). The second factor is always greater than 1, so EPQ runs are larger than EOQ for the same item: because stock accumulates slowly, a bigger run still holds less average inventory than an instant delivery of the same size. If p is less than or equal to d, production can never get ahead and the model does not apply; the line must run continuously.",
      "Quantity discounts change two lines at once: the purchase price falls, and holding cost usually falls too because holding is charged as a percentage of unit value. The comparison that decides is total annual cost at each price: purchase cost, plus ordering cost, plus holding cost.",
      "The evaluation procedure: compute the EOQ at each price. If it falls inside that price's quantity range, it is a candidate. If it falls below the range, the candidate for that price is the smallest quantity that earns the price, the price break quantity. Compare total annual cost across the candidates and pick the lowest.",
      "The discount trap: the biggest break can still lose when the required quantity inflates holding cost and obsolescence risk (Video 8) past the price saving. Unit price is one line of the comparison, the same lesson total cost of ownership taught in Foundations Video 3.",
      "EOQ family models assume steady demand. For lumpy or time varying demand (Video 2), planners use other lot sizing rules: lot for lot (order exactly the period's need), fixed order quantity, or period order quantity (order a set number of periods of demand at a time). Matching the rule to the pattern matters more than refining the formula."
    ],
    "keyTerms": [
      {
        "term": "EPQ",
        "definition": "economic production quantity, the lot size minimizing setup plus holding cost for an in house produced item."
      },
      {
        "term": "Production rate (p)",
        "definition": "the rate at which the producing process makes the item, in units per period."
      },
      {
        "term": "Usage rate (d)",
        "definition": "the rate at which the item is consumed during production."
      },
      {
        "term": "Price break",
        "definition": "the minimum quantity that earns a lower unit price."
      },
      {
        "term": "Feasible quantity",
        "definition": "an order quantity that actually qualifies for the price used in its calculation."
      },
      {
        "term": "Lot for lot",
        "definition": "ordering exactly the requirement of each period, holding no cycle stock by design."
      }
    ],
    "anchorExample": "Annual demand 10,000 units, ordering cost 60 dollars per order, carrying rate 25 percent of unit price. Price schedule: under 1,000 units, 20.00 dollars; 1,000 to 2,499, 19.00 dollars; 2,500 and up, 18.20 dollars. At 20.00 dollars, holding cost is 5.00 per unit per year and EOQ is the square root of 240,000, about 490 units, which is inside its range, so it is a candidate: total annual cost is about 200,000 purchase, plus about 1,225 ordering, plus 1,225 holding, about 202,450 dollars. At 19.00 dollars, holding is 4.75 and EOQ is about 503 units, below the 1,000 minimum, so the candidate is the break quantity 1,000: 190,000 purchase, plus 600 ordering, plus 2,375 holding, which is 192,975 dollars. At 18.20 dollars, holding is 4.55 and EOQ is about 514, again below its 2,500 minimum, so the candidate is 2,500: 182,000 purchase, plus 240 ordering, plus 5,687.50 holding, which is 187,927.50 dollars. The biggest break wins this time, saving about 14,500 dollars a year against the no discount EOQ plan, and the workbook, not the price list, is what proves it. The check that remains before ordering: the warehouse must actually hold 2,500 units and the item must sell through before it ages, which is Video 8's question.",
    "walkAway": [
      "EPQ when you make it, EOQ when you buy it; the difference is how the stock arrives.",
      "A discount is a proposal, not a saving: price the whole year at every break before accepting one.",
      "EOQ assumes steady demand; lumpy demand needs different lot rules, not a more precise square root."
    ]
  },
  {
    "video": 6,
    "title": "Periodic Review and Multi-Item Systems",
    "youtubeId": null,
    "coreConcepts": [
      "Two review families run nearly all real inventory. Continuous review (the Q system) watches stock constantly and orders a fixed quantity when the position hits the reorder point; it needs trustworthy perpetual records (Video 7). Periodic review (the P system) looks at stock on a fixed rhythm, weekly, monthly, and orders up to a target level; the quantity changes every cycle.",
      "The order up to level, S, must cover demand over the protection period, which in periodic review is the review period plus the lead time (P plus L), plus safety stock over that same window. That longer exposure is the structural price of periodic review: it carries more safety stock than continuous review for the same item and service level.",
      "Order quantity at a review equals S minus inventory position. Inventory position is on hand, plus on order, minus backorders. Ordering against the shelf alone, forgetting what is already on order, is the classic double ordering error, and it manufactures the bullwhip effect inside one company.",
      "Periodic review wins where orders group: many items from one supplier on one truck (joint replenishment spreads the ordering and freight cost across all of them), suppliers with fixed delivery days, low value C items not worth perpetual tracking, and sites without reliable real time records.",
      "Multi item coordination tools: joint replenishment (one order, many items, one delivery), can order points (when a main order is placed, add any item that is below its can order level), and supplier calendars that set the review rhythm to the supplier's truck, not to habit.",
      "Stock also lives at multiple levels: central warehouse, regional sites, stores. Echelon thinking means deciding where the buffer sits for the whole network at once. Risk pooling is the payoff: one central buffer protects every location with less total stock than separate local buffers, because locations' demand swings partly cancel (the square root law from Foundations Video 6).",
      "The min max system (s, S) is the hybrid: when stock falls to s, order up to S. It suits items where review is cheap but order timing should follow the stock, not the calendar."
    ],
    "keyTerms": [
      {
        "term": "Continuous review (Q system)",
        "definition": "ordering a fixed quantity whenever inventory position reaches the reorder point."
      },
      {
        "term": "Periodic review (P system)",
        "definition": "reviewing stock at fixed intervals and ordering up to a target level."
      },
      {
        "term": "Order up to level (S)",
        "definition": "the inventory position target after each periodic order."
      },
      {
        "term": "Protection period",
        "definition": "the window stock must cover, lead time alone under continuous review, review period plus lead time under periodic review."
      },
      {
        "term": "Inventory position",
        "definition": "on hand plus on order minus backorders."
      },
      {
        "term": "Joint replenishment",
        "definition": "ordering multiple items from one supplier together to share ordering and delivery cost."
      },
      {
        "term": "Risk pooling",
        "definition": "holding one shared buffer for several locations so their demand swings partly offset."
      }
    ],
    "anchorExample": "Weekly review, so P is 7 days. Lead time L is 3 days. Average daily demand 25 units, sigma d of 6 units, service target 95 percent, z of 1.65. Protection period: 7 plus 3, which is 10 days. Expected demand over the window: 25 times 10, which is 250 units. Variability over the window: 6 times the square root of 10, about 19 units. Safety stock: 1.65 times 19, about 31 units. Order up to level S: 250 plus 31, which is 281 units. At this week's review the shelf holds 180 units and 60 more are already on order, so inventory position is 240. Order quantity: 281 minus 240, which is 41 units. Order against the shelf alone and you would have ordered 101 and double bought the 60 already coming.",
    "walkAway": [
      "Periodic review protects over P plus L, not L; that longer window is the price of not watching stock constantly.",
      "Order against inventory position, never against the shelf alone.",
      "Group orders by supplier and pool buffers across the network; single item thinking overbuys."
    ]
  },
  {
    "video": 7,
    "title": "Inventory Accuracy: Cycle Counting and Record Integrity",
    "youtubeId": null,
    "coreConcepts": [
      "Every decision in Block 2 runs on records. A reorder point computed from a wrong on hand figure fires late, early, or never. Record accuracy is not housekeeping; it is the foundation the rest of this cert stands on, and it is the first thing to check when a well designed policy misbehaves.",
      "Record accuracy is the share of stock records that match the physical count exactly, or within a small defined tolerance for bulk and weighed items. Strong operations hold 95 percent and above. Many warehouses run far below that and do not know it, because nothing measures it until a stockout exposes a phantom record.",
      "Errors have causes, and the causes are processes, not carelessness: receiving booking the wrong quantity or SKU, picks taken from the wrong location and never corrected, damage and scrap thrown away without a transaction, returns put back on the shelf unrecorded, mislabeled locations, and shrinkage. A count corrects the record; only fixing the cause stops the next error.",
      "Cycle counting replaces the annual wall to wall count: a small set of SKUs counted every working day, on a schedule weighted by class (A items counted most often, C items least), during normal operations, with every variance investigated for its cause while the evidence is fresh. The annual shutdown count audits the year; cycle counting improves the process weekly.",
      "Transaction discipline is the other half: every movement of stock gets a transaction at the point of work, never paperwork later from memory. Scanning at receiving, putaway, picking, and shipping removes most keying errors at the source, the inventory version of quality at the source from Foundations Video 4.",
      "Counting rules that keep the data honest: define tolerance by class (exact for A items, a small percentage for bulk C items), freeze the location while a variance is investigated, have a second person recount before any adjustment is posted, and treat the adjustment log as an alarm system. A rising adjustment rate is a process failing, not an accounting nuisance."
    ],
    "keyTerms": [
      {
        "term": "Record accuracy",
        "definition": "the percentage of stock records matching the physical count within the defined tolerance."
      },
      {
        "term": "Cycle counting",
        "definition": "counting a rotating subset of SKUs on a frequent schedule instead of counting everything at once."
      },
      {
        "term": "Wall to wall count",
        "definition": "a full physical inventory of every SKU, usually during a shutdown."
      },
      {
        "term": "Shrinkage",
        "definition": "inventory lost to theft, damage, and unrecorded waste."
      },
      {
        "term": "Root cause",
        "definition": "the process failure that created a record error, as opposed to the error itself."
      },
      {
        "term": "Tolerance",
        "definition": "the small permitted difference between record and count for bulk or weighed items."
      },
      {
        "term": "Inventory adjustment",
        "definition": "a correction posted to a stock record after a verified count."
      },
      {
        "term": "Phantom inventory",
        "definition": "stock the records show as available that is not physically there."
      }
    ],
    "anchorExample": "A warehouse carries 6,000 SKUs. Counting plan by class: 600 A items counted 4 times a year gives 2,400 counts; 1,500 B items counted twice gives 3,000; 3,900 C items counted once gives 3,900. Total 9,300 counts a year. Across 250 working days that is about 37 counts a day, a few hours of one trained counter's day, spread so thin the operation never stops. Now the accuracy figure that justifies it: a sample count of 200 records finds 172 exactly right, which is 86 percent record accuracy. At 86 percent, roughly one in seven reorder decisions is being made from a wrong number. No formula in Block 2 survives that for long, which is why the counting program is an inventory control, not an audit chore.",
    "walkAway": [
      "Bad records make good formulas lie; accuracy comes before optimization.",
      "Count a little every day and fix causes, or count everything once a year and fix nothing.",
      "Every adjustment is a symptom; log its cause or the same error returns on schedule."
    ]
  },
  {
    "video": 8,
    "title": "Slow, Excess, and Obsolete Inventory",
    "youtubeId": null,
    "coreConcepts": [
      "Three different conditions, often confused. Slow moving stock still sells, just far slower than the quantity on hand justifies. Excess stock is more than demand will consume within the planning horizon or before the item changes. Obsolete stock has no future demand at all: discontinued, superseded by a new version, or expired. The industry shorthand for the whole problem is SLOB: slow and obsolete.",
      "The measure that finds it early is months of supply: on hand divided by forecast demand per month (weeks of supply for fast operations). Compare the result against the item's remaining life, the time until it is replaced, redesigned, or out of season. Stock that cannot sell through before its life ends is excess today, whatever the ledger calls it.",
      "No movement days and aging buckets support the same hunt: items with no issues in 90 or 180 days, and stock grouped by how long it has sat. The review has to run on a rhythm, because excess is cheapest to fix the month it appears.",
      "Causes are decisions, and they are this cert's earlier videos coming home: forecast optimism and bias (Video 3), quantity discounts accepted on price alone (Video 5), supplier minimum order quantities, product changes that strand the old version, cancelled customer orders, and the simplest cause of all, nobody owning the exit when an item is phased out.",
      "Waiting is a cost, not a neutral act. Excess stock keeps paying carrying cost every month, and its recovery value falls as seasons pass, versions change, and buyers for it disappear. The first markdown is usually the cheapest one; the last resort, scrap, recovers nothing.",
      "Exit options, roughly in order of value recovered: sell through at a planned discount while demand still exists, return to the vendor where terms allow, transfer to a location or channel that does sell it, bundle or promote it with a healthy item, sell to a liquidator, donate where that fits, and scrap what is left. Accounting write downs and reserves recognize the loss on paper; the economic loss happened earlier, when the stock stopped moving.",
      "Prevention is a buying discipline: lifecycle stages flagged in the system (new, active, phase out), exit criteria agreed when the item is first bought, small first orders on unproven items, and a standing SLOB review with a named owner and a dollar target."
    ],
    "keyTerms": [
      {
        "term": "SLOB",
        "definition": "industry shorthand for slow moving and obsolete inventory."
      },
      {
        "term": "Months of supply",
        "definition": "on hand divided by forecast demand per month; how long current stock lasts."
      },
      {
        "term": "Excess stock",
        "definition": "stock beyond what demand will consume before the item's life or horizon ends."
      },
      {
        "term": "Obsolete stock",
        "definition": "stock with no future demand, discontinued, superseded, or expired."
      },
      {
        "term": "Write down",
        "definition": "an accounting reduction of inventory value to what it can realistically recover."
      },
      {
        "term": "Liquidator",
        "definition": "a buyer who purchases distressed stock at a deep discount for resale elsewhere."
      },
      {
        "term": "Lifecycle stage",
        "definition": "the item's phase, new, active, phase out, or ended, used to trigger buying and exit rules."
      }
    ],
    "anchorExample": "An item has 4,800 units on hand and a forecast of 150 units a month: 4,800 divided by 150 is 32 months of supply. The product is being replaced in 18 months, so demand before the change totals 150 times 18, which is 2,700 units. Excess: 4,800 minus 2,700, which is 2,100 units that will not sell before the replacement lands. At a unit cost of 12 dollars, that is 25,200 dollars at risk. Waiting is not free either: carrying those 2,100 units for a year at a 24 percent carrying rate costs about 6,048 dollars. A liquidator offering 25 percent of cost today returns 3 dollars a unit, 6,300 dollars, and stops the carrying meter. Every month of delay spends carrying money to protect a recovery value that is only falling.",
    "walkAway": [
      "Months of supply measured against remaining product life finds excess before the write down does.",
      "Recovery value only falls; the first exit is usually the best exit.",
      "Excess is bought, not born: the decision that created it was made at the order desk."
    ]
  },
  {
    "video": 9,
    "title": "Inventory KPIs and Continuous Improvement",
    "youtubeId": null,
    "coreConcepts": [
      "The inventory scoreboard, read as a set: inventory turns and days of inventory on hand (speed), fill rate and cycle service level (service), record accuracy (trust), forecast error and bias (input quality), and months of supply on the tail (waste warning). Each metric guards one failure mode, and the set is the smallest dashboard that catches a lie from any single number, the Foundations Video 8 rule applied to stock.",
      "GMROI, gross margin return on inventory investment, is gross margin dollars divided by average inventory value. It connects stock to profit: a fast turning, thin margin item can be a worse use of shelf money than a slower, high margin one. Turns alone cannot see that; GMROI can.",
      "KPI trade offs are structural: turns rise when stock falls, and so eventually do stockouts; accuracy rises with counting labor; service rises with buffer. Improvement means moving the set to a better balance, not maximizing one number. Any single metric with a bonus attached will be gamed, usually by quietly damaging its partner metric.",
      "Targets are set by class, not by company wide slogan. A items carry service and accuracy targets, because their stockouts and record errors are the expensive ones. C items carry cost and simplicity targets. One target set for every SKU recreates the blanket policy error from Videos 1 and 2 at the dashboard level.",
      "The improvement loop: measure the set, find the driver (Pareto the stockouts, the adjustments, the excess dollars, and work on the biggest bar), pilot the fix on one class or one location, verify on the whole KPI set, then standardize what worked. Small loops on real data beat annual transformation programs.",
      "The highest value fixes are usually upstream of the stock number itself: forecast bias (Video 3) frees cash without touching service, record accuracy (Video 7) makes every other metric and formula trustworthy, and lead time reduction (Video 4) cuts safety stock structurally. Cutting stock directly is the last lever, not the first."
    ],
    "keyTerms": [
      {
        "term": "GMROI",
        "definition": "gross margin return on inventory investment, gross margin dollars divided by average inventory value."
      },
      {
        "term": "Days of inventory on hand",
        "definition": "365 divided by inventory turns; how long average stock would cover cost of goods sold."
      },
      {
        "term": "Inventory turns",
        "definition": "cost of goods sold divided by average inventory, per year."
      },
      {
        "term": "Pareto analysis",
        "definition": "ranking causes by size so the largest driver is fixed first."
      },
      {
        "term": "PDCA",
        "definition": "plan, do, check, act, the standard small loop for testing an improvement."
      },
      {
        "term": "KPI set",
        "definition": "a small group of metrics chosen to be read together because they trade off against each other."
      }
    ],
    "anchorExample": "A company reports cost of goods sold of 9.6 million dollars and average inventory of 2.4 million: turns are 9.6 divided by 2.4, which is 4.0, and days of inventory on hand are 365 divided by 4, about 91 days. Gross margin is 4.0 million dollars, so GMROI is 4.0 divided by 2.4, about 1.67: every dollar of inventory returns 1.67 dollars of gross margin a year. A year of improvement work on forecast bias and record accuracy, with service held, brings average inventory to 1.92 million at the same sales: turns rise to 5.0, days fall to 73, GMROI rises to about 2.08, and 480,000 dollars of cash comes out of the warehouse. Note where the gain came from: the drivers, not a stock cut, which is why the fill rate survived it.",
    "walkAway": [
      "Read the scoreboard as a set; any single KPI can be gamed into a worse operation.",
      "GMROI keeps turns honest: speed without margin is motion, not profit.",
      "Improve the drivers (bias, accuracy, lead time) and the stock number follows."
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
        "prompt": "A grocery store runs out of a promoted cereal on the first morning of a sale. The store manager responds by doubling the order quantity on every cereal in the aisle, including slow flavors that never sold out. A month later the back room is full and spoilage is up. What did the manager get wrong?",
        "options": [
          "Nothing; after a stockout, raising all order quantities is the standard response",
          "The stockout cost applied to one promoted item, so the fix belonged on that item; doubling everything raised carrying and spoilage cost on items that never needed protection",
          "The manager should have tripled the quantities, because doubling was not enough to guarantee availability",
          "The real problem was the ordering cost, which doubling eliminated"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "A distributor carries average inventory valued at 450,000 dollars. Its carrying rate is 22 percent per year, covering capital, space, handling, insurance, and shrinkage. What is its annual carrying cost?",
        "options": [
          "9,900 dollars",
          "45,000 dollars",
          "99,000 dollars",
          "204,545 dollars"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Scenario",
        "video": 2,
        "prompt": "A parts warehouse stocks 4,000 SKUs. The inventory lead gives every SKU the same treatment: the same monthly count, the same review rhythm, the same service target. The expensive fast moving items still keep surprising her with stockouts, while her team spends hours counting bins of cheap washers. What does ABC classification tell her to do?",
        "options": [
          "Keep the equal policy, because any difference in treatment is unfair to the C items",
          "Rank SKUs by annual dollar usage and concentrate review, counting, and service protection on the A items, while the C items run on simple, cheap rules",
          "Count the washers more often, because they are the most numerous items in the building",
          "Raise the service target on every SKU to the same high level so no item can stock out"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Data",
        "video": 2,
        "prompt": "Five SKUs have the following annual dollar usage: P is 48,000 dollars, Q is 27,000 dollars, R is 12,000 dollars, S is 8,000 dollars, T is 5,000 dollars. Total is 100,000 dollars. Using the class shape from the video (A carries roughly 70 to 80 percent of value, B the next band, C the tail), which SKUs are the A items?",
        "options": [
          "P only, because it is the single largest",
          "P and Q, which together carry 75 percent of the value",
          "P, Q, and R, which together carry 87 percent of the value",
          "All five, because each one sells every month"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "A bakery switches from one weekly flour delivery to smaller deliveries five days a week, at the same total annual volume and the same price per bag. Average flour inventory falls sharply. What happens to its ordering cost, and why?",
        "options": [
          "It falls, because smaller deliveries are cheaper to receive",
          "It stays the same, because annual volume did not change",
          "It rises, because ordering cost is a fixed cost per order and there are now roughly five times as many orders and receipts to process",
          "It disappears, because frequent delivery removes the need for purchase orders"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Data",
        "video": 3,
        "prompt": "Monthly demand for a product was: June 300 units, July 340 units, August 320 units. Using a simple 3 month moving average, what is the forecast for September?",
        "options": [
          "300 units",
          "320 units",
          "330 units",
          "340 units"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "A planner's forecasts have run about 12 percent above actual demand for six straight months. Inventory keeps building, and her manager's response is to add more safety stock, saying the forecasts are clearly unreliable. What is the best diagnosis?",
        "options": [
          "The forecast has random scatter, so more safety stock is the right cure",
          "The forecast is biased, consistently high in one direction, so the fix is to correct the bias in the process; safety stock sized on top of a biased forecast just stocks the bias",
          "The forecast is fine, because forecasting high is always safer than forecasting low",
          "The planner should switch to a longer moving average, which removes bias automatically"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "A retailer is stocking a completely new product with no sales history. The first order has to be placed this week. Which approach fits the course material?",
        "options": [
          "Refuse to order until a year of sales history exists",
          "Copy the exact sales figures of a competitor's similar product as the demand plan",
          "Build the first estimate from judgment, comparable product data, and any test results, keep the first buy modest, and review and reforecast quickly as real sales arrive",
          "Use a 12 month moving average of the new product's sales"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Scenario",
        "video": 1,
        "prompt": "An electronics assembler holds about three weeks of components in its stockroom. Its sole supplier's lead time swings unpredictably between two and eight weeks, and a late delivery stops the assembly line. Which inventory function is this stock performing, and what is it buying?",
        "options": [
          "Cycle stock; it is buying lower ordering cost through large batches",
          "Safety stock; it is buffering lead time variability, buying line continuity against the supplier's swings",
          "Anticipation stock; it is buying readiness for a seasonal peak",
          "Pipeline stock; it is buying goods that are in transit"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "A garden supply item sells about 100 units a week all year, except for a spike to 400 a week every December. A planner proposes holding December level safety stock all year to be safe. What does the course say instead?",
        "options": [
          "Agree; a flat high buffer is the simplest safe policy",
          "The demand has a stable base plus a seasonal pattern, so the forecast should carry a seasonal index that rises for December, and stock should build for the season rather than sit at peak level all year paying carrying cost",
          "Stop selling the item in December, because spiky demand is unmanageable",
          "Classify the item as intermittent demand and stop forecasting it"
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
        "prompt": "A planner sets a reorder point using average daily demand of 50 units and the supplier's average lead time of 10 days, with a small safety stock. In practice the lead time swings between 6 and 18 days, and the item stocks out in roughly half of its replenishment cycles. What went wrong?",
        "options": [
          "The reorder point formula itself is wrong and should be abandoned",
          "The planner buffered only average conditions: the safety stock was not sized for lead time variability, so every longer than average lead time eats through the buffer and stocks out",
          "The item needs a larger order quantity, because order size is what prevents stockouts",
          "The supplier is simply dishonest, and no calculation could have helped"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "Daily demand has a standard deviation of 12 units. Lead time is a steady 9 days. The target cycle service level takes a z value of 1.65. Considering demand variability only, what safety stock is required, rounded to the nearest whole unit?",
        "options": [
          "36 units",
          "59 units",
          "108 units",
          "178 units"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Data",
        "video": 4,
        "prompt": "A product sells an average of 50 units per day. Supplier lead time is 4 days. The calculated safety stock is 85 units. What is the reorder point?",
        "options": [
          "85 units",
          "200 units",
          "285 units",
          "335 units"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Scenario",
        "video": 5,
        "prompt": "A buyer is offered a steep discount for ordering a full year of a component at once. She takes it on the strength of the unit price saving. Six months later the warehouse is overflowing, a design change strands a third of the stock, and the write off exceeds the discount she saved. Which step did she skip?",
        "options": [
          "She skipped negotiating an even lower price",
          "She skipped the total annual cost comparison at the discount quantity, which would have priced the holding cost and obsolescence exposure of a year of stock against the price saving",
          "She skipped checking whether the supplier offered free shipping",
          "She skipped nothing; large discounts are always worth taking"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Data",
        "video": 5,
        "prompt": "Annual demand is 18,000 units. Ordering cost is 45 dollars per order. Holding cost is 3 dollars per unit per year. Using the EOQ formula, square root of (2 times demand times ordering cost, divided by holding cost), what is the economic order quantity, rounded to the nearest whole unit?",
        "options": [
          "520 units",
          "600 units",
          "735 units",
          "1,039 units"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "A company makes a component in house on a line that also feeds assembly while the run is going. For the same annual demand and costs, the economic production quantity comes out larger than the EOQ a purchased part would get. Why?",
        "options": [
          "Because in house items are always ordered in larger quantities by policy",
          "Because inventory builds gradually at the production rate minus the usage rate instead of arriving all at once, so a larger run still produces a lower peak and average inventory than an instant delivery of the same size",
          "Because the EPQ formula forgets to charge holding cost",
          "Because production departments prefer long runs, and the formula reflects that preference"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Scenario",
        "video": 6,
        "prompt": "A retailer holds safety stock on the same appliance part at its central warehouse and again at each of 12 stores. Total stock is high, yet stores still stock out while the central warehouse sits on units the stores cannot get fast enough. What is the core problem?",
        "options": [
          "The company simply does not own enough of the part in total",
          "The buffer is placed at the wrong levels: stock is duplicated across echelons and sitting where it cannot serve demand, so the fix is placement and pooling, not more total stock",
          "The part should be counted more often at each store",
          "Each store should hold even more safety stock so it never depends on the center"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "A small hardware distributor buys 60 different cleaning and maintenance items from one wholesaler, and places one combined order every Monday for delivery Wednesday. Which review system is it effectively running, and why does it fit?",
        "options": [
          "Continuous review, because the stock is checked every week",
          "Periodic review, because the fixed weekly rhythm lets all 60 items share one order and one delivery, which suits many low value items from a single supplier",
          "Lot for lot, because the order arrives two days later",
          "A two bin system, because the items are inexpensive"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "A company announces that every SKU, A items and C items alike, will now be held to a 99 percent cycle service level instead of 95 percent. What does the course predict?",
        "options": [
          "Safety stock falls, because higher service needs less buffer",
          "Safety stock rises about 41 percent on every item, because z moves from 1.65 to 2.33, and most of that new stock lands on cheap C items whose stockouts cost very little",
          "Nothing changes, because service level is a reporting label, not a stock decision",
          "Stockouts disappear entirely at 99 percent"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Scenario",
        "video": 6,
        "prompt": "A store's shelf count for a drink shows 40 units, so the manager orders up to the target of 300 and orders 260. A delivery of 150 units, ordered last week, arrives the next day, and the drink aisle is now buried in stock. What rule was broken?",
        "options": [
          "Orders should be placed against inventory position (on hand plus on order minus backorders), not against the shelf alone; the 150 already on order should have cut the new order to 110",
          "The target level of 300 was too low",
          "Drinks should never be ordered on a periodic review",
          "The manager should have waited for the shelf to reach zero before ordering"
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
        "prompt": "A warehouse does a full physical count, corrects every record, and celebrates 100 percent accuracy. Three months later the same wrong counts, phantom stock, and missed picks are back. What does the course say actually happened?",
        "options": [
          "The counters must have made arithmetic mistakes during the count",
          "The count fixed the records but not the causes: receiving errors, unrecorded damage, and pick mistakes kept creating new errors at the old rate, because counting corrects data while only process fixes stop the errors being made",
          "Accuracy naturally decays and nothing can prevent it",
          "The warehouse needs a bigger annual count with more counters"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Data",
        "video": 7,
        "prompt": "A cycle count program checks 250 stock records against the shelf. Exactly 218 of the records match the physical count. What is the record accuracy?",
        "options": [
          "12.8 percent",
          "78.4 percent",
          "87.2 percent",
          "92.0 percent"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "Which daily practice does the most to protect record accuracy between counts?",
        "options": [
          "A larger annual shutdown count",
          "Recording every movement of stock as a transaction at the point of work, with scanning at receiving, putaway, picking, and shipping, so errors are never created in the first place",
          "Letting experienced staff adjust records from memory at the end of the week",
          "Rounding all bulk quantities to the nearest ten to save counting time"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Scenario",
        "video": 8,
        "prompt": "It is March. A fashion retailer is holding nine months of supply of a winter jacket line that will be redesigned for next season. The buyer wants to hold the stock at full price hoping for a cold snap, rather than mark it down now. What does the course advise?",
        "options": [
          "Hold it; full price recovery is always worth waiting for",
          "Move it now while some demand and recovery value still exist: carrying cost keeps accruing and the redesign kills next season's demand for this version, so the first markdown is usually the cheapest exit",
          "Transfer all of it to a warmer region's stores at full price",
          "Stop counting it as inventory until it sells"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Data",
        "video": 8,
        "prompt": "A product has 9,000 units on hand. Forecast demand is 600 units per month. The product will be replaced by a new version in 10 months, after which the current version will not sell. How many units are excess right now?",
        "options": [
          "1,500 units",
          "3,000 units",
          "6,000 units",
          "9,000 units"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "One store in a chain is sitting on 800 units of a patio item that barely moves there, while another store across the state sells out of the same item every weekend. Both stores will keep stocking the item. What is the best first move for the excess?",
        "options": [
          "Mark the slow store's stock down immediately",
          "Scrap it, because excess is excess",
          "Transfer the stock to the store that sells it: the item is only excess at that location, and a transfer recovers full value instead of a markdown loss",
          "Order more for the selling store and leave the slow store's stock alone"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Scenario",
        "video": 9,
        "prompt": "A distribution center reports that inventory turns improved from 4 to 6 over the year after a stock reduction program. In the same year, fill rate fell from 97 percent to 88 percent and emergency expedite spending tripled. What is the best reading?",
        "options": [
          "The program worked, because turns are the headline inventory metric",
          "One KPI improved by damaging its partners: read as a set, the operation got worse, because the stock cut overshot and bought turns with service failures and expedite cost",
          "The fill rate data must be wrong, because turns and service always improve together",
          "The center should cut stock further to push turns higher"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Data",
        "video": 9,
        "prompt": "A retailer earns gross margin of 1,800,000 dollars on average inventory of 900,000 dollars. What is its GMROI?",
        "options": [
          "0.5",
          "1.5",
          "2.0",
          "20.0"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "Stockouts on A items are rising. The KPI review shows two drivers: forecasts biased about 20 percent low on those items, and record accuracy of 88 percent. A manager proposes doubling safety stock on all A items. What does the improvement approach in the course say to do first?",
        "options": [
          "Double the safety stock; buffers fix stockouts by definition",
          "Fix the drivers first: correct the forecast bias and repair record accuracy, piloting on the A items, because buffering on top of biased forecasts and wrong records buys expensive stock that still fires at the wrong time",
          "Raise the service level target to 99.9 percent",
          "Replace the A items with cheaper substitutes"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Scenario",
        "video": 9,
        "prompt": "A warehouse manager is bonused on inventory turns alone. By year end, turns look excellent: receipts are being delayed into the next period, safety stock requests are refused, and stockouts are climbing. What went wrong?",
        "options": [
          "Nothing; the bonus system worked as designed",
          "A single KPI with money attached gets gamed: turns were improved by damaging the service metrics nobody was bonused on, which is why the course pairs turns with fill rate and service measures in one set",
          "The manager should be bonused on days of inventory on hand instead, which cannot be gamed",
          "Turns are simply a bad metric and should be removed from the dashboard"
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
        "type": "Scenario",
        "video": 1,
        "prompt": "A beverage company bottles drinks in long, infrequent production campaigns, while its retail customers order small quantities every day. It holds finished goods inventory between the plant and the stores. Which function is that inventory performing, and why does it exist?",
        "options": [
          "Anticipation stock; it exists because demand is seasonal",
          "Decoupling; it exists because production runs most efficiently in large batches while demand arrives in small daily amounts, and the stock lets the two sides run at their own speeds",
          "Safety stock; it exists because the supplier is unreliable",
          "Pipeline stock; it exists because the drinks are in transit"
        ]
      },
      {
        "id": "final-q2",
        "type": "Data",
        "video": 1,
        "prompt": "A small distributor places 24 orders a year at an ordering cost of 85 dollars each. Its average inventory is 3,400 units, and holding cost is 4.20 dollars per unit per year. Ignoring stockout cost, what is its total relevant cost for the year?",
        "options": [
          "2,040 dollars",
          "14,280 dollars",
          "16,320 dollars",
          "18,360 dollars"
        ]
      },
      {
        "id": "final-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Of the three inventory costs, stockout cost is the one companies most often manage through a service level target instead of a direct dollar calculation. Why?",
        "options": [
          "Because stockouts are rare enough to ignore in the calculation",
          "Because stockout cost includes lost margin, recovery spending, and customers who quietly never return, which makes it the hardest of the three to measure exactly, so companies set the protection level they want and let the buffer math price it",
          "Because carrying cost and ordering cost cannot be calculated either",
          "Because service levels are set by law in most industries"
        ]
      },
      {
        "id": "final-q4",
        "type": "Data",
        "video": 2,
        "prompt": "Three SKUs: X sells 5,000 units a year at a unit cost of 3 dollars. Y sells 400 units a year at a unit cost of 90 dollars. Z sells 12,000 units a year at a unit cost of 0.80 dollars. Ranked by annual dollar usage for ABC classification, which SKU ranks first and gets the tightest control?",
        "options": [
          "X, with 15,000 dollars of annual usage",
          "Y, with 36,000 dollars of annual usage",
          "Z, with 9,600 dollars of annual usage",
          "Z, because it moves the most units"
        ]
      },
      {
        "id": "final-q5",
        "type": "Scenario",
        "video": 2,
        "prompt": "A planner gives all 4,000 of her SKUs the same monthly review and the same counting schedule. Her A items keep slipping into stockouts because nobody is watching them closely, while her team burns hours on C items worth pennies. She has one extra analyst hour a day to spend. Where does ABC say to spend it?",
        "options": [
          "Spread it evenly across all 4,000 SKUs in small slices",
          "On the A items: tighter review, more frequent counts, and closer forecast attention there, while the C items move to simpler, cheaper controls like two bin",
          "On the C items, because there are more of them",
          "On whichever items stocked out most recently, regardless of class"
        ]
      },
      {
        "id": "final-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "An expensive machine spare part sells zero units in most months, then 15 at once when a machine fails. It is an A item by dollar value. Which statement fits the course's treatment?",
        "options": [
          "Run it on the same moving average forecast and EOQ as a stable A item",
          "Class alone is not enough: this is intermittent, lumpy demand (a Z pattern), so it needs judgment based stocking and buffer thinking rather than formulas tuned for steady demand",
          "Reclassify it as a C item because it sells so rarely",
          "Hold none of it, because zero demand months prove it is not needed"
        ]
      },
      {
        "id": "final-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "A company launches a new drink. The sales team's optimistic forecast becomes the production plan, the first run is enormous, and actual demand comes in at half the forecast. Warehouses fill with stock that ages toward its expiry date. Which course based response would have limited the damage?",
        "options": [
          "Nothing could have helped; launch forecasts are always this wrong",
          "Treat the launch forecast as judgment, not data: keep the first buy modest, watch real sales from week one, and reforecast fast, so the error is corrected while the commitment is still small",
          "Double the first run next time so the product never stocks out",
          "Switch the launch to a 12 month moving average"
        ]
      },
      {
        "id": "final-q8",
        "type": "Scenario",
        "video": 3,
        "prompt": "A retailer plans a promotion expected to double demand for a snack for three weeks. The forecasting system, a moving average of normal weeks, knows nothing about it. What should the planner do?",
        "options": [
          "Let the moving average handle it; it will catch up during the promotion",
          "Overlay a judgmental adjustment for the promotion weeks and build stock ahead of them, then flag the promotion period in the history so future forecasts do not treat the spike as normal demand",
          "Cancel the promotion, because forecasts cannot handle promotions",
          "Raise safety stock permanently to cover any future promotion"
        ]
      },
      {
        "id": "final-q9",
        "type": "Data",
        "video": 3,
        "prompt": "Three months of forecasts and actuals: forecast 200, actual 220. Forecast 250, actual 240. Forecast 300, actual 330. What is the MAPE for the three months, rounded to the nearest half percent?",
        "options": [
          "6.5 percent",
          "7.5 percent",
          "8.5 percent",
          "22.5 percent"
        ]
      },
      {
        "id": "final-q10",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Why does forecast error matter to the inventory planner specifically, beyond being a planning report card?",
        "options": [
          "It does not; safety stock is set by supplier lead time alone",
          "Because safety stock is sized from demand variability, and forecast error is the working measure of that variability, so a larger error means more buffer stock is needed to hold the same service level",
          "Because forecast error determines the ordering cost per order",
          "Because accurate forecasts eliminate the need for cycle stock only"
        ]
      },
      {
        "id": "final-q11",
        "type": "Data",
        "video": 4,
        "prompt": "A product sells a steady average of 60 units per day, and daily demand barely varies. Lead time averages 8 days but its standard deviation is 2 days. The service target takes a z value of 1.28. Considering lead time variability only, what safety stock is required, rounded to the nearest whole unit?",
        "options": [
          "77 units",
          "120 units",
          "154 units",
          "307 units"
        ]
      },
      {
        "id": "final-q12",
        "type": "Scenario",
        "video": 4,
        "prompt": "A company proudly reports hitting its 95 percent cycle service level target for the year. Yet its biggest retail customers keep complaining about shorted orders. The stockouts that do occur tend to land on the largest orders. What explains the gap?",
        "options": [
          "The customers are mistaken; 95 percent service means 95 percent of units were filled",
          "Cycle service level counts cycles without a stockout, not units filled: a cycle can pass the service test on small orders while a few large orders get shorted, which fill rate would have caught and cycle service level does not",
          "The company should lower its target so the reports match the complaints",
          "The complaints prove the safety stock formula was calculated wrong"
        ]
      },
      {
        "id": "final-q13",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Two items have identical daily demand variability. Item A has a 2 day lead time; item B has an 18 day lead time. Both target the same service level. Which needs more safety stock, and by roughly what relationship?",
        "options": [
          "The same amount, because variability is identical",
          "Item B, because variability accumulates over the longer exposure; with demand variability only, safety stock scales with the square root of lead time, so B needs about three times A's buffer (square root of 9)",
          "Item A, because short lead times are riskier",
          "Item B needs exactly nine times A's buffer"
        ]
      },
      {
        "id": "final-q14",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "A company runs a 95 percent cycle service level on an item that replenishes about 100 times a year. What should it expect over the year?",
        "options": [
          "No stockouts at all, because 95 percent rounds to certainty",
          "A stockout in roughly 5 of the 100 cycles; 95 percent is a per cycle probability, not a promise of a clean year",
          "A stockout in 95 of the 100 cycles",
          "Stockouts only in the first year of the policy"
        ]
      },
      {
        "id": "final-q15",
        "type": "Data",
        "video": 5,
        "prompt": "A part is produced in house. Annual demand is 24,000 units. Setup cost is 120 dollars per run. Holding cost is 4 dollars per unit per year. The line produces 300 units per day and the part is used at 96 units per day. Using the EPQ formula, square root of (2DS over H) times square root of (p over (p minus d)), what is the economic production quantity, rounded to the nearest whole unit?",
        "options": [
          "1,200 units",
          "1,455 units",
          "1,800 units",
          "2,400 units"
        ]
      },
      {
        "id": "final-q16",
        "type": "Scenario",
        "video": 5,
        "prompt": "A buyer took the deepest quantity discount on a packaging material and reported a large saving on purchase price. Within a year, obsolescence write offs on the stranded stock passed the saving. What step in the discount evaluation was skipped?",
        "options": [
          "Comparing the discount to a competing supplier's list price",
          "The total annual cost comparison at the discount quantity, pricing holding cost and obsolescence exposure on the larger stockpile against the unit price saving",
          "Asking the supplier for an even deeper discount",
          "Checking the material's unit cost against last year's"
        ]
      },
      {
        "id": "final-q17",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "A planner uses EOQ all year on a strongly seasonal product and is whipsawed: mountains of stock after the peak, stockouts during it. Which EOQ assumption is doing the damage?",
        "options": [
          "The assumption that ordering cost is fixed per order",
          "The assumption of constant, steady demand; EOQ is a steady state baseline, and strongly time varying demand needs lot sizing rules or adjustments that follow the pattern",
          "The assumption that holding cost is charged per unit per year",
          "EOQ has no assumptions; it works for any demand pattern"
        ]
      },
      {
        "id": "final-q18",
        "type": "Data",
        "video": 5,
        "prompt": "Annual demand is 5,000 units. A supplier offers a price of 16 dollars per unit on orders of 1,000 or more. Ordering cost is 50 dollars per order, and holding cost is 25 percent of unit price per year. What is the total annual cost (purchase plus ordering plus holding) of ordering 1,000 units at a time at that price?",
        "options": [
          "80,250 dollars",
          "81,000 dollars",
          "82,250 dollars",
          "84,250 dollars"
        ]
      },
      {
        "id": "final-q19",
        "type": "Data",
        "video": 6,
        "prompt": "A periodic review item is reviewed every 14 days. Lead time is 5 days. Average daily demand is 30 units, with a standard deviation of 7 units per day. The service target takes a z value of 1.65. At review, on hand is 390 units and 120 units are on order, with no backorders. Using safety stock of about 50 units, how many units should be ordered, rounded to the nearest whole unit?",
        "options": [
          "60 units",
          "110 units",
          "230 units",
          "620 units"
        ]
      },
      {
        "id": "final-q20",
        "type": "Scenario",
        "video": 6,
        "prompt": "A distributor orders 40 different items from the same manufacturer, each on its own schedule. Most weeks several small shipments arrive, each paying freight, and the receiving dock is busy every day with part loads. What does the course recommend?",
        "options": [
          "Keep the separate schedules; item by item ordering is always cheapest",
          "Move the range to a coordinated periodic review: one combined order and one delivery per cycle, so ordering and freight costs are shared across all 40 items through joint replenishment",
          "Order a full year of every item at once to end the freight bills",
          "Drop half the range to simplify receiving"
        ]
      },
      {
        "id": "final-q21",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "Which description matches a periodic review, order up to system?",
        "options": [
          "Watch stock continuously and order a fixed quantity whenever the reorder point is hit",
          "At fixed intervals, order whatever quantity brings inventory position up to a target level S, so the order quantity is different every cycle",
          "Order exactly one period's demand every period, whatever the stock level",
          "Order when the bin is empty and wait for the second bin to run out"
        ]
      },
      {
        "id": "final-q22",
        "type": "Scenario",
        "video": 7,
        "prompt": "A stockroom's counts keep coming up short in one aisle. The investigation finds damaged goods being thrown away without any transaction, and a receiving shortcut where cases are booked in before they are checked. What is the right fix?",
        "options": [
          "Count that aisle every day forever",
          "Fix the processes: require a transaction for damage at the point it happens and book receipts only after checking, because the records are being corrupted by the process, not by the counting",
          "Adjust the records upward to match expectations",
          "Move the aisle's stock to a locked cage and change nothing else"
        ]
      },
      {
        "id": "final-q23",
        "type": "Data",
        "video": 7,
        "prompt": "A cycle count checks 450 stock records. Exactly 414 match the physical count. What is the record accuracy, and what does the course say about it?",
        "options": [
          "92 percent, which is below the 95 percent level strong operations hold, so error causes still need work",
          "92 percent, which is excellent and needs no further attention",
          "8 percent, which is the accuracy figure to report",
          "108 percent, because more records were checked than expected"
        ]
      },
      {
        "id": "final-q24",
        "type": "Scenario",
        "video": 7,
        "prompt": "A company shuts down for three days every year to count every item. Accuracy peaks the week after the count and decays within two months, and the shutdown costs three days of shipping. Why does the course prefer cycle counting?",
        "options": [
          "Cycle counting is preferred only because it needs fewer people",
          "Because counting a rotating subset every day, weighted by class, corrects records continuously and exposes error causes while the evidence is fresh, instead of auditing the year in one disruptive event whose benefits decay",
          "Because annual counts are illegal for public companies",
          "Because cycle counting never requires a recount"
        ]
      },
      {
        "id": "final-q25",
        "type": "Data",
        "video": 8,
        "prompt": "A discontinued item leaves 1,500 excess units on the shelf at a unit cost of 28 dollars. A liquidator will pay 6 dollars per unit today. If the company takes the offer, what loss does it recognize on the stock?",
        "options": [
          "9,000 dollars",
          "28,000 dollars",
          "33,000 dollars",
          "42,000 dollars"
        ]
      },
      {
        "id": "final-q26",
        "type": "Scenario",
        "video": 8,
        "prompt": "A buyer is bonused on purchase price savings. She buys a full year of a component at a discount, demand softens, and the stock ages into a write off larger than her reported saving. What is the root cause the course points at?",
        "options": [
          "The supplier's discount was dishonest",
          "The incentive priced only the unit price line, so the buying decision ignored the holding and obsolescence costs that the discount quantity created; the decision was made the way it was measured",
          "Demand should never soften after a large purchase",
          "The warehouse stored the stock incorrectly"
        ]
      },
      {
        "id": "final-q27",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "Which routine gives the earliest warning that stock is going slow or excess?",
        "options": [
          "The annual physical inventory",
          "A regular review of months of supply against forecast demand and remaining product life, together with no movement reports, so items surface the month they stall rather than at the write off",
          "Waiting for customers to complain about old stock",
          "The supplier's invoice file"
        ]
      },
      {
        "id": "final-q28",
        "type": "Data",
        "video": 9,
        "prompt": "A company has cost of goods sold of 14,600,000 dollars and average inventory of 2,000,000 dollars. What are its inventory turns and days of inventory on hand?",
        "options": [
          "0.137 turns, about 2,660 days",
          "5.0 turns, about 73 days",
          "7.3 turns, about 50 days",
          "7.3 turns, about 73 days"
        ]
      },
      {
        "id": "final-q29",
        "type": "Scenario",
        "video": 9,
        "prompt": "Stockouts are rising at a retailer. The data shows forecasts biased about 20 percent low on A items and record accuracy of 88 percent. The inventory director's first proposal is a large safety stock increase across the A range. What does the course's improvement approach say?",
        "options": [
          "Approve it; stock is the direct cure for stockouts",
          "Fix the drivers first, piloting on the A items: an unbiased forecast and trustworthy records, because buffer added on top of biased forecasts and wrong counts is expensive stock that still fires at the wrong times, then verify on the whole KPI set",
          "Cut safety stock to force the forecasters to improve",
          "Raise prices until demand falls to meet the stock"
        ]
      },
      {
        "id": "final-q30",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "A dashboard pairs inventory turns with fill rate and reviews them together every month. Why does the pairing matter?",
        "options": [
          "It does not; two metrics are just harder to read than one",
          "Because turns can always be improved by cutting stock in ways that damage service, and fill rate exposes that damage in the same review, so the pair keeps an improvement honest",
          "Because fill rate is the only metric that cannot be gamed",
          "Because regulators require the two to be reported together"
        ]
      }
    ]
  }
];
