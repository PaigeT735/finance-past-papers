import { t } from '../../lib/tag.js';

/**
 * Mock Examination F — the breadth paper: ownership and agency, debt as
 * discipline, negative CCC, bond returns and spreads, beta from correlation,
 * plowback growth, trade-off theory with numbers, market timing, Fisher,
 * buybacks at the wrong price and preference shares.
 */
export default {
  kind: 'paper',
  group: 'mocks',
  id: 'mock-f',
  title: 'Mock Exam F (breadth)',
  short: 'Mock F',
  accent: 'oligopoly',
  summary: t`**Tests breadth and the finer points of S&S.** Agency under different owners, debt as a discipline, negative cash conversion cycles, bond returns when yields move, why coupons differ, beta from correlation, two cost-of-equity estimates, the trade-off theory with numbers, market timing, nominal vs real rates, buybacks at the wrong price and preference shares. Each answer has the full working, a **marking guide** and common mistakes.`,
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
          marks: 15,
          type: 'essay',
          topics: ['governance', 'business-forms'],
          prompt: t`The nature of the agency problem depends on who owns the company. Compare the agency problems in a company with widely dispersed shareholders, as is common among large US and UK companies, with those in a company controlled by a family, a founder or the state. Use examples to illustrate your answer.`,
          approach: 'Two types of agency problem: **Type I** (shareholders vs managers) and **Type II** (controlling owner vs minority shareholders). Show how ownership decides which one dominates.',
          answer: [
            {
              heading: 'Dispersed shareholders (US/UK model): Type I',
              list: [
                'No single shareholder owns enough to monitor managers; each free-rides on others.',
                '**Strong managers, weak owners** (Berle & Means): risks of empire building, excessive pay, perks, short-termism.',
                'Remedies: independent boards, performance pay, takeover market, activist investors, institutional investors\' stewardship.',
                'Example: Enron and WorldCom, where boards failed to control executives; large pay packages at US firms.',
              ],
            },
            {
              heading: 'Family- or founder-controlled: Type II',
              list: [
                'The controller can monitor managers well (or is the manager), so Type I problems are smaller and horizons are often longer.',
                'New problem: the controller may **expropriate minority shareholders**: related-party deals ("tunnelling"), jobs for relatives, excessive private benefits.',
                '**Dual-class shares** let founders keep control with a small economic stake (e.g. Meta, Alphabet), weakening accountability.',
                'Succession risk: a less able heir may take over.',
                'Example: Samsung and other Korean chaebol; many continental European family firms such as Porsche/Piëch at Volkswagen.',
              ],
            },
            {
              heading: 'State-controlled',
              list: [
                'The state is a large owner but acts through politicians and civil servants, who are themselves agents of citizens: a **double agency** problem.',
                'Political goals (jobs, prices, votes) may override value; soft budget constraints (bail-outs) weaken discipline; no takeover threat.',
                'Minority investors in partly listed state firms may be harmed by policy decisions.',
                'Example: ESB or Irish Rail; Électricité de France being required to sell power cheaply.',
              ],
            },
            {
              heading: 'Comparison',
              table: {
                columns: ['Ownership', 'Main conflict', 'Typical abuse', 'Key safeguard'],
                rows: [
                  ['Dispersed', 'Managers vs shareholders', 'Empire building, pay, short-termism', 'Board, pay design, takeovers, activists'],
                  ['Family/founder', 'Controller vs minority', 'Tunnelling, nepotism', 'Minority rights, independent directors, disclosure'],
                  ['State', 'Politicians vs citizens/minority', 'Political interference', 'Arm\'s-length governance, commercial mandate'],
                ],
              },
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Dispersed ownership agency problem with example', '4'], ['Family/founder problems (Type II) with example', '4'], ['State ownership problems with example', '4'], ['Clear comparison / evaluation', '3']] } },
          ],
          tips: ['Name the two types: Type I (managers vs shareholders) and Type II (majority vs minority). It instantly structures the answer.'],
        },
        {
          id: 'mockf-q1b',
          label: '1(b)',
          marks: 15,
          type: 'essay',
          topics: ['governance', 'capital-structure'],
          prompt: t`Explain how debt can act as a discipline on managers. How do lenders, bond covenants and the obligation to pay interest constrain managerial behaviour in ways that shareholders cannot? What are the dangers of relying on debt to discipline managers?`,
          answer: [
            {
              heading: 'How debt disciplines managers',
              list: [
                '**Free cash flow problem (Jensen):** managers with spare cash may waste it on low-NPV projects or empire building.',
                '**Obligation to pay interest and principal** commits cash to investors: managers cannot cut interest the way they can cut (or hold back) dividends. Failure means default and possible loss of their jobs.',
                '**Lenders monitor:** banks have private information, concentrated exposure and the incentive to check performance closely, unlike dispersed shareholders.',
                '**Covenants:** limits on further borrowing, minimum interest cover, restrictions on dividends, asset sales or acquisitions, regular reporting. Breaching a covenant hands power to lenders.',
                '**Renegotiation and refinancing:** managers must return to the market for new money, which forces scrutiny.',
                'Example: leveraged buyouts (LBOs) in the 1980s used heavy debt to force managers to cut costs and sell non-core businesses.',
              ],
            },
            {
              heading: 'Why shareholders cannot do this as easily',
              list: ['Dividends are discretionary; shareholders cannot force a payout.', 'Dispersed shareholders free-ride on monitoring.', 'Shareholders\' main weapons (voting, selling) are slow and weak.'],
            },
            {
              heading: 'Dangers',
              list: [
                '**Financial distress costs** if earnings fall: lost customers, fire sales, bankruptcy (direct and indirect costs).',
                '**Under-investment / debt overhang:** managers pass up good projects because gains go to lenders.',
                '**Risk shifting:** near default, shareholders gain from gambling with lenders\' money.',
                '**Short-termism:** cutting R&D, training and maintenance to meet interest payments.',
                'Inflexibility in downturns (e.g. highly leveraged retailers such as Debenhams failing).',
                '**Conclusion:** debt is a useful discipline in mature, stable, cash-rich firms but dangerous in risky, growth firms (trade-off theory).',
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Free cash flow argument', '3'], ['Interest obligation, lenders, covenants', '5'], ['Why shareholders cannot do the same', '2'], ['Dangers', '4'], ['Conclusion', '1']] } },
          ],
          formulas: ['mm-propositions'],
        },
        {
          id: 'mockf-q1c',
          label: '1(c)',
          marks: 10,
          type: 'essay',
          topics: ['working-capital'],
          prompt: t`Some companies, such as large supermarket chains and online retailers, operate with a negative cash conversion cycle. Explain what this means and how it is achieved. Why can it allow a company to grow without raising much external finance, and what are the risks?`,
          answer: [
            {
              heading: 'Meaning',
              list: [t`$CCC = \text{inventory days} + \text{receivable days} - \text{payable days}$.`, 'Negative CCC: the company **collects cash from customers before it pays its suppliers**.'],
            },
            {
              heading: 'How it is achieved',
              list: ['Fast stock turnover (fresh food, just-in-time, data-driven ordering).', 'Customers pay immediately by cash or card (almost no receivables).', 'Long credit terms from suppliers, using bargaining power.', 'Examples: Tesco, Aldi; Amazon has historically had a negative CCC.'],
            },
            {
              heading: 'Why it funds growth',
              list: ['Suppliers are effectively lending the firm money interest-free.', 'As sales grow, payables grow faster than inventory and receivables, so **growth releases cash** rather than using it.', 'This finances new stores, warehouses or technology with little external debt or equity.'],
            },
            {
              heading: 'Risks',
              list: ['If sales slow, the effect reverses: payables fall and cash drains quickly.', 'Dependence on suppliers\' goodwill: they may shorten terms or stop supplying (and regulators watch supermarkets\' treatment of suppliers).', 'Low current ratio leaves little buffer in a shock.', 'Reputation damage from paying small suppliers late.'],
            },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Meaning with formula', '2'], ['How it is achieved, with example', '3'], ['Why it funds growth', '2'], ['Risks', '3']] } },
          ],
          formulas: ['working-capital', 'liquidity-ratios'],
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
          marks: 15,
          type: 'calc',
          topics: ['equity-bonds', 'bond-yields'],
          prompt: t`An investor buys a newly issued 6-year corporate bond at par. The bond has a face value of €100 and pays an annual coupon of 4.5%. **(i)** What is the bond's yield to maturity when it is issued? **(ii)** One year later, just after the first coupon has been paid, yields on similar 5-year bonds have risen to 6%. What is the price of the bond? **(iii)** If the investor sells the bond at this price, what is her return over the year? **(iv)** What would her return over the year have been if yields had instead fallen to 3.5%? **(v)** What annual return would she earn if she held the bond to maturity instead (assuming no default)? Explain why.`,
          approach: t`After one year the bond has **5 years left**. Holding-period return = (coupon + price change) ÷ price paid.`,
          working: [
            t`**(i)** Bought at par, so $YTM = \text{coupon rate} = 4.5\%$`,
            t`**Bond price formula:** $P = C \times \dfrac{1 - (1+y)^{-n}}{y} + \dfrac{F}{(1+y)^n}$`,
            t`**(ii) At 6%, n = 5:** $P = 4.5 \times 4.2124 + \dfrac{100}{1.06^5} = 18.96 + 74.73 = €93.68$`,
            t`**(iii) Return:** $\dfrac{4.5 + (93.68 - 100)}{100} = \dfrac{-1.82}{100} = -1.82\%$`,
            t`**(iv) At 3.5%:** $P = 4.5 \times 4.5151 + \dfrac{100}{1.035^5} = 20.32 + 84.20 = €104.52$; return $= \dfrac{4.5 + 4.52}{100} = +9.02\%$`,
            t`**(v)** Held to maturity: **4.5% a year**`,
          ],
          result: t`YTM **4.5%**; price **€93.68** → return **−1.82%**; at 3.5% price **€104.52** → return **+9.02%**; held to maturity **4.5% a year**.`,
          answer: [
            { heading: 'Why 4.5% to maturity', list: ['If she holds to maturity she receives exactly the promised cash flows: €4.50 a year and €100 at the end. The price swings in between do not matter because the price "pulls to par" at maturity.', 'Her return equals the YTM she locked in when buying (4.5%), assuming no default and that coupons are reinvested at 4.5%. If reinvestment rates change, her realised return changes slightly (**reinvestment risk**).', 'The yield changes only matter if she sells before maturity (**interest-rate / price risk**).'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['YTM at issue with reason', '2'], ['Price at 6% (n = 5)', '4'], ['Return at 6%', '2'], ['Price and return at 3.5%', '4'], ['Held to maturity with explanation', '3']] } },
          ],
          tips: ['Common mistakes: using n = 6 after a year has passed; forgetting the coupon in the holding-period return.'],
          formulas: ['bond-pricing'],
        },
        {
          id: 'mockf-q2b',
          label: '2(b)',
          marks: 15,
          type: 'essay',
          topics: ['bond-yields', 'macro'],
          prompt: t`Explain why each of the following pairs of bonds would be expected to have different coupons: **(i)** a 10-year Irish government bond issued in 1996 and a 10-year Irish government bond issued today; **(ii)** newly issued 10-year German and Italian government bonds; **(iii)** newly issued 2-year and 10-year US government bonds. Relate your answer to the factors that determine a bond's coupon and yield, including credit ratings.`,
          answer: [
            { heading: 'What sets a coupon', list: ['Bonds are usually issued at about par, so the coupon is set close to the **yield investors require** at issue.', t`Required yield $\approx$ real rate + expected inflation + maturity premium + default (credit) premium + liquidity premium.`] },
            {
              heading: '(i) Ireland 1996 vs today',
              list: ['Different **time**, so different market conditions: in 1996 Ireland had higher inflation expectations, higher policy rates (the Irish pound, before the euro), and lower credit standing, so 10-year yields were around 7–8%.', 'Today the ECB sets euro-area rates, inflation expectations are around 2%, and Ireland is rated AA-range, so yields are around 3%.', 'Fisher: nominal yield rises with expected inflation.'],
            },
            {
              heading: '(ii) Germany vs Italy (same time, same maturity, same currency)',
              list: ['Difference is **credit risk** (and liquidity): Germany has low debt and a AAA rating; Italy has public debt above 130% of GDP and a BBB-range rating.', 'Investors demand a **spread** for the higher default risk; in the 2011–12 euro crisis the Italian–German spread exceeded 5 percentage points.', 'German Bunds are also the euro area\'s "safe haven" with very high liquidity.'],
            },
            {
              heading: '(iii) US 2-year vs 10-year (same issuer, same time)',
              list: ['Difference is **maturity**: the **term structure** (yield curve).', 'Usually upward-sloping because of the **maturity premium** (more interest-rate risk on long bonds) and expectations of future short rates.', 'It can be **inverted** when markets expect rate cuts (e.g. 2022–24, when 2-year yields exceeded 10-year yields).'],
            },
            { heading: 'Credit ratings', list: ['Agencies (S&P, Moody\'s, Fitch) rate default risk: AAA to BBB− is investment grade; below that is "junk" (high yield).', 'Lower ratings mean higher required yields; downgrades raise borrowing costs and may force some investors to sell.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Factors that set coupon/yield', '3'], ['(i) inflation and rate environment over time', '4'], ['(ii) credit risk, spreads, ratings', '4'], ['(iii) term structure', '4']] } },
          ],
          formulas: ['fisher', 'bond-pricing'],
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
          type: 'calc',
          topics: ['cost-of-capital', 'risk-return', 'valuation'],
          prompt: t`The standard deviation of Tralee Tech plc's share returns is 30% and that of the market is 18%. The correlation between Tralee Tech's returns and the market's returns is 0.66. The yield on risk-free government bonds is 3% and the expected return on the market is 9%. (Note: $\beta = \text{correlation} \times \sigma_{share} / \sigma_{market}$.) **(i)** Calculate Tralee Tech's beta and explain what it means. **(ii)** Calculate Tralee Tech's cost of equity using the CAPM. **(iii)** Tralee Tech expects earnings of €3.00 per share next year. It pays out 40% of its earnings as dividends and earns a return on equity of 15% on reinvested earnings. Its share price is €30. Estimate its dividend growth rate and its cost of equity using the dividend growth model. **(iv)** Why might the two estimates of the cost of equity differ so much, and which would you rely on?`,
          working: [
            t`**(i) Beta:** $\beta = 0.66 \times \dfrac{30}{18} = 1.10$`,
            t`**(ii) CAPM:** $r_E = 3\% + 1.10 \times (9\% - 3\%) = 3\% + 6.6\% = 9.6\%$`,
            t`**(iii) Growth:** plowback $b = 1 - 0.40 = 0.60$; $g = b \times ROE = 0.60 \times 15\% = 9\%$`,
            t`**Next dividend:** $D_1 = 0.40 \times €3.00 = €1.20$`,
            t`**DGM:** $r_E = \dfrac{D_1}{P_0} + g = \dfrac{1.20}{30} + 9\% = 4\% + 9\% = 13\%$`,
          ],
          result: t`β **1.10**; CAPM **9.6%**; g **9%**, D₁ **€1.20**; DGM **13%**.`,
          answer: [
            { heading: '(i) Meaning of β = 1.10', list: ['Tralee Tech\'s returns move on average 1.1 times as much as the market: if the market rises 10%, Tralee is expected to rise 11%.', 'It measures only **systematic** risk. Its total σ (30%) is much higher, but most of that is firm-specific risk that diversification removes (correlation only 0.66).'] },
            { heading: '(iv) Why the estimates differ, and which to use', list: ['**DGM** is very sensitive to g: 9% growth forever is unrealistic (faster than the economy); ROE of 15% may not last as competition grows. At g = 6%, DGM gives 10%.', 'DGM assumes constant growth and a correctly priced share.', '**CAPM** relies on an estimated beta (from noisy historical data), an assumed market return, and the CAPM being the right model.', '**Judgement:** CAPM is generally more reliable for a growing tech firm because its inputs are market-based and it does not need a perpetual growth assumption. Best practice is to use both and investigate the gap, perhaps using a multi-stage DDM.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Beta calculation and meaning', '3'], ['CAPM cost of equity', '2'], ['g = b × ROE and D₁', '3'], ['DGM cost of equity', '2'], ['Why they differ and which to use', '5']] } },
          ],
          tips: ['Common mistakes: using the payout ratio (40%) instead of the plowback ratio (60%) for g; using D₀ = €3.00 instead of D₁ = €1.20.'],
          formulas: ['capm', 'dividend-growth-cost-of-equity', 'plowback-growth'],
        },
        {
          id: 'mockf-q3b',
          label: '3(b)',
          marks: 15,
          type: 'essay',
          topics: ['risk-return', 'cost-of-capital'],
          prompt: t`**(b)** Explain how diversification reduces the risk of a portfolio and why it cannot eliminate risk entirely. A conglomerate argues that buying companies in unrelated industries reduces its risk and therefore benefits its shareholders. Evaluate this argument using the logic of the CAPM.`,
          answer: [
            {
              heading: 'How diversification reduces risk',
              list: ['Total risk = **unique (specific) risk** + **market (systematic) risk**.', 'Unique risks (a failed product, a strike, a lawsuit) are largely independent across firms, so in a portfolio they tend to cancel out.', t`Portfolio variance depends on **covariances**: with less-than-perfect correlation, $\sigma_p$ is below the weighted average of individual σs.`, 'With about 20–30 shares across industries, most unique risk disappears.'],
            },
            {
              heading: 'Why risk cannot be eliminated',
              list: ['**Market risk** comes from economy-wide factors (recessions, interest rates, inflation, pandemics) that affect almost all firms together, so it cannot be diversified away.', 'The portfolio\'s σ falls towards the market\'s σ, not to zero.'],
            },
            {
              heading: 'Evaluating the conglomerate\'s argument',
              list: [
                '**CAPM logic:** investors are rewarded only for **systematic risk (β)**, because they can remove unique risk themselves cheaply by holding a diversified portfolio.',
                'Conglomerate diversification reduces only unique risk, which shareholders could already diversify at almost no cost by buying shares in the target companies themselves.',
                'The conglomerate\'s β is just the weighted average of its divisions\' betas, so its cost of capital and value are unchanged: **no benefit to shareholders**.',
                'Often value is destroyed: takeover premiums (often 20–40%), integration costs, cross-subsidising weak divisions, managerial empire building (agency). Markets often apply a **conglomerate discount** (e.g. GE was eventually split into three companies).',
                '**Possible benefits:** lower distress risk may raise debt capacity; internal capital markets; benefits to undiversified stakeholders (managers, employees). But these rarely outweigh the costs.',
                '**Conclusion:** the argument fails for diversified shareholders; diversification at firm level benefits managers more than owners.',
              ],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['How diversification reduces risk (correlation)', '4'], ['Why market risk remains', '3'], ['CAPM argument: only β rewarded, homemade diversification', '4'], ['Costs, conglomerate discount, possible benefits, conclusion', '4']] } },
          ],
          formulas: ['capm', 'portfolio-risk'],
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
          type: 'calc',
          topics: ['capital-structure', 'cost-of-capital'],
          prompt: t`Lough Derg Logistics plc is financed entirely by equity and is worth €200 million; its unlevered cost of capital is 10%. It is considering permanently borrowing €50 million, €100 million or €150 million at 5% and using the proceeds to repurchase shares. The corporate tax rate is 25%. The present value of expected financial distress costs would be €2 million, €12 million and €35 million respectively. **(i)** Using the trade-off theory, calculate the value of the firm at each level of debt, and identify the optimal level. **(ii)** Ignoring distress costs, use Modigliani and Miller's propositions with corporate taxes to calculate the value of equity, the cost of equity and the WACC if the firm borrows €100 million. **(iii)** Explain why the optimal level of debt is well below the level that Modigliani and Miller with taxes would suggest.`,
          working: [
            t`**Trade-off:** $V_L = V_U + T \times D - PV(\text{distress})$; with permanent debt, $PV(\text{tax shield}) = T \times D$`,
            t`**D = 0:** $V = €200m$`,
            t`**D = 50:** $200 + 0.25(50) - 2 = 200 + 12.5 - 2 = €210.5m$`,
            t`**D = 100:** $200 + 25 - 12 = €213.0m$ ← highest`,
            t`**D = 150:** $200 + 37.5 - 35 = €202.5m$`,
            t`**(ii) MM with taxes, D = 100:** $V_L = 200 + 25 = €225m$; $E = 225 - 100 = €125m$`,
            t`**Cost of equity:** $r_E = r_U + (r_U - r_D)(1 - T)\dfrac{D}{E} = 10\% + (5\%)(0.75)\dfrac{100}{125} = 10\% + 3\% = 13\%$`,
            t`**WACC:** $\dfrac{125}{225}(13\%) + \dfrac{100}{225}(5\%)(0.75) = 7.22\% + 1.67\% = 8.89\%$ (check: $r_U(1 - T\tfrac{D}{V}) = 10\% \times (1 - 0.25 \times \tfrac{100}{225}) = 8.89\%$)`,
          ],
          result: t`Values **€200m / €210.5m / €213m / €202.5m**: optimum **€100m of debt**. MM with taxes at €100m: **V = €225m, E = €125m, rE = 13%, WACC = 8.89%**.`,
          answer: [
            { heading: '(iii) Why the optimum is well below MM\'s answer', list: ['MM with taxes: every extra €1 of debt adds €0.25 of value, so the "optimum" is (almost) 100% debt.', 'In reality, expected distress costs rise **faster** than the tax shield as debt increases (from €2m to €12m to €35m here): between €100m and €150m the extra tax shield (€12.5m) is smaller than the extra distress costs (€23m).', 'Other costs MM ignores: agency costs of debt (risk shifting, under-investment), loss of flexibility, personal taxes on interest, and the risk that profits are too low to use the tax shield.', 'So firms (especially those with risky, intangible assets) choose moderate debt levels.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Trade-off values at each level', '4'], ['Optimum identified', '1'], ['MM: V and E', '2'], ['MM Proposition II cost of equity', '3'], ['WACC', '2'], ['Explanation (iii)', '3']] } },
          ],
          tips: ['Common mistakes: using the pre-tax version of Proposition II (forgetting (1 − T)); forgetting that E falls to €125m after the buyback.'],
          formulas: ['mm-propositions', 'wacc'],
        },
        {
          id: 'mockf-q4b',
          label: '4(b)',
          marks: 15,
          type: 'essay',
          topics: ['capital-structure', 'raising-equity'],
          prompt: t`**(b)** Behavioural finance suggests that managers try to "time the market" when choosing between debt and equity. Explain what market timing means and what evidence supports it, and discuss how it relates to the pecking order theory and to "hot" and "cold" equity markets. Use examples.`,
          answer: [
            { heading: 'What market timing means', list: ['Managers issue **equity when they think shares are overvalued** (high prices, high market-to-book) and **buy back shares or use debt when they think shares are undervalued**.', 'Capital structure is then the cumulative result of past timing attempts, not a target (Baker & Wurgler, 2002).'] },
            { heading: 'Evidence', list: ['Equity issues cluster after strong share price rises and at high valuations.', 'Firms that issue equity tend to **underperform** in the following years (long-run IPO and SEO underperformance), consistent with selling overvalued shares.', 'Firms that buy back shares tend to outperform afterwards.', 'Surveys (Graham & Harvey) show many CFOs say share-price levels affect issuing decisions.', 'Firms with high past market-to-book ratios have lower leverage years later.'] },
            { heading: 'Link to the pecking order', list: ['**Pecking order (Myers & Majluf):** because of information asymmetry, investors suspect equity issues signal overvaluation, so firms prefer internal funds, then debt, then equity as a last resort, and prices fall on equity announcements.', 'Both theories rest on managers knowing more than investors. Pecking order says firms **avoid** equity because of mispricing fears; market timing says firms **exploit** periods when equity is overpriced (and in those periods the adverse-selection discount is smaller).'] },
            { heading: 'Hot and cold markets', list: ['**Hot markets:** periods of high valuations and investor optimism with many IPOs and seasoned issues: e.g. the dot-com boom (1999–2000), the SPAC and tech IPO wave of 2020–21.', '**Cold markets:** few issues after crashes (2001–02, 2008–09, 2022), when firms rely on internal cash and debt.', 'Hot-market issuers often perform poorly afterwards, supporting timing (and investor over-optimism).'] },
            { heading: 'Evaluation', list: ['Timing may benefit existing shareholders at the expense of new ones, but it also reflects investor irrationality, and managers may themselves be overconfident about "knowing" the true value.', 'It conflicts with efficient markets: if markets were efficient, timing would not work.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Definition of market timing', '3'], ['Evidence', '4'], ['Link to pecking order', '4'], ['Hot and cold markets with examples', '3'], ['Evaluation', '1']] } },
          ],
          formulas: ['equity-issues'],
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
          marks: 10,
          type: 'essay',
          topics: ['macro'],
          prompt: t`Explain the difference between nominal and real interest rates, using the Fisher equation. If inflation rises unexpectedly, who gains and who loses among: bondholders; households with fixed-rate mortgages; savers with bank deposits; and companies with long-term fixed-rate debt?`,
          answer: [
            { heading: 'Nominal vs real', list: ['**Nominal rate:** the rate in money terms (what the contract states).', '**Real rate:** the increase in purchasing power, i.e. after inflation.', t`**Fisher:** $(1 + r_{nom}) = (1 + r_{real})(1 + \pi)$, so $r_{real} \approx r_{nom} - \pi$.`, t`Example: nominal 5%, inflation 3% → real $= 1.05/1.03 - 1 = 1.94\%$.`, 'Lenders build **expected** inflation into nominal rates; only **unexpected** inflation redistributes wealth.'] },
            {
              heading: 'Winners and losers from unexpected inflation',
              table: {
                columns: ['Group', 'Gain or lose', 'Why'],
                rows: [
                  ['Bondholders (fixed-coupon bonds)', '**Lose**', 'Fixed nominal payments buy less; yields rise so bond prices fall (e.g. 2022)'],
                  ['Households with fixed-rate mortgages', '**Gain**', 'Real value of the debt and repayments falls; wages tend to rise with inflation'],
                  ['Savers with bank deposits', '**Lose** (usually)', 'Deposit rates adjust slowly, so the real return is negative (e.g. euro deposits at near 0% while inflation was 8–10% in 2022)'],
                  ['Companies with long-term fixed-rate debt', '**Gain**', 'Real burden of debt falls; revenues rise with prices while interest stays fixed'],
                ],
              },
            },
            {
              heading: 'General rule',
              list: ['Unexpected inflation transfers wealth **from lenders to borrowers** on fixed nominal contracts. Index-linked bonds and variable-rate loans avoid this.'],
            },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Nominal vs real and Fisher equation', '3'], ['Each of the four groups with reason (1.5 each)', '6'], ['General principle (lenders to borrowers)', '1']] } },
          ],
          formulas: ['fisher'],
        },
        {
          id: 'mockf-q5b',
          label: '5(b)',
          marks: 10,
          type: 'calc',
          topics: ['dividends'],
          prompt: t`**(b)** Burren Biotech plc has 10 million shares outstanding. Its directors believe the true (intrinsic) value of the company's equity is €400 million, or €40 per share. **(i)** The shares trade at €50. Burren buys back 2 million shares at the market price. Calculate the intrinsic value per share of the remaining shares, and state who gains and who loses. **(ii)** Repeat the calculation if the shares instead trade at €30. What does this suggest about the information a buyback announcement might convey to the market?`,
          working: [
            t`**(i) At €50:** cost $= 2m \times 50 = €100m$; remaining value $= 400 - 100 = €300m$; per share $= 300/8m = €37.50$`,
            t`**(ii) At €30:** cost $= 2m \times 30 = €60m$; remaining value $= 400 - 60 = €340m$; per share $= 340/8m = €42.50$`,
          ],
          result: t`At €50: **€37.50** a share (remaining holders lose €2.50; sellers gain €10 over true value). At €30: **€42.50** (remaining holders gain €2.50; sellers lose).`,
          answer: [
            { heading: 'Who gains and loses', list: ['**Overpriced buyback (€50):** the firm pays more than shares are worth, transferring wealth from **remaining** shareholders to **selling** shareholders.', '**Underpriced buyback (€30):** the firm buys cheaply; **remaining** shareholders gain at the expense of those who sell.', 'Only at the intrinsic price (€40) is a buyback neutral.'] },
            { heading: 'What a buyback signals', list: ['Managers know more than the market; they have an incentive to buy back when they believe the shares are **undervalued**.', 'So a buyback announcement is often read as a **positive signal** (and prices typically rise on announcement), the mirror image of an equity issue signalling overvaluation.', 'The signal is weaker if managers buy back to hit EPS targets or to offset option dilution (agency), or if they are overconfident about value.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Value per share at €50', '2'], ['Value per share at €30', '2'], ['Who gains and who loses', '3'], ['Signalling implication', '3']] } },
          ],
          formulas: ['payout-mechanics'],
        },
        {
          id: 'mockf-q5c',
          label: '5(c)',
          marks: 10,
          type: 'essay',
          topics: ['equity-bonds', 'raising-equity'],
          prompt: t`**(c)** Distinguish between ordinary (common) shares and preference shares. Why might a company choose to issue preference shares rather than ordinary shares or debt, and why might an investor buy them?`,
          answer: [
            {
              heading: 'Ordinary vs preference shares',
              table: {
                columns: ['Feature', 'Ordinary shares', 'Preference shares'],
                rows: [
                  ['Dividend', 'Variable, at directors\' discretion', 'Usually fixed (e.g. 6% of nominal value), paid **before** ordinary dividends'],
                  ['Cumulative?', 'No', 'Often cumulative: unpaid dividends must be made up before ordinary dividends'],
                  ['Voting', 'Usually one vote per share', 'Usually no vote (unless dividends unpaid)'],
                  ['Claim in liquidation', 'Last (residual)', 'Ahead of ordinary shares, behind all debt'],
                  ['Upside', 'Unlimited', 'Limited to the fixed dividend (unless convertible or participating)'],
                  ['Tax', 'Dividends not deductible', 'Dividends usually not deductible (unlike interest)'],
                ],
              },
            },
            { heading: 'Why a company might issue them', list: ['**Vs ordinary shares:** no dilution of voting control; fixed cost keeps the upside for ordinary shareholders.', '**Vs debt:** missing a preference dividend does not trigger default or bankruptcy; it may count as equity for regulatory capital (banks) or credit ratings, so it does not raise measured leverage as much.', 'Useful for firms near their debt capacity, or for regulated banks and insurers.', 'Example: Irish banks issued preference shares to the State during the 2009 recapitalisation.'] },
            { heading: 'Why an investor might buy them', list: ['Steady, priority income with lower risk than ordinary shares.', 'Higher yield than senior debt from the same company.', 'Cumulative rights and priority in liquidation over ordinary shareholders.', 'Some investors get tax advantages on dividends received (e.g. companies receiving dividends from other companies).', 'Downsides: no votes, limited upside, junior to debt.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Distinctions (dividend, voting, priority, upside)', '4'], ['Why issue rather than ordinary shares or debt', '3'], ['Why investors buy them', '3']] } },
          ],
          formulas: ['dividend-growth-cost-of-equity'],
        },
      ],
    },
  ],
};
