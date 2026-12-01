import { t } from '../../lib/tag.js';

/**
 * Mock Examination D — the most likely paper (from the five-paper analysis,
 * 1 December 2026). Questions as set in the analysis doc; answers, marking
 * guides and common mistakes written for this site.
 */
export default {
  kind: 'paper',
  group: 'mocks',
  id: 'mock-d',
  title: 'Mock Exam D (most likely)',
  short: 'Mock D',
  accent: 'consumer',
  summary: t`**Mirrors the recent trend most closely.** The six staples (agency, working capital, capital budgeting, WACC, payouts, risk) in forms not yet asked: executive pay in depth, working-capital ratios across two industries, capital rationing, behavioural bias, scenario risk and return, a WACC feeding a project NPV, and the mechanics of payouts. Sit it in 2 hours with no notes, then open each answer for full working, a **marking guide** and common mistakes.`,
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
          id: 'mockd-q1a',
          label: '1(a)',
          marks: 20,
          type: 'essay',
          topics: ['firm-objective', 'governance'],
          prompt: t`Executive remuneration is often described as both a cause of agency problems and a solution to them. Explain why agency problems arise between a company's shareholders and its managers. Discuss how share options, long-term incentive plans and bonuses linked to environmental or social targets can be designed to align managers with long-term value creation, and the risks that each of these creates. Use examples to illustrate your answer.`,
          approach: 'Three parts: (1) why agency problems arise; (2) why pay is both cause and cure; (3) for **each** of the three pay tools: how to design it well **and** the risks it creates. Finish with a view.',
          answer: [
            {
              heading: 'Why agency problems arise',
              list: [
                '**Separation of ownership and control:** shareholders (principals) own the firm; managers (agents) run it.',
                '**Different goals:** managers want pay, status, job security and an easy life; shareholders want long-term value.',
                '**Asymmetric information:** shareholders cannot see managers\' effort or the true quality of their decisions, and monitoring is costly.',
                '**Dispersed ownership:** each small shareholder has little incentive to monitor (free-riding).',
                '**Agency costs** = monitoring + bonding + residual loss (Jensen & Meckling).',
              ],
            },
            {
              heading: 'Why pay is both cause and solution',
              list: ['**Solution:** pay linked to performance makes managers\' wealth rise and fall with shareholders\'.', '**Cause:** managers often influence their own pay through friendly boards; badly designed targets reward the wrong behaviour (short-termism, excessive risk, manipulation); very high pay is itself a transfer from shareholders.'],
            },
            {
              heading: '1. Share options',
              list: [
                { label: 'Design for long-term value', items: ['Long vesting periods (3–5 years) and holding requirements after exercise.', 'Exercise price indexed to the market or sector, so managers are not rewarded for a general bull market.', 'Clawback if results are later restated.'] },
                { label: 'Risks', items: ['**Asymmetric payoff:** gain if the price rises, nothing lost if it falls, so managers may take **excessive risk**.', 'Incentive to boost the price around vesting dates (earnings management, buybacks timed to vesting).', 'Options lose their incentive when deep out of the money; firms then "reprice" them.', 'Example: option-heavy pay at banks before 2008 is widely blamed for excessive risk-taking.'] },
              ],
            },
            {
              heading: '2. Long-term incentive plans (LTIPs)',
              list: [
                { label: 'Design', items: ['Shares awarded only if targets are met over 3+ years, e.g. relative total shareholder return (TSR) against peers, return on capital above WACC, EPS growth.', 'Use several measures, cap payouts, and require managers to hold shares after vesting.'] },
                { label: 'Risks', items: ['**EPS targets** can be hit through buybacks or cost cuts that do not create value.', 'TSR depends partly on luck and market moves.', 'Complex plans are hard for shareholders to judge; boards may lower targets mid-way.', 'Example: shareholder revolts at AGMs against large LTIP awards ("say-on-pay" votes).'] },
              ],
            },
            {
              heading: '3. Bonuses linked to environmental or social (ESG) targets',
              list: [
                { label: 'Design', items: ['Link part of pay to **material, measurable** targets: emissions cuts verified externally, safety records, customer satisfaction, staff retention.', 'Long horizons and independent verification; align with S&S\'s idea of **integrated value** (financial + social + environmental).'] },
                { label: 'Risks', items: ['**Vague or easy targets** ("greenwashing"): pay rises without real impact.', 'Hard to measure; managers may pick the metrics they can hit.', 'Trade-offs with financial value are unclear, giving managers an excuse for weak financial performance.', 'Example: many large firms now include climate targets in pay, but investors criticise targets that are not science-based or audited.'] },
              ],
            },
            {
              heading: 'Evaluation and conclusion',
              list: ['Pay can align interests but cannot work alone: it needs an **independent remuneration committee**, shareholder votes, disclosure and clawbacks.', 'The best design rewards **long-term, risk-adjusted, verified** performance and avoids payoffs that encourage gambling or short-term manipulation.', 'So pay is a solution only when it is itself well governed; otherwise it becomes part of the agency problem.'],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Why agency problems arise (separation, information asymmetry, agency costs)', '4'], ['Pay as cause and as solution', '2'], ['Share options: design + risks with example', '4'], ['LTIPs: design + risks with example', '4'], ['ESG-linked bonuses: design + risks with example', '4'], ['Evaluation and conclusion', '2']] } },
          ],
          tips: ['Each of the three tools needs **both** design and risk: missing either halves the marks for that tool.', 'Common mistake: writing a general "list of governance mechanisms" instead of answering about pay.'],
        },
        {
          id: 'mockd-q1b',
          label: '1(b)',
          marks: 20,
          type: 'calc',
          topics: ['working-capital'],
          prompt: t`The following information (€ millions) relates to two Irish companies for the most recent financial year. **Fresh Basket** (supermarket chain): inventory 40, trade receivables 5, cash 15, trade payables 90, sales 1,200, cost of sales 900. **Granite Build** (construction contractor): inventory 60, trade receivables 110, cash 10, trade payables 45, sales 400, cost of sales 320. Assume trade payables are each company's only current liability, and use a 365-day year. **(i)** For each company, calculate net working capital, the current ratio, the quick ratio and the cash conversion cycle. (10 marks) **(ii)** Explain why the two companies' working capital positions differ so much. Is Fresh Basket's current ratio of less than one a cause for concern? Describe the conflicts each company faces in deciding how much working capital to hold. (10 marks)`,
          approach: t`Write each formula once, then a two-column table. Inventory and payable days use **cost of sales**; receivable days use **sales**.`,
          working: [
            t`**Formulas:** $NWC = CA - CL$; current ratio $= CA/CL$; quick ratio $= (CA - \text{inventory})/CL$; $CCC = \frac{Inv}{COS}365 + \frac{Rec}{Sales}365 - \frac{Pay}{COS}365$`,
            t`**Fresh Basket:** $CA = 40 + 5 + 15 = 60$; $NWC = 60 - 90 = -€30m$; current $= 60/90 = 0.67$; quick $= 20/90 = 0.22$`,
            t`**Fresh Basket CCC:** inventory $\frac{40}{900}365 = 16.2$ days; receivables $\frac{5}{1200}365 = 1.5$ days; payables $\frac{90}{900}365 = 36.5$ days; $CCC = 16.2 + 1.5 - 36.5 = -18.8$ days`,
            t`**Granite Build:** $CA = 60 + 110 + 10 = 180$; $NWC = 180 - 45 = €135m$; current $= 180/45 = 4.00$; quick $= 120/45 = 2.67$`,
            t`**Granite Build CCC:** inventory $\frac{60}{320}365 = 68.4$; receivables $\frac{110}{400}365 = 100.4$; payables $\frac{45}{320}365 = 51.3$; $CCC = 68.4 + 100.4 - 51.3 = 117.5$ days`,
          ],
          result: t`Fresh Basket: NWC **−€30m**, current **0.67**, quick **0.22**, CCC **−18.8 days**. Granite Build: NWC **€135m**, current **4.00**, quick **2.67**, CCC **117.5 days**.`,
          answer: [
            {
              heading: '(ii) Why they differ',
              list: [
                '**Fresh Basket** sells fast-moving goods for **cash** (receivables only 1.5 days), turns stock in about two weeks, but pays suppliers after about five weeks. It sells goods before paying for them: suppliers finance its operations, so its cash conversion cycle is **negative**.',
                '**Granite Build** works on long projects: materials sit on site (68 days), customers pay on stage certificates months later (100 days), and suppliers will not wait that long. Its cash is tied up for about four months.',
              ],
            },
            {
              heading: 'Is a current ratio below 1 a concern for Fresh Basket?',
              list: ['**Not necessarily.** Its daily cash sales continually refill cash, so it can pay suppliers as they fall due. A ratio below 1 is normal for supermarkets.', '**But:** it depends on steady sales and on suppliers keeping their terms. A sudden fall in sales, a supplier squeeze or a loss of trade credit insurance could create a cash crunch (quick ratio only 0.22). Comparing with industry peers is the right test, not a "rule" of 2.'],
            },
            {
              heading: 'Conflicts each company faces',
              list: [
                { label: 'Fresh Basket', items: ['Stretching suppliers further boosts cash but risks lost discounts, worse terms and reputational damage (regulators also watch how supermarkets treat suppliers).', 'Low stock cuts costs but risks empty shelves and lost sales.', 'Holding very little cash is efficient but leaves little buffer.'] },
                { label: 'Granite Build', items: ['**Liquidity vs profitability:** it must finance €135m of working capital, which is expensive, but cutting it risks being unable to pay subcontractors.', 'Tighter credit terms (faster stage payments, retentions) speed cash but may lose contracts.', 'Holding materials on site avoids delays and penalty clauses but ties up cash.', 'Its high current ratio looks "safe" but much of it is slow-moving receivables: bad debts from customers are a real risk in construction.'] },
              ],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['NWC, current and quick ratios for both (correct formulas)', '4'], ['Days calculations on correct bases', '4'], ['CCC for both', '2'], ['Why the positions differ (business models)', '3'], ['Current ratio < 1 discussion', '3'], ['Conflicts for each company', '4']] } },
          ],
          tips: ['Common mistake: using sales for inventory and payable days.', 'Common mistake: saying a current ratio below 1 is always bad. Judge it against the business model.'],
          formulas: ['working-capital', 'liquidity-ratios'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'mockd-q2a',
          label: '2(a)',
          marks: 15,
          type: 'calc',
          topics: ['capital-budgeting'],
          prompt: t`Kestrel Group has a capital budget of €1,000,000 for the coming year and is considering five independent projects. Projects cannot be undertaken in part. (Initial investment, NPV in €000): **A** 500, 230; **B** 300, 120; **C** 250, 110; **D** 450, 175; **E** 200, 70. **(i)** Calculate the profitability index of each project and rank the projects. **(ii)** Identify the combination of projects that maximises total NPV within the budget. Does ranking by the profitability index lead to the best combination? Explain why or why not. **(iii)** How would your answer change if each project could be undertaken in part?`,
          working: [
            t`**PI** (lecture definition $PI = NPV / \text{investment}$): A $230/500 = 0.46$; B $120/300 = 0.40$; C $110/250 = 0.44$; D $175/450 = 0.39$; E $70/200 = 0.35$. (Using $PV/C_0$ instead gives 1.46, 1.40, … : same ranking.)`,
            t`**Ranking:** A (0.46) > C (0.44) > B (0.40) > D (0.39) > E (0.35)`,
            t`**Following the PI ranking:** take A (€500k), then C (€750k used); B (€300k) no longer fits; D (€450k) does not fit; E (€200k) fits → €950k spent, NPV $= 230 + 110 + 70 = €410k$`,
            t`**Check combinations that use the budget:** A + B + E = €1,000k → NPV **€420k**; A + C + E = €950k → €410k; A + D = €950k → €405k; B + C + D = €1,000k → €405k`,
            t`**(iii) Divisible projects:** take A and C in full (€750k), then $250/300 = 5/6$ of B: NPV $= 230 + 110 + \tfrac56(120) = €440k$`,
          ],
          result: t`Ranking A, C, B, D, E. Best indivisible combination **A + B + E (NPV €420k)**, not the PI pick (€410k). If divisible: **A + C + 5/6 of B (€440k)**.`,
          answer: [
            { heading: 'Why PI ranking fails here', list: ['PI ranking is only guaranteed to be optimal when projects are **divisible** (or the budget happens to be used exactly).', 'With indivisible projects, following the ranking can leave money unspent (€50k here) or block a better combination: A + B + E uses the whole budget and gives €10k more NPV.', 'So with indivisible projects, compare the feasible combinations (or use integer programming in practice).', 'If capital rationing is "soft" (set internally), the firm should question the budget itself: all five projects have positive NPV, so raising more capital would add €705k of value.'] },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['PIs and ranking', '4'], ['Result of following the ranking', '3'], ['Best combination found and justified', '4'], ['Why PI fails (indivisibility)', '2'], ['Divisible case', '2']] } },
          ],
          tips: ['Common mistake: stopping at the PI ranking without checking whether a different combination uses the budget better.'],
          formulas: ['profitability-index', 'npv'],
        },
        {
          id: 'mockd-q2b',
          label: '2(b)',
          marks: 15,
          type: 'essay',
          topics: ['capital-budgeting', 'cash-flow-estimation'],
          prompt: t`Schoenmaker & Schramade argue that capital budgeting decisions are often distorted by managerial overconfidence and excessive optimism. Explain how each of these biases affects the inputs to an NPV analysis and the decisions that result, and describe what a company can do to limit their effects. Use examples.`,
          answer: [
            {
              heading: 'The two biases',
              list: [
                { label: 'Excessive optimism', items: ['Managers overestimate the **level** of future cash flows: sales too high, costs too low, timelines too short.', 'NPV effect: cash flows are biased **upwards**, so NPV is overstated and value-destroying projects are accepted.', 'Example: large infrastructure and IT projects routinely run over budget and behind schedule (the "planning fallacy"); acquisitions that overpay for expected synergies.'] },
                { label: 'Overconfidence', items: ['Managers overestimate the **precision** of their forecasts and their own ability: they think the range of outcomes is narrower than it is.', 'NPV effect: risks are under-weighted, discount rates or scenario ranges are too narrow, sensitivity analysis looks reassuring, and little contingency is built in.', 'Example: overconfident CEOs make more acquisitions and invest more when they have internal cash (Malmendier & Tate\'s research).'] },
              ],
            },
            { heading: 'Resulting decisions', list: ['Too many projects accepted, over-investment and empire building.', 'Escalation of commitment: continuing failing projects because of sunk costs.', 'Insufficient real options thinking (no plans to abandon).'] },
            {
              heading: 'How to limit the effects',
              list: ['**Independent review:** a project committee or finance team that challenges assumptions (a "devil\'s advocate").', '**Reference-class forecasting:** compare forecasts with outcomes of similar past projects ("outside view").', '**Post-audits:** compare actual results with original forecasts and hold sponsors accountable.', '**Scenario, sensitivity and break-even analysis** with realistic downside cases.', '**Stage-gating:** release funds in stages, with abandonment points.', '**Incentives:** do not reward managers simply for getting projects approved or for growth.', '**Hurdle-rate premiums** are a crude fix: better to correct cash flows than to inflate the discount rate.'],
            },
            { heading: 'Marking guide (15)', table: { columns: ['Element', 'Marks'], rows: [['Optimism defined, effect on inputs, example', '4'], ['Overconfidence defined, effect on inputs, example', '4'], ['Effect on decisions', '2'], ['Ways to limit them', '5']] } },
          ],
          tips: ['Distinguish the two biases clearly: optimism is about the **average** forecast, overconfidence about the **spread**.'],
          formulas: ['npv'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'mockd-q3a',
          label: '3(a)',
          marks: 10,
          type: 'calc',
          topics: ['risk-return'],
          prompt: t`An analyst has estimated the following returns for two shares over the coming year. **Boom** (probability 0.25): Kinsale Motors 30%, Midland Water 8%. **Normal** (0.50): 12%, 7%. **Recession** (0.25): −15%, 5%. **(a)** Calculate the expected return and the standard deviation of returns for each share. Which share is riskier, and why might this be expected given the nature of each business?`,
          working: [
            t`**Formulas:** $E(r) = \sum p_s r_s$; $\sigma = \sqrt{\sum p_s(r_s - E(r))^2}$`,
            t`**Kinsale E(r):** $0.25(30) + 0.5(12) + 0.25(-15) = 7.5 + 6 - 3.75 = 9.75\%$`,
            t`**Kinsale variance:** $0.25(20.25)^2 + 0.5(2.25)^2 + 0.25(-24.75)^2 = 102.52 + 2.53 + 153.14 = 258.19$; $\sigma = 16.07\%$`,
            t`**Midland E(r):** $0.25(8) + 0.5(7) + 0.25(5) = 6.75\%$`,
            t`**Midland variance:** $0.25(1.25)^2 + 0.5(0.25)^2 + 0.25(-1.75)^2 = 0.391 + 0.031 + 0.766 = 1.1875$; $\sigma = 1.09\%$`,
          ],
          result: t`Kinsale **9.75%, σ = 16.07%**; Midland **6.75%, σ = 1.09%**. Kinsale is far riskier.`,
          answer: [
            { heading: 'Why', list: ['Car sales are **cyclical**: people delay buying cars in recessions, and car makers have high fixed costs (operating leverage), so profits swing widely.', 'Water is a **necessity** with stable, often regulated demand and prices, so returns barely move with the economy.', 'Kinsale\'s higher expected return is compensation for its higher (mainly market) risk.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Formulas', '1'], ['Expected returns', '2'], ['Standard deviations', '4'], ['Explanation (cyclical vs defensive)', '3']] } },
          ],
          tips: ['Common mistake: forgetting to weight squared deviations by probability, or forgetting the square root.'],
          formulas: ['portfolio-risk'],
        },
        {
          id: 'mockd-q3b',
          label: '3(b)',
          marks: 10,
          type: 'calc',
          topics: ['risk-return'],
          prompt: t`**(b)** An investor places 60% of her funds in Kinsale Motors and 40% in Midland Water. Calculate the expected return and standard deviation of her portfolio. Compare the portfolio's standard deviation with the weighted average of the two shares' standard deviations, and explain why diversification reduces risk so little in this case.`,
          working: [
            t`**Portfolio return in each state:** boom $0.6(30) + 0.4(8) = 21.2\%$; normal $0.6(12) + 0.4(7) = 10.0\%$; recession $0.6(-15) + 0.4(5) = -7.0\%$`,
            t`**E(r_p):** $0.25(21.2) + 0.5(10) + 0.25(-7) = 8.55\%$ (check: $0.6 \times 9.75 + 0.4 \times 6.75 = 8.55\%$)`,
            t`**Variance:** $0.25(12.65)^2 + 0.5(1.45)^2 + 0.25(-15.55)^2 = 40.01 + 1.05 + 60.45 = 101.51$; $\sigma_p = 10.08\%$`,
            t`**Weighted average of σs:** $0.6(16.07) + 0.4(1.09) = 10.08\%$`,
          ],
          result: t`$E(r_p) = 8.55\%$, $\sigma_p = 10.08\%$, essentially equal to the weighted average (10.08%).`,
          answer: [
            { heading: 'Why so little diversification', list: [t`Diversification works only when returns are **not perfectly correlated**. Here both shares do best in a boom and worst in a recession: the correlation is about **+0.996**.`, 'With correlation +1, portfolio σ equals the weighted average of σs: no risk reduction.', 'Both shares\' risk is driven by the same factor (the economy), i.e. **market (systematic) risk**, which cannot be diversified away.', 'To reduce risk she needs assets that move differently (low or negative correlation), e.g. government bonds, or many shares whose unique risks cancel.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Portfolio returns by state', '2'], ['Expected return', '1'], ['Portfolio σ', '3'], ['Comparison with weighted average', '1'], ['Explanation (correlation, systematic risk)', '3']] } },
          ],
          formulas: ['portfolio-risk'],
        },
        {
          id: 'mockd-q3c',
          label: '3(c)',
          marks: 10,
          type: 'essay',
          topics: ['risk-return', 'equity-bonds'],
          prompt: t`**(c)** Over the last century, shares have earned considerably higher average returns than long-term government bonds, which in turn have earned more than short-term treasury bills. Explain this pattern with reference to risk aversion, the risk premium and the maturity premium.`,
          answer: [
            { list: ['**Risk aversion:** investors dislike uncertainty; they hold riskier assets only if they expect higher returns.', '**Treasury bills:** short-term, government-backed, almost no default or price risk: the closest thing to a risk-free return.', '**Maturity premium (bonds over bills):** long-term bonds\' prices swing with interest rates and inflation (interest-rate risk), and money is locked up longer, so investors demand extra return for holding them.', '**Equity risk premium (shares over bonds):** dividends are not promised, shareholders are paid last, and share prices are volatile (large crashes in 1929, 2008, 2020). Investors demand a substantial premium for this risk.', '**Long-run data** (e.g. Dimson, Marsh and Staunton\'s studies covering many countries since 1900) show this ordering: shares > bonds > bills, with standard deviations in the same order.', '**Caveat:** this holds on average over long periods; over shorter periods shares can underperform bonds for years.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Risk aversion and risk–return trade-off', '3'], ['Maturity premium explained', '3'], ['Equity risk premium explained', '3'], ['Evidence or caveat', '1']] } },
          ],
          formulas: ['capm'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'mockd-q4a',
          label: '4(a)',
          marks: 20,
          type: 'calc',
          topics: ['cost-of-capital', 'capital-budgeting'],
          prompt: t`Dunmore Data plc has 20 million shares outstanding, trading at €6.50 per share. It has a €60 million bond outstanding which is trading at 103; the bond's coupon is 5% and its yield to maturity is 4.4%. The company's beta is 1.15, the yield on risk-free government bonds is 3% and the market risk premium is 6.5%. The corporate tax rate is 12.5%. **(i)** Calculate Dunmore Data's weighted average cost of capital. **(ii)** Dunmore Data is considering expanding its existing data-centre business. The expansion will cost €12 million today and is expected to generate after-tax cash flows of €2.2 million a year for eight years. Using your answer to (i), calculate the NPV of the expansion and advise whether it should go ahead.`,
          approach: t`The bond trades **above** par (coupon 5% > yield 4.4%): use the yield. The market risk premium is given directly, so do not subtract the risk-free rate again. The expansion is in the existing business, so the company WACC is the right rate.`,
          working: [
            t`**Market values:** $E = 20m \times 6.50 = €130m$; $D = 60m \times 1.03 = €61.8m$; $V = €191.8m$`,
            t`**Weights:** $E/V = 67.78\%$; $D/V = 32.22\%$`,
            t`**Cost of equity (CAPM):** $r_E = 3\% + 1.15 \times 6.5\% = 10.475\%$`,
            t`**After-tax cost of debt:** $4.4\% \times (1 - 0.125) = 3.85\%$`,
            t`**WACC:** $0.6778(10.475\%) + 0.3222(3.85\%) = 7.10\% + 1.24\% = 8.34\%$`,
            t`**(ii) Annuity factor at 8.34%, 8 years:** $\dfrac{1 - 1.0834^{-8}}{0.0834} = 5.673$`,
            t`**NPV:** $-12 + 2.2 \times 5.673 = -12 + 12.48 = +€0.48m$`,
          ],
          result: t`WACC **≈ 8.34%**; NPV **≈ +€0.48m**: go ahead (but the margin is thin).`,
          answer: [
            { heading: 'Advice', list: ['Positive NPV, so the expansion adds value at the company\'s cost of capital.', 'The company WACC is appropriate because the project is an expansion of the **existing** business (same risk).', 'But the NPV is only 4% of the investment: a small fall in cash flows (about 4%) or a slightly higher discount rate would make it negative, so sensitivity analysis is essential.'] },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['Market values of equity and debt (bond at 103)', '4'], ['Weights', '2'], ['CAPM with MRP given directly', '3'], ['After-tax cost of debt using YTM', '3'], ['WACC', '2'], ['Annuity factor and NPV', '4'], ['Advice with justification', '2']] } },
          ],
          tips: ['Common mistakes: using the 5% coupon; using €60m face value; computing 1.15 × (6.5% − 3%) when 6.5% is already the premium.'],
          formulas: ['wacc', 'capm', 'time-value', 'npv'],
        },
        {
          id: 'mockd-q4b',
          label: '4(b)',
          marks: 10,
          type: 'essay',
          topics: ['cost-of-capital'],
          prompt: t`**(b)** Explain why the WACC should be calculated using the market values of debt and equity rather than their book values, and why the cost of debt is adjusted for tax while the cost of equity is not.`,
          answer: [
            { heading: 'Market values, not book values', list: ['WACC is the return investors require **today** on the capital they could withdraw and invest elsewhere: that is the market value of their claims.', 'Book values are historic (what shareholders paid in years ago plus retained profits), and equity book values can be far below market value (e.g. a market-to-book of 3 or more for many tech firms).', 'Using book values would understate the weight of equity (the more expensive source) and so understate the WACC.', 'Market values also reflect current risk and expectations.'] },
            { heading: 'Tax adjustment for debt only', list: ['Interest is a **tax-deductible expense**: each €1 of interest saves T in tax, so the true cost to the firm is $r_D(1 - T)$.', 'Dividends are paid from **after-tax** profit and are not deductible, so there is no tax saving on equity.', 'This tax shield is why debt looks cheap in the WACC and why M&M with taxes says debt adds value.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Market vs book value reasoning', '5'], ['Tax deductibility of interest, not dividends', '5']] } },
          ],
          formulas: ['wacc', 'mm-propositions'],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'mockd-q5a',
          label: '5(a)',
          marks: 10,
          type: 'calc',
          topics: ['dividends', 'raising-equity'],
          prompt: t`Moher Media plc has 10 million shares outstanding, trading at €84 cum-dividend. Ignore taxes. **(i)** Moher declares a dividend of €2 per share. What share price would you expect on the ex-dividend date, and why? **(ii)** Instead of the dividend, Moher announces a 3-for-1 stock split. What would you expect to happen to the share price, and to the wealth of a shareholder who owns 300 shares? **(iii)** Instead, Moher pays a 10% stock dividend. How many shares will be outstanding, and what would you expect the share price to be? Explain why neither the stock split nor the stock dividend is a real payout to shareholders.`,
          working: [
            t`**(i) Ex-dividend price:** $84 - 2 = €82$. From the ex-date, buyers no longer receive the €2, so the share is worth €2 less; €20m of cash leaves the firm.`,
            t`**(ii) Split:** each share becomes 3: price $= 84/3 = €28$. Holder: $300 \times 84 = €25{,}200$ before; $900 \times 28 = €25{,}200$ after: unchanged.`,
            t`**(iii) 10% stock dividend:** shares $= 10m \times 1.1 = 11m$; price $= 84/1.1 = €76.36$ (total value still €840m).`,
          ],
          result: t`Ex-dividend **€82**; after split **€28** (holder still worth €25,200); after stock dividend **11m shares at €76.36**.`,
          answer: [
            { heading: 'Why splits and stock dividends are not payouts', list: ['No cash leaves the firm: the same assets and cash flows are divided among more shares, so each shareholder owns the same proportion.', 'They are "cutting the pizza into more slices".', 'Firms may still use them to bring the price into a more popular trading range or as a signal of confidence, and markets sometimes react positively for that reason.'] },
            { heading: 'Marking guide (10)', table: { columns: ['Element', 'Marks'], rows: [['Ex-dividend price with reason', '2'], ['Split price and wealth', '3'], ['Stock dividend shares and price', '2'], ['Why not a real payout', '3']] } },
          ],
          formulas: ['payout-mechanics'],
        },
        {
          id: 'mockd-q5b',
          label: '5(b)',
          marks: 20,
          type: 'essay',
          topics: ['dividends'],
          prompt: t`**(b)** In perfect capital markets, paying a dividend does not change the value of a shareholder's investment. In practice, many investors clearly prefer companies that pay regular dividends. Explain why, with reference to taxes, clienteles, signalling and behavioural explanations, and discuss whether managers should cater to this preference. Use examples.`,
          answer: [
            { heading: 'The benchmark', list: ['M&M (1961): with no taxes, transaction costs or information problems, investors can make **homemade dividends** by selling shares, so payout policy is irrelevant (part (a) shows the price drops by the dividend).'] },
            {
              heading: 'Why investors prefer dividends in practice',
              list: [
                { label: 'Taxes', items: ['Taxes usually **favour capital gains** (taxed only on sale, so deferrable). So taxes cannot explain a preference for dividends for most taxable investors, but some investors are **tax-exempt** (pension funds, charities) or face low dividend taxes, so for them dividends cost nothing extra.'] },
                { label: 'Clienteles', items: ['Retirees, income funds and endowments need regular cash; selling shares costs fees and effort, so they choose high-payout firms (utilities, tobacco, banks).', 'Some funds are only allowed to spend income, not capital.'] },
                { label: 'Signalling', items: ['Managers know more than investors; a regular, rising dividend backed by cash is a costly, credible signal of strong future earnings (Lintner smoothing). Cuts are punished: Shell\'s 2020 cut, its first since the 1940s.'] },
                { label: 'Behavioural explanations', items: ['**Mental accounting:** investors treat dividends as spendable "income" but feel selling shares is "eating into capital".', '**Self-control:** a fixed dividend limits the temptation to overspend.', '**Bird in the hand:** dividends feel certain compared with future gains.'] },
                { label: 'Agency', items: ['Paying out cash stops managers wasting it (free cash flow problem), so investors value the commitment.'] },
              ],
            },
            {
              heading: 'Should managers cater to it?',
              list: ['**Catering theory** (Baker & Wurgler): managers pay dividends when investors put a premium on dividend payers, and stop when they don\'t.', '**For:** catering can lower the cost of equity, broaden the investor base and signal discipline.', '**Against:** paying dividends while issuing shares or cutting good investment destroys value; a dividend that later has to be cut sends a damaging signal; buybacks may suit taxable investors better.', '**View:** fund all positive-NPV projects first, then set a **sustainable** payout that suits the firm\'s shareholder base, using buybacks for one-off surplus cash.'],
            },
            { heading: 'Marking guide (20)', table: { columns: ['Element', 'Marks'], rows: [['M&M benchmark', '2'], ['Taxes (correct direction)', '3'], ['Clienteles with examples', '3'], ['Signalling with example', '3'], ['Behavioural explanations', '3'], ['Catering: for, against and a view', '6']] } },
          ],
          tips: ['Common mistake: saying taxes make investors prefer dividends. For most taxable investors it is the other way round: explain who is tax-neutral instead.'],
          formulas: ['payout-mechanics'],
        },
      ],
    },
  ],
};
