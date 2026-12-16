import { t } from '../../lib/tag.js';

export default {
  id: 'agency',
  title: '1. Agency & goals',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**5 out of 5 papers; in the compulsory Question 1 four times** (2020, 2022, 2024, 2025). Usually **20 marks**.`,
        t`**2025:** "According to S&S, **long-term value creation** should be the objective of the firm. Managers may not always act in ways that align with this. Why? Describe **at least four measures**…"`,
        t`**2024:** "What is meant by agency problems and why do they exist? Using examples, describe **at least 4 factors** that may mitigate them and **comment on whether they may or may not be successful**."`,
        t`**2021:** "What measures may be used to ensure management act in the best **long-term** interest of the firm? Why are they needed and **do they work**?"`,
        t`**2020 / 2022:** "What are agency problems? Describe ways they can be addressed / minimised. Give examples."`,
        t`**So prepare:** definition → why they exist → examples of agency behaviour → **six mechanisms, each with an example and a limitation** → conclusion that none works alone.`,
      ],
    },
    {
      heading: 'Part A: what should the goal of a company be?',
      paras: [
        t`**The CFO makes three decisions:** the **investment** decision (which long-term projects: capital budgeting), the **financing** decision (how much debt vs equity: cost of capital and capital structure) and the **payout** decision (how to return value to providers of capital: dividends and buybacks). The goal of the firm tells the CFO how to judge all three.`,
        t`**Weak goals, and why they fail (Lecture 1):**`,
      ],
      list: [
        t`**Maximise profit:** short-run or long-run? Accounting profit or cash flow? Profit can be boosted today at the expense of tomorrow.`,
        t`**Minimise costs:** you can cut costs today by not buying new equipment or delaying maintenance, which harms the firm later.`,
        t`**Maximise market share:** many dot-com firms spent new equity on advertising to win "hits" and share, yet never made money.`,
        t`**Maximise the current share price:** better, because the price should already include expectations about the future, so there is no short-run vs long-run split. For a for-profit business, raising the share price increases owners' wealth.`,
      ],
    },
    {
      heading: 'The four models of the firm (S&S Chapter 1; Lecture 1)',
      table: {
        columns: ['Model', 'Objective', 'Who it serves'],
        rows: [
          ['**Shareholder model** (Milton Friedman, 1970s)', 'Maximise **financial value (FV)**, i.e. owner wealth', 'Shareholders'],
          ['**Refined shareholder model**', 'Maximise FV, counting **social (SV) and environmental value (EV) only to the extent that they affect FV**', 'Shareholders'],
          ['**Stakeholder model** (Edward Freeman, 1984)', 'Consider all **current** stakeholders', 'Financial agents (equity, debt) and social agents (employees, customers, suppliers)'],
          ['**Integrated model** (S&S)', 'Balance profit (FV) and impact (SV + EV) **for the long term**: **integrated value = FV + SV + EV**', 'Current **and future** stakeholders'],
        ],
      },
    },
    {
      paras: [
        t`**Why SV and EV?** Many economic models treat social and environmental effects as **externalities**: they affect other parties without being reflected in market prices. Governments can **internalise** them through regulation or taxation (e.g. a carbon tax), and society can pressure firms to do so. What is external today can become a financial cost tomorrow, so ignoring SV and EV is risky even for shareholders.`,
        t`**The case for shareholder value (BMM Chapter 1):** value maximisation is the natural financial goal because shareholders can then invest or consume the extra wealth as they wish, through financial markets. It gives managers **one clear goal**, which lets owners delegate. The **opportunity cost of capital** is the return shareholders could earn themselves on investments of similar risk; a firm creates value only when it beats it.`,
        t`**The case against (The Economist, 2019, on the slides):** after the 1970s shareholder value "conquered" America, then Europe and Japan. It is now blamed for **short-termism**, neglected investment, exploited staff, depressed wages and unpaid externalities such as pollution.`,
        t`**Ethics (BMM):** shareholders want the **maximum honest price**, not the maximum possible price. A good reputation with customers, employees and other stakeholders is a valuable asset, so unethical behaviour (VW, Madoff) usually **destroys** value.`,
      ],
    },
    {
      heading: 'Forms of business organisation (Lecture 1; BMM 1.2)',
      table: {
        columns: ['', 'Sole trader / partnership', 'Corporation (public = listed; private = not listed)'],
        rows: [
          ['**Advantages**', 'No separation of ownership and management; profits taxed **once** (as income tax); less regulation', '**Limited liability**; unlimited life; separation of ownership and management (professional managers, owners can change); ownership easy to transfer; **easier to raise capital**'],
          ['**Disadvantages**', '**Unlimited liability**; limited life; ownership hard to transfer; capital hard to raise', '**Separation of ownership and management → agency problems**; **double taxation** (corporate tax on profit, then personal tax on dividends); onerous legal and regulatory requirements'],
        ],
      },
      list: [
        t`**Other forms:** co-operatives (co-operative banks, John Lewis Partnership); **B Corporations** (Bread 41, Patagonia); social enterprises (community centres, meals on wheels, TOMS); government bodies (fully state-owned HSE; semi-states CIE, RTE).`,
        t`**Who manages the money (BMM):** the **treasurer** raises capital and manages relationships with banks and investors; the **controller** runs financial statements and budgets; the **CFO** oversees both and sets financial policy.`,
      ],
    },
    {
      heading: 'Part B: agency problems',
      paras: [
        t`**Corporate governance** is about the **control and direction** of the company. It has two linked problems: **asymmetric information** (insiders know more than outsiders) and **agency problems** between managers (the **agents**) and shareholders and other stakeholders (the **principals**). Asymmetric information makes the agency problem worse, because owners cannot see what managers do.`,
        t`**Definition to write:** an agency problem (principal–agent problem) arises when managers, who run the firm on behalf of its owners, **act in their own interests instead of maximising the (long-term, integrated) value of the firm**. It exists because of the **separation of ownership and control** in a corporation, combined with **asymmetric information** and the impossibility of writing contracts that cover every decision.`,
      ],
    },
    {
      heading: 'Why managers may not maximise long-term value (with examples)',
      list: [
        t`**Empire building:** growing the firm for size, ego and prestige rather than profit. **RBS** outbid Barclays (with Fortis and Santander) for **ABN AMRO in 2007** at a much higher price: called "the worst acquisition of all time".`,
        t`**Short-termism:** targeting short-term earnings to boost bonuses, at the expense of investment and long-term value. This is the S&S point in 2025: long-term value creation conflicts with quarterly targets.`,
        t`**Perks and misuse of funds:** from charging dinners to a client-entertainment account to **Carlos Ghosn** (Nissan) spending company funds on a party at the **Palace of Versailles** and personal trips.`,
        t`**Excessive risk and weak controls:** **John Rusnak** (AIB's US subsidiary), a single trader who kept doubling down on losing trades.`,
        t`**Accounting manipulation:** **Tesco**'s accounting scandal (booking future income in the current year to flatter results); **Enron**; **Wirecard**.`,
        t`**Wasting free cash flow (Jensen, 1986):** managers with surplus cash invest it in negative-NPV projects rather than return it (see Section 6).`,
        t`**Too little risk or too little debt:** managers' wealth and careers are tied to one firm, so they may avoid good risky projects or avoid the discipline of debt (S&S Chapter 16).`,
        t`**Agency costs** = **monitoring costs** (audits, boards) + **bonding costs** (managers' commitments) + **residual loss** (value still lost).`,
      ],
    },
    {
      heading: 'Six ways to manage agency problems (Lecture 2) with an example and a limitation for each',
      table: {
        columns: ['Mechanism', 'How it helps', 'Example', 'Does it work? (limitation)'],
        rows: [
          ['**1. Corporate governance codes and the law**', 'Codes and regulation protect shareholders (some now other stakeholders too, e.g. Netherlands, UK). Legal duties: **fiduciary duty**, insider-trading rules. The **board** (elected by shareholders) approves payouts, security issues and pay', 'Sarbanes-Oxley Act (US, 2002) after Enron and WorldCom (BMM)', 'Codes are often "comply or explain"; scandals still happen in every country despite codes'],
          ['**2. Internal controls and decision-making processes**', 'Approval limits, audit, risk management stop individuals acting alone', 'AIB/Rusnak shows what happens without them', 'Controls can be overridden by senior management (Enron) or simply fail (Wirecard\'s missing €1.9bn)'],
          ['**3. Compensation plans**', 'Pay linked to long-term value, e.g. **share options** and shares that vest over years, align managers with owners', 'Long-term incentive plans', 'Badly designed pay **creates** agency problems: options reward short-term price moves and risk-taking; bonuses tied to earnings invite manipulation. In Covid, firms cut dividends more readily than executive pay (FT)'],
          ['**4. Activist shareholders and blockholders**', 'Large owners vote, engage and can replace directors', '**Engine No. 1** won 3 board seats at **ExxonMobil** (2021) with a tiny stake; **Carl Icahn** pushed **Apple** to return cash, and it relented', 'Activists can be short-term themselves; small dispersed shareholders free-ride. The "**Wall Street walk**" (selling the shares) is the alternative (BMM)'],
          ['**5. Information: disclosure and monitoring**', 'Financial reporting, auditors and **equity analysts** reduce information asymmetry', 'Analysts and short-sellers (FT reporting) exposed Wirecard', 'Accounts are backward-looking, based on estimates and can be manipulated (Tesco, Enron)'],
          ['**6. Threat of takeover**', 'If managers destroy value, the share price falls and a bidder can buy the firm and replace them', 'Low share price → takeover target (Lecture 7)', 'Takeovers are costly and slow; managers can adopt defences; the threat works only for listed firms with liquid shares'],
        ],
      },
    },
    {
      heading: 'Two more mechanisms that earn marks (link to later lectures)',
      list: [
        t`**Debt as discipline (Jensen):** interest payments force managers to pay out cash, leaving less to waste. Limitation: too much debt brings financial distress costs and **debt overhang** (Section 5).`,
        t`**High dividend payouts:** managers must then come back to the market for new money and face scrutiny (Lecture 20, "owner control"). Limitation: costly if the firm then has to raise external finance.`,
      ],
    },
    {
      heading: 'The independent board: three tests (Lecture 2)',
      list: [
        t`**1.** Are a **majority of the directors outside** (non-executive) directors?`,
        t`**2.** Is the **chairman independent** of the company, and **not the CEO**?`,
        t`**3.** Are the **compensation and audit committees made up entirely of outsiders**?`,
        t`**Examples:** in the past **Disney failed all three tests**; **VW**'s board was deeply dysfunctional (then came Dieselgate). Both are case studies in how not to run a board.`,
      ],
    },
    {
      heading: 'Does governance work? (the evaluation paragraph)',
      paras: [
        t`**Nestlé, Enron, VW, Wirecard** are "a mere sample": corporate scandals happen in every country, despite governance codes. So mechanisms **reduce** agency costs but never remove them. They work best **in combination** (independent board + long-term pay + disclosure + active owners). With S&S's long-term view, add **long-term incentive pay**, **stewardship by long-term investors**, and **disclosure of social and environmental impacts** (e.g. the EU **Corporate Sustainability Reporting Directive**, CSRD).`,
      ],
    },
    {
      heading: 'Accounting vs market values (Lecture 2)',
      list: [
        t`**Book value of equity** = total assets − total liabilities, from the balance sheet. It leaves out intangibles (brand, R&D knowledge) and future earnings potential, and records assets at cost less depreciation.`,
        t`**Market value (market capitalisation)** = share price × number of shares: the stock market's view.`,
        t`**Limits of accounting data:** (a) backward-looking; (b) does not identify or measure the value-creating processes; (c) based on guesses, estimates and judgement, and can be manipulated (Tesco). Market values are estimates too: is Tesla's valuation (greater than the next 37 carmakers combined, despite low car sales) a fair reflection of future profit?`,
        t`**Ratios that combine them:** **market-to-book (M/B or P/B)**; **price–earnings (P/E)** = share price ÷ EPS; **EV/EBITDA** (enterprise value ÷ earnings before interest, tax, depreciation and amortisation). EV/EBITDA is better for comparing firms with **different debt levels, tax and depreciation**, across industries and countries.`,
      ],
    },
    {
      heading: 'Full-marks answer plan (20 marks)',
      list: [
        t`**1. Define** the agency problem and say **why it exists** (separation of ownership and control + asymmetric information).`,
        t`**2. Goal:** link to the goal of the firm (shareholder vs S&S **long-term integrated value**).`,
        t`**3. Examples** of agency behaviour: empire building (RBS/ABN AMRO), short-termism, perks (Ghosn), manipulation (Enron, Tesco), free cash flow.`,
        t`**4. At least four mechanisms**, each with **how / example / does it work**.`,
        t`**5. Conclude:** no single mechanism works; scandals keep happening; a combination plus long-term owners works best.`,
      ],
    },
  ],
};
