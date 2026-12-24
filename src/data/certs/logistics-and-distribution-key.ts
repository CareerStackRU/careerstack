import "server-only";

/**
 * SERVER-ONLY answer key for the logistics-and-distribution assessments.
 * Generated from the approved question bank. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export const KEY: Record<string, { answer: number; explanation: string }> = {
  "quiz-1-q1": {
    "answer": 1,
    "explanation": "The promise is a network specification: ground delivery time is set by distance from stock to customer, and no amount of effort inside one coastal building changes West Coast transit time. The tempting wrong answer is D: an average that blends nearby and distant customers hides exactly the failure the promise makes to the distant ones."
  },
  "quiz-1-q2": {
    "answer": 2,
    "explanation": "X = (400 x 20 + 100 x 60 + 500 x 40) / 1,000 = (8,000 + 6,000 + 20,000) / 1,000 = 34. Y = (400 x 30 + 100 x 10 + 500 x 50) / 1,000 = (12,000 + 1,000 + 25,000) / 1,000 = 38. The tempting wrong answer is A: (40, 30) is the simple unweighted average of the coordinates, which treats a 100 unit market as equal to a 500 unit market."
  },
  "quiz-1-q3": {
    "answer": 1,
    "explanation": "Total safety stock scales with the square root of the number of stocking locations: the square root of 4 is 2, so total safety stock roughly doubles even though demand is unchanged. The tempting wrong answer is C: it multiplies by the location count itself, overstating the effect the law describes."
  },
  "quiz-1-q4": {
    "answer": 1,
    "explanation": "Travel is the largest time cost in manual picking, and the fast movers generate most of the trips, so moving them near dispatch at waist height cuts distance out of every pick. The tempting wrong answer is A: more pickers walking the same bad layout adds labor cost without removing a single step of the waste."
  },
  "quiz-1-q5": {
    "answer": 2,
    "explanation": "At 50 lines per hour, 4,800 lines take 4,800 / 50 = 96 hours. At 75 lines per hour, they take 4,800 / 75 = 64 hours. The saving is 96 - 64 = 32 hours per day. The tempting wrong answer is D: 96 is the current total, not the saving."
  },
  "quiz-1-q6": {
    "answer": 0,
    "explanation": "Batch picking sends one picker out for many orders at once and sorts afterward, trading a sort step for a large cut in travel. The tempting wrong answer is B: releasing work in timed groups is wave picking, a scheduling method, not a picking method."
  },
  "quiz-1-q7": {
    "answer": 1,
    "explanation": "Fixed automation is designed around an order profile; when the profile changes every year, the machine's assumptions expire before its payback does. The tempting wrong answer is D: automating the slowest process first sounds decisive, but a slow process in a changing operation may be slow because it absorbs the variability the machine cannot."
  },
  "quiz-1-q8": {
    "answer": 1,
    "explanation": "Net annual saving = 300,000 + 15,000 - 45,000 = 270,000 dollars. Payback = 900,000 / 270,000 = about 3.3 years. The tempting wrong answer is A: about 2.9 years comes from forgetting the maintenance cost and dividing by the gross saving of 315,000."
  },
  "quiz-1-q9": {
    "answer": 1,
    "explanation": "RFID reads through the pallet wrap and packaging without line of sight and captures many tags in one pass, which is exactly the sealed bulk count the dock needs. The tempting wrong answer is A: barcodes are cheaper per label, but each one needs to be seen and scanned individually, which a sealed pallet does not allow."
  },
  "quiz-1-q10": {
    "answer": 1,
    "explanation": "Each early facility covers dense, easy demand; later facilities chase thinner coverage while adding full fixed cost and another split of the inventory, so cost rises faster than service improves. The tempting wrong answer is C: there is no magic facility count; the right number depends on demand density, product, and promise, which is the whole point of the total cost curve."
  },
  "quiz-2-q1": {
    "answer": 1,
    "explanation": "A routing guide converts a rejection from an emergency into a procedure: the load moves to the named backup at a known price, and the acceptance data feeds the scorecard that decides future volume. The tempting wrong answer is C: the spot market is the most expensive and least reliable place to buy all capacity, and it removes any leverage the shipper had."
  },
  "quiz-2-q2": {
    "answer": 2,
    "explanation": "Carrier M: freight is 100 x 800 x 2.10 = 168,000 dollars; late loads are 12 percent of 100 = 12, costing 12 x 900 = 10,800; total 178,800. Carrier N: freight is 100 x 800 x 2.30 = 184,000; late loads are 4, costing 3,600; total 187,600. M is cheaper in total by 8,800 dollars. The tempting wrong answer is A: 16,000 dollars is the freight only gap, which ignores the failure cost this calculation exists to include. Note the lesson cuts both ways: price the failure honestly and let the arithmetic, not a slogan about service, pick the carrier."
  },
  "quiz-2-q3": {
    "answer": 1,
    "explanation": "Acceptance is a leading indicator: a carrier short on capacity rations it by rejecting tenders long before its delivered loads start arriving late. The tempting wrong answer is D: the routing guide absorbs individual rejections, but a falling trend is the signal to act, not a sign that nothing is wrong."
  },
  "quiz-2-q4": {
    "answer": 1,
    "explanation": "Detention is a priced behavior: the carrier is charging for dock time the shipper wastes, so scheduling appointments and loading inside free time removes the charge at its source. The tempting wrong answer is A: a cheaper detention rate still pays for three wasted hours on every load, forever."
  },
  "quiz-2-q5": {
    "answer": 2,
    "explanation": "Volume is 30 x 18 x 12 = 6,480 cubic inches. Dimensional weight is 6,480 / 139 = about 46.6, which rounds up to 47 pounds, and billable weight is the greater of actual (20) and dimensional (47). The tempting wrong answer is A: 20 pounds is what the parcel weighs on a scale, and the carrier is charging for the space it occupies."
  },
  "quiz-2-q6": {
    "answer": 1,
    "explanation": "Freight pricing is built on density in both systems: LTL class falls as density rises, and parcel dimensional weight falls as the box shrinks. The tempting wrong answer is A: carriers price space and weight, not the product's retail value."
  },
  "quiz-2-q7": {
    "answer": 1,
    "explanation": "Cost per stop is route cost divided by stops, and the route's expensive minutes are the driving minutes between stops. Spread the stops out and each delivery carries more driving, whatever the driver does. The tempting wrong answer is A: the same drivers were profitable in the city; the geometry changed, not the people."
  },
  "quiz-2-q8": {
    "answer": 1,
    "explanation": "Cost per successful delivery = 480 / 72 = about 6.67 dollars. The tempting wrong answer is A: 6.00 dollars is cost per attempted stop (480 / 80), which pretends the eight failures were free."
  },
  "quiz-2-q9": {
    "answer": 1,
    "explanation": "Ship-from-store monetizes an asset the company already has: store stock positioned near customers. It wins when stores and demand coincide. The tempting wrong answer is A: showroom only stores hold no fulfillable stock, so there is nothing to ship from."
  },
  "quiz-2-q10": {
    "answer": 1,
    "explanation": "Lockers remove the failure mode itself: the drop succeeds whether or not the resident is home, and a route of locker banks replaces hundreds of uncertain doorsteps with a few certain stops. The tempting wrong answer is D: charging for failures punishes customers for a model that does not fit their lives, and the second attempts keep costing money anyway."
  },
  "quiz-3-q1": {
    "answer": 1,
    "explanation": "The road leg is verified fine; the daily 90 minute warm staging is a repeated excursion at the handoff, which is where cold chains characteristically break. The tempting wrong answer is A: colder trucks cannot restore shelf life already consumed on the dock, and overcooling risks damaging the product a second way."
  },
  "quiz-3-q2": {
    "answer": 2,
    "explanation": "Normal travel consumes 5 days. The excursion consumes 2 x 3 = 6 days. Total consumed is 11 days, leaving 20 - 11 = 9 days. The tempting wrong answer is A: 13 days treats the excursion days at the normal rate (20 - 7), which is exactly the quiet shelf life loss the course warns about."
  },
  "quiz-3-q3": {
    "answer": 1,
    "explanation": "A logger is evidence equipment: it records the journey the product experienced, so acceptance decisions, carrier disputes, and regulator questions are settled by the record. The tempting wrong answer is D: a logger measures and records; it does not control temperature, and treating measurement as protection is how unmonitored excursions get missed."
  },
  "quiz-3-q4": {
    "answer": 1,
    "explanation": "The disposition a unit qualifies for depends on when it is graded: in season it resells, out of season it liquidates. Three weeks of pipeline time destroyed the value before any price negotiation happened. The tempting wrong answer is A: no negotiation recovers a season that has already ended."
  },
  "quiz-3-q5": {
    "answer": 2,
    "explanation": "Each return costs 12 + 20 = 32 dollars all in. Total = 1,600 x 32 = 51,200 dollars. The tempting wrong answer is A: 19,200 counts only the freight and processing (1,600 x 12) and forgets the value destroyed, which is the larger half of the stack."
  },
  "quiz-3-q6": {
    "answer": 1,
    "explanation": "The disposition hierarchy pays for honesty and verification: a sealed, verified unit is new product and recovers full value. The tempting wrong answer is A: liquidation is the option for units that cannot qualify higher; applying it to verified new stock gives away the margin the grading step exists to protect."
  },
  "quiz-3-q7": {
    "answer": 1,
    "explanation": "The behavior is a predictable response to a single metric carrying a bonus: the measure improved while the thing it was meant to represent got worse. Pairing on-time with in-full makes the trade visible in the same report. The tempting wrong answer is C: on-time performance is real information; the failure is reviewing it alone, not measuring it at all."
  },
  "quiz-3-q8": {
    "answer": 1,
    "explanation": "Channel A costs 520,000 / 40,000 = 13.00 dollars per order. Channel B costs 210,000 / 10,000 = 21.00 dollars per order. B costs 8.00 dollars more per order. The tempting wrong answer is A: it follows the larger total spend, but cost-to-serve is a per order measure, and the smaller channel is the expensive one to serve."
  },
  "quiz-3-q9": {
    "answer": 1,
    "explanation": "Freight audit is the verification control on the largest purchased cost in logistics: rate, class, weight, surcharge, and accessorials checked against the contract, with overcharges recovered. The tempting wrong answer is A: negotiation sets the contract; audit is what makes the contract the price actually paid."
  },
  "quiz-3-q10": {
    "answer": 1,
    "explanation": "Hazmat rules exist because the failure modes are fires, leaks, and injuries, and they are not waivable for schedule pressure: classification, labels, documents, and trained handlers come first. The tempting wrong answer is C: trailer position changes nothing about an undeclared, undocumented hazardous load."
  },
  "final-q1": {
    "answer": 1,
    "explanation": "Air upgrades are rent paid for a network the company does not own: the promise requires stock near customers, and freight speed is being bought load by load to substitute for it. The tempting wrong answer is A: one facility does minimize fixed cost, and that saving is precisely what the air bill is busy giving back."
  },
  "final-q2": {
    "answer": 1,
    "explanation": "Design 1 totals 500 + 2,100 + 400 = 3,000 thousand. Design 2 totals 1,100 + 1,450 + 690 = 3,240 thousand. Design 1 is cheaper by 240 thousand on total cost, whatever it may lose on service. The tempting wrong answer is C: 650 thousand is the transport saving alone, which is the single line fallacy this certificate exists to kill."
  },
  "final-q3": {
    "answer": 1,
    "explanation": "The gravity calculation sees volume and distance only. Roads, rates, labor markets, and risk are invisible to it, so its output opens the study rather than closing it. The tempting wrong answer is A: a weighted average of coordinates is a centroid, not an optimum, and treating it as the decision skips every factor that moves real networks."
  },
  "final-q4": {
    "answer": 1,
    "explanation": "Slotting follows velocity, not the alphabet: name order scatters fast movers randomly, so pickers walk the full building for the items picked most often. The tempting wrong answer is C: training cannot shorten a route the layout made long."
  },
  "final-q5": {
    "answer": 3,
    "explanation": "Errors fall by 300 - 100 = 200 per day. At 40 dollars each, the saving is 200 x 40 = 8,000 dollars per day. The tempting wrong answer is C: 4,000 dollars results from halving the error reduction, usually by misreading 99.5 percent accuracy as a 0.5 percent improvement over the error count rather than over the lines picked."
  },
  "final-q6": {
    "answer": 1,
    "explanation": "Before: 600 x 40 = 24,000 meters, 24 kilometers. After: 450 x 40 = 18,000 meters, 18 kilometers. The change removes 6 kilometers of walking per picker per day. The tempting wrong answer is D: 24 kilometers is the total walked before the change, not the amount removed."
  },
  "final-q7": {
    "answer": 1,
    "explanation": "Zone picking divides the building into territories and flows the order through them, each picker handling only their zone's items. The tempting wrong answer is A: collecting for many orders in one trip is batch picking, which differs in that one picker takes the whole route."
  },
  "final-q8": {
    "answer": 1,
    "explanation": "Every automated system reads the same master data and inventory records the manual operation uses; errors in them become machine speed errors. The tempting wrong answer is A: installation is where bad data does its damage fastest, because the system trusts it completely from day one."
  },
  "final-q9": {
    "answer": 1,
    "explanation": "The portal's value is bulk verification without handling: every tag read in one pass, against the notice, inside the deadline. The tempting wrong answer is C: RFID verifies the load against the documentation; it does not replace the documentation, which is what the read is checked against."
  },
  "final-q10": {
    "answer": 1,
    "explanation": "Goods-to-person inverts the manual model: the picker stays, the storage travels. Since travel is the dominant cost in manual picking, removing it is the entire point. The tempting wrong answer is C: goods-to-person systems are directed by the WMS, which sequences the workstations; they depend on it more, not less."
  },
  "final-q11": {
    "answer": 1,
    "explanation": "Capacity scarcity turns carrier choice into a two way market: carriers allocate trucks to freight that is predictable, quick to load, and clean to process. The tempting wrong answer is D: tendering one load to everyone at once destroys trust and data quality, and carriers learn to ignore the tenders entirely."
  },
  "final-q12": {
    "answer": 1,
    "explanation": "Claims are a cost line the shipper ultimately bears through product loss, service damage, and future rates, and a doubling trend at flat rates means the carrier's true total cost is climbing. The tempting wrong answer is C: filing fewer claims hides the signal without fixing the handling, the scorecard version of shooting the messenger."
  },
  "final-q13": {
    "answer": 1,
    "explanation": "The routing guide is the award made operational: a pre-agreed order of carriers per lane with known prices at each step. The tempting wrong answer is A: the guide governs which carrier gets the load, not which roads the truck drives."
  },
  "final-q14": {
    "answer": 1,
    "explanation": "Base rate and volume are only two of the invoice's moving parts. Diesel driven surcharge steps and behavior driven accessorials both grow silently, which is why freight review starts with the full invoice stack. The tempting wrong answer is A: it assumes the one layer that was verified flat must be lying, instead of checking the two layers nobody verified."
  },
  "final-q15": {
    "answer": 2,
    "explanation": "Fuel surcharge = 0.22 x 2,400 = 528 dollars. Total = 2,400 + 528 + 150 = 3,078 dollars. The tempting wrong answer is B: 2,928 dollars drops the detention charge, and accessorials are part of the invoice whether the budget remembered them or not."
  },
  "final-q16": {
    "answer": 1,
    "explanation": "Volume = 48 x 40 x 36 = 69,120 cubic inches = 69,120 / 1,728 = 40 cubic feet. Density = 200 / 40 = 5 pounds per cubic foot. The tempting wrong answer is D: 50 comes from dividing weight by 4 instead of by the 40 cubic feet the crate actually occupies."
  },
  "final-q17": {
    "answer": 1,
    "explanation": "Detention compensates the carrier for equipment and driver time consumed by the shipper's or receiver's slow dock beyond the agreed free time. The tempting wrong answer is D: liftgate service is its own separate accessorial, charged for the equipment and labor of a ground level delivery."
  },
  "final-q18": {
    "answer": 1,
    "explanation": "Same day is a distance problem before it is a speed problem: no van outruns a 90 minute stem leg twice a day at scale. Stock placement inside the demand area is the only lever that changes the geometry. The tempting wrong answer is A: faster vehicles shave minutes off a constraint measured in hours and add cost to every route."
  },
  "final-q19": {
    "answer": 1,
    "explanation": "Route B: 450 / 90 = 5.00 dollars per stop, against Route A's 400 / 50 = 8.00 dollars, because B's stops are packed into barely more distance, so each delivery carries a small share of the driving. The tempting wrong answer is A: 4.09 dollars divides cost by miles, which is a cost per mile figure wearing the wrong label."
  },
  "final-q20": {
    "answer": 1,
    "explanation": "The locker converts the route's worst segment (dispersed doorsteps, uncertain outcomes) into its best (one stop, certain outcome, many parcels). The tempting wrong answer is D: customers tolerate lockers for price and convenience trade offs; the operational benefit exists whether or not any customer prefers the walk."
  },
  "final-q21": {
    "answer": 1,
    "explanation": "Product quality is determined by the whole journey, and the arrival temperature says nothing about the four hours above range in the middle. Stability data for the specific product decides whether the excursion was tolerable, and the logger record is the evidence. The tempting wrong answer is D: averaging is arithmetic comfort, not pharmacology; time above range consumes stability budget regardless of how cold the rest of the trip was."
  },
  "final-q22": {
    "answer": 2,
    "explanation": "Spoiled cartons: 2,000 x 0.06 = 120. Value destroyed: 120 x 45 = 5,400 dollars. The tempting wrong answer is A: 540 dollars misplaces the decimal, treating 6 percent of the cartons as 6 percent of one percent."
  },
  "final-q23": {
    "answer": 1,
    "explanation": "Chain of custody exists so that any gap, swap, or tampering in a valuable or regulated load can be located to a specific handoff. The tempting wrong answer is D: freight that never changes hands has no custody chain to document; the record matters precisely because custody changes."
  },
  "final-q24": {
    "answer": 1,
    "explanation": "Returns data is diagnostic: a dominant, fixable cause means the cheapest returns capacity is the returns that never happen. The tempting wrong answer is A: grading staff process the symptom at full cost forever, while the chart keeps manufacturing returns."
  },
  "final-q25": {
    "answer": 2,
    "explanation": "Recovered value = 300 x 60 + 120 x 42 + 80 x 9 = 18,000 + 5,040 + 720 = 23,760 dollars. Recovery rate = 23,760 / 30,000 = 79.2 percent. The tempting wrong answer is B: 63.4 percent typically comes from valuing the open box units at zero or mispricing the liquidation tier; the key discipline is pricing every tier at what it actually recovered."
  },
  "final-q26": {
    "answer": 2,
    "explanation": "Two weeks of decay: 80 x 0.75 = 60 after week 2, and 60 x 0.75 = 45 dollars in week 3. The tempting wrong answer is D: 60 dollars applies only one week of decay to a unit that waited two."
  },
  "final-q27": {
    "answer": 1,
    "explanation": "Grading is the inspection and classification step that routes each returned unit to its best honest disposition, and its accuracy is directly worth the price gaps between tiers. The tempting wrong answer is C: rating customers is a policy and fraud function, not grading; grading is about the unit, not the buyer."
  },
  "final-q28": {
    "answer": 1,
    "explanation": "An 8 percent overbilling rate surviving a full year of payments means no one was checking invoices against the contract: the control failed before the carriers did. The tempting wrong answer is A: dropping carriers without installing the control guarantees the next carriers' errors are also paid, because nothing in the system changed."
  },
  "final-q29": {
    "answer": 2,
    "explanation": "Utilization = 2,560 / 3,200 = 80 percent. The tempting wrong answer is D: 125 percent inverts the fraction, dividing capacity by load, and would mean the trailer is loaded beyond its physical volume."
  },
  "final-q30": {
    "answer": 1,
    "explanation": "Paired metrics are an anti gaming device: each metric in the pair makes cheating the other one visible. The tempting wrong answer is D: customers care about complete, undamaged, on time orders, which is exactly the combination the single metric can fake."
  }
};
