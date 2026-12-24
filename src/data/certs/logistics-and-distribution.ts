/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-supply-chain-l3/ (Dec 24, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in logistics-and-distribution-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "Distribution Network Design in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "Network design decides how many facilities a company runs, where they sit, and what each one is for. It is the most expensive logistics decision to reverse: leases, automation, and inventory commitments lock a network in for years, so it is designed on total cost and service together, never on rent or distance alone.",
      "The total cost curve is U shaped. As facility count rises, outbound transport cost falls because the last leg to the customer gets shorter. But facility fixed cost rises with every site, inventory cost rises because stock splits across sites, and inbound transport can rise because full truckloads into one site become part loads into several. The design goal is the bottom of that curve at the service level the company has promised.",
      "The delivery promise designs the network. A two day ground promise can be met from a small number of well placed facilities; a next day promise forces stock physically close to customers. Start from the promise and find the fewest facilities that keep it, not from a map and a hope.",
      "Facility count drivers: the delivery promise, demand density (orders per square mile), product value density (bulky cheap goods cannot afford long hauls), and transport rates. Change any one and the right number of facilities changes.",
      "The center of gravity method finds the weighted average location of demand: each market's coordinates weighted by its volume. It is a starting point for the search, not an answer, because it knows nothing about highways, transport rates, the labor market, or the flood plain, all of which move the real answer.",
      "Splitting stock has a price Foundations named: the square root law. Split the same demand across n stocking locations and total safety stock rises by roughly the square root of n, because each site must protect itself against its own demand swings.",
      "Not every node does every job. A national distribution center holds the full assortment, a regional center holds the fast movers for its region, a cross-dock holds nothing overnight, and a forward stocking location is a small site near customers holding only the items that must arrive fastest. Facility mission is a design choice, not an accident.",
      "The evaluation is never transport math alone. Labor availability and cost, taxes and incentives, capacity to expand, and exposure to flood, storm, and strike risk at each candidate site all belong in the decision, because the network has to survive its bad years, not just price its good ones."
    ],
    "keyTerms": [
      {
        "term": "Network design",
        "definition": "deciding the number, location, and mission of the facilities that store and move a company's goods."
      },
      {
        "term": "Center of gravity",
        "definition": "the volume weighted average location of demand, used as a starting point for facility placement."
      },
      {
        "term": "Service level",
        "definition": "the delivery performance promised to customers, such as two day ground or next day delivery."
      },
      {
        "term": "Square root law",
        "definition": "total safety stock grows with roughly the square root of the number of stocking locations."
      },
      {
        "term": "Forward stocking location",
        "definition": "a small facility near customers holding only fast moving or urgent items."
      },
      {
        "term": "Facility mission",
        "definition": "the role a site plays in the network, such as full assortment storage, regional flow, or pure cross-docking."
      },
      {
        "term": "Total network cost",
        "definition": "facility, transport (inbound and outbound), and inventory cost counted together for a network design."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. Three markets: A at coordinates (10, 20) shipping 500 units, B at (30, 40) shipping 300 units, C at (50, 10) shipping 200 units. Total volume is 1,000 units. Center of gravity X = (500 x 10 + 300 x 30 + 200 x 50) / 1,000 = (5,000 + 9,000 + 10,000) / 1,000 = 24. Center of gravity Y = (500 x 20 + 300 x 40 + 200 x 10) / 1,000 = (10,000 + 12,000 + 2,000) / 1,000 = 24. The gravity point is (24, 24): a place to start looking, before roads, rates, and labor move the answer. Now the facility count decision for the same company, annual figures: One distribution center: fixed cost $800,000; inbound transport $1,100,000; outbound transport $1,900,000; inventory carrying cost $600,000. Total $4,400,000. Average delivery time 2.8 days. Two distribution centers: fixed cost $1,300,000; inbound transport $1,250,000; outbound transport $1,250,000; inventory carrying cost $850,000. Total $4,650,000. Average delivery time 1.4 days. Read the trade honestly: the second facility saves $650,000 of outbound transport, but adds $500,000 of fixed cost, $150,000 of inbound cost (split shipments), and about $250,000 of inventory cost, which is the square root law at work. (Extra reading, not shown in the video: 600,000 x the square root of 2 is about 848,000.) Net, the second facility costs $250,000 more per year and buys 1.4 days of delivery speed. Whether that is a good buy depends entirely on what the faster promise earns, and that is a commercial question the logistics team must price, not assume.",
    "walkAway": [
      "Judge every network on total cost at a stated service level. A design that wins on one cost line and loses on three is a bad design wearing a good chart.",
      "Center of gravity starts the search; roads, rates, labor, and risk finish it.",
      "Every added facility buys service with fixed cost and inventory. Name both sides of the trade before recommending either."
    ]
  },
  {
    "video": 2,
    "title": "Warehouse Operations in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "Inside the four walls, work runs in a loop: receive, put away, store, pick, pack, ship. Labor is the largest operating cost in most distribution centers, and picking is usually the largest single share of that labor, which is why operations design is mostly picking design.",
      "Most of a picker's shift is not picking. It is travel: walking between locations. Any layout or slotting decision that shortens travel is a direct labor saving, and any that lengthens it is a raise given to the building.",
      "Slotting is the assignment of each SKU to a storage location, decided by velocity (how often it is picked), physical handling (heavy and bulky items low and near the floor), and affinity (items usually ordered together stored near each other). The fastest movers belong in the golden zone: waist height, close to packing and dispatch, where a pick costs the fewest steps and the least strain.",
      "Slotting decays. Demand shifts with seasons, promotions, and product life cycles, so last year's perfect slot plan is this year's walking tour. Re-slotting on a rhythm is maintenance, not a project.",
      "Picking methods match the order profile. Piece picking handles individual units for online orders; case picking moves full cases to stores; batch picking lets one picker collect for many orders in a single trip and sorts afterward; zone picking gives each picker one area and passes the order along; wave picking releases work in timed groups matched to truck departures. No method is best in general; each is best for a shape of demand.",
      "Accuracy is an operations output, not a hope. A pick error discovered by the customer costs the reshipment, the return, the refund handling, and some trust. Scan verification at pick and pack is cheap insurance against all four.",
      "Two clocks judge the building: dock-to-stock time (arrival to available for picking) and order cycle time inside the walls (release to loaded truck). Product sitting on a dock is inventory the system cannot sell.",
      "Receiving sets the quality of everything after it. A delivery checked carelessly, counted wrong, or put away in the wrong location poisons the inventory record, and every pick that trusts that record inherits the error and ships it to a customer. Inspect at the door, count at the door, fix it at the door, and the rest of the building gets to start the day honest."
    ],
    "keyTerms": [
      {
        "term": "Slotting",
        "definition": "assigning each SKU to a storage location based on velocity, handling needs, and order affinity."
      },
      {
        "term": "Golden zone",
        "definition": "the storage band at waist height near dispatch where picks are fastest and safest."
      },
      {
        "term": "Travel",
        "definition": "the walking portion of picking work, usually the largest time cost in a manual warehouse."
      },
      {
        "term": "Piece picking",
        "definition": "picking individual units for online orders."
      },
      {
        "term": "Case picking",
        "definition": "picking full cases, typically bound for stores."
      },
      {
        "term": "Batch picking",
        "definition": "one picker collecting items for several orders in a single trip, sorted afterward."
      },
      {
        "term": "Zone picking",
        "definition": "each picker works one area of the warehouse and the order moves between zones."
      },
      {
        "term": "Wave picking",
        "definition": "releasing picking work in timed groups aligned to shipping schedules."
      },
      {
        "term": "Dock-to-stock time",
        "definition": "elapsed time from a delivery arriving to its stock being available to pick."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. A distribution center picks 6,000 order lines per day. In the current layout, pickers average 60 lines per labor hour, so picking consumes 6,000 / 60 = 100 labor hours per day. A slotting pass moves the fastest movers into the golden zone near dispatch and re-slots by current velocity. The pick rate rises to 80 lines per labor hour, so the same 6,000 lines take 6,000 / 80 = 75 labor hours per day. Labor saved: 25 hours per day. At a fully loaded labor cost of $22 per hour, that is 25 x 22 = $550 per day. Over 250 operating days a year: 550 x 250 = $137,500 per year, from moving product to better shelves. No new building, no new system, no new headcount. This is the best money story in this course: the saving comes from moving product to better shelves.",
    "walkAway": [
      "Picking is where the labor money is, and travel is where the picking time goes. Attack travel first.",
      "Slotting is a decision with an expiry date. Demand moves, so the slot plan must move on a schedule.",
      "Judge the building by flow: the best warehouses are not the ones that store the most, they are the ones product moves through fastest."
    ]
  },
  {
    "video": 3,
    "title": "Warehouse Technology and Automation",
    "youtubeId": null,
    "coreConcepts": [
      "The warehouse management system (WMS) is the brain inside the four walls. It directs putaway to chosen locations, tracks every unit by location, generates and sequences pick tasks, and records who did what and how long it took. Every other technology in this video takes its orders from the WMS or feeds data back into it.",
      "Identification technology is a fork in the road. Barcodes are nearly free per label but need line of sight and one at a time scanning. RFID tags cost more per unit but read without line of sight and in bulk, so a sealed pallet can be counted passing through a portal. The choice turns on item value, read environment (metal and liquid fight radio signals), and how many reads each unit must survive.",
      "Automation comes in tiers. Mechanization moves product: conveyors and sorters. Goods-to-person systems (shuttle based storage, automated storage and retrieval, mobile robots carrying shelves) bring product to a stationary picker and delete travel, the waste Video 2 priced. Full automation lights out operation exists but fits very few real order profiles.",
      "The business case counts three returns together: labor saved, errors avoided, and capacity gained (throughput the building could not otherwise reach). Counting labor alone undersells good projects and oversells bad ones, because the other two are often worth more.",
      "Automation locks in the process and volume profile it was designed for. It is the right answer for stable, high volume, predictable work and a punishing answer for volatile, seasonal, fast changing operations, where flexible labor and simple technology absorb the swings instead.",
      "Master data is the unglamorous prerequisite: every SKU needs accurate dimensions, weight, and barcode identity before any machine or algorithm can handle it. The most common cause of automation failure is not the machine; it is dirty data and an unmeasured manual process automated on top of itself.",
      "Voice picking and pick-to-light sit between manual and automated: they direct the picker hands free or by light, cut errors and training time, and need a fraction of the capital of goods-to-person systems.",
      "New systems change jobs, and the people side decides whether they work. A workforce that hears about automation only as a threat will quietly route around the system until it fails. The operations that succeed bring experienced pickers into the design early, train before go live rather than after, and judge the new process with the same scorecards as the old one, so the improvement shows up as a fact instead of a press release."
    ],
    "keyTerms": [
      {
        "term": "WMS (warehouse management system)",
        "definition": "the software that directs and records all work inside a warehouse."
      },
      {
        "term": "RFID",
        "definition": "radio frequency identification; tags read without line of sight, many at once."
      },
      {
        "term": "Goods-to-person",
        "definition": "automation that brings storage to a stationary picker instead of sending the picker to storage."
      },
      {
        "term": "AS/RS",
        "definition": "automated storage and retrieval system; machines that store and retrieve loads in high density racking."
      },
      {
        "term": "Sortation",
        "definition": "mechanized sorting of items or parcels to destinations, usually by conveyor and scanner."
      },
      {
        "term": "Payback period",
        "definition": "the time for a project's net savings to repay its installed cost."
      },
      {
        "term": "Master data",
        "definition": "the core facts about each SKU (dimensions, weight, identifiers) that systems and machines rely on."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. A conveyor and sortation system costs $1,200,000 installed. It replaces manual sort labor costing $420,000 per year and cuts mis-sort and damage losses by $80,000 per year. It adds $60,000 per year in maintenance and software cost. Net annual saving = 420,000 + 80,000 - 60,000 = $440,000 per year. Payback = 1,200,000 / 440,000 = about 2.7 years. The same system also triples sort throughput, from 800 to 2,400 cases per hour, which is the capacity argument: at peak, the manual operation could not sort the volume at any staffing level the dock could hold. Payback says when the money comes back; the capacity figure says whether the operation survives December. A serious business case reports both.",
    "walkAway": [
      "Automate a stable, measured process. Automation amplifies whatever it is given, including a bad process and dirty data.",
      "The honest business case counts labor, errors, and capacity together, and reports payback alongside the peak volume argument.",
      "Clean SKU master data comes before any machine. Dimensions, weights, and barcodes are the foundation every system stands on."
    ]
  },
  {
    "video": 4,
    "title": "Transportation Procurement and Carrier Management",
    "youtubeId": null,
    "coreConcepts": [
      "Transportation is bought, not just used. Procurement runs a structured bid: lanes and volumes are packaged, carriers quote against the same specification, awards are made lane by lane, and performance is managed after the ink dries. Spot buying, taking whatever truck is available today, is the exception tool for genuine surprises, not the plan.",
      "A bid is only comparable when every quote is normalized to the same shape: linehaul rate, the fuel surcharge table each carrier will apply, and the accessorial schedule (Video 5 takes the invoice apart). A low linehaul with a rich surcharge table and aggressive accessorials is not a low bid.",
      "The routing guide turns the award into daily practice: for each lane, the primary carrier, then named backups in order. When the primary rejects a load, the team tenders to the next carrier in the guide instead of improvising, and the cost of each step down the guide is known in advance.",
      "Tender acceptance rate, the share of offered loads a carrier actually accepts, is the earliest warning on a scorecard. Falling acceptance precedes service failure by weeks, because carriers ration scarce capacity by rejecting tenders weeks before their delivered loads start arriving late.",
      "Carrier scorecards grade what the shipper actually buys: on-time pickup and delivery, tender acceptance, claims ratio, and invoice accuracy, reviewed on a fixed rhythm. A scorecard without consequences is a newsletter. The consequence that works is volume: freight follows performance at the next award and in quiet shifts between reviews.",
      "Failure has a price and it belongs in every comparison. A late load can trigger expediting, retail chargebacks, and service recovery work. The cheapest rate with weak on-time performance is routinely the most expensive carrier once failure is priced, as the worked example shows.",
      "Capacity runs in cycles. In a tight market carriers choose their freight and rates climb; in a soft market shippers hold the power. Contract length and committed volume are how a shipper buys protection against the cycle, and predictable volume, fast loading, and clean data make a shipper a shipper of choice whose loads get accepted when capacity is scarce.",
      "Procurement is a calendar, not an event. Bids are not weddings: rebid lanes on a cycle, annually or when the market turns hard, because rates, capacity, and your own volumes all drift away from the day the contract was signed. Between bids, the quarterly scorecard review is where the relationship actually gets managed: one meeting, the same numbers every time, and volume consequences both sides can predict. That predictability is what turns a scorecard from a threat into a planning tool."
    ],
    "keyTerms": [
      {
        "term": "Transportation procurement",
        "definition": "the structured process of bidding, awarding, and managing carrier business."
      },
      {
        "term": "Linehaul",
        "definition": "the base charge for moving a shipment between two points, before surcharges and accessorials."
      },
      {
        "term": "Tender",
        "definition": "offering a specific load to a carrier for acceptance."
      },
      {
        "term": "Tender acceptance rate",
        "definition": "the percentage of tendered loads a carrier accepts."
      },
      {
        "term": "Routing guide",
        "definition": "the ordered list of primary and backup carriers for each lane."
      },
      {
        "term": "Carrier scorecard",
        "definition": "a periodic graded report of a carrier's cost, service, and quality performance."
      },
      {
        "term": "Claims ratio",
        "definition": "the share of shipments that result in a loss or damage claim."
      },
      {
        "term": "Spot buying",
        "definition": "buying transport load by load at current market prices instead of under contract."
      },
      {
        "term": "Shipper of choice",
        "definition": "a shipper carriers prefer to serve because its freight is predictable and its sites are efficient."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. One lane, 2,000 loads per year. A late delivery on this lane costs the shipper an average of $2,500 in expediting, chargebacks, and service recovery. Carrier A: rate $1,850 per load, on-time performance 91 percent. Freight cost: 2,000 x 1,850 = $3,700,000. Late loads: 9 percent of 2,000 = 180 loads, costing 180 x 2,500 = $450,000. Total cost: $4,150,000. Carrier B: rate $1,980 per load, on-time performance 97 percent. Freight cost: 2,000 x 1,980 = $3,960,000. Late loads: 3 percent of 2,000 = 60 loads, costing 60 x 2,500 = $150,000. Total cost: $4,110,000. Carrier B charges $130 more per load, $260,000 more freight across the year, and is still $40,000 cheaper in total, because it fails 120 fewer times. Rate is what procurement negotiates; total cost is what the company pays. Scorecards exist to keep this arithmetic in front of every award decision.",
    "walkAway": [
      "Compare carriers on total cost including the price of failure, never on rate alone.",
      "A routing guide with named backups turns a rejected load into a procedure, not a crisis.",
      "Scorecards only work with consequences. Volume follows performance, or the grades are decoration."
    ]
  },
  {
    "video": 5,
    "title": "Freight Cost, Rates, and Accessorials",
    "youtubeId": null,
    "coreConcepts": [
      "A freight invoice has three layers: the base rate, the fuel surcharge, and accessorials. Shippers who manage only the first layer are managing the part of the bill least likely to surprise them.",
      "The fuel surcharge is a published table tied to a diesel price index. When diesel rises, the surcharge percentage steps up automatically, with no renegotiation. It belongs in every bid comparison (Video 4), every budget, and every invoice check, because it can move the total by more than the last rate negotiation did.",
      "Less-than-truckload pricing runs on freight class, a density based scale in the US system running from class 50 (dense, cheap to move) to class 500 (light and bulky, expensive). Density is weight divided by volume, so packaging decides the class: the same product in a smaller, tighter box literally costs less to ship.",
      "Parcel pricing runs on dimensional weight: length x width x height divided by the carrier's divisor. The billable weight is whichever is greater, actual weight or dimensional weight. Light, bulky goods pay for the space they consume in the truck, not for what they weigh on a scale.",
      "Accessorials are priced services and priced behaviors: detention (the carrier's driver and equipment held beyond free time at a dock), liftgate service, residential delivery, inside delivery, redelivery after a failed attempt, address correction, oversize handling. Read the list as a menu of things the carrier wishes you would stop doing; most accessorials fall when the behavior that triggers them is fixed at the dock or in the data.",
      "Freight audit is the control that keeps the other three honest: every invoice is checked against the contracted rate, the correct class and weight, and the contracted accessorial schedule before payment, and overcharges are recovered. Billing errors are common enough that audit is a standard function, not an accusation.",
      "The cost control levers, in the order they usually pay: packaging density, shipment consolidation, service level discipline (not every order needs the fast option), and accessorial prevention. Consolidation is the quietest lever: ten small shipments to the same city on the same day pay ten minimum charges and ten fuel surcharges, while combined into one fuller shipment the freight per unit falls, sometimes by a third. The obstacle is rarely the arithmetic; it is that three departments ship on three schedules and three systems, and nobody owns the combining."
    ],
    "keyTerms": [
      {
        "term": "Accessorial",
        "definition": "a charge for a service or condition beyond basic transport, such as detention or liftgate delivery."
      },
      {
        "term": "Detention",
        "definition": "a charge for holding a carrier's driver and equipment beyond the agreed free time."
      },
      {
        "term": "Fuel surcharge",
        "definition": "a variable charge indexed to diesel prices, applied on top of the base rate."
      },
      {
        "term": "Freight class",
        "definition": "the density based pricing category for less-than-truckload freight, from class 50 to class 500."
      },
      {
        "term": "Dimensional weight",
        "definition": "a weight computed from a package's volume, used when it exceeds actual weight."
      },
      {
        "term": "Billable weight",
        "definition": "the greater of actual weight and dimensional weight, the weight the carrier charges for."
      },
      {
        "term": "Tariff (extra reading, not covered in this video)",
        "definition": "the published or contracted schedule of rates, surcharges, and accessorial charges."
      },
      {
        "term": "Freight audit",
        "definition": "verifying freight invoices against the contract before paying them."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. A shipper sends one bulky, light parcel and is stunned by the bill. The box measures 24 x 20 x 18 inches and actually weighs 12 pounds. Volume: 24 x 20 x 18 = 8,640 cubic inches. Dimensional weight at the standard divisor of 139: 8,640 / 139 = about 62.2, rounded up to 63 pounds billable. The parcel is billed at 63 pounds, not 12. Base rate at billable weight: $58.00 (the rate at its real 12 pounds would have been $14). Fuel surcharge at 12 percent of base: 0.12 x 58 = $6.96. Accessorials: address correction $18.00, oversize handling $95.00. Total invoice: 58.00 + 6.96 + 18.00 + 95.00 = $177.96, for a 12 pound box the shipper expected to cost about $14. Every dollar of the surprise has a name and a fix: a smaller box kills the dimensional weight and the oversize fee, and clean address data kills the correction charge. That is why freight cost management is packaging and data work as much as negotiation.",
    "walkAway": [
      "The base rate is only part of the invoice. Surcharges and accessorials are where unmanaged cost hides.",
      "Density is money. Package design sets freight class and dimensional weight before any carrier touches the box.",
      "Most accessorials price a fixable behavior. Prevention at the dock beats negotiation at the invoice."
    ]
  },
  {
    "video": 6,
    "title": "Last-Mile and Delivery Models",
    "youtubeId": null,
    "coreConcepts": [
      "The last mile, the final leg from the last facility to the customer's door, is the most expensive mile in logistics. It is commonly estimated at around half of a parcel's total delivery cost, because the vehicle that carried a thousand parcels efficiently between cities now stops every few hundred meters to hand over one.",
      "The governing number is cost per stop: total route cost divided by stops. Two levers move it. Route cost itself (driver, vehicle, fuel) and route density, stops per mile. Dense routes are cheap routes, because the expensive minutes are the driving minutes between stops, and density deletes them.",
      "A failed delivery is not a small miss. The parcel rides out, rides back, gets handled again, and rides out a second day, while the customer generates contacts and sometimes a refund. Cost per successful delivery, route cost divided by deliveries actually completed, is the honest version of cost per stop, and the gap between the two numbers is the price of failure.",
      "Delivery models are answers to the density problem. Lockers and pickup points convert a hundred doorsteps into a handful of stops and delete failed deliveries entirely, at the price of asking the customer to travel the last few hundred meters. Ship-from-store uses store inventory and store locations to shorten the distance to the customer. Gig and crowdsourced delivery rents flexible capacity by the hour, trading control for elasticity at peaks. Scheduled and subscription routes smooth demand into predictable density.",
      "The delivery promise is a network decision wearing a marketing costume. Same day and next day promises dictate how close stock must sit to customers (Video 1) and how much slack the operation must carry. Free shipping is a pricing decision that hides a real and rising cost, and someone in the business should be able to state that cost per order.",
      "The delivery experience is part of the product: an accurate window and honest tracking are worth money, because a cheap delivery that misses its window costs more in contacts, refunds, and churn than it saved in freight.",
      "The delivery window is a cost decision. A four hour window lets a route breathe: stops can be sequenced by geography, and density survives. A one hour window forces the van to chase the clock across town in the order customers happened to choose, and density, the thing that pays for everything, evaporates. Every tightening of the promise is a cost decision, whether or not the person making it has ever seen a route map. The companies that offer tight windows profitably are the ones whose logistics team priced the window before marketing sold it."
    ],
    "keyTerms": [
      {
        "term": "Last mile",
        "definition": "the final leg of a delivery, from the last facility to the customer."
      },
      {
        "term": "Cost per stop",
        "definition": "total route cost divided by the number of stops on the route."
      },
      {
        "term": "Route density",
        "definition": "stops per mile on a route; higher density means lower cost per stop."
      },
      {
        "term": "Failed delivery",
        "definition": "a delivery attempt that does not complete, forcing a repeat trip or a pickup."
      },
      {
        "term": "Cost per successful delivery",
        "definition": "route cost divided by deliveries completed, the failure adjusted cost figure."
      },
      {
        "term": "Pickup point / locker",
        "definition": "a staffed location or automated bank where many customers collect parcels at one stop."
      },
      {
        "term": "Ship-from-store",
        "definition": "fulfilling online orders from store stock to shorten the distance to the customer."
      },
      {
        "term": "Delivery promise",
        "definition": "the speed and window committed to the customer at checkout."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. One van route, one day. Home delivery: the route costs $600 all in (driver, vehicle, fuel, overhead) and attempts 100 stops, so cost per stop is 600 / 100 = $6.00. Ten percent of attempts fail because nobody is home: 90 deliveries complete. Cost per successful delivery = 600 / 90 = about $6.67. Locker model: the same 100 parcels are dropped at 4 locker banks, 4 stops on a shorter route costing $240. Cost per parcel = 240 / 100 = $2.40, and the failed delivery count is zero, because the locker is always home. The locker model costs about a third of home delivery per parcel on these numbers. What it spends is customer effort, which is why the real decision is commercial as well as mathematical: which customers will walk to a locker, and what is their goodwill worth. The logistics job is to put the honest $6.67 and $2.40 side by side so the business decides with its eyes open.",
    "walkAway": [
      "Density is the whole game in the last mile. Cost per delivery falls when stops cluster, and every model in this video is a density machine.",
      "A failed first attempt roughly doubles the true cost of that delivery. Quote cost per successful delivery, not cost per stop.",
      "Lockers and pickup points win by turning a hundred stops into a handful, and the trade is customer effort, stated plainly."
    ]
  },
  {
    "video": 7,
    "title": "Cold Chain and Special Handling",
    "youtubeId": null,
    "coreConcepts": [
      "A cold chain is an unbroken temperature controlled path from production to the customer: cold rooms, refrigerated trucks, and disciplined handoffs between them. The chain is judged by its weakest link, and the weakest link is almost never the highway. It is the dock, where product sits unrefrigerated during loading, staging, and cross-docking while everyone assumes the truck will fix it.",
      "Every product carries a specified temperature range: frozen, chilled, or controlled room temperature. The range is the standard, not the truck's thermostat setting and not the average for the trip. A load that averages in range while spiking out of it has still broken its specification.",
      "An excursion is time spent outside the range, and its damage depends on duration and on the product's sensitivity. Shelf life is consumed faster at higher temperatures, so a few warm hours can quietly eat days of saleable life from food and degrade medicines that still look perfect. The damage is often invisible at delivery and shows up later, in spoilage, returns, or worse.",
      "Monitoring turns temperature from an opinion into evidence. Data loggers travel with loads and continuous sensors watch fixed sites, producing a time stamped record of what the product actually experienced. Without that record, a quality dispute is an argument; with it, the dispute is a reading. For food and pharmaceutical freight, the record is also a compliance document that regulators and customers can demand.",
      "The pack-out is engineered, not improvised: insulated shippers, gel packs or phase change materials, and a configuration validated to hold range for the lane's worst realistic duration, delays included, not its average day. A pack-out sized to the average trip fails on exactly the trips that matter.",
      "Special handling is the wider family: fragile freight, high value freight (security and a documented chain of custody at every handoff), oversized freight, and hazardous materials, which move under strict rules for classification, labeling, documentation, and trained handlers. Each category adds requirements that must be planned before the freight moves, because improvising them at a dock is how loads get refused, fined, or hurt someone.",
      "Two habits separate the professionals, and both are nearly free. The first is pre-cooling: a refrigerated truck is built to hold temperature, not to pull a warm load down to it, so product loaded warm can ride for hours above range inside a truck whose air reads cold. The second is measuring the product's core temperature at loading, not the trailer's air display at arrival. Air temperature is what the equipment felt; core temperature is what the product lived through, and only one of those is evidence about the freight. Professionals measure the freight, not the furniture.",
      "Cold chain economics (extra reading: the video makes this point through the worked example's numbers rather than stating it as a general rule): the cost of control (monitoring, packaging, energy, discipline) is small next to the cost of the load it protects and the shelf life it preserves, as the worked example shows."
    ],
    "keyTerms": [
      {
        "term": "Cold chain",
        "definition": "the continuous temperature controlled path a sensitive product travels from production to customer."
      },
      {
        "term": "Excursion",
        "definition": "a period during which a product's temperature leaves its specified range."
      },
      {
        "term": "Data logger",
        "definition": "a device that records temperature (and sometimes location and shock) over a journey."
      },
      {
        "term": "Shelf life",
        "definition": "the period during which a product remains saleable or safe to use."
      },
      {
        "term": "Pack-out",
        "definition": "the validated configuration of insulation and refrigerant used to ship a temperature sensitive product."
      },
      {
        "term": "Chain of custody",
        "definition": "the documented record of who held a shipment at every handoff."
      },
      {
        "term": "Hazardous materials (hazmat)",
        "definition": "regulated goods requiring classification, labeling, documentation, and trained handling."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. A chilled food distributor ships 500,000 units a year of a product with a unit cost of $8. Spoilage and temperature related write-offs run at 3 percent of units. Current loss: 500,000 x 0.03 = 15,000 units, worth 15,000 x 8 = $120,000 per year. The fix: pre-cooling discipline at the dock, data loggers on every load, and a rule that no chilled pallet waits unrefrigerated. Spoilage falls to 1.2 percent: 500,000 x 0.012 = 6,000 units, worth 6,000 x 8 = $48,000 per year. Gross saving: 120,000 - 48,000 = $72,000 per year. The monitoring and logger program costs $25,000 per year, leaving a net saving of $47,000 per year, before counting the shelf life preserved on the units that did sell. Cold chain control is bought with discipline and small hardware; it is paid for by the loads that stop dying quietly.",
    "walkAway": [
      "The dock is the weakest link. Most excursions happen at handoffs, not on the highway.",
      "No record, no defense. Monitoring turns temperature from opinion into evidence, for quality calls and for regulators.",
      "Package and plan for the worst day on the lane, not the average day. Averages are where excursions live."
    ]
  },
  {
    "video": 8,
    "title": "Reverse Logistics and Returns",
    "youtubeId": null,
    "coreConcepts": [
      "Reverse logistics is the supply chain running backward: returns, repairs, recalls, and end of life product moving from customer back into the network. Online return rates are commonly estimated in the mid teens or higher, far above store return rates, so for an e-commerce operation the backward flow is a major operation, not an exception queue.",
      "The returns pipeline has four stages: authorization and label, transport back, receiving and inspection, and disposition. Speed matters at every stage because recovered value decays with time: a seasonal item returned in January and processed in March is worth a fraction of its December value, and fashion and electronics decay faster still.",
      "Disposition is the value decision, made unit by unit at inspection, in a rough value order: resell as new (unopened and verified), resell as open box, refurbish or repair, sell to a liquidator, recover parts or materials, and dispose as the last resort. The inspection exists to route each unit to the highest value option it honestly qualifies for, which is why grading accuracy is money.",
      "The true cost of a return stacks up: the return freight, inspection and repacking labor, the product cost, and the value lost between the original price and the disposition price. Counted honestly, a return can consume the entire margin of the original sale, as the worked example shows. (Extra reading, not priced in this video: the outbound freight already spent on the original delivery, and the cost of returns fraud, including wardrobing (using an item and returning it) and empty box returns.)",
      "Return policy is a design decision with a price on both sides. Lenient policies (long windows, free return shipping, instant refunds) raise conversion and raise return cost; strict policies do the reverse. The net effect is a data question about a specific customer base, not a slogan about generosity or discipline.",
      "Returns are also information. Return reasons are product feedback at scale: sizing errors, misleading product pages, defect patterns, packaging failures. Read properly, the returns file is the cheapest product research a company owns, and fixing a cause upstream cuts the backward flow at its source.",
      "The sustainability evidence cuts the same way as the economics: the disposition hierarchy keeps product in use at its highest value, while landfilling returned goods is the worst outcome on both ledgers at once.",
      "One model changes the geometry completely: buy online, return in store. The customer carries the last mile for free, the item is graded the same day by staff who can put it straight back on a shelf while it is still in season, and the store visit sometimes ends in a new purchase. The backward flow collapses from weeks to an afternoon. Not every retailer has stores, which is exactly why the ones that do guard this advantage.",
      "Returns are also the rehearsal for a recall. The same channels, labels, inspection benches, and disposition decisions run a recall at emergency speed, so a company that has built its reverse flow properly discovers, on the worst week of its year, that it already owns the machine it needs."
    ],
    "keyTerms": [
      {
        "term": "Reverse logistics",
        "definition": "the flow of goods from customers back into the network for return, repair, or disposal."
      },
      {
        "term": "Disposition",
        "definition": "the decision about what happens to a returned unit: resell, refurbish, liquidate, recycle, or dispose."
      },
      {
        "term": "Grading",
        "definition": "inspecting a returned unit and classifying its condition to route its disposition."
      },
      {
        "term": "Recovery rate (extra reading, not covered in this video)",
        "definition": "the share of a returned product's original value recovered through its disposition."
      },
      {
        "term": "Liquidation",
        "definition": "selling returned or excess goods in bulk to a third party at a steep discount."
      },
      {
        "term": "Return rate",
        "definition": "the percentage of sold units that come back."
      },
      {
        "term": "Wardrobing (extra reading, not covered in this video)",
        "definition": "buying an item, using it, and returning it for a refund; a form of returns fraud."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. A jacket sells for $120. Its product cost is $50, so the original sale carried $70 of gross margin. The customer returns it. Return freight: $9. Inspection and repacking: $6. Handling total: $15. The jacket is graded open box and resells at 30 percent off: 120 x 0.70 = $84. Profit on the resold jacket: 84 - 50 (product cost) - 15 (handling) = $19, against the $70 the first sale would have kept. The return consumed $51 of value. The other path: if the same jacket misses its season and goes to liquidation at 15 percent of retail, it recovers 120 x 0.15 = $18, and the result is 18 - 50 - 15 = a $47 loss. Same jacket, same return, a $66 swing between dispositions. That swing is why grading speed and accuracy, getting the unit to its best disposition while it still has value, is one of the highest paid skills in reverse logistics.",
    "walkAway": [
      "A return is a second supply chain with its own cost stack. Price it honestly before setting the policy that invites it.",
      "Speed is value in the returns pipeline. Every week a unit waits is resale value evaporating.",
      "Return reasons are free product research. Read them and fix causes upstream before redesigning the policy downstream."
    ]
  },
  {
    "video": 9,
    "title": "Logistics KPIs, Audits, and Improvement",
    "youtubeId": null,
    "coreConcepts": [
      "The logistics scoreboard extends the Foundations rule: a KPI is a metric tied to a decision. The working set for this certificate: cost per order (or per unit shipped), on-time in-full, perfect order rate, dock-to-stock time, order cycle time, load utilization, damage and claims rate, and returns processing time. Each exists because a specific decision changes when it moves.",
      "Averages hide the truth that cost-to-serve exposes. Assigning total logistics cost to orders, channels, and customers shows that some orders cost three times the average to serve: small, urgent, far away, heavily accessorial. Pricing, minimum order, and channel decisions made on the average are wrong for exactly the orders that lose money.",
      "Audits check the operation against reality on three fronts. Freight audit checks invoices against the contract (Video 5). Records audits check that system inventory matches physical stock. Process audits check that the work as done matches the work as designed. Each audit exists because the unaudited version of all three drifts, quietly and always in the expensive direction. And hold the mirror up honestly: an audit that finds nothing, quarter after quarter, is usually proof of a broken audit, not of a clean operation.",
      "Benchmarks give a KPI its meaning: against the operation's own trend first, and against comparable operations second. A cost per order is neither good nor bad until it is compared, and the honest comparison is with the same operation last year before it is with anyone else's brochure number.",
      "Read the scoreboard as a set, the Foundations lesson applied inside the fence. Cost per order falling while damage, lateness, and returns processing time rise is not improvement; it is cost pushed into other columns where customers eventually read it.",
      "Any KPI carrying a target will be gamed: ship partial orders to protect on-time numbers, rush receiving to protect dock-to-stock while errors climb. The defense is paired metrics that police each other, on-time paired with in-full, speed paired with accuracy, cost paired with damage.",
      "Improvement is a method, not a mood: measure, find the largest verified gap, fix the process (slotting, tender discipline, packaging, dock scheduling are the usual suspects, ahead of new buildings and new systems), re-measure, and keep a ranked backlog of the next fixes with their expected savings. A KPI program that produces no ranked list of fixes is reporting, not management."
    ],
    "keyTerms": [
      {
        "term": "Cost per order",
        "definition": "total logistics cost divided by orders shipped, the unit cost of the operation."
      },
      {
        "term": "Cost-to-serve",
        "definition": "logistics cost assigned to a specific order, channel, or customer rather than averaged."
      },
      {
        "term": "On-time in-full",
        "definition": "the share of orders delivered on time and complete, with nothing missing."
      },
      {
        "term": "Perfect order rate",
        "definition": "the share of orders delivered on time, complete, undamaged, and correctly documented."
      },
      {
        "term": "Dock-to-stock time",
        "definition": "elapsed time from a delivery arriving to its stock being available to pick."
      },
      {
        "term": "Order cycle time",
        "definition": "the elapsed time an order takes through the operation, from release to loaded truck."
      },
      {
        "term": "Load utilization",
        "definition": "the share of a vehicle's usable capacity actually filled."
      },
      {
        "term": "Damage and claims rate",
        "definition": "the share of shipments that arrive damaged or result in a loss or damage claim."
      },
      {
        "term": "Returns processing time",
        "definition": "the elapsed time a returned unit spends in the pipeline, from arrival to its disposition."
      },
      {
        "term": "Benchmark",
        "definition": "a comparison standard for a metric, from the operation's own history or comparable operations."
      },
      {
        "term": "Audit",
        "definition": "a structured check of records, invoices, or processes against the contract, the physical facts, or the standard."
      },
      {
        "term": "Paired metrics",
        "definition": "two metrics reviewed together so that gaming one degrades the other and gets caught."
      }
    ],
    "anchorExample": "A teaching example with made-up numbers. A distribution operation ships 250,000 orders a year. Its total logistics cost is $3,750,000. Cost per order = 3,750,000 / 250,000 = $15.00 per order. Its on-time in-full rate is 92 percent. An improvement program built from the audit findings (a slotting pass from Video 2, tender discipline from Video 4, and dock scheduling from Video 5) cuts cost per order to $13.80 and lifts on-time in-full to 96 percent. Annual saving = (15.00 - 13.80) x 250,000 = 1.20 x 250,000 = $300,000 per year. Note the shape of the win: cost fell and service rose together, because the fixes removed waste (travel, failure, waiting) instead of squeezing a service input. When a proposal promises savings by making a service metric worse, it is not this kind of improvement, and the scoreboard read as a set will catch it.",
    "walkAway": [
      "Every logistics KPI must point at a decision, or it comes off the board.",
      "Audit the money lines on a rhythm: invoices against contracts, records against physical stock, process against standard.",
      "Improvement is a ranked backlog of fixes with measured savings, not a dashboard refresh. The best logistics operations are audit findings that got fixed."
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
        "prompt": "A retailer promises two day delivery to every customer in the country, but ships everything from one distribution center on the East Coast. West Coast customers routinely wait four to five days, and the support team absorbs the complaints. Which statement best describes the problem?",
        "options": [
          "The warehouse staff are not working fast enough, and the fix is a productivity program",
          "The delivery promise and the network do not match: a two day national promise cannot be kept from one coastal facility, so the company must add a western node, change the promise, or pay for air upgrades on every late order",
          "The fix is to switch all West Coast orders to a faster carrier at the same facility",
          "There is no problem, because the average delivery time across all customers is close to two days"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "Three markets feed a center of gravity calculation. Market P sits at coordinates (20, 30) and ships 400 units. Market Q sits at (60, 10) and ships 100 units. Market R sits at (40, 50) and ships 500 units. What is the center of gravity?",
        "options": [
          "(40, 30)",
          "(38, 34)",
          "(34, 38)",
          "(34, 30)"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "A company splits its stock from one distribution center across four distribution centers serving the same total demand. Applying the square root law from the course, what happens to total safety stock, all else equal?",
        "options": [
          "It stays the same, because total demand did not change",
          "It roughly doubles, because total safety stock scales with the square root of the location count",
          "It quadruples, because there are four times as many locations",
          "It falls by half, because each location holds less"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A warehouse supervisor reports that pickers spend most of their shift walking, and a layout review shows the fastest moving products stored at the far end of the building because they were placed there when the site opened, years ago. What is the highest return fix?",
        "options": [
          "Hire more pickers so the walking is shared among more people",
          "Re-slot the fast movers into the golden zone near dispatch based on current velocity, cutting the travel built into every pick",
          "Extend the shift by an hour to absorb the walking time",
          "Buy faster forklifts for the putaway team"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A distribution center picks 4,800 order lines per day. Pickers currently average 50 lines per labor hour. A slotting change raises the rate to 75 lines per labor hour. How many labor hours per day does the change save?",
        "options": [
          "16 hours",
          "24 hours",
          "32 hours",
          "96 hours"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Which of the following is batch picking, as the term is used in this course?",
        "options": [
          "One picker collects the items for twelve different orders in a single trip through the aisles, and the items are sorted into their orders afterward",
          "Orders are released to the floor in timed groups matched to truck departures",
          "Each picker works one aisle zone and passes the order tote to the next zone",
          "A machine stores and retrieves pallets in high racking without a driver"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "A growing retailer wants to install a large fixed automation system designed tightly around this year's order profile: the same products, the same order sizes, the same peak shape. Its product range and order mix have changed substantially every year so far. What is the strongest caution from the course?",
        "options": [
          "There is no caution; automation is always the right answer at scale",
          "Automation locks in the process and volume profile it was designed for, so a fast changing operation risks owning an expensive machine built for a business it no longer runs; flexible methods and clean data may be the better buy first",
          "The only risk is the purchase price, which can be solved by negotiating harder",
          "The retailer should automate its slowest process first, whatever it is"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A sorter system costs 900,000 dollars installed. It saves 300,000 dollars a year in labor, saves 15,000 dollars a year in error and damage losses, and adds 45,000 dollars a year in maintenance and software. What is its payback period?",
        "options": [
          "About 2.9 years",
          "About 3.3 years",
          "About 3.5 years",
          "About 6.0 years"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "A receiving dock needs to count a sealed pallet of 600 cases without opening it or handling each case. Which identification technology fits, and why?",
        "options": [
          "Barcodes, because they are the cheapest label",
          "RFID, because tags read without line of sight and in bulk, so the pallet can be counted passing through a portal",
          "Manual counting, because technology cannot read sealed freight",
          "Voice picking, because it is hands free"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Scenario",
        "video": 1,
        "prompt": "A company adds a fifth distribution center. Delivery times barely improve, but total logistics cost jumps noticeably. Which explanation from the course fits best?",
        "options": [
          "The new facility was built in the wrong state, which is the only variable that matters",
          "Coverage gains from each added facility diminish, because the first facilities already covered the densest demand, while fixed cost and split inventory keep rising with every site; the network has moved past the bottom of its total cost curve for the service gained",
          "Five facilities is always too many, whatever the demand pattern",
          "The result proves network design does not affect delivery times"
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
        "prompt": "A shipper's primary carrier on a key lane has started rejecting loads every Friday, and each rejection sends the team scrambling onto the spot market at premium rates. What is the structural fix from the course?",
        "options": [
          "Pay the spot premiums and hope the carrier's capacity returns",
          "Build and enforce a routing guide: named backup carriers in order for the lane, tender acceptance tracked on the scorecard, and volume shifted toward carriers that accept and perform",
          "Fire the primary carrier immediately and buy all capacity on the spot market",
          "Stop shipping on Fridays"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "A lane runs 100 loads of 800 miles each. A late delivery on this lane costs 900 dollars. Carrier M charges 2.10 dollars per mile with 88 percent on-time performance. Carrier N charges 2.30 dollars per mile with 96 percent on-time performance. Counting freight plus the cost of late deliveries, which carrier is cheaper in total, and by how much?",
        "options": [
          "Carrier M, by 16,000 dollars",
          "Carrier N, by 8,800 dollars",
          "Carrier M, by 8,800 dollars",
          "They cost exactly the same in total"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "A carrier's tender acceptance rate falls from 97 percent to 84 percent over two months, while its on-time delivery is still holding. How should the shipper read this?",
        "options": [
          "As good news, because rejected loads can be given to cheaper carriers",
          "As the earliest warning on the scorecard: carriers reject before they fail openly, so falling acceptance predicts service problems and should trigger volume and backup planning now",
          "As a billing error to raise with the carrier's accounts team",
          "As proof the routing guide is working and no action is needed"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Scenario",
        "video": 5,
        "prompt": "A shipper's invoices carry detention charges nearly every week. The operations review finds its dock routinely keeps drivers waiting about three hours past their appointment because loading is scheduled whenever the warehouse gets to it. What is the best response?",
        "options": [
          "Negotiate a lower detention rate and keep the current dock process",
          "Fix the cause: appointment scheduling and dock discipline so trucks are loaded inside the free time, removing the charge instead of discounting it",
          "Refuse to pay any detention charges on principle",
          "Switch carriers every month so no carrier notices the pattern"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Data",
        "video": 5,
        "prompt": "A parcel measures 30 x 18 x 12 inches and actually weighs 20 pounds. Using the standard divisor of 139 for dimensional weight, what is its billable weight?",
        "options": [
          "20 pounds",
          "46 pounds",
          "47 pounds",
          "65 pounds"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "A shipper redesigns a product's carton so the same item ships in a noticeably smaller box. Freight cost per unit falls even though the product itself did not change. Why?",
        "options": [
          "Carriers charge by product value, and a smaller box signals a cheaper product",
          "Density rose: in less-than-truckload pricing a denser shipment earns a lower freight class, and in parcel pricing a smaller box cuts dimensional weight, so the shipment pays for less space",
          "Smaller boxes are always charged at a flat promotional rate",
          "The carrier made a billing error in the shipper's favor"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Scenario",
        "video": 6,
        "prompt": "A delivery company expands from a dense city into surrounding rural counties. Revenue per route rises slightly, but cost per delivery climbs sharply and margins disappear. Which explanation fits the course?",
        "options": [
          "Rural drivers are less productive and should be retrained",
          "Route density collapsed: stops per mile fell, so the driving time between stops, the expensive part of the route, is now spread across far fewer deliveries",
          "The company should raise vehicle speeds to compensate",
          "Rural deliveries always lose money and should be refused"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Data",
        "video": 6,
        "prompt": "A route costs 480 dollars all in and attempts 80 stops. Eight attempts fail because nobody is home, so 72 deliveries are completed. What is the cost per successful delivery?",
        "options": [
          "6.00 dollars",
          "6.67 dollars",
          "7.50 dollars",
          "5.33 dollars"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "Which situation is the strongest case for ship-from-store fulfillment?",
        "options": [
          "A single national warehouse holds all stock and stores are showrooms only",
          "Stores sit close to city customers and hold the product, so fulfilling from the store shortens the last mile enough to offer fast local delivery without a new facility",
          "The product is heavy bulk freight moving between factories",
          "Customers are spread evenly across rural areas with no stores nearby"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Scenario",
        "video": 6,
        "prompt": "An apartment dense neighborhood generates constant failed deliveries: residents are at work, parcels cannot be left, and second attempts pile up. Which model change attacks the problem directly?",
        "options": [
          "Attempt every delivery a third and fourth time until someone is home",
          "Route the neighborhood's parcels to locker banks and pickup points, converting hundreds of doorsteps into a few stops and removing the failed attempt entirely",
          "Deliver only on weekends, when residents are home",
          "Charge each resident a failed delivery fee and keep the model unchanged"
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
        "prompt": "A grocery chain's ice cream keeps arriving at stores soft and refrozen, with complaints every summer. The refrigerated trucks are checked and hold temperature correctly on the road. A ride along finds pallets staged on an unrefrigerated dock for about 90 minutes during cross-docking in the afternoon heat. What is the diagnosis?",
        "options": [
          "The trucks need colder settings to compensate for the dock",
          "The chain breaks at the handoff: the dock staging is an excursion repeated daily, and the fix is dock discipline (timed staging, refrigerated dock space, load sequencing), not colder trucks",
          "Ice cream quality problems are unavoidable in summer",
          "Stores should be told to freeze the product harder on arrival"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Data",
        "video": 7,
        "prompt": "A chilled product carries 20 days of shelf life. It spends 5 days moving through the chain at its proper temperature, consuming 1 day of shelf life per day. A warm excursion lasting 2 days consumes shelf life at 3 times the normal rate. How many days of shelf life remain when the product reaches the store?",
        "options": [
          "13 days",
          "11 days",
          "9 days",
          "15 days"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "What is the primary operational value of a data logger traveling with a temperature sensitive load?",
        "options": [
          "It cools the product if the temperature rises",
          "It creates a time stamped record of what the product actually experienced, turning quality disputes and compliance questions into readings of evidence instead of arguments",
          "It replaces the need for refrigerated equipment",
          "It guarantees the load will stay in range"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Scenario",
        "video": 8,
        "prompt": "A fashion retailer's returns take three weeks to process. Winter coats returned in early January are not graded until late January and miss the season entirely, so most go straight to liquidation at a fraction of their value. What is the core problem, in course terms?",
        "options": [
          "The liquidation price is negotiated too weakly",
          "Recovered value decays with time in the returns pipeline: slow processing converted resalable seasonal goods into liquidation stock, so grading speed is worth more than any later negotiation",
          "Customers return too many coats",
          "The returns warehouse needs a larger building"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Data",
        "video": 8,
        "prompt": "A store ships 10,000 orders and 1,600 come back. Each return costs 12 dollars in return freight and processing, and loses an average of 20 dollars of product value between the original price and its disposition price. What is the total cost of returns for the period?",
        "options": [
          "19,200 dollars",
          "32,000 dollars",
          "51,200 dollars",
          "320,000 dollars"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "A returned pair of headphones comes back unopened, and inspection verifies the seal is intact and the unit is complete. Which disposition recovers the most value?",
        "options": [
          "Liquidation in bulk with other returns",
          "Resell as new, because a verified unopened unit honestly qualifies for the top of the disposition hierarchy",
          "Recycle for parts and materials",
          "Dispose of it, because all returns are suspect"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Scenario",
        "video": 9,
        "prompt": "A warehouse manager is bonused on on-time shipment rate. The rate looks excellent, but customer complaints about incomplete orders are climbing: the team has been shipping partial orders on time and recording them as shipped complete. What is the course's diagnosis and defense?",
        "options": [
          "The team is dishonest and should simply be replaced",
          "A single KPI with a target is being gamed; the defense is paired metrics, reviewing on-time together with in-full (the perfect order rate), so improving one by degrading the other shows up immediately",
          "On-time rate should be removed from the scoreboard entirely",
          "Customers should be told partial shipments are the new policy"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Data",
        "video": 9,
        "prompt": "Two channels use the same distribution operation. Channel A ships 40,000 orders at a total logistics cost of 520,000 dollars. Channel B ships 10,000 orders at a total logistics cost of 210,000 dollars. Using cost-to-serve, which channel costs more per order, and by how much?",
        "options": [
          "Channel A, by 8.00 dollars per order",
          "Channel B, by 8.00 dollars per order",
          "Channel B, by 3.10 dollars per order",
          "They cost the same per order"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "What does a freight audit actually do?",
        "options": [
          "Negotiates next year's carrier contracts",
          "Verifies freight invoices against the contracted rates, classes, weights, and accessorial schedule, and recovers overcharges before or after payment",
          "Inspects trucks for mechanical safety",
          "Sets the company's freight budget"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Scenario",
        "video": 7,
        "prompt": "A new warehouse temp is handed a pallet that includes undeclared hazardous materials and told to load it quickly onto a general freight truck. What does the course require?",
        "options": [
          "Load it quickly, because freight schedules matter most",
          "Stop: hazardous materials move only when classified, labeled, documented, and handled by trained people, so the load does not move until the hazmat requirements are met",
          "Load it, but place it at the back of the trailer",
          "Refuse all future freight from that customer without checking the paperwork"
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
        "prompt": "A company runs one national distribution center and advertises next day delivery everywhere. To keep the promise it air upgrades a large share of orders at several times the ground cost. An analyst is asked to evaluate the setup. What is the soundest evaluation?",
        "options": [
          "The setup is efficient, because one facility minimizes fixed cost",
          "The promise and the network are mismatched: the company is paying air freight to rent the network its promise requires, and the real decision is adding nodes near demand or repricing and restating the promise",
          "The air carrier should be renegotiated, which solves the problem entirely",
          "Next day delivery should simply be promised more quietly"
        ]
      },
      {
        "id": "final-q2",
        "type": "Data",
        "video": 1,
        "prompt": "Two network designs are compared on annual cost, in thousands of dollars. Design 1 (one facility): fixed cost 500, transport 2,100, inventory 400. Design 2 (three facilities): fixed cost 1,100, transport 1,450, inventory 690. Which design is cheaper on total cost, and by how much?",
        "options": [
          "Design 2, by 240 thousand dollars",
          "Design 1, by 240 thousand dollars",
          "Design 1, by 650 thousand dollars",
          "They are equal on total cost"
        ]
      },
      {
        "id": "final-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "What is the correct professional status of a center of gravity result in a network study?",
        "options": [
          "It is the final location decision, because it is mathematically optimal",
          "It is a starting point that must then be tested against roads, transport rates, labor, and risk, none of which the calculation can see",
          "It is only useful for retail store locations, not distribution facilities",
          "It replaces the need to compare total network costs"
        ]
      },
      {
        "id": "final-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A new distribution center lays out its storage alphabetically by product name because it looks tidy and is easy to explain. Within a month, picking labor cost is far above plan. What went wrong, in course terms?",
        "options": [
          "Nothing; alphabetical layout is the industry standard and labor cost must have another cause",
          "Layout ignored velocity: fast movers are scattered by name across the whole building, so every pick carries maximum travel, and travel is the largest cost in picking",
          "The pickers need more training on the alphabet system",
          "The building is too large, and a smaller building would fix the labor cost"
        ]
      },
      {
        "id": "final-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A warehouse picks 20,000 lines per day. Improving pick accuracy from 98.5 percent to 99.5 percent cuts daily errors from 300 to 100. Each error costs 40 dollars in reshipping, returns handling, and service recovery. How much does the improvement save per day?",
        "options": [
          "800 dollars",
          "2,000 dollars",
          "4,000 dollars",
          "8,000 dollars"
        ]
      },
      {
        "id": "final-q6",
        "type": "Data",
        "video": 2,
        "prompt": "A picker's tour in the current layout is 600 meters, and she walks 40 tours per day. After a re-slotting pass, the average tour is 450 meters at the same 40 tours. How much walking per day does the change remove?",
        "options": [
          "1.5 kilometers",
          "6 kilometers",
          "18 kilometers",
          "24 kilometers"
        ]
      },
      {
        "id": "final-q7",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Which description matches zone picking?",
        "options": [
          "One picker collects items for many orders in one trip and sorts afterward",
          "Each picker is responsible for one area of the warehouse, picks the items located there, and the order moves from zone to zone until complete",
          "Orders are grouped into timed releases matched to carrier departures",
          "Product is stored in the first open location the system finds"
        ]
      },
      {
        "id": "final-q8",
        "type": "Scenario",
        "video": 3,
        "prompt": "Before a robotics purchase, an operations review finds that a third of the company's SKUs have no recorded dimensions or weights, and inventory records disagree with the shelves on roughly one count in seven. What is the right sequence?",
        "options": [
          "Buy the robots now and let the vendor's engineers sort out the data during installation",
          "Fix the master data and record accuracy first: automation takes its instructions from that data, so automating on top of it industrializes the errors",
          "Cancel all technology spending permanently",
          "Hire more cycle counters and revisit automation in five years"
        ]
      },
      {
        "id": "final-q9",
        "type": "Scenario",
        "video": 3,
        "prompt": "A receiving supervisor must verify a full trailer of mixed cases against its shipment notice before a carrier deadline. Scanning every case barcode takes the team about 40 minutes. She is offered an RFID portal read of the whole load. What is the operational case for the portal?",
        "options": [
          "RFID tags make the cases lighter",
          "The portal reads every tag in the load in one pass without line of sight, turning a 40 minute unit by unit scan into a single bulk verification, which is the difference between checking the load and waving it through",
          "RFID eliminates the need for a shipment notice",
          "The portal also unloads the trailer"
        ]
      },
      {
        "id": "final-q10",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "What does a goods-to-person system actually change about picking work?",
        "options": [
          "It makes pickers walk faster between shelves",
          "It brings storage to a stationary picker, deleting travel, which is the largest time cost in manual picking",
          "It removes the need for a warehouse management system",
          "It eliminates inventory records"
        ]
      },
      {
        "id": "final-q11",
        "type": "Scenario",
        "video": 4,
        "prompt": "Capacity has tightened across the market. A shipper known for unpredictable tender volumes, slow loading that keeps drivers waiting, and messy shipment data finds its tenders rejected while a competitor's loads move. What is the course's explanation and remedy?",
        "options": [
          "Carriers are acting unfairly and should be reported",
          "In a tight market carriers choose their freight, and this shipper is expensive to serve; becoming a shipper of choice (predictable volume, fast turns at the dock, clean data) is the remedy within its control",
          "The shipper should double its rates budget and accept the rejections",
          "The shipper should tender the same load to every carrier at once"
        ]
      },
      {
        "id": "final-q12",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "A carrier's claims ratio has doubled over two quarters while its rates and on-time performance are unchanged. What does the scorecard review conclude?",
        "options": [
          "Nothing is wrong, because claims are the insurer's problem",
          "The carrier is handling freight worse: loss and damage are rising, so the total cost of the carrier is rising even at a flat rate, and the review should demand a corrective plan or shift volume",
          "The shipper should file fewer claims to improve the ratio",
          "Claims ratio is a finance metric with no operational meaning"
        ]
      },
      {
        "id": "final-q13",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "What is a routing guide for?",
        "options": [
          "A map of the fastest highways between two cities",
          "The ordered list of primary and backup carriers for each lane, so a rejected or failed tender moves to the next carrier by procedure at a known price",
          "A driver's turn by turn directions",
          "The schedule of carrier sales visits"
        ]
      },
      {
        "id": "final-q14",
        "type": "Scenario",
        "video": 5,
        "prompt": "A company's base freight rates are flat year over year and shipment volumes are flat, yet total freight spend rises 12 percent. The finance team asks where the increase is hiding. Where does the course say to look first?",
        "options": [
          "The base rates must secretly have risen",
          "The other two layers of the invoice: fuel surcharge movement with diesel prices, and accessorial growth from detention, residential, and correction charges, which rise without any rate change",
          "The accounting system must be double counting invoices",
          "Freight spend cannot rise when rates and volume are flat"
        ]
      },
      {
        "id": "final-q15",
        "type": "Data",
        "video": 5,
        "prompt": "A truckload invoice shows a linehaul of 2,400 dollars. The fuel surcharge table in the contract puts the surcharge at 22 percent of linehaul this month. A detention charge of 150 dollars also applies. What is the correct invoice total?",
        "options": [
          "2,550 dollars",
          "2,928 dollars",
          "3,078 dollars",
          "3,300 dollars"
        ]
      },
      {
        "id": "final-q16",
        "type": "Data",
        "video": 5,
        "prompt": "A crate weighs 200 pounds and measures 48 x 40 x 36 inches. What is its density in pounds per cubic foot?",
        "options": [
          "0.2 pounds per cubic foot",
          "5 pounds per cubic foot",
          "8.33 pounds per cubic foot",
          "50 pounds per cubic foot"
        ]
      },
      {
        "id": "final-q17",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "When is a detention charge legitimately billed?",
        "options": [
          "Whenever a shipment arrives late",
          "When the shipper or receiver holds the carrier's driver and equipment beyond the agreed free time for loading or unloading",
          "When fuel prices rise during the trip",
          "When the load requires a liftgate"
        ]
      },
      {
        "id": "final-q18",
        "type": "Scenario",
        "video": 6,
        "prompt": "A retailer wants to offer same day delivery across a large metro area. Its only stock sits in a distribution center 90 minutes outside the city. Which model decision addresses the actual constraint?",
        "options": [
          "Faster vans on the existing route",
          "Put stock inside the metro, through ship-from-store or a forward stocking location, because the binding constraint is distance between stock and customer, not vehicle speed",
          "A larger distribution center further from the city",
          "Promise same day and apologize when it fails"
        ]
      },
      {
        "id": "final-q19",
        "type": "Data",
        "video": 6,
        "prompt": "Route A runs 50 stops over 100 miles and costs 400 dollars all in. Route B runs 90 stops over 110 miles and costs 450 dollars all in. What is the cost per stop on Route B, and what explains it being lower than Route A's despite more miles?",
        "options": [
          "4.09 dollars; B's driver is paid less per mile",
          "5.00 dollars; B's higher stop density spreads its route cost across far more deliveries, and density, not distance, drives cost per stop",
          "8.00 dollars; longer routes always cost more per stop",
          "9.00 dollars; B spends more overall, so each stop must cost more"
        ]
      },
      {
        "id": "final-q20",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "What is the core operational benefit of a locker network to the delivery company?",
        "options": [
          "Lockers advertise the brand in public places",
          "Many parcels are delivered in a single stop with no possibility of a failed attempt, converting the most expensive, least certain part of the route into the cheapest, most certain part",
          "Lockers remove the need for delivery vehicles",
          "Customers prefer carrying parcels home themselves"
        ]
      },
      {
        "id": "final-q21",
        "type": "Scenario",
        "video": 7,
        "prompt": "A pharmaceutical shipment arrives at a hospital dock showing an in range temperature. The logger record shows a four hour spike above the specified range in the middle of the journey. The receiving pharmacist asks what to do. What is the course's answer?",
        "options": [
          "Accept the shipment, because the final temperature is in range",
          "Quarantine the shipment and assess it against the product's stability data: the excursion, not the arrival reading, determines what the product experienced, and the logger record is the evidence the decision stands on",
          "Reject every shipment from that carrier forever",
          "Average the spike with the rest of the trip and accept if the average is in range"
        ]
      },
      {
        "id": "final-q22",
        "type": "Data",
        "video": 7,
        "prompt": "A refrigerated load holds 2,000 cartons valued at 45 dollars each. A temperature excursion spoils 6 percent of the load. What is the value destroyed?",
        "options": [
          "540 dollars",
          "900 dollars",
          "5,400 dollars",
          "54,000 dollars"
        ]
      },
      {
        "id": "final-q23",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "For which freight does a documented chain of custody matter most?",
        "options": [
          "Bulk gravel moving ten miles",
          "High value and regulated goods such as pharmaceuticals and electronics, where every handoff must be provable for security, quality, and liability",
          "Empty pallets being returned to a pool",
          "Freight that never changes vehicles"
        ]
      },
      {
        "id": "final-q24",
        "type": "Scenario",
        "video": 8,
        "prompt": "A retailer's returns data shows one product's returns are dominated by a single reason: customers order the wrong size because the size chart on the product page understates the measurements. The returns manager proposes hiring two more grading staff. What is the better course response?",
        "options": [
          "Hire the staff; returns volume is a fixed fact of life",
          "Fix the size chart: the returns file is product research identifying an upstream cause, and removing the cause cuts the backward flow itself, which no amount of grading capacity can do",
          "Shorten the return window so fewer customers can send the product back",
          "Move the product to final sale with no returns allowed"
        ]
      },
      {
        "id": "final-q25",
        "type": "Data",
        "video": 8,
        "prompt": "Five hundred returned units are dispositioned: 300 resell as new at their full 60 dollar value, 120 resell as open box at 42 dollars, and 80 are liquidated at 9 dollars. What share of the units' original full value (500 x 60 = 30,000 dollars) was recovered?",
        "options": [
          "47.5 percent",
          "63.4 percent",
          "79.2 percent",
          "100 percent"
        ]
      },
      {
        "id": "final-q26",
        "type": "Data",
        "video": 8,
        "prompt": "A returned seasonal item is worth 80 dollars if graded and listed in week 1. Its value falls 25 percent for each week it waits in the returns pipeline. It is processed in week 3, after two weeks of decay. What is it worth?",
        "options": [
          "20 dollars",
          "40 dollars",
          "45 dollars",
          "60 dollars"
        ]
      },
      {
        "id": "final-q27",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "What is grading, in reverse logistics?",
        "options": [
          "Scoring carriers on their returns performance",
          "Inspecting each returned unit and classifying its condition so it can be routed to the highest value disposition it honestly qualifies for",
          "Rating customers by how often they return items",
          "Setting the markdown schedule for clearance goods"
        ]
      },
      {
        "id": "final-q28",
        "type": "Scenario",
        "video": 9,
        "prompt": "A freight audit finds that 8 percent of a company's invoices were billed above the contracted rates and accessorial schedule, and the overcharges were paid without question for a year. What does the finding actually indict?",
        "options": [
          "Only the carriers, who should refund the money and be dropped",
          "The missing control: invoices were paid without verification against the contract, so the fix is recovering the overcharges and installing audit before payment, because the contract price is only real if someone checks it",
          "The audit itself, which should have been run by the carriers",
          "Nothing; an 8 percent error rate is normal and acceptable"
        ]
      },
      {
        "id": "final-q29",
        "type": "Data",
        "video": 9,
        "prompt": "A trailer has 3,200 cubic feet of usable capacity. The average load fills 2,560 cubic feet. What is the load utilization?",
        "options": [
          "20 percent",
          "64 percent",
          "80 percent",
          "125 percent"
        ]
      },
      {
        "id": "final-q30",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "Why does the course insist on-time in-full be reviewed alongside fill rate and damage rate rather than alone?",
        "options": [
          "More metrics always look better in a board presentation",
          "Because a lone metric with a target gets gamed: partial or damaged shipments can protect an on-time number, and the paired metrics expose the trade in the same report",
          "Because on-time in-full is not a real logistics metric",
          "Because fill rate is the only metric customers care about"
        ]
      }
    ]
  }
];
