import { t } from '../lib/tag.js';

/**
 * v2: Exam intelligence. Part 1 (examination intelligence report) and Part 4
 * (final exam strategy) of "Intro to Finance (BUU22550): Exam intelligence
 * report and five mock papers" (12 December 2026). Parts 2 and 3 are the five
 * v2 mock papers and their answers.
 */
const D = '—';

export default {
  kind: 'guide',
  group: 'v2',
  id: 'v2-intel',
  title: 'v2: Exam intelligence & strategy',
  short: 'v2: Intel',
  accent: 'general',
  summary: t`The exam intelligence report (Part 1) and final exam strategy (Part 4) behind the **v2 mock papers**: every past paper analysed, the confirmed exam structure, a topic frequency matrix, long-term patterns vs recent direction, how the examiner behaves, underexamined material, a recency-weighted prediction table, what to revise first, key formulas, examiner traps and the order to sit the v2 mocks. Report dated 12 December 2026.`,
  sections: [
    /* ------------------------------------------------------------------ 1.1 */
    {
      id: 'v2-documents',
      title: '1.1 Documents analysed',
      blocks: [
        {
          heading: 'In chronological order',
          table: {
            columns: ['#', 'Exam (actual date)', 'Type', 'Examiner', 'Format', 'Predictive weight'],
            rows: [
              ['1', 'BUU22550, Trinity Term 2019 (date shown as "XXXX 2019")', 'Actual exam, in person', "Prof Martha O'Hagan Luff", '1.5 h; Q1 compulsory (40: 15/15/10) + 2 of 4 (30 each)', '60% (7 years old, shorter exam)'],
              ['2', 'BUU22550, 30 Apr 2020', 'Actual exam, online (Covid)', "O'Hagan Luff", '1.5 h + upload; Q1 (40: 10/20) + 2 of 4 (30)', '60% (online, so no calculations)'],
              ['3', 'BUU22550, 11 May 2021', 'Actual exam, online', "O'Hagan Luff", '1.5 h + upload; Q1 (40: 4 × 10) + 2 of 4 (30, single essays)', '60%'],
              ['4', 'BUU22550, 5 May 2022', 'Actual exam, in person (PDF and .docx copies)', "O'Hagan Luff", '2 h; Q1 (40: 15/15/10) + 2 of 4 (30)', '80%'],
              ['5', 'BUU22550, 27 Apr 2023', 'Actual exam', 'Dr Supriya Kapoor', '2 h; any 4 of 6 (25 each); formula sheet', '20%: different examiner and format; calculation-heavy'],
              ['6', 'BU7703-3, 12 Dec 2023', 'Different module (MSc Introductory Finance)', 'Kapoor', 'All 4 (25 each)', '10%: calculation templates only'],
              ['7', 'BUU22550, 11 Dec 2024 (PDF and .docx copies)', 'Actual exam, in person', "O'Hagan Luff", '2 h; Q1 (40: 20/20) + 2 of 4 (30)', '100%'],
              ['8', 'BUU22550, 18 Dec 2025', 'Actual exam, in person', "O'Hagan Luff", '2 h; Q1 (40: 20/20) + 2 of 4 (30)', '100% (most recent)'],
              ['9', 'BU7669-1, 27 Apr 2026', 'Different module (MSc Private Equity & VC)', 'Digney', '31 short questions', 'Excluded: unrelated syllabus. Only Q22 (WACC) overlaps'],
              [D, 'Lecture 21 "Module Recap & Exam Talk", 2026/27 (uploaded earlier)', 'Teaching material', "Dr Martha O'Hagan", 'Lists examinable topics by lecture; confirms format', 'Defines the current syllabus'],
            ],
          },
        },
        {
          heading: 'Key chronology points',
          list: [
            "Six O'Hagan Luff papers (2019–2025) are the core evidence. The module moved from Semester 2 (April/May) to Semester 1 (December) from 2024/25.",
            "2023 was a different examiner (Kapoor), and its style (any 4 of 6, heavy calculation, formula sheet) was not continued. When O'Hagan Luff returned in 2024, she went back to her own format. So 2023 says little about your exam.",
            '2020 and 2021 were online open-book exams, which explains why they had no calculations.',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ 1.2 */
    {
      id: 'v2-structure',
      title: '1.2 Your exam structure',
      blocks: [
        {
          heading: 'Confirmed',
          paras: 'From Lecture 21\'s "The Exam" slide, which matches the 2022, 2024 and 2025 papers exactly:',
          list: [
            '5 questions; answer 3. Two hours. Closed book. Non-programmable calculators permitted.',
            'Question 1 is compulsory, worth 40 marks, made up of sub-questions. Since 2024 it has been two 20-mark essays.',
            'Choose 2 of Questions 2–5, each worth 30 marks: 15 + 15, 20 + 10, or 10 + 10 + 10. Only the first two attempted are graded.',
            'Total 100 marks. Time: about 48 minutes on Q1 and 36 minutes on each optional question.',
            "**No formula sheet** in any O'Hagan Luff paper, so memorise the formulas.",
            '**How she says she marks (Lecture 21):** read the question carefully; show you understand and can apply concepts; use hypothetical or real examples; use the appropriate language.',
            '**What to revise (Lecture 21):** lecture slides and notes, tutorial material, assigned readings, and S&S chapters 1–3 (Schoenmaker & Schramade, which appeared by name in 2025 Q1a).',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ 1.3 */
    {
      id: 'v2-matrix',
      title: '1.3 Topic frequency matrix',
      blocks: [
        {
          heading: "O'Hagan Luff papers only",
          paras: 'Columns are the exam years; each cell gives the question number and marks.',
          table: {
            columns: ['Topic (lecture)', '2019', '2020', '2021', '2022', '2024', '2025', 'Count', 'Last seen'],
            rows: [
              ['Agency problems / managers vs long-term value (L1)', 'Q3b (10)', 'Q1b (20)', 'Q2 (30)', 'Q1a (15)', 'Q1b (20)', 'Q1a (20), S&S framing', '6/6', '2025'],
              ['Working capital: components, conflicts, factors (L17)', 'Q1a (15)', 'Q5b (15)', 'Q1c (10)', 'Q2b (15)', 'Q4a (15)', 'Q1b (20)', '6/6', '2025'],
              ['Capital structure theories: M&M, trade-off, pecking order (L16)', 'Q2b (20)', 'Q4a (20)', 'Q5 (30)', 'Q2a (15)', 'Q3b (15)', 'Q3b (15) + "by firm type"', '6/6', '2025'],
              ['Dividend policy: why it matters, how to return cash (L18–20)', 'Q4a (20)', 'Q5a (20)', 'Q3 (30)', 'Q4 (30)', 'Q5a (20)', 'Q5b (10): initiate/cut/cease', '6/6', '2025'],
              ['Why calculate WACC / financing cost for projects (L15)', 'Q2a (10)', 'Q2b (15)', 'Q4 (30)', 'Q3c (15)', 'Q2c (10)', 'Q4b (15)', '6/6', '2025'],
              ['Capital budgeting methods other than NPV (incl. IRR) (L8–9)', 'Q5b (10)', 'Q3a (20)', 'Q1d (10), IRR', 'Q1b (15)', 'Q3a (15)', 'Q2a (15)', '6/6', '2025'],
              ['WACC calculation (L13–14)', 'Q3a (20)', '— (online)', '— (online)', 'Q3a–b (15)', 'Q2a (10)', 'Q4a (15)', '4/4 in-person papers', '2025'],
              ['Bond prices/yields/coupons: why they move (L5)', 'Q1b (15)', 'Q1a (10) + Q2a (20)', 'Q1a (10)', D, 'Q5b (10)', D, '5/6', '2024'],
              ['CAPM intuition (L12)', 'Q1c (10)', 'Q3b (15)', 'Q1b (10)', D, 'Q2b (10)', D, '4/6', '2024'],
              ['Pros/cons of debt and equity (investor and firm) (L4)', D, D, D, 'Q1c (10)', 'Q4b (15)', 'Q3a (15) + "why a mixture"', '3/6 (last 3 in a row)', '2025'],
              ['Cash flows to include/exclude; quality of NPV inputs (L10)', D, D, D, 'Q5b (15)', 'Q1a (20)', 'Q2b (15): "only as good as its inputs"', '3/6 (last 3 in a row)', '2025'],
              ['Project cash-flow NPV calculation (L10)', 'Q5a (20)', D, D, 'Q5a (15)', D, D, '2/6', '2022'],
              ['Share buybacks (L18–19)', 'Q4b (10)', 'Q4b (15)', '(in Q3)', D, '(in Q5a)', D, '2 standalone', '2020'],
              ['Inflation and deflation (L3)', D, D, D, D, D, 'Q5a (10)', '1/6, new', '2025'],
              ['DDM calculation (non-constant growth) (L6–7)', '(in WACC)', D, D, '(in WACC)', '(in WACC)', 'Q5c (10)', '1/6 standalone, new', '2025'],
              ['Why firms monitor their share and bond prices (L4–5)', D, 'Q1a (10)', D, D, D, D, '1/6', '2020'],
              ['Time value of money, annuities, perpetuities (L2–3)', D, D, D, D, D, D, '0/6', 'Never (Kapoor 2023 only)'],
              ['Risk and return calculation; systematic vs unique risk (L11)', D, D, D, D, D, D, '0/6', 'Never (Kapoor 2023 only)'],
              ['Diversification and correlation (L12)', D, D, D, D, D, 'Hinted in Q3a ("why a mixture")', '0/6 standalone', D],
              ['Estimating g; cost of preference shares (L13)', D, D, D, D, D, D, '0/6', 'Never'],
              ['Valuing a business by discounting free cash flow (L15)', D, D, D, D, D, D, '0/6', 'Never'],
              ['Leverage; financial slack (L15–16)', D, D, D, D, D, D, '0/6', 'Never'],
              ['Cash conversion cycle calculation (L17)', D, D, D, D, D, D, '0/6', 'Never (Kapoor only)'],
              ['Stock dividends and splits (L19)', D, D, D, D, D, D, '0/6', 'Never'],
              ['Critique of finance and financial valuations (L20)', D, D, D, D, D, D, '0/6', 'Never'],
            ],
          },
        },
      ],
    },
    /* ------------------------------------------------------------------ 1.4 */
    {
      id: 'v2-patterns',
      title: '1.4 Long-term patterns vs recent direction',
      blocks: [
        {
          heading: "A. Long-term patterns (all six O'Hagan Luff papers)",
          list: [
            '**Six topics appear in every single paper:** agency, working capital, capital structure theories, dividend policy, why calculate WACC, and capital budgeting methods. Together they make up about 70% of every paper.',
            {
              label: 'Every in-person paper (2019, 2022, 2024, 2025) has a WACC calculation, always the same template:',
              items: ['a bond trading at a % of par, with a coupon and a stated yield;', 'shares × price for the equity value;', 'beta, rf and market return for the CAPM;', 'a dividend and growth rate for the DDM;', 'tax for the after-tax cost of debt.'],
            },
            {
              label: 'Questions are reused almost word for word:',
              items: [
                '"Describe what is meant by working capital and … potential conflicts … how much to hold" appears in 2019, 2021, 2022 and 2024.',
                '"Explain the intuition behind the CAPM" appears in 2019, 2020, 2021 and 2024.',
                '"The yield of a bond fluctuates throughout its life …" appears in 2019 and 2024.',
                'The M&M dividend-irrelevance prompt ("In 1961 Modigliani and Miller claimed …") appears in 2019 and 2022.',
              ],
            },
            'Q1 is always pure theory and nearly always includes agency (2020, 2022, 2024, 2025) or working capital (2019, 2021, 2025).',
            'Every calculation is paired with a "why" explanation (WACC calc → why calculate WACC; NPV calc → which cash flows / other methods).',
          ],
        },
        {
          heading: 'B. Recent direction (2024 and 2025, weighted 100%)',
          list: [
            '1. Q1 is now two 20-mark essays (in 2019–2022 it was 3–4 smaller parts).',
            '2. More calculation variety in 2025: a WACC calc (15) and a two-stage DDM (10) appeared in separate questions, about 25 calculation marks available. In 2024 it was 10.',
            {
              label: '3. New syllabus items are being tested:',
              items: ['inflation and deflation (2025);', '"NPV is only as good as its inputs" (2025);', 'Schoenmaker & Schramade long-term value creation (2025);', '"how might optimal capital structure vary for different types of firms" (2025);', '"why invest in a mixture of equity and bonds" (2025).'],
            },
            {
              label: '4. Old staples are being re-angled, not dropped:',
              items: ['agency → long-term value creation;', 'working capital conflicts → components and factors;', 'dividend policy → initiating, cutting or ceasing dividends.'],
            },
            '5. Bonds and the CAPM were absent in 2025 after appearing in 5/6 and 4/6 papers. Recent absence plus long-term importance makes them strong candidates to return.',
            '6. The project NPV calculation has been absent for two papers (last seen 2022). It may return, given the move back towards calculations.',
          ],
        },
        {
          heading: 'C. Where old patterns conflict with recent trends',
          table: {
            columns: ['Conflict', 'Older evidence', 'Recent evidence', 'Resolution'],
            rows: [
              ['Bonds', 'In Q1 in 2019, 2020 and 2021', 'Optional Q in 2024; absent in 2025', 'Likely to return, probably as a 10–15 mark optional part'],
              ['CAPM', 'In Q1 in 2019 and 2021', 'Optional Q in 2024; absent in 2025', 'Medium-high: 2 papers without it is unusual'],
              ['Calculations', '2020–2021 had none (online)', '2025 had two', 'Expect 1–2 calculations: a WACC calc for certain, plus a DDM or project NPV'],
              ['Dividend essay length', '30-mark essays (2021, 2022)', '10–20 marks', 'Expect a 10–20 mark dividend part, possibly with a twist (initiation, buybacks, signalling)'],
            ],
          },
        },
      ],
    },
    /* ------------------------------------------------------------------ 1.5 */
    {
      id: 'v2-examiner',
      title: '1.5 Examiner behaviour',
      blocks: [
        {
          heading: "O'Hagan Luff",
          list: [
            {
              label: '1. Command words:',
              items: ['"describe", "explain";', '"use examples to illustrate";', '"comment on whether they may or may not be successful";', '"how applicable are these theories in reality". Evaluation and real examples earn the top marks.'],
            },
            {
              label: "2. The WACC template's small traps:",
              items: [
                t`Use the bond's yield, not its coupon, as $k_d$.`,
                'Market value of debt = face × price/100.',
                t`"Recently paid" dividend means grow it to $D_1 = D_0(1 + g)$. "Expected to pay" means it is already $D_1$.`,
                '"Average of 2 methods" means average the CAPM and DDM results.',
                'Use the after-tax cost of debt.',
              ],
            },
            '3. Calculations are short and mechanical. The marks come from showing each step (market values, weights, k_e, k_d after tax), not from obscure tricks.',
            {
              label: '4. Marks scale with breadth:',
              items: ['20 marks = about 4–6 developed points, each with an example, plus an evaluation.', '15 marks = 4–5 points.', '10 marks = 3–4 points.'],
            },
            '5. Later parts build on earlier ones (calculation → interpretation → why it matters).',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ 1.6 */
    {
      id: 'v2-underexamined',
      title: '1.6 Underexamined material',
      blocks: [
        {
          heading: 'Taught in 2026/27, rarely or never examined',
          paras: "These topics are on the Lecture 21 recap list but have never had their own question in an O'Hagan Luff paper:",
          table: {
            columns: ['Topic (lecture)', 'Taught?', "Ever examined by O'Hagan Luff?", 'Why it could appear'],
            rows: [
              ['Time value: PV/FV, compounding, annuities, perpetuities (L2–3)', 'Yes, 2 lectures', 'Never', 'The foundation of every valuation; easy 10-mark calc; she added new calcs in 2025'],
              ['Real vs nominal rates; why inflation and deflation matter (L3)', 'Yes', 'Once (2025 Q5a)', 'Newly examinable; she may extend it with a Fisher calculation'],
              ['Features and types of equity (L6)', 'Yes', 'Never', 'Pairs naturally with the debt-vs-equity question'],
              ['Three cases of the DDM; cost of equity via DDM (L7)', 'Yes', 'Once standalone (2025 Q5c)', 'A two-stage DDM appeared for the first time in 2025 and could repeat'],
              ['Problems with IRR; payback, discounted payback, PI (L9)', 'Yes', 'In words only', 'A numerical payback/PI/IRR comparison would be new but simple'],
              ['Risk and return; systematic vs unique risk (L11)', 'Yes', 'Never', 'The CAPM essay depends on it'],
              ['Diversification and correlations; why investors hold debt and equity (L12)', 'Yes', 'Hinted in 2025 Q3a', '"Why invest in a mixture of both" was new in 2025'],
              ['Estimating the growth rate; cost of preference shares (L13)', 'Yes', 'Never', 'Could be added to the WACC template'],
              ['Valuing businesses by discounting free cash flow (L15)', 'Yes', 'Never', 'Uses WACC directly, so a natural extension of the WACC question'],
              ['Leverage; financial slack (L15–16)', 'Yes', 'Never', 'Supports the capital structure essay'],
              ['Cash cycle calculation (L17)', 'Yes ("calculating the cash cycle")', 'Never', 'Explicitly listed as a calculation in the recap'],
              ['Stock dividends and splits; buybacks vs cash dividends (L19)', 'Yes', 'Buybacks 2019, 2020', 'A short 10-mark part'],
              ['Critique of finance and financial valuations (L20)', 'Yes', 'Never', 'New lecture content; fits her S&S/long-term value angle'],
            ],
          },
        },
        {
          heading: 'High-frequency vs high-probability vs underexamined vs low-priority',
          list: [
            '**High-frequency (6/6):** agency, working capital, capital structure, dividends, why WACC, capital budgeting methods.',
            { label: 'High-probability but not 6/6:', items: ['WACC calculation (every in-person paper);', 'debt vs equity (last 3 in a row);', 'cash flows / NPV inputs (last 3 in a row);', 'bonds and the CAPM (overdue).'] },
            { label: 'Underexamined but plausible:', items: ['cash cycle calc;', 'two-stage DDM;', 'project NPV calc;', 'inflation;', 'diversification;', 'FCF valuation.'] },
            { label: 'Lower priority:', items: ['stock splits;', 'preference shares;', 'critique of finance as a full question (plausible only as a 10-mark part).'] },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ 1.7 */
    {
      id: 'v2-predictions',
      title: '1.7 Recency-weighted prediction table',
      blocks: [
        {
          table: {
            columns: ['Rank', 'Topic', 'Probability', 'Evidence (years)', 'Likely format'],
            rows: [
              ['1', 'Agency / managers vs long-term value', 'Very high (~90%)', '2019, 2020, 2021, 2022, 2024, 2025; in Q1 in 2020, 2022, 2024, 2025', 'Q1, 20 marks: why it exists + 4 mitigating measures + do they work'],
              ['2', 'WACC calculation', 'Very high (~90%)', 'Every in-person paper (2019, 2022, 2024, 2025)', 'Optional Q, 10–15 marks, standard template'],
              ['3', 'Why calculate WACC / same rate for all projects?', 'Very high (~85%)', '6/6', 'Paired with the WACC calc, 10–15 marks'],
              ['4', 'Capital structure theories', 'Very high (~85%)', '6/6', '15 marks, plus "in reality" or "by type of firm"'],
              ['5', 'Dividend policy', 'Very high (~85%)', '6/6', '10–20 marks; signalling, buybacks, initiation or cuts'],
              ['6', 'Working capital', 'High (~80%)', '6/6, but in Q1 in 2025', '15–20 marks; components, conflicts, factors. A cash-cycle calc is possible'],
              ['7', 'Capital budgeting methods (payback, discounted payback, PI, IRR)', 'High (~80%)', '6/6', '15 marks: uses and drawbacks'],
              ['8', 'Debt vs equity pros/cons + why hold both', 'High (~70%)', '2022, 2024, 2025', '10–15 marks; may add diversification'],
              ['9', 'Bond prices/yields/coupons', 'Medium-high (~65%)', '2019, 2020, 2021, 2024; absent 2025', '10–15 marks: why yields fluctuate, the factors involved, why firms monitor prices'],
              ['10', 'Cash flows to include/exclude; NPV inputs', 'Medium-high (~60%)', '2022, 2024, 2025', '15–20 marks; could be in Q1'],
              ['11', 'CAPM intuition', 'Medium (~55%)', '2019, 2020, 2021, 2024; absent 2022 and 2025', '10 marks'],
              ['12', 'DDM calculation (two-stage)', 'Medium (~45%)', '2025 (first time)', '10 marks'],
              ['13', 'Project NPV with cash flows', 'Medium (~40%)', '2019, 2022', '15–20 marks'],
              ['14', 'Inflation / real vs nominal', 'Medium-low (~35%)', '2025 (first time)', '10 marks; possibly with a Fisher calc'],
              ['15', 'Share buybacks vs dividends', 'Medium-low (~30%)', '2019, 2020', '10 marks'],
              ['16', 'Cash cycle calc; FCF valuation; risk/return calc; TVM calcs', 'Low (15–25% each)', "Never examined by O'Hagan Luff, but on the 2026/27 recap", '10–15 mark surprise calculation'],
            ],
          },
          paras: 'Probabilities are judgements from 6 papers, not statistics. The very-high items are very safe bets; anything below about 50% is genuine uncertainty.',
        },
        {
          heading: "Five topics you can't afford to neglect",
          list: ['1. Agency.', '2. The WACC calc + why WACC.', '3. Capital structure theories.', '4. Dividend policy.', '5. Working capital.', 'Capital budgeting methods are a close sixth.'],
        },
        {
          heading: 'Three possible surprises',
          list: ['1. A cash conversion cycle calculation.', '2. A free-cash-flow business valuation using WACC.', '3. A risk and return / diversification calculation (mean, standard deviation, a two-asset portfolio).'],
        },
        {
          heading: 'The hardest plausible combinations',
          list: [
            'A WACC with preference shares and a bank loan, then used to accept or reject a project.',
            'A project NPV with inflation and working capital as a % of sales.',
            'A two-stage DDM feeding a cost of equity.',
            'An agency essay that must link agency to debt policy, dividends and working capital.',
          ],
        },
        {
          heading: 'Common formats to expect',
          list: [
            'Q1: 2 × 20-mark essays.',
            'One WACC question: calculation (10–15) + why WACC (10–15).',
            'One question mixing a 10-mark calculation with two 10-mark explanations (the 2025 Q5 style).',
            '15 + 15 essay pairs for the remaining questions.',
          ],
        },
        {
          heading: 'The five v2 mock papers (Part 2)',
          paras: 'Each paper copies the real format: Q1 compulsory (40 marks) and two of Q2–Q5 (30 marks each); two hours; closed book; non-programmable calculators. The answers (Part 3) are under each question in the **v2: Mock 1–5** tabs, so sit each paper timed first. For essay questions, the key points are what a first-class answer covers. Marks come from explaining each point and giving an example, not from listing.',
        },
      ],
    },
    /* ------------------------------------------------------------------ 4.1 */
    {
      id: 'v2-priorities',
      title: '4.1 Topics to prioritise',
      blocks: [
        {
          heading: 'Revise first: about 70% of your marks',
          table: {
            columns: ['#', 'Topic', 'Why', 'What to be able to do'],
            rows: [
              ['1', 'WACC calculation', "In every in-person O'Hagan Luff paper (2019, 2022, 2024, 2025)", 'Market values; YTM as k_d after tax; CAPM; DDM (D0 vs D1); average of the two methods; weights; final answer, in under 20 minutes'],
              ['2', 'Why calculate WACC / one rate for all projects?', '6 of 6 papers', 'Hurdle rate, valuation, EVA, capital structure, investors; project-specific risk; pure-play betas'],
              ['3', 'Agency problems', '6 of 6; Q1 in 2024 and 2025', 'Definition, causes, examples, at least 4 measures with evaluation; S&S long-term value framing'],
              ['4', 'Capital structure theories', '6 of 6', 'M&M (with and without tax), trade-off, pecking order; how they vary by firm type; evidence in reality'],
              ['5', 'Dividend policy', '6 of 6', 'M&M 1961 irrelevance + assumptions; why it matters (signalling, tax, clientele, agency); initiate/cut/cease; buybacks'],
              ['6', 'Working capital', '6 of 6', 'Components, factors, conflicts between departments, liquidity vs profitability'],
              ['7', 'Capital budgeting methods other than NPV', '6 of 6', 'IRR, payback, discounted payback, PI: how, why, drawbacks'],
            ],
          },
        },
      ],
    },
    /* ------------------------------------------------------------------ 4.2 / 4.3 */
    {
      id: 'v2-next',
      title: '4.2–4.3 What to revise next',
      blocks: [
        {
          heading: '4.2 Topics to revise next (likely sub-questions)',
          list: [
            '**Debt vs equity pros and cons** (last 3 papers in a row): for investors and the company, and why firms use a mixture.',
            '**Cash flows to include/exclude and "NPV is only as good as its inputs"** (last 3 papers): sunk costs, opportunity costs, cannibalisation, overheads, financing costs, WC, inflation consistency.',
            '**Bond prices and yields** (5 of 6, absent 2025, so due back): price–yield inverse relationship, why coupon < yield, macro and issuer factors, why firms monitor prices.',
            '**CAPM intuition** (absent 2022 and 2025): systematic vs unique risk, beta, limitations.',
            '**Two-stage DDM** (new in 2025): practise the timeline (D1, terminal value at the end of the high-growth phase, discount it the right number of years).',
            '**Inflation/deflation** (new in 2025): why destabilising; Fisher equation; real vs nominal consistency.',
            '**S&S long-term value creation** (2025 Q1a): integrated value, stakeholders, short-termism.',
          ],
        },
        {
          heading: '4.3 Topics not to ignore (lower probability, but cheap to cover)',
          list: [
            '**Project NPV** with tax, depreciation, salvage, WC and inflation (2019, 2022). Practise one full layout (Mock 2 Q2, Mock 4 Q3).',
            '**Cash conversion cycle calculation** (in L17 slides; never examined by her). Know the three day formulas.',
            '**FCF valuation** with a terminal value (L15). Mock 3 Q4.',
            '**Leverage and EPS/ROE, break-even EBIT** (L15). Mock 3 Q5.',
            '**Risk and return, diversification, correlation** (L11–12). Mock 3 Q2.',
            '**TVM:** annuities, perpetuities, growing perpetuities, EAR (L2–3).',
            '**Stock splits and stock dividends**, dividend yield and payout (L19).',
            '**Financial slack** (L16); **the critique of finance** (L20).',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ 4.4 */
    {
      id: 'v2-formulas',
      title: '4.4 Key formulas and techniques',
      blocks: [
        {
          table: {
            columns: ['Topic', 'Formula'],
            rows: [
              ['WACC', t`$WACC = \dfrac{E}{V}k_e + \dfrac{P}{V}k_p + \dfrac{D}{V}k_d(1 - t)$`],
              ['Market value of bonds', 'Face value × price/100'],
              ['Cost of debt', t`$k_d$ = YTM (not the coupon); after tax $k_d(1 - t)$`],
              ['CAPM', t`$k_e = r_f + \beta(R_m - r_f)$`],
              ['DDM cost of equity', t`$k_e = D_1/P_0 + g$, where $D_1 = D_0(1 + g)$ if the dividend was "just/recently paid"`],
              ['Sustainable growth', t`$g = b \times ROE$, where $b = 1 -$ payout ratio`],
              ['Preference shares', t`$k_p = D_p/P_p$ (no tax adjustment)`],
              ['Constant-growth DDM', t`$P_0 = D_1/(r - g)$`],
              ['Two-stage DDM', t`$P_0 = \sum D_t/(1 + r)^t + P_N/(1 + r)^N$, with $P_N = D_{N+1}/(r - g)$`],
              ['PVGO', t`$PVGO = P_0 - EPS_1/r$`],
              ['Annuity', t`$PV = C\,[1 - (1 + r)^{-n}]/r$`],
              ['Perpetuity / growing perpetuity', t`$PV = C/r$; $PV = C_1/(r - g)$`],
              ['EAR', t`$(1 + APR/m)^m - 1$`],
              ['Fisher', t`$(1 + \text{nominal}) = (1 + \text{real})(1 + \text{inflation})$`],
              ['Bond price', 'PV of coupons (annuity) + PV of face value. Semi-annual: halve the coupon and the yield, double n'],
              ['Operating cash flow', t`$OCF = (R - C)(1 - t) + t \times Dep$`],
              ['After-tax salvage', t`$S - t(S - BV)$`],
              ['Working capital cash flow', '−(change in WC); recovered at the end'],
              ['NPV / PI', t`$NPV = \sum CF_t/(1 + r)^t - I_0$; $PI$ = PV of inflows$/I_0$ (or $NPV/I_0$; state which)`],
              ['IRR interpolation', t`$IRR \approx r_1 + \dfrac{NPV_1}{NPV_1 - NPV_2} \times (r_2 - r_1)$`],
              ['FCF valuation', t`$EV = PV(FCF) + PV(TV)$, with $TV = FCF_{N+1}/(WACC - g)$; equity = EV − net debt`],
              ['Cash conversion cycle', 'CCC = inventory days + receivables days − payables days. Inventory and payables days use cost of sales; receivables days use sales'],
              ['Dividend yield / payout', 'Yield = DPS/P; payout = DPS/EPS'],
              ['Break-even EBIT', t`EPS equal under both structures (where ROA = $k_d$)`],
            ],
          },
        },
      ],
    },
    /* ------------------------------------------------------------------ 4.5 */
    {
      id: 'v2-traps',
      title: '4.5 Examiner traps',
      blocks: [
        {
          list: [
            '1. **Coupon vs YTM:** always use the YTM for k_d. The coupon is only for pricing.',
            '2. **Face value vs market value** in WACC weights: use market values.',
            '3. **"Recently/just paid" vs "expected" dividend:** grow D0 to D1 only if it has already been paid.',
            '4. **"Average of the two methods":** compute both CAPM and DDM, then average. Forgetting one loses marks.',
            '5. **Tax on debt only.** Never tax-adjust preference dividends or the cost of equity.',
            t`6. **Terminal value timing:** $P_N$ uses $D_{N+1}$ and is discounted $N$ years, not $N + 1$.`,
            '7. **Inflation consistency:** nominal cash flows with a nominal rate. Use Fisher, not addition.',
            '8. **Working capital:** recover it at the end; watch whether it is needed at the start or end of the year.',
            '9. **Sunk costs, allocated overheads and interest are out;** opportunity costs and cannibalisation are in.',
            "10. **Depreciation isn't a cash flow;** only its tax shield counts.",
            '11. Essay questions with "at least four measures" or "pros and cons for investors AND the company" are marked on every part. Use headings and bullets so the examiner can tick each point.',
            '12. **"In reality" / "by firm type"** means give real or hypothetical examples (tech firm vs utility; Apple, Amazon, Ryanair). Pure theory caps your mark.',
            '13. **Q1 is compulsory and worth 40 marks:** allocate about 50 minutes to it, and about 35 minutes to each of the other two.',
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ 4.6 */
    {
      id: 'v2-order',
      title: '4.6 Recommended order for the mocks',
      blocks: [
        {
          table: {
            columns: ['Order', 'Paper', 'Why'],
            rows: [
              ['1', 'v2: Mock 1 (recent style)', 'Closest to 2024/2025. Sit it under exam conditions (2 hours)'],
              ['2', 'v2: Mock 2 (recent alternatives)', 'Same core, other angles: project NPV, DDM, inflation, S&S'],
              ['3', 'v2: Mock 4 (hard synthesis)', 'Stretches the WACC and NPV skills to their limit: four-source WACC, differential inflation'],
              ['4', 'v2: Mock 3 (neglected syllabus)', 'Covers the gaps: TVM, risk-return, FCF valuation, leverage'],
              ['5', 'v2: Mock 5 (full-history surprises)', 'Final check: bonds, IRR, CCC, splits, relevant cash flows'],
            ],
          },
        },
        {
          heading: 'How to use them',
          list: [
            'Mark each paper with the answers straight after sitting it.',
            'Log every mistake in a list of "traps I fell into" and re-read it before the exam.',
            'Re-do any calculation you got wrong 24 hours later, without notes.',
            'If time is short: do Mock 1 fully, then just the WACC, DDM and NPV calculations from Mocks 2 and 4, and read the essay key points in Mocks 3 and 5.',
          ],
        },
        {
          heading: 'The night before',
          list: ['Rehearse one WACC from scratch.', 'Rehearse one two-stage DDM.', 'Skim the bullet lists for agency, capital structure, dividends and working capital.'],
        },
      ],
    },
  ],
};
