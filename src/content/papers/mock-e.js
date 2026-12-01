import { t } from '../../lib/tag.js';

/**
 * Predicted Paper E — the gap paper. Laid out like May 2022: the six staples
 * are all here, but the calculations are on material the course teaches and
 * the papers have never examined (time value of money, bond pricing, project
 * cash flows, two-stage DDM).
 */
export default {
  kind: 'paper',
  group: 'mocks',
  id: 'mock-e',
  title: 'Mock Exam E (gap paper)',
  short: 'Mock E',
  accent: 'production',
  summary: t`**Laid out like May 2022.** The six topics that come up every year are all here, but the calculations are on material the course teaches and the papers have never examined: the **time value of money**, **bond pricing**, **project cash flows** and a **two-stage dividend discount model**. Each answer has the full working, a **marking guide** and common mistakes.`,
  meta: [
    ['Status', 'Predicted mock exam (not a real paper), December 2026'],
    ['Format', '2 hours, closed book, non-programmable calculator'],
    ['Rubric', 'Answer Question 1 (compulsory, 40 marks) and TWO of Questions 2–5 (30 marks each). Total 100.'],
  ],
  timing: t`About **48 minutes on Question 1** and **36 minutes on each optional question**.`,
  questions: [
    /* ------------------------------------------------------------------ Q1 */
    {
      number: 1,
      compulsory: true,
      parts: [
        {
          id: 'mocke-q1a',
          label: '1(a)',
          marks: 15,
          type: 'essay',
          topics: ['business-forms', 'governance'],
          prompt: t`Describe the main forms of business organisation. Why does the separation of ownership and control in a public limited company give rise to agency problems? Give examples.`,
          approach: 'A short table of the forms (features, pros, cons), then focus on the PLC: why separation creates agency problems, the forms they take, and examples.',
          answer: [
            {
              heading: 'Main forms of business organisation',
              table: {
                columns: ['Form', 'Features', 'Advantages', 'Disadvantages', 'Example'],
                rows: [
                  ['Sole trader', 'One owner who runs the business; not a separate legal entity', 'Simple, cheap; owner keeps all profit and full control', '**Unlimited liability**; hard to raise capital; ends with the owner', 'A local café or plumber'],
                  ['Partnership', 'Two or more owners sharing profits under a partnership agreement', 'Pooled skills and capital; simple', 'Unlimited (joint) liability; disputes between partners', 'Law and accountancy firms'],
                  ['Private limited company (Ltd)', 'Separate legal entity; shares not publicly traded', '**Limited liability**; continuity', 'Shares hard to sell; limited capital', 'Most Irish family businesses'],
                  ['Public limited company (PLC)', 'Shares traded on a stock exchange; many shareholders', 'Limited liability; access to large amounts of capital; shares easy to sell', 'Disclosure and regulation; **separation of ownership and control**', 'CRH, Ryanair, Kerry Group'],
                  ['Other forms', 'Co-operatives, B Corps, social enterprises, state-owned bodies', 'Pursue member, social or public goals', 'Harder to raise external equity; may lack profit discipline', 'Credit unions; Patagonia (B Corp); ESB'],
                ],
              },
            },
            {
              heading: 'Why separation creates agency problems',
              list: [
                'In a PLC the **owners** (shareholders, the principals) are many and dispersed; **control** is delegated to professional managers (the agents).',
                '**Different objectives:** shareholders want long-term value; managers may want higher pay, perks, status, an easy life and job security.',
                '**Asymmetric information:** managers know far more about the business than shareholders, who cannot observe effort or decisions directly.',
                '**Free-rider problem:** each small shareholder gains little from monitoring, so nobody monitors properly.',
                'Managers own only a small fraction of the shares, so they bear only a small part of the cost of their decisions (Jensen & Meckling).',
              ],
            },
            {
              heading: 'Forms the problem takes, with examples',
              list: ['**Excessive pay and perks:** corporate jets, large bonuses unrelated to performance (shareholder revolts over CEO pay at many FTSE firms).', '**Empire building:** value-destroying acquisitions to run a bigger company (e.g. RBS\'s 2007 takeover of ABN AMRO).', '**Short-termism:** cutting R&D or maintenance to hit quarterly targets.', '**Excessive risk-taking or risk avoidance:** depending on pay structure.', '**Fraud and earnings manipulation:** Enron, Wirecard.', '**Entrenchment:** resisting takeovers that would benefit shareholders.'],
            },
            {
              heading: 'Brief note on remedies',
              list: ['Agency costs (monitoring, bonding, residual loss) are reduced by independent boards, performance pay, shareholder activism, takeovers, debt and disclosure, but never removed entirely.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Forms of business: features, pros and cons', '5'], ['Why separation creates agency problems', '5'], ['Examples of agency problems', '4'], ['Mention of agency costs / remedies', '1']] } },
          ],
          formulas: [],
        },
        {
          id: 'mocke-q1b',
          label: '1(b)',
          marks: 15,
          type: 'essay',
          topics: ['working-capital'],
          prompt: t`What is the cash conversion cycle? Describe how a firm could shorten its cash conversion cycle, and the risks of doing so. Use examples.`,
          answer: [
            {
              heading: 'Definition',
              list: [
                'The **cash conversion cycle (CCC)** is the number of days between paying suppliers for inputs and receiving cash from customers: how long cash is tied up in operations.',
                t`$CCC = \text{inventory days} + \text{receivable days} - \text{payable days}$`,
                t`Inventory days $= \frac{\text{inventory}}{\text{cost of sales}} \times 365$; receivable days $= \frac{\text{receivables}}{\text{sales}} \times 365$; payable days $= \frac{\text{payables}}{\text{cost of sales}} \times 365$.`,
                'A shorter CCC means less cash tied up, so less financing is needed. Supermarkets and Amazon have **negative** CCCs; construction firms and manufacturers have long ones.',
              ],
            },
            {
              heading: 'How to shorten it, and the risks',
              table: {
                columns: ['Lever', 'How', 'Risks'],
                rows: [
                  ['**Reduce inventory days**', 'Just-in-time ordering (Toyota), better demand forecasting, selling off slow stock, made-to-order production (Dell)', '**Stock-outs** and lost sales; supply-chain disruption leaves no buffer (shortages during Covid and the 2021 chip crisis hit just-in-time car makers)'],
                  ['**Reduce receivable days**', 'Shorter credit terms, early-payment discounts, credit checks, chasing late payers, invoice factoring', 'Lost customers to competitors offering credit; cost of discounts and factoring fees'],
                  ['**Increase payable days**', 'Negotiate longer terms with suppliers, pay on the last allowed day, supply-chain finance', 'Lost early-payment discounts; damaged supplier relationships, worse prices or supply priority; reputational and regulatory risk (e.g. criticism of large retailers paying small suppliers late; Carillion\'s use of supply-chain finance before its 2018 collapse)'],
                ],
              },
            },
            {
              heading: 'Evaluation',
              list: ['Shortening the CCC improves liquidity and frees cash, but too aggressive a policy trades **profitability and resilience** for efficiency.', 'The right length depends on the industry and the firm\'s bargaining power; compare with peers rather than minimising at all costs.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Definition and formula', '3'], ['Ways to shorten: inventory, receivables, payables', '6'], ['Risks of each', '4'], ['Examples and evaluation', '2']] } },
          ],
          tips: ['Common mistake: saying a firm should "increase receivable days" to shorten the cycle. Receivable and inventory days go down; payable days go up.'],
          formulas: ['working-capital'],
        },
        {
          id: 'mocke-q1c',
          label: '1(c)',
          marks: 10,
          type: 'essay',
          topics: ['cost-of-capital'],
          prompt: t`Why do investors and firms calculate a firm's weighted average cost of capital?`,
          answer: [
            {
              heading: 'What the WACC is',
              list: [t`$WACC = \frac{E}{V}r_E + \frac{D}{V}r_D(1 - T)$: the average return required by all the firm's investors, weighted by the market values of debt and equity, with the tax saving on interest.`, 'It is the **opportunity cost** of the firm\'s capital: what investors could earn elsewhere on investments of the same risk.'],
            },
            {
              heading: 'Why firms calculate it',
              list: ['**Discount rate / hurdle rate** for NPV of new projects with the same risk as the existing business: accept only if returns exceed the WACC.', '**Valuing the firm** or a division: discount free cash flows at the WACC (e.g. in acquisitions).', '**Performance measurement:** economic value added (EVA) = return on capital minus WACC; divisions earning less than the WACC destroy value.', '**Capital structure decisions:** seeing how changing the debt/equity mix affects the cost of capital (M&M, trade-off).', '**Regulation:** regulators set allowed returns for utilities (e.g. electricity networks) using a WACC.'],
            },
            {
              heading: 'Why investors calculate it',
              list: ['To **value the company** (DCF valuation) and decide whether the share price is too high or too low.', 'To judge whether management is creating value: is return on invested capital above the WACC?', 'To assess risk and compare firms; lenders use it to understand the firm\'s financing.'],
            },
            { heading: 'Limitation', list: ['It is right only for average-risk projects; riskier or safer projects need a project-specific rate.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Definition / opportunity cost', '2'], ['Firm reasons (3+)', '4'], ['Investor reasons (2+)', '3'], ['Limitation', '1']] } },
          ],
          formulas: ['wacc'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'mocke-q2a',
          label: '2(a)',
          marks: 15,
          type: 'calc',
          topics: ['time-value'],
          prompt: t`A graduate saves €400 at the end of every month for 30 years. Her savings account pays interest of 6% a year, compounded monthly. **(i)** How much will she have at the end of the 30 years? **(ii)** What is the effective annual interest rate on the account? **(iii)** At the end of the 30 years she wants to use her savings to fund a fixed annual income forever. If interest rates are then 4% a year, how much could she receive each year?`,
          approach: t`Monthly problem: use the **monthly** rate $6\%/12 = 0.5\%$ and $n = 30 \times 12 = 360$ months. Payments at the end of each month → ordinary annuity.`,
          given: [
            ['Payment', '€400 at the end of each month'],
            [t`$r$ (monthly)`, '0.5%'],
            [t`$n$`, '360 months'],
          ],
          working: [
            t`**(i) Future value of an annuity:** $FV = C \times \dfrac{(1+r)^n - 1}{r}$`,
            t`$1.005^{360} = 6.0226$, so $FV = 400 \times \dfrac{6.0226 - 1}{0.005} = 400 \times 1{,}004.52 = €401{,}806$`,
            t`**(ii) Effective annual rate:** $EAR = (1 + 0.005)^{12} - 1 = 6.17\%$`,
            t`**(iii) Perpetuity:** $PV = \dfrac{C}{r} \Rightarrow C = PV \times r = 401{,}806 \times 0.04 = €16{,}072$ a year`,
          ],
          result: t`(i) **€401,806**; (ii) EAR **6.17%**; (iii) **€16,072 a year** forever.`,
          answer: [
            {
              heading: 'Points to note',
              list: ['She pays in only €400 × 360 = €144,000; the other €257,806 is interest: the power of compounding over long periods.', 'The EAR (6.17%) exceeds the APR (6%) because interest is credited monthly and itself earns interest.', 'The perpetuity is in **nominal** euros: with 2% inflation, its purchasing power halves in about 35 years. A growing perpetuity would protect her real income but pay less at first: at g = 2%, $C_1 = 401{,}806 \\times (0.04 - 0.02) = €8{,}036$.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Monthly rate and number of periods', '2'], ['FV annuity formula and answer', '5'], ['EAR', '3'], ['Perpetuity payment', '4'], ['Brief comment', '1']] } },
          ],
          tips: ['Common mistakes: using 6% and 30 periods for monthly payments; using the PV annuity formula instead of the FV formula in (i).'],
          formulas: ['time-value', 'ear-annuity-payment'],
        },
        {
          id: 'mocke-q2b',
          label: '2(b)',
          marks: 15,
          type: 'essay',
          topics: ['macro', 'bond-yields', 'valuation'],
          prompt: t`Explain how an increase in interest rates by the European Central Bank would affect the present value of future cash flows, and therefore the prices of bonds and shares. Use examples.`,
          answer: [
            {
              heading: 'Effect on present values',
              list: [t`Every asset is worth the PV of its future cash flows: $PV = \sum \frac{C_t}{(1+r)^t}$.`, 'An ECB rate rise raises the **risk-free rate** and so the return investors require on all assets (in the CAPM, $r_E = r_f + \\beta \\times MRP$ rises with $r_f$).', 'A higher discount rate means a **lower PV** for the same cash flows. The further away the cash flow, the bigger the fall: €100 in 1 year at 2% is worth €98.04 and at 4% €96.15 (−2%); €100 in 20 years falls from €67.30 to €45.64 (−32%).'],
            },
            {
              heading: 'Bonds',
              list: ['Fixed coupons are worth less when new bonds offer higher yields, so **existing bond prices fall** until their yield matches the market.', '**Long-term bonds fall most** (more distant cash flows; longer duration).', 'Example: when the ECB raised its deposit rate from −0.5% to 4% in 2022–23, long-dated euro government bonds issued at near-zero coupons lost a large share of their value; Austria\'s 100-year bond fell by more than half.', 'New bonds are issued at higher coupons, raising firms\' and governments\' borrowing costs.'],
            },
            {
              heading: 'Shares',
              list: [
                t`Higher required returns lower share values: in the Gordon model $P_0 = \frac{D_1}{r - g}$, a rise in $r$ reduces $P_0$, strongly when $g$ is high.`,
                'Cash flows may also fall: higher borrowing costs, weaker consumer demand, a stronger euro hurting exporters.',
                '**Growth shares** (tech, biotech) with most of their value far in the future fall the most (the Nasdaq fell about a third in 2022).',
                '**Income/value shares** fall less; **banks** may gain from wider lending margins (European bank shares rose in 2022–23).',
                '**Property** and highly indebted firms are hit hard (higher refinancing costs and discount rates; e.g. falls in listed property companies).',
              ],
            },
            {
              heading: 'Evaluation',
              list: ['Markets react to **unexpected** changes: if a rate rise was already expected, prices may already reflect it.', 'If the rise successfully lowers inflation, long-term yields may fall later, partly reversing the effect.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['PV logic: higher discount rate lowers value', '4'], ['Bonds: price falls, maturity effect, example', '5'], ['Shares: discount rate and cash flow effects, growth vs value, example', '5'], ['Evaluation (expectations)', '1']] } },
          ],
          formulas: ['time-value', 'bond-pricing', 'gordon-growth'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'mocke-q3a',
          label: '3(a)',
          marks: 5,
          type: 'calc',
          topics: ['equity-bonds', 'bond-yields'],
          prompt: t`A company has issued a 5-year bond with a face value of €1,000 and an annual coupon of 4%. **(a)** What is the price of the bond if its yield to maturity is 6%?`,
          working: [
            t`**Coupon:** $4\% \times 1{,}000 = €40$ a year for 5 years`,
            t`**Formula:** $P = C \times \dfrac{1 - (1+y)^{-n}}{y} + \dfrac{F}{(1+y)^n}$`,
            t`**PV of coupons:** $40 \times \dfrac{1 - 1.06^{-5}}{0.06} = 40 \times 4.2124 = €168.49$`,
            t`**PV of face value:** $\dfrac{1{,}000}{1.06^5} = €747.26$`,
            t`**Price:** $168.49 + 747.26 = €915.75$`,
          ],
          result: t`Price **€915.75** (a discount to par).`,
          answer: [{ heading: 'Marking guide (5)', table: { columns: ['Element', 'Marks'], rows: [['Formula with correct coupon', '2'], ['PV of coupons and face value', '2'], ['Price', '1']] } }],
          formulas: ['bond-pricing'],
        },
        {
          id: 'mocke-q3b',
          label: '3(b)',
          marks: 10,
          type: 'calc',
          topics: ['equity-bonds', 'bond-yields'],
          prompt: t`**(b)** What is the price of the bond if its yield to maturity is 3%? Explain why the bond trades at a discount in (a) and at a premium in (b).`,
          working: [
            t`**PV of coupons:** $40 \times \dfrac{1 - 1.03^{-5}}{0.03} = 40 \times 4.5797 = €183.19$`,
            t`**PV of face value:** $\dfrac{1{,}000}{1.03^5} = €862.61$`,
            t`**Price:** $183.19 + 862.61 = €1{,}045.80$`,
            t`**Check:** at a 4% yield (= coupon) the price would be exactly €1,000`,
          ],
          result: t`Price **€1,045.80** (a premium to par).`,
          answer: [
            {
              heading: 'Why a discount in (a) and a premium in (b)',
              list: ['**(a) Coupon 4% < yield 6%:** the bond pays less interest than investors can get on similar new bonds, so they will only buy it for less than face value. The price falls until the coupons **plus the gain** from €915.75 rising to €1,000 at maturity give a 6% return.', '**(b) Coupon 4% > yield 3%:** the bond pays more than the market requires, so investors pay more than face value. The **loss** from €1,045.80 falling to €1,000 at maturity offsets the extra coupon, giving a 3% return.', 'General rule: price and yield move in **opposite** directions; coupon = yield gives par.'],
            },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Price at 3%', '4'], ['Discount explained', '3'], ['Premium explained', '3']] } },
          ],
          formulas: ['bond-pricing'],
        },
        {
          id: 'mocke-q3c',
          label: '3(c)',
          marks: 15,
          type: 'essay',
          topics: ['equity-bonds', 'capital-structure'],
          prompt: t`**(c)** From the company's perspective, what are the advantages and disadvantages of issuing bonds rather than shares?`,
          answer: [
            {
              heading: 'Advantages of bonds',
              list: ['**Tax shield:** interest is tax-deductible, dividends are not, so the after-tax cost of debt is lower: $r_D(1 - T)$.', '**Cheaper:** bondholders take less risk (fixed claim, paid first), so they require a lower return than shareholders.', '**No dilution of control:** bondholders do not vote; existing owners keep control and all upside.', '**No negative signal:** issuing shares often signals overvaluation and the price falls (pecking order); debt avoids this.', '**Lower issue costs** than an equity offering.', '**Discipline:** fixed payments reduce managers\' scope to waste free cash flow.', '**Fixed cost in nominal terms**, so inflation erodes its real value.', 'Example: large firms such as CRH and Apple issue bonds cheaply when interest rates are low.'],
            },
            {
              heading: 'Disadvantages of bonds',
              list: ['**Fixed obligation:** interest and principal must be paid whatever profits are; missing a payment means default.', '**Financial distress and bankruptcy risk** rise with debt, with direct and indirect costs (lost customers, suppliers, staff).', '**Covenants** restrict dividends, further borrowing, asset sales and investment.', '**Refinancing risk:** the bond must be repaid or rolled over at maturity, perhaps when rates are higher (as in 2022–23).', '**Higher risk for shareholders:** more leverage raises the cost of equity (M&M Proposition II) and earnings volatility.', '**Agency costs of debt:** risk shifting and under-investment.', 'Requires a credit rating and regular disclosure; less suitable for young, loss-making or intangible-heavy firms with no profits to shield.'],
            },
            {
              heading: 'Conclusion',
              list: ['Trade-off theory: bonds suit profitable, stable firms with tangible assets (utilities, property); equity suits risky growth firms (tech start-ups). Most firms use a mix.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Advantages (4+ explained)', '6'], ['Disadvantages (4+ explained)', '6'], ['Examples and conclusion', '3']] } },
          ],
          tips: ['Answer from the **company\'s** perspective only: the investor view is a different question.'],
          formulas: ['mm-propositions'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'mocke-q4a',
          label: '4(a)',
          marks: 20,
          type: 'calc',
          topics: ['capital-budgeting', 'cash-flow-estimation'],
          prompt: t`Shannon Foods is considering a new production line. The equipment costs €900,000 and will be depreciated on a straight-line basis to zero over 4 years. It is expected to be sold for €100,000 at the end of year 4; any difference between the sale price and book value is taxable. Revenue in year 1 is expected to be €600,000, rising by 3% a year thereafter, and operating costs will be 55% of revenue. The project requires €60,000 of working capital at the start, which will be recovered at the end of year 4. The firm has already spent €40,000 on a market study for the project, and plans to finance the equipment with a bank loan on which interest will be €54,000 a year. The tax rate is 20% and the discount rate is 10%. **(a)** Calculate the project's cash flows and its NPV. Should Shannon Foods invest?`,
          approach: t`**Exclude** the €40,000 study (sunk) and the €54,000 interest (financing: already in the discount rate). Operating cash flow $= (R - C - Dep)(1 - T) + Dep$. Book value at year 4 is zero, so the whole €100,000 sale price is taxable.`,
          given: [
            ['Equipment', '€900,000; straight-line to zero over 4 years; sold for €100,000 at year 4'],
            ['Revenue', '€600,000 in year 1, +3% a year'],
            ['Operating costs', '55% of revenue'],
            ['Working capital', '€60,000 at start, recovered at year 4'],
            [t`$T$, $r$`, '20%, 10%'],
          ],
          working: [
            t`**Depreciation:** $900{,}000 / 4 = €225{,}000$ a year`,
            t`**Year 1:** $R = 600{,}000$; $C = 330{,}000$; $EBIT = 600{,}000 - 330{,}000 - 225{,}000 = 45{,}000$; tax $9{,}000$; $OCF = 36{,}000 + 225{,}000 = €261{,}000$`,
            t`**Year 2:** $R = 618{,}000$; $C = 339{,}900$; $EBIT = 53{,}100$; tax $10{,}620$; $OCF = €267{,}480$`,
            t`**Year 3:** $R = 636{,}540$; $C = 350{,}097$; $EBIT = 61{,}443$; tax $12{,}289$; $OCF = €274{,}154$`,
            t`**Year 4:** $R = 655{,}636$; $C = 360{,}600$; $EBIT = 70{,}036$; tax $14{,}007$; $OCF = €281{,}029$`,
            t`**After-tax salvage:** $100{,}000 - 0.20 \times (100{,}000 - 0) = €80{,}000$`,
            t`**Total cash flows:** year 0: $-900{,}000 - 60{,}000 = -€960{,}000$; year 1: €261,000; year 2: €267,480; year 3: €274,154; year 4: $281{,}029 + 80{,}000 + 60{,}000 = €421{,}029$`,
            t`**Discounted at 10%:** $-960{,}000 + \dfrac{261{,}000}{1.1} + \dfrac{267{,}480}{1.1^2} + \dfrac{274{,}154}{1.1^3} + \dfrac{421{,}029}{1.1^4}$`,
            t`$= -960{,}000 + 237{,}273 + 221{,}058 + 205{,}976 + 287{,}568 = -€8{,}125$`,
          ],
          result: t`NPV **≈ −€8,125**: **reject**, though only narrowly (IRR ≈ 9.6%, just below the 10% cost of capital).`,
          answer: [
            {
              heading: 'Cash-flow table (€)',
              table: {
                columns: ['', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
                rows: [
                  ['Revenue', '', '600,000', '618,000', '636,540', '655,636'],
                  ['Operating costs (55%)', '', '(330,000)', '(339,900)', '(350,097)', '(360,600)'],
                  ['Depreciation', '', '(225,000)', '(225,000)', '(225,000)', '(225,000)'],
                  ['EBIT', '', '45,000', '53,100', '61,443', '70,036'],
                  ['Tax (20%)', '', '(9,000)', '(10,620)', '(12,289)', '(14,007)'],
                  ['Add back depreciation', '', '225,000', '225,000', '225,000', '225,000'],
                  ['**Operating cash flow**', '', '261,000', '267,480', '274,154', '281,029'],
                  ['Equipment / after-tax salvage', '(900,000)', '', '', '', '80,000'],
                  ['Working capital', '(60,000)', '', '', '', '60,000'],
                  ['**Total cash flow**', '**(960,000)**', '**261,000**', '**267,480**', '**274,154**', '**421,029**'],
                  ['Discount factor (10%)', '1.0000', '0.9091', '0.8264', '0.7513', '0.6830'],
                  ['**PV**', '(960,000)', '237,273', '221,058', '205,976', '287,568'],
                ],
              },
            },
            {
              heading: 'Decision',
              list: ['NPV is negative (about −€8,000), so on these forecasts the project earns slightly less than the 10% cost of capital: **do not invest**.', 'But it is very close to break-even (less than 1% of the investment): a small improvement in revenue growth, costs or salvage value would make it positive. Sensitivity analysis and the strategic value of the line (e.g. future expansion options) should be considered before a final decision.'],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Depreciation and revenue/cost projections', '3'], ['Tax and operating cash flows (4 years)', '6'], ['After-tax salvage value', '2'], ['Working capital outflow and recovery', '2'], ['Sunk cost and interest correctly excluded', '2'], ['Discounting and NPV', '3'], ['Decision with comment', '2']] } },
          ],
          tips: ['Common mistakes: including the €40,000 study or the €54,000 interest; forgetting to add depreciation back; not taxing the salvage value; forgetting to recover working capital in year 4.'],
          formulas: ['project-cash-flows', 'npv'],
        },
        {
          id: 'mocke-q4b',
          label: '4(b)',
          marks: 10,
          type: 'essay',
          topics: ['cash-flow-estimation'],
          prompt: t`**(b)** Explain how you treated the market study, the loan interest and the depreciation in your answer to (a), and why.`,
          answer: [
            {
              heading: 'Market study (€40,000): excluded',
              list: ['It is a **sunk cost**: already spent and cannot be recovered whether or not the project goes ahead.', 'Only **incremental** cash flows (those that change because of the decision) are relevant. Including it would wrongly penalise the project.'],
            },
            {
              heading: 'Loan interest (€54,000 a year): excluded',
              list: ['Interest is a **financing** cash flow, not an operating one.', 'The cost of finance is already captured in the **discount rate** (the 10% cost of capital / WACC, which includes the after-tax cost of debt). Deducting interest as well would **double-count** it.', 'This keeps the investment decision separate from the financing decision.'],
            },
            {
              heading: 'Depreciation (€225,000 a year): deducted for tax, then added back',
              list: ['Depreciation is **not a cash flow**: the cash was spent at year 0 when the equipment was bought.', 'But it is tax-deductible, so it reduces tax by $T \\times Dep = 0.20 \\times 225{,}000 = €45{,}000$ a year (the **depreciation tax shield**).', 'So it is deducted to calculate tax, then added back to get the operating cash flow. Because the equipment is depreciated to zero, the whole sale price is a taxable gain.'],
            },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Market study: sunk cost, excluded', '3'], ['Interest: financing, in discount rate, excluded', '3'], ['Depreciation: non-cash, tax shield, added back', '4']] } },
          ],
          formulas: ['project-cash-flows'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'mocke-q5a',
          label: '5(a)',
          marks: 15,
          type: 'calc',
          topics: ['valuation'],
          prompt: t`Burren Pharma has just paid a dividend of €2.00 per share. Dividends are expected to grow by 8% a year for the next two years and by 3% a year after that. If shareholders require a return of 10%, what is the value of a Burren Pharma share according to the dividend discount model? Why is the result very sensitive to the long-term growth rate?`,
          approach: t`"Just paid" → €2.00 is **D₀**. Grow it to D₁ and D₂ at 8%, then D₃ at 3%. The terminal value at year 2 uses **D₃**, and must be discounted back 2 years.`,
          working: [
            t`**Dividends:** $D_1 = 2.00 \times 1.08 = €2.16$; $D_2 = 2.16 \times 1.08 = €2.3328$; $D_3 = 2.3328 \times 1.03 = €2.4028$`,
            t`**Terminal value at year 2:** $P_2 = \dfrac{D_3}{r - g} = \dfrac{2.4028}{0.10 - 0.03} = €34.33$`,
            t`**Value today:** $P_0 = \dfrac{D_1}{1.10} + \dfrac{D_2 + P_2}{1.10^2} = \dfrac{2.16}{1.10} + \dfrac{2.3328 + 34.33}{1.21}$`,
            t`$= 1.96 + 30.30 = €32.26$`,
          ],
          result: t`Value per share **≈ €32.26**.`,
          answer: [
            {
              heading: 'Why so sensitive to long-term growth',
              list: [
                'The terminal value (€34.33 at year 2, worth €28.37 today) makes up about **88%** of the share\'s value.',
                t`In $P = \frac{D}{r - g}$ the denominator $r - g$ is small (7%), so a small change in $g$ changes it by a large proportion.`,
                t`At $g = 2\%$ the value falls to about €28.47 (−12%); at $g = 4\%$ it rises to about €37.31 (+16%). A one-point change moves the price by more than 10%.`,
                'As $g$ approaches $r$, the value tends to infinity: the model breaks down (and $g$ cannot exceed long-run economic growth forever).',
                'So DDM valuations depend heavily on an uncertain long-term assumption; analysts should test a range of growth and discount rates.',
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['D₁, D₂, D₃ from D₀', '3'], ['Terminal value using D₃', '3'], ['Discounting and P₀', '4'], ['Sensitivity explanation (with illustration)', '5']] } },
          ],
          tips: ['Common mistakes: using €2.00 as D₁; computing the terminal value with D₂; forgetting to discount the terminal value back two years.'],
          formulas: ['multi-stage-ddm', 'gordon-growth'],
        },
        {
          id: 'mocke-q5b',
          label: '5(b)',
          marks: 15,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`**(b)** Why do many young, fast-growing firms pay no dividends, while mature firms pay regular dividends? Refer to Modigliani and Miller's dividend irrelevance argument in your answer.`,
          answer: [
            {
              heading: 'M&M dividend irrelevance (1961)',
              list: ['In perfect markets (no taxes, transaction costs or information asymmetry), firm value depends only on its **investment policy**, not on how it splits earnings between dividends and retention.', 'A shareholder who wants cash can create a **homemade dividend** by selling shares; one who does not can reinvest a dividend.', 'So paying or not paying dividends does not change shareholder wealth, **provided investment is unchanged**. Differences in practice must come from market imperfections.'],
            },
            {
              heading: 'Why young, fast-growing firms pay no dividends',
              list: ['**Many positive-NPV projects:** retaining earnings funds growth; paying dividends would force them to raise expensive external finance.', '**Raising equity is costly** (issue costs, underpricing, negative signal), and debt is hard to obtain without stable cash flows: the **pecking order** says use internal funds first.', '**Uncertain cash flows:** they cannot commit to a regular dividend they might have to cut.', '**Investor clientele:** their investors want capital gains (often taxed more favourably), not income.', 'Examples: Amazon paid no dividend for decades; Alphabet paid its first dividend only in 2024; Tesla pays none.'],
            },
            {
              heading: 'Why mature firms pay regular dividends',
              list: ['**Fewer growth opportunities** and strong, stable cash flows: excess cash beyond positive-NPV projects should be returned.', '**Agency costs of free cash flow** (Jensen): paying out cash stops managers wasting it on empire building.', '**Signalling:** a stable, rising dividend shows confidence in future earnings (Lintner smoothing); cuts are punished.', '**Clienteles:** pension funds, retirees and income funds want regular income.', 'Examples: utilities (ESB, National Grid), consumer staples (Unilever, Procter & Gamble) and banks.'],
            },
            {
              heading: 'Linking back to M&M',
              list: ['Both behaviours are consistent with M&M\'s key point: **investment policy comes first**. Growth firms retain because they have valuable projects; mature firms pay out because they don\'t.', 'Market imperfections (taxes, issue costs, information asymmetry, agency) explain why the **form** of payout matters in practice.', 'Firms often move along a **life cycle**: no dividends → buybacks → regular dividends (e.g. Apple began paying dividends in 2012, Meta in 2024).'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['M&M irrelevance and homemade dividends', '3'], ['Why growth firms pay none (3+ reasons, example)', '5'], ['Why mature firms pay (3+ reasons, example)', '5'], ['Link back to M&M / life cycle', '2']] } },
          ],
          formulas: ['payout-mechanics'],
        },
      ],
    },
  ],
};
