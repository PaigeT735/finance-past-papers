import { t } from '../../lib/tag.js';

/**
 * v2 Mock Paper 2: Alternative likely examination. From "Intro to Finance
 * (BUU22550): Exam intelligence report and five mock papers" (12 December 2026).
 */
export default {
  kind: 'paper',
  group: 'v2',
  id: 'v2-mock-2',
  title: 'v2: Mock 2 · Alternative likely examination',
  short: 'v2: Mock 2',
  accent: 'games',
  summary: t`**Purpose:** the same structure, but rotating the staple topics into different combinations. It also brings back the **project-NPV calculation** (2019, 2022) and the 2025-style three-part question: working capital and the CAPM in Q1, a full project NPV with inflation and working capital, starting/cutting dividends with buybacks and a **two-stage DDM**, a WACC with the financing cost of a project, and inflation/deflation with Schoenmaker & Schramade.`,
  meta: [
    ['Paper', 'BUU22550 Introduction to Finance · Mock Paper 2 · Semester 1 2026/27'],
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
          id: 'v2m2-q1a',
          label: '1(a)',
          marks: 20,
          type: 'essay',
          topics: ['working-capital'],
          prompt: t`What is meant by working capital and what are its components? What factors would affect how much working capital a firm decides to hold, and what conflicts arise for the firm in making this decision? Use examples to illustrate your answer.`,
          approach: 'Definition and components → factors (each with an example) → conflicts by component → evaluation.',
          answer: [
            {
              heading: 'Definition',
              list: [
                'Current assets − current liabilities.',
                'The components are inventory (raw materials, WIP, finished goods), receivables, cash and short-term investments, and payables.',
                'It is the investment needed to run day-to-day operations; the **cash conversion cycle** = inventory days + receivables days − payables days.',
              ],
            },
            {
              heading: 'Factors affecting how much a firm holds',
              list: [
                '**Industry and business model:** a supermarket has negative working capital (customers pay cash, suppliers are paid later); a construction firm has high WIP.',
                '**Seasonality:** a toy retailer builds stock before Christmas.',
                '**Growth:** fast growth needs more working capital (overtrading risk).',
                '**Credit terms and bargaining power:** Tesco can stretch its suppliers.',
                '**Supply-chain reliability:** after Covid, firms moved from JIT to "just in case".',
                '**Cost of finance and interest rates.**',
                '**Uncertainty of demand.**',
                '**Production technology.**',
              ],
            },
            {
              heading: 'The conflicts',
              list: [
                'Liquidity vs profitability.',
                '**Inventory:** sales and production want high stock; finance wants low stock.',
                '**Receivables:** sales wants generous credit; finance wants faster collection.',
                '**Payables:** stretching them saves cash but costs discounts and goodwill.',
                '**Cash:** a buffer against distress, but idle and with an agency risk.',
                'Too little working capital means stock-outs and insolvency risk even when the firm is profitable; too much means a lower return on capital.',
              ],
            },
            { heading: 'Marks (20)', paras: 'Definition and components 4; factors 6 (with examples); conflicts by component 8; evaluation 2.' },
          ],
          formulas: ['working-capital'],
        },
        {
          id: 'v2m2-q1b',
          label: '1(b)',
          marks: 20,
          type: 'essay',
          topics: ['risk-return', 'cost-of-capital'],
          prompt: t`Explain the intuition behind the Capital Asset Pricing Model. Why does the CAPM imply that investors are rewarded only for bearing systematic risk, and how useful is the model in practice?`,
          approach: 'Formula and components → diversification and systematic vs unique risk → beta → uses → limitations → conclusion.',
          answer: [
            {
              heading: 'Formula',
              formula: String.raw`E(R_i) = r_f + \beta_i\,[E(R_m) - r_f]`,
              paras: t`The expected return = compensation for the time value of money ($r_f$) + compensation for systematic risk (beta × the market risk premium).`,
            },
            {
              heading: 'The intuition',
              paras: 'Risk-averse investors demand a higher return for risk, but only for risk they cannot diversify away.',
              list: [
                "**Unique (firm-specific) risk** is eliminated in a diversified portfolio, so the market doesn't reward it.",
                "**Systematic (market) risk** remains, and beta measures a stock's sensitivity to the market (β > 1 is aggressive, < 1 defensive).",
                'All investors hold the market portfolio combined with the risk-free asset; the **security market line** prices every asset by its beta.',
              ],
            },
            { heading: 'Uses', paras: 'The cost of equity for the WACC and hurdle rates; evaluating fund performance (alpha); regulation.' },
            {
              heading: 'Limitations',
              list: [
                'Unrealistic assumptions: frictionless markets, homogeneous expectations, borrowing at rf.',
                'Beta is estimated from past data and is unstable.',
                'The market proxy is imperfect (the ISEQ is a narrow index).',
                'Empirically, beta explains returns poorly; size, value and momentum matter (Fama–French).',
                'The results are sensitive to the choice of rf and MRP.',
              ],
            },
            { heading: 'Still useful', paras: 'Simple and intuitive, and the most widely used model in practice.' },
            { heading: 'Marks (20)', paras: 'Formula and components 4; diversification and systematic vs unique risk 6; beta interpretation 3; usefulness and limits 6; conclusion 1.' },
          ],
          formulas: ['capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'v2m2-q2a',
          label: '2(a)',
          marks: 20,
          type: 'calc',
          topics: ['cash-flow-estimation', 'capital-budgeting'],
          prompt: t`A firm is considering investing in a new production line for a period of 3 years. The equipment will cost €900,000 and will be depreciated on a straight-line basis to a final book value of zero over the 3 years. Its salvage value at the end of year 3 is expected to be €300,000; any difference between the salvage value and the book value will be treated as a taxable gain. Revenue at the end of the first year will be €600,000 and expenses will be €250,000; both will rise with inflation thereafter, which is expected to be 3% per annum. The initial investment in working capital is €50,000; the working capital requirement is expected to rise to €60,000 at the end of year 1 and to €65,000 at the end of year 2, and it will be fully recovered at the end of year 3. The corporate tax rate is 20%. Calculate the Investment Cashflows, Operating Cashflows and Working Capital Cashflows for this proposal. If the correct discount rate is 12%, calculate the NPV, and comment on whether and why the firm should undertake the investment.`,
          approach: t`Three blocks of cash flow: investment (including after-tax salvage), operating ($OCF = (R - E)(1 - t) + t \times Dep$) and working capital (changes, then recovery). Then discount the net flows at 12%.`,
          given: [
            ['Equipment', '€900,000, straight-line to zero over 3 years; salvage €300,000 at year 3 (gain taxable)'],
            ['Year 1', 'Revenue €600,000, expenses €250,000; both rise 3% a year after'],
            ['Working capital', '€50,000 at t0 → €60,000 end of year 1 → €65,000 end of year 2; recovered end of year 3'],
            [t`$t$, $r$`, '20%, 12%'],
          ],
          working: [
            t`**Depreciation** $= €900{,}000/3 = €300{,}000$ per year.`,
            t`**Operating cash flows:** $OCF = (\text{Revenue} - \text{Expenses})(1 - t) + t \times \text{Depreciation}$ (see the table below): year 1 $€340{,}000$; year 2 $€348{,}400$; year 3 $€357{,}052$.`,
            t`**Investment cash flows:** $t_0$: $-900{,}000$. $t_3$: salvage $300{,}000$ − tax on the gain over book value of 0 ($0.2 \times 300{,}000 = 60{,}000$) $= +240{,}000$.`,
            t`**Working capital cash flows:** $t_0$: $-50{,}000$; $t_1$: $-10{,}000$ (from 50k to 60k); $t_2$: $-5{,}000$ (from 60k to 65k); $t_3$: $+65{,}000$ (recovered).`,
            t`**Net cash flows:** $-950{,}000$; $330{,}000$; $343{,}400$; $662{,}052$.`,
            t`**NPV at 12%:** $-950{,}000 + 294{,}643 + 273{,}756 + 471{,}236 = +€89{,}635$`,
          ],
          result: t`NPV **+€89,635** at 12%. **Accept.**`,
          answer: [
            {
              heading: 'Operating cash flows',
              table: {
                columns: ['Year', 'Revenue', 'Expenses', 'R − E', '(R − E)(1 − 0.2)', 'Depreciation tax shield (0.2 × 300k)', 'OCF'],
                rows: [
                  ['1', '600,000', '250,000', '350,000', '280,000', '60,000', '340,000'],
                  ['2', '618,000', '257,500', '360,500', '288,400', '60,000', '348,400'],
                  ['3', '636,540', '265,225', '371,315', '297,052', '60,000', '357,052'],
                ],
              },
            },
            {
              heading: 'Net cash flows and NPV at 12%',
              table: {
                columns: ['Year', 'Investment', 'Operating', 'Working capital', 'Net', 'Discount factor', 'PV'],
                rows: [
                  ['0', '−900,000', '—', '−50,000', '−950,000', '1.0000', '−950,000'],
                  ['1', '—', '340,000', '−10,000', '330,000', '0.8929', '294,643'],
                  ['2', '—', '348,400', '−5,000', '343,400', '0.7972', '273,756'],
                  ['3', '240,000', '357,052', '+65,000', '662,052', '0.7118', '471,236'],
                  ['', '', '', '', '', '**NPV**', '**+€89,635**'],
                ],
              },
            },
            {
              heading: 'Decision',
              paras: 'NPV > 0, so **accept**. The project earns more than the 12% required return and adds about €89.6k to shareholder value. **Caveats:** the result depends on the forecasts (sensitivity analysis), on inflation being reflected in the discount rate, and on whether the 12% matches the project\'s risk.',
            },
            {
              heading: 'Marking scheme (20)',
              table: {
                columns: ['Component', 'Marks'],
                rows: [['Depreciation and OCF with the tax shield', '6'], ['Inflation applied to revenue and expenses', '2'], ['After-tax salvage', '3'], ['Working capital flows, including recovery', '4'], ['Discounting and NPV', '3'], ['Decision and comment', '2']],
              },
            },
          ],
          formulas: ['project-cash-flows', 'npv', 'time-value'],
        },
        {
          id: 'v2m2-q2b',
          label: '2(b)',
          marks: 10,
          type: 'essay',
          topics: ['capital-budgeting'],
          prompt: t`Why do most textbooks recommend NPV over IRR? Describe the problems that can arise when IRR is used to choose between projects.`,
          approach: 'Why NPV, then four IRR problems.',
          answer: [
            { heading: 'Why NPV', paras: 'NPV measures value added in euros and is consistent with shareholder wealth maximisation.' },
            {
              heading: "IRR's problems",
              list: [
                '**Multiple or no IRRs** when cash flows change sign more than once (e.g. clean-up costs at the end).',
                { label: 'Mutually exclusive projects', items: ['**Scale:** a small project can have a high IRR but a low NPV.', '**Timing:** quick-payback projects have higher IRRs, but the NPV ranking flips depending on the discount rate (the crossover rate).'] },
                '**Lending vs borrowing:** for a borrowing-type project, a higher IRR is worse.',
                '**Reinvestment assumption:** IRR implicitly assumes cash is reinvested at the IRR.',
                "**Can't handle a changing cost of capital** over time.",
              ],
            },
            { heading: 'Marks (10)', paras: 'NPV rationale 2 + 4 problems × 2.' },
          ],
          formulas: ['irr', 'npv'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'v2m2-q3a',
          label: '3(a)',
          marks: 10,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`Although dividends are not contractual, why is the decision to begin paying dividends, cut them or stop paying them an important one for a firm? Use examples.`,
          approach: 'Signalling (with examples), Lintner smoothing, clienteles, agency.',
          answer: [
            {
              heading: 'Information content and signalling',
              list: [
                "**Initiating a dividend** signals that management expects sustainable cash flows and the firm has matured (e.g. Meta's first dividend in 2024; Apple restarting in 2012). Prices usually rise.",
                "**Cutting or omitting one** signals expected cash-flow problems, so prices fall sharply (e.g. GE's cuts, 2017–18; banks in 2020).",
              ],
            },
            {
              heading: 'Other reasons',
              list: [
                '**Lintner smoothing:** managers dislike cuts, so they only raise dividends they can sustain. This makes changes highly informative.',
                '**Clientele effects:** income-seeking investors (pension funds, retirees) may sell after a cut.',
                '**Agency:** paying dividends commits managers to paying out free cash flow; stopping them reduces that discipline.',
                'Market reaction to a cut **can be positive** if it is clearly to fund valuable investment or to reduce debt.',
              ],
            },
            { heading: 'Marks (10)', paras: 'Signalling 4 (with examples) + smoothing 2 + clientele 2 + agency 2.' },
          ],
        },
        {
          id: 'v2m2-q3b',
          label: '3(b)',
          marks: 10,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`Why might a company buy back its own shares rather than pay a cash dividend, and how might the market perceive a buyback?`,
          approach: 'Five reasons, then how the market may read it, with examples.',
          answer: [
            {
              heading: 'Why buy back',
              list: [
                '**Flexibility:** one-off, with no implied commitment, unlike a dividend.',
                '**Tax:** capital gains may be taxed less or later, and shareholders choose whether to sell.',
                '**Signal** that shares are undervalued.',
                '**Return excess cash** without raising the regular dividend.',
                '**Raise leverage** towards a target.',
                '**Offset dilution** from employee share options.',
                '**Raise EPS** (but not value).',
              ],
            },
            {
              heading: 'How the market may perceive it',
              list: [
                'Usually **positive** (an undervaluation signal, fewer agency costs).',
                'But can be **negative** if seen as a lack of investment opportunities, as managers propping up EPS for bonus targets, or as buying at inflated prices.',
              ],
            },
            { heading: 'Marks (10)', paras: '5 reasons + 3 perception + 2 examples (Apple, Alphabet, Ryanair buybacks).' },
          ],
          formulas: ['payout-mechanics'],
        },
        {
          id: 'v2m2-q3c',
          label: '3(c)',
          marks: 10,
          type: 'calc',
          topics: ['valuation', 'dividends'],
          prompt: t`A firm has just paid a dividend of €2.50 per share. Its dividends are expected to grow at 8% per year for the next 2 years and at 3% per year indefinitely after that. If the required rate of return on the firm's equity is 10%, what should the firm's share price be according to the dividend discount model?`,
          approach: t`"Just paid" → this is $D_0$. Grow it to $D_1$ and $D_2$ at 8%, then $D_3$ at 3%. The terminal value at the end of year 2 uses $D_3$ and is discounted **2** years.`,
          given: [
            [t`$D_0$`, '€2.50 (just paid)'],
            ['Growth', '8% for 2 years, then 3% forever'],
            [t`$r$`, '10%'],
          ],
          working: [
            t`**Dividends:** $D_0 = 2.50$; $D_1 = 2.50 \times 1.08 = 2.700$; $D_2 = 2.70 \times 1.08 = 2.916$; $D_3 = 2.916 \times 1.03 = 3.0035$`,
            t`**Terminal value at the end of year 2** (constant growth from year 3): $P_2 = \dfrac{D_3}{r - g} = \dfrac{3.0035}{0.10 - 0.03} = €42.907$`,
            t`**Price today:** $P_0 = \dfrac{2.700}{1.10} + \dfrac{2.916 + 42.907}{1.10^2} = 2.4545 + \dfrac{45.823}{1.21} = 2.4545 + 37.870 = €40.32$`,
          ],
          result: t`Share price **€40.32**.`,
          answer: [
            {
              heading: 'Marking scheme (10)',
              table: {
                columns: ['Component', 'Marks'],
                rows: [['Grow D0 to D1 (just paid)', '2'], ['Dividends during the high-growth phase', '2'], ['Terminal value using D3', '3'], ['Discounting correctly (P2 at t = 2)', '2'], ['Answer', '1']],
              },
            },
          ],
          tips: ['Common mistake: using D0 instead of D1.', 'Common mistake: computing the terminal value with D2.', 'Common mistake: discounting the terminal value by 3 periods instead of 2.'],
          formulas: ['multi-stage-ddm', 'gordon-growth'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'v2m2-q4a',
          label: '4(a)',
          marks: 15,
          type: 'calc',
          topics: ['cost-of-capital'],
          prompt: t`A firm has issued a €30 million bond which is trading at 104; the bond's coupon is 6% and its yield to maturity is 5.2%. The yield on risk-free government bonds is 3%. The firm has 3,000,000 shares outstanding trading at €25 per share. The company's beta is 0.9 and the expected market return is 10%. The firm is expected to pay a dividend of €1.40 per share next year, and dividends are expected to grow at 4% per year. The corporate tax rate is 15%. Calculate the firm's cost of debt, its cost of equity (as the average of the CAPM and the dividend discount model) and its weighted average cost of capital.`,
          approach: t`Use the YTM (5.2%), not the 6% coupon. "Expected to pay next year" means €1.40 is already $D_1$. Debt at 104% of face.`,
          given: [
            ['Bond', '€30m face, trading at 104, coupon 6%, YTM 5.2%'],
            [t`$r_f$, $R_m$, $\beta$`, '3%, 10%, 0.9'],
            ['Shares', '3,000,000 at €25'],
            [t`$D_1$, $g$`, '€1.40 (expected next year), 4%'],
            [t`$t$`, '15%'],
          ],
          working: [
            t`**Market values and weights:** $D = €30m \times 1.04 = €31.2m$; $E = 3m \times €25 = €75m$; $V = €106.2m$; $W_E = 70.62\%$, $W_D = 29.38\%$.`,
            t`**Cost of debt:** $k_d$ after tax $= 5.2\% \times (1 - 0.15) = 4.42\%$. Use the YTM, not the 6% coupon. The bond trades at a premium because coupon > yield.`,
            t`**CAPM:** $3\% + 0.9 \times (10\% - 3\%) = 9.30\%$`,
            t`**DDM:** the dividend is expected, so it is already $D_1$: $1.40/25 + 4\% = 5.6\% + 4\% = 9.60\%$`,
            t`**Average:** $9.45\%$`,
            t`**WACC** $= 0.7062 \times 9.45\% + 0.2938 \times 4.42\% = 6.674\% + 1.299\% = 7.97\%$`,
          ],
          result: t`After-tax $k_d$ **4.42%**; $k_e$ **9.45%**; WACC **7.97%**.`,
          answer: [{ heading: 'Marks (15)', paras: 'Weights 3; k_d 3; CAPM 3; DDM 3; WACC 3.' }],
          tips: ['Use the 5.2% YTM, not the 6% coupon.', 'Do not grow the €1.40: "expected to pay next year" means it is already D1.'],
          formulas: ['wacc', 'capm', 'dividend-growth-cost-of-equity'],
        },
        {
          id: 'v2m2-q4b',
          label: '4(b)',
          marks: 15,
          type: 'essay',
          topics: ['cost-of-capital', 'capital-budgeting'],
          prompt: t`Describe how and why a company should calculate the financing cost for a potential new investment project. Should the same financing cost be used for all of the firm's projects? Use examples.`,
          approach: 'How (three steps) → why → same rate for all projects? No, with examples.',
          answer: [
            {
              heading: 'How',
              list: [
                '1. Identify the sources of finance and their market values.',
                t`2. Estimate each cost: $k_d$ from bond yields (after tax); $k_e$ from the CAPM and/or DDM; $k_p = D_p/P_p$.`,
                '3. Weight them by market values (or the target structure) to get the WACC.',
              ],
            },
            { heading: 'Why', paras: 'It is the opportunity cost of capital, the return investors could earn elsewhere at the same risk. Discounting at it means positive NPV = value created. It also helps value the firm and set targets.' },
            {
              heading: 'Same rate for all projects? No.',
              paras: 'The WACC suits projects with the same business risk and financing as the firm overall.',
              list: [
                'Riskier projects (new markets, R&D) need a higher rate; safer ones (cost-saving replacements) a lower one.',
                'Use divisional or pure-play betas, adjusting for leverage.',
                "If a project changes the firm's capital structure, its debt capacity matters.",
                'Using one firm-wide rate destroys value: it over-invests in risky projects and under-invests in safe ones.',
                'Example: a utility (β ≈ 0.6) entering renewable-tech development (β ≈ 1.3).',
              ],
            },
            { heading: 'Marks (15)', paras: 'Method 5; rationale 4; one rate vs project-specific rates with examples 6.' },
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
          id: 'v2m2-q5a',
          label: '5(a)',
          marks: 15,
          type: 'calc',
          topics: ['macro', 'time-value'],
          prompt: t`Why might high inflation and deflation be considered destabilising for an economy and for firms? An investment pays a nominal return of 7% while inflation is 4%: what is its real return? What would the real return be if, instead, prices fell by 2%?`,
          approach: t`Explain inflation and deflation separately, then use the exact Fisher equation $1 + R = (1 + r)(1 + h)$, not subtraction.`,
          given: [
            ['Nominal return', '7%'],
            ['Inflation', '4%; or deflation of 2% (h = −2%)'],
          ],
          working: [
            t`**Fisher equation:** $1 + R = (1 + r)(1 + h)$`,
            t`**With 4% inflation:** $r = 1.07/1.04 - 1 = 2.88\%$ (the approximation $7 - 4 = 3\%$ isn't exact).`,
            t`**With deflation of 2%** ($h = -2\%$): $r = 1.07/0.98 - 1 = 9.18\%$. Lenders gain and borrowers lose in real terms, showing how deflation raises the real burden of debt.`,
          ],
          result: t`Real return **2.88%** with 4% inflation; **9.18%** with 2% deflation.`,
          answer: [
            {
              heading: 'Why high inflation is destabilising',
              list: [
                'It erodes purchasing power and savings, and redistributes wealth from lenders to borrowers.',
                'Uncertainty raises required returns and interest rates and discourages long-term investment.',
                'Menu costs; distorts relative prices and tax (taxing nominal gains).',
                'Hits fixed-income investors and pensioners; can create wage–price spirals.',
                "Central banks raise rates, raising firms' financing costs and lowering asset values (2022–23).",
              ],
            },
            {
              heading: 'Why deflation is destabilising',
              list: [
                'Consumers delay spending because goods will be cheaper later, so demand falls.',
                'The real value of debt rises (debt deflation), increasing defaults.',
                "Nominal rates can't go far below zero, so real rates stay high and monetary policy is less effective (Japan since the 1990s).",
                'Falling profits and wages, so unemployment.',
              ],
            },
            { heading: 'Marks (15)', paras: 'Inflation 5; deflation 5; real-return calcs 4 (2 + 2); comment 1.' },
          ],
          formulas: ['fisher'],
        },
        {
          id: 'v2m2-q5b',
          label: '5(b)',
          marks: 15,
          type: 'essay',
          topics: ['sustainable-finance', 'firm-objective'],
          prompt: t`Schoenmaker and Schramade argue that the objective of the firm should be long-term value creation. How does this differ from the traditional goal of maximising shareholder value, and what are the implications for how managers make decisions?`,
          approach: 'Traditional view → S&S integrated value → implications for managers → agency link → evaluation.',
          answer: [
            { heading: 'The traditional view', paras: 'Friedman; shareholder primacy: maximise shareholder value (the share price, NPV). Externalities are left to the government.' },
            {
              heading: 'Schoenmaker & Schramade',
              paras: 'Firms should optimise **integrated value**: financial + social + environmental value over the long term. Externalities (carbon, human rights) can become financial over time (transition risk, regulation, consumers, reputation). Stakeholder ("enlightened") value creation; short-termism destroys value.',
            },
            {
              heading: 'Implications for managers',
              list: [
                'Investment appraisal includes externalities (e.g. carbon prices in the NPV, longer horizons).',
                'Remuneration tied to long-term and ESG targets.',
                'Engaging with stakeholders.',
                'Disclosure (integrated reporting).',
                'Capital allocation towards sustainable business models.',
                'The cost of capital may reflect ESG risks.',
              ],
            },
            { heading: 'Link to agency', paras: 'Short-term incentives drive myopic decisions; long-term ownership (stewardship) mitigates this.' },
            { heading: 'Evaluation', paras: 'Value is harder to measure; there are trade-offs and greenwashing risks; but it may align with shareholder value in the long run.' },
            { heading: 'Marks (15)', paras: 'Traditional view 3; S&S integrated value 5; managerial implications with examples 5; evaluation 2.' },
          ],
          formulas: ['internalising-externalities'],
        },
      ],
    },
  ],
};
