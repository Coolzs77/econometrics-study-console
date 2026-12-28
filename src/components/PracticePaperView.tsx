import React, { useState, useEffect, useMemo } from 'react';
import {
  Check,
  RotateCcw,
  Eye,
  EyeOff,
  CheckSquare,
  Square,
  BookOpenText,
} from 'lucide-react';
import {
  TerminologyQuestion,
  FillInQuestion,
  SingleChoiceQuestion,
  MultiChoiceQuestion,
  MultiOptionKey,
  CalculationQuestion,
  ShortAnswerQuestion,
  EssayQuestion,
  QUESTION_SOURCE_LABELS,
  QuestionSourceCategory,
} from '../data/types';
import { MarkdownViewer, MathText } from './common/MarkdownViewer';
import { EViewsTableCard } from './common/EViewsTableCard';
import { StylusOverlay } from './common/StylusOverlay';
import { getSourceTextClasses } from './common/SourceSelect';
import type { PracticeTab } from './PracticeCanvas';

export function stripLeadingQuestionNumber(text: string): string {
  if (!text) return '';
  return text.replace(/^\s*(?:\d{1,3}[\.、．]\s*|（\d{1,3}）\s*|\(\d{1,3}\)\s*)/, '').trim();
}

export function resolveSourceText(item: {
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  source?: string;
}): string {
  if (item.sourceLabel) return item.sourceLabel;
  if (item.sourceCategory && QUESTION_SOURCE_LABELS[item.sourceCategory]) {
    return QUESTION_SOURCE_LABELS[item.sourceCategory];
  }
  if (item.source && !item.source.includes('全书速记')) return item.source;
  return '';
}

interface PracticePaperViewProps {
  activeTab: PracticeTab;
  terms: TerminologyQuestion[];
  fillIns: FillInQuestion[];
  singleChoices: SingleChoiceQuestion[];
  multiChoices: MultiChoiceQuestion[];
  calculations: CalculationQuestion[];
  shortAnswers: ShortAnswerQuestion[];
  essays: EssayQuestion[];
  examMode: boolean;
  getChapterTitle: (chapterId: number) => string;
  onSetChoiceAnswer: (id: number, opt: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => void;
  onSetMultiAnswer: (id: number, opts: string[], isCorrect: boolean) => void;
  onMarkAttempted: (tab: PracticeTab, id: number) => void;
  onOpenHandbook?: (anchor?: string) => void;
  filterKey: string;
}

export const PracticePaperView: React.FC<PracticePaperViewProps> = ({
  activeTab,
  terms,
  fillIns,
  singleChoices,
  multiChoices,
  calculations,
  shortAnswers,
  essays,
  examMode,
  getChapterTitle,
  onSetChoiceAnswer,
  onSetMultiAnswer,
  onMarkAttempted,
  onOpenHandbook,
  filterKey,
}) => {
  const [paperGraded, setPaperGraded] = useState(false);
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());
  const [draftChoices, setDraftChoices] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [draftMulti, setDraftMulti] = useState<Record<number, MultiOptionKey[]>>({});
  const [draftFills, setDraftFills] = useState<Record<number, string>>({});

  useEffect(() => {
    setPaperGraded(false);
    setRevealAll(false);
    setRevealedIds(new Set());
    setDraftChoices({});
    setDraftMulti({});
    setDraftFills({});
  }, [activeTab, filterKey]);

  const isMultiExact = (q: MultiChoiceQuestion, picked?: string[]) => {
    if (!picked || picked.length === 0) return false;
    const a = Array.from(new Set(picked.map((x) => x.toUpperCase()))).sort().join(',');
    const b = Array.from(new Set(q.correctKeys.map((x) => x.toUpperCase()))).sort().join(',');
    return a === b;
  };

  const toggleItemReveal = (id: number) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        onMarkAttempted(activeTab, id);
      }
      return next;
    });
  };

  const isItemRevealed = (id: number) => paperGraded || revealAll || revealedIds.has(id);

  const handleGradePaper = () => {
    if (activeTab === 'choice') {
      singleChoices.forEach((q) => {
        const opt = draftChoices[q.id];
        if (opt) onSetChoiceAnswer(q.id, opt, opt === q.correctKey);
      });
    } else if (activeTab === 'multi') {
      multiChoices.forEach((q) => {
        const picked = draftMulti[q.id];
        if (picked && picked.length > 0) {
          onSetMultiAnswer(q.id, picked, isMultiExact(q, picked));
        }
      });
    }
    setPaperGraded(true);
    setRevealAll(true);
  };

  const handleResetPaper = () => {
    setPaperGraded(false);
    setRevealAll(false);
    setRevealedIds(new Set());
    setDraftChoices({});
    setDraftMulti({});
    setDraftFills({});
  };

  const totalCount =
    activeTab === 'terms'
      ? terms.length
      : activeTab === 'fill'
      ? fillIns.length
      : activeTab === 'choice'
      ? singleChoices.length
      : activeTab === 'multi'
      ? multiChoices.length
      : activeTab === 'calc'
      ? calculations.length
      : activeTab === 'short'
      ? shortAnswers.length
      : essays.length;

  const gradeSummary = useMemo(() => {
    if (!paperGraded) return null;
    if (activeTab === 'choice') {
      const right = singleChoices.filter((q) => draftChoices[q.id] === q.correctKey).length;
      return { right, total: singleChoices.length, answered: Object.keys(draftChoices).length };
    }
    if (activeTab === 'multi') {
      const right = multiChoices.filter((q) => isMultiExact(q, draftMulti[q.id])).length;
      return {
        right,
        total: multiChoices.length,
        answered: Object.values(draftMulti).filter((v) => v.length > 0).length,
      };
    }
    return null;
  }, [paperGraded, activeTab, singleChoices, multiChoices, draftChoices, draftMulti]);

  const isObjectiveTab = activeTab === 'choice' || activeTab === 'multi';

  const renderMetaHeader = (
    item: {
      chapterId?: number;
      chapterTitle?: string;
      chapterRange?: string;
      sourceCategory?: QuestionSourceCategory;
      sourceLabel?: string;
      source?: string;
    },
    revealed: boolean
  ) => {
    if (examMode && !revealed) {
      return (
        <div className="pr-16 pb-2 mb-2.5 border-b border-dashed border-stone-300/60 dark:border-stone-700/60 text-[11px] text-stone-400 dark:text-stone-500">
          考场模式：交卷或展开解析后显示章节与来源
        </div>
      );
    }
    const sourceText = resolveSourceText(item);
    const chLabel =
      item.chapterRange || item.chapterTitle || (item.chapterId ? getChapterTitle(item.chapterId) : '');
    return (
      <div className="flex flex-wrap items-center gap-2 pr-16 pb-2 mb-2.5 border-b border-dashed border-stone-300/70 dark:border-stone-700/70 text-[11px] text-stone-600 dark:text-stone-400">
        {chLabel && <span>{chLabel}</span>}
        {chLabel && sourceText && (
          <span className="text-stone-300 dark:text-stone-600 select-none" aria-hidden="true">·</span>
        )}
        {sourceText && (
          <span
            className={`font-semibold ${getSourceTextClasses(
              item.sourceCategory
            )}`}
          >
            {sourceText}
          </span>
        )}
      </div>
    );
  };

  const renderMetaFooter = (
    item: { chapterId?: number },
    revealed: boolean
  ) => {
    if (examMode && !revealed) return null;
    if (!onOpenHandbook) return null;
    const anchor = activeTab === 'calc' ? 'eviews' : item.chapterId ? `ch${item.chapterId}` : 'ch1';
    return (
      <div className="flex flex-wrap items-center justify-end gap-2 pt-2.5 mt-3 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 text-[11px]">
        <button
          type="button"
          onClick={() => onOpenHandbook(anchor)}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-semibold text-teal-700 dark:text-teal-300 border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 transition-colors cursor-pointer"
        >
          <BookOpenText className="w-3 h-3" aria-hidden="true" />
          <span>直达讲义</span>
        </button>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Compact Sticky Paper Action Bar */}
      <div className="px-3 py-2 md:px-6 border-b border-stone-300/60 dark:border-stone-800 bg-[var(--paper-surface,#fbf8f1)]/92 dark:bg-[#191815]/92 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-bold text-slate-900 dark:text-white">
            整卷模式 · 共 {totalCount} 题
          </span>
          {examMode && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-800 dark:text-amber-300">
              考场防剧透已开启
            </span>
          )}
          {gradeSummary && (
            <span className="px-2.5 py-0.5 rounded-full font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">
              答对 {gradeSummary.right} / {gradeSummary.total} 题（
              {gradeSummary.total > 0
                ? Math.round((gradeSummary.right / gradeSummary.total) * 100)
                : 0}
              %）
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isObjectiveTab ? (
            !paperGraded ? (
              <button
                type="button"
                onClick={handleGradePaper}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>交卷批改</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleResetPaper}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-sky-600 hover:bg-sky-700 text-white font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>重新作答</span>
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={() => setRevealAll((prev) => !prev)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-md border border-stone-300/80 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 font-semibold transition-colors cursor-pointer"
            >
              {revealAll ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>全部收起解析</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>全部展开解析</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Vertically Stacked Full Paper */}
      <div className="flex-1 overflow-y-auto px-3 py-4 md:px-6 flex flex-col items-center">
        <div className="w-full max-w-4xl space-y-5 pb-10">
          {activeTab === 'terms' &&
            terms.map((q, idx) => {
              const revealed = isItemRevealed(q.id);
              return (
                <article key={q.id} className="book-page px-5 py-4 sm:px-7 sm:py-5">
                  <StylusOverlay scopeKey={`practice:terms:${q.id}`}>
                    {renderMetaHeader(q, revealed)}
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-[1rem] font-semibold text-slate-900 dark:text-white leading-relaxed">
                        <span className="font-mono text-sky-700 dark:text-sky-400 mr-1.5">
                          {idx + 1}.
                        </span>
                        {q.term}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleItemReveal(q.id)}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold border border-stone-300/80 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-sky-400 cursor-pointer shrink-0"
                      >
                        {revealed ? '收起' : '查看定义'}
                      </button>
                    </div>
                    {revealed && (
                      <div className="mt-3 pt-3 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 text-[0.95rem]">
                        <MarkdownViewer content={q.definition} maskKeywords={false} />
                      </div>
                    )}
                    {renderMetaFooter(q, revealed)}
                  </StylusOverlay>
                </article>
              );
            })}

          {activeTab === 'fill' &&
            fillIns.map((q, idx) => {
              const revealed = isItemRevealed(q.id);
              return (
                <article key={q.id} className="book-page px-5 py-4 sm:px-7 sm:py-5">
                  <StylusOverlay scopeKey={`practice:fill:${q.id}`}>
                    {renderMetaHeader(q, revealed)}
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-teal-700 dark:text-teal-400 shrink-0">
                        {idx + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <MarkdownViewer content={stripLeadingQuestionNumber(q.stem)} stemMode />
                      </div>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={draftFills[q.id] || ''}
                        onChange={(e) => setDraftFills((p) => ({ ...p, [q.id]: e.target.value }))}
                        placeholder="填写答案..."
                        className="w-60 px-2.5 py-1 rounded-md bg-stone-50/80 dark:bg-stone-900/50 border border-stone-300/80 dark:border-stone-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                      />
                      <button
                        type="button"
                        onClick={() => toggleItemReveal(q.id)}
                        className="px-2.5 py-1 rounded-md text-[11px] font-semibold border border-stone-300/80 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-teal-400 cursor-pointer"
                      >
                        {revealed ? '收起答案' : '查看答案'}
                      </button>
                    </div>
                    {revealed && (
                      <div className="mt-3 pt-2.5 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 text-xs sm:text-sm space-y-1.5">
                        <div className="font-bold text-emerald-700 dark:text-emerald-300">
                          参考答案：<MathText text={q.answers.join(' / ')} />
                        </div>
                        {q.explanation && (
                          <div className="text-stone-700 dark:text-stone-300 leading-relaxed">
                            解析：<MathText text={q.explanation} />
                          </div>
                        )}
                      </div>
                    )}
                    {renderMetaFooter(q, revealed)}
                  </StylusOverlay>
                </article>
              );
            })}

          {activeTab === 'choice' &&
            singleChoices.map((q, idx) => {
              const picked = draftChoices[q.id];
              const isCorrect = picked === q.correctKey;
              return (
                <article key={q.id} className="book-page px-5 py-4 sm:px-7 sm:py-5">
                  <StylusOverlay scopeKey={`practice:choice:${q.id}`}>
                    {renderMetaHeader(q, paperGraded)}
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-sky-700 dark:text-sky-400 shrink-0">
                        {idx + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <MarkdownViewer content={stripLeadingQuestionNumber(q.stem)} stemMode />
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(['A', 'B', 'C', 'D'] as const).map((key) => {
                        const isSel = picked === key;
                        const isRight = key === q.correctKey;
                        let cls =
                          'border-stone-300/80 dark:border-stone-700 text-slate-800 dark:text-slate-200 hover:bg-stone-50/70 dark:hover:bg-stone-800/40';
                        if (paperGraded) {
                          if (isRight) {
                            cls = 'bg-emerald-50/85 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (isSel) {
                            cls = 'bg-rose-50/85 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                          }
                        } else if (isSel) {
                          cls = 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-semibold';
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={paperGraded}
                            onClick={() => setDraftChoices((p) => ({ ...p, [q.id]: key }))}
                            className={`px-3 py-2 rounded-lg border text-left flex items-start gap-2 text-xs sm:text-sm transition cursor-pointer ${cls}`}
                          >
                            <span className="font-mono font-bold shrink-0">{key}.</span>
                            <span className="flex-1"><MathText text={q.options[key]} /></span>
                          </button>
                        );
                      })}
                    </div>
                    {paperGraded && (
                      <div className="mt-3 pt-2.5 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 text-xs sm:text-sm space-y-1">
                        <div className="flex items-center gap-2 font-bold">
                          <span className="text-emerald-700 dark:text-emerald-400">
                            正确答案：{q.correctKey}
                          </span>
                          {!isCorrect && (
                            <span className="text-rose-600 dark:text-rose-400">
                              （你的选择：{picked || '未作答'}）
                            </span>
                          )}
                        </div>
                        <div className="text-stone-700 dark:text-stone-300 leading-relaxed">
                          <MathText text={q.rationale} />
                        </div>
                      </div>
                    )}
                    {renderMetaFooter(q, paperGraded)}
                  </StylusOverlay>
                </article>
              );
            })}

          {activeTab === 'multi' &&
            multiChoices.map((q, idx) => {
              const picked = draftMulti[q.id] || [];
              const keys: MultiOptionKey[] = q.options.E
                ? ['A', 'B', 'C', 'D', 'E']
                : ['A', 'B', 'C', 'D'];
              const exact = isMultiExact(q, picked);
              return (
                <article key={q.id} className="book-page px-5 py-4 sm:px-7 sm:py-5">
                  <StylusOverlay scopeKey={`practice:multi:${q.id}`}>
                    {renderMetaHeader(q, paperGraded)}
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-indigo-700 dark:text-indigo-400 shrink-0">
                        {idx + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <MarkdownViewer content={stripLeadingQuestionNumber(q.stem)} stemMode />
                      </div>
                    </div>
                    <div className="mt-3 space-y-2">
                      {keys.map((key) => {
                        const isPicked = picked.includes(key);
                        const isRight = q.correctKeys.includes(key);
                        let cls =
                          'border-stone-300/80 dark:border-stone-700 text-slate-800 dark:text-slate-200 hover:bg-stone-50/70 dark:hover:bg-stone-800/40';
                        let tag: React.ReactNode = null;
                        if (paperGraded) {
                          if (isRight && isPicked) {
                            cls = 'bg-emerald-50/85 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                            tag = <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">选对</span>;
                          } else if (isRight && !isPicked) {
                            cls = 'bg-amber-50/85 dark:bg-amber-950/40 border-amber-500 text-amber-900 dark:text-amber-200';
                            tag = <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300">漏选</span>;
                          } else if (!isRight && isPicked) {
                            cls = 'bg-rose-50/85 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                            tag = <span className="text-[10px] font-bold text-rose-600 dark:text-rose-300">错选</span>;
                          }
                        } else if (isPicked) {
                          cls = 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-100';
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={paperGraded}
                            onClick={() =>
                              setDraftMulti((prev) => {
                                const cur = prev[q.id] || [];
                                const next = cur.includes(key)
                                  ? cur.filter((k) => k !== key)
                                  : ([...cur, key].sort() as MultiOptionKey[]);
                                return { ...prev, [q.id]: next };
                              })
                            }
                            className={`w-full px-3 py-2 rounded-lg border text-left flex items-start gap-2.5 text-xs sm:text-sm transition cursor-pointer ${cls}`}
                          >
                            <span className="pt-0.5 shrink-0">
                              {isPicked ? (
                                <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Square className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
                              )}
                            </span>
                            <span className="font-mono font-bold shrink-0">{key}.</span>
                            <span className="flex-1"><MathText text={q.options[key] || ''} /></span>
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                    {paperGraded && (
                      <div className="mt-3 pt-2.5 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 text-xs sm:text-sm space-y-1">
                        <div className="flex items-center gap-2 font-bold">
                          <span className="text-emerald-700 dark:text-emerald-400">
                            正确答案：{q.correctKeys.join('')}
                          </span>
                          <span className={exact ? 'text-emerald-600' : 'text-rose-600'}>
                            {exact ? '完全正确' : `（你的选择：${picked.join('') || '未作答'}）`}
                          </span>
                        </div>
                        <div className="text-stone-700 dark:text-stone-300 leading-relaxed">
                          <MathText text={q.rationale} />
                        </div>
                      </div>
                    )}
                    {renderMetaFooter(q, paperGraded)}
                  </StylusOverlay>
                </article>
              );
            })}

          {activeTab === 'calc' &&
            calculations.map((q, idx) => {
              const revealed = isItemRevealed(q.id);
              return (
                <article key={q.id} className="book-page px-5 py-4 sm:px-7 sm:py-5">
                  <StylusOverlay scopeKey={`practice:calc:${q.id}`}>
                    {renderMetaHeader(q, revealed)}
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-teal-700 dark:text-teal-400 shrink-0">
                        {idx + 1}.
                      </span>
                      <div className="flex-1 min-w-0 space-y-2">
                        <MarkdownViewer content={stripLeadingQuestionNumber(q.question)} stemMode />
                        {q.eviewsTables && q.eviewsTables.length > 0 && (
                          <div className="space-y-2">
                            {q.eviewsTables.map((tbl, tIdx) => (
                              <EViewsTableCard key={tIdx} table={tbl} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => toggleItemReveal(q.id)}
                        className="px-3 py-1 rounded-md text-xs font-semibold border border-stone-300/80 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:border-teal-400 cursor-pointer"
                      >
                        {revealed ? '收起解答' : '展开解答与采分点'}
                      </button>
                    </div>
                    {revealed && (
                      <div className="mt-3 pt-3 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 space-y-3 text-xs sm:text-sm">
                        <MarkdownViewer content={q.sampleAnswer} />
                      </div>
                    )}
                    {renderMetaFooter(q, revealed)}
                  </StylusOverlay>
                </article>
              );
            })}

          {activeTab === 'short' &&
            shortAnswers.map((q, idx) => {
              const revealed = isItemRevealed(q.id);
              return (
                <article key={q.id} className="book-page px-5 py-4 sm:px-7 sm:py-5">
                  <StylusOverlay scopeKey={`practice:short:${q.id}`}>
                    {renderMetaHeader(q, revealed)}
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-pink-700 dark:text-pink-400 shrink-0">
                        {idx + 1}.
                      </span>
                      <div className="flex-1 min-w-0 space-y-2">
                        <MarkdownViewer content={stripLeadingQuestionNumber(q.question)} stemMode />
                        {q.eviewsTables && q.eviewsTables.length > 0 && (
                          <div className="space-y-2">
                            {q.eviewsTables.map((tbl, tIdx) => (
                              <EViewsTableCard key={tIdx} table={tbl} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => toggleItemReveal(q.id)}
                        className="px-3 py-1 rounded-md text-xs font-semibold border border-stone-300/80 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:border-pink-400 cursor-pointer"
                      >
                        {revealed ? '收起答案' : '展开参考答案'}
                      </button>
                    </div>
                    {revealed && (
                      <div className="mt-3 pt-3 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 text-xs sm:text-sm">
                        <MarkdownViewer content={q.sampleAnswer || q.standardAnswer || ''} />
                      </div>
                    )}
                    {renderMetaFooter(q, revealed)}
                  </StylusOverlay>
                </article>
              );
            })}

          {activeTab === 'essay' &&
            essays.map((q, idx) => {
              const revealed = isItemRevealed(q.id);
              return (
                <article key={q.id} className="book-page px-5 py-4 sm:px-7 sm:py-5">
                  <StylusOverlay scopeKey={`practice:essay:${q.id}`}>
                    {renderMetaHeader(q, revealed)}
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-indigo-700 dark:text-indigo-400 shrink-0">
                        {idx + 1}.
                      </span>
                      <div className="flex-1 min-w-0 space-y-2">
                        <MarkdownViewer content={stripLeadingQuestionNumber(q.question)} stemMode />
                        {q.eviewsTables && q.eviewsTables.length > 0 && (
                          <div className="space-y-2">
                            {q.eviewsTables.map((tbl, tIdx) => (
                              <EViewsTableCard key={tIdx} table={tbl} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => toggleItemReveal(q.id)}
                        className="px-3 py-1 rounded-md text-xs font-semibold border border-stone-300/80 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:border-indigo-400 cursor-pointer"
                      >
                        {revealed ? '收起答案' : '展开参考框架'}
                      </button>
                    </div>
                    {revealed && (
                      <div className="mt-3 pt-3 border-t border-dashed border-stone-300/70 dark:border-stone-700/70 text-xs sm:text-sm">
                        <MarkdownViewer content={q.sampleAnswer || q.standardOutline || ''} />
                      </div>
                    )}
                    {renderMetaFooter(q, revealed)}
                  </StylusOverlay>
                </article>
              );
            })}
        </div>
      </div>
    </div>
  );
};
