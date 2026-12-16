import { t } from '../lib/tag.js';

/**
 * Calculation Practice (16 December 2026): 15 maths questions covering every
 * calculation the course teaches, ordered from most to least likely to be
 * examined, with a trend briefing at the top (rendered from `intro`).
 * All numbers verified in Python.
 */
export default {
  kind: 'paper',
  practice: true,
  group: 'ref',
  id: 'calc-practice',
  title: 'Calculation Practice',
  short: 'Calc Practice',
  accent: 'cost',
  summary: t`**15 calculation questions** covering every type of maths the course teaches, **most likely first**. The briefing below shows which calculations have been examined, which haven't yet, and how likely each is this year. Then work each question with a calculator before opening the answer (full working, the result and the traps).`,
  timing: t`Exam pace is about **1.2 minutes per mark**: a 15-mark calculation should take about 18 minutes.`,
  intro: [
    {
      id: 'brief-shown',
      title: 'What has been examined',
      blocks: [
        {
          paras: [t`Calculations appear **only in the optional questions** (never in Question 1), and only since the papers went back to closed book:`],
          table: {
            columns: ['Paper', 'Calculations', 'Marks'],
            rows: [
              ['**April 2020**', 'None (all essays)', '0'],
              ['**May 2021**', 'None (all essays)', '0'],
              ['**May 2022**', 'Q3: **cost of debt and equity (5) + WACC (10)**; Q5(a): **NPV** with tax, depreciation, salvage and working capital (15)', '30'],
              ['**December 2024**', 'Q2(a): **WACC** with "recently paid" dividend and cost of equity as the average of two methods', '10'],
              ['**December 2025**', 'Q4(a): **WACC** (15); Q5(c): **two-stage DDM** (10)', '25'],
            ],
          },
        },
        {
          heading: 'The patterns',
          list: [
            t`**WACC is on every closed-book paper (3 out of 3)** and always looks the same: a bond trading **below par**, shares with a **beta** (CAPM), a **dividend and growth rate** (dividend growth model) and a **tax rate**. Only the trap changes: "expected" vs "recently paid", or "average of the two methods".`,
            t`**One new calculation type joins each year:** NPV in 2022, a DDM in 2025. The next new one is most likely another lecture worked example that hasn't been used yet.`,
            t`**Calculations are worth 10–30 of the 100 marks**, so one optional question will probably contain a calculation and the rest will be essays.`,
            t`**The style:** an Irish firm, the **ISEQ** as the market, euros, round numbers, every input given in the question. No Excel-only methods (an IRR has never been asked for, because it needs trial and error).`,
          ],
        },
      ],
    },
    {
      id: 'brief-predict',
      title: 'What might come up this year',
      blocks: [
        {
          paras: [t`Ranked by likelihood. Topics that have been examined only as **essays**, and have a worked example in the lectures, are the most likely candidates for a first calculation.`],
          table: {
            columns: ['Calculation', 'Examined so far', 'Likelihood', 'Why', 'Practise'],
            rows: [
              ['**WACC** (CAPM + DGM + market weights)', '3 of 3 closed-book papers', '**Very high**', 'Every year since 2022', 'Q1, Q2'],
              ['**Dividend discount model** (two-stage, constant growth, plowback)', '2025', '**High**', 'New in 2025, and the DDM is also half of every WACC', 'Q3, Q4'],
              ['**NPV with relevant cash flows**', '2022', '**High**', 'Cash-flow essays on each of the last three papers', 'Q5'],
              ['**IRR / payback / discounted payback / PI**', 'Essays only (5 of 5 papers)', 'Medium', 'Most-asked essay with no calculation yet; payback and PI are quick to set', 'Q6, Q7'],
              ['**CAPM and the SML** (required return, over/underpriced, portfolio beta)', 'Inside every WACC; "intuition of CAPM" essay 3 of 5', 'Medium', 'Easy to set as a stand-alone part', 'Q8'],
              ['**Bond price and yield**', 'Essays 3 of 5', 'Medium', '"Coupon vs yield" and "why prices fall" essays could gain a number', 'Q10'],
              ['**Firm value from free cash flow**', 'Never', 'Low–medium', 'Lecture 15 worked example', 'Q12'],
              ['**Leverage and MM** (cost of equity, tax shield)', 'Essays 5 of 5', 'Low–medium', 'Lecture 15 worked examples', 'Q11'],
              ['**Working capital** (cash operating cycle, ratios)', 'Essays 5 of 5', 'Low–medium', 'Lecture 17 worked example', 'Q14'],
              ['**Portfolio risk and return**', 'Never', 'Low–medium', 'Lecture 11 worked example', 'Q9'],
              ['**Dividend mechanics** (ex-dividend, buyback, split)', 'Never', 'Low', 'Lectures 18–19 worked examples', 'Q13'],
              ['**Time value and inflation** (annuity, EAR, Fisher)', 'Inflation essay 2025', 'Low', 'Basic, but it is inside every other calculation', 'Q15'],
            ],
          },
        },
        {
          heading: 'How to use this page',
          list: [
            t`**Order:** do Q1–Q5 first (the very high and high ones), then as many of the rest as you can.`,
            t`**Write it like the exam:** formula first, then the numbers, then a one-line conclusion ("NPV > 0, so accept"). Keep four decimal places until the end.`,
            t`**Then open the answer** and check the traps under "Exam tips"; most lost marks come from the same five traps (coupon instead of yield, face instead of market value, $D_0$ instead of $D_1$, tax on equity, terminal value discounted the wrong number of years).`,
          ],
        },
      ],
    },
  ],
  questions: [
    /* ------------------------------------------------------------------ Q1 */
    {
      number: 1,
      parts: [
        {
          id: 'cp-q1',
          label: '1',
          marks: 15,
          type: 'calc',
          topics: ['cost-of-capital'],
          prompt: t`An Irish firm has issued a €40 million 8-year bond which is trading at 92.77. The bond's coupon is 3.5% and its yield to maturity is 4.6%. The yield on risk-free government bonds is 2.5%. The firm has 800,000 shares outstanding, trading at €52 per share. The company's beta is 1.3 and the expected return on the ISEQ Index is 10.5%. The firm **recently paid** a dividend of €3.20 per share and its dividends are expected to grow at 3% a year. The corporate tax rate is 12.5%. Calculate the firm's weighted average cost of capital, using the **average of the two methods** for the cost of equity.`,
          approach: t`The Dec 2024 version of the standard WACC. Market-value weights; YTM (not coupon) after tax; CAPM and DGM, then average. "Recently paid" means €3.20 is $D_0$.`,
          given: [
            ['Debt', '€40m face, trading at 92.77'],
            [t`$r_D$`, '4.6% (YTM)'],
            [t`$r_f$, $r_m$`, '2.5%, 10.5%'],
            ['Shares', '800,000 at €52'],
            [t`$\beta$`, '1.3'],
            [t`$D_0$, $g$`, '€3.20 (recently paid), 3%'],
            [t`$T_C$`, '12.5%'],
          ],
          working: [
            t`**Weights:** $E = 800{,}000 \times 52 = €41{,}600{,}000$; $D = 40m \times 0.9277 = €37{,}108{,}000$; $V = €78{,}708{,}000$ → $E/V = 0.5285$, $D/V = 0.4715$`,
            t`**CAPM:** $r_E = 2.5\% + 1.3(10.5\% - 2.5\%) = 2.5\% + 10.4\% = 12.90\%$`,
            t`**DGM:** $D_1 = 3.20 \times 1.03 = 3.296$; $r_E = 3.296/52 + 3\% = 6.34\% + 3\% = 9.34\%$`,
            t`**Average cost of equity:** $(12.90\% + 9.34\%)/2 = 11.12\%$`,
            t`**After-tax cost of debt:** $4.6\% \times (1 - 0.125) = 4.025\%$`,
            t`$$WACC = 0.5285(11.12\%) + 0.4715(4.025\%) = 5.88\% + 1.90\% = 7.77\%$$`,
          ],
          result: t`**WACC ≈ 7.77%** (8.72% with CAPM alone; 6.83% with the DGM alone)`,
          tips: [
            t`"Recently paid" → multiply by $(1+g)$. Using €3.20 directly gives 9.15% and loses a mark.`,
            t`Ireland's 12.5% corporate tax rate makes the tax shield small: the after-tax cost of debt is still 4.025%.`,
            t`The bond is below par because its coupon (3.5%) is below the yield (4.6%): say so in one line if there is a "comment" mark.`,
          ],
          formulas: ['wacc', 'capm', 'dividend-growth-cost-of-equity'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'cp-q2a',
          label: '2(a)',
          marks: 12,
          type: 'calc',
          topics: ['cost-of-capital'],
          prompt: t`A firm has 5 million ordinary shares trading at €12 each, with a beta of 0.9. The risk-free rate is 3% and the **market risk premium** is 6%. It also has 1 million preference shares trading at €8, each paying a fixed dividend of €0.60. Its debt is a €30 million bond with a 6% coupon, trading at 105.8, with a yield to maturity of 5.1%. The tax rate is 25%. Calculate the WACC.`,
          approach: t`Three sources of finance, so three weights. The premium is given, so **do not** subtract $r_f$ again. Preference shares: $r_P = D_P/P_P$, no tax adjustment.`,
          given: [
            ['Equity', '5m shares at €12, β 0.9'],
            [t`$r_f$, market risk premium`, '3%, 6%'],
            ['Preference shares', '1m at €8, dividend €0.60'],
            ['Debt', '€30m at 105.8, YTM 5.1%'],
            [t`$T_C$`, '25%'],
          ],
          working: [
            t`**Values:** $E = €60m$; $P = €8m$; $D = 30m \times 1.058 = €31.74m$; $V = €99.74m$`,
            t`**Weights:** $E/V = 0.6016$; $P/V = 0.0802$; $D/V = 0.3182$`,
            t`**Cost of equity:** $3\% + 0.9 \times 6\% = 8.40\%$`,
            t`**Cost of preference shares:** $0.60/8 = 7.50\%$`,
            t`**After-tax cost of debt:** $5.1\% \times 0.75 = 3.825\%$`,
            t`$$WACC = 0.6016(8.40\%) + 0.0802(7.50\%) + 0.3182(3.825\%) = 5.05\% + 0.60\% + 1.22\% = 6.87\%$$`,
          ],
          result: t`**WACC ≈ 6.87%**`,
          tips: [
            t`The bond trades **above** par because its coupon (6%) is above the yield (5.1%). Use the 5.1%.`,
            t`"Market risk premium 6%" already equals $r_m - r_f$. If you subtract 3% again you get 5.70% for equity.`,
          ],
          formulas: ['wacc', 'capm'],
        },
        {
          id: 'cp-q2b',
          label: '2(b)',
          marks: 3,
          type: 'calc',
          topics: ['cost-of-capital', 'capital-budgeting'],
          prompt: t`**(b)** The firm is considering a project that is much riskier than its existing business. Using the rule of thumb from the lectures, what discount rate should it use, and why not the WACC?`,
          working: [
            t`High-risk project: **WACC + 5%** = $6.87\% + 5\% = 11.87\%$ (very high risk: +10% = 16.87%).`,
          ],
          result: t`About **11.9%**`,
          answer: [
            {
              heading: 'Why not the WACC',
              list: [t`The WACC is the right rate only for projects with the **same risk as the firm**. Using it for a riskier project overstates its NPV, so the firm would accept projects that destroy value.`],
            },
          ],
          formulas: ['wacc'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'cp-q3a',
          label: '3(a)',
          marks: 10,
          type: 'calc',
          topics: ['valuation', 'dividends'],
          prompt: t`A company **has just paid** a dividend of €2.40 per share. Dividends are expected to grow at 12% a year for the next 2 years and at 4% a year indefinitely after that. Shareholders require a return of 10%. What is the share worth today according to the dividend discount model?`,
          approach: t`Two-stage DDM (Dec 2025 style). Grow $D_0$ through the high-growth years, value the share at the end of year 2 with $D_3$, then discount everything back.`,
          given: [
            [t`$D_0$`, '€2.40 (just paid)'],
            [t`$g_1$ (years 1–2)`, '12%'],
            [t`$g_2$ (year 3 on)`, '4%'],
            [t`$r$`, '10%'],
          ],
          working: [
            t`**Dividends:** $D_1 = 2.40(1.12) = 2.688$; $D_2 = 2.688(1.12) = 3.0106$; $D_3 = 3.0106(1.04) = 3.1310$`,
            t`**Price at the end of year 2:** $$P_2 = \frac{D_3}{r - g_2} = \frac{3.1310}{0.10 - 0.04} = €52.18$$`,
            t`**Today:** $$P_0 = \frac{2.688}{1.10} + \frac{3.0106 + 52.18}{1.10^2} = 2.44 + 45.61 = €48.06$$`,
          ],
          result: t`$P_0 \approx$ **€48.06**`,
          tips: [
            t`$P_2$ uses $D_3$ (the first dividend of the constant-growth stage), and is discounted **2** years, not 3.`,
            t`About 90% of the value (€43.13) comes from $P_2$: the long-run growth assumption dominates.`,
          ],
          formulas: ['multi-stage-ddm', 'gordon-growth'],
        },
        {
          id: 'cp-q3b',
          label: '3(b)',
          marks: 5,
          type: 'calc',
          topics: ['valuation', 'risk-return'],
          prompt: t`**(b)** The share trades at €44. Is it under- or overvalued according to your answer, and what would you do? Give one reason the market price might differ from the DDM value.`,
          working: [t`Intrinsic value €48.06 > market price €44, so the share is **undervalued**: buy.`],
          result: t`**Undervalued** (by about €4)`,
          answer: [
            {
              heading: 'Why the price could differ',
              list: [
                t`The market may expect **lower growth** or require a **higher return** (more risk) than your inputs.`,
                t`The DDM is **very sensitive** to $g$ and $r$: with $g_2 = 3.5\%$ instead of 4% the value falls to about €44.55, almost exactly the market price.`,
                t`Prices may be temporarily wrong (behavioural biases); or the DDM ignores buybacks.`,
              ],
            },
          ],
          formulas: ['gordon-growth'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'cp-q4',
          label: '4',
          marks: 12,
          type: 'calc',
          topics: ['valuation', 'dividends', 'cost-of-capital'],
          prompt: t`A firm expects earnings of €5.00 per share next year. It pays out 40% of earnings as dividends and reinvests the rest at a return on equity of 15%. Shareholders require 12%. **(i)** What is the growth rate and the share price? **(ii)** What would the share be worth if the firm paid out all its earnings and did not grow? **(iii)** The share actually trades at €60. What return would an investor expect to earn, and is the share a good buy?`,
          approach: t`Growth = plowback × ROE. Then the constant-growth DDM. For (iii), rearrange: $r = D_1/P_0 + g$.`,
          given: [
            ['EPS next year', '€5.00'],
            ['Payout ratio', '40% (plowback 60%)'],
            ['ROE', '15%'],
            [t`$r$`, '12%'],
          ],
          working: [
            t`**(i)** $g = 0.60 \times 15\% = 9\%$; $D_1 = 0.40 \times 5 = €2.00$; $P_0 = \frac{2.00}{0.12 - 0.09} = €66.67$`,
            t`**(ii)** No growth: $P_0 = \frac{5.00}{0.12} = €41.67$. Reinvesting adds $66.67 - 41.67 = €25.00$ of value, because ROE (15%) is above the required return (12%).`,
            t`**(iii)** $r = \frac{2.00}{60} + 9\% = 3.33\% + 9\% = 12.33\%$. This is above the 12% required (equivalently €66.67 > €60), so the share is **undervalued**: a good buy.`,
          ],
          result: t`**g = 9%, P = €66.67**; no growth €41.67; expected return at €60 = **12.33%** → undervalued`,
          tips: [
            t`Use **next year's** dividend: €2.00 is already $D_1$ because the earnings are next year's.`,
            t`If ROE were **below** 12%, reinvesting would **reduce** the share price: growth only helps when ROE > r.`,
          ],
          formulas: ['plowback-growth', 'gordon-growth', 'dividend-growth-cost-of-equity'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'cp-q5a',
          label: '5(a)',
          marks: 20,
          type: 'calc',
          topics: ['capital-budgeting', 'cash-flow-estimation'],
          prompt: t`A firm is considering a 4-year project. Equipment costing €600,000 will be depreciated straight-line to zero over 4 years and sold for €80,000 at the end of year 4. Revenue will be €350,000 in year 1 and costs €120,000, both rising 3% a year. The project will use a warehouse the firm currently rents out for €15,000 a year. Working capital of €40,000 is needed at the start and will be recovered at the end. A feasibility study costing €25,000 was paid for last month, and the project will be financed with a loan at 7% interest. The tax rate is 20% and the cost of capital is 11%. Calculate the NPV and advise the firm.`,
          approach: t`Build the year-by-year table: operating cash flow = profit after tax + depreciation. Include the lost rent (**opportunity cost**), the after-tax salvage and the working capital. **Exclude** the study (**sunk**) and the interest (**financing**, already in the 11%).`,
          given: [
            ['Equipment', '€600,000, depreciation €150,000 a year'],
            ['Salvage (year 4)', '€80,000, book value 0'],
            ['Revenue / costs (year 1)', '€350,000 / €120,000, +3% a year'],
            ['Lost rent', '€15,000 a year (opportunity cost)'],
            ['Working capital', '€40,000 at start, recovered year 4'],
            ['Tax / discount rate', '20% / 11%'],
          ],
          working: [
            t`**Year 1:** profit before tax $= 350{,}000 - 120{,}000 - 15{,}000 - 150{,}000 = 65{,}000$; tax 13,000; OCF $= 52{,}000 + 150{,}000 = €202{,}000$`,
            t`**Year 2:** revenue 360,500, costs 123,600 → profit 71,900, tax 14,380, **OCF €207,520**`,
            t`**Year 3:** revenue 371,315, costs 127,308 → profit 79,007, tax 15,801, **OCF €213,206**`,
            t`**Year 4:** revenue 382,454, costs 131,127 → profit 86,327, tax 17,265, **OCF €219,062**`,
            t`**After-tax salvage:** $80{,}000 - 0.20(80{,}000 - 0) = €64{,}000$`,
            t`**Cash flows:** year 0: $-600{,}000 - 40{,}000 = -640{,}000$; year 4: $219{,}062 + 64{,}000 + 40{,}000 = 323{,}062$`,
            t`$$NPV = -640{,}000 + \frac{202{,}000}{1.11} + \frac{207{,}520}{1.11^2} + \frac{213{,}206}{1.11^3} + \frac{323{,}062}{1.11^4}$$`,
            t`$$= -640{,}000 + 181{,}982 + 168{,}428 + 155{,}894 + 212{,}811 = €79{,}115$$`,
          ],
          result: t`**NPV ≈ +€79,115 → accept** (IRR ≈ 16.2% > 11%)`,
          tips: [
            t`Excluded: the €25,000 study (sunk) and the 7% interest (financing). Including the interest double-counts the cost of capital.`,
            t`Forgetting the lost rent overstates NPV by about €37,000.`,
            t`Depreciation is not a cash flow: it only matters through the tax saving $0.20 \times 150{,}000 = €30{,}000$ a year.`,
          ],
          formulas: ['project-cash-flows', 'npv'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q6 */
    {
      number: 6,
      parts: [
        {
          id: 'cp-q6a',
          label: '6(a)',
          marks: 15,
          type: 'calc',
          topics: ['capital-budgeting'],
          prompt: t`A firm must choose between two **mutually exclusive** projects. Its cost of capital is 10%. For each project calculate the **payback period**, **discounted payback period**, **NPV** and **profitability index**. The IRRs are 17.8% (A) and 16.6% (B). Which project should the firm choose?`,
          table: {
            columns: ['Year', '0', '1', '2', '3', '4'],
            rows: [
              ['Project A (€)', '−50,000', '25,000', '20,000', '15,000', '10,000'],
              ['Project B (€)', '−50,000', '5,000', '15,000', '25,000', '35,000'],
            ],
          },
          approach: t`Cumulate the raw cash flows for payback and the discounted ones for discounted payback. PI = NPV ÷ investment. Choose by NPV.`,
          working: [
            t`**A, PVs at 10%:** 22,727; 16,529; 11,270; 6,830 → cumulative −27,273, −10,744, +526, +7,356`,
            t`**A:** payback: after 2 years 45,000 is back; need 5,000 of 15,000 → **2.33 years**. Discounted payback: need 10,744 of 11,270 in year 3 → **2.95 years**. **NPV €7,356**. PI $= 7{,}356/50{,}000 = 0.147$`,
            t`**B, PVs at 10%:** 4,545; 12,397; 18,783; 23,905 → cumulative −45,455, −33,058, −14,275, +9,630`,
            t`**B:** payback: after 3 years 45,000 is back; need 5,000 of 35,000 → **3.14 years**. Discounted payback: need 14,275 of 23,905 → **3.60 years**. **NPV €9,630**. PI $= 0.193$`,
          ],
          result: t`**Choose B** (higher NPV €9,630 vs €7,356), even though A has the shorter payback and the higher IRR`,
          answer: [
            {
              heading: 'Why the methods disagree',
              list: [
                t`**Payback** ignores time value and B's big later cash flows.`,
                t`**IRR** ranks A first (17.8% vs 16.6%), but IRR can mis-rank mutually exclusive projects whose cash flows have different **timing**: B's cash comes later, so it is worth more at low rates and less at high rates.`,
                t`**NPV is the correct rule:** it measures the euros of value created at the firm's actual cost of capital.`,
              ],
            },
          ],
          tips: [t`Show the cumulative rows: they earn the method marks even if a decimal slips.`],
          formulas: ['payback', 'npv', 'irr', 'profitability-index'],
        },
        {
          id: 'cp-q6b',
          label: '6(b)',
          marks: 5,
          type: 'calc',
          topics: ['capital-budgeting'],
          prompt: t`**(b)** Recalculate both NPVs at a cost of capital of 15%. Does your choice change? Explain.`,
          working: [
            t`**A:** $-50{,}000 + \frac{25{,}000}{1.15} + \frac{20{,}000}{1.15^2} + \frac{15{,}000}{1.15^3} + \frac{10{,}000}{1.15^4} = €2{,}442$`,
            t`**B:** $-50{,}000 + \frac{5{,}000}{1.15} + \frac{15{,}000}{1.15^2} + \frac{25{,}000}{1.15^3} + \frac{35{,}000}{1.15^4} = €2{,}139$`,
          ],
          result: t`At 15% **choose A**: the ranking switches (the NPV profiles cross at about **14.3%**)`,
          answer: [
            {
              list: [t`A higher discount rate penalises distant cash flows most, and B's cash arrives later. This is exactly why one discount rate (and IRR) can mislead: the right choice depends on the correct cost of capital.`],
            },
          ],
          formulas: ['npv', 'irr'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q7 */
    {
      number: 7,
      parts: [
        {
          id: 'cp-q7',
          label: '7',
          marks: 10,
          type: 'calc',
          topics: ['capital-budgeting'],
          prompt: t`A firm has a capital budget of **€1,000,000** this year and five independent projects. Rank them by profitability index and choose which to accept **(i)** if projects can be partly undertaken, and **(ii)** if each project must be taken whole.`,
          table: {
            columns: ['Project', 'Investment (€000)', 'NPV (€000)'],
            rows: [['P', '400', '120'], ['Q', '500', '130'], ['R', '300', '105'], ['S', '200', '40'], ['T', '600', '150']],
          },
          approach: t`PI = NPV ÷ investment. With divisible projects, fill the budget in PI order. With whole projects, test the combinations that fit.`,
          working: [
            t`**PIs:** R 0.35; P 0.30; Q 0.26; T 0.25; S 0.20 → order **R, P, Q, T, S**`,
            t`**(i) Divisible:** R (300) + P (400) = 700; then 300/500 of Q → NPV $= 105 + 120 + 0.6(130) = €303{,}000$`,
            t`**(ii) Whole projects:** following PI order gives R + P (700), Q and T don't fit, then S → R + P + S, NPV **€265,000** (€100,000 unused). But **Q + R + S** uses exactly €1,000,000 for NPV **€275,000**, which is the best combination. (P + T: €270,000; R + T: €255,000.)`,
          ],
          result: t`(i) R, P and 60% of Q: **€303,000**; (ii) **Q + R + S: €275,000**`,
          tips: [t`PI ranking is only optimal when projects are **divisible**. With whole projects, check combinations that use the budget fully.`],
          formulas: ['profitability-index'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q8 */
    {
      number: 8,
      parts: [
        {
          id: 'cp-q8',
          label: '8',
          marks: 12,
          type: 'calc',
          topics: ['risk-return', 'cost-of-capital'],
          prompt: t`The risk-free rate is 3% and the expected return on the ISEQ is 9%. Analysts forecast the following returns. **(i)** Using the CAPM, find each share's required return and say whether it is under- or overpriced. **(ii)** What is the beta and required return of a portfolio with 50% in X, 30% in Y and 20% in Z? **(iii)** If the market risk premium rose to 7%, what would X's required return be?`,
          table: {
            columns: ['Share', 'Beta', 'Forecast return'],
            rows: [['X', '1.4', '12.0%'], ['Y', '0.7', '8.0%'], ['Z', '1.0', '8.5%']],
          },
          approach: t`Required return $= r_f + \beta(r_m - r_f)$ with a premium of 6%. Forecast above required → the share plots **above the SML** → underpriced (buy).`,
          working: [
            t`**X:** $3\% + 1.4(6\%) = 11.4\%$; forecast 12.0% > 11.4% → **underpriced (buy)**`,
            t`**Y:** $3\% + 0.7(6\%) = 7.2\%$; forecast 8.0% > 7.2% → **underpriced (buy)**`,
            t`**Z:** $3\% + 1.0(6\%) = 9.0\%$; forecast 8.5% < 9.0% → **overpriced (sell or avoid)**`,
            t`**(ii)** $\beta_P = 0.5(1.4) + 0.3(0.7) + 0.2(1.0) = 1.11$; required $= 3\% + 1.11(6\%) = 9.66\%$`,
            t`**(iii)** $3\% + 1.4(7\%) = 12.8\%$: now X's 12% forecast is **below** the required return, so X becomes overpriced.`,
          ],
          result: t`X 11.4% and Y 7.2% underpriced; Z 9.0% overpriced; portfolio β 1.11, **9.66%**; X at a 7% premium **12.8%**`,
          tips: [
            t`Z has β = 1, so its required return equals the market return (9%).`,
            t`Higher beta shares are hit hardest when the market risk premium rises: $\Delta r = \beta \times \Delta MRP$.`,
          ],
          formulas: ['capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q9 */
    {
      number: 9,
      parts: [
        {
          id: 'cp-q9',
          label: '9',
          marks: 15,
          type: 'calc',
          topics: ['risk-return'],
          prompt: t`Returns on two shares depend on the state of the economy. **(i)** Calculate the expected return and standard deviation of each share. **(ii)** Calculate the expected return and standard deviation of a portfolio with 60% in A and 40% in B. **(iii)** Explain the result.`,
          table: {
            columns: ['State', 'Probability', 'Share A', 'Share B'],
            rows: [['Boom', '0.3', '25%', '2%'], ['Normal', '0.5', '12%', '6%'], ['Recession', '0.2', '−10%', '12%']],
          },
          approach: t`Expected return = probability-weighted average. Variance = probability-weighted squared deviations. For the portfolio, work out its return in each state first (easiest), or use the two-asset formula with the covariance.`,
          working: [
            t`$E[r_A] = 0.3(25) + 0.5(12) + 0.2(-10) = 11.5\%$; $\sigma_A^2 = 0.3(13.5)^2 + 0.5(0.5)^2 + 0.2(-21.5)^2 = 147.25$ → $\sigma_A = 12.13\%$`,
            t`$E[r_B] = 0.3(2) + 0.5(6) + 0.2(12) = 6.0\%$; $\sigma_B^2 = 0.3(-4)^2 + 0.5(0)^2 + 0.2(6)^2 = 12$ → $\sigma_B = 3.46\%$`,
            t`**Portfolio returns by state:** boom $0.6(25) + 0.4(2) = 15.8\%$; normal $9.6\%$; recession $-1.2\%$`,
            t`$E[r_P] = 0.3(15.8) + 0.5(9.6) + 0.2(-1.2) = 9.3\%$ $\;(= 0.6 \times 11.5 + 0.4 \times 6.0)$`,
            t`$\sigma_P^2 = 0.3(6.5)^2 + 0.5(0.3)^2 + 0.2(-10.5)^2 = 34.77$ → $\sigma_P = 5.90\%$`,
          ],
          result: t`A: **11.5%, σ 12.13%**; B: **6.0%, σ 3.46%**; portfolio: **9.3%, σ 5.90%**`,
          answer: [
            {
              heading: 'Explanation',
              list: [
                t`The portfolio's return is the **weighted average** (9.3%), but its risk (5.90%) is far **below** the weighted average of the risks ($0.6 \times 12.13 + 0.4 \times 3.46 = 8.66\%$).`,
                t`A and B move in **opposite** directions (covariance −42, correlation ≈ −1), so losses on one are offset by gains on the other. This is diversification: it removes **unique** risk.`,
              ],
            },
          ],
          tips: [t`Work in percentages throughout (variance in %²) and take the square root at the end.`],
          formulas: ['portfolio-risk'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q10 */
    {
      number: 10,
      parts: [
        {
          id: 'cp-q10',
          label: '10',
          marks: 15,
          type: 'calc',
          topics: ['equity-bonds', 'bond-yields'],
          prompt: t`A 6-year bond has a face value of €1,000 and pays an annual coupon of 4.5%. **(i)** What is its price if the yield to maturity is 5.5%? **(ii)** What is its price if the yield is 3.5%? **(iii)** Explain why the prices are below and above par. **(iv)** If the yield stays at 5.5%, what will the bond be worth one year from now? **(v)** A different 5-year, 5% annual-coupon bond trades at €950. Is its yield above or below 5%? Estimate it.`,
          approach: t`Price = PV of the coupon annuity + PV of the face value. For (v), test rates: the yield is where the price equals €950.`,
          working: [
            t`**(i)** $P = 45 \times \frac{1 - 1.055^{-6}}{0.055} + \frac{1{,}000}{1.055^6} = 45(4.9955) + 725.25 = €950.04$`,
            t`**(ii)** $P = 45 \times \frac{1 - 1.035^{-6}}{0.035} + \frac{1{,}000}{1.035^6} = 45(5.3286) + 813.50 = €1{,}053.29$`,
            t`**(iv)** With 5 years left at 5.5%: $P = 45(4.2703) + 1{,}000/1.055^5 = 192.16 + 765.13 = €957.30$`,
            t`**(v)** At 6%: €957.88; at 6.2%: €949.73 → **YTM ≈ 6.19%**, above the 5% coupon because the bond trades below par.`,
          ],
          result: t`**€950.04** at 5.5%; **€1,053.29** at 3.5%; one year on **€957.30**; YTM of the €950 bond ≈ **6.2%**`,
          answer: [
            {
              heading: '(iii) Why',
              list: [
                t`**Coupon < yield (4.5% < 5.5%)** → the bond pays less than new bonds, so its price falls **below par** until the buyer's total return (coupon + capital gain to €1,000) equals 5.5%.`,
                t`**Coupon > yield** → price **above par**. Prices and yields move **inversely**.`,
                t`**(iv)** shows **pull to par**: with the yield unchanged, the price rises towards €1,000 as maturity approaches.`,
              ],
            },
          ],
          tips: [t`Use the coupon in euros (€45), not 4.5. Discount the €1,000 face value over the full number of years.`],
          formulas: ['bond-pricing'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q11 */
    {
      number: 11,
      parts: [
        {
          id: 'cp-q11a',
          label: '11(a)',
          marks: 10,
          type: 'calc',
          topics: ['capital-structure', 'cost-of-capital'],
          prompt: t`An all-equity firm is worth €20 million and its cost of capital is 10%. It borrows €8 million permanently at 6% and uses the money to buy back shares. **(i)** With **no taxes** (MM 1958), what are its new cost of equity and WACC? **(ii)** With a **25% corporate tax** (MM 1963), what are the value of the firm, the present value of the tax shield, the cost of equity and the WACC?`,
          approach: t`MM II: $r_E = r_A + \frac{D}{E}(r_A - r_D)$, with $(1 - T_C)$ when there is tax. With tax, $V_L = V_U + T_C D$, so equity is worth $V_L - D$.`,
          working: [
            t`**(i) No tax:** $V = €20m$, $E = 20 - 8 = €12m$. $r_E = 10\% + \frac{8}{12}(10\% - 6\%) = 12.67\%$. WACC $= \frac{12}{20}(12.67\%) + \frac{8}{20}(6\%) = 7.6\% + 2.4\% = $ **10%** (unchanged).`,
            t`**(ii) Tax:** PV of tax shield $= T_C D = 0.25 \times 8m = €2m$; $V_L = 20 + 2 = €22m$; $E = 22 - 8 = €14m$`,
            t`$r_E = 10\% + \frac{8}{14}(10\% - 6\%)(1 - 0.25) = 10\% + 1.71\% = 11.71\%$`,
            t`WACC $= \frac{14}{22}(11.71\%) + \frac{8}{22}(6\%)(0.75) = 7.45\% + 1.64\% = $ **9.09%**`,
          ],
          result: t`No tax: $r_E$ **12.67%**, WACC **10%**. With tax: $V_L$ **€22m**, tax shield **€2m**, $r_E$ **11.71%**, WACC **9.09%**`,
          answer: [
            {
              list: [
                t`Without tax, cheap debt is exactly offset by riskier, dearer equity: **capital structure is irrelevant**.`,
                t`With tax, debt adds value through the tax shield (annual saving $0.25 \times 6\% \times 8m = €120{,}000$), so the WACC falls. Taken to the limit this implies 99.9% debt, which the **trade-off** theory corrects by adding distress costs.`,
              ],
            },
          ],
          formulas: ['mm-propositions', 'wacc'],
        },
        {
          id: 'cp-q11b',
          label: '11(b)',
          marks: 5,
          type: 'calc',
          topics: ['capital-structure'],
          prompt: t`**(b)** An investor buys €10,000 of shares. **A:** she uses only her own money. **B:** she uses €2,500 of her own and borrows €7,500 at 5% for the year. What is her return on her own money in each case if the shares rise 20%, or fall 20%?`,
          working: [
            t`**A:** +20% or −20%.`,
            t`**B, rise:** shares worth €12,000; repay $7{,}500 \times 1.05 = €7{,}875$; left €4,125 on €2,500 → **+65%**`,
            t`**B, fall:** shares worth €8,000; repay €7,875; left €125 on €2,500 → **−95%**`,
          ],
          result: t`Unlevered **±20%**; levered **+65% / −95%**`,
          answer: [{ list: [t`**Leverage magnifies** gains and losses (Kingspan example, Lecture 15). This is why shareholders demand a higher return as a firm borrows more (MM Proposition II).`] }],
          formulas: ['mm-propositions'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q12 */
    {
      number: 12,
      parts: [
        {
          id: 'cp-q12',
          label: '12',
          marks: 15,
          type: 'calc',
          topics: ['valuation', 'cost-of-capital'],
          prompt: t`Analysts forecast that a company will generate free cash flows of €8m, €9m, €10m and €10.5m over the next four years, after which free cash flow will grow at 2.5% a year forever. The WACC is 9%. The company has €40m of debt, €5m of cash and 10 million shares. Estimate the enterprise value and the value per share.`,
          approach: t`Discount the four forecast cash flows at the WACC, add the terminal value at year 4 (growing perpetuity using year 5's cash flow) discounted 4 years, then subtract net debt and divide by shares.`,
          given: [
            ['FCF years 1–4', '€8m, €9m, €10m, €10.5m'],
            [t`$g$ after year 4`, '2.5%'],
            ['WACC', '9%'],
            ['Debt / cash / shares', '€40m / €5m / 10m'],
          ],
          working: [
            t`**PV of years 1–4:** $\frac{8}{1.09} + \frac{9}{1.09^2} + \frac{10}{1.09^3} + \frac{10.5}{1.09^4} = 7.339 + 7.575 + 7.722 + 7.438 = €30.07m$`,
            t`**Terminal value at year 4:** $TV_4 = \frac{10.5 \times 1.025}{0.09 - 0.025} = \frac{10.7625}{0.065} = €165.58m$; PV $= 165.58/1.09^4 = €117.30m$`,
            t`**Enterprise value:** $30.07 + 117.30 = €147.37m$`,
            t`**Equity value:** $147.37 - 40 + 5 = €112.37m$; per share $= €11.24$`,
          ],
          result: t`Enterprise value ≈ **€147.4m**; equity ≈ €112.4m; **€11.24 per share**`,
          tips: [
            t`The terminal value uses $FCF_5 = FCF_4(1+g)$ and is discounted **4** years.`,
            t`It is about 80% of the value: a 1% change in $g$ changes the answer a lot. Say this if asked to comment.`,
          ],
          formulas: ['gordon-growth', 'wacc'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q13 */
    {
      number: 13,
      parts: [
        {
          id: 'cp-q13',
          label: '13',
          marks: 15,
          type: 'calc',
          topics: ['dividends'],
          prompt: t`**(i)** A share trades at €40 just before it goes ex-dividend, with a dividend of €1.50. What should its ex-dividend price be with no taxes, and if investors pay 20% tax on dividends? **(ii)** A firm with 2 million shares is worth €50m, including €4m of surplus cash. Its earnings are €3m. Compare paying the €4m as a cash dividend with using it to buy back shares: show the share price, what a shareholder ends up with, and EPS in each case. **(iii)** Another firm has 2 million shares at €80 and announces a 5-for-4 stock split. What happens? **(iv)** For the first share, if EPS is €3.75, what are the dividend yield and payout ratio?`,
          approach: t`Ex-dividend price falls by the (after-tax) dividend. Dividends and buybacks are equivalent in perfect markets; EPS rising after a buyback is not extra value. A split only changes the number of shares.`,
          working: [
            t`**(i)** No tax: $40 - 1.50 = €38.50$. With 20% tax: price falls by the after-tax value $1.50 \times 0.8 = 1.20$ → **€38.80**`,
            t`**(ii)** Price now $= 50/2 = €25$. **Dividend:** €2 per share; ex-dividend price $= 46/2 = €23$; shareholder has $23 + 2 = €25$; EPS $= 3/2 = €1.50$.`,
            t`**Buyback:** buys $4m/25 = 160{,}000$ shares; 1.84m shares left; price $= 46m/1.84m = €25$; holders who sell get €25 cash, holders who keep have €25 shares; EPS $= 3/1.84 = €1.63$.`,
            t`**(iii)** 5-for-4: $2m \times 5/4 = 2.5m$ shares at $80 \times 4/5 = €64$; value €160m unchanged.`,
            t`**(iv)** Yield $= 1.50/40 = 3.75\%$; payout $= 1.50/3.75 = 40\%$`,
          ],
          result: t`**€38.50 / €38.80**; dividend and buyback both leave shareholders with **€25** of value (EPS €1.50 vs €1.63); split → **2.5m shares at €64**; yield **3.75%**, payout **40%**`,
          answer: [
            {
              heading: 'Points to make',
              list: [
                t`In perfect markets the dividend and the buyback are **identical** (Books R Us). In reality they differ on **tax** (income vs capital gains), **information** (buybacks signal undervaluation) and **flexibility** (no commitment to repeat).`,
                t`The higher EPS after a buyback does not create value: there are fewer shares, and the firm holds less cash.`,
              ],
            },
          ],
          formulas: ['payout-mechanics'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q14 */
    {
      number: 14,
      parts: [
        {
          id: 'cp-q14',
          label: '14',
          marks: 15,
          type: 'calc',
          topics: ['working-capital'],
          prompt: t`A manufacturer has annual credit sales of €2,190,000 and cost of sales of €1,460,000. Its balance sheet shows inventory €200,000, trade receivables €300,000, cash €40,000, trade payables €160,000 and a bank overdraft of €100,000. **(i)** Calculate its inventory days, receivable days, payable days and cash operating cycle. **(ii)** Calculate the current and quick ratios. **(iii)** If it cut receivable days to 35, how much cash would be released and what would the cycle become? **(iv)** Comment on the trade-offs.`,
          approach: t`Days = balance ÷ annual flow × 365 (inventory and payables on cost of sales; receivables on credit sales). Cycle = inventory days + receivable days − payable days.`,
          working: [
            t`**(i)** Inventory $= 200/1{,}460 \times 365 = 50$ days; receivables $= 300/2{,}190 \times 365 = 50$ days; payables $= 160/1{,}460 \times 365 = 40$ days; **cycle $= 50 + 50 - 40 = 60$ days**`,
            t`**(ii)** Current $= (200 + 300 + 40)/(160 + 100) = 540/260 = 2.08$; quick $= (540 - 200)/260 = 1.31$`,
            t`**(iii)** New receivables $= 2{,}190{,}000 \times 35/365 = €210{,}000$ → **€90,000 released**; cycle $= 50 + 35 - 40 = $ **45 days**`,
          ],
          result: t`Cycle **60 days** (50 + 50 − 40); current **2.08**, quick **1.31**; cutting to 35 days releases **€90,000** (cycle 45 days)`,
          answer: [
            {
              heading: '(iv) Comment',
              list: [
                t`A current ratio just above 2 is at the top of the usual **1–2** range: the firm is liquid but may hold **too much** inventory or receivables (opportunity cost, obsolescence, bad debts).`,
                t`Shorter credit releases cash and cuts bad-debt risk, but customers may go to competitors offering longer terms; early-payment discounts or **factoring** are alternatives.`,
                t`Stretching payables would shorten the cycle further but risks **supplier goodwill**, lost discounts and higher prices. The right level balances **liquidity and profitability**.`,
              ],
            },
          ],
          formulas: ['working-capital', 'liquidity-ratios'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q15 */
    {
      number: 15,
      parts: [
        {
          id: 'cp-q15',
          label: '15',
          marks: 15,
          type: 'calc',
          topics: ['time-value', 'macro'],
          prompt: t`**(i)** You save €300 at the end of every month for 25 years in an account paying 4.8% a year, compounded monthly. How much will you have? **(ii)** What is the effective annual rate? **(iii)** What is the monthly repayment on a €250,000, 30-year mortgage at 4.2% a year (monthly compounding)? **(iv)** If inflation is 2.5%, what is the real interest rate on the savings account? **(v)** With 3% inflation, what is €1,000 received in 10 years worth in today's purchasing power? Who gains from unexpectedly high inflation?`,
          approach: t`Monthly rate $= APR/12$; number of periods = years × 12. Future value of an annuity for (i), present value of an annuity solved for the payment in (iii). Fisher for (iv).`,
          working: [
            t`**(i)** $r = 0.048/12 = 0.004$, $n = 300$: $FV = 300 \times \frac{1.004^{300} - 1}{0.004} = €173{,}413$`,
            t`**(ii)** $EAR = 1.004^{12} - 1 = 4.91\%$`,
            t`**(iii)** $r = 0.0035$, $n = 360$: $C = \frac{250{,}000 \times 0.0035}{1 - 1.0035^{-360}} = €1{,}222.54$ a month`,
            t`**(iv)** $1 + r_{real} = \frac{1.048}{1.025}$ → $r_{real} = 2.24\%$ (approximation $4.8 - 2.5 = 2.3\%$)`,
            t`**(v)** $1{,}000/1.03^{10} = €744.09$`,
          ],
          result: t`**€173,413**; EAR **4.91%**; repayment **€1,222.54** a month; real rate **2.24%**; €1,000 in 10 years ≈ **€744** today`,
          answer: [{ list: [t`Unexpected inflation helps **borrowers** (the mortgage holder repays in cheaper euros) and hurts **savers and lenders**; deflation does the reverse.`] }],
          tips: [t`Always match the rate to the period: a monthly payment needs a monthly rate and the number of months.`],
          formulas: ['ear-annuity-payment', 'time-value', 'fisher'],
        },
      ],
    },
  ],
};
