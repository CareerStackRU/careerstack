/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-fundamentals/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in foundations-key.ts (server-only).
 */

export type Lesson = {
  video: number;
  title: string;
  /** Unlisted YouTube video id, or null while the video is in production. */
  youtubeId: string | null;
  coreConcepts: string[];
  keyTerms: { term: string; definition: string }[];
  anchorExample: string;
  walkAway: string[];
  /** Optional closing section after the walk away points (for
   * example, a final lesson pointing students at the projects). */
  closing?: { heading: string; body: string };
};

export type AssessmentQuestion = {
  id: string;
  type: "Scenario" | "Data" | "Applied Concept";
  video: number;
  prompt: string;
  options: string[];
};

export type Assessment = {
  id: string;
  title: string;
  minutes: number;
  passPercent: number;
  questions: AssessmentQuestion[];
};

export const FOUNDATIONS_LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "What a Supply Chain Actually Is",
    "youtubeId": null,
    "coreConcepts": [
      "A supply chain is a network, not a line: suppliers, manufacturers, distributors, retailers, and logistics providers, connected by contracts and handoffs.",
      "Three flows run through it at all times: goods flow downstream toward the customer, money flows upstream as payment, information flows both ways and is the flow that fails first.",
      "Tiers count distance from the company: tier 1 suppliers sell to it directly, tier 2 suppliers sell to tier 1, and most companies have no direct relationship with tier 2 and beyond.",
      "Lead time is the total elapsed time from order to delivery, and it hides at handoffs: waiting, transport, inspection, and paperwork usually cost more time than production does.",
      "The bullwhip effect: small swings in end customer demand become larger swings in orders at each tier upstream, because every tier forecasts from the orders it sees instead of from true demand, then adds its own safety margin.",
      "Every tier decides with incomplete information about the others. That single fact explains most of the behavior in Videos 2 through 9."
    ],
    "keyTerms": [
      {
        "term": "Supply chain",
        "definition": "the network of companies and activities that moves a product from raw material to end customer."
      },
      {
        "term": "Upstream",
        "definition": "toward the suppliers; downstream: toward the customer."
      },
      {
        "term": "Tier 1 / tier 2 supplier",
        "definition": "a direct supplier to the company / a supplier to that supplier."
      },
      {
        "term": "Lead time",
        "definition": "time from placing an order to having the goods available for use."
      },
      {
        "term": "Bullwhip effect",
        "definition": "demand variability amplifying as orders move upstream through the tiers."
      },
      {
        "term": "Stockout",
        "definition": "demand arrives and there is no inventory to fill it."
      }
    ],
    "anchorExample": "In a normal week, customers buy 100 units. One week they buy 110, a rise of just 10 percent, ten extra units. The retailer never wants an empty shelf, so instead of ordering 110, it orders 125, adding a little safety on top. The distributor sees orders jump from 100 to 125, a 25 percent rise, and orders 160 from the manufacturer, adding its own safety. The manufacturer sees orders climbing toward 160 and orders material for 210 units, because running out of material shuts down the whole plant. The component supplier, at the far end, gets demand signals pointing past 250 units, all because customers bought ten extra units one time. True demand barely moved; every tier forecast from the orders it saw and added its own margin, so the swing grew at every tier.",
    "walkAway": [
      "Draw any product's chain: tiers, the three flows, and where lead time hides.",
      "Information is a flow, and its failure causes physical problems downstream and upstream.",
      "The bullwhip effect is an information problem, not a people problem; sharing real demand data is the standard counter."
    ]
  },
  {
    "video": 2,
    "title": "Demand Planning and Forecasting",
    "youtubeId": null,
    "coreConcepts": [
      "A forecast is an estimate of future demand used to make decisions now: what to buy, what to make, how much stock to hold. Lead times force forecasting; you cannot wait for real orders for everything.",
      "Qualitative methods use judgment: expert opinion, sales team input, market research. Right tool for new products and long horizons where no history exists.",
      "Quantitative methods use history: moving average (average of the last n periods), weighted moving average (recent periods count more), exponential smoothing (each forecast adjusts partway toward the last error), and trend and seasonality adjustments on top.",
      "Good methods match the demand pattern: stable demand suits averages, growing demand needs trend, seasonal demand needs a seasonal index. Using a flat average on seasonal demand guarantees being wrong on a schedule.",
      "Forecast error is the gap between forecast and actual, tracked as a percentage or in units. Error is measured so the method can be improved and so inventory can be sized to it (Video 5).",
      "Forecasts are always wrong because demand contains randomness no method can see in advance. They are still necessary because every supply decision has a lead time. The job is to be less wrong, and to know how wrong you are."
    ],
    "keyTerms": [
      {
        "term": "Forecast",
        "definition": "a data based estimate of future demand for a stated period."
      },
      {
        "term": "Moving average",
        "definition": "a forecast equal to the mean of the most recent n periods of demand."
      },
      {
        "term": "Exponential smoothing",
        "definition": "a forecast method that corrects the last forecast by a fraction of its error."
      },
      {
        "term": "Seasonality",
        "definition": "a demand pattern that repeats on a fixed cycle, such as weekly or yearly."
      },
      {
        "term": "Forecast error",
        "definition": "actual demand minus forecast demand for a period."
      },
      {
        "term": "Demand planning",
        "definition": "the process of turning forecasts, promotions, and market input into one demand number the company plans against."
      }
    ],
    "anchorExample": "Demand runs 90, 100, then 110 over the last three periods. The three period moving average forecast for next period is (90 + 100 + 110) / 3 = 100. The method is smooth by design, which is also why it lags a real trend, arriving late to every change. Now measure the error on a three month teaching example: forecast 100 against actual 105 (error +5), forecast 110 against actual 100 (error -10), forecast 90 against actual 100 (error +10). The miss sizes are 5, 10, and 10; averaged, (5 + 10 + 10) / 3 = 25 / 3, about 8.3 units, the mean absolute deviation. As percentages of actual demand, those misses average near 8 percent. That typical miss is exactly the information inventory planning needs.",
    "walkAway": [
      "Pick a method by demand pattern, not by habit.",
      "Always state a forecast with its error; a forecast with no error figure is an opinion.",
      "Wrong is normal. Unmeasured is the failure."
    ]
  },
  {
    "video": 3,
    "title": "Sourcing and Procurement",
    "youtubeId": null,
    "coreConcepts": [
      "Sourcing is choosing who to buy from; procurement is the day to day act of buying: purchase orders, receiving, payment. Sourcing decisions lock in most of the cost and risk before procurement touches anything.",
      "Supplier selection scores more than price: quality, delivery reliability, lead time, financial health, risk and resilience, and service and communication all belong on the scorecard, weighted by what the item is, and price is judged last, inside total cost of ownership, not as a lone number. Critical and high spend items get the deepest review.",
      "Total cost of ownership (TCO) counts every cost a supplier causes: unit price, freight, inspection, defect and rework cost, the inventory you must hold against late deliveries, administrative time, and the cost of failures that reach your customer.",
      "The cheapest unit price is often the most expensive supplier once defects, lateness, and freight are counted. TCO is how that gets proven instead of argued.",
      "Make or buy: make in house when the capability is core, volume justifies the fixed cost, and control matters; buy when a supplier's scale or expertise beats internal cost, or when demand is too uncertain to own the capacity. The decision is revisited when volume or strategy changes, not made once forever.",
      "Buyers negotiate more than price: lead time, payment terms, minimum order quantities, and flexibility when demand moves are all negotiable and all worth money."
    ],
    "keyTerms": [
      {
        "term": "Sourcing",
        "definition": "the strategic process of selecting suppliers for goods and services."
      },
      {
        "term": "Procurement",
        "definition": "the operational process of ordering, receiving, and paying for goods."
      },
      {
        "term": "Total cost of ownership",
        "definition": "the full cost of buying from a supplier, beyond unit price."
      },
      {
        "term": "Purchase order",
        "definition": "the formal buyer document committing to quantity, price, and terms."
      },
      {
        "term": "Make or buy",
        "definition": "the decision to produce an item internally or purchase it from a supplier."
      },
      {
        "term": "Supplier scorecard",
        "definition": "a weighted rating of supplier performance on cost, quality, delivery, and risk."
      }
    ],
    "anchorExample": "You need 10,000 units. Supplier A quotes 10 dollars a unit; Supplier B quotes 11 dollars a unit. On price alone, A wins by 10,000 dollars: 100,000 against 110,000. Keep going. Freight: A ships from far away at 8,000 dollars for the order; B is nearby at 3,000. Running totals: 108,000 and 113,000. Defects: 5 percent of A's units need rework at 2 dollars each, 500 units times 2 dollars is 1,000 dollars; B runs at 1 percent defects, 100 units times 2 dollars is 200 dollars. Running totals: 109,000 and 113,200. Late deliveries: A's record forces extra safety stock and one emergency rush shipment, 9,000 dollars all in; B is reliable, so that cost is zero. Running totals: 118,000 and 113,200, and the lead flips here. Administration: A's orders need constant chasing, inspections, and paperwork, costed at 4,000 dollars of staff time; B runs clean at 1,000. Final totals: A 122,000, B 114,200. B wins by 7,800 dollars. The supplier that was 10,000 dollars cheaper on price costs 7,800 dollars more in reality. Unit price picked A; TCO picks B, and TCO is right.",
    "walkAway": [
      "Never select a supplier on unit price alone; run the TCO.",
      "Sourcing is the decision, procurement is the execution; confusing them hides bad decisions.",
      "Make or buy turns on capability, volume, and control, and it expires when those change."
    ]
  },
  {
    "video": 4,
    "title": "Production and Operations",
    "youtubeId": null,
    "coreConcepts": [
      "Capacity is a rate: the maximum number of good units a process can produce in a given time, set by its slowest step. A machine that makes 100 units an hour and scraps 20 of them has a capacity of 80, not 100; the scrapped units are waste, not output. Producing to demand above capacity creates backlog, not output.",
      "The bottleneck is the step with the lowest capacity. Only improving the bottleneck raises the line's output; improving any other step adds cost and inventory, not throughput.",
      "Utilization is the share of each station's capacity the line actually uses. The bottleneck runs at 100 percent while every other station waits part of the time, which is how utilization proves where the constraint sits.",
      "Lean basics: value is what the customer pays for; everything else is waste. There are eight classic wastes: overproduction, waiting, transport, overprocessing, inventory, motion, defects, and unused talent. Overproduction tops the list because it creates most of the others: it needs transport, it becomes inventory, and it hides defects until they are expensive.",
      "Pull versus push: a push system produces from a forecast, so each station makes its batch and pushes it forward whether the next step is ready or not. A pull system works the other way: nothing is made until the next step signals it needs it, often with a simple card called a kanban. Pull exposes problems instead of burying them under inventory.",
      "Quality at the source means catching and fixing a defect at the step that made it, not at final inspection. A defect caught where it is made might cost 1 dollar to fix, about 10 at final inspection, and 100 or more once the customer catches it. Error proofing, called poka yoke, builds the process so the defect cannot happen, and jidoka gives the operator the authority to stop the line when a defect does appear.",
      "Make to stock builds to forecast and ships from inventory: fast delivery, stock risk. Make to order builds after the order arrives: no finished stock, long customer wait. Most real operations mix the two somewhere in the middle. (Extra reading beyond the video.)",
      "Small batches and short changeovers are what make lean possible: they cut the cost of switching products, which cuts the pressure to run large batches, which cuts inventory. (Extra reading beyond the video.)"
    ],
    "keyTerms": [
      {
        "term": "Capacity",
        "definition": "the maximum number of good units a process can produce in a given time."
      },
      {
        "term": "Bottleneck",
        "definition": "the lowest capacity step, which sets the output of the whole process."
      },
      {
        "term": "Throughput",
        "definition": "the rate at which finished, good units actually come out the end of a process."
      },
      {
        "term": "Utilization",
        "definition": "the share of a station's capacity the line actually uses."
      },
      {
        "term": "Lean",
        "definition": "a method focused on removing activity the customer does not value."
      },
      {
        "term": "Pull",
        "definition": "producing only when the next step signals it needs work; the opposite of push, which produces from a forecast."
      },
      {
        "term": "Kanban",
        "definition": "a simple card used as the signal in a pull system that the next step needs work."
      },
      {
        "term": "Quality at the source",
        "definition": "detecting and correcting defects where they occur."
      },
      {
        "term": "Poka yoke",
        "definition": "error proofing; building the process so a defect cannot happen, like a fixture that only accepts a part the right way round."
      },
      {
        "term": "Jidoka",
        "definition": "the principle that an operator has the authority to stop the line when a defect appears."
      },
      {
        "term": "Make to stock / make to order",
        "definition": "building to forecast / building only after an order. (Extra reading beyond the video.)"
      }
    ],
    "anchorExample": "Three stations run at 120, 80, and 100 units per hour. Throughput is 80 units per hour, set by Station B, the bottleneck, so one 8 hour shift turns out 80 times 8, which is 640 good units. Now utilization, the share of each station's capacity the line actually uses. Station A runs at 80 divided by 120, which is 67 percent. Station C runs at 80 divided by 100, which is 80 percent. Station B runs at 80 divided by 80, which is 100 percent; it never rests, which is exactly why it is the constraint. Demand is 700 units per shift. Overtime at Station A cannot fix the shortfall, because A is not the problem. One extra hour at Station B adds 80 units and takes the shift to 720, and that is the only hour that helps. Practice example (separate from the video): a line has three stations with capacities of 12, 7, and 10 units per hour. Line capacity is 7 units per hour, the bottleneck's rate, so an 8 hour shift tops out at 56 units no matter how fast stations one and three run. Speeding station one to 15 per hour changes output by zero units and only piles up work in front of station two.",
    "walkAway": [
      "Find the bottleneck first; it is the only improvement that raises output.",
      "Pull produces only what the next step signals for; push buries problems under inventory.",
      "A defect costs about 1 dollar at the step that made it, about 10 at final inspection, and 100 or more at the customer."
    ]
  },
  {
    "video": 5,
    "title": "Inventory Management",
    "youtubeId": null,
    "coreConcepts": [
      "Inventory exists for four reasons, in the order the video names them. First, uncertainty: demand surprises you and suppliers run late, so stock absorbs the shock. Second, decoupling: inventory between two steps lets each step keep working when the other one stops, so one breakdown does not freeze the whole chain. Third, batching economics: ordering and shipping are cheaper in larger lots, so some stock exists because buying one at a time would cost more. Fourth, seasonality: a swimsuit maker builds stock in winter because the factory cannot triple its speed in June. Stock is a buffer against a real problem, not a mistake by default, and every unit should be able to answer which of the four reasons it is there for.",
      "Safety stock is the stock type the video names: a deliberate buffer held for demand spikes and late deliveries during the time you are waiting for the next order to arrive. Cycle stock (the working quantity used up between replenishments) and pipeline stock (goods ordered and in transit) are extra reading beyond the video.",
      "Holding inventory costs money: the warehouse space, the insurance, the spoilage and obsolescence, and the interest on the cash trapped in the boxes, often estimated at 20 to 30 percent of the inventory value per year. (Handling and shrinkage are extra reading beyond the video.) Ordering also costs money: each order carries a fixed cost in the paperwork, the receiving, the setup, and the delivery fee. Inventory policy is the balance of those two costs against the cost of a stockout.",
      "EOQ, the economic order quantity, is the order size that minimizes ordering cost plus holding cost. Order too often and ordering cost dominates; order too much at once and holding cost dominates.",
      "Safety stock is the buffer you choose on purpose for spikes and late deliveries. How much is enough depends on two things: how variable your demand and lead time are, and how painful a stockout is. More safety stock means fewer stockouts and happier customers, and more cash parked on the shelf. There is no universal right answer, only a service level you choose on purpose instead of by accident.",
      "The reorder point is when to order: expected demand during lead time, plus safety stock. (Extra reading beyond the video: the video answers when to reorder with the safety stock logic above and never uses the reorder point term or formula.)",
      "Inventory turns measure how many times a year you sell through your entire inventory: cost of goods sold divided by average inventory. Higher turns mean less cash sitting in stock for the same sales, if service holds."
    ],
    "keyTerms": [
      {
        "term": "Cycle stock",
        "definition": "inventory consumed between one replenishment and the next. (Extra reading beyond the video.)"
      },
      {
        "term": "Safety stock",
        "definition": "reserve inventory held against demand or lead time variability."
      },
      {
        "term": "Pipeline stock",
        "definition": "inventory that has been ordered and is in transit. (Extra reading beyond the video.)"
      },
      {
        "term": "Holding cost",
        "definition": "the cost of carrying one unit of inventory for a year."
      },
      {
        "term": "EOQ",
        "definition": "the order quantity minimizing total ordering plus holding cost."
      },
      {
        "term": "Reorder point",
        "definition": "the inventory level that triggers a new order. (Extra reading beyond the video.)"
      },
      {
        "term": "Service level",
        "definition": "the level of protection you choose on purpose: how reliably you intend to meet demand from stock instead of stocking out. (The precise probability definition is extra reading beyond the video.)"
      },
      {
        "term": "Inventory turns",
        "definition": "cost of goods sold divided by average inventory, per year."
      }
    ],
    "anchorExample": "Annual demand 12,000 units, ordering cost 50 per order, holding cost 2 per unit per year. EOQ = square root of (2 x 12,000 x 50 / 2) = square root of 600,000, about 775 units per order, roughly 15.5 orders a year. At that quantity the two costs meet: annual ordering cost is about 775 (15.5 orders x 50) and annual holding cost is about 775 (average inventory of about 388 units x 2), for a total near 1,550 a year. Order 200 at a time and ordering cost balloons; order 2,000 at a time and the warehouse is paying to hold stock for months. Second worked example (from the video): inventory turns. A retailer has a cost of goods sold of 8 million dollars and holds average inventory worth 2 million dollars. 8 million divided by 2 million equals 4, so the inventory turns 4 times a year. In days: 365 divided by 4 is about 91 days, so the average item sits for roughly 3 months before it sells. Whether 4 turns is good depends on the business: a grocer might turn stock 12 or more times a year, while a furniture store turns far slower and survives. The point of the metric is the trend and the comparison.",
    "walkAway": [
      "Inventory is a priced buffer against variability and lead time, not waste by definition.",
      "When to reorder is answered with safety stock logic: hold a deliberate buffer for demand spikes and late deliveries during the wait for the next order, sized by how variable demand and lead time are and by how painful a stockout is.",
      "Every service level is bought with stock; state the price when you choose the level."
    ]
  },
  {
    "video": 6,
    "title": "Warehousing and Distribution",
    "youtubeId": null,
    "coreConcepts": [
      "A warehouse does seven jobs, in order: receive, inspect, put away, store, pick, pack, and ship, and storage is only one of them. Receiving takes goods off the truck and counts them, because every error accepted there poisons everything downstream. Inspection checks quality and condition before the goods join the stock. Put away moves each item to a chosen location. Picking pulls items for an order. Packing protects the order and gets the label right. Shipping loads the right truck at the right time. One more flow runs the other way: returns, which arrive messy, need inspection, and must get back to stock, to repair, or to disposal fast, because a returned item sitting in a corner is value leaking away.",
      "Put away is a chosen location, not a shelf that happens to be free: fast moving items go near the shipping end, in the golden zone between knee and shoulder height, so pickers move fast and get hurt less. Picking is usually the most labor heavy step in the building, which is why layout and location choices matter so much.",
      "Storage versus flow is the big fork in warehouse design. A warehouse is not a storage closet with a forklift; it is the machine that turns a factory's big, early, far away output into the small, on time delivery a customer actually wants. Traditional storage holds inventory until orders call for it, which suits steady, unpredictable demand, because the stock is there when the order lands. Cross docking is the opposite instinct: goods arrive on one truck, get sorted on the dock, and leave on another truck the same day, sometimes within hours, never entering the racks at all. Cross docking fits when demand is predictable and the outbound orders are known in advance, like groceries flowing to stores that have already been promised specific quantities. If demand is a surprise, stock has to sit ready, and storage earns its rent.",
      "Location and network decisions trade transport cost against inventory and service. One central warehouse means one set of facility costs and one pool of inventory, which is efficient, but customers far away wait days and every delivery is a long, expensive drive. More locations put stock closer to customers (faster delivery, cheaper trips), but each site adds facility and staffing cost and must hold its own stock and its own safety buffer, so splitting one pool of stock across more sites raises total safety stock, because each site must protect itself against its own bad week. The design question is never what is cheapest; it is what the customer values enough to pay for, the lowest cost or the fastest promise.",
      "Facilities lean toward different jobs: a distribution center emphasizes flow and fast picking, a fulfillment center picks individual customer orders, a storage warehouse holds slow stock cheaply. (Extra reading beyond the video: the video uses warehouse throughout and makes none of these distinctions.)",
      "The square root law puts a formula on the split inventory effect: splitting the same demand across more stocking locations raises total safety stock roughly with the square root of the location count, all else equal. (Extra reading beyond the video: the video teaches the effect in plain words and never names or formulas it.)"
    ],
    "keyTerms": [
      {
        "term": "Put away",
        "definition": "moving received goods into their chosen storage location."
      },
      {
        "term": "Golden zone",
        "definition": "the shelf band between knee and shoulder height, where fast moving items belong so pickers move fast and get hurt less."
      },
      {
        "term": "Cross-docking",
        "definition": "moving goods from inbound to outbound transport the same day, without entering storage."
      },
      {
        "term": "Returns",
        "definition": "goods coming back from customers, which need inspection and a fast route back to stock, to repair, or to disposal."
      },
      {
        "term": "Picking",
        "definition": "retrieving items from storage to fill an order, usually the most labor heavy step in the building."
      },
      {
        "term": "Network design",
        "definition": "deciding how many facilities to run and where to put them."
      },
      {
        "term": "Distribution center",
        "definition": "a facility built for fast flow of goods to stores or customers. (Extra reading beyond the video.)"
      },
      {
        "term": "Square root law",
        "definition": "total safety stock grows with the square root of the number of stocking locations. (Extra reading beyond the video.)"
      }
    ],
    "anchorExample": "One warehouse versus two, one year of invented costs. Option one, a single central warehouse: facility and staffing cost 80,000 dollars a year, inventory holding cost is 100,000 dollars because all the stock and safety stock sit in one pool, and delivery transport costs 180,000 dollars because the average trip is long. Total: 80,000 plus 100,000 plus 180,000 equals 360,000 dollars a year, and the average customer waits 3 days. Option two, two warehouses near the two biggest customer clusters: facility and staffing rise to 130,000 dollars, inventory holding rises to 140,000 dollars because the split pools each carry their own safety buffer, and delivery transport falls to 110,000 dollars because the average trip is now short. Total: 130,000 plus 140,000 plus 110,000 equals 380,000 dollars a year, and the average customer waits about a day and a half. The honest conclusion is not that two warehouses are better; it is that two warehouses cost 20,000 dollars more per year and buy delivery that is twice as fast. If customers will switch suppliers over that wait, the 20,000 is cheap; if they will not, it is waste with a nice map. Extra reading (beyond the video): the square root law, worked. One distribution center holds 1,000 units of safety stock for a product. Split the same total demand across four centers and total safety stock rises to about 1,000 x the square root of 4, roughly 2,000 units, because each site must protect itself against its own demand swings. The four site network may still win on delivery speed; the point is that the extra 1,000 units are part of its true price.",
    "walkAway": [
      "Warehouses are flow machines; judge them on speed and accuracy, not fullness.",
      "Cross docking flows predictable goods straight through in hours, while storage holds stock for demand you cannot predict.",
      "Every added location buys service with inventory and fixed cost. Name both sides of the trade.",
      "Measure the network the way the customer feels it: delivery time and reliability, not just cost per box, because the cheapest network that customers leave is the most expensive one of all."
    ]
  },
  {
    "video": 7,
    "title": "Transportation and Logistics",
    "youtubeId": null,
    "coreConcepts": [
      "The five modes: ocean (the cheapest way to move large volumes across continents, and the slowest), air (the fastest mode and the most expensive per kilogram, for products that are light, valuable, urgent, or quick to lose value), rail (heavy freight over land at a cost below trucking for long distances, with better capacity than a single truck, but limited by fixed routes and terminals, so the first and last stretch usually still need a truck), truck (the most flexible mode, picking up and delivering almost anywhere, the backbone of short and medium distance delivery), and pipeline (the specialist: liquids and gases moved continuously at low cost once built, serving fixed points and almost nothing else). Intermodal combines modes, most often container by ship or rail for the long stretch and truck at both ends; the container stays sealed while the transport changes, which cuts handling, damage, and delay.",
      "Mode choice is cost versus speed versus reliability versus capacity, matched to the product: value density, perishability, and how much a day of delay costs decide the mode more than habit does. On cost per unit, ocean and pipeline sit at the bottom, rail comes next, trucking sits in the middle, and air sits far above the rest. On speed, air wins by days, trucking wins on flexible short routes, rail is steady, and ocean is measured in weeks.",
      "On reliability, every mode fails differently: ocean faces port congestion, rail faces network bottlenecks, trucking faces driver shortages and traffic, and air faces tight capacity when everyone wants speed at once. There is no best mode; there is only the mode whose strengths match this shipment and whose weaknesses you can survive.",
      "Time in transit is inventory: goods in transit are cash sitting still, stock the company has paid for and cannot sell, so the freight rate is not the whole cost of the mode. Count the holding cost of the wait and the sales the wait can destroy. (Extra reading beyond the video: the term pipeline stock names goods in transit; the video teaches the idea without the term.)",
      "Freight cost drivers: distance, weight and volume, fuel, backhaul availability, and how much handling the shipment needs. Consolidating shipments is the standard lever: fuller trucks cost less per unit. (Extra reading beyond the video.)",
      "Incoterms are the standard three letter rules (set by the International Chamber of Commerce) that state, for a shipment, who arranges and pays for transport at each stage and the exact point where risk passes from seller to buyer.",
      "Two terms show the whole range. Under FOB (Free On Board), common for ocean freight, the seller pays to get the goods loaded onto the ship at the origin port; once the goods are on board, risk passes to the buyer, and from that moment the buyer pays the main freight and insurance, so damage on the ocean leg is the buyer's problem. Under DDP (Delivered Duty Paid) the seller carries almost everything: transport, insurance, export and import clearance, and the import duties and taxes, keeping the risk until the goods arrive at the named destination ready for unloading. FOB gives the buyer control of shipping and usually a clearer view of freight cost; DDP gives the buyer simplicity and gives the seller the customs headache.",
      "EXW (Ex Works) sits beyond FOB at the buyer heavy end of the range: the buyer takes nearly everything from the seller's door. (Extra reading beyond the video: the video teaches FOB and DDP only.)",
      "Neither FOB nor DDP is better. What matters is that both sides price the same term, because comparing one quote on FOB with another on DDP compares two different jobs."
    ],
    "keyTerms": [
      {
        "term": "Mode",
        "definition": "a category of transport: truck, rail, air, ocean, or pipeline."
      },
      {
        "term": "Intermodal",
        "definition": "one shipment moved by two or more modes, the container staying sealed while the transport changes."
      },
      {
        "term": "Lead time variability",
        "definition": "how much arrival times swing around their average. (Extra reading beyond the video.)"
      },
      {
        "term": "Freight consolidation",
        "definition": "combining shipments to fill capacity and cut per unit cost. (Extra reading beyond the video.)"
      },
      {
        "term": "Incoterms",
        "definition": "standard rules defining buyer and seller duties, costs, and risk in a shipment."
      },
      {
        "term": "FOB / DDP",
        "definition": "the two Incoterms the video teaches: FOB splits cost and risk at the point the goods are on board at the origin port; DDP places nearly all duty on the seller through delivery at the named destination, taxes included."
      },
      {
        "term": "EXW",
        "definition": "the buyer takes nearly all cost and risk from the seller's premises. (Extra reading beyond the video.)"
      }
    ],
    "anchorExample": "A company is launching smart sensors: a shipment of 1,000 units, each unit earning 70 dollars of margin after product cost. Ocean freight costs 1,800 dollars and takes 33 days. Air freight costs 8,400 dollars and takes 3 days. The freight buyer stops there and picks the ship, but the time difference is 30 days. Demand during the launch is 6 units a day, so 30 extra days in transit puts 180 sales at risk: 180 times 70 dollars equals 12,600 dollars of margin the company may never recover, because a launch customer who finds an empty shelf often buys a rival product instead. Now count the cash sitting still: the shipment cost 120,000 dollars to make, and at a 24 percent annual holding cost, 30 extra days of waiting costs 120,000 times 0.24 times 30 divided by 365, about 2,367 dollars. Ocean totals 1,800 in freight, plus 2,367 in holding cost, plus 12,600 in lost margin: 16,767 dollars. Air totals 8,400 in freight, plus about 237 dollars of holding cost for its 3 days, about 8,637 dollars, and the shelves stay stocked. Air wins this shipment by roughly 8,130 dollars, even though its freight bill was more than four times higher. Change the product and the answer flips: ship heavy furniture with steady demand and ocean wins easily, because waiting costs little and air freight would be enormous. The lesson is total cost, never freight cost alone. Extra reading (beyond the video): a practice example on holding cost alone. A shipment worth 100,000 dollars is in transit. At a 20 percent annual holding cost rate, each day in transit costs about 100,000 x 0.20 / 365, roughly 55 dollars. Choosing a mode that takes 28 days longer costs about 1,534 dollars in holding cost alone, before stockout risk. Slow freight is only cheaper if the rate saving beats that number. (This example counts holding cost only; the video's anchor example counts lost margin as well.)",
    "walkAway": [
      "Pick the mode by the product and the cost of a day of delay, not by the freight rate alone.",
      "Transit time is inventory, and inventory has a daily price: count holding cost and lost sales before you choose.",
      "An Incoterm is a contract about cost and risk at each handoff; quote one in every international deal.",
      "Both sides must price the same Incoterm: an FOB quote and a DDP quote are two different jobs, not two prices for one job."
    ]
  },
  {
    "video": 8,
    "title": "Supply Chain Data and KPIs",
    "youtubeId": null,
    "coreConcepts": [
      "A KPI is a metric tied to a decision. A metric nobody acts on is decoration; every core metric in this video exists because a specific decision changes when it moves. A customer does not experience your average; they experience the one delivery that was late, short, damaged, or billed wrong.",
      "The perfect order rate is the headline metric. A perfect order arrives on time, complete, in good condition (undamaged), and with correct paperwork (documentation and invoicing). Miss any one of the four and the order is not perfect. The rate multiplies the success rate of each part: 0.96 on time x 0.98 complete x 0.99 undamaged x 0.99 correct paperwork = about 92.2 percent, so nearly 8 orders in every 100 failed the customer in at least one way, even though every single part reported a score that sounded strong.",
      "The cash conversion cycle is the clock that measures how long your money is trapped. Days inventory outstanding (DIO) is how long stock sits before it sells; days sales outstanding (DSO) is how long you wait to be paid after the sale; days payables outstanding (DPO) is how long you take to pay your suppliers, and this one gives time back. The formula is DIO + DSO - DPO. Stretching supplier payments improves the number on paper, but push too far and suppliers raise prices, cut priority, or fail: a better cycle built by squeezing a weak supplier is borrowed strength, not health.",
      "Forecast accuracy compares the forecast with what actually sold. One common method takes the absolute error, divides it by actual demand, and subtracts from one. Teams define this metric in different ways, so the definition must be written down and kept constant, or every review meeting argues about arithmetic instead of demand.",
      "Inventory turns measure how often stock sells through in a year: cost of goods sold divided by average inventory. Higher turns mean less cash parked in inventory, but chase turns too hard and one demand spike empties the shelf.",
      "Metrics trade against each other: every metric has a failure mode when you push it alone. These numbers are read together, never as trophies.",
      "A vanity metric looks impressive and changes no decision: total orders shipped says nothing without the rate that arrived perfect, and total inventory value says nothing without turns and stockout data beside it. A useful dashboard shows a small set of rates, each against a target, each with a trend, each owned by a named person. It splits results by customer, channel, or region, because a healthy average can hide one failing segment. It mixes outcome metrics, like the perfect order rate, with early warnings, like forecast error rising or a supplier slipping this week. And every number on it can be traced to a source and a definition. If a metric cannot trigger a decision, it does not belong on the main screen.",
      "Data habits that make the numbers trustworthy: define every metric once, in writing, with the formula and the owner; use one source of truth for each data set, because two systems that disagree create meetings, not answers; keep product, supplier, and location codes consistent, since one item under two codes is invisible inventory; record the reason for exceptions while they are fresh, because a spike without a story gets explained by guesswork later; check outliers before you present them, because one data entry error can send a team chasing a problem that never happened; and review on a fixed rhythm, weekly for operations and monthly for the bigger picture.",
      "More data habits: record at the source, timestamp everything, and fix bad records instead of working around them. Bad data compounds quietly: a wrong stock record produces a wrong reorder, a stockout, and an expedite, in that order. (Extra reading beyond the video.)"
    ],
    "keyTerms": [
      {
        "term": "KPI",
        "definition": "a key performance indicator, a metric tied to a decision and a target."
      },
      {
        "term": "Perfect order rate",
        "definition": "the percentage of orders that arrive on time, complete, undamaged, and with correct paperwork, calculated by multiplying the success rate of each of the four parts."
      },
      {
        "term": "Cash conversion cycle",
        "definition": "DIO + DSO - DPO; the number of days the company's own cash funds the chain."
      },
      {
        "term": "Days inventory outstanding (DIO)",
        "definition": "how long stock sits before it sells."
      },
      {
        "term": "Days sales outstanding (DSO)",
        "definition": "how long the company waits to be paid after the sale."
      },
      {
        "term": "Days payables outstanding (DPO)",
        "definition": "how long the company takes to pay its suppliers."
      },
      {
        "term": "Forecast accuracy",
        "definition": "one minus the absolute forecast error divided by actual demand (one common method; the definition must be written down and kept constant)."
      },
      {
        "term": "Inventory turns",
        "definition": "cost of goods sold divided by average inventory, per year."
      },
      {
        "term": "Vanity metric",
        "definition": "a metric that looks impressive and changes no decision."
      },
      {
        "term": "System of record",
        "definition": "the single agreed source for a given piece of data; the video calls it one source of truth."
      },
      {
        "term": "Days of inventory on hand",
        "definition": "365 divided by turns. (Extra reading beyond the video: this is the notes' name for a quantity the script uses without naming it, as DIO inside the cash conversion cycle and as the days figure derived from the turns example.)"
      },
      {
        "term": "On-time in-full (OTIF)",
        "definition": "percentage of orders delivered complete on the promised date. (Extra reading beyond the video: OTIF covers only two of the four perfect order components, on time and complete; the video teaches the perfect order rate and never uses the term OTIF.)"
      },
      {
        "term": "Fill rate",
        "definition": "percentage of demand satisfied immediately from stock. (Extra reading beyond the video: the script never names fill rate; its nearest relative in the video is the completeness component of the perfect order, which is an order level measure, not a demand fill measure.)"
      }
    ],
    "anchorExample": "The perfect order multiplication: 96 percent of orders arrive on time, 98 percent are complete, 99 percent arrive undamaged, and 99 percent are documented correctly. Work it through: 0.96 x 0.98 = 0.9408; x 0.99 = 0.9314, rounded; x 0.99 = 0.9221, rounded. The perfect order rate is 92.2 percent. The cash conversion cycle: inventory sits for 55 days (DIO), customers pay in 38 days (DSO), and the company pays suppliers in 44 days (DPO): 55 + 38 - 44 = 49 days of the company's own cash funding the chain. Inventory turns: cost of goods sold of 12 million dollars against average inventory of 2 million dollars gives 6 turns, and 365 / 6 means stock sits about 61 days on average. Forecast accuracy: forecast 1,200 units, sell 1,000, and the error is 200; 200 / 1,000 is 20 percent error, so accuracy is 80 percent. Extra reading (beyond the video): a practice example on turns at a smaller scale. Cost of goods sold of 1,200,000 dollars against average inventory of 300,000 dollars gives 4 inventory turns, and 365 / 4, about 91 days of stock on hand. (The video's anchor example works 6 turns on inputs ten times larger; this case is kept for comparison practice.)",
    "walkAway": [
      "Every KPI must be wired to a decision, or it gets cut from the dashboard.",
      "The perfect order rate multiplies, so strong parts can still produce a weak whole.",
      "The cash conversion cycle counts the days your money is trapped, and inventory turns count how hard your stock is working.",
      "Read the scoreboard as a set; single metrics pushed alone fail, and a dashboard earns its place only when every number on it can change a decision."
    ]
  },
  {
    "video": 9,
    "title": "Risk, Resilience, and Sustainability",
    "youtubeId": null,
    "coreConcepts": [
      "Disruption families: disruptions come in six families, and each family breaks the chain in a different place. Natural events (floods, storms, earthquakes) destroy capacity and transport routes at the same time. Geopolitical events (wars, sanctions, new tariffs) can make a legal supplier unusable overnight. Supplier failure is quieter: a bankruptcy, a factory fire, or a quality collapse at one company you depend on. Demand shocks break the plan from the other direction, when customers suddenly buy far more or far less than the forecast. Logistics failures clog ports, close canals, and strand containers in the wrong continent. Cyber and quality failures stop companies from the inside, freezing systems or forcing recalls of product already sold.",
      "Efficiency and resilience trade off: single sourcing, lean inventory, and one mega facility minimize normal day cost and maximize exposure to the bad day. Resilience is the work you do before that week, while the spreadsheet still says everything is fine; it is bought in advance, with redundancy that looks wasteful until it is used.",
      "Single sourcing concentrates all of that risk into one point. It earns volume discounts, simpler communication, and a deeper relationship, and it also means one fire, one strike, one failed audit, or one export ban stops your supply completely.",
      "The danger hides in tiers you cannot see: you may buy from three suppliers who all depend on the same single source for one raw material. On paper you are diversified; in reality one failure reaches you three times at once. Ask two questions about every critical input. If this source stopped tomorrow, how long could we keep shipping? And how long would a replacement take to approve and deliver? If the second answer is longer than the first, you have found a gap that no discount can justify leaving open.",
      "The four resilience moves: dual sourcing qualifies a second supplier before you need one, even if it only carries part of the volume; buffers hold extra stock of the items whose absence stops everything, sized by how long recovery would take, not by habit; nearshoring moves some supply closer to the customer, trading a higher unit price for shorter routes and fewer border risks; and visibility and options: know where inventory actually is, and hold alternate routes you can switch to.",
      "None of these moves is free, so price the protection honestly: work out what the failure would cost, weight it by its chance of happening, and compare that expected loss with the premium, the way the anchor example below does.",
      "Ethics and sustainability failures become supply chain failures through ordinary business mechanics. Goods made with forced labor can be detained at the border, and your inventory becomes evidence instead of product. A supplier with unsafe conditions gets shut down after an accident or an inspection, and your backup plan turns out to be the same labor model at a different address. False environmental claims bring fines, forced relabeling, and lost retail listings, which are demand and supply problems at the same time. And when any of this becomes public, customers and big buyers do not wait for the court case to end; they switch, and rebuilding that trust takes longer than rebuilding a shipping route. Treating people and the environment properly is not separate from running a reliable chain; it is one of the ways a chain stays reliable.",
      "More resilience strategies: geographic spread of suppliers and facilities, qualified backup suppliers kept warm with small orders, and visibility into tier 2 suppliers, where many disruptions start unseen. (Extra reading beyond the video: the video's geographic move is nearshoring, which pulls supply closer, where geographic spread pulls it apart, so the two are different trades, not the same advice. The kept warm backups and the prioritization rule behind them, protect what stops the line first and let resilience budgets follow impact, not anxiety, are also beyond the video.)",
      "Sustainability as measurement: emissions by scope (scope 1 direct, scope 2 purchased energy, scope 3 everything else, including suppliers and transport, usually the largest), packaging, waste, and labor conditions in the tiers; and the evidence standard that claims about wages, safety, and environmental performance in supplier factories are checkable against audits, regulator findings, and court records, so a claim with no data behind it is treated as unproven, whoever makes it. (Extra reading beyond the video: the video teaches this ground through the failure mechanics above and never names the scopes or states an evidence standard. The evidence over statements standard is the standard of the CareerStack ethics series.)"
    ],
    "keyTerms": [
      {
        "term": "Disruption",
        "definition": "an unplanned event that stops or degrades flow in the chain."
      },
      {
        "term": "Resilience",
        "definition": "the ability to absorb a disruption and keep serving customers; the work you do before the bad week arrives."
      },
      {
        "term": "Dual sourcing",
        "definition": "buying a critical input from two qualified suppliers."
      },
      {
        "term": "Nearshoring",
        "definition": "moving some supply closer to the customer, trading a higher unit price for shorter routes and fewer border risks."
      },
      {
        "term": "Expected loss",
        "definition": "the cost of a disruption multiplied by its chance of happening in a given year; the figure resilience spending is honestly compared against."
      },
      {
        "term": "Single point of failure",
        "definition": "one node whose failure stops the whole chain. (Extra reading beyond the video: the script teaches this idea, one fire, strike, failed audit, or export ban stopping supply completely, and the hidden tier behind it, without using this term.)"
      },
      {
        "term": "Scope 1, 2, 3 emissions",
        "definition": "direct emissions / emissions from purchased energy / all other emissions in the value chain. (Extra reading beyond the video.)"
      },
      {
        "term": "Greenwashing",
        "definition": "environmental or ethical claims that the underlying evidence does not support. (Extra reading beyond the video.)"
      }
    ],
    "anchorExample": "A company buys 100,000 components a year from one overseas supplier at 10 dollars each. A second, closer supplier charges 10 dollars and 60 cents. The company gives the second supplier 30 percent of the volume: 30,000 units times the extra 60 cents equals 18,000 dollars a year. That premium is the visible cost of the insurance, and it is the only number most meetings discuss. Now price the event it protects against. The company ships about 1,923 units a week (100,000 divided by 52 weeks), so a three week stop at the single supplier halts about 5,769 units of output. At 25 dollars of margin per unit, that stop costs about 144,225 dollars in lost contribution, before refunds, penalties, or customers who never return. Even if a stop like that had only a 20 percent chance in a given year, the expected loss is about 28,845 dollars. Paying 18,000 to remove most of a 28,845 dollar expected loss is not waste; it is arithmetic. Resilience does not need to survive every disaster; it needs to cost less than the failures it realistically prevents. Extra reading (beyond the video): a practice example on cover stock. A part is used at 1,000 units a day and only one supplier makes it, on a 14 day lead time. Fourteen days of cover stock is 14,000 units. That stock is the price of surviving a two week supplier outage with no second source. Dual sourcing at a 70 / 30 split is the alternative price: the 30 percent supplier keeps product flowing and is already qualified to ramp. Watch the mirror trap before comparing the two examples: this 70 / 30 split is the mirror image of the anchor example's 30 percent share to the second supplier, and the two are easy to mistake for the same plan. This example also prices resilience in units of stock only; it never prices the premium or the failure in dollars, which is the comparison the anchor example makes.",
    "walkAway": [
      "Name the disruption family before choosing the defense; each family breaks a different link.",
      "Efficiency is what a chain earns on a calm day, and resilience is what it keeps on a bad one. Single sourcing is a bet, so price the failure before you accept the discount.",
      "Ask the two questions about every critical input: how long could we keep shipping, and how long would a replacement take to approve and deliver? If the second answer is longer, the gap is open.",
      "Ethics and sustainability are operational: the failure that starts in a factory or a river ends at your loading dock."
    ],
    "closing": {
      "heading": "Where this course goes next: the projects",
      "body": "You now have the map of this certificate: how chains are designed, how inventory and demand work, how freight is chosen, how performance is measured, and how chains break and recover. Knowledge becomes proof when you use it on real data, and that is what the CareerStack projects are for. Map the Nike supplier network and you will practice the sourcing and risk questions from this video on a real global footprint. Compare inventory efficiency at J&J and Pfizer and you will calculate the turns and cash measures from Video 8 with real reported figures. Work the Walmart demand data and you will test forecasting judgment against hundreds of thousands of real sales records. Pick one, and build the portfolio piece that proves you can do this work, not just describe it."
    }
  }
];

export const FOUNDATIONS_ASSESSMENTS: Assessment[] = [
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
        "prompt": "A grocery chain runs a one week promotion on pasta sauce and forgets to tell its distributor. Store orders jump 30 percent for one week, the distributor orders 60 percent more from the manufacturer just in case, and the manufacturer books extra production for a demand spike that was never real. What is this pattern called, and what caused it?",
        "options": [
          "The bullwhip effect, caused by each tier reacting to distorted order signals instead of true end demand",
          "Safety stock, caused by the manufacturer holding too little inventory",
          "Cross-docking, caused by the distributor moving product too quickly",
          "Forecast bias, caused by the grocery chain using the wrong forecasting method"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Scenario",
        "video": 1,
        "prompt": "A carmaker buys finished seats from a supplier, which buys seat frames from a steel processor, which buys raw steel from a mill. The carmaker's supply chain team wants to map disruption risk. Which statement is correct?",
        "options": [
          "The steel mill is a tier 1 supplier because it supplies the most basic material",
          "The seat supplier is tier 1, the frame maker is tier 2, and the mill is tier 3, and risk can hide at any tier",
          "Only tier 1 suppliers matter for risk because the carmaker has no contract with the others",
          "Tiers are counted downstream, so the car dealer is tier 1"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Data",
        "video": 2,
        "prompt": "A planner forecast 1,000 units for June. Actual demand was 1,250 units. What are the forecast error and the absolute percentage error for June?",
        "options": [
          "Error of 250 units and absolute percentage error of 20 percent",
          "Error of 250 units and absolute percentage error of 25 percent",
          "Error of minus 250 units and absolute percentage error of 2.5 percent",
          "Error of 25 units and absolute percentage error of 20 percent"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Data",
        "video": 2,
        "prompt": "Monthly demand for a product was: April 90 units, May 120 units, June 150 units. Using a simple 3 month moving average, what is the forecast for July?",
        "options": [
          "110 units",
          "120 units",
          "130 units",
          "150 units"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Scenario",
        "video": 2,
        "prompt": "A sales team consistently forecasts 15 to 20 percent above actual demand, quarter after quarter, because higher forecasts help them hit their pipeline targets. Actual demand itself is fairly stable. What is the best diagnosis?",
        "options": [
          "The forecast has random error, so the team should just add more safety stock",
          "The forecast is biased, so the fix is to address the incentive and measure bias, not just average error",
          "The forecast is fine, because forecasting high is always safer than forecasting low",
          "The team should switch to a moving average, which removes all bias automatically"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Data",
        "video": 3,
        "prompt": "A buyer compares two suppliers for 1,000 units. Supplier A: price 50 dollars per unit, shipping 4,000 dollars, expected defect and rework cost 3,000 dollars. Supplier B: price 54 dollars per unit, shipping 2,000 dollars, expected defect and rework cost 500 dollars. Using total cost of ownership, which supplier is cheaper and by how much?",
        "options": [
          "Supplier A, by 4,000 dollars",
          "Supplier B, by 500 dollars",
          "Supplier B, by 4,500 dollars",
          "They cost exactly the same"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "A bakery chain can buy bread mix from a supplier for 2.10 dollars per unit, or make it in house at a variable cost of 1.40 dollars per unit plus 14,000 dollars per year in fixed equipment and supervision costs. Expected volume is 30,000 units per year. What should the chain do, based on these numbers?",
        "options": [
          "Buy, because the purchase price per unit is lower than the in house variable cost",
          "Make, because total in house cost is 56,000 dollars versus 63,000 dollars to buy",
          "Buy, because fixed costs should never be counted in a make or buy decision",
          "Make, because in house production is always higher quality"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which of the following is an example of the information flow in a supply chain, as opposed to the flow of goods or money?",
        "options": [
          "A truck delivering finished laptops to a retail distribution center",
          "A retailer sending point of sale data and a rolling forecast to its supplier",
          "A supplier invoicing a manufacturer for delivered components",
          "A customer paying a retailer by card at checkout"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "A forecaster says: \"Our forecasts are always wrong, so we should stop forecasting and just react to orders as they arrive.\" What is the strongest response from the course material?",
        "options": [
          "Correct, because a wrong forecast has no planning value",
          "Wrong, because capacity, purchasing, and hiring decisions have lead times, so the business needs a forward estimate even if it is imperfect, and it should plan around the error",
          "Correct, because reacting to orders removes the bullwhip effect entirely",
          "Wrong, because a good forecasting method can be made 100 percent accurate with enough data"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "A purchasing manager picks a supplier mainly because it quoted the lowest unit price, without checking tooling fees, delivery reliability, or defect rates. Which course idea has the manager ignored?",
        "options": [
          "The bullwhip effect",
          "Economic order quantity",
          "Total cost of ownership",
          "Cross-docking"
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
        "prompt": "A bottling plant can fill 1,000 bottles per hour, cap 800 per hour, and label 1,200 per hour. The plant manager wants to raise total output and proposes buying a second filler. What is the correct diagnosis?",
        "options": [
          "The filler is the bottleneck, so a second filler raises plant output to 1,600 per hour",
          "Capping is the bottleneck at 800 per hour, so plant output is capped at 800 per hour and a second filler adds nothing until capping improves",
          "Labeling is the bottleneck because it is the last step in the line",
          "There is no bottleneck because total capacity across the three steps is 3,000 per hour"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "A workshop has a design capacity of 500 units per day. It actually produces 400 units per day. What is its capacity utilization?",
        "options": [
          "125 percent",
          "100 percent",
          "80 percent",
          "20 percent"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Scenario",
        "video": 4,
        "prompt": "On an assembly line, workers notice a recurring defect in a component. Under the lean idea of quality at the source, what should happen?",
        "options": [
          "Keep the line running and let final inspection catch the defects at the end",
          "Stop, flag the problem where it occurs, and fix the cause at that step so defects are not passed forward",
          "Add a larger buffer of finished goods so customers never notice",
          "Sort the defective units out at the warehouse before shipping"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Data",
        "video": 5,
        "prompt": "Annual demand for a part is 10,000 units. Each order costs 50 dollars to place. Holding cost is 2 dollars per unit per year. Using the EOQ formula, square root of (2 times demand times order cost, divided by holding cost), what is the economic order quantity, rounded to the nearest whole unit?",
        "options": [
          "224 units",
          "500 units",
          "707 units",
          "1,000 units"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Data",
        "video": 5,
        "prompt": "A retailer has cost of goods sold of 600,000 dollars for the year and average inventory of 100,000 dollars. What are its inventory turns, and roughly how many days of inventory does it hold?",
        "options": [
          "6 turns, about 61 days",
          "0.6 turns, about 610 days",
          "60 turns, about 6 days",
          "6 turns, about 6 days"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Scenario",
        "video": 5,
        "prompt": "A store keeps running out of a popular item during supplier delays, while a slow moving item fills the back room. A supply chain analyst recommends raising safety stock on the popular item only. Why is that consistent with the course material?",
        "options": [
          "Safety stock should be equal on every item to keep the policy simple",
          "Safety stock exists to absorb demand and lead time uncertainty, so it belongs where stockouts are likely and costly, not spread evenly",
          "Safety stock replaces the need to forecast",
          "Safety stock is only needed for perishable goods"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Scenario",
        "video": 6,
        "prompt": "A retailer receives full truckloads of mixed products from suppliers at its distribution center and wants most of them sorted and sent straight to stores the same day, without putting them into storage racks. Which warehouse approach fits?",
        "options": [
          "Long term storage warehousing",
          "Cross-docking",
          "Safety stock buffering",
          "Make to order production"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Scenario",
        "video": 6,
        "prompt": "An online retailer currently ships everything from one warehouse on the East Coast. West Coast customers wait five days and shipping costs are climbing, but a second warehouse would duplicate inventory and fixed costs. What is the core tradeoff the retailer is facing in network design?",
        "options": [
          "Whether to use cross-docking or storage racks",
          "Whether the service and outbound shipping gains of a closer warehouse outweigh the added facility and inventory costs",
          "Whether to switch from trucks to air freight for every order",
          "There is no tradeoff, because more warehouses always lower total cost"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "Why does a well run business hold inventory at all, instead of ordering exactly what it needs each day?",
        "options": [
          "Because inventory is free once the warehouse is built",
          "Because demand and lead times are uncertain and ordering and transport take time, so inventory decouples supply from demand and protects service",
          "Because holding inventory raises inventory turns",
          "Because suppliers refuse to deliver more than once a year"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Which of the following is the clearest example of lean waste in a production process?",
        "options": [
          "A machine set up once to run a full shift of one product",
          "Workers waiting idle for parts, extra product moved between buildings twice, and a pile of finished goods nobody ordered",
          "A quality check built into the step where the work is done",
          "A delivery schedule shared with a supplier in advance"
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
        "prompt": "A company must move 40 tons of low value, non perishable building materials 1,500 miles, and delivery any time in the next three weeks is fine. A junior buyer proposes air freight so the shipment arrives early. What is the best response?",
        "options": [
          "Agree, because faster is always better for the customer",
          "Use a slower, cheaper mode such as rail or truck, because the shipment is heavy, low value, and not time sensitive, so air freight cost buys nothing the business needs",
          "Split the shipment across all four modes to diversify risk",
          "Delay the decision until a faster mode becomes cheaper"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Data",
        "video": 7,
        "prompt": "Option 1: ocean freight costs 3,000 dollars and takes 30 days, and the inventory tied up in transit costs the company 40 dollars per day. Option 2: air freight costs 4,100 dollars and takes 3 days, with the same 40 dollars per day transit cost. Ignoring all other costs, which option has the lower total cost, and what is it?",
        "options": [
          "Ocean, at 4,200 dollars total",
          "Air, at 4,220 dollars total",
          "Ocean, at 3,000 dollars total",
          "Air, at 4,100 dollars total"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "A buyer agrees to buy goods under the Incoterm EXW (Ex Works). What has the buyer taken on?",
        "options": [
          "Almost nothing, because the seller arranges delivery to the buyer's door",
          "Nearly all transport cost and risk from the seller's gate onward, including loading, main transport, and import steps",
          "Only the cost of insurance during the sea voyage",
          "The same responsibilities as under DDP (Delivered Duty Paid)"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Data",
        "video": 8,
        "prompt": "A supplier shipped 1,000 orders in a month. Of those, 920 arrived on time and complete, with no damage or paperwork errors. What is the perfect order rate for the month?",
        "options": [
          "100 percent",
          "92 percent",
          "80 percent",
          "8 percent"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Scenario",
        "video": 8,
        "prompt": "A dashboard shows that warehouse labor cost per order fell 15 percent this quarter, and the operations director celebrates. In the same quarter, late shipments doubled and returns from damaged goods rose sharply. What is the best reading of the data?",
        "options": [
          "The operation improved, because the main cost KPI went down",
          "A single KPI improved while service KPIs worsened, so the cost cut likely traded off against quality and delivery, and the dashboard needs to be read as a set",
          "The data must be wrong, because cost and service can never move in opposite directions",
          "The director should remove the service KPIs from the dashboard so the team stays focused on cost"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "A supply chain manager wants a metric that warns the team about problems before customers feel them, rather than one that only reports results afterward. Which type of metric should she add?",
        "options": [
          "A lagging indicator such as last quarter's total logistics cost",
          "A leading indicator such as supplier orders already running late against their promised dates",
          "An annual summary published once a year",
          "A revenue total with no operational detail"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Scenario",
        "video": 9,
        "prompt": "A manufacturer buys 85 percent of a critical chip from a single supplier in one region. A flood closes that supplier's plant for a month and production stops. Which resilience strategy would most directly have reduced this specific exposure before the flood?",
        "options": [
          "A sustainability report published after the event",
          "Qualifying a second source in a different region, or holding a targeted buffer of the critical chip, so one site failure cannot stop production",
          "Switching all purchasing to spot buying after the flood",
          "Signing a longer contract with the same single supplier"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Data",
        "video": 9,
        "prompt": "A company reviews its spend on a key component: Supplier X provides 8,000 dollars of a 10,000 dollar total monthly spend, Supplier Y provides 1,500 dollars, and Supplier Z provides 500 dollars. What share comes from the single largest supplier, and what does the course say about that level of concentration?",
        "options": [
          "80 percent, and it is a concentration risk because one supplier failure disrupts most of the supply",
          "80 percent, and concentration is always the cheapest and safest option",
          "20 percent, and it is well diversified",
          "33 percent, because there are three suppliers"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Scenario",
        "video": 9,
        "prompt": "A clothing brand discovers that a low cost supplier it uses has repeatedly failed independent labor audits. The brand's leadership says the supplier is not their employee, so it is not their problem. Which course position is strongest?",
        "options": [
          "Leadership is right, because ethics stops at the company's own payroll",
          "A company's supply chain ethics include the conditions under which its products are made, and knowingly continuing after failed audits is a choice the brand owns, commercially and reputationally",
          "The brand should switch all production in house immediately, whatever the cost",
          "The brand should stop auditing, because then it will not know about problems"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "Which of the following is a demand side disruption, as opposed to a supply side disruption?",
        "options": [
          "A port strike stops containers from unloading",
          "A viral social media post causes demand for a product to triple in a week, then collapse",
          "A fire destroys a key supplier's factory",
          "A drought reduces a crop harvest used as a raw material"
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
        "prompt": "News reports suggest a possible shortage of a household staple. Shoppers buy double for two weeks, stores triple their orders, and the distributor orders five times normal volume from factories, even though total household use of the product never actually changed. Once shelves refill, orders collapse. Which explanation fits best?",
        "options": [
          "End demand rose sharply and then fell just as sharply",
          "The bullwhip effect: small changes and fear at the consumer end amplified into huge order swings upstream",
          "Cross-docking caused factories to overproduce",
          "The factories used the wrong Incoterm"
        ]
      },
      {
        "id": "final-q2",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which event belongs to the money flow of a supply chain?",
        "options": [
          "A supplier ships components to a factory",
          "A factory sends a production schedule to a supplier",
          "A retailer pays a distributor for delivered goods",
          "A customer returns a damaged product to a store"
        ]
      },
      {
        "id": "final-q3",
        "type": "Data",
        "video": 2,
        "prompt": "Demand for the last three months, oldest to newest, was 100, 120, and 110 units. A planner uses a weighted moving average with weights of 0.2 on the oldest month, 0.3 on the middle month, and 0.5 on the most recent month. What is the forecast?",
        "options": [
          "110 units",
          "111 units",
          "115 units",
          "120 units"
        ]
      },
      {
        "id": "final-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A company launches a completely new product category with no sales history. The planning manager proposes using a 12 month moving average of sales data. What is the problem, and what should she do instead?",
        "options": [
          "There is no problem, because moving averages work for new products",
          "There is no history to average, so she should start with qualitative judgment, comparable product data, and test market results, then switch to statistical methods as real data arrives",
          "She should refuse to forecast until a full year of data exists",
          "She should copy a competitor's exact sales figures as the forecast"
        ]
      },
      {
        "id": "final-q5",
        "type": "Data",
        "video": 3,
        "prompt": "Per unit costs: Supplier A charges 20 dollars, plus 2 dollars freight, plus an expected 1 dollar defect cost. Supplier B charges 22 dollars, plus 0.50 dollars freight, plus an expected 0.20 dollars defect cost. Which supplier has the lower total cost of ownership per unit, and what is it?",
        "options": [
          "Supplier A, at 23.00 dollars",
          "Supplier B, at 22.70 dollars",
          "Supplier A, at 22.00 dollars",
          "Supplier B, at 22.00 dollars"
        ]
      },
      {
        "id": "final-q6",
        "type": "Scenario",
        "video": 3,
        "prompt": "A hospital group is choosing a supplier for a critical piece of equipment. One bidder is cheapest but has missed delivery dates for other customers and has thin service coverage. The procurement lead recommends the second cheapest bidder with a strong delivery and service record. What is she applying?",
        "options": [
          "Lowest price always wins in professional procurement",
          "Supplier selection using multiple criteria, where reliability and service can outweigh a small price gap for a critical item",
          "A make or buy decision",
          "The economic order quantity model"
        ]
      },
      {
        "id": "final-q7",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "A company is deciding whether to outsource its in house packaging operation. Which cost belongs in the make or buy comparison?",
        "options": [
          "The salary of the CEO, because all company costs count",
          "The packaging labor and materials that would go away if the work is outsourced, plus any equipment costs that would actually change",
          "Money spent last year on packaging equipment, even though it cannot be recovered",
          "Only the outside supplier's quoted price, with no in house figures needed"
        ]
      },
      {
        "id": "final-q8",
        "type": "Data",
        "video": 4,
        "prompt": "A three step process has capacities of 60 units per hour at step 1, 45 units per hour at step 2, and 90 units per hour at step 3. What is the current throughput of the whole process, and what happens if step 2 is raised to 70 units per hour?",
        "options": [
          "Current throughput is 65 per hour, and it rises to 90 after the upgrade",
          "Current throughput is 45 per hour, and it rises to 60 per hour after the upgrade, because step 1 becomes the new bottleneck",
          "Current throughput is 195 per hour, and it does not change",
          "Current throughput is 45 per hour, and it stays at 45 after the upgrade"
        ]
      },
      {
        "id": "final-q9",
        "type": "Scenario",
        "video": 4,
        "prompt": "A factory produces large batches of products to keep machines busy, even when there are no orders for them. Finished goods pile up, and defects in an early batch are only discovered weeks later after hundreds more units were made the same way. Which two lean problems are most visible?",
        "options": [
          "Quality at the source and cross-docking",
          "Overproduction, and large batches delaying defect detection",
          "Safety stock and supplier concentration",
          "Forecast bias and total cost of ownership"
        ]
      },
      {
        "id": "final-q10",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "What is the practical difference between quality at the source and traditional end of line inspection?",
        "options": [
          "There is no difference, only different names for the same check",
          "Quality at the source builds error prevention and checking into each step so defects are not made or passed on, while end of line inspection only sorts good from bad after the cost of making both has been spent",
          "End of line inspection is always cheaper and faster",
          "Quality at the source means inspecting each unit three times at the end"
        ]
      },
      {
        "id": "final-q11",
        "type": "Data",
        "video": 5,
        "prompt": "Annual demand is 7,200 units. Ordering cost is 40 dollars per order. Holding cost is 3 dollars per unit per year. Using the EOQ formula, square root of (2 times demand times order cost, divided by holding cost), what is the EOQ, rounded to the nearest whole unit?",
        "options": [
          "310 units",
          "438 units",
          "620 units",
          "960 units"
        ]
      },
      {
        "id": "final-q12",
        "type": "Data",
        "video": 5,
        "prompt": "A product sells an average of 20 units per day. Supplier lead time is 5 days. The store holds safety stock of 30 units. What is the reorder point?",
        "options": [
          "50 units",
          "100 units",
          "130 units",
          "150 units"
        ]
      },
      {
        "id": "final-q13",
        "type": "Scenario",
        "video": 5,
        "prompt": "A warehouse stocks 2,000 different items. The manager has limited time for cycle counting and tight stock control. Using ABC classification, where should the tightest control go?",
        "options": [
          "Evenly across all 2,000 items, because fairness matters",
          "On the small group of A items that account for most of the inventory value and movement, with looser control on the many low value C items",
          "Only on C items, because there are more of them",
          "On whichever items were counted last year"
        ]
      },
      {
        "id": "final-q14",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "A retailer's inventory turns fall from 8 per year to 5 per year while sales stay flat. What does that most likely mean?",
        "options": [
          "Inventory is selling faster than before",
          "Average inventory has grown relative to sales, so more cash is sitting in stock that moves more slowly",
          "The retailer needs no further investigation, because turns do not measure anything real",
          "Safety stock has been eliminated"
        ]
      },
      {
        "id": "final-q15",
        "type": "Data",
        "video": 6,
        "prompt": "A distribution center receives 1,200 cases in a day. Of those, 900 cases are cross-docked straight to outbound store trucks and 300 cases go into storage. What percentage of the day's volume was cross-docked?",
        "options": [
          "25 percent",
          "50 percent",
          "75 percent",
          "90 percent"
        ]
      },
      {
        "id": "final-q16",
        "type": "Scenario",
        "video": 6,
        "prompt": "A furniture company sells bulky, low value items that are expensive to ship long distances. Customers also expect delivery within two days. Which network design direction fits best?",
        "options": [
          "One central warehouse, because a single site is always cheapest overall",
          "Several regional warehouses closer to customers, because outbound transport cost and delivery time dominate for bulky goods",
          "No warehouses at all, shipping each item from the factory overseas",
          "Air freight hubs in every state"
        ]
      },
      {
        "id": "final-q17",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "What is the main role of a distribution center, as distinct from a long term storage warehouse?",
        "options": [
          "To hold product for years until prices rise",
          "To receive, sort, and move product through quickly toward stores or customers, coordinating flow rather than storing for long periods",
          "To manufacture products close to customers",
          "To set retail prices for the products it handles"
        ]
      },
      {
        "id": "final-q18",
        "type": "Data",
        "video": 7,
        "prompt": "A shipment has a product cost of 10,000 dollars, freight of 1,200 dollars, insurance of 200 dollars, and import duty of 5 percent of the product cost. What is the total landed cost?",
        "options": [
          "11,400 dollars",
          "11,700 dollars",
          "11,900 dollars",
          "12,500 dollars"
        ]
      },
      {
        "id": "final-q19",
        "type": "Scenario",
        "video": 7,
        "prompt": "A company is launching a high value electronics product. A stockout during launch week would cost far more in lost sales than the extra cost of air freight, and ocean freight would arrive two weeks after launch. Choosing air freight here is best described as:",
        "options": [
          "A mistake, because the cheapest mode is always the right mode",
          "A deliberate cost versus speed tradeoff, where speed is worth paying for because the cost of being late is higher than the freight saving",
          "An example of the bullwhip effect",
          "A violation of Incoterms"
        ]
      },
      {
        "id": "final-q20",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "Under the Incoterm DDP (Delivered Duty Paid), who carries the most responsibility for transport, import clearance, and duties?",
        "options": [
          "The buyer, for everything from the seller's gate",
          "The seller, who delivers the goods to the buyer's destination with duties paid",
          "The shipping line, which absorbs all costs",
          "Responsibility is split exactly 50/50 by law"
        ]
      },
      {
        "id": "final-q21",
        "type": "Data",
        "video": 8,
        "prompt": "Out of 200 customer orders, 180 arrived on time. Of those on time orders, 170 were also complete and in full. What is the on time in full (OTIF) rate?",
        "options": [
          "90 percent",
          "85 percent",
          "94 percent",
          "170 percent"
        ]
      },
      {
        "id": "final-q22",
        "type": "Data",
        "video": 8,
        "prompt": "Last year a company had cost of goods sold of 900,000 dollars and average inventory of 150,000 dollars. This year cost of goods sold is the same, but average inventory is 300,000 dollars. What happened to inventory turns and days of inventory?",
        "options": [
          "Turns rose from 6 to 12, and days fell from 61 to 30",
          "Turns fell from 6 to 3, and days rose from about 61 to about 122",
          "Nothing changed, because cost of goods sold stayed the same",
          "Turns fell from 6 to 3, and days also fell to about 30"
        ]
      },
      {
        "id": "final-q23",
        "type": "Scenario",
        "video": 8,
        "prompt": "A company buys a new dashboard tool, but every plant still defines \"on time\" differently, enters data late, and uses different product codes for the same item. The dashboards disagree with each other. What should be fixed first?",
        "options": [
          "The dashboard colors and chart types",
          "The underlying data habits: shared definitions, consistent codes, and timely, accurate entry, because a dashboard only displays the quality of the data behind it",
          "The number of KPIs, raised from 10 to 50",
          "Nothing, because the tool will clean the data automatically"
        ]
      },
      {
        "id": "final-q24",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "Which KPI set best measures whether a supplier is reliable, rather than just cheap?",
        "options": [
          "Unit price alone, reviewed once a year",
          "On time delivery rate, defect rate, and lead time consistency, tracked over time",
          "The supplier's revenue and number of employees",
          "How quickly the supplier answers marketing emails"
        ]
      },
      {
        "id": "final-q25",
        "type": "Scenario",
        "video": 9,
        "prompt": "A retailer imports most of its seasonal goods through one port. Labor trouble is forecast at that port two months before peak season. Which response best reflects resilience planning from the course?",
        "options": [
          "Wait and see, because forecasts are often wrong",
          "Act early: reroute part of the volume through an alternate port, pull some shipments forward, and line up extra capacity before the disruption hits",
          "Cancel the season's orders entirely",
          "Sue the port in advance"
        ]
      },
      {
        "id": "final-q26",
        "type": "Data",
        "video": 9,
        "prompt": "A disruption has a 10 percent chance of occurring this year and would cost 500,000 dollars if it did. A mitigation plan costs 30,000 dollars and cuts the chance to 2 percent. Using expected cost (probability times impact, plus any mitigation cost), is the mitigation worth it, and what are the two expected costs?",
        "options": [
          "No. Expected cost without mitigation is 50,000 dollars, and with mitigation it is 80,000 dollars",
          "Yes. Expected cost without mitigation is 50,000 dollars, and with mitigation it is 10,000 plus 30,000, which is 40,000 dollars",
          "No. Disruptions under 50 percent probability should always be ignored",
          "Yes. Expected cost without mitigation is 500,000 dollars, and with mitigation it is 30,000 dollars"
        ]
      },
      {
        "id": "final-q27",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "A company advertises a product as \"climate neutral\" but cannot produce any measurement, audit, or offset record when asked. Under the course material, what is this?",
        "options": [
          "A strong sustainability program",
          "Greenwashing: an environmental claim without evidence, which creates legal, regulatory, and trust risk",
          "A resilience strategy",
          "A leading indicator"
        ]
      },
      {
        "id": "final-q28",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "A forecaster reports that over the last year, total forecast error sums to nearly zero, but month by month the forecasts missed by 20 to 30 percent in alternating directions. What does the near zero total hide?",
        "options": [
          "Nothing, because a zero total means the forecasts were accurate",
          "Large month to month errors that cancel out: low bias but high error, which still causes stockouts and excess stock in individual months",
          "Proof that the forecasting method should never be changed",
          "Proof that demand was perfectly stable"
        ]
      },
      {
        "id": "final-q29",
        "type": "Data",
        "video": 1,
        "prompt": "For one product line in a year: product cost 200,000 dollars, transportation 30,000 dollars, warehousing 15,000 dollars, and inventory carrying cost 10,000 dollars. What is the total supply chain cost for the line, as defined in Video 1?",
        "options": [
          "200,000 dollars",
          "230,000 dollars",
          "245,000 dollars",
          "255,000 dollars"
        ]
      },
      {
        "id": "final-q30",
        "type": "Scenario",
        "video": 9,
        "prompt": "A buyer can choose Supplier P at 10 dollars per unit with no independent labor or environmental audits, or Supplier Q at 10.60 dollars per unit with current third party audits, published emissions data, and a record of fixing problems found. Leadership asks for the course based recommendation. What is it?",
        "options": [
          "Always choose P, because sustainability is not a supply chain topic",
          "Q is the defensible choice for a company that claims sustainability and ethics standards: the small premium buys verified performance and lower disruption and reputation risk, and total cost includes those risks",
          "Choose P and copy Q's audit claims into the marketing",
          "Stop buying the product category altogether"
        ]
      }
    ]
  }
];

export function getAssessment(id: string) {
  return FOUNDATIONS_ASSESSMENTS.find((a) => a.id === id);
}
