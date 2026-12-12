import { t } from '../../lib/tag.js';

/**
 * v2 Mock Paper 5: Unpredictable but plausible. From "Intro to Finance
 * (BUU22550): Exam intelligence report and five mock papers" (12 December 2026).
 */
export default {
  kind: 'paper',
  group: 'v2',
  id: 'v2-mock-5',
  title: 'v2: Mock 5 · Unpredictable but plausible',
  short: 'v2: Mock 5',
  accent: 'costs',
  summary: t`**Purpose:** brings back older O'Hagan Luff questions that have gone quiet (why firms monitor market prices, 2020; IRR mechanics, 2021; theories in reality, 2020–21), uses calculations she has never set (a **cash conversion cycle**, **bond pricing**, **relevant-cash-flow identification**, **splits and stock dividends**), and asks about familiar topics from new angles.`,
  meta: [
    ['Paper', 'BUU22550 Introduction to Finance · Mock Paper 5 · Semester 1 2026/27'],
    ['Format', 'Closed-book. TWO hours. Non-programmable calculators are permitted.'],
    ['Rubric', 'Answer 3 questions in total. You must answer Question 1 and choose 2 Questions out of Questions 2–5 (if you answer more only the first 2 will be graded).'],
  ],
  timing: t`About **48 minutes on Question 1** and **36 minutes on each optional question**.`,
  questions: [
    /* ------------------------------------------------------------------ Q1 */
    {
      number: 1,
      compulsory: true,
      parts: [
        {
          id: 'v2m5-q1a',
          label: '1(a)',
          marks: 10,
          type: 'essay',
          topics: ['equity-bonds', 'bond-yields', 'cost-of-capital'],
          prompt: t`Why do firms closely monitor the prices at which their shares and bonds trade in the secondary market, even though the firm receives no cash from these trades?`,
          approach: 'Five reasons, each with an example.',
          answer: [
            {
              heading: 'Key points',
              paras: 'The firm gets no cash from secondary trades, but the prices carry information and affect the firm directly.',
              list: [
                { label: 'Cost of capital', items: ['The bond yield is the current cost of debt.', 'The share price feeds the cost of equity (via the DDM) and the market-value weights in the WACC.', 'A falling share price or rising yield raises the WACC, so fewer projects pass.'] },
                '**Future financing:** the terms of any new share issue (a rights issue price) or bond issue depend on current market prices. A low price means more dilution or higher coupons, which affects the timing of issues (market timing, pecking order).',
                '**Market feedback / signalling:** prices react to announcements (acquisitions, dividend changes), telling managers what investors think. A falling price after a takeover announcement is a warning.',
                { label: 'Shareholder value and agency', items: ["Maximising the share price is the firm's goal.", "Managers' pay (options) and job security depend on it.", 'A low price invites takeovers and activist investors.'] },
                '**Credit ratings and covenants:** bond prices reflect perceived default risk; falling prices can precede downgrades and covenant problems.',
                '**Buyback decisions:** buy back when the shares are undervalued.',
              ],
            },
            { heading: 'Marks (10)', paras: '5 reasons × 2, each with an example.' },
          ],
        },
        {
          id: 'v2m5-q1b',
          label: '1(b)',
          marks: 15,
          type: 'calc',
          topics: ['bond-yields', 'equity-bonds'],
          prompt: t`What would cause the coupon of a bond to be lower than its yield? A corporate bond with a face value of €1,000 pays a 6% annual coupon in semi-annual instalments. Calculate its price when the yield to maturity is 5% and when it is 7%, first assuming 4 years to maturity and then 10 years to maturity. What do your results show about interest rate risk?`,
          approach: t`Semi-annual: coupon per period €30, yield per period $y/2$, periods $n$ = 2 × years. Price = PV of coupons (annuity) + PV of face value.`,
          given: [
            ['Face value', '€1,000'],
            ['Coupon', '6% a year, paid semi-annually'],
            ['YTM', '5% or 7%'],
            ['Maturity', '4 years or 10 years'],
          ],
          working: [
            t`**Coupon per period** $= 6\% \times 1{,}000/2 = €30$`,
            t`**Price** $= 30 \times \dfrac{1 - (1 + y/2)^{-n}}{y/2} + \dfrac{1{,}000}{(1 + y/2)^n}$`,
            t`**4 years, 5%** ($n = 8$, 2.5%): $30 \times 7.1701 + 1{,}000 \times 0.8207 = €1{,}035.85$`,
            t`**4 years, 7%** ($n = 8$, 3.5%): $30 \times 6.8740 + 1{,}000 \times 0.7594 = €965.63$ (−6.8%)`,
            t`**10 years, 5%** ($n = 20$, 2.5%): $30 \times 15.5892 + 1{,}000 \times 0.6103 = €1{,}077.95$`,
            t`**10 years, 7%** ($n = 20$, 3.5%): $30 \times 14.2124 + 1{,}000 \times 0.5026 = €928.94$ (−13.8%)`,
          ],
          result: t`4 years: **€1,035.85** (5%) and **€965.63** (7%), −6.8%. 10 years: **€1,077.95** (5%) and **€928.94** (7%), −13.8%.`,
          answer: [
            {
              heading: 'Why the coupon can be lower than the yield (the bond then trades at a discount)',
              list: [
                'Market interest rates have risen since issue (ECB hikes, higher inflation expectations).',
                "The issuer's credit quality has worsened (downgrade, more leverage).",
                'Lower liquidity; a longer maturity in a rising term structure.',
                'A deliberate low or zero coupon at issue (deep-discount bonds).',
              ],
            },
            {
              heading: 'Bond prices',
              table: {
                columns: ['Maturity', 'n (half-years)', 'Yield 5% (2.5% per period)', 'Yield 7% (3.5% per period)', '% change from 5% to 7%'],
                rows: [
                  ['4 years', '8', '30 × 7.1701 + 1,000 × 0.8207 = €1,035.85', '30 × 6.8740 + 1,000 × 0.7594 = €965.63', '−6.8%'],
                  ['10 years', '20', '30 × 15.5892 + 1,000 × 0.6103 = €1,077.95', '30 × 14.2124 + 1,000 × 0.5026 = €928.94', '−13.8%'],
                ],
              },
            },
            {
              heading: 'Interpretation',
              list: [
                'At a 5% yield, coupon > yield, so the bonds trade at a premium. At 7%, coupon < yield, so they trade at a discount.',
                'Price and yield move inversely.',
                "The 10-year bond's price moves about twice as much for the same 2-point change in yield: **longer maturity = more interest rate risk** (higher duration), because more of its cash flows are far in the future.",
                'Investors therefore usually demand higher yields on long bonds (term premium).',
              ],
            },
            {
              heading: 'Marking scheme (15)',
              table: { columns: ['Component', 'Marks'], rows: [['Reasons coupon < yield', '4'], ['Semi-annual set-up (€30, n, y/2)', '2'], ['Four prices (1.5 each)', '6'], ['Interest rate risk interpretation', '3']] },
            },
          ],
          tips: ['Common mistake: using the annual coupon (€60) with n = 4 or 10.', 'Common mistake: forgetting to halve the yield.'],
          formulas: ['bond-pricing', 'time-value'],
        },
        {
          id: 'v2m5-q1c',
          label: '1(c)',
          marks: 15,
          type: 'essay',
          topics: ['capital-budgeting'],
          prompt: t`How and why is the IRR of an investment calculated? What are its drawbacks as a method of appraising capital investments?`,
          approach: 'Definition → interpolation method → why it is used → three or more drawbacks with examples.',
          answer: [
            { heading: 'Definition', paras: t`IRR is the discount rate at which NPV = 0: $\sum CF_t/(1 + IRR)^t - I_0 = 0$.` },
            {
              heading: 'How to calculate it',
              list: [
                t`There's no closed-form solution, so use trial and error / interpolation: find a rate $r_1$ giving a positive NPV and $r_2$ giving a negative NPV.`,
                t`Then $IRR \approx r_1 + \dfrac{NPV_1}{NPV_1 - NPV_2} \times (r_2 - r_1)$.`,
                "In practice, a financial calculator or Excel's IRR function.",
                'Graphically, it is where the NPV profile crosses the horizontal axis.',
              ],
            },
            {
              heading: 'Why it is used',
              list: ['Gives a % return that managers find intuitive.', 'Comparable with the cost of capital: accept if IRR > cost of capital.', "Doesn't need a precise discount rate up front.", 'Measures the safety margin.', 'Gives the same accept/reject decision as NPV for single, conventional projects.'],
            },
            {
              heading: 'Drawbacks',
              list: [
                '**Multiple IRRs** when cash flows change sign more than once (e.g. decommissioning costs), or no real IRR.',
                '**Mutually exclusive projects:** scale problems (a small project with a high IRR vs a large project with a high NPV) and timing problems (crossover rate), so the IRR ranking may conflict with NPV.',
                '**Lending vs borrowing:** for borrowing-type cash flows, a higher IRR is bad.',
                '**Reinvestment assumption** at the IRR (MIRR fixes this).',
                "**Can't handle a term structure** or a changing cost of capital.",
                '**Ignores the size** of the value created.',
              ],
            },
            { heading: 'Marks (15)', paras: 'Definition 2; calculation method (interpolation) 4; why used 3; 3+ drawbacks with examples 6.' },
          ],
          formulas: ['irr', 'npv'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'v2m5-q2a',
          label: '2(a)',
          marks: 20,
          type: 'calc',
          topics: ['cash-flow-estimation', 'capital-budgeting'],
          prompt: t`Shannon Foods is evaluating a new product line that would run for 3 years. The following information is available:
• A market research study costing €40,000 was completed and paid for last month.
• New machinery costing €500,000 would be bought today and depreciated straight-line to zero over 3 years; it would have no salvage value.
• The product would use land that the firm already owns and that could be sold today for €200,000. The land would be sold for €200,000 at the end of year 3 (assume no tax on the land).
• Sales less variable costs from the new product would be €400,000 per year, but sales of an existing product would fall, reducing its contribution by €50,000 per year.
• Incremental fixed costs would be €70,000 per year. In addition, head office would allocate €30,000 per year of existing overheads to the project; total company overheads would not change.
• The machinery would be financed by a loan with interest of €25,000 per year.
• Working capital of €60,000 is needed at the start and would be recovered at the end of year 3.
• The corporate tax rate is 20% and the appropriate discount rate is 10%.
Identify which of the items above are relevant cash flows and explain why. Then calculate the project's NPV and state whether it should be accepted.`,
          approach: 'Classify every item (sunk, opportunity cost, cannibalisation, allocated overhead, financing), then build OCF and discount at 10%.',
          given: [
            ['Machinery', '€500,000, straight-line to zero over 3 years, no salvage'],
            ['Land', 'Could sell for €200,000 today; sold for €200,000 at year 3; no tax'],
            ['Contribution', '€400,000 a year, less €50,000 lost on an existing product'],
            ['Fixed costs', '€70,000 incremental (plus €30,000 allocated overheads; total unchanged)'],
            ['Other', 'Market research €40,000 (paid); loan interest €25,000 a year; WC €60,000 at start, recovered year 3'],
            [t`$t$, $r$`, '20%, 10%'],
          ],
          working: [
            t`**EBITDA** $= 400{,}000 - 50{,}000 - 70{,}000 = €280{,}000$`,
            t`**Depreciation** $= 500{,}000/3 = 166{,}666.67$`,
            t`**Taxable profit** $= 113{,}333.33$; tax at 20% $= 22{,}666.67$`,
            t`**OCF** $= 280{,}000 - 22{,}666.67 = €257{,}333.33$`,
            t`**Check:** $(280{,}000 - 166{,}666.67) \times 0.8 + 166{,}666.67 = 90{,}666.67 + 166{,}666.67 = 257{,}333.33$ ✔`,
            t`**Net cash flows:** $t_0$: $-500{,}000 - 200{,}000 - 60{,}000 = -760{,}000$; $t_1$, $t_2$: $257{,}333.33$; $t_3$: $257{,}333.33 + 200{,}000 + 60{,}000 = 517{,}333.33$`,
            t`**NPV at 10%:** $-760{,}000.00 + 233{,}939.39 + 212{,}672.18 + 388{,}680.19 = +€75{,}291.76$`,
          ],
          result: t`NPV **+€75,291.76**. **Accept.**`,
          answer: [
            {
              heading: 'Classifying each item',
              table: {
                columns: ['Item', 'Relevant?', 'Why'],
                rows: [
                  ['Market research €40,000', 'No', 'Sunk: already spent whatever the decision'],
                  ['Machinery €500,000', 'Yes', 'Incremental investment at t0'],
                  ['Depreciation €166,666.67/yr', 'Only its tax shield', "Depreciation isn't cash, but it reduces tax"],
                  ['Land (could sell for €200,000)', 'Yes: opportunity cost', 'Using it means forgoing the €200k sale now; recovered at t3'],
                  ['Contribution €400,000', 'Yes', 'Incremental cash inflow'],
                  ['Lost contribution on the existing product €50,000', 'Yes (negative)', 'Cannibalisation: an incremental side effect'],
                  ['Incremental fixed costs €70,000', 'Yes', 'Only arise because of the project'],
                  ['Allocated overheads €30,000', 'No', "Total overheads don't change; not incremental"],
                  ['Interest €25,000', 'No', 'Financing cost, already in the 10% discount rate'],
                  ['Working capital €60,000', 'Yes', 'Outflow at t0, recovered at t3'],
                ],
              },
            },
            {
              heading: 'Cash flows and NPV at 10%',
              table: {
                columns: ['Time', 'Machine', 'Land', 'WC', 'OCF', 'Net', 'Discount factor', 'PV'],
                rows: [
                  ['0', '−500,000', '−200,000', '−60,000', '—', '−760,000.00', '1.0000', '−760,000.00'],
                  ['1', '', '', '', '257,333.33', '257,333.33', '0.9091', '233,939.39'],
                  ['2', '', '', '', '257,333.33', '257,333.33', '0.8264', '212,672.18'],
                  ['3', '', '+200,000', '+60,000', '257,333.33', '517,333.33', '0.7513', '388,680.19'],
                  ['', '', '', '', '', '', '**NPV**', '**+€75,291.76**'],
                ],
              },
            },
            {
              heading: 'Decision',
              paras: 'NPV > 0, so **accept**.',
              list: [
                'Note that including the sunk cost, overheads and interest would have wrongly reduced the NPV and might have led to rejection.',
                'If the land were wrongly treated as free, the NPV would be overstated by 200,000 − 200,000/1.1³ = €49,737.',
              ],
            },
            {
              heading: 'Marking scheme (20)',
              table: { columns: ['Component', 'Marks'], rows: [['Correct classification of all 10 items with reasons', '7'], ['OCF with depreciation tax shield', '5'], ['Land and WC at t0 and t3', '4'], ['Discounting and NPV', '3'], ['Decision', '1']] },
            },
          ],
          formulas: ['project-cash-flows', 'npv'],
        },
        {
          id: 'v2m5-q2b',
          label: '2(b)',
          marks: 10,
          type: 'essay',
          topics: ['cash-flow-estimation', 'cost-of-capital'],
          prompt: t`Explain why financing costs such as interest are excluded from project cash flows even though they are real costs to the firm.`,
          approach: 'Double counting, separating investment from financing, the tax shield in the WACC, consistency, example.',
          answer: [
            {
              heading: 'Key points',
              list: [
                '**The discount rate already prices the financing:** the WACC (or the required return) reflects what debt and equity holders demand. Subtracting interest from the cash flows and discounting at the WACC double-counts the cost of finance.',
                "**Separates the investment decision from the financing decision:** a project's value comes from its assets' cash flows, not from how it is funded (M&M logic). Financing is evaluated separately.",
                "**The tax benefit of debt** is captured in the after-tax k_d in the WACC, so it isn't added again in the cash flows.",
                '**Consistency:** project cash flows are flows to all capital providers. Equity-only flows (after interest) would need discounting at k_e instead (the flow-to-equity method).',
                '**Example:** the €25,000 interest in part (a).',
              ],
            },
            { heading: 'Marks (10)', paras: 'Double counting 4; investment vs financing separation 3; tax shield in the WACC 2; example 1.' },
          ],
          formulas: ['wacc', 'project-cash-flows'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'v2m5-q3a',
          label: '3(a)',
          marks: 15,
          type: 'calc',
          topics: ['working-capital'],
          prompt: t`A company's most recent accounts show: inventory €180,000; trade receivables €300,000; trade payables €150,000; sales (all on credit) €2,190,000; cost of sales €1,460,000. Assuming 365 days in a year: (i) calculate the inventory days, receivables days, payables days and the cash conversion cycle; (ii) if the company reduced its receivables days to 30 and extended its payables days to 45, what would the new cash conversion cycle be, and how much cash would be released?`,
          approach: 'Inventory and payables days use **cost of sales**; receivables days use **sales**. CCC = inventory days + receivables days − payables days.',
          given: [
            ['Inventory', '€180,000'],
            ['Trade receivables', '€300,000'],
            ['Trade payables', '€150,000'],
            ['Sales (all credit)', '€2,190,000'],
            ['Cost of sales', '€1,460,000'],
          ],
          working: [
            t`**(i) Inventory days** $= \dfrac{180{,}000}{1{,}460{,}000} \times 365 = 45$ days`,
            t`**Receivables days** $= \dfrac{300{,}000}{2{,}190{,}000} \times 365 = 50$ days`,
            t`**Payables days** $= \dfrac{150{,}000}{1{,}460{,}000} \times 365 = 37.5$ days`,
            t`**CCC** $= 45 + 50 - 37.5 = 57.5$ days. The firm finances about two months of operations itself.`,
            t`**(ii) New CCC** $= 45 + 30 - 45 = 30$ days (27.5 days shorter).`,
            t`**Receivables:** new level $= 2{,}190{,}000 \times 30/365 = 180{,}000$. Released: $300{,}000 - 180{,}000 = €120{,}000$ (20 days × €6,000 daily sales).`,
            t`**Payables:** new level $= 1{,}460{,}000 \times 45/365 = 180{,}000$. Extra credit: $180{,}000 - 150{,}000 = €30{,}000$ (7.5 days × €4,000 daily cost of sales).`,
            t`**Total cash released** $= €150{,}000$, which can repay debt (saving interest) or fund investment.`,
          ],
          result: t`(i) **45**, **50**, **37.5** days; CCC **57.5 days**. (ii) New CCC **30 days**; cash released **€150,000**.`,
          answer: [
            {
              heading: 'Marking scheme (15)',
              table: { columns: ['Component', 'Marks'], rows: [['Each of the three day calculations (correct denominators)', '6'], ['CCC', '2'], ['New CCC', '2'], ['Cash released (both parts)', '4'], ['Comment', '1']] },
            },
          ],
          tips: ['Common mistake: using sales instead of cost of sales for inventory and payables days.', 'Common mistake: adding payables days instead of subtracting them.'],
          formulas: ['working-capital'],
        },
        {
          id: 'v2m5-q3b',
          label: '3(b)',
          marks: 15,
          type: 'essay',
          topics: ['working-capital'],
          prompt: t`Describe the trade-off between liquidity and profitability in the management of each component of working capital. What risks might the policies in part (a)(ii) create?`,
          approach: 'Each component: holding more vs holding less. Then the risks of the 30-day/45-day policy.',
          answer: [
            {
              heading: 'Liquidity vs profitability in each component',
              table: {
                columns: ['Component', 'Holding more (liquidity / sales)', 'Holding less (profitability)'],
                rows: [
                  ['Inventory', 'Avoids stock-outs and lost sales; smooth production; bulk discounts', 'Lower storage, insurance and obsolescence costs, less capital tied up (JIT), but vulnerable to supply shocks (Covid, Suez Canal)'],
                  ['Receivables', 'Generous credit attracts customers and raises sales', 'Faster cash, fewer bad debts, lower financing costs, but may lose customers to rivals'],
                  ['Cash', 'A buffer for shocks and opportunities; avoids distress', 'Cash earns little; excess cash invites agency waste'],
                  ['Payables', 'Paying promptly earns early-payment discounts and supplier goodwill', 'Stretching payables is free finance, but costs discounts (often expensive: e.g. 2/10 net 30 ≈ 37% a year), damages relationships, and may breach prompt-payment rules'],
                ],
              },
            },
            {
              heading: 'Risks of the part (a)(ii) policy',
              list: [
                '**30-day credit:** may drive away customers used to 50 days, so sales fall; it may need discounts or factoring.',
                '**45-day payables:** suppliers may raise prices, withdraw discounts, demand cash on delivery, or prioritise other customers. Reputational and legal issues (EU late-payment directive).',
                'The net effect depends on whether the interest saved on €150k exceeds the lost sales and discounts.',
                'Overall: the optimum balances the costs of holding too much working capital against the shortage costs of holding too little.',
              ],
            },
            { heading: 'Marks (15)', paras: '4 components × 2.5; risks of the policy 4; conclusion 1.' },
          ],
          formulas: ['working-capital'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'v2m5-q4a',
          label: '4(a)',
          marks: 10,
          type: 'calc',
          topics: ['dividends'],
          prompt: t`A firm has earnings per share of €3.00, pays a dividend of €1.20 per share and its shares trade at €40. Calculate its dividend yield and payout ratio. What would you expect to happen to the share price and dividend per share after a 3-for-1 stock split? Separately, if a firm with 1 million shares trading at €44 pays a 10% stock dividend, how many shares will be outstanding and what would you expect the share price to be?`,
          approach: 'Yield = DPS/P; payout = DPS/EPS. Splits and stock dividends create more, smaller slices: total value is unchanged.',
          given: [
            ['EPS, DPS, price', '€3.00, €1.20, €40'],
            ['Split', '3-for-1'],
            ['Stock dividend', '10% on 1 million shares at €44'],
          ],
          working: [
            t`**Dividend yield** $= DPS/\text{price} = 1.20/40 = 3\%$`,
            t`**Payout ratio** $= DPS/EPS = 1.20/3.00 = 40\%$`,
            t`**3-for-1 split:** each share becomes three, so the price falls to roughly $40/3 = €13.33$, DPS to €0.40 and EPS to €1.00 (if the total dividend is unchanged). The yield (3%) and payout (40%) are unchanged.`,
            t`**10% stock dividend:** shares $= 1{,}000{,}000 \times 1.10 = 1{,}100{,}000$. Total value is unchanged at $1m \times €44 = €44m$. Expected price $= 44m/1.1m = €40$.`,
            t`Each shareholder's wealth is unchanged (e.g. $100 \times €44 = 110 \times €40 = €4{,}400$).`,
          ],
          result: t`Yield **3%**; payout **40%**. After the split: price ≈ **€13.33**, DPS **€0.40**. Stock dividend: **1,100,000** shares at about **€40**.`,
          answer: [
            { heading: 'Comment', paras: 'No value is created: it\'s just more, smaller slices. Firms may do it for liquidity or affordability (a "trading range"), and it can be a signal.' },
            { heading: 'Marks (10)', paras: 'Yield 1; payout 1; split effects 3; stock dividend shares and price 4; "no value created" 1.' },
          ],
          formulas: ['payout-mechanics'],
        },
        {
          id: 'v2m5-q4b',
          label: '4(b)',
          marks: 10,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`Why do some firms, including some very profitable ones, pay no dividends? Use examples.`,
          approach: 'Four reasons with examples, plus the agency counterpoint.',
          answer: [
            {
              heading: 'Key points',
              list: [
                '**Growth opportunities:** positive-NPV projects exceed internal cash, and retained earnings are the cheapest finance (pecking order, no issue costs). E.g. Amazon, Alphabet until 2024, Tesla.',
                "**Young or loss-making firms** without stable cash flow; avoiding a commitment they couldn't sustain, since a later cut sends a negative signal.",
                '**Tax:** shareholders may prefer capital gains (lower or deferred tax). Clientele effect: growth investors choose these firms.',
                '**Buybacks** as a more flexible alternative (Berkshire Hathaway pays no dividend).',
                '**Constraints:** debt covenants, legal limits (distributable reserves), regulators (banks in 2020).',
                '**Liquidity needs** and financial slack.',
                '**Counterpoint: agency costs.** Investors may worry that retained cash will be wasted, so non-payers need credible investment plans.',
              ],
            },
            { heading: 'Marks (10)', paras: '4 reasons × 2 with examples + counterpoint 2.' },
          ],
        },
        {
          id: 'v2m5-q4c',
          label: '4(c)',
          marks: 10,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`Explain Modigliani and Miller's dividend irrelevance proposition and the assumptions on which it rests.`,
          approach: 'Statement → logic (homemade dividends) → assumptions → real-world link.',
          answer: [
            { heading: 'The proposition (Miller & Modigliani, 1961)', paras: "Given the firm's investment policy, its dividend policy doesn't affect its value. Value is determined by the earning power of its assets and investment decisions, not by how earnings are split between dividends and retention." },
            {
              heading: 'The logic',
              list: [
                'Paying a dividend lowers the share price by the same amount (ex-dividend), so wealth is unchanged.',
                "If the firm pays more and must issue new shares to fund investment, old shareholders' gain in cash equals their loss in value.",
                "**Homemade dividends:** investors wanting cash can sell shares; those wanting less can reinvest dividends. Firms can't do anything investors can't do themselves.",
              ],
            },
            {
              heading: 'Assumptions',
              list: ['Perfect capital markets (no transaction or issue costs).', 'No taxes (or no tax differences between dividends and capital gains).', 'No information asymmetry (dividends carry no signal).', 'Rational investors.', 'Fixed investment policy.', 'No agency costs.'],
            },
            { heading: 'Real-world link', paras: 'Relaxing them brings back taxes, signalling, clienteles, agency and transaction costs, which is why policy matters in practice.' },
            { heading: 'Marks (10)', paras: 'Statement 3; logic/homemade dividends 3; assumptions 3; real-world link 1.' },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'v2m5-q5a',
          label: '5(a)',
          marks: 15,
          type: 'essay',
          topics: ['capital-structure'],
          prompt: t`Describe the main theories of how firms decide on the mix of debt and equity in their capital structure. How applicable are these theories in reality? Use real or hypothetical examples.`,
          approach: 'M&M, trade-off and pecking order, each with evidence for and against, then other real-world factors and a conclusion.',
          answer: [
            {
              heading: 'M&M',
              list: [
                t`(1958) irrelevance: in perfect markets $V_L = V_U$ and $k_e$ rises with leverage.`,
                t`(1963) with taxes: debt adds value, $V_L = V_U + tD$, implying 100% debt.`,
                'In reality no firm is 100% debt, so other forces must matter. M&M is the benchmark that tells us where to look (taxes, distress, information, agency).',
              ],
            },
            {
              heading: 'Trade-off theory',
              list: [
                'Optimal debt balances tax shields against the costs of financial distress.',
                '**Evidence for:** firms with tangible assets and stable profits (utilities, real estate, airlines with aircraft collateral) borrow more; high-R&D/intangible firms borrow less.',
                '**Evidence against:** many very profitable firms (Apple historically, Microsoft, Alphabet) use little debt despite large tax-shield potential, and firms rarely move to their targets.',
              ],
            },
            {
              heading: 'Pecking order',
              list: [
                'Internal funds → debt → equity.',
                '**Evidence for:** equity issues are rare and prices fall when they are announced; profitable firms have lower leverage.',
                "**Evidence against:** young tech firms issue equity early (VC, IPO); it doesn't explain target behaviour.",
              ],
            },
            {
              heading: 'Other real-world factors',
              list: [
                'Market timing (issue equity when prices are high).',
                'Credit ratings (firms target an investment grade such as BBB/A).',
                'Financial slack and flexibility.',
                "Managerial preferences and agency (Jensen's debt discipline in LBOs).",
                'Industry norms.',
                'Debt availability (2008 credit crunch).',
              ],
            },
            { heading: 'Conclusion', paras: 'No single theory explains everything; each explains some firms. Trade-off suits mature firms; pecking order suits firms with high information asymmetry; market timing explains issue clustering.' },
            { heading: 'Marks (15)', paras: 'M&M 3; trade-off with evidence 4; pecking order with evidence 4; other factors and conclusion 4.' },
          ],
          formulas: ['mm-propositions'],
        },
        {
          id: 'v2m5-q5b',
          label: '5(b)',
          marks: 15,
          type: 'essay',
          topics: ['equity-bonds', 'bond-yields'],
          prompt: t`Describe the main features of a bond (for example coupon, maturity, seniority, security, covenants and call provisions) and explain how each feature affects the yield that investors require.`,
          approach: 'For each feature: what it is and its effect on the required yield.',
          answer: [
            {
              heading: 'Bond features and required yields',
              table: {
                columns: ['Feature', 'What it is', 'Effect on required yield'],
                rows: [
                  ['Coupon', 'Fixed (or floating) interest as a % of face value', "A lower coupon means a longer effective duration and more price sensitivity. The coupon doesn't set the yield: the market does"],
                  ['Maturity', 'Date the principal is repaid', 'Longer maturity usually means a higher yield (term premium, interest rate risk, inflation uncertainty)'],
                  ['Seniority', 'Ranking in liquidation (senior vs subordinated/junior)', 'Subordinated debt means a higher yield (lower recovery)'],
                  ['Security', 'Secured on specific assets (mortgage bonds) vs unsecured debentures', 'Secured means a lower yield'],
                  ['Covenants', 'Restrictions on the issuer (dividend limits, leverage caps, minimum interest cover)', 'Stronger covenants mean a lower yield (they protect bondholders from risk-shifting and asset stripping)'],
                  ['Call provision', 'Issuer can redeem early at a call price', 'Callable means a higher yield: the issuer will call when rates fall, so investors face reinvestment risk and capped upside'],
                  ['Convertibility / put', 'Investor can convert to shares or sell back', 'Lower yield: investors pay for the option'],
                  ['Credit rating / issuer risk', 'Default risk (AAA → junk)', 'Lower rating means a higher yield (credit spread)'],
                  ['Currency / liquidity / tax', 'Currency of issue, how easily traded, tax status', 'Illiquid or foreign-currency bonds need higher yields'],
                ],
              },
            },
            { heading: 'Marks (15)', paras: 'About 2 marks per feature for 6+ features (definition + yield effect), plus 3 for linking yield to risk overall.' },
          ],
          formulas: ['bond-pricing'],
        },
      ],
    },
  ],
};
