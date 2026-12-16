import { t } from '../../lib/tag.js';

export default {
  id: 'plan',
  title: 'Start here: 3-hour plan',
  blocks: [
    {
      heading: 'What this page is',
      paras: [
        t`One page with **everything you need for the exam**, organised **by topic** (not by lecture), with the **most-examined topics first**. It combines three sources:`,
      ],
      list: [
        t`**Lectures 1–21** (slides and speaker notes), including every worked example with its answer.`,
        t`**The readings:** Brealey, Myers & Marcus Chapters 1 and 5, and Schoenmaker & Schramade (S&S) Chapters 6, 8, 9, 12, 13, 15 and 16, from your reading notes. Points that come **only from a reading** are marked **(S&S)** or **(BMM)**, so you can cite them by name.`,
        t`**Five past papers** (April 2020, May 2021, May 2022, December 2024, December 2025): what is asked, how often and in what words. Each topic opens with a **"How it is examined"** box.`,
      ],
    },
    {
      heading: 'The exam',
      list: [
        t`**5 questions, answer 3.** **Question 1 is compulsory** (40 marks, made up of sub-questions, recently two 20-mark essays). Then **choose 2 of Questions 2–5** (30 marks each). If you attempt more than two of Questions 2–5, **only the first two are corrected**.`,
        t`**2 hours, closed book.** Roughly **48 minutes on Question 1** and **36 minutes on each optional question**.`,
        t`**Mostly essays** (about 70–80% of marks). Since 2022 there are **one or two calculations** per paper, always in the optional questions: a **WACC** every closed-book year, plus an NPV (2022) or a two-stage DDM (2025).`,
        t`**What to revise (Lecture 21):** lecture slides and notes, tutorial material, assigned readings, and S&S Chapters 1–3.`,
      ],
    },
    {
      heading: 'The 3-hour plan',
      paras: [t`Read straight down the page. The times are a guide; if a topic is already solid, skim its table and move on.`],
      table: {
        columns: ['Time', 'Section', 'Why'],
        rows: [
          ['0:00–0:20', '**1. Agency & the goal of the firm**', 'In Question 1 four times out of five (last three in a row)'],
          ['0:20–0:40', '**2. WACC: calculation and why**', 'Calculation on every closed-book paper; "why calculate WACC" 5/5'],
          ['0:40–1:05', '**3. Capital budgeting** and **4. Relevant cash flows**', 'Methods 5/5; cash flows in each of the last three papers'],
          ['1:05–1:25', '**5. Capital structure**', '5/5'],
          ['1:25–1:45', '**6. Dividends and buybacks**', '5/5'],
          ['1:45–2:00', '**7. Working capital**', '5/5, twice in Question 1'],
          ['2:00–2:15', '**8. Debt vs equity** and **9. Bonds**', 'Debt vs equity in the last three papers; bonds 3/5'],
          ['2:15–2:30', '**10. Risk, return and the CAPM**', '"Explain the intuition behind the CAPM" 3/5'],
          ['2:30–2:45', '**11. Equity & the DDM** and **12. Time value & inflation**', 'Two-stage DDM new in 2025; inflation/deflation new in 2025'],
          ['2:45–2:50', '**13. Sustainability & a critical eye**', 'S&S cited by name in 2025'],
          ['2:50–3:00', '**14. Last 10 minutes**', 'Traps, mix-ups and the formula list'],
        ],
      },
    },
    {
      heading: 'How to write each answer',
      list: [
        t`**Read the question twice and answer every part of it:** "and do they work?", "for investors **and** firms", "how applicable in reality?", "use examples". Examiners mark each part.`,
        t`**Essays (20 marks):** one-line definition → **4–6 developed points**, each **explained → example → evaluated** → short conclusion. For 10–15 marks: 3–4 developed points.`,
        t`**Use the course language:** opportunity cost of capital, systematic risk, agency problem, incremental cash flows, information asymmetry, signalling.`,
        t`**Use real or hypothetical examples.** The slides give plenty: Enron, VW, Wirecard, Nestlé, Engine No. 1 vs ExxonMobil, Carl Icahn vs Apple, Tesla, Tesco, RWE, BP, WhatsApp.`,
        t`**Calculations:** write the **formula first**, then the numbers, then a **one-line conclusion** ("NPV < 0, so reject"). Method marks survive an arithmetic slip.`,
        t`**Pick your optional questions in the first five minutes.** Prefer one with a calculation you can do reliably (WACC is the safest).`,
      ],
    },
    {
      heading: 'The six topics that appear on every paper',
      paras: [t`With only five questions per paper, **most of each exam is these six topics in a new order**: agency and governance; working capital; capital budgeting methods; capital structure theories; dividend policy; why calculate the WACC. Sections 1–7 below cover them first.`],
    },
  ],
};
