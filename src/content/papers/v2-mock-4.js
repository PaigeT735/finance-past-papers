import { t } from '../../lib/tag.js';

/**
 * v2 Mock Paper 4: Difficulty and synthesis. From "Intro to Finance (BUU22550):
 * Exam intelligence report and five mock papers" (12 December 2026).
 */
export default {
  kind: 'paper',
  group: 'v2',
  id: 'v2-mock-4',
  title: 'v2: Mock 4 · Difficulty and synthesis',
  short: 'v2: Mock 4',
  accent: 'monopoly',
  summary: t`**Purpose:** harder, multi-stage versions of her favourite templates: a **WACC with four sources of finance** used for a decision, a **project NPV with differential inflation** and working capital, a **two-stage DDM reconciled with the CAPM**, and buybacks vs dividends. Plus essays that require linking topics across the module.`,
  meta: [
    ['Paper', 'BUU22550 Introduction to Finance · Mock Paper 4 · Semester 1 2026/27'],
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
          id: 'v2m4-q1a',
          label: '1(a)',
          marks: 20,
          type: 'essay',
          topics: ['governance', 'capital-budgeting', 'capital-structure', 'dividends', 'working-capital'],
          prompt: t`Agency problems are not confined to executive pay. Explain how conflicts of interest between managers, shareholders and debtholders can influence a firm's capital budgeting, capital structure, dividend and working capital decisions. Evaluate the mechanisms available to reduce these conflicts.`,
          approach: 'The examiner wants agency applied to each area of the module, not a generic definition. Brief definition, then problem / example / mitigation for each of the four decisions, then a conclusion.',
          answer: [
            { heading: 'Definition (brief)', paras: 'Principal–agent conflict arising from the separation of ownership and control and from information asymmetry. Agency costs = monitoring + bonding + residual loss.' },
            {
              heading: 'Agency across the four big decisions',
              table: {
                columns: ['Decision', 'Agency problem', 'Example', 'Mitigation'],
                rows: [
                  ['Capital budgeting', 'Empire building (accepting negative-NPV projects to grow the firm); pet projects; short-termism (rejecting long-payback, positive-NPV projects such as R&D to hit EPS targets); excessive risk-aversion', 'Value-destroying acquisitions; cutting R&D near bonus dates', 'Board approval of large projects, post-audits, long-term incentive plans, NPV-based hurdle rates'],
                  ['Capital structure', 'Managers avoid debt for a "quiet life" (less discipline); shareholder–bondholder conflicts: risk-shifting, underinvestment (debt overhang), asset stripping', 'A distressed firm gambling on risky projects', 'Debt itself disciplines managers (Jensen); covenants protect bondholders'],
                  ['Dividends / payout', 'Hoarding free cash flow instead of paying it out; timing buybacks to inflate EPS for bonuses or offset option dilution', 'Large cash piles with no positive-NPV uses', 'Dividend commitments; shareholder pressure; buyback disclosure rules'],
                  ['Working capital', 'Excess cash and inventory as a "comfort" buffer; manipulating receivables or payables to dress up quarter-end figures; stretching suppliers to hit cash targets', 'Channel stuffing; window dressing', 'Internal audit; performance measured on economic profit, which charges for capital tied up'],
                ],
              },
            },
            { heading: 'Conclusion', paras: 'Agency costs touch every financial decision. Good governance (independent boards, aligned long-term pay, active investors, debt discipline, and S&S long-term value thinking) reduces them.' },
            { heading: 'Marks (20)', paras: 'Definition 2; 4 areas × 4 marks (problem, example, mitigation); conclusion 2.' },
          ],
        },
        {
          id: 'v2m4-q1b',
          label: '1(b)',
          marks: 20,
          type: 'essay',
          topics: ['capital-budgeting', 'cash-flow-estimation', 'macro'],
          prompt: t`"An NPV analysis is only as good as its inputs." Discuss this statement. In your answer, consider how forecast cash flows, the choice of discount rate and the treatment of inflation can each lead to incorrect investment decisions, and explain how a firm might guard against these errors.`,
          approach: 'Principle → cash flow forecasts → discount rate → inflation → tax and timing → responses → conclusion.',
          answer: [
            { heading: 'The principle', paras: t`$NPV = \sum CF_t/(1 + r)^t - I_0$. It is the theoretically correct rule, but every input is an estimate.` },
            {
              heading: 'Cash flow forecasts',
              list: [
                'Sales volumes, prices, costs, timing.',
                'Optimism bias and managers\' incentives to inflate forecasts to win approval (agency).',
                'Cannibalisation and side effects missed.',
                'Working capital forgotten.',
                'Salvage values and terminal values that dominate.',
              ],
            },
            {
              heading: 'Discount rate',
              list: ['The WACC estimate depends on beta, the market risk premium, rf and weights.', 'Using one company-wide WACC for projects of different risk.', 'A 1–2% error can flip the sign of the NPV for long projects.'],
            },
            {
              heading: 'Inflation',
              list: [
                'Must be treated consistently: nominal cash flows with a nominal rate, or real with real.',
                'Mixing them (e.g. real cash flows at a nominal rate) biases the NPV downwards.',
                'Different items inflate at different rates (wages vs prices).',
                'Depreciation tax shields are fixed in nominal terms.',
              ],
            },
            { heading: 'Tax and timing', paras: 'Tax rates, capital allowances, delays.' },
            {
              heading: 'Responses',
              list: ['Sensitivity analysis (vary one input at a time).', 'Scenario analysis (best/base/worst case).', 'Break-even analysis.', 'Monte Carlo simulation.', 'Real options (expand, abandon, delay).', 'Post-audits.', 'Cross-checking with IRR or payback.'],
            },
            { heading: 'Conclusion', paras: 'NPV is still the best rule, but use it with judgement and risk analysis.' },
            { heading: 'Marks (20)', paras: 'Principle 2; forecasts 5; discount rate 4; inflation 4; responses 4; conclusion 1.' },
          ],
          formulas: ['npv', 'fisher', 'project-cash-flows'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'v2m4-q2a',
          label: '2(a)',
          marks: 20,
          type: 'calc',
          topics: ['cost-of-capital'],
          prompt: t`Kilkenny Components plc has the following sources of finance (see the table below). The company's beta is 1.2, the risk-free rate is 3% and the expected market return is 8%. Next year's earnings per share are expected to be €0.50, of which 60% will be paid out as dividends; the firm's return on equity is 12.5%. The corporate tax rate is 12.5%. Calculate the cost of each source of finance (with the cost of equity as the average of the CAPM and the dividend discount model, using a sustainable growth rate), the market-value weights, and the WACC. The firm is considering a project of average risk with an IRR of 9.5%: should it be accepted?`,
          table: { columns: ['Source', 'Details'], rows: [['Ordinary shares', '5,000,000 shares trading at €4.20'], ['6% preference shares', '2,000,000 shares (€1 par), trading at €0.80'], ['5% bonds, 6 years to maturity', '€8m face value, trading at 95, yield to maturity 6.02%'], ['Bank loan (long term)', '€3m at a fixed interest rate of 5.5%']] },
          approach: t`Four market values → four costs (CAPM and DDM with $g = b \times ROE$; $k_p = D_p/P_p$ with **no** tax adjustment; bond YTM and loan rate after tax) → WACC → compare with the 9.5% IRR.`,
          given: [
            ['Ordinary shares', '5,000,000 at €4.20'],
            ['6% preference shares', '2,000,000 (€1 par) at €0.80'],
            ['5% bonds', '€8m face at 95, YTM 6.02%'],
            ['Bank loan', '€3m at 5.5%'],
            [t`$\beta$, $r_f$, $R_m$`, '1.2, 3%, 8%'],
            [t`$EPS_1$, payout, ROE`, '€0.50, 60%, 12.5%'],
            [t`$t$`, '12.5%'],
          ],
          working: [
            t`**Step 1. Market values:** equity $5{,}000{,}000 \times 4.20 = €21.0m$; preference $2{,}000{,}000 \times 0.80 = €1.6m$; bonds $€8m \times 95/100 = €7.6m$; loan (book value = market value) $€3.0m$; total $€33.2m$.`,
            t`**Weights:** 63.25%, 4.82%, 22.89%, 9.04%.`,
            t`**Step 2. CAPM:** $3\% + 1.2 \times (8\% - 3\%) = 9.00\%$`,
            t`**DDM:** retention $b = 1 - 0.6 = 0.4$, so $g = b \times ROE = 0.4 \times 12.5\% = 5\%$. $D_1 = 0.6 \times €0.50 = €0.30$. $k_e = 0.30/4.20 + 5\% = 7.14\% + 5\% = 12.14\%$`,
            t`**Average cost of equity:** $10.57\%$`,
            t`**Step 3. Preference:** $k_p = D_p/P_p = (6\% \times €1)/€0.80 = 7.50\%$ (not tax-deductible).`,
            t`**Bonds:** $k_d = 6.02\% \times (1 - 0.125) = 5.27\%$. **Bank loan:** $5.5\% \times 0.875 = 4.81\%$.`,
            t`**Step 4. WACC** $= 6.687\% + 0.361\% + 1.206\% + 0.435\% = 8.69\%$`,
          ],
          result: t`WACC **8.69%**. IRR 9.5% > 8.69%, so **accept** (if the project has average risk and doesn't change the financing mix).`,
          answer: [
            {
              heading: 'Step 1. Market values',
              table: {
                columns: ['Source', 'Calculation', 'Market value (€m)', 'Weight'],
                rows: [['Ordinary shares', '5,000,000 × €4.20', '21.0', '63.25%'], ['Preference shares', '2,000,000 × €0.80', '1.6', '4.82%'], ['Bonds', '€8m × 95/100', '7.6', '22.89%'], ['Bank loan', 'book value = market value', '3.0', '9.04%'], ['**Total**', '', '**33.2**', '**100%**']],
              },
            },
            {
              heading: 'Step 4. WACC',
              table: {
                columns: ['Source', 'Weight', 'Cost', 'Weight × cost'],
                rows: [['Equity', '0.6325', '10.57%', '6.687%'], ['Preference', '0.0482', '7.50%', '0.361%'], ['Bonds', '0.2289', '5.27%', '1.206%'], ['Loan', '0.0904', '4.81%', '0.435%'], ['**WACC**', '', '', '**8.69%**']],
              },
            },
            { heading: 'Decision', paras: "The project's IRR of 9.5% > WACC of 8.69%, so **accept**, provided the project has the same risk as the firm's existing business and doesn't change its financing mix." },
            {
              heading: 'Marking scheme (20)',
              table: {
                columns: ['Component', 'Marks'],
                rows: [['Market values and weights (four sources)', '4'], ['CAPM', '2'], ['g = b × ROE, D1, DDM', '4'], ['Preference cost (not tax-adjusted)', '3'], ['After-tax bond and loan costs', '3'], ['WACC', '2'], ['Decision with caveat', '2']],
              },
            },
          ],
          tips: ['Common mistake: tax-adjusting the preference dividend.', 'Common mistake: using the par value (€1) instead of the market price (€0.80).', 'Common mistake: using the bond coupon (5%) instead of the YTM.', 'Common mistake: using the EPS as D1.'],
          formulas: ['wacc', 'capm', 'dividend-growth-cost-of-equity', 'plowback-growth', 'irr'],
        },
        {
          id: 'v2m4-q2b',
          label: '2(b)',
          marks: 10,
          type: 'essay',
          topics: ['cost-of-capital', 'capital-budgeting'],
          prompt: t`Under what circumstances would it be wrong for Kilkenny Components to use its WACC to evaluate a new project? Use examples.`,
          approach: 'Four situations, plus the SML vs flat WACC bias.',
          answer: [
            {
              heading: 'When the WACC is the wrong discount rate',
              list: [
                { label: "The project's risk differs from the firm's", items: ['A riskier project, e.g. diversification into a new industry, needs a higher rate.', 'A safer one, e.g. a cost-saving replacement, needs a lower rate.', 'Use pure-play betas (unlever, then relever).'] },
                'The project changes the capital structure or debt capacity: use an adjusted rate or APV.',
                "Large projects that change the firm's overall risk.",
                'Overseas projects with country risk or currency risk.',
                'Using the WACC for everything leads to over-investing in risky projects and under-investing in safe ones. Draw this with the SML vs a flat WACC line.',
                'Equity cash flows should be discounted at k_e, not the WACC.',
              ],
            },
            { heading: 'Marks (10)', paras: '4 situations × 2 + the diagram/explanation of the bias 2.' },
          ],
          formulas: ['wacc', 'capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'v2m4-q3a',
          label: '3(a)',
          marks: 22,
          type: 'calc',
          topics: ['cash-flow-estimation', 'capital-budgeting', 'macro'],
          prompt: t`A firm is evaluating a 4-year project. Equipment costing €200,000 will be bought now and depreciated straight-line to zero over 4 years, with no salvage value. The project will sell 10,000 units per year. In today's prices, the selling price is €30 per unit, variable costs are €15 per unit and incremental fixed costs are €40,000 per year. Selling prices are expected to rise at 4% per year, variable costs at 5% per year and fixed costs at 3% per year, starting in year 1. Working capital equal to 10% of each year's sales revenue must be in place at the start of that year, and it is released at the end of year 4. The corporate tax rate is 20%. The firm's real cost of capital is 7% and general inflation is expected to be 3%. Calculate the NPV of the project.`,
          approach: t`Nominal cash flows → nominal rate via Fisher: $(1.07)(1.03) - 1$. Inflate each item at its own rate; depreciation stays fixed; WC is needed at the **start** of each year and released at the end of year 4.`,
          given: [
            ['Equipment', '€200,000, straight-line to zero over 4 years, no salvage'],
            ['Volume', '10,000 units a year'],
            ["Today's prices", 'Price €30 (+4%/yr), variable cost €15 (+5%/yr), fixed costs €40,000 (+3%/yr), from year 1'],
            ['Working capital', "10% of each year's sales, at the start of that year; released end of year 4"],
            ['Tax', '20%'],
            ['Rates', 'Real cost of capital 7%; general inflation 3%'],
          ],
          working: [
            t`**Discount rate (Fisher):** nominal $= (1.07)(1.03) - 1 = 10.21\%$. The cash flows are inflated (nominal), so use the nominal rate.`,
            t`**Depreciation** $= €200{,}000/4 = €50{,}000$ per year (fixed in nominal terms).`,
            t`**OCF** $= EBITDA - \text{tax}$, which equals $(EBITDA - Dep)(1 - t) + Dep$: year 1 $€100{,}640.00$; year 2 $€103{,}335.20$; year 3 $€106{,}085.10$; year 4 $€108{,}889.02$ (table below).`,
            t`**Working capital flows:** $-31{,}200.00$ at $t_0$; $-1{,}248.00$; $-1{,}297.92$; $-1{,}349.84$; $+35{,}095.76$ at $t_4$.`,
            t`**NPV at 10.21%:** $-231{,}200.00 + 90{,}184.19 + 84{,}007.27 + 78{,}240.19 + 97{,}596.13 = +€118{,}827.78$`,
          ],
          result: t`NPV **+€118,827.78** at 10.21% nominal. **Accept.**`,
          answer: [
            {
              heading: 'Operating cash flows (each item inflated at its own rate from year 1)',
              table: {
                columns: ['Year', 'Revenue (10,000 × €30 × 1.04ᵗ)', 'Variable costs (10,000 × €15 × 1.05ᵗ)', 'Fixed costs (€40k × 1.03ᵗ)', 'EBITDA', 'Tax at 20% on (EBITDA − 50k)', 'OCF'],
                rows: [
                  ['1', '312,000.00', '157,500.00', '41,200.00', '113,300.00', '12,660.00', '100,640.00'],
                  ['2', '324,480.00', '165,375.00', '42,436.00', '116,669.00', '13,333.80', '103,335.20'],
                  ['3', '337,459.20', '173,643.75', '43,709.08', '120,106.37', '14,021.27', '106,085.10'],
                  ['4', '350,957.57', '182,325.94', '45,020.35', '123,611.28', '14,722.26', '108,889.02'],
                ],
              },
              paras: '(OCF = EBITDA − tax, which equals (EBITDA − Dep)(1 − t) + Dep.)',
            },
            {
              heading: 'Working capital = 10% of each year\'s sales, in place at the start of that year',
              table: {
                columns: ['Time', 'WC level needed', 'Cash flow (− change)'],
                rows: [['0', '31,200.00 (for year 1)', '−31,200.00'], ['1', '32,448.00', '−1,248.00'], ['2', '33,745.92', '−1,297.92'], ['3', '35,095.76', '−1,349.84'], ['4', '0 (released)', '+35,095.76']],
              },
            },
            {
              heading: 'NPV at 10.21%',
              table: {
                columns: ['Time', 'Equipment', 'OCF', 'WC', 'Net cash flow', 'Discount factor', 'PV'],
                rows: [
                  ['0', '−200,000', '—', '−31,200.00', '−231,200.00', '1.0000', '−231,200.00'],
                  ['1', '', '100,640.00', '−1,248.00', '99,392.00', '0.9074', '90,184.19'],
                  ['2', '', '103,335.20', '−1,297.92', '102,037.28', '0.8233', '84,007.27'],
                  ['3', '', '106,085.10', '−1,349.84', '104,735.26', '0.7470', '78,240.19'],
                  ['4', '', '108,889.02', '+35,095.76', '143,984.78', '0.6778', '97,596.13'],
                  ['', '', '', '', '', '**NPV**', '**+€118,827.78**'],
                ],
              },
            },
            { heading: 'Decision', paras: '**Accept.** Note that costs inflate faster than prices, so margins shrink over time; the project is still clearly positive.' },
            {
              heading: 'Marking scheme (22)',
              table: {
                columns: ['Component', 'Marks'],
                rows: [['Nominal discount rate via Fisher', '3'], ['Inflating each item at its own rate', '5'], ['Depreciation tax shield and OCF', '4'], ['WC timing (start of year) and release', '5'], ['Discounting and NPV', '3'], ['Decision and comment', '2']],
              },
            },
          ],
          tips: ['Common mistake: discounting nominal cash flows at the 7% real rate.', 'Common mistake: using 7% + 3% = 10% instead of 10.21%.', 'Common mistake: inflating depreciation.', 'Common mistake: putting WC changes at the end of the year rather than the start.', 'Common mistake: forgetting to release WC in year 4.'],
          formulas: ['fisher', 'project-cash-flows', 'npv'],
        },
        {
          id: 'v2m4-q3b',
          label: '3(b)',
          marks: 8,
          type: 'essay',
          topics: ['macro', 'capital-budgeting'],
          prompt: t`Explain why the firm must not discount these nominal cash flows at the real cost of capital, and comment on how sensitive your answer might be to the inflation assumptions.`,
          approach: 'Consistency argument, why nominal is preferred, sensitivity.',
          answer: [
            {
              heading: 'Key points',
              list: [
                '**Consistency:** nominal cash flows include inflation, so the rate must too. Discounting them at the real rate overstates the NPV. The reverse (real cash flows at a nominal rate) understates it and rejects good projects.',
                "**Why nominal is often preferred:** tax depreciation is fixed in nominal terms, and different items inflate at different rates (as here), so a real analysis can't capture them easily.",
                '**Sensitivity:** vary the key inputs (price inflation, cost inflation, volume, discount rate) one at a time to see which flips the NPV. Here, if cost inflation persistently exceeds price inflation, margins erode. Also do scenario and break-even analysis.',
              ],
            },
            { heading: 'Marks (8)', paras: 'Consistency argument 4; sensitivity explanation 4.' },
          ],
          formulas: ['fisher'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'v2m4-q4a',
          label: '4(a)',
          marks: 10,
          type: 'calc',
          topics: ['valuation', 'dividends'],
          prompt: t`A firm is expected to pay a dividend of €1.20 per share next year. Dividends are then expected to grow at 20% per year for the following two years and at 5% per year indefinitely after that. If shareholders require a return of 11%, what is the value of the share according to the dividend discount model?`,
          approach: t`€1.20 is $D_1$. $D_2$, $D_3$ at 20%; $D_4$ at 5%. $P_3$ uses $D_4$ and is discounted 3 years.`,
          given: [
            [t`$D_1$`, '€1.20'],
            ['Growth', '20% for two years, then 5% forever'],
            [t`$r$`, '11%'],
          ],
          working: [
            t`**Dividends:** $D_1 = 1.20$; $D_2 = 1.20 \times 1.20 = 1.44$; $D_3 = 1.44 \times 1.20 = 1.728$; $D_4 = 1.728 \times 1.05 = 1.8144$`,
            t`**Terminal value:** $P_3 = D_4/(r - g) = 1.8144/(0.11 - 0.05) = €30.24$`,
            t`**Price today:** $P_0 = \dfrac{1.20}{1.11} + \dfrac{1.44}{1.11^2} + \dfrac{1.728 + 30.24}{1.11^3} = 1.0811 + 1.1687 + 23.3746 = €25.62$`,
          ],
          result: t`Share value **€25.62**.`,
          answer: [{ heading: 'Marks (10)', paras: 'Dividends 3; terminal value 3; discounting 3; answer 1.' }],
          formulas: ['multi-stage-ddm', 'gordon-growth'],
        },
        {
          id: 'v2m4-q4b',
          label: '4(b)',
          marks: 10,
          type: 'calc',
          topics: ['valuation', 'cost-of-capital', 'risk-return'],
          prompt: t`The share actually trades at €30. If the market instead expects dividends to grow at a constant 5% from next year's dividend of €1.20, what return are investors implicitly requiring? With a risk-free rate of 3%, a beta of 1.0 and a market risk premium of 6%, what return does the CAPM suggest? Comment on the differences between your answers.`,
          approach: t`Rearrange the Gordon model: $r = D_1/P_0 + g$. Then CAPM. Compare.`,
          given: [
            [t`$P_0$`, '€30'],
            [t`$D_1$, $g$`, '€1.20, 5%'],
            [t`$r_f$, $\beta$, MRP`, '3%, 1.0, 6%'],
          ],
          working: [
            t`**Implied return:** from $P_0 = D_1/(r - g)$, $r = D_1/P_0 + g$. With $D_1 = €1.20$ (per part a; state your assumption): $r = 1.20/30 + 5\% = 4\% + 5\% = 9\%$`,
            t`**CAPM:** $r = 3\% + 1.0 \times 6\% = 9\%$`,
          ],
          result: t`Implied return **9%**; CAPM **9%**.`,
          answer: [
            { heading: 'Comment', paras: 'The two methods agree, so the share is fairly priced at €30 under constant growth. If the DDM implied more than the CAPM, the share would look undervalued. In part (a), with higher early growth but r = 11%, the value is lower: a different required return changes value dramatically.' },
            { heading: 'Marks (10)', paras: 'Implied r 4; CAPM 3; comparison/comment 3.' },
          ],
          formulas: ['dividend-growth-cost-of-equity', 'capm'],
        },
        {
          id: 'v2m4-q4c',
          label: '4(c)',
          marks: 10,
          type: 'essay',
          topics: ['valuation', 'cost-of-capital'],
          prompt: t`Using your answers above, explain why dividend discount model valuations are so sensitive to growth assumptions, and what this implies for the reliability of the cost of equity used in a WACC.`,
          approach: 'A numerical sensitivity illustration, then the reliability of DDM- and CAPM-based costs of equity.',
          answer: [
            { heading: 'Sensitivity', paras: 'With D1 = 1.20 and r = 9%, g = 5% gives P = €30; g = 6% gives €40; g = 4% gives €24. A 1-point change in g moves the price by about 33%, because value depends on (r − g).' },
            { heading: 'Reliability of a DDM-based k_e', list: ['Relies on market efficiency (the price is correct).', 'g is hard to estimate (analyst forecasts, b × ROE, history).', "Can't be used for non-payers."] },
            { heading: 'Reliability of a CAPM-based k_e', list: ['Beta is unstable.', 'The market risk premium is uncertain (historical vs forward-looking).', 'Choice of rf.'] },
            { heading: 'In practice', paras: "Firms triangulate by averaging methods (as in the exam's WACC questions) and use ranges." },
            { heading: 'Marks (10)', paras: 'Numerical sensitivity illustration 3; DDM reliability 3; CAPM reliability 3; conclusion 1.' },
          ],
          formulas: ['gordon-growth', 'capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'v2m4-q5a',
          label: '5(a)',
          marks: 15,
          type: 'calc',
          topics: ['dividends'],
          prompt: t`A company has 5 million shares outstanding, operating assets with a market value of €90m and €10m of surplus cash. It expects earnings of €9m next year from its operations. Ignoring taxes: (i) what is the current share price? (ii) If the company pays the surplus cash as a special dividend, what happens to the share price and to shareholders' wealth? (iii) If instead it uses the cash to buy back shares at the current price, how many shares are repurchased, what is the new share price, and what happens to EPS and the P/E ratio? Does the change in EPS create value?`,
          approach: 'Firm value = operating assets + cash. Compare the dividend and the buyback on price, wealth, EPS and P/E.',
          given: [
            ['Shares', '5 million'],
            ['Operating assets', '€90m (market value)'],
            ['Surplus cash', '€10m'],
            ['Earnings next year', '€9m (from operations)'],
          ],
          working: [
            t`**Starting position:** firm value $= €90m + €10m = €100m$; price $= €100m/5m = €20$; EPS $= €9m/5m = €1.80$; P/E $= 20/1.80 = 11.11$.`,
            t`**Special dividend of €10m (€2 per share):** ex-dividend value $= €90m$, so price $= €18$. Shareholder wealth $= €18$ share $+ €2$ cash $= €20$ (unchanged). EPS $= €1.80$ (earnings come from the operating assets); P/E $= 18/1.80 = 10.0$.`,
            t`**Buyback of €10m at €20:** 500,000 shares bought, leaving 4.5m. Value $= €90m$, so price $= 90/4.5 = €20$ (unchanged). Wealth: sellers get €20 cash; holders keep a €20 share. Unchanged. EPS $= 9/4.5 = €2.00$ (up 11%); P/E $= 20/2 = 10.0$.`,
          ],
          result: t`(i) **€20**. (ii) Price falls to **€18**; wealth unchanged at €20. (iii) **500,000** shares bought; price stays **€20**; EPS rises to **€2.00**, P/E falls to **10.0**. The EPS rise **does not create value**.`,
          answer: [
            { heading: 'Conclusion', paras: 'In perfect markets (M&M) shareholders are equally well off. The EPS increase from a buyback is not value creation: P/E falls because, with the cash gone, the remaining equity carries the riskier operating assets. In reality, taxes, signalling and agency costs break the tie.' },
            {
              heading: 'Marking scheme (15)',
              table: { columns: ['Component', 'Marks'], rows: [['Initial price, EPS, P/E', '3'], ['Dividend: ex-dividend price and wealth', '4'], ['Buyback: shares, price, EPS, P/E', '5'], ['Interpretation (M&M, EPS illusion)', '3']] },
            },
          ],
          formulas: ['payout-mechanics'],
        },
        {
          id: 'v2m4-q5b',
          label: '5(b)',
          marks: 15,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`In practice, why might the choice between cash dividends and share buybacks matter to shareholders, and why do some profitable firms pay no dividends at all? Use examples.`,
          approach: 'Trends → why buybacks → why dividends → why some pay nothing.',
          answer: [
            { heading: 'Trends', paras: 'Buybacks now exceed dividends for many US firms. Firms keep regular dividends stable (Lintner) and use buybacks for variable or excess cash (Apple, Alphabet, Ryanair).' },
            { heading: 'Why choose buybacks', list: ['Flexibility (no commitment).', 'Tax (capital gains, deferral).', 'Undervaluation signal.', 'Offsets option dilution.', 'Raises leverage.', 'EPS targets (agency concern).'] },
            { heading: 'Why choose dividends', list: ['A strong commitment signal.', 'Clientele demand (pensioners, funds).', 'Reduces free cash flow problems.', 'Treats all shareholders equally.', 'No risk of overpaying for the shares.'] },
            {
              heading: 'Why some pay nothing',
              list: [
                'Growth firms with abundant positive-NPV projects; internal funds are cheapest (pecking order), e.g. Amazon or Tesla historically; start-ups.',
                'Loss-making or cash-constrained firms.',
                'Debt covenants restrict payouts.',
                'Tax: shareholders prefer capital gains.',
                "Avoiding a commitment they can't sustain (a later cut sends a negative signal).",
                'Prefer buybacks instead (Berkshire Hathaway).',
                'Legal limits (insufficient distributable reserves).',
              ],
            },
            { heading: 'Marks (15)', paras: 'Practice and trends 3; buyback reasons 4; dividend reasons 3; no-dividend reasons with examples 5.' },
          ],
          formulas: ['payout-mechanics'],
        },
      ],
    },
  ],
};
