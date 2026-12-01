import { t } from '../../lib/tag.js';

/**
 * Predicted Paper D — the most likely paper. Laid out like December 2025;
 * every question is on a topic that has come up on at least three of the
 * five papers. Questions from the five-paper analysis (1 December 2026);
 * answers, marking guides and common mistakes written for this site.
 */
export default {
  kind: 'paper',
  group: 'mocks',
  id: 'mock-d',
  title: 'Mock Exam D (most likely)',
  short: 'Mock D',
  accent: 'consumer',
  summary: t`**Laid out like December 2025.** Every question is on a topic that has come up on at least three of the five papers, worded the way the examiner words it: executive pay and agency, working capital in two industries, capital budgeting methods with an NPV/payback/PI calculation, bonds, systematic risk, a WACC calculation, capital structure theories and buybacks. Sit it in 2 hours with no notes, then open each answer for full working, a **marking guide** and common mistakes.`,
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
          id: 'mockd-q1a',
          label: '1(a)',
          marks: 20,
          type: 'essay',
          topics: ['governance', 'firm-objective'],
          prompt: t`Executive pay is often described as both a cause of agency problems and a way of solving them. Explain this statement, and describe other measures that may be used to align the interests of managers with those of shareholders. Use examples.`,
          approach: 'Three parts: (1) the agency problem itself; (2) why pay is both a **cause** and a **solution** (explain both sides with examples); (3) at least four **other** measures, each with how it works, an example and a limitation. End with a short evaluation.',
          answer: [
            {
              heading: 'The agency problem',
              list: [
                '**Separation of ownership and control:** shareholders (principals) own the company; managers (agents) run it.',
                '**Different goals:** managers may want higher pay, perks, job security, status and an easy life; shareholders want long-term value.',
                '**Asymmetric information:** shareholders cannot see managers\' effort or the true quality of their decisions, and monitoring is costly.',
                '**Agency costs** (Jensen & Meckling) = monitoring costs + bonding costs + residual loss.',
              ],
            },
            {
              heading: 'Why pay is a solution',
              list: [
                'Linking pay to performance makes managers\' wealth rise and fall with shareholders\' wealth.',
                { label: 'Main tools', items: ['**Share options:** worth more if the share price rises.', '**Restricted shares / long-term incentive plans (LTIPs):** shares that vest only if targets (e.g. total shareholder return against peers, return on capital) are met over 3+ years.', '**Bonuses** tied to profit, cash flow or, increasingly, environmental and social targets.'] },
                'Well designed: long vesting periods, holding requirements, relative (not absolute) targets, a mix of measures, and **clawback** if results are restated.',
              ],
            },
            {
              heading: 'Why pay is a cause',
              list: [
                '**Managers influence their own pay** through friendly boards and remuneration consultants, so pay can rise regardless of performance.',
                '**Options reward risk-taking:** gains if the price rises, no loss if it falls. Option-heavy pay at banks before 2008 is widely blamed for excessive risk.',
                '**Short-termism and manipulation:** bonuses based on annual profit or EPS encourage cutting R&D, earnings management, or buybacks timed to hit targets (e.g. accounting scandals at Enron and Wirecard involved inflated results).',
                '**Rewarding luck:** in a bull market every share rises, so options pay out without any managerial skill.',
                '**Excessive pay is itself a transfer** from shareholders to managers (e.g. shareholder revolts against large CEO awards in "say-on-pay" votes).',
              ],
            },
            {
              heading: 'Other measures to align managers with shareholders',
              list: [
                { label: 'Independent board of directors', items: ['Non-executive directors monitor managers, set pay and can replace the CEO; separating chair and CEO helps.', 'Limitation: "independent" directors may be friends of the CEO or lack time and information (Enron\'s board had many respected members).'] },
                { label: 'Shareholder activism and voting', items: ['Large institutional investors and activist funds engage with management, vote against pay or directors, or push for change (e.g. activist campaigns at Unilever and Disney).', 'Limitation: dispersed shareholders free-ride; activists may push short-term goals.'] },
                { label: 'Market for corporate control (takeovers)', items: ['Poorly run firms have low share prices and become takeover targets; managers lose their jobs.', 'Limitation: takeovers are expensive and slow; managers adopt defences (poison pills).'] },
                { label: 'Debt', items: ['Interest payments commit free cash flow, reducing waste; lenders monitor through covenants (Jensen).', 'Limitation: too much debt brings financial distress costs.'] },
                { label: 'Dividends and buybacks', items: ['Paying out spare cash stops managers using it for empire building.', 'Limitation: may starve the firm of funds for good projects.'] },
                { label: 'Regulation, disclosure and audit', items: ['Corporate governance codes (UK/Irish Code), audited accounts and disclosure of directors\' pay.', 'Limitation: comply-or-explain codes can be box-ticking; auditors may fail (Wirecard).'] },
                { label: 'Managerial labour market and reputation', items: ['Managers who perform well get better jobs; poor performers are fired.'] },
              ],
            },
            {
              heading: 'Evaluation',
              list: ['No single measure removes the agency problem: pay works only when it is itself well governed by an independent board and voted on by shareholders.', 'The best package rewards **long-term, risk-adjusted** performance and is combined with monitoring (boards, investors) and discipline (debt, takeovers).', 'Schoenmaker & Schramade add that targets should reflect **long-term value creation**, not only short-term share price.'],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Agency problem explained (separation, information, agency costs)', '3'], ['Pay as a solution: tools and good design', '4'], ['Pay as a cause, with examples', '4'], ['Other measures (4+), each with example and limitation', '7'], ['Evaluation / conclusion', '2']] } },
          ],
          tips: ['Answer **both** halves of the statement (cause and solution) before moving to "other measures".', 'Common mistake: listing mechanisms without examples or limitations. The examiner rewards evaluation.'],
        },
        {
          id: 'mockd-q1b',
          label: '1(b)',
          marks: 20,
          type: 'essay',
          topics: ['working-capital'],
          prompt: t`A supermarket chain may operate with negative net working capital, while a construction company may need to hold large amounts of working capital. Explain why, with reference to the components of working capital. What are the risks of holding too much or too little working capital?`,
          approach: 'Define NWC and its components, then go through **each component** for both businesses (a table works well). Link to the cash conversion cycle. Then risks of too much and of too little.',
          answer: [
            {
              heading: 'Definitions',
              list: [
                t`**Net working capital** $= \text{current assets} - \text{current liabilities}$.`,
                '**Components:** inventory, trade receivables (debtors), cash; less trade payables (creditors) and other short-term liabilities.',
                t`**Cash conversion cycle (CCC)** $= \text{inventory days} + \text{receivable days} - \text{payable days}$: how long cash is tied up in operations.`,
              ],
            },
            {
              heading: 'Component by component',
              table: {
                columns: ['Component', 'Supermarket (e.g. Tesco, Aldi)', 'Construction company'],
                rows: [
                  ['**Inventory**', 'Low: fast-moving goods (fresh food sold in days); just-in-time deliveries', 'High: materials on site and work in progress on long projects'],
                  ['**Receivables**', 'Almost none: customers pay immediately by cash or card', 'Very high: clients pay on stage certificates months later; retentions held back until completion'],
                  ['**Cash**', 'Low relative to sales: daily takings keep coming in', 'Needs a buffer for wages and subcontractors during long projects'],
                  ['**Payables**', 'Very high: strong bargaining power lets it pay suppliers after 30–60 days', 'Lower: suppliers and subcontractors expect quicker payment'],
                  ['**Result**', 'Current liabilities > current assets → **negative NWC**; negative CCC', 'Large positive NWC; long positive CCC (often 100+ days)'],
                ],
              },
            },
            {
              heading: 'Why this is not a problem for the supermarket',
              list: ['It sells goods **before** it pays for them, so suppliers finance its operations interest-free.', 'Steady daily cash sales let it meet bills as they fall due, so a current ratio below 1 is normal for the industry.', 'As it grows, payables grow faster than inventory, so growth **releases** cash.'],
            },
            {
              heading: 'Risks of holding too much working capital',
              list: ['**Lower profitability:** cash tied up in stock and debtors earns nothing and must be financed (opportunity cost, interest).', 'Storage, insurance and obsolescence costs of excess inventory (e.g. retailers stuck with unsold seasonal stock).', 'Higher risk of **bad debts** with large receivables (a real problem in construction).', 'A sign of weak management: loose credit control, poor stock control.'],
            },
            {
              heading: 'Risks of holding too little working capital',
              list: ['**Liquidity risk:** cannot pay suppliers, wages or tax on time, even if profitable; can lead to insolvency (e.g. Carillion\'s 2018 collapse involved heavy reliance on late payment of subcontractors).', '**Stock-outs:** empty shelves, lost sales, halted building sites.', 'Tight credit terms lose customers; stretching suppliers damages relationships, loses discounts and attracts regulatory scrutiny.', 'No buffer for shocks (a fall in sales, a supplier demanding faster payment).'],
            },
            {
              heading: 'Conclusion: the trade-off',
              list: ['Working capital is a trade-off between **liquidity** (safety) and **profitability** (efficiency).', 'The right level depends on the business model: what is dangerous for a builder is normal for a supermarket, so ratios should be compared with industry peers, not a "rule" such as a current ratio of 2.'],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Definitions: NWC, components, CCC', '3'], ['Supermarket explained by component', '4'], ['Construction company explained by component', '4'], ['Risks of too much working capital', '4'], ['Risks of too little working capital', '4'], ['Conclusion (liquidity vs profitability)', '1']] } },
          ],
          tips: ['Use the word "components" and go through them one by one: the question asks for it explicitly.', 'Common mistake: saying negative NWC is always dangerous. Explain why it is normal for a supermarket.'],
          formulas: ['working-capital', 'liquidity-ratios'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'mockd-q2a',
          label: '2(a)',
          marks: 15,
          type: 'essay',
          topics: ['capital-budgeting'],
          prompt: t`Apart from NPV, describe how the payback period, the internal rate of return and the profitability index are calculated. Why do firms still use these methods, and when might they lead to a different decision from NPV?`,
          answer: [
            {
              heading: 'How each is calculated',
              table: {
                columns: ['Method', 'Calculation', 'Decision rule'],
                rows: [
                  ['**Payback period**', 'Years until cumulative cash inflows repay the initial investment (discounted payback uses discounted cash flows)', 'Accept if payback ≤ a cut-off (e.g. 3 years)'],
                  ['**Internal rate of return (IRR)**', t`The discount rate that makes NPV = 0: $0 = -C_0 + \sum \frac{C_t}{(1+IRR)^t}$, found by trial and error or interpolation`, 'Accept if IRR > cost of capital'],
                  ['**Profitability index (PI)**', t`$PI = \frac{NPV}{C_0}$ (lecture version) or $\frac{PV(\text{inflows})}{C_0}$`, 'Accept if PI > 0 (or > 1); rank projects by PI when capital is limited'],
                ],
              },
            },
            {
              heading: 'Why firms still use them',
              list: ['**Payback:** simple, easy to explain; a rough measure of risk and liquidity; useful when cash is short or the future is very uncertain (e.g. fast-changing technology, political risk).', '**IRR:** a percentage is intuitive and easy to compare with the cost of capital; no need to agree an exact discount rate first; shows a "safety margin".', '**PI:** shows value created **per euro invested**, so it is useful under **capital rationing**.', 'Surveys (Graham & Harvey) show most CFOs use IRR and NPV almost equally, and over half use payback as a supplement.'],
            },
            {
              heading: 'When they disagree with NPV',
              list: [
                { label: 'Payback', items: ['Ignores the time value of money (simple payback) and **all cash flows after the cut-off**, so it rejects long-term projects with large later returns (e.g. R&D, infrastructure) and biases towards short-termism.', 'The cut-off is arbitrary.'] },
                { label: 'IRR', items: ['**Mutually exclusive projects of different scale:** a small project can have a higher IRR but a lower NPV.', '**Different timing** of cash flows can reverse the ranking.', '**Non-conventional cash flows** (signs change more than once) can give multiple IRRs or none.', '**Lending vs borrowing:** for a project with an inflow first, a higher IRR is worse.'] },
                { label: 'PI', items: ['Favours small projects with high returns per euro, which may give a lower total NPV among mutually exclusive projects.', 'With **indivisible** projects under rationing, ranking by PI may not give the best combination.'] },
              ],
            },
            { heading: 'Conclusion', list: ['NPV measures the value added in euros and is the theoretically correct rule; the other methods are useful **supplements** (risk, liquidity, rationing) but should not override NPV when they conflict.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['How each method is calculated (3 × 2)', '6'], ['Why firms still use them', '4'], ['When they conflict with NPV, with reasons', '4'], ['Conclusion', '1']] } },
          ],
          tips: ['A three-row table covers "how calculated" quickly and leaves time for the "why" and "when different" parts.'],
          formulas: ['payback', 'irr', 'profitability-index', 'npv'],
        },
        {
          id: 'mockd-q2b',
          label: '2(b)',
          marks: 15,
          type: 'calc',
          topics: ['capital-budgeting'],
          prompt: t`A firm is considering a project that costs €400,000 today and is expected to generate cash flows of €130,000 at the end of each of the next four years. The firm's cost of capital is 9%. Calculate the project's NPV, payback period and profitability index. Should the firm accept the project?`,
          given: [
            [t`$C_0$`, '€400,000'],
            ['Annual cash flow', '€130,000 at the end of years 1–4'],
            [t`$r$`, '9%'],
          ],
          working: [
            t`**Annuity factor (4 years, 9%):** $\dfrac{1 - 1.09^{-4}}{0.09} = 3.2397$`,
            t`**PV of inflows:** $130{,}000 \times 3.2397 = €421{,}164$`,
            t`**NPV:** $421{,}164 - 400{,}000 = +€21{,}164$`,
            t`**Payback:** cumulative inflows $130k, 260k, 390k$ after 3 years; $€10{,}000$ still to recover → $3 + \dfrac{10{,}000}{130{,}000} = 3.08$ years`,
            t`**PI (lecture version):** $\dfrac{NPV}{C_0} = \dfrac{21{,}164}{400{,}000} = 0.053$; or $\dfrac{PV(\text{inflows})}{C_0} = \dfrac{421{,}164}{400{,}000} = 1.053$`,
          ],
          result: t`NPV **+€21,164**; payback **3.08 years**; PI **0.053** (or **1.053**). **Accept**: NPV > 0.`,
          answer: [
            {
              heading: 'Decision and comment',
              list: ['**Accept:** positive NPV means the project earns more than the 9% cost of capital and adds about €21,000 of value.', 'PI > 0 (or > 1) agrees with NPV.', 'Payback is just over 3 years of a 4-year life, so most of the value comes late: the project is sensitive to the year-4 cash flow. If the firm used a 3-year cut-off it would wrongly reject it.', 'The margin is small (about 5% of the investment): a fall of about 5% in each annual cash flow, or a discount rate above roughly 11.4%, would make NPV negative, so sensitivity analysis is advisable.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Annuity factor or discounting each year', '3'], ['NPV', '3'], ['Payback with fraction of year', '3'], ['PI (either definition, stated)', '3'], ['Decision with reasoning', '3']] } },
          ],
          tips: ['State which PI definition you are using: both are accepted if labelled.', 'Common mistake: giving payback as "4 years" instead of interpolating within year 4.'],
          formulas: ['time-value', 'npv', 'payback', 'profitability-index'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'mockd-q3a',
          label: '3(a)',
          marks: 15,
          type: 'essay',
          topics: ['equity-bonds', 'bond-yields'],
          prompt: t`Explain the relationship between a bond's price, its coupon rate and its yield to maturity. Why might a bond that was issued at par later trade at a premium or at a discount? Use examples.`,
          answer: [
            {
              heading: 'Definitions',
              list: [
                '**Coupon rate:** the fixed annual interest as a % of face value, set at issue. It never changes.',
                '**Yield to maturity (YTM):** the return an investor earns if they buy at today\'s price and hold to maturity; the market\'s **current** required return on that bond.',
                t`**Price** = PV of the cash flows at the YTM: $P = \sum_{t=1}^{n} \frac{C}{(1+y)^t} + \frac{F}{(1+y)^n}$.`,
              ],
            },
            {
              heading: 'The relationship',
              table: {
                columns: ['If…', 'Then the bond trades at…', 'Why'],
                rows: [
                  ['Coupon = YTM', '**Par** (price = face value)', 'Coupons give exactly the return the market requires'],
                  ['Coupon > YTM', '**Premium** (price > par)', 'The bond pays more than the market requires, so investors bid the price up'],
                  ['Coupon < YTM', '**Discount** (price < par)', 'The bond pays less than required, so the price falls until the total return equals the YTM'],
                ],
              },
            },
            {
              heading: 'Price and yield move in opposite directions',
              list: ['A higher yield means future cash flows are discounted more heavily, so the price falls; lower yields raise prices.', 'Long-term bonds are more sensitive to yield changes than short-term bonds (more distant cash flows).', 'As maturity approaches, the price **pulls to par**.'],
            },
            {
              heading: 'Why a par bond later trades at a premium or discount',
              list: [
                '**Changes in market interest rates:** if the ECB raises rates or expected inflation rises, new bonds offer higher coupons, so old low-coupon bonds fall to a discount. Example: bonds issued in 2020–21 at very low coupons fell well below par in 2022 when rates rose.',
                '**Falling rates** do the opposite: older high-coupon bonds trade at a premium (e.g. bonds issued before 2008 when rates later fell to near zero).',
                '**Changes in credit risk:** a downgrade raises the required yield, so the price falls (e.g. Italian and Greek government bonds in the 2010–12 euro crisis); an upgrade raises the price (Irish government bonds after 2013).',
                '**Liquidity** and changes in demand (e.g. flight to safety pushing up German Bund prices).',
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Definitions of coupon, YTM, price formula', '3'], ['Par / premium / discount relationship', '4'], ['Inverse price–yield link', '2'], ['Reasons for premium/discount with examples', '6']] } },
          ],
          tips: ['Common mistake: saying the coupon changes. The coupon is fixed; the price adjusts.'],
          formulas: ['bond-pricing'],
        },
        {
          id: 'mockd-q3b',
          label: '3(b)',
          marks: 15,
          type: 'essay',
          topics: ['risk-return', 'cost-of-capital'],
          prompt: t`Explain the difference between systematic and unsystematic risk. Why does diversification reduce only one of them, and what does this imply for the return that investors should expect?`,
          answer: [
            {
              heading: 'The two types of risk',
              table: {
                columns: ['', 'Systematic (market) risk', 'Unsystematic (specific / unique) risk'],
                rows: [
                  ['Source', 'Economy-wide factors: recessions, interest rates, inflation, oil prices, pandemics', 'Events particular to one firm or industry: a failed product, a strike, a lawsuit, a CEO leaving'],
                  ['Affects', 'Almost all firms at the same time', 'One firm (or a few)'],
                  ['Example', 'The 2008 crisis and the 2020 Covid crash hit almost every share', 'A drug failing its trial hits one pharma company'],
                  ['Diversifiable?', '**No**', '**Yes**'],
                  ['Measured by', '**Beta (β)**', 'The rest of total variance'],
                ],
              },
            },
            {
              heading: 'Why diversification removes only unsystematic risk',
              list: ['Firm-specific shocks are largely **independent** across firms: one firm\'s bad news is offset by another\'s good news, so in a portfolio they cancel out.', 'Portfolio risk depends on the **covariances (correlations)** between shares; when correlation is below 1, portfolio σ is less than the weighted average of individual σs.', 'With about 20–30 shares across industries, most unsystematic risk disappears.', 'Systematic risk affects all shares in the **same direction**, so adding more shares cannot cancel it: portfolio risk falls towards the market\'s risk, not to zero.'],
            },
            {
              heading: 'Implication for expected return (CAPM)',
              list: [
                'Because investors can remove unsystematic risk cheaply by diversifying, the market does **not reward** it.',
                'Investors are compensated only for **systematic risk**, measured by beta.',
                t`**CAPM:** $E(r_i) = r_f + \beta_i(E(r_m) - r_f)$: a share with β = 1.5 should earn 1.5 times the market risk premium; a share with high total risk but low β (e.g. a gold-mining or biotech firm with mainly specific risk) should earn little more than the risk-free rate.`,
                'For firms: the cost of equity (and so the discount rate for projects) depends on β, not total volatility; diversifying through conglomerate acquisitions does not lower shareholders\' required return.',
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Definitions with examples', '4'], ['Why diversification removes unsystematic risk (correlation)', '4'], ['Why systematic risk remains', '2'], ['Implication: only β rewarded, CAPM', '5']] } },
          ],
          formulas: ['capm', 'portfolio-risk'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'mockd-q4a',
          label: '4(a)',
          marks: 15,
          type: 'calc',
          topics: ['cost-of-capital'],
          prompt: t`An Irish firm has issued a €30 million 6-year bond which is trading at 94. The bond's coupon is 4% and its yield to maturity is 5.2%. The yield on risk-free government bonds is 2.5%. The firm has 2,000,000 shares outstanding, trading at €22 per share. The company's beta is 1.2 and the expected return on the ISEQ Index is 9%. The firm is expected to pay a dividend of €1.10 per share next year, and its dividends are expected to grow at 4% a year. The corporate tax rate is 12.5%. What is the firm's weighted average cost of capital? (The cost of equity should be calculated as the average of two methods.)`,
          approach: t`Cost of debt = **YTM** (5.2%), not the coupon. "Expected to pay next year" → the €1.10 is already **D₁**. Debt at market value: 94% of face.`,
          given: [
            ['Bond', '€30m face, trading at 94, coupon 4%, YTM 5.2%'],
            [t`$r_f$, $E(r_m)$, $\beta$`, '2.5%, 9%, 1.2'],
            ['Shares', '2,000,000 at €22'],
            [t`$D_1$, $g$`, '€1.10, 4%'],
            [t`$T$`, '12.5%'],
          ],
          working: [
            t`**After-tax cost of debt:** $r_D(1 - T) = 5.2\% \times 0.875 = 4.55\%$`,
            t`**CAPM:** $r_E = 2.5\% + 1.2 \times (9\% - 2.5\%) = 2.5\% + 7.8\% = 10.3\%$`,
            t`**Dividend growth model:** $r_E = \dfrac{D_1}{P_0} + g = \dfrac{1.10}{22} + 4\% = 5\% + 4\% = 9.0\%$`,
            t`**Cost of equity (average):** $\dfrac{10.3\% + 9.0\%}{2} = 9.65\%$`,
            t`**Market values:** $E = 2m \times 22 = €44m$; $D = 0.94 \times 30m = €28.2m$; $V = €72.2m$`,
            t`**Weights:** $E/V = 60.94\%$; $D/V = 39.06\%$`,
            t`**WACC:** $0.6094 \times 9.65\% + 0.3906 \times 4.55\% = 5.88\% + 1.78\% = 7.66\%$`,
          ],
          result: t`WACC **≈ 7.66%** (cost of equity 9.65%, after-tax cost of debt 4.55%).`,
          answer: [
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['After-tax cost of debt using YTM', '3'], ['CAPM', '2'], ['Dividend growth model (D₁ given)', '2'], ['Average cost of equity', '1'], ['Market values of debt and equity', '3'], ['Weights and WACC', '4']] } },
          ],
          tips: ['Common mistakes: using the 4% coupon; using €30m face value; multiplying €1.10 by 1.04 (it is already next year\'s dividend); applying tax to the cost of equity.'],
          formulas: ['wacc', 'capm', 'dividend-growth-cost-of-equity'],
        },
        {
          id: 'mockd-q4b',
          label: '4(b)',
          marks: 15,
          type: 'essay',
          topics: ['cost-of-capital', 'capital-budgeting'],
          prompt: t`Should the firm use this WACC as the discount rate for all of its new investment projects? Explain, using examples.`,
          answer: [
            {
              heading: 'When the company WACC is right',
              list: ['The WACC is the return investors require on the firm\'s **existing** assets as a whole.', 'It is the right discount rate only for projects with the **same risk** as the firm\'s existing business, financed in the same proportions of debt and equity (e.g. expanding an existing product line or opening another branch).'],
            },
            {
              heading: 'Why not for all projects',
              list: [
                'The discount rate should reflect the **risk of the project**, not the risk of the company doing it (the "project cost of capital").',
                '**Riskier projects** (new markets, new technology, unproven products) need a higher rate. Using the company WACC makes them look too good, so the firm accepts value-destroying risky projects.',
                '**Safer projects** (cost-saving replacements, regulated activities) need a lower rate. Using the WACC rejects good safe projects.',
                'Over time a firm using one rate drifts towards riskier projects and its overall risk and WACC rise.',
                t`Illustration: a firm with WACC 7.66% considering a project with β = 1.8 should use around $2.5\% + 1.8 \times 6.5\% = 14.2\%$ for its equity-financed portion, not 7.66%.`,
              ],
            },
            {
              heading: 'Examples',
              list: ['A food manufacturer (low risk) entering biotech should use a discount rate based on biotech firms\' betas.', 'A utility investing in an overseas renewable project may need to add country risk.', 'Conglomerates such as Siemens or GE use divisional discount rates for different business units.'],
            },
            {
              heading: 'How to find a project rate',
              list: ['**Pure-play approach:** use the beta (unlevered and relevered) of listed firms that only do that activity.', '**Divisional WACCs** or **risk classes:** e.g. cost-saving projects at WACC − 2%, expansions at WACC, new products at WACC + 3%, speculative ventures at WACC + 6% (the risk-class table in the lecture).', 'Adjust for different financing if the project supports a different debt level.', 'Cash-flow forecasts should handle project-specific (diversifiable) risks; the discount rate should reflect only systematic risk.'],
            },
            {
              heading: 'Conclusion',
              list: ['No: use the company WACC only for average-risk projects. For others, use a project-specific rate that reflects the project\'s systematic risk.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['When the WACC is appropriate', '3'], ['Why one rate is wrong (risk mismatch, accept/reject errors)', '5'], ['Examples', '3'], ['Alternatives: pure-play, divisional rates, risk classes', '3'], ['Conclusion', '1']] } },
          ],
          tips: ['A diagram of the security market line with the single WACC as a flat line (showing which projects are wrongly accepted and rejected) earns marks quickly.'],
          formulas: ['wacc', 'capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'mockd-q5a',
          label: '5(a)',
          marks: 15,
          type: 'essay',
          topics: ['capital-structure'],
          prompt: t`Describe the trade-off theory and the pecking order theory of capital structure. Which theory better explains why highly profitable firms such as Apple or Google have historically used little debt?`,
          answer: [
            {
              heading: 'Trade-off theory',
              list: [
                'Firms balance the **benefits** of debt against its **costs**.',
                t`**Benefit:** the interest tax shield (interest is tax-deductible): $V_L = V_U + PV(\text{tax shield}) - PV(\text{distress costs})$.`,
                '**Costs:** financial distress, direct (legal fees) and indirect (lost customers, staff, suppliers, fire sales), plus agency costs of debt.',
                'Each firm has an **optimal target debt ratio** where the marginal tax benefit equals the marginal expected distress cost.',
                '**Predictions:** profitable firms with stable cash flows and tangible assets (utilities, property companies) should borrow more; risky firms with intangible assets borrow less.',
              ],
            },
            {
              heading: 'Pecking order theory (Myers & Majluf, 1984)',
              list: [
                'Managers know more than investors about the firm\'s value (**asymmetric information**).',
                'Issuing equity signals managers think shares are **overvalued**, so share prices fall on announcement.',
                'Firms therefore follow an order: **1. retained earnings → 2. debt → 3. new equity** (last resort).',
                'There is **no target** debt ratio; debt reflects past profitability and investment needs.',
                '**Predictions:** profitable firms generate lots of internal cash and so use **less** debt.',
              ],
            },
            {
              heading: 'Which explains Apple and Google?',
              list: [
                'Apple and Alphabet earned enormous profits and held huge cash balances, yet for many years had little or no debt.',
                '**Trade-off theory struggles:** they are highly profitable with large taxable income, so the tax shield would be valuable and distress risk tiny; the theory predicts they should borrow heavily.',
                '**Pecking order fits better:** their internal cash flow covered all investment, so they had no need to borrow or issue shares.',
                '**Trade-off can partly fit:** much of their value is **intangible** (technology, brands, people), which loses value in distress, so expected distress costs are higher than they appear; they also value **financial flexibility** for acquisitions and R&D.',
                'Later evidence: Apple began issuing bonds from 2013, partly to fund buybacks without repatriating overseas cash (a tax reason), consistent with trade-off logic when tax benefits changed.',
                '**Conclusion:** the pecking order better explains their low historic debt, with trade-off factors (intangible assets, flexibility, tax) explaining the details.',
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Trade-off theory: benefits, costs, optimum', '5'], ['Pecking order: information asymmetry, order, no target', '5'], ['Application to Apple/Google with conclusion', '5']] } },
          ],
          formulas: ['mm-propositions'],
        },
        {
          id: 'mockd-q5b',
          label: '5(b)',
          marks: 15,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`Compare share buybacks and cash dividends as ways of returning cash to shareholders. Why have buybacks become more popular? Use examples.`,
          answer: [
            {
              heading: 'The benchmark',
              list: ['In perfect markets (M&M 1961) a buyback and a dividend of the same size leave shareholders equally well off: with a dividend they get cash and the share price falls; with a buyback sellers get cash and remaining holders own a larger share of the firm.'],
            },
            {
              heading: 'Comparison',
              table: {
                columns: ['Feature', 'Cash dividends', 'Share buybacks'],
                rows: [
                  ['Who receives cash', 'All shareholders, pro rata', 'Only those who choose to sell'],
                  ['Commitment', 'Regular dividends are "sticky": cuts are punished', 'Flexible: can be one-off and varied each year'],
                  ['Signal', 'Steady, rising dividend signals confidence in long-term earnings', 'Signals managers think shares are **undervalued**'],
                  ['Tax (for most taxable investors)', 'Taxed as income when paid', 'Taxed as capital gains, only on sale, often at a lower rate'],
                  ['Effect on EPS and share count', 'No change in shares', 'Fewer shares → higher EPS (mechanically)'],
                  ['Suits', 'Income-seeking investors (pension funds, retirees)', 'Investors who prefer capital gains'],
                ],
              },
            },
            {
              heading: 'Why buybacks have become more popular',
              list: [
                '**Flexibility:** firms can return surplus cash without committing to pay it every year (useful for cyclical or one-off cash, e.g. oil companies after high-price years).',
                '**Tax efficiency** for many investors: capital gains are deferred and often taxed less.',
                '**Signalling undervaluation** and supporting the share price.',
                '**Offsetting dilution** from employee share options (common in tech firms).',
                '**Managerial incentives:** buybacks raise EPS and share prices, which can help meet bonus targets (an agency concern).',
                '**Adjusting capital structure:** reducing equity raises leverage towards a target.',
                'Examples: Apple has bought back hundreds of billions of dollars of shares since 2012; Alphabet and Meta run large programmes; buybacks have exceeded dividends for S&P 500 firms in many recent years. European banks and Shell use both.',
              ],
            },
            {
              heading: 'Drawbacks and evaluation',
              list: ['Buybacks at overvalued prices transfer wealth from remaining to selling shareholders.', 'Critics argue they can come at the expense of investment (short-termism), and the US introduced a 1% tax on buybacks in 2023.', 'Many firms use both: a stable regular dividend plus buybacks for surplus cash.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['M&M equivalence benchmark', '2'], ['Comparison of the two methods', '5'], ['Reasons buybacks are more popular, with examples', '6'], ['Drawbacks / evaluation', '2']] } },
          ],
          tips: ['Common mistake: claiming buybacks "create value" by raising EPS. The EPS rise is mechanical; value changes only through tax, signalling or agency effects.'],
          formulas: ['payout-mechanics'],
        },
      ],
    },
  ],
};
