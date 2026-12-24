/**
 * GENERATED from the approved cert content files in
 * goals/career-stack-launch/files/cert-marketing-l2/ (Dec 23, 2026).
 * Client-safe: questions carry NO correct answers. The answer key
 * lives in digital-marketing-and-analytics-key.ts (server-only).
 */

import type { Assessment, Lesson } from "../foundations-content";

export const LESSONS: Lesson[] = [
  {
    "video": 1,
    "title": "Paid Media Mechanics: How Auctions Actually Work",
    "youtubeId": null,
    "coreConcepts": [
      "Paid search and paid social placements are sold by auction, run in milliseconds every time a page or feed loads. You do not buy a slot; you win a comparison.",
      "In search auctions the comparison is ad rank: roughly, bid multiplied by a quality measure (expected click-through rate, ad relevance, landing page experience). The highest bid does not automatically win.",
      "The winner usually pays the minimum needed to beat the next advertiser's rank, not their own full bid. High quality therefore lowers the real price of a click.",
      "Quality is the platform protecting its users: an irrelevant ad with a huge bid makes the platform worse, so the auction taxes irrelevance.",
      "The same logic, with different ingredients, runs social auctions: bid, estimated action rate, and ad quality combine into a total value score."
    ],
    "keyTerms": [
      {
        "term": "Ad rank",
        "definition": "the auction score that decides position, roughly bid multiplied by quality."
      },
      {
        "term": "Quality score",
        "definition": "the platform's estimate of an ad's relevance and expected performance, used inside the auction."
      },
      {
        "term": "Actual CPC",
        "definition": "extra reading: the video teaches this in plain words, as what the winner pays, without naming the term. What the winner really pays per click, usually just above the amount needed to beat the next rank."
      },
      {
        "term": "Auction",
        "definition": "the automated comparison that awards each ad placement."
      },
      {
        "term": "Landing page experience",
        "definition": "how relevant and useful the page after the click is judged to be."
      }
    ],
    "anchorExample": "Advertiser A bids $2.00 with a quality score of 8. Ad rank: $2.00 x 8 = 16. Advertiser B bids $3.00 with a quality score of 5. Ad rank: $3.00 x 5 = 15. A wins the top position despite bidding a dollar less, because 16 beats 15. A pays just enough to beat B's rank: 15 divided by 8, plus a cent: $1.875 + $0.01, about $1.89 per click, less than A's own $2.00 bid. Lesson: relevance is a discount. Improving the ad and the landing page can cut the cost of the same position more than raising the bid raises it.",
    "walkAway": [
      "You win auctions with bid times quality, and you pay the runner-up's price, not yours.",
      "A quality problem shows up as a cost problem. Expensive clicks are often an irrelevance tax.",
      "Before raising a bid, ask whether the ad and page deserve a better score."
    ]
  },
  {
    "video": 2,
    "title": "Search Advertising in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "Search advertising is bought intent. The query is the targeting; everything else is refinement.",
      "Match types control how far a keyword can stretch: exact match stays close to the words, phrase match allows the same meaning with words added around it, broad match lets the platform roam. Wider match buys reach and imports junk in the same motion.",
      "The search terms report shows the actual queries that triggered your ads. It is the single most honest document in a search account: it shows what you really bought.",
      "Negative keywords are the steering wheel: terms you refuse to appear for. A mature account's negative list is long because it was built from evidence in the search terms report.",
      "Structure follows intent tiers. Branded queries, category queries, and problem queries have different values and should not share one budget and one message.",
      "Clicks are an intermediate good. The chain that matters is spend to clicks to conversions to cost per acquisition, and it breaks at its weakest link.",
      "When the chain's verdict is bad, diagnose before spending. If the search terms report shows the clicks came from the wrong intent, the break is upstream, in match types and negatives, and no landing page can rescue traffic that never wanted you. If the queries were right and the clicks still did not convert, the break is the page: it broke the promise the ad made, or asked for commitment before giving a reason. Same symptom, opposite repairs."
    ],
    "keyTerms": [
      {
        "term": "Match type",
        "definition": "the setting that controls how closely a user's query must resemble your keyword."
      },
      {
        "term": "Negative keyword",
        "definition": "a term that blocks your ad from showing on matching searches."
      },
      {
        "term": "Search terms report",
        "definition": "the record of actual queries that triggered your ads."
      },
      {
        "term": "Query intent tier",
        "definition": "a grouping of searches by how close the searcher is to buying."
      },
      {
        "term": "Cost per acquisition (CPA)",
        "definition": "spend divided by conversions attributed to the campaign."
      }
    ],
    "anchorExample": "A campaign spends $600 in a month at an average CPC of $1.50. Clicks: $600 divided by $1.50 = 400 clicks. The landing page converts 5 percent of clicks: 400 x 0.05 = 20 conversions. CPA: $600 divided by 20 = $30 per conversion. Lesson: every lever is visible in the chain. Halving CPC doubles the clicks the same budget buys; doubling the conversion rate halves the CPA without another dollar of media.",
    "walkAway": [
      "The query is the targeting. Match types decide how much you trust the platform to interpret it.",
      "Read the search terms report on a schedule. It shows what you bought, not what you meant to buy.",
      "Judge search campaigns at the end of the chain (CPA), never at the click."
    ]
  },
  {
    "video": 3,
    "title": "Paid Social and Programmatic Buying",
    "youtubeId": null,
    "coreConcepts": [
      "Paid social is usually priced in CPM: a cost per thousand impressions. You pay for exposure whether or not anyone clicks, which makes the math of reach and frequency the core skill.",
      "Reach counts unique people; impressions count total displays. Frequency, impressions divided by reach, is how often the average person has seen the ad.",
      "Frequency is a dial with failure at both ends: too low and nobody remembers you; too high and the same people see the same ad until they resent it.",
      "Creative fatigue is the predictable decay: as frequency climbs against a fixed audience, click-through rate falls and cost per result rises. The fix is new creative or a wider audience, not a bigger budget poured into the same pool.",
      "Programmatic buying extends the same auction logic beyond social feeds to ad inventory across the open web, bought by software against audience and placement rules.",
      "Targeting on social is rented inference: the platform's model of who someone is. Pool size is a price force of its own: every filter you stack shrinks the audience while the number of advertisers who want those exact people stays the same, so more bidders chase fewer impressions and the auction charges more for each one. Broad targeting plus strong creative often beats intricate interest stacks, because the platform's delivery system optimizes toward whoever responds.",
      "Measure the stop honestly. In a feed, the first victory is not a click; it is a pause, the thumb halting mid-scroll. Platforms report early signals like three-second video views because attention at that scale is the raw material everything else is refined from. Read the funnel in the order the human experiences it: stopped, watched, clicked, acted. Each step indicts a different suspect: an ad nobody pauses on cannot be saved by targeting, and an ad everybody pauses on and nobody clicks has a promise problem between the creative and the page."
    ],
    "keyTerms": [
      {
        "term": "CPM",
        "definition": "cost per thousand impressions."
      },
      {
        "term": "Reach",
        "definition": "the number of unique people who saw an ad at least once."
      },
      {
        "term": "Frequency",
        "definition": "impressions divided by reach, the average exposures per person."
      },
      {
        "term": "Creative fatigue",
        "definition": "the performance decay of an ad as its audience sees it repeatedly."
      },
      {
        "term": "Programmatic",
        "definition": "software-driven buying of ad placements across many sites and apps through auctions."
      }
    ],
    "anchorExample": "A campaign has a $3,600 budget at a CPM of $12. Impressions: $3,600 divided by $12 = 300 thousands, so 300,000 impressions. The platform reports reach of 100,000 people. Frequency: 300,000 divided by 100,000 = 3.0. Lesson: the same $3,600 could instead reach 300,000 people once each. Whether 3 exposures to 100,000 people beats 1 exposure to 300,000 is a strategy question, and frequency is the number that tells you which one you actually bought.",
    "walkAway": [
      "In CPM media you buy impressions; reach and frequency describe how they were distributed among people.",
      "Falling results at rising frequency is fatigue, not a mystery. Refresh the creative or widen the pool.",
      "More budget into a saturated audience buys resentment at scale."
    ]
  },
  {
    "video": 4,
    "title": "SEO: How Search Engines Rank",
    "youtubeId": null,
    "coreConcepts": [
      "Search engines work in three stages: crawling (finding pages), indexing (storing and understanding them), and ranking (ordering results for each query). A page that is not indexed cannot rank, full stop.",
      "Ranking weighs relevance to the query's intent, content quality and depth, authority signals such as links from other sites, and page experience factors like speed and mobile usability.",
      "Authority is evidence, not votes. An independent site linking to your page is making a small public wager of its own credibility, which is why links count and why bought link schemes and link farms collapse so reliably. The engine reads links as evidence that strangers found the page worth citing, and evidence manufactured by the page's owner is not evidence.",
      "Search intent sorts queries into informational (learn), navigational (find a specific site), and transactional (buy or act). A page wins when its type matches the intent behind the query.",
      "The most common SEO failure is not a missing trick; it is the wrong page for the intent: a sales page trying to rank for a research question, or a blog post capturing a buying query and converting nobody.",
      "Position value is brutally unequal: the first result typically earns several times the click-through rate of the fourth, so small rank changes near the top are worth more than large ones on page two.",
      "SEO compounds like owned media: a page that ranks keeps earning visits without per-click cost, which is why it rewards systems over stunts."
    ],
    "keyTerms": [
      {
        "term": "Crawling",
        "definition": "the process by which search engines discover pages by following links."
      },
      {
        "term": "Indexing",
        "definition": "storing a page in the search engine's database so it can be returned in results."
      },
      {
        "term": "Search intent",
        "definition": "what the searcher is actually trying to accomplish with a query."
      },
      {
        "term": "Organic result",
        "definition": "extra reading, not used in this video: an unpaid listing in search results."
      },
      {
        "term": "Keyword cannibalization",
        "definition": "when several of your own pages compete for the same query and split the result."
      },
      {
        "term": "Internal linking",
        "definition": "extra reading: not named in this video; the video teaches the mechanics, crawlers following links between pages and links passing authority. Links between pages of the same site, which help crawlers discover pages and pass authority toward them."
      }
    ],
    "anchorExample": "A keyword is searched 12,000 times a month. At position 4, a typical click-through rate is about 6 percent: 12,000 x 0.06 = 720 visits a month. At position 1, a typical rate is about 28 percent: 12,000 x 0.28 = 3,360 visits a month. Moving from position 4 to position 1 is worth about 2,640 extra visits a month on this one keyword, with no media spend. Lesson: near the top of the results, small ranking gains are large traffic gains. That is why intent matching and page quality, the things that move rank, outrank every growth hack.",
    "walkAway": [
      "Not indexed means invisible. Fix indexation before touching content.",
      "Match the page to the intent of the query. The wrong page type cannot win, however good it is.",
      "SEO value concentrates at the top: positions 1 to 3 are a different business from position 8."
    ]
  },
  {
    "video": 5,
    "title": "Content Systems",
    "youtubeId": null,
    "coreConcepts": [
      "A content system turns one strong idea into many assets on a schedule, instead of inventing every post from a blank page. The unit of the system is the pillar: a substantial piece on a core theme the business wants to be known for.",
      "Repurposing is designed in, not improvised: one research interview or pillar article becomes social posts, an email, a short video script, and a FAQ section, each adapted to its channel rather than copied.",
      "Themes come from the positioning and the customer's questions, not from the team's mood. A content theme that cannot connect to the offer is entertainment, and entertainment is a different budget.",
      "An editorial calendar sequences work around launches, seasons, and search demand, and protects production time. Its job is compounding, not filling squares.",
      "Distribution is part of the system, not an afterthought: every asset ships with its channel, its repurposing children, and the action it exists to produce (visit, subscribe, share, buy).",
      "The system has to learn, or it becomes a machine for producing the same pillar forever. Build the return path on purpose: the search queries that brought people to your pages, the questions subscribers reply with, and the objections sales conversations keep hitting are next quarter's themes arriving early. Once a cycle, read the system's own evidence. The pillar that pulled subscribers, shares, and sales out of proportion to its effort earns a sequel; the pillar that produced polite silence across every channel gets retired without sentimentality. With the loop, every cycle starts smarter than the last, and the archive compounds in relevance as well as volume.",
      "The system's health metric is output per hour and what the output produces, not the count of posts. Ten connected assets that build one theme beat thirty disconnected ones."
    ],
    "keyTerms": [
      {
        "term": "Pillar content",
        "definition": "a substantial hub piece on a core theme that supporting pieces branch from and link to."
      },
      {
        "term": "Repurposing",
        "definition": "adapting one piece of source material into several channel-specific assets."
      },
      {
        "term": "Editorial calendar",
        "definition": "the schedule that sequences content production and publication around themes and events."
      },
      {
        "term": "Content theme",
        "definition": "a recurring subject area, tied to the positioning, that content returns to deliberately."
      },
      {
        "term": "Asset",
        "definition": "a single finished piece of content in any format."
      }
    ],
    "anchorExample": "A pillar production cycle (one long interview, edited into a hub article) takes 12 hours and yields 8 assets: the article, 4 social posts, 1 email, 1 short video script, and 1 FAQ section. Producing 8 standalone assets the one-off way, at 3 hours each, takes 8 x 3 = 24 hours. The system saves 24 minus 12 = 12 hours per 8 assets, and the assets reinforce one theme instead of scattering across eight. Lesson: the saving is not the main prize. The main prize is that every asset points at the same idea and the same offer, so attention accumulates instead of evaporating.",
    "walkAway": [
      "Build pillars, then repurpose on purpose. One idea, many assets, one theme.",
      "A calendar exists to compound themes around real events, not to fill dates.",
      "Judge a content system by output per hour and what the output produces, not by post count."
    ]
  },
  {
    "video": 6,
    "title": "Email Lifecycle Marketing",
    "youtubeId": null,
    "coreConcepts": [
      "Lifecycle marketing sends messages matched to where a person is in the relationship: new subscriber, first buyer, repeat buyer, going quiet. The same message is helpful at one stage and noise at another.",
      "Flows are automated sequences triggered by an event: welcome, abandoned cart, post-purchase, and win-back, which fires when a customer has been silent 60 days. Campaigns are one-time sends to a chosen segment. A healthy program needs both, and flows usually earn more per send because the timing is the targeting.",
      "The welcome flow is the highest-leverage sequence in email: interest is never higher than the moment someone subscribes, and it decays by the day. Its job is four-part: say who you are, what you stand for, what to do next, and give proof that others are glad they did.",
      "Suppression is a feature: someone who just bought should leave the first-purchase discount flow. Automation that ignores events trains subscribers to ignore the brand.",
      "Segmentation for campaigns starts from behavior (bought, clicked, visited, went quiet), not from demographics alone. The behavior piles name the durations: bought twice, clicked but never bought, quiet for 90 days, bought once last week.",
      "Deliverability is the quiet constraint: spam complaints, bounces from stale addresses, and chronically unopened mail teach mailbox providers to filter you. Purchased lists are the fastest way to destroy a sender reputation that took years to build."
    ],
    "keyTerms": [
      {
        "term": "Flow",
        "definition": "an automated email sequence triggered by an event or stage."
      },
      {
        "term": "Campaign (email)",
        "definition": "a one-time send to a selected segment."
      },
      {
        "term": "Lifecycle stage",
        "definition": "where a subscriber or customer currently sits in the relationship."
      },
      {
        "term": "Suppression",
        "definition": "deliberately excluding people from a message because of their stage or recent actions."
      },
      {
        "term": "Deliverability",
        "definition": "the ability of your mail to reach the inbox rather than spam or nowhere."
      },
      {
        "term": "Sender reputation",
        "definition": "the mailbox providers' accumulated judgment of your sending behavior."
      }
    ],
    "anchorExample": "A welcome flow sends its first email to 2,000 new subscribers in a month. Open rate is 45 percent: 2,000 x 0.45 = 900 opens. Click rate is 6 percent of sends: 2,000 x 0.06 = 120 clicks. Of the clickers, 25 percent buy: 120 x 0.25 = 30 orders. Lesson: each rate guards a different step. A weak open rate is a subject line and sender problem; strong opens with weak clicks is a content problem; strong clicks with weak buying is an offer or page problem. The chain tells you where to work.",
    "walkAway": [
      "Timing is targeting. Flows win because the event, not the calendar, decides when to send.",
      "Suppress by stage. Messaging a new buyer like a stranger is an automation failure, not a personalization win.",
      "Protect deliverability like an asset: no purchased lists, clean the stale addresses, respect the complaints."
    ]
  },
  {
    "video": 7,
    "title": "Social Analytics in Depth",
    "youtubeId": null,
    "coreConcepts": [
      "Aggregate monthly totals hide the story. Cohort analysis groups people by when they arrived (this month's new followers, last month's) and follows each group over time, which exposes whether quality is rising or falling behind a flat total.",
      "A rising engagement rate can be bad news: if reach shrinks to a loyal core, the rate rises while the audience quietly contracts. Rate and base must always be read together.",
      "Share of voice measures your slice of the total category conversation: your mentions divided by all tracked mentions of you and your competitors combined. It is a relative metric; it can rise because you grew or because a rival went quiet.",
      "Sentiment tools classify comments as positive, neutral, or negative, and they are rough instruments: sarcasm, slang, and mixed comments fool them regularly. Use sentiment for direction and volume shifts, and read a sample of the actual comments by hand before acting on it; the ten minutes that takes has saved more strategies than any dashboard ever built.",
      "Rank signals by what they cost the person giving them. Saves and shares remain the strongest public signals of value, because they spend the person's own storage or reputation; comments cost a little effort and sit in the middle; follower growth is the weakest, because it counts people who may never see another post.",
      "Benchmarks only mean anything inside a platform and a category. A rate that is excellent on LinkedIn can be poor on TikTok; compare against your own history first.",
      "Give content its full life before judging it. A post measured at one hour old is being graded on its opening lap; some formats spike and die within a day, while others, especially search-fed video and saved reference posts, keep collecting engagements for weeks. Compare like with like: same age, same format, same platform. Analysts call this reading on a level field."
    ],
    "keyTerms": [
      {
        "term": "Cohort",
        "definition": "a group defined by a shared start point, tracked over time as a group."
      },
      {
        "term": "Share of voice",
        "definition": "your brand's share of total tracked conversation in its category."
      },
      {
        "term": "Sentiment",
        "definition": "the classified emotional tone of mentions or comments."
      },
      {
        "term": "Engagement rate by reach",
        "definition": "engagements divided by the people who saw the content."
      },
      {
        "term": "Baseline",
        "definition": "your own historical performance, the first comparison any new result should face."
      }
    ],
    "anchorExample": "In one month, tracked conversation about a category totals 12,000 mentions across five brands. Your brand accounts for 2,400 of them. Share of voice: 2,400 divided by 12,000 = 0.20, or 20 percent. Next month your mentions grow to 2,700, but the category grows to 18,000 because a competitor launched loudly. Your share: 2,700 divided by 18,000 = 0.15, or 15 percent. Lesson: your volume rose 12.5 percent while your share fell 5 points. Both facts are true; only the share tells you your relative position, which is what share of voice exists to measure.",
    "walkAway": [
      "Read rate and base together. A rising rate on a shrinking base is a warning wearing a costume.",
      "Cohorts reveal quality changes that monthly totals average away.",
      "Share of voice is relative by design: you can grow and still lose ground."
    ]
  },
  {
    "video": 8,
    "title": "Experimentation and A/B Testing",
    "youtubeId": null,
    "coreConcepts": [
      "A test is an argument made measurable. A proper hypothesis names the change, the metric it should move, and the reason: if we change X, then Y will improve, because Z.",
      "One variable per test. A test that changes the headline, price, and layout together produces a winner nobody can explain, extend, or repeat.",
      "Sample size and duration are set before the test starts, from the baseline rate and the smallest improvement worth acting on. Small baselines and small effects need large samples; there is no way around the arithmetic.",
      "Peeking is the classic self-deception: checking results daily and stopping the first time the variant pulls ahead manufactures false winners, because random noise crosses the significance line often when you look often. The run rule is fixed in advance and honored.",
      "Statistical significance at the 95 percent level means, roughly: if there were truly no difference, results at least this extreme would show up by chance about 5 percent of the time or less. It is a statement about the data's surprise under \"no effect,\" not a 95 percent chance the variant is better.",
      "A lost test is information with a price tag of zero extra spend: it removes a wrong belief before the belief gets a budget. Teams that only report wins are not testing; they are decorating decisions already made."
    ],
    "keyTerms": [
      {
        "term": "Hypothesis",
        "definition": "a testable statement linking a change to an expected metric movement, with a reason."
      },
      {
        "term": "Control",
        "definition": "the unchanged version a test compares against."
      },
      {
        "term": "Statistical significance",
        "definition": "the threshold at which a result is unlikely enough under \"no real difference\" to act on."
      },
      {
        "term": "Peeking",
        "definition": "checking a test repeatedly and stopping when the result looks good, which inflates false positives."
      },
      {
        "term": "Minimum detectable effect",
        "definition": "extra reading: the video teaches this in plain words, as the smallest improvement worth acting on, without naming the term. The smallest improvement a test is designed to be able to find."
      },
      {
        "term": "False positive",
        "definition": "extra reading: the video teaches these as false winners manufactured by peeking, without naming the term. A declared win that was actually noise."
      }
    ],
    "anchorExample": "A landing page test runs to its pre-set sample: 10,000 visitors per version. Control converts 300 visitors: 300 divided by 10,000 = 3.0 percent. Variant converts 360 visitors: 360 divided by 10,000 = 3.6 percent. Relative lift: (3.6 minus 3.0) divided by 3.0 = 0.20, a 20 percent lift. The pooled rate is 660 divided by 20,000 = 3.3 percent, and the difference of 0.6 percentage points is about 2.4 standard errors, past the 95 percent significance threshold (about 2 standard errors). Lesson: with the sample fixed in advance, this result can be acted on. The same numbers spotted on day two of peeking could not, because the run rule, not the arithmetic, is what makes the conclusion honest.",
    "walkAway": [
      "Hypothesis first, one variable, run rule fixed in advance. Everything else is commentary.",
      "Peeking converts noise into decisions. Set the sample, wait for it, then read the result once.",
      "Report losses. A test program with no recorded losses is a program that is not testing."
    ]
  },
  {
    "video": 9,
    "title": "Attribution and Measurement Honesty",
    "youtubeId": null,
    "coreConcepts": [
      "Attribution is the set of rules for dividing credit for a sale among the touches that preceded it. Every model is a choice, and each choice flatters a different channel.",
      "Last-click gives everything to the final touch, which systematically over-credits closers (brand search, discount email) and starves the channels that created the demand in the first place. First-click makes the opposite error. Position-based and linear models spread credit by rule, not by truth. (Extra reading: the linear model splits credit equally among all touches. The video names last-click, first-click, and position-based only.)",
      "Platform reports are graded homework: each platform counts conversions its own way, includes view-through credit (a person was shown an ad, never clicked, and bought later), and double-counts the same sale against other platforms. Platform totals for one store routinely add up to more sales than the store actually made.",
      "Incrementality asks the only question that matters: which sales would not have happened without this spend? The honest way to answer it is a holdout: show the ads to one group or region, withhold them from a matched group, and compare outcomes.",
      "Marketing mix modeling is the statistical complement: using historical patterns across channels and time to estimate each channel's contribution, useful for budget-level decisions and too slow for daily ones.",
      "The working standard: use platform data to steer inside a channel, use blended totals (total spend against total revenue and margin) to steer between channels, and use holdout tests to decide whether a channel deserves to exist in the budget at all."
    ],
    "keyTerms": [
      {
        "term": "Attribution model",
        "definition": "the rule that assigns conversion credit among marketing touches."
      },
      {
        "term": "Last-click attribution",
        "definition": "giving all credit to the final recorded touch before purchase."
      },
      {
        "term": "View-through conversion",
        "definition": "a conversion credited to an ad that was displayed but never clicked."
      },
      {
        "term": "Incrementality",
        "definition": "the portion of results actually caused by the marketing, beyond what would have happened anyway."
      },
      {
        "term": "Holdout",
        "definition": "a group deliberately not exposed to a campaign, used as the comparison baseline."
      },
      {
        "term": "Marketing mix modeling",
        "definition": "statistical estimation of each channel's contribution from historical data."
      }
    ],
    "anchorExample": "A $120 purchase follows three touches: a search ad (first), a social video view (middle), and an email click (last). Under last-click, email gets $120, search and social get $0. Under position-based attribution (40 percent to first, 20 percent to middle, 40 percent to last): search gets $120 x 0.40 = $48, social gets $120 x 0.20 = $24, email gets $120 x 0.40 = $48. Total: $48 + $24 + $48 = $120. Lesson: the sale did not change; only the story about who caused it did. Budgets follow the story, which is why the model choice is a financial decision disguised as a reporting setting.",
    "walkAway": [
      "Every attribution model is a choice that flatters someone. Know which one your report is using before you act on it.",
      "Platform conversion counts are claims, not facts. When they sum to more than your real orders, at least one platform is over-claiming.",
      "Incrementality is the ground truth test: if sales do not move when the ads stop for a holdout group, the ads were not causing them."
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
        "prompt": "A small advertiser bidding $2.00 per click keeps winning the top ad position against a competitor bidding $4.00. What is the most likely explanation?",
        "options": [
          "The platform gives small advertisers a discount",
          "The auction ranks by bid combined with quality, and her ad and landing page are more relevant, so her rank beats the higher bid",
          "The competitor must have run out of budget",
          "Bids only matter at the end of the month"
        ]
      },
      {
        "id": "quiz-1-q2",
        "type": "Data",
        "video": 1,
        "prompt": "Advertiser A bids $2.50 with a quality score of 6, giving an ad rank of 15. Advertiser B bids $2.00 with a quality score of 8, giving an ad rank of 16. B wins. In a rank-based auction, about how much does B pay per click?",
        "options": [
          "$2.00, the full bid",
          "$2.51, just above A's bid",
          "$1.25, half of A's bid",
          "About $1.89, just enough to beat A's rank of 15"
        ]
      },
      {
        "id": "quiz-1-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "What does a quality or relevance score mainly reward?",
        "options": [
          "How much the advertiser has spent with the platform historically",
          "How relevant and useful the ad and its landing page are to the person seeing it",
          "How long the advertiser's account has existed",
          "How many keywords the advertiser is bidding on"
        ]
      },
      {
        "id": "quiz-1-q4",
        "type": "Scenario",
        "video": 2,
        "prompt": "A store selling replacement water filters runs a broad match keyword on \"water filter.\" Its report shows paid clicks from students writing essays on filtration, plumbers' suppliers, and people looking for aquarium parts, and almost no buyers. What is the core problem?",
        "options": [
          "The daily budget is too low",
          "Broad match is importing every kind of intent, so the budget is spent on searchers who were never going to buy",
          "The ads need to run on more days of the week",
          "The landing page loads too slowly"
        ]
      },
      {
        "id": "quiz-1-q5",
        "type": "Data",
        "video": 2,
        "prompt": "A search campaign spends $450 at an average CPC of $1.80, and its landing page converts 4 percent of clicks. How many conversions does the campaign produce, and what is the CPA?",
        "options": [
          "250 conversions at $1.80 each",
          "25 conversions at $18 each",
          "10 conversions at $45 each",
          "100 conversions at $4.50 each"
        ]
      },
      {
        "id": "quiz-1-q6",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "What do negative keywords do?",
        "options": [
          "They lower your quality score on purpose to save money",
          "They block your ads from showing on searches containing those terms",
          "They flag competitors' ads for review",
          "They hide your ads from your own employees"
        ]
      },
      {
        "id": "quiz-1-q7",
        "type": "Scenario",
        "video": 3,
        "prompt": "A paid social campaign performs well for two weeks, then results decay steadily. The audience and creative have not changed, and frequency has climbed to 6. What is the most likely diagnosis?",
        "options": [
          "Creative fatigue: the same people have seen the same ad too many times",
          "The platform is showing the ad to the wrong country",
          "The campaign needs a larger font in the creative",
          "CPM always rises in week three"
        ]
      },
      {
        "id": "quiz-1-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A campaign priced at a CPM of $15 delivers 240,000 impressions. What does it cost?",
        "options": [
          "$360",
          "$1,600",
          "$36,000",
          "$3,600"
        ]
      },
      {
        "id": "quiz-1-q9",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Frequency is defined as what?",
        "options": [
          "Impressions divided by reach: the average number of times each reached person saw the ad",
          "Clicks divided by impressions",
          "The number of days a campaign runs",
          "Reach divided by the size of the target audience"
        ]
      },
      {
        "id": "quiz-1-q10",
        "type": "Scenario",
        "video": 2,
        "prompt": "An advertiser splits one campaign into 30 tiny ad groups of two keywords each, all sharing one small budget. Performance becomes erratic and no group gathers enough data to judge. What went wrong?",
        "options": [
          "Nothing; more ad groups always means better targeting",
          "Over-fragmentation: budget and data are spread so thin that every group is statistically starved",
          "The keywords should have been shorter",
          "The campaign needs to run in more countries"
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
        "prompt": "A kitchenware site ranks on page one for \"best gifts for runners,\" but visitors bounce within seconds and almost none reach a product page. What is the most likely problem?",
        "options": [
          "The page needs more backlinks",
          "Search intent mismatch: the query is informational and the page experience does not serve someone researching, so visitors leave",
          "The site needs a new logo",
          "The keyword has too much volume"
        ]
      },
      {
        "id": "quiz-2-q2",
        "type": "Data",
        "video": 4,
        "prompt": "A keyword is searched 9,600 times a month. A page at position 4 earns about a 6 percent click-through rate; at position 1 the typical rate is about 30 percent. How many monthly visits does each position produce?",
        "options": [
          "576 at position 4 and 2,880 at position 1",
          "96 at position 4 and 960 at position 1",
          "1,600 at position 4 and 320 at position 1",
          "576 at position 4 and 960 at position 1"
        ]
      },
      {
        "id": "quiz-2-q3",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "A brand new page on a site is not appearing in search results at all. Before any content improvements, what must be checked first?",
        "options": [
          "Whether the page's word count beats competitors",
          "Whether the page is indexed at all, since an unindexed page cannot rank",
          "Whether the page has enough images",
          "Whether the domain is old enough"
        ]
      },
      {
        "id": "quiz-2-q4",
        "type": "Scenario",
        "video": 5,
        "prompt": "A team publishes 20 unrelated one-off posts a month, each used once and never connected to anything. Traffic is flat and nothing builds on anything else. What is the systems fix?",
        "options": [
          "Publish 40 posts a month instead",
          "Build pillar pieces on a few core themes and repurpose each into multiple connected assets",
          "Post at a different time of day",
          "Buy followers to seed the content"
        ]
      },
      {
        "id": "quiz-2-q5",
        "type": "Data",
        "video": 5,
        "prompt": "One pillar production cycle takes 12 hours and yields 8 finished assets. Producing 8 standalone assets the one-off way takes 3 hours each. How many hours does the system save per 8 assets?",
        "options": [
          "4 hours",
          "8 hours",
          "24 hours",
          "12 hours"
        ]
      },
      {
        "id": "quiz-2-q6",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "What is an editorial calendar's main job?",
        "options": [
          "To make sure something is posted every single day",
          "To sequence content around themes, launches, and demand so the pieces compound instead of scattering",
          "To record which employee wrote each post",
          "To schedule posts at the exact minute engagement peaks"
        ]
      },
      {
        "id": "quiz-2-q7",
        "type": "Scenario",
        "video": 6,
        "prompt": "A brand sends the same weekly blast to its entire list. Opens fall month after month and spam complaints climb. What is the lifecycle fix?",
        "options": [
          "Send the blast twice a week so more people catch it",
          "Segment the list and lean on triggered flows matched to each subscriber's stage, so messages arrive when they are relevant",
          "Make the subject lines longer",
          "Remove the unsubscribe link so the list stops shrinking"
        ]
      },
      {
        "id": "quiz-2-q8",
        "type": "Data",
        "video": 6,
        "prompt": "A welcome email goes to 3,000 new subscribers. The click rate is 5 percent of sends, and 20 percent of clickers buy. How many orders does it produce?",
        "options": [
          "150 orders",
          "30 orders",
          "600 orders",
          "144 orders"
        ]
      },
      {
        "id": "quiz-2-q9",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "Which practice most directly damages deliverability?",
        "options": [
          "Sending a monthly newsletter on a consistent day",
          "Buying a list of addresses and mailing it, producing bounces, spam traps, and complaints",
          "Using the subscriber's first name in the subject line",
          "Sending a plain-text version alongside the HTML email"
        ]
      },
      {
        "id": "quiz-2-q10",
        "type": "Scenario",
        "video": 6,
        "prompt": "A customer buys a product, then keeps receiving \"10 percent off your first order\" emails for two weeks. What failed?",
        "options": [
          "The discount is too small",
          "Suppression: the flows never reacted to the purchase event, so the automation kept treating a buyer as a prospect",
          "The emails were sent on the wrong day of the week",
          "The customer should have unsubscribed"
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
        "type": "Data",
        "video": 7,
        "prompt": "Tracked conversation about a product category totals 15,000 mentions this month. One brand accounts for 3,750 of them. What is its share of voice?",
        "options": [
          "4 percent",
          "40 percent",
          "25 percent",
          "75 percent"
        ]
      },
      {
        "id": "quiz-3-q2",
        "type": "Scenario",
        "video": 7,
        "prompt": "A creator's posts show a rising engagement rate for six straight months, and the team is pleased. Reach, however, has fallen every month over the same period. What is the most likely explanation?",
        "options": [
          "The content is getting better and the audience is growing",
          "The audience is shrinking to a loyal core: the rate rises because the denominator (reach) contracts, even as total impact falls",
          "The platform changed its font",
          "Engagement rate and reach are unrelated numbers"
        ]
      },
      {
        "id": "quiz-3-q3",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "What does a cohort view show that a simple monthly total hides?",
        "options": [
          "The total number of followers gained",
          "Whether groups who arrived at different times behave differently over time, such as one month's new followers staying engaged while another month's fade",
          "Which individual users are most valuable",
          "The exact revenue each post produced"
        ]
      },
      {
        "id": "quiz-3-q4",
        "type": "Scenario",
        "video": 8,
        "prompt": "A team runs an A/B test, checks the results every morning, and stops the test on day three the first time the variant pulls ahead, announcing a winner. What is wrong with this result?",
        "options": [
          "Nothing; stopping early saves money",
          "Peeking and early stopping inflate false positives: noise crosses the line often when you look often, so the \"win\" cannot be trusted",
          "Three days is always too short for any test",
          "The control should have been removed on day one"
        ]
      },
      {
        "id": "quiz-3-q5",
        "type": "Data",
        "video": 8,
        "prompt": "In a test, the control converts 240 of 8,000 visitors (3.0 percent) and the variant converts 288 of 8,000 (3.6 percent). What is the variant's relative lift?",
        "options": [
          "0.6 percent",
          "6 percent",
          "20 percent",
          "60 percent"
        ]
      },
      {
        "id": "quiz-3-q6",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "Which of these is a properly formed test hypothesis?",
        "options": [
          "\"The new page will perform better.\"",
          "\"Making the trial button name the outcome ('Start my free month') will raise signup rate, because visitors hesitate when the next step is vague.\"",
          "\"Let us see what happens if we change the button.\"",
          "\"The design team prefers the blue version.\""
        ]
      },
      {
        "id": "quiz-3-q7",
        "type": "Scenario",
        "video": 9,
        "prompt": "A brand cuts its prospecting social budget because last-click reports show social producing almost no sales. The next month, total sales fall noticeably. What most likely happened?",
        "options": [
          "The social ads were secretly producing all the sales directly",
          "Last-click systematically under-credits upper-funnel channels: social was creating demand that search and email then harvested, and removing it shrank the whole chain",
          "Customers were angry about the budget cut",
          "The reports were printed in the wrong month"
        ]
      },
      {
        "id": "quiz-3-q8",
        "type": "Data",
        "video": 9,
        "prompt": "A $200 purchase follows three touches: a search ad, a social view, and an email click. Under position-based attribution (40 percent to the first touch, 20 percent to the middle, 40 percent to the last), how much credit does the middle touch receive?",
        "options": [
          "$66.67",
          "$100",
          "$80",
          "$40"
        ]
      },
      {
        "id": "quiz-3-q9",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "What does an incrementality test measure?",
        "options": [
          "How many clicks an ad received",
          "The sales actually caused by the ads, found by comparing an exposed group against a holdout group that did not see them",
          "The platform's opinion of ad quality",
          "How fast a campaign spends its budget"
        ]
      },
      {
        "id": "quiz-3-q10",
        "type": "Scenario",
        "video": 9,
        "prompt": "One ad platform reports 1,000 conversions for a store in a month, counting view-through conversions. The store's own records show 620 total orders from all sources in that month. What is the best conclusion?",
        "options": [
          "The store's records must be wrong",
          "The platform is over-claiming: its count includes conversions that were not incremental and likely double-counts sales other channels also claim, so its number cannot be taken at face value",
          "View-through conversions are worth double",
          "The store should raise its prices"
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
        "type": "Data",
        "video": 1,
        "prompt": "Three advertisers compete in one auction. A bids $3.00 with a quality score of 4 (rank 12). B bids $1.80 with a quality score of 8 (rank 14.4). C bids $2.50 with a quality score of 5 (rank 12.5). Who wins the top position?",
        "options": [
          "A, because it has the highest bid",
          "C, because its bid and quality are balanced",
          "B, because it has the highest ad rank",
          "A and C tie"
        ]
      },
      {
        "id": "final-q2",
        "type": "Scenario",
        "video": 1,
        "prompt": "Two advertisers in the same auction for the same keyword consistently pay very different amounts per click, month after month. What best explains the gap?",
        "options": [
          "The platform charges older accounts more",
          "Their quality differs: the more relevant advertiser wins position at a lower real price, while the less relevant one pays an irrelevance tax on every click",
          "One of them is being charged in a different currency",
          "Click prices are assigned randomly"
        ]
      },
      {
        "id": "final-q3",
        "type": "Applied Concept",
        "video": 1,
        "prompt": "An advertiser improves her quality score while keeping her bid unchanged. What should she expect?",
        "options": [
          "Nothing changes; only bids matter",
          "Her rank rises, her actual cost per click falls, or both",
          "Her budget will be spent faster with no other effect",
          "Her ads will stop showing until she raises the bid"
        ]
      },
      {
        "id": "final-q4",
        "type": "Data",
        "video": 1,
        "prompt": "An advertiser's average actual CPC is $0.90 and she receives 2,000 clicks in a month. What is her total spend?",
        "options": [
          "$180",
          "$900",
          "$2,222",
          "$1,800"
        ]
      },
      {
        "id": "final-q5",
        "type": "Scenario",
        "video": 2,
        "prompt": "A retailer adds broad match versions of its best keywords \"to find new opportunities.\" Within weeks the account is paying for searches about free downloads, repair advice, and competitors' products, and CPA has doubled. What happened?",
        "options": [
          "Broad match expanded the queries far beyond buying intent, and without negatives and search term reviews the budget followed the expansion",
          "The retailer's products became less popular",
          "Competitors clicked the ads deliberately",
          "The landing page was redesigned"
        ]
      },
      {
        "id": "final-q6",
        "type": "Data",
        "video": 2,
        "prompt": "A keyword records 45,000 impressions and 1,350 clicks. What is its click-through rate?",
        "options": [
          "0.3 percent",
          "30 percent",
          "3 percent",
          "33 percent"
        ]
      },
      {
        "id": "final-q7",
        "type": "Applied Concept",
        "video": 2,
        "prompt": "What is the search terms report used for?",
        "options": [
          "To see the actual queries that triggered your ads, so you can cut waste with negatives and find new keywords worth bidding on",
          "To read competitors' private campaign settings",
          "To check how many people work at the search engine",
          "To set your daily budget automatically"
        ]
      },
      {
        "id": "final-q8",
        "type": "Data",
        "video": 3,
        "prompt": "A campaign reports reach of 80,000 people and 200,000 impressions. What is its frequency?",
        "options": [
          "0.4",
          "25",
          "1.6",
          "2.5"
        ]
      },
      {
        "id": "final-q9",
        "type": "Scenario",
        "video": 3,
        "prompt": "A retargeting audience of 5,000 past visitors has seen the same ad an average of 14 times in a week. Clicks are falling and annoyed comments are appearing under the ad. What is the right response?",
        "options": [
          "Raise the budget so the ad wins more auctions",
          "Cap the frequency, refresh the creative, and widen the audience pool",
          "Run the ad for another month unchanged",
          "Blame the platform's reporting"
        ]
      },
      {
        "id": "final-q10",
        "type": "Applied Concept",
        "video": 3,
        "prompt": "Under CPM pricing, what is the advertiser paying for?",
        "options": [
          "Each click, whatever the cost",
          "Each thousand impressions, whether or not anyone clicks",
          "Each completed purchase",
          "Each follower gained"
        ]
      },
      {
        "id": "final-q11",
        "type": "Data",
        "video": 3,
        "prompt": "A team has $2,400 to spend at a CPM of $20. How many impressions will the budget buy?",
        "options": [
          "12,000",
          "48,000",
          "120,000",
          "1,200,000"
        ]
      },
      {
        "id": "final-q12",
        "type": "Scenario",
        "video": 4,
        "prompt": "A bakery's cheerful blog post about the history of wedding cakes ranks first for \"wedding cake bakery near me,\" while its actual wedding cake service page sits on page three. The blog post produces no inquiries. What is the problem?",
        "options": [
          "The blog post is too well written",
          "An informational page is capturing a transactional, local query; the page that matches the intent is not the one ranking",
          "The bakery needs to post the blog content on social media",
          "Search engines dislike bakeries"
        ]
      },
      {
        "id": "final-q13",
        "type": "Data",
        "video": 4,
        "prompt": "A site's organic sessions grow from 4,000 in one month to 5,200 the next. What is the growth rate?",
        "options": [
          "23 percent",
          "13 percent",
          "30 percent",
          "3 percent"
        ]
      },
      {
        "id": "final-q14",
        "type": "Applied Concept",
        "video": 4,
        "prompt": "What is the main job of internal linking in SEO?",
        "options": [
          "To make pages longer",
          "To help search engines and readers find and understand related pages, and to pass authority toward the pages that matter most",
          "To hide weak pages from visitors",
          "To replace the need for content"
        ]
      },
      {
        "id": "final-q15",
        "type": "Scenario",
        "video": 5,
        "prompt": "A content team's most-shared asset this year is a funny meme unrelated to any of its product themes. Traffic spiked for two days, produced no email signups and no sales, and the audience never returned. What does this reveal?",
        "options": [
          "Memes are always a mistake",
          "Off-theme content rents the wrong audience: without a connection to a theme and an offer, attention has nowhere to go and does not compound",
          "The team should post the meme again weekly",
          "Sharing is a worthless metric in all cases"
        ]
      },
      {
        "id": "final-q16",
        "type": "Data",
        "video": 5,
        "prompt": "A pillar page earns 6,000 visits in a quarter, and 3 percent of visitors join the email list. How many subscribers does it produce?",
        "options": [
          "18",
          "60",
          "1,800",
          "180"
        ]
      },
      {
        "id": "final-q17",
        "type": "Applied Concept",
        "video": 5,
        "prompt": "What is a content pillar?",
        "options": [
          "The tallest graphic on a web page",
          "A substantial hub piece on a core theme that supporting pieces branch from, link to, and expand",
          "A post that the founder personally wrote",
          "Any piece of content longer than 2,000 words"
        ]
      },
      {
        "id": "final-q18",
        "type": "Data",
        "video": 6,
        "prompt": "An email campaign sends 50,000 messages. 1,000 bounce, leaving 49,000 delivered, and 9,800 are opened. What is the open rate on delivered mail?",
        "options": [
          "19.6 percent",
          "20 percent",
          "2 percent",
          "49 percent"
        ]
      },
      {
        "id": "final-q19",
        "type": "Scenario",
        "video": 6,
        "prompt": "A company buys a list of 100,000 email addresses and sends its normal newsletter to them. Bounces spike, spam complaints pour in, and within weeks its regular emails to real subscribers start landing in spam folders. What caused this?",
        "options": [
          "The newsletter subject line was weak",
          "The purchased list destroyed its sender reputation: no consent, stale addresses, and spam traps taught mailbox providers to filter everything it sends",
          "Sending to more people always improves deliverability",
          "The email was too long"
        ]
      },
      {
        "id": "final-q20",
        "type": "Applied Concept",
        "video": 6,
        "prompt": "What is the primary job of a welcome flow?",
        "options": [
          "To introduce the brand and move new subscribers toward a first action while their interest is at its highest, in the days right after signup",
          "To send the entire product catalog in one email",
          "To ask subscribers to refer friends before they know the brand",
          "To replace all campaign emails"
        ]
      },
      {
        "id": "final-q21",
        "type": "Data",
        "video": 6,
        "prompt": "An abandoned cart flow is shown to 4,000 shoppers who left carts, and it recovers 6 percent of those carts as orders. How many orders does the flow produce?",
        "options": [
          "24",
          "400",
          "240",
          "2,400"
        ]
      },
      {
        "id": "final-q22",
        "type": "Scenario",
        "video": 7,
        "prompt": "Two months show identical total engagement. Cohort analysis, however, shows January's new followers still engaging at three times February's rate by their fourth week. What does the monthly total conceal?",
        "options": [
          "Nothing; the months are equal",
          "Audience quality differs by cohort: February brought in people who fade fast, a problem the flat total averages away",
          "January had better weather",
          "Engagement is measured incorrectly"
        ]
      },
      {
        "id": "final-q23",
        "type": "Data",
        "video": 7,
        "prompt": "A sentiment tool classifies 2,000 comments on a brand's posts: 1,100 positive, 500 neutral, 400 negative. What share is positive?",
        "options": [
          "55 percent",
          "45 percent",
          "20 percent",
          "73 percent"
        ]
      },
      {
        "id": "final-q24",
        "type": "Applied Concept",
        "video": 7,
        "prompt": "Share of voice measures what?",
        "options": [
          "How loudly a brand's ads play audio",
          "Your brand's share of the total tracked conversation or visibility in its category, relative to competitors",
          "The percentage of your followers who comment",
          "The number of posts you publish per week"
        ]
      },
      {
        "id": "final-q25",
        "type": "Data",
        "video": 8,
        "prompt": "A test compares a control converting 200 of 5,000 visitors (4.0 percent) with a variant converting 240 of 5,000 (4.8 percent). What is the variant's relative lift?",
        "options": [
          "0.8 percent",
          "8 percent",
          "20 percent",
          "16.7 percent"
        ]
      },
      {
        "id": "final-q26",
        "type": "Scenario",
        "video": 8,
        "prompt": "A team tests a new checkout page by changing the button color, the headline, and the price at the same time. The variant wins by 12 percent and the team celebrates. What has actually been learned?",
        "options": [
          "That the button color caused the win",
          "That the bundle of changes won, with no way to know which element helped, hurt, or did nothing, so the lesson cannot be extended or repeated reliably",
          "That testing is a waste of time",
          "That prices should always change during tests"
        ]
      },
      {
        "id": "final-q27",
        "type": "Applied Concept",
        "video": 8,
        "prompt": "A result significant at the 95 percent level means, roughly, what?",
        "options": [
          "There is a 95 percent chance the variant is truly better",
          "If there were truly no difference, results at least this extreme would appear by chance about 5 percent of the time or less",
          "The variant is 95 percent better than the control",
          "The test is 95 percent finished"
        ]
      },
      {
        "id": "final-q28",
        "type": "Scenario",
        "video": 9,
        "prompt": "A channel's dashboard claims a 9x return on spend. The team pauses the ads in half its regions for two weeks as a holdout and finds sales in the paused regions barely moved. What is the correct conclusion?",
        "options": [
          "The holdout regions must have had a local problem",
          "The platform was heavily over-claiming: most of the sales it credited to the ads were not incremental and would have happened anyway",
          "Two weeks is too short to learn anything",
          "Returns should be measured in clicks instead"
        ]
      },
      {
        "id": "final-q29",
        "type": "Data",
        "video": 9,
        "prompt": "A $300 purchase follows three touches. Under a linear attribution model, which splits credit equally among touches, how much credit does each touch receive?",
        "options": [
          "$150",
          "$300 to the first touch only",
          "$100",
          "$60"
        ]
      },
      {
        "id": "final-q30",
        "type": "Applied Concept",
        "video": 9,
        "prompt": "A view-through conversion is what?",
        "options": [
          "A conversion by someone who clicked the ad twice",
          "A conversion credited to an ad that a person was shown but never clicked, within the platform's attribution window",
          "A conversion that happened while the ad was on screen",
          "A conversion counted only after a video was watched to the end"
        ]
      }
    ]
  }
];
