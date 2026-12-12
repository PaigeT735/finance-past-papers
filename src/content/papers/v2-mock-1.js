import { t } from '../../lib/tag.js';

/**
 * v2 Mock Paper 1: Most likely examination. From "Intro to Finance (BUU22550):
 * Exam intelligence report and five mock papers" (12 December 2026).
 * Questions and answers as written in that report.
 */
export default {
  kind: 'paper',
  group: 'v2',
  id: 'v2-mock-1',
  title: 'v2: Mock 1 · Most likely examination',
  short: 'v2: Mock 1',
  accent: 'competition',
  summary: t`**Purpose:** the closest prediction of the December 2026 paper, modelled on the 2024 and 2025 papers. Q1 is two 20-mark essays (agency; bond prices and yields), then capital budgeting methods and cash flows, debt vs equity and capital structure theories, the standard **WACC calculation** with "why WACC", and dividends with working capital. Sit it in 2 hours with no notes, then open each answer for the key points, **marking scheme** and common mistakes.`,
  meta: [
    ['Header', 'Trinity College Dublin · Arts, Humanities & Social Sciences · Trinity Business School'],
    ['Cohort', 'GB BSL BESS CSB LB Visiting · Senior Fresh · Semester 1 2026/27'],
    ['Paper', "BUU22550 Introduction to Finance · Mock Paper 1 · Dr Martha O'Hagan Luff"],
    ['Format', 'Closed book. TWO hours. Non-programmable calculators are permitted.'],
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
          id: 'v2m1-q1a',
          label: '1(a)',
          marks: 20,
          type: 'essay',
          topics: ['governance', 'firm-objective', 'sustainable-finance'],
          prompt: t`What is meant by agency problems in the context of a company, and why might managers not always act in a way that maximises the long-term value of the firm? Using examples, describe at least four measures that may be used to mitigate these problems, and comment on whether they are likely to be successful.`,
          approach: 'Definition → why it exists → examples of agency behaviour → at least four measures, each with how it helps and whether it works → conclusion.',
          answer: [
            {
              heading: 'Definition',
              list: [
                'In a company, ownership (shareholders, the **principals**) is separated from control (managers, the **agents**).',
                "An agency problem arises when managers pursue their own interests rather than maximising the firm's long-term value.",
                '**Agency costs** = monitoring costs + bonding costs + residual loss.',
              ],
            },
            {
              heading: 'Why it exists',
              list: [
                'Separation of ownership and control.',
                '**Information asymmetry:** managers know more than dispersed shareholders.',
                '**Free-rider problem:** small shareholders have little incentive to monitor.',
                "**Different horizons and risk preferences:** managers' human capital is tied to the firm, so they may be too risk-averse, or too short-termist if paid on annual targets.",
              ],
            },
            {
              heading: 'Examples of agency behaviour',
              list: [
                'Empire building (value-destroying acquisitions).',
                'Perks (corporate jets).',
                'Shirking.',
                'Entrenchment.',
                'Short-termism (cutting R&D to hit EPS targets).',
                'Hoarding free cash flow instead of paying it out.',
                '**The Schoenmaker & Schramade angle:** managers may chase short-term financial value at the expense of social and environmental value, against long-term value creation.',
              ],
            },
            {
              heading: 'At least four mitigating measures, each with an evaluation',
              table: {
                columns: ['Measure', 'How it helps', 'Does it work?'],
                rows: [
                  ['Performance-related pay (shares, options, long-term incentive plans)', 'Aligns pay with shareholder value', 'Partly. Options can encourage risk-taking and short-termism, managers can manipulate the timing, and pay may reward luck. Long vesting and clawbacks help'],
                  ['Board of directors, especially independent non-executives', 'Monitors and can fire the CEO', 'Depends on independence. Boards are often captured by the CEO'],
                  ['Shareholder monitoring and activism (institutional investors, voting, say-on-pay)', 'Large holders have the incentive to monitor', 'Effective when ownership is concentrated; weak with dispersed retail holders and passive funds'],
                  ['Market for corporate control (takeovers)', 'Badly run firms become targets, and managers lose their jobs', 'A credible threat, but takeovers are costly and poison pills entrench managers'],
                  ['Debt and dividends', 'Absorb free cash flow (Jensen); creditors monitor through covenants', 'Effective, but too much debt raises distress costs and debt-equity agency conflicts'],
                  ['Regulation, auditing, disclosure (corporate governance codes)', 'Reduce information asymmetry', 'Necessary but reactive (Enron, Wirecard)'],
                  ['Managerial labour market and reputation', 'Managers protect their career value', 'Weak for managers near retirement'],
                ],
              },
            },
            {
              heading: 'Conclusion',
              paras: 'No single mechanism removes agency costs. A combination reduces them, and the right combination depends on ownership structure.',
            },
            {
              heading: 'Marking scheme (20)',
              table: {
                columns: ['Component', 'Marks'],
                rows: [
                  ['Definition (principal–agent, separation of ownership and control)', '3'],
                  ['Why it exists (asymmetry, free riders, incentives, horizons)', '3'],
                  ['Examples of agency behaviour', '2'],
                  ['4+ mitigating measures, each explained with an example (2 each)', '8'],
                  ['Evaluation: do they work?', '3'],
                  ['Conclusion', '1'],
                ],
              },
            },
          ],
        },
        {
          id: 'v2m1-q1b',
          label: '1(b)',
          marks: 20,
          type: 'essay',
          topics: ['bond-yields', 'equity-bonds', 'macro'],
          prompt: t`The price and yield of a corporate bond fluctuate throughout its life. Explain why this occurs and describe the factors that affect the yield. Why might a firm closely monitor the price at which its bonds trade in the secondary market? Use examples to illustrate your answer.`,
          approach: 'Inverse price–yield relationship → market-wide factors → issuer-specific factors → why firms monitor their bond (and share) prices.',
          answer: [
            {
              heading: 'Why price and yield fluctuate',
              list: [
                'Price and yield move **inversely**: the coupon and face value are fixed, so when the required yield rises, the price falls (and vice versa).',
                'A bond trades at a **premium** if coupon > yield and at a **discount** if coupon < yield.',
                'Its price **pulls to par** as maturity approaches.',
              ],
            },
            {
              heading: 'Market-wide factors',
              list: [
                'Interest rates and central bank policy (e.g. ECB hikes in 2022–23 lowered bond prices).',
                'Inflation expectations (Fisher: higher expected inflation means higher nominal yields).',
                'Economic cycle and risk appetite (flight to safety).',
                'Term structure: longer maturities are more sensitive, i.e. more interest-rate risk.',
              ],
            },
            {
              heading: 'Issuer-specific factors',
              list: [
                'Credit risk and rating changes (a downgrade raises the yield).',
                'Leverage and profitability.',
                'Seniority and security.',
                'Covenants.',
                'Liquidity of the issue.',
                'Call features (callable bonds pay higher yields).',
                'Taxes.',
              ],
            },
            {
              heading: 'Why firms monitor their bond prices',
              list: [
                "The yield is the firm's current cost of debt (the $k_d$ in its WACC) and signals the rate it would pay on new borrowing.",
                "A rising yield signals the market's view of its credit risk, which can affect its rating, covenants and access to finance.",
                'It informs the timing of new issues and of refinancing or calls (refinance when yields fall).',
                "Share prices matter too: a falling share price raises the cost of equity, makes the firm a takeover target, and affects managers' pay and reputation (agency link).",
              ],
            },
            {
              heading: 'Marking scheme (20)',
              table: {
                columns: ['Component', 'Marks'],
                rows: [
                  ['Inverse price–yield relationship, premium/discount, pull to par', '4'],
                  ['Macro factors with examples', '5'],
                  ['Issuer-specific factors with examples', '5'],
                  ['Why firms monitor (cost of debt/WACC, new issues, signalling, ratings)', '5'],
                  ['Structure and use of examples', '1'],
                ],
              },
            },
          ],
          formulas: ['bond-pricing', 'fisher'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'v2m1-q2a',
          label: '2(a)',
          marks: 15,
          type: 'essay',
          topics: ['capital-budgeting'],
          prompt: t`Apart from NPV, describe the different methods that can be used for the purpose of capital budgeting. Why is each used, and what are the drawbacks of each method?`,
          approach: 'For each method: how it works, why it is used, its drawbacks. Finish by comparing with NPV.',
          answer: [
            {
              heading: 'The methods',
              table: {
                columns: ['Method', 'How', 'Why used', 'Drawbacks'],
                rows: [
                  ['IRR', 'The discount rate where NPV = 0; accept if IRR > cost of capital', 'Intuitive % return; no need to choose a rate up front', "Multiple IRRs with non-conventional cash flows; ranking conflicts with NPV for mutually exclusive projects (scale, timing); assumes reinvestment at the IRR; can't handle changing discount rates"],
                  ['Payback', 'Years to recover the initial outlay', 'Simple; measures liquidity and risk; good for cash-constrained firms', 'Ignores the time value of money and cash flows after the cut-off; the cut-off is arbitrary; biased against long-term projects'],
                  ['Discounted payback', 'Payback using discounted cash flows', 'Allows for the time value of money', 'Still ignores later cash flows; arbitrary cut-off'],
                  ['Profitability index', 'PV of future cash flows ÷ initial investment (or NPV ÷ investment)', 'Ranks projects under capital rationing (bang per buck)', 'Fails for mutually exclusive projects of different scale; awkward with multi-period constraints'],
                  ['(Book rate of return)', 'Accounting profit ÷ book assets', 'Easy to compute from accounts', 'Uses accounting, not cash, figures; ignores the time value of money'],
                ],
              },
            },
            { heading: 'Conclusion', paras: 'NPV is theoretically best (it measures value added), but managers use the others as complements.' },
            { heading: 'Marks (15)', paras: '4 methods × 3 marks (how, why, drawbacks) + 3 for comparison with NPV and the conclusion.' },
          ],
          formulas: ['irr', 'payback', 'profitability-index', 'arr'],
        },
        {
          id: 'v2m1-q2b',
          label: '2(b)',
          marks: 15,
          type: 'essay',
          topics: ['cash-flow-estimation', 'capital-budgeting'],
          prompt: t`Which cashflows should and should not be included when calculating the NPV of a potential investment? Give examples in each case.`,
          approach: 'State the incremental principle, then list what to include and what to exclude, each with an example.',
          answer: [
            {
              heading: 'Include (incremental, after-tax cash flows)',
              list: [
                '**Investment flows:** capital expenditure, installation, and the after-tax salvage value (taxed on any gain over book value).',
                '**Operating cash flows:** revenue − costs − tax, plus the depreciation tax shield.',
                '**Working capital:** investment at the start, increases during the project, recovery at the end.',
                '**Opportunity costs:** e.g. the market value of land already owned.',
                '**Side effects:** cannibalisation of existing sales (negative) and complementary sales (positive).',
                '**Inflation** applied consistently to the cash flows.',
                '**Tax effects.**',
              ],
            },
            {
              heading: 'Exclude',
              list: [
                '**Sunk costs** (e.g. market research already paid for).',
                "**Allocated overheads** that don't change in total.",
                '**Financing costs** (interest and dividends), which are already in the discount rate. Including them double-counts.',
                "**Depreciation itself**, which isn't a cash flow. Only its tax shield counts.",
                '**Accounting profit figures** rather than cash.',
              ],
            },
            { heading: 'Marks (15)', paras: '6 includes and 4 excludes, each with an example (about 1.2 marks each), plus 3 for explaining the incremental principle.' },
          ],
          formulas: ['project-cash-flows'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'v2m1-q3a',
          label: '3(a)',
          marks: 15,
          type: 'essay',
          topics: ['equity-bonds', 'capital-structure'],
          prompt: t`What are the pros and cons of investing in debt and equity from the investor's perspective, and of issuing debt and equity from the company's perspective?`,
          approach: 'Four quadrants: investor pros/cons and company pros/cons, for debt and for equity. Link to risk and return, tax and control.',
          answer: [
            {
              heading: 'Pros and cons',
              table: {
                columns: ['', 'Debt', 'Equity'],
                rows: [
                  ['Investor: pros', 'Fixed contractual income; priority in liquidation; lower risk; often secured; covenants protect', "Unlimited upside; voting rights; dividends plus capital growth; residual claim on the firm's value"],
                  ['Investor: cons', 'Capped return; inflation and interest-rate risk; credit (default) risk', 'Highest risk, last in liquidation; dividends are discretionary; volatile'],
                  ['Company: pros', 'Cheaper (lower required return, and interest is tax-deductible); no dilution of control; disciplines managers', 'No obligation to pay; no bankruptcy risk from equity; builds financial slack; suits risky or growth firms'],
                  ['Company: cons', 'Fixed obligations raise financial distress and bankruptcy risk; covenants restrict the firm; increases equity risk', 'Most expensive source; dilutes control and EPS; issuing may signal overvaluation (pecking order); issue costs'],
                ],
              },
            },
            { heading: 'Marks (15)', paras: '4 quadrants × about 3 marks + 3 for linking to risk and return, tax and control.' },
          ],
        },
        {
          id: 'v2m1-q3b',
          label: '3(b)',
          marks: 15,
          type: 'essay',
          topics: ['capital-structure'],
          prompt: t`Describe the Modigliani and Miller theory, the Trade-off Theory and the Pecking Order Theory of capital structure. How might the optimal capital structure differ between a young technology firm and a mature utility company?`,
          approach: 'M&M (with and without tax), trade-off, pecking order, then apply to the two firm types.',
          answer: [
            {
              heading: 'The theories',
              list: [
                "**M&M (1958), no taxes:** in perfect markets the firm's value is independent of its capital structure (Proposition I). The cost of equity rises linearly with leverage, so the WACC stays constant (Proposition II). The \"pie\" doesn't change size.",
                t`**M&M with taxes (1963):** the interest tax shield adds value, $V_L = V_U + tD$, which implies near-100% debt. This is unrealistic.`,
                '**Trade-off theory:** the optimal debt level balances the tax shields against the costs of financial distress (direct bankruptcy costs; indirect costs such as lost customers and suppliers; agency costs of debt such as risk-shifting and underinvestment). It predicts target debt ratios.',
                "**Pecking order (Myers & Majluf):** information asymmetry means firms prefer internal funds → debt → equity as a last resort, because issuing equity signals overvaluation and the share price falls. There's no target ratio; leverage reflects cumulative financing needs. It explains why profitable firms often borrow little.",
              ],
            },
            {
              heading: 'How the optimal structure differs by firm',
              list: [
                '**A young tech firm:** intangible assets, volatile cash flows, high growth options and often no taxable profits mean high distress costs and little use for tax shields, so **low debt** and equity or VC funding.',
                '**A mature utility:** tangible assets, stable regulated cash flows and taxable profits mean low distress costs, so **high debt**.',
                'Financial slack gives flexibility to fund future projects without issuing equity.',
              ],
            },
            { heading: 'Marks (15)', paras: 'M&M 4 (including the tax version) + trade-off 4 + pecking order 4 + application to firm types 3.' },
          ],
          formulas: ['mm-propositions'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'v2m1-q4a',
          label: '4(a)',
          marks: 15,
          type: 'calc',
          topics: ['cost-of-capital'],
          prompt: t`An Irish firm has issued a €40 million bond which is trading at 94; the bond's coupon is 5% and the yield to maturity of the bond is 6%. The yield on risk-free government bonds is 2.5%. The firm has 2,000,000 shares outstanding which are trading at €30 per share. The company's beta is 1.1 and the expected return of the ISEQ Index (a proxy for the market return) is 9%. The firm recently paid a dividend of €1.50 per share, and its dividends are expected to grow at 5% per year indefinitely. The corporate tax rate is 12.5%. Calculate the firm's cost of debt and cost of equity (the cost of equity should be calculated as the average of 2 methods). What is the firm's weighted average cost of capital?`,
          approach: t`Use the **YTM** (6%), not the coupon. Debt at market value (94% of face). "Recently paid" means grow the dividend: $D_1 = D_0(1+g)$. Average the CAPM and DDM.`,
          given: [
            ['Bond', '€40m face, trading at 94, coupon 5%, YTM 6%'],
            [t`$r_f$, $R_m$, $\beta$`, '2.5%, 9% (ISEQ), 1.1'],
            ['Shares', '2,000,000 at €30'],
            [t`$D_0$, $g$`, '€1.50 (recently paid), 5%'],
            [t`$t$`, '12.5%'],
          ],
          working: [
            t`**Step 1. Market values.** Debt: $D = €40m \times 94/100 = €37.6m$. Equity: $E = 2{,}000{,}000 \times €30 = €60m$. $V = D + E = €97.6m$.`,
            t`**Weights:** $W_E = 60/97.6 = 61.48\%$; $W_D = 37.6/97.6 = 38.52\%$.`,
            t`**Step 2. Cost of debt.** Use the yield to maturity, not the coupon: $k_d = 6\%$. After tax: $6\% \times (1 - 0.125) = 5.25\%$.`,
            t`**Step 3. Cost of equity. CAPM:** $k_e = r_f + \beta(R_m - r_f) = 2.5\% + 1.1 \times (9\% - 2.5\%) = 2.5\% + 7.15\% = 9.65\%$`,
            t`**DDM:** the dividend was recently paid, so $D_1 = 1.50 \times 1.05 = €1.575$. $k_e = D_1/P_0 + g = 1.575/30 + 5\% = 5.25\% + 5\% = 10.25\%$`,
            t`**Average:** $(9.65\% + 10.25\%)/2 = 9.95\%$`,
            t`**Step 4. WACC** $= W_E \times k_e + W_D \times k_d(1 - t) = 0.6148 \times 9.95\% + 0.3852 \times 5.25\% = 6.117\% + 2.022\% = 8.14\%$`,
          ],
          result: t`After-tax $k_d$ **5.25%** (pre-tax 6%); $k_e$ **9.95%** (CAPM 9.65%, DDM 10.25%); WACC **8.14%**.`,
          answer: [
            {
              heading: 'Marking scheme (15)',
              table: {
                columns: ['Component', 'Marks'],
                rows: [['Market values and weights', '3'], ['After-tax cost of debt (using the yield)', '3'], ['CAPM', '3'], ['DDM, including growing D0 to D1', '3'], ['Average + WACC', '3']],
              },
            },
          ],
          tips: ['Common mistake: using the coupon (5%) instead of the yield.', 'Common mistake: using the face value (€40m) instead of the market value.', 'Common mistake: forgetting to grow the recently paid dividend to D1.', 'Common mistake: forgetting tax on debt.'],
          formulas: ['wacc', 'capm', 'dividend-growth-cost-of-equity'],
        },
        {
          id: 'v2m1-q4b',
          label: '4(b)',
          marks: 15,
          type: 'essay',
          topics: ['cost-of-capital', 'capital-budgeting', 'valuation'],
          prompt: t`Why do investors and firms calculate a firm's weighted average cost of capital? Should a firm use its WACC to evaluate every new project?`,
          approach: 'Four or more reasons for calculating the WACC, then argue "no" to one rate for every project, with examples and fixes.',
          answer: [
            {
              heading: 'Why calculate WACC',
              list: [
                '**Hurdle rate / discount rate for average-risk projects:** the minimum return needed to satisfy all providers of capital. Positive NPV at the WACC means value is created.',
                '**Valuing the business** by discounting free cash flows at the WACC (DCF), used in M&A and by analysts and investors.',
                '**Performance measurement:** EVA/economic profit = return on capital − WACC.',
                '**Capital structure decisions:** finding the debt mix that minimises the WACC.',
                '**For investors:** the required return as an opportunity cost, to compare with expected returns; regulators use it to set allowed returns for utilities.',
              ],
            },
            {
              heading: 'Same WACC for all projects? No.',
              list: [
                "The WACC reflects the average risk of the firm's existing assets.",
                'A project with different risk needs its own rate, e.g. a utility moving into tech, or a pharma firm entering a new market.',
                'Using one firm-wide rate means the firm accepts too many high-risk projects (their returns look good against a too-low rate) and rejects safe ones. Over time, the firm becomes riskier.',
                "**Fixes:** a project or divisional cost of capital, using betas from pure-play comparable firms, adjusted for leverage; and a different financing mix if the project changes the firm's debt capacity.",
              ],
            },
            { heading: 'Marks (15)', paras: 'Reasons 8 (4 × 2) + the one-rate argument with examples 5 + fixes 2.' },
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
          id: 'v2m1-q5a',
          label: '5(a)',
          marks: 20,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`For what reasons may dividend policy matter, despite Modigliani and Miller's argument that it should be irrelevant? Describe the factors that a firm may take into account when deciding how to return cash to shareholders.`,
          approach: 'M&M benchmark → reasons it matters in reality → factors firms consider → examples.',
          answer: [
            {
              heading: 'M&M benchmark',
              paras: 'In perfect markets (no taxes, transaction costs or information asymmetry; fixed investment policy), dividend policy is irrelevant because investors can create "homemade dividends" by selling shares.',
            },
            {
              heading: 'Why it matters in reality',
              list: [
                '**Information and signalling:** managers know more than investors. A dividend increase signals confidence in future earnings; a cut signals trouble, so prices fall sharply. Firms smooth dividends (Lintner).',
                "**Taxes:** differences between income and capital gains tax rates; the investor's tax status.",
                '**Clienteles:** retirees and pension funds want income; growth investors prefer capital gains. Changing policy upsets the existing clientele.',
                '**Agency costs / free cash flow (Jensen):** paying out cash stops managers wasting it, and it forces firms to raise capital externally and face market scrutiny.',
                '**Bird in the hand / behavioural:** some investors prefer certain cash today; mental accounting.',
                '**Transaction and issue costs:** paying a dividend then issuing equity is costly; selling shares to create homemade dividends costs fees.',
              ],
            },
            {
              heading: 'What firms consider when deciding how to return cash',
              list: [
                'Investment opportunities (residual policy).',
                'Stability and sustainability of earnings.',
                'Liquidity and cash needs (working capital).',
                'Debt covenants and legal limits.',
                'The shareholder base.',
                'Taxes.',
                'Signalling.',
                'Flexibility: buybacks vs cash dividends.',
                "Control (buybacks raise insiders' stakes).",
                'Industry norms.',
              ],
            },
            { heading: 'Examples', paras: "Apple's mix of dividends and buybacks; banks suspending dividends in 2020; utilities as stable payers; Amazon and Alphabet historically paying none." },
            { heading: 'Marks (20)', paras: 'M&M benchmark 3 + reasons it matters 9 (6 × 1.5) + factors 6 + examples and evaluation 2.' },
          ],
          formulas: ['payout-mechanics'],
        },
        {
          id: 'v2m1-q5b',
          label: '5(b)',
          marks: 10,
          type: 'essay',
          topics: ['working-capital'],
          prompt: t`Describe the components of working capital and the potential conflicts for a company when deciding how much of each to hold.`,
          approach: 'Definition, then the conflict in each component, then the overall trade-off.',
          answer: [
            { heading: 'Definition', paras: 'Net working capital = current assets − current liabilities: inventory + receivables + cash − payables.' },
            {
              heading: 'The conflict in each component',
              list: [
                '**Inventory:** high levels avoid stock-outs and lost sales and allow bulk discounts, but tie up cash, incur storage costs and risk obsolescence (JIT vs safety stock).',
                '**Receivables:** generous credit boosts sales but raises bad debts and financing costs.',
                '**Cash:** a buffer for liquidity and opportunities, but earns little (an opportunity cost, and an agency risk).',
                '**Payables:** stretching them is free financing, but loses early-payment discounts and supplier goodwill.',
              ],
            },
            { heading: 'The overall trade-off', paras: 'Liquidity vs profitability. Different departments want different things: sales wants generous credit, production wants high stock, finance wants low working capital.' },
            { heading: 'Marks (10)', paras: 'Definition 2 + 4 components × 1.5 + the trade-off 2.' },
          ],
          formulas: ['working-capital'],
        },
      ],
    },
  ],
};
