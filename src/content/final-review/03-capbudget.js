import { t } from '../../lib/tag.js';

export default {
  id: 'capbudget',
  title: '3. Capital budgeting',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**5 out of 5 papers.** Almost the same wording each time: "**Apart from NPV**, describe the different methods that can be used for capital budgeting. What are the **uses and drawbacks** of each?" (2022, 2024, 2025; 2020: "…describe **in words how they are calculated**… drawbacks, and **why are they still used**?").`,
        t`**2021 Q1(d):** "How and why is the **IRR** calculated? What are its drawbacks?"`,
        t`**2025 Q2(b):** "An NPV analysis is **only as good as its inputs**. What is meant by this and how might the inputs be incorrect?" (see Section 4).`,
        t`**So prepare:** NPV as the benchmark, then **payback, discounted payback, IRR, profitability index** (and ARR), each with **how / why used / drawbacks**, and **why NPV is superior**.`,
      ],
    },
    {
      heading: 'NPV: the benchmark',
      paras: [
        t`**Net present value** = present value of the project's future cash flows − the initial investment, discounted at the **opportunity cost of capital** (the expected return investors could earn on an investment of similar risk; also called the discount rate or required return).`,
      ],
      formula: t`NPV = -C_0 + \frac{C_1}{(1+r)} + \frac{C_2}{(1+r)^2} + \dots + \frac{C_T}{(1+r)^T}`,
      list: [
        t`**Rule:** NPV > 0 invest; NPV < 0 do not; NPV = 0 indifferent. For **mutually exclusive** projects, choose the **highest positive NPV**. Managers increase firm value by accepting **all** positive-NPV projects (if all relevant cash flows and the right discount rate are used).`,
        t`**Examples:** invest USD 1,000, receive 600 a year for 2 years at 10% → NPV **+41.32**. Invest 1,000, receive 1,200 in year 2 → NPV **−8.26**. Project 1 (−1,000, 700, 500) NPV **49.59** beats Project 2 (−1,000, 500, 700) NPV **33.06**: same total, but money sooner is worth more.`,
        t`**The rate matters:** A (−240k; 200k, 100k, 20k) vs B (−240k; 20k, 120k, 220k). At **8%**: A 46,796, B **56,042** → B. At **16%**: A **19,543**, B 7,366 → A. B's cash flows arrive later, so a higher discount rate hurts B more.`,
      ],
    },
    {
      heading: 'Advantages of NPV (Lecture 8)',
      list: [
        t`Recognises the **time value of money**.`,
        t`Discounts **cash flows**, not profits.`,
        t`Takes account of **investment size**: it measures absolute wealth created.`,
        t`**Maximises firm value**: NPV is the increase in shareholder wealth.`,
        t`**Additive:** NPVs of different projects can be added.`,
        t`Handles **non-conventional cash flows** (more than one change of sign).`,
      ],
    },
    {
      heading: 'Method 1: Internal rate of return (IRR)',
      paras: [t`**How:** the discount rate at which **NPV = 0** (also called the DCF rate of return or the project's "yield"). Found by trial and error or in Excel. **Rule:** accept if IRR > the opportunity cost of capital $k$. **Why used:** an intuitive **percentage return**, easy to compare with the cost of capital; no need to pick a discount rate to compute it. It gives the same accept/reject answer as NPV **as long as NPV falls smoothly as the rate rises**. Example: required 18%, IRR 15% → reject.`],
      formula: t`0 = -C_0 + \sum_{t=1}^{T}\frac{C_t}{(1+IRR)^t}`,
    },
    {
      heading: 'The four problems with IRR (Lecture 9)',
      table: {
        columns: ['Problem', 'What goes wrong', 'Lecture example'],
        rows: [
          ['**1. Multiple or no IRR**', 'Unconventional cash flows (more than one change of sign) can give **several IRRs, or none**. Maximum number of IRRs = number of sign changes', 'Pay €51, get €100 in year 1, pay €50 in year 2: **no IRR**; NPV is negative at every rate, so never invest'],
          ['**2. Ranking mutually exclusive projects**', 'The higher IRR is not always the higher NPV. Projects that earn a good return for **longer** can have a higher NPV than ones with a high % for a short time', 'A has IRR **24%**, B **21%**, but at 7%: NPV A **37.2**, B **40.2** → choose **B**'],
          ['**3. Borrowing vs lending**', 'IRR does not tell you whether you are lending (cash out, then in) or borrowing (cash in, then out). For a "borrowing" project NPV **rises** with the discount rate, so the rule reverses', 'Project I: NPV increases as the rate increases'],
          ['**4. Size**', 'A % ignores scale: 50% on €100 is worse than 20% on €1m', 'IRR is not useful for comparing projects of different sizes'],
        ],
      },
      paras: [t`**(S&S 6.2)** also: IRR implicitly assumes cash flows are **reinvested at the IRR**, which may be unrealistic. S&S example: Project X (cost 100, 25 a year for 7 years, 10%) NPV **21.7**, IRR 16.3%; Project Y NPV 11.65 but IRR **19.6%**. IRR prefers Y; NPV prefers X.`],
    },
    {
      heading: 'Method 2: Payback period',
      paras: [t`**How:** the number of years until the cumulative cash inflows recover the initial investment. **Rule:** accept if payback < a chosen cut-off. Example: −20,000; 10,000, 8,000, 4,000, 3,000. After 2 years 18,000 is back; the remaining 2,000 is half of year 3's 4,000 → **payback 2.5 years**: accept with a 3-year cut-off.`],
      table: {
        columns: ['Why it is used', 'Drawbacks'],
        rows: [
          ['**Easy to use** and to **communicate** to managers and shareholders', '**Ignores the time value of money**'],
          ['A rough measure of **liquidity and risk**: money back sooner is less exposed to distant uncertainty; useful when cash is tight', '**Arbitrary cut-off**: no theoretical basis for choosing it'],
          ['Quick profits → quick promotion (an **agency** motive: managers like it)', '**Ignores all cash flows after the cut-off**: A and B both pay back in 3 years, but B then pays 100,000 in year 4 and A only 3,000. It biases against long-term projects (R&D)'],
        ],
      },
    },
    {
      heading: 'Method 3: Discounted payback',
      paras: [t`**How:** payback using **discounted** cash flows: how long until the project has a positive NPV. Fixes the time-value problem, and **never accepts a negative-NPV project**. Example at 7%: −20,000; 8,000, 8,000, 4,000, 3,000, 3,000 → PVs 7,477, 6,988, 3,265, 2,289, 2,139. **Payback 3 years, discounted payback 4 years.** **Drawback:** still ignores cash flows after the cut-off (may reject good long-term projects such as R&D) and the cut-off is still arbitrary.`],
    },
    {
      heading: 'Method 4: Profitability index (PI)',
      formula: t`PI = \frac{NPV}{\text{initial investment}} \quad (\text{invest if } PI > 0) \qquad \text{or} \qquad PI = \frac{PV(\text{inflows})}{C_0} \quad (\text{invest if } PI > 1)`,
      list: [
        t`**What it measures:** NPV **per euro invested**. Both versions rank projects the same way.`,
        t`**Why used: capital rationing.** When funds are limited, choose the projects with the **highest PI** until the budget is used up: this gives the most NPV from the money available.`,
        t`**Drawbacks:** without rationing, NPV is better: PI may pick a **smaller, more profitable** project when the larger one adds more total value. For **mutually exclusive** projects PI can rank differently from NPV. PI ranking is only optimal when projects are **divisible**; with whole projects, check which **combination** fits the budget with the highest total NPV.`,
      ],
    },
    {
      heading: 'Also accepted: accounting rate of return (ARR)',
      paras: [t`**ARR** = average accounting profit ÷ average (or initial) investment. **Used** because it uses familiar accounting figures and links to reported return on capital. **Drawbacks:** uses **profit, not cash flow**; ignores the time value of money; no objective cut-off.`],
    },
    {
      heading: 'Why NPV is superior to all of them',
      list: [
        t`It uses **all** cash flows, **discounted** at the opportunity cost of capital that reflects **risk**.`,
        t`It measures **euros of value created**, so it is directly linked to shareholder wealth and is **additive**.`,
        t`It ranks mutually exclusive projects correctly and copes with unconventional cash flows.`,
        t`**Why the others are still used:** simplicity and communication (payback), an intuitive % (IRR), rationing (PI), familiarity (ARR); and as a **cross-check** on risk and liquidity alongside NPV. Surveys show IRR and NPV are the most used, with payback as a secondary tool.`,
      ],
    },
    {
      heading: 'Behavioural effects and limited scope (Lecture 9; S&S 6.3–6.5)',
      list: [
        t`**Overconfidence:** managers **underestimate risk**, so they use a discount rate that is too low. Executives' 80% confidence intervals contain the actual outcome only **36%** of the time.`,
        t`**Excessive optimism:** managers **overestimate cash flows**. In the US, 80% of CEOs and 66% of CFOs are more optimistic than average. S&S example: a project truly worth 2,500 is valued at up to **2,933** by an optimistic, overconfident manager.`,
        t`**Other biases:** "one discount rate fits all", **confirmation bias** and **escalation of commitment** (Enron).`,
        t`**Limited scope:** the methods usually measure only **financial value**. Social and environmental value, their risks and **internalisation** are left out.`,
        t`**S&S's three fixes:** **constrained PV** (S and E as a pass/fail budget in their own units, e.g. tonnes of CO₂); **expanded PV** (S and E converted to money with **shadow prices**, e.g. €200 per tonne of CO₂ and €110,000 per quality-adjusted life year, shown next to NPV); **integrated PV**: $IPV = FV + SV + EV > 0$ (weighted version $FV + b\,SV + c\,EV$).`,
        t`**Internalisation:** today's external effects can become tomorrow's financial cash flows (a carbon tax, regulation, technology). A project that fails on FV today may pass tomorrow, and vice versa.`,
      ],
    },
    {
      heading: 'Full-marks answer plan ("Apart from NPV…", 15 marks)',
      list: [
        t`**1.** One line on NPV as the benchmark (time value, all cash flows, risk-adjusted rate, value created).`,
        t`**2. Payback:** how (with a 2-line example) → why used → drawbacks.`,
        t`**3. Discounted payback:** what it fixes, what it still misses.`,
        t`**4. IRR:** how → why used → the four problems (with the A/B ranking example).`,
        t`**5. PI:** how → capital rationing → divisibility and size problems.`,
        t`**6. Conclude:** NPV is superior; the others are used for simplicity, communication and as checks. Mention behavioural bias: any method is only as good as its inputs.`,
      ],
    },
  ],
};
