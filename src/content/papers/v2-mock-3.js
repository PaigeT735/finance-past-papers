import { t } from '../../lib/tag.js';

/**
 * v2 Mock Paper 3: Underexamined topics. From "Intro to Finance (BUU22550):
 * Exam intelligence report and five mock papers" (12 December 2026).
 */
export default {
  kind: 'paper',
  group: 'v2',
  id: 'v2-mock-3',
  title: 'v2: Mock 3 · Underexamined topics',
  short: 'v2: Mock 3',
  accent: 'welfare',
  summary: t`**Purpose:** tests material on the 2026/27 recap list that O'Hagan Luff has never (or only once) examined: **time value**, equity features, **risk and return**, the DDM cases and growth, **free-cash-flow valuation**, **leverage and slack**, and the critique of finance. The format is unchanged.`,
  meta: [
    ['Paper', 'BUU22550 Introduction to Finance · Mock Paper 3 · Semester 1 2026/27'],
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
          id: 'v2m3-q1a',
          label: '1(a)',
          marks: 15,
          type: 'essay',
          topics: ['valuation', 'sustainable-finance', 'firm-objective'],
          prompt: t`"Financial valuations are only as reliable as the assumptions behind them." Discuss the main criticisms that have been made of finance and of financial valuation models, using examples from the module.`,
          approach: 'What mainstream finance assumes → four or more critiques with examples → conclusion.',
          answer: [
            {
              heading: 'What mainstream finance assumes',
              list: ['Rational investors.', 'Efficient markets.', 'Maximising shareholder value.', 'Risk measured by beta or variance.', 'Value = PV of future cash flows.'],
            },
            {
              heading: 'Critiques',
              list: [
                '**Valuations rest on forecasts:** DCF/DDM are highly sensitive to the growth rate and discount rate. Small changes in g or r give huge changes in value (especially the terminal value, often 60–80% of the total), which invites "garbage in, garbage out" and manipulation.',
                '**Short-termism:** quarterly earnings pressure and stock-based pay push managers to cut R&D and investment.',
                '**Externalities ignored:** shareholder primacy leaves out social and environmental costs (S&S: value should be integrated: financial + social + environmental). Climate risks are mispriced.',
                '**Behavioural finance:** overconfidence, herding and bubbles (dot-com, 2008) contradict market efficiency.',
                "**Models fail in crises:** correlations go to 1 and diversification fails; CAPM's empirical weakness.",
                '**Financialisation:** buybacks and leverage boost EPS over real investment; rising inequality.',
              ],
            },
            { heading: 'Conclusion', paras: 'The tools are still useful but must be used with judgement, sensitivity analysis and a long-term, stakeholder-aware lens.' },
            { heading: 'Marks (15)', paras: 'Assumptions 3; 4+ critiques with examples 10; conclusion 2.' },
          ],
        },
        {
          id: 'v2m3-q1b',
          label: '1(b)',
          marks: 15,
          type: 'calc',
          topics: ['time-value'],
          prompt: t`Why does money have a time value? Using an annual interest rate of 6%, calculate: (i) the present value of €5,000 received at the end of each year for 10 years; (ii) the present value of €5,000 received at the end of each year forever; (iii) the present value of a perpetuity whose first payment of €5,000 arrives in one year and then grows at 2% per year; and (iv) the effective annual rate if the 6% is compounded monthly.`,
          approach: 'Annuity, perpetuity, growing perpetuity (the €5,000 is already C1), and EAR with monthly compounding.',
          given: [
            ['Payment', '€5,000 a year'],
            [t`$r$`, '6% a year'],
            ['Growth (iii)', '2%'],
          ],
          working: [
            t`**(i) PV of an ordinary annuity**, €5,000 for 10 years at 6%: $PV = C \times \dfrac{1 - (1 + r)^{-n}}{r} = 5{,}000 \times \dfrac{1 - 1.06^{-10}}{0.06} = 5{,}000 \times 7.3601 = €36{,}800.44$`,
            t`**(ii) Perpetuity:** $PV = C/r = 5{,}000/0.06 = €83{,}333.33$`,
            t`**(iii) Growing perpetuity** (2% growth, first payment €5,000 in one year): $PV = \dfrac{C_1}{r - g} = \dfrac{5{,}000}{0.06 - 0.02} = €125{,}000$`,
            t`**(iv) EAR of 6% compounded monthly:** $EAR = (1 + 0.06/12)^{12} - 1 = 1.005^{12} - 1 = 6.168\%$`,
          ],
          result: t`(i) **€36,800.44**; (ii) **€83,333.33**; (iii) **€125,000**; (iv) **6.168%**.`,
          answer: [
            { heading: 'Comment', paras: 'The annuity is worth much less than the perpetuity because payments beyond year 10 are lost; growth raises the value sharply because r − g is small.' },
            {
              heading: 'Marking scheme (15)',
              table: { columns: ['Part', 'Marks'], rows: [['(i) annuity formula and answer', '4'], ['(ii) perpetuity', '3'], ['(iii) growing perpetuity (C1, r − g)', '4'], ['(iv) EAR', '4']] },
            },
          ],
          tips: ['Common mistake: using 6%/12 without compounding.', "Common mistake: treating the growing perpetuity's C as C0 × (1 + g) when C1 is already given."],
          formulas: ['time-value', 'ear-annuity-payment'],
        },
        {
          id: 'v2m3-q1c',
          label: '1(c)',
          marks: 10,
          type: 'essay',
          topics: ['equity-bonds', 'raising-equity'],
          prompt: t`Describe the main features of equity and the different types of equity a company can issue. How do the rights of ordinary shareholders differ from those of preference shareholders?`,
          approach: 'Ordinary share features, preference share features, other types, comparison.',
          answer: [
            {
              heading: 'Ordinary shares',
              list: [
                'A residual claim on profits and assets (last in liquidation).',
                'Voting rights (one share, one vote; dual-class structures exist, e.g. Meta, Alphabet).',
                'Discretionary dividends.',
                'Limited liability.',
                'Pre-emption rights.',
                'Perpetual (no maturity).',
                'Unlimited upside.',
                'Dividends not tax-deductible for the firm.',
              ],
            },
            {
              heading: 'Preference shares',
              list: [
                'A fixed dividend (a % of par), paid before ordinary dividends.',
                'Usually cumulative (missed dividends must be paid before ordinary dividends resume).',
                'Priority over ordinary shares in liquidation, but behind debt.',
                'Usually no vote.',
                'Can be convertible or redeemable.',
                'Not tax-deductible (unlike interest).',
                t`A hybrid, valued as a perpetuity: $P = D_p/k_p$.`,
              ],
            },
            { heading: 'Other types', paras: 'Classes A/B, founder shares, private vs public equity.' },
            { heading: 'Marks (10)', paras: 'Ordinary features 4; preference features 4; comparison/hybrid 2.' },
          ],
          formulas: ['equity-issues'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'v2m3-q2a',
          label: '2(a)',
          marks: 15,
          type: 'calc',
          topics: ['risk-return'],
          prompt: t`The annual returns on two shares over the past five years are shown below. Calculate the average return and the standard deviation of returns for Share X, for Share Y, and for a portfolio invested 50% in each share. Comment on your results.`,
          table: { columns: ['Year', 'Share X', 'Share Y'], rows: [['2021', '12%', '6%'], ['2022', '−4%', '9%'], ['2023', '8%', '4%'], ['2024', '16%', '7%'], ['2025', '3%', '9%']] },
          approach: 'Means, then deviations and squared deviations (population SD, dividing by n, or sample SD if stated), covariance and correlation, then the 50/50 portfolio. Check with the two-asset formula.',
          given: [
            ['Share X', '12%, −4%, 8%, 16%, 3% (2021–2025)'],
            ['Share Y', '6%, 9%, 4%, 7%, 9% (2021–2025)'],
            ['Portfolio', '50% in each'],
          ],
          working: [
            t`**Means:** X: $(12 - 4 + 8 + 16 + 3)/5 = 35/5 = 7\%$. Y: $(6 + 9 + 4 + 7 + 9)/5 = 35/5 = 7\%$.`,
            t`**Variances (population, dividing by n):** $Var(X) = 244/5 = 48.8$, so $SD_X = 6.99\%$. $Var(Y) = 18/5 = 3.6$, so $SD_Y = 1.90\%$.`,
            t`(Sample SDs, dividing by $n - 1$: $7.81\%$ and $2.12\%$. Either is accepted if stated.)`,
            t`**Covariance and correlation:** $Cov(X, Y) = -38/5 = -7.6$; correlation $= -7.6/(6.99 \times 1.90) = -0.57$.`,
            t`**50/50 portfolio:** returns $9, 2.5, 6, 11.5, 6$, so the mean is $7\%$. Deviations $2, -4.5, -1, 4.5, -1$; squares sum to $46.5$; $Var = 9.3$, so $SD_P = 3.05\%$.`,
            t`**Check with the formula:** $Var = 0.5^2(48.8) + 0.5^2(3.6) + 2(0.5)(0.5)(-7.6) = 12.2 + 0.9 - 3.8 = 9.3$ ✔`,
          ],
          result: t`Means **7%**, **7%**, **7%**; SDs **6.99%** (X), **1.90%** (Y), **3.05%** (portfolio); correlation **−0.57**.`,
          answer: [
            {
              heading: 'Deviation table',
              table: {
                columns: ['Year', 'X', 'X − 7', '(X − 7)²', 'Y', 'Y − 7', '(Y − 7)²', 'Product of deviations'],
                rows: [
                  ['2021', '12', '5', '25', '6', '−1', '1', '−5'],
                  ['2022', '−4', '−11', '121', '9', '2', '4', '−22'],
                  ['2023', '8', '1', '1', '4', '−3', '9', '−3'],
                  ['2024', '16', '9', '81', '7', '0', '0', '0'],
                  ['2025', '3', '−4', '16', '9', '2', '4', '−8'],
                  ['**Sum**', '', '', '**244**', '', '', '**18**', '**−38**'],
                ],
              },
            },
            {
              heading: 'Interpretation',
              list: [
                'Both stocks have the same mean, but X is far riskier.',
                'The portfolio keeps the 7% return, and its risk (3.05%) is far below the average of the two SDs (4.44%) because the returns are negatively correlated. That is **diversification**.',
                'A risk-averse investor would never hold X alone. (Y alone has a lower SD than the portfolio, but other weights could lower the risk further.)',
              ],
            },
            {
              heading: 'Marking scheme (15)',
              table: { columns: ['Component', 'Marks'], rows: [['Means', '2'], ['SDs with working', '5'], ['Portfolio returns, mean and SD', '5'], ['Interpretation (correlation, diversification)', '3']] },
            },
          ],
          formulas: ['portfolio-risk'],
        },
        {
          id: 'v2m3-q2b',
          label: '2(b)',
          marks: 15,
          type: 'essay',
          topics: ['risk-return', 'equity-bonds'],
          prompt: t`Distinguish between systematic and unique risk. Explain how diversification and the correlation between assets affect portfolio risk, and why investors may choose to hold both debt and equity.`,
          approach: 'Two types of risk with examples → correlation and diversification → why hold bonds and equities.',
          answer: [
            {
              heading: 'Total risk = systematic (market) + unique (firm-specific)',
              list: [
                '**Unique risk:** strikes, lawsuits, a CEO leaving, a product failure. It can be diversified away; holding roughly 20–30 stocks removes most of it.',
                '**Systematic risk:** recessions, interest rates, inflation, pandemics. It cannot be diversified away, which is why only systematic risk is rewarded (CAPM, beta).',
              ],
            },
            { heading: 'Correlation drives diversification', paras: 'ρ = +1 gives no benefit; ρ < 1 gives a benefit; ρ = −1 can eliminate risk. Portfolio SD < the weighted average of SDs whenever ρ < 1 (as Q2a shows).' },
            {
              heading: 'Why hold both bonds and equities',
              list: [
                'They are imperfectly (often negatively) correlated. In recessions bonds rise as rates fall, while equities fall.',
                'Bonds give steady income and capital protection; equities give growth and an inflation hedge.',
                "The mix matches the investor's risk tolerance, horizon and liquidity needs (e.g. the 60/40 portfolio).",
                "**Caveat:** in 2022 both fell together as inflation drove rates up, so correlations aren't stable.",
              ],
            },
            { heading: 'Marks (15)', paras: 'Two types of risk with examples 5; diversification and correlation 5; why debt and equity 5.' },
          ],
          formulas: ['portfolio-risk', 'capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'v2m3-q3a',
          label: '3(a)',
          marks: 12,
          type: 'calc',
          topics: ['valuation', 'dividends'],
          prompt: t`A firm is expected to pay a dividend of €2.00 per share next year and its shareholders require a return of 9%. Value the share if: (i) dividends are expected to remain constant forever; (ii) dividends are expected to grow at 4% per year forever; (iii) dividends are expected to grow at 15% per year for the following two years (so that the dividend in year 3 is €2.645) and at 4% per year thereafter.`,
          approach: t`The €2.00 is already $D_1$. In (iii) the terminal value at year 3 uses $D_4$ and is discounted 3 years.`,
          given: [
            [t`$D_1$`, '€2.00'],
            [t`$r$`, '9%'],
            ['Growth', '(i) 0%; (ii) 4%; (iii) 15% for two years, then 4%'],
          ],
          working: [
            t`**(i) No growth:** $P_0 = D/r = 2/0.09 = €22.22$`,
            t`**(ii) Constant growth of 4%:** $P_0 = D_1/(r - g) = 2/(0.09 - 0.04) = €40.00$`,
            t`**(iii) Dividends:** $D_1 = 2.00$; $D_2 = 2.00 \times 1.15 = 2.30$; $D_3 = 2.30 \times 1.15 = 2.645$; $D_4 = 2.645 \times 1.04 = 2.7508$`,
            t`**Terminal value:** $P_3 = D_4/(r - g) = 2.7508/0.05 = 55.016$`,
            t`**Price:** $P_0 = \dfrac{2.00}{1.09} + \dfrac{2.30}{1.09^2} + \dfrac{2.645 + 55.016}{1.09^3} = 1.8349 + 1.9359 + 44.5250 = €48.30$`,
          ],
          result: t`(i) **€22.22**; (ii) **€40.00**; (iii) **€48.30**.`,
          answer: [
            { heading: 'Comment', paras: 'Value rises with growth, and most of the value sits in the terminal value.' },
            { heading: 'Marks (12)', paras: '(i) 2; (ii) 3; (iii) 7 (dividends 2, terminal value 2, discounting 2, answer 1).' },
          ],
          formulas: ['gordon-growth', 'multi-stage-ddm'],
        },
        {
          id: 'v2m3-q3b',
          label: '3(b)',
          marks: 10,
          type: 'calc',
          topics: ['valuation', 'dividends', 'cost-of-capital'],
          prompt: t`A second firm is expected to earn €4.00 per share next year and to pay out 40% of its earnings as dividends. Its return on equity is 15% and its shares trade at €40. Estimate the firm's sustainable growth rate and its cost of equity. What is the present value of its growth opportunities?`,
          approach: t`$g = b \times ROE$; $D_1 = $ payout × EPS; $r = D_1/P_0 + g$; $PVGO = P_0 - EPS_1/r$.`,
          given: [
            [t`$EPS_1$`, '€4.00'],
            ['Payout', '40%'],
            ['ROE', '15%'],
            [t`$P_0$`, '€40'],
          ],
          working: [
            t`**Retention:** payout = 40%, so retention $b = 60\%$.`,
            t`**Growth:** $g = b \times ROE = 0.6 \times 15\% = 9\%$`,
            t`**Next dividend:** $D_1 = 0.4 \times €4 = €1.60$`,
            t`**Cost of equity:** $r = D_1/P_0 + g = 1.60/40 + 9\% = 4\% + 9\% = 13\%$`,
            t`**No-growth value:** $EPS_1/r = 4/0.13 = €30.77$`,
            t`**PVGO** $= P_0 - EPS_1/r = 40 - 30.77 = €9.23$ (about 23% of the price comes from growth opportunities).`,
          ],
          result: t`$g$ **9%**; $r$ **13%**; PVGO **€9.23**.`,
          answer: [
            { heading: 'Comment', paras: 'PVGO > 0 because ROE (15%) > r (13%): reinvestment creates value. If ROE = r, PVGO = 0; if ROE < r, growth destroys value.' },
            { heading: 'Marks (10)', paras: 'g 3; r 3; PVGO 3; ROE vs r comment 1.' },
          ],
          formulas: ['plowback-growth', 'dividend-growth-cost-of-equity'],
        },
        {
          id: 'v2m3-q3c',
          label: '3(c)',
          marks: 8,
          type: 'essay',
          topics: ['valuation'],
          prompt: t`What are the main limitations of the dividend discount model?`,
          approach: 'Four limitations, each explained, plus alternatives.',
          answer: [
            {
              heading: 'Limitations',
              list: [
                'Highly sensitive to g and r, especially when r − g is small. It breaks down when g ≥ r.',
                'Assumes constant growth for ever, which is unrealistic.',
                'Useless for firms that pay no dividends (Amazon historically) or have erratic dividends; dividends may not reflect value (buybacks).',
                'The terminal value dominates.',
                'r is circular (taken from the CAPM or the DDM itself).',
                'Ignores the value of non-dividend cash.',
                'Alternatives: an FCF model; multiples.',
              ],
            },
            { heading: 'Marks (8)', paras: '4 limitations × 2.' },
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
          id: 'v2m3-q4a',
          label: '4(a)',
          marks: 20,
          type: 'calc',
          topics: ['valuation', 'cost-of-capital'],
          prompt: t`Analysts forecast that a company will generate free cash flows of €10m, €12m, €14m and €15m over the next four years, after which free cash flow is expected to grow at 3% per year forever. The company's WACC is 9%, its net debt is €60m and it has 10 million shares outstanding. Estimate the value of the company, the value of its equity and the value per share.`,
          approach: t`Discount the four FCFs at the WACC; terminal value at year 4 uses $FCF_5 = FCF_4 \times 1.03$ and is discounted **4** years; equity = EV − net debt.`,
          given: [
            ['FCF', '€10m, €12m, €14m, €15m (years 1–4); then 3% growth'],
            ['WACC', '9%'],
            ['Net debt', '€60m'],
            ['Shares', '10 million'],
          ],
          working: [
            t`**PV of forecast FCFs at 9%:** $9.1743 + 10.1002 + 10.8106 + 10.6264 = €40.711m$ (see the table).`,
            t`**Terminal value at the end of year 4:** $TV_4 = \dfrac{FCF_5}{WACC - g} = \dfrac{15 \times 1.03}{0.09 - 0.03} = \dfrac{15.45}{0.06} = €257.5m$`,
            t`**PV(TV)** $= 257.5/1.09^4 = 257.5/1.41158 = €182.42m$`,
            t`**Enterprise value** $= 40.711 + 182.419 = €223.13m$`,
            t`**Equity value** $= EV - \text{net debt} = 223.13 - 60 = €163.13m$`,
            t`**Value per share** $= 163.13/10m = €16.31$`,
          ],
          result: t`EV **€223.13m**; equity **€163.13m**; **€16.31** per share.`,
          answer: [
            {
              heading: 'PV of the forecast FCFs',
              table: {
                columns: ['Year', 'FCF (€m)', 'Discount factor 1/1.09ᵗ', 'PV (€m)'],
                rows: [['1', '10', '0.9174', '9.1743'], ['2', '12', '0.8417', '10.1002'], ['3', '14', '0.7722', '10.8106'], ['4', '15', '0.7084', '10.6264'], ['', '', '**Sum**', '**40.711**']],
              },
            },
            { heading: 'Comment', paras: 'The terminal value is about 82% of EV, so the result is very sensitive to g and the WACC. If the shares trade below €16.31 they look undervalued.' },
            {
              heading: 'Marking scheme (20)',
              table: { columns: ['Component', 'Marks'], rows: [['Discounting the FCFs', '5'], ['TV using FCF₅ = FCF₄ × (1 + g)', '5'], ['Discounting the TV by 4 years', '3'], ['EV − net debt = equity', '4'], ['Per share + comment', '3']] },
            },
          ],
          tips: ['Common mistake: TV using FCF₄ instead of FCF₅.', 'Common mistake: discounting the TV by 5 years.', 'Common mistake: forgetting to subtract net debt.', 'Common mistake: discounting at k_e. FCF is cash to all investors, so the WACC is correct.'],
          formulas: ['gordon-growth', 'wacc', 'time-value'],
        },
        {
          id: 'v2m3-q4b',
          label: '4(b)',
          marks: 10,
          type: 'essay',
          topics: ['cost-of-capital', 'valuation'],
          prompt: t`Why is the WACC the appropriate discount rate for the company's free cash flows, and when might it be inappropriate?`,
          approach: 'Rationale, then three or more situations where it is wrong.',
          answer: [
            { heading: 'Why the WACC', paras: 'Free cash flow belongs to all capital providers (debt and equity), so it is discounted at their blended required return, the WACC. The tax shield on interest is captured in the after-tax k_d, so FCF excludes interest.' },
            {
              heading: 'When it is inappropriate',
              list: [
                "Project risk differs from the firm's average.",
                'The capital structure is changing (LBOs; use APV).',
                'For equity cash flows (use k_e).',
                "When market weights aren't observable.",
                'Divisions with different risks.',
                'Firms in financial distress.',
              ],
            },
            { heading: 'Marks (10)', paras: 'Rationale 4; 3+ situations 6.' },
          ],
          formulas: ['wacc'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'v2m3-q5a',
          label: '5(a)',
          marks: 18,
          type: 'calc',
          topics: ['capital-structure'],
          prompt: t`An all-equity firm has assets worth €10m and 1 million shares trading at €10. Its EBIT next year will be €0.6m in a recession, €1.2m in a normal year and €1.8m in a boom. The firm is considering borrowing €5m at 6% interest and using the proceeds to buy back 500,000 shares. Ignoring taxes, calculate EPS and return on equity in each scenario before and after the restructuring. At what level of EBIT are shareholders indifferent between the two structures? What does this show about leverage?`,
          approach: 'Unlevered table (1m shares, €10m equity), levered table (0.5m shares, €5m equity, €0.3m interest), then set EPS equal.',
          given: [
            ['Assets', '€10m; 1m shares at €10; all equity'],
            ['EBIT', '€0.6m / €1.2m / €1.8m'],
            ['Restructuring', 'Borrow €5m at 6%; buy back 500,000 shares'],
            ['Tax', 'None'],
          ],
          working: [
            t`**Unlevered:** EPS $= EBIT/1m$: €0.60, €1.20, €1.80; ROE $= EBIT/€10m$: 6%, 12%, 18%.`,
            t`**Levered:** interest $= 6\% \times €5m = €0.3m$; 0.5m shares and €5m of equity left. Net income $0.3, 0.9, 1.5$; EPS €0.60, €1.80, €3.00; ROE 6%, 18%, 30%.`,
            t`**Break-even EBIT:** $\dfrac{EBIT}{1.0} = \dfrac{EBIT - 0.3}{0.5}$, so $0.5\,EBIT = EBIT - 0.3$, so $EBIT = €0.6m$. At this point ROA = 6% = the cost of debt.`,
          ],
          result: t`Break-even EBIT **€0.6m** (where ROA = $k_d$ = 6%). Above it, leverage raises EPS and ROE; below it, leverage hurts.`,
          answer: [
            {
              heading: 'Unlevered (1m shares, equity €10m, no tax)',
              table: {
                columns: ['', 'Recession', 'Normal', 'Boom'],
                rows: [['EBIT (€m)', '0.6', '1.2', '1.8'], ['Net income', '0.6', '1.2', '1.8'], ['EPS (÷ 1m)', '€0.60', '€1.20', '€1.80'], ['ROE (÷ €10m)', '6%', '12%', '18%']],
              },
            },
            {
              heading: 'Levered: borrow €5m at 6% (interest €0.3m), buy back 500,000 shares at €10 (0.5m shares, €5m equity left)',
              table: {
                columns: ['', 'Recession', 'Normal', 'Boom'],
                rows: [['EBIT (€m)', '0.6', '1.2', '1.8'], ['Interest', '0.3', '0.3', '0.3'], ['Net income', '0.3', '0.9', '1.5'], ['EPS (÷ 0.5m)', '€0.60', '€1.80', '€3.00'], ['ROE (÷ €5m)', '6%', '18%', '30%']],
              },
            },
            {
              heading: 'Interpretation',
              list: [
                'Above €0.6m, leverage magnifies EPS and ROE. Below it, leverage hurts.',
                'The range of outcomes widens: equity becomes riskier (financial risk).',
                'Under M&M (no taxes), the higher expected EPS is exactly offset by a higher k_e, so value is unchanged.',
              ],
            },
            {
              heading: 'Marking scheme (18)',
              table: { columns: ['Component', 'Marks'], rows: [['Unlevered table', '4'], ['Levered table (shares, interest)', '6'], ['Break-even', '4'], ['Interpretation: risk, M&M', '4']] },
            },
          ],
          formulas: ['mm-propositions'],
        },
        {
          id: 'v2m3-q5b',
          label: '5(b)',
          marks: 12,
          type: 'essay',
          topics: ['capital-structure'],
          prompt: t`What is financial slack, why might firms choose to hold it, and what are the potential dangers of holding too much?`,
          approach: 'Definition → benefits → costs → which firms need it most.',
          answer: [
            { heading: 'Definition', paras: 'Cash, marketable securities, readily saleable assets and unused borrowing capacity (a low debt ratio, undrawn credit lines).' },
            {
              heading: 'Benefits',
              list: [
                '**Pecking order:** it lets the firm fund positive-NPV projects internally without issuing underpriced equity or passing up good opportunities.',
                'It cushions against shocks and recessions (many firms survived Covid on their credit lines).',
                'It keeps credit ratings strong.',
                'It is strategic: firms can make acquisitions when rivals are weak.',
              ],
            },
            {
              heading: 'Costs',
              list: ['**Agency costs of free cash flow (Jensen):** managers may waste the slack on empire building.', 'It forgoes the tax shields of debt.', 'Low returns on idle cash.'],
            },
            { heading: 'Who needs it most', paras: 'Growth firms with valuable future opportunities and volatile cash flows (tech, pharma). Mature cash-cows need less, and debt disciplines them.' },
            { heading: 'Marks (12)', paras: 'Definition 2; benefits 4; costs 3; which firms 3.' },
          ],
        },
      ],
    },
  ],
};
