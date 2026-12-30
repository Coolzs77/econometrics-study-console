import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ClayQuestionNav } from '../src/components/common/ClayQuestionNav';
import { MarkdownViewer } from '../src/components/common/MarkdownViewer';
import { EViewsTableCard } from '../src/components/common/EViewsTableCard';
import { StylusOverlay } from '../src/components/common/StylusOverlay';
import { PracticeCanvas, PracticeTab } from '../src/components/PracticeCanvas';
import { RecitationCanvas } from '../src/components/RecitationCanvas';
import { HomeworkCanvas } from '../src/components/HomeworkCanvas';
import { SyncModal } from '../src/components/SyncModal';
import { LeftSidebar } from '../src/components/LeftSidebar';
import { HandbookCanvas } from '../src/components/HandbookCanvas';
import { HANDBOOK_SECTIONS } from '../src/data/handbookSections';
import { DEFAULT_HANDBOOK_THEME, HANDBOOK_THEMES } from '../src/data/handbookThemes';
import { PAPER_THEMES } from '../src/data/appearance';
import { Header } from '../src/components/Header';
import { syncService, encodeSyncCode, decodeSyncCode } from '../src/services/syncService';
import { chaptersMeta } from '../src/data/chapters';
import { recitationQuestions } from '../src/data/recitation';
import { homeworkQuestions } from '../src/data/homework';
import { terminologyList } from '../src/data/terminology';
import {
  singleChoiceQuestions,
  multiChoiceQuestions,
  calculationQuestions,
  fillInQuestions,
  shortAnswerQuestions,
  essayQuestions,
} from '../src/data/examData';

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, name: string, detail?: string) {
  if (condition) {
    console.log(`  [PASS] ${name}`);
    passCount++;
  } else {
    console.error(`  [FAIL] ${name}${detail ? ` -> ${detail}` : ''}`);
    failCount++;
  }
}

console.log('====================================================');
console.log('   ECONOMETRICS PRACTICE & UI RUNTIME RENDER AUDIT  ');
console.log('====================================================\n');

// 1. Render ClayQuestionNav directly
const navHtml = renderToStaticMarkup(
  <ClayQuestionNav
    currentIndex={0}
    totalFiltered={64}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    allItemIds={[1, 2, 3]}
    completedItemIds={[1]}
    starredItemIds={[2]}
    isMemorized={true}
    onToggleMemorized={() => {}}
    actionLabel="掌握"
    isStarred={false}
    onToggleStar={() => {}}
    revealed={false}
    onToggleRevealed={() => {}}
    toggleLabel="解析"
    onCopy={() => {}}
    isCopied={false}
    modeBadge="单选题"
  />
);
assert(navHtml.includes('单选题'), 'ClayQuestionNav renders modeBadge "单选题"');
assert(navHtml.includes('1 / 64 ▾'), 'ClayQuestionNav renders jump button');
assert(navHtml.includes('掌握') && navHtml.includes('收藏') && navHtml.includes('复制'), 'ClayQuestionNav renders 掌握/收藏/复制 buttons');

// 2. Render PracticeCanvas for ALL 7 tabs (v2.0 includes multi-choice)
const tabs: Array<{ tab: PracticeTab; badge: string; toggle: string }> = [
  { tab: 'terms', badge: '名词解释', toggle: '定义' },
  { tab: 'fill', badge: '填空题', toggle: '答案' },
  { tab: 'choice', badge: '单选题', toggle: '解析' },
  { tab: 'multi', badge: '多选题', toggle: '解析' },
  { tab: 'calc', badge: '计算与读表', toggle: '解答' },
  { tab: 'short', badge: '简答题', toggle: '答案' },
  { tab: 'essay', badge: '证明与论述', toggle: '答案' },
];

for (const { tab, badge, toggle } of tabs) {
  const html = renderToStaticMarkup(
    <PracticeCanvas
      terms={terminologyList}
      singleChoices={singleChoiceQuestions.map((q, i) => (i === 0 ? { ...q, recitationQuestionId: q.recitationQuestionId ?? 1 } : q))}
      multiChoices={multiChoiceQuestions}
      calculations={calculationQuestions.map((q, i) => (i === 0 ? { ...q, recitationQuestionId: q.recitationQuestionId ?? 7 } : q))}
      fillIns={fillInQuestions.map((q, i) => (i === 0 ? { ...q, recitationQuestionId: q.recitationQuestionId ?? 1 } : q))}
      shortAnswers={shortAnswerQuestions}
      essays={essayQuestions}
      termMemorized={[1]}
      onToggleTermMemorized={() => {}}
      termStarred={[2]}
      onToggleTermStarred={() => {}}
      choiceMemorized={[1, 2]}
      onToggleChoiceMemorized={() => {}}
      choiceStarred={[3]}
      onToggleChoiceStarred={() => {}}
      multiMemorized={[1]}
      onToggleMultiMemorized={() => {}}
      multiStarred={[2]}
      onToggleMultiStarred={() => {}}
      calcMemorized={[1]}
      onToggleCalcMemorized={() => {}}
      calcStarred={[2]}
      onToggleCalcStarred={() => {}}
      fillMemorized={[1]}
      onToggleFillMemorized={() => {}}
      fillStarred={[2]}
      onToggleFillStarred={() => {}}
      shortMemorized={[1]}
      onToggleShortMemorized={() => {}}
      shortStarred={[2]}
      onToggleShortStarred={() => {}}
      essayMemorized={[1]}
      onToggleEssayMemorized={() => {}}
      essayStarred={[2]}
      onToggleEssayStarred={() => {}}
      activePracticeTab={tab}
      currentTermIndex={0}
      currentChoiceIndex={0}
      currentMultiIndex={0}
      currentCalcIndex={0}
      currentFillIndex={0}
      currentShortIndex={0}
      currentEssayIndex={0}
      onOpenHandbook={() => {}}
    />
  );

  assert(html.includes(badge), `PracticeCanvas [${tab}] renders ClayQuestionNav badge "${badge}"`);
  assert(html.includes(toggle), `PracticeCanvas [${tab}] renders toggle button "${toggle}"`);
  assert(html.includes('掌握') && html.includes('收藏') && html.includes('复制'), `PracticeCanvas [${tab}] renders 掌握/收藏/复制`);
  assert(html.includes('已掌握:') && html.includes('已收藏:'), `PracticeCanvas [${tab}] displays mastered & starred summary counts`);
  assert(html.includes('data-stylus-scope='), `PracticeCanvas [${tab}] mounts StylusOverlay`);
  assert(!html.includes('QuestionNoteModal') && !html.includes('小纸条'), `PracticeCanvas [${tab}] has zero legacy note modal text`);
  assert(!html.includes('全书速记') && !html.includes('速记 #'), `PracticeCanvas [${tab}] has zero 全书速记 / 速记 # references`);
  assert(
    html.includes('paper-t2-tab') &&
      html.includes('paper-btn') &&
      html.includes('paper-link-handbook') &&
      !html.includes('bg-teal-500/10'),
    `PracticeCanvas [${tab}] renders T2 ear tabs, Scheme 1 paper-btn & borderless paper-link-handbook`
  );
  assert(html.includes('aria-label="筛选题目来源"') && html.includes('来源') && html.includes('单题') && html.includes('整卷') && html.includes('考场'), `PracticeCanvas [${tab}] renders source filter, 单题/整卷 toggle & 考场 switch`);
  const firstLabel: Record<string, string | undefined> = {
    terms: terminologyList[0].sourceLabel,
    fill: fillInQuestions[0].sourceLabel,
    choice: singleChoiceQuestions[0].sourceLabel,
    multi: multiChoiceQuestions[0].sourceLabel,
    calc: calculationQuestions[0].sourceLabel,
    short: shortAnswerQuestions[0].sourceLabel,
    essay: essayQuestions[0].sourceLabel,
  };
  assert(
    Boolean(firstLabel[tab]) && html.includes(firstLabel[tab] as string),
    `PracticeCanvas [${tab}] renders the question sourceLabel "${firstLabel[tab]}"`
  );
}

// 2b. Render multi-choice tab with persisted wrong attempt & redo state
const firstMulti = multiChoiceQuestions[0];
const multiHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    multiChoices={multiChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    multiAnswers={{ [firstMulti.id]: firstMulti.correctKeys }}
    multiWrongCounts={{ [firstMulti.id]: 2 }}
    activePracticeTab="multi"
    currentMultiIndex={0}
  />
);
assert(
  multiHtml.includes('多选 · 至少选一项后提交') &&
    multiHtml.includes('错 2 次') &&
    multiHtml.includes('正确答案：') &&
    multiHtml.includes('重做本题') &&
    multiHtml.includes('aria-label="清空多选题作答记录"') &&
    !multiHtml.includes('<select'),
  'PracticeCanvas [multi] restores graded state, wrong count badge, redo/clear actions, and zero native <select>'
);

// 3. Render MarkdownViewer 4-tier hierarchy
const sampleMd = [
  '根据课件第二章第一节内容，普通最小二乘法满足以下性质：\t==2==',
  '*（一）高斯-马尔可夫定理*',
  '  - **最优线性无偏估计量**：在经典假定下具有最小方差。',
].join('\n');

const mdNormalHtml = renderToStaticMarkup(
  <MarkdownViewer content={sampleMd} keywords={['最小方差']} maskKeywords={false} />
);
assert(mdNormalHtml.includes('text-emerald-600'), 'MarkdownViewer Tier 1: subheading renders in emerald green');
assert(mdNormalHtml.includes('text-indigo-700') && mdNormalHtml.includes('最优线性无偏估计量'), 'MarkdownViewer Tier 2: bold lead phrase renders in indigo');
assert(mdNormalHtml.includes('text-rose-600') && mdNormalHtml.includes('最小方差'), 'MarkdownViewer Tier 3: keyword renders in rose-pink');
assert(mdNormalHtml.includes('text-slate-500') && !mdNormalHtml.includes('text-rose-600">第一节'), 'MarkdownViewer Tier 4: 根据课件... line renders in slate-500 without red keyword highlight');

const mdMaskedHtml = renderToStaticMarkup(
  <MarkdownViewer content={sampleMd} keywords={['最小方差']} maskKeywords={true} />
);
assert(
  mdMaskedHtml.includes('paper-mask-m2') &&
    mdMaskedHtml.includes('data-masked="true"') &&
    mdMaskedHtml.includes('role="button"') &&
    !mdMaskedHtml.includes('repeating-linear-gradient'),
  'MarkdownViewer Tier 3 masked: M2 exam-blank underline replaces diagonal striped tape'
);
assert(mdMaskedHtml.includes('text-indigo-700') && mdMaskedHtml.includes('最优线性无偏估计量'), 'MarkdownViewer Tier 2 masked: indigo lead phrase stays unmasked');

// 4. KaTeX math rendering & currency preservation test
const mathSample = [
  '根据课件公式：\t==1==',
  '*（一）样本回归与价格单位*',
  '  - **公式与货币**：满足 \\(R^2 = 1 - \\frac{RSS}{TSS}\\) 且收入单位为 $1000 或 US$500。',
].join('\n');
const mathHtml = renderToStaticMarkup(
  <MarkdownViewer content={mathSample} keywords={['收入单位']} maskKeywords={false} />
);
assert(mathHtml.includes('class="katex"') || mathHtml.includes('katex-mathml'), 'MarkdownViewer renders inline \\(...\\) formula with KaTeX (.katex)');
assert(mathHtml.includes('$1000') && mathHtml.includes('US$500'), 'MarkdownViewer preserves currency $1000 and US$500 verbatim');

// 5. Compact icon-only ClayQuestionNav + immersive toggle
const compactNavHtml = renderToStaticMarkup(
  <ClayQuestionNav
    currentIndex={1}
    totalFiltered={10}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    allItemIds={[1, 2, 3]}
    completedItemIds={[1]}
    starredItemIds={[2]}
    attemptedItemIds={[3]}
    wrongItemIds={[2]}
    isMemorized={false}
    onToggleMemorized={() => {}}
    actionLabel="掌握"
    isStarred={true}
    onToggleStar={() => {}}
    revealed={true}
    onToggleRevealed={() => {}}
    toggleLabel="解析"
    onCopy={() => {}}
    isCopied={false}
    modeBadge="单选题"
    compactIcons={true}
    isImmersive={false}
    onToggleImmersive={() => {}}
  />
);
assert(
  compactNavHtml.includes('aria-label="上一题"') &&
    compactNavHtml.includes('aria-label="下一题"') &&
    compactNavHtml.includes('aria-label="掌握"') &&
    compactNavHtml.includes('aria-label="收藏"') &&
    compactNavHtml.includes('aria-label="复制"') &&
    compactNavHtml.includes('aria-label="沉浸"'),
  'ClayQuestionNav compactIcons renders accessible icon-only controls and immersive toggle'
);
assert(compactNavHtml.includes('sr-only'), 'ClayQuestionNav compactIcons hides button text visually via sr-only');

// 6. Persisted single-choice answer restores highlight, explanation, redo button & wrong filter pill
const firstChoice = singleChoiceQuestions[0];
const wrongKey = (['A', 'B', 'C', 'D'] as const).find((k) => k !== firstChoice.correctKey)!;
const restoredChoiceHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceMemorized={[]}
    onToggleChoiceMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: wrongKey }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
    onToggleImmersive={() => {}}
  />
);
assert(
  restoredChoiceHtml.includes('data-grade="wrong"') &&
    restoredChoiceHtml.includes('data-grade="correct"') &&
    restoredChoiceHtml.includes('paper-mcq-badge') &&
    !restoredChoiceHtml.includes('bg-emerald-50/80') &&
    !restoredChoiceHtml.includes('bg-rose-50/80'),
  'PracticeCanvas restores Scheme 1 paper-ink MCQ grade markers without rounded AI color boxes'
);
assert(
  restoredChoiceHtml.includes('aria-label="考场模式"') &&
    /aria-label="考场模式"[^>]*>[\s\S]*?lucide-eye[\s\S]*?<\/button>/.test(restoredChoiceHtml) &&
    !/aria-label="考场模式"[^>]*>[\s\S]*?lucide-eye-off[\s\S]*?<\/button>/.test(restoredChoiceHtml),
  'PracticeCanvas examMode=false renders open Eye icon (not EyeOff)'
);
assert(restoredChoiceHtml.includes('正确答案：'), 'PracticeCanvas immediately expands explanation for answered choice question');
assert(restoredChoiceHtml.includes('重做本题'), 'PracticeCanvas renders 重做本题 button for answered choice question');
assert(restoredChoiceHtml.includes('错题'), 'PracticeCanvas renders 错题 filter pill on choice tab');
assert(restoredChoiceHtml.includes('aria-label="清空单选题作答记录"'), 'PracticeCanvas renders clear-answers icon button when answers exist');
assert(!restoredChoiceHtml.includes('book-stage w-full max-w-4xl my-auto'), 'PracticeCanvas avoids my-auto top-clipping on question card stage');

// 7. Immersive mode hides tab/filter bar while preserving question nav & card
const immersiveHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: firstChoice.correctKey }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
    isImmersive={true}
    onToggleImmersive={() => {}}
  />
);
assert(!immersiveHtml.includes('role="tablist"'), 'PracticeCanvas immersive mode hides top tablist/filter chrome');
assert(immersiveHtml.includes('aria-label="退出沉浸"'), 'PracticeCanvas immersive mode shows exit-immersive icon button');
assert(immersiveHtml.includes('1.') && immersiveHtml.includes('弗里希将计量经济学定义为'), 'PracticeCanvas immersive mode keeps question card visible');

// 8. Custom ChapterSelect replaces native <select> in PracticeCanvas
assert(
  restoredChoiceHtml.includes('aria-haspopup="listbox"') &&
    restoredChoiceHtml.includes('aria-label="选择章节"') &&
    !restoredChoiceHtml.includes('<select'),
  'PracticeCanvas renders custom ChapterSelect with zero native <select> elements'
);

// 9. SyncModal renders paper-themed portal dialog cleanly in SSR
const syncModalHtml = renderToStaticMarkup(
  <SyncModal
    isOpen={true}
    onClose={() => {}}
    state={{
      memorized: [],
      starred: [],
      homeworkCompleted: [],
      termMemorized: [],
      examHistory: [],
    }}
    onImportState={() => {}}
  />
);
assert(
  syncModalHtml.includes('data-portal-modal="true"') &&
    syncModalHtml.includes('云端同步') &&
    syncModalHtml.includes('备份到云端') &&
    syncModalHtml.includes('从云端同步') &&
    syncModalHtml.includes('role="switch"'),
  'SyncModal renders portal marker, action buttons, and custom auto-sync switch'
);

// 10. LeftSidebar reflects active practice tab chapter progress & 5th mode 全本讲义
const ch1Choices = singleChoiceQuestions.filter((q) => q.chapterId === 1);
const ch1DoneIds = ch1Choices.slice(0, 2).map((q) => q.id);
const sidebarChoiceHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="practice"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    practiceProgress={{
      tabLabel: '单选题',
      isChoiceTab: true,
      items: singleChoiceQuestions,
      completedIds: ch1DoneIds,
    }}
  />
);
assert(sidebarChoiceHtml.includes('全本讲义'), 'LeftSidebar displays 5th mode 全本讲义');
assert(
  sidebarChoiceHtml.includes('章节 · 单选题') &&
    sidebarChoiceHtml.includes(`${ch1DoneIds.length}/${ch1Choices.length}`),
  `LeftSidebar practice choice mode shows "章节 · 单选题" and "${ch1DoneIds.length}/${ch1Choices.length}" for Ch 1`
);

const sidebarCollapsedChoiceHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="practice"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    isCollapsed={true}
    practiceProgress={{
      tabLabel: '单选题',
      isChoiceTab: true,
      items: singleChoiceQuestions,
      completedIds: ch1DoneIds,
    }}
  />
);
assert(
  sidebarCollapsedChoiceHtml.includes(`单选题未做 ${singleChoiceQuestions.length - ch1DoneIds.length} 题`) &&
    sidebarCollapsedChoiceHtml.includes(`单选题已做 ${ch1DoneIds.length} 题`) &&
    !sidebarCollapsedChoiceHtml.includes('-top-1 -right-1'),
  'LeftSidebar collapsed rail renders clean stacked stat pills without floating corner bubbles'
);

const sidebarCollapsedExamHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="mock-exam"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    isCollapsed={true}
  />
);
assert(
  !sidebarCollapsedExamHtml.includes('aria-pressed='),
  'LeftSidebar collapsed rail hides quick-filter pills in mock-exam mode'
);

// 11. LeftSidebar splits bar into green (correct) and rose (wrong) when wrongIds exist
const ch1AllIds = ch1Choices.map((q) => q.id);
const ch1WrongIds = [ch1Choices[0].id];
const sidebarWrongHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="practice"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    practiceProgress={{
      tabLabel: '单选题',
      isChoiceTab: true,
      items: singleChoiceQuestions,
      completedIds: ch1AllIds,
      wrongIds: ch1WrongIds,
    }}
  />
);
assert(
  sidebarWrongHtml.includes('bg-rose-500') &&
    sidebarWrongHtml.includes('bg-emerald-500') &&
    !sidebarWrongHtml.includes('1错'),
  'LeftSidebar splits progress bar into green/rose without rendering 1错 label'
);

// 12. Historical wrong count persists even after answering correctly on redo
const redoCorrectHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: firstChoice.correctKey }}
    choiceWrongCounts={{ [firstChoice.id]: 2 }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
  />
);
assert(
  redoCorrectHtml.includes('错 2 次') &&
    redoCorrectHtml.includes('paper-wrong-inline') &&
    !redoCorrectHtml.includes('bg-rose-500/12 text-rose-600') &&
    /<span>错题<\/span><span[^>]*>1<\/span>/.test(redoCorrectHtml),
  'PracticeCanvas displays borderless inline 错 2 次 indicator and counts historically wrong question as 1 in 错题'
);
const choiceToolbarMatch = redoCorrectHtml.match(/data-stylus-toolbar="true"[\s\S]*?<\/div><div class="relative z-10">/);
assert(
  Boolean(choiceToolbarMatch) &&
    choiceToolbarMatch![0].includes('错 2 次') &&
    choiceToolbarMatch![0].includes('重做本题') &&
    choiceToolbarMatch![0].includes('批注'),
  'PracticeCanvas [choice] L4 unified top toolbar wraps 错 2 次, 重做本题, and 批注 in one row'
);
const multiToolbarMatch = multiHtml.match(/data-stylus-toolbar="true"[\s\S]*?<\/div><div class="relative z-10">/);
assert(
  Boolean(multiToolbarMatch) &&
    multiToolbarMatch![0].includes('错 2 次') &&
    multiToolbarMatch![0].includes('重做本题') &&
    multiToolbarMatch![0].includes('批注'),
  'PracticeCanvas [multi] L4 unified top toolbar wraps 错 2 次, 重做本题, and 批注 in one row'
);

// 12b. RecitationCanvas default unmasked, filterPills ABOVE compactIcons nav, borderless handbook link
const recHtml = renderToStaticMarkup(
  <RecitationCanvas
    questions={recitationQuestions}
    currentIndex={0}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    memorizedList={[]}
    starredList={[]}
    onToggleMemorized={() => {}}
    onToggleStar={() => {}}
    activeFilter="all"
    onSelectFilter={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    onOpenHandbook={() => {}}
  />
);
const recFilterPos = recHtml.indexOf('aria-label="背诵题筛选"');
const recPrevPos = recHtml.indexOf('aria-label="上一题"');
assert(
  recFilterPos !== -1 && recPrevPos !== -1 && recFilterPos < recPrevPos,
  'RecitationCanvas places filterPills ABOVE ClayQuestionNav'
);
assert(
  !recHtml.includes('data-masked="true"') &&
    !recHtml.includes('repeating-linear-gradient') &&
    recHtml.includes('sr-only') &&
    recHtml.includes('paper-link-handbook'),
  'RecitationCanvas defaults to unmasked, uses compactIcons (sr-only), and renders borderless paper-link-handbook'
);

// 12c. HomeworkCanvas filterPills ABOVE compactIcons nav, borderless handbook link
const hwHtml = renderToStaticMarkup(
  <HomeworkCanvas
    questions={homeworkQuestions}
    currentIndex={0}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    completedList={[]}
    onToggleCompleted={() => {}}
    starredList={[]}
    onToggleStar={() => {}}
    activeFilter="all"
    onSelectFilter={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    onOpenHandbook={() => {}}
  />
);
const hwFilterPos = hwHtml.indexOf('aria-label="作业题筛选"');
const hwPrevPos = hwHtml.indexOf('aria-label="上一题"');
assert(
  hwFilterPos !== -1 && hwPrevPos !== -1 && hwFilterPos < hwPrevPos,
  'HomeworkCanvas places filterPills ABOVE ClayQuestionNav'
);
assert(
  hwHtml.includes('sr-only') && hwHtml.includes('paper-link-handbook'),
  'HomeworkCanvas uses compactIcons (sr-only) and renders borderless paper-link-handbook'
);

// 13. HandbookCanvas SSR render (15 sections including cases + stylus toggle!)
assert(
  HANDBOOK_SECTIONS.length === 15 && HANDBOOK_SECTIONS.some((s) => s.id === 'cases'),
  `HANDBOOK_SECTIONS contains 15 sections including cases (got ${HANDBOOK_SECTIONS.length})`
);
const handbookHtml = renderToStaticMarkup(
  <HandbookCanvas
    anchor="eviews"
    paperTheme="ivory"
    fontTheme="system"
    isImmersive={false}
    onToggleImmersive={() => {}}
  />
);
assert(
  handbookHtml.includes('<iframe') &&
    handbookHtml.includes('handbook/sections/eviews.html') &&
    handbookHtml.includes('aria-haspopup="listbox"') &&
    !handbookHtml.includes('<select') &&
    handbookHtml.includes('上一节') &&
    handbookHtml.includes('下一节') &&
    handbookHtml.includes('批注') &&
    handbookHtml.includes('整本') &&
    handbookHtml.includes('打印') &&
    handbookHtml.includes('新窗口打开') &&
    handbookHtml.includes('aria-label="切换讲义主题"') &&
    handbookHtml.includes('主题 · 手账'),
  'HandbookCanvas renders sectioned iframe (sections/eviews.html), custom section dropdown, zero native <select>, 5-theme switcher (default 手账), stylus toggle, prev/next, full-book toggle, print & external link'
);
assert(
  DEFAULT_HANDBOOK_THEME === 'hobonichi' &&
    HANDBOOK_THEMES.length === 5 &&
    ['hobonichi', 'washi', 'minimal', 'mildliner', 'classic10'].every((id) =>
      HANDBOOK_THEMES.some((t) => t.id === id)
    ),
  'HANDBOOK_THEMES exposes all 5 approved themes with hobonichi as default'
);
const casesHandbookHtml = renderToStaticMarkup(
  <HandbookCanvas
    anchor="case2"
    paperTheme="ivory"
    fontTheme="system"
    isImmersive={false}
    onToggleImmersive={() => {}}
  />
);
assert(
  casesHandbookHtml.includes('handbook/sections/cases.html#case2'),
  'HandbookCanvas resolves anchor="case2" to handbook/sections/cases.html#case2'
);

// 13b. EViewsTableCard SSR render (including highlightBlank)
const blankTable = calculationQuestions.find((q) => q.eviewsTables?.some((t) => t.rows.some((r) => r.highlightBlank)))?.eviewsTables?.find((t) => t.rows.some((r) => r.highlightBlank));
const eviewsHtml = renderToStaticMarkup(<EViewsTableCard table={blankTable!} />);
assert(
  eviewsHtml.includes('Dependent Variable:') &&
    eviewsHtml.includes('Coefficient') &&
    eviewsHtml.includes('Std. Error') &&
    eviewsHtml.includes('t-Statistic') &&
    eviewsHtml.includes('Prob.') &&
    eviewsHtml.includes('tabular-nums') &&
    eviewsHtml.includes('bg-amber-200/80'),
  'EViewsTableCard renders vector metadata, 5-column header, tabular-nums, and highlightBlank cell badge'
);

// 13c. StylusOverlay SSR render (clean overlay, zero note popup)
const stylusHtml = renderToStaticMarkup(
  <StylusOverlay scopeKey="test:card:1">
    <p>测试内容</p>
  </StylusOverlay>
);
assert(
  stylusHtml.includes('data-stylus-scope="test:card:1"') &&
    stylusHtml.includes('aria-label="开启手写批注"') &&
    stylusHtml.includes('<canvas') &&
    stylusHtml.includes('pointer-events-none') &&
    !stylusHtml.includes('小纸条') &&
    !stylusHtml.includes('<textarea'),
  'StylusOverlay renders collapsed toggle, non-blocking canvas overlay, and zero text-note inputs'
);

// 14. SSR localStorage guard test
let ssrGuardOk = true;
try {
  const _acc = syncService.getAccount();
  const _auto = syncService.isAutoSyncEnabled();
  const _status = syncService.getStatus();
  if (typeof _acc !== 'string' || typeof _auto !== 'boolean' || !_status.statusText) {
    ssrGuardOk = false;
  }
} catch {
  ssrGuardOk = false;
}
assert(ssrGuardOk, 'syncService guards localStorage access cleanly in Node SSR environment');

// 15. Offline sync code ECON:<base64url> round-trip test (including multi-choice state)
const sampleState = {
  memorized: [1, 3, 7, 12],
  starred: [2, 8],
  homeworkCompleted: [1, 5, 16],
  termMemorized: [1, 4],
  choiceMemorized: [10],
  multiMemorized: [2, 5],
  practiceChoiceAnswers: { 1: 'B' as const, 5: 'D' as const },
  practiceChoiceWrongCounts: { 5: 3 },
  practiceMultiAnswers: { 2: ['A', 'C'] },
  practiceMultiWrongCounts: { 2: 1 },
  practiceAttempted: { terms: [1], fill: [2, 3], choice: [1, 5], multi: [2], calc: [4], short: [], essay: [6] },
  examHistory: [{ id: 'ex1', date: 1700000000000, score: 88, total: 100 }],
};
const code = encodeSyncCode(sampleState);
const decoded = decodeSyncCode(code);
assert(
  code.startsWith('ECON:') &&
    decoded !== null &&
    JSON.stringify(decoded.memorized) === JSON.stringify(sampleState.memorized) &&
    JSON.stringify(decoded.homeworkCompleted) === JSON.stringify(sampleState.homeworkCompleted) &&
    decoded.practiceChoiceAnswers?.[5] === 'D' &&
    decoded.practiceChoiceWrongCounts?.[5] === 3 &&
    JSON.stringify(decoded.practiceMultiAnswers?.[2]) === JSON.stringify(['A', 'C']) &&
    decoded.practiceMultiWrongCounts?.[2] === 1 &&
    JSON.stringify(decoded.practiceAttempted?.choice) === JSON.stringify([1, 5]) &&
    JSON.stringify(decoded.practiceAttempted?.multi) === JSON.stringify([2]) &&
    decoded.examHistory?.length === 1,
  'encodeSyncCode / decodeSyncCode ECON: offline round-trip preserves all mastery, multi-choice & wrong counts'
);

assert(
  PAPER_THEMES.length === 9 &&
    PAPER_THEMES.some((p) => p.id === 'hobonichi-grid' && p.name === 'ほぼ日方格') &&
    PAPER_THEMES.some((p) => p.id === 'warm-lined' && p.name === '暖纸横线'),
  `PAPER_THEMES merges deduplicated warm stationery papers to 9 distinct textures (got ${PAPER_THEMES.length})`
);
const hbFsHtml = renderToStaticMarkup(
  <HandbookCanvas anchor="ch1" paperTheme="hobonichi-grid" fontTheme="system" fontSize={20} />
);
assert(hbFsHtml.includes('切换讲义主题') && hbFsHtml.includes('<iframe'), 'HandbookCanvas accepts fontSize prop and hobonichi-grid paper');
assert(hbFsHtml.includes('aria-label="打开划词批注清单"') && hbFsHtml.includes('划词'), 'HandbookCanvas renders text-annotation drawer button');
const headerMenuCheck = renderToStaticMarkup(
  <Header
    currentMode="handbook"
    onChangeMode={() => {}}
    isDark={false}
    onToggleDark={() => {}}
    onOpenSync={() => {}}
    syncStatus={{ state: 'idle', statusText: '本地', lastSyncedAt: null }}
    onChangePaperTheme={() => {}}
    onChangeFontTheme={() => {}}
    onChangeFontSize={() => {}}
    paperTheme="hobonichi-grid"
    fontTheme="system"
    fontSize={18}
  />
);
assert(headerMenuCheck.includes('纸张与字体设置'), 'Header renders appearance menu trigger');

console.log('\n====================================================');
console.log(`   PRACTICE UI AUDIT: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================\n');

if (failCount > 0) process.exit(1);

