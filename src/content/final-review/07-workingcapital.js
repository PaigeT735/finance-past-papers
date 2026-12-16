import { t } from '../../lib/tag.js';

export default {
  id: 'wc',
  title: '7. Working capital',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**5 out of 5 papers, twice in the compulsory Question 1** (2021, 2025). Near-identical wording three times: "Describe what is meant by working capital and describe the **potential conflicts** for a company when deciding **how much to hold**. Give examples." (2021, 2022, 2024). 2025 (20 marks): "What is meant by working capital and **what are its components**? What **factors** would affect how much working capital a firm decides to hold?" 2020: "components… and the **considerations** the firm must weigh up".`,
        t`**So prepare:** definition and components → the two objectives and their conflict → too little / too much → each component's trade-off → the cash operating cycle → factors by industry, with examples.`,
      ],
    },
    {
      heading: 'Definition and components',
      paras: [
        t`**Working capital = current assets − current liabilities** (items to be received or paid **within one year**). It is the money tied up in the firm's day-to-day operating cycle. Finance has three areas: long-term investment (capital budgeting), long-term financing (capital structure) and **short-term assets and liabilities (working capital management)**.`,
      ],
      table: {
        columns: ['Current assets', 'Current liabilities'],
        rows: [
          ['**Inventory**: raw materials, work in progress, finished goods (money tied up in goods not yet sold)', '**Payables** (trade creditors: money owed to suppliers, not yet paid)'],
          ['**Receivables** (debtors: money owed by customers, not yet collected)', 'Bank overdraft; short-term loans'],
          ['**Cash** (and short-term investments)', 'Long-term loans maturing within one year; lease rentals due within a year; **tax due**'],
        ],
      },
    },
    {
      heading: 'The two objectives, and why they conflict',
      list: [
        t`**1. Liquidity:** the business must have enough liquid resources to **stay in business**: cash to pay wages, salaries and suppliers as they fall due, so it keeps its employees and suppliers.`,
        t`**2. Profitability:** if working capital is **too high**, profits suffer, because the cash tied up could have earned a return elsewhere.`,
        t`**The conflict:** more working capital = safer but less profitable; less = more profitable but riskier. Investing in working capital has a **cost**: either the **cost of funding** it (e.g. overdraft interest) or the **opportunity cost** of investments given up because cash is tied up.`,
      ],
    },
    {
      heading: 'Too little vs too much (mismanagement is a common cause of failure)',
      table: {
        columns: ['Too little working capital', 'Too much working capital'],
        rows: [
          ['**Cannot pay bills as they fall due** → supplier and staff problems, insolvency', '**Overstocking / overcapitalisation**: funds tied up that could be used more productively'],
          ['**Overtrading**: growing too fast with too little capital. The firm can be **profitable yet run out of cash**, because it cannot fund the extra inventory and receivables that growth needs', 'Inventory may become **obsolete**; storage, insurance and security costs'],
          ['Lost prompt-payment discounts; damaged credit rating', 'High receivables → **bad debt risk**; idle cash → **opportunity cost**'],
        ],
      },
      paras: [t`**Reasons for cash flow problems:** making **losses**; **inflation** (replacing assets is expensive); **growth** (more fixed assets and stock); **seasonal** business (cash paid out to build stock before the high season, while receipts are low); **one-off** expenses (a large loan repayment).`],
    },
    {
      heading: 'Liquidity ratios',
      formula: t`\text{Current ratio} = \frac{CA}{CL} \qquad \text{Quick (acid-test) ratio} = \frac{CA - \text{inventory}}{CL}`,
      list: [
        t`Compare with the firm's normal range and **industry standards**; if there is a problem, examine each asset and liability.`,
        t`**Ideal current ratio: between 1 and 2.** Above 2 is not necessarily good: inventory may be too high (obsolescence, storage and security costs), receivables too high (bad-debt risk), or cash too high (opportunity cost).`,
      ],
    },
    {
      heading: 'The cash operating cycle (cash conversion cycle)',
      paras: [t`The time between paying out for raw materials, wages and other costs and receiving cash from the sale of goods. **The faster a firm pushes items round the cycle, the lower its investment in working capital.**`],
      table: {
        columns: ['Manufacturer', 'Days', 'Retailer / wholesaler', 'Days'],
        rows: [
          ['Raw materials holding period', '21', 'Inventory holding period', '21'],
          ['Less: payables payment period', '(42)', 'Less: payables payment period', '(42)'],
          ['Work-in-progress holding period', '14', '', ''],
          ['Finished goods holding period', '28', '', ''],
          ['Receivables collection period', '56', 'Receivables collection period', '56'],
          ['**Operating cycle**', '**77**', '**Operating cycle**', '**35**'],
        ],
      },
    },
    {
      formula: t`\text{Inventory days} = \frac{\text{inventory}}{\text{cost of sales}}\times 365 \quad \text{Receivable days} = \frac{\text{receivables}}{\text{credit sales}}\times 365 \quad \text{Payable days} = \frac{\text{payables}}{\text{cost of sales (or purchases)}}\times 365`,
    },
    {
      heading: 'Each component: the trade-off',
      table: {
        columns: ['Component', 'Lower is good because…', 'But the risk is…'],
        rows: [
          ['**Inventory** (holding period)', 'Holding stock is expensive; minimising it is usually good practice (just-in-time)', '**Supply chain shocks** (Covid, Brexit, Suez Canal, the invasion of Ukraine, the Strait of Hormuz) → stock-outs. Some businesses (**medical supplies**) need big buffers'],
          ['**Receivables** (collection period)', 'Shorter credit is financially sensible: less financing cost and less bad-debt risk', 'Customers may go elsewhere if competitors offer credit. Credit costs (overdraft interest or interest forgone) may be worth paying if it creates extra sales. Tools: **early-payment discounts**; **factoring** (selling receivables to a factor, usually a bank)'],
          ['**Payables** (payment period)', 'Longer is good: free credit from suppliers', 'Losing **supplier goodwill**, losing **prompt-payment discounts**, suppliers **raising prices** to compensate, or supply being cut off. Objectives: maximise days of credit **and** keep supplier relationships healthy so supplies are always available'],
          ['**Cash**', 'Idle cash earns little (opportunity cost)', 'Too little cash → cannot pay bills; need a buffer for surprises'],
        ],
      },
    },
    {
      heading: 'Examples to use',
      list: [
        t`**Tesla (2019):** owed creditors **USD 3bn** but had only **USD 2.4bn** of cash; it had to **raise new capital**. It also raised the question of whether there were alternatives if its suppliers went bankrupt.`,
        t`**Tesco: a working capital deficit** (negative working capital): **payables exceed inventory and receivables**. Customers pay immediately, perishable stock turns fast, and Tesco pays suppliers later. This is partly good management and partly **supplier power**. The FT argued that forcing Tesco to hold more working capital would mean lower dividends, less investment and **higher prices**, hitting the poorest: managing for stakeholders, not just shareholders.`,
        t`**Contrast:** construction firms, shipbuilders and aircraft makers carry **work in progress for months or years** and wait for stage payments, so they need a lot of working capital. A consultancy holds almost no inventory.`,
      ],
    },
    {
      heading: 'Factors that affect how much working capital a firm holds (2025)',
      list: [
        t`**Industry and business model:** cash retail (low or negative) vs manufacturing or construction (high).`,
        t`**Length of the production and operating cycle.**`,
        t`**Seasonality:** a toy retailer builds stock before Christmas.`,
        t`**Growth:** fast growth needs more stock and receivables (overtrading risk).`,
        t`**Credit policy and competition:** what competitors offer customers; what suppliers will give.`,
        t`**Bargaining power** with suppliers and customers (Tesco).`,
        t`**Supply-chain uncertainty:** buffers after recent shocks.`,
        t`**Cost and availability of short-term finance** (interest rates, overdraft limits); **inflation**.`,
        t`**Management's attitude to risk** (conservative vs aggressive).`,
      ],
    },
    {
      heading: 'Financing working capital (model answers; Mock F)',
      list: [
        t`**Conservative:** long-term finance covers fixed assets, permanent working capital **and part of the fluctuating** working capital. Safe but more expensive.`,
        t`**Aggressive:** short-term finance covers all fluctuating **and part of the permanent** working capital. Cheaper but risky (refinancing and interest-rate risk).`,
        t`**Matching:** match the maturity of the finance to the asset (consistent with Lecture 16's "match financing maturity to asset maturity").`,
      ],
    },
    {
      heading: 'Full-marks answer plan (15–20 marks)',
      list: [
        t`**1.** Definition (CA − CL, < 1 year) and the components.`,
        t`**2.** The two objectives (liquidity vs profitability) and why they conflict; the cost of working capital.`,
        t`**3.** Too little (overtrading, Tesla) vs too much (obsolete stock, bad debts, idle cash).`,
        t`**4.** Each component's trade-off, with the cash operating cycle.`,
        t`**5.** Factors / industry examples (Tesco vs construction), conclusion: the right level balances liquidity and profitability and depends on the business.`,
      ],
    },
  ],
};
