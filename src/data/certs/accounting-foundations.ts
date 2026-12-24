/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-accounting/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in accounting-foundations-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "What Accounting Actually Is",
    "youtubeId": null,
    "coreConcepts": [
      "Accounting is the system that records, classifies, and summarizes a business's economic events so decisions can be made from them.",
      "External users: investors, lenders, regulators, tax authorities. They get the published financial statements.",
      "Internal users: managers and owners. They get detailed reports outsiders never see.",
      "The accounting equation governs everything: Assets = Liabilities + Equity.",
      "Assets are resources the business controls that have future value. Liabilities are obligations owed to outsiders. Equity is the owners' residual claim.",
      "Every recorded transaction keeps the equation in balance. If it does not balance, an error exists."
    ],
    "keyTerms": [
      {
        "term": "Asset",
        "definition": "a resource controlled by the business with expected future benefit."
      },
      {
        "term": "Liability",
        "definition": "a present obligation to pay or deliver value to an outsider."
      },
      {
        "term": "Equity",
        "definition": "the owners' claim on assets after liabilities are subtracted."
      },
      {
        "term": "Revenue",
        "definition": "value earned from delivering goods or services to customers."
      },
      {
        "term": "Expense",
        "definition": "value used up in the process of earning revenue."
      },
      {
        "term": "Financial statements",
        "definition": "the formal reports (income statement, balance sheet, cash flow statement) built from the records."
      }
    ],
    "anchorExample": "You open a bike repair shop (a teaching example with made-up numbers). You put in $20,000 of your own savings, and the bank lends the shop $10,000. Assets = Liabilities + Equity = $10,000 + $20,000 = $30,000. The books balance before a single repair is sold. The shop spends on equipment and tools ($18,000) and parts and inventory ($7,000), and keeps $5,000 in cash. Check: $5,000 + $18,000 + $7,000 = $30,000. Liabilities are still $10,000 and equity is still $20,000. Buying trades one asset, cash, for other assets; the shape changes, the total claim does not. The shop earns $3,000 repairing bikes, paid in cash. Assets rise to $33,000, and equity rises by the same $3,000, because profit belongs to the owner: $33,000 = $10,000 + $23,000. The shop pays $1,000 of rent. Assets fall to $32,000, and equity falls by the same $1,000: $32,000 = $10,000 + $22,000. Every event is a swap, a growth, or a shrink of the equation; there is no fourth move.",
    "walkAway": [
      "Assets = Liabilities + Equity, always, after every transaction.",
      "A transaction can change the mix of assets and liabilities without changing equity at all.",
      "Profit is what increases equity from operations; owner investments and loans are not profit."
    ]
  },
  {
    "video": 2,
    "title": "The Accounting Cycle",
    "youtubeId": null,
    "coreConcepts": [
      "The cycle turns raw transactions into statements in a fixed order of nine steps: 1. Evidence: every transaction starts with a source document, such as a receipt, an invoice, or a bank alert; no document, no entry. 2. Analyze: examine the source document to decide which accounts the event affects and for how much. 3. Journal: record the entry in the journal, in the order it happened. 4. Post: copy each journal line into its ledger account. 5. Ledger: the record organized by account, so each account shows its running balance. 6. Trial balance: list every account's balance and prove the totals match. 7. Adjust: record adjusting entries for timing items, then prove the adjusted balances with an adjusted trial balance. 8. Statements: build the financial statements from the adjusted balances. 9. Close: empty the revenue and expense accounts into equity, so the next period starts counting from zero.",
      "The journal is the chronological record. Every entry shows date, accounts, debits, credits, and a short explanation.",
      "The ledger is the record organized by account. Posting copies each journal line into its account.",
      "A trial balance lists every account's balance and proves total debits equal total credits.",
      "A balanced trial balance proves only that debits equal credits. It does not catch a missing transaction, a wrong account, or two offsetting errors.",
      "The cycle repeats every period, usually monthly, quarterly, and at year end."
    ],
    "keyTerms": [
      {
        "term": "Journal",
        "definition": "the book of original entry, where transactions are first recorded in date order."
      },
      {
        "term": "Ledger",
        "definition": "the collection of all accounts and their balances."
      },
      {
        "term": "Posting",
        "definition": "transferring journal entries into the ledger accounts."
      },
      {
        "term": "Trial balance",
        "definition": "a listing of all account balances used to check that debits equal credits."
      },
      {
        "term": "Chart of accounts",
        "definition": "the numbered list of every account a business uses."
      },
      {
        "term": "Fiscal period",
        "definition": "the span of time a set of statements covers."
      }
    ],
    "anchorExample": "A second practice example, separate from the coffee cart example used in the video: Build a trial balance for a small studio. Account balances after posting: Debits: Cash $8,000; Accounts Receivable $3,500; Supplies $900; Equipment $12,000; Rent Expense $1,600. Total debits = $8,000 + $3,500 + $900 + $12,000 + $1,600 = $26,000. Credits: Accounts Payable $2,400; Common Stock $15,000; Service Revenue $8,600. Total credits = $2,400 + $15,000 + $8,600 = $26,000. Debits equal credits, so the trial balance balances. Note that Rent Expense sits on the debit side: expenses carry debit balances, which is why they appear in the debit column even though they reduce equity.",
    "walkAway": [
      "Journal first (by date), ledger second (by account), trial balance third (proof of equality).",
      "A balanced trial balance is a math check, not a correctness guarantee.",
      "Expenses and assets live on the debit side; liabilities, equity, and revenue live on the credit side."
    ]
  },
  {
    "video": 3,
    "title": "Debits, Credits, and Double Entry",
    "youtubeId": null,
    "coreConcepts": [
      "Debit means left side of an account, credit means right side. Neither word means increase or decrease on its own.",
      "Normal balances: assets and expenses increase with debits. Liabilities, equity, and revenue increase with credits.",
      "Double entry: every transaction touches at least two accounts, and total debits always equal total credits.",
      "T accounts: accountants sketch an account as a T with the account name on top, debits on the left, credits on the right. Draw the accounts, place the amounts, and check that the debits and credits agree before recording anything.",
      "Owner money moves through two entries of its own. A contribution (the owner puts personal money into the business) is debit Cash, credit Owner Capital, and equity grows. A draw (the owner takes money out for personal use) is debit Owner Drawings, credit Cash. Drawings is not an expense: a draw shrinks equity but never touches the income statement.",
      "The three mistakes beginners make: recording only one side of an entry; flipping a side, such as debiting cash when money left; and a balanced entry into the wrong account, which keeps the totals equal while the reports stay quietly wrong. Balanced is necessary; it is not sufficient.",
      "Extra reading (not covered in this video): accumulated depreciation is a contra asset: it carries a credit balance and reduces the asset it pairs with."
    ],
    "keyTerms": [
      {
        "term": "Debit",
        "definition": "an entry on the left side of an account."
      },
      {
        "term": "Credit",
        "definition": "an entry on the right side of an account."
      },
      {
        "term": "Normal balance",
        "definition": "the side (debit or credit) that increases an account."
      },
      {
        "term": "T account",
        "definition": "a sketch of one account shaped like a T, with the account name on top, debits on the left, and credits on the right."
      },
      {
        "term": "Journal entry",
        "definition": "one complete recorded transaction with its debits, credits, and explanation."
      },
      {
        "term": "Owner capital",
        "definition": "the account that records money the owner puts into the business; contributions increase it with a credit."
      },
      {
        "term": "Drawings",
        "definition": "the account that records money the owner takes out of the business for personal use; it reduces equity and is not an expense."
      },
      {
        "term": "Contra account",
        "definition": "extra reading, not covered in this video: an account that offsets a paired account, such as accumulated depreciation against equipment."
      },
      {
        "term": "Compound entry",
        "definition": "extra reading, not covered in this video: an entry with more than two lines, still requiring debits to equal credits."
      }
    ],
    "anchorExample": "A small design studio starts the week with $10,000 of equity and no debts, all of it sitting as cash and equipment (a teaching example with made-up numbers, the same one used in the video). Three entries happen: The studio pays $1,200 of rent. Debit Rent Expense $1,200, Credit Cash $1,200. A client pays $3,500 for finished work. Debit Cash $3,500, Credit Service Revenue $3,500. The studio buys a $900 computer on store credit. Debit Equipment $900, Credit Accounts Payable $900. Check the week: cash rose $2,300 net ($3,500 in minus $1,200 out) and equipment rose $900, so assets grew $3,200 in total. Liabilities grew $900. Equity grew $2,300 (revenue $3,500 minus rent expense $1,200). $900 + $2,300 = $3,200, so the equation holds. Ending position: Assets $13,200 = Liabilities $900 + Equity $12,300. A second practice example, separate from the design studio example used in the video: Three entries for one week at a bike shop: Buy parts for $5,000 on account. Debit Inventory $5,000, Credit Accounts Payable $5,000. Monthly depreciation on shop equipment, $400. Debit Depreciation Expense $400, Credit Accumulated Depreciation $400. Accrue wages earned by staff but not yet paid, $1,250. Debit Wages Expense $1,250, Credit Wages Payable $1,250. Check entry 2: after it posts, net income falls by $400 and the book value of equipment falls by $400, but cash does not move. Depreciation spreads a past cash cost across the periods that use the asset. Entry 2 uses the contra account from the extra reading above.",
    "walkAway": [
      "Memorize the normal balances; every entry is built from them.",
      "Debits must equal credits in every single entry, not just in total.",
      "Drawings is not an expense: an owner draw reduces equity and never appears on the income statement."
    ]
  },
  {
    "video": 4,
    "title": "The Income Statement",
    "youtubeId": null,
    "coreConcepts": [
      "The income statement reports performance over a period: revenue minus expenses equals net income.",
      "Structure: Revenue − Cost of Goods Sold = Gross Profit; Gross Profit − Operating Expenses = Operating Income; then interest and taxes lead to Net Income.",
      "Accrual basis: revenue is recorded when earned and expenses when incurred, regardless of when cash moves. This is the required basis for public company reporting.",
      "Matching: expenses are recorded in the same period as the revenue they helped produce, so each period's earnings are measured against that period's true costs.",
      "Revenue earned but not yet billed is still revenue, with an accounts receivable asset.",
      "Net profit margin: net income divided by revenue. It shows how many cents of each sales dollar survive to the bottom line, and it is the tool for comparing statements across periods.",
      "Extra reading (not covered in this video): cash basis accounting records revenue and expenses only when cash moves. Simpler, but it can badly misstate a period.",
      "Extra reading (not covered in this video): cash collected before the work is done is not revenue. It is unearned revenue, a liability, until the work happens."
    ],
    "keyTerms": [
      {
        "term": "Gross profit",
        "definition": "revenue minus cost of goods sold."
      },
      {
        "term": "Operating income",
        "definition": "gross profit minus operating expenses, before interest and tax."
      },
      {
        "term": "Accrual basis",
        "definition": "recording revenue when earned and expenses when incurred."
      },
      {
        "term": "Matching",
        "definition": "recording expenses in the same period as the revenue they helped produce."
      },
      {
        "term": "Net profit margin",
        "definition": "net income divided by revenue, expressed as a percentage."
      },
      {
        "term": "Net income",
        "definition": "the final profit figure after all expenses, interest, and taxes."
      },
      {
        "term": "Cash basis (extra reading, not covered in this video)",
        "definition": "recording revenue and expenses only when cash changes hands."
      },
      {
        "term": "Unearned revenue (extra reading, not covered in this video)",
        "definition": "cash received for work not yet performed; a liability."
      }
    ],
    "anchorExample": "A small studio has a busy December. It completes $12,000 of client work. Clients pay $7,000 in December and owe the remaining $5,000, due in January. December revenue under accrual = $12,000, because the work was delivered in December. The $5,000 owed sits on the balance sheet as accounts receivable. December expenses: rent $2,000, wages $5,000, software $1,000, totaling $8,000 of resources consumed. The studio paid out $6,500 in cash and still owes $1,500 of the wages, and $6,500 + $1,500 = $8,000, so the cash view and the accrual view describe the same consumption. Net Income = $12,000 − $8,000 = $4,000. Cash view of the same month: $7,000 came in and $6,500 went out, a cash gain of $500. The bridge between the two results: accounts receivable $5,000 minus wages still owed $1,500 = $3,500, and $500 + $3,500 = $4,000. The whole gap between the two honest numbers is the two timing items. Net profit margin for December (the notes' own computation from the example above): $4,000 ÷ $12,000 = 33.3 percent. Second practice example (separate from the studio example used in the video; it works the full staircase, including the cost of goods sold, interest, and tax lines the video's month does not have): A design firm reports for the year: Revenue $180,000; Cost of Goods Sold $105,000; Operating Expenses $48,000; Interest Expense $3,000; tax rate 20 percent. Gross Profit = $180,000 − $105,000 = $75,000. Operating Income = $75,000 − $48,000 = $27,000. Income before tax = $27,000 − $3,000 = $24,000. Tax = 20 percent of $24,000 = $4,800. Net Income = $24,000 − $4,800 = $19,200. Accrual check: the firm finished a $6,000 project on December 28 and billed the client on January 5. Under accrual accounting the $6,000 is December revenue with a $6,000 receivable. Under cash basis it would vanish from December entirely, which is why accrual is the standard.",
    "walkAway": [
      "Read the income statement in layers: gross profit, operating income, then net income.",
      "Accrual accounting matches revenue and expenses to the period they belong to, not to the cash.",
      "Work done but unbilled is still revenue; the receivable is where the earned but unpaid part lives."
    ]
  },
  {
    "video": 5,
    "title": "The Balance Sheet",
    "youtubeId": null,
    "coreConcepts": [
      "The balance sheet reports financial position at one instant: what the business owns, what it owes, and the owners' residual claim.",
      "It must always satisfy Assets = Liabilities + Equity. That is where the name comes from.",
      "Current means expected to convert to cash, be used, or come due within one year. The current versus long term split is the most useful cut on the page.",
      "Assets are listed roughly in order of liquidity. Liabilities are listed roughly in order of due date.",
      "The funding mix on the claims side carries its own message: a business funded mostly by equity has owners who absorb the shocks, while a business funded mostly by liabilities has promised most of its future to lenders on a schedule it does not control. The proportion decides how much bad luck the business can survive.",
      "The balance sheet records most things at historical cost, what was paid, not what they are worth today. A balance sheet is not a price tag for the business.",
      "A famous brand built over many years may not appear on the sheet at all, because the company never bought it. Built, not bought: the camera only records what was purchased.",
      "Retained earnings is the bridge between the two statements: each period's net income flows in and grows it, dividends paid to owners drain it back down, and a loss shrinks it.",
      "The current ratio (current assets divided by current liabilities) is a first pass liquidity check."
    ],
    "keyTerms": [
      {
        "term": "Current asset",
        "definition": "an asset expected to become cash or be used within one year."
      },
      {
        "term": "Current liability",
        "definition": "an obligation due within one year."
      },
      {
        "term": "Retained earnings",
        "definition": "accumulated profits kept in the business, not paid out as dividends."
      },
      {
        "term": "Book value (extra reading, not covered in this video)",
        "definition": "the recorded carrying amount of an asset after adjustments such as depreciation."
      },
      {
        "term": "Liquidity",
        "definition": "how quickly an asset can be converted to cash without a big loss."
      },
      {
        "term": "Working capital",
        "definition": "current assets minus current liabilities."
      }
    ],
    "anchorExample": "A bakery that does not exist, on December 31, made-up numbers. Assets: Cash $8,000; Receivables $4,000; Inventory $6,000; Equipment $30,000. Total assets = $8,000 + $4,000 + $6,000 + $30,000 = $48,000. Liabilities: Supplier bills $5,000; a loan payment slice of $4,000 due this year; a long term loan of $15,000. Total liabilities = $5,000 + $4,000 + $15,000 = $24,000. Equity is the difference: $48,000 − $24,000 = $24,000. Check: $24,000 + $24,000 = $48,000. The sheet balances. Now read it like an analyst. Current assets are $8,000 + $4,000 + $6,000 = $18,000. Current liabilities are $5,000 + $4,000 = $9,000. Working capital = $18,000 − $9,000 = $9,000. Current ratio = $18,000 ÷ $9,000 = exactly 2 to 1: for every dollar this bakery must pay soon, it holds two dollars of resources arriving soon. Second practice example (separate from the bakery example used in the video; a larger company at a larger scale. Its equipment line is shown net of accumulated depreciation, a presentation the video does not use; that netting is extra reading beyond the video): Assemble a balance sheet. Assets: Cash $20,000; Accounts Receivable $35,000; Inventory $45,000; Equipment $120,000 less Accumulated Depreciation $30,000, so equipment net $90,000. Total assets = $20,000 + $35,000 + $45,000 + $90,000 = $190,000. Liabilities: Accounts Payable $25,000; Notes Payable (long term) $60,000. Total liabilities = $85,000. Equity: Common Stock $70,000; Retained Earnings $35,000. Total equity = $105,000. Check: $85,000 + $105,000 = $190,000. The sheet balances. Current ratio: current assets are $20,000 + $35,000 + $45,000 = $100,000. Current liabilities are $25,000 (the note is long term). Ratio = $100,000 ÷ $25,000 = 4.0. Working capital = $100,000 − $25,000 = $75,000.",
    "walkAway": [
      "Income statement covers a period; the balance sheet is a snapshot of one day.",
      "Always run the check: total assets must equal liabilities plus equity.",
      "The current versus long term split tells you more than the totals do.",
      "Working capital shows whether the near future is covered: near term resources measured against near term bills."
    ]
  },
  {
    "video": 6,
    "title": "The Cash Flow Statement",
    "youtubeId": null,
    "coreConcepts": [
      "The statement of cash flows explains the change in cash across the same period as the income statement.",
      "Three sections: operating (day to day business), investing (buying and selling long term assets), financing (borrowing, repaying, owner money, dividends).",
      "The indirect method starts from net income and adjusts it back to cash.",
      "Add back noncash expenses such as depreciation.",
      "Growth in receivables subtracts cash: revenue was counted, cash was not collected. Growth in payables adds cash: expenses were counted, cash was not yet paid.",
      "Two ways to build the operating section: the direct method lists the raw cash (collected from customers, paid to suppliers and employees); the indirect method starts from net income and adjusts it. Both arrive at the same operating total. Real filings usually use the indirect method and add a supplemental note listing the cash actually paid for interest and taxes.",
      "The three sections read like a life story: a young company often shows negative operating cash flow, heavy investing outflows, and strong financing inflows; a mature company flips the pattern, with operations pouring cash in and financing running negative as it repays lenders and pays dividends. The danger sign is a company that claims maturity while its sections still look like a startup's, surviving on fresh borrowing.",
      "The fraud alarm: healthy growing companies usually show operating cash flow at or above net income over time. When profit climbs year after year while operating cash flow falls, the earnings are living on paper, in receivables and estimates. That widening gap is one of the oldest fraud alarms in accounting.",
      "The tie out test: the statement's net change in cash must exactly equal the difference between the cash on this year's balance sheet and last year's. Two documents, prepared from the same records, forced to agree to the dollar. It is a ten second test you can run on any filing.",
      "A profitable business can still run out of cash.",
      "Extra reading (not covered in this video): fast growth is often named as the classic cause of a profitable business running out of cash. The video makes the profit versus cash point without naming a cause."
    ],
    "keyTerms": [
      {
        "term": "Operating activities",
        "definition": "cash flows from the core business, such as collections from customers and payments to suppliers and staff."
      },
      {
        "term": "Investing activities",
        "definition": "cash flows from buying or selling long term assets."
      },
      {
        "term": "Financing activities",
        "definition": "cash flows from lenders and owners, including loans, stock issuance, repayments, and dividends."
      },
      {
        "term": "Indirect method",
        "definition": "building operating cash flow by adjusting net income for noncash items and working capital changes."
      },
      {
        "term": "Free cash flow",
        "definition": "operating cash flow minus the spending needed to maintain equipment. It estimates the cash a business truly generates after staying in business. (Extra reading: a broader definition subtracts all capital expenditures, not only maintenance spending; the two scopes can give different answers on the same company.)"
      },
      {
        "term": "Working capital changes",
        "definition": "shifts in receivables and payables that move cash without moving profit. (Extra reading: inventory shifts move cash the same way, but the video names only receivables and payables.)"
      }
    ],
    "anchorExample": "A small manufacturer reports net income of $40,000. Depreciation for the year was $10,000. During the year, accounts receivable increased by $12,000 and accounts payable increased by $5,000. Start: $40,000. Add back depreciation (noncash): + $10,000 → $50,000. Subtract the receivable increase (revenue counted, cash not yet received): − $12,000 → $38,000. Add the payable increase (expenses counted, cash still in hand): + $5,000 → $43,000. Cash flow from operations is $43,000. Profit said $40,000; the business actually generated $43,000. The other two sections complete the statement: Investing: the company bought new equipment for $25,000 in cash → − $25,000. Financing: it borrowed $15,000 from the bank and paid the owners an $8,000 dividend → + $7,000. Net change in cash: $43,000 − $25,000 + $7,000 = + $25,000. The company began the year with $10,000 in the bank and ends with $35,000, and that change ties exactly to the change in the balance sheet cash line. Second practice example (separate from the manufacturer example used in the video; it works the operating section only): A retailer reports net income of $50,000. During the year: depreciation was $12,000; accounts receivable increased by $8,000; accounts payable decreased by $3,000. Start: $50,000. Add back depreciation (noncash): + $12,000 → $62,000. Subtract the receivable increase (sales counted, cash not collected): − $8,000 → $54,000. Subtract the payable decrease (bills paid down faster than new expenses): − $3,000 → $51,000. Cash flow from operations is $51,000, slightly above profit here, but note how close the two adjustments came to dragging it below. If receivables had grown by $30,000 instead of $8,000, operating cash flow would have been $29,000 on the same $50,000 profit. Watch the payables line across the two examples: in the video's example payables grew, so the line is added; here payables shrank, so the line is subtracted. The direction of the change sets the sign, not the account.",
    "walkAway": [
      "Profit is an opinion built on accrual rules; cash is a fact. This statement reconciles the two.",
      "Depreciation is always added back in the indirect method. It never used cash this period.",
      "Rising receivables consume cash; rising payables release it. (Extra reading: rising inventory consumes cash the same way receivables do, but the video names only receivables and payables.)",
      "The statement's net change in cash must tie exactly to the change in the balance sheet cash line. Run that ten second tie out test on any filing."
    ]
  },
  {
    "video": 7,
    "title": "Reading a Real 10-K",
    "youtubeId": null,
    "coreConcepts": [
      "Form 10-K is the audited annual report every US public company files with the SEC. It is free on EDGAR, the SEC's filing database.",
      "The 10-K has four parts. Part One describes the business and its risks. Part Two holds the financial statements. Parts Three and Four cover leadership, pay, and exhibits. You will live mostly in Part Two.",
      "Layout that matters: Item 7 is MD&A (Management's Discussion and Analysis), management's own explanation of the results. Item 8 holds the financial statements and notes. Item 1 is the business description, Item 1A is risk factors.",
      "Four statements appear in Item 8, in this order: the income statement, the balance sheet, the cash flow statement, and the statement of changes in equity. Each shows comparative columns, usually three years of income and cash flow and two years of balance sheets, so trends are built into the document.",
      "Before the statements sits the auditor's report, an independent firm's signed opinion on whether the statements are fairly presented. A clean opinion is the normal, good outcome.",
      "The notes to the financial statements are part of the statements, not an appendix to skip. The first note, significant accounting policies, tells you the rules the company chose: how it recognizes revenue, how it values inventory, how it spreads costs. (Extra reading: the policies note is also where a filing spells out specifics such as the lives it uses for depreciation; the video describes this only as how it spreads costs.)",
      "MD&A explains; the statements prove. Read them as a pair, on purpose: the statements give you the numbers, the MD&A gives you management's story about the numbers, and your job is to check whether the story and the numbers agree.",
      "The practical EDGAR route: search the company by name or stock ticker on EDGAR, open its filing index, filter the form type to 10-K, then use the financial report viewer or the table of contents to jump straight to Item 8. Pull up the income statement and the cash flow statement side by side, and keep the notes one click away. The whole setup takes about five minutes and costs nothing."
    ],
    "keyTerms": [
      {
        "term": "Form 10-K",
        "definition": "the annual audited report US public companies file with the SEC."
      },
      {
        "term": "EDGAR",
        "definition": "the SEC's public database of company filings."
      },
      {
        "term": "MD&A",
        "definition": "management's narrative discussion of results, liquidity, and outlook, in Item 7."
      },
      {
        "term": "Notes to the financial statements",
        "definition": "disclosures that explain policies, details, and commitments behind the statement numbers."
      },
      {
        "term": "Statement of changes in equity",
        "definition": "the fourth statement in Item 8, alongside the income statement, balance sheet, and cash flow statement."
      },
      {
        "term": "Unqualified opinion",
        "definition": "an auditor's conclusion that the statements are fairly presented in all material respects. (Extra reading, not covered in this video.)"
      },
      {
        "term": "Consolidated statements",
        "definition": "statements combining a parent company and its subsidiaries into one set of numbers. (Extra reading, not covered in this video.)"
      }
    ],
    "anchorExample": "Riverbend Outdoors is a made-up company with invented figures, the same example the video reads. You open its 10-K and start at the income statement in Item 8. Revenue across the three columns reads $410 million, $455 million, then $470 million. Growth, first step: ($455M − $410M) ÷ $410M = $45M ÷ $410M = about 11 percent. Growth, second step: ($470M − $455M) ÷ $455M = $15M ÷ $455M = about 3 percent. Growth is slowing. Net income for the latest year is $21 million. Now flip to the cash flow statement and find operating cash flow for the same year: $9 million. Profit of $21 million against operating cash of $9 million: that gap is your research assignment. Hunt the gap in four rooms. One: the balance sheet, where receivables jumped, so customers are paying more slowly, or sales were pushed late in the year. Two: the notes, which explain a change in how Riverbend books returns. Three: Item 7, the MD&A: check whether management mentions any of this, or only celebrates the revenue line. Four: Item 1A, the risk factors in Part One, where the company must list what could hurt it. Second practice example (separate from the Riverbend example used in the video; it works a two-year growth computation on different figures): A company's income statement shows revenue of $2,000 million last year and $2,300 million this year. Growth = ($2,300M − $2,000M) ÷ $2,000M = $300M ÷ $2,000M = 15 percent. Now check the cash flow statement before celebrating: if operating cash flow fell while revenue rose 15 percent, the notes and MD&A need to explain where the cash went, usually receivables or inventory. The statements cross check each other; that is the skill this video teaches.",
    "walkAway": [
      "Item 8 has the statements and notes, Item 7 has management's story, Item 1A has the risks.",
      "Read in this order: the auditor's report first (that is the video's habit; a warning there reframes everything after it), then the accounting policies note, which tells you which rules produced every number after it, then the statements.",
      "Compare the statements against each other. Revenue up and operating cash down is a question, not a conclusion.",
      "Never read one year alone. A single year is a claim; three years of columns is evidence."
    ]
  },
  {
    "video": 8,
    "title": "Internal Controls and Fraud Basics",
    "youtubeId": null,
    "coreConcepts": [
      "An internal control is any rule, check, or habit a company builds so that errors get caught and theft gets hard.",
      "Controls come in two flavors. Preventive controls stop the problem before it happens: approval required before payment, a system that refuses a duplicate invoice. Detective controls find the problem after: reconciliations that compare the books to the bank, surprise counts of inventory. A serious company layers both, because prevention fails silently, and detection is what tells you it failed.",
      "The everyday toolkit has four more staples. Authorization limits mean payments above a set amount need a second signature, so size itself triggers review. Physical controls are literal locks: inventory cages, blank checks in a safe. Access controls live in the software: each person can open only the screens their job needs, and the system remembers who touched what. And reconciliations, the workhorse, force two independent records of the same thing to agree on a schedule, the books against the bank, the count against the shelf.",
      "Segregation of duties is the single most powerful control: split every money process so no one person controls all of it. The person who approves a purchase should not be the person who receives the goods, and neither of them should be the person who pays the bill or records it in the books. One person alone can steal and erase the evidence. Two people must collude, and collusion is rarer, riskier, and far easier to catch.",
      "Fraud follows a pattern investigators call the fraud triangle: pressure, opportunity, and rationalization. Pressure is the motive: debts, targets, a lifestyle to maintain. Opportunity is the open door: weak controls, unchecked access, a manager who can override everything. Rationalization is the story the person tells themselves: I am underpaid, I will pay it back, everyone does it. Companies cannot do much about an employee's pressure or self talk. Opportunity is the leg of the triangle they fully control, which is why controls are the whole strategy.",
      "Reconciliations compare two independent records, such as the bank statement against the cash account, and force differences into the open.",
      "Red flags: a finance employee who never takes vacation, because their scheme needs daily maintenance; lifestyle spending that visibly outruns a salary; missing or recreated documents; journal entries posted at odd hours, at period end, or by senior managers who normally post none; and a boss who treats questions about numbers as disloyalty. Controls can be designed around almost anything except a leader who punishes people for using them.",
      "Extra reading (not covered in this video): a wider watchlist also names frequent \"adjustments,\" reluctance to share records, and pressure to hit numbers at period end. The video's flag wall carries the five flags above.",
      "Extra reading (not covered in this video): the famous failures behind this lesson. Enron hid debt in off balance sheet entities while its auditor, Arthur Andersen, failed to stop it; both collapsed in 2001. WorldCom capitalized ordinary operating expenses, inflating assets and profit by billions, exposed in 2002. Both cases drove the Sarbanes Oxley Act, which made executives personally certify the statements and required public companies to report on their internal controls. The video gestures at these collapses without naming any of them."
    ],
    "keyTerms": [
      {
        "term": "Internal control",
        "definition": "any rule, check, or habit a company builds so that errors get caught and theft gets hard."
      },
      {
        "term": "Preventive control",
        "definition": "a control that stops a problem before it happens, such as approval required before payment."
      },
      {
        "term": "Detective control",
        "definition": "a control that finds a problem after it happens, such as a reconciliation or a surprise count."
      },
      {
        "term": "Authorization limits",
        "definition": "a rule that payments above a set amount need a second signature, so size itself triggers review."
      },
      {
        "term": "Access controls",
        "definition": "software limits that let each person open only the screens their job needs, while the system remembers who touched what."
      },
      {
        "term": "Segregation of duties",
        "definition": "splitting a money process among different people, so no one person approves a purchase, receives the goods, and pays the bill or records it."
      },
      {
        "term": "Fraud triangle",
        "definition": "the three conditions behind most fraud: pressure, opportunity, and rationalization. Opportunity is the leg a company fully controls."
      },
      {
        "term": "Reconciliation",
        "definition": "comparing two records of the same thing and explaining every difference."
      },
      {
        "term": "Bank reconciliation (extra reading, not covered in this video)",
        "definition": "matching the bank statement to the cash account using deposits in transit, outstanding checks, and bank charges. The video teaches reconciliations as a concept and never names this one."
      },
      {
        "term": "Red flag",
        "definition": "a circumstance that does not prove fraud but demands a closer look."
      },
      {
        "term": "Sarbanes Oxley Act (SOX) (extra reading, not covered in this video)",
        "definition": "the 2002 US law, passed after Enron and WorldCom, requiring executive certification of financial statements and reporting on internal control effectiveness."
      }
    ],
    "anchorExample": "Teaching example, made-up numbers. A small parts warehouse keeps failing its counts. The records say 1,000 units of a component should be on the shelf. The physical count finds 950. Fifty units, at a cost of 40 dollars each, is 2,000 dollars missing in one quarter. Records: 1,000 units. Physical count: 950 units. Missing: 50 units. Missing value: 50 x $40 = $2,000. The design flaw: the same employee receives shipments, records them in the system, and performs the monthly count, alone, and has been quietly writing off units as damaged. Three duties, one person, zero chance of detection. The fix: receiving goes to the warehouse lead, recording goes to the office clerk, and the monthly count rotates between two people who compare results before anyone adjusts the records. Write offs above a small limit need the owner's signature. The result: one quarter later the count matches the records to within two units, normal handling damage. Nothing about the people changed. The opportunity closed, and the behavior closed with it. Second practice example (separate from the warehouse example used in the video; it works a bank reconciliation computation, which the video teaches only as a concept): Prepare a bank reconciliation. The bank statement shows $11,900. The company's cash account shows $12,400. Investigation finds: a deposit of $2,300 recorded by the company has not reached the bank (deposit in transit); checks totaling $1,850 written by the company have not cleared (outstanding checks); the bank charged a $50 service fee the company has not recorded. Bank side: $11,900 + $2,300 − $1,850 = $12,350. Book side: $12,400 − $50 = $12,350. Both sides agree at $12,350, the true cash balance. The company records one entry for the $50 fee. Nothing else needs an entry: the deposit and the checks are already in the books and are simply timing differences on the bank's side.",
    "walkAway": [
      "Segregation of duties is the control that prevents the most fraud for the least cost.",
      "A reconciliation is only finished when both sides meet at one number and every difference has a name.",
      "Companies win against fraud by removing opportunity, the one leg of the fraud triangle they fully control.",
      "Red flags are prompts to verify, not proof."
    ]
  },
  {
    "video": 9,
    "title": "Audit and Tax Foundations",
    "youtubeId": null,
    "coreConcepts": [
      "An audit is an independent examination that ends in an opinion on whether the statements are fairly presented in all material respects.",
      "Material is the threshold the whole audit runs on: an error matters if it is big enough to change a reader's decision. A misstatement of $200 in a billion dollar company is immaterial. The same $200 in a corner store's books could be the whole story. Audits are built on sampling, testing, and evidence, not on checking every transaction.",
      "The opinion comes in four grades. An unqualified opinion, often called a clean opinion, means the statements passed. A qualified opinion means they mostly passed with a specific, named exception. An adverse opinion means the auditor believes the statements are misleading as a whole. A disclaimer means the auditor could not gather enough evidence to judge at all. One more line matters: a going concern warning, where the auditor doubts the company can survive the next year. When that line appears, it is the headline.",
      "Audits provide reasonable assurance, not absolute assurance. Auditors test samples and rely on evidence.",
      "Three assurance levels: an audit gives the highest (reasonable assurance, an opinion). A review gives limited assurance, mostly from inquiry and analysis, and states that the accountant is not aware of material problems. A compilation gives no assurance: the accountant assembles statements from management's numbers without verifying them.",
      "Internal auditors and external auditors are different jobs. Internal auditors are employees who test the company's own controls all year, from the inside, and report to its board. External auditors are the independent outsiders who sign the opinion. The externals often read the internal team's work, but the opinion, and the legal responsibility for it, is theirs alone. When a statement says audited, it means the external kind.",
      "Extra reading (not covered in this video): independence stated as rules. An auditor cannot audit work they did themselves, and cannot hold a financial stake in the client. The video calls its auditors independent throughout but never states either prohibition. Quiz 3 Q10 tests this rule in its self review form, so it stays findable here.",
      "Extra reading (not covered in this video): the limit behind reasonable assurance. Auditors can be deceived by determined, colluding fraud; sampling and evidence cannot guarantee catching a coordinated deception. The video makes the sampling point without naming this limit.",
      "Business tax shape depends on legal form. A sole proprietor or a typical partnership passes income straight through to the owners' personal returns; the business itself pays no income tax. A corporation pays its own tax on its profit, and then shareholders can be taxed again when that profit reaches them as dividends: the double taxation issue.",
      "Extra reading (not covered in this video): two more pass through forms and the distribution rule. LLCs and S corporations are also generally pass through: profit flows to the owners' personal returns and is taxed once, whether or not the cash was distributed. The video names only sole proprietors and partnerships and never states the taxed whether distributed point. Final F29 tests both specifics, so they stay findable here.",
      "Book income and taxable income are different numbers. Tax law has its own rules for timing and deductions, so the tax return never simply copies the income statement.",
      "Beyond income tax, businesses also handle sales tax, which they collect from customers as an agent of the state, and payroll taxes on wages, where the employer both contributes and withholds."
    ],
    "keyTerms": [
      {
        "term": "Audit",
        "definition": "an independent examination of financial statements resulting in an opinion on their fairness."
      },
      {
        "term": "Reasonable assurance",
        "definition": "a high, but not absolute, level of confidence that statements are free of material misstatement."
      },
      {
        "term": "Review",
        "definition": "an engagement giving limited assurance, based mainly on inquiry and analytical procedures."
      },
      {
        "term": "Compilation",
        "definition": "assembling financial statements from management data with no assurance given."
      },
      {
        "term": "Material",
        "definition": "large enough that an error could change a reader's decision."
      },
      {
        "term": "Unqualified opinion",
        "definition": "the clean opinion: the statements passed."
      },
      {
        "term": "Qualified opinion",
        "definition": "the statements mostly passed, with a specific, named exception."
      },
      {
        "term": "Adverse opinion",
        "definition": "the auditor believes the statements are misleading as a whole."
      },
      {
        "term": "Disclaimer of opinion",
        "definition": "the auditor could not gather enough evidence to judge at all."
      },
      {
        "term": "Going concern warning",
        "definition": "an auditor's stated doubt that the company can survive the next year. When it appears, it is the headline."
      },
      {
        "term": "Internal auditor",
        "definition": "an employee who tests the company's own controls all year and reports to its board."
      },
      {
        "term": "External auditor",
        "definition": "the independent outside firm that examines the statements and signs the opinion."
      },
      {
        "term": "Pass through entity",
        "definition": "a business whose profit is taxed on the owners' personal returns instead of at the business level."
      },
      {
        "term": "Double taxation",
        "definition": "corporate profit taxed at the company level and again when paid to shareholders as dividends."
      },
      {
        "term": "LLC and S corporation (extra reading, not covered in this video)",
        "definition": "two more pass through forms, alongside the sole proprietorships and partnerships the video names."
      }
    ],
    "anchorExample": "Teaching example, made-up numbers and an invented rate, matching the video. A small company has $500,000 of revenue and $420,000 of deductible expenses. Taxable income: $500,000 − $420,000 = $80,000. Tax at the invented flat rate of 20 percent: $80,000 x 20 percent = $16,000. Left after tax: $80,000 − $16,000 = $64,000. Notice what the tax was charged on: not the $500,000 that came in the door, only the $80,000 that remained. Real systems use brackets, credits, and state rules on top, but every real calculation is this skeleton with more clothing: find the taxable base, apply the rules, get the liability. Second practice example (separate from the tax skeleton used in the video; it runs the same $100,000 of profit through two business structures and compares the totals): Two businesses each earn $100,000 of profit before any owner level tax. C corporation: at a flat 21 percent federal corporate rate, the company pays $21,000, leaving $79,000. If all of it is paid out as qualified dividends taxed at 15 percent, shareholders pay 15 percent of $79,000 = $11,850. Total tax = $21,000 + $11,850 = $32,850, and the owners keep $67,150. Pass through (for example an S corporation or LLC taxed as a partnership): no business level federal income tax. The $100,000 lands on the owners' returns. At an assumed personal rate of 24 percent, tax = $24,000, once. Caveat on the rates: the 21 percent corporate rate and the 15 percent qualified dividend rate in this example are the current United States federal rates as of 2026. They are real figures, not invented ones, and they will age if the law changes, so check them before relying on them. The video's 20 percent rate is invented on purpose, so it cannot age. Real outcomes also depend on the owners' full tax picture, state taxes, and payroll rules. The structural point survives every version: C corporation profit can be taxed twice, pass through profit is taxed once.",
    "walkAway": [
      "Audit, review, compilation: reasonable assurance, limited assurance, no assurance. Know which one you are holding.",
      "An audit opinion is not a guarantee and not a fraud verdict. It is a professional conclusion from tested evidence.",
      "The opinion comes in four grades: unqualified, qualified, adverse, disclaimer. A going concern warning is the headline when it appears.",
      "Legal form drives tax shape: C corporations risk double taxation; pass through profit is taxed once, to the owners, even if the cash stayed in the business."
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
        "prompt": "Which statement of the accounting equation is correct?",
        "options": [
          "Assets = Equity − Liabilities",
          "Assets = Liabilities + Equity",
          "Liabilities = Assets + Equity",
          "Equity = Assets + Liabilities"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "A business has total assets of $120,000 and total equity of $45,000. What are its total liabilities?",
        "options": [
          "$165,000",
          "$45,000",
          "$75,000",
          "$120,000"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Scenario",
        "video": 1,
        "prompt": "An owner takes $10,000 from a personal savings account and deposits it into the new business's bank account as an investment. What happens to the business's accounting equation?",
        "options": [
          "Assets increase $10,000 and liabilities increase $10,000",
          "Assets increase $10,000 and revenue increases $10,000",
          "Assets increase $10,000 and equity increases $10,000",
          "Nothing, because the money came from the owner personally"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "Which sequence shows the accounting cycle in the right order?",
        "options": [
          "Post to the ledger, journalize, then prepare a trial balance",
          "Prepare financial statements, journalize, then post",
          "Journalize, post to the ledger, then prepare a trial balance",
          "Prepare a trial balance, journalize, then post"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A trial balance shows these debit balances: Cash $8,000, Accounts Receivable $3,500, Supplies $900, Equipment $12,000, Rent Expense $1,600. Credits are Accounts Payable $2,400, Common Stock $15,000, and Service Revenue. For the trial balance to balance, what must Service Revenue be?",
        "options": [
          "$8,600",
          "$11,000",
          "$26,000",
          "$7,400"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Scenario",
        "video": 2,
        "prompt": "A clerk records a sale correctly in the journal but forgets to post the credit to Service Revenue in the ledger. Which statement is true?",
        "options": [
          "The trial balance will still balance, so no harm is done",
          "The trial balance will be out of balance by the amount of the sale",
          "The ledger balance for Service Revenue is wrong, and the trial balance will be out of balance",
          "Only the cash account is affected"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Which account increases with a credit entry?",
        "options": [
          "Cash",
          "Rent Expense",
          "Equipment",
          "Accounts Payable"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A shop buys equipment for $5,000 on account. What is the correct journal entry?",
        "options": [
          "Debit Accounts Payable $5,000, Credit Equipment $5,000",
          "Debit Equipment $5,000, Credit Accounts Payable $5,000",
          "Debit Equipment Expense $5,000, Credit Cash $5,000",
          "Debit Cash $5,000, Credit Equipment $5,000"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Scenario",
        "video": 3,
        "prompt": "On December 1 a company pays $3,600 cash for the next six months of rent. What is the correct entry on December 1?",
        "options": [
          "Debit Rent Expense $3,600, Credit Cash $3,600",
          "Debit Cash $3,600, Credit Rent Revenue $3,600",
          "Debit Prepaid Rent $3,600, Credit Cash $3,600",
          "Debit Rent Payable $3,600, Credit Cash $3,600"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Scenario",
        "video": 3,
        "prompt": "A company records one month of depreciation of $400 on its delivery van. Which statement about this entry is correct?",
        "options": [
          "Net income falls by $400 and cash falls by $400",
          "Net income falls by $400 and cash does not change",
          "Net income is unchanged because no cash moved",
          "The Van account is credited directly for $400"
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
        "prompt": "Under accrual basis accounting, revenue is recorded when:",
        "options": [
          "The customer's cash is received",
          "The invoice is printed",
          "It is earned, by delivering the goods or performing the service",
          "The bank deposit clears"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "A firm reports Revenue of $180,000, Cost of Goods Sold of $105,000, Operating Expenses of $48,000, and Interest Expense of $3,000. The tax rate is 20 percent. What is net income?",
        "options": [
          "$27,000",
          "$19,200",
          "$24,000",
          "$75,000"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Scenario",
        "video": 4,
        "prompt": "A consulting firm completes a project on December 20 and sends the invoice on January 4. The client pays on January 20. Under accrual accounting, in which month is the revenue recorded?",
        "options": [
          "January, when the invoice is sent",
          "January, when the cash arrives",
          "December, when the work was performed",
          "Split evenly between December and January"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Scenario",
        "video": 4,
        "prompt": "A gym collects $1,200 in November for annual memberships that run from December through the following November. How should the $1,200 be recorded in November?",
        "options": [
          "As revenue, because the cash is in hand",
          "As unearned revenue, a liability",
          "As an expense, because the gym now owes services",
          "It is not recorded until December"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "The balance sheet differs from the income statement because the balance sheet:",
        "options": [
          "Covers a full year while the income statement covers one day",
          "Reports financial position at one point in time, while the income statement reports performance over a period",
          "Contains only assets, while the income statement contains everything else",
          "Is prepared only for tax purposes"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Data",
        "video": 5,
        "prompt": "A company has current assets of $64,000 and current liabilities of $16,000. What is its current ratio?",
        "options": [
          "0.25",
          "4.0",
          "$48,000",
          "2.5"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Scenario",
        "video": 5,
        "prompt": "A company borrows $50,000 from a bank on a five year note. Immediately after the loan, what has happened to the accounting equation?",
        "options": [
          "Assets rise $50,000 and equity rises $50,000",
          "Assets rise $50,000 and liabilities rise $50,000; equity is unchanged",
          "Liabilities rise $50,000 and equity falls $50,000",
          "Only liabilities change; assets are unaffected"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "On the statement of cash flows, paying cash to buy a delivery truck is classified as:",
        "options": [
          "An operating activity",
          "A financing activity",
          "An investing activity",
          "It does not appear on the statement"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Data",
        "video": 6,
        "prompt": "Using the indirect method: net income is $50,000, depreciation is $12,000, accounts receivable increased by $8,000, and accounts payable decreased by $3,000. What is cash flow from operations?",
        "options": [
          "$67,000",
          "$51,000",
          "$57,000",
          "$45,000"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Scenario",
        "video": 6,
        "prompt": "A fast growing company reports record profits, yet its bank balance keeps shrinking. Which explanation fits best with how cash flow works?",
        "options": [
          "Profits are fake whenever cash falls",
          "Customers are paying slowly and inventory is building, so profit is tied up in receivables and stock instead of cash",
          "Depreciation must have been recorded incorrectly",
          "The company should switch to the cash basis to fix the problem"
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
        "prompt": "In a Form 10-K, the audited financial statements and the notes to the financial statements are found in:",
        "options": [
          "Item 1, Business",
          "Item 7, MD&A",
          "Item 8, Financial Statements and Supplementary Data",
          "Item 1A, Risk Factors"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Scenario",
        "video": 7,
        "prompt": "You want to know whether a company counts revenue when it ships products or when customers accept delivery, because it changes how you read its growth. Where do you look first?",
        "options": [
          "The risk factors section",
          "The summary of significant accounting policies in the notes to the financial statements",
          "The auditor's biography in the proxy statement",
          "The press release attached to the earnings call"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Data",
        "video": 7,
        "prompt": "A company's consolidated statements show revenue of $2,000 million in the prior year and $2,300 million in the current year. What is the revenue growth rate?",
        "options": [
          "13 percent",
          "30 percent",
          "15 percent",
          "115 percent"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "Segregation of duties means that:",
        "options": [
          "Every employee has a written job description",
          "No single person authorizes a transaction, holds the related asset, and records it",
          "Managers approve their own expense reports to save time",
          "Two people must sign every check regardless of size"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Scenario",
        "video": 8,
        "prompt": "At a small retailer, one trusted employee opens the mail, records customer payments, prepares the bank deposit, and takes it to the bank. Sales look fine, but cash deposits seem low. What is the core problem?",
        "options": [
          "The employee is probably underpaid",
          "Custody of cash and recording of cash sit with the same person, so theft could be hidden in the records",
          "The store needs a second bank account",
          "Nothing is wrong; small businesses cannot afford controls"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Data",
        "video": 8,
        "prompt": "A bank statement shows a balance of $9,600. There is a deposit in transit of $1,200 and outstanding checks of $2,050. What is the adjusted bank balance?",
        "options": [
          "$12,850",
          "$8,750",
          "$6,350",
          "$10,800"
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "An audit provides:",
        "options": [
          "Absolute assurance that no fraud exists",
          "A guarantee that the company will remain profitable",
          "Reasonable assurance that the statements are free of material misstatement",
          "Assurance only about the tax return"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Scenario",
        "video": 9,
        "prompt": "A lender asks a small company for financial statements with more credibility than management's own word, but the company cannot justify a full audit. The engagement that provides limited assurance through inquiry and analytical procedures is:",
        "options": [
          "A compilation",
          "A review",
          "A forensic audit",
          "A tax audit"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "Which business form generally exposes its profit to double taxation at the federal level?",
        "options": [
          "Sole proprietorship",
          "Partnership",
          "S corporation",
          "C corporation"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Scenario",
        "video": 9,
        "prompt": "An accounting firm prepares a client's monthly bookkeeping and write up work, then is asked to audit that same client's annual statements. The main concern is:",
        "options": [
          "The firm will charge too much",
          "Independence: the firm would be auditing its own work",
          "The client is too small for an audit",
          "Bookkeeping firms are never allowed to grow"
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
        "prompt": "Equity is best defined as:",
        "options": [
          "The cash in the company's bank accounts",
          "The owners' residual claim: assets minus liabilities",
          "The total of all revenue earned since the business began",
          "Money the business owes its owners as a loan"
        ]
      },
      {
        "id": "final-q2",
        "type": "Data",
        "video": 1,
        "prompt": "A business reports assets of $240,000 and liabilities of $150,000. What is equity?",
        "options": [
          "$390,000",
          "$150,000",
          "$90,000",
          "$240,000"
        ]
      },
      {
        "id": "final-q3",
        "type": "Scenario",
        "video": 1,
        "prompt": "A bakery sells a wedding cake for $600 on credit. Before the customer pays, what has happened to the equation?",
        "options": [
          "Assets rise $600 (receivable) and equity rises $600 (revenue earned)",
          "Nothing happens until the cash arrives",
          "Liabilities rise $600 because the bakery now owes a cake",
          "Cash rises $600"
        ]
      },
      {
        "id": "final-q4",
        "type": "Scenario",
        "video": 1,
        "prompt": "Two companies each show $500,000 of assets. Company A has $100,000 of liabilities; Company B has $420,000. Which statement is correct?",
        "options": [
          "Company B has more equity because it uses more credit",
          "Company A has equity of $400,000 and Company B has equity of $80,000",
          "Both have the same equity because assets are equal",
          "Equity cannot be computed from these figures"
        ]
      },
      {
        "id": "final-q5",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "The journal is best described as:",
        "options": [
          "The listing of account balances used to prove debits equal credits",
          "The chronological record where transactions are first recorded",
          "The collection of all accounts organized by account name",
          "The report management reads at year end"
        ]
      },
      {
        "id": "final-q6",
        "type": "Data",
        "video": 2,
        "prompt": "An adjusted trial balance shows total debits of $84,300. Total credits must be:",
        "options": [
          "$0, because adjustments zero out the credits",
          "Half of $84,300",
          "$84,300",
          "It cannot be determined"
        ]
      },
      {
        "id": "final-q7",
        "type": "Scenario",
        "video": 2,
        "prompt": "A trial balance balances perfectly, yet the bookkeeper later discovers that a $700 utility bill was never recorded at all. How is this possible?",
        "options": [
          "It is not possible; a balanced trial balance catches every error",
          "The trial balance only proves debits equal credits; a completely omitted transaction leaves both sides equally short",
          "The trial balance was prepared by the bank, not the bookkeeper",
          "Utility bills are not accounting transactions"
        ]
      },
      {
        "id": "final-q8",
        "type": "Scenario",
        "video": 2,
        "prompt": "A payment of $950 to a supplier was posted as a debit to Accounts Payable of $950 and a credit to Cash of $590. What will the trial balance show?",
        "options": [
          "It balances, because both sides were touched",
          "Debits exceed credits by $360, so it will not balance",
          "Credits exceed debits by $360",
          "It balances because the error is in the same entry"
        ]
      },
      {
        "id": "final-q9",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Which group of accounts all carry debit normal balances?",
        "options": [
          "Cash, Accounts Payable, Wages Expense",
          "Equipment, Prepaid Insurance, Rent Expense",
          "Service Revenue, Inventory, Supplies",
          "Notes Payable, Common Stock, Cash"
        ]
      },
      {
        "id": "final-q10",
        "type": "Data",
        "video": 3,
        "prompt": "A company performs $2,800 of services on account. What is the correct journal entry?",
        "options": [
          "Debit Cash $2,800, Credit Service Revenue $2,800",
          "Debit Service Revenue $2,800, Credit Accounts Receivable $2,800",
          "Debit Accounts Receivable $2,800, Credit Service Revenue $2,800",
          "Debit Accounts Payable $2,800, Credit Cash $2,800"
        ]
      },
      {
        "id": "final-q11",
        "type": "Scenario",
        "video": 3,
        "prompt": "Equipment cost $24,000 and is depreciated at $500 per month. After 10 months, what does the balance sheet show for this equipment?",
        "options": [
          "Equipment $24,000, Accumulated Depreciation $5,000, net book value $19,000",
          "Equipment $19,000, with no accumulated depreciation shown",
          "Equipment $24,000, Accumulated Depreciation $500, net book value $23,500",
          "Equipment $5,000, representing the used portion"
        ]
      },
      {
        "id": "final-q12",
        "type": "Scenario",
        "video": 3,
        "prompt": "A bookkeeper records the purchase of inventory for cash by debiting Inventory and crediting Accounts Payable. What is wrong?",
        "options": [
          "Nothing; the entry is correct",
          "Inventory should never be debited",
          "The purchase was for cash, so the credit should be to Cash, not Accounts Payable; the books now show a debt that does not exist",
          "The amount should have been recorded as an expense"
        ]
      },
      {
        "id": "final-q13",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "Gross profit is calculated as:",
        "options": [
          "Revenue minus all expenses",
          "Revenue minus cost of goods sold",
          "Operating income plus taxes",
          "Total assets minus total liabilities"
        ]
      },
      {
        "id": "final-q14",
        "type": "Data",
        "video": 4,
        "prompt": "A store reports Revenue of $320,000, Cost of Goods Sold of $190,000, and Operating Expenses of $85,000. What is operating income?",
        "options": [
          "$45,000",
          "$130,000",
          "$235,000",
          "$320,000"
        ]
      },
      {
        "id": "final-q15",
        "type": "Scenario",
        "video": 4,
        "prompt": "A landlord receives $9,000 in December covering rent for December, January, and February. Under accrual accounting, how much is December rent revenue?",
        "options": [
          "$9,000",
          "$0, because rental periods are recorded when they end",
          "$3,000",
          "$6,000"
        ]
      },
      {
        "id": "final-q16",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "Which item appears on the balance sheet?",
        "options": [
          "Service Revenue for the year",
          "Rent Expense for the month",
          "Retained Earnings at the reporting date",
          "Cost of Goods Sold for the quarter"
        ]
      },
      {
        "id": "final-q17",
        "type": "Data",
        "video": 5,
        "prompt": "Current assets are $150,000, total assets are $410,000, current liabilities are $60,000, and total liabilities are $210,000. What is working capital?",
        "options": [
          "$200,000",
          "$90,000",
          "$350,000",
          "$60,000"
        ]
      },
      {
        "id": "final-q18",
        "type": "Scenario",
        "video": 5,
        "prompt": "A company's land is carried on the balance sheet at its $80,000 purchase price from ten years ago, though similar land now sells for $210,000. This mainly illustrates that:",
        "options": [
          "The balance sheet is fraudulent",
          "Balance sheet amounts are generally based on historical cost, not current market value",
          "Land must be depreciated each year",
          "The company should record the $130,000 gain immediately as revenue"
        ]
      },
      {
        "id": "final-q19",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "Which of the following is a financing activity?",
        "options": [
          "Collecting cash from customers",
          "Buying inventory for resale",
          "Paying dividends to shareholders",
          "Selling an old machine"
        ]
      },
      {
        "id": "final-q20",
        "type": "Data",
        "video": 6,
        "prompt": "Net income is $80,000. Depreciation is $15,000. Inventory increased by $9,000 and wages payable increased by $4,000. What is cash flow from operations under the indirect method?",
        "options": [
          "$90,000",
          "$108,000",
          "$82,000",
          "$72,000"
        ]
      },
      {
        "id": "final-q21",
        "type": "Scenario",
        "video": 6,
        "prompt": "A company reports net income of $60,000 and operating cash flow of $95,000, largely because it recorded $30,000 of depreciation. An investor asks how profit can be lower than operating cash. The best answer:",
        "options": [
          "It cannot; one of the figures must be wrong",
          "Depreciation reduced net income but used no cash this period, so it is added back when moving from profit to operating cash flow",
          "Depreciation is a cash expense paid to the government",
          "Operating cash flow includes loans from the bank"
        ]
      },
      {
        "id": "final-q22",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "MD&A in a Form 10-K is:",
        "options": [
          "The auditor's report on internal control",
          "Management's own discussion of results, liquidity, and outlook, in Item 7",
          "A marketing brochure filed with the SEC",
          "The notes to the financial statements"
        ]
      },
      {
        "id": "final-q23",
        "type": "Scenario",
        "video": 7,
        "prompt": "A company's revenue rose 20 percent, but its operating cash flow fell by half. Using the 10-K, what is the most productive next step?",
        "options": [
          "Assume the revenue is fabricated",
          "Compare receivables and inventory growth in the statements and read the notes and MD&A for the explanation",
          "Ignore cash flow; revenue is the only number that matters",
          "Sell the stock immediately"
        ]
      },
      {
        "id": "final-q24",
        "type": "Scenario",
        "video": 7,
        "prompt": "An auditor's report on a 10-K states the financial statements \"present fairly, in all material respects\" the company's financial position and results. This is:",
        "options": [
          "A qualified opinion, signaling serious problems",
          "An unqualified (clean) opinion, the normal good outcome",
          "A disclaimer of opinion",
          "A guarantee of future performance"
        ]
      },
      {
        "id": "final-q25",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "Which of these is an internal control?",
        "options": [
          "A company picnic policy",
          "Requiring a manager's approval for purchases above a set amount",
          "Choosing a logo for the new office",
          "Setting next year's sales targets"
        ]
      },
      {
        "id": "final-q26",
        "type": "Scenario",
        "video": 8,
        "prompt": "A payroll clerk who also reconciles the bank account creates a fake employee and pays \"wages\" into an account they control. Which missing control most directly enabled this?",
        "options": [
          "The company lacked a mission statement",
          "Segregation of duties: the same person could add payees and perform the reconciliation meant to catch it",
          "The company did not use direct deposit",
          "Payroll should be monthly instead of weekly"
        ]
      },
      {
        "id": "final-q27",
        "type": "Data",
        "video": 8,
        "prompt": "In a bank reconciliation, the book balance is $15,200. The bank charged a $75 service fee and collected a $600 note receivable on the company's behalf, neither yet recorded by the company. What is the adjusted book balance?",
        "options": [
          "$15,725",
          "$15,125",
          "$14,525",
          "$15,200"
        ]
      },
      {
        "id": "final-q28",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "The main difference between a review and an audit is that a review:",
        "options": [
          "Is performed only by the IRS",
          "Provides limited assurance, based mainly on inquiry and analytical procedures, rather than the reasonable assurance of an audit",
          "Examines more evidence than an audit",
          "Results in an opinion on the statements"
        ]
      },
      {
        "id": "final-q29",
        "type": "Scenario",
        "video": 9,
        "prompt": "An LLC earns $90,000 of profit but distributes only $20,000 of cash to its two owners during the year. Assuming it is taxed as a partnership, what are the owners taxed on?",
        "options": [
          "Only the $20,000 distributed",
          "Nothing, because LLCs never pay tax",
          "Their shares of the full $90,000 of profit, even though most of the cash stayed in the business",
          "The $90,000 plus the $20,000"
        ]
      },
      {
        "id": "final-q30",
        "type": "Scenario",
        "video": 9,
        "prompt": "A growing company finds its taxable income is much lower than its book income this year, mainly because tax rules allow faster depreciation than the method it uses in its financial statements. This difference is:",
        "options": [
          "Proof of tax fraud",
          "Normal: book income and taxable income follow different rule sets, especially on timing",
          "An error the auditor must eliminate",
          "Only possible for C corporations"
        ]
      }
    ]
  }
];
