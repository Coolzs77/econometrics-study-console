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
  multiChoiceQuestions,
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
assert(homeworkQuestions.length === 14, 'Homework count is 14', `Got ${homeworkQuestions.length}`);
assert(TOTAL_HOMEWORK_QUESTIONS === 14, 'TOTAL_HOMEWORK_QUESTIONS is 14', `Got ${TOTAL_HOMEWORK_QUESTIONS}`);
assert(homeworkQuestions.every((q, i) => q.id === i + 1), 'Homework IDs strictly continuous 1..14');
assert(homeworkQuestions.every((q) => Array.isArray(q.keywords) && q.keywords.length >= 3), 'All homework questions have >= 3 keywords');
const hwTableItems = homeworkQuestions.filter((q) => q.eviewsTables && q.eviewsTables.length > 0);
const hwTableTotal = hwTableItems.reduce((s, q) => s + (q.eviewsTables?.length || 0), 0);
assert(hwTableItems.length === 6 && hwTableTotal === 11, `Homework has 6 items with 11 EViews tables (got ${hwTableItems.length} items, ${hwTableTotal} tables)`);

// 3. Seven Practice Banks Assertions
assert(terminologyQuestions.length === 32, 'Terminology count is 32', `Got ${terminologyQuestions.length}`);
assert(terminologyList === terminologyQuestions, 'terminologyList aliases terminologyQuestions');
assert(terminologyQuestions.every((q, i) => q.id === i + 1), 'Terminology IDs strictly continuous 1..32');

assert(fillInQuestions.length === 40, 'Fill-in count is 40', `Got ${fillInQuestions.length}`);
assert(fillInQuestions.every((q, i) => q.id === i + 1), 'Fill-in IDs strictly continuous 1..40');
assert(fillInQuestions.every((q) => Array.isArray(q.answers) && q.answers.length >= 1), 'All fill-in questions have answers');

assert(singleChoiceQuestions.length === 82, 'Single-choice count is 82', `Got ${singleChoiceQuestions.length}`);
assert(singleChoiceQuestions.every((q, i) => q.id === i + 1), 'Single-choice IDs strictly continuous 1..82');
assert(
  singleChoiceQuestions.every((q) => q.options?.A && q.options?.B && q.options?.C && q.options?.D && ['A', 'B', 'C', 'D'].includes(q.correctKey)),
  'All single-choice questions have A/B/C/D options & valid correctKey'
);
const ch1EndoQ = singleChoiceQuestions.find((q) => q.chapterId === 1 && q.options.A === '内生变量' && q.stem.includes('模型系统内部'));
assert(
  Boolean(ch1EndoQ && ch1EndoQ.correctKey === 'A'),
  'Ch 1 endogenous variable single-choice erratum corrected to A',
  ch1EndoQ ? `id=${ch1EndoQ.id}, correctKey=${ch1EndoQ.correctKey}` : 'Question not found'
);
const redundantBankTagHits = [
  ...singleChoiceQuestions.map((q) => q.stem),
  ...multiChoiceQuestions.map((q) => q.stem),
  ...fillInQuestions.map((q) => q.stem),
  ...calculationQuestions.map((q) => `${q.title} ${q.question}`),
  ...shortAnswerQuestions.map((q) => `${q.title} ${q.question}`),
  ...essayQuestions.map((q) => `${q.title} ${q.question}`),
].filter((txt) => /【(?:总题库|勘误修正)/.test(txt));
assert(
  redundantBankTagHits.length === 0,
  'Zero redundant 【总题库…】 / 【勘误修正…】 prefixes in question titles or stems',
  `hits=${redundantBankTagHits.length}`
);

assert(multiChoiceQuestions.length === 38, 'Multi-choice count is 38', `Got ${multiChoiceQuestions.length}`);
assert(multiChoiceQuestions.every((q, i) => q.id === i + 1), 'Multi-choice IDs strictly continuous 1..38');
assert(
  multiChoiceQuestions.every((q) => {
    if (!q.options?.A || !q.options?.B || !q.options?.C || !q.options?.D) return false;
    if (!Array.isArray(q.correctKeys) || q.correctKeys.length < 2) return false;
    return q.correctKeys.every((k) => Boolean(q.options[k]));
  }),
  'All multi-choice questions have valid A–E options & >=2 valid correctKeys'
);

// Ensure ZERO out-of-scope Chapter 10 simultaneous equation questions in single/multi choice banks
const ch10Pattern = /第10章|第十章|联立方程模型|识别条件|阶条件|秩条件|间接最小二乘/;
const scCh10Hits = singleChoiceQuestions.filter((q) => ch10Pattern.test(`${q.stem} ${q.rationale}`)).map((q) => q.id);
const mcCh10Hits = multiChoiceQuestions.filter((q) => ch10Pattern.test(`${q.stem} ${q.rationale}`)).map((q) => q.id);
assert(
  scCh10Hits.length === 0 && mcCh10Hits.length === 0,
  'Zero out-of-scope Chapter 10 simultaneous equation questions in choice banks',
  `SC hits: [${scCh10Hits.join(',')}], MC hits: [${mcCh10Hits.join(',')}]`
);

assert(calculationQuestions.length === 16, 'Calculation count is 16', `Got ${calculationQuestions.length}`);
assert(calculationQuestions.every((q, i) => q.id === i + 1), 'Calculation IDs strictly continuous 1..16');
assert(
  calculationQuestions.every((q) => q.rubricPoints.reduce((s, r) => s + r.score, 0) === q.totalPoints),
  'All calculation rubricPoints sum strictly equals totalPoints'
);
const calcTableItems = calculationQuestions.filter((q) => q.eviewsTables && q.eviewsTables.length > 0);
const calcTableTotal = calcTableItems.reduce((s, q) => s + (q.eviewsTables?.length || 0), 0);
assert(calcTableItems.length >= 8 && calcTableTotal === 13, `Calculation bank has 8 items with 13 EViews tables (got ${calcTableItems.length} items, ${calcTableTotal} tables)`);

assert(shortAnswerQuestions.length === 24, 'Short-answer count is 24', `Got ${shortAnswerQuestions.length}`);
assert(shortAnswerQuestions.every((q, i) => q.id === i + 1), 'Short-answer IDs strictly continuous 1..24');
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

// 3b. v2.1 source tagging: 100% coverage, plain-language labels, zero 速记 references, zero leading stem numbers
const v21Banks: Array<[string, Array<{ id: number; sourceCategory?: string; sourceLabel?: string; [k: string]: unknown }>, string]> = [
  ['Terminology', terminologyQuestions as never, 'term'],
  ['FillIn', fillInQuestions as never, 'stem'],
  ['SingleChoice', singleChoiceQuestions as never, 'stem'],
  ['MultiChoice', multiChoiceQuestions as never, 'stem'],
  ['Calculation', calculationQuestions as never, 'question'],
  ['ShortAnswer', shortAnswerQuestions as never, 'question'],
  ['Essay', essayQuestions as never, 'question'],
];
const validCats = ['past_exam', 'prof_bank', 'case_study', 'textbook_core'];
const v21Total = v21Banks.reduce((s, [, arr]) => s + arr.length, 0);
assert(v21Total === 238, 'Seven practice banks total 238 questions', 'Got ' + v21Total);
for (const [name, arr, field] of v21Banks) {
  const missing = arr.filter((q) => !validCats.includes(String(q.sourceCategory)) || !q.sourceLabel).map((q) => q.id);
  assert(missing.length === 0, name + ': 100% questions have valid sourceCategory & sourceLabel', 'Missing IDs: ' + missing.join(','));
  const banned = arr.filter((q) => /\u901f\u8bb0/.test(String(q.sourceLabel || ''))).map((q) => q.id);
  assert(banned.length === 0, name + ': zero \u201c\u901f\u8bb0\u201d wording in sourceLabel', 'IDs: ' + banned.join(','));
  const truncated = arr.filter((q) => /\u7b2c\s*$/.test(String(q.sourceLabel || ''))).map((q) => q.id);
  assert(truncated.length === 0, name + ': zero sourceLabel truncated at \u201c\u7b2c\u201d', 'IDs: ' + truncated.join(','));
  const leadNum = arr.filter((q) => /^\s*\d+\s*[\.\u3001\uff0e]\s*/.test(String(q[field] || ''))).map((q) => q.id);
  assert(leadNum.length === 0, name + ': zero duplicated leading question numbers in ' + field, 'IDs: ' + leadNum.join(','));
}
const catSet = new Set(v21Banks.flatMap(([, arr]) => arr.map((q) => q.sourceCategory)));
assert(validCats.every((c) => catSet.has(c)), 'All four source categories are used across banks', [...catSet].join(','));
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
checkKatexAndDelimiters('MultiChoice', multiChoiceQuestions.flatMap((q) => [
  { id: q.id, field: 'stem', text: q.stem },
  { id: q.id, field: 'A', text: q.options.A },
  { id: q.id, field: 'B', text: q.options.B },
  { id: q.id, field: 'C', text: q.options.C },
  { id: q.id, field: 'D', text: q.options.D },
  ...(q.options.E ? [{ id: q.id, field: 'E', text: q.options.E }] : []),
  { id: q.id, field: 'rationale', text: q.rationale },
]));
checkKatexAndDelimiters('Calculation', calculationQuestions.flatMap((q) => [{ id: q.id, field: 'question', text: q.question }, { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer }]));
checkKatexAndDelimiters('ShortAnswer', shortAnswerQuestions.flatMap((q) => [{ id: q.id, field: 'question', text: q.question }, { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer }]));
checkKatexAndDelimiters('Essay', essayQuestions.flatMap((q) => [{ id: q.id, field: 'question', text: q.question }, { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer }]));

console.log(`\nSummary: ${passCount} passed, ${failCount} failed.`);
if (failCount > 0) process.exit(1);


