/**
 * Content registry.
 * To add a past paper: create a file in ./papers/ (copy 2025-12.js as a template)
 * and add it to PAPERS below, newest first.
 */
import dec2025 from './papers/2025-12.js';
import dec2024 from './papers/2024-12.js';
import may2022 from './papers/2022-05.js';
import may2021 from './papers/2021-05.js';
import apr2020 from './papers/2020-04.js';
import mockD from './papers/mock-d.js';
import mockE from './papers/mock-e.js';
import mockF from './papers/mock-f.js';
import v2Mock1 from './papers/v2-mock-1.js';
import v2Mock2 from './papers/v2-mock-2.js';
import v2Mock3 from './papers/v2-mock-3.js';
import v2Mock4 from './papers/v2-mock-4.js';
import v2Mock5 from './papers/v2-mock-5.js';
import V2_INTEL_PAGE from './v2-intel.js';
import GUIDE_PAGE from './guide.js';
import REVIEW_PAGE from './review.js';
import FINAL_REVIEW_PAGE from './final-review.js';
import calcPractice from './calc-practice.js';
import formulaSheet from './formula-sheet.js';
import { TOPICS } from './topics.js';

const ORIGINAL_PAPERS = [dec2025, dec2024, may2022, may2021, apr2020, mockD, mockE, mockF];
/** v2: the five mock papers from the 12 December 2026 exam intelligence report */
const V2_PAPERS = [v2Mock1, v2Mock2, v2Mock3, v2Mock4, v2Mock5];
/** Calculation practice: 15 maths questions, laid out like a paper so cards, links and topic views work. */
export const CALC_PRACTICE = calcPractice;
export const PAPERS = [...ORIGINAL_PAPERS, ...V2_PAPERS, calcPractice];
export const V2_INTEL = V2_INTEL_PAGE;
export const GUIDE = GUIDE_PAGE;
export const REVIEW = REVIEW_PAGE;
export const FINAL_REVIEW = FINAL_REVIEW_PAGE;
export const GUIDES = [FINAL_REVIEW_PAGE, REVIEW_PAGE, GUIDE_PAGE, V2_INTEL_PAGE];
export const FORMULA_SHEET = formulaSheet;

/** Pages in tab order: formula sheet, final review, calculation practice, review, trends, past exams (newest first), the mock exams, then the v2 set (intelligence page + five mocks). */
export const SECTIONS = [FORMULA_SHEET, FINAL_REVIEW_PAGE, calcPractice, REVIEW, GUIDE, ...ORIGINAL_PAPERS, V2_INTEL_PAGE, ...V2_PAPERS];
export const sectionById = new Map(SECTIONS.map((s) => [s.id, s]));

/** Question parts: partId -> { part, question, section } */
export const partIndex = new Map();
PAPERS.forEach((section) => section.questions.forEach((question) => question.parts.forEach((part) => partIndex.set(part.id, { part, question, section }))));

/** Formula cards: cardId -> { card, section, index } */
export const cardIndex = new Map();
FORMULA_SHEET.cards.forEach((card, index) => cardIndex.set(card.id, { card, section: FORMULA_SHEET, index }));

/** Display code for formula cards, e.g. "F.03" */
export function cardCode(section, index) {
  return `F.${String(index + 1).padStart(2, '0')}`;
}

/** Topic id -> list of { part, question, section } across all papers */
export function partsByTopic() {
  const map = new Map(TOPICS.map((t) => [t.id, []]));
  partIndex.forEach((entry) => entry.part.topics?.forEach((id) => map.get(id)?.push(entry)));
  return map;
}

const allParts = [...partIndex.values()];
export const STATS = {
  papers: PAPERS.length - 1, // calc practice is not a paper
  questions: PAPERS.reduce((n, p) => n + p.questions.length, 0),
  parts: allParts.length,
  calcs: allParts.filter((e) => e.part.type === 'calc').length,
  formulas: FORMULA_SHEET.cards.length,
};
