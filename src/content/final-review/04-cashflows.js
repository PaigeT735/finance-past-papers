import { t } from '../../lib/tag.js';

export default {
  id: 'cashflows',
  title: '4. Relevant cash flows',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**Each of the last three papers:** 2024 Q1(a) (compulsory, 20 marks) "**Which cash flows should or should not be included** in capital budgeting calculations? Give examples in each case." 2022 Q5(b) "comment on what cash flows the investor should be careful to include… and to exclude." 2025 Q2(b) "An NPV analysis is **only as good as its inputs**…"`,
        t`**One full NPV calculation** with tax, depreciation, salvage and working capital (May 2022 Q5(a), 15 marks).`,
      ],
    },
    {
      heading: 'Cash flow, not profit',
      paras: [
        t`Accounting profit is not suitable for project appraisal: for example, an investment is **depreciated** over several years, but the cash leaves on day one. So discount **cash flows**.`,
        t`**Why is depreciation in the NPV table at all? Purely for tax.** It is tax-deductible: subtract it before calculating tax, then **add it back** because it is not a cash flow. Its only cash effect is the **tax saving** $T \times Dep$.`,
        t`**Project evaluation has two elements:** the **relevant cash flows** (the numerator) and the **right opportunity cost of capital** (the denominator).`,
      ],
    },
    {
      heading: 'The three categories of cash flow',
      formula: t`\text{Total CF} = \underbrace{\text{investment CF}}_{\text{capex (−), after-tax salvage (+)}} + \underbrace{\text{operating CF}}_{(R - E)(1-T) + T\times Dep} + \underbrace{\text{working capital CF}}_{-\Delta NWC}`,
      list: [
        t`**Investment:** the outlay at time 0 (negative) and the **after-tax salvage** at the end: $S - T(S - BV)$. If the asset is depreciated to zero, the whole salvage is a taxable gain.`,
        t`**Operating:** $(R - E - Dep)(1 - T) + Dep$, which equals $(R - E)(1 - T) + T \times Dep$.`,
        t`**Working capital:** an **increase** in working capital is a cash **outflow**; a decrease is an inflow; the whole amount is **recovered at the end** of the project.`,
      ],
    },
    {
      heading: 'Lecture worked example (NPV €4,757 at 12%)',
      paras: [t`Machine €20,000 at time 0, depreciated evenly to 0 over 4 years (€5,000 a year); sold for €7,000 in year 4 (after 30% tax: €4,900). Revenue €10,000, expenses €2,000, both growing with 2% inflation. Working capital €1,000 at the start, rising 5% a year.`],
      table: {
        columns: ['Year', '0', '1', '2', '3', '4'],
        rows: [
          ['Investment CF', '−20,000', '', '', '', '4,900'],
          ['Revenue', '', '10,000', '10,200', '10,404', '10,612'],
          ['Expenses', '', '2,000', '2,040', '2,081', '2,122'],
          ['Depreciation', '', '5,000', '5,000', '5,000', '5,000'],
          ['Pre-tax profit', '', '3,000', '3,160', '3,323', '3,490'],
          ['Tax (30%)', '', '900', '948', '997', '1,047'],
          ['**Operating CF** (profit after tax + depreciation)', '', '7,100', '7,212', '7,326', '7,443'],
          ['Working capital level', '1,000', '1,050', '1,103', '1,158', '0'],
          ['**Working capital CF**', '−1,000', '−50', '−53', '−55', '+1,158'],
          ['**Total CF**', '−21,000', '7,050', '7,160', '7,271', '13,500'],
          ['PV at 12%', '−21,000', '6,295', '5,708', '5,175', '8,580'],
        ],
      },
      paras: [t`**NPV = €4,757 > 0: invest.** A project with an indefinite life would also need a **terminal value** (a perpetuity or growing perpetuity).`],
    },
    {
      heading: 'Past-paper example: May 2022 Q5(a)',
      list: [
        t`Machine €1.2m, depreciated to 0 over 3 years (€400k a year); salvage €500k in year 3 → tax 20% on the €500k gain → **after-tax salvage €400k**.`,
        t`Revenue €300k and expenses €75k in year 1, rising 4% a year. **OCF** year 1 $= (300 - 75 - 400)(0.8) + 400 = €260{,}000$; year 2 €267,200; year 3 €274,688.`,
        t`Working capital: −6,000 (year 0), −500, −500, **+7,000** recovered in year 3.`,
        t`At 15%: $NPV = -1{,}206{,}000 + \frac{259{,}500}{1.15} + \frac{266{,}700}{1.15^2} + \frac{681{,}688}{1.15^3} = $ **−€330,463: reject.**`,
      ],
    },
    {
      heading: 'Which cash flows? The test and the 8 rules (Lecture 10)',
      paras: [t`**Include only incremental cash flows**: those that change if the project goes ahead. Ask: **"Would this cash flow still exist if the project did not go ahead?"** If yes, leave it out. If no, include it.`],
      table: {
        columns: ['Rule', 'Include or exclude', 'Example'],
        rows: [
          ['**i. Incidental (indirect) effects**', '**Include**, positive or negative', 'A second clothes shop in the same town takes sales from the first (cannibalisation); a printer boosts ink sales'],
          ['**ii. Sunk costs**', '**Exclude**: already spent, cannot be recovered', 'Past R&D; a market survey already paid for'],
          ['**iii. Opportunity costs**', '**Include** the value of the best alternative given up', 'An empty factory that could be sold for €1m'],
          ['**iv. Overheads**', '**Include only** overheads caused by the project', 'Extra rent, heat, electricity; **not** a share of existing head-office costs'],
          ['**v. Terminal cash flows**', '**Include**', 'Salvage value (+), clean-up costs (−); terminal value if the project runs indefinitely'],
          ['**vi. Working capital**', '**Include** the investment and its recovery', 'Stock of raw materials needed to start production'],
          ['**vii. Financing costs**', '**Exclude** interest and dividends', 'Already in the **discount rate**; counting them would double-count the cost of capital'],
          ['**viii. Externalities**', '**Include** those that may affect cash flows', 'Pollution → fines, clean-up, carbon taxes, reputation (social and environmental value, Lecture 8)'],
        ],
      },
    },
    {
      heading: 'Toys Ahoy (the lecture exercise), answered',
      table: {
        columns: ['Item', 'Relevant?', 'Why'],
        rows: [
          ['Future cost of modernising the factory', '**Yes**', 'Only happens if the project goes ahead'],
          ['€100,000 market survey 2 months ago', '**No**', 'Sunk'],
          ['Machines for the dolls (payable on delivery)', '**Yes**', 'Investment cash flow'],
          ['€1m extra net cash flow from complementary product lines', '**Yes**', 'Incidental effect'],
          ['Three senior managers moved from other divisions for a year', '**Yes**, as an opportunity cost', 'Their lost contribution elsewhere (or the cost of replacing them)'],
          ['A share of US head-office costs', '**No**', 'Paid anyway; not incremental'],
          ['€1m of raw material stock at the start', '**Yes**', 'Working capital, recovered at the end'],
          ['Interest on the €20m bank loan', '**No**', 'Financing cost; it is in the discount rate'],
          ['Cost of utility services installed last year', '**No**', 'Sunk'],
          ['Pollution of a nearby river from the building work', '**Yes**', 'Externality: clean-up, fines, reputation'],
          ['The empty factory itself', '**Yes**, if it could be sold or rented', 'Opportunity cost'],
        ],
      },
    },
    {
      heading: '"An NPV analysis is only as good as its inputs" (2025)',
      paras: [t`**Meaning:** NPV is mechanically correct, but its answer depends entirely on **forecast cash flows** and the **discount rate**. Garbage in, garbage out. Ways the inputs can be wrong:`],
      list: [
        t`**Biased cash-flow forecasts:** managers' **optimism** overstates cash flows; project sponsors want approval (an **agency** problem: short-term payoffs, empire building).`,
        t`**Wrong discount rate:** **overconfidence** understates risk; using the **company WACC** for a project of different risk; errors in beta, the market risk premium or the growth estimate.`,
        t`**Wrong cash flows included:** sunk costs or financing costs counted; opportunity costs, cannibalisation, working capital, terminal or clean-up costs missed.`,
        t`**Inflation treated inconsistently:** discount **nominal** cash flows at a **nominal** rate, and real at real. Mixing them biases the NPV.`,
        t`**Terminal value and growth:** for long projects the terminal value is a large share of NPV and very sensitive to the growth rate.`,
        t`**Missing values:** social and environmental effects and their **internalisation** (carbon tax, regulation) are often left out; intangible benefits are hard to measure (Facebook paid **USD 19bn for WhatsApp** in 2014, when its annual revenue was about USD 20m).`,
        t`**Remedies:** consistent forecasts across projects, **sensitivity and scenario analysis**, post-audits of past projects, independent review, risk-adjusted discount rates, and S&S's integrated value.`,
      ],
    },
    {
      heading: 'Beyond the numbers (Lecture 10)',
      list: [
        t`**Potential capital budgeting problems:** keeping forecasts consistent; eliminating conflicts of interest (short-term payoffs); reducing forecast bias; choosing proper selection criteria.`,
        t`**Qualitative factors:** **strategy** (fit with the firm's direction); **social context** (effect on stakeholders); **expense** of sophisticated evaluation; formal procedures can **stifle entrepreneurial spirit**; **intangible benefits** are hard to put in money terms.`,
      ],
    },
  ],
};
