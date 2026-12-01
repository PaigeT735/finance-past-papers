import { t } from '../../lib/tag.js';

/**
 * Predicted Paper F — the breadth paper. Laid out like December 2024:
 * familiar topics from angles the papers haven't used yet, plus a CAPM
 * calculation and a WACC that uses a recently paid dividend.
 */
export default {
  kind: 'paper',
  group: 'mocks',
  id: 'mock-f',
  title: 'Mock Exam F (breadth)',
  short: 'Mock F',
  accent: 'oligopoly',
  summary: t`**Laid out like December 2024.** Familiar topics asked from angles the papers haven't used yet: free cash flow and agency, financing working capital, a **CAPM and portfolio beta calculation**, M&M with and without tax, debt ratios across industries, IRR vs NPV, signalling and clienteles, and a **WACC with a recently paid dividend** (the December 2024 trap). Each answer has the full working, a **marking guide** and common mistakes.`,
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
          id: 'mockf-q1a',
          label: '1(a)',
          marks: 20,
          type: 'essay',
          topics: ['governance', 'capital-structure', 'dividends'],
          prompt: t`What is meant by the agency costs of free cash flow? Explain how borrowing and paying dividends can reduce these costs, and discuss any drawbacks. Use examples.`,
          approach: 'Define free cash flow and why it creates an agency problem (Jensen, 1986). Then two mechanisms, each with how it works, an example and drawbacks. Finish with an evaluation of when each suits a firm.',
          answer: [
            {
              heading: 'Free cash flow and its agency costs',
              list: [
                '**Free cash flow (FCF):** cash left over after funding all positive-NPV projects.',
                '**Jensen (1986):** managers prefer to keep this cash rather than return it, because a bigger firm brings higher pay, status, power and a cushion against failure.',
                '**Agency costs:** the value lost when managers spend FCF on **negative-NPV** uses: empire-building acquisitions, unprofitable diversification, perks, excess staff, or simply hoarding cash that earns little.',
                'The problem is worst in **mature, cash-rich firms with few growth opportunities** (e.g. oil companies in the 1980s over-investing in exploration while oil prices fell; tobacco firms diversifying into unrelated businesses).',
                'Examples of value destroyed: AOL–Time Warner (2000) and RBS–ABN AMRO (2007), where cash-rich or overconfident managers overpaid for acquisitions.',
              ],
            },
            {
              heading: 'How borrowing reduces these costs',
              list: [
                '**Commits future cash:** interest and principal must be paid, so managers cannot waste the cash. Unlike dividends, debt payments cannot be cut without default ("bonding" managers\' promise to pay out).',
                '**Lender monitoring and covenants:** banks and bondholders check performance and restrict further borrowing, acquisitions and asset sales.',
                '**Threat of bankruptcy** gives managers a strong incentive to run the firm efficiently.',
                'Example: **leveraged buyouts** (e.g. KKR\'s RJR Nabisco buyout, 1989) loaded mature firms with debt, forcing cost cuts and sales of non-core businesses; operating performance typically improved.',
              ],
            },
            {
              heading: 'How paying dividends reduces these costs',
              list: [
                'Returning surplus cash to shareholders removes it from managers\' control.',
                'If managers later need money for a project, they must raise it externally, which subjects them to the **scrutiny of capital markets** (Easterbrook, 1984).',
                'Regular, rising dividends act as a commitment: cuts are punished by the market, so managers are reluctant to waste the cash needed to pay them.',
                'Buybacks do the same, more flexibly.',
                'Example: activist investors have pushed cash-rich firms (e.g. Apple in 2013) to return cash through dividends and buybacks.',
              ],
            },
            {
              heading: 'Drawbacks',
              list: [
                { label: 'Of debt', items: ['**Financial distress costs** if cash flows fall (direct legal costs; indirect costs such as lost customers and staff). Many LBO firms later failed (e.g. Debenhams, Toys "R" Us).', '**Under-investment / debt overhang:** managers pass up good projects because the gains go to lenders.', '**Risk shifting:** near default, shareholders gain from gambling with lenders\' money.', 'Less flexibility to respond to opportunities or downturns.'] },
                { label: 'Of dividends', items: ['May leave the firm short of cash for good projects, forcing costly external finance (issue costs, underpricing).', '**Tax:** dividends are often taxed more heavily than capital gains for individual investors.', 'Dividends are discretionary: managers can cut them, so the commitment is weaker than debt.', 'Cutting a dividend later sends a strong negative signal.'] },
              ],
            },
            {
              heading: 'Evaluation',
              list: ['Both tools suit **mature, stable, cash-generating** firms (utilities, consumer staples), where FCF is large and growth opportunities few.', 'They are harmful for **growth firms** with many positive-NPV projects and volatile cash flows, which should retain cash.', 'They complement other governance mechanisms (independent boards, performance pay, takeovers).'],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Definition of FCF and Jensen\'s agency argument', '4'], ['Examples of agency costs of FCF', '2'], ['How debt reduces them (with example)', '4'], ['How dividends reduce them (with example)', '4'], ['Drawbacks of each', '4'], ['Evaluation (which firms)', '2']] } },
          ],
          tips: ['Name **Jensen (1986)**: the free cash flow hypothesis is his. It earns credibility marks quickly.'],
          formulas: ['mm-propositions', 'payout-mechanics'],
        },
        {
          id: 'mockf-q1b',
          label: '1(b)',
          marks: 20,
          type: 'essay',
          topics: ['working-capital'],
          prompt: t`Describe the conservative and aggressive approaches to financing working capital. What are the trade-offs between them, and which might suit a seasonal business such as a toy retailer?`,
          approach: 'Start with **permanent** vs **temporary** (fluctuating) current assets, then the matching, conservative and aggressive policies. A small diagram (assets over time, with the financing line) earns marks.',
          answer: [
            {
              heading: 'Background: permanent and temporary current assets',
              list: [
                '**Permanent current assets:** the minimum level of inventory, receivables and cash the firm always needs, even in its quietest period.',
                '**Temporary (fluctuating) current assets:** the extra working capital needed at peak times (e.g. stock before Christmas).',
                '**Funding sources:** long-term finance (equity, long-term debt) is more expensive but safe; short-term finance (overdrafts, short-term loans, trade credit) is cheaper but must be renewed often.',
              ],
            },
            {
              heading: 'The three approaches',
              table: {
                columns: ['Approach', 'How it finances working capital', 'Cost', 'Risk'],
                rows: [
                  ['**Matching (moderate)**', 'Long-term finance for non-current assets and permanent current assets; short-term finance for temporary current assets', 'Medium', 'Medium'],
                  ['**Conservative**', 'Long-term finance for all permanent assets **and some or all** temporary current assets; spare cash invested short term in quiet periods', '**Higher**: long-term rates usually above short-term; paying for funds not always needed', '**Lower**: little refinancing risk; strong liquidity'],
                  ['**Aggressive**', 'Short-term finance for all temporary **and part of the permanent** current assets (even some non-current assets)', '**Lower**: short-term finance is usually cheaper', '**Higher**: frequent refinancing; exposed to rate rises and to banks withdrawing credit'],
                ],
              },
            },
            {
              heading: 'The trade-offs',
              list: [
                '**Profitability vs liquidity/risk:** aggressive policies cut financing costs and raise returns, but increase the risk of being unable to pay bills or roll over loans.',
                '**Refinancing risk:** short-term loans must be renewed; in a credit crunch (2008) or rate spike (2022–23) they may be withdrawn or become expensive.',
                '**Interest-rate risk:** short-term borrowing is repriced frequently.',
                '**Flexibility:** short-term finance can be repaid when not needed; long-term finance may sit idle.',
                'The choice depends on the firm\'s risk appetite, the stability of its cash flows, its access to credit, and the shape of the yield curve.',
              ],
            },
            {
              heading: 'A seasonal toy retailer',
              list: [
                'Its working capital needs are highly **seasonal**: it builds up stock from September to November, sells most of it in December, and its suppliers want paying before Christmas cash comes in.',
                '**Fully conservative** would mean paying long-term interest all year on funds needed for only a few months: expensive.',
                '**Fully aggressive** would mean financing even its permanent stock with short-term borrowing: dangerous if Christmas sales disappoint (unsold stock, unable to repay). Toys "R" Us collapsed partly under heavy debt and weak sales.',
                '**Best fit: the matching approach**, perhaps leaning slightly conservative: long-term finance for permanent stock and the store base; a **seasonal overdraft or revolving credit facility** for the pre-Christmas build-up, repaid in January from sales.',
                'It should also use supplier credit (negotiate longer terms or sale-or-return for seasonal lines) and keep a buffer in case sales disappoint.',
              ],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Permanent vs temporary current assets', '3'], ['Conservative approach described', '3'], ['Aggressive approach described', '3'], ['Matching approach', '2'], ['Trade-offs (cost vs risk, refinancing, rates)', '5'], ['Application to a seasonal toy retailer', '4']] } },
          ],
          tips: ['Common mistake: confusing working-capital **financing** policy (how it is funded) with working-capital **investment** policy (how much is held). This question asks about financing.'],
          formulas: ['working-capital'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'mockf-q2a',
          label: '2(a)',
          marks: 10,
          type: 'calc',
          topics: ['risk-return', 'cost-of-capital'],
          prompt: t`Shares in Atlantic Airlines have a beta of 1.6 and shares in Leinster Utilities have a beta of 0.6. The risk-free rate is 3% and the expected return on the market is 8%. **(a)** Using the CAPM, calculate the required return on each share.`,
          working: [
            t`**CAPM:** $r = r_f + \beta(r_m - r_f)$; market risk premium $= 8\% - 3\% = 5\%$`,
            t`**Atlantic Airlines:** $3\% + 1.6 \times 5\% = 3\% + 8\% = 11\%$`,
            t`**Leinster Utilities:** $3\% + 0.6 \times 5\% = 3\% + 3\% = 6\%$`,
          ],
          result: t`Atlantic **11%**; Leinster **6%**.`,
          answer: [
            { list: ['The airline must offer a higher expected return because it carries more systematic risk; the utility is less risky than the market, so its required return is below the market\'s 8%.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['CAPM formula and market risk premium', '3'], ['Atlantic', '3'], ['Leinster', '3'], ['Brief interpretation', '1']] } },
          ],
          tips: ['Common mistake: multiplying beta by the market return (8%) instead of the market **risk premium** (5%).'],
          formulas: ['capm'],
        },
        {
          id: 'mockf-q2b',
          label: '2(b)',
          marks: 10,
          type: 'calc',
          topics: ['risk-return'],
          prompt: t`**(b)** An investor holds 70% of her portfolio in Atlantic Airlines and 30% in Leinster Utilities. Calculate the beta and the required return of her portfolio.`,
          working: [
            t`**Portfolio beta** (weighted average): $\beta_p = 0.7 \times 1.6 + 0.3 \times 0.6 = 1.12 + 0.18 = 1.30$`,
            t`**Required return (CAPM):** $3\% + 1.30 \times 5\% = 9.5\%$`,
            t`**Check** (weighted average of returns): $0.7 \times 11\% + 0.3 \times 6\% = 9.5\%$ ✓`,
          ],
          result: t`Portfolio β **1.30**; required return **9.5%**.`,
          answer: [
            { list: ['Betas (and CAPM returns) are **linear**, so a portfolio\'s beta is simply the weighted average of its shares\' betas. (Portfolio **standard deviation** is not a simple average, because of correlation.)', 'With β = 1.3 her portfolio is 30% more sensitive to market movements than the market: if the market falls 10%, it is expected to fall about 13%.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Portfolio beta', '4'], ['Required return', '4'], ['Interpretation / check', '2']] } },
          ],
          formulas: ['capm', 'portfolio-risk'],
        },
        {
          id: 'mockf-q2c',
          label: '2(c)',
          marks: 10,
          type: 'essay',
          topics: ['risk-return'],
          prompt: t`**(c)** Explain what beta measures, and suggest why the two firms' betas differ.`,
          answer: [
            {
              heading: 'What beta measures',
              list: [t`Beta measures a share\'s **systematic (market) risk**: how sensitive its returns are to movements in the market as a whole. $\beta_i = \frac{Cov(r_i, r_m)}{Var(r_m)} = \rho_{i,m}\frac{\sigma_i}{\sigma_m}$.`, 'β = 1: moves with the market; β > 1: amplifies market moves (aggressive); β < 1: dampens them (defensive).', 'It ignores unsystematic risk, which diversified investors can remove, so in the CAPM it is the only risk that is rewarded.'],
            },
            {
              heading: 'Why Atlantic Airlines (β = 1.6) is high',
              list: ['**Cyclical demand:** air travel (especially business and leisure trips) falls sharply in recessions and rises in booms.', '**High operating leverage:** large fixed costs (aircraft, staff, airport fees), so profits swing more than revenue.', '**High financial leverage:** airlines carry heavy debt and lease obligations, which amplify equity risk.', 'Exposed to macro factors: oil prices, consumer confidence, exchange rates, pandemics (airline shares collapsed in 2020).'],
            },
            {
              heading: 'Why Leinster Utilities (β = 0.6) is low',
              list: ['**Essential, stable demand:** households and firms keep using electricity and water in recessions.', '**Regulated prices and returns** give predictable cash flows.', 'Often long-term contracts; revenues not tied to the business cycle.', 'Although utilities often have high debt, the stability of their cash flows keeps beta low.'],
            },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['What beta measures (systematic risk, interpretation)', '4'], ['Reasons for airline\'s high beta', '3'], ['Reasons for utility\'s low beta', '3']] } },
          ],
          formulas: ['capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'mockf-q3a',
          label: '3(a)',
          marks: 15,
          type: 'essay',
          topics: ['capital-structure'],
          prompt: t`Explain Modigliani and Miller's argument that capital structure is irrelevant in perfect capital markets. How does the introduction of corporate taxes change their conclusion?`,
          answer: [
            {
              heading: 'Assumptions (perfect capital markets)',
              list: ['No taxes; no transaction or bankruptcy costs; investors and firms borrow at the same rate; everyone has the same information; investment policy is fixed.'],
            },
            {
              heading: 'M&M without taxes (1958)',
              list: [
                t`**Proposition I:** $V_L = V_U$. The value of a firm depends only on its assets\' cash flows and risk, not on how they are split between debt and equity ("the size of the pie doesn't depend on how you slice it").`,
                '**Arbitrage / homemade leverage:** if a levered firm were worth more, investors could borrow on their own account to buy the unlevered firm\'s shares, copying the levered payoff more cheaply; selling the expensive shares and buying the cheap ones would push values back into line.',
                t`**Proposition II:** $r_E = r_A + (r_A - r_D)\frac{D}{E}$. Debt is cheaper than equity, but borrowing makes equity riskier, so the cost of equity rises **exactly enough** to keep the WACC constant at $r_A$.`,
                '**Conclusion:** capital structure is irrelevant; there is no "cheap" debt and no optimal debt ratio.',
              ],
            },
            {
              heading: 'M&M with corporate taxes (1963)',
              list: [
                'Interest is tax-deductible, so debt creates a **tax shield**: each year the firm saves $T_c \\times$ interest, leaving more cash for investors (less goes to the government).',
                t`**Proposition I with taxes:** $V_L = V_U + PV(\text{tax shield}) = V_U + T_c D$ (for permanent debt).`,
                t`**Proposition II with taxes:** $r_E = r_U + (r_U - r_D)(1 - T_c)\frac{D}{E}$: the cost of equity rises more slowly, so the **WACC falls** as debt increases.`,
                '**Conclusion:** firm value rises with every euro of debt; the theory implies (almost) **100% debt** is optimal.',
              ],
            },
            {
              heading: 'Evaluation',
              list: ['In reality firms don\'t borrow 100% because of **financial distress costs**, agency costs of debt and personal taxes: the **trade-off theory** adds these to M&M with taxes to give an interior optimum.', 'M&M remains the benchmark: it shows that capital structure matters **only** because of market imperfections (taxes, distress, information, agency).'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Assumptions', '2'], ['Proposition I without tax, with arbitrage intuition', '4'], ['Proposition II without tax', '3'], ['With taxes: tax shield, Propositions I and II', '4'], ['Evaluation / link to trade-off', '2']] } },
          ],
          tips: ['A sketch of WACC against D/E (flat without tax, falling with tax) and firm value against debt (flat vs rising) earns quick marks.'],
          formulas: ['mm-propositions', 'wacc'],
        },
        {
          id: 'mockf-q3b',
          label: '3(b)',
          marks: 15,
          type: 'essay',
          topics: ['capital-structure'],
          prompt: t`**(b)** Why do debt ratios differ greatly between industries? Use examples.`,
          answer: [
            {
              heading: 'Observed pattern',
              list: ['**High debt:** utilities, property companies, telecoms, airlines (leases), banks.', '**Low debt:** technology, pharmaceuticals and biotech, software, advertising and other people-based businesses.'],
            },
            {
              heading: 'Reasons (linked to theories)',
              table: {
                columns: ['Factor', 'Effect on debt', 'Example'],
                rows: [
                  ['**Asset tangibility**', 'Tangible assets keep their value in distress and serve as collateral → lower distress costs → more debt', 'Property companies and utilities (buildings, networks) vs software firms (code, people)'],
                  ['**Stability of cash flows (business risk)**', 'Stable, predictable cash flows can safely service debt', 'Regulated electricity (ESB) vs cyclical or R&D-driven firms'],
                  ['**Growth opportunities**', 'Firms with valuable growth options avoid debt (under-investment problem, need flexibility)', 'Biotech, tech start-ups'],
                  ['**Profitability and tax**', 'Trade-off: profitable taxpayers value the tax shield; pecking order: very profitable firms need little external finance', 'Apple and Google historically low debt; loss-making firms gain nothing from the tax shield'],
                  ['**Indirect distress costs**', 'High where customers need long-term support or warranties', 'Software, car makers, airlines (customers avoid firms that may fail)'],
                  ['**Agency / free cash flow**', 'Mature cash-rich firms use debt to discipline managers', 'Consumer staples, LBO targets'],
                  ['**Regulation**', 'Capital rules set minimum equity; regulators allow returns on regulated asset bases often financed with debt', 'Banks (Basel rules), utilities'],
                ],
              },
            },
            {
              heading: 'Conclusion',
              list: ['Industry debt ratios reflect the **trade-off** between tax benefits and distress costs, which depends mainly on asset type and cash-flow risk, together with **pecking order** and agency effects. Firms within an industry tend to cluster around similar ratios.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['High vs low debt industries identified', '2'], ['Reasons (5+ factors explained)', '8'], ['Examples', '3'], ['Link to theories / conclusion', '2']] } },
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
          id: 'mockf-q4a',
          label: '4(a)',
          marks: 15,
          type: 'essay',
          topics: ['capital-budgeting'],
          prompt: t`How and why is the internal rate of return of a project calculated? Describe two situations in which IRR and NPV give conflicting decisions, and explain which method should be preferred.`,
          answer: [
            {
              heading: 'How IRR is calculated',
              list: [
                t`The IRR is the discount rate that makes NPV equal to zero: $0 = -C_0 + \sum_{t=1}^{n} \frac{C_t}{(1 + IRR)^t}$.`,
                'There is no direct formula for most projects, so it is found by **trial and error**: try two rates, one giving a positive and one a negative NPV, then **interpolate**: $IRR \\approx r_1 + \\frac{NPV_1}{NPV_1 - NPV_2}(r_2 - r_1)$. Spreadsheets and calculators do this automatically.',
                '**Decision rule:** accept if IRR > cost of capital.',
              ],
            },
            {
              heading: 'Why firms use it',
              list: ['A percentage return is intuitive and easy to compare with the cost of capital or other investments.', 'It does not require choosing an exact discount rate in advance, and it shows a margin of safety (how far the cost of capital could rise before NPV turns negative).', 'For a single conventional project, IRR and NPV give the **same** accept/reject decision.'],
            },
            {
              heading: 'Situation 1: mutually exclusive projects of different scale (or timing)',
              list: ['Project A: invest €10,000, receive €20,000 in a year (IRR 100%). Project B: invest €100,000, receive €150,000 (IRR 50%). At a 10% cost of capital, NPV A = €8,182 and NPV B = €36,364.', 'IRR prefers A; NPV prefers B. B adds far more value: **IRR ignores scale**.', 'Similarly, when cash-flow **timing** differs, the ranking can switch depending on the discount rate (crossing NPV profiles).'],
            },
            {
              heading: 'Situation 2: non-conventional cash flows',
              list: ['If cash flows change sign more than once (e.g. a mine with a large clean-up cost at the end: −, +, −), there can be **multiple IRRs** or **none**, so the IRR rule gives no clear answer.', 'Also, for "borrowing-type" projects (cash inflow first, outflows later), a **higher** IRR is worse, reversing the usual rule.'],
            },
            {
              heading: 'Which to prefer',
              list: ['**NPV**: it measures the actual increase in shareholder wealth in euros, uses the correct opportunity cost, assumes reinvestment at the cost of capital (IRR implicitly assumes reinvestment at the IRR itself), and is additive across projects.', 'IRR can be used as a supplement (or modified IRR), or applied to the **incremental** cash flows (B − A) to choose correctly between mutually exclusive projects.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['How IRR is calculated (definition, trial and error/interpolation, rule)', '4'], ['Why it is used', '2'], ['Conflict 1 explained (with example)', '3'], ['Conflict 2 explained', '3'], ['NPV preferred, with reasons', '3']] } },
          ],
          formulas: ['irr', 'npv'],
        },
        {
          id: 'mockf-q4b',
          label: '4(b)',
          marks: 15,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`**(b)** Explain the signalling and clientele explanations of why dividend policy may matter to investors. Use examples.`,
          answer: [
            {
              heading: 'Benchmark',
              list: ['M&M (1961): in perfect markets dividend policy is irrelevant. Signalling and clientele effects arise from market imperfections: information asymmetry, taxes and transaction costs.'],
            },
            {
              heading: 'Signalling',
              list: [
                'Managers know more than investors about future earnings (**asymmetric information**).',
                'Dividends are a **costly, credible signal**: a firm raises its dividend only if it expects to sustain it, because cuts are severely punished. Weak firms cannot easily copy the signal.',
                '**Lintner (1956):** firms smooth dividends, changing them only when they believe earnings have permanently changed, so a change carries information.',
                '**Evidence:** share prices rise on dividend increases and fall sharply on cuts. Examples: Shell\'s first dividend cut since the 1940s in 2020 (shares fell); GE\'s dividend cuts in 2017–18 signalled deep problems; initiation of dividends by Meta and Alphabet in 2024 was read as a sign of maturity and confidence (shares rose).',
                '**Limitation:** an increase can also signal **fewer investment opportunities**; and buybacks are an alternative signal.',
              ],
            },
            {
              heading: 'Clienteles',
              list: [
                'Different investors prefer different payout policies, and firms attract a **clientele** that suits their policy.',
                { label: 'Reasons for different preferences', items: ['**Taxes:** individuals in high tax brackets may prefer capital gains (taxed later, often at lower rates); tax-exempt pension funds and charities are indifferent or prefer income.', '**Income needs:** retirees and income funds want regular cash without the costs of selling shares.', '**Institutional rules:** some funds can only spend income, or only hold dividend payers.', '**Transaction costs** of creating homemade dividends.'] },
                'Examples: utilities, tobacco and bank shares are held by income investors; tech growth firms (Amazon, Tesla) attract capital-gains investors.',
                '**Implication:** changing policy can upset the existing clientele, causing selling pressure, so firms keep policy stable. But once clienteles have formed, in equilibrium no single policy is better: each firm serves its own clientele, so policy may matter for **who** owns the shares more than for value.',
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['M&M benchmark', '2'], ['Signalling explained (asymmetric info, costly signal, Lintner)', '4'], ['Signalling examples/evidence', '2'], ['Clienteles explained (tax, income, institutions)', '4'], ['Clientele examples and implications', '3']] } },
          ],
          formulas: ['payout-mechanics'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'mockf-q5a',
          label: '5(a)',
          marks: 20,
          type: 'calc',
          topics: ['cost-of-capital'],
          prompt: t`Corrib Energy has issued a €40 million 5-year bond which is trading at 102. The bond's coupon is 5.5% and its yield to maturity is 5%. The yield on risk-free government bonds is 3%. The firm has 4,000,000 shares outstanding, trading at €15 per share. Its beta is 0.9 and the expected market return is 9%. The firm recently paid a dividend of €0.90 per share; its dividends have grown at 3% a year and are expected to continue to do so. The corporate tax rate is 12.5%. What are the firm's cost of debt and cost of equity (the cost of equity should be calculated as the average of two methods)? What is its weighted average cost of capital?`,
          approach: t`**"Recently paid"** → €0.90 is **D₀**: grow it to $D_1 = 0.90 \times 1.03$ (the December 2024 trap). Cost of debt = **YTM 5%**, not the 5.5% coupon. Bond trades **above** par: debt = 102% of face.`,
          given: [
            ['Bond', '€40m face, trading at 102, coupon 5.5%, YTM 5%'],
            [t`$r_f$, $E(r_m)$, $\beta$`, '3%, 9%, 0.9'],
            ['Shares', '4,000,000 at €15'],
            [t`$D_0$, $g$`, '€0.90 (recently paid), 3%'],
            [t`$T$`, '12.5%'],
          ],
          working: [
            t`**Cost of debt:** pre-tax $5\%$; after tax $5\% \times (1 - 0.125) = 4.375\%$`,
            t`**CAPM:** $r_E = 3\% + 0.9 \times (9\% - 3\%) = 3\% + 5.4\% = 8.4\%$`,
            t`**Next dividend:** $D_1 = D_0(1 + g) = 0.90 \times 1.03 = €0.927$`,
            t`**Dividend growth model:** $r_E = \dfrac{0.927}{15} + 3\% = 6.18\% + 3\% = 9.18\%$`,
            t`**Cost of equity (average):** $\dfrac{8.4\% + 9.18\%}{2} = 8.79\%$`,
            t`**Market values:** $E = 4m \times 15 = €60m$; $D = 1.02 \times 40m = €40.8m$; $V = €100.8m$`,
            t`**Weights:** $E/V = 59.52\%$; $D/V = 40.48\%$`,
            t`**WACC:** $0.5952 \times 8.79\% + 0.4048 \times 4.375\% = 5.23\% + 1.77\% = 7.00\%$`,
          ],
          result: t`After-tax cost of debt **4.375%** (5% before tax); cost of equity **8.79%** (CAPM 8.4%, DGM 9.18%); WACC **≈ 7.00%**.`,
          answer: [
            { list: ['The bond trades at a **premium** because its coupon (5.5%) is above the market yield (5%): the yield, not the coupon, is the current cost of borrowing.', 'The two cost-of-equity estimates differ (8.4% vs 9.18%) because each model rests on different assumptions (beta and market return vs constant dividend growth); averaging reduces the error from either.'] },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Cost of debt: YTM, after tax', '3'], ['CAPM cost of equity', '3'], ['D₁ = D₀(1 + g)', '2'], ['DGM cost of equity', '2'], ['Average cost of equity', '1'], ['Market value of debt (102% of face) and equity', '4'], ['Weights and WACC', '4'], ['Brief comment', '1']] } },
          ],
          tips: ['Common mistakes: using €0.90 directly in the DGM (gives 9.0%); using the 5.5% coupon; using €40m face value instead of €40.8m.'],
          formulas: ['wacc', 'capm', 'dividend-growth-cost-of-equity'],
        },
        {
          id: 'mockf-q5b',
          label: '5(b)',
          marks: 10,
          type: 'essay',
          topics: ['cost-of-capital'],
          prompt: t`**(b)** Why should market values rather than book values be used when calculating the WACC?`,
          answer: [
            {
              list: [
                '**The WACC is an opportunity cost:** it is the return investors require **today** on the capital they have invested. That capital is worth its current market value: what investors could sell their claims for and reinvest elsewhere.',
                '**Book values are historic:** equity book value records what shareholders paid in years ago plus retained profits; assets are at historic cost less depreciation. They ignore intangibles, growth opportunities and changes in risk.',
                '**Equity book values are often far from market values:** many firms trade at several times book value (e.g. tech companies with a market-to-book above 5). Using book values would **understate the weight of equity**, the more expensive source, and so understate the WACC; risky projects would then look too attractive.',
                '**Debt too:** Corrib\'s bond is worth €40.8m, not its €40m face value, because rates have fallen since issue.',
                '**Consistency:** the costs of capital (YTM, CAPM, DGM) are market-based rates, so the weights should be market-based too.',
                '**Target weights:** in practice firms may use **target** market-value weights, because the project will be financed at the firm\'s long-run target mix.',
                'Book values are used only where market values are unavailable (e.g. bank loans or unlisted debt, where book value is usually close to market value).',
              ],
            },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Opportunity cost / current required return', '3'], ['Book values historic, miss intangibles', '2'], ['Effect of using book values (equity weight understated)', '2'], ['Consistency, target weights, debt example', '3']] } },
          ],
          formulas: ['wacc'],
        },
      ],
    },
  ],
};
