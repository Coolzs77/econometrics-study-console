import fs from 'fs';
import path from 'path';
import { chaptersMeta } from '../src/data/chapters';
import { recitationQuestions } from '../src/data/recitation';
import { homeworkQuestions } from '../src/data/homework';
import * as examData from '../src/data/examData';
import type { EViewsTableData, MultiChoiceQuestion } from '../src/data/types';

const {
  terminologyQuestions,
  fillInQuestions,
  singleChoiceQuestions,
  calculationQuestions,
  shortAnswerQuestions,
  essayQuestions,
} = examData;
const multiChoiceQuestions: MultiChoiceQuestion[] =
  (examData as { multiChoiceQuestions?: MultiChoiceQuestion[] }).multiChoiceQuestions || [];

function renderEViewsMarkdown(tables?: EViewsTableData[]): string[] {
  if (!tables || tables.length === 0) return [];
  const out: string[] = [];
  for (const tbl of tables) {
    out.push('');
    out.push(`> **EViews 输出表**：${tbl.title || tbl.dependentVar}（Dependent Variable: \`${tbl.dependentVar}\` · Method: ${tbl.method || 'Least Squares'} · Included obs: ${tbl.includedObs}${tbl.sample ? ` · Sample: ${tbl.sample}` : ''}）`);
    out.push('');
    out.push('| Variable | Coefficient | Std. Error | t-Statistic | Prob. |');
    out.push('| :--- | :---: | :---: | :---: | :---: |');
    for (const r of tbl.rows) {
      out.push(`| ${r.variable} | ${r.coef} | ${r.stdError} | ${r.tStat} | ${r.prob} |`);
    }
    const maxLen = Math.max(tbl.statsLeft.length, tbl.statsRight.length);
    if (maxLen > 0) {
      out.push('');
      out.push('| 统计量 | 数值 | 统计量 | 数值 |');
      out.push('| :--- | :---: | :--- | :---: |');
      for (let i = 0; i < maxLen; i++) {
        const l = tbl.statsLeft[i] || ['', ''];
        const r = tbl.statsRight[i] || ['', ''];
        out.push(`| ${l[0]} | ${l[1]} | ${r[0]} | ${r[1]} |`);
      }
    }
    out.push('');
  }
  return out;
}
import {
  RECITATION_PPT_REFS,
  HOMEWORK_PPT_REFS,
  TERM_PPT_REFS,
  FILL_PPT_REFS,
  CHOICE_PPT_REFS,
  CALC_PPT_REFS,
  SHORT_PPT_REFS,
  ESSAY_PPT_REFS,
  stripTrailingPptTag,
} from '../src/data/pptRefs';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, 'docs');
const OUT_FILE = path.join(OUT_DIR, '计量经济学_期末复习全书汇总.md');

function convertLineMath(line: string): string {
  const trimmed = line.trim();
  if (/^\$\$[^$]+\$\$$/.test(trimmed)) {
    return line;
  }

  const protectedParts: string[] = [];
  const token = (val: string) => {
    const idx = protectedParts.length;
    protectedParts.push(val);
    return `\u0000PROT_${idx}\u0000`;
  };

  // 1. Protect inline code `...`, inline $$...$$, and \(...\)
  let work = line.replace(/(`[^`]+`|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\))/g, (match) => {
    if (match.startsWith('`')) return token(match);
    if (match.startsWith('$$') && match.endsWith('$$')) {
      return token(`$${match.slice(2, -2).trim()}$`);
    }
    if (match.startsWith('\\(') && match.endsWith('\\)')) {
      return token(`$${match.slice(2, -2).trim()}$`);
    }
    return token(match);
  });

  // 2. Escape remaining literal $ in prose (e.g. currency amounts)
  work = work.replace(/(?<!\\)\$/g, '\\$');

  // 3. Restore protected segments
  return work.replace(/\u0000PROT_(\d+)\u0000/g, (_, idx: string) => protectedParts[Number(idx)]);
}

function cleanMarkdown(text: string): string {
  return text
    .replace(/\t==\d+==/g, '')
    .replace(/==\d+==/g, '')
    .split('\n')
    .map((line) => convertLineMath(line.replace(/[ \t]+$/, '')))
    .join('\n')
    .trim();
}

function chapterName(chapterId: number): string {
  const meta = chaptersMeta.find((c) => c.id === chapterId);
  return meta ? meta.title : `第${chapterId}章`;
}

function validateOutput(md: string): void {
  const errors: string[] = [];
  const leftoverOpen = md.match(/\\\(/g);
  if (leftoverOpen) {
    errors.push(`残留未转换行内公式定界符 "\\(" 共 ${leftoverOpen.length} 处`);
  }
  const leftoverBadge = md.match(/==\d+==/g);
  if (leftoverBadge) {
    errors.push(`残留要点徽章 "==N==" 共 ${leftoverBadge.length} 处`);
  }

  // Check odd unescaped $ per non-code-block line (skipping pure $$ display lines)
  let inFence = false;
  let inDisplayBlock = false;
  const lines = md.split('\n');
  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith('```')) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    if (trimmed === '$$') {
      inDisplayBlock = !inDisplayBlock;
      return;
    }
    if (inDisplayBlock) return;
    if (/^\$\$[^$]+\$\$$/.test(trimmed)) return;

    // Remove inline code spans and escaped \$ and $$ pairs
    const stripped = rawLine
      .replace(/`[^`]*`/g, '')
      .replace(/\\\$/g, '')
      .replace(/\$\$/g, '');
    const dollarCount = (stripped.match(/\$/g) || []).length;
    if (dollarCount % 2 !== 0) {
      errors.push(`第 ${idx + 1} 行存在奇数个未转义 "$": ${trimmed.slice(0, 80)}`);
    }
  });

  if (errors.length > 0) {
    console.error('[EXPORT VALIDATION FAILED]');
    errors.slice(0, 20).forEach((e) => console.error('  -', e));
    process.exit(1);
  }
}

function buildMarkdown(): string {
  const lines: string[] = [];
  const practiceTotal =
    terminologyQuestions.length +
    fillInQuestions.length +
    singleChoiceQuestions.length +
    multiChoiceQuestions.length +
    calculationQuestions.length +
    shortAnswerQuestions.length +
    essayQuestions.length;
  const totalItems = recitationQuestions.length + homeworkQuestions.length + practiceTotal;

  lines.push('# 《计量经济学》期末复习全书汇总');
  lines.push('');
  lines.push(`> 由课程备考控制台 \`src/data/\` 题库自动无损导出（共 **${totalItems}** 条学习条目）。`);
  lines.push('> 课程体系：西北农林科技大学白秀广教授《计量经济学》（第 1–8 章，含 EViews 10 读表与 2019–2023 历年期末真题）。');
  lines.push('> 在线练习控制台：https://coolzs77.github.io/econometrics-study-console/');
  lines.push('');
  lines.push('---');
  lines.push('');

  lines.push('## 期末考纲与六大题型结构');
  lines.push('');
  lines.push('- **考试时长**：120 分钟（2 小时）｜ **满分**：100 分 ｜ **考查范围**：第 1–8 章核心理论、证明与 EViews 输出表解读');
  lines.push('- **计算与读表题要求**：写清假设检验步骤（原假设/备择假设、统计量公式、临界值对比与结论），保留小数位并逐行验算。');
  lines.push('');
  lines.push('| 题型 | 模考题量 | 模考分值 | 专项题库规模 |');
  lines.push('| :--- | :---: | :---: | :---: |');
  lines.push(`| 一、名词解释 | 5 题 | 5 × 3 = **15 分** | ${terminologyQuestions.length} 题 |`);
  lines.push(`| 二、单项选择题 | 10 题 | 10 × 1 = **10 分** | ${singleChoiceQuestions.length} 题 |`);
  if (multiChoiceQuestions.length > 0) {
    lines.push(`| 附、多项选择题（专项强化） | — | 专项练 | ${multiChoiceQuestions.length} 题 |`);
  }
  lines.push(`| 三、填空题 | 10 题 | 10 × 1 = **10 分** | ${fillInQuestions.length} 题 |`);
  lines.push(`| 四、计算与读表分析 | 2 题 | 2 × 10 = **20 分** | ${calculationQuestions.length} 题 |`);
  lines.push(`| 五、简答题 | 4 题 | 6+6+6+7 = **25 分** | ${shortAnswerQuestions.length} 题 |`);
  lines.push(`| 六、综合证明与论述 | 1 题 | 1 × 20 = **20 分** | ${essayQuestions.length} 题 |`);
  lines.push(`| **合计** | **32 题** | **100 分** | **${practiceTotal} 题** |`);
  lines.push('');

  lines.push('## 目录');
  lines.push('');
  lines.push(`1. 第一部分：全书 8 章考纲核心速记（共 ${recitationQuestions.length} 题）`);
  for (const ch of chaptersMeta) {
    const cnt = recitationQuestions.filter((q) => q.chapterId === ch.id).length;
    lines.push(`   - ${ch.title}（${cnt} 题）`);
  }
  lines.push(`2. 第二部分：平时作业与 EViews 10 读表专题（共 ${homeworkQuestions.length} 题）`);
  lines.push(`3. 第三部分：六大期末题型专项题库（共 ${practiceTotal} 题）`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Part 1: Recitation
  lines.push(`## 第一部分：全书 8 章考纲核心速记（共 ${recitationQuestions.length} 题）`);
  lines.push('');
  for (const ch of chaptersMeta) {
    const chItems = recitationQuestions.filter((q) => q.chapterId === ch.id);
    lines.push(`### ${ch.title}（${chItems.length} 题）`);
    lines.push('');
    for (const q of chItems) {
      const coreTag = q.isCore ? '【核心必背】' : '';
      const cleanTitle = stripTrailingPptTag(q.title);
      const pptRef = RECITATION_PPT_REFS[q.id] ? `（${RECITATION_PPT_REFS[q.id]}）` : '';
      lines.push(`#### ${q.id}. ${coreTag}${cleanTitle}${pptRef}`);
      lines.push('');
      const metaParts = [`所属小节：${q.sectionTitle}`];
      if (q.keywords && q.keywords.length > 0) {
        metaParts.push(`关键词：${q.keywords.join('、')}`);
      }
      lines.push(`> ${metaParts.join(' ｜ ')}`);
      lines.push('');
      lines.push(cleanMarkdown(q.content));
      lines.push('');
    }
  }
  lines.push('---');
  lines.push('');

  // Part 2: Homework
  lines.push(`## 第二部分：平时作业与 EViews 10 读表专题（共 ${homeworkQuestions.length} 题）`);
  lines.push('');
  for (const h of homeworkQuestions) {
    const pptRef = HOMEWORK_PPT_REFS[h.id] ? `（${HOMEWORK_PPT_REFS[h.id]}）` : '';
    lines.push(`### 专题 ${h.id}｜${h.chapterTitle}${pptRef}`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(stripTrailingPptTag(h.question))}`);
    lines.push(...renderEViewsMarkdown(h.eviewsTables));
    lines.push('');
    if (h.keywords && h.keywords.length > 0) {
      lines.push(`> 关键词：${h.keywords.join('、')} ｜ 参考分值：${h.points} 分`);
      lines.push('');
    }
    lines.push(cleanMarkdown(h.answer));
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  // Part 3: 6 Exam-Aligned Banks
  lines.push(`## 第三部分：六大期末题型专项题库（共 ${practiceTotal} 题）`);
  lines.push('');

  lines.push(`### 一、名词解释（${terminologyQuestions.length} 题）`);
  lines.push('');
  for (const t of terminologyQuestions) {
    const refTag = TERM_PPT_REFS[t.id] ? ` · ${TERM_PPT_REFS[t.id]}` : '';
    lines.push(`**${t.id}. ${cleanMarkdown(t.term)}**（${chapterName(t.chapterId)}${refTag}）`);
    lines.push('');
    lines.push(`> ${cleanMarkdown(t.definition)}`);
    if (t.nature || t.functionOrFeature) {
      const extras = [
        t.nature ? `性质/核心：${cleanMarkdown(t.nature)}` : '',
        t.functionOrFeature ? `特征/作用：${cleanMarkdown(t.functionOrFeature)}` : '',
      ].filter(Boolean);
      lines.push(`> ${extras.join(' ｜ ')}`);
    }
    lines.push('');
  }
  lines.push('---');
  lines.push('');

  lines.push(`### 二、填空题（${fillInQuestions.length} 题）`);
  lines.push('');
  for (const f of fillInQuestions) {
    const refTag = FILL_PPT_REFS[f.id] ? ` · ${FILL_PPT_REFS[f.id]}` : '';
    lines.push(`**${f.id}.** （${chapterName(f.chapterId)}${refTag}）${cleanMarkdown(f.stem)}`);
    lines.push('');
    const expl = f.explanation ? ` ｜ **解析**：${cleanMarkdown(f.explanation)}` : '';
    lines.push(`> **答案**：${f.answers.map((a) => cleanMarkdown(a)).join('；')}${expl}`);
    lines.push('');
  }
  lines.push('---');
  lines.push('');

  lines.push(`### 三、单项选择题（${singleChoiceQuestions.length} 题）`);
  lines.push('');
  for (const sc of singleChoiceQuestions) {
    const refTag = CHOICE_PPT_REFS[sc.id] ? ` · ${CHOICE_PPT_REFS[sc.id]}` : '';
    lines.push(`**${sc.id}.** （${chapterName(sc.chapterId)}${refTag}）${cleanMarkdown(sc.stem)}`);
    lines.push('');
    lines.push(`- A. ${cleanMarkdown(sc.options.A)}`);
    lines.push(`- B. ${cleanMarkdown(sc.options.B)}`);
    lines.push(`- C. ${cleanMarkdown(sc.options.C)}`);
    lines.push(`- D. ${cleanMarkdown(sc.options.D)}`);
    lines.push('');
    lines.push(`> **答案**：${sc.correctKey} ｜ **解析**：${cleanMarkdown(sc.rationale)}`);
    lines.push('');
  }
  lines.push('---');
  lines.push('');

  if (multiChoiceQuestions.length > 0) {
    lines.push(`### 附、多项选择题专项（${multiChoiceQuestions.length} 题）`);
    lines.push('');
    for (const mc of multiChoiceQuestions) {
      const srcTag = mc.source ? ` · ${mc.source}` : '';
      lines.push(`**${mc.id}.** （${chapterName(mc.chapterId)}${srcTag}）${cleanMarkdown(mc.stem)}`);
      lines.push('');
      lines.push(`- A. ${cleanMarkdown(mc.options.A)}`);
      lines.push(`- B. ${cleanMarkdown(mc.options.B)}`);
      lines.push(`- C. ${cleanMarkdown(mc.options.C)}`);
      lines.push(`- D. ${cleanMarkdown(mc.options.D)}`);
      if (mc.options.E) lines.push(`- E. ${cleanMarkdown(mc.options.E)}`);
      lines.push('');
      lines.push(`> **答案**：${mc.correctKeys.join('')} ｜ **解析**：${cleanMarkdown(mc.rationale)}`);
      lines.push('');
    }
    lines.push('---');
    lines.push('');
  }

  lines.push(`### 四、计算与读表分析题（${calculationQuestions.length} 题）`);
  lines.push('');
  for (const calc of calculationQuestions) {
    const refTag = CALC_PPT_REFS[calc.id] ? ` · ${CALC_PPT_REFS[calc.id]}` : '';
    const titleStr = calc.title ? `：${calc.title}` : '';
    lines.push(`#### 计算 ${calc.id}${titleStr}（${chapterName(calc.chapterId)}${refTag} · ${calc.totalPoints} 分）`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(stripTrailingPptTag(calc.question))}`);
    lines.push(...renderEViewsMarkdown(calc.eviewsTables));
    lines.push('');
    lines.push('**分步解答**：');
    lines.push('');
    lines.push(cleanMarkdown(calc.sampleAnswer));
    lines.push('');
    if (calc.rubricPoints && calc.rubricPoints.length > 0) {
      lines.push(`**采分点细则（共 ${calc.totalPoints} 分）**：`);
      lines.push('');
      calc.rubricPoints.forEach((r, idx) => {
        lines.push(`${idx + 1}. ${cleanMarkdown(r.point)}（${r.score} 分）`);
      });
      lines.push('');
    }
  }
  lines.push('---');
  lines.push('');

  lines.push(`### 五、简答题（${shortAnswerQuestions.length} 题）`);
  lines.push('');
  for (const sa of shortAnswerQuestions) {
    const refTag = SHORT_PPT_REFS[sa.id] ? ` · ${SHORT_PPT_REFS[sa.id]}` : '';
    const titleSuffix = sa.title ? `：${sa.title}` : '';
    lines.push(`#### 简答 ${sa.id}${titleSuffix}（${chapterName(sa.chapterId)}${refTag} · ${sa.totalPoints} 分）`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(sa.question)}`);
    lines.push(...renderEViewsMarkdown(sa.eviewsTables));
    lines.push('');
    lines.push('**参考答案**：');
    lines.push('');
    lines.push(cleanMarkdown(sa.sampleAnswer));
    lines.push('');
    if (sa.rubricPoints && sa.rubricPoints.length > 0) {
      lines.push(`**采分点细则（共 ${sa.totalPoints} 分）**：`);
      lines.push('');
      sa.rubricPoints.forEach((r, idx) => {
        lines.push(`${idx + 1}. ${cleanMarkdown(r.point)}（${r.score} 分）`);
      });
      lines.push('');
    }
  }
  lines.push('---');
  lines.push('');

  lines.push(`### 六、综合证明与论述题（${essayQuestions.length} 题）`);
  lines.push('');
  for (const eq of essayQuestions) {
    const refTag = ESSAY_PPT_REFS[eq.id] ? ` · ${ESSAY_PPT_REFS[eq.id]}` : '';
    lines.push(`#### 论述 ${eq.id}：${eq.title}（${eq.chapterRange}${refTag} · ${eq.totalPoints} 分）`);
    lines.push('');
    lines.push(`**题目**：${cleanMarkdown(eq.question)}`);
    lines.push(...renderEViewsMarkdown(eq.eviewsTables));
    lines.push('');
    lines.push('**参考答题框架**：');
    lines.push('');
    lines.push(cleanMarkdown(eq.sampleAnswer));
    lines.push('');
    if (eq.rubric) {
      lines.push(`**四维评分标准（共 ${eq.totalPoints} 分）**：`);
      lines.push('');
      lines.push(`- 理论基础（${eq.rubric.theory.score} 分）：${cleanMarkdown(eq.rubric.theory.desc)}`);
      lines.push(`- 推导机制（${eq.rubric.mechanism.score} 分）：${cleanMarkdown(eq.rubric.mechanism.desc)}`);
      lines.push(`- 实证应用（${eq.rubric.practice.score} 分）：${cleanMarkdown(eq.rubric.practice.desc)}`);
      lines.push(`- 结论总结（${eq.rubric.conclusion.score} 分）：${cleanMarkdown(eq.rubric.conclusion.desc)}`);
      lines.push('');
    }
  }

  return lines.join('\n').trimEnd() + '\n';
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const md = buildMarkdown();
validateOutput(md);
fs.writeFileSync(OUT_FILE, md, 'utf-8');
console.log(
  `[EXPORT PASS] Wrote ${OUT_FILE} (${Buffer.byteLength(md, 'utf-8')} bytes, ${md.split('\n').length} lines, 0 validation errors)`
);
