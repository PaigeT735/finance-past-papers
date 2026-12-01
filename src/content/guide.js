import { t } from '../lib/tag.js';

/**
 * Trends & Predictions: built from the five past papers on this site
 * (Apr 2020, May 2021, May 2022, Dec 2024, Dec 2025), the 2026/27 lecture
 * slides (L1, L2, L4–L14), lecture notes L1–L11 and reading notes
 * (S&S Ch 6, 8, 9, 12, 13, 15, 16; Brealey Ch 1, 5), following the
 * five-paper analysis of 1 December 2026.
 */
const Y = '✓';
const C = '✓ (Q1)';

export default {
  kind: 'guide',
  group: 'ref',
  id: 'trends',
  title: 'Trends & Predictions',
  short: 'Trends',
  accent: 'general',
  summary: t`What has come up in the five past papers on this site, what repeats, what is likely this time, and how to revise. **Based on the five past papers and this year's lecture slides and readings**, so you can see both what is always asked and what is taught but has never been asked. Predictions are evidence-based guesses, not certainties. **Mocks D, E and F** put them into full practice papers.`,
  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: 'evidence',
      title: 'What this is based on',
      blocks: [
        {
          list: [
            '**Five past papers:** April 2020 and May 2021 (online, open book), May 2022, December 2024 and December 2025 (closed book). That is **50 question parts**.',
            '**2026/27 lecture slides:** Lectures 1, 2 and 4–14 (Dr Martha O\'Hagan), plus your notes for Lectures 1–11 and the Excel examples.',
            '**Readings:** chapter notes on Schoenmaker & Schramade (S&S) Chapters 6, 8, 9, 12, 13, 15 and 16, and Brealey et al. Chapters 1 and 5.',
            { label: 'Not available, so treat these areas with more caution', items: ['The **Lecture 3** deck (annuities): its content is inferred from the Excel workbook and Brealey Chapter 5.', '**Lectures after 14:** capital structure, payouts, working capital and any macro material come from S&S and the papers only.', '**Working capital** is examined every year but is **not on this year\'s course overview slide**, so check Blackboard.', 'A 2023 paper, the in-class test and a module descriptor.'] },
            'Five papers is a small sample: patterns are strong where a topic appears in **all five**, weaker where it appears once or twice.',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'format',
      title: 'Exam format',
      blocks: [
        {
          table: {
            columns: ['Paper', 'Setting', 'Time', 'Question 1', 'Optional (2 of Q2–5)', 'Calculations'],
            rows: [
              ['Apr 2020', 'Online, open book', '1.5 h (+30 min upload)', '30 marks (10 + 20)', '35 marks each (20 + 15)', 'None'],
              ['May 2021', 'Online, open book', '1.5 h (+30 min upload)', '40 marks (4 × 10)', '30 marks each (essays)', 'None'],
              ['May 2022', 'Exam hall, closed book', '2 h', '40 marks (15 + 15 + 10)', '30 marks each', 'WACC; NPV with tax, depreciation and working capital'],
              ['Dec 2024', 'Exam hall, closed book', '2 h', '40 marks (20 + 20)', '30 marks each', 'WACC'],
              ['Dec 2025', 'Exam hall, closed book', '2 h', '40 marks (20 + 20)', '30 marks each', 'WACC; two-stage dividend discount model'],
            ],
          },
        },
        {
          heading: 'What to expect',
          list: [
            'The current format (Dec 2024 and Dec 2025): **2 hours, closed book, non-programmable calculator**, Question 1 compulsory (**two 20-mark essays**), then **two of Questions 2–5** at 30 marks each, split 15 + 15, 20 + 10 or 10 + 10 + 10.',
            '**Timing:** about 48 minutes on Question 1 and 36 on each optional question.',
            'The exam is mostly **essays** (roughly 70–80% of marks), with one or two **calculation** parts in the optional questions.',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'map',
      title: 'Topic map: every paper',
      blocks: [
        {
          paras: ['✓ = examined; (Q1) = in the compulsory question. Question numbers show where.'],
          table: {
            columns: ['Topic', 'Apr 2020', 'May 2021', 'May 2022', 'Dec 2024', 'Dec 2025', 'Count'],
            rows: [
              ['**Agency problems / governance / objective of the firm**', `${C} 1b`, `${Y} Q2`, `${C} 1a`, `${C} 1b`, `${C} 1a`, '**5 / 5**'],
              ['**Working capital**', `${Y} 5b`, `${C} 1c`, `${Y} 2b`, `${Y} 4a`, `${C} 1b`, '**5 / 5**'],
              ['**Capital budgeting methods other than NPV** (payback, IRR, PI, ARR)', `${Y} 3a`, `${C} 1d (IRR)`, `${C} 1b`, `${Y} 3a`, `${Y} 2a`, '**5 / 5**'],
              ['**Capital structure theories** (M&M, trade-off, pecking order)', `${Y} 4a`, `${Y} Q5`, `${Y} 2a`, `${Y} 3b`, `${Y} 3b`, '**5 / 5**'],
              ['**Dividend policy / returning cash**', `${Y} 5a (+ 4b buybacks)`, `${Y} Q3`, `${Y} Q4`, `${Y} 5a`, `${Y} 5b`, '**5 / 5**'],
              ['**Why calculate WACC / cost of capital for projects**', `${Y} 2b`, `${Y} Q4`, `${Y} 3c`, `${Y} 2c`, `${Y} 4b`, '**5 / 5**'],
              ['**WACC calculation** (CAPM + dividend growth model + bond at a discount)', '', '', `${Y} 3a–b`, `${Y} 2a`, `${Y} 4a`, '3 / 5 (all 3 closed-book exams)'],
              ['Relevant cash flows / NPV inputs', '', '', `${Y} 5b`, `${C} 1a`, `${Y} 2b`, '3 / 5 (last 3 in a row)'],
              ['Debt vs equity: investor and/or issuer view', '', '', `${C} 1c`, `${Y} 4b`, `${Y} 3a`, '3 / 5 (last 3 in a row)'],
              ['Bond prices and yields', `${Y} 2a (+ 1a)`, `${C} 1a`, '', `${Y} 5b`, '', '3 / 5'],
              ['CAPM intuition', `${Y} 3b`, `${C} 1b`, '', `${Y} 2b`, '', '3 / 5'],
              ['NPV calculation (tax, depreciation, salvage, working capital)', '', '', `${Y} 5a`, '', '', '1 / 5'],
              ['Dividend discount model calculation', '', '', '', '', `${Y} 5c`, '1 / 5 (new)'],
              ['Inflation and deflation in the economy', '', '', '', '', `${Y} 5a`, '1 / 5 (new)'],
              ['Share buybacks (on their own)', `${Y} 4b`, '', '', '', '', '1 / 5'],
              ['Secondary-market prices (why firms monitor them)', `${C} 1a`, '', '', '', '', '1 / 5'],
            ],
          },
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'course',
      title: 'Course content vs past exams',
      blocks: [
        {
          paras: ['**About two thirds of what is taught has never been examined directly.** The papers draw almost entirely on governance (L2), capital budgeting (L8–L10), cost of capital (L13–L14) and three topics beyond the slides seen: capital structure, payouts and working capital. The bond, equity, risk and time-value lectures (L2–L7, L11–L12) are badly under-examined.'],
          table: {
            columns: ['Lecture / reading', 'What is taught', 'Examined', 'Taught but never examined'],
            rows: [
              ['**L1** Objective of the company; types of firm (S&S Ch 1–2; Brealey Ch 1)', 'Shareholder, refined shareholder, stakeholder and integrated models; FV, SV, EV; externalities; CFO decisions; sole trader, partnership, corporation, co-ops, B Corps, state bodies', 'Only as the premise of agency questions (2021 Q2, 2025 Q1a)', 'Models of the firm as a question; forms of business; why "maximise profit" is ill-defined; ethics and reputation'],
              ['**L2** Corporate governance; accounting vs finance', 'Agency problems; asymmetric information; six mitigation mechanisms; board independence; failures (Nestlé, Enron, VW, Wirecard); book vs market value; M/B and P/E', 'Agency **5/5**', 'Board-independence tests; why governance fails; ownership structures; book vs market value; M/B and P/E; limits of accounting data'],
              ['**L2–L3** Time value of money (Brealey Ch 5)', 'PV and FV; solving for r; annuities; perpetuities and growing perpetuities; APR vs EAR; real vs nominal (Fisher)', 'Never as a topic (used inside DDM and WACC)', '**All of it**'],
              ['**L4** Bonds', 'Debt vs equity for issuer and investor; bank loan vs bond; primary vs secondary; secured, floating; green and social bonds; pricing', 'Debt vs equity 3/5', 'Bank loans vs bonds; bond types; green/social bonds; pricing a bond numerically'],
              ['**L5** Coupons, prices and yields (S&S Ch 8)', 'What sets the coupon; credit ratings; YTM; price–yield link; pull to par; credit spread; yield curve; comparing coupons across issuers and years', 'Coupon vs yield 3/5', 'Ratings, spreads, the yield curve; Ireland 1996 vs now, Germany vs Italy, 2y vs 10y; any price calculation; duration'],
              ['**L6** Equities (S&S Ch 9)', 'Angels, VC, PE; IPO and SEO (LinkedIn, Facebook); common vs preference shares; book, market, liquidation value; comparables (P/E, P/B, EV/EBITDA); growth vs income stocks', '**Never**', '**All of it**'],
              ['**L7** Valuing shares', 'DDM with zero, constant and non-constant growth; intrinsic vs market value; why firms watch their share price; non-payers; dividend yield + capital gains yield', 'Non-constant DDM (2025); share price monitoring (2020)', 'Constant growth; over/undervaluation; expected-return split; valuing non-payers'],
              ['**L8** Capital budgeting I (S&S Ch 5–6)', 'NPV rule; IRR; SV and EV in project returns; how externalities become material (carbon tax, regulation, reputation)', 'Methods **5/5**', 'NPV/IRR as a calculation; SV/EV and internalisation entirely'],
              ['**L9** Capital budgeting II', 'IRR problems; payback and discounted payback; PI and capital rationing; behavioural bias', 'Methods **5/5**', 'Capital rationing calculation; overconfidence and optimism (S&S 6.3)'],
              ['**L10** Which cash flows?', 'Cash flow vs profit; eight rules; Toys Ahoy; limits of project analysis', '3/5 + one NPV calculation (2022)', 'Qualitative limits of appraisal; working capital in project cash flows'],
              ['**L11** Risk and return (S&S Ch 12)', 'Risk aversion; long-run asset returns; maturity vs risk premium; mean, variance, σ; unique vs market risk; diversification', '**Never**', '**All of it, including every calculation**'],
              ['**L12** Diversification and the CAPM', 'Correlation; portfolio risk; CAPM; beta; judging a fund\'s expected return', 'CAPM intuition 3/5; CAPM in WACC', 'Portfolio calculations; beta interpretation; under/overpriced shares'],
              ['**L13** Cost of debt and equity (S&S Ch 13)', 'Required return; g = plowback × ROE; DDM vs CAPM; cost of debt = YTM; preference shares; market weights', 'WACC calc 3/5; why WACC **5/5**', 'Plowback × ROE; DDM vs CAPM pros and cons; preference shares'],
              ['**L14** WACC', 'Market weights (incl. via M/B); tax; leverage and beta; hurdle rate; company vs project rate', '**5/5** (concept)', 'Tax and leverage effects on WACC; market value via M/B'],
              ['**S&S Ch 15** Capital structure', 'MM I and II; tax shield; distress; trade-off; agency costs; pecking order; market timing; E and S effects', 'Theories **5/5**', 'MM and tax-shield calculations; distress costs alone; market timing; E and S effects on leverage'],
              ['**S&S Ch 16** Issues and payouts', 'IPO, SEO and rights issues; hot and cold markets; announcement effect; dividend timeline; splits and stock dividends; buybacks; catering', 'Dividends **5/5**; buybacks 2020', 'Equity and rights issues; splits and stock dividends; catering; buyback timing'],
              ['**Working capital** (every paper; not on the 2026 overview slide)', 'Components; liquidity vs profitability; CCC; liquidity ratios; financing strategies', 'Conflicts and components **5/5**', 'Liquidity ratios; cross-industry comparison; negative CCC'],
              ['**Macro / FT reading**', 'Inflation and deflation; rates and yields', '2025 Q5a', 'Central-bank rate rises and asset values; sovereign spreads'],
            ],
          },
        },
        {
          heading: 'The biggest gaps',
          list: [
            { label: 'Whole lectures never examined', items: ['**L6 Equities:** raising equity, IPOs, preference shares, comparables.', '**L11 Risk and return:** return and standard deviation, risk premia, unique vs market risk.', '**Time value of money:** annuities, perpetuities, EAR, Fisher.'] },
            { label: 'Calculations taught with worked examples but never set', items: ['Bond price and holding-period return.', 'Payback, PI and capital rationing.', 'Portfolio return and risk.', 'Constant-growth DDM and plowback × ROE.', 'Comparables valuation.', 'MM with taxes.', 'Rights issues.'] },
            '**The S&S sustainability layer:** SV and EV in investment decisions (L8 slides 5–6), E and S effects on capital structure, and green bonds. Since 2025 cited S&S by name, this is the **most likely new source of an essay**.',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'patterns',
      title: 'Patterns and trends',
      blocks: [
        {
          heading: 'Fixed every year',
          list: [
            '**Six topics appear in all five papers:** agency/governance, working capital, capital budgeting methods, capital structure theories, dividend policy and the purpose of WACC. With only five questions per paper, most of each exam is these six topics in a new order.',
            '**Agency problems are in the compulsory Question 1** in four of five papers, including the last three in a row. The 2025 version reframed it around Schoenmaker & Schramade\'s **long-term value creation**.',
          ],
        },
        {
          heading: 'The wording repeats almost word for word',
          list: [
            '"Explain the intuition behind the CAPM": 2020, 2021, 2024.',
            '"Why do investors and firms calculate the WACC": 2020, 2022, 2024 (and 2025: "Why might the WACC of a firm be calculated?").',
            '"Describe what is meant by working capital … potential conflicts … how much to hold": 2021, 2022, 2024.',
            '"Apart from NPV … capital budgeting … uses and drawbacks": 2022, 2024, 2025 (2020 similar).',
            '"Describe the main theories … debt and equity … capital structure": every year.',
            '**Practical meaning:** a prepared, well-structured answer for each recurring question is the single best investment of revision time.',
          ],
        },
        {
          heading: 'Trends',
          list: [
            '**Calculations rose after the move back to closed-book exams:** none in 2020–21; one or two per paper since 2022. A **WACC calculation** has appeared in every closed-book paper, always in an optional question, always with a bond trading below par and both CAPM and dividend-growth inputs.',
            '**The WACC question alternates the dividend trap:** "expected to pay" (D₁, May 2022) vs "recently paid" (D₀, needs × (1 + g), Dec 2024).',
            '**Each recent paper adds something new:** 2022 an NPV with tax and working capital; 2024 relevant cash flows in Question 1; 2025 a two-stage DDM, inflation/deflation and long-term value. Expect at least one new angle.',
            '**Cash-flow estimation is rising:** what to include/exclude or "NPV is only as good as its inputs" in each of the last three papers.',
            '**Debt vs equity** appeared in each of the last three papers (investor view, issuer view, or why mix both).',
          ],
        },
        {
          heading: 'Connections examiners like',
          list: [
            'Agency ↔ dividends (free cash flow), ↔ debt (discipline), ↔ capital structure (agency costs of debt).',
            'WACC ↔ CAPM ↔ capital budgeting (discount rate) ↔ capital structure (M&M: debt changes WACC).',
            'Bonds ↔ cost of debt (use the yield, not the coupon) ↔ inflation and interest rates.',
            'Dividends ↔ DDM valuation ↔ cost of equity (dividend growth model).',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'predictions',
      title: 'Predictions',
      blocks: [
        {
          heading: 'The expected paper',
          list: [
            '**Question 1:** agency plus one other staple (2 × 20 marks). Question 1 has never contained a calculation.',
            '**A WACC calculation** paired with a conceptual follow-up, probably with a new twist in the inputs.',
            '**Essays** on capital budgeting, capital structure, payouts and working capital, each reworded.',
            '**One or two less familiar parts**, most likely from bonds, risk and diversification, or the S&S sustainability angle.',
            'Probabilities are judgements from five papers and the course content, not certainties.',
          ],
        },
        {
          heading: 'Tier A: high-probability topics (recurring patterns)',
          table: {
            columns: ['Topic', 'Evidence', 'Likely format and new angle'],
            rows: [
              ['**Agency and governance**', '5/5, in Question 1 four times', 'Q1, 20 marks. "Describe four mechanisms" has been asked to death, so expect **evaluation**: executive pay design, why governance fails, ownership structures, or debt as a discipline device'],
              ['**Working capital**', '5/5, three times with near-identical wording', '15–20 marks. Most likely components and conflicts; a **CCC or liquidity-ratio** angle is the natural next step'],
              ['**Capital budgeting methods**', '5/5', '15 marks descriptive, or a calculation (payback, **PI under capital rationing**, NPV vs IRR ranking). Behavioural bias is the S&S angle'],
              ['**Capital structure theories**', '5/5', '15 marks: MM, trade-off, pecking order, plus "applicability" or "which firms". An **MM/tax-shield calculation** is possible'],
              ['**Payout policy**', '5/5', '10–20 marks: why dividends matter despite MM, buybacks, signalling, non-payers'],
              ['**WACC calculation + "why calculate WACC"**', 'Calculation on every closed-book paper; concept 5/5', '15 + 15 or 10 + 10 + 10 in one question. Expect a twist: a second debt issue, preference shares, a risk premium given directly, a **project NPV using the WACC**'],
            ],
          },
        },
        {
          heading: 'Tier B: underrepresented topics that may now appear',
          table: {
            columns: ['Topic', 'Why it is due', 'Likely format'],
            rows: [
              ['**Risk, return and diversification** (L11–L12)', 'Two full lectures; only "CAPM intuition" ever asked', 'Expected return and σ from scenarios; portfolio risk and correlation; systematic vs unique risk'],
              ['**Bond pricing and yields** (L4–L5)', 'Two lectures; three conceptual parts but never a number', 'Price a bond and its holding-period return after a yield change; why coupons differ across issuers and over time; credit ratings'],
              ['**Share valuation** (L6–L7)', 'DDM first set as a calculation in 2025', 'Constant growth, plowback × ROE, intrinsic vs market price; comparables'],
              ['**Debt vs equity**', '3/5, but only from one angle', 'Issuer\'s view, preference shares, bank loan vs bond'],
              ['**Relevant cash flows and NPV inputs**', '3/5', 'A full cash-flow NPV (last set in 2022), or behavioural bias in forecasts'],
              ['**Inflation and interest rates**', 'New in 2025; FT reading is required', 'Rate rises and asset values; real vs nominal'],
            ],
          },
        },
        {
          heading: 'Tier C: less predictable topics that test breadth',
          table: {
            columns: ['Topic', 'Why it could appear'],
            rows: [
              ['Objective of the firm and forms of business organisation', 'Lecture 1 has never been asked directly'],
              ['Social and environmental value in investment decisions', 'S&S cited by name in 2025; L8 has two slides on internalisation'],
              ['Book vs market value; M/B and P/E', 'Taught in L2 and L6 with real company examples'],
              ['Raising equity: angels, VC, IPOs, rights issues', 'L6 and S&S 16.1; never examined'],
              ['Time value of money: annuities, perpetuities, EAR', 'The foundation of the course; never examined as a topic'],
              ['Stock splits, stock dividends, buyback timing, catering', 'S&S Chapter 16 detail beyond "why dividends matter"'],
              ['Financial distress costs; market timing; E and S effects on leverage', 'S&S Chapter 15 beyond the three theories'],
              ['Negative cash conversion cycles; cross-industry working capital', 'A fresh angle on a topic that is certain to appear'],
            ],
          },
        },
        {
          heading: 'How Mocks D–F were built',
          list: [
            '**Short, direct prompts:** one or two sentences per essay part, using the examiner\'s verbs (describe, explain, why, use examples).',
            '**Real layouts:** D copies December 2025\'s mark split, E copies May 2022\'s and F copies December 2024\'s.',
            '**The six staples on every paper:** agency, working capital, capital budgeting, capital structure, payout policy and the WACC.',
            '**Agency in Question 1** every time; a **WACC calculation on two of the three** papers.',
            '**Never-examined content only where it is likely:** calculations the formula sheet already supports (time value of money, bond pricing, the CAPM, project cash flows).',
          ],
        },
        {
          heading: 'Where each mock part comes from',
          table: {
            columns: ['Mock', 'Part', 'Topic', 'Why it is likely'],
            rows: [
              ['**D**', '1(a)', 'Executive pay and other agency remedies', 'Agency 5/5, usually in Q1'],
              ['**D**', '1(b)', 'Working capital in two industries', 'Working capital 5/5; the "conflicts" wording is used up, so an applied version is next'],
              ['**D**', '2(a)', 'Payback, IRR and PI vs NPV', 'Capital budgeting methods 5/5'],
              ['**D**', '2(b)', 'NPV, payback and PI calculation', 'Methods always described, never calculated'],
              ['**D**', '3(a)', 'Bond price, coupon and yield', 'Bond prices and yields 3/5 (2020, 2021, 2024)'],
              ['**D**', '3(b)', 'Systematic vs unsystematic risk', 'CAPM intuition 3/5 (2020, 2021, 2024)'],
              ['**D**', '4', 'WACC calculation; one WACC for all projects?', 'WACC calculation 3/3 closed-book; "same rate for all projects" last asked 2021'],
              ['**D**', '5(a)', 'Trade-off vs pecking order', 'Capital structure 5/5'],
              ['**D**', '5(b)', 'Buybacks vs dividends', 'Payout 5/5; buybacks last asked 2020'],
              ['**E**', '1(a)', 'Forms of business; ownership vs control', 'Agency 5/5; Lecture 1 never examined'],
              ['**E**', '1(b)', 'Cash conversion cycle', 'Working capital 5/5'],
              ['**E**', '1(c)', 'Why calculate the WACC', 'Asked on all five papers'],
              ['**E**', '2(a)', 'Annuity, EAR and perpetuity', 'Time value of money never examined'],
              ['**E**', '2(b)', 'ECB rate rises and asset prices', 'Inflation and deflation first asked in 2025'],
              ['**E**', '3(a)–(b)', 'Bond pricing calculation', 'Bonds asked in words only, never calculated'],
              ['**E**', '3(c)', 'Issuing bonds vs shares', 'Debt vs equity 3/5 (2022, 2024, 2025)'],
              ['**E**', '4', 'Project cash flows and NPV', 'Last calculated in 2022; cash flows to include asked 2022, 2024 and 2025'],
              ['**E**', '5(a)', 'Two-stage DDM', 'DDM calculation first appeared in 2025'],
              ['**E**', '5(b)', 'Why growth firms pay no dividends', 'Payout 5/5; last asked 2021'],
              ['**F**', '1(a)', 'Free cash flow, debt and dividends', 'Agency 5/5; Jensen\'s free cash flow argument is in most model answers'],
              ['**F**', '1(b)', 'Financing working capital', 'Working capital 5/5'],
              ['**F**', '2', 'CAPM, portfolio beta and required return', 'CAPM 3/5 in words, never calculated'],
              ['**F**', '3(a)', 'Modigliani and Miller with and without tax', 'Capital structure 5/5'],
              ['**F**', '3(b)', 'Debt ratios across industries', 'Asked in 2025 as "different types of firms"'],
              ['**F**', '4(a)', 'IRR, and conflicts with NPV', 'IRR asked in 2021; methods 5/5'],
              ['**F**', '4(b)', 'Signalling and clientele', 'Payout 5/5'],
              ['**F**', '5', 'WACC with a recently paid dividend; market vs book values', 'WACC 3/3 closed-book; recently paid dividend was the 2024 trap'],
            ],
          },
        },
        {
          heading: 'Lower-probability topics left out of the mocks',
          list: ['**IPOs and rights issues, preference shares, and the S&S social and environmental material.** None has appeared on the five papers. Read your notes on them once, but they are unlikely to carry a full question.'],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ranked',
      title: 'Ranked topics to prioritise',
      blocks: [
        {
          table: {
            columns: ['Rank', 'Topic', 'Why', 'Goal'],
            rows: [
              ['1', 'Agency problems & long-term value', 'Almost certainly compulsory', 'A 20-mark answer: definition, 5+ examples, 6+ remedies each with an example and limitation'],
              ['2', 'WACC calculation', 'Every closed-book paper; reliable marks', 'Do one in under 15 minutes without notes'],
              ['3', 'Capital structure theories', '5/5', 'Both M&M propositions with and without tax, trade-off, pecking order, evidence'],
              ['4', 'Dividend policy & buybacks', '5/5', 'M&M irrelevance + 6 reasons it matters, with examples'],
              ['5', 'Working capital', '5/5, sometimes compulsory', 'Components, CCC, conflicts per component, financing strategies'],
              ['6', 'Capital budgeting methods', '5/5', 'How, uses, drawbacks for payback, discounted payback, IRR, PI, ARR'],
              ['7', 'Relevant cash flows / NPV inputs + NPV calculation', 'Rising trend', 'Include/exclude list; a full NPV with tax and working capital'],
              ['8', 'Purpose of WACC / project-specific rates', '5/5', 'Firm and investor reasons; why not one rate for all projects'],
              ['9', 'Debt vs equity', 'Last three papers', 'The four-box table and why investors mix both'],
              ['10', 'CAPM intuition', '3/5', 'Systematic vs specific risk, beta, SML, limits'],
              ['11', 'Bonds: prices, yields, coupon vs yield', '3/5', 'Inverse relationship, causes, a quick price calculation'],
              ['12', 'DDM (one- and two-stage)', 'New in 2025', 'Two-stage valuation in under 10 minutes'],
              ['13', 'Risk, return and diversification', 'Two lectures, never examined (Tier B)', 'Expected return and σ from scenarios; portfolio σ; why correlation matters'],
              ['14', 'Time value of money; equity raising; comparables', 'Never examined (Tier C)', 'Perpetuities, annuity payments, EAR; TERP; P/E and EV/EBITDA valuation'],
              ['15', 'S&S social and environmental value', 'Most likely new essay source', 'Internalisation channels with examples; carbon cost inside an NPV'],
              ['16', 'Inflation/deflation; secondary markets', 'Single appearances', 'One page of notes each'],
            ],
          },
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'question-types',
      title: 'The 10 most likely question types',
      blocks: [
        {
          list: [
            '**1. "Why might managers not act in the (long-term) interest of shareholders? Describe measures and whether they work."** (20 marks, Q1)',
            '**2. A WACC calculation** from bond, share and beta data, with an after-tax cost of debt and two cost-of-equity methods. (10–15 marks)',
            '**3. "Why do firms and investors calculate WACC?"** or "should one rate be used for all projects?" (10–15 marks)',
            '**4. "Describe the main capital structure theories … how applicable in reality / how they vary by firm type."** (15–20 marks)',
            '**5. "Why does dividend policy matter despite M&M?" / "How should a firm return cash?"** (10–30 marks)',
            '**6. "What is working capital … components … conflicts / factors in how much to hold."** (15–20 marks)',
            '**7. "Apart from NPV, what capital budgeting methods … uses and drawbacks."** (15–20 marks)',
            '**8. "Which cash flows should be included / excluded?" or "NPV is only as good as its inputs."** (15–20 marks)',
            '**9. "Pros and cons of debt and equity for investors and/or firms."** (10–15 marks)',
            '**10. A short calculation from an unexamined lecture:** scenario risk and return, bond price and holding-period return, capital rationing with PI, constant-growth DDM with plowback × ROE, comparables, a rights issue or MM with taxes. (10–15 marks)',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'formulas',
      title: 'Key formulas and concepts',
      blocks: [
        {
          paras: ['The full set, with worked examples, is on the **Formula Sheet** tab. These are the ones the papers actually use.'],
          table: {
            columns: ['Concept', 'Formula / key idea'],
            rows: [
              ['WACC', t`$WACC = \frac{E}{V}r_E + \frac{D}{V}r_D(1 - T)$, market values; $D$ = face × price/100`],
              ['CAPM', t`$r_E = r_f + \beta(r_m - r_f)$`],
              ['Dividend growth model', t`$r_E = \frac{D_1}{P_0} + g$; $\;D_1 = D_0(1 + g)$ if "recently paid"`],
              ['Gordon growth / two-stage DDM', t`$P_0 = \frac{D_1}{r - g}$; two-stage: PV of each high-growth dividend + $\frac{P_N}{(1+r)^N}$ with $P_N = \frac{D_{N+1}}{r - g}$`],
              ['NPV / IRR / PI', t`$NPV = -C_0 + \sum \frac{C_t}{(1+r)^t}$; IRR makes NPV = 0; $PI = \frac{NPV}{C_0}$ (lecture) or $\frac{PV(\text{inflows})}{C_0}$: same ranking`],
              ['Time value of money', t`Perpetuity $\frac{C}{r}$; growing $\frac{C_1}{r - g}$; annuity $C\frac{1 - (1+r)^{-n}}{r}$; $EAR = (1 + \frac{APR}{m})^m - 1$`],
              ['Risk and return', t`$E(r) = \sum p_s r_s$; $\sigma = \sqrt{\sum p_s(r_s - E(r))^2}$; $\beta = \rho\,\sigma_i / \sigma_m$`],
              ['Growth from plowback', t`$g = b \times ROE$ with $b = 1 - \text{payout}$; $r = \frac{D_1}{P_0} + g$ (dividend yield + capital gains yield)`],
              ['Comparables', t`Equity $= P/E \times$ earnings; $EV = \text{multiple} \times EBITDA$, equity $= EV - \text{net debt}$`],
              ['Rights issue', t`$TERP = \frac{N P_0 + N_{new} P_{issue}}{N + N_{new}}$; right $= TERP - P_{issue}$ per new share`],
              ['Liquidity ratios', 'Current = CA ÷ CL; quick = (CA − inventory) ÷ CL; inventory and payable days on cost of sales, receivable days on sales'],
              ['Operating cash flow', t`$OCF = (R - E)(1 - T) + T \times Dep$`],
              ['After-tax salvage', t`$S - T(S - BV)$; working capital: build-up = outflow, recovered at the end`],
              ['Bond price', t`$P = \sum \frac{C}{(1+y)^t} + \frac{F}{(1+y)^n}$; coupon < yield ⇔ price < par`],
              ['M&M', t`$V_L = V_U$ (no tax); $V_L = V_U + T_cD$; $r_E = r_0 + (r_0 - r_D)(1 - T_c)\frac{D}{E}$`],
              ['Working capital', t`$NWC = CA - CL$; $CCC = \text{inventory days} + \text{receivable days} - \text{payable days}$`],
              ['Fisher', t`$(1 + r_{\text{nominal}}) = (1 + r_{\text{real}})(1 + \pi)$`],
              ['Agency costs', 'Monitoring + bonding + residual loss'],
              ['Pecking order', 'Retained earnings → debt → equity'],
              ['Dividend irrelevance (M&M 1961)', 'Value depends on investment policy; homemade dividends'],
            ],
          },
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'traps',
      title: 'Common traps',
      blocks: [
        {
          list: [
            '**Cost of debt = yield, not coupon.** The coupon only tells you the bond trades at a discount (coupon < yield) or premium.',
            '**Debt in WACC at market value:** €50m face trading at 91 is €45.5m.',
            '**D₀ vs D₁:** "recently paid" → multiply by (1 + g); "expected" → use as given.',
            '**Tax:** after-tax cost of debt only; never adjust the cost of equity for tax.',
            '**Two cost-of-equity answers:** show both (CAPM and DGM) and say which you use, or average them.',
            '**NPV:** add back depreciation (keep its tax shield); exclude interest and sunk costs; include opportunity costs and working capital; recover working capital at the end; tax the salvage gain over book value.',
            '**Two-stage DDM:** the terminal value at year N uses D(N+1), and must itself be discounted back N years.',
            '**Nominal vs real:** discount nominal cash flows at a nominal rate.',
            '**M&M tax shield:** the annual saving is T × interest; T × D is its present value.',
            '**Essays:** lists without explanation score low. For each point: explain → example → evaluate. Answer every part of the question ("and do they work?", "for investors **and** firms", "how applicable in reality?").',
            '**Capital rationing:** PI ranking is only optimal for divisible projects. With whole projects, check combinations that use the budget.',
            '**Plowback, not payout:** g = (1 − payout) × ROE, and D₁ = payout × next year\'s EPS.',
            '**Bond a year later:** count the years left (n − 1), and include the coupon in the holding-period return.',
            '**Comparables:** subtract net debt from EV before dividing by shares.',
            '**Rights issues:** the discount hurts only shareholders who neither take up nor sell their rights.',
            '**Rubric:** answer exactly two optional questions; extra ones are not marked.',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'plan',
      title: 'Revision plan',
      blocks: [
        {
          paras: ['Ordered by exam probability and how many marks each hour of revision buys. Each session is about 2–3 hours.'],
          table: {
            columns: ['Session', 'Focus', 'What to do'],
            rows: [
              ['1', 'WACC + CAPM + DGM', 'Redo the WACC questions from May 2022, Dec 2024, Dec 2025, Mock D Q4 and Mock F Q5 without notes. Learn the D₀/D₁ and market-value traps.'],
              ['2', 'Agency & long-term value', 'Write a full 20-mark plan from memory; compare with May 2022 Q1a, Dec 2024 Q1b, Dec 2025 Q1a, Apr 2020 Q1b, May 2021 Q2.'],
              ['3', 'Capital structure + debt vs equity', 'M&M formulas with and without tax, trade-off, pecking order, examples by industry; the four-box debt/equity table.'],
              ['4', 'Dividends + buybacks + DDM', 'M&M irrelevance with the homemade-dividend example; 6 reasons it matters; one- and two-stage DDM calculations.'],
              ['5', 'Capital budgeting + cash flows', 'Methods essay (Mock D Q2a, Mock F Q4a); include/exclude list; the May 2022 Q5 NPV, Mock D Q2b and the full cash-flow NPV in Mock E Q4.'],
              ['6', 'Working capital + bonds + CAPM intuition', 'Working capital essay with CCC; bond price/yield causes and one price calculation; CAPM in five sentences.'],
              ['7', 'Never-examined lectures (Tier B/C)', 'Time value of money (Mock E Q2a), bond pricing (Mock E Q3), CAPM and portfolio beta (Mock F Q2), two-stage DDM (Mock E Q5a); then a quick read of IPOs, rights issues, preference shares and S&S value.'],
              ['8', 'Timed mocks', 'Sit Mock D first (most likely), then E and F, each in 2 hours closed book. Mark yourself with the marking guides and revisit the weakest topic.'],
              ['Final day', 'Lighter topics + review', 'S&S social and environmental value, forms of business, inflation; re-read the traps list and the formula sheet.'],
            ],
          },
        },
        {
          heading: 'Exam technique',
          list: [
            'Pick your optional questions in the first five minutes: prefer ones with a calculation you can do reliably.',
            'For 20-mark essays: definition → 4–6 developed points with examples → evaluation → conclusion. For 10-mark parts: 3–4 points.',
            'In calculations write the formula first, then the numbers: method marks survive arithmetic slips.',
          ],
        },
      ],
    },
  ],
};
