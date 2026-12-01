import { t } from '../../lib/tag.js';

/**
 * Mock Examination E — the underrepresented paper: lectures that have never
 * been examined (forms of business, book vs market value, time value of money,
 * rate rises, comparables and DDM, raising equity, social and environmental
 * value, rights issues, distress costs).
 */
export default {
  kind: 'paper',
  group: 'mocks',
  id: 'mock-e',
  title: 'Mock Exam E (never-examined lectures)',
  short: 'Mock E',
  accent: 'production',
  summary: t`**Pushes into the lectures that have never been examined:** the objective of the firm and forms of business (L1), book vs market value (L2), the time value of money (L2–L3), rate rises and asset values, comparables and the DDM (L6–L7), raising equity, carbon costs in NPV (S&S), rights issues and financial distress. Each answer has the full working, a **marking guide** and common mistakes.`,
  meta: [
    ['Status', 'Predicted mock exam (not a real paper), December 2026'],
    ['Format', '2 hours, closed book, non-programmable calculator'],
    ['Rubric', 'Answer Question 1 (compulsory, 40 marks) and TWO of Questions 2–5 (30 marks each). Total 100.'],
  ],
  timing: t`About **48 minutes on Question 1** and **36 minutes on each optional question**.`,
  questions: [
    /* ------------------------------------------------------------------ Q1 */
    {
      number: 1,
      compulsory: true,
      parts: [
        {
          id: 'mocke-q1a',
          label: '1(a)',
          marks: 20,
          type: 'essay',
          topics: ['business-forms', 'firm-objective'],
          prompt: t`A business can be organised as a sole proprietorship, a partnership, a corporation, a co-operative, a B Corporation or a state-owned enterprise. Describe the main features, advantages and disadvantages of these forms of business organisation. Explain how the form of organisation affects (i) the agency problems the business faces and (ii) the objective it is likely to pursue, with reference to the shareholder, stakeholder and integrated models of the firm. Use examples.`,
          approach: 'A comparison table is the most efficient way to cover six forms. Then two short sections: agency problems by form, and objectives by form linked to the three models of the firm (S&S).',
          answer: [
            {
              heading: 'The six forms',
              table: {
                columns: ['Form', 'Main features', 'Advantages', 'Disadvantages', 'Example'],
                rows: [
                  ['Sole proprietorship', 'One owner who runs the business; not a separate legal entity', 'Simple, cheap, owner keeps all profit, full control', '**Unlimited liability**; hard to raise capital; ends with the owner', 'A local café or plumber'],
                  ['Partnership', 'Two or more owners sharing profits, usually under a partnership agreement', 'Pooled skills and capital; simple', 'Unlimited (joint) liability in a general partnership; disputes; limited capital', 'Law and accountancy firms'],
                  ['Corporation (company)', 'Separate legal entity owned by shareholders; limited liability', '**Limited liability**; easy transfer of shares; access to large capital; continuity', 'Separation of ownership and control (agency costs); regulation and disclosure; double taxation of profits in some countries', 'CRH, Ryanair'],
                  ['Co-operative', 'Owned and controlled by members (customers, suppliers or workers), one member one vote', 'Serves members\' needs; democratic; profits shared with members', 'Hard to raise external equity; slow decisions', 'Credit unions; Irish dairy co-ops'],
                  ['B Corporation', 'A company certified (B Lab) for meeting social and environmental standards, with a legal duty to consider stakeholders', 'Commits to purpose; attracts staff, customers and impact investors', 'Certification costs; potential conflict with financial returns; risk of being seen as marketing', 'Patagonia, Ben & Jerry\'s'],
                  ['State-owned enterprise', 'Owned by the government, often a commercial company with public goals', 'Can pursue public policy goals; access to state funding', 'Political interference; soft budget constraints; weaker efficiency incentives', 'ESB, Irish Rail'],
                ],
              },
            },
            {
              heading: '(i) Agency problems by form',
              list: [
                '**Sole proprietor:** owner = manager, so no shareholder–manager agency problem (but problems with lenders and employees remain).',
                '**Partnership:** problems between partners (free-riding on effort), but owners still manage.',
                '**Corporation:** the classic agency problem from separating ownership and control, worst with dispersed shareholders; also shareholder–bondholder conflicts.',
                '**Co-operative:** members may struggle to monitor managers; conflicts between member groups; no share price to discipline managers.',
                '**B Corp:** managers answer to several stakeholders, which can make them **less accountable** ("accountable to everyone, accountable to no one").',
                '**State-owned:** the "principal" is the government acting for citizens; politicians may pursue electoral goals; weak takeover threat and soft budget constraints.',
              ],
            },
            {
              heading: '(ii) Objectives and the models of the firm',
              list: [
                '**Shareholder model:** maximise shareholder value (financial value, FV). Fits most listed corporations.',
                '**Stakeholder model:** balance the interests of employees, customers, suppliers and communities. Fits co-operatives (members first) and state enterprises (public goals).',
                '**Integrated model (S&S):** create **integrated value** = financial value + social value (SV) + environmental value (EV), so the firm is valued for its total impact. B Corps are designed for this; S&S argue all firms should move towards it because unpriced social and environmental effects become financially material over time.',
                '**Evaluation:** form shapes but does not decide objectives: many corporations adopt stakeholder or integrated goals voluntarily, and some co-ops behave like commercial firms.',
              ],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Features, pros and cons of the six forms', '8'], ['Agency problems by form', '5'], ['Objectives linked to the three models (S&S)', '5'], ['Examples and evaluation', '2']] } },
          ],
          tips: ['A table saves time: six forms × four columns covers the "describe" part quickly, leaving time for the analysis.'],
        },
        {
          id: 'mocke-q1b',
          label: '1(b)',
          marks: 20,
          type: 'essay',
          topics: ['firm-objective', 'valuation'],
          prompt: t`Finance focuses on market values and cash flows, whereas accounting focuses on book values and profit. Explain why the market value of a company's equity can differ substantially from its book value, and describe the limitations of accounting data for financial decision-making. Using the market-to-book and price-earnings ratios, explain how investors combine market and accounting information, and what a high or low ratio may indicate. Use examples.`,
          answer: [
            {
              heading: 'Why market value ≠ book value',
              list: [
                '**Book value** = assets minus liabilities in the balance sheet, mostly at historic cost less depreciation. It looks **backwards**.',
                '**Market value** = share price × shares: what investors will pay today for the **future cash flows**. It looks **forwards**.',
                { label: 'Reasons they differ', items: ['**Intangibles** not on the balance sheet: brands, patents, software, staff skills, customer networks (e.g. tech firms trade at many times book value).', '**Growth opportunities** with positive NPV not yet undertaken.', '**Historic cost**: assets bought long ago (land, buildings) may be worth far more or less today.', '**Risk and expectations**: market values change with interest rates and sentiment; book values do not.', '**Losses not yet recognised**: a firm whose assets earn below the cost of capital can trade **below** book (e.g. many European banks after 2008).'] },
              ],
            },
            {
              heading: 'Limitations of accounting data',
              list: ['Profit ≠ cash flow: accruals, depreciation choices and working capital timing.', 'Historic cost and conservatism: internally created intangibles are expensed, not capitalised.', 'Accounting choices (depreciation methods, provisions, revenue recognition) let managers smooth or manage earnings.', 'Ignores the time value of money and risk.', 'Backward-looking and periodic (annual or quarterly).', 'Fraud risk (Enron, Wirecard).'],
            },
            {
              heading: 'Combining the two: M/B and P/E',
              table: {
                columns: ['Ratio', 'Formula', 'High may indicate', 'Low may indicate'],
                rows: [
                  ['Market-to-book (M/B)', 'Market value of equity ÷ book value of equity', 'Valuable intangibles and growth; returns well above the cost of capital (e.g. Apple, Microsoft); or overvaluation', 'Assets earning below the cost of capital, expected losses, undervaluation (value stock), or hidden problems (banks after 2008)'],
                  ['Price-earnings (P/E)', 'Share price ÷ earnings per share', 'High expected growth, low risk, low interest rates (e.g. tech growth firms); or temporarily depressed earnings; or a bubble', 'Low growth, high risk, mature or cyclical firms (e.g. banks, oil companies), or market pessimism'],
                ],
              },
            },
            {
              heading: 'Using them well',
              list: ['Investors use these ratios to compare firms in the same industry (comparables) and to judge whether a share is cheap or expensive relative to its accounting fundamentals.', 'Ratios must be interpreted with care: low earnings can make P/E very high, and negative earnings make it meaningless.'],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Why market and book values differ, with examples', '6'], ['Limitations of accounting data', '5'], ['M/B: meaning, high vs low', '4'], ['P/E: meaning, high vs low', '4'], ['Use of examples', '1']] } },
          ],
          formulas: ['comparables'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'mocke-q2a',
          label: '2(a)',
          marks: 15,
          type: 'calc',
          topics: ['time-value'],
          prompt: t`The Kilkenny Arts Foundation faces several financial decisions. Use an interest rate of 6% a year unless told otherwise. **(i)** A donor offers either €250,000 today or €18,000 a year forever, with the first payment in one year. Which should the Foundation accept? **(ii)** A second donor offers €15,000 in one year's time, growing at 2% a year forever. What is this gift worth today? **(iii)** The Foundation borrows €20,000 to buy equipment. The loan is repaid in equal monthly instalments over 5 years at an annual percentage rate (APR) of 6%, compounded monthly. Calculate the monthly repayment and the effective annual rate. **(iv)** How long will it take money invested at 6% a year to double?`,
          working: [
            t`**(i) Perpetuity:** $PV = \dfrac{C}{r} = \dfrac{18{,}000}{0.06} = €300{,}000 > €250{,}000$ → accept the perpetuity`,
            t`**(ii) Growing perpetuity:** $PV = \dfrac{C_1}{r - g} = \dfrac{15{,}000}{0.06 - 0.02} = €375{,}000$`,
            t`**(iii) Monthly rate and periods:** $r = 6\%/12 = 0.5\%$, $n = 60$`,
            t`**Payment:** $C = \dfrac{PV \cdot r}{1 - (1+r)^{-n}} = \dfrac{20{,}000 \times 0.005}{1 - 1.005^{-60}} = \dfrac{100}{0.25863} = €386.66$`,
            t`**EAR:** $(1.005)^{12} - 1 = 6.17\%$`,
            t`**(iv) Doubling time:** $1.06^t = 2 \Rightarrow t = \dfrac{\ln 2}{\ln 1.06} = 11.9$ years (rule of 72: $72/6 = 12$)`,
          ],
          result: t`(i) Perpetuity worth **€300,000**: accept it. (ii) **€375,000**. (iii) **€386.66 a month**, EAR **6.17%**. (iv) **≈ 11.9 years**.`,
          answer: [
            { heading: 'Points to note', list: ['(i) assumes the donor will reliably pay forever: the perpetuity carries more risk than cash today, so a cautious Foundation might discount it at more than 6%. At 7.2% the two offers would be equal.', '(iii) The EAR exceeds the APR because interest is charged monthly on interest already added.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Perpetuity and decision', '3'], ['Growing perpetuity', '3'], ['Monthly payment (formula, r and n)', '4'], ['EAR', '2'], ['Doubling time', '3']] } },
          ],
          tips: ['Common mistakes: using 6% and 5 periods for a monthly loan; using C₀ instead of C₁ in a growing perpetuity.'],
          formulas: ['time-value', 'ear-annuity-payment'],
        },
        {
          id: 'mocke-q2b',
          label: '2(b)',
          marks: 15,
          type: 'essay',
          topics: ['macro', 'bond-yields', 'valuation'],
          prompt: t`Between 2022 and 2023 the European Central Bank raised its interest rates from below zero to 4%. Explain why rising interest rates reduce the value of financial assets. Why do the prices of long-term bonds and of "growth" shares (companies whose cash flows lie far in the future) typically fall by more than those of short-term bonds and mature "income" shares? Use examples.`,
          answer: [
            { heading: 'Why rising rates reduce asset values', list: [t`Every asset is worth the present value of its future cash flows: $PV = \sum \frac{C_t}{(1 + r)^t}$.`, 'Higher central bank rates raise the risk-free rate, so investors require higher returns on all assets (CAPM: $r_E = r_f + \\beta \\times MRP$).', 'Higher discount rates mean lower present values, even if expected cash flows are unchanged.', 'Higher rates may also reduce expected cash flows (slower growth, higher interest costs for firms).'] },
            {
              heading: 'Why long and "growth" assets fall more: duration',
              list: [
                'The further away a cash flow, the more times it is discounted, so its PV is far more sensitive to the rate: $1/(1+r)^{30}$ moves much more than $1/(1+r)^{1}$.',
                { label: 'Bonds', items: ['A 2-year bond gets its money back soon; a 30-year bond is locked in at a low coupon for decades. Example: a 30-year bond with a 1% coupon falls by roughly 40% if its yield rises from 1% to 3%, while a 2-year bond falls by about 4%.', 'Example: long-dated government bonds issued at very low yields lost a large share of their value in 2022.'] },
                { label: 'Shares', items: ['**Growth shares** (tech, biotech) have little cash today and most of their value in distant cash flows, so they behave like long-duration bonds (e.g. the Nasdaq fell about a third in 2022).', '**Income shares** (utilities, consumer staples) pay steady cash now, so a larger share of their value is near-term and less affected.', 'In the Gordon model $P = D_1/(r - g)$, a high $g$ makes $r - g$ small, so a rise in $r$ has a large proportional effect.'] },
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['PV logic: higher discount rate lowers value', '4'], ['Bonds: maturity/duration with example', '4'], ['Growth vs income shares with example', '5'], ['Link to 2022–23 ECB rises', '2']] } },
          ],
          formulas: ['bond-pricing', 'gordon-growth', 'time-value'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'mocke-q3a',
          label: '3(a)',
          marks: 10,
          type: 'calc',
          topics: ['valuation', 'raising-equity'],
          prompt: t`Wild Atlantic Foods Ltd, a private company, is preparing for a possible stock market listing. It has net income of €8 million, EBITDA of €20 million, net debt of €30 million and 4 million shares. Comparable listed food companies trade on an average P/E ratio of 14 and an average EV/EBITDA multiple of 8. Estimate the value per share of Wild Atlantic Foods using each multiple. Why do the two estimates differ, and why is EV/EBITDA often preferred to the P/E ratio?`,
          working: [
            t`**P/E:** equity $= 14 \times 8m = €112m$; per share $= 112/4 = €28.00$`,
            t`**EV/EBITDA:** $EV = 8 \times 20m = €160m$; equity $= EV - \text{net debt} = 160 - 30 = €130m$; per share $= €32.50$`,
          ],
          result: t`**€28.00** (P/E) vs **€32.50** (EV/EBITDA).`,
          answer: [
            { heading: 'Why they differ', list: ['The multiples capture different things: P/E uses profit after interest, tax and depreciation; EV/EBITDA uses operating cash profit before them.', 'Differences in **leverage**, tax position and depreciation between Wild Atlantic and the comparables change net income relative to EBITDA.', 'Comparable firms are never identical (size, growth, risk), and an average multiple hides a wide range.'] },
            { heading: 'Why EV/EBITDA is often preferred', list: ['It is **capital-structure neutral**: EV values the whole firm before deciding how it is financed, so firms with different debt levels can be compared.', 'Less affected by different depreciation policies and tax rates.', 'Works when net income is negative or distorted by one-off items.', 'But: EBITDA ignores capital spending and tax, so it can flatter capital-heavy firms.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['P/E valuation', '2'], ['EV/EBITDA valuation with net debt subtracted', '3'], ['Why they differ', '2'], ['Why EV/EBITDA preferred (with a limitation)', '3']] } },
          ],
          tips: ['Common mistake: dividing EV by shares without subtracting net debt.'],
          formulas: ['comparables'],
        },
        {
          id: 'mocke-q3b',
          label: '3(b)',
          marks: 10,
          type: 'calc',
          topics: ['valuation'],
          prompt: t`**(b)** Sligo Software plc is expected to pay a dividend of €1.20 per share next year. Dividends are expected to grow at 6% a year indefinitely, and shareholders require a return of 10%. **(i)** What is the intrinsic value of a Sligo Software share? **(ii)** The shares currently trade at €27. Are they over- or undervalued, and what should an investor do? **(iii)** What return would an investor expect to earn by buying at €27? Split your answer into the dividend yield and the capital gains yield.`,
          working: [
            t`**(i) Gordon growth:** $P_0 = \dfrac{D_1}{r - g} = \dfrac{1.20}{0.10 - 0.06} = €30.00$`,
            t`**(ii)** Market €27 < intrinsic €30 → **undervalued**: buy (if you trust the forecasts)`,
            t`**(iii)** $r = \dfrac{D_1}{P_0} + g = \dfrac{1.20}{27} + 6\% = 4.44\% + 6\% = 10.44\%$`,
          ],
          result: t`Intrinsic value **€30**; undervalued at €27; expected return **10.44%** = 4.44% dividend yield + 6% capital gains yield.`,
          answer: [
            { heading: 'Comment', list: ['Buying at €27 earns 10.44%, more than the 10% required for the risk, which is what "undervalued" means.', 'The valuation is very sensitive to g and r: at g = 5% the value would be only €24. The "mispricing" may simply reflect the market using a different growth or risk estimate.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Gordon value', '3'], ['Over/undervalued and action', '2'], ['Expected return split into two yields', '3'], ['Comment on sensitivity', '2']] } },
          ],
          formulas: ['gordon-growth', 'plowback-growth'],
        },
        {
          id: 'mocke-q3c',
          label: '3(c)',
          marks: 10,
          type: 'essay',
          topics: ['raising-equity'],
          prompt: t`**(c)** Describe the sources of equity finance available to a young company as it grows, from angel investors to an initial public offering. Why are IPOs often underpriced, and why might a successful company choose to stay private?`,
          answer: [
            { heading: 'Sources as the company grows', list: ['**Founders, family and friends:** the first money.', '**Angel investors:** wealthy individuals investing small amounts early, often bringing advice and contacts.', '**Venture capital:** funds investing in stages (seed, Series A, B, …) in return for equity, board seats and control rights; they expect a few big winners.', '**Private equity / growth equity:** larger investments in more mature private firms.', '**Initial public offering (IPO):** selling shares to the public and listing on a stock exchange; access to much larger capital and a liquid market for existing investors to sell.', 'After listing: **seasoned equity offerings (SEOs)** and rights issues.'] },
            { heading: 'Why IPOs are underpriced', list: ['On average, IPO shares rise on the first day of trading, so issuers "leave money on the table".', '**Winner\'s curse / information asymmetry:** uninformed investors get more of the bad issues, so they need a discount on average to take part.', '**Rewarding informed investors** for revealing demand during book-building.', '**Reducing legal risk** and creating a good first impression and analyst coverage.', 'Example: LinkedIn\'s 2011 IPO more than doubled on its first day; Facebook\'s 2012 IPO, by contrast, was priced high and fell.'] },
            { heading: 'Why stay private', list: ['Plenty of private and venture money is available.', 'Avoid the costs of listing: fees, disclosure, quarterly reporting and short-term market pressure.', 'Keep founder control and confidentiality.', 'Example: large "unicorns" such as SpaceX have raised billions privately for years.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Stages of equity finance', '4'], ['Reasons for IPO underpricing', '3'], ['Reasons to stay private', '3']] } },
          ],
          formulas: ['equity-issues'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'mocke-q4a',
          label: '4(a)',
          marks: 15,
          type: 'calc',
          topics: ['capital-budgeting', 'sustainable-finance'],
          prompt: t`Shannon Cement plc is evaluating an upgrade to one of its kilns. Excluding any carbon costs, the upgrade has an NPV of €4.0 million at the company's 8% cost of capital. The upgraded kiln will emit 40,000 tonnes of CO₂ a year for 10 years, starting in year 1. There is a 70% probability that the government introduces a carbon tax of €50 per tonne from year 1. The carbon tax would be deductible against the 25% corporate tax rate. **(i)** What is the NPV of the upgrade if the carbon tax is introduced? **(ii)** What is the expected NPV of the upgrade? **(iii)** A low-carbon version of the upgrade would cost an extra €2 million today but would cut emissions by 80%. Calculate its NPV if the carbon tax is introduced, and its expected NPV. Which version should Shannon Cement choose, and why?`,
          working: [
            t`**After-tax carbon cost a year:** $40{,}000 \times €50 \times (1 - 0.25) = €1.5m$`,
            t`**Annuity factor, 10 years at 8%:** $\dfrac{1 - 1.08^{-10}}{0.08} = 6.7101$; PV of carbon cost $= 1.5 \times 6.7101 = €10.07m$`,
            t`**(i) NPV with the tax:** $4.0 - 10.07 = -€6.07m$`,
            t`**(ii) Expected NPV:** $0.3(4.0) + 0.7(-6.07) = 4.0 - 0.7 \times 10.07 = -€3.05m$`,
            t`**(iii) Low-carbon:** emissions 8,000 t; after-tax carbon cost $= 0.3m$ a year, PV $= 0.3 \times 6.7101 = €2.01m$`,
            t`**Low-carbon NPV with the tax:** $4.0 - 2.0 - 2.01 = -€0.01m$; **without the tax:** $4.0 - 2.0 = €2.0m$`,
            t`**Low-carbon expected NPV:** $0.3(2.0) + 0.7(-0.01) = +€0.59m$`,
          ],
          result: t`Standard: NPV **−€6.07m** with the tax, expected **−€3.05m**. Low-carbon: **≈ −€0.01m** with the tax, **€2.0m** without, expected **+€0.59m**. **Choose low-carbon.**`,
          answer: [
            { heading: 'Why low-carbon', list: ['Its expected NPV is positive while the standard upgrade\'s is strongly negative.', 'It is far less exposed to carbon policy: the worst case is roughly break-even, against a €6m loss.', 'The extra €2m works like **insurance** against a likely carbon price; carbon prices tend to rise over time, which would strengthen the case further.', 'It also creates environmental value (lower emissions) that S&S argue firms should count.', 'A traditional NPV that ignores carbon (€4m) would have chosen the worse project.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['After-tax annual carbon cost', '2'], ['Annuity factor and PV', '3'], ['NPV with the tax', '2'], ['Expected NPV (standard)', '2'], ['Low-carbon NPVs and expected NPV', '4'], ['Choice with reasons', '2']] } },
          ],
          tips: ['Common mistakes: forgetting the 25% tax deduction; using 80% instead of 20% of emissions for the low-carbon version.'],
          formulas: ['internalising-externalities', 'time-value', 'npv'],
        },
        {
          id: 'mocke-q4b',
          label: '4(b)',
          marks: 15,
          type: 'essay',
          topics: ['sustainable-finance', 'capital-budgeting'],
          prompt: t`**(b)** Schoenmaker & Schramade argue that social and environmental value that is not reflected in market prices can become material to a company's financial value over time. Explain how this happens, and discuss the advantages and the difficulties of including social and environmental value in investment decisions. Use examples.`,
          answer: [
            { heading: 'How externalities become financially material ("internalisation")', list: ['**Regulation and taxes:** carbon taxes, emissions trading, pollution limits turn environmental costs into cash costs (as in part (a)).', '**Litigation and fines:** e.g. Volkswagen\'s emissions scandal cost it tens of billions of euros.', '**Consumers and reputation:** customers switch away from firms seen as harmful; brands gain from sustainability.', '**Employees:** talent prefers responsible employers.', '**Investors and lenders:** higher cost of capital for high-risk sectors; exclusions; green bonds at lower rates.', '**Physical effects:** climate damage to assets and supply chains.', '**Technology:** clean alternatives make polluting assets obsolete ("stranded assets").', 'S&S: the transition from FV only to **integrated value (FV + SV + EV)**; what is "external" today may be internal tomorrow.'] },
            { heading: 'Advantages', list: ['Better long-term decisions: avoids projects that look profitable only because their costs fall on others.', 'Reduces exposure to future regulation and stranded assets (part (a)).', 'Can lower the cost of capital and attract investors and staff.', 'Creates value for society, matching the integrated model of the firm.'] },
            { heading: 'Difficulties', list: ['**Measurement:** how to put a value on social and environmental effects (what carbon price? what value for biodiversity or community health?).', '**Uncertainty and timing:** if and when costs will be internalised.', '**Trade-offs and accountability:** whose values count; managers may use vague social goals to excuse poor financial results.', '**Greenwashing** and inconsistent ESG ratings.', '**Competitive pressure:** rivals who ignore externalities may undercut prices in the short run.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Mechanisms of internalisation with examples', '6'], ['Advantages', '4'], ['Difficulties', '4'], ['Link to S&S integrated value', '1']] } },
          ],
          formulas: ['internalising-externalities'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'mocke-q5a',
          label: '5(a)',
          marks: 15,
          type: 'calc',
          topics: ['raising-equity'],
          prompt: t`Clare Cables plc has 10 million shares trading at €5.00. To fund an expansion, it announces a 1-for-4 rights issue at €4.00 per share. **(i)** How much will the rights issue raise? **(ii)** Calculate the theoretical ex-rights price and the value of a right. **(iii)** Show that a shareholder who owns 400 shares is equally well off whether she takes up her rights or sells them, and calculate how much she loses if she does neither. **(iv)** Why are rights issues usually priced at a discount, and why do share prices often fall when a company announces that it will issue new equity?`,
          working: [
            t`**(i) New shares:** $10m / 4 = 2.5m$; raised $= 2.5m \times €4 = €10m$`,
            t`**(ii) TERP:** $\dfrac{10m \times 5 + 2.5m \times 4}{12.5m} = \dfrac{50 + 10}{12.5} = €4.80$`,
            t`**Value of a right:** $4.80 - 4.00 = €0.80$ per new share, i.e. $0.80/4 = €0.20$ per existing share`,
            t`**(iii) Before:** $400 \times 5 = €2{,}000$. She is entitled to 100 new shares.`,
            t`**Take up:** pay $100 \times 4 = €400$; hold 500 shares worth $500 \times 4.80 = €2{,}400$; net $2{,}400 - 400 = €2{,}000$ ✓`,
            t`**Sell the rights:** $400 \times 4.80 + 100 \times 0.80 = 1{,}920 + 80 = €2{,}000$ ✓`,
            t`**Do nothing:** $400 \times 4.80 = €1{,}920$: she **loses €80** (the value of the rights)`,
          ],
          result: t`Raises **€10m**; TERP **€4.80**; right worth **€0.80** per new share (€0.20 per old share). Take up or sell: **€2,000**; do nothing: **€1,920** (loses €80).`,
          answer: [
            { heading: '(iv) Why a discount, and why prices fall on announcement', list: ['**Discount:** ensures the issue succeeds even if the share price falls before the offer closes; with rights, the discount does not harm existing shareholders because they receive the rights (it is a transfer to themselves).', '**Price falls on announcement:** asymmetric information (Myers & Majluf, "lemons"): managers are more likely to issue equity when they think shares are overvalued, so investors read an issue as bad news. Also possible dilution of EPS, issue costs, and doubts about how the money will be used (agency).', 'This is the basis of the **pecking order**: firms prefer internal funds and debt before new equity.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Amount raised', '1'], ['TERP', '3'], ['Value of a right', '2'], ['Three outcomes for the shareholder', '4'], ['Why a discount', '2'], ['Why prices fall (signalling/pecking order)', '3']] } },
          ],
          tips: ['Common mistake: thinking the discount makes existing shareholders worse off. It only hurts those who ignore their rights.'],
          formulas: ['equity-issues'],
        },
        {
          id: 'mocke-q5b',
          label: '5(b)',
          marks: 15,
          type: 'essay',
          topics: ['capital-structure'],
          prompt: t`**(b)** Explain the direct and indirect costs of financial distress, giving examples. How do these costs, together with the tax advantage of debt, determine a company's optimal capital structure under the trade-off theory? Why might the importance of distress costs differ between, for example, a software company and an electricity utility?`,
          answer: [
            { heading: 'Costs of financial distress', list: [
              { label: 'Direct costs', items: ['Legal, accounting and administrators\' fees in bankruptcy or examinership; typically a small share of firm value for large firms but larger for small ones.', 'Example: the fees in Lehman Brothers\' bankruptcy ran to billions of dollars.'] },
              { label: 'Indirect costs (usually larger)', items: ['**Lost customers:** buyers avoid firms that may not honour warranties or deliver (e.g. airlines near bankruptcy lose bookings; car buyers avoid failing brands).', '**Suppliers** demand cash on delivery; **key staff** leave.', '**Fire sales** of assets below value.', '**Management distraction.**', '**Agency costs of distress:** risk shifting (gambling for resurrection) and under-investment (debt overhang).'] },
            ] },
            { heading: 'The trade-off theory', list: [t`$V_L = V_U + PV(\text{tax shield}) - PV(\text{distress costs})$.`, 'At low debt, extra borrowing adds tax savings with little distress risk, so value rises.', 'As debt grows, the probability of distress and its expected cost rise faster.', 'The **optimal** debt level is where the marginal tax benefit equals the marginal expected distress cost: firm value peaks and WACC is at its minimum.'] },
            { heading: 'Software company vs electricity utility', table: { columns: ['Factor', 'Software company', 'Electricity utility'], rows: [['Assets', 'Intangible (code, people, customers): value disappears in distress', 'Tangible (power plants, networks): keep their value, good collateral'], ['Cash flows', 'Volatile, growth-dependent', 'Stable, often regulated'], ['Indirect distress costs', 'High: customers fear lost support; staff leave', 'Low: customers keep buying electricity'], ['Taxable profits', 'May be low early on', 'Steady, so tax shields are valuable'], ['Optimal debt', '**Low**', '**High**']] } },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Direct costs with example', '3'], ['Indirect costs with examples', '4'], ['Trade-off theory and optimum', '4'], ['Software vs utility comparison', '4']] } },
          ],
          formulas: ['mm-propositions'],
        },
      ],
    },
  ],
};
