import { t } from '../../lib/tag.js';

export default {
  id: 'capstructure',
  title: '5. Capital structure',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**5 out of 5 papers.** "Describe the main theories which describe how firms decide how much debt and equity to use… **How applicable are these theories in reality?** Use examples." (2020, 2021); "Describe **Modigliani and Miller**, the **Trade-off** Theory and the **Pecking Order** Theory, and how they are expected to influence a firm's choice of funding" (2022); "the **three main theories of debt policy**" (2024); "…**How might the optimal capital structure vary for different types of firms?**" (2025).`,
        t`**So prepare:** leverage → MM 1958 (I and II) → MM 1963 (taxes) → trade-off → pecking order → evidence and firm types → (bonus) agency, behavioural and S&S points.`,
      ],
    },
    {
      heading: 'Leverage and why it matters',
      paras: [
        t`**Capital structure** is the firm's mix of debt and equity (its **gearing** or **leverage**). Firms choose it to **maximise firm value** (equivalently, to minimise the WACC). **Business risk** comes from the firm's operations; **financial risk** is the extra risk shareholders bear because of debt.`,
        t`**Leverage magnifies gains and losses (Lecture 15).** Kingspan share at €100. **A:** pay €100 of your own money: if the price goes to €150 you make **+50%**; to €50, **−50%**. **B:** pay €20 and borrow €80: at €150 you repay 80 and keep 70, **+250%**; at €50 you lose your €20 and still owe €30, **−250%** (ignoring interest). Same asset, five times the swing.`,
      ],
    },
    {
      heading: 'Theory 1a: Modigliani & Miller (1958), no taxes',
      paras: [t`**Assumptions:** no taxes, no bankruptcy costs, efficient (perfect) capital markets where investors can borrow on the same terms as firms.`],
      list: [
        t`**Proposition I: capital structure is irrelevant.** The market value of a company is **independent of its capital structure**: $V_L = V_U$. Value is determined **solely by its investment decisions** (the size and risk of its cash flows). Financial managers **cannot increase value by changing the debt/equity mix**. Slicing the same cash-flow "pie" differently does not change its size.`,
        t`**Why (homemade leverage, S&S):** investors can borrow on their own account to recreate any leverage the firm could choose, so they will not pay extra for the firm doing it for them.`,
        t`**Proposition II: the cost of equity rises with leverage.** As the firm borrows more, interest payments increase; shareholders are paid only after debtholders, so **equity becomes riskier** and shareholders demand a higher return, in proportion to the debt-equity ratio. The cheap cost of debt is exactly offset by the rising cost of equity, so the **overall cost of capital (WACC) stays unchanged**. Once this implicit cost is recognised, **debt is no cheaper than equity**.`,
      ],
      formula: t`r_E = r_A + \frac{D}{E}\,(r_A - r_D) \qquad (r_A = r_0 = \text{WACC of the all-equity firm})`,
    },
    {
      list: [
        t`**Example (Lecture 15):** Company X, cost of capital 12%, cost of debt 8%. **80% equity / 20% debt:** $0.12 = 0.8\,r_E + 0.2(0.08)$ → $r_E = $ **13%**. **50/50:** $0.12 = 0.5\,r_E + 0.5(0.08)$ → $r_E = $ **16%**. The WACC stays at 12%.`,
        t`**(S&S)** Foodmart: $r_U = 7\%$; its cost of equity rises from 7% to 25% as debt goes from 0% to 90% of value.`,
      ],
    },
    {
      heading: 'Theory 1b: Modigliani & Miller (1963), with corporate taxes',
      paras: [t`Interest is **tax-deductible**, so debt creates an **interest tax shield**: each year the firm saves $T_C \times \text{interest}$ in tax. If the debt is permanent, the **present value of the tax shield** is $T_C \times D$.`],
      formula: t`V_L = V_U + T_C\,D \qquad r_E = r_A + \frac{D}{E}\,(r_A - r_D)(1 - T_C)`,
      list: [
        t`**Conclusion:** firm value **rises with every euro of debt**, so firms should **borrow as much as possible**: the "ideal" capital structure is about **99.9% debt**. Firms should maximise the value of the tax shield.`,
        t`**The WACC now falls** as debt rises (the after-tax cost of debt is lower).`,
        t`**The problem:** real firms do not borrow 99.9%. MM ignore bankruptcy and distress costs, which is what the trade-off theory adds.`,
      ],
    },
    {
      heading: 'Theory 2: Trade-off theory (static trade-off)',
      paras: [
        t`Debt has a **tax advantage** but also brings the threat of **financial distress and bankruptcy**. Capital structure is a **trade-off between the tax savings and the distress costs of debt**. The firm borrows **up to the point where the tax benefit of an extra euro of debt exactly equals the extra expected cost of financial distress**. That gives an **optimal target** debt ratio, where firm value is highest and the WACC is lowest.`,
        t`**How it works:** paying less tax raises value, so moderate borrowing helps. But if a firm borrows too much, interest payments rise, its **credit rating may fall** (making borrowing dearer), and these costs outweigh the tax saving.`,
        t`**Financial distress** = difficulty paying the bills; it can lead to bankruptcy. **Costs of financial distress:** **direct** bankruptcy costs (administrators, lawyers, accountants, courts) and **indirect** costs: distorted decisions before bankruptcy, missed investment opportunities, and suppliers, customers and employees losing faith.`,
        t`**Prediction:** firms with **safe, tangible assets and high profits** should have **high debt** (**utilities**). **Unprofitable firms with risky, intangible assets** should use more **equity** (**high-tech growth firms**). This explains some of the **industry differences** in capital structure.`,
        t`**Graphs:** firm value rises with debt (tax shield) then falls (distress); the WACC is U-shaped, lowest at the optimum. (S&S Fig. 16.2: an under-levered firm gains by adding debt; an over-levered firm gains by issuing equity.)`,
      ],
    },
    {
      heading: 'Theory 3: Pecking order theory (Myers & Majluf, 1984)',
      paras: [
        t`**The cost of financing increases with asymmetric information.** Firms prefer: **1. internal finance (retained earnings) → 2. debt → 3. equity, as a last resort.** There is no target debt ratio: debt is simply the cumulative result of needing outside money.`,
        t`**Why:** **managers know more than outside investors** about the firm's prospects (an agency problem). Managers are tempted to issue equity when they think it is **overpriced**, and not to issue when it is underpriced. So investors read an **equity issue announcement as bad news** and sell (the share price falls). **Retained earnings** send **no adverse signal**. If outside money is needed, **debt** is less likely to be read negatively than equity, so it comes next.`,
        t`**(S&S 16.1)** The "lemons" problem: a 3% fall on announcement means the AI-lab must sell 2.58m shares instead of 2.5m to raise €10m; existing holders lose €0.6m of value.`,
        t`**Limits:** tax and bankruptcy costs still matter, but pecking order says information asymmetry can matter **more**. Many firms have **no internal funds and cannot borrow** (risky high-growth firms), so they are almost fully equity-financed, and investors read their issues differently.`,
      ],
    },
    {
      heading: 'How applicable are the theories in reality? (the evaluation)',
      table: {
        columns: ['Theory', 'What it explains', 'What it cannot explain'],
        rows: [
          ['**MM 1958**', 'The benchmark: financing matters only because of **imperfections**. Rising cost of equity with leverage is real', 'Its assumptions (no tax, no bankruptcy costs, perfect information) are unrealistic'],
          ['**MM 1963**', 'Why debt is attractive; why tax changes shift capital structure', 'Why firms do not borrow 99.9%'],
          ['**Trade-off**', '**Industry differences**: utilities and real estate (stable, tangible) borrow a lot; tech and pharma (risky, intangible) borrow little', 'Why many **highly profitable** firms (Apple, Google historically, Microsoft) use **little debt**, when the theory says they should use the most'],
          ['**Pecking order**', 'Why profitable firms use little debt (they have internal cash); why **equity issues are rare** and cause price falls; why firms prefer retained earnings', 'Why young growth firms issue equity; why firms sometimes issue equity when prices are high (market timing)'],
        ],
      },
      paras: [t`**Survey evidence (Graham & Harvey, 2001):** executives say the factors that most affect their choice are **the tax advantage of debt**, **keeping a good credit rating**, and **financial flexibility**, plus the firm's **borrowing capacity** and **the leverage of similar firms**. CFOs also **time the market**, issuing equity when they think their shares are overvalued (Baker & Wurgler, 2002). So no single theory explains everything; firms combine them.`],
    },
    {
      heading: 'How the optimal capital structure varies by type of firm (2025)',
      table: {
        columns: ['Firm type', 'Likely structure', 'Why'],
        rows: [
          ['**Mature utility / infrastructure / real estate**', 'High debt', 'Stable cash flows, tangible assets as collateral, low distress risk → use the tax shield'],
          ['**Young technology or biotech firm**', 'Mostly equity', 'Volatile or negative earnings (no tax to shield), intangible assets that lose value in distress, high growth options (debt overhang)'],
          ['**Highly profitable mature firm (Apple, Google)**', 'Little debt historically', 'Plenty of internal cash (pecking order); values financial flexibility'],
          ['**Private equity-owned firm**', 'Very high debt', 'Uses debt to discipline managers (Jensen) and boost equity returns'],
          ['**Firms with big environmental liabilities**', 'Lower debt capacity', 'Climate risk reduces leverage (Ginglinger & Moreau, 2022; S&S 15.4)'],
        ],
      },
    },
    {
      heading: 'Extra theories from S&S Chapter 15 (cite for top marks)',
      list: [
        t`**Free cash flow theory (Jensen, 1986):** managers of firms with excess free cash flow tend to waste it (overinvestment, empire building). **Debt disciplines** them: interest must be paid, leaving less cash to waste.`,
        t`**Debt overhang (Myers, 1977):** with heavy debt, managers may **refuse positive-NPV projects**, because much of the gain goes to debtholders (lower default risk) rather than shareholders: **underinvestment**.`,
        t`**Asset substitution / risk shifting:** near distress, shareholders gain from swapping safe assets for **riskier** ones (they keep the upside, debtholders bear the downside). **Covenants** limit this, at a monitoring cost.`,
        t`**Behavioural:** **optimistic managers over-lever** (Malmendier, Tate & Yan, 2011) and think their equity is undervalued, so they avoid issuing it (Malmendier & Tate, 2005). Female CFOs reduce leverage (Schopohl et al., 2021).`,
        t`**E and S affect leverage:** they change cash flows (an airline's debt capacity falls when carbon costs are internalised), investors' perceived risk, and management's choices. **Integrated capital structure:** social and environmental **liabilities** act like hidden debt (Inditex: financial leverage −4%, integrated leverage about 88%).`,
      ],
    },
    {
      heading: 'Financial slack and the choice of debt (Lecture 16)',
      list: [
        t`**Financial slack** = ready access to cash or debt financing. **Benefits:** long-run value rests on investment and operating decisions, so slack lets the firm seize good opportunities fast; most valuable to firms with **value-adding growth opportunities**. **Drawbacks:** too much slack may lead to **lazy management**, perks and **empire building**. Forcing managers to raise new money imposes **transparency and accountability**; but managers know more than shareholders, so information asymmetry and agency problems affect how much slack is right.`,
        t`**Match maturities:** liability cash flows should match the cash flows of the assets they finance. Do not fund 15–20-year assets with 2–3-year debt, or vice versa.`,
        t`**Fixed vs floating:** floating-rate debt suits firms uncertain about the timing of cash flows, or whose cash flows move with inflation.`,
        t`**Currency:** finance foreign-currency assets in that currency to reduce currency risk.`,
      ],
    },
    {
      heading: 'Full-marks answer plan (15–20 marks)',
      list: [
        t`**1.** Define capital structure and leverage; the goal is to maximise value / minimise WACC.`,
        t`**2. MM 1958** (I and II, assumptions, 12%/8% example in one line) → **MM 1963** (tax shield, 99.9% debt).`,
        t`**3. Trade-off:** tax shield vs distress costs → target ratio; utilities vs tech.`,
        t`**4. Pecking order:** asymmetric information → internal, debt, equity; announcement effect.`,
        t`**5. Reality / firm types:** what each explains and fails to explain (Apple), survey evidence, Jensen and debt overhang.`,
        t`**6. Conclude:** no single theory; firms trade off tax, distress, information and flexibility.`,
      ],
    },
  ],
};
