import { t } from '../../lib/tag.js';

export const sustain = {
  id: 'sustain',
  title: '13. Sustainability & critique',
  blocks: [
    {
      heading: 'Why it matters',
      paras: [t`December 2025 cited **Schoenmaker & Schramade by name** (long-term value creation), and every S&S chapter has a sustainability layer. Use these points to **lift any essay** (agency, capital budgeting, WACC, capital structure, payout) and for a possible "critical eye" question (Lecture 20).`],
    },
    {
      heading: 'The S&S toolkit in one table',
      table: {
        columns: ['Idea', 'Meaning', 'Where it fits'],
        rows: [
          ['**Integrated value**', '$IV = FV + SV + EV$: financial, social and environmental value, for current and future stakeholders, over the **long term**', 'Goal of the firm (Section 1)'],
          ['**Externalities and internalisation**', 'Effects not in market prices; regulation, taxes, technology and consumer pressure can turn them into **financial** cash flows (a carbon tax)', 'Capital budgeting, valuation, payouts'],
          ['**Materiality**', 'Only S and E issues that are relevant and significant to value creation matter (Novozymes vs Anglo American)', 'Valuation, cost of capital'],
          ['**Shadow prices**', 'The "true" cost of a scarce resource or a harm, e.g. **€200 per tonne of CO₂**, **€110,000 per quality-adjusted life year**', 'Expanded and integrated PV'],
          ['**Constrained / expanded / integrated PV**', 'S and E as a pass/fail budget; in money beside NPV; or in one weighted number $IPV = FV + b\,SV + c\,EV$', 'Capital budgeting (Section 3)'],
          ['**Multifactor cost of equity**', 'Social and environmental risk factors added to the CAPM; carbon-intensive firms face a higher discount rate', 'CAPM, WACC'],
          ['**Social discount rate**', 'About **2.2%**, used for S and E value (treats future generations almost equally)', 'Cost of integrated capital'],
          ['**Integrated capital structure**', 'S and E liabilities act like hidden debt (Inditex)', 'Capital structure (Section 5)'],
          ['**Integrated payout ratio**', 'Payouts ÷ net integrated income: be cautious paying out when there are large S or E liabilities; above 100% means financial stakeholders are paid at the expense of society and nature', 'Payout (Section 6)'],
          ['**Green / social / sustainability-linked bonds**', 'Labels on use of proceeds; sustainability-linked bonds tie the coupon to KPIs', 'Bonds (Section 9)'],
        ],
      },
    },
    {
      heading: 'A critical eye on finance (Lecture 20)',
      list: [
        t`**Finance is only one part of the picture.** The SDG "**wedding cake**": the economy is embedded in society, and society in the **biosphere**, which has finite resources (contrary to earlier assumptions).`,
        t`**Unlimited growth is unsustainable:** the **Club of Rome** (Meadows et al., 1972) warned that the Earth cannot support current growth in the economy and population; we need a **sufficiency** mindset. We don't maximise what we eat or how much we sleep; why maximise money? "A goal of infinite growth in a finite world makes no sense."`,
        t`**What finance and economics do not value:** they assume **natural resources are unlimited and free**; **natural capital** and ecosystem services are not counted as factors of production; nor is **unpaid labour** (the caring economy); we ignore both our **impact on** and our **dependence on** nature.`,
        t`**Natural capital accounting:** ecosystem **type** (forest, river) → **extent** (size) → **condition** (canopy cover, fish) → **services** (recreation, clean air, carbon storage, drinking water) → **valuing** those services (where finance comes in). The EU **CSRD** will require firms to disclose their **impacts and dependencies on nature**.`,
        t`**Other issues:** jargon; **simplistic assumptions**; structural imperfections **do** exist; **behavioural biases are** a strong feature of markets; models try to capture human decisions under uncertainty that are often unpredictable, inconsistent and irrational; **future cash flows and risks are only estimates**; which cash flows and risks are left out?`,
        t`**Shareholder primacy:** maximising shareholder wealth, especially short term, has hurt those with low bargaining power (working conditions), the environment (degradation) and society (unequal wealth, political extremes). Further reading: **Kate Raworth, Doughnut Economics**; **E.F. Schumacher, Small is Beautiful**.`,
      ],
    },
  ],
};

export const lastTen = {
  id: 'last',
  title: '14. Last 10 minutes',
  blocks: [
    {
      heading: 'Calculation traps',
      list: [
        t`**Cost of debt = yield, not coupon.** Bond at 91 → coupon < yield.`,
        t`**Debt at market value:** face × price/100 (€50m at 91 = €45.5m). Equity = price × shares.`,
        t`**$D_0$ vs $D_1$:** "just / recently paid" × (1 + g); "expected / will pay" use as given.`,
        t`**Tax on debt only:** $r_D(1 - T)$; never on the cost of equity.`,
        t`**$r_m$ vs premium:** CAPM uses $r_m - r_f$; if the premium is given, use it directly.`,
        t`**Two costs of equity:** show CAPM and DGM; average them if asked ("average of 2 methods").`,
        t`**NPV table:** subtract depreciation for tax, then add it back; tax the salvage gain over book value; working capital increases are outflows and are recovered at the end; exclude sunk and financing costs; include opportunity costs and side effects.`,
        t`**Two-stage DDM:** $P_N = D_{N+1}/(r - g)$, discounted **N** years.`,
        t`**Nominal with nominal, real with real.**`,
        t`**MM tax shield:** annual saving $T \times$ interest; its PV for permanent debt $T \times D$.`,
        t`**PI under rationing** works only for divisible projects; otherwise test combinations.`,
      ],
    },
    {
      heading: 'Don\'t mix these up',
      table: {
        columns: ['This', 'is not', 'Because'],
        rows: [
          ['**Coupon**', '**Yield**', 'Coupon = historic cost, fixed; yield = current cost, moves with the market'],
          ['**Unique risk**', '**Market risk**', 'Unique is diversifiable and unrewarded; market is systematic and rewarded (beta)'],
          ['**Maturity premium**', '**Risk premium**', 'Return for waiting vs return for worrying'],
          ['**Company cost of capital**', '**Project cost of capital**', 'WACC fits only projects as risky as the firm'],
          ['**Payback**', '**Discounted payback**', 'Discounted payback uses PVs and never accepts a negative-NPV project; both ignore later cash flows'],
          ['**MM 1958 (no tax)**', '**MM 1963 (tax)**', 'Irrelevance, WACC constant vs value rises with debt ($V_U + T_C D$)'],
          ['**Trade-off**', '**Pecking order**', 'Target ratio from tax vs distress vs no target; order from information asymmetry'],
          ['**MM 1961 (dividends)**', '**MM 1958 (capital structure)**', 'Same authors, different irrelevance claims'],
          ['**Signalling**', '**Clientele**', 'Dividend changes carry information vs investors choose firms whose policy suits them'],
          ['**Stock split**', '**Buyback**', 'A split adds shares and no cash moves; a buyback pays cash and cancels shares'],
          ['**Ex-dividend date**', '**Record date**', 'Ex-date is two business days before record; buy on or after it and you miss the dividend'],
          ['**Inventory / payables days**', '**Receivable days**', 'First two on cost of sales; receivables on (credit) sales'],
          ['**Primary market**', '**Secondary market**', 'Firm receives cash only in the primary market; prices and yields quoted are secondary'],
          ['**Inflation**', '**Deflation**', 'Inflation helps borrowers, hurts savers; deflation the reverse'],
        ],
      },
    },
    {
      heading: 'The formula list',
      table: {
        columns: ['What', 'Formula'],
        rows: [
          ['WACC', t`$\frac{E}{V}r_E + \frac{P}{V}r_P + \frac{D}{V}r_D(1-T_C)$`],
          ['CAPM', t`$r_E = r_f + \beta(r_m - r_f)$`],
          ['Dividend growth model', t`$r_E = \frac{D_1}{P_0} + g$; $P_0 = \frac{D_1}{r-g}$`],
          ['Growth', t`$g = \text{plowback} \times ROE$`],
          ['Preference shares', t`$r_P = D_P / P_P$`],
          ['NPV', t`$-C_0 + \sum \frac{C_t}{(1+r)^t}$`],
          ['IRR', t`rate where NPV = 0`],
          ['PI', t`$NPV / C_0$ (> 0) or $PV / C_0$ (> 1)`],
          ['Operating cash flow', t`$(R - E)(1-T) + T \times Dep$`],
          ['After-tax salvage', t`$S - T(S - BV)$`],
          ['Bond price', t`$C\frac{1-(1+y)^{-N}}{y} + \frac{F}{(1+y)^N}$`],
          ['MM II', t`$r_E = r_A + \frac{D}{E}(r_A - r_D)$; with tax $\times (1 - T_C)$`],
          ['MM I with tax', t`$V_L = V_U + T_C D$`],
          ['Firm value (DCF)', t`$\sum \frac{FCF_t}{(1+WACC)^t} + \frac{TV_H}{(1+WACC)^H}$, $TV_H = \frac{FCF_{H+1}}{WACC - g}$`],
          ['Annuity / perpetuity', t`$C\frac{1-(1+r)^{-t}}{r}$; $\frac{C}{r}$; $\frac{C_1}{r-g}$`],
          ['EAR', t`$(1 + \frac{APR}{m})^m - 1$`],
          ['Fisher', t`$(1+R) = (1+r)(1+h)$`],
          ['Expected return, risk', t`$E[r] = \sum p_s r_s$; $\sigma = \sqrt{\sum p_s (r_s - E[r])^2}$`],
          ['Two-asset variance', t`$x_1^2\sigma_1^2 + x_2^2\sigma_2^2 + 2x_1x_2\rho\sigma_1\sigma_2$`],
          ['Liquidity', t`current $= CA/CL$; quick $= (CA - \text{inv})/CL$`],
          ['Cash operating cycle', t`inventory days + receivable days − payable days`],
          ['Dividend yield, payout', t`$DPS/P$; $DPS/EPS$`],
        ],
      },
    },
    {
      heading: 'Final checklist for the exam hall',
      list: [
        t`Answer **Question 1 + exactly two** of Questions 2–5.`,
        t`Spend about **48 minutes** on Question 1 and **36** on each of the others; leave 5 minutes to check.`,
        t`Every essay: **define → explain → example → evaluate → conclude**, and answer **every part** of the question.`,
        t`Every calculation: **formula → numbers → answer with units → one-line conclusion**.`,
      ],
    },
  ],
};
