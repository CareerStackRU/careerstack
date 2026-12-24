import "server-only";

/**
 * SERVER-ONLY answer key for the accounting-foundations assessments.
 * Generated from the approved question bank. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export const KEY: Record<string, { answer: number; explanation: string }> = {
  "quiz-1-q1": {
    "answer": 1,
    "explanation": "The equation is Assets = Liabilities + Equity, the foundation every entry must preserve. Tempting wrong answer: D rearranges the terms incorrectly; equity is what remains after liabilities, so equity equals assets minus liabilities, not plus."
  },
  "quiz-1-q2": {
    "answer": 2,
    "explanation": "Liabilities = Assets − Equity = $120,000 − $45,000 = $75,000. Tempting wrong answer: A adds the two figures instead of subtracting equity from assets."
  },
  "quiz-1-q3": {
    "answer": 2,
    "explanation": "The business gained an asset (cash) and the owner's claim (equity) rose by the same amount; it is an investment, not a loan or a sale. Tempting wrong answer: B, because cash coming in feels like revenue, but no goods or services were delivered to a customer."
  },
  "quiz-1-q4": {
    "answer": 2,
    "explanation": "Transactions are journalized first, then posted to the ledger, then proven with a trial balance. Tempting wrong answer: A, which reverses the first two steps; there is nothing to post until the entry exists in the journal."
  },
  "quiz-1-q5": {
    "answer": 0,
    "explanation": "Total debits are $8,000 + $3,500 + $900 + $12,000 + $1,600 = $26,000. Known credits are $2,400 + $15,000 = $17,400, so Service Revenue must be $26,000 − $17,400 = $8,600. Tempting wrong answer: C is the total of both columns, not the missing account."
  },
  "quiz-1-q6": {
    "answer": 2,
    "explanation": "The ledger is missing a credit, so Service Revenue is understated and total credits fall short of total debits on the trial balance. Tempting wrong answer: B gets the out of balance part right but misses that the account balance itself is also wrong, which is the bigger problem for reporting."
  },
  "quiz-1-q7": {
    "answer": 3,
    "explanation": "Accounts Payable is a liability, and liabilities carry credit normal balances. Tempting wrong answer: A, because cash grows so often alongside credits in deposits, but cash itself is an asset with a debit normal balance."
  },
  "quiz-1-q8": {
    "answer": 1,
    "explanation": "Buying an asset increases Equipment with a debit, and owing the seller increases Accounts Payable with a credit. Tempting wrong answer: A reverses both sides, which would shrink the asset and the liability instead of growing them."
  },
  "quiz-1-q9": {
    "answer": 2,
    "explanation": "Paying ahead buys a future benefit, so the debit goes to Prepaid Rent, an asset, and cash is credited. Tempting wrong answer: A expenses all six months immediately, which overstates December expense and understates the next five months."
  },
  "quiz-1-q10": {
    "answer": 1,
    "explanation": "The entry debits Depreciation Expense and credits Accumulated Depreciation, so income falls with no cash movement at all. Tempting wrong answer: D, because the credit goes to the contra asset account, never directly against the Van account, so original cost stays visible. ---"
  },
  "quiz-2-q1": {
    "answer": 2,
    "explanation": "Accrual accounting records revenue when it is earned through performance, not when cash moves. Tempting wrong answer: A describes the cash basis, which is exactly the basis accrual accounting replaced for serious reporting."
  },
  "quiz-2-q2": {
    "answer": 1,
    "explanation": "Gross profit is $75,000, operating income is $75,000 − $48,000 = $27,000, income before tax is $27,000 − $3,000 = $24,000, tax is $4,800, and net income is $19,200. Tempting wrong answer: C stops one step early, before subtracting tax."
  },
  "quiz-2-q3": {
    "answer": 2,
    "explanation": "The revenue was earned in December when the work was performed; the invoice and the payment are later administrative and cash events. Tempting wrong answer: B ties revenue to the cash, which is cash basis thinking."
  },
  "quiz-2-q4": {
    "answer": 1,
    "explanation": "Cash collected before the service period is unearned revenue, a liability the gym settles by providing the memberships. Tempting wrong answer: A treats possession of cash as proof of earning, the single most common revenue mistake."
  },
  "quiz-2-q5": {
    "answer": 1,
    "explanation": "The balance sheet is a snapshot of one date; the income statement is the story of a period. Tempting wrong answer: A swaps the two, reversing which statement covers time and which covers a moment."
  },
  "quiz-2-q6": {
    "answer": 1,
    "explanation": "Current ratio = $64,000 ÷ $16,000 = 4.0. Tempting wrong answer: C is working capital (current assets minus current liabilities), a dollar amount, not a ratio."
  },
  "quiz-2-q7": {
    "answer": 1,
    "explanation": "Cash (an asset) rises and the note payable (a liability) rises by the same $50,000, so the equation stays balanced with equity untouched. Tempting wrong answer: A, because borrowing feels like gaining wealth, but the money must be repaid, so owners are no richer."
  },
  "quiz-2-q8": {
    "answer": 2,
    "explanation": "Buying a long term asset is an investing activity. Tempting wrong answer: A, because the truck serves daily operations, but classification follows the nature of the transaction (acquiring a long term asset), not its use."
  },
  "quiz-2-q9": {
    "answer": 1,
    "explanation": "$50,000 + $12,000 − $8,000 − $3,000 = $51,000: add back noncash depreciation, subtract cash trapped in receivables, subtract cash used to pay down payables. Tempting wrong answer: A adds the working capital changes in the wrong direction, the most common indirect method error."
  },
  "quiz-2-q10": {
    "answer": 1,
    "explanation": "Growth consumes cash through receivables and inventory even while accrual profit climbs, which is exactly what the operating section of the cash flow statement reveals. Tempting wrong answer: A overreaches; a cash squeeze from growth is a timing problem, not evidence of fraud. ---"
  },
  "quiz-3-q1": {
    "answer": 2,
    "explanation": "Item 8 holds the financial statements and notes; Item 7 is MD&A, Item 1 is the business description, and Item 1A is risk factors. Tempting wrong answer: B, because MD&A discusses the numbers at length, but it contains no statements themselves."
  },
  "quiz-3-q2": {
    "answer": 1,
    "explanation": "Revenue recognition timing is an accounting policy, disclosed in the summary of significant accounting policies, usually the first note. Tempting wrong answer: A; risk factors discuss what could go wrong in the business, not the rules used to build the statements."
  },
  "quiz-3-q3": {
    "answer": 2,
    "explanation": "Growth = ($2,300M − $2,000M) ÷ $2,000M = $300M ÷ $2,000M = 15 percent. Tempting wrong answer: A divides the increase by the new year figure ($300M ÷ $2,300M), but growth rates are always measured against the earlier period."
  },
  "quiz-3-q4": {
    "answer": 1,
    "explanation": "Segregation splits authorization, custody, and recording across different people so one person cannot both commit and conceal an error or theft. Tempting wrong answer: D describes one possible control in one area, not the principle, and dual signatures alone do nothing if the same person still records the transactions."
  },
  "quiz-3-q5": {
    "answer": 1,
    "explanation": "The same hands hold the cash and write the records, so a payment could be pocketed and the record adjusted to match, with no independent check. Tempting wrong answer: D; small businesses use cheaper versions of the same controls, such as the owner opening bank statements, rather than none at all."
  },
  "quiz-3-q6": {
    "answer": 1,
    "explanation": "$9,600 + $1,200 − $2,050 = $8,750. Tempting wrong answer: D adds the outstanding checks instead of subtracting them; checks already written reduce the true balance even before the bank sees them."
  },
  "quiz-3-q7": {
    "answer": 2,
    "explanation": "Auditors gather enough evidence for reasonable assurance, a high level that still falls short of certainty because testing is sampled and fraud can be concealed. Tempting wrong answer: A is the most common public misunderstanding of what an audit opinion promises."
  },
  "quiz-3-q8": {
    "answer": 1,
    "explanation": "A review gives limited assurance, below an audit but above a compilation. Tempting wrong answer: A, because a compilation assembles management's numbers with no assurance at all, so it adds no credibility beyond presentation."
  },
  "quiz-3-q9": {
    "answer": 3,
    "explanation": "A C corporation pays tax on its profit, and shareholders pay tax again on dividends from that same profit. Tempting wrong answer: C; the S corporation is a pass through, so its profit is taxed once, on the owners' returns."
  },
  "quiz-3-q10": {
    "answer": 1,
    "explanation": "Auditing records you produced yourself destroys the independent check an audit exists to provide. Tempting wrong answer: A; fees are a business issue, not the professional standards problem at the heart of the scenario. ---"
  },
  "final-q1": {
    "answer": 1,
    "explanation": "Equity is the residual: what would remain for owners if assets were sold and liabilities paid at book values. Tempting wrong answer: A confuses equity with one asset; a company can hold little cash and have large equity, or hold borrowed cash and have almost none."
  },
  "final-q2": {
    "answer": 2,
    "explanation": "Equity = $240,000 − $150,000 = $90,000. Tempting wrong answer: A adds assets and liabilities, the exact reverse of the relationship."
  },
  "final-q3": {
    "answer": 0,
    "explanation": "The sale is earned on delivery: a receivable asset appears and revenue increases equity, all before cash arrives. Tempting wrong answer: C mistakes performing a service for creating a liability; the bakery's obligation ended when the cake was delivered."
  },
  "final-q4": {
    "answer": 1,
    "explanation": "Company A equity = $500,000 − $100,000 = $400,000; Company B equity = $500,000 − $420,000 = $80,000. Tempting wrong answer: C; equal assets say nothing about how those assets are financed, which is what equity measures."
  },
  "final-q5": {
    "answer": 1,
    "explanation": "The journal is the book of original entry, in date order. Tempting wrong answer: C describes the ledger, the by account record the journal feeds into."
  },
  "final-q6": {
    "answer": 2,
    "explanation": "Double entry survives adjustment: total debits still equal total credits at $84,300. Tempting wrong answer: D; the equality is not optional or unknown, it is the mechanical core of the system."
  },
  "final-q7": {
    "answer": 1,
    "explanation": "An omitted transaction removes a debit and a credit of equal size, so the two columns still match while both are understated. Tempting wrong answer: A is the myth this course kills early: the trial balance is an equality check, not an audit."
  },
  "final-q8": {
    "answer": 1,
    "explanation": "The entry debited $950 but credited only $590, leaving debits $360 higher, so the trial balance cannot balance. Tempting wrong answer: D; being inside one entry gives an error no protection, since the entry itself is unbalanced."
  },
  "final-q9": {
    "answer": 1,
    "explanation": "Equipment and Prepaid Insurance are assets and Rent Expense is an expense; all three increase with debits. Tempting wrong answer: A slips Accounts Payable, a credit balance liability, into the group."
  },
  "final-q10": {
    "answer": 2,
    "explanation": "Services on account create a receivable (debit) and revenue (credit). Tempting wrong answer: A uses Cash, but no cash changed hands; that is the whole meaning of \"on account.\""
  },
  "final-q11": {
    "answer": 0,
    "explanation": "Cost stays at $24,000, accumulated depreciation is 10 × $500 = $5,000, and net book value is $19,000. Tempting wrong answer: B writes the asset down directly, which destroys the original cost information the contra account exists to preserve."
  },
  "final-q12": {
    "answer": 2,
    "explanation": "A cash purchase credits Cash. Crediting Accounts Payable invents a liability and leaves the cash balance overstated. Tempting wrong answer: A is how this error survives for months, because debits still equal credits and the trial balance stays silent."
  },
  "final-q13": {
    "answer": 1,
    "explanation": "Gross profit is revenue minus cost of goods sold, the first and most watched subtotal on a multi step income statement. Tempting wrong answer: A describes net income, several lines further down."
  },
  "final-q14": {
    "answer": 0,
    "explanation": "Gross profit is $320,000 − $190,000 = $130,000, and operating income is $130,000 − $85,000 = $45,000. Tempting wrong answer: B is gross profit, the subtotal one step before operating income."
  },
  "final-q15": {
    "answer": 2,
    "explanation": "Three months are covered, so $9,000 ÷ 3 = $3,000 is earned in December; the other $6,000 is unearned revenue at December's end. Tempting wrong answer: A records the whole cash receipt as revenue, the cash basis error accrual accounting exists to prevent."
  },
  "final-q16": {
    "answer": 2,
    "explanation": "Retained earnings is an equity balance reported at a date, so it sits on the balance sheet. Tempting wrong answer: A; revenue is a period flow and lives on the income statement, though its result flows into retained earnings."
  },
  "final-q17": {
    "answer": 1,
    "explanation": "Working capital = current assets − current liabilities = $150,000 − $60,000 = $90,000. The total asset and total liability figures are distractors. Tempting wrong answer: A uses the totals instead of the current portions, which answers a question nobody asked."
  },
  "final-q18": {
    "answer": 1,
    "explanation": "Most balance sheet assets are carried at historical cost less adjustments, not appraised value, so old land routinely sits far below market. Tempting wrong answer: D; unrealized gains on land held for use are not recorded as revenue under the cost principle."
  },
  "final-q19": {
    "answer": 2,
    "explanation": "Dividends are payments to owners, a financing flow. Tempting wrong answer: D; selling an old machine is disposing of a long term asset, which is investing, even though cash comes in."
  },
  "final-q20": {
    "answer": 0,
    "explanation": "$80,000 + $15,000 − $9,000 + $4,000 = $90,000: add back depreciation, subtract the inventory build, add the rise in wages owed but unpaid. Tempting wrong answer: B treats the inventory increase as a source of cash, the classic sign error; more stock on the shelf means cash left the business."
  },
  "final-q21": {
    "answer": 1,
    "explanation": "Depreciation is an allocation of a past purchase price, not a current cash payment, so the indirect method adds it back. Tempting wrong answer: C; depreciation is not paid to anyone, least of all the government."
  },
  "final-q22": {
    "answer": 1,
    "explanation": "MD&A is management's narrative in Item 7, explaining results, liquidity, and known trends. Tempting wrong answer: D; the notes are part of the statements in Item 8 and are written to accounting standards, not as management commentary."
  },
  "final-q23": {
    "answer": 1,
    "explanation": "Revenue up with cash down usually means receivables or inventory absorbed the cash; the statements show the amounts and the notes and MD&A explain them. Tempting wrong answer: A leaps to fraud when the far more common explanation is growth consuming working capital."
  },
  "final-q24": {
    "answer": 1,
    "explanation": "\"Present fairly, in all material respects\" is the standard wording of an unqualified, clean opinion. Tempting wrong answer: A; a qualified opinion explicitly flags an exception or scope limit, which this wording does not."
  },
  "final-q25": {
    "answer": 1,
    "explanation": "Approval thresholds are a classic preventive control: large commitments cannot proceed on one person's say so. Tempting wrong answer: D; targets are planning, not control over transactions or assets."
  },
  "final-q26": {
    "answer": 1,
    "explanation": "The clerk both created payments and performed the check designed to detect them, so the fraud concealed itself. Tempting wrong answer: C; direct deposit is a payment method, not a control, and the scheme works with checks too."
  },
  "final-q27": {
    "answer": 0,
    "explanation": "Adjusted book balance = $15,200 − $75 + $600 = $15,725: subtract the fee the bank took, add the note the bank collected. Tempting wrong answer: B subtracts both items; a collection by the bank increases the company's cash, it does not reduce it."
  },
  "final-q28": {
    "answer": 1,
    "explanation": "A review's limited assurance comes from inquiry and analysis without the deep evidence gathering of an audit. Tempting wrong answer: D; a review ends in a conclusion about whether anything material came to the accountant's attention, not an audit opinion."
  },
  "final-q29": {
    "answer": 2,
    "explanation": "Pass through taxation follows profit, not distributions: each owner reports their share of the full $90,000. Tempting wrong answer: A is the most common new owner surprise; the $20,000 is just how much cash moved, not the tax measure."
  },
  "final-q30": {
    "answer": 1,
    "explanation": "Tax law and financial reporting rules differ deliberately, especially on timing items like depreciation, so two income figures are expected. Tempting wrong answer: A; a difference created by following both rule sets correctly is compliance, not fraud. ---"
  }
};
