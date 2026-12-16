import { t } from '../../lib/tag.js';

export default {
  id: 'wacc',
  title: '2. WACC',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**WACC calculation on every closed-book paper** (May 2022, Dec 2024, Dec 2025), always in an optional question, 10–15 marks. Always the same shape: a **bond trading below par**, shares and a beta (**CAPM**), a dividend and growth rate (**dividend growth model**), and a tax rate.`,
        t`**"Why do investors and firms calculate the WACC?"** on **all five papers** (2020, 2022, 2024; 2025 "Why might the WACC of a firm be calculated?"; 2021 "How and why should a company calculate its financing cost for a new project? **Should the same financing cost be used for all projects?**").`,
        t`**The traps that change each year:** "**expected to pay**" a dividend (that is $D_1$, May 2022, Dec 2025) vs "**recently paid**" (that is $D_0$, multiply by $1+g$, Dec 2024); "cost of equity as **the average of 2 methods**" (Dec 2024).`,
      ],
    },
    {
      heading: 'The idea',
      paras: [
        t`A firm is financed by debt and equity. Each group of investors requires a return that reflects the risk **they** bear: that required return is the firm's **cost** of that capital. The **weighted average cost of capital (WACC)** is the average of the two, weighted by how much of each the firm uses (at **market values**), with the **tax saving on interest** included. It is the **average cost of each euro employed in the business**.`,
        t`**Required return = cost of capital = discount rate.** Cash flows are discounted at a rate that reflects their risk: equity cash flows at the cost of equity, debt cash flows at the cost of debt, and the firm's total cash flows at the WACC.`,
      ],
      formula: t`WACC = \frac{E}{V}\,r_E + \frac{D}{V}\,r_D\,(1 - T_C) \qquad V = E + D`,
    },
    {
      heading: 'Step 1: cost of debt',
      list: [
        t`**Cost of debt = the yield to maturity (YTM) on the firm's existing bonds**: the return lenders require **today**. If the firm has no bonds, use the yield on bonds with a **similar credit rating**.`,
        t`**Never use the coupon.** The coupon is the **historic** borrowing cost, fixed when the bond was issued; the yield is the **current** cost. A bond trading **below par** (e.g. 91) tells you the coupon is **below** the current yield.`,
        t`**After tax:** interest is a tax-deductible expense, so the after-tax cost is $r_D(1 - T_C)$. Lecture example: YTM 7.85%, tax 40% → $7.85\% \times 0.6 = 4.71\%$. Another: a 25-year 5% semi-annual bond priced 90.87 has YTM **5.69%** (solved in Excel).`,
        t`**(S&S 13.1)** Strictly, the yield is the **promised** return; the **expected** return (the true cost of debt) is $r_D = y - PD \times LGD$ (probability of default × loss given default, typical LGD 60%). For investment-grade firms PD is tiny (BBB 0.16%), so the yield is a good estimate.`,
      ],
    },
    {
      heading: 'Step 2: cost of equity (two methods)',
      formula: t`\text{CAPM: } r_E = r_f + \beta\,(r_m - r_f) \qquad\qquad \text{DGM: } r_E = \frac{D_1}{P_0} + g, \quad D_1 = D_0(1+g)`,
      list: [
        t`**CAPM:** risk-free rate + beta × market risk premium. If you are given the **market return** $r_m$, the premium is $r_m - r_f$; if you are given the **premium**, use it directly.`,
        t`**Dividend growth model (DDM/DGM):** dividend yield + growth. "**Expected to pay** €6" → $D_1 = 6$. "**Recently / just paid** €4" → $D_1 = 4 \times (1+g)$.`,
        t`**Growth from fundamentals:** $g = \text{plowback ratio} \times ROE$. Lecture: dividend €8.25 = 100% of earnings, price €55; plow back 40% at ROE 25% → dividend $8.25 \times 0.6 = €4.95$, $g = 0.40 \times 0.25 = 10\%$. Reinvest only if ROE beats the return investors require.`,
        t`**Lecture example (both methods):** β 1.5, premium 9%, $r_f$ 6%, last dividend €2, g 4%, price €15.65. CAPM $= 6\% + 1.5 \times 9\% = 19.5\%$. DGM $= 2.08/15.65 + 4\% = 17.29\%$. **Average 18.40%.**`,
        t`**No tax adjustment to the cost of equity:** dividends are paid out of after-tax profit and are not deductible.`,
      ],
    },
    {
      heading: 'DDM vs CAPM: pros and cons (Lecture 13)',
      table: {
        columns: ['', 'Dividend growth model', 'CAPM'],
        rows: [
          ['**Pros**', 'Easy to understand and use', '**Explicitly adjusts for systematic risk**; works for **any** firm whose beta can be estimated (including non-payers)'],
          ['**Cons**', 'Hard to use for firms **not paying dividends**; **extremely sensitive to the growth estimate**; does **not explicitly consider risk**', 'Must estimate the **market risk premium**, which varies over time; must estimate **beta**, which also varies over time'],
        ],
      },
      paras: [t`Because both are estimates, calculating **both** and averaging (or comparing with similar firms) is sensible.`],
    },
    {
      heading: 'Step 3: market-value weights',
      list: [
        t`**Equity:** market capitalisation = share price × number of shares. (If only book value and the M/B ratio are given: market value = book value × M/B.)`,
        t`**Debt:** face value × price/100. A €50m bond trading at 91 is worth **€45.5m**. Flowers Forever: two €150m bonds at 105 = €315m; 4m shares at €50 = €200m; V = €515m → **E/V 38.83%, D/V 61.17%**.`,
        t`**Why market, not book, values?** Investors' claims and required returns are based on what the securities are worth **today**; book values are historic (equity book value ignores intangibles and growth). The WACC must reflect the cost of raising capital **now**.`,
        t`**Preference shares** (if any) get their own weight and cost: $r_P = D_P / P_P$ (preference dividend ÷ preference share price), with **no tax adjustment**.`,
      ],
      formula: t`WACC = \frac{E}{V}r_E + \frac{P}{V}r_P + \frac{D}{V}r_D(1-T_C) \qquad V = E + P + D`,
    },
    {
      heading: 'Worked example: December 2025 Q4(a) (15 marks)',
      paras: [t`€50m 10-year bond at 91, coupon 3%, YTM 4.12%; $r_f$ 2%; 500,000 shares at €68; β 1.45; market return 11%; **expected** dividend €6, g 2%; tax 25%.`],
      list: [
        t`**E** $= 500{,}000 \times 68 = €34.0m$; **D** $= 50m \times 0.91 = €45.5m$; **V** $= €79.5m$ → $E/V = 0.4277$, $D/V = 0.5723$.`,
        t`**CAPM:** $2\% + 1.45(11\% - 2\%) = 15.05\%$. **DGM:** $6/68 + 2\% = 10.82\%$ (the €6 is "expected", so it is already $D_1$).`,
        t`**After-tax cost of debt:** $4.12\% \times 0.75 = 3.09\%$ (the YTM, not the 3% coupon).`,
        t`**WACC with CAPM:** $0.4277(15.05\%) + 0.5723(3.09\%) = 6.44\% + 1.77\% = $ **8.20%**. (With the DGM it is 6.40%; with the average of the two, 7.30%. Show both costs of equity and say which you use.)`,
      ],
    },
    {
      heading: 'Worked example: December 2024 Q2(a) (the "recently paid" trap)',
      paras: [t`€20m bond at 91, coupon 4.5%, yield 6.5%; $r_f$ 2%; 400,000 shares at €48; β 1.25; market return 14%; **recently paid** €4, g 6%; tax 15%; cost of equity = **average of 2 methods**.`],
      list: [
        t`$r_D = 6.50\%$, after tax $6.50\% \times 0.85 = 5.525\%$.`,
        t`CAPM $= 2\% + 1.25(12\%) = 17.00\%$. DGM: $D_1 = 4 \times 1.06 = 4.24$, $4.24/48 + 6\% = 14.83\%$. **Average 15.92%.**`,
        t`$E = €19.2m$, $D = €18.2m$, $V = €37.4m$ → weights 0.5134 / 0.4866.`,
        t`**WACC** $= 0.5134(15.92\%) + 0.4866(5.525\%) = 8.17\% + 2.69\% = $ **10.86%**.`,
        t`**Lecture example:** 50m shares at USD 80, β 1.15, premium 9%, $r_f$ 5% → $r_E = 15.35\%$; USD 1bn bond at 110 (YTM 7.85%), tax 40% → 4.71%. Weights 4/5.1 = 78.43% and 1.1/5.1 = 21.57% → **WACC 13.06%**. Quick ones: D 70 / E 30, $r_D$ 10%, $r_E$ 15%, tax 35% → **9.05%**; β 0.8, $r_f$ 4%, $r_m$ 12%, 30% debt at 5%, tax 20% → $r_E$ 10.4%, **WACC 8.48%**.`,
      ],
    },
    {
      heading: 'Why do firms and investors calculate the WACC? (5/5 papers)',
      table: {
        columns: ['For the firm', 'For investors'],
        rows: [
          ['The **blended cost** it must pay its shareholders and debtholders', 'The **opportunity cost** of their capital: the return they could earn on another firm of similar risk'],
          ['The **minimum return** the firm must earn to create value: **the hurdle rate** for new projects', 'A **benchmark** to judge whether management creates value (return on capital > WACC)'],
          ['The **discount rate** for NPV in capital budgeting', 'The **discount rate** to value the whole firm (DCF of free cash flow) or an acquisition target'],
          ['Guides **capital structure**: choosing a debt/equity mix that lowers the WACC raises firm value', 'A **measure of the risk** of the whole business (bond yield = credit risk; cost of equity = equity risk; WACC = risk of the entire business)'],
        ],
      },
    },
    {
      heading: 'Should one WACC be used for every project? No.',
      paras: [
        t`**The WACC is the right discount rate only for projects with the same risk as the firm's existing business.** The **company cost of capital** is the return investors demand from the company as a whole; the **project cost of capital** is the minimum acceptable return **given that project's risk**. Using one rate for all projects means **accepting too many risky projects** (their true rate is higher) and **rejecting safe ones** (their true rate is lower), so the firm drifts towards more risk and destroys value.`,
        t`**In practice:** start from the WACC as a benchmark and adjust for risk (Lecture 14):`,
      ],
      table: {
        columns: ['Project risk', 'Discount rate'],
        rows: [['Very low risk', 'WACC − 8%'], ['Low risk', 'WACC − 3%'], ['Same risk as the firm', 'WACC'], ['High risk', 'WACC + 5%'], ['Very high risk', 'WACC + 10%']],
      },
    },
    {
      list: [
        t`**Examples:** a utility expanding into a risky tech venture; a pharma firm's cost-saving project (low risk) vs a new drug (high risk); a conglomerate with divisions of very different risk.`,
        t`**(S&S 13.1) Better method:** estimate the project's cost of capital with the CAPM using the **asset (unlevered) beta of the project's industry**: $\beta_U = \frac{E}{V}\beta_E + \frac{D}{V}\beta_D$. Industry asset betas: semiconductors 1.49, pharma 0.97, real estate 0.58, utilities 0.50.`,
        t`**"One discount rate fits all"** is also a **behavioural bias** in capital budgeting (S&S 6.3).`,
      ],
    },
    {
      heading: 'More about the WACC (Lecture 14)',
      list: [
        t`**Tax:** as tax rates rise the after-tax cost of debt falls, so the **WACC falls** (and vice versa). Different tax regimes encourage different capital structures.`,
        t`**Leverage:** more debt raises risk, so **both** the cost of debt and the cost of equity may rise, and **beta changes** with capital structure.`,
        t`**WACC is an estimate:** each input (beta, premium, growth, yield) is uncertain, so check against similar firms or the industry.`,
        t`**(S&S 13.2)** Sustainability risk can raise the cost of equity: a chemical company's $r_E$ rises from 7.4% to 9.9% and its WACC from 6.7% to 8.7% when social and environmental risk factors are added.`,
      ],
    },
    {
      heading: 'Using the WACC to value a whole business (Lecture 15)',
      paras: [t`Discount **free cash flow to the firm** (cash not needed for capital expenditure or working capital, available to bondholders and shareholders) at the WACC. Beyond a horizon H, use a growing perpetuity for the **terminal value**.`],
      formula: t`V_0 = \sum_{t=1}^{H}\frac{FCF_t}{(1+WACC)^t} + \frac{TV_H}{(1+WACC)^H}, \qquad TV_H = \frac{FCF_{H+1}}{WACC - g}`,
      list: [
        t`**Example:** WACC 12.5%, FCF €1m in years 1–4, then growth 5%. PV of years 1–4 $= €3.01m$; $TV_4 = 1.05m/(0.125 - 0.05) = €14m$, PV $= 14m/1.125^4 = €8.74m$. **Value = €11,745,770.46.**`,
        t`**Equity value** = enterprise value − debt + cash; divide by shares for the price (S&S 9.2.2). The terminal value is often around **70%** of the total, so the growth assumption dominates.`,
      ],
    },
    {
      heading: 'Don\'t mix these up',
      list: [
        t`**Coupon vs yield:** cost of debt = **yield**; the coupon only tells you whether the bond trades below or above par.`,
        t`**$D_0$ vs $D_1$:** "recently paid" × (1 + g); "expected" use as given.`,
        t`**Tax:** only on debt. Never multiply the cost of equity by (1 − T).`,
        t`**Weights:** market values; debt = face × price/100.`,
        t`**$r_m$ vs market risk premium:** $r_m - r_f$ is the premium. If the question gives "market risk premium 9%", do not subtract $r_f$ again.`,
      ],
    },
  ],
};
