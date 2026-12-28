// tests/verifyHomeworkHierarchy.ts
// Verifies 4-tier Markdown hierarchy & keyword coverage for Econometrics Homework Bank

import fs from 'fs';
import path from 'path';
import { homeworkQuestions } from '../src/data/homeworkData';

console.log('====================================================');
console.log('   ECONOMETRICS HOMEWORK HIERARCHY AUDIT            ');
console.log('====================================================\n');

let passed = 0;
let failed = 0;

function check(cond: boolean, label: string, detail = '') {
  if (cond) {
    console.log(`  [PASS] ${label}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${label}${detail ? ` -> ${detail}` : ''}`);
    failed++;
  }
}

check(homeworkQuestions.length === 14, 'Total homework questions count is 14', `Got ${homeworkQuestions.length}`);

const withSubheadings = homeworkQuestions.filter((q) => /\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.answer));
check(
  withSubheadings.length === 14,
  'All 14 homework questions contain emerald subheadings (*（一）...*)',
  `Found ${withSubheadings.length}/14 (missing IDs: ${homeworkQuestions.filter((q) => !/\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.answer)).map((q) => q.id).join(',')})`
);

const withIndentedList = homeworkQuestions.filter((q) => /\n\s{2,}-\s+/.test(q.answer));
check(
  withIndentedList.length === 14,
  'All 14 homework questions contain indented child unordered bullet lists',
  `Found ${withIndentedList.length}/14 (missing IDs: ${homeworkQuestions.filter((q) => !/\n\s{2,}-\s+/.test(q.answer)).map((q) => q.id).join(',')})`
);

const withKeywords = homeworkQuestions.filter((q) => Array.isArray(q.keywords) && q.keywords.length >= 3);
check(withKeywords.length === 14, 'All 14 homework questions have >= 3 curated keywords', `Found ${withKeywords.length}/14`);

const withKatex = homeworkQuestions.filter((q) => q.answer.includes('$$') || q.answer.includes('\\('));
check(withKatex.length === 14, 'All 14 homework questions render equations with KaTeX delimiters', `Found ${withKatex.length}/14`);

const hwWithTables = homeworkQuestions.filter((q) => Array.isArray(q.eviewsTables) && q.eviewsTables.length > 0);
const totalHwTables = hwWithTables.reduce((s, q) => s + (q.eviewsTables?.length || 0), 0);
const tablesValid = hwWithTables.every((q) =>
  (q.eviewsTables || []).every((t) => Boolean(t.dependentVar && t.includedObs && t.rows.length > 0))
);
check(
  hwWithTables.length === 6 && totalHwTables === 11 && tablesValid,
  'Homework includes 6 items with 11 valid native eviewsTables',
  `items=${hwWithTables.length}, tables=${totalHwTables}, valid=${tablesValid}`
);

const hwCanvasSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/HomeworkCanvas.tsx'), 'utf-8');
check(
  hwCanvasSrc.includes('maskKeywords={isMasking}') || hwCanvasSrc.includes('maskHeadings'),
  'HomeworkCanvas wires interactive masking props to MarkdownViewer'
);
check(
  hwCanvasSrc.includes('onOpenHandbook') && hwCanvasSrc.includes('直达讲义'),
  'HomeworkCanvas exposes 直达讲义 shortcut to HandbookCanvas'
);
check(
  hwCanvasSrc.includes('EViewsTableCard') && hwCanvasSrc.includes('StylusOverlay') && !hwCanvasSrc.includes('QuestionNoteModal'),
  'HomeworkCanvas mounts EViewsTableCard & StylusOverlay without legacy QuestionNoteModal'
);

console.log(`\nSummary: ${passed} PASSED, ${failed} FAILED`);
if (failed > 0) process.exit(1);

