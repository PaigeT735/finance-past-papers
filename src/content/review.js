import { t } from '../lib/tag.js';

/**
 * Module Review: the exam study guide (8 December 2026), built from the
 * lecture slides and speaker notes. Covers every lecture on the Module Recap
 * slide (Lecture 21), in order, plus dividends (Lectures 18–20), and ends
 * with a full formula sheet.
 */
/**
 * The block renderer always draws heading → paras → formula → list → table.
 * Here the text is written in reading order, so split any block whose keys
 * are written in a different order into consecutive blocks that keep it.
 */
const RANK = { heading: 0, paras: 1, formula: 2, list: 3, table: 4 };
function inOrder(block) {
  const out = [];
  let cur = {};
  let top = -1;
  for (const k of Object.keys(block)) {
    if (RANK[k] < top) { out.push(cur); cur = {}; top = -1; }
    cur[k] = block[k];
    top = Math.max(top, RANK[k]);
  }
  out.push(cur);
  return out;
}

const review = {
  kind: 'guide',
  group: 'ref',
  id: 'review',
  title: 'Module Review',
  short: 'Review',
  accent: 'consumer',
  summary: t`The whole module **lecture by lecture**: every lecture on the Module Recap slide (Lecture 21), in order, plus **dividends (Lectures 18–20)**. Built from the lecture slides and speaker notes. Each section has the key ideas, the formulas, the slide examples with answers, and what an exam answer needs. A **full formula sheet** is at the end.`,
  sections: [
    /* ================================================================== */
    {
      id: 'exam',
      title: 'The exam',
      blocks: [
        {
          heading: 'Format',
          list: [
            '**5 questions, answer 3.**',
            '**Question 1 is compulsory:** 40 marks, made up of sub-questions.',
            '**Choose 2 of Questions 2–5:** 30 marks each. If you attempt more than two, **only the first two are corrected**.',
            t`**What to revise:** lecture slides and notes, tutorial material, the assigned readings (links on the slides and in the readings folder on Blackboard), and **Schoenmaker & Schramade (S&S) Chapters 1–3**.`,
          ],
        },
        {
          heading: 'How to answer (from the exam talk)',
          list: [
            '**1. Read the question carefully** and answer exactly what is asked.',
            '**2. Show understanding and apply it.** Use hypothetical or real examples; the slides give many real ones (Enron, VW, Tesla, Apple, Engine No. 1 and others).',
            '**3. Use the right language:** say "NPV", "opportunity cost of capital", "systematic risk", "agency problem", not loose everyday words.',
            '**4. In calculations:** write the **formula first**, then the numbers, then a **one-line conclusion** ("accept, because NPV > 0").',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l1',
      title: 'L1 Goals & agency',
      blocks: [
        {
          heading: 'Lecture 1: Goals of the company and agency problems',
          paras: ['**The three decisions of the CFO**'],
          table: {
            columns: ['Decision', 'Question', 'Topic in the module'],
            rows: [
              ['**Investment**', 'What long-term investments should the firm make?', 'Capital budgeting (Lectures 8–10)'],
              ['**Financing**', 'How much should be financed by debt or by equity?', 'Cost of capital and capital structure (Lectures 13–16)'],
              ['**Payout**', 'How should the firm return value to providers of capital?', 'Dividends and buybacks (Lectures 18–20)'],
            ],
          },
        },
        {
          heading: 'What should the goal of a company be? The weak answers, and why they fail',
          list: [
            '**Maximise profit?** Short-run or long-run profit? Accounting profit or cash flow?',
            '**Minimise costs?** You can cut costs today by not buying equipment or delaying maintenance, which hurts the firm later.',
            '**Maximise market share?** Many dot-com firms did this, used their shares to fund advertising, and still made no profit.',
            '**Maximise the current share price?** Better: the price should reflect expectations about the whole future, so there is no short-run versus long-run problem in theory.',
          ],
        },
        {
          heading: 'The module\'s answer: create value (but what value, and to whom?)',
          list: [
            '**Financial value (FV):** profit and cash flow for providers of capital.',
            '**Social value (SV):** effects on people, such as employees, customers, suppliers and communities.',
            '**Environmental value (EV):** effects on nature and the climate.',
            'Many economic models treat social and environmental effects as **externalities**: they affect other parties but are not reflected in market prices. Neo-classical models use market prices to make decisions and so ignore these effects.',
            'Governments can **internalise** them with regulation or taxes, and society can pressure firms to do so. (S&S Chapter 1, Section 1.4. The slides also show Kate Raworth\'s **Doughnut Economics**.)',
          ],
        },
        {
          heading: 'Four models of the corporation',
          table: {
            columns: ['Model', 'Who and when', 'Goal'],
            rows: [
              ['**Shareholder model**', 'Milton Friedman, 1970s', 'Maximise FV, i.e. owners\' wealth'],
              ['**Refined shareholder model**', '—', 'Maximise FV, counting SV and EV only to the extent that they affect FV'],
              ['**Stakeholder model**', 'Edward Freeman, 1984', 'Consider current stakeholders: financial (equity and debt) and social (employees, customers, suppliers)'],
              ['**Integrated model**', 'S&S', 'Balance profit (FV) with impact (SV and EV) for the long term, for current and future stakeholders'],
            ],
          },
          paras: ['The **integrated model** is the module\'s preferred view: responsible companies serve the interests of current and future stakeholders (**long-term value creation**).'],
        },
        {
          heading: 'Context: The Economist, 22 August 2019, "What companies are for"',
          list: [
            'In the 1950s–60s the US and Europe tried **managerial capitalism** (big firms working with government and unions).',
            'After the stagnation of the 1970s, **shareholder value** took over, as part of the rise of neoliberalism.',
            'It is now criticised for short-termism, under-investment, exploiting staff, depressing wages and not paying for externalities such as pollution.',
          ],
        },
        {
          heading: 'Forms of business organisation',
          table: {
            columns: ['', 'Sole proprietorship or partnership', 'Corporation'],
            rows: [
              ['**Advantages**', 'No separation of ownership and management; profits taxed once (income tax); less regulation', 'Limited liability; unlimited life; separation of ownership and management; ownership easier to transfer; easier to raise capital'],
              ['**Disadvantages**', 'Unlimited liability; limited life; no separation of ownership and management; ownership hard to transfer; capital hard to raise', 'Separation of ownership and management (this creates agency problems); double taxation (corporate tax, then personal tax on dividends); heavy legal and regulatory requirements'],
            ],
          },
          list: [
            'Note that "separation of ownership and management" appears on **both sides** for a corporation: it lets professional managers run the firm, but it creates the agency problem.',
            'Corporations can be **public** (shares listed on an exchange) or **private** (owned by families, foundations or private equity, shares not listed).',
            { label: 'Other forms', items: ['**Co-operatives:** co-operative banks, John Lewis Partnership.', '**B Corporations:** Bread 41, Patagonia.', '**Social enterprises:** community centres, meals on wheels, TOMS.', '**Governmental organisations:** fully state-owned (HSE) or semi-state (CIE, RTÉ).'] },
          ],
        },
        {
          heading: 'Agency problems (the recap asks four things): i) What is an agency problem?',
          list: [
            'Also called the **principal–agent problem**.',
            'Managers are **agents** for the stakeholders (the **principals**: shareholders, and in the wider view other stakeholders). Managers may act in their own interest instead of maximising long-term value.',
            { label: 'Examples from the slides', items: [
              '**Empire building:** making the company big rather than profitable, partly for ego and prestige.',
              '**Targeting short-term earnings** to boost bonus payments.',
              '**Spending on perks:** from charging dinners to the company, to Carlos Ghosn (Nissan) spending company funds on a party at the Palace of Versailles and personal trips.',
              '**A rogue individual:** John Rusnak (AIB\'s US arm) kept doubling down on losing trades.',
            ] },
            'It is made worse by **asymmetric information**: insiders (managers) know more than outsiders (shareholders, lenders).',
            '**Corporate governance** is the control and direction of the company. Its two related problems are asymmetric information and agency problems. Ownership differs around the world, so the challenges differ, but governance failures happen everywhere.',
          ],
        },
        {
          heading: 'ii) How are agency problems addressed?',
          list: [
            { label: '1. Corporate governance codes', items: ['Rules and practices to protect investors (some are being updated to cover other stakeholders, e.g. in the Netherlands and the UK).', 'Legal requirements (protection from insider trading, fiduciary duty).', 'A **board of directors** that approves payouts, securities issues and pay packages.', 'Boards elected by shareholders, and **independent**.'] },
            '**2. Internal controls** and decision-making processes.',
            '**3. Compensation plans:** e.g. share options, which tie pay to the long-term share price.',
            '**4. Activist shareholders:** e.g. Engine No. 1 and ExxonMobil; Carl Icahn and Apple (Apple eventually returned more cash to shareholders).',
            '**5. Information:** financial disclosure, and monitoring by equity analysts.',
            '**6. Threat of takeover:** if the share price falls far enough, another firm may buy the company and replace management.',
            { label: 'Three tests of an independent board', items: ['Are a **majority** of the directors outside directors?', 'Is the **chair** independent of the company (and not the CEO)?', 'Are the **compensation and audit committees** made up entirely of outsiders?'] },
            'Disney once failed all three tests. Volkswagen\'s board was deeply dysfunctional.',
          ],
        },
        {
          heading: 'iii) Why might these measures not work?',
          list: [
            '**Governance failures happen anyway:** Nestlé, Enron, Volkswagen and Wirecard are "a mere sample"; scandals happen in every country despite governance codes.',
            '**Boards are often not truly independent** (Disney, VW).',
            '**Asymmetric information remains:** managers still know more, and accounts are based on estimates and judgments that can be manipulated (Tesco\'s accounting scandal booked future sales early to lift the short-term share price).',
            '**Pay can backfire:** bonuses tied to short-term earnings encourage short-termism, the very problem pay was meant to fix.',
            '**Takeover threats** only bite when the share price is already badly depressed.',
          ],
        },
        {
          heading: 'iv) How agency problems affect decisions across the module',
          table: {
            columns: ['Area', 'How the agency problem shows up'],
            rows: [
              ['**Capital budgeting** (Lectures 8–9)', 'Managers may favour payback because "quicker profits = quicker promotion"; empire building means accepting negative-NPV projects to grow the firm'],
              ['**Capital structure** (Lecture 16)', '**Pecking order:** asymmetric information means managers issue equity when it is overpriced, so investors read an equity issue as bad news. **Financial slack:** too much cash can lead to lazy management, perks and empire building; making managers raise new money imposes transparency and accountability'],
              ['**Payout policy** (Lectures 19–20)', '**Owner control:** high payouts stop managers wasting cash, because they must ask investors for new money, and their plans are scrutinised. Dividends also convey information'],
              ['**Executive pay** (Lecture 19)', 'In 2020 European companies were keener to cut dividends than executive pay, which investors such as Schroders and M&G criticised'],
            ],
          },
          paras: ['**Exam tip:** a full agency answer **defines** the problem, gives a **real example**, explains **at least three remedies**, says **why each may fail**, and **links to a decision** (investment, financing or payout).'],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l2',
      title: 'L2 Time value of money',
      blocks: [
        {
          heading: 'Lecture 2: Time value of money (plus accounting vs finance)',
          paras: ['**Accounting vs finance**'],
          table: {
            columns: ['Measure', 'How it\'s calculated', 'Notes'],
            rows: [
              ['**Book value of equity**', 'Total assets − total liabilities (from the balance sheet)', 'Leaves out unrecorded intangibles (brand, R&D knowledge) and future earnings; assets are at cost minus depreciation'],
              ['**Market value** (market capitalisation)', 'Share price × number of shares', 'The stock market\'s valuation'],
              ['**Market-to-book** (M/B or P/B)', 'Market value ÷ book value', 'How the market values the firm relative to its accounts'],
              ['**Price–earnings** (P/E)', 'Price per share ÷ earnings per share', 'Alternative: EV/EBITDA'],
            ],
          },
        },
        {
          heading: 'Why EV/EBITDA instead of P/E?',
          list: [
            '**EV (enterprise value)** counts debt as well as equity, so it compares firms with different debt–equity mixes fairly.',
            '**EBITDA** (earnings before interest, tax, depreciation and amortisation) removes differences in interest costs, depreciation schedules and tax treatment, which helps comparisons across industries and countries.',
            '**Three drawbacks of accounting data:** accounts are (a) based on the **past**, (b) don\'t identify or measure **how the firm creates value**, and (c) rely on **guesses, estimates and judgments** that can be manipulated (e.g. Tesco). The same can be said of market values.',
            'The slides also ask whether market value always reflects future profitability, using **Tesla**: it ranks low in car sales among the top ten carmakers, but its valuation was greater than the next 37 combined.',
          ],
        },
        {
          heading: 'Time value of money: the core idea',
          paras: ['Would you rather have €100 now or €105 in a year? It depends on the interest rate. At 4%, €100 grows to €104, so take the €105. At 6%, it grows to €106, so take the €100 now.'],
          list: [
            '**Present value (PV):** what a future amount is worth today.',
            '**Future value (FV):** what an amount today will grow to.',
            '**Interest rate:** the "exchange rate" between money now and money later; the time value of money, or the **opportunity cost of money**.',
            '**Compounding** finds a future value. **Discounting** finds a present value (the PV of future cash flows).',
          ],
        },
        { formula: t`FV = PV(1+r)^t \qquad\qquad PV = \frac{FV}{(1+r)^t}`, paras: [t`where $r$ is the interest rate per period (as a decimal) and $t$ is the number of periods.`] },
        {
          heading: 'Slide examples',
          table: {
            columns: ['Question', 'Working', 'Answer'],
            rows: [
              ['€10,000 at 5% for 1 year, then 2 years', '10,000 × 1.05; 10,000 × 1.05²', '€10,500; €11,025'],
              ['Need €10,000 in 1 year, earn 7%', '10,000 ÷ 1.07', '€9,345.79'],
              ['Need €50,000 in 17 years, earn 4%', '50,000 ÷ 1.04¹⁷', '€25,669'],
              ['Anna needs €10,000 in 5 years at 5%', '10,000 ÷ 1.05⁵', '€7,835'],
              ['John invests €10,000 for 5 years at 7%', '10,000 × 1.07⁵', '€14,025'],
              ['PV of €500 in 5 and 10 years at 10%', '500 ÷ 1.1⁵; 500 ÷ 1.1¹⁰', '€310; €193'],
              ['PV of €500 in 5 years at 10% and 15%', '500 ÷ 1.1⁵; 500 ÷ 1.15⁵', '€310; €249'],
              ['€200 now or €300 in 5 years: what rate makes you indifferent?', '(300 ÷ 200)^(1/5) − 1', '8.44%'],
            ],
          },
        },
        {
          heading: 'Two relationships to remember',
          list: [
            '**1.** For a given interest rate, the **longer** the time period, the **lower** the PV.',
            '**2.** For a given time period, the **higher** the interest rate, the **lower** the PV.',
            'The gap between PV and FV depends on exactly two things: **time** and the **interest rate**.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l3',
      title: 'L3 Annuities & rates',
      blocks: [
        {
          heading: 'Lecture 3: Annuities, perpetuities, compounding, real vs nominal rates',
          paras: ['**PV of multiple cash flows:** the PV of a stream of cash flows is the sum of the PV of each cash flow.'],
          formula: t`PV = \frac{C_1}{(1+r)^1} + \frac{C_2}{(1+r)^2} + \dots + \frac{C_t}{(1+r)^t}`,
          list: [
            '**Rule: never add cash flows that occur at different times.** First move them all to the same date (today, using PVs, or a future date, using FVs), then add.',
            t`**Car dealer:** pay \$15,500 cash now, or \$8,000 now plus \$4,000 at the end of each of the next two years, with a discount rate of 8%. PV of the instalments = 8,000 + 4,000/1.08 + 4,000/1.08² = **\$15,133**. That is less than \$15,500, so **choose the instalments**.`,
            '**Lottery:** €20,000 now, or €10,000 in 2 years plus €12,000 in 4 years, with deposit rates of 4%. PV of the offer = 10,000/1.04² + 12,000/1.04⁴ = **€19,503** < €20,000, so don\'t take their offer: **take the €20,000 now**.',
          ],
        },
        {
          heading: 'Annuities and perpetuities',
          table: {
            columns: ['Term', 'Meaning'],
            rows: [
              ['**Annuity**', 'A finite series of equal payments at regular intervals'],
              ['**Ordinary annuity**', 'First payment at the **end** of the period'],
              ['**Annuity due**', 'First payment at the **beginning** of the period'],
              ['**Perpetuity**', 'An infinite series of equal payments'],
              ['**Growing perpetuity**', t`Infinite payments growing at a constant rate $g$`],
            ],
          },
          paras: ['The slide says you do not need to memorise the annuity formulas (they can be done in Excel), but knowing them makes exam calculations fast:'],
        },
        { formula: t`PV_{\text{annuity}} = C \times \frac{1 - (1+r)^{-t}}{r} \qquad FV_{\text{annuity}} = C \times \frac{(1+r)^t - 1}{r}` },
        {
          formula: t`PV_{\text{annuity due}} = PV_{\text{annuity}} \times (1+r) \qquad PV_{\text{perpetuity}} = \frac{C}{r} \qquad PV_{\text{growing perpetuity}} = \frac{C_1}{r-g}`,
          paras: ['The **growing perpetuity** formula is used many times later (it is the **Gordon growth model** for shares in Lectures 6–7 and 13). The **ordinary annuity** is used to value bonds (Lecture 4).'],
          list: [
            '**Retirement (annuity PV):** €50,000 a year for 25 years at 4%. PV = 50,000 × [1 − 1.04⁻²⁵] ÷ 0.04 = **€781,104** needed in the pension fund at 65.',
            '**Saving (annuity FV):** €7,000 a year for 40 years at 5%. FV = 7,000 × [1.05⁴⁰ − 1] ÷ 0.05 = **€845,598**.',
            t`**Perpetuity:** IBM pays \$5 a share every year forever, you own 10 shares, and rates are 3%. PV = 10 × 5 ÷ 0.03 = **\$1,666.67**.`,
          ],
        },
        {
          heading: 'Compounding more than once a year',
          paras: ['Savers want interest compounded as often as possible; borrowers don\'t.'],
          formula: t`FV = PV\left(1 + \frac{r}{m}\right)^{mt} \qquad \text{continuous: } FV = PV \times e^{rt} \qquad EAR = \left(1 + \frac{r}{m}\right)^m - 1`,
        },
        {
          paras: [t`where $r$ is the annual rate, $m$ the number of times a year interest is compounded, and $t$ the time in years. **Example:** €1,000 at 6% for one year.`],
          table: {
            columns: ['Compounding', 'Value after 1 year'],
            rows: [['Annually', '€1,060.00'], ['Semi-annually', '€1,060.90'], ['Quarterly', '€1,061.36'], ['Monthly', '€1,061.68'], ['Daily', '€1,061.83'], ['Continuously', '€1,061.84']],
          },
        },
        {
          heading: 'Real and nominal interest rates',
          list: [
            'The **nominal** rate is the rate at which money grows: at 6%, €100 becomes €106.',
            'But if inflation is also 6%, your €106 buys no more than €100 did. Your **real** return is 0%.',
          ],
          formula: t`\text{Fisher equation: } (1 + R) = (1 + r)(1 + h) \qquad \text{approximately } R \approx r + h`,
        },
        { paras: [t`$R$ = nominal rate, $r$ = real rate, $h$ = expected inflation.`] },
        {
          heading: 'Why high inflation and deflation matter',
          paras: ['**Inflation is good for borrowers and bad for savers. Deflation is bad for borrowers and good for savers.** Understand why:'],
          list: [
            '**Inflation** shrinks the real value of money. A borrower repays a fixed nominal debt with money worth less; a saver\'s money buys less.',
            '**Deflation** raises the real value of money. A borrower\'s fixed debt becomes heavier in real terms; a saver\'s money buys more.',
            { label: 'The slide\'s two people', items: ['**Jane, 30, with a mortgage:** helped by inflation (her debt shrinks in real terms, and her wages usually rise with prices); hurt by deflation.', '**John, 70, living on pension savings:** hurt by inflation (his savings and fixed income buy less); helped by deflation.'] },
            { label: 'For financial stability and society (the recap\'s wider question)', items: [
              '**High inflation** erodes savings and fixed incomes and creates uncertainty, which makes it harder to plan, invest and set prices. It also hurts **bondholders**, because fixed coupons lose real value and rising rates push bond prices down ("Higher inflation is coming and it will hit bondholders", FT, January 2021).',
              '**Deflation** raises the real burden of debt, which can lead to defaults and stress for banks. People also delay spending while they expect prices to fall, which weakens the economy ("The dangers of deflation", 2014).',
              'Headlines on the slide show the swings: Irish inflation of 0.3% with a deflation threat (2014), Argentina at 53.8% (2019), rich-economy inflation at a 25-year high (January 2022), and expectations falling again (2024).',
            ] },
            '**Learning outcomes:** calculate the FV and PV of an annuity, an annuity due and a perpetuity; compound more often than annually; distinguish real and nominal rates.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l4',
      title: 'L4 Debt vs equity & bonds',
      blocks: [
        {
          heading: 'Lecture 4: Debt vs equity, and features of bonds',
          paras: ['A firm finances itself with **debt** or **equity** (new shares from outside investors, or retained earnings). On the balance sheet, **Assets = Liabilities + Equity**.', '**Pros and cons for the firm (the issuer)**'],
          table: {
            columns: ['', 'Pros', 'Cons'],
            rows: [
              ['**Equity**', 'No repayment; more equity makes bankruptcy less likely', 'Gives up ownership; new shareholders get voting rights; no tax advantage'],
              ['**Debt**', 'No change in ownership; lenders have no voting rights; **tax advantage** (interest is tax-deductible)', 'Must be repaid; too much debt is dangerous'],
            ],
          },
        },
        {
          paras: ['**Pros and cons for the investor**'],
          table: {
            columns: ['', 'Pros', 'Cons'],
            rows: [
              ['**Equity**', 'Higher expected return; voting rights; usually very liquid', 'No fixed return; risky, because shareholders take the first losses'],
              ['**Debt**', 'Fixed return; safer, because debt is repaid before equity', 'Lower return; no voting rights; can be less liquid'],
            ],
          },
          list: ['Issuer and investor are **two sides of the same deal**: the investor chooses debt or equity to buy, and the issuer chooses to borrow or issue shares.'],
        },
        {
          heading: 'Features of bonds',
          paras: ['A firm can borrow from a bank or issue bonds. A **coupon bond** has:'],
          list: [
            '**Par (face) value:** usually 100 or 1,000. Think of 100 as 100%; prices are quoted relative to par.',
            '**Maturity date:** when par is repaid.',
            '**Coupon payments:** the interest paid each period. (They are called coupons because paper bonds once had physical coupons that were cut off and presented for payment.)',
            'Bonds are called **fixed income** because their cash flows are set at the start, either as fixed amounts or by a stated reference rate.',
            '**Who issues bonds?** Governments (funded by taxes), and companies and banks (funded by debt and equity).',
            '**Who buys bonds?** Large institutional investors (pension funds, insurance companies, banks), corporations, and large private investors, often through intermediaries.',
          ],
        },
        {
          table: {
            columns: ['Market', 'Meaning'],
            rows: [
              ['**Primary**', 'The investor buys directly from the issuer when the bond is first issued'],
              ['**Secondary**', 'The investor buys from the market during the bond\'s life. "Bond prices" and "bond yields" always refer to the secondary market'],
            ],
          },
          paras: ['In the secondary market a bond can trade at a **premium** (above par), **at par**, or at a **discount** (below par).'],
        },
        {
          heading: 'Types of bonds',
          table: {
            columns: ['Type', 'Meaning'],
            rows: [
              ['**Unsecured** (debentures)', 'Backed only by the issuer\'s general creditworthiness'],
              ['**Secured**', 'Backed by specific assets (collateral)'],
              ['**Green, social and sustainability bonds**', 'Newer classes; the money funds environmental or social projects'],
              ['**Fixed-rate**', 'The coupon is set at issue and never changes (e.g. 5% a year for 10 years)'],
              ['**Floating-rate**', 'Coupon = a benchmark rate (prime rate, LIBOR, Treasury rate) + a spread'],
              ['**Inflation-linked**', 'The coupon is tied to inflation: UK inflation-linked gilts, US TIPS'],
            ],
          },
        },
        {
          heading: 'Pricing a bond',
          paras: ['A bond is a package of two investments: an **annuity** (the coupons) plus a **final repayment** (par).'],
          formula: t`P = C \times \frac{1 - (1+r)^{-t}}{r} + \frac{\text{Par}}{(1+r)^t}`,
          list: [
            '**Example:** par €100, 4 years, 8% coupon, 6% interest rate.',
            'Coupons: 8 × [1 − 1.06⁻⁴] ÷ 0.06 = **27.72**',
            'Par: 100 ÷ 1.06⁴ = **79.21**',
            'Price = **€106.93**, a **premium**, because the 8% coupon is above the 6% market rate.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l5',
      title: 'L5 Bond prices & yields',
      blocks: [
        {
          heading: 'Lecture 5: What determines a bond\'s coupon?',
          paras: ['The coupon is set at issue by **three factors**:'],
          list: [
            '**1. Prevailing "risk-free" interest rates**, which usually include expected inflation or deflation.',
            '**2. Credit risk** (default risk) of the borrower.',
            '**3. Time to maturity.**',
            { label: 'Slide comparisons to practise', items: [
              'A 10-year **Irish** government bond issued in **1996 vs one issued today**: different risk-free rates and inflation expectations, and a different view of Irish credit risk.',
              'A new 10-year **German** bond vs a new 10-year **Italian** bond: the Italian coupon is higher because Italy has more credit risk.',
              'A new **2-year US** bond vs a **10-year US** bond: different maturities (longer bonds usually pay more).',
            ] },
          ],
        },
        {
          heading: 'Credit ratings',
          table: {
            columns: ['Moody\'s', 'S&P and Fitch', 'Description'],
            rows: [
              ['Aaa', 'AAA', 'Prime'],
              ['Aa1–Aa3', 'AA+ to AA−', 'High grade'],
              ['A1–A3', 'A+ to A−', 'Upper medium grade'],
              ['Baa1–Baa3', 'BBB+ to BBB−', 'Lower medium grade'],
              ['Ba1–Ba3', 'BB+ to BB−', 'Non-investment grade, speculative'],
              ['B1–B3', 'B+ to B−', 'Highly speculative'],
              ['Caa1–C', 'CCC+ to D', 'Substantial risk, up to in default'],
            ],
          },
          paras: ['**Investment grade** = BBB and above. **"Junk"** = below BBB.'],
        },
        {
          heading: 'Why do bond prices change?',
          list: [
            t`The coupon is fixed for the life of the bond, but the price in the secondary market fluctuates. In the price formula, the coupon, par and maturity are fixed, so what changes is $r$, **the yield the market demands**.`,
            { label: 'Yield to maturity (YTM)', items: ['The return if you buy the bond now and hold it to maturity.', 'The rate that makes the PV of the bond\'s payments equal to its price.', 'Price and yield move in **opposite directions** (inverse relationship).'] },
            'The yield, and so the price, is driven by the **same three factors as the coupon**: risk-free rates (and inflation expectations), credit risk, and time to maturity.',
            'Bond prices move over time but **return to par by maturity** (if there is no default).',
            '**Credit spread:** for two bonds of similar maturity in the same currency, the difference in their yields.',
          ],
        },
        {
          heading: 'Why calculate yields?',
          paras: ['Prices are set by supply and demand, and we observe prices. We calculate yields because:'],
          list: [
            'The **coupon** reflects the issuer\'s **historic** borrowing cost (when the bond was issued).',
            'The **yield** reflects the issuer\'s **current** borrowing cost (what they would pay on a new bond today).',
            '**Excel example:** settlement 30 September 2026, maturity 30 September 2036, coupon 5.30%, price 110, redemption 100, two coupons a year gives **YTM = 4.07%** (=YIELD(...)). The yield is below the coupon because the price is above par.',
            '**Why is a German bond\'s price higher even though it pays a lower coupon?** Because its yield is lower still (Germany is seen as lower risk), so investors pay more for its cash flows.',
          ],
        },
        {
          heading: 'Coupon, price and yield: the summary',
          list: [
            'If you pay more or less than par, the coupon alone does not give your return; **the yield does**.',
            'The bond trades above or below 100 when **one of the three factors has changed since issue**. For example, if credit risk has worsened, the coupon set two years ago is now too low.',
          ],
          table: {
            columns: ['Situation', 'Price'],
            rows: [['Coupon = yield', 'At par (100)'], ['Coupon < yield (coupon "too low")', 'Below par (**discount**)'], ['Coupon > yield (coupon "too high")', 'Above par (**premium**)']],
          },
        },
        { paras: ['**Recap questions:** What determines the coupon of a bond? What affects its yield? Why do bonds trade above or below par?'] },
      ],
    },
    /* ================================================================== */
    {
      id: 'l6',
      title: 'L6 Equity & the DDM',
      blocks: [
        {
          heading: 'Lecture 6: Raising equity',
          list: [
            '**Private equity:** yourself, friends, venture capital funds, private equity funds.',
            '**Going public:** issuing shares to be traded on a stock exchange.',
          ],
          table: {
            columns: ['Investor', 'Who they are'],
            rows: [
              ['**Angel investors**', 'Wealthy individuals who finance firms at their earliest stage'],
              ['**Corporate venturers**', 'Corporations that help finance young, promising firms (e.g. Intel, Johnson & Johnson)'],
              ['**Private equity**', 'Funds that finance firms not traded on a public exchange. Venture capital is a subset of private equity'],
            ],
          },
        },
        {
          heading: 'How shares are traded',
          list: [
            '**Primary market:** IPOs (initial public offerings) and SEOs (seasoned equity offerings).',
            '**Secondary markets:** NYSE, Euronext, NASDAQ, LSE, TSE.',
            t`**Facebook (May 2012):** the expected range was \$28–\$35; the underwriter set \$38, a P/E of 85. A week later it closed at \$26.81 (it was \$238 by February 2022).`,
            t`**LinkedIn (May 2011):** IPO price \$45; on day two it opened at \$83 and closed at \$94.25 (+109%). Microsoft bought it at \$196 in 2016.`,
          ],
        },
        {
          heading: 'Features and types of equity',
          table: {
            columns: ['Common stock', 'Preferred stock (preference shares)'],
            rows: [
              ['Voting rights (e.g. electing the board)', 'Generally no voting rights'],
              ['Dividends not contractual', 'Stated dividend must be paid before common dividends'],
              ['Residual claim (paid last)', 'But preferred dividends can be deferred indefinitely'],
              ['—', 'More senior than common stock'],
            ],
          },
          list: [
            'A dividend is **not a liability until the board declares it**, so a firm cannot go bankrupt for not declaring dividends.',
            'Dividends are **not a business expense**, so they are **not tax-deductible** (unlike interest).',
          ],
        },
        {
          heading: 'Three types of equity value',
          list: [
            '**1. Book value:** from the balance sheet.',
            '**2. Market value:** price × shares.',
            '**3. Liquidation value:** what is left if the firm is wound up (relevant for costs of financial distress, Lecture 16).',
            'The **gap between market value and book value** comes from future earnings expectations, intangible assets, and the value of future investments.',
          ],
        },
        {
          heading: 'Valuation by comparables (relative or multiples valuation)',
          list: [
            'Value a firm from the market value of a comparable firm, e.g. compare its **P/E** with the industry average.',
            '**EV/EBITDA** is used more often, because it corrects for the effect of leverage.',
            '**P/B** (market-to-book) can also be used, but market values are very volatile.',
            '**Drawbacks:** it can be hard to find a truly comparable company or industry, and both may be overvalued.',
            '**P/E asks:** what is priced in, and what does the market expect of this firm? **M/B asks:** is this a growth stock (high M/B) or an income stock (low M/B)?',
          ],
        },
        {
          heading: 'Valuing shares from dividends',
          paras: ['A shareholder earns a return in two ways: **dividends**, and **selling the shares**. As with bonds, the share price is the PV of the expected future cash flows. **The dividend discount model (DDM):** today\'s share price equals the PV of all expected future dividends.'],
          formula: t`P_0 = \frac{DIV_1}{1+r} + \frac{DIV_2}{(1+r)^2} + \dots + \frac{DIV_H + P_H}{(1+r)^H} \qquad \text{indefinitely: } P_0 = \sum_{t=1}^{\infty}\frac{DIV_t}{(1+r)^t}`,
        },
        { paras: ['**Recap:** the features and types of equity, and how to value equity from expected future cash flows.'] },
      ],
    },
    /* ================================================================== */
    {
      id: 'l7',
      title: 'L7 DDM cases & cost of equity',
      blocks: [
        {
          heading: 'Lecture 7: The three cases of the DDM',
          paras: ['We don\'t know future dividends, so we assume one of three patterns.', '**Case 1: Zero growth.** Dividends stay the same forever, so the share is a perpetuity.'],
          formula: t`P_0 = \frac{DIV_1}{r}`,
          list: ['**Example:** dividends of €5 a share, discount rate 10%, no growth: P₀ = 5 ÷ 0.10 = **€50**.'],
        },
        {
          paras: ['**Case 2: Constant growth (Gordon growth model).** Dividends grow at a constant rate g forever, so the share is a growing perpetuity.'],
          formula: t`P_0 = \frac{DIV_1}{r - g} \qquad DIV_1 = DIV_0 (1 + g)`,
          list: [t`**The biggest mistake is using the wrong dividend.** The formula needs $DIV_1$, **next year's** dividend, not the one just paid. If the question says "just paid", multiply by $(1 + g)$ first.`],
          table: {
            columns: ['Example', 'Working', 'Price'],
            rows: [
              ['€4 dividend in 1 year, growth 5%, r = 10%', '4 ÷ (0.10 − 0.05)', '**€80**'],
              ['Company X **just paid** €0.50, growth 2%, r = 15%', '0.50 × 1.02 ÷ (0.15 − 0.02)', '**€3.92**'],
              ['Company Y pays €2 in 1 year, growth 5%, r = 20%', '2 ÷ (0.20 − 0.05)', '**€13.33**'],
            ],
          },
        },
        {
          paras: [t`**Case 3: Non-constant growth.** Dividends grow at a special rate for a while, then settle into constant growth after a horizon $H$.`],
          formula: t`P_0 = \underbrace{\frac{DIV_1}{1+r} + \dots + \frac{DIV_H}{(1+r)^H}}_{\text{PV of dividends to the horizon}} + \underbrace{\frac{P_H}{(1+r)^H}}_{\text{PV of the terminal value}} \qquad P_H = \frac{DIV_{H+1}}{r - g}`,
          list: [
            '**Method 1.** Work out each dividend up to the horizon.',
            t`**Method 2.** Find the price at the horizon, $P_H$, with the constant-growth formula, using the **next** dividend, $DIV_{H+1}$. $P_H$ is the value at year $H$ of all dividends from $H + 1$ on (the **terminal value**).`,
            '**Method 3.** Discount everything back to today and add.',
          ],
        },
        {
          heading: 'Worked examples',
          list: [
            { label: 'Example 1: €2 next year, growing 8% for the next three years, then 6%; r = 10%', items: ['DIV₁ = 2.00, DIV₂ = 2.16, DIV₃ = 2.33, DIV₄ = 2.52', 'P₄ = DIV₅ ÷ (0.10 − 0.06) = 2.52 × 1.06 ÷ 0.04 = 66.77', 'P₀ = 2 ÷ 1.1 + 2.16 ÷ 1.1² + 2.33 ÷ 1.1³ + (2.52 + 66.77) ÷ 1.1⁴ = **€52.69**'] },
            { label: 'Example 2: last dividend €1; growth 20% in year 1, 15% in year 2, then 5% forever; r = 20%', items: ['1. DIV₁ = €1.20 and DIV₂ = €1.38.', '2. DIV₃ = €1.45, so P₂ = 1.45 ÷ (0.20 − 0.05) = €9.67.', '3. P₀ = 1.20 ÷ 1.2 + 1.38 ÷ 1.2² + 9.67 ÷ 1.2² = **€8.65**.'] },
          ],
        },
        {
          heading: 'Is a share over- or undervalued?',
          paras: [t`The DDM value $P_0$ is the **intrinsic value**; $M_0$ is the current **market price**.`],
          table: {
            columns: ['Comparison', 'Meaning', 'Action'],
            rows: [['P₀ > M₀', 'Undervalued', 'Buy'], ['P₀ < M₀', 'Overvalued', 'Avoid, sell, or possibly sell short'], ['P₀ = M₀', 'Correctly valued', 'Equilibrium']],
          },
        },
        {
          heading: 'Why companies watch their own share price',
          list: [
            '**Raising money:** a higher price means issuing fewer new shares for the same money, and less dilution of existing owners.',
            '**Takeovers:** a low share price can make the firm a takeover target.',
            '**Health signal:** higher profits push the price up; excessive debt pushes it down.',
            '**Knock-on effects:** a falling price makes it harder to get credit, attract investors and build partnerships.',
            '**Morale:** employees often hold options or shares, so a falling price hurts morale.',
          ],
        },
        {
          heading: 'What if a firm pays no dividends?',
          paras: ['The DDM still works, because every firm is expected to pay dividends at some stage. Amazon pays none; eBay started in 2019; Apple reintroduced dividends in 2012. Facebook said in 2014 that it preferred to invest its cash to grow the business; it paid its first dividend in March 2024.'],
        },
        {
          heading: 'The cost of equity from the DDM',
          paras: ['The return on a share has two parts: **income** (dividend yield) plus **price appreciation** (capital gains yield).'],
          formula: t`R = \frac{DIV_1 + P_1 - P_0}{P_0} \qquad \text{rearranging the DGM: } r_E = \frac{DIV_1}{P_0} + g`,
          list: [
            t`$DIV_1 \div P_0$ is the **dividend yield**; $g$ is the **capital gains yield** (the expected growth in the share price).`,
            '**Example:** €2 expected dividend, 8% growth, price €60: r = 2 ÷ 60 + 0.08 = **11.33%**.',
            '**Recap:** the three versions of the DDM (no growth, constant growth, non-constant growth), and estimating the required return on equity.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l8',
      title: 'L8 NPV & IRR',
      blocks: [
        {
          heading: 'Lecture 8: What capital budgeting is',
          list: [
            '**Capital budgeting** (investment appraisal) is how a firm decides whether long-term investments are worth funding: new or replacement machinery, new plants, new products, R&D, or buying another firm.',
            'Invest in projects that return more than the minimum acceptable **hurdle rate**. The hurdle rate should be **higher for riskier projects** and should reflect the **financing mix** (equity or debt).',
            'Measure returns by **cash flows and their timing**, including positive and negative side effects.',
            '**Objective:** maximise the long-term value of the firm.',
          ],
        },
        {
          heading: 'Social and environmental value (S&S Chapter 5)',
          list: [
            { label: 'SV and EV may not show up in firm value', items: ['**Environmental:** costs (pollution) and benefits (innovation, restoration).', '**Social:** costs (child labour, human rights abuses) and benefits (training, inclusion).'] },
            { label: 'How externalities become internalised ("material")', items: ['Policy: carbon taxes, human rights regulation.', 'Financial effects: direct and indirect.', 'Supply chain resilience.', 'Reputation with customers and society.', 'Attracting and keeping employees.', 'Climate and nature risks.'] },
            'These risks grow as government policy changes, financial effects increase, supply chains become vulnerable, media and NGO pressure rises, employee attitudes change, and climate and nature impacts grow.',
          ],
        },
        {
          heading: 'The four capital budgeting methods',
          list: ['**1. Net present value (NPV)**', '**2. Internal rate of return (IRR)**', '**3. Payback and discounted payback** (Lecture 9)', '**4. Profitability index (PI)** (Lecture 9)'],
        },
        {
          heading: '1. Net present value',
          paras: ['NPV = PV of the cash flows − the initial investment. The discount rate is the **opportunity cost of capital** (also called the expected return, discount rate or required return).'],
          formula: t`NPV = C_0 + \frac{C_1}{1+r} + \frac{C_2}{(1+r)^2} + \dots + \frac{C_t}{(1+r)^t} \qquad (C_0 < 0)`,
          list: [
            '**Decision rule:** NPV > 0 → invest. NPV < 0 → don\'t invest. NPV = 0 → indifferent.',
            '**Mutually exclusive projects:** choose the one with the highest positive NPV.',
            'Managers increase firm value by **accepting all positive-NPV projects** (assuming all relevant cash flows are included and the right discount rate is used).',
            { label: 'Examples (r = 10%)', items: [
              t`Invest \$1,000; receive \$600 at the end of each of two years: NPV = −1,000 + 600/1.1 + 600/1.1² = **+\$41.32**, so invest.`,
              t`Invest \$1,000; receive \$1,200 in two years: NPV = −1,000 + 1,200/1.1² = **−\$8.26**, so don't invest.`,
              t`Project 1 (−\$1,000, \$700, \$500) has NPV \$49.59; Project 2 (−\$1,000, \$500, \$700) has NPV \$33.06. **Choose Project 1:** the same total cash, but more of it arrives earlier.`,
            ] },
          ],
        },
        {
          heading: 'Example where the choice depends on the discount rate',
          table: {
            columns: ['Time', 'Investment A (€)', 'Investment B (€)'],
            rows: [['0', '−240,000', '−240,000'], ['1', '200,000', '20,000'], ['2', '100,000', '120,000'], ['3', '20,000', '220,000'], ['**NPV at 8%**', '46,796', '**56,042**'], ['**NPV at 16%**', '**19,543**', '7,366']],
          },
          paras: ['At 8%, **B** is better; at 16%, **A** is better. Why? B\'s cash comes late, so it is hit harder by a high discount rate. A\'s cash comes early, so it holds its value. (The two NPVs are equal at about 11%.)'],
        },
        {
          heading: 'Advantages of NPV',
          list: [
            'It recognises the **time value of money**.',
            'It discounts **cash flows, not profits**.',
            'It accounts for **investment size**: it measures absolute wealth created.',
            'Using NPV **maximises firm value**.',
            '**Additivity:** NPVs are all in today\'s money, so the NPVs of different projects can be added.',
            'It handles **non-conventional cash flows**. (Conventional cash flows change sign once, e.g. − then +; non-conventional ones change sign more than once.)',
          ],
        },
        {
          heading: '2. Internal rate of return',
          list: ['The **IRR** (also the DCF rate of return or the project\'s "yield") is the discount rate at which **NPV = 0**. It measures the rate of return you earn by putting money into the project.'],
          formula: t`0 = C_0 + \frac{C_1}{1+IRR} + \frac{C_2}{(1+IRR)^2} + \dots + \frac{C_t}{(1+IRR)^t}`,
        },
        {
          list: [
            'Solve for it in Excel (=IRR(...)) or by trial and error.',
            t`**Decision rule** ($k$ = opportunity cost of capital): IRR > $k$ → invest (NPV > 0). IRR < $k$ → don't invest (NPV < 0). IRR = $k$ → indifferent.`,
            'Example: required return 18%, IRR 15%: **don\'t invest**.',
            'The IRR rule gives the same accept/reject answer as NPV as long as **NPV falls smoothly as the discount rate rises**.',
            t`**Example IRRs:** the \$1,000 → \$600 + \$600 project has an IRR of about 13.1% (above 10%, consistent with its positive NPV). In the A vs B example, IRR(A) ≈ 22.8% and IRR(B) ≈ 17.4%: IRR prefers A, but at 8% NPV prefers B (see Lecture 9, Problem 2).`,
            '**In one line:** NPV is theoretically correct and maximises value, but is a money amount that is harder to communicate; IRR is an intuitive percentage, but has the problems in Lecture 9.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l9',
      title: 'L9 IRR problems, payback, PI',
      blocks: [
        {
          heading: 'Lecture 9: The four problems with IRR',
          table: {
            columns: ['Problem', 'What goes wrong', 'Use NPV because…'],
            rows: [
              ['**1. Multiple or no IRRs**', 'Unconventional cash flows (more than one change of sign) can give several IRRs or none. The maximum number of IRRs equals the number of sign changes', 'NPV gives one clear answer at the correct discount rate'],
              ['**2. Ranking mutually exclusive projects**', 'IRR doesn\'t always rank projects correctly', 'NPV measures the value added'],
              ['**3. Lending vs borrowing**', 'IRR doesn\'t tell you whether you are lending (pay first, receive later) or borrowing (receive first, pay later). For a borrowing-type project, NPV rises as the discount rate rises, so "IRR > k" is the wrong signal', 'NPV shows the value either way'],
              ['**4. Size**', 'IRR ignores the size of projects', 'NPV is in absolute money'],
            ],
          },
          list: [
            '**Example of no IRR:** invest €51 today, get €100 in one year, pay €50 in two years. There is no IRR: NPV is negative at every discount rate, so never take it.',
            '**Example of ranking (r = 7%):** IRR(A) = 24% and IRR(B) = 21%, so IRR picks A. But NPV(A) = 37.2 and NPV(B) = 40.2, so NPV picks B. Projects that earn a good return for a long time often have higher NPVs than projects with a high percentage return for a short time. You want the project that adds most value: **B**.',
          ],
        },
        {
          heading: '3. Payback',
          list: ['**Payback period:** how long until the initial investment is recovered. Used mainly alongside other methods.', '**Rule:** accept if payback is shorter than a chosen cut-off.'],
          table: {
            columns: ['Year', '0', '1', '2', '3', '4'],
            rows: [['Cash flow (€)', '−20,000', '10,000', '8,000', '4,000', '3,000'], ['Cumulative (€)', '−20,000', '−10,000', '−2,000', '+2,000', '+5,000']],
          },
        },
        {
          paras: ['Example (cut-off 3 years): payback = 2 + 2,000/4,000 = **2.5 years**, under 3 years, so **accept**.'],
          table: {
            columns: ['Advantages', 'Disadvantages'],
            rows: [['Easy to use', 'Ignores the time value of money'], ['Easy to communicate to managers and shareholders', 'No theoretical basis for choosing the cut-off'], ['"Quicker profits → quicker promotion?" (an agency problem: why managers like it)', 'Ignores cash flows after the cut-off']],
          },
          list: ['**Example of the last problem:** Projects A and B both have −20,000, 8,000, 8,000, 4,000 in years 0–3, so the same payback. But in year 4, A pays 3,000 and B pays 100,000. Payback can\'t tell them apart.'],
        },
        {
          heading: 'Discounted payback',
          paras: ['Discount the cash flows first, then find the payback. This fixes the time-value problem.'],
          table: {
            columns: ['Year', 'Cash flow (€)', 'PV at 7% (€)'],
            rows: [['0', '−20,000', '−20,000'], ['1', '8,000', '7,477'], ['2', '8,000', '6,988'], ['3', '4,000', '3,265'], ['4', '3,000', '2,289'], ['5', '3,000', '2,139']],
          },
        },
        {
          list: [
            'Payback = **3 years**; discounted payback = **4 years**.',
            'It tells you how long the project must run before it has a positive NPV.',
            'It won\'t accept a negative-NPV project.',
            'But it still ignores cash flows after the cut-off, so it may reject good long-term projects (e.g. R&D).',
          ],
        },
        {
          heading: '4. Profitability index',
          paras: ['The PI measures **NPV per euro invested**.'],
          formula: t`PI = \frac{NPV}{\text{Initial investment}} \qquad \text{Invest if } PI > 0`,
          list: [
            'Used when capital is limited (**capital rationing**): choose projects with the highest PI until the budget is used up.',
            'If capital is **not** rationed, use NPV: PI can favour a smaller, more "profitable" project, but you should pick the higher NPV, which adds most value.',
            'For **mutually exclusive** projects, PI can rank them differently from NPV; follow NPV.',
          ],
        },
        {
          heading: 'Wider capital budgeting issues (S&S Chapter 5)',
          list: [
            '**Behavioural effects:** **overconfidence** leads to underestimating risk (so too low a discount rate); **over-optimism** leads to overestimating cash flows. A capital budgeting decision is only as good as its inputs.',
            '**Limited scope:** methods usually capture only financial value, leaving out social and environmental value, their risks, and how they become internalised.',
          ],
        },
        {
          heading: 'Exam question: why are IRR, payback and PI used, and why is NPV better?',
          list: [
            '**Why they\'re used:** IRR is an intuitive percentage; payback is simple and shows how fast money comes back (useful when liquidity or risk matters); PI ranks projects when capital is rationed.',
            '**Why NPV is better:** it uses the time value of money and all cash flows, measures absolute value created, is additive, handles unconventional cash flows, and directly maximises firm value.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l10',
      title: 'L10 Which cash flows?',
      blocks: [
        {
          heading: 'Lecture 10: Profit vs cash flow',
          list: [
            'Accounting profit is not suitable for project appraisal (for example, an investment is depreciated over several years, but the cash goes out at the start). **Focus on cash flows, not profits.**',
            '**Why include depreciation at all?** Purely for **tax**: depreciation is tax-deductible, so you subtract it before calculating tax, then **add it back**, because it isn\'t a cash flow.',
          ],
        },
        {
          heading: 'The three types of cash flow',
          formula: t`\text{Total cash flow} = \text{Investment CF} + \text{Operating CF} + \text{Working capital CF}`,
          table: {
            columns: ['Type', 'What it includes', 'Usual sign'],
            rows: [
              ['**Investment cash flows**', 'Buying the assets; salvage value at the end (which is taxable)', 'Negative at the start; salvage positive'],
              ['**Operating cash flows**', 'Revenue − expenses − tax, with depreciation added back', 'Usually positive'],
              ['**Working capital cash flows**', 'Changes in working capital (an increase uses cash; recovering it at the end releases cash)', 'Either'],
            ],
          },
        },
        {
          heading: 'Worked example (from the slides)',
          list: [
            '**Investment:** €20,000 at time 0, depreciated evenly to zero over 4 years (€5,000 a year).',
            '**Salvage:** €7,000 at year 4, taxed at 30%, so after tax = 7,000 × (1 − 0.3) = **€4,900** (the book value is zero, so all of it is taxable).',
            '**Revenue** €10,000 and **expenses** €2,000 in year 1, both growing with 2% inflation.',
            '**Working capital:** €1,000 at the start, growing 5% a year, fully recovered at the end.',
            '**Tax** 30%; **discount rate** 12%.',
          ],
          table: {
            columns: ['Year', '0', '1', '2', '3', '4'],
            rows: [
              ['Investment cash flows', '−20,000', '', '', '', '4,900'],
              ['Revenues', '', '10,000', '10,200', '10,404', '10,612'],
              ['Expenses', '', '2,000', '2,040', '2,081', '2,122'],
              ['Depreciation', '', '5,000', '5,000', '5,000', '5,000'],
              ['Pre-tax profit', '', '3,000', '3,160', '3,323', '3,490'],
              ['Tax (30%)', '', '900', '948', '997', '1,047'],
              ['Profit after tax', '', '2,100', '2,212', '2,326', '2,443'],
              ['**Operating CF** (profit after tax + depreciation)', '', '7,100', '7,212', '7,326', '7,443'],
              ['Working capital level', '1,000', '1,050', '1,103', '1,158', '0'],
              ['**Working capital CF** (− change)', '−1,000', '−50', '−53', '−55', '+1,158'],
              ['**Total cash flow**', '−21,000', '7,050', '7,160', '7,271', '13,500'],
              ['PV at 12%', '−21,000', '6,295', '5,708', '5,175', '8,580'],
            ],
          },
          paras: ['**NPV = €4,757, so accept.** (This project has a fixed life. For a project that runs forever, add a **terminal value**: the PV of all later cash flows, using the perpetuity or growing-perpetuity formula.)'],
        },
        {
          heading: 'Which cash flows to include: the test',
          list: [
            'Project evaluation has two parts: the **right cash flows** (the NPV numerator) and the **right discount rate** (the denominator).',
            '**Ask: would this cash flow still exist if the project didn\'t go ahead?** If yes, leave it out. If no, include it. Include only **incremental** cash flows: those that change if the project goes ahead.',
          ],
        },
        {
          heading: 'The eight rules',
          table: {
            columns: ['Rule', 'What to do', 'Example'],
            rows: [
              ['**i. Incidental (indirect) effects**', 'Include effects on the firm\'s other products, positive or negative', 'A second clothes shop in the same town takes sales from the first (cannibalisation); printers boost ink sales'],
              ['**ii. Sunk costs**', '**Ignore**', 'Past R&D; a market survey already paid for'],
              ['**iii. Opportunity costs**', 'Include the value of the best alternative forgone', 'An empty factory used for the project could be sold for €1m'],
              ['**iv. Overheads**', 'Include only overheads directly caused by the project', 'Rent, heat, electricity only if they change'],
              ['**v. Terminal cash flows**', 'Include', 'Salvage value (+), clean-up costs (−); a terminal value for an indefinite project'],
              ['**vi. Working capital**', 'Include the investment in working capital', 'Cash tied up in stock to run the project'],
              ['**vii. Financing costs**', '**Ignore**: they\'re already in the discount rate', 'Interest on a loan'],
              ['**viii. Externalities**', 'Include the value of externalities that may affect cash flows', 'Pollution, social impacts (Lecture 8)'],
            ],
          },
          paras: ['EU Environment Commissioner Janez Potočnik: "If you think the economy is more important than the environment, try holding your breath while counting your money."'],
        },
        {
          heading: 'Toys Ahoy example: which are relevant?',
          paras: ['Toys Ahoy owns an empty factory and is considering making plastic dolls there.'],
          table: {
            columns: ['Item', 'Relevant?', 'Why'],
            rows: [
              ['Future cost of modernising the factory', '**Yes**', 'Only happens if the project goes ahead'],
              ['€100,000 market survey spent 2 months ago', '**No**', 'Sunk cost'],
              [t`Machines costing \$10m, payable on delivery`, '**Yes**', 'Incremental investment'],
              ['€1m net boost to other product lines', '**Yes**', 'Incidental effect (positive)'],
              ['Three senior managers drafted in from other divisions for a year', '**Yes**', 'Opportunity cost of their time elsewhere'],
              ['A share of US head-office costs', '**No**', 'Not caused by the project (unless it raises them)'],
              ['€1m of extra raw material stock at the start', '**Yes**', 'Working capital investment'],
              ['Interest on the €20m bank loan', '**No**', 'Financing cost: it\'s in the discount rate'],
              ['Utility services installed last year', '**No**', 'Sunk cost'],
              ['Pollution of a nearby river from building work', '**Yes**', 'Externality, which may lead to fines, clean-up costs or reputational damage'],
            ],
          },
          paras: ['The factory is empty, but if it could be sold or rented, that value is an **opportunity cost** to include.'],
        },
        {
          heading: 'The limits of capital budgeting',
          paras: ['NPV and IRR are only the starting point; real decisions also need qualitative factors.'],
          list: [
            { label: 'Potential problems', items: ['Keeping forecasts consistent.', 'Removing conflicts of interest (short-term payoffs: an agency problem).', 'Reducing forecast bias.', 'Using the proper selection criteria (NPV and others).'] },
            { label: 'Wider factors to consider', items: [
              '**Strategy:** fit with the firm\'s strategic direction.',
              '**Social context:** effects on stakeholders.',
              '**Expense:** sophisticated evaluation costs money.',
              '**Stifling entrepreneurial spirit:** too much formal evaluation can demotivate fast, free-thinking people.',
              t`**Intangible benefits:** often the most important benefits are hard to measure in money. Facebook paid \$19bn for WhatsApp in 2014, when WhatsApp had annual revenue of \$20m.`,
            ] },
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l11',
      title: 'L11 Risk & return',
      blocks: [
        {
          heading: 'Lecture 11: The basics',
          list: [
            'Investments are judged on **return** (the expected or average return) and **risk** (the variability of returns).',
            '**Assumption:** investors are rational and **risk averse**. A risk-averse investor needs a higher expected return to take on more risk. (A risk-neutral investor ignores risk; a risk-loving one seeks it.)',
            '**Prospect theory** (speaker notes): losses hurt more than equal gains please.',
          ],
        },
        {
          heading: 'Why different assets earn different returns',
          paras: [t`The slides show \$1 invested in 1900 growing far more in equities than in bonds (10-year US Treasuries) or bills (3-month US Treasuries).`],
          list: [
            '**Maturity premium:** the extra average return from long-term over short-term government securities: **the return for waiting**.',
            '**Risk premium:** the expected return above the risk-free rate, as compensation for risk: **the return for worrying**.',
            'This links back to Lecture 5: risk-free rates, credit risk and maturity drive returns.',
          ],
        },
        {
          heading: 'Measuring return',
          paras: ['We want the expected return, but often use **historical returns** to estimate it: the average of past returns.'],
          table: {
            columns: ['Year', 'Share A', 'Share B'],
            rows: [['2020', '15%', '2%'], ['2021', '11%', '−3%'], ['2022', '9%', '3%'], ['2023', '−13%', '11%'], ['2024', '−8%', '16%'], ['**Average**', '**2.8%**', '**5.8%**']],
          },
        },
        {
          heading: 'Measuring risk',
          formula: t`\text{Variance } \sigma^2 = \frac{1}{N}\sum_{t=1}^{N}(r_t - \bar r)^2 \qquad \text{Standard deviation } \sigma = \sqrt{\sigma^2}`,
          list: [
            '**Variance** is the average of the squared deviations from the average return; **standard deviation** is its square root.',
            'Historical risk is used as a proxy for expected risk.',
            'For the table above, using the slide\'s "average of squared deviations": **Share A: σ ≈ 11.1%; Share B: σ ≈ 6.8%**. (With the sample formula, dividing by N − 1: 12.5% and 7.6%.) Here B had a higher return and lower risk over these five years, and the two shares moved in opposite directions, which matters for diversification (Lecture 12).',
          ],
        },
        {
          heading: 'Two components of risk',
          paras: ['Standard deviation measures **total risk**, which splits into two parts:'],
          table: {
            columns: ['', 'Unique risk', 'Market risk'],
            rows: [
              ['**Other names**', 'Diversifiable, unsystematic, specific ("micro")', 'Non-diversifiable, systematic ("macro")'],
              ['**What it is**', 'Factors affecting a single firm', 'Factors affecting all firms in the market'],
              ['**Can diversification remove it?**', '**Yes**', '**No**'],
              ['**Examples**', 'Poor management, a factory burning down, a product recall', 'Low GDP growth, poor consumer confidence, Brexit, inflation'],
            ],
          },
        },
        {
          heading: 'Diversification (modern portfolio theory)',
          list: [
            '**Portfolio return = the weighted average of the individual returns.** Example: half in an asset returning 3% and half in one returning 5% gives 4%.',
            '**Portfolio risk is NOT the weighted average:** it is almost always less. This is one of the very few **"free lunches"** in finance.',
            '"Don\'t put all your eggs in one basket." John Templeton: "The only investors who shouldn\'t diversify are those who are right 100 percent of the time."',
            '**Learning outcomes:** measure the risk and return of assets; explain risk and diversification.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l12',
      title: 'L12 Diversification & CAPM',
      blocks: [
        {
          heading: 'Lecture 12: Portfolios and correlation',
          paras: ['The Excel exercise: build a 50/50 portfolio of Stocks A and B, then an equal three-way portfolio of A, B and C. The portfolio\'s **return** is the weighted average, but its **risk** is lower than the weighted average of the individual risks. **Correlation** measures how two assets\' returns move together:'],
          table: {
            columns: ['Correlation', 'Meaning', 'Diversification benefit'],
            rows: [['**+1**', 'Move together exactly', 'None'], ['**0**', 'No relationship', 'Some'], ['**−1**', 'Move in exactly opposite directions', 'Greatest']],
          },
          list: ['When two assets\' returns trend in different directions (negative correlation), combining them reduces portfolio risk.'],
        },
        {
          heading: 'Diversification',
          list: [
            'Investors hold portfolios to reduce risk. The more assets in a portfolio, the lower the risk, **up to a point**.',
            'How much risk falls depends on the **correlation** between the shares: the lower, the better.',
            'Risk **never reaches zero**: diversification removes unique risk but not market risk. For a well-diversified investor, **only market risk matters**.',
          ],
        },
        {
          heading: 'Why investors hold both debt and equity (a recap question)',
          list: [
            'Bonds and shares often don\'t move together (their correlation is low, and sometimes negative). In bad times, government bonds often hold their value while shares fall.',
            'So a mix of the two gives a **lower overall risk for a given expected return** than holding only one.',
            'Debt gives a fixed, safer return; equity gives a higher expected return and voting rights (Lecture 4). Holding both lets an investor pick the **balance of risk and return** that suits them (for example a pension fund, or a saver nearing retirement).',
          ],
        },
        {
          heading: 'The capital asset pricing model (CAPM): the key idea',
          list: [
            '**1.** Unique risk can be diversified away; market risk can\'t.',
            '**2.** Because unique risk can be removed for free, it is **not rewarded**.',
            '**3.** Investors are risk averse, so they demand extra return for bearing market risk.',
            '**4.** Only the **non-diversifiable (systematic)** part of risk is rewarded.',
          ],
          formula: t`r_E = r_f + \beta\,(r_m - r_f)`,
        },
        {
          table: {
            columns: ['Term', 'Meaning'],
            rows: [
              [t`$r_f$`, 'Return on the risk-free asset (a government bond yield)'],
              ['β (beta)', 'Sensitivity of the asset\'s returns to the market\'s returns'],
              [t`$r_m$`, 'Return on the market portfolio (all assets; in practice a broad index such as the S&P 500)'],
              [t`$r_m - r_f$`, '**Market risk premium**, e.g. the S&P 500 return minus the government bond yield'],
            ],
          },
          paras: ['**In words:** expected return = risk-free rate + beta × market risk premium.'],
        },
        {
          heading: 'Beta',
          list: [
            '**β = 1:** average risk (moves with the market). The average beta across all shares is 1.',
            '**β > 1:** above-average risk. β = 1.55: if the market rises 1%, the share rises 1.55%.',
            '**β < 1:** below-average risk. β = 0.39: if the market rises 1%, the share rises 0.39%.',
            '**β = 0:** risk-free.',
            '**Slide examples:** U.S. Steel 1.59, Disney 1.42, Ford 1.31, GE 1.20, Monsanto 1.19, Boeing 1.01, Union Pacific 1.00, Alphabet 0.96, ExxonMobil 0.94, Amazon 0.93, Intel 0.91, Pfizer 0.90, Starbucks 0.79.',
          ],
        },
        {
          heading: 'Examples',
          list: [
            '**Wind Energy Europe:** β = 1.2, market risk premium 10%, short-term German bond yield 4%: r = 4% + 1.2 × 10% = **16%**.',
            '**Mutual fund:** the manager expects 11%; β = 0.8, r_f = 4%, r_m = 14%. Required return = 4% + 0.8 × (14% − 4%) = **12%**. The fund offers only 11%, which is too low for its risk, so **don\'t invest**.',
          ],
        },
        {
          heading: 'The CAPM is an equilibrium relationship',
          paras: ['In any one period, a high-beta share can return less than a low-beta share. The CAPM says that **on average**, high-beta shares are expected to return more, because they are riskier.'],
          list: [
            '**Recap:** risk splits into two components.',
            'The CAPM rewards only risk that can\'t be diversified away.',
            'Expected return on equity = risk-free rate + a risk premium.',
            'The risk premium depends on how sensitive the firm\'s returns are to the market, measured by beta.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l13',
      title: 'L13 Cost of capital',
      blocks: [
        {
          heading: 'Lecture 13: What the cost of capital is',
          list: [
            'A firm raising money for a new investment needs to know what that money costs.',
            'The **cost of debt** and the **cost of equity** mean the return investors expect (require) to invest in the firm\'s debt or equity.',
            '**Why the firm needs to know:** it must compensate investors for the financing they provide, so its investments must earn **at least the cost of capital**.',
            '**Required return = discount rate.** Cash flows are discounted at a rate that reflects their risk: equity cash flows at the required return on equity, debt cash flows at the required return on debt.',
            '**Steps:** (1) find the cost of debt and the cost of equity; (2) combine them into the weighted average cost of capital (WACC).',
          ],
        },
        {
          heading: 'Cost of equity, method 1: the dividend discount model',
          formula: t`r_E = \frac{DIV_1}{P_0} + g`,
        },
        {
          heading: 'Estimating the growth rate g',
          list: [
            'Dividends are paid out of earnings. If all earnings are paid out, dividend per share = earnings per share.',
            { label: 'The firm can instead retain (reinvest) some earnings', items: ['**Payout ratio:** the fraction of earnings paid as dividends.', '**Plowback (retention) ratio:** the fraction of earnings kept, which equals 1 − payout ratio.'] },
          ],
          formula: t`g = \text{plowback ratio} \times ROE`,
        },
        {
          list: [
            'Reinvest earnings if the firm can earn a high ROE: **higher than the return investors expect**.',
            '**Example:** a firm plans to pay €8.25 a share (100% of earnings); the share price is €55, so with no growth investors require 8.25 ÷ 55 = **15%**.',
            { label: 'If it instead ploughs back 40% at an expected ROE of 25%', items: ['The dividend falls to 8.25 × 0.6 = **€4.95**.', 'But growth rises to g = 0.25 × 0.40 = **10%**.', 'If investors still require 15%, P₀ = 4.95 ÷ (0.15 − 0.10) = **€99**. Ploughing back **creates value** because ROE (25%) is above the required return (15%).'] },
            { label: 'Pros and cons of the DDM', items: ['**Advantage:** easy to understand and use.', '**Disadvantage:** hard to use for firms not currently paying dividends (though every going concern pays eventually; Microsoft began in 2003).', '**Disadvantage:** extremely sensitive to the estimated growth rate.', '**Disadvantage:** does not explicitly consider risk.'] },
          ],
        },
        {
          heading: 'Cost of equity, method 2: the CAPM',
          formula: t`r_E = r_f + \beta\,(r_m - r_f)`,
          list: [
            '**Advantages:** explicitly adjusts for systematic risk; works for any company whose beta can be estimated.',
            '**Disadvantages:** you must estimate the market risk premium and beta, and both vary over time.',
          ],
        },
        {
          heading: 'Examples',
          list: [
            '**CAPM:** β = 0.78, r_f = 6.1%, market risk premium 8.6%: r_E = 0.061 + 0.78 × 0.086 = **12.81%**.',
            { label: 'Both methods together: β = 1.5, market risk premium 9%, r_f = 6%; last dividend €2 (just paid), growth 4%, price €15.65', items: ['DDM: r_E = 2 × 1.04 ÷ 15.65 + 0.04 = **17.29%**. (Remember: **grow the dividend first!**)', 'CAPM: r_E = 0.06 + 1.5 × 0.09 = **19.5%**.', 'Average = **18.40%**.'] },
          ],
        },
        {
          heading: 'Cost of debt',
          list: [
            'The required return on the firm\'s (usually long-term) debt.',
            'Estimate it as the **yield on the firm\'s existing bonds**, or, if it has none, the yield on bonds with a **similar credit rating**.',
            '**Remember: use the yield, not the coupon.** The coupon is the historic cost; the yield is the current cost (Lecture 5).',
            t`**Example:** 25 years to maturity, 5% coupon paid semi-annually, price \$90.87 per \$100. Solve for the yield (Excel): **5.69%**.`,
          ],
        },
        {
          heading: 'Cost of preference shares',
          paras: ['Preference shares pay a fixed dividend forever (a perpetuity), so:'],
          formula: t`r_P = \frac{DIV_P}{P_0}`,
        },
        {
          heading: 'What "capital" means',
          list: [
            '**Financial capital** = long-term sources of finance = debt (bank loans, long-term bonds) or equity (shares and retained earnings).',
            'Financial capital is just one type. **Human, social and environmental capital** matter as much or more, and are mostly undervalued.',
          ],
        },
        {
          heading: 'Introducing the WACC and its weights',
          list: [
            'The WACC is a weighted average of the returns expected by debt and equity investors, weighted by the proportions of debt and equity. Include the **tax advantage of debt**. Use **market values, not book values**, for the weights.',
            '**Example:** market value of equity €500m, debt €475m. Firm value = €975m, so the weights are equity **51.28%** and debt **48.72%**.',
            '**Recap:** two methods for the cost of equity, each with pros and cons; the cost of debt is the yield on existing bonds (or bonds of similar credit quality); WACC weights use market values.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l14',
      title: 'L14 WACC',
      blocks: [
        {
          heading: 'Lecture 14: Capital structure weights: always market values',
          list: [
            '**Market value of equity** = market capitalisation = share price × number of shares. If you\'re given the market-to-book ratio instead, multiply book value by M/B.',
            '**Market value of debt** = amount borrowed × bond price (as a % of par). A €100m bond trading at 95 is worth €95m.',
          ],
          formula: t`V = E + D \qquad w_E = \frac{E}{V} \qquad w_D = \frac{D}{V}`,
        },
        {
          list: [
            { label: 'Example (Flowers Forever Inc.): share price €50, 4,000,000 shares; two bonds of €150m face value each, trading at 105', items: ['E = 50 × 4m = €200m; D = 2 × 150m × 1.05 = €315m; V = €515m.', 'w_E = 200 ÷ 515 = **38.83%**; w_D = 315 ÷ 515 = **61.17%**.'] },
          ],
        },
        {
          heading: 'Tax',
          list: [
            t`Interest is a business expense, so it reduces tax. The **after-tax cost of debt** is $r_D \times (1 - T_C)$.`,
            'Dividends are **not tax-deductible**, so tax doesn\'t change the cost of equity.',
          ],
        },
        {
          heading: 'The WACC formula',
          formula: t`WACC = \frac{E}{V} r_E + \frac{D}{V} r_D (1 - T_C)`,
        },
        {
          formula: t`\text{with preference shares: } WACC = \frac{E}{V} r_E + \frac{P}{V} r_P + \frac{D}{V} r_D (1 - T_C), \qquad V = E + P + D`,
          paras: [t`(Preference dividends, like ordinary dividends, are not tax-deductible, so $r_P$ has no tax adjustment.)`],
        },
        {
          heading: 'Full worked example',
          paras: [t`**Debt:** a \$1bn bond priced at 110; 9% coupon paid semi-annually; 15 years to maturity; tax rate 40%. **Equity:** 50m shares at \$80; β = 1.15; market risk premium 9%; risk-free rate 5%.`],
          list: [
            '**1. Cost of equity (CAPM):** 0.05 + 1.15 × 0.09 = **15.35%**.',
            '**2. Cost of debt:** the YTM (Excel) = 7.85%. After tax: 7.85% × (1 − 0.4) = **4.71%**.',
            t`**3. Weights:** E = 50m × 80 = \$4bn; D = 1bn × 1.1 = \$1.1bn; V = \$5.1bn. w_E = 78.43%, w_D = 21.57%.`,
            '**4. WACC** = 0.7843 × 0.1535 + 0.2157 × 0.0471 = **13.06%**.',
            t`**Example 1:** D = \$70m, E = \$30m, r_D = 10%, r_E = 15%, tax 35%. WACC = 0.7 × 0.10 × (1 − 0.35) + 0.3 × 0.15 = **9.05%**.`,
            '**Example 2:** β = 0.8, r_f = 4%, r_m = 12%; 30% debt yielding 5%, 70% equity; tax 20%. r_E = 0.04 + 0.8 × (0.12 − 0.04) = 10.40%; WACC = 0.7 × 0.104 + 0.3 × 0.05 × (1 − 0.2) = **8.48%**.',
          ],
        },
        {
          heading: 'Things to know about the WACC',
          list: [
            'Use **market values** for both debt and equity.',
            '**Tax:** a higher tax rate means a **lower** WACC (the tax benefit of debt is bigger); a lower tax rate means a higher WACC. So different tax systems can lead to different capital structures.',
            '**But leverage raises risk:** if debt rises a lot, both the cost of debt and the cost of equity can rise. Betas change when capital structure changes.',
            '**WACC is an estimate:** every input is uncertain, so it is wise to check similar firms or industries.',
          ],
        },
        {
          heading: 'Two ways to see the WACC',
          list: [
            '**For the firm:** the blended cost it pays to its owners and lenders, and the **minimum return it must earn** to create value for investors.',
            '**For investors:** the **opportunity cost** of their capital (they could invest in another firm of similar risk). The WACC reflects the risk of the whole firm from the investor\'s view.',
            '**Key line:** the bond yield reflects the firm\'s **credit risk**; the cost of equity reflects the risk of its **equity**; the WACC reflects the risk of the **entire business**. It is the average cost of each euro of cash used in the business.',
            '**Recap:** how to calculate a firm\'s WACC; its inputs (cost of debt, cost of equity, market values of debt and equity, corporate tax rate); how to include preference shares.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l15',
      title: 'L15 WACC uses & leverage',
      blocks: [
        {
          heading: 'Lecture 15: Uses of the WACC',
          list: [
            'The WACC is the **hurdle rate**: projects must earn at least the WACC to create value.',
            'It is the **discount rate** for valuing investments in capital budgeting.',
            '**Company cost of capital:** the expected return investors demand from the company as a whole.',
            '**Project cost of capital:** the minimum acceptable expected return on a particular project, given its risk.',
            'The WACC is the right discount rate **only for projects with the same risk** as the existing business. Otherwise use it as a benchmark and adjust up or down:',
          ],
          table: {
            columns: ['Project risk', 'Discount rate'],
            rows: [['Very low', 'WACC − 8%'], ['Low', 'WACC − 3%'], ['Same as the firm', 'WACC'], ['High', 'WACC + 5%'], ['Very high', 'WACC + 10%']],
          },
        },
        {
          list: [
            'Also used for **valuing whole businesses** (below), and as a measure of the firm\'s **overall risk**.',
            '**Exam question: why do investors and firms calculate the WACC?** Firms: as the hurdle rate and discount rate for projects, to value businesses (e.g. acquisitions), and to judge whether they are creating value. Investors: it is the opportunity cost of their capital and a measure of the whole firm\'s risk.',
          ],
        },
        {
          heading: 'Valuing an entire business with discounted free cash flow',
          list: [
            '**Free cash flow to the firm (FCF):** cash not needed for capital expenditure or working capital, so available to bondholders and shareholders. It uses cash flows, not earnings (earnings are recorded when earned, not when paid).',
            'Discount FCF at the **WACC** (because the cash goes to both debt and equity holders).',
            'Beyond a horizon H, use a **growing perpetuity** for the terminal value.',
          ],
          formula: t`PV_{\text{firm}} = \frac{FCF_1}{1+WACC} + \dots + \frac{FCF_H}{(1+WACC)^H} + \frac{PV_H}{(1+WACC)^H} \qquad PV_H = \frac{FCF_{H+1}}{WACC - g}`,
        },
        {
          list: [
            { label: 'Example: WACC 12.5%; FCF of €1m in each of years 1–4, then growing 5% a year', items: ['PV of years 1–4 = 1m × [1 − 1.125⁻⁴] ÷ 0.125 = €3.00m', 'PV₄ = 1m × 1.05 ÷ (0.125 − 0.05) = €14m, worth 14m ÷ 1.125⁴ = €8.74m today', 'PV of the firm = **€11,745,770**'] },
          ],
        },
        {
          heading: 'Introducing leverage',
          list: [
            '**Capital structure** is the firm\'s mix of debt and equity. Firms choose it (their **gearing** or **leverage**) to maximise firm value.',
            '**Financial leverage** means financing investments with debt.',
            '**Business risk** comes from the firm\'s operations; **financial risk** is the extra risk shareholders bear because of debt.',
            { label: 'Kingspan example (ignoring interest)', items: ['A: you invest €100 of your own money in one Kingspan share.', 'B: you invest €20 of your own and borrow €80 to buy one share.'] },
          ],
          table: {
            columns: ['Share price moves to', 'Return in A', 'Return in B'],
            rows: [['€150', '+€50 = +50%', '+€50 on €20 = **+250%**'], ['€100', '0%', '0%'], ['€50', '−€50 = −50%', '−€50 on €20 = **−250%** (you lose more than you put in)']],
          },
          paras: ['**Leverage magnifies both gains and losses.**'],
        },
        {
          heading: 'Capital structure theories (continued in Lecture 16)',
          list: [
            '**1. Modigliani and Miller:** (a) 1958, Propositions I and II with no taxes; (b) 1963, with corporate taxes.',
            '**2. Trade-off theory.**',
            '**3. Pecking order theory.**',
          ],
        },
        {
          heading: 'M&M 1958, Proposition I (no taxes): capital structure is irrelevant',
          list: [
            'Assumes **no taxes, no bankruptcy costs and efficient capital markets**.',
            'The market value of a company is **independent of its capital structure**.',
            'Managers cannot increase value by changing the debt–equity mix. Value is determined **only by investment decisions**.',
          ],
        },
        {
          heading: 'M&M Proposition II (no taxes): the cost of equity rises with debt',
          list: [
            'The required return on equity rises in proportion to the debt-to-equity ratio, and the **overall cost of capital stays the same**.',
            '**Why:** more debt means more interest, and shareholders are paid only after lenders, so equity becomes riskier and shareholders demand more.',
            'Once this **hidden cost of debt** is counted, debt is no cheaper than equity.',
          ],
          formula: t`r_E = r_A + \frac{D}{E}\,(r_A - r_D) \qquad r_A = \frac{E}{V} r_E + \frac{D}{V} r_D`,
        },
        {
          paras: [t`$r_A$ is the firm's overall cost of capital (the return on its assets).`],
          list: [
            { label: 'Example: Company X has a cost of capital of 12% and a cost of debt of 8%', items: ['80% equity, 20% debt: 0.12 = 0.8 r_E + 0.2 × 0.08, so **r_E = 13%**.', '50% equity, 50% debt: 0.12 = 0.5 r_E + 0.5 × 0.08, so **r_E = 16%**.'] },
          ],
        },
        {
          heading: 'M&M 1963: with corporate taxes',
          list: [
            'Compare **Firm U** (all equity) and **Firm L** (mostly debt), with identical assets and operations.',
            'Interest is tax-deductible, so debt creates an **interest tax shield**.',
            '**Proposition I with taxes:**',
          ],
          formula: t`V_L = V_U + T_C \times D`,
        },
        {
          list: [
            'So firms should maximise the value of the tax shield, which in theory means **borrowing as much as possible: about 99.9% debt**.',
            '**Proposition II with taxes:** r_E still rises with D/E, but **more slowly**, because of the tax shield:',
          ],
          formula: t`r_E = r_A + \frac{D}{E}\,(1 - T_C)(r_A - r_D)`,
        },
        { paras: ['**Recap:** why investors and firms calculate the WACC; what leverage is and how it affects profits and losses; the theories of capital structure.'] },
      ],
    },
    /* ================================================================== */
    {
      id: 'l16',
      title: 'L16 Debt policy',
      blocks: [
        {
          heading: 'Lecture 16: M&M, trade-off, pecking order, financial slack',
          paras: ['**The question:** what is the optimal mix of debt and equity? Lecture 15 covered M&M; this lecture adds the trade-off and pecking order theories.'],
          table: {
            columns: ['', 'M&M (1958 / 1963)', 'Trade-off theory', 'Pecking order theory'],
            rows: [
              ['**Main idea**', 'No taxes: structure is irrelevant. With taxes: debt adds value through the tax shield', 'Balance the tax benefit of debt against the costs of financial distress', 'Financing cost rises with asymmetric information, so firms follow an order'],
              ['**Optimal structure**', 'None (1958); about 100% debt (1963)', 'A target debt level where the marginal tax benefit = the marginal distress cost', 'No target: internal funds → debt → equity as a last resort'],
              ['**Key weakness**', 'Unrealistic assumptions: no bankruptcy costs, efficient markets', 'Hard to measure distress costs; doesn\'t explain why very profitable firms borrow little', 'Many firms lack internal funds or can\'t borrow'],
            ],
          },
        },
        {
          heading: 'Trade-off theory',
          list: [
            'Debt has unique **tax advantages** but brings the **threat of bankruptcy**.',
            'Firms **target** a leverage level to reach an optimal capital structure.',
            'A firm borrows up to the point where the **tax benefit of one more euro of debt exactly equals the extra cost** from the higher probability of financial distress.',
            'Paying less tax raises firm value, so borrowing more helps at first. Borrow too much, and interest payments rise, the bond rating may fall (making borrowing dearer), and this outweighs the tax saving.',
            '**Financial distress:** when a firm has trouble paying its bills; it can lead to bankruptcy. Costs of financial distress come from bankruptcy itself, or from distorted business decisions before it.',
            '**Prediction:** firms with **safe, tangible assets and high profits** should have **high debt** (e.g. utilities). **Unprofitable firms with risky, intangible assets** should use more **equity** (e.g. high-tech growth firms). This explains some industry differences in capital structure.',
            { label: 'The graphs (slides 5–7): firm value against debt', items: ['**M&M 1958:** firm value is flat.', '**M&M 1963:** firm value rises in a straight line with debt (the tax shield).', '**Trade-off:** firm value rises, peaks at the optimum, then falls as distress costs take over. The cost of capital (WACC) is **U-shaped**, lowest at that same optimum.'] },
          ],
        },
        {
          heading: 'Pecking order theory',
          paras: ['**Order of preference:** internal finance (retained earnings) → debt → equity (last resort). Why?'],
          list: [
            '**Asymmetric information** between managers and investors (an agency problem): managers know more about the firm\'s prospects.',
            'Managers are tempted to issue equity when they think it is **overpriced**, and not to issue when it is underpriced.',
            'So investors read an **equity issue as bad news** and a reason to sell, and the share price falls.',
            'Internal finance sends **no signal**. A debt issue is less likely to be read negatively than an equity issue.',
            'Tax and bankruptcy costs matter, but this theory says they can matter less than the information problem.',
            '**Limits:** many firms lack enough internal funds and can\'t borrow (e.g. risky high-growth firms, which may be almost entirely equity financed), and investors read their equity issues differently.',
          ],
        },
        {
          heading: 'What executives say matters most',
          list: ['The tax advantage of debt.', 'The need to keep a good credit rating.', 'The need for financial flexibility.', 'The firm\'s borrowing capacity, and the leverage of similar firms.'],
        },
        {
          heading: 'Financial slack: ready access to cash or debt financing',
          table: {
            columns: ['Benefits', 'Drawbacks'],
            rows: [
              ['Long-run value depends more on investment and operating decisions than on financing; slack lets the firm act on them quickly', 'Too much slack can lead to lazy management'],
              ['Most valuable for firms with value-adding growth opportunities', 'Managers may increase their own perks or empire-build'],
            ],
          },
          list: [
            'Forcing managers to raise new debt or equity for each investment imposes **transparency and accountability**.',
            'But managers have better information than shareholders, so information asymmetries and agency problems shape decisions about financial slack.',
          ],
        },
        {
          heading: 'Choosing debt instruments',
          list: [
            '**Match maturities:** the cash flows of a liability should match the cash flows of the assets it finances. Don\'t fund 15–20-year assets with 2–3-year debt, or the reverse.',
            '**Fixed vs floating:** floating-rate debt suits firms that are unsure about the timing of future cash flows, or whose cash flows move with inflation.',
            '**Currency:** finance assets that earn a foreign currency in that same currency, to reduce currency risk.',
            '**Readings:** FT on the risks of financial leverage, measuring leverage, and rentier capitalism (links on the slides).',
            '**Recap:** three theories of the optimal mix of debt and equity; financial slack; choice of debt instruments.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l17',
      title: 'L17 Working capital',
      blocks: [
        {
          heading: 'Lecture 17: Where working capital fits',
          table: {
            columns: ['Decision', 'What it covers'],
            rows: [
              ['**Investment decisions** (capital budgeting)', 'Long-term investments: fixed assets'],
              ['**Financing decisions** (capital structure)', 'Long-term sources: equity and debt'],
              ['**Working capital management**', 'Short-term investments (current assets) and short-term sources (current liabilities)'],
            ],
          },
        },
        {
          heading: 'Definition and components',
          formula: t`\text{Working capital} = \text{Current assets} - \text{Current liabilities} \quad (\text{items due within 1 year})`,
          list: [
            '**Current assets:** inventory, receivables, cash.',
            '**Current liabilities:** payables, bank overdraft, short-term loans, long-term loans due within a year, lease payments due within a year, tax due.',
            { label: 'The three main components', items: ['**Receivables:** money owed by customers, not yet collected.', '**Inventory:** money tied up in goods not yet sold.', '**Payables:** money owed to suppliers, not yet paid.'] },
          ],
        },
        {
          heading: 'The two objectives, and why they conflict',
          list: [
            '**1. Liquidity:** enough liquid resources to stay in business, i.e. cash to pay wages, salaries and suppliers day to day.',
            '**2. Profitability:** if working capital is too high, profits suffer, because cash tied up can\'t earn a return.',
            'These **conflict**: more working capital is safer but less profitable.',
            'Working capital **has a cost**: either the cost of funding it, or the opportunity cost of investments missed because cash is tied up.',
          ],
        },
        {
          heading: 'Too little vs too much (the recap question)',
          table: {
            columns: ['', 'Too little working capital', 'Too much working capital'],
            rows: [
              ['**In total**', 'Can\'t pay bills as they fall due; overtrading during growth', 'Overstocking or overcapitalisation: funds tied up that could be used better elsewhere'],
              ['**Inventory**', 'Stock-outs, lost sales, no buffer against supply shocks', 'Storage and security costs; risk of obsolescence; cash tied up'],
              ['**Receivables**', '(Too little credit) may lose customers to competitors who offer credit', 'Bad-debt risk; cost of funding the credit period'],
              ['**Cash**', 'Can\'t meet day-to-day payments', 'Opportunity cost: the cash could earn interest'],
              ['**Payables**', '(Paying too fast) cash leaves earlier than needed', '(Stretching too far) lose supplier goodwill and early-payment discounts; suppliers raise prices'],
            ],
          },
          paras: ['**Mismanaging working capital is a common cause of business failure.**'],
        },
        {
          heading: 'Overtrading and reasons for cash flow problems',
          list: [
            '**Overtrading:** a business tries to do too much too quickly, with too little working capital: it supports too much trade with too little capital. **Even a profitable firm can fail** because it doesn\'t have the cash to pay debts as they fall due.',
            { label: 'Reasons for cash flow problems', items: ['**Making losses:** losses inevitably cause cash problems.', '**Inflation:** replacing assets becomes expensive.', '**Growth:** needs more fixed assets and more stock.', '**Seasonal business:** low receipts while paying to build stock for the busy season.', '**One-off expenses:** e.g. a large loan repayment.'] },
          ],
        },
        {
          heading: 'Liquidity ratios',
          formula: t`\text{Current ratio} = \frac{\text{Current assets}}{\text{Current liabilities}} \qquad \text{Quick (acid-test) ratio} = \frac{\text{Current assets} - \text{Inventory}}{\text{Current liabilities}}`,
          list: [
            'Compare with the firm\'s normal range and with industry standards. If there\'s a problem, examine each asset and liability.',
            'The **ideal current ratio is between 1 and 2**.',
            '**Above 2 may be bad:** inventory may be too high (risk of obsolescence, storage and security costs); receivables very high (bad-debt risk); too much cash (opportunity cost).',
          ],
        },
        {
          heading: 'The cash operating cycle',
          paras: ['The time between **paying out** for raw materials, wages and other costs and **receiving cash** from selling the goods. The faster items move round the cycle, the less working capital the firm needs.'],
          formula: t`\text{Inventory days} = \frac{\text{Inventory}}{\text{Cost of sales}}\times 365 \quad \text{Receivables days} = \frac{\text{Receivables}}{\text{Credit sales}}\times 365 \quad \text{Payables days} = \frac{\text{Payables}}{\text{Credit purchases}}\times 365`,
        },
        {
          paras: ['**Manufacturer**'],
          table: {
            columns: ['Stage', 'Days'],
            rows: [['Raw materials holding period', '21'], ['Less payables payment period', '(42)'], ['Work-in-progress holding period', '14'], ['Finished goods holding period', '28'], ['Receivables collection period', '56'], ['**Operating cycle**', '**77**']],
          },
        },
        {
          paras: ['**Wholesaler or retailer** (no raw materials or work in progress)'],
          table: {
            columns: ['Stage', 'Days'],
            rows: [['Inventory holding period', '21'], ['Less payables payment period', '(42)'], ['Receivables collection period', '56'], ['**Operating cycle**', '**35**']],
          },
        },
        {
          heading: 'Managing each component',
          list: [
            { label: 'Inventory holding period (time from purchase to sale)', items: ['Holding inventory is expensive, so keeping it low is usually good practice.', 'But supply chain shocks (Covid, Brexit, the Suez Canal blockage, the invasion of Ukraine, the Strait of Hormuz) and some business types (e.g. medical supplies) need bigger buffers.'] },
            { label: 'Receivables collection period (time customers are given to pay)', items: [
              'Shorter is generally more prudent.',
              'The best level of credit balances the extra profit from sales that credit wins (what do competitors offer?) against the cost of the credit and the risk of not being paid.',
              'Without credit, a business may lose customers. Credit costs overdraft interest, or the interest lost on cash not yet received, but it may be worth it if it creates extra sales.',
              'Issues: the cost of offering credit; discounts for early payment; **factoring** (passing receivables to a financial institution, the factor, usually a bank: is it worth paying for?).',
            ] },
            { label: 'Payables payment period (credit given by suppliers)', items: ['Longer payables days means using available credit.', 'Risks: losing supplier goodwill, losing prompt-payment discounts, suppliers raising prices to compensate.', 'Two objectives: maximise the days of credit available, and manage supplier relationships so supplies are always available.'] },
          ],
        },
        {
          heading: 'Factors affecting how far working capital needs can be cut or raised',
          list: [
            '**Type of business:** a retailer has little or no raw materials or work in progress; a manufacturer has all stages.',
            '**Bargaining power:** big buyers can take long credit from suppliers (Tesco).',
            '**Customers and competitors:** how quickly customers pay, and what credit competitors offer.',
            '**Supply chain risk:** how much buffer stock is prudent.',
            '**Growth and seasonality:** both raise working capital needs.',
            '**Stakeholders:** squeezing suppliers or customers affects relationships and society.',
          ],
        },
        {
          heading: 'Real examples',
          list: [
            t`**Tesla (2019):** owed creditors \$3bn but had only \$2.4bn in cash, so it had to raise new capital. It also raised the question of whether there were viable alternatives if its suppliers went bankrupt.`,
            '**Tesco:** runs a **working capital deficit**: payables exceed inventory and receivables combined. This reflects supplier power as much as good management. In big retail, receivables are low (shoppers pay immediately) and inventory is low (perishables perish, and storage is expensive).',
            '**Stakeholders, not just shareholders (FT):** making Tesco less dependent on the "float" from its working capital would drag on growth, mean lower or no dividends and less investment, and probably higher prices, hitting the poorest, who are most exposed to food inflation. Big retail also creates negative externalities (for local businesses and wages).',
            '**Recap:** conflicts in managing working capital; reasons for too little working capital; calculating the cash cycle; issues with receivables and payables.',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l18',
      title: 'L18 Dividends & buybacks',
      blocks: [
        {
          heading: 'Lectures 18–20: Dividends and payout policy',
          paras: ['These lectures are on the full Lecture 21 recap slide, and **payout policy has come up on every past paper**, so revise them too.'],
        },
        {
          heading: 'Lecture 18: Key terms',
          list: [
            '**Dividend yield** = dividend per share ÷ share price.',
            '**Dividend payout ratio** = dividends ÷ earnings.',
            'The two ways to return cash: **cash dividends** and **share buybacks** (repurchases).',
          ],
        },
        {
          heading: 'When should a firm return cash to shareholders?',
          paras: ['If the answer to all three questions is **yes**, the free cash flow is surplus and should be paid out:'],
          list: [
            '**1.** Is it generating **positive free cash flow** after making all positive-NPV investments, and is that likely to continue?',
            '**2.** Is its **debt policy prudent**?',
            '**3.** Is its **cash holding a sufficient cushion** for unexpected setbacks?',
            '**Example:** RWE was urged to scale back its risky US and hydrogen investment plans and increase distributions to shareholders. Buybacks were illegal in the US before 1982 and in much of Europe until 2000.',
          ],
        },
        {
          heading: 'Cash dividends',
          list: [
            'A payment by the firm to its shareholders, made **after interest and tax**.',
            'Can only come from **current or retained earnings**, to protect the company\'s capital base.',
            'Many **bond covenants** restrict dividends when retained earnings fall below a minimum.',
          ],
          table: {
            columns: ['Type', 'Meaning'],
            rows: [['**Regular**', 'Paid directly to shareholders, usually each quarter'], ['**Extra**', 'The "extra" amount may not be repeated'], ['**Special**', 'Definitely won\'t be repeated'], ['**Liquidating**', 'Some or all of the business has been sold']],
          },
        },
        {
          heading: 'The dividend timeline',
          list: [
            '**1. Declaration date:** the board declares the dividend, and it becomes a liability.',
            '**2. Ex-dividend date:** two business days before the record date. Buy on or after it and you **don\'t** get the dividend. The share price usually falls by about the dividend.',
            '**3. Record date:** the shareholders entitled to be paid are identified.',
            '**4. Payment date:** the money is paid.',
            '**Example:** share price €50, cash dividend €2. After the dividend the price is about €48. With a 25% average tax on dividends, the dividend is worth only €1.50 to investors, so the price falls by €1.50 to **€48.50**.',
          ],
        },
        {
          heading: 'Buybacks',
          paras: ['The firm buys back its own shares. Shareholders who sell pay **capital gains tax** rather than income tax.'],
          list: [
            { label: t`Example (no taxes): 100,000 shares worth \$1m in total (\$10 each)`, items: [
              t`**\$1 cash dividend:** the firm is worth \$900,000; shareholders have \$900,000 of shares + \$100,000 cash.`,
              t`**Buy back 10,000 shares at \$10:** shareholders can sell 10% of their shares for \$100,000 and keep the same ownership. Again \$900,000 of shares + \$100,000 cash.`,
            ] },
            '**In theory dividends and buybacks are identical** for the firm and the investor. In practice they are not (Lecture 19).',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l19',
      title: 'L19 Dividends vs buybacks',
      blocks: [
        {
          heading: 'Lecture 19: Dividends vs buybacks in practice, and stock splits',
          paras: ['A financial manager must decide **when and how** to return cash.', '**Books R Us:** €150,000 cash + €850,000 other assets = €1,000,000 equity; 100,000 shares at €10. It has run out of profitable investments and returns €100,000:'],
          table: {
            columns: ['', 'Cash left', 'Equity', 'Shares', 'Price', 'Shareholders received'],
            rows: [
              ['**A: €1 dividend per share**', '€50,000', '€900,000', '100,000', '€9', '€100,000 cash'],
              ['**B: buy back 10,000 at €10**', '€50,000', '€900,000', '90,000', '€10', '€100,000 cash'],
            ],
          },
          paras: ['With no market imperfections the result is identical.'],
        },
        {
          heading: 'Why it differs in practice',
          list: [
            '**1. Taxation:** capital gains tax (on buybacks) is often lower than income tax (on dividends); in Ireland, 33% CGT vs a 20%/40% marginal income tax rate. So buybacks may suit shareholders better. Tax-exempt investors (e.g. pension funds) are indifferent.',
            '**2. Information content:** a buyback signals that management thinks the **share price is too low**, so the price often rises on the announcement. Starting or changing a dividend also carries information; a **dividend initiation is a landmark** in a firm\'s life.',
            '**3. Flexibility:** a buyback can be one-off or irregular, with no commitment to repeat. Starting or raising a regular dividend is a **long-term commitment**. Buybacks let investors choose whether to take cash; dividends don\'t.',
          ],
        },
        {
          heading: 'Dividends are "sticky"',
          list: [
            'Firms aim for a **long-run payout ratio** but keep dividends fairly constant in the short run.',
            'If a cut is needed for reinvestment, they **flag it early** to soften the market\'s reaction.',
            'Earnings fluctuate far more than dividends.',
          ],
        },
        {
          heading: 'Readings',
          list: [
            '**Covid-19 dividend drought (FT):** firms had become ever more "shareholder friendly", some even **borrowing to pay out**, which eroded their creditworthiness. In Covid they had to cut payouts while governments stepped in: **"privatising the gains, socialising the losses"**.',
            '**European firms cut dividends more readily than executive pay (FT):** a flashpoint for investors such as Schroders and M&G (an **agency** issue).',
            '**The DDM after buybacks:** it can still be used, but earnings per share rise as the share count falls, and buybacks are hard to predict. Instead, discount **free cash flow (DCF)**, then divide the equity value by the number of shares.',
          ],
        },
        {
          heading: 'Stock dividends and stock splits',
          list: [
            '**Stock dividend:** extra shares instead of cash. **Small** if under 20–25% (e.g. a 10% stock dividend gives 10 more shares per 100 held); **large** if over 20–25%.',
            '**Stock split:** the same idea expressed as a ratio. A **2-for-1 split = a 100% stock dividend**. The share price falls in proportion. The usual reason is to bring the price back to a **"more desirable trading range"** (Apple, Tesla).',
            t`**Example:** 10 million shares at \$60 and a 3-for-2 split gives 15 million shares at **\$40** (total value unchanged at \$600m).`,
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'l20',
      title: 'L20 Does dividend policy matter?',
      blocks: [
        {
          heading: 'Lecture 20: Does dividend policy matter?',
          paras: ['**Dividend policy** is the choice between paying dividends or buying back shares, and retaining funds to reinvest. Dividends matter (a share is worth the PV of its dividends), but does their **pattern** matter?'],
          list: [
            '**M&M (1961) dividend irrelevance:** the timing of dividends doesn\'t affect share value; dividends should be a **residual**, paid only after all attractive projects are funded.',
            { label: 'This assumes', items: ['No taxes.', 'No transaction costs.', 'All investors can borrow and lend at the same risk-free rate.', 'All investors have free access to all relevant information.', 'Investors are indifferent between dividends and capital gains.'] },
          ],
        },
        {
          heading: 'Illustration (r = 12%)',
          paras: ['Pay €10,000 a year for two years, or pay €9,000 now, reinvest €1,000 at 12%, and pay €11,120 next year.'],
          list: [
            'Option 1: 10,000/1.12 + 10,000/1.12² = **€16,900.51**',
            'Option 2: 9,000/1.12 + 11,120/1.12² = **€16,900.51**',
            '**Identical:** if reinvested earnings earn the required return, timing doesn\'t matter.',
          ],
        },
        {
          heading: 'Reasons dividend policy may matter in practice',
          list: [
            '**1. Resolution of uncertainty ("bird in the hand"):** dividends now are more certain than future gains or dividends, so the market values near-term dividends more. What matters is **perceived** risk, real or not.',
            '**2. Owner control (agency theory):** high payouts force managers to ask for new money, and raising external capital brings scrutiny of their plans. Shareholders can refuse to buy if they suspect empire-building in negative-NPV projects.',
            { label: '3. Information (signalling): dividends carry information beyond current earnings. Increases signal good long-term prospects; cuts signal bad news', items: [
              '**Edison Brothers (1995):** cut its dividend "to conserve cash for investment"; the price fell, it cut again, eliminated the dividend and went bankrupt. The signal was accurate.',
              'It\'s the **change relative to the expected dividend** that moves the price. Firms cut dividends only if an earnings fall looks long-lasting.',
              '**First dividends can be bad news:** several big US tech firms first paid dividends in 2000–04 and their prices fell, because investors read it as a sign they had run out of growth opportunities.',
            ] },
            { label: '4. Clientele effect', items: [
              'Some investors want **income** (retirees, pension funds), and some institutions can only hold high-payout firms.',
              'Others prefer **reinvestment** (e.g. wealthy middle-aged investors).',
              'This pressures firms to keep a **stable, consistent policy**, and managers target particular clienteles.',
            ] },
            { label: 'Reasons for low dividends', items: ['**The cost of raising external funds:** high payouts mean raising more outside capital, which is costly.', '**Dividend restrictions** in debt contracts.'] },
          ],
        },
        {
          heading: 'A critical eye on finance (end of Lecture 20)',
          list: [
            'Finance is only one part of the picture. The **SDG "wedding cake"**: the economy sits inside society, which sits inside the biosphere, and the biosphere\'s resources are finite.',
            '**Unlimited growth is unsustainable:** the Club of Rome (Meadows et al., 1972) argued for limits on material production. We need a **sufficiency mindset**: "a goal of infinite growth in a finite world makes no sense."',
            '**What finance and economics leave out:** they treat natural resources as unlimited and free; ignore **natural capital** and ecosystem services as factors of production; ignore **unpaid labour** (the caring economy); and ignore both our impact on and our dependence on nature.',
            '**Natural capital accounting:** ecosystem type, extent, condition and services (recreation, clean air, carbon storage, drinking water), then valuing those services. The **CSRD** will require firms to disclose their impacts and dependencies on nature.',
            { label: 'Other problems with finance', items: ['Jargon and simplistic assumptions.', 'Structural imperfections do exist, and behavioural biases are strong.', 'Models try to capture unpredictable, often irrational human behaviour.', 'Future cash flows and risks are best guesses; what\'s left out?'] },
            '**Stakeholders:** prioritising shareholders, especially in the short term, has hurt people with low bargaining power (poor working conditions), the environment (degradation) and society (inequality and political extremes).',
            '**Further reading:** Doughnut Economics (Kate Raworth); Small is Beautiful (E.F. Schumacher).',
          ],
        },
      ],
    },
    /* ================================================================== */
    {
      id: 'formulas',
      title: 'Formula sheet',
      blocks: [
        { paras: [t`Every formula from the module in one place. $r$ = discount rate, $t$ = number of periods, $g$ = growth rate, $T_C$ = corporate tax rate.`] },
        { heading: 'Time value of money (Lectures 2–3)', formula: t`FV = PV(1+r)^t \qquad PV = \frac{FV}{(1+r)^t} \qquad r = \left(\frac{FV}{PV}\right)^{1/t} - 1` },
        { formula: t`PV_{\text{annuity}} = C\,\frac{1-(1+r)^{-t}}{r} \qquad FV_{\text{annuity}} = C\,\frac{(1+r)^t-1}{r} \qquad PV_{\text{annuity due}} = PV_{\text{annuity}}\,(1+r)` },
        { formula: t`PV_{\text{perpetuity}} = \frac{C}{r} \qquad PV_{\text{growing perpetuity}} = \frac{C_1}{r-g}` },
        { formula: t`FV = PV\left(1+\frac{r}{m}\right)^{mt} \qquad FV = PV\,e^{rt} \qquad EAR = \left(1+\frac{r}{m}\right)^m - 1 \qquad (1+R) = (1+r_{\text{real}})(1+h)` },
        {
          heading: 'Bonds (Lectures 4–5)',
          formula: t`P = C\,\frac{1-(1+y)^{-t}}{y} + \frac{\text{Par}}{(1+y)^t} \qquad \text{(semi-annual: use } C/2,\; y/2,\; 2t)`,
          paras: ['Coupon > yield → price **above** par; coupon < yield → price **below** par; coupon = yield → **at** par.'],
        },
        { heading: 'Shares (Lectures 6–7)', formula: t`P_0 = \frac{DIV_1}{r} \;(\text{no growth}) \qquad P_0 = \frac{DIV_1}{r-g} \;(\text{constant growth}) \qquad DIV_1 = DIV_0(1+g)` },
        { formula: t`P_0 = \sum_{t=1}^{H}\frac{DIV_t}{(1+r)^t} + \frac{P_H}{(1+r)^H}, \quad P_H = \frac{DIV_{H+1}}{r-g} \qquad R = \frac{DIV_1 + P_1 - P_0}{P_0}` },
        { heading: 'Capital budgeting (Lectures 8–10)', formula: t`NPV = \sum_{t=0}^{T}\frac{C_t}{(1+r)^t} \qquad 0 = \sum_{t=0}^{T}\frac{C_t}{(1+IRR)^t} \qquad PI = \frac{NPV}{\text{Initial investment}}` },
        {
          formula: t`\text{Operating CF} = (\text{Revenue} - \text{Expenses} - \text{Depreciation})(1-T_C) + \text{Depreciation} \qquad \text{After-tax salvage} = S - T_C(S - \text{Book value})`,
          paras: ['Total cash flow = investment CF + operating CF − change in working capital. **Payback:** years until cumulative cash flow turns positive (**discounted payback:** use PVs).'],
        },
        { heading: 'Risk, return and the cost of capital (Lectures 11–14)', formula: t`\sigma^2 = \frac{1}{N}\sum (r_t - \bar r)^2 \qquad r_p = \sum w_i r_i \qquad r_E = r_f + \beta(r_m - r_f)` },
        { formula: t`r_E = \frac{DIV_1}{P_0} + g \qquad g = \text{plowback} \times ROE \qquad r_P = \frac{DIV_P}{P_0} \qquad r_D = \text{YTM}` },
        { formula: t`WACC = \frac{E}{V}r_E + \frac{P}{V}r_P + \frac{D}{V}r_D(1-T_C) \qquad V = E + P + D \;(\text{market values})` },
        { heading: 'Valuing a firm and capital structure (Lectures 15–16)', formula: t`PV_{\text{firm}} = \sum_{t=1}^{H}\frac{FCF_t}{(1+WACC)^t} + \frac{1}{(1+WACC)^H}\cdot\frac{FCF_{H+1}}{WACC-g}` },
        { formula: t`\text{M\&M II: } r_E = r_A + \frac{D}{E}(r_A - r_D) \qquad \text{with tax: } r_E = r_A + \frac{D}{E}(1-T_C)(r_A - r_D) \qquad V_L = V_U + T_C D` },
        { heading: 'Working capital (Lecture 17)', formula: t`\text{Current ratio} = \frac{CA}{CL} \qquad \text{Quick ratio} = \frac{CA - \text{Inventory}}{CL}` },
        { formula: t`\text{Cash cycle} = \text{Inventory days} + \text{Receivables days} - \text{Payables days}`, paras: ['Manufacturer: raw materials + WIP + finished goods + receivables − payables.'] },
        { heading: 'Payout (Lectures 18–20)', formula: t`\text{Dividend yield} = \frac{DIV}{P} \qquad \text{Payout ratio} = \frac{\text{Dividends}}{\text{Earnings}} = 1 - \text{plowback ratio} \qquad \text{Ex-dividend price} \approx P - DIV(1 - T_{\text{div}})` },
      ],
    },
  ],
};

review.sections = review.sections.map((sec) => ({ ...sec, blocks: sec.blocks.flatMap(inOrder) }));

export default review;
