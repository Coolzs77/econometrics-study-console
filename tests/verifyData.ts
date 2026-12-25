// tests/verifyData.ts
// Comprehensive Data Validation & KaTeX Assertions for Econometrics Study Console

import katex from 'katex';
import {
  chaptersMeta,
  recitationQuestions,
  TOTAL_RECITATION_QUESTIONS,
  TOTAL_RECITATION_POINTS,
  homeworkQuestions,
  TOTAL_HOMEWORK_QUESTIONS,
  terminologyQuestions,
  terminologyList,
  fillInQuestions,
  singleChoiceQuestions,
  calculationQuestions,
  shortAnswerQuestions,
  essayQuestions,
  generateMockExamPaper,
  ECONOMETRICS_KEYWORDS,
} from '../src/data/index';

console.log('====================================================');
console.log('   ECONOMETRICS STUDY CONSOLE - DATA AUDIT          ');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, details?: string) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${testName}`);
    if (details) console.error(`       Details: ${details}`);
    failCount++;
  }
}

function checkKatexAndDelimiters(label: string, texts: { id: number; field: string; text: string }[]) {
  let mathCount = 0;
  const errors: string[] = [];
  const singleDollarHits: string[] = [];

  for (const item of texts) {
    const s = item.text || '';
    // Check paired $$...$$ and \(...\)
    const displayMatches = s.match(/\$\$/g) || [];
    if (displayMatches.length % 2 !== 0) {
      errors.push(`${label} #${item.id}.${item.field}: odd number of $$ (${displayMatches.length})`);
      continue;
    }
    // Extract display blocks and inline \(...\) and validate with KaTeX throwOnError
    let stripped = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => {
      mathCount++;
      try {
        katex.renderToString(tex.trim(), { displayMode: true, throwOnError: true });
      } catch (e: unknown) {
        errors.push(`${label} #${item.id}.${item.field} display error: ${(e as Error).message}`);
      }
      return ' ';
    });

    const openParen = (stripped.match(/\\\(/g) || []).length;
    const closeParen = (stripped.match(/\\\)/g) || []).length;
    if (openParen !== closeParen) {
      errors.push(`${label} #${item.id}.${item.field}: unbalanced \\( (${openParen}) vs \\) (${closeParen})`);
    }
    stripped = stripped.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex: string) => {
      mathCount++;
      try {
        katex.renderToString(tex.trim(), { displayMode: false, throwOnError: true });
      } catch (e: unknown) {
        errors.push(`${label} #${item.id}.${item.field} inline error: ${(e as Error).message}`);
      }
      return ' ';
    });

    // Check residual math delimiters (exclude obvious currency like $100 / $1.50 / US$100)
    const residual = stripped.replace(/\\\$/g, '').replace(/(?:US)?\$\d[\d.,]*/g, '');
    if (residual.includes('$')) {
      singleDollarHits.push(`${label} #${item.id}.${item.field}: ${residual.slice(Math.max(0, residual.indexOf('$') - 10), residual.indexOf('$') + 15)}`);
    }
    if (stripped.includes('\\(') || stripped.includes('\\)')) {
      errors.push(`${label} #${item.id}.${item.field}: leftover \\( or \\)`);
    }
  }

  assert(
    errors.length === 0,
    `${label}: KaTeX throwOnError & delimiter balance (${mathCount} formulas)`,
    errors.slice(0, 5).join(' | ')
  );
  assert(
    singleDollarHits.length === 0,
    `${label}: zero stray single $ math delimiters`,
    singleDollarHits.slice(0, 5).join(' | ')
  );
}

// 1. Recitation Assertions
assert(recitationQuestions.length === 64, 'Recitation question count is 64', `Got ${recitationQuestions.length}`);
assert(TOTAL_RECITATION_QUESTIONS === 64, 'TOTAL_RECITATION_QUESTIONS is 64', `Got ${TOTAL_RECITATION_QUESTIONS}`);
const totalPts = recitationQuestions.reduce((s, q) => s + q.points, 0);
assert(totalPts === TOTAL_RECITATION_POINTS, 'TOTAL_RECITATION_POINTS matches sum', `Sum=${totalPts}, const=${TOTAL_RECITATION_POINTS}`);
assert(chaptersMeta.length === 8, 'Chapters count is 8', `Got ${chaptersMeta.length}`);
assert(
  chaptersMeta.reduce((s, c) => s + c.totalQuestions, 0) === recitationQuestions.length,
  'Chapter totalQuestions sums to recitation length',
  `Meta sum=${chaptersMeta.reduce((s, c) => s + c.totalQuestions, 0)}, actual=${recitationQuestions.length}`
);
assert(
  chaptersMeta.every((c) => c.totalQuestions === recitationQuestions.filter((q) => q.chapterId === c.id).length),
  'Every chapterMeta.totalQuestions matches actual recitation count per chapter',
  chaptersMeta.map((c) => `ch${c.id}:${c.totalQuestions}/${recitationQuestions.filter((q) => q.chapterId === c.id).length}`).join(', ')
);
assert(
  chaptersMeta.reduce((s, c) => s + c.totalPoints, 0) === totalPts,
  'Chapter totalPoints matches recitation sum',
  `Meta sum=${chaptersMeta.reduce((s, c) => s + c.totalPoints, 0)}, actual=${totalPts}`
);
assert(recitationQuestions.every((q, i) => q.id === i + 1), 'Recitation IDs strictly continuous 1..64');
assert(recitationQuestions.every((q) => Array.isArray(q.keywords) && q.keywords.length >= 3), 'All recitation questions have >= 3 keywords');
assert(ECONOMETRICS_KEYWORDS.length >= 100, 'ECONOMETRICS_KEYWORDS >= 100 terms', `Got ${ECONOMETRICS_KEYWORDS.length}`);

// Ensure Ch 8 covers 8.1, 8.2, 8.3, 8.4
const ch8Text = recitationQuestions.filter((q) => q.chapterId === 8).map((q) => `${q.sectionTitle} ${q.title} ${q.content}`).join('\n');
assert(
  ch8Text.includes('随机解释变量') &&
    ch8Text.includes('工具变量') &&
    ch8Text.includes('滞后变量') &&
    ch8Text.includes('Koyck') &&
    ch8Text.includes('虚拟变量陷阱') &&
    ch8Text.includes('伪回归'),
  'Chapter 8 covers 8.1 IV, 8.2 Koyck, 8.3 dummy trap, 8.4 spurious regression'
);

// 2. Homework Assertions
assert(homeworkQuestions.length === 16, 'Homework count is 16', `Got ${homeworkQuestions.length}`);
assert(TOTAL_HOMEWORK_QUESTIONS === 16, 'TOTAL_HOMEWORK_QUESTIONS is 16', `Got ${TOTAL_HOMEWORK_QUESTIONS}`);
assert(homeworkQuestions.every((q, i) => q.id === i + 1), 'Homework IDs strictly continuous 1..16');
assert(homeworkQuestions.every((q) => Array.isArray(q.keywords) && q.keywords.length >= 3), 'All homework questions have >= 3 keywords');

// 3. Six Practice Banks Assertions
assert(terminologyQuestions.length === 24, 'Terminology count is 24', `Got ${terminologyQuestions.length}`);
assert(terminologyList === terminologyQuestions, 'terminologyList aliases terminologyQuestions');
assert(terminologyQuestions.every((q, i) => q.id === i + 1), 'Terminology IDs strictly continuous 1..24');

assert(fillInQuestions.length === 40, 'Fill-in count is 40', `Got ${fillInQuestions.length}`);
assert(fillInQuestions.every((q, i) => q.id === i + 1), 'Fill-in IDs strictly continuous 1..40');
assert(fillInQuestions.every((q) => Array.isArray(q.answers) && q.answers.length >= 1), 'All fill-in questions have answers');

assert(singleChoiceQuestions.length === 50, 'Single-choice count is 50', `Got ${singleChoiceQuestions.length}`);
assert(singleChoiceQuestions.every((q, i) => q.id === i + 1), 'Single-choice IDs strictly continuous 1..50');
assert(
  singleChoiceQuestions.every((q) => q.options?.A && q.options?.B && q.options?.C && q.options?.D && ['A', 'B', 'C', 'D'].includes(q.correctKey)),
  'All single-choice questions have A/B/C/D options & valid correctKey'
);

assert(calculationQuestions.length === 12, 'Calculation count is 12', `Got ${calculationQuestions.length}`);
assert(calculationQuestions.every((q, i) => q.id === i + 1), 'Calculation IDs strictly continuous 1..12');
assert(
  calculationQuestions.every((q) => q.rubricPoints.reduce((s, r) => s + r.score, 0) === q.totalPoints),
  'All calculation rubricPoints sum strictly equals totalPoints'
);

assert(shortAnswerQuestions.length === 20, 'Short-answer count is 20', `Got ${shortAnswerQuestions.length}`);
assert(shortAnswerQuestions.every((q, i) => q.id === i + 1), 'Short-answer IDs strictly continuous 1..20');
assert(
  shortAnswerQuestions.every((q) => q.rubricPoints.reduce((s, r) => s + r.score, 0) === q.totalPoints),
  'All short-answer rubricPoints sum strictly equals totalPoints'
);

assert(essayQuestions.length === 6, 'Essay count is 6', `Got ${essayQuestions.length}`);
assert(essayQuestions.every((q, i) => q.id === i + 1), 'Essay IDs strictly continuous 1..6');
assert(
  essayQuestions.every((q) => {
    const r = q.rubric;
    return r.theory.score + r.mechanism.score + r.practice.score + r.conclusion.score === 20 && q.totalPoints === 20;
  }),
  'All 6 essay questions have 4D rubric summing to 20'
);

// Check 2022–2023 Q4 reference group change numbers in calculation bank
const calcAll = calculationQuestions.map((q) => `${q.question}\n${q.sampleAnswer}`).join('\n');
assert(
  calcAll.includes('0.7483') && calcAll.includes('0.0956') && calcAll.includes('0.0102'),
  'Calculation bank includes 2022-2023 Q4 corrected values (0.7483, 0.0956, 0.0102)'
);

// 4. 100-Point Mock Exam Blueprint Assertion
const paper = generateMockExamPaper();
assert(paper.durationMinutes === 120, 'Mock exam durationMinutes is 120', `Got ${paper.durationMinutes}`);
assert(paper.terms.length === 5, 'Mock exam has 5 terms', `Got ${paper.terms.length}`);
assert(paper.fillIns.length === 10, 'Mock exam has 10 fill-ins', `Got ${paper.fillIns.length}`);
assert(paper.singleChoices.length === 10, 'Mock exam has 10 single-choices', `Got ${paper.singleChoices.length}`);
assert(paper.calculations.length === 2, 'Mock exam has 2 calculations', `Got ${paper.calculations.length}`);
assert(paper.shortAnswers.length === 4, 'Mock exam has 4 short-answers', `Got ${paper.shortAnswers.length}`);

const termPts = paper.terms.length * 3;
const fillPts = paper.fillIns.reduce((s, q) => s + q.points, 0);
const choicePts = paper.singleChoices.reduce((s, q) => s + q.points, 0);
const calcPts = paper.calculations.reduce((s, q) => s + q.totalPoints, 0);
const shortPts = paper.shortAnswers.reduce((s, q) => s + q.totalPoints, 0);
const essayPts = paper.essay.totalPoints;
const examTotal = termPts + fillPts + choicePts + calcPts + shortPts + essayPts;
assert(
  examTotal === 100 && paper.totalPoints === 100,
  `Mock exam total score strictly equals 100 (${termPts}+${fillPts}+${choicePts}+${calcPts}+${shortPts}+${essayPts})`,
  `Got sum=${examTotal}, paper.totalPoints=${paper.totalPoints}`
);

// 5. Full KaTeX & Delimiter Verification across ALL banks
checkKatexAndDelimiters('Recitation', recitationQuestions.flatMap((q) => [{ id: q.id, field: 'title', text: q.title }, { id: q.id, field: 'content', text: q.content }]));
checkKatexAndDelimiters('Homework', homeworkQuestions.flatMap((q) => [{ id: q.id, field: 'question', text: q.question }, { id: q.id, field: 'answer', text: q.answer }]));
checkKatexAndDelimiters('Terminology', terminologyQuestions.flatMap((q) => [{ id: q.id, field: 'term', text: q.term }, { id: q.id, field: 'definition', text: q.definition }]));
checkKatexAndDelimiters('FillIn', fillInQuestions.flatMap((q) => [{ id: q.id, field: 'stem', text: q.stem }, { id: q.id, field: 'explanation', text: q.explanation || '' }]));
checkKatexAndDelimiters('SingleChoice', singleChoiceQuestions.flatMap((q) => [
  { id: q.id, field: 'stem', text: q.stem },
  { id: q.id, field: 'A', text: q.options.A },
  { id: q.id, field: 'B', text: q.options.B },
  { id: q.id, field: 'C', text: q.options.C },
  { id: q.id, field: 'D', text: q.options.D },
  { id: q.id, field: 'rationale', text: q.rationale },
]));
checkKatexAndDelimiters('Calculation', calculationQuestions.flatMap((q) => [{ id: q.id, field: 'question', text: q.question }, { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer }]));
checkKatexAndDelimiters('ShortAnswer', shortAnswerQuestions.flatMap((q) => [{ id: q.id, field: 'question', text: q.question }, { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer }]));
checkKatexAndDelimiters('Essay', essayQuestions.flatMap((q) => [{ id: q.id, field: 'question', text: q.question }, { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer }]));

console.log(`\nSummary: ${passCount} passed, ${failCount} failed.`);
if (failCount > 0) process.exit(1);
