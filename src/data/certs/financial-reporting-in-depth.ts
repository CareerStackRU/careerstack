/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-accounting-l2/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in financial-reporting-in-depth-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "Revenue Recognition: The Five-Step Model",
    "youtubeId": null,
    "coreConcepts": [
      "Revenue is recognized when a business satisfies a performance obligation by transferring a promised good or service to a customer, in the amount the business expects to receive. This is the ASC 606 model used by nearly all US companies.",
      "The five steps: (1) identify the contract, (2) identify the performance obligations in it, (3) determine the transaction price, (4) allocate the price to the obligations by their standalone selling prices, (5) recognize revenue as each obligation is satisfied.",
      "A performance obligation is distinct when the customer can benefit from the good or service on its own and it is separately identifiable from the other promises in the contract. A machine and a service plan it can run without are usually two obligations. Installation that fundamentally customizes the machine may merge with it into one.",
      "An obligation is satisfied over time when the customer simultaneously receives and consumes the benefit (a monthly service), when the work creates or improves an asset the customer controls, or when the asset has no alternative use and the seller has an enforceable right to payment for work done. Otherwise it is satisfied at a point in time, usually delivery.",
      "A contract liability (unearned or deferred revenue) is recorded when the customer pays before the seller performs. A contract asset or receivable is recorded when the seller performs before the right to payment is unconditional.",
      "The allocation step is where bundle discounts land: a discount is spread across obligations in proportion to standalone prices unless it clearly belongs to one obligation.",
      "Step one is a real gate, not a formality: a contract counts only when both sides have approved it, the rights and the payment terms are identifiable, the deal has commercial substance, and collection is probable. A handshake with a customer who plainly cannot pay is not step one material.",
      "Contracts change after signing. A modification that adds distinct goods or services at prices reflecting their standalone selling prices is treated as a separate new contract. A modification that does not meet that test is folded into the original contract, sometimes rewriting revenue already booked. The five steps rerun every time the deal itself changes."
    ],
    "keyTerms": [
      {
        "term": "Performance obligation",
        "definition": "a promise in a contract to transfer a distinct good or service to the customer."
      },
      {
        "term": "Transaction price",
        "definition": "the amount of consideration the seller expects to be entitled to in exchange for the goods or services."
      },
      {
        "term": "Standalone selling price",
        "definition": "the price at which the seller would sell the good or service separately to a customer."
      },
      {
        "term": "Contract liability",
        "definition": "an obligation to perform in the future because the customer has already paid."
      },
      {
        "term": "Contract asset",
        "definition": "a right to consideration for performance already delivered, conditional on something other than the passage of time."
      },
      {
        "term": "Distinct",
        "definition": "a good or service the customer can benefit from on its own and that is separately identifiable from other promises in the contract."
      },
      {
        "term": "Contract modification",
        "definition": "a change to an approved contract's scope or price; treated as a separate contract when it adds distinct goods at prices reflecting their standalone selling prices, and folded into the original contract otherwise."
      }
    ],
    "anchorExample": "A software company signs a contract for $13,500 covering implementation work plus a 12 month subscription. The implementation sells separately for $3,000 and the subscription sells separately for $12,000. Total standalone prices: $3,000 + $12,000 = $15,000. Subscription share: $12,000 / $15,000 = 80 percent. Allocated price: 80 percent of $13,500 = $10,800. Implementation share: $3,000 / $15,000 = 20 percent. Allocated price: 20 percent of $13,500 = $2,700. Check: $10,800 + $2,700 = $13,500, the full contract price. The implementation is completed at the start of the contract, so its $2,700 is recognized at that point in time. The subscription is satisfied over time: $10,800 / 12 months = $900 of revenue per month. If the customer paid the full $13,500 up front, the company would start with a $13,500 contract liability and draw it down as it performs: $2,700 at implementation, then $900 a month.",
    "walkAway": [
      "Revenue follows performance, not invoices and not cash. Every question in this video is answered by asking what has been transferred to the customer so far.",
      "Bundles are unbundled on paper first: allocate by standalone selling prices, then recognize each piece on its own timing.",
      "Over time versus point in time is the single judgment that sets the revenue calendar for most contracts."
    ]
  },
  {
    "video": 2,
    "title": "Revenue Judgment Calls",
    "youtubeId": null,
    "coreConcepts": [
      "Gross versus net: a principal controls the good or service before it reaches the customer and reports revenue gross, with the cost shown separately. An agent arranges for someone else to provide it and reports only its fee or commission, net. Indicators of a principal: primary responsibility for fulfillment, inventory risk, and price setting power.",
      "Variable consideration (bonuses, rebates, discounts, refunds) is included in the transaction price only to the extent it is probable that a significant revenue reversal will not occur when the uncertainty resolves. This is the constraint, and it is deliberately conservative.",
      "Sales with a right of return: the seller recognizes revenue only for the goods it expects not to come back, records a refund liability for the expected returns, and records a returns asset for the cost of goods it expects to recover.",
      "Bill-and-hold: revenue before physical delivery is allowed only when strict criteria are met: a substantive reason for the arrangement, the product is identified separately as the customer's, it is ready for transfer, and the seller cannot use it or sell it to someone else.",
      "Contract costs: incremental costs of obtaining a contract (such as a sales commission) are capitalized and amortized when the contract is longer than a year, rather than expensed immediately.",
      "The financing component: when a customer pays long before delivery, or long after, part of the price is really interest for the wait, and it is separated from revenue when the gap is significant. A customer paying two years early is partly lending the company money, so some of that price is interest expense, not revenue. Paying long after delivery flips it: part of the price is interest income the company earns by financing the customer. Gaps of twelve months or less get a practical expedient and skip the split.",
      "Each of these judgments is disclosed in the revenue note of a real 10-K, and a reader hunts four things there: disaggregated revenue (growth broken into lines that make sense, not one flattering total), contract balances (how much customers prepaid and how much performance is still owed), remaining performance obligations (the contracted backlog waiting to be earned), and the significant judgments section, where the company describes its own calls. Aggressive companies describe them in the smallest print they can get away with, which is itself information."
    ],
    "keyTerms": [
      {
        "term": "Principal",
        "definition": "the party that controls a good or service before transfer and reports revenue gross."
      },
      {
        "term": "Agent",
        "definition": "the party that arranges for another party to provide the good or service and reports revenue net of amounts paid to that party."
      },
      {
        "term": "Variable consideration",
        "definition": "any part of the price that can change, such as bonuses, penalties, rebates, or refunds."
      },
      {
        "term": "Constraint",
        "definition": "the rule limiting variable consideration to amounts for which a significant reversal is not probable."
      },
      {
        "term": "Refund liability",
        "definition": "the amount of consideration received that the seller expects to return to customers."
      },
      {
        "term": "Bill-and-hold",
        "definition": "an arrangement where the seller bills the customer and holds the product, which the customer has accepted, for later delivery."
      },
      {
        "term": "Financing component",
        "definition": "the interest element hiding inside a contract price when payment and performance sit far apart in time, separated from revenue when the gap is significant."
      }
    ],
    "anchorExample": "A marketplace sells a hotel room night for $500. The marketplace keeps a 10 percent commission and sends the rest to the hotel. The hotel controls the room, sets the service, and bears the fulfillment risk. The marketplace is an agent. Marketplace revenue is the commission only: 10 percent of $500 = $50, reported net. The $450 sent to the hotel is never the marketplace's revenue. If the same company bought room nights in bulk, held the inventory risk, and set its own resale prices, it would be a principal: revenue of $500 gross and a $450 cost. Same $50 of profit, a tenfold difference in reported revenue. This is why gross versus net is one of the most consequential presentation calls in reporting. Second check, right of return: a seller ships 500 units at $40 each and expects 5 percent to be returned. Revenue is recognized on the 95 percent expected to stay sold: 500 × $40 × 0.95 = $19,000, with a refund liability of $1,000 for the rest.",
    "walkAway": [
      "Principal reports gross, agent reports net. Control before transfer decides which, and the choice moves reported revenue enormously while profit stays the same.",
      "Variable consideration is included only when a significant reversal is not probable. When in doubt, the standard says wait.",
      "Returns are estimated up front: revenue is booked net of expected returns, with a refund liability for the rest."
    ]
  },
  {
    "video": 3,
    "title": "Inventory Methods and Their Effects",
    "youtubeId": null,
    "coreConcepts": [
      "When identical units are bought at different prices, the cost flow assumption decides which costs become cost of goods sold and which stay in ending inventory. The physical flow of goods is irrelevant to the choice.",
      "FIFO (first in, first out): the oldest costs go to cost of goods sold; ending inventory carries the newest costs. In rising prices, FIFO gives the lowest cost of goods sold, the highest gross profit, and a balance sheet inventory figure close to current cost.",
      "LIFO (last in, first out): the newest costs go to cost of goods sold; ending inventory carries old, sometimes decades old, costs. In rising prices, LIFO gives the highest cost of goods sold, the lowest profit, and the lowest taxes. It is allowed under US GAAP and banned under IFRS.",
      "Weighted average: every unit is costed at the average cost of goods available, landing between FIFO and LIFO on every measure.",
      "The LIFO conformity rule: a US company that uses LIFO on its tax return must also use LIFO in its financial statements. The tax benefit cannot be taken while showing investors FIFO profits.",
      "The LIFO reserve is the disclosed difference between LIFO inventory and what inventory would be under FIFO. Analysts add it back: FIFO inventory = LIFO inventory + LIFO reserve. A liquidation of old LIFO layers can spike profit when old cheap costs flow into cost of goods sold.",
      "Inventory is written down when net realizable value falls below cost (for FIFO and weighted average) and the write down cannot be reversed under US GAAP.",
      "Inventory turnover and days on hand are the speedometer: they translate the method into operations. Inventory piling up faster than sales grow is a warning under any method, because unsold stock is where optimistic forecasts go to be stored."
    ],
    "keyTerms": [
      {
        "term": "FIFO",
        "definition": "cost flow assumption that the first costs incurred are the first charged to cost of goods sold."
      },
      {
        "term": "LIFO",
        "definition": "cost flow assumption that the last costs incurred are the first charged to cost of goods sold."
      },
      {
        "term": "Weighted average cost",
        "definition": "costing every unit at the average cost of all units available for sale in the period."
      },
      {
        "term": "LIFO reserve",
        "definition": "the cumulative difference between inventory reported under LIFO and its value under FIFO."
      },
      {
        "term": "LIFO conformity rule",
        "definition": "the US tax rule requiring LIFO for taxes to be matched by LIFO for financial reporting."
      },
      {
        "term": "Net realizable value",
        "definition": "the expected selling price of inventory minus the costs needed to complete and sell it."
      },
      {
        "term": "LIFO liquidation",
        "definition": "selling into old, low cost LIFO layers, which drops those costs into cost of goods sold and inflates profit."
      },
      {
        "term": "Inventory turnover",
        "definition": "how many times inventory is sold and replaced in a period, computed as cost of goods sold divided by average inventory."
      },
      {
        "term": "Days on hand",
        "definition": "the average number of days inventory sits before it sells; the inverse view of turnover."
      }
    ],
    "anchorExample": "A parts dealer holds these purchases: beginning inventory 100 units at $10 ($1,000), then buys 200 units at $12 ($2,400), then 200 units at $14 ($2,800). Goods available: 500 units costing $6,200. During the period it sells 350 units, leaving 150 in ending inventory. FIFO cost of goods sold: 100 × $10 + 200 × $12 + 50 × $14 = $1,000 + $2,400 + $700 = $4,100. Ending inventory: 150 × $14 = $2,100. Check: $4,100 + $2,100 = $6,200. LIFO cost of goods sold: 200 × $14 + 150 × $12 = $2,800 + $1,800 = $4,600. Ending inventory: 100 × $10 + 50 × $12 = $1,000 + $600 = $1,600. Check: $4,600 + $1,600 = $6,200. Weighted average: average cost = $6,200 / 500 = $12.40 per unit. Cost of goods sold: 350 × $12.40 = $4,340. Ending inventory: 150 × $12.40 = $1,860. Check: $4,340 + $1,860 = $6,200. LIFO reserve in this period: $2,100 − $1,600 = $500. Prices rose all period, so the pattern is exact: LIFO reports $500 more cost of goods sold and $500 less profit before tax than FIFO, and pays less tax. Nothing physical differed at all.",
    "walkAway": [
      "The method is a cost flow assumption, not a description of which units shipped. Only the numbers move, never the warehouse.",
      "Rising prices: FIFO maximizes reported profit and inventory; LIFO minimizes both and cuts the tax bill. Falling prices reverse every one of those.",
      "Convert before you compare: FIFO inventory equals LIFO inventory plus the LIFO reserve, and a shrinking reserve can mean a liquidation is flattering profit."
    ]
  },
  {
    "video": 4,
    "title": "Long-Lived Assets and Depreciation Choices",
    "youtubeId": null,
    "coreConcepts": [
      "Capitalize costs that get the asset ready for its intended use: purchase price, freight, installation, testing, and site preparation. Expense costs that merely maintain the asset: routine repairs, cleaning, and minor parts.",
      "A major overhaul or component replacement that extends life or adds capacity is capitalized, because it creates future benefit beyond the original plan.",
      "Depreciable base is cost minus salvage value. Land is not depreciated. Construction in progress is not depreciated until the asset is placed in service.",
      "Straight line spreads the base evenly. Double declining balance applies a fixed rate (twice the straight line rate) to the shrinking book value and ignores salvage in the yearly calculation, never letting book value fall below salvage. Units of production ties depreciation to actual output.",
      "Method choice is an earnings pattern choice: declining balance front loads expense, straight line levels it, units of production follows activity. Total depreciation over the life is the same depreciable base under all three.",
      "Changes in useful life or salvage value are changes in estimate: applied prospectively over the remaining life, with no restatement of prior years and no going back to fix earlier depreciation.",
      "Component depreciation: big assets are really bundles. An airframe, its engines, and its seats have very different lives, so each component gets its own depreciation schedule instead of pretending the whole asset ages as one.",
      "Where depreciation lands matters: depreciation on factory machines is a product cost that pools into inventory and reaches the income statement inside cost of goods sold only when the goods sell. Depreciation on the headquarters building is a period expense, straight to the income statement. Same word, two different roads, and the road decides when profit feels it.",
      "Fully depreciated assets still in use stay on the books at cost and accumulated depreciation until they are retired or sold.",
      "Reading the fleet: analysts compare accumulated depreciation with total asset cost to estimate how old a company's asset base is. A fleet running near fully depreciated is a fleet whose replacement spending is coming, a future cash demand that never appears in this year's depreciation line."
    ],
    "keyTerms": [
      {
        "term": "Capitalize",
        "definition": "to record a cost as an asset on the balance sheet rather than as a current expense."
      },
      {
        "term": "Depreciable base",
        "definition": "cost minus estimated salvage value; the total amount to be depreciated over the asset's life."
      },
      {
        "term": "Salvage value",
        "definition": "the estimated amount recoverable when the asset is retired from service."
      },
      {
        "term": "Double declining balance",
        "definition": "an accelerated method applying twice the straight line rate to the opening book value each year."
      },
      {
        "term": "Units of production",
        "definition": "a method charging depreciation in proportion to the output produced in the period."
      },
      {
        "term": "Change in estimate",
        "definition": "a revision of life or salvage based on new information, applied prospectively only."
      },
      {
        "term": "Component depreciation",
        "definition": "depreciating the significant parts of a large asset separately, each on its own life and schedule."
      }
    ],
    "anchorExample": "A machine costs $60,000, with an estimated salvage value of $6,000 and a six year life. Depreciable base: $60,000 − $6,000 = $54,000. Straight line: $54,000 / 6 = $9,000 per year. Double declining balance: the rate is 2 / 6 = one third of book value. Year 1: $60,000 × 1/3 = $20,000, leaving a book value of $40,000. Year 2: $40,000 × 1/3 = $13,333, leaving $26,667. Salvage is not subtracted first under this method; it only acts as a floor. Units of production: expected lifetime output is 90,000 units, so the rate is $54,000 / 90,000 = $0.60 per unit. A year producing 12,000 units records 12,000 × $0.60 = $7,200. Change in estimate: after two years of straight line, accumulated depreciation is $18,000 and book value is $42,000. Management revises the remaining life to seven more years and salvage to $7,000. New yearly depreciation: ($42,000 − $7,000) / 7 = $5,000 per year, starting now. The first two years are never restated.",
    "walkAway": [
      "Capitalize what creates or extends future benefit; expense what only maintains. That one line decides most asset questions.",
      "All methods depreciate the same base over the life. They differ only in timing, which is exactly why management's choice is worth reading.",
      "Life and salvage changes are prospective. If a company restates past depreciation for a life change, something is wrong."
    ]
  },
  {
    "video": 5,
    "title": "Impairment, Disposals, and Write-Downs",
    "youtubeId": null,
    "coreConcepts": [
      "Long-lived assets held and used are tested for impairment when events suggest the carrying value may not be recoverable: a falling market, losses in the unit, a decision to exit, damage, or a major adverse change in use.",
      "Step 1, the recoverability test: compare the carrying value with the sum of undiscounted future cash flows expected from the asset group. If the undiscounted flows cover the carrying value, there is no impairment, even if fair value is lower. Undiscounted is deliberate; it screens out assets that will still pay for themselves.",
      "Step 2, measurement: if the test fails, the impairment loss is carrying value minus fair value, and the written down amount becomes the new cost basis. Under US GAAP the loss is never written back up if value recovers.",
      "Assets held for sale are measured at the lower of carrying value or fair value less cost to sell, and depreciation stops while they are held for sale.",
      "Disposals: remove the asset's cost and its accumulated depreciation, record what was received, and report the difference between proceeds and book value as a gain or loss. A sale, an abandonment, and a trade in all follow this shape.",
      "Abandonment has its own wrinkle: an asset to be abandoned keeps being depreciated, on a shortened life, until the day it actually stops being used. Calling something abandoned does not let a company dump its remaining cost into one dramatic quarter.",
      "Goodwill plays by different rules entirely: it is tested for impairment at least annually at the reporting unit level, with its own one step comparison. Do not drag the two step test onto it.",
      "The undiscounted screen has a consequence readers should expect: an asset can be worth far less than its carrying value on the open market and still record no impairment, as long as using it generates enough raw cash to cover the books, so write downs tend to arrive late and in clusters. International rules differ on the exit: IFRS allows an impairment to reverse if value recovers; US rules forbid it.",
      "A write down is not a cash event. It is the accounting system admitting that past spending will not be recovered, and it cuts future depreciation because the basis shrank."
    ],
    "keyTerms": [
      {
        "term": "Impairment",
        "definition": "a loss recognized when an asset's carrying value exceeds what it can recover."
      },
      {
        "term": "Recoverability test",
        "definition": "comparing carrying value with undiscounted expected future cash flows from the asset."
      },
      {
        "term": "Fair value",
        "definition": "the price that would be received to sell the asset in an orderly transaction."
      },
      {
        "term": "Asset group",
        "definition": "the lowest level of assets producing largely independent cash flows, the unit at which impairment is tested."
      },
      {
        "term": "Held for sale",
        "definition": "an asset meeting the criteria for imminent sale, carried at the lower of carrying value or fair value less cost to sell, with depreciation stopped."
      },
      {
        "term": "Book value (carrying value)",
        "definition": "cost minus accumulated depreciation and any impairment losses."
      },
      {
        "term": "Goodwill",
        "definition": "the intangible premium recorded when one company buys another; it is not run through the two step impairment test, but tested at least annually at the reporting unit level with its own one step comparison."
      }
    ],
    "anchorExample": "A production line has a carrying value of $500,000. Management's best estimate of its future undiscounted cash flows is $420,000, and its fair value is $360,000. Step 1: $420,000 of expected cash flows is less than the $500,000 carrying value. The asset fails the recoverability test. Step 2: impairment loss = $500,000 − $360,000 = $140,000. The line is written down to $360,000, its new basis. Contrast: if the undiscounted cash flows had been $520,000, there would be no impairment at all, even with fair value at $360,000, because the line will still earn back its carrying value in use. Disposal check: equipment costing $40,000 with accumulated depreciation of $28,000 has a book value of $12,000. Sold for $15,000, the gain is $15,000 − $12,000 = $3,000. Sold for $9,000, the loss is $12,000 − $9,000 = $3,000.",
    "walkAway": [
      "Two steps, in order: undiscounted cash flows decide whether a loss exists; fair value decides how big it is. Skipping step 1 is the classic exam and practice error.",
      "US GAAP never reverses an impairment on assets held and used. A write down is permanent, which is why companies resist and delay them.",
      "Every disposal is the same three moves: clear the cost, clear the accumulated depreciation, book the difference as gain or loss."
    ]
  },
  {
    "video": 6,
    "title": "Leases at a Working Level",
    "youtubeId": null,
    "coreConcepts": [
      "Under ASC 842, a lessee puts nearly every lease longer than 12 months on the balance sheet as a right-of-use (ROU) asset and a lease liability. The old trick of keeping operating leases invisible is gone.",
      "The lease liability is the present value of the lease payments not yet paid, discounted at the rate implicit in the lease if known, otherwise the lessee's incremental borrowing rate.",
      "Classification still matters for the income statement. A lease is a finance lease if it meets any one of five tests: ownership transfers, a purchase option is reasonably certain to be exercised, the term covers the major part of the asset's remaining economic life, the present value of payments is substantially all of the asset's fair value, or the asset is so specialized it has no alternative use to the lessor.",
      "Finance lease expense is front loaded: interest on the liability plus straight line amortization of the ROU asset is highest in year one and falls each year, like a loan plus depreciation.",
      "Operating lease expense is a single straight line cost each period, even though the balance sheet still carries the asset and liability. The liability shrinks by payments minus the interest portion, and the ROU asset is the plug that keeps the expense level.",
      "Total cash paid over the lease is identical under both classifications. Only the expense pattern and the statement geography differ, which is why classification fights are about reported numbers, not economics.",
      "Short term leases of 12 months or less can stay off the balance sheet by election, but the lease term includes renewal periods the lessee is reasonably certain to exercise, so serial 11 month leases on a location the business plainly needs do not escape.",
      "Sale and leaseback: a company sells an asset, often its headquarters, books the cash, and leases the building back for decades. The gain on the sale is real, but so is the new liability; readers who celebrate the cash without reading the lease note are reading half a transaction.",
      "The lessor side of all this mirrors the same classification logic, with sales type and direct financing leases replacing the lessee's labels."
    ],
    "keyTerms": [
      {
        "term": "Right-of-use asset",
        "definition": "the lessee's recorded right to use the leased asset over the lease term."
      },
      {
        "term": "Lease liability",
        "definition": "the present value of lease payments not yet paid."
      },
      {
        "term": "Finance lease",
        "definition": "a lease meeting any of the five classification tests, accounted for like a financed purchase."
      },
      {
        "term": "Operating lease",
        "definition": "a lease meeting none of the tests, expensed on a straight line basis while still recorded on the balance sheet."
      },
      {
        "term": "Incremental borrowing rate",
        "definition": "the rate a lessee would pay to borrow, on a collateralized basis over a similar term, the amount of the lease payments."
      },
      {
        "term": "Lease term",
        "definition": "the noncancellable period plus renewal or termination options whose exercise is reasonably certain."
      },
      {
        "term": "Sale and leaseback",
        "definition": "selling an asset and immediately leasing it back from the buyer, converting ownership into a long term lease obligation."
      }
    ],
    "anchorExample": "A company leases equipment for three years at $10,000 per year, paid at each year end. The discount rate is 5 percent. Present value of the payments: the annuity factor for 5 percent and 3 years is 2.72325, so the lease liability and ROU asset at commencement are $10,000 × 2.72325 = $27,232. Finance lease, year 1: interest = $27,232 × 5 percent = $1,362. ROU amortization = $27,232 / 3 = $9,077. Total year 1 expense = $1,362 + $9,077 = $10,439. Liability after the first $10,000 payment: $27,232 + $1,362 − $10,000 = $18,594. Operating lease, year 1: a single expense of total payments divided by the term: $30,000 / 3 = $10,000. Same lease, same cash: the finance lease reports $10,439 of expense in year 1 and less later; the operating lease reports $10,000 every year. By year 3 the finance lease total falls below $10,000, and across the whole lease both classifications account for the same cash: the three year totals match at $30,000 of payments.",
    "walkAway": [
      "ASC 842 puts both lease types on the balance sheet. Classification now changes the income statement pattern, not whether the lease appears.",
      "The liability is present value, never the sum of the payments. Discounting is the whole measurement.",
      "Finance is front loaded, operating is level, cash is identical. When a company's lease mix shifts, margins move without any change in the business."
    ]
  },
  {
    "video": 7,
    "title": "Debt Reporting: Bonds, Premiums, and Discounts",
    "youtubeId": null,
    "coreConcepts": [
      "A bond's issue price is the present value of its two promises: the stream of interest payments (an annuity) plus the face value at maturity, both discounted at the market rate on the issue date, not the stated rate.",
      "If the stated (coupon) rate exceeds the market rate, investors pay a premium above face. If it falls short, the bond sells at a discount. At par, the two rates are equal.",
      "The premium or discount is not a gain or loss at issue. It is an adjustment to interest expense spread over the bond's life, because the true cost of borrowing is the market rate.",
      "The effective interest method: each period, interest expense equals the carrying value times the market rate. Cash interest equals face times the stated rate. The difference amortizes the premium or discount, and the carrying value walks toward face value at maturity.",
      "On a discount bond, expense exceeds cash paid and the carrying value climbs. On a premium bond, expense is less than cash paid and the carrying value falls. Straight line amortization exists but the effective interest method is the required default because it keeps the effective rate constant.",
      "Early extinguishment: if debt is retired before maturity, the gain or loss is the carrying value minus the price paid to retire it. Paying less than carrying value books a gain, which usually means the company's credit or market rates moved against the bondholders.",
      "Current versus long term: the portion of principal due within a year is a current liability, and debt covenant violations can force the whole balance into current, which is why covenants are disclosed and watched.",
      "Reading the debt footnote: the maturity ladder shows which years the principal comes due, and a wall of maturities in one year is a refinancing risk no ratio captures. The rate column separates fixed from floating, telling you whose problem rising rates become. Issuance costs, the legal and underwriting fees of borrowing, ride on the balance sheet as a reduction of the debt and amortize like a discount. Read the ladder, the rates, and the covenants together and you know not just what a company owes, but when it can hurt."
    ],
    "keyTerms": [
      {
        "term": "Stated rate (coupon rate)",
        "definition": "the rate printed on the bond, used to compute the cash interest payment."
      },
      {
        "term": "Market rate (effective rate)",
        "definition": "the yield investors demand on the issue date, used to price the bond and to compute interest expense."
      },
      {
        "term": "Premium",
        "definition": "the excess of the issue price over face value, arising when the stated rate exceeds the market rate."
      },
      {
        "term": "Discount",
        "definition": "the shortfall of the issue price below face value, arising when the stated rate is below the market rate."
      },
      {
        "term": "Carrying value",
        "definition": "face value plus unamortized premium or minus unamortized discount; the balance sheet amount of the debt."
      },
      {
        "term": "Effective interest method",
        "definition": "amortizing premium or discount so that interest expense each period is a constant market rate times the carrying value."
      },
      {
        "term": "Extinguishment",
        "definition": "retiring debt before or at maturity, producing a gain or loss for the difference between the price paid and the carrying value."
      },
      {
        "term": "Maturity ladder",
        "definition": "the schedule in the debt footnote showing how much principal comes due in each future year."
      },
      {
        "term": "Issuance costs",
        "definition": "the legal and underwriting fees of issuing debt, recorded as a reduction of the debt balance and amortized like a discount."
      }
    ],
    "anchorExample": "A company issues $100,000 of three year bonds with an 8 percent stated rate, interest paid annually. The market rate for similar debt is 10 percent. Cash interest each year: $100,000 × 8 percent = $8,000. Issue price: $8,000 × 2.48685 (annuity factor, 10 percent, 3 years) + $100,000 × 0.75131 (present value factor) = $19,895 + $75,131 = $95,026. The discount is $100,000 − $95,026 = $4,974. Year 1 interest expense: $95,026 × 10 percent = $9,503. Cash paid is $8,000, so discount amortized is $9,503 − $8,000 = $1,503, and the new carrying value is $95,026 + $1,503 = $96,529. Straight line would have amortized $4,974 / 3 = $1,658 a year and reported a different expense each year relative to the balance, which is why the effective interest method is preferred: the 10 percent rate stays exact. Early retirement: after year 1 the company repurchases the bonds at 95, paying $95,000. Gain on extinguishment: $96,529 − $95,000 = $1,529.",
    "walkAway": [
      "Price every bond the same way: discount the interest annuity and the face at the market rate. The stated rate only sets the cash.",
      "Expense follows the market rate on the carrying value; cash follows the stated rate on the face. The difference is the amortization, and it always pushes carrying value toward face.",
      "Retiring debt early books the difference between carrying value and the price paid. Cheap retirements book gains, expensive ones book losses, and neither is operating performance."
    ]
  },
  {
    "video": 8,
    "title": "Equity Reporting and Earnings Per Share",
    "youtubeId": null,
    "coreConcepts": [
      "Issuing stock splits the proceeds: common stock is credited for par value times shares issued, and the excess goes to additional paid in capital (APIC). Par value is a legal artifact, not a value estimate.",
      "Treasury stock is the company's own shares bought back. Under the cost method it is recorded at the purchase price as a contra equity account. It is not an asset, it receives no dividends, and it does not vote.",
      "Reissuing treasury shares above cost credits the excess to APIC from treasury stock, never to income. Reissuing below cost charges APIC from treasury first, then retained earnings. Gains and losses on a company's own stock never touch the income statement.",
      "Cash dividends become a liability on the declaration date, not the payment date and not the record date, which requires no entry at all. Dividends are distributions of retained earnings, never an expense.",
      "A small stock dividend (under roughly 20 to 25 percent) transfers the market value of the new shares from retained earnings to common stock and APIC. A large stock dividend or a stock split transfers only par value or nothing at all: total equity never changes under any dividend of shares, only its internal labels.",
      "Retained earnings is cumulative net income minus cumulative dividends and losses. It is not a pile of cash; the cash was usually spent on assets years ago.",
      "Basic EPS: (net income − preferred dividends) / weighted average common shares outstanding. Treasury shares are excluded from the count while held, and shares are weighted for the part of the year they were outstanding."
    ],
    "keyTerms": [
      {
        "term": "Par value",
        "definition": "a nominal per share amount set in the corporate charter, used to split stock proceeds between common stock and APIC."
      },
      {
        "term": "Additional paid in capital",
        "definition": "amounts paid by investors above par value, plus certain treasury stock credits."
      },
      {
        "term": "Treasury stock",
        "definition": "shares the company issued and later repurchased, held as a contra equity account under the cost method."
      },
      {
        "term": "Declaration date",
        "definition": "the date the board commits to a dividend, creating a legal liability."
      },
      {
        "term": "Stock dividend",
        "definition": "a distribution of additional shares to existing holders in proportion to their holdings."
      },
      {
        "term": "Stock split",
        "definition": "an increase in share count with a proportional decrease in par value per share, changing no account totals."
      },
      {
        "term": "Basic earnings per share",
        "definition": "net income available to common shareholders divided by weighted average common shares outstanding."
      },
      {
        "term": "Diluted earnings per share",
        "definition": "earnings per share computed as if dilutive securities (options, warrants, and convertible bonds) had all turned into shares; always the lower, more conservative figure next to basic EPS."
      }
    ],
    "anchorExample": "A company issues 10,000 shares of $1 par common stock at $12 per share. Cash received: 10,000 × $12 = $120,000. Common stock: 10,000 × $1 = $10,000. APIC: $120,000 − $10,000 = $110,000. Treasury purchase: the company buys back 1,000 of its shares at $15. Treasury stock (contra equity) = 1,000 × $15 = $15,000, and equity falls by that amount. The shares are still issued, but no longer outstanding. Treasury reissue: it resells 400 of those shares at $18. Cash: 400 × $18 = $7,200. Treasury stock credited at cost: 400 × $15 = $6,000. The $1,200 excess goes to APIC from treasury stock. No gain is reported, even though the company took in more than it paid. Cash dividend: with 20,000 shares outstanding, a $0.50 dividend totals 20,000 × $0.50 = $10,000, recorded as a liability on the declaration date. Stock dividend: a 10 percent stock dividend on 20,000 shares issues 2,000 shares. At a $25 market price, $50,000 moves out of retained earnings: $2,000 to common stock (2,000 × $1 par) and $48,000 to APIC. Total equity is unchanged. EPS: net income $500,000, preferred dividends $20,000, weighted average shares 120,000. EPS = ($500,000 − $20,000) / 120,000 = $480,000 / 120,000 = $4.00 per share.",
    "walkAway": [
      "A company cannot make a profit trading its own stock. Treasury gains go to APIC, treasury losses eat APIC and then retained earnings, and the income statement never sees either.",
      "Dividends are declared, then owed, then paid, and they are never an expense. Share dividends and splits move labels inside equity and change no totals.",
      "EPS is income available to common holders per weighted share. Preferred claims come off the top and treasury shares come out of the count."
    ]
  },
  {
    "video": 9,
    "title": "Earnings Quality: Reading Behind the Numbers",
    "youtubeId": null,
    "coreConcepts": [
      "Earnings quality is how faithfully reported profit reflects the underlying cash economics of the business. High quality earnings are backed by operating cash flow, repeat period after period, and survive conservative accounting choices.",
      "The first test is divergence: compare net income with cash flow from operations over three or more years. Persistent profit well above operating cash flow means accruals are doing heavy lifting, and accruals reverse eventually.",
      "Receivables growing much faster than revenue is the classic companion flag: it suggests revenue is being booked earlier or more aggressively than customers are paying.",
      "Inventory growing faster than sales is the twin gauge: receivables and inventory swelling together while revenue crawls is the fingerprint of stuffing and overproduction.",
      "Channel stuffing: shipping unordered or excessive product to distributors near period end to book revenue now. The revenue reverses through returns and dead demand in later periods, and receivables balloon first.",
      "Cookie jar reserves: over-accruing a liability (warranty, restructuring, loan losses) in a strong year, then quietly releasing it into income in a weak year. The reserve is the jar; the release is the cookie.",
      "Big bath: loading every possible write off and charge into one already bad year, often under a new CEO, so future years start from a cleared deck and look like a turnaround.",
      "Classification and timing games: burying operating costs in a \"one time\" restructuring line, calling recurring charges nonrecurring, or capitalizing ordinary costs to keep them off the income statement (the WorldCom pattern from the Foundations certificate, at industrial scale).",
      "Restatements are the end of the road: when a company reissues prior statements, the earlier numbers were wrong, and every ratio built on them was wrong too. The frequency and size of \"one time\" items is itself a quality signal."
    ],
    "keyTerms": [
      {
        "term": "Earnings quality",
        "definition": "the degree to which reported earnings reflect sustainable, cash backed performance."
      },
      {
        "term": "Accruals",
        "definition": "the noncash adjustments that separate net income from operating cash flow."
      },
      {
        "term": "Channel stuffing",
        "definition": "forcing excess product into the distribution channel near period end to inflate current revenue."
      },
      {
        "term": "Cookie jar reserve",
        "definition": "an intentionally overbuilt liability in a good period, released into income in a later weak period."
      },
      {
        "term": "Big bath",
        "definition": "concentrating write offs and charges into one bad period to make future periods look better by comparison."
      },
      {
        "term": "Nonrecurring item",
        "definition": "a charge or gain presented as unusual and infrequent; suspect when it appears every year."
      },
      {
        "term": "Restatement",
        "definition": "a correction and reissue of previously published financial statements found to be misstated."
      }
    ],
    "anchorExample": "A company reports net income of $2,000,000 and operating cash flow of $600,000 for the year. Revenue grew 3 percent, but accounts receivable grew by $1,100,000. The accrual gap: $2,000,000 − $600,000 = $1,400,000 of reported profit that produced no operating cash this year. The receivables tell the story: sales grew only 3 percent, yet the amount customers owe grew by $1,100,000, which is the bulk of the gap. Either customers suddenly slowed their payments, or revenue was booked on terms the customers have not accepted with cash. One year of this can be innocent growth. The quality judgment comes from the pattern: if next year shows the same gap, the earnings are being manufactured by accrual choices, and a reversal, in write offs, returns, or a restatement, is the usual ending. Contrast: a company with net income of $2,000,000 and operating cash flow of $2,300,000 is converting profit into cash faster than it books it, the signature of conservative, high quality earnings.",
    "walkAway": [
      "Cash is the lie detector: profit that never turns into operating cash flow over several periods is a claim, not a result.",
      "The three classic games each have a fingerprint: channel stuffing shows in receivables, cookie jars show in reserves that fall in bad years, and big baths show in one enormous \"one time\" charge under new management.",
      "Earnings management lives on a spectrum from legitimate estimate choices to fraud. Your job as a reader is to locate a company on it with evidence, not vibes.",
      "Run the routine every time: three years minimum, receivables versus revenue, inventory versus sales, and reserves in bad years. Quality is a trend, never a single year."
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
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which sequence lists the five steps of the revenue recognition model in the right order?",
        "options": [
          "Determine the transaction price, identify the contract, identify performance obligations, allocate, recognize",
          "Identify the contract, identify performance obligations, determine the transaction price, allocate the price, recognize revenue as obligations are satisfied",
          "Identify performance obligations, identify the contract, allocate the price, determine the transaction price, recognize",
          "Recognize revenue, allocate the price, identify the contract, identify performance obligations, determine the price"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "A contract bundles a product with a standalone selling price of $800 and installation with a standalone selling price of $200. The customer pays $900 for the bundle. How much of the price is allocated to the product?",
        "options": [
          "$800",
          "$675",
          "$750",
          "$720"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Scenario",
        "video": 1,
        "prompt": "A contract sells a packaging machine together with a two year service plan. The machine runs fully on its own, the service plan is sold separately to other customers, and neither item changes how the other works. How many performance obligations are in this contract?",
        "options": [
          "One, because they were sold in a single contract",
          "Two, because each is distinct: the customer can benefit from each on its own and each is separately identifiable",
          "Three, counting the contract itself",
          "It depends on when the customer pays"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A booking platform collects $200 from a traveler for a host's apartment night, keeps a $30 service fee, and sends $170 to the host. The host controls the property and is responsible for the stay. What revenue does the platform report?",
        "options": [
          "$200, with $170 shown as a cost",
          "$170",
          "$30",
          "$230"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A retailer sells 500 units at $40 each with a right of return and expects 5 percent to come back. How much revenue does it recognize at the sale?",
        "options": [
          "$20,000",
          "$19,000",
          "$19,500",
          "$18,000"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Under the constraint on variable consideration, a completion bonus is included in the transaction price when:",
        "options": [
          "Any chance exists that the bonus will be earned",
          "The contract is signed, regardless of the odds",
          "It is probable that a significant revenue reversal will not occur when the uncertainty is resolved",
          "The customer verbally promises to pay it"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Data",
        "video": 3,
        "prompt": "A dealer begins with 50 units at $8, then buys 50 more at $10. It sells 60 units, leaving 40. What is cost of goods sold under FIFO?",
        "options": [
          "$580",
          "$500",
          "$540",
          "$400"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "In a period of steadily rising purchase prices, compared with FIFO, LIFO produces:",
        "options": [
          "Higher cost of goods sold, lower gross profit, and lower income taxes",
          "Lower cost of goods sold, higher gross profit, and higher income taxes",
          "The same cost of goods sold, because the same units were sold",
          "Higher ending inventory on the balance sheet"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Scenario",
        "video": 3,
        "prompt": "A company reports its inventory under LIFO. An analyst wants to compare its inventory and profit with a competitor that uses FIFO. The adjustment she uses is built on:",
        "options": [
          "The gross profit ratio reported in MD&A",
          "The LIFO reserve: FIFO inventory equals LIFO inventory plus the LIFO reserve",
          "The company's effective tax rate",
          "The difference between the two companies' share prices"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Scenario",
        "video": 3,
        "prompt": "Inventory that cost $25,000 is damaged by changing fashion, and its net realizable value is now $21,000. What does the company record?",
        "options": [
          "Nothing, until the inventory is actually sold",
          "A gain of $4,000, because the loss is not yet realized",
          "A write down loss of $4,000, carrying the inventory at $21,000",
          "A reduction of revenue of $4,000 in the next period"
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
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Which of these costs is capitalized into the recorded cost of a new machine?",
        "options": [
          "The annual maintenance contract for routine servicing",
          "Freight and installation to bring the machine into working condition at its location",
          "The wages of the operator who will run the machine",
          "Insurance premiums for the years after installation"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "A press costs $48,000, has a salvage value of $4,000, and a useful life of 8 years. What is straight line depreciation per year?",
        "options": [
          "$6,000",
          "$5,000",
          "$5,500",
          "$4,400"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Scenario",
        "video": 4,
        "prompt": "A trucking company replaces a worn engine with a new one that extends a truck's life by five years, and in the same week pays for an oil change and tire rotation on another truck. How are the two costs treated?",
        "options": [
          "Both are capitalized, because both keep trucks running",
          "Both are expensed, because both are repairs",
          "The engine is capitalized because it extends the truck's life beyond the original plan; the oil change and rotation are expensed as routine maintenance",
          "The engine is expensed and the oil change is capitalized"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Scenario",
        "video": 4,
        "prompt": "Halfway through a machine's life, better information shows it will run four years longer than first estimated. The controller asks whether last year's statements must be corrected. The right answer is:",
        "options": [
          "Yes, restate every prior year with the new life",
          "No: it is a change in estimate, applied prospectively by spreading the remaining book value over the new remaining life",
          "No, and the old life must be kept forever to stay consistent",
          "Yes, and the catch up adjustment runs through this year's revenue"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "For a long-lived asset held and used, the impairment test runs in this order:",
        "options": [
          "Measure fair value first, then decide whether a loss exists",
          "Compare carrying value with fair value; any shortfall is the loss",
          "First compare carrying value with undiscounted future cash flows; only if carrying value is higher is a loss measured, as carrying value minus fair value",
          "Write the asset down to fair value whenever its market price dips"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Data",
        "video": 5,
        "prompt": "An asset group has a carrying value of $250,000. Expected undiscounted future cash flows are $210,000 and fair value is $180,000. What impairment loss is recorded?",
        "options": [
          "$40,000",
          "$0, because fair value is not used for assets in use",
          "$30,000",
          "$70,000"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Scenario",
        "video": 5,
        "prompt": "Equipment that cost $36,000 has accumulated depreciation of $30,000. The company sells it for $4,000 cash. What does it report on the sale?",
        "options": [
          "A gain of $4,000",
          "A loss of $2,000",
          "A gain of $2,000",
          "No gain or loss, because the equipment was almost fully depreciated"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "Under ASC 842, for nearly every lease longer than 12 months, the lessee records:",
        "options": [
          "Nothing until the first payment is made",
          "Only a footnote disclosure of future payments",
          "A right-of-use asset and a lease liability on the balance sheet",
          "The leased asset in property and equipment at its full purchase price"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Data",
        "video": 6,
        "prompt": "A lease requires two payments of $5,000, one at the end of each of the next two years. The discount rate is 10 percent. What is the lease liability at commencement?",
        "options": [
          "$10,000",
          "$9,000",
          "$8,678",
          "$9,500"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Scenario",
        "video": 6,
        "prompt": "Two retailers sign identical five year store leases with identical payments. One classifies its lease as a finance lease, the other as an operating lease. In year 1, which reports the higher total lease expense, and why?",
        "options": [
          "The operating lease retailer, because operating leases expense the asset faster",
          "They report the same expense every year under both types",
          "The finance lease retailer, because interest plus amortization is front loaded, while the operating lease spreads one level amount",
          "The finance lease retailer reports no expense in year 1"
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
        "type": "Applied Concept",
        "video": 7,
        "prompt": "A bond will be issued at a discount when:",
        "options": [
          "Its stated rate is higher than the market rate for similar bonds",
          "Its stated rate is lower than the market rate for similar bonds",
          "It is issued between interest payment dates",
          "The issuing company has strong credit"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Data",
        "video": 7,
        "prompt": "A bond's carrying value is $96,000. The effective (market) rate is 10 percent and the cash interest paid each year is $8,000. What is interest expense for the year under the effective interest method?",
        "options": [
          "$8,000",
          "$1,600",
          "$9,600",
          "$10,000"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Scenario",
        "video": 7,
        "prompt": "A company repurchases its outstanding bonds in the open market, paying $99,000 for bonds whose carrying value is $102,000. What does it report?",
        "options": [
          "A loss on extinguishment of $3,000",
          "No gain or loss, because the bonds were not held to maturity",
          "Revenue of $99,000",
          "A gain on extinguishment of $3,000"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "For a bond issued at a premium, over the bond's life:",
        "options": [
          "Interest expense each period is greater than the cash interest paid",
          "The carrying value decreases each period toward face value, and interest expense is less than the cash interest paid",
          "The carrying value stays at the issue price until maturity",
          "The premium is reported as revenue at issue"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Data",
        "video": 8,
        "prompt": "A company reports net income of $300,000 and preferred dividends of $30,000, with a weighted average of 90,000 common shares outstanding. What is basic earnings per share?",
        "options": [
          "$3.33",
          "$2.70",
          "$3.00",
          "$3.67"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Scenario",
        "video": 8,
        "prompt": "A company buys back 5,000 of its own shares and holds them as treasury stock. Which statement is correct?",
        "options": [
          "The shares become an investment asset on the balance sheet",
          "Shares outstanding decrease and total equity decreases; the treasury shares get no dividends and do not vote",
          "Shares outstanding stay the same because the shares still exist",
          "The company records a loss equal to the purchase price"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Scenario",
        "video": 8,
        "prompt": "A company declares a 2 for 1 stock split. What happens to total equity and retained earnings?",
        "options": [
          "Both double, because shareholders now hold twice as many shares",
          "Retained earnings falls by the market value of the new shares",
          "Neither changes: only the share count and the par value per share change",
          "Total equity rises by the par value of the new shares"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Data",
        "video": 8,
        "prompt": "A company bought 2,000 treasury shares at $20 each. It now reissues 500 of them at $26 each. How much is credited to additional paid in capital from treasury stock?",
        "options": [
          "$13,000",
          "$3,000",
          "$10,000",
          "$6,500"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "A cookie jar reserve works by:",
        "options": [
          "Hiding cash in an off balance sheet account for emergencies",
          "Over-accruing a liability in a strong year, then releasing the excess into income in a weak year to smooth results",
          "Understating revenue in good years and catching it up later",
          "Selling reserves to another company"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Scenario",
        "video": 9,
        "prompt": "In the final week of a quarter, a manufacturer ships $2,000,000 of product to distributors who never ordered it, invoices them, and books the revenue. Most of it comes back as returns the next quarter. This practice is:",
        "options": [
          "Normal seasonal selling",
          "A bill-and-hold sale done correctly",
          "Channel stuffing: current revenue is inflated with sales that will reverse",
          "A change in accounting estimate"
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
        "prompt": "Which arrangement is satisfied over time rather than at a point in time?",
        "options": [
          "A customer buys a jacket off the rack and takes it home",
          "A cleaning company provides janitorial service month by month, and the customer benefits as each month is cleaned",
          "A wholesaler delivers a pallet of goods to a retailer's dock",
          "A dealer sells a car and hands over the keys"
        ]
      },
      {
        "id": "final-q2",
        "type": "Data",
        "video": 1,
        "prompt": "A contract priced at $12,000 covers equipment with a standalone selling price of $10,000 and training with a standalone selling price of $5,000. How much of the price is allocated to the equipment?",
        "options": [
          "$10,000",
          "$9,000",
          "$8,000",
          "$7,500"
        ]
      },
      {
        "id": "final-q3",
        "type": "Scenario",
        "video": 1,
        "prompt": "A fitness chain sells $8,000 of gift cards in December. None are redeemed in December. How much revenue does it report for December from these sales?",
        "options": [
          "$8,000, because the cash is collected",
          "$0, with an $8,000 contract liability, because no performance has occurred yet",
          "$4,000, recognizing half now and half on redemption",
          "$8,000, recorded as other income"
        ]
      },
      {
        "id": "final-q4",
        "type": "Scenario",
        "video": 1,
        "prompt": "A builder constructs a custom machine inside the customer's own plant over six months. The machine is built to the customer's unique specifications and cannot be sold to anyone else, and the contract guarantees payment for work performed to date if the customer cancels. Revenue is recognized:",
        "options": [
          "Only when the machine is finished and accepted",
          "When the final invoice is paid",
          "Over time, as the work progresses",
          "Half at signing and half at delivery"
        ]
      },
      {
        "id": "final-q5",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Revenue on a bill-and-hold sale can be recognized before the goods ship only when:",
        "options": [
          "The seller needs the sale to make its quarter",
          "The buyer has asked for the arrangement for a substantive reason, the goods are identified separately as the buyer's, they are ready for transfer, and the seller cannot use or resell them",
          "The invoice has been mailed",
          "The goods are insured"
        ]
      },
      {
        "id": "final-q6",
        "type": "Data",
        "video": 2,
        "prompt": "A seller ships 2,000 units at $25 each and expects 6 percent to be returned under its returns policy. How much revenue does it recognize at shipment?",
        "options": [
          "$50,000",
          "$48,500",
          "$44,000",
          "$47,000"
        ]
      },
      {
        "id": "final-q7",
        "type": "Scenario",
        "video": 2,
        "prompt": "A rideshare style platform sets the price of each trip, but drivers own the cars, provide the rides, and can reject any trip. The platform's contract is to connect riders with drivers. For each fare, the platform is most likely:",
        "options": [
          "A principal, reporting the full fare as revenue",
          "An agent, reporting only its service fee as revenue, because it arranges a service the drivers provide and does not control the ride itself",
          "Neither, because platforms are exempt from the revenue standard",
          "A principal for cash payments and an agent for card payments"
        ]
      },
      {
        "id": "final-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A store begins with 100 units at $20 and buys 100 more at $26. It sells 120 units. What is cost of goods sold under the weighted average method?",
        "options": [
          "$2,520",
          "$3,000",
          "$2,760",
          "$4,600"
        ]
      },
      {
        "id": "final-q9",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "The LIFO conformity rule requires that a US company which uses LIFO:",
        "options": [
          "Use it only for internal management reports",
          "Switch to FIFO every third year",
          "Use LIFO in its financial statements if it uses LIFO on its tax return",
          "Get the IRS to audit its inventory each year"
        ]
      },
      {
        "id": "final-q10",
        "type": "Scenario",
        "video": 3,
        "prompt": "Two identical retailers buy and sell the same goods in a year of rising prices. One uses FIFO and the other uses LIFO. Which statement about the LIFO retailer is correct?",
        "options": [
          "It reports higher gross profit and higher ending inventory than the FIFO retailer",
          "It reports lower gross profit, lower ending inventory, and lower income taxes than the FIFO retailer",
          "It reports the same profit, because the physical goods were identical",
          "It reports higher income taxes because its costs are newer"
        ]
      },
      {
        "id": "final-q11",
        "type": "Data",
        "video": 3,
        "prompt": "A company's inventory would be $310,000 if reported under FIFO. Its LIFO reserve is $45,000. What is its inventory as reported under LIFO?",
        "options": [
          "$355,000",
          "$310,000",
          "$265,000",
          "$45,000"
        ]
      },
      {
        "id": "final-q12",
        "type": "Data",
        "video": 4,
        "prompt": "A machine costs $90,000, has a salvage value of $10,000, and is expected to produce 200,000 units over its life. It produces 30,000 units this year. What is this year's depreciation under units of production?",
        "options": [
          "$13,500",
          "$12,000",
          "$9,000",
          "$15,000"
        ]
      },
      {
        "id": "final-q13",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Which treatment is correct?",
        "options": [
          "Routine maintenance and minor repairs are capitalized and depreciated over ten years",
          "A major overhaul that extends an asset's useful life is capitalized; routine maintenance is expensed as incurred",
          "Installation costs are expensed because they are not part of the asset",
          "All costs after purchase are expensed, to be conservative"
        ]
      },
      {
        "id": "final-q14",
        "type": "Scenario",
        "video": 4,
        "prompt": "A company quietly capitalizes its ordinary repair bills, spreading them over ten years as if they were new assets. What is the effect on this year's statements?",
        "options": [
          "Assets and current income are overstated, because costs that belong in this year's expenses are parked on the balance sheet",
          "Assets are understated and income is overstated",
          "Nothing changes, because the cash was spent either way",
          "Current income falls, because depreciation is added"
        ]
      },
      {
        "id": "final-q15",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "An asset classified as held for sale is measured at:",
        "options": [
          "Its original cost, with depreciation continuing as usual",
          "The lower of its carrying value or fair value less cost to sell, and depreciation stops",
          "Fair value, with any gain recognized immediately",
          "The amount the CEO expects to get for it"
        ]
      },
      {
        "id": "final-q16",
        "type": "Data",
        "video": 5,
        "prompt": "Equipment with a cost of $75,000 and accumulated depreciation of $60,000 is sold for $10,000. What gain or loss is reported?",
        "options": [
          "A gain of $10,000",
          "A loss of $15,000",
          "A gain of $5,000",
          "A loss of $5,000"
        ]
      },
      {
        "id": "final-q17",
        "type": "Scenario",
        "video": 5,
        "prompt": "A delivery fleet has a carrying value of $1,000,000. Management projects undiscounted future cash flows of $1,200,000 from using the fleet, while an appraiser puts its fair value at $700,000. What impairment is recorded under US GAAP?",
        "options": [
          "$300,000, the gap between carrying value and fair value",
          "$0, because the fleet's undiscounted cash flows still exceed its carrying value, so it passes the recoverability test",
          "$500,000, the gap between cash flows and fair value",
          "$200,000, the excess of cash flows over carrying value"
        ]
      },
      {
        "id": "final-q18",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "Which condition makes a lease a finance lease for the lessee?",
        "options": [
          "The lessor offers a discount for early payment",
          "The lease payments are due monthly instead of annually",
          "The lease term covers the major part of the asset's remaining economic life",
          "The asset is painted in the lessee's colors"
        ]
      },
      {
        "id": "final-q19",
        "type": "Data",
        "video": 6,
        "prompt": "A lease liability starts at $50,000 with a 6 percent discount rate. The annual payment, made at each year end, is $12,000. What is the liability after the first payment?",
        "options": [
          "$38,000",
          "$41,000",
          "$44,000",
          "$47,000"
        ]
      },
      {
        "id": "final-q20",
        "type": "Scenario",
        "video": 6,
        "prompt": "A CFO proposes keeping store leases off the balance sheet by signing only 11 month leases and renewing them again and again for stores the company has occupied for a decade. Why does this fail under ASC 842?",
        "options": [
          "Leases under 12 months are banned",
          "The lease term includes renewal periods the lessee is reasonably certain to exercise, and a decade of renewals on needed stores makes exercise reasonably certain, so the leases are long term in substance",
          "The IRS does not allow short leases",
          "Renewals are counted only if the landlord agrees in writing five years ahead"
        ]
      },
      {
        "id": "final-q21",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "For a bond issued at a premium, interest expense each period is:",
        "options": [
          "Equal to the cash interest paid",
          "Greater than the cash interest paid",
          "Less than the cash interest paid, because premium amortization reduces it",
          "Zero until maturity"
        ]
      },
      {
        "id": "final-q22",
        "type": "Data",
        "video": 7,
        "prompt": "A bond with a face value of $50,000 has a carrying value of $48,500. Its stated rate is 6 percent (cash interest of $3,000 a year) and the effective rate is 8 percent. After one year of effective interest amortization, what is the carrying value?",
        "options": [
          "$49,380",
          "$48,500",
          "$51,500",
          "$47,620"
        ]
      },
      {
        "id": "final-q23",
        "type": "Scenario",
        "video": 7,
        "prompt": "A company issued bonds at par two years ago. Market interest rates have since risen sharply, so the bonds now trade well below face value. The company reports its bonds at amortized cost and intends to hold them outstanding to maturity. What does it record for the rate change?",
        "options": [
          "A loss for the full drop in market value",
          "A gain, because its debt is now cheaper to settle",
          "Nothing: amortized cost reporting does not remeasure the liability for market rate movements",
          "A reduction of interest expense to the new market rate"
        ]
      },
      {
        "id": "final-q24",
        "type": "Scenario",
        "video": 7,
        "prompt": "Bonds with a carrying value of $196,000 (face $200,000 less unamortized discount) are called early at 102, costing the company $204,000. What is reported on the call?",
        "options": [
          "A gain of $8,000",
          "A loss of $8,000",
          "A loss of $4,000",
          "No gain or loss, because the bonds were retired before maturity"
        ]
      },
      {
        "id": "final-q25",
        "type": "Data",
        "video": 8,
        "prompt": "A company issues 5,000 shares of $2 par stock at $14 per share. How much is credited to additional paid in capital?",
        "options": [
          "$70,000",
          "$10,000",
          "$60,000",
          "$58,000"
        ]
      },
      {
        "id": "final-q26",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "A cash dividend becomes a liability of the company on:",
        "options": [
          "The payment date",
          "The date of record",
          "The declaration date, when the board commits to it",
          "The ex dividend date"
        ]
      },
      {
        "id": "final-q27",
        "type": "Scenario",
        "video": 8,
        "prompt": "A company executes a 2 for 1 stock split, doubling its shares and halving par value per share. A shareholder asks what happened to the company's total equity and retained earnings. The correct answer:",
        "options": [
          "Total equity doubled along with the share count",
          "Retained earnings fell by the market value of the new shares",
          "Both are unchanged; a split changes only share count and par value per share",
          "Retained earnings rose by the par value of the new shares"
        ]
      },
      {
        "id": "final-q28",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "A \"big bath\" in earnings management refers to:",
        "options": [
          "A company washing its hands of a failing product line",
          "Loading large write offs and charges into one already bad period, often under new management, so later periods look better by comparison",
          "A flood damage insurance claim",
          "Paying down debt aggressively in a good year"
        ]
      },
      {
        "id": "final-q29",
        "type": "Scenario",
        "video": 9,
        "prompt": "For the third year in a row, a company's net income grows about 12 percent while its operating cash flow falls, and its receivables grow twice as fast as its revenue. The best reading of these facts is:",
        "options": [
          "Strong, high quality growth, because profit is what matters",
          "An earnings quality red flag: accruals are producing the profit growth while cash conversion deteriorates, so the reported growth deserves skepticism",
          "Proof that the cash flow statement is wrong",
          "A sign the company should switch to the cash basis"
        ]
      },
      {
        "id": "final-q30",
        "type": "Data",
        "video": 9,
        "prompt": "A company reports net income of $5,000,000 and cash flow from operations of $3,200,000. By how much does reported profit exceed the operating cash it produced?",
        "options": [
          "$8,200,000",
          "$3,200,000",
          "$1,800,000",
          "$0, the two must always be equal"
        ]
      }
    ]
  }
];
