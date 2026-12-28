import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  RotateCcw,
  Trash2,
  BookOpenText,
  Check,
  CheckSquare,
  Square,
  EyeOff,
} from 'lucide-react';
import {
  TerminologyQuestion,
  SingleChoiceQuestion,
  MultiChoiceQuestion,
  MultiOptionKey,
  CalculationQuestion,
  FillInQuestion,
  ShortAnswerQuestion,
  EssayQuestion,
  QuestionSourceCategory,
} from '../data/types';
import { chaptersMeta } from '../data/chapters';
import { MarkdownViewer, MathText } from './common/MarkdownViewer';
import { EViewsTableCard } from './common/EViewsTableCard';
import { StylusOverlay } from './common/StylusOverlay';
import { ClayQuestionNav } from './common/ClayQuestionNav';
import { ChapterSelect } from './common/ChapterSelect';
import { SourceSelect, SourceFilter, getSourceTextClasses } from './common/SourceSelect';
import {
  PracticePaperView,
  stripLeadingQuestionNumber,
  resolveSourceText,
} from './PracticePaperView';
import { useBookPageTurn } from '../hooks/useBookPageTurn';
import {
  TERM_PPT_REFS,
  FILL_PPT_REFS,
  CHOICE_PPT_REFS,
  CALC_PPT_REFS,
  SHORT_PPT_REFS,
  ESSAY_PPT_REFS,
} from '../data/pptRefs';

export type PracticeTab = 'terms' | 'fill' | 'choice' | 'multi' | 'calc' | 'short' | 'essay';
export type StatusFilter = 'all' | 'unmemorized' | 'memorized' | 'wrong' | 'starred';

function useFilteredTabIndex<T extends { id: number }>(
  rawList: T[],
  filteredList: T[],
  propIndex: number | undefined,
  onJumpProp: ((idx: number) => void) | undefined,
  statusFilter: StatusFilter,
  onResetStatusFilter: () => void
) {
  const [internalIdx, setInternalIdx] = useState<number>(0);
  const lastEmittedRef = useRef<number | undefined>(undefined);
  const prevPropRef = useRef<number | undefined>(propIndex);

  useEffect(() => {
    if (
      propIndex !== undefined &&
      propIndex !== prevPropRef.current &&
      propIndex !== lastEmittedRef.current
    ) {
      const target = rawList[propIndex];
      if (target && !filteredList.some((item) => item.id === target.id) && statusFilter !== 'all') {
        onResetStatusFilter();
      }
    }
    prevPropRef.current = propIndex;
  }, [propIndex, rawList, filteredList, statusFilter, onResetStatusFilter]);

  const rawUnfilteredIdx = propIndex ?? internalIdx;
  const targetItem = rawList[rawUnfilteredIdx];
  const matchedFilteredIdx = targetItem
    ? filteredList.findIndex((item) => item.id === targetItem.id)
    : -1;

  const activeIdx =
    filteredList.length === 0
      ? 0
      : Math.min(
          Math.max(0, matchedFilteredIdx !== -1 ? matchedFilteredIdx : 0),
          Math.max(0, filteredList.length - 1)
        );

  const setActiveIdx = (fnOrVal: number | ((prev: number) => number)) => {
    if (filteredList.length === 0) return;
    const nextFiltered = typeof fnOrVal === 'function' ? fnOrVal(activeIdx) : fnOrVal;
    const boundedFiltered = Math.min(
      Math.max(0, nextFiltered),
      Math.max(0, filteredList.length - 1)
    );
    const nextItem = filteredList[boundedFiltered];
    const nextUnfiltered = nextItem ? rawList.findIndex((item) => item.id === nextItem.id) : 0;
    const safeUnfiltered = nextUnfiltered !== -1 ? nextUnfiltered : 0;
    lastEmittedRef.current = safeUnfiltered;
    if (onJumpProp) onJumpProp(safeUnfiltered);
    else setInternalIdx(safeUnfiltered);
  };

  return {
    activeIdx,
    setActiveIdx,
    currentItem: filteredList[activeIdx] as T | undefined,
  };
}

interface PracticeCanvasProps {
  searchQuery?: string;
  terms: TerminologyQuestion[];
  singleChoices: SingleChoiceQuestion[];
  multiChoices?: MultiChoiceQuestion[];
  calculations: CalculationQuestion[];
  fillIns: FillInQuestion[];
  shortAnswers?: ShortAnswerQuestion[];
  essays?: EssayQuestion[];
  termMemorized: number[];
  onToggleTermMemorized: (id: number) => void;
  termStarred?: number[];
  onToggleTermStarred?: (id: number) => void;
  choiceMemorized?: number[];
  onToggleChoiceMemorized?: (id: number) => void;
  choiceStarred?: number[];
  onToggleChoiceStarred?: (id: number) => void;
  multiMemorized?: number[];
  onToggleMultiMemorized?: (id: number) => void;
  multiStarred?: number[];
  onToggleMultiStarred?: (id: number) => void;
  calcMemorized?: number[];
  onToggleCalcMemorized?: (id: number) => void;
  calcStarred?: number[];
  onToggleCalcStarred?: (id: number) => void;
  fillMemorized?: number[];
  onToggleFillMemorized?: (id: number) => void;
  fillStarred?: number[];
  onToggleFillStarred?: (id: number) => void;
  shortMemorized?: number[];
  onToggleShortMemorized?: (id: number) => void;
  shortStarred?: number[];
  onToggleShortStarred?: (id: number) => void;
  essayMemorized?: number[];
  onToggleEssayMemorized?: (id: number) => void;
  essayStarred?: number[];
  onToggleEssayStarred?: (id: number) => void;
  currentTermIndex?: number;
  onJumpToTermIndex?: (idx: number) => void;
  currentChoiceIndex?: number;
  onJumpToChoiceIndex?: (idx: number) => void;
  currentMultiIndex?: number;
  onJumpToMultiIndex?: (idx: number) => void;
  currentCalcIndex?: number;
  onJumpToCalcIndex?: (idx: number) => void;
  currentFillIndex?: number;
  onJumpToFillIndex?: (idx: number) => void;
  currentShortIndex?: number;
  onJumpToShortIndex?: (idx: number) => void;
  currentEssayIndex?: number;
  onJumpToEssayIndex?: (idx: number) => void;
  activePracticeTab?: PracticeTab;
  onPracticeTabChange?: (tab: PracticeTab) => void;
  statusFilter?: StatusFilter;
  onStatusFilterChange?: (filter: StatusFilter) => void;
  selectedChapterId?: number | null;
  onSelectChapter?: (chapterId: number | null) => void;
  choiceAnswers?: Record<number, 'A' | 'B' | 'C' | 'D'>;
  choiceWrongCounts?: Record<number, number>;
  onSetChoiceAnswer?: (id: number, option: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => void;
  onClearChoiceAnswer?: (id: number) => void;
  onClearAllChoiceAnswers?: () => void;
  multiAnswers?: Record<number, string[]>;
  multiWrongCounts?: Record<number, number>;
  onSetMultiAnswer?: (id: number, options: string[], isCorrect: boolean) => void;
  onClearMultiAnswer?: (id: number) => void;
  onClearAllMultiAnswers?: () => void;
  practiceAttempted?: {
    terms?: number[];
    fill?: number[];
    choice?: number[];
    multi?: number[];
    calc?: number[];
    short?: number[];
    essay?: number[];
  };
  onMarkAttempted?: (tab: PracticeTab, id: number) => void;
  isImmersive?: boolean;
  onToggleImmersive?: () => void;
  onOpenHandbook?: (anchor?: string) => void;
}

export const PracticeCanvas: React.FC<PracticeCanvasProps> = ({
  searchQuery = '',
  terms,
  singleChoices,
  multiChoices = [],
  calculations,
  fillIns,
  shortAnswers = [],
  essays = [],
  termMemorized,
  onToggleTermMemorized,
  termStarred = [],
  onToggleTermStarred = () => {},
  choiceMemorized = [],
  onToggleChoiceMemorized = () => {},
  choiceStarred = [],
  onToggleChoiceStarred = () => {},
  multiMemorized = [],
  onToggleMultiMemorized = () => {},
  multiStarred = [],
  onToggleMultiStarred = () => {},
  calcMemorized = [],
  onToggleCalcMemorized = () => {},
  calcStarred = [],
  onToggleCalcStarred = () => {},
  fillMemorized = [],
  onToggleFillMemorized = () => {},
  fillStarred = [],
  onToggleFillStarred = () => {},
  shortMemorized = [],
  onToggleShortMemorized = () => {},
  shortStarred = [],
  onToggleShortStarred = () => {},
  essayMemorized = [],
  onToggleEssayMemorized = () => {},
  essayStarred = [],
  onToggleEssayStarred = () => {},
  currentTermIndex = 0,
  onJumpToTermIndex,
  currentChoiceIndex,
  onJumpToChoiceIndex,
  currentMultiIndex,
  onJumpToMultiIndex,
  currentCalcIndex,
  onJumpToCalcIndex,
  currentFillIndex,
  onJumpToFillIndex,
  currentShortIndex,
  onJumpToShortIndex,
  currentEssayIndex,
  onJumpToEssayIndex,
  activePracticeTab,
  onPracticeTabChange,
  statusFilter: propStatusFilter,
  onStatusFilterChange,
  selectedChapterId: propSelectedChapterId,
  onSelectChapter,
  choiceAnswers,
  choiceWrongCounts,
  onSetChoiceAnswer,
  onClearChoiceAnswer,
  onClearAllChoiceAnswers,
  multiAnswers,
  multiWrongCounts,
  onSetMultiAnswer,
  onClearMultiAnswer,
  onClearAllMultiAnswers,
  practiceAttempted,
  onMarkAttempted,
  isImmersive = false,
  onToggleImmersive,
  onOpenHandbook,
}) => {
  const [internalTab, setInternalTab] = useState<PracticeTab>('terms');
  const activeTab = activePracticeTab || internalTab;
  const [internalChapterId, setInternalChapterId] = useState<number | null>(null);
  const selectedChapterId = propSelectedChapterId !== undefined ? propSelectedChapterId : internalChapterId;
  const handleSelectChapter = useCallback(
    (chId: number | null) => {
      if (onSelectChapter) onSelectChapter(chId);
      else setInternalChapterId(chId);
    },
    [onSelectChapter]
  );

  // Fallback local answer/attempted state when rendered without external persistence handlers
  const [internalChoiceAnswers, setInternalChoiceAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const effectiveChoiceAnswers = choiceAnswers ?? internalChoiceAnswers;
  const [internalChoiceWrongCounts, setInternalChoiceWrongCounts] = useState<Record<number, number>>({});
  const effectiveChoiceWrongCounts = choiceWrongCounts ?? internalChoiceWrongCounts;
  const [internalAttempted, setInternalAttempted] = useState<Record<PracticeTab, number[]>>({
    terms: [],
    fill: [],
    choice: [],
    multi: [],
    calc: [],
    short: [],
    essay: [],
  });
  const effectiveAttempted = useMemo(
    () => ({
      terms: practiceAttempted?.terms ?? internalAttempted.terms,
      fill: practiceAttempted?.fill ?? internalAttempted.fill,
      choice: practiceAttempted?.choice ?? internalAttempted.choice,
      multi: practiceAttempted?.multi ?? internalAttempted.multi,
      calc: practiceAttempted?.calc ?? internalAttempted.calc,
      short: practiceAttempted?.short ?? internalAttempted.short,
      essay: practiceAttempted?.essay ?? internalAttempted.essay,
    }),
    [practiceAttempted, internalAttempted]
  );

  // Fallback local multi-choice answer/wrong state when rendered standalone
  const [internalMultiAnswers, setInternalMultiAnswers] = useState<Record<number, string[]>>({});
  const effectiveMultiAnswers = multiAnswers ?? internalMultiAnswers;
  const [internalMultiWrongCounts, setInternalMultiWrongCounts] = useState<Record<number, number>>({});
  const effectiveMultiWrongCounts = multiWrongCounts ?? internalMultiWrongCounts;
  const [pendingMultiKeys, setPendingMultiKeys] = useState<MultiOptionKey[]>([]);

  const handleSetMultiAnswer = useCallback(
    (id: number, options: string[], isCorrect: boolean) => {
      const cleaned = Array.from(new Set(options.map((x) => x.toUpperCase()))).sort();
      if (onSetMultiAnswer) {
        onSetMultiAnswer(id, cleaned, isCorrect);
      } else {
        setInternalMultiAnswers((prev) => {
          const prevKey = (prev[id] || []).join(',');
          const nextKey = cleaned.join(',');
          if (!isCorrect && prevKey !== nextKey) {
            setInternalMultiWrongCounts((pc) => ({ ...pc, [id]: (pc[id] || 0) + 1 }));
          }
          return { ...prev, [id]: cleaned };
        });
        setInternalAttempted((prev) => ({
          ...prev,
          multi: prev.multi.includes(id) ? prev.multi : [...prev.multi, id],
        }));
      }
    },
    [onSetMultiAnswer]
  );

  const handleClearMultiAnswer = useCallback(
    (id: number) => {
      if (onClearMultiAnswer) {
        onClearMultiAnswer(id);
      } else {
        setInternalMultiAnswers((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
      setPendingMultiKeys([]);
    },
    [onClearMultiAnswer]
  );

  const handleClearAllMultiAnswers = useCallback(() => {
    if (typeof window !== 'undefined' && !window.confirm('确定清空全部多选题作答记录吗？（已收藏与已掌握状态将保留）')) {
      return;
    }
    if (onClearAllMultiAnswers) {
      onClearAllMultiAnswers();
    } else {
      setInternalMultiAnswers({});
    }
    setPendingMultiKeys([]);
    setShowMultiExplanation(false);
    setStatusFilter((prev) => (prev === 'wrong' ? 'all' : prev));
  }, [onClearAllMultiAnswers]);

  const handleSetChoiceAnswer = useCallback(
    (id: number, option: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => {
      if (onSetChoiceAnswer) {
        onSetChoiceAnswer(id, option, isCorrect);
      } else {
        setInternalChoiceAnswers((prev) => {
          const prevOpt = prev[id];
          if (!isCorrect && prevOpt !== option) {
            setInternalChoiceWrongCounts((prevCounts) => ({
              ...prevCounts,
              [id]: (prevCounts[id] || 0) + 1,
            }));
          }
          return { ...prev, [id]: option };
        });
        setInternalAttempted((prev) => ({
          ...prev,
          choice: prev.choice.includes(id) ? prev.choice : [...prev.choice, id],
        }));
      }
    },
    [onSetChoiceAnswer]
  );

  const handleClearChoiceAnswer = useCallback(
    (id: number) => {
      if (onClearChoiceAnswer) {
        onClearChoiceAnswer(id);
      } else {
        setInternalChoiceAnswers((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    },
    [onClearChoiceAnswer]
  );

  const handleClearAllChoiceAnswers = useCallback(() => {
    if (typeof window !== 'undefined' && !window.confirm('确定清空全部单选题作答记录吗？（已收藏与已掌握状态将保留）')) {
      return;
    }
    if (onClearAllChoiceAnswers) {
      onClearAllChoiceAnswers();
    } else {
      setInternalChoiceAnswers({});
    }
    setShowChoiceExplanation(false);
    setStatusFilter((prev) => (prev === 'wrong' ? 'all' : prev));
  }, [onClearAllChoiceAnswers]);

  const markAttempted = useCallback(
    (tab: PracticeTab, id: number) => {
      if (onMarkAttempted) {
        onMarkAttempted(tab, id);
      } else {
        setInternalAttempted((prev) =>
          prev[tab].includes(id) ? prev : { ...prev, [tab]: [...prev[tab], id] }
        );
      }
    },
    [onMarkAttempted]
  );

  const [internalStatusFilter, setInternalStatusFilter] = useState<StatusFilter>('all');
  const statusFilter = propStatusFilter ?? internalStatusFilter;
  const setStatusFilter = useCallback(
    (next: StatusFilter | ((prev: StatusFilter) => StatusFilter)) => {
      const resolved = typeof next === 'function' ? next(statusFilter) : next;
      if (onStatusFilterChange) onStatusFilterChange(resolved);
      else setInternalStatusFilter(resolved);
    },
    [statusFilter, onStatusFilterChange]
  );

  // Source filter, view mode (single / paper), and anti-spoiler exam mode
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [viewMode, setViewMode] = useState<'single' | 'paper'>(() => {
    try {
      if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') return 'single';
      return localStorage.getItem('econ_practice_view_mode') === 'paper' ? 'paper' : 'single';
    } catch {
      return 'single';
    }
  });
  const [examMode, setExamMode] = useState<boolean>(() => {
    try {
      if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') return false;
      return localStorage.getItem('econ_practice_exam_mode') === 'true';
    } catch {
      return false;
    }
  });

  const handleChangeViewMode = useCallback((next: 'single' | 'paper') => {
    setViewMode(next);
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        localStorage.setItem('econ_practice_view_mode', next);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleToggleExamMode = useCallback(() => {
    setExamMode((prev) => {
      const next = !prev;
      try {
        if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
          localStorage.setItem('econ_practice_exam_mode', String(next));
        }
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const setActiveTab = (tab: PracticeTab) => {
    if (tab !== 'choice' && tab !== 'multi' && statusFilter === 'wrong') {
      setStatusFilter('all');
    }
    if (onPracticeTabChange) onPracticeTabChange(tab);
    setInternalTab(tab);
  };

  const [copied, setCopied] = useState<boolean>(false);
  const triggerCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getChapterTitle = (chapterId: number) => {
    return chaptersMeta.find((c) => c.id === chapterId)?.title || `第 ${chapterId} 章`;
  };

  const resetStatusFilter = useCallback(() => setStatusFilter('all'), []);
  const resetAllFilters = useCallback(() => {
    setStatusFilter('all');
    setSourceFilter('all');
    handleSelectChapter(null);
  }, [handleSelectChapter]);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSource = useCallback(
    (item: { sourceCategory?: QuestionSourceCategory }) => {
      if (sourceFilter === 'all') return true;
      return item.sourceCategory === sourceFilter;
    },
    [sourceFilter]
  );

  const matchesChapter = useCallback(
    (item: { chapterId?: number; chapterRange?: string }) => {
      if (!selectedChapterId) return true;
      if (item.chapterId !== undefined) return item.chapterId === selectedChapterId;
      if (item.chapterRange) {
        const numMatch = new RegExp(`第\\s*0?${selectedChapterId}\\s*章|[^\\d]${selectedChapterId}[^\\d]`).test(item.chapterRange);
        return numMatch || item.chapterRange.includes(`第${selectedChapterId}章`);
      }
      return false;
    },
    [selectedChapterId]
  );

  const getEffectiveWrongCount = useCallback(
    (q: SingleChoiceQuestion) => {
      const stored = effectiveChoiceWrongCounts[q.id] || 0;
      const currentlyWrong = Boolean(
        effectiveChoiceAnswers[q.id] && effectiveChoiceAnswers[q.id] !== q.correctKey
      );
      return Math.max(stored, currentlyWrong ? 1 : 0);
    },
    [effectiveChoiceWrongCounts, effectiveChoiceAnswers]
  );

  const wrongChoiceIds = useMemo(() => {
    const ids: number[] = [];
    for (const q of singleChoices) {
      if (getEffectiveWrongCount(q) > 0) ids.push(q.id);
    }
    return ids;
  }, [singleChoices, getEffectiveWrongCount]);

  const answeredChoiceCount = Object.keys(effectiveChoiceAnswers).length;

  const isMultiCorrect = useCallback((q: MultiChoiceQuestion, picked?: string[]) => {
    if (!picked || picked.length === 0) return false;
    const normPicked = Array.from(new Set(picked.map((x) => x.toUpperCase()))).sort().join(',');
    const normTarget = Array.from(new Set(q.correctKeys.map((x) => x.toUpperCase()))).sort().join(',');
    return normPicked === normTarget;
  }, []);

  const getEffectiveMultiWrongCount = useCallback(
    (q: MultiChoiceQuestion) => {
      const stored = effectiveMultiWrongCounts[q.id] || 0;
      const picked = effectiveMultiAnswers[q.id];
      const currentlyWrong = Boolean(picked && picked.length > 0 && !isMultiCorrect(q, picked));
      return Math.max(stored, currentlyWrong ? 1 : 0);
    },
    [effectiveMultiWrongCounts, effectiveMultiAnswers, isMultiCorrect]
  );

  const wrongMultiIds = useMemo(() => {
    const ids: number[] = [];
    for (const q of multiChoices) {
      if (getEffectiveMultiWrongCount(q) > 0) ids.push(q.id);
    }
    return ids;
  }, [multiChoices, getEffectiveMultiWrongCount]);

  const answeredMultiCount = Object.keys(effectiveMultiAnswers).length;

  const matchesStatus = useCallback(
    (id: number, memorized: number[], starred: number[], wrongIds: number[] = []) => {
      if (statusFilter === 'unmemorized') return !memorized.includes(id);
      if (statusFilter === 'memorized') return memorized.includes(id);
      if (statusFilter === 'wrong') return wrongIds.includes(id);
      if (statusFilter === 'starred') return starred.includes(id);
      return true;
    },
    [statusFilter]
  );

  // Chapter + source + search matched lists (before statusFilter, used for accurate pill counts)
  const searchTerms = useMemo(() => {
    const base = terms.filter((q) => matchesChapter(q) && matchesSource(q));
    if (!normalizedQuery) return base;
    return base.filter((t) =>
      [t.term, t.definition, t.chapterTitle, t.source, t.sourceLabel]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(normalizedQuery))
    );
  }, [terms, normalizedQuery, matchesChapter, matchesSource]);

  const searchFillIns = useMemo(() => {
    const base = fillIns.filter((q) => matchesChapter(q) && matchesSource(q));
    if (!normalizedQuery) return base;
    return base.filter((q) =>
      [q.stem, q.answers.join(' '), q.explanation, q.sourceLabel]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(normalizedQuery))
    );
  }, [fillIns, normalizedQuery, matchesChapter, matchesSource]);

  const searchChoices = useMemo(() => {
    const base = singleChoices.filter((q) => matchesChapter(q) && matchesSource(q));
    if (!normalizedQuery) return base;
    return base.filter((q) =>
      [q.stem, q.options.A, q.options.B, q.options.C, q.options.D, q.rationale, q.sourceLabel]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(normalizedQuery))
    );
  }, [singleChoices, normalizedQuery, matchesChapter, matchesSource]);

  const searchMultiChoices = useMemo(() => {
    const base = multiChoices.filter((q) => matchesChapter(q) && matchesSource(q));
    if (!normalizedQuery) return base;
    return base.filter((q) =>
      [q.stem, q.options.A, q.options.B, q.options.C, q.options.D, q.options.E, q.rationale, q.source, q.sourceLabel]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(normalizedQuery))
    );
  }, [multiChoices, normalizedQuery, matchesChapter, matchesSource]);

  const searchCalculations = useMemo(() => {
    const base = calculations.filter((q) => matchesChapter(q) && matchesSource(q));
    if (!normalizedQuery) return base;
    return base.filter((q) =>
      [q.title, q.question, q.sampleAnswer, q.sourceLabel]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(normalizedQuery))
    );
  }, [calculations, normalizedQuery, matchesChapter, matchesSource]);

  const searchShortAnswers = useMemo(() => {
    const base = shortAnswers.filter((q) => matchesChapter(q) && matchesSource(q));
    if (!normalizedQuery) return base;
    return base.filter((q) =>
      [q.title, q.question, q.sampleAnswer, q.standardAnswer, q.sourceLabel]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(normalizedQuery))
    );
  }, [shortAnswers, normalizedQuery, matchesChapter, matchesSource]);

  const searchEssays = useMemo(() => {
    const base = essays.filter((q) => matchesChapter(q) && matchesSource(q));
    if (!normalizedQuery) return base;
    return base.filter((q) =>
      [q.title, q.question, q.sampleAnswer, q.standardOutline, q.sourceLabel]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(normalizedQuery))
    );
  }, [essays, normalizedQuery, matchesChapter, matchesSource]);

  // Filtered lists (searchQuery + statusFilter)
  const filteredTerms = useMemo(
    () => searchTerms.filter((q) => matchesStatus(q.id, termMemorized, termStarred)),
    [searchTerms, matchesStatus, termMemorized, termStarred]
  );
  const filteredFillIns = useMemo(
    () => searchFillIns.filter((q) => matchesStatus(q.id, fillMemorized, fillStarred)),
    [searchFillIns, matchesStatus, fillMemorized, fillStarred]
  );
  const filteredChoices = useMemo(
    () => searchChoices.filter((q) => matchesStatus(q.id, choiceMemorized, choiceStarred, wrongChoiceIds)),
    [searchChoices, matchesStatus, choiceMemorized, choiceStarred, wrongChoiceIds]
  );
  const filteredMultiChoices = useMemo(
    () => searchMultiChoices.filter((q) => matchesStatus(q.id, multiMemorized, multiStarred, wrongMultiIds)),
    [searchMultiChoices, matchesStatus, multiMemorized, multiStarred, wrongMultiIds]
  );
  const filteredCalculations = useMemo(
    () => searchCalculations.filter((q) => matchesStatus(q.id, calcMemorized, calcStarred)),
    [searchCalculations, matchesStatus, calcMemorized, calcStarred]
  );
  const filteredShortAnswers = useMemo(
    () => searchShortAnswers.filter((q) => matchesStatus(q.id, shortMemorized, shortStarred)),
    [searchShortAnswers, matchesStatus, shortMemorized, shortStarred]
  );
  const filteredEssays = useMemo(
    () => searchEssays.filter((q) => matchesStatus(q.id, essayMemorized, essayStarred)),
    [searchEssays, matchesStatus, essayMemorized, essayStarred]
  );

  // Term Flashcards State
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isMasking] = useState<boolean>(false);
  const {
    activeIdx: activeTermIdx,
    setActiveIdx: setTermIdx,
    currentItem: currentTerm,
  } = useFilteredTabIndex(
    terms,
    filteredTerms,
    currentTermIndex,
    onJumpToTermIndex,
    statusFilter,
    resetStatusFilter
  );

  const handleSetTermIdx = (idx: number) => {
    setTermIdx(idx);
    setIsFlipped(false);
  };

  // Choice drill state (persisted via effectiveChoiceAnswers)
  const {
    activeIdx: choiceIdx,
    setActiveIdx: setChoiceIdx,
    currentItem: currentChoice,
  } = useFilteredTabIndex(
    singleChoices,
    filteredChoices,
    currentChoiceIndex,
    onJumpToChoiceIndex,
    statusFilter,
    resetStatusFilter
  );
  const selectedOption: 'A' | 'B' | 'C' | 'D' | null = currentChoice
    ? effectiveChoiceAnswers[currentChoice.id] ?? null
    : null;
  const [showChoiceExplanation, setShowChoiceExplanation] = useState<boolean>(() =>
    Boolean(currentChoice && effectiveChoiceAnswers[currentChoice.id])
  );

  useEffect(() => {
    setShowChoiceExplanation(Boolean(currentChoice && effectiveChoiceAnswers[currentChoice.id]));
  }, [currentChoice?.id]);

  // Multi-choice drill state
  const {
    activeIdx: multiIdx,
    setActiveIdx: setMultiIdx,
    currentItem: currentMulti,
  } = useFilteredTabIndex(
    multiChoices,
    filteredMultiChoices,
    currentMultiIndex,
    onJumpToMultiIndex,
    statusFilter,
    resetStatusFilter
  );
  const submittedMultiKeys: string[] | null = currentMulti && effectiveMultiAnswers[currentMulti.id]?.length
    ? effectiveMultiAnswers[currentMulti.id]
    : null;
  const [showMultiExplanation, setShowMultiExplanation] = useState<boolean>(() =>
    Boolean(currentMulti && effectiveMultiAnswers[currentMulti.id]?.length)
  );

  useEffect(() => {
    const saved = currentMulti ? effectiveMultiAnswers[currentMulti.id] : undefined;
    setPendingMultiKeys(saved ? (saved as MultiOptionKey[]) : []);
    setShowMultiExplanation(Boolean(saved && saved.length > 0));
  }, [currentMulti?.id]);

  // Calculation drill state
  const {
    activeIdx: calcIdx,
    setActiveIdx: setCalcIdx,
    currentItem: currentCalc,
  } = useFilteredTabIndex(
    calculations,
    filteredCalculations,
    currentCalcIndex,
    onJumpToCalcIndex,
    statusFilter,
    resetStatusFilter
  );
  const [showCalcAnswer, setShowCalcAnswer] = useState<boolean>(false);

  useEffect(() => {
    setShowCalcAnswer(false);
  }, [calcIdx, currentCalc?.id]);

  // Fill drill state
  const {
    activeIdx: fillIdx,
    setActiveIdx: setFillIdx,
    currentItem: currentFill,
  } = useFilteredTabIndex(
    fillIns,
    filteredFillIns,
    currentFillIndex,
    onJumpToFillIndex,
    statusFilter,
    resetStatusFilter
  );
  const [showFillAnswer, setShowFillAnswer] = useState<boolean>(false);

  useEffect(() => {
    setShowFillAnswer(false);
  }, [fillIdx, currentFill?.id]);

  // Short Answer drill state
  const {
    activeIdx: shortIdx,
    setActiveIdx: setShortIdx,
    currentItem: currentShort,
  } = useFilteredTabIndex(
    shortAnswers,
    filteredShortAnswers,
    currentShortIndex,
    onJumpToShortIndex,
    statusFilter,
    resetStatusFilter
  );
  const [showShortAnswer, setShowShortAnswer] = useState<boolean>(false);

  useEffect(() => {
    setShowShortAnswer(false);
  }, [shortIdx, currentShort?.id]);

  // Essay drill state
  const {
    activeIdx: essayIdx,
    setActiveIdx: setEssayIdx,
    currentItem: currentEssay,
  } = useFilteredTabIndex(
    essays,
    filteredEssays,
    currentEssayIndex,
    onJumpToEssayIndex,
    statusFilter,
    resetStatusFilter
  );
  const [showEssayAnswer, setShowEssayAnswer] = useState<boolean>(false);

  useEffect(() => {
    setShowEssayAnswer(false);
  }, [essayIdx, currentEssay?.id]);

  // Reset copied badge on item or tab change
  useEffect(() => {
    setCopied(false);
  }, [activeTab, activeTermIdx, choiceIdx, multiIdx, calcIdx, fillIdx, shortIdx, essayIdx]);

  // Keyboard navigation across all 6 tabs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) return;

      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey && onToggleImmersive) {
        e.preventDefault();
        onToggleImmersive();
        return;
      }

      if (activeTab === 'terms') {
        if (e.code === 'Space') {
          e.preventDefault();
          setIsFlipped((prev) => {
            if (!prev && currentTerm) markAttempted('terms', currentTerm.id);
            return !prev;
          });
        } else if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') {
          e.preventDefault();
          handleSetTermIdx(Math.max(0, activeTermIdx - 1));
        } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') {
          e.preventDefault();
          handleSetTermIdx(Math.min(Math.max(0, filteredTerms.length - 1), activeTermIdx + 1));
        } else if (e.key === 'm' || e.key === 'M') {
          if (currentTerm) {
            e.preventDefault();
            onToggleTermMemorized(currentTerm.id);
          }
        } else if (e.key === 's' || e.key === 'S') {
          if (currentTerm) {
            e.preventDefault();
            onToggleTermStarred(currentTerm.id);
          }
        }
      } else if (activeTab === 'choice') {
        if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') {
          e.preventDefault();
          setChoiceIdx((p) => Math.max(0, p - 1));
        } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') {
          e.preventDefault();
          setChoiceIdx((p) => Math.min(Math.max(0, filteredChoices.length - 1), p + 1));
        } else if (e.code === 'Space') {
          e.preventDefault();
          setShowChoiceExplanation((p) => !p);
        } else if (e.key === 'm' || e.key === 'M') {
          if (currentChoice) {
            e.preventDefault();
            onToggleChoiceMemorized(currentChoice.id);
          }
        } else if (e.key === 's' || e.key === 'S') {
          if (currentChoice) {
            e.preventDefault();
            onToggleChoiceStarred(currentChoice.id);
          }
        }
      } else if (activeTab === 'multi') {
        if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') {
          e.preventDefault();
          setMultiIdx((p) => Math.max(0, p - 1));
        } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') {
          e.preventDefault();
          setMultiIdx((p) => Math.min(Math.max(0, filteredMultiChoices.length - 1), p + 1));
        } else if (e.code === 'Space') {
          e.preventDefault();
          setShowMultiExplanation((p) => !p);
        } else if (e.key === 'm' || e.key === 'M') {
          if (currentMulti) {
            e.preventDefault();
            onToggleMultiMemorized(currentMulti.id);
          }
        } else if (e.key === 's' || e.key === 'S') {
          if (currentMulti) {
            e.preventDefault();
            onToggleMultiStarred(currentMulti.id);
          }
        }
      } else if (activeTab === 'calc') {
        if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') {
          e.preventDefault();
          setCalcIdx((p) => Math.max(0, p - 1));
        } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') {
          e.preventDefault();
          setCalcIdx((p) => Math.min(Math.max(0, filteredCalculations.length - 1), p + 1));
        } else if (e.code === 'Space') {
          e.preventDefault();
          setShowCalcAnswer((p) => {
            if (!p && currentCalc) markAttempted('calc', currentCalc.id);
            return !p;
          });
        } else if (e.key === 'm' || e.key === 'M') {
          if (currentCalc) {
            e.preventDefault();
            onToggleCalcMemorized(currentCalc.id);
          }
        } else if (e.key === 's' || e.key === 'S') {
          if (currentCalc) {
            e.preventDefault();
            onToggleCalcStarred(currentCalc.id);
          }
        }
      } else if (activeTab === 'fill') {
        if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') {
          e.preventDefault();
          setFillIdx((p) => Math.max(0, p - 1));
        } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') {
          e.preventDefault();
          setFillIdx((p) => Math.min(Math.max(0, filteredFillIns.length - 1), p + 1));
        } else if (e.code === 'Space') {
          e.preventDefault();
          setShowFillAnswer((p) => {
            if (!p && currentFill) markAttempted('fill', currentFill.id);
            return !p;
          });
        } else if (e.key === 'm' || e.key === 'M') {
          if (currentFill) {
            e.preventDefault();
            onToggleFillMemorized(currentFill.id);
          }
        } else if (e.key === 's' || e.key === 'S') {
          if (currentFill) {
            e.preventDefault();
            onToggleFillStarred(currentFill.id);
          }
        }
      } else if (activeTab === 'short') {
        if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') {
          e.preventDefault();
          setShortIdx((p) => Math.max(0, p - 1));
        } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') {
          e.preventDefault();
          setShortIdx((p) => Math.min(Math.max(0, filteredShortAnswers.length - 1), p + 1));
        } else if (e.code === 'Space') {
          e.preventDefault();
          setShowShortAnswer((p) => {
            if (!p && currentShort) markAttempted('short', currentShort.id);
            return !p;
          });
        } else if (e.key === 'm' || e.key === 'M') {
          if (currentShort) {
            e.preventDefault();
            onToggleShortMemorized(currentShort.id);
          }
        } else if (e.key === 's' || e.key === 'S') {
          if (currentShort) {
            e.preventDefault();
            onToggleShortStarred(currentShort.id);
          }
        }
      } else if (activeTab === 'essay') {
        if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') {
          e.preventDefault();
          setEssayIdx((p) => Math.max(0, p - 1));
        } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') {
          e.preventDefault();
          setEssayIdx((p) => Math.min(Math.max(0, filteredEssays.length - 1), p + 1));
        } else if (e.code === 'Space') {
          e.preventDefault();
          setShowEssayAnswer((p) => {
            if (!p && currentEssay) markAttempted('essay', currentEssay.id);
            return !p;
          });
        } else if (e.key === 'm' || e.key === 'M') {
          if (currentEssay) {
            e.preventDefault();
            onToggleEssayMemorized(currentEssay.id);
          }
        } else if (e.key === 's' || e.key === 'S') {
          if (currentEssay) {
            e.preventDefault();
            onToggleEssayStarred(currentEssay.id);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeTab,
    filteredTerms.length,
    currentTerm,
    activeTermIdx,
    filteredChoices.length,
    currentChoice,
    filteredMultiChoices.length,
    currentMulti,
    filteredCalculations.length,
    currentCalc,
    filteredFillIns.length,
    currentFill,
    filteredShortAnswers.length,
    currentShort,
    filteredEssays.length,
    currentEssay,
    onToggleTermMemorized,
    onToggleTermStarred,
    onToggleChoiceMemorized,
    onToggleChoiceStarred,
    onToggleMultiMemorized,
    onToggleMultiStarred,
    onToggleCalcMemorized,
    onToggleCalcStarred,
    onToggleFillMemorized,
    onToggleFillStarred,
    onToggleShortMemorized,
    onToggleShortStarred,
    onToggleEssayMemorized,
    onToggleEssayStarred,
    onToggleImmersive,
    markAttempted,
  ]);

  // Active tab summary stats & filter pill counts
  const activeTabMeta = useMemo(() => {
    switch (activeTab) {
      case 'terms':
        return {
          items: searchTerms,
          filtered: filteredTerms,
          memorized: termMemorized,
          starred: termStarred,
          total: terms.length,
        };
      case 'fill':
        return {
          items: searchFillIns,
          filtered: filteredFillIns,
          memorized: fillMemorized,
          starred: fillStarred,
          total: fillIns.length,
        };
      case 'choice':
        return {
          items: searchChoices,
          filtered: filteredChoices,
          memorized: choiceMemorized,
          starred: choiceStarred,
          total: singleChoices.length,
        };
      case 'multi':
        return {
          items: searchMultiChoices,
          filtered: filteredMultiChoices,
          memorized: multiMemorized,
          starred: multiStarred,
          total: multiChoices.length,
        };
      case 'calc':
        return {
          items: searchCalculations,
          filtered: filteredCalculations,
          memorized: calcMemorized,
          starred: calcStarred,
          total: calculations.length,
        };
      case 'short':
        return {
          items: searchShortAnswers,
          filtered: filteredShortAnswers,
          memorized: shortMemorized,
          starred: shortStarred,
          total: shortAnswers.length,
        };
      case 'essay':
      default:
        return {
          items: searchEssays,
          filtered: filteredEssays,
          memorized: essayMemorized,
          starred: essayStarred,
          total: essays.length,
        };
    }
  }, [
    activeTab,
    searchTerms,
    filteredTerms,
    termMemorized,
    termStarred,
    terms.length,
    searchFillIns,
    filteredFillIns,
    fillMemorized,
    fillStarred,
    fillIns.length,
    searchChoices,
    filteredChoices,
    choiceMemorized,
    choiceStarred,
    singleChoices.length,
    searchMultiChoices,
    filteredMultiChoices,
    multiMemorized,
    multiStarred,
    multiChoices.length,
    searchCalculations,
    filteredCalculations,
    calcMemorized,
    calcStarred,
    calculations.length,
    searchShortAnswers,
    filteredShortAnswers,
    shortMemorized,
    shortStarred,
    shortAnswers.length,
    searchEssays,
    filteredEssays,
    essayMemorized,
    essayStarred,
    essays.length,
  ]);

  const activeStats = {
    mastered: activeTabMeta.memorized.length,
    starred: activeTabMeta.starred.length,
    total: activeTabMeta.total,
  };

  const pillCounts = useMemo(() => {
    const { items, memorized, starred } = activeTabMeta;
    let memorizedCount = 0;
    let unmemorizedCount = 0;
    let starredCount = 0;
    let wrongCount = 0;
    for (const item of items) {
      if (memorized.includes(item.id)) memorizedCount++;
      else unmemorizedCount++;
      if (starred.includes(item.id)) starredCount++;
      if (activeTab === 'choice' && wrongChoiceIds.includes(item.id)) wrongCount++;
      if (activeTab === 'multi' && wrongMultiIds.includes(item.id)) wrongCount++;
    }
    return {
      all: items.length,
      unmemorized: unmemorizedCount,
      memorized: memorizedCount,
      wrong: wrongCount,
      starred: starredCount,
    };
  }, [activeTabMeta, activeTab, wrongChoiceIds, wrongMultiIds]);

  const tabItems: { id: PracticeTab; label: string; count: number }[] = [
    { id: 'terms', label: '名词解释', count: filteredTerms.length },
    { id: 'fill', label: '填空题', count: filteredFillIns.length },
    { id: 'choice', label: '单选题', count: filteredChoices.length },
    { id: 'multi', label: '多选题', count: filteredMultiChoices.length },
    { id: 'calc', label: '计算/读表', count: filteredCalculations.length },
    { id: 'short', label: '简答题', count: filteredShortAnswers.length },
    { id: 'essay', label: '证明/论述', count: filteredEssays.length },
  ];

  const filterPills: { id: StatusFilter; label: string; count: number }[] = [
    { id: 'all', label: '全部', count: pillCounts.all },
    { id: 'unmemorized', label: '未会', count: pillCounts.unmemorized },
    { id: 'memorized', label: '已会', count: pillCounts.memorized },
    ...(activeTab === 'choice' || activeTab === 'multi'
      ? [{ id: 'wrong' as StatusFilter, label: '错题', count: pillCounts.wrong }]
      : []),
    { id: 'starred', label: '收藏', count: pillCounts.starred },
  ];

  const activeBookKey =
    activeTab === 'terms'
      ? `terms-${currentTerm?.id ?? 0}`
      : activeTab === 'choice'
      ? `choice-${currentChoice?.id ?? 0}`
      : activeTab === 'multi'
      ? `multi-${currentMulti?.id ?? 0}`
      : activeTab === 'calc'
      ? `calc-${currentCalc?.id ?? 0}`
      : activeTab === 'fill'
      ? `fill-${currentFill?.id ?? 0}`
      : activeTab === 'short'
      ? `short-${currentShort?.id ?? 0}`
      : `essay-${currentEssay?.id ?? 0}`;

  const activeBookIdx =
    activeTab === 'terms'
      ? activeTermIdx
      : activeTab === 'choice'
      ? choiceIdx
      : activeTab === 'multi'
      ? multiIdx
      : activeTab === 'calc'
      ? calcIdx
      : activeTab === 'fill'
      ? fillIdx
      : activeTab === 'short'
      ? shortIdx
      : essayIdx;

  const bookTurnClass = useBookPageTurn(activeBookKey, activeBookIdx);

  const renderHandbookBtn = (anchor: string, title: string) =>
    onOpenHandbook ? (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenHandbook(anchor);
        }}
        title={title}
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold text-teal-700 dark:text-teal-300 border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 transition-colors cursor-pointer shrink-0"
      >
        <BookOpenText className="w-3 h-3" aria-hidden="true" />
        <span>直达讲义</span>
      </button>
    ) : null;

  const formatEssayCategory = (cat: string) => {
    if (cat === 'theory-proof') return '理论证明专题';
    if (cat === 'violation-remedy') return '违背假定专题';
    if (cat === 'model-specification') return '建模实操专题';
    if (cat === 'monetary-policy') return '核心专题';
    if (cat === 'financial-regulation') return '综合专题';
    return cat || '综合论述专题';
  };

  const renderQuestionMetaTop = (
    chapterId: number,
    chapterTitleOverride?: string,
    meta?: {
      revealed?: boolean;
      sourceCategory?: QuestionSourceCategory;
      sourceLabel?: string;
      source?: string;
    }
  ) => {
    const hideMeta = examMode && !meta?.revealed;
    const sourceText = meta ? resolveSourceText(meta) : '';
    return (
      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-stone-400 pr-16 pb-2 border-b border-dashed border-stone-300/60 dark:border-stone-700/60">
        {hideMeta ? (
          <span className="text-[11px] text-stone-400 dark:text-stone-500">
            考场模式：交卷或展开解析后显示章节与来源
          </span>
        ) : (
          <>
            <span>{chapterTitleOverride || getChapterTitle(chapterId)}</span>
            {sourceText && (
              <>
                <span className="text-stone-300 dark:text-stone-600 select-none" aria-hidden="true">·</span>
                <span
                  className={`text-[11px] font-semibold ${getSourceTextClasses(
                    meta?.sourceCategory
                  )}`}
                >
                  {sourceText}
                </span>
              </>
            )}
          </>
        )}
      </div>
    );
  };

  const renderCardFooterActions = (
    _isMemorized: boolean,
    _onToggleMemorized: () => void,
    _isStarred: boolean,
    _onToggleStar: () => void,
    chapterId: number,
    _chapterTitleOverride?: string,
    handbookAnchorOverride?: string,
    handbookTitleOverride?: string,
    meta?: {
      revealed?: boolean;
      sourceCategory?: QuestionSourceCategory;
      sourceLabel?: string;
      source?: string;
    }
  ) => {
    const hideMeta = examMode && !meta?.revealed;
    if (hideMeta) return null;
    return (
      <div className="flex flex-wrap items-center justify-end gap-2 pt-3 mt-2 border-t border-dashed border-stone-300/70 dark:border-stone-700/70">
        {renderHandbookBtn(
          handbookAnchorOverride || `ch${chapterId}`,
          handbookTitleOverride || `直达讲义第 ${chapterId} 章`
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-transparent overflow-hidden select-text">
      {/* Top Mode Sub-Tabs & Compact Filter Bar (hidden in immersive mode) */}
      {!isImmersive && (
        <div className="bg-transparent border-b border-stone-300/60 dark:border-stone-800 px-3 py-1.5 flex flex-col gap-1.5 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="专项练习题型"
              className="flex items-center gap-3 sm:gap-4 flex-wrap"
            >
              {tabItems.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-1 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-sky-600 dark:border-sky-400 text-sky-700 dark:text-sky-400'
                      : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 text-[11px] text-stone-600 dark:text-stone-400 font-medium">
              <span>
                已掌握: <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{activeStats.mastered}</span> / <span className="tabular-nums">{activeStats.total}</span>
              </span>
              <span>
                已收藏: <span className="font-bold text-amber-600 dark:text-amber-400 tabular-nums">{activeStats.starred}</span>
              </span>
            </div>
          </div>

          {/* Compact Single-Row Status Filter & Controls Bar */}
          <div className="flex items-center justify-between gap-1.5 flex-wrap xl:flex-nowrap">
            <div className="flex items-center gap-1 shrink-0 whitespace-nowrap">
              {filterPills.map((pill) => {
                const isActive = statusFilter === pill.id;
                const isWrongPill = pill.id === 'wrong';
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setStatusFilter(pill.id)}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border cursor-pointer clay-interactive clay-squash whitespace-nowrap ${
                      isActive
                        ? isWrongPill
                          ? 'bg-rose-600 text-white border-transparent'
                          : 'bg-sky-600 text-white border-transparent'
                        : isWrongPill
                        ? 'bg-[var(--paper-surface,#fbf8f1)]/95 dark:bg-[#1c1917]/95 text-rose-600 dark:text-rose-400 border-stone-300/50 dark:border-stone-700/60'
                        : 'bg-[var(--paper-surface,#fbf8f1)]/95 dark:bg-[#1c1917]/95 text-stone-600 dark:text-stone-300 border-stone-300/50 dark:border-stone-700/60'
                    }`}
                  >
                    <span>{pill.label}</span>
                    <span
                      className={`tabular-nums text-[10px] ${
                        isActive ? 'text-white/85' : isWrongPill ? 'text-rose-500/80' : 'text-stone-400 dark:text-stone-500'
                      }`}
                    >
                      {pill.count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 ml-auto shrink-0 whitespace-nowrap">
              {normalizedQuery && (
                <span className="hidden 2xl:inline text-[11px] text-stone-500 dark:text-stone-400">
                  搜索: “{searchQuery.trim()}”
                </span>
              )}
              {activeTab === 'choice' && answeredChoiceCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllChoiceAnswers}
                  aria-label="清空单选题作答记录"
                  title={`清空单选题作答记录（已作答 ${answeredChoiceCount} 题）`}
                  className="h-6 w-6 rounded-full border border-stone-300/50 dark:border-stone-700/60 bg-[var(--paper-surface,#fbf8f1)]/95 dark:bg-[#1c1917]/95 text-stone-500 dark:text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center clay-interactive clay-squash cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
              {activeTab === 'multi' && answeredMultiCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllMultiAnswers}
                  aria-label="清空多选题作答记录"
                  title={`清空多选题作答记录（已作答 ${answeredMultiCount} 题）`}
                  className="h-6 w-6 rounded-full border border-stone-300/50 dark:border-stone-700/60 bg-[var(--paper-surface,#fbf8f1)]/95 dark:bg-[#1c1917]/95 text-stone-500 dark:text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center clay-interactive clay-squash cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
              {/* View mode: 单题 / 整卷 */}
              <div
                role="group"
                aria-label="练习视图模式"
                className="inline-flex items-center rounded-full border border-stone-300/50 dark:border-stone-700/60 p-0.5 bg-[var(--paper-surface,#fbf8f1)]/95 dark:bg-[#1c1917]/95 clay-button-shadow text-[11px] font-semibold"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'single'}
                  onClick={() => handleChangeViewMode('single')}
                  className={`inline-flex items-center px-2 py-0.5 rounded-full transition cursor-pointer clay-squash whitespace-nowrap ${
                    viewMode === 'single'
                      ? 'bg-sky-600 text-white clay-badge-shadow'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                >
                  单题
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'paper'}
                  onClick={() => handleChangeViewMode('paper')}
                  className={`inline-flex items-center px-2 py-0.5 rounded-full transition cursor-pointer clay-squash whitespace-nowrap ${
                    viewMode === 'paper'
                      ? 'bg-sky-600 text-white clay-badge-shadow'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                >
                  整卷
                </button>
              </div>
              {/* Exam mode (anti-spoiler) */}
              <button
                type="button"
                aria-pressed={examMode}
                aria-label="考场模式"
                onClick={handleToggleExamMode}
                title="考场模式：交卷或展开解析前隐藏题目来源与章节"
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border cursor-pointer clay-interactive clay-squash whitespace-nowrap ${
                  examMode
                    ? 'bg-amber-600 text-white border-transparent'
                    : 'bg-[var(--paper-surface,#fbf8f1)]/95 dark:bg-[#1c1917]/95 text-stone-600 dark:text-stone-300 border-stone-300/50 dark:border-stone-700/60'
                }`}
              >
                <EyeOff className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>考场</span>
              </button>
              <SourceSelect
                selectedSource={sourceFilter}
                onSelectSource={setSourceFilter}
              />
              <ChapterSelect
                chapters={chaptersMeta}
                selectedChapterId={selectedChapterId}
                onSelectChapter={handleSelectChapter}
                compact
              />
            </div>
          </div>
        </div>
      )}

      {/* Empty State when filtered list is empty */}
      {activeTabMeta.filtered.length === 0 && (
        <div className="flex-1 overflow-y-auto p-4 md:p-8 flex items-center justify-center">
          <div className="book-stage w-full max-w-md">
            <div className="book-page p-8 text-center space-y-4">
              <div className="text-base font-bold text-slate-900 dark:text-white">
                当前筛选条件下暂无题目
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {normalizedQuery
                  ? '没有匹配当前搜索关键词与状态筛选的题目，请调整搜索词或重置筛选条件。'
                  : '当前状态分类下暂时没有题目，点击下方按钮可恢复显示全部题目。'}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重置筛选</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Paper Mode */}
      {viewMode === 'paper' && activeTabMeta.filtered.length > 0 && (
        <PracticePaperView
          activeTab={activeTab}
          terms={filteredTerms}
          fillIns={filteredFillIns}
          singleChoices={filteredChoices}
          multiChoices={filteredMultiChoices}
          calculations={filteredCalculations}
          shortAnswers={filteredShortAnswers}
          essays={filteredEssays}
          examMode={examMode}
          getChapterTitle={getChapterTitle}
          onSetChoiceAnswer={handleSetChoiceAnswer}
          onSetMultiAnswer={handleSetMultiAnswer}
          onMarkAttempted={markAttempted}
          onOpenHandbook={onOpenHandbook}
          filterKey={`${selectedChapterId ?? 'all'}-${statusFilter}-${sourceFilter}-${normalizedQuery}`}
        />
      )}

      {/* Tab 1: Terminology Flashcards */}
      {viewMode === 'single' && activeTab === 'terms' && currentTerm && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 pt-1.5 md:px-6 md:pt-2 shrink-0 flex flex-col items-center">
            <div className="w-full max-w-4xl">
            <ClayQuestionNav
              key="terms"
              currentIndex={activeTermIdx}
              totalFiltered={filteredTerms.length}
              onPrev={() => handleSetTermIdx(Math.max(0, activeTermIdx - 1))}
              onNext={() => handleSetTermIdx(Math.min(Math.max(0, filteredTerms.length - 1), activeTermIdx + 1))}
              onJumpToIndex={handleSetTermIdx}
              allItemIds={filteredTerms.map((t) => t.id)}
              completedItemIds={termMemorized}
              starredItemIds={termStarred}
              attemptedItemIds={effectiveAttempted.terms}
              isMemorized={termMemorized.includes(currentTerm.id)}
              onToggleMemorized={() => onToggleTermMemorized(currentTerm.id)}
              actionLabel="掌握"
              isStarred={termStarred.includes(currentTerm.id)}
              onToggleStar={() => onToggleTermStarred(currentTerm.id)}
              revealed={isFlipped}
              onToggleRevealed={() =>
                setIsFlipped((p) => {
                  if (!p) markAttempted('terms', currentTerm.id);
                  return !p;
                })
              }
              toggleLabel="定义"
              onCopy={() => {
                triggerCopy(`【${currentTerm.term}】\n${currentTerm.definition}`);
              }}
              isCopied={copied}
              modeBadge="名词解释"
              compactIcons={true}
              isImmersive={isImmersive}
              onToggleImmersive={onToggleImmersive}
            />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 md:px-6 md:py-3 flex flex-col items-center">
            <div className="book-stage w-full max-w-4xl mt-1 mb-6">
              <article
                onClick={() =>
                  setIsFlipped((prev) => {
                    if (!prev) markAttempted('terms', currentTerm.id);
                    return !prev;
                  })
                }
                className={`book-page ${bookTurnClass} w-full min-h-[320px] px-6 py-5 sm:px-8 sm:py-7 flex flex-col justify-between cursor-pointer select-none group`}
              >
                <StylusOverlay scopeKey={`practice:terms:${currentTerm.id}`} className="flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  {renderQuestionMetaTop(currentTerm.chapterId, currentTerm.chapterTitle, {
                    revealed: isFlipped,
                    sourceCategory: currentTerm.sourceCategory,
                    sourceLabel: currentTerm.sourceLabel,
                    source: currentTerm.source,
                  })}
                  <div className="book-marginalia flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
                    <span className="font-mono font-bold text-stone-800 dark:text-stone-200">
                      名词解释 #{currentTerm.id}
                    </span>
                  </div>
                </div>

                <div className="my-8 text-center">
                  {!isFlipped ? (
                    <div className="space-y-4">
                      <h2 className="text-[1.85em] font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                        {currentTerm.term}
                        {TERM_PPT_REFS[currentTerm.id] && (
                          <span className="font-mono text-[0.55em] font-semibold text-stone-600 dark:text-stone-400 ml-1.5 align-middle">
                            （{TERM_PPT_REFS[currentTerm.id]}）
                          </span>
                        )}
                      </h2>
                      <p className="text-[0.88em] text-stone-500 dark:text-stone-400 font-medium">
                        查看定义
                      </p>
                    </div>
                  ) : (
                    <div className="text-left space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-sky-600"></span>
                        <h3 className="text-[1.22em] font-bold text-slate-900 dark:text-white">
                          {currentTerm.term}
                          {TERM_PPT_REFS[currentTerm.id] && (
                            <span className="font-mono text-[0.72em] font-semibold text-stone-600 dark:text-stone-400 ml-1">
                              （{TERM_PPT_REFS[currentTerm.id]}）
                            </span>
                          )}
                        </h3>
                      </div>
                      <hr className="book-divider" />
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="text-[1em] leading-relaxed text-slate-800 dark:text-slate-200 select-text cursor-auto"
                      >
                        <MarkdownViewer content={currentTerm.definition} maskKeywords={isMasking} />
                      </div>
                    </div>
                  )}
                </div>

                {renderCardFooterActions(
                  termMemorized.includes(currentTerm.id),
                  () => onToggleTermMemorized(currentTerm.id),
                  termStarred.includes(currentTerm.id),
                  () => onToggleTermStarred(currentTerm.id),
                  currentTerm.chapterId,
                  currentTerm.chapterTitle,
                  undefined,
                  undefined,
                  {
                    revealed: isFlipped,
                    sourceCategory: currentTerm.sourceCategory,
                    sourceLabel: currentTerm.sourceLabel,
                    source: currentTerm.source,
                  }
                )}
                </StylusOverlay>
              </article>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Single Choice Drill */}
      {viewMode === 'single' && activeTab === 'choice' && currentChoice && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 pt-1.5 md:px-6 md:pt-2 shrink-0 flex flex-col items-center">
            <div className="w-full max-w-4xl">
            <ClayQuestionNav
              key="choice"
              currentIndex={choiceIdx}
              totalFiltered={filteredChoices.length}
              onPrev={() => setChoiceIdx((p) => Math.max(0, p - 1))}
              onNext={() => setChoiceIdx((p) => Math.min(Math.max(0, filteredChoices.length - 1), p + 1))}
              onJumpToIndex={(idx) => setChoiceIdx(idx)}
              allItemIds={filteredChoices.map((q) => q.id)}
              completedItemIds={choiceMemorized}
              starredItemIds={choiceStarred}
              attemptedItemIds={effectiveAttempted.choice}
              wrongItemIds={wrongChoiceIds}
              isMemorized={choiceMemorized.includes(currentChoice.id)}
              onToggleMemorized={() => onToggleChoiceMemorized(currentChoice.id)}
              actionLabel="掌握"
              isStarred={choiceStarred.includes(currentChoice.id)}
              onToggleStar={() => onToggleChoiceStarred(currentChoice.id)}
              revealed={showChoiceExplanation}
              onToggleRevealed={() => setShowChoiceExplanation((p) => !p)}
              toggleLabel="解析"
              onCopy={() => {
                const opts = (['A', 'B', 'C', 'D'] as const)
                  .map((k) => `${k}. ${currentChoice.options[k]}`)
                  .join('\n');
                triggerCopy(
                  `【单选专项 #${currentChoice.id}】${currentChoice.stem}\n${opts}\n\n正确答案：${currentChoice.correctKey}\n解析：${currentChoice.rationale}`
                );
              }}
              isCopied={copied}
              modeBadge="单选题"
              compactIcons={true}
              isImmersive={isImmersive}
              onToggleImmersive={onToggleImmersive}
            />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 md:px-6 md:py-3 flex flex-col items-center">
            <div className="book-stage w-full max-w-4xl mt-1 mb-6">
              <article className={`book-page ${bookTurnClass} w-full min-h-[320px] px-6 py-5 sm:px-8 sm:py-7 flex flex-col justify-between gap-5`}>
                <StylusOverlay scopeKey={`practice:choice:${currentChoice.id}`} className="flex-1 flex flex-col justify-between gap-5">
                {/* Top Meta & Marginalia */}
                <div className="space-y-2">
                  {renderQuestionMetaTop(currentChoice.chapterId, undefined, {
                    revealed: showChoiceExplanation,
                    sourceCategory: currentChoice.sourceCategory,
                    sourceLabel: currentChoice.sourceLabel,
                  })}
                  <div className="book-marginalia flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                    <div className="flex items-center gap-3">
                      {!(examMode && !showChoiceExplanation) && CHOICE_PPT_REFS[currentChoice.id] && (
                        <span className="font-mono text-stone-500 dark:text-stone-400">
                          {CHOICE_PPT_REFS[currentChoice.id]}
                        </span>
                      )}
                      {getEffectiveWrongCount(currentChoice) > 0 && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/12 text-rose-600 dark:text-rose-400 border border-rose-500/25 tabular-nums">
                          错 {getEffectiveWrongCount(currentChoice)} 次
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedOption !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          handleClearChoiceAnswer(currentChoice.id);
                          setShowChoiceExplanation(false);
                        }}
                        title="清除本题作答记录并重做"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold text-stone-600 dark:text-stone-300 border border-stone-300/80 dark:border-stone-700/80 hover:text-sky-600 hover:border-sky-400 transition cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>重做本题</span>
                      </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Question Stem & Options */}
                <div className="space-y-4">
                  <div className="flex items-start gap-1.5">
                    <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-sky-700 dark:text-sky-400 shrink-0">
                      {choiceIdx + 1}.
                    </span>
                    <div className="flex-1 min-w-0">
                      <MarkdownViewer content={stripLeadingQuestionNumber(currentChoice.stem)} stemMode />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {(['A', 'B', 'C', 'D'] as const).map((key) => {
                      const text = currentChoice.options[key];
                      const isSelected = selectedOption === key;
                      const isCorrect = key === currentChoice.correctKey;

                      let optClass =
                        'border-stone-300/80 dark:border-stone-700/80 hover:bg-stone-50/70 dark:hover:bg-stone-800/40 text-slate-800 dark:text-slate-200';

                      if (showChoiceExplanation) {
                        if (isCorrect) {
                          optClass =
                            'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                        } else if (isSelected) {
                          optClass =
                            'bg-rose-50/80 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                        }
                      } else if (isSelected) {
                        optClass =
                          'border-sky-500 bg-sky-50/60 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-bold';
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            handleSetChoiceAnswer(currentChoice.id, key, key === currentChoice.correctKey);
                            setShowChoiceExplanation(true);
                          }}
                          className={`w-full px-4 py-3 rounded-lg border text-left flex items-start gap-3 transition cursor-pointer text-[0.96em] ${optClass}`}
                        >
                          <span className="font-mono font-bold text-[0.85em] pt-0.5 shrink-0">
                            {key}.
                          </span>
                          <span className="flex-1"><MathText text={text} /></span>
                        </button>
                      );
                    })}
                  </div>

                  {showChoiceExplanation && (
                    <>
                      <hr className="book-divider" />
                      <div className="space-y-2 text-[0.94em]">
                        <div className="font-bold text-emerald-700 dark:text-emerald-400 text-[1em]">
                          正确答案：【{currentChoice.correctKey}】
                        </div>
                        <div className="text-stone-700 dark:text-stone-300 leading-relaxed">
                          <MathText text={currentChoice.rationale} />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {renderCardFooterActions(
                  choiceMemorized.includes(currentChoice.id),
                  () => onToggleChoiceMemorized(currentChoice.id),
                  choiceStarred.includes(currentChoice.id),
                  () => onToggleChoiceStarred(currentChoice.id),
                  currentChoice.chapterId,
                  undefined,
                  undefined,
                  undefined,
                  {
                    revealed: showChoiceExplanation,
                    sourceCategory: currentChoice.sourceCategory,
                    sourceLabel: currentChoice.sourceLabel,
                  }
                )}
                </StylusOverlay>
              </article>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2b: Multi Choice Drill */}
      {viewMode === 'single' && activeTab === 'multi' && currentMulti && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 pt-1.5 md:px-6 md:pt-2 shrink-0 flex flex-col items-center">
            <div className="w-full max-w-4xl">
            <ClayQuestionNav
              key="multi"
              currentIndex={multiIdx}
              totalFiltered={filteredMultiChoices.length}
              onPrev={() => setMultiIdx((p) => Math.max(0, p - 1))}
              onNext={() => setMultiIdx((p) => Math.min(Math.max(0, filteredMultiChoices.length - 1), p + 1))}
              onJumpToIndex={(idx) => setMultiIdx(idx)}
              allItemIds={filteredMultiChoices.map((q) => q.id)}
              completedItemIds={multiMemorized}
              starredItemIds={multiStarred}
              attemptedItemIds={effectiveAttempted.multi}
              wrongItemIds={wrongMultiIds}
              isMemorized={multiMemorized.includes(currentMulti.id)}
              onToggleMemorized={() => onToggleMultiMemorized(currentMulti.id)}
              actionLabel="掌握"
              isStarred={multiStarred.includes(currentMulti.id)}
              onToggleStar={() => onToggleMultiStarred(currentMulti.id)}
              revealed={showMultiExplanation}
              onToggleRevealed={() => setShowMultiExplanation((p) => !p)}
              toggleLabel="解析"
              onCopy={() => {
                const keys: MultiOptionKey[] = currentMulti.options.E
                  ? ['A', 'B', 'C', 'D', 'E']
                  : ['A', 'B', 'C', 'D'];
                const opts = keys.map((k) => `${k}. ${currentMulti.options[k] || ''}`).join('\n');
                triggerCopy(
                  `【多选专项 #${currentMulti.id}】${currentMulti.stem}\n${opts}\n\n正确答案：${currentMulti.correctKeys.join('')}\n解析：${currentMulti.rationale}`
                );
              }}
              isCopied={copied}
              modeBadge="多选题"
              compactIcons={true}
              isImmersive={isImmersive}
              onToggleImmersive={onToggleImmersive}
            />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 md:px-6 md:py-3 flex flex-col items-center">
            <div className="book-stage w-full max-w-4xl mt-1 mb-6">
              <article className={`book-page ${bookTurnClass} w-full min-h-[320px] px-6 py-5 sm:px-8 sm:py-7 flex flex-col justify-between gap-5`}>
                <StylusOverlay scopeKey={`practice:multi:${currentMulti.id}`} className="flex-1 flex flex-col justify-between gap-5">
                {/* Top Meta & Marginalia */}
                <div className="space-y-2">
                  {renderQuestionMetaTop(currentMulti.chapterId, undefined, {
                    revealed: showMultiExplanation,
                    sourceCategory: currentMulti.sourceCategory,
                    sourceLabel: currentMulti.sourceLabel,
                    source: currentMulti.source,
                  })}
                  <div className="book-marginalia flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                        多选 · 至少选一项后提交
                      </span>
                      {getEffectiveMultiWrongCount(currentMulti) > 0 && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/12 text-rose-600 dark:text-rose-400 border border-rose-500/25 tabular-nums">
                          错 {getEffectiveMultiWrongCount(currentMulti)} 次
                        </span>
                      )}
                    </div>
                    {submittedMultiKeys && (
                      <button
                        type="button"
                        onClick={() => {
                          handleClearMultiAnswer(currentMulti.id);
                          setShowMultiExplanation(false);
                        }}
                        title="清除本题作答记录并重做"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold text-stone-600 dark:text-stone-300 border border-stone-300/80 dark:border-stone-700/80 hover:text-sky-600 hover:border-sky-400 transition cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>重做本题</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Stem & Multi-Select Checkboxes */}
                <div className="space-y-4">
                  <div className="flex items-start gap-1.5">
                    <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-indigo-700 dark:text-indigo-400 shrink-0">
                      {multiIdx + 1}.
                    </span>
                    <div className="flex-1 min-w-0">
                      <MarkdownViewer content={stripLeadingQuestionNumber(currentMulti.stem)} stemMode />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {((currentMulti.options.E ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D']) as MultiOptionKey[]).map((key) => {
                      const text = currentMulti.options[key] || '';
                      const isPicked = pendingMultiKeys.includes(key);
                      const isRightOption = currentMulti.correctKeys.includes(key);
                      const isGraded = Boolean(submittedMultiKeys || showMultiExplanation);

                      let optClass =
                        'border-stone-300/80 dark:border-stone-700/80 hover:bg-stone-50/70 dark:hover:bg-stone-800/40 text-slate-800 dark:text-slate-200';
                      let statusTag: React.ReactNode = null;

                      if (isGraded) {
                        if (isRightOption && isPicked) {
                          optClass = 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-medium';
                          statusTag = <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">选对</span>;
                        } else if (isRightOption && !isPicked) {
                          optClass = 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-500 text-amber-900 dark:text-amber-200 font-medium';
                          statusTag = <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 shrink-0">漏选</span>;
                        } else if (!isRightOption && isPicked) {
                          optClass = 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                          statusTag = <span className="text-[10px] font-bold text-rose-600 dark:text-rose-300 shrink-0">错选</span>;
                        }
                      } else if (isPicked) {
                        optClass = 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-100 font-medium';
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            if (submittedMultiKeys) return;
                            setPendingMultiKeys((prev) =>
                              prev.includes(key)
                                ? prev.filter((k) => k !== key)
                                : [...prev, key].sort()
                            );
                          }}
                          className={`w-full px-4 py-3 rounded-lg border text-left flex items-start gap-3 transition cursor-pointer text-[0.95em] ${optClass}`}
                        >
                          <span className="pt-0.5 shrink-0">
                            {isPicked ? (
                              <CheckSquare className="w-4 h-4 text-current" aria-hidden="true" />
                            ) : (
                              <Square className="w-4 h-4 opacity-50" aria-hidden="true" />
                            )}
                          </span>
                          <span className="font-mono font-bold text-[0.86em] pt-0.5 shrink-0">
                            {key}.
                          </span>
                          <span className="flex-1"><MathText text={text} /></span>
                          {statusTag}
                        </button>
                      );
                    })}
                  </div>

                  {!submittedMultiKeys && (
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="text-xs text-stone-500 dark:text-stone-400">
                        已选：{pendingMultiKeys.length > 0 ? pendingMultiKeys.join('、') : '未选择'}
                      </span>
                      <button
                        type="button"
                        disabled={pendingMultiKeys.length === 0}
                        onClick={() => {
                          const ok = isMultiCorrect(currentMulti, pendingMultiKeys);
                          handleSetMultiAnswer(currentMulti.id, pendingMultiKeys, ok);
                          setShowMultiExplanation(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>提交判分</span>
                      </button>
                    </div>
                  )}

                  {showMultiExplanation && (
                    <>
                      <hr className="book-divider" />
                      <div className="space-y-2 text-[0.94em]">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-bold text-emerald-700 dark:text-emerald-400 text-[1em]">
                            正确答案：【{currentMulti.correctKeys.join('')}】
                          </span>
                          {submittedMultiKeys && (
                            <span
                              className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                                isMultiCorrect(currentMulti, submittedMultiKeys)
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                              }`}
                            >
                              {isMultiCorrect(currentMulti, submittedMultiKeys)
                                ? '完全正确'
                                : `你的选择：${submittedMultiKeys.join('')}`}
                            </span>
                          )}
                        </div>
                        <div className="text-stone-700 dark:text-stone-300 leading-relaxed">
                          <MathText text={currentMulti.rationale} />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {renderCardFooterActions(
                  multiMemorized.includes(currentMulti.id),
                  () => onToggleMultiMemorized(currentMulti.id),
                  multiStarred.includes(currentMulti.id),
                  () => onToggleMultiStarred(currentMulti.id),
                  currentMulti.chapterId,
                  undefined,
                  undefined,
                  undefined,
                  {
                    revealed: showMultiExplanation,
                    sourceCategory: currentMulti.sourceCategory,
                    sourceLabel: currentMulti.sourceLabel,
                    source: currentMulti.source,
                  }
                )}
                </StylusOverlay>
              </article>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Calculation Drill */}
      {viewMode === 'single' && activeTab === 'calc' && currentCalc && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 pt-1.5 md:px-6 md:pt-2 shrink-0 flex flex-col items-center">
            <div className="w-full max-w-4xl">
            <ClayQuestionNav
              key="calc"
              currentIndex={calcIdx}
              totalFiltered={filteredCalculations.length}
              onPrev={() => setCalcIdx((p) => Math.max(0, p - 1))}
              onNext={() => setCalcIdx((p) => Math.min(Math.max(0, filteredCalculations.length - 1), p + 1))}
              onJumpToIndex={(idx) => setCalcIdx(idx)}
              allItemIds={filteredCalculations.map((q) => q.id)}
              completedItemIds={calcMemorized}
              starredItemIds={calcStarred}
              attemptedItemIds={effectiveAttempted.calc}
              isMemorized={calcMemorized.includes(currentCalc.id)}
              onToggleMemorized={() => onToggleCalcMemorized(currentCalc.id)}
              actionLabel="掌握"
              isStarred={calcStarred.includes(currentCalc.id)}
              onToggleStar={() => onToggleCalcStarred(currentCalc.id)}
              revealed={showCalcAnswer}
              onToggleRevealed={() =>
                setShowCalcAnswer((p) => {
                  if (!p) markAttempted('calc', currentCalc.id);
                  return !p;
                })
              }
              toggleLabel="解答"
              onCopy={() => {
                const rubricText = (currentCalc.rubricPoints || [])
                  .map((r, i) => `${i + 1}. ${r.point} (${r.score}分)`)
                  .join('\n');
                triggerCopy(
                  `【计算题 #${currentCalc.id}】(${currentCalc.totalPoints}分) ${currentCalc.question}\n\n参考分步解答：\n${currentCalc.sampleAnswer}${rubricText ? `\n\n采分点：\n${rubricText}` : ''}`
                );
              }}
              isCopied={copied}
              modeBadge="计算与读表"
              compactIcons={true}
              isImmersive={isImmersive}
              onToggleImmersive={onToggleImmersive}
            />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 md:px-6 md:py-3 flex flex-col items-center">
            <div className="book-stage w-full max-w-4xl mt-1 mb-6">
              <article className={`book-page ${bookTurnClass} w-full min-h-[320px] px-6 py-5 sm:px-8 sm:py-7 flex flex-col justify-between gap-5`}>
                <StylusOverlay scopeKey={`practice:calc:${currentCalc.id}`} className="flex-1 flex flex-col justify-between gap-5">
                {/* Top Meta & Marginalia */}
                <div className="space-y-2">
                  {renderQuestionMetaTop(currentCalc.chapterId, undefined, {
                    revealed: showCalcAnswer,
                    sourceCategory: currentCalc.sourceCategory,
                    sourceLabel: currentCalc.sourceLabel,
                  })}
                  <div className="book-marginalia flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
                        {currentCalc.totalPoints} 分
                      </span>
                      {!(examMode && !showCalcAnswer) && CALC_PPT_REFS[currentCalc.id] && (
                        <span className="font-mono text-stone-500 dark:text-stone-400">
                          {CALC_PPT_REFS[currentCalc.id]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Question & Expandable Sample Answer / Rubric */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-teal-700 dark:text-teal-400 shrink-0">
                        {calcIdx + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <MarkdownViewer content={stripLeadingQuestionNumber(currentCalc.question)} stemMode />
                      </div>
                    </div>
                    {currentCalc.eviewsTables && currentCalc.eviewsTables.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {currentCalc.eviewsTables.map((tbl, tIdx) => (
                          <EViewsTableCard key={tIdx} table={tbl} />
                        ))}
                      </div>
                    )}
                  </div>

                  {!showCalcAnswer ? (
                    <button
                      type="button"
                      onClick={() => {
                        markAttempted('calc', currentCalc.id);
                        setShowCalcAnswer(true);
                      }}
                      className="w-full py-4 border-y border-dashed border-stone-300/80 dark:border-stone-700/80 text-center cursor-pointer hover:bg-stone-50/40 dark:hover:bg-stone-800/30 transition"
                    >
                      <span className="text-sm text-stone-600 dark:text-stone-400 font-medium">
                        展开分步解答与公式推导
                      </span>
                    </button>
                  ) : (
                    <div className="space-y-5">
                      <hr className="book-divider" />
                      <div className="space-y-2.5">
                        <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tracking-wide">
                          参考分步解答
                        </div>
                        <div className="text-[1em] leading-relaxed text-slate-800 dark:text-slate-200">
                          <MarkdownViewer content={currentCalc.sampleAnswer} />
                        </div>
                      </div>

                      {currentCalc.rubricPoints && currentCalc.rubricPoints.length > 0 && (
                        <>
                          <hr className="book-divider" />
                          <div className="space-y-2">
                            <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                              分步采分点（共 {currentCalc.totalPoints} 分）
                            </div>
                            <div className="divide-y divide-dashed divide-stone-300/70 dark:divide-stone-700/70">
                              {currentCalc.rubricPoints.map((r, rIdx) => (
                                <div
                                  key={rIdx}
                                  className="flex items-start justify-between gap-3 py-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300"
                                >
                                  <span className="flex-1 leading-relaxed">
                                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400 mr-1.5">{rIdx + 1}.</span>
                                    <MathText text={r.point} />
                                  </span>
                                  <span className="shrink-0 font-mono font-bold text-xs text-amber-700 dark:text-amber-300 tabular-nums">
                                    {r.score} 分
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {renderCardFooterActions(
                  calcMemorized.includes(currentCalc.id),
                  () => onToggleCalcMemorized(currentCalc.id),
                  calcStarred.includes(currentCalc.id),
                  () => onToggleCalcStarred(currentCalc.id),
                  currentCalc.chapterId,
                  undefined,
                  'eviews',
                  '直达讲义 EViews 读表与 9 大题型',
                  {
                    revealed: showCalcAnswer,
                    sourceCategory: currentCalc.sourceCategory,
                    sourceLabel: currentCalc.sourceLabel,
                  }
                )}
                </StylusOverlay>
              </article>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Fill in blanks Drill */}
      {viewMode === 'single' && activeTab === 'fill' && currentFill && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 pt-1.5 md:px-6 md:pt-2 shrink-0 flex flex-col items-center">
            <div className="w-full max-w-4xl">
            <ClayQuestionNav
              key="fill"
              currentIndex={fillIdx}
              totalFiltered={filteredFillIns.length}
              onPrev={() => setFillIdx((p) => Math.max(0, p - 1))}
              onNext={() => setFillIdx((p) => Math.min(Math.max(0, filteredFillIns.length - 1), p + 1))}
              onJumpToIndex={(idx) => setFillIdx(idx)}
              allItemIds={filteredFillIns.map((q) => q.id)}
              completedItemIds={fillMemorized}
              starredItemIds={fillStarred}
              attemptedItemIds={effectiveAttempted.fill}
              isMemorized={fillMemorized.includes(currentFill.id)}
              onToggleMemorized={() => onToggleFillMemorized(currentFill.id)}
              actionLabel="掌握"
              isStarred={fillStarred.includes(currentFill.id)}
              onToggleStar={() => onToggleFillStarred(currentFill.id)}
              revealed={showFillAnswer}
              onToggleRevealed={() =>
                setShowFillAnswer((prev) => {
                  if (!prev) markAttempted('fill', currentFill.id);
                  return !prev;
                })
              }
              toggleLabel="答案"
              onCopy={() => {
                triggerCopy(
                  `【填空专项 #${currentFill.id}】${currentFill.stem}\n答案：${currentFill.answers.join(' / ')}${currentFill.explanation ? `\n解析：${currentFill.explanation}` : ''}`
                );
              }}
              isCopied={copied}
              modeBadge="填空题"
              compactIcons={true}
              isImmersive={isImmersive}
              onToggleImmersive={onToggleImmersive}
            />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 md:px-6 md:py-3 flex flex-col items-center">
            <div className="book-stage w-full max-w-4xl mt-1 mb-6">
              <article
                onClick={() =>
                  setShowFillAnswer((prev) => {
                    if (!prev) markAttempted('fill', currentFill.id);
                    return !prev;
                  })
                }
                className={`book-page ${bookTurnClass} w-full min-h-[320px] px-6 py-5 sm:px-8 sm:py-7 flex flex-col justify-between gap-5 cursor-pointer select-none`}
              >
                <StylusOverlay scopeKey={`practice:fill:${currentFill.id}`} className="flex-1 flex flex-col justify-between gap-5">
                {/* Top Meta & Marginalia */}
                <div className="space-y-2">
                  {renderQuestionMetaTop(currentFill.chapterId, undefined, {
                    revealed: showFillAnswer,
                    sourceCategory: currentFill.sourceCategory,
                    sourceLabel: currentFill.sourceLabel,
                  })}
                  <div className="book-marginalia flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                    <div className="flex items-center gap-3">
                      {!(examMode && !showFillAnswer) && FILL_PPT_REFS[currentFill.id] && (
                        <span className="font-mono text-stone-500 dark:text-stone-400">
                          {FILL_PPT_REFS[currentFill.id]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Stem & Answer */}
                <div className="space-y-5 my-3">
                  <div className="flex items-start gap-1.5">
                    <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-teal-700 dark:text-teal-400 shrink-0">
                      {fillIdx + 1}.
                    </span>
                    <div className="flex-1 min-w-0">
                      <MarkdownViewer content={stripLeadingQuestionNumber(currentFill.stem)} stemMode />
                    </div>
                  </div>

                  {!showFillAnswer ? (
                    <p className="text-sm text-stone-500 dark:text-stone-400 font-medium">
                      查看答案
                    </p>
                  ) : (
                    <>
                      <hr className="book-divider" />
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="space-y-2.5 text-xs select-text cursor-auto"
                      >
                        <div className="font-bold text-slate-900 dark:text-slate-100 text-sm flex flex-wrap items-center gap-2">
                          <span>参考答案：</span>
                          {currentFill.answers.map((ans, aIdx) => (
                            <span
                              key={aIdx}
                              className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-b-2 border-emerald-500 font-bold"
                            >
                              <MathText text={ans} />
                            </span>
                          ))}
                        </div>
                        {currentFill.explanation && (
                          <div className="text-stone-700 dark:text-stone-300 leading-relaxed text-xs sm:text-sm">
                            解析：<MathText text={currentFill.explanation} />
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {renderCardFooterActions(
                  fillMemorized.includes(currentFill.id),
                  () => onToggleFillMemorized(currentFill.id),
                  fillStarred.includes(currentFill.id),
                  () => onToggleFillStarred(currentFill.id),
                  currentFill.chapterId,
                  undefined,
                  undefined,
                  undefined,
                  {
                    revealed: showFillAnswer,
                    sourceCategory: currentFill.sourceCategory,
                    sourceLabel: currentFill.sourceLabel,
                  }
                )}
                </StylusOverlay>
              </article>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Short Answer Drill */}
      {viewMode === 'single' && activeTab === 'short' && currentShort && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 pt-1.5 md:px-6 md:pt-2 shrink-0 flex flex-col items-center">
            <div className="w-full max-w-4xl">
            <ClayQuestionNav
              key="short"
              currentIndex={shortIdx}
              totalFiltered={filteredShortAnswers.length}
              onPrev={() => setShortIdx((p) => Math.max(0, p - 1))}
              onNext={() => setShortIdx((p) => Math.min(Math.max(0, filteredShortAnswers.length - 1), p + 1))}
              onJumpToIndex={(idx) => setShortIdx(idx)}
              allItemIds={filteredShortAnswers.map((q) => q.id)}
              completedItemIds={shortMemorized}
              starredItemIds={shortStarred}
              attemptedItemIds={effectiveAttempted.short}
              isMemorized={shortMemorized.includes(currentShort.id)}
              onToggleMemorized={() => onToggleShortMemorized(currentShort.id)}
              actionLabel="掌握"
              isStarred={shortStarred.includes(currentShort.id)}
              onToggleStar={() => onToggleShortStarred(currentShort.id)}
              revealed={showShortAnswer}
              onToggleRevealed={() =>
                setShowShortAnswer((p) => {
                  if (!p) markAttempted('short', currentShort.id);
                  return !p;
                })
              }
              toggleLabel="答案"
              onCopy={() => {
                const rubricText = (currentShort.rubricPoints || currentShort.rubrics || [])
                  .map((r, i) => `${i + 1}. ${r.point} (${r.score}分)`)
                  .join('\n');
                triggerCopy(
                  `【简答题 #${currentShort.id}】(${currentShort.totalPoints ?? currentShort.points ?? 6}分) ${currentShort.question}\n\n参考答案：\n${currentShort.sampleAnswer || currentShort.standardAnswer || ''}${rubricText ? `\n\n采分点：\n${rubricText}` : ''}`
                );
              }}
              isCopied={copied}
              modeBadge="简答题"
              compactIcons={true}
              isImmersive={isImmersive}
              onToggleImmersive={onToggleImmersive}
            />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 md:px-6 md:py-3 flex flex-col items-center">
            <div className="book-stage w-full max-w-4xl mt-1 mb-6">
              <article className={`book-page ${bookTurnClass} w-full min-h-[320px] px-6 py-5 sm:px-8 sm:py-7 flex flex-col justify-between gap-5`}>
                <StylusOverlay scopeKey={`practice:short:${currentShort.id}`} className="flex-1 flex flex-col justify-between gap-5">
                {/* Top Meta & Marginalia */}
                <div className="space-y-2">
                  {renderQuestionMetaTop(currentShort.chapterId, undefined, {
                    revealed: showShortAnswer,
                    sourceCategory: currentShort.sourceCategory,
                    sourceLabel: currentShort.sourceLabel,
                  })}
                  <div className="book-marginalia flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
                        {currentShort.totalPoints ?? currentShort.points ?? 6} 分
                      </span>
                      {!(examMode && !showShortAnswer) && SHORT_PPT_REFS[currentShort.id] && (
                        <span className="font-mono text-stone-500 dark:text-stone-400">
                          {SHORT_PPT_REFS[currentShort.id]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Question & Expandable Sample Answer / Rubric */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-pink-700 dark:text-pink-400 shrink-0">
                        {shortIdx + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <MarkdownViewer content={stripLeadingQuestionNumber(currentShort.question)} stemMode />
                      </div>
                    </div>
                    {currentShort.eviewsTables && currentShort.eviewsTables.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {currentShort.eviewsTables.map((tbl, tIdx) => (
                          <EViewsTableCard key={tIdx} table={tbl} />
                        ))}
                      </div>
                    )}
                  </div>

                  {!showShortAnswer ? (
                    <button
                      type="button"
                      onClick={() => {
                        markAttempted('short', currentShort.id);
                        setShowShortAnswer(true);
                      }}
                      className="w-full py-4 border-y border-dashed border-stone-300/80 dark:border-stone-700/80 text-center cursor-pointer hover:bg-stone-50/40 dark:hover:bg-stone-800/30 transition"
                    >
                      <span className="text-sm text-stone-600 dark:text-stone-400 font-medium">
                        展开参考答案
                      </span>
                    </button>
                  ) : (
                    <div className="space-y-5">
                      <hr className="book-divider" />
                      <div className="space-y-2.5">
                        <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tracking-wide">
                          参考答案
                        </div>
                        <div className="text-[1em] leading-relaxed text-slate-800 dark:text-slate-200">
                          <MarkdownViewer content={currentShort.sampleAnswer || currentShort.standardAnswer || ''} />
                        </div>
                      </div>

                      {(currentShort.rubricPoints || currentShort.rubrics || []).length > 0 && (
                        <>
                          <hr className="book-divider" />
                          <div className="space-y-2">
                            <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                              分步采分点（共 {currentShort.totalPoints ?? currentShort.points ?? 6} 分）
                            </div>
                            <div className="divide-y divide-dashed divide-stone-300/70 dark:divide-stone-700/70">
                              {(currentShort.rubricPoints || currentShort.rubrics || []).map((r, rIdx) => (
                                <div
                                  key={rIdx}
                                  className="flex items-start justify-between gap-3 py-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300"
                                >
                                  <span className="flex-1 leading-relaxed">
                                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400 mr-1.5">{rIdx + 1}.</span>
                                    <MathText text={r.point} />
                                  </span>
                                  <span className="shrink-0 font-mono font-bold text-xs text-amber-700 dark:text-amber-300 tabular-nums">
                                    {r.score} 分
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {renderCardFooterActions(
                  shortMemorized.includes(currentShort.id),
                  () => onToggleShortMemorized(currentShort.id),
                  shortStarred.includes(currentShort.id),
                  () => onToggleShortStarred(currentShort.id),
                  currentShort.chapterId,
                  undefined,
                  undefined,
                  undefined,
                  {
                    revealed: showShortAnswer,
                    sourceCategory: currentShort.sourceCategory,
                    sourceLabel: currentShort.sourceLabel,
                  }
                )}
                </StylusOverlay>
              </article>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Essay Drill */}
      {viewMode === 'single' && activeTab === 'essay' && currentEssay && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 pt-1.5 md:px-6 md:pt-2 shrink-0 flex flex-col items-center">
            <div className="w-full max-w-4xl">
            <ClayQuestionNav
              key="essay"
              currentIndex={essayIdx}
              totalFiltered={filteredEssays.length}
              onPrev={() => setEssayIdx((p) => Math.max(0, p - 1))}
              onNext={() => setEssayIdx((p) => Math.min(Math.max(0, filteredEssays.length - 1), p + 1))}
              onJumpToIndex={(idx) => setEssayIdx(idx)}
              allItemIds={filteredEssays.map((q) => q.id)}
              completedItemIds={essayMemorized}
              starredItemIds={essayStarred}
              attemptedItemIds={effectiveAttempted.essay}
              isMemorized={essayMemorized.includes(currentEssay.id)}
              onToggleMemorized={() => onToggleEssayMemorized(currentEssay.id)}
              actionLabel="掌握"
              isStarred={essayStarred.includes(currentEssay.id)}
              onToggleStar={() => onToggleEssayStarred(currentEssay.id)}
              revealed={showEssayAnswer}
              onToggleRevealed={() =>
                setShowEssayAnswer((p) => {
                  if (!p) markAttempted('essay', currentEssay.id);
                  return !p;
                })
              }
              toggleLabel="答案"
              onCopy={() => {
                triggerCopy(
                  `【论述题 #${currentEssay.id}】${currentEssay.title} (${currentEssay.totalPoints ?? currentEssay.points ?? 20}分)\n${currentEssay.question}\n\n参考答案：\n${currentEssay.sampleAnswer || currentEssay.standardOutline || ''}`
                );
              }}
              isCopied={copied}
              modeBadge="证明与论述"
              compactIcons={true}
              isImmersive={isImmersive}
              onToggleImmersive={onToggleImmersive}
            />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 md:px-6 md:py-3 flex flex-col items-center">
            <div className="book-stage w-full max-w-4xl mt-1 mb-6">
              <article className={`book-page ${bookTurnClass} w-full min-h-[320px] px-6 py-5 sm:px-8 sm:py-7 flex flex-col justify-between gap-5`}>
                <StylusOverlay scopeKey={`practice:essay:${currentEssay.id}`} className="flex-1 flex flex-col justify-between gap-5">
                {/* Top Meta & Marginalia */}
                <div className="space-y-2">
                  {renderQuestionMetaTop(currentEssay.chapterId || 1, currentEssay.chapterRange, {
                    revealed: showEssayAnswer,
                    sourceCategory: currentEssay.sourceCategory,
                    sourceLabel: currentEssay.sourceLabel,
                  })}
                  <div className="book-marginalia flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
                        {currentEssay.totalPoints ?? currentEssay.points ?? 20} 分
                      </span>
                      {!(examMode && !showEssayAnswer) && (
                        <span>{formatEssayCategory(currentEssay.topicCategory)}</span>
                      )}
                      {!(examMode && !showEssayAnswer) && ESSAY_PPT_REFS[currentEssay.id] && (
                        <span className="font-mono text-stone-500 dark:text-stone-400">
                          {ESSAY_PPT_REFS[currentEssay.id]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Question & Expandable Sample Answer / Rubric */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-1.5">
                      <span className="font-mono font-semibold text-[0.96rem] leading-[1.85] text-indigo-700 dark:text-indigo-400 shrink-0">
                        {essayIdx + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <MarkdownViewer content={stripLeadingQuestionNumber(currentEssay.question)} stemMode />
                      </div>
                    </div>
                    {currentEssay.eviewsTables && currentEssay.eviewsTables.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {currentEssay.eviewsTables.map((tbl, tIdx) => (
                          <EViewsTableCard key={tIdx} table={tbl} />
                        ))}
                      </div>
                    )}
                  </div>

                  {!showEssayAnswer ? (
                    <button
                      type="button"
                      onClick={() => {
                        markAttempted('essay', currentEssay.id);
                        setShowEssayAnswer(true);
                      }}
                      className="w-full py-4 border-y border-dashed border-stone-300/80 dark:border-stone-700/80 text-center cursor-pointer hover:bg-stone-50/40 dark:hover:bg-stone-800/30 transition"
                    >
                      <span className="text-sm text-stone-600 dark:text-stone-400 font-medium">
                        展开参考答案
                      </span>
                    </button>
                  ) : (
                    <div className="space-y-5">
                      <hr className="book-divider" />
                      <div className="space-y-2.5">
                        <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tracking-wide">
                          参考答案框架
                        </div>
                        <div className="text-[1em] leading-relaxed text-slate-800 dark:text-slate-200">
                          <MarkdownViewer content={currentEssay.sampleAnswer || currentEssay.standardOutline || ''} />
                        </div>
                      </div>

                      {currentEssay.rubric && (
                        <>
                          <hr className="book-divider" />
                          <div className="space-y-2">
                            <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                              四维评分标准（共 {currentEssay.totalPoints ?? currentEssay.points ?? 20} 分）
                            </div>
                            <div className="divide-y divide-dashed divide-stone-300/70 dark:divide-stone-700/70">
                              {(
                                [
                                  { key: 'theory', label: '一、理论基础' },
                                  { key: 'mechanism', label: '二、作用机制' },
                                  { key: 'practice', label: '三、现实结合' },
                                  { key: 'conclusion', label: '四、政策结论' },
                                ] as const
                              ).map(({ key, label }) => {
                                const dim = currentEssay.rubric[key];
                                if (!dim) return null;
                                return (
                                  <div key={key} className="py-2.5 space-y-1">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{label}</span>
                                      <span className="font-mono font-bold text-xs text-amber-700 dark:text-amber-300 tabular-nums">
                                        {dim.score} 分
                                      </span>
                                    </div>
                                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">{dim.desc}</p>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {renderCardFooterActions(
                  essayMemorized.includes(currentEssay.id),
                  () => onToggleEssayMemorized(currentEssay.id),
                  essayStarred.includes(currentEssay.id),
                  () => onToggleEssayStarred(currentEssay.id),
                  currentEssay.chapterId || 1,
                  currentEssay.chapterRange,
                  undefined,
                  undefined,
                  {
                    revealed: showEssayAnswer,
                    sourceCategory: currentEssay.sourceCategory,
                    sourceLabel: currentEssay.sourceLabel,
                  }
                )}
                </StylusOverlay>
              </article>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
