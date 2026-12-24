/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-accounting-l3/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in audit-controls-and-forensic-accounting-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "Audit Risk and Materiality in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "An audit gives reasonable assurance, not certainty. Audit risk is the risk that the auditor issues a clean opinion on statements that are materially misstated.",
      "The audit risk model splits that risk into three multiplied parts: Audit Risk = Inherent Risk × Control Risk × Detection Risk.",
      "Inherent risk is how susceptible an account is to misstatement before any controls: complex estimates, unusual transactions, and pressure on results all raise it.",
      "Control risk is the risk that the client's own controls fail to prevent or catch a material misstatement.",
      "Detection risk is the only component the auditor controls. The auditor sets it by choosing the nature, timing, and extent of substantive procedures. The other two are assessed, never set.",
      "Materiality is the size of misstatement that could change a user's decision. Common benchmarks are a percentage of pretax income, revenue, or total assets.",
      "Performance materiality is set below overall materiality, often around 50 to 75 percent of it, so that several small uncorrected misstatements are unlikely to add up past the overall line.",
      "Materiality is also qualitative: a numerically small misstatement can be material if it turns a loss into a profit, breaks a loan covenant, triggers a bonus, or hides a fraud."
    ],
    "keyTerms": [
      {
        "term": "Audit risk",
        "definition": "the risk of issuing an unmodified opinion on materially misstated statements."
      },
      {
        "term": "Inherent risk",
        "definition": "susceptibility of an assertion to material misstatement before controls."
      },
      {
        "term": "Control risk",
        "definition": "the risk that client controls fail to prevent or detect a material misstatement."
      },
      {
        "term": "Detection risk",
        "definition": "the risk that the auditor's own procedures miss a material misstatement."
      },
      {
        "term": "Overall materiality",
        "definition": "the maximum misstatement the statements as a whole could carry without changing users' decisions."
      },
      {
        "term": "Performance materiality",
        "definition": "a lower working threshold set to keep aggregate uncorrected misstatements below overall materiality."
      },
      {
        "term": "Tolerable misstatement",
        "definition": "the materiality amount applied to one account or sample."
      }
    ],
    "anchorExample": "An audit team sets target audit risk at 5 percent. For the revenue account they assess inherent risk at 80 percent and control risk at 50 percent. Detection Risk = Audit Risk ÷ (Inherent Risk × Control Risk) = 0.05 ÷ (0.80 × 0.50) = 0.05 ÷ 0.40 = 12.5 percent. Interpretation: the substantive procedures for revenue must be strong enough that there is only a 12.5 percent chance they fail to detect a material misstatement. If the team instead assessed control risk at 100 percent (no reliance on controls at all), Detection Risk = 0.05 ÷ 0.80 = 6.25 percent, which demands even more persuasive substantive evidence. Weaker assessed controls always mean more auditor work, never less.",
    "walkAway": [
      "Detection risk is the only lever the auditor owns. Everything else is assessed.",
      "High inherent or control risk forces detection risk down, which means more and better substantive evidence.",
      "Materiality is a decision threshold for users, not a rounding rule, and small numbers can be material for qualitative reasons."
    ]
  },
  {
    "video": 2,
    "title": "Audit Evidence and Assertions",
    "youtubeId": null,
    "coreConcepts": [
      "Every audit test aims at an assertion management makes by publishing the statements. For transactions: occurrence, completeness, accuracy, cutoff, classification. For balances: existence, rights and obligations, completeness, valuation and allocation.",
      "Evidence must be appropriate (relevant to the assertion and reliable) and sufficient (enough of it).",
      "Reliability hierarchy, strongest first: the auditor's own direct knowledge (reperformance, recalculation, observation), then external evidence received directly from an independent third party, then external evidence that passed through the client's hands, then internal evidence produced under strong controls, then internal evidence under weak controls, then oral representations, which are weakest.",
      "The standard procedures: inspection, observation, external confirmation, recalculation, reperformance, analytical procedures, and inquiry. Inquiry alone never provides sufficient evidence for anything important.",
      "Direction of testing decides what a test proves. Vouching goes from the records back to source documents and tests existence or occurrence. Tracing goes from source documents forward into the records and tests completeness.",
      "External confirmation only counts if the auditor controls the process: selecting the items, sending the requests, and receiving the replies directly.",
      "Relevance is a separate test from reliability. Evidence can be impeccably reliable and still prove nothing if it speaks to the wrong assertion: a bank confirmation proves a balance exists and says nothing about whether every balance was recorded. Aim first, then gather: choose the assertion before collecting anything, because evidence gathered first tends to flatter the client's story instead of testing it."
    ],
    "keyTerms": [
      {
        "term": "Assertion",
        "definition": "a claim embedded in the financial statements, such as that recorded sales actually occurred."
      },
      {
        "term": "Occurrence",
        "definition": "recorded transactions actually happened and belong to the period."
      },
      {
        "term": "Completeness",
        "definition": "everything that should be recorded is recorded."
      },
      {
        "term": "External confirmation",
        "definition": "evidence obtained directly from a third party in response to the auditor's request."
      },
      {
        "term": "Vouching",
        "definition": "testing from the accounting records back to supporting documents."
      },
      {
        "term": "Tracing",
        "definition": "testing from source documents forward into the accounting records."
      },
      {
        "term": "Reperformance",
        "definition": "independently redoing a control or calculation the client performed."
      },
      {
        "term": "Recalculation",
        "definition": "checking the arithmetic accuracy of a document or schedule."
      }
    ],
    "anchorExample": "A client's accounts receivable balance is $1,030,000 at year end. The auditor confirms the largest accounts directly with customers, covering $412,000 of the balance. Coverage from confirmation = $412,000 ÷ $1,030,000 = 40 percent of the balance tested with the strongest form of evidence. The remaining $1,030,000 − $412,000 = $618,000 is covered by weaker but still useful procedures: tracing subsequent cash receipts from the bank statement to the receivable records, and inspecting signed shipping documents for the largest unconfirmed sales. The point: evidence quality and coverage trade off deliberately. The plan states which assertion each procedure covers, and no balance rests on inquiry alone.",
    "walkAway": [
      "Match the procedure to the assertion. A test aimed at the wrong assertion proves nothing.",
      "Vouching tests existence, tracing tests completeness. Direction is the whole game.",
      "Evidence the client handled is weaker than evidence the auditor received directly, and oral answers are the weakest of all."
    ]
  },
  {
    "video": 3,
    "title": "Sampling for Auditors",
    "youtubeId": null,
    "coreConcepts": [
      "Sampling risk is the risk that the sample's conclusion differs from the conclusion a full examination would give. Nonsampling risk is human error: wrong procedure, wrong judgment, missed red flag.",
      "Attribute sampling tests controls. It estimates a deviation rate, the percentage of items where a control was not followed, and compares the computed upper deviation limit to the tolerable deviation rate.",
      "Monetary unit sampling tests balances. Every dollar is a sampling unit, so large items are automatically more likely to be selected, and a balance of zero or a credit balance can never be picked.",
      "Extra reading (not covered in this video): monetary unit sampling is also known as probability proportional to size. The video uses only the name monetary unit sampling.",
      "Sample size drivers: the sample grows as tolerable misstatement shrinks, as expected misstatement grows, and as the required confidence rises.",
      "Selection must be genuinely random. Haphazard selection, pointing at items that look representative, is not random: human pointing has patterns (we skip the messy files, favor the top of the stack, and avoid the items that look like trouble). A random number generator gives every unit in the population its mathematically defined chance, and that indifference is what licenses projecting the sample result to the population. The selection method is documented in the working papers; if the choice of items cannot be defended as unbiased, the conclusion built on it cannot be defended either.",
      "The sampling interval in monetary unit sampling is the population book value divided by the sample size. Items larger than the interval are selected automatically and tested in full.",
      "A misstatement found in a sampled item below the interval is projected using its tainting percentage: the percentage the item is misstated, multiplied by the interval.",
      "Evaluation compares projected misstatement, plus an allowance for sampling risk, against tolerable misstatement. If the total exceeds tolerable, the balance is not accepted as fairly stated without adjustment or more work."
    ],
    "keyTerms": [
      {
        "term": "Attribute sampling",
        "definition": "sampling used to estimate the rate at which a control deviates from its prescribed operation."
      },
      {
        "term": "Monetary unit sampling",
        "definition": "sampling where each dollar of a balance is a sampling unit, biasing selection toward large items."
      },
      {
        "term": "Sampling interval",
        "definition": "population book value divided by sample size in monetary unit sampling."
      },
      {
        "term": "Random selection",
        "definition": "choosing sample items so that every unit in the population has a mathematically defined chance of being picked, typically with a random number generator."
      },
      {
        "term": "Haphazard selection",
        "definition": "choosing items by pointing at ones that look representative; not random, because human pointing follows patterns."
      },
      {
        "term": "Tolerable misstatement",
        "definition": "the largest misstatement in an account the auditor will accept and still conclude the account is fairly stated."
      },
      {
        "term": "Tainting percentage",
        "definition": "the proportion of a sampled item's book value that is misstated."
      },
      {
        "term": "Projected misstatement",
        "definition": "the misstatement estimate for the whole population built from the sample results."
      },
      {
        "term": "Upper deviation limit",
        "definition": "the highest deviation rate consistent with the sample results at the chosen confidence level."
      }
    ],
    "anchorExample": "Design a monetary unit sample for inventory with a book value of $2,400,000. Tolerable misstatement is $120,000 and the reliability factor for the chosen risk level with zero expected misstatements is 3.0. Sample size = (Book Value × Reliability Factor) ÷ Tolerable Misstatement = ($2,400,000 × 3.0) ÷ $120,000 = $7,200,000 ÷ $120,000 = 60 items. Sampling interval = $2,400,000 ÷ 60 = $40,000. One selected item has a book value of $30,000 and an audited value of $27,000. Tainting = ($30,000 − $27,000) ÷ $30,000 = 10 percent. Projected misstatement for this item = 10 percent × $40,000 interval = $4,000.",
    "walkAway": [
      "Sample size rises as tolerable misstatement falls. Precision is bought with work.",
      "In monetary unit sampling, big items test themselves: anything at or above the interval is always selected.",
      "A sample result is a projection about the whole population, not just a list of the errors you happened to find."
    ]
  },
  {
    "video": 4,
    "title": "Testing Internal Controls",
    "youtubeId": null,
    "coreConcepts": [
      "A control can fail in two different ways: it is badly designed, or it is well designed but not operating. Testing has to separate the two.",
      "A walkthrough follows one transaction through the entire process, start to finish, confirming the auditor's understanding and that the documented controls are actually implemented.",
      "The four test methods, weakest to strongest: inquiry (asking), observation (watching, valid only for the moment observed), inspection (looking for evidence the control was performed, such as initials and dates), and reperformance (redoing the control independently).",
      "A deviation is one instance where the control did not operate as designed. The deviation rate from the sample is compared to the tolerable rate the plan set in advance, not to zero.",
      "A deviation is a question before it is a conclusion, and the auditor asks why it happened. The cause is usually one of three: an isolated slip (a trained backup ran the process for one day and genuinely forgot), a training gap (new staff were never taught the step, so deviations will keep coming), or a systemic bypass (the control is skipped whenever the office is busy, so a calm sample understates the rate in a brutal month). The cause decides the response, from absorbing an isolated slip in the sampling math to expanding testing or abandoning reliance for a systemic bypass. A deviation is never fixed by asking the client to sign the document late: a signature added in March proves nothing about a control that was supposed to operate in October.",
      "Deficiencies are graded by severity. A control deficiency is a flaw in design or operation. A significant deficiency is severe enough to merit the attention of those charged with governance. A material weakness means there is a reasonable possibility that a material misstatement would not be prevented, or detected and corrected, on a timely basis.",
      "Severity depends on what could go wrong, the maximum exposure and the likelihood, not only on whether a misstatement actually happened this period.",
      "A compensating control can reduce the severity of a deficiency if it genuinely addresses the same risk and itself operates effectively.",
      "Automated application controls are only as reliable as the IT general controls beneath them: access security, program changes, and operations."
    ],
    "keyTerms": [
      {
        "term": "Walkthrough",
        "definition": "tracing one transaction through the whole process to confirm understanding and implementation of controls."
      },
      {
        "term": "Operating effectiveness",
        "definition": "whether a control actually operated as designed, by the right person, throughout the period."
      },
      {
        "term": "Deviation",
        "definition": "a single instance in which a control did not operate as prescribed."
      },
      {
        "term": "Control deficiency",
        "definition": "a flaw in the design or operation of a control."
      },
      {
        "term": "Significant deficiency",
        "definition": "a deficiency important enough to merit attention by those charged with governance, but not a material weakness."
      },
      {
        "term": "Material weakness",
        "definition": "a deficiency creating a reasonable possibility that a material misstatement will not be prevented or detected and corrected on a timely basis."
      },
      {
        "term": "Compensating control",
        "definition": "a different control that reduces the risk left by a deficient control."
      },
      {
        "term": "IT general controls",
        "definition": "controls over access, program change, and computer operations that support all automated controls."
      }
    ],
    "anchorExample": "The control: every disbursement above $1,000 requires a second approval signature. The auditor tests a sample of 50 disbursements and finds 4 with no second approval anywhere in the file. Sample deviation rate = 4 ÷ 50 = 8 percent. The plan set the tolerable deviation rate at 5 percent. Because 8 percent exceeds 5 percent, the auditor cannot rely on this control at the planned level, even though no wrong payment was found in the sample. Consequence: control risk for disbursements is raised, detection risk must fall, and substantive testing of payments expands. (Extra reading, not covered in this video: grading this finding on the deficiency ladder, a control that is skipped 8 percent of the time, over the cash account, is at minimum a control deficiency, and its severity turns on the size of payments it guards.)",
    "walkAway": [
      "A control that exists on paper but is skipped in practice is a failed control.",
      "Deviation rates are judged against the tolerable rate set in planning, never against a standard of perfection.",
      "A deficiency can be a material weakness even in a year when no material misstatement occurred, because severity is about reasonable possibility."
    ]
  },
  {
    "video": 5,
    "title": "The Fraud Triangle and Fraud Risk Assessment",
    "youtubeId": null,
    "coreConcepts": [
      "The fraud triangle explains why fraud happens: incentive or pressure (a reason to commit it), opportunity (a way to commit and conceal it), and rationalization (a story that makes it acceptable to the person doing it).",
      "Controls attack mainly one leg: opportunity. Pressure comes from targets, debt, and compensation design. Rationalization comes from culture and tone at the top.",
      "Fraud risk assessment is a required, structured part of every audit: the engagement team holds a brainstorming discussion about how and where the statements could be manipulated, before fieldwork begins. Brainstorming is where the team says its observations out loud, on the record, before loyalty to the client or comfort with last year's audit can soften them.",
      "The assessment gets concrete through red flags, the observable risk factors that show where the fraud triangle is already assembled. Situational flags: a company missing its targets by a hair, quarter after quarter; a loan covenant with no room left; one dominant executive whose decisions nobody challenges; a complex structure nobody can fully explain. Behavioral flags: an employee living far beyond a visible salary; a bookkeeper who never takes a vacation and refuses help with their accounts; unusual defensiveness when auditors ask ordinary questions. No single flag proves anything: honest people miss targets, and plenty of loyal employees skip vacations. Flags cluster where fraud lives, and the assessment points the team's skepticism, and its hours, at the clusters instead of spreading both evenly over a company that is not evenly risky.",
      "Auditing standards presume a fraud risk in revenue recognition on every audit, because revenue is the most commonly manipulated line. If the team concludes the presumption does not apply, they must document why.",
      "Management override of controls is a standing fraud risk on every engagement, because the people who run the controls can also bypass them. It cannot be assessed away.",
      "The required responses to override are specific: test journal entries and other adjustments, review accounting estimates retrospectively for bias, and evaluate the business rationale of significant unusual transactions.",
      "Professional skepticism is the working posture: neither assuming dishonesty nor accepting explanations without corroborating evidence."
    ],
    "keyTerms": [
      {
        "term": "Fraud triangle",
        "definition": "the three conditions generally present when fraud occurs: incentive or pressure, opportunity, and rationalization."
      },
      {
        "term": "Incentive or pressure",
        "definition": "a motive to commit fraud, such as a bonus target, a covenant, or personal debt."
      },
      {
        "term": "Opportunity",
        "definition": "circumstances that allow fraud to be committed and concealed, usually weak controls or unchecked authority."
      },
      {
        "term": "Rationalization",
        "definition": "the internal justification that lets a person commit fraud while still seeing themselves as honest."
      },
      {
        "term": "Fraud brainstorming",
        "definition": "the engagement team's structured discussion of how the statements could be materially misstated by fraud."
      },
      {
        "term": "Red flag",
        "definition": "an observable risk factor, situational or behavioral, that suggests the conditions for fraud may be present; a pointer for skepticism, never proof by itself."
      },
      {
        "term": "Management override of controls",
        "definition": "management's ability to bypass or direct around the controls it is supposed to operate within."
      },
      {
        "term": "Professional skepticism",
        "definition": "a questioning mind and a critical assessment of evidence, maintained throughout the audit."
      },
      {
        "term": "Journal entry testing",
        "definition": "examining entries and adjustments, especially the late, the senior, and the strange, as a response to override risk."
      }
    ],
    "anchorExample": "An auditor downloads the client's full journal entry population for the year: 48,000 entries. Instead of sampling blindly, she filters for override fingerprints and removes overlaps between filters: Posted on weekends: 620 entries. Round dollar amounts: 1,150 entries. Initiated by executive level users: 85 entries. Amounts just below the $25,000 dual approval threshold: 240 entries. The four filters sum to 2,095 hits, but after removing entries caught by more than one filter, the unique flagged set is 1,870 entries. Flagged share = 1,870 ÷ 48,000 = 3.9 percent of all entries. This small, high risk set gets examined in depth, which is a far better use of hours than a random sample of the same size.",
    "walkAway": [
      "Controls mostly fight opportunity. Pressure and rationalization are managed by governance, compensation design, and culture.",
      "Management override is a presumed risk on every audit. It is answered with journal entry testing, estimate bias review, and scrutiny of unusual transactions.",
      "Revenue recognition carries a presumed fraud risk because it is the line fraud reaches for first."
    ]
  },
  {
    "video": 6,
    "title": "Fraud Schemes in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "Fraud examiners sort occupational fraud into three categories: corruption (bribery, kickbacks, conflicts of interest), asset misappropriation (stealing or misusing assets), and fraudulent financial reporting (intentionally misstating the statements). Misappropriation is the most common, financial statement fraud is typically the costliest per case.",
      "Fictitious revenue: recording sales that never happened, usually with fake receivables that later have to be hidden, written off, or collected from real customers' payments.",
      "Premature revenue recognition: recording real sales too early, before delivery or before the customer is obligated to pay. Channel stuffing pushes excess product onto distributors near period end, often with quiet return rights, to inflate the current period.",
      "Reserve manipulation, called cookie jar reserves: over accruing expenses or liabilities in a good year, then releasing the excess to flatter income in a bad year.",
      "Capitalizing ordinary expenses moves a cost from the income statement to the balance sheet, inflating both profit and assets. This was the core mechanic at WorldCom.",
      "Cash theft has a timeline. Skimming steals cash before it is ever recorded, so the books are clean and the shortage is invisible in the records. Cash larceny steals cash after it is recorded, so the records disagree with reality and must be falsified. Lapping covers a theft of one customer's payment by applying a later customer's payment to the first account, rolling the shortage forward indefinitely.",
      "Billing schemes: an employee causes the company to pay for goods or services it never received, most often through a shell company the employee controls, or by passing personal purchases through a real vendor.",
      "Corruption hides between companies instead of inside one ledger. In a kickback scheme, a vendor wins business not by being cheapest or best, but by paying the buyer's employee a cut of the contract, a cost quietly rebuilt into the price the company pays. Bid rigging coordinates the illusion of competition: friendly vendors submit cover bids designed to lose, so the chosen vendor wins at an inflated price while the file shows three quotes and a fair process. A conflict of interest completes the family: the purchasing manager who steers contracts to a company he secretly owns is running a billing scheme and a corruption scheme in the same transaction. The company's own records can look perfectly regular, because the distortion lives in the price, not the paperwork, which is why pricing comparisons and vendor ownership checks catch what document inspection cannot.",
      "Payroll schemes: ghost employees (fictitious or terminated workers kept on payroll whose pay is diverted), falsified hours, and inflated pay rates. Expense reimbursement schemes submit fictitious, inflated, or duplicate receipts."
    ],
    "keyTerms": [
      {
        "term": "Corruption",
        "definition": "schemes where an employee misuses influence in a business transaction for personal benefit, such as kickbacks and bid rigging."
      },
      {
        "term": "Skimming",
        "definition": "stealing cash from an organization before the receipt is recorded in the books."
      },
      {
        "term": "Cash larceny",
        "definition": "stealing cash after it has been recorded."
      },
      {
        "term": "Lapping",
        "definition": "covering the theft of one customer's payment by applying a subsequent customer's payment to the first customer's account."
      },
      {
        "term": "Billing scheme",
        "definition": "causing the employer to pay out on false, inflated, or personal invoices, often through a shell company."
      },
      {
        "term": "Shell company",
        "definition": "a business with no real operations, used to receive payments."
      },
      {
        "term": "Ghost employee",
        "definition": "a fictitious or departed worker who remains on the payroll so their pay can be diverted."
      },
      {
        "term": "Channel stuffing",
        "definition": "shipping excess product to distributors near period end to inflate current period sales."
      },
      {
        "term": "Cookie jar reserves",
        "definition": "over reserving in good periods and releasing the reserves to boost income in bad periods."
      }
    ],
    "anchorExample": "A payroll clerk creates 3 ghost employees, each paid $2,400 per month, and diverts the deposits to accounts she controls. The scheme runs 14 months before a supervisor notices one of the names. Monthly theft = 3 × $2,400 = $7,200. Total loss = $7,200 × 14 = $100,800. Why it survived 14 months: the same clerk added the employees, entered their hours, and distributed the pay, so authorization, recording, and custody sat in one pair of hands. Segregation of duties, plus a simple match of the payroll bank account list against the HR roster, would have ended it in month one.",
    "walkAway": [
      "Skimming happens before the books, lapping hides inside the books. The timeline of the theft tells you where to look.",
      "Financial statement fraud usually inflates revenue or hides expenses; the receivables and reserve accounts are where the strain shows.",
      "Nearly every scheme in this video needs one enabler: the same person controlling two of authorization, recording, and custody."
    ]
  },
  {
    "video": 7,
    "title": "Forensic Accounting Techniques",
    "youtubeId": null,
    "coreConcepts": [
      "A forensic engagement differs from an audit: it starts from suspicion or an allegation rather than from the statements, and its audience is a court, a regulator, or a board, so evidence must be gathered to a legal standard.",
      "Chain of custody documents every hand that touches a piece of evidence, when, and why. A break in the chain can make strong evidence unusable.",
      "Original devices are never worked on directly. Investigators make a forensic image, a bit for bit copy, verify it with a hash value, and analyze the copy.",
      "Document examination looks for alterations, inconsistent fonts and metadata, missing sequence numbers, and documents created after their supposed date.",
      "Interviews are sequenced: information gathering interviews first, while the investigator is still learning, and admission seeking interviews last, when the evidence is assembled and the subject is confronted with it. Accusing early teaches the subject what you know and what you do not.",
      "Lifestyle analysis often starts the investigation, before any method is applied: comparing what a subject visibly spends and owns against what they legitimately earn. A purchasing manager on a known salary who acquires a boat, a second house, and a watch collection in two years is displaying a gap, and gaps demand explanations. Innocent ones exist: an inheritance, a spouse's income, a lucky investment, old savings finally spent. The investigator hunts those explanations down and documents them fairly, because a gap that survives honest checking becomes the reason to deploy the heavier tools. Lifestyle analysis also protects the innocent: when the gap closes under scrutiny, the suspicion ends in the file, instead of following a person into interviews they never deserved.",
      "The net worth method proves unreported income indirectly: if a person's net worth grew by more than their known income can explain, after adding back living expenses, the difference is inferred income from unknown sources.",
      "The source and application of funds method is the same logic organized as a schedule: everything spent or acquired, minus every known source, equals funds from unknown sources.",
      "Forensic accountants often work at the direction of legal counsel, which can protect the work under privilege, and their reports must separate observed fact, calculation, and opinion so each can be tested in court."
    ],
    "keyTerms": [
      {
        "term": "Forensic accounting",
        "definition": "applying accounting and investigative methods to matters headed for a legal or regulatory forum."
      },
      {
        "term": "Chain of custody",
        "definition": "the documented record of who collected, held, and transferred each piece of evidence."
      },
      {
        "term": "Forensic image",
        "definition": "a verified bit for bit copy of a storage device, analyzed in place of the original."
      },
      {
        "term": "Net worth method",
        "definition": "inferring unreported income from the increase in a subject's net worth plus their living expenses, minus known income."
      },
      {
        "term": "Source and application of funds method",
        "definition": "inferring unknown income by comparing everything a subject spent or acquired against every known source of funds."
      },
      {
        "term": "Admission seeking interview",
        "definition": "a structured interview, conducted after evidence is gathered, designed to obtain an admission from a subject believed responsible."
      },
      {
        "term": "Lifestyle analysis",
        "definition": "comparing a subject's visible spending and assets against their legitimate income."
      }
    ],
    "anchorExample": "Apply the net worth method to a purchasing manager suspected of taking kickbacks. From records and filings the investigator establishes: Net worth at the start of the year: $120,000. Net worth at the end of the year: $310,000. Living expenses during the year (mortgage, tuition, travel, all traced): $95,000. Known sources of funds: salary of $140,000, plus a documented bank loan of $20,000, totaling $160,000. Compute: Increase in net worth = $310,000 − $120,000 = $190,000. Total funds the subject must have had = $190,000 + $95,000 = $285,000. Unexplained income = $285,000 − $160,000 known sources = $125,000. The method does not prove the money was kickbacks. It proves the subject had about $125,000 from somewhere other than his known income, and it gives the investigation a number to chase.",
    "walkAway": [
      "In forensic work the audience is a court, so how evidence is handled matters as much as what it shows.",
      "Indirect methods like net worth can prove income a subject never reported, without ever finding the hidden account.",
      "Documents first, accusation last. Interview sequence is a strategy, not a courtesy."
    ]
  },
  {
    "video": 8,
    "title": "Data Analytics in Audit",
    "youtubeId": null,
    "coreConcepts": [
      "Computer assisted audit techniques (CAATs) let the auditor test entire populations instead of samples. When 100 percent of a population is tested for a defined attribute, sampling risk for that test is zero, though the test can still be badly designed.",
      "Journal entry analytics apply the override fingerprints at scale: weekend and holiday postings, round amounts, entries just below approval thresholds, entries by users who rarely post, entries to seldom used accounts, and postings made long after period end.",
      "Benford's law predicts the first digit distribution of naturally occurring numbers that span several orders of magnitude: 1 leads about 30.1 percent of the time, 9 only about 4.6 percent. The intuition is simple: numbers in the wild grow by percentages, not by steps, so they spend more time in the low digits before rolling over. Large deviations flag data worth a closer look.",
      "Benford's law does not apply to assigned numbers (check numbers, invoice numbers), prices set by policy, or data confined to a narrow range. Running it there produces meaningless alarms.",
      "Duplicate testing finds the same invoice, amount, or payment recorded or paid twice. Gap testing finds missing items in a sequence, such as skipped check or invoice numbers, which can indicate unrecorded transactions.",
      "Master file matching joins data the fraudster expects to stay separate: vendor bank accounts matched against employee bank accounts, vendor addresses against employee addresses, and payments clustered just below approval limits.",
      "Analytics produce exceptions, not conclusions. Every exception has innocent explanations (a legitimate weekend close entry, a genuine duplicate that was recovered), and the audit value comes from disciplined follow up, not from the size of the exception report. Every exception gets a disposition, in one of three bins: cleared with evidence (the file shows the innocent explanation), explained and documented (unusual, legitimate, and now on the record so next year's team does not chase it again), or escalated (the explanation does not hold, the documents do not match the story, or the same name keeps appearing across unrelated exceptions; one stubborn row keeps bouncing out of the first two bins until it lands in the third). Patterns across exceptions are often the real finding: one odd entry is noise, but forty odd entries touching one approver is a signal. An exception report with a thousand rows and no dispositions is not an audit procedure; it is a screensaver."
    ],
    "keyTerms": [
      {
        "term": "CAATs",
        "definition": "computer assisted audit techniques, software procedures run over client data."
      },
      {
        "term": "Full population testing",
        "definition": "examining every item in a population for a defined attribute rather than sampling."
      },
      {
        "term": "Benford's law",
        "definition": "the expected distribution of leading digits in naturally occurring numerical data."
      },
      {
        "term": "Gap testing",
        "definition": "checking a numerical sequence for missing items."
      },
      {
        "term": "Duplicate testing",
        "definition": "checking for the same transaction, invoice, or payment appearing more than once."
      },
      {
        "term": "Exception report",
        "definition": "the list of items a data procedure flags for human follow up."
      },
      {
        "term": "False positive",
        "definition": "extra reading, not covered in this video: a flagged item that turns out to have a legitimate explanation. The video teaches the idea through its cleared and explained dispositions without using this term."
      }
    ],
    "anchorExample": "An auditor runs a first digit analysis over 2,500 vendor invoices for the year. Expected count of invoices starting with 1 = 30.1 percent × 2,500 = about 753. Observed: 480, which is 19.2 percent. Expected count starting with 9 = 4.6 percent × 2,500 = about 115. Observed: 260, which is 10.4 percent. The pattern, too few 1s and more than double the expected 9s, is consistent with numbers being invented or steered (for example, amounts kept under a $10,000 approval threshold start with 9). It is a reason to pull the underlying invoices and look. It is not, by itself, evidence that any specific payment was fraudulent.",
    "walkAway": [
      "Analytics tell you where to look, never what happened. The follow up is the audit.",
      "Full population testing kills sampling risk for the tested attribute, but a badly designed test on all the data is still a bad test.",
      "Benford's law only fits naturally occurring numbers that span orders of magnitude. Applied to assigned or policy bound numbers, it proves nothing."
    ]
  },
  {
    "video": 9,
    "title": "How Real Cases Were Caught",
    "youtubeId": null,
    "coreConcepts": [
      "Enron hid debt and losses in off balance sheet special purpose entities while reporting strong earnings. An internal whistleblower, Sherron Watkins, warned leadership in writing that the company might implode in accounting problems, and a short seller, Jim Chanos, publicly questioned how a company earning low returns on capital could trade at such a high valuation. When the structures unraveled and restatements followed, the company collapsed within weeks in late 2001, and its auditor, Arthur Andersen, was destroyed with it.",
      "WorldCom capitalized ordinary operating costs (line costs paid to other carriers), turning expenses into assets and inflating profit by billions of dollars. The scheme was found not by the external auditor but by the company's own internal audit team, led by Cynthia Cooper, who traced the capitalized amounts, were told to back off, and worked in secret until they had the evidence. The fraud was disclosed in 2002.",
      "Wirecard reported large cash balances supposedly held by trustee accounts in Asia. Journalist Dan McCrum and others questioned the company's accounts for years. The end came when the auditor could not obtain independent confirmation that the cash existed, refused to sign off on the 2019 results, and the company admitted the balances likely did not exist. It filed for insolvency in 2020.",
      "Luckin Coffee fabricated a large share of its reported sales. The break came from an anonymous report, later publicized by short sellers, whose investigators physically counted customers and collected thousands of receipts at hundreds of stores, showing transaction counts far below what the reported sales implied. The company later confirmed an internal investigation finding and settled with regulators.",
      "Bernard Madoff ran a Ponzi scheme whose reported returns were implausibly smooth, with no down periods of any size across decades. Analyst Harry Markopolos repeatedly demonstrated to regulators, with calculations, that the claimed options strategy could not produce those returns at that scale. He was ignored for years. The scheme collapsed in 2008 when redemption requests in the financial crisis exceeded the cash available, and Madoff confessed to his sons, who reported him.",
      "The shared pattern: in every case the numbers themselves contained the contradiction (growth without cash, profit without economic reality, returns without variance, cash no independent party ever confirmed). The catch came when someone verified against a source the fraudster did not control: a bank, a receipt, a store count, a mathematical bound."
    ],
    "keyTerms": [
      {
        "term": "Whistleblower",
        "definition": "an insider who reports suspected wrongdoing through internal or external channels."
      },
      {
        "term": "Short seller",
        "definition": "an investor who profits when a stock falls and therefore has an incentive to publicize overvaluation and accounting problems."
      },
      {
        "term": "Restatement",
        "definition": "a formal correction and republication of previously issued financial statements."
      },
      {
        "term": "Off balance sheet entity",
        "definition": "a separate structure used to keep assets or debt out of the parent company's statements."
      },
      {
        "term": "Ponzi scheme",
        "definition": "a fraud that pays earlier investors with money taken from later investors while reporting fabricated returns."
      },
      {
        "term": "Independent confirmation",
        "definition": "evidence obtained directly from a party outside the control of the company being audited."
      }
    ],
    "anchorExample": "Apply the cases' lesson to a fictional teaching company, Northwind Traders. Its public statements show: Year 1: revenue $50 million, accounts receivable $5 million. Days sales outstanding = ($5M ÷ $50M) × 365 = 36.5 days. Year 2: revenue $60 million, accounts receivable $12 million. Days sales outstanding = ($12M ÷ $60M) × 365 = 73 days. Revenue grew ($60M − $50M) ÷ $50M = 20 percent, while receivables grew ($12M − $5M) ÷ $5M = 140 percent, seven times faster. Customers are supposedly buying 20 percent more but taking twice as long to pay, and the gap is exactly the pattern that preceded several famous revenue frauds. The case lesson applied: before accepting the growth story, confirm the largest receivables directly with customers, trace post year end cash receipts, and reconcile reported sales to shipping records, sources the company's own sales team does not control.",
    "walkAway": [
      "Every major case left a visible contradiction in public numbers or internal records. The fraud was findable before it collapsed.",
      "The catch almost always came from independent verification: a bank confirmation, a physical count, a receipt, a calculation, not from management's explanations.",
      "Suspiciously smooth results are themselves a red flag. Real businesses are lumpy; fabricated ones are tidy."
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
        "prompt": "An audit team sets overall materiality at $150,000 but plans and evaluates individual account tests against performance materiality of $90,000. What is the purpose of the lower working figure?",
        "options": [
          "To guarantee that no misstatement of any size goes undetected",
          "To reduce the risk that several uncorrected misstatements, each small on its own, add up past overall materiality",
          "To increase sample sizes so the audit finishes faster",
          "To match the materiality figure used by the prior auditor"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "Target audit risk is 5 percent. Inherent risk is assessed at 100 percent and control risk at 40 percent. What is the acceptable detection risk?",
        "options": [
          "2 percent",
          "12.5 percent",
          "40 percent",
          "45 percent"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which component of audit risk can the auditor directly set through the design of the audit?",
        "options": [
          "Inherent risk",
          "Control risk",
          "Detection risk",
          "All three components equally"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Scenario",
        "video": 1,
        "prompt": "A new client operates in a volatile industry, uses aggressive estimates, and is under pressure to meet a loan covenant. Inherent and control risk are assessed as high. How should the team respond?",
        "options": [
          "Set acceptable detection risk higher and rely on analytical procedures alone",
          "Set acceptable detection risk lower and gather more persuasive substantive evidence",
          "Skip substantive testing because the controls were described as strong",
          "Raise overall materiality so the high risks matter less"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A receivables balance totals $1,030,000. The auditor confirms accounts totaling $412,000 directly with customers. What percentage of the balance was covered by confirmation?",
        "options": [
          "25 percent",
          "40 percent",
          "60 percent",
          "250 percent"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Which of the following is generally the most reliable form of audit evidence?",
        "options": [
          "A photocopy of an internal invoice supplied by the client",
          "A management representation letter",
          "A confirmation received by the auditor directly from an independent bank",
          "An oral explanation from the controller"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 2,
        "prompt": "An auditor is most concerned that accounts payable is understated, that invoices received before year end were never recorded. Which procedure best addresses that concern?",
        "options": [
          "Confirm the largest recorded payable balances with vendors",
          "Vouch recorded payables back to vendor invoices",
          "Search for unrecorded liabilities by examining payments and invoices received after year end",
          "Recalculate the total of the recorded payables listing"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "In monetary unit sampling, if the auditor lowers tolerable misstatement for an account, what happens to the required sample size, all else equal?",
        "options": [
          "It decreases",
          "It increases",
          "It stays the same, because tolerable misstatement only affects evaluation",
          "It drops to zero"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Data",
        "video": 3,
        "prompt": "A monetary unit sample is planned for a population with a book value of $2,400,000. The reliability factor is 3.0 and tolerable misstatement is $120,000. What is the sample size?",
        "options": [
          "20 items",
          "50 items",
          "60 items",
          "600 items"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Scenario",
        "video": 3,
        "prompt": "An attribute sample of 40 control operations finds zero deviations. However, the computed upper deviation limit is 7.4 percent and the tolerable deviation rate is 6 percent. What is the correct conclusion?",
        "options": [
          "The control is effective, because zero deviations were found",
          "The auditor cannot yet conclude the control is reliable at the planned level, because the upper deviation limit exceeds the tolerable rate",
          "The control is a material weakness",
          "The sample must have been selected incorrectly"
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
        "prompt": "During a walkthrough of the payroll process, the auditor finds that the documented supervisor approval step exists in the procedure manual but is skipped in practice. What kind of problem has the walkthrough surfaced?",
        "options": [
          "A design deficiency, because the documented procedure is badly written",
          "An operating effectiveness problem, because a control that is designed but not performed is not operating",
          "A material weakness, automatically",
          "No problem, because the control exists in the manual"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "A tester examines 50 disbursements and finds 4 that lack the required second approval. What is the sample deviation rate?",
        "options": [
          "4 percent",
          "8 percent",
          "12.5 percent",
          "46 percent"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "What separates a material weakness from a significant deficiency?",
        "options": [
          "A material weakness always involves fraud, and a significant deficiency never does",
          "A material weakness means there is a reasonable possibility that a material misstatement would not be prevented, or detected and corrected, on a timely basis; a significant deficiency is less severe but still merits the attention of those charged with governance",
          "A significant deficiency is larger than a material weakness",
          "A material weakness is found by internal auditors, and a significant deficiency by external auditors"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Scenario",
        "video": 4,
        "prompt": "One employee can create a new vendor in the system, approve that vendor's invoices, and sign the checks that pay them. What is the core control problem?",
        "options": [
          "The company has no bank reconciliation",
          "Authorization, record keeping, and custody are concentrated in one person, defeating segregation of duties",
          "The checks are not prenumbered",
          "The vendor master file is backed up too rarely"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "Which leg of the fraud triangle do strong internal controls most directly reduce?",
        "options": [
          "Pressure",
          "Rationalization",
          "Opportunity",
          "All three equally"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Scenario",
        "video": 5,
        "prompt": "A chief financial officer whose bonus depends on hitting an earnings target instructs staff to record next January's sales in December. Which element of the fraud triangle is most visibly driving this, and what is the scheme?",
        "options": [
          "Opportunity; a billing scheme",
          "Rationalization; skimming",
          "Incentive or pressure; premature revenue recognition",
          "Opportunity; lapping"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Data",
        "video": 5,
        "prompt": "An auditor flags 1,870 unique journal entries out of a population of 48,000 for override testing. What percentage of the population was flagged?",
        "options": [
          "0.39 percent",
          "3.9 percent",
          "25.6 percent",
          "39 percent"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Scenario",
        "video": 6,
        "prompt": "A bookkeeper steals a payment from Customer A. To hide it, she applies a later payment from Customer B to Customer A's account, then applies Customer C's payment to Customer B, and keeps rolling the shortage forward. What is this scheme called?",
        "options": [
          "Skimming",
          "Lapping",
          "A billing scheme",
          "Channel stuffing"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Data",
        "video": 6,
        "prompt": "A ghost employee scheme runs 3 fictitious employees, each paid $2,400 per month, for 14 months. What is the total loss?",
        "options": [
          "$33,600",
          "$72,000",
          "$100,800",
          "$1,008,000"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "The phrase \"cookie jar reserves\" describes which practice?",
        "options": [
          "Hiding company cash in offshore bank accounts",
          "Over accruing reserves or expenses in good years and releasing the excess to inflate income in bad years",
          "Paying suppliers in cash to avoid a paper trail",
          "Recording revenue before the customer has been invoiced"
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
        "prompt": "An investigator seizing a suspect's laptop immediately creates a verified forensic image and logs every transfer of the device on a custody form. What is the main purpose of this discipline?",
        "options": [
          "To create a backup in case the client needs the laptop back",
          "To preserve the integrity of the evidence and prove who handled it, so it remains usable in a legal proceeding",
          "To speed up the data analysis",
          "To satisfy the suspect's right to a copy"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Data",
        "video": 7,
        "prompt": "Apply the net worth method. A subject's net worth rises from $120,000 to $310,000 during a year in which traced living expenses were $95,000. Known sources of funds were salary of $140,000 and a documented loan of $20,000. What is the unexplained income?",
        "options": [
          "$30,000",
          "$125,000",
          "$190,000",
          "$285,000"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "In forensic interview sequencing, when is the admission seeking interview conducted?",
        "options": [
          "First, before the subject knows an investigation exists",
          "At the same time as the information gathering interviews",
          "Last, after the evidence has been gathered and organized",
          "Only after the subject has been arrested"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Data",
        "video": 8,
        "prompt": "A Benford's law screen covers 2,500 vendor invoices. About 30.1 percent of naturally occurring numbers start with the digit 1, so roughly 753 invoices are expected to start with 1. Only 480 do. What is the correct interpretation?",
        "options": [
          "The shortfall proves the invoices were fabricated",
          "The data is consistent with Benford's law",
          "The deviation is a flag that justifies pulling the underlying invoices and investigating; it is not, by itself, proof of anything",
          "Benford's law cannot be used on samples smaller than 10,000 items"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "An auditor uses software to test 100 percent of the year's disbursements for duplicate payments. What happens to sampling risk for that test?",
        "options": [
          "It is unchanged, because software is involved",
          "It is eliminated for the tested attribute, because the whole population was examined, though a badly designed test can still miss the problem",
          "It becomes the largest risk in the audit",
          "It transfers to the client's IT department"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Scenario",
        "video": 8,
        "prompt": "Duplicate testing finds invoice 8841 for $18,750 paid to a vendor on March 3 and paid again on March 17. What is the best next step?",
        "options": [
          "Accuse the accounts payable clerk of fraud immediately",
          "Treat it as an exception: confirm it is a genuine duplicate, determine whether the second payment was recovered, and check whether the pattern repeats before drawing conclusions",
          "Delete the second payment from the records",
          "Ignore it, because duplicate payments are always accidents"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Scenario",
        "video": 9,
        "prompt": "The WorldCom fraud, in which ordinary operating costs were capitalized to inflate profit, was uncovered primarily by whom?",
        "options": [
          "The external audit firm's standard substantive testing",
          "The company's own internal audit team, who traced the capitalized amounts after noticing them",
          "A short seller's published report",
          "A routine SEC comment letter"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "Enron, WorldCom, and Wirecard differ in industry and scheme. Which lesson do all three cases share?",
        "options": [
          "Fraud is always detected quickly by data analytics",
          "Management's explanations are sufficient evidence when the managers are senior enough",
          "Reported results in each case depended on items that independent evidence could have tested, and skepticism plus verification from sources the company did not control is what eventually exposed them",
          "Fraud only occurs in companies with weak share prices"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Data",
        "video": 9,
        "prompt": "A company's revenue grows from $50 million to $60 million, while accounts receivable grows from $5 million to $12 million. Receivables grew how many times as fast as revenue?",
        "options": [
          "2 times as fast",
          "5 times as fast",
          "7 times as fast",
          "12 times as fast"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Scenario",
        "video": 9,
        "prompt": "Luckin Coffee's fabricated sales were exposed after investigators supporting an anonymous report did what?",
        "options": [
          "Subpoenaed the company's bank records",
          "Physically counted customers and collected receipts at hundreds of stores, showing traffic far below what reported sales implied",
          "Interviewed the chief financial officer under oath",
          "Recomputed the company's tax returns"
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
        "prompt": "A misstatement is material if:",
        "options": [
          "It is larger than zero",
          "It exceeds 5 percent of revenue by definition",
          "Its size, or its nature, could reasonably be expected to influence the decisions users make from the statements",
          "The auditor personally finds it surprising"
        ]
      },
      {
        "id": "final-q2",
        "type": "Data",
        "video": 1,
        "prompt": "Overall materiality for an audit is $400,000. The team sets performance materiality at 50 percent of overall materiality. What is performance materiality?",
        "options": [
          "$40,000",
          "$200,000",
          "$400,000",
          "$800,000"
        ]
      },
      {
        "id": "final-q3",
        "type": "Scenario",
        "video": 1,
        "prompt": "A first year client has just replaced its auditor, reports aggressive growth, and is close to breaching a debt covenant. Which planning response is correct?",
        "options": [
          "Assess inherent risk as low because the company is growing",
          "Assess inherent risk as high, plan a low detection risk, and weight the plan toward substantive procedures",
          "Rely mainly on controls the client describes in meetings",
          "Set materiality higher so the covenant pressure matters less"
        ]
      },
      {
        "id": "final-q4",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "Which formula states the audit risk model correctly?",
        "options": [
          "Audit Risk = Inherent Risk + Control Risk + Detection Risk",
          "Audit Risk = Inherent Risk × Control Risk × Detection Risk",
          "Detection Risk = Inherent Risk × Control Risk × Audit Risk",
          "Audit Risk = Detection Risk ÷ (Inherent Risk × Control Risk)"
        ]
      },
      {
        "id": "final-q5",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "An auditor selects recorded sales entries and vouches them to signed shipping documents and customer orders. Which assertion is primarily being tested?",
        "options": [
          "Completeness of sales",
          "Occurrence of recorded sales",
          "Valuation of receivables",
          "Presentation and disclosure"
        ]
      },
      {
        "id": "final-q6",
        "type": "Scenario",
        "video": 2,
        "prompt": "A client offers to hand deliver the auditor's bank confirmation requests to the bank branch and bring back the replies, to save time. What is the problem?",
        "options": [
          "There is no problem; the bank's reply is independent evidence either way",
          "The auditor loses control of the confirmation process, so the replies could be intercepted or altered and their reliability collapses",
          "Confirmation requests must always be sent by the client's CFO",
          "Banks are not permitted to reply to auditors"
        ]
      },
      {
        "id": "final-q7",
        "type": "Data",
        "video": 2,
        "prompt": "An auditor inspects a sample of expense items with a total recorded value of $96,000. One item of $6,000 has no supporting document. What percentage of the sampled value is unsupported?",
        "options": [
          "4 percent",
          "6.25 percent",
          "16 percent",
          "25 percent"
        ]
      },
      {
        "id": "final-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A monetary unit sample covers a population of $3,600,000 with a sample size of 90 items. What is the sampling interval?",
        "options": [
          "$25,000",
          "$40,000",
          "$90,000",
          "$400,000"
        ]
      },
      {
        "id": "final-q9",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Attribute sampling is the right tool when the auditor wants to:",
        "options": [
          "Estimate the total dollar misstatement in a balance",
          "Estimate the rate at which a control fails to operate as designed",
          "Confirm a balance directly with a third party",
          "Recalculate depreciation for the full population"
        ]
      },
      {
        "id": "final-q10",
        "type": "Scenario",
        "video": 3,
        "prompt": "Before drawing an attribute sample, the auditor raises the expected population deviation rate because last year's test found several deviations. What happens to the required sample size?",
        "options": [
          "It decreases, because more deviations are expected",
          "It increases, because the sample must be large enough to measure a higher expected deviation rate against the tolerable rate",
          "It stays the same; expectations do not affect sample size",
          "It becomes zero, because the control is already known to be weak"
        ]
      },
      {
        "id": "final-q11",
        "type": "Data",
        "video": 3,
        "prompt": "In a ratio projection, a sample with a book value of $200,000 has an audited value of $192,000. The full population's book value is $1,000,000. What is the projected misstatement?",
        "options": [
          "$8,000",
          "$40,000",
          "$80,000",
          "$192,000"
        ]
      },
      {
        "id": "final-q12",
        "type": "Scenario",
        "video": 4,
        "prompt": "Company policy requires the controller's signature on purchase orders above $10,000. Testing finds several large orders signed by a purchasing clerk, after the goods were received. The control's design is sound. The finding is best described as:",
        "options": [
          "A design deficiency",
          "An operating effectiveness failure: the control exists but was not performed as designed",
          "A fraud, conclusively",
          "No finding, because the goods were received"
        ]
      },
      {
        "id": "final-q13",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "The primary purpose of a walkthrough is to:",
        "options": [
          "Prove a control operated effectively for the entire year",
          "Confirm the auditor's understanding of the process and that the documented controls are actually implemented",
          "Replace all substantive testing",
          "Interview management about fraud risk"
        ]
      },
      {
        "id": "final-q14",
        "type": "Data",
        "video": 4,
        "prompt": "A control requires a receipt for every expense above $75. In a sample of 50 expense reports, 5 lack the required receipt. The tolerable deviation rate is 6 percent. What is the correct evaluation?",
        "options": [
          "The deviation rate is 2.5 percent (5 of the 200 reports filed all year), so the control is reliable",
          "The sample deviation rate is 10 percent, which exceeds the 6 percent tolerable rate, so the auditor cannot rely on the control at the planned level",
          "The control is effective because most reports had receipts",
          "The result is a material weakness by definition"
        ]
      },
      {
        "id": "final-q15",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "Auditing standards treat management override of controls as:",
        "options": [
          "A risk only when a bonus plan exists",
          "A significant fraud risk on every audit, answered with journal entry testing, retrospective review of estimates for bias, and scrutiny of the business rationale for unusual transactions",
          "Impossible in companies with a code of ethics",
          "The external auditor's responsibility to prevent"
        ]
      },
      {
        "id": "final-q16",
        "type": "Scenario",
        "video": 5,
        "prompt": "A cashier with heavy gambling debts has sole custody of incoming cash receipts and tells a coworker, \"This company owes me; I have not had a raise in six years.\" Which statement correctly maps the facts to the fraud triangle?",
        "options": [
          "Gambling debts are the opportunity; sole custody is the pressure; the statement is the rationalization",
          "Gambling debts are the pressure; sole custody of receipts is the opportunity; \"the company owes me\" is the rationalization",
          "All three facts are forms of pressure",
          "The statement is the opportunity"
        ]
      },
      {
        "id": "final-q17",
        "type": "Scenario",
        "video": 5,
        "prompt": "Why do auditing standards presume a fraud risk in revenue recognition on every audit?",
        "options": [
          "Because revenue is always overstated",
          "Because revenue is historically the line most often manipulated in fraudulent financial reporting, through fictitious entries and improper timing",
          "Because auditors are required to audit revenue first",
          "Because revenue is the largest number in the statements"
        ]
      },
      {
        "id": "final-q18",
        "type": "Data",
        "video": 6,
        "prompt": "In the final week of the year a company ships $2,400,000 of product to distributors who hold full return rights, and records the shipments as sales. The gross margin on the product is 40 percent. By how much is gross profit overstated?",
        "options": [
          "$600,000",
          "$960,000",
          "$1,440,000",
          "$2,400,000"
        ]
      },
      {
        "id": "final-q19",
        "type": "Scenario",
        "video": 6,
        "prompt": "How does skimming differ from lapping?",
        "options": [
          "Skimming steals cash before the receipt is recorded, so the books never show it; lapping conceals a theft inside the books by applying later customers' payments to earlier accounts",
          "Skimming is committed by managers, lapping by cashiers",
          "Skimming involves checks, lapping involves credit cards",
          "There is no difference; the terms are interchangeable"
        ]
      },
      {
        "id": "final-q20",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "Which of the following is a billing scheme?",
        "options": [
          "An employee submits the same meal receipt for reimbursement twice",
          "An employee creates a shell company that invoices the employer for consulting services that were never performed, and approves the invoices for payment",
          "A cashier pockets a customer's cash payment and never rings it up",
          "A payroll clerk raises her own hourly rate in the payroll system"
        ]
      },
      {
        "id": "final-q21",
        "type": "Scenario",
        "video": 6,
        "prompt": "Which pattern is the classic red flag for fictitious revenue?",
        "options": [
          "Gross margin holding steady while sales grow",
          "Receivables growing far faster than sales while collections slow and days sales outstanding stretches out",
          "Inventory falling as sales rise",
          "A rising current ratio"
        ]
      },
      {
        "id": "final-q22",
        "type": "Scenario",
        "video": 7,
        "prompt": "In an investigation interview, a warehouse supervisor gives a timeline that contradicts the shipping records the investigator already holds. What is the best immediate response?",
        "options": [
          "Accuse the supervisor of lying and demand a confession",
          "Document the inconsistency, continue gathering and corroborating evidence, and hold the confrontation for the admission seeking stage",
          "End the investigation, because the records must be wrong",
          "Share the shipping records with the supervisor's coworkers to get their reactions"
        ]
      },
      {
        "id": "final-q23",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "A complete chain of custody record proves:",
        "options": [
          "That the contents of a document are truthful",
          "Who collected each piece of evidence, who held it, and when it changed hands, supporting that it was not altered",
          "That the suspect is guilty",
          "That the evidence was legally obtained in every respect"
        ]
      },
      {
        "id": "final-q24",
        "type": "Data",
        "video": 7,
        "prompt": "Apply the source and application of funds method. A subject's known sources of funds for the year total $210,000. Traced applications of funds are: asset purchases $150,000, living expenses $110,000, and loan repayments $30,000. What amount came from unknown sources?",
        "options": [
          "$60,000",
          "$80,000",
          "$140,000",
          "$290,000"
        ]
      },
      {
        "id": "final-q25",
        "type": "Data",
        "video": 8,
        "prompt": "A journal entry population contains 12,400 entries. Analytics flag 372 entries posted on weekends. What percentage of the population was posted on weekends?",
        "options": [
          "0.3 percent",
          "3 percent",
          "30 percent",
          "33 percent"
        ]
      },
      {
        "id": "final-q26",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "Gap testing on a sequence of check numbers is designed to detect:",
        "options": [
          "Duplicate payments to the same vendor",
          "Missing or unrecorded checks in the sequence",
          "Checks written for round amounts",
          "Vendors with similar names"
        ]
      },
      {
        "id": "final-q27",
        "type": "Scenario",
        "video": 8,
        "prompt": "A Benford screen of vendor payments shows far more amounts beginning with 9 than expected, and many payments sit just below the $5,000 approval threshold. What is the best interpretation?",
        "options": [
          "The pattern proves the accounts payable manager committed fraud",
          "The pattern is a red flag consistent with amounts being steered to avoid approval, and it warrants pulling the underlying payments and investigating",
          "Benford's law guarantees the payments are legitimate",
          "The threshold should be raised to $10,000 to make the pattern disappear"
        ]
      },
      {
        "id": "final-q28",
        "type": "Scenario",
        "video": 9,
        "prompt": "Enron's reported strength survived scrutiny for years before its late 2001 collapse. Which factor best explains how the deception endured?",
        "options": [
          "The external auditors performed no procedures at all",
          "Debt and losses were parked in off balance sheet structures whose complexity and technical form let reported results diverge from economic reality, while questions from a whistleblower and a short seller went unheeded",
          "Enron's business was too small for regulators to notice",
          "The fraud lasted only a few weeks"
        ]
      },
      {
        "id": "final-q29",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "The Madoff case and analyst Harry Markopolos carry which lesson for auditors and regulators?",
        "options": [
          "Quantitative red flags, such as returns too consistent to be produced by the claimed strategy, are evidence to be pursued, not noise to be explained away",
          "Ponzi schemes are always caught by the operator's internal audit department",
          "A long track record is proof that returns are genuine",
          "Fraud examinations should begin only after a collapse"
        ]
      },
      {
        "id": "final-q30",
        "type": "Scenario",
        "video": 9,
        "prompt": "Wirecard reported large cash balances supposedly held through trustees in Asia. Which single procedure, performed independently, goes to the heart of how the deception survived?",
        "options": [
          "Reading the company's press releases about the balances",
          "Obtaining confirmation of the balances directly from the banks, through channels the auditor controls",
          "Asking the trustees to confirm the balances by email to management",
          "Reviewing the prior year's audit file"
        ]
      }
    ]
  }
];
