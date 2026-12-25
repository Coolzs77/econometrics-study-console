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

check(homeworkQuestions.length === 16, 'Total homework questions count is 16', `Got ${homeworkQuestions.length}`);

const withSubheadings = homeworkQuestions.filter((q) => /\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.answer));
check(
  withSubheadings.length === 16,
  'All 16 homework questions contain emerald subheadings (*（一）...*)',
  `Found ${withSubheadings.length}/16 (missing IDs: ${homeworkQuestions.filter((q) => !/\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.answer)).map((q) => q.id).join(',')})`
);

const withIndentedList = homeworkQuestions.filter((q) => /\n\s{2,}-\s+/.test(q.answer));
check(
  withIndentedList.length === 16,
  'All 16 homework questions contain indented child unordered bullet lists',
  `Found ${withIndentedList.length}/16 (missing IDs: ${homeworkQuestions.filter((q) => !/\n\s{2,}-\s+/.test(q.answer)).map((q) => q.id).join(',')})`
);

const withKeywords = homeworkQuestions.filter((q) => Array.isArray(q.keywords) && q.keywords.length >= 3);
check(withKeywords.length === 16, 'All 16 homework questions have >= 3 curated keywords', `Found ${withKeywords.length}/16`);

const withKatex = homeworkQuestions.filter((q) => q.answer.includes('$$') || q.answer.includes('\\('));
check(withKatex.length === 16, 'All 16 homework questions render equations with KaTeX delimiters', `Found ${withKatex.length}/16`);

const hwCanvasSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/HomeworkCanvas.tsx'), 'utf-8');
check(
  hwCanvasSrc.includes('maskKeywords={isMasking}') || hwCanvasSrc.includes('maskHeadings'),
  'HomeworkCanvas wires interactive masking props to MarkdownViewer'
);
check(
  hwCanvasSrc.includes('onOpenHandbook') && hwCanvasSrc.includes('直达讲义'),
  'HomeworkCanvas exposes 直达讲义 shortcut to HandbookCanvas'
);

console.log(`\nSummary: ${passed} PASSED, ${failed} FAILED`);
if (failed > 0) process.exit(1);
