import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Tag } from 'lucide-react';
import { QuestionSourceCategory, QUESTION_SOURCE_LABELS } from '../../data/types';

export type SourceFilter = 'all' | QuestionSourceCategory;

export const SOURCE_BADGE_CLASSES: Record<QuestionSourceCategory, string> = {
  past_exam:
    'bg-rose-500/12 text-rose-700 dark:text-rose-300',
  prof_bank:
    'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300',
  case_study:
    'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
  textbook_core:
    'bg-amber-500/12 text-amber-800 dark:text-amber-300',
};

export const SOURCE_TEXT_CLASSES: Record<QuestionSourceCategory, string> = {
  past_exam: 'text-rose-700 dark:text-rose-300',
  prof_bank: 'text-indigo-700 dark:text-indigo-300',
  case_study: 'text-emerald-700 dark:text-emerald-300',
  textbook_core: 'text-amber-700 dark:text-amber-300',
};

const SOURCE_DOT_CLASSES: Record<SourceFilter, string> = {
  all: 'bg-stone-400 dark:bg-stone-500',
  past_exam: 'bg-rose-500',
  prof_bank: 'bg-indigo-500',
  case_study: 'bg-emerald-500',
  textbook_core: 'bg-amber-500',
};

const SOURCE_TONE_MAP: Record<QuestionSourceCategory, string> = {
  past_exam: 'rose',
  prof_bank: 'indigo',
  case_study: 'green',
  textbook_core: 'amber',
};

export function getSourceBadgeClasses(category?: QuestionSourceCategory): string {
  if (!category) {
    return 'bg-stone-500/10 text-stone-700 dark:text-stone-300';
  }
  return SOURCE_BADGE_CLASSES[category];
}

export function getSourceTextClasses(category?: QuestionSourceCategory): string {
  if (!category) {
    return 'text-stone-600 dark:text-stone-400';
  }
  return SOURCE_TEXT_CLASSES[category];
}

const SOURCE_OPTIONS: { id: SourceFilter; label: string; shortLabel: string }[] = [
  { id: 'all', label: '全部来源', shortLabel: '来源' },
  { id: 'past_exam', label: QUESTION_SOURCE_LABELS.past_exam, shortLabel: '真题' },
  { id: 'prof_bank', label: QUESTION_SOURCE_LABELS.prof_bank, shortLabel: '题库' },
  { id: 'case_study', label: QUESTION_SOURCE_LABELS.case_study, shortLabel: '案例' },
  { id: 'textbook_core', label: QUESTION_SOURCE_LABELS.textbook_core, shortLabel: '教材' },
];

export interface SourceSelectProps {
  selectedSource: SourceFilter;
  onSelectSource: (source: SourceFilter) => void;
  className?: string;
}

export const SourceSelect: React.FC<SourceSelectProps> = ({
  selectedSource,
  onSelectSource,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedIdx = Math.max(
    0,
    SOURCE_OPTIONS.findIndex((o) => o.id === selectedSource)
  );
  const selectedLabel = SOURCE_OPTIONS[selectedIdx]?.shortLabel ?? '来源';
  const selectedFullLabel = SOURCE_OPTIONS[selectedIdx]?.label ?? '全部来源';

  useEffect(() => {
    if (!open) return;
    setHighlightedIdx(selectedIdx);

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIdx((prev) => (prev + 1) % SOURCE_OPTIONS.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIdx((prev) => (prev - 1 + SOURCE_OPTIONS.length) % SOURCE_OPTIONS.length);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const chosen = SOURCE_OPTIONS[highlightedIdx];
        if (chosen) {
          onSelectSource(chosen.id);
          setOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, selectedIdx, highlightedIdx, onSelectSource]);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="筛选题目来源"
        title={selectedFullLabel}
        onClick={() => setOpen((prev) => !prev)}
        data-tone={selectedSource !== 'all' ? SOURCE_TONE_MAP[selectedSource] : undefined}
        className={`paper-btn paper-btn-compact justify-between${
          selectedSource !== 'all' ? ' is-active' : ''
        }`}
      >
        <Tag className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
        <span className="whitespace-nowrap">{selectedLabel}</span>
        <ChevronDown
          className={`w-3 h-3 shrink-0 opacity-60 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="题目来源列表"
          className="paper-popover absolute right-0 mt-1.5 z-40 w-40 rounded-xl bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#1b1916] border border-[var(--paper-border,rgba(162,142,112,0.4))] shadow-lg p-1 space-y-0.5"
        >
          {SOURCE_OPTIONS.map((opt, idx) => {
            const isSelected = opt.id === selectedSource;
            const isHighlighted = idx === highlightedIdx;
            return (
              <li
                key={opt.id}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIdx(idx)}
                onClick={() => {
                  onSelectSource(opt.id);
                  setOpen(false);
                }}
                className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  isSelected
                    ? opt.id === 'all'
                      ? 'bg-stone-200/80 dark:bg-stone-800 text-stone-900 dark:text-stone-100 font-bold'
                      : `${SOURCE_BADGE_CLASSES[opt.id]} font-bold`
                    : isHighlighted
                    ? 'bg-stone-200/70 dark:bg-stone-800 text-stone-900 dark:text-stone-100'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-stone-800/70'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${SOURCE_DOT_CLASSES[opt.id]}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{opt.label}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
