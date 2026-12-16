import { t } from '../lib/tag.js';
import plan from './final-review/00-plan.js';
import agency from './final-review/01-agency.js';
import wacc from './final-review/02-wacc.js';
import capbudget from './final-review/03-capbudget.js';
import cashflows from './final-review/04-cashflows.js';
import capstructure from './final-review/05-capstructure.js';
import payout from './final-review/06-payout.js';
import wc from './final-review/07-workingcapital.js';
import { debtEquity, bonds } from './final-review/08-debt-equity-bonds.js';
import capm from './final-review/10-capm.js';
import { equity, tvm } from './final-review/11-equity-tvm.js';
import { sustain, lastTen } from './final-review/13-sustain-last.js';

/**
 * Final Review: one topic-by-topic exam page (16 December 2026) that merges
 * the lectures, the readings (BMM 1, 5; S&S 6, 8, 9, 12, 13, 15, 16) and the
 * past-paper patterns, most-examined topics first, sized for about 3 hours.
 * Separate from the lecture-by-lecture Module Review (review.js).
 *
 * The block renderer always draws heading → paras → formula → list → table,
 * so any block written in a different order is split into consecutive blocks.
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

const sections = [plan, agency, wacc, capbudget, cashflows, capstructure, payout, wc, debtEquity, bonds, capm, equity, tvm, sustain, lastTen];

const finalReview = {
  kind: 'guide',
  group: 'ref',
  id: 'final-review',
  title: 'Final Review',
  short: 'Final Review',
  accent: 'oligopoly',
  layout: 'flat', // plain document layout: text spans the page, no panels
  summary: t`Everything for the exam on **one page, topic by topic**, with the **most-examined topics first**. It merges the **lectures** (1–21, with every worked example), the **readings** (Brealey Ch 1 and 5; S&S Ch 6, 8, 9, 12, 13, 15, 16) and the **five past papers** (what is asked, how often, in what words). Each topic has **how it is examined**, the ideas explained, worked examples, a **full-marks answer plan** and the traps. Built to be read in **about 3 hours**: start with the plan below.`,
  sections: sections.map((sec) => ({ ...sec, blocks: sec.blocks.flatMap(inOrder) })),
};

export default finalReview;
