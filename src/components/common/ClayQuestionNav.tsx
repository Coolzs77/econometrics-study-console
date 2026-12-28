import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Copy,
  Check,
  HelpCircle,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
} from 'lucide-react';

interface ClayQuestionNavProps {
  currentIndex: number;
  totalFiltered: number;
  onPrev: () => void;
  onNext: () => void;
  onJumpToIndex: (idx: number) => void;
  allItemIds: number[];
  completedItemIds: number[];
  starredItemIds?: number[];
  attemptedItemIds?: number[];
  wrongItemIds?: number[];
  isMemorized: boolean;
  onToggleMemorized: () => void;
  actionLabel?: string;
  isStarred: boolean;
  onToggleStar: () => void;
  revealed?: boolean;
  onToggleRevealed?: () => void;
  toggleLabel?: string;
  revealIconMode?: 'answer' | 'mask';
  onCopy: () => void;
  isCopied: boolean;
  modeBadge?: string;
  compactIcons?: boolean;
  isImmersive?: boolean;
  onToggleImmersive?: () => void;
}

export const ClayQuestionNav: React.FC<ClayQuestionNavProps> = ({
  currentIndex,
  totalFiltered,
  onPrev,
  onNext,
  onJumpToIndex,
  allItemIds,
  completedItemIds,
  starredItemIds = [],
  attemptedItemIds = [],
  wrongItemIds = [],
  isMemorized,
  onToggleMemorized,
  actionLabel = '背会',
  isStarred,
  onToggleStar,
  revealed,
  onToggleRevealed,
  toggleLabel = '遮挡',
  revealIconMode = 'answer',
  onCopy,
  isCopied,
  modeBadge,
  compactIcons = false,
  isImmersive = false,
  onToggleImmersive,
}) => {
  const [jumpDrawerOpen, setJumpDrawerOpen] = useState(false);
  const doneLabel = actionLabel?.startsWith('已') ? actionLabel : `已${actionLabel || '背会'}`;
  const isMaskMode = revealIconMode === 'mask';
  const revealTitle = isMaskMode
    ? revealed
      ? '关闭挖空遮挡'
      : '开启挖空遮挡'
    : revealed
    ? `隐藏${toggleLabel || '答案'}`
    : `显示${toggleLabel || '答案'}`;
  const memorizedTitle = isMemorized ? `取消${doneLabel}` : `标记为${doneLabel}`;
  const starTitle = isStarred ? '取消收藏' : '收藏本题';
  const copyTitle = isCopied ? '已复制' : '复制本题';
  const immersiveTitle = isImmersive ? '退出沉浸 (F)' : '沉浸做题 (F)';

  return (
    <div className="flex flex-col gap-2">
      {/* Slim Flat Paper Navigation Bar (Scheme 1) */}
      <div
        className={`sticky top-0 z-10 flex flex-wrap items-center justify-between bg-[var(--paper-surface,#fbf8f1)]/94 dark:bg-[#191815]/94 backdrop-blur-md border border-[var(--paper-border,rgba(162,142,112,0.35))] rounded-xl transition-colors ${
          compactIcons
            ? 'gap-1.5 px-2.5 py-1.5'
            : 'gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5'
        }`}
      >
        {/* Left: Prev / Jump Dropdown / Next */}
        <div className="flex items-center gap-1">
          {modeBadge && (
            <span
              className={
                compactIcons
                  ? 'sr-only'
                  : 'hidden sm:inline-flex items-center h-7 px-2.5 rounded-lg text-[11.5px] font-semibold text-stone-600 dark:text-stone-300 bg-stone-500/8'
              }
            >
              {modeBadge}
            </span>
          )}

          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex <= 0}
            aria-label="上一题"
            title="上一题 (← / J)"
            className={compactIcons ? 'paper-btn-icon' : 'paper-btn paper-btn-compact'}
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span className={compactIcons ? 'sr-only' : 'hidden sm:inline'}>上一题</span>
          </button>

          <button
            type="button"
            onClick={() => setJumpDrawerOpen(!jumpDrawerOpen)}
            aria-expanded={jumpDrawerOpen}
            title="快速跳转题号"
            className="paper-btn paper-btn-compact font-mono tabular-nums"
          >
            <span>{currentIndex + 1} / {totalFiltered} ▾</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex >= totalFiltered - 1}
            aria-label="下一题"
            title="下一题 (→ / K)"
            className={compactIcons ? 'paper-btn-icon' : 'paper-btn paper-btn-compact'}
          >
            <span className={compactIcons ? 'sr-only' : 'hidden sm:inline'}>下一题</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Right: Reveal/Mask Toggle / Memorized / Star / Copy / Immersive */}
        <div className="flex items-center gap-1">
          {onToggleRevealed && (
            <button
              type="button"
              onClick={onToggleRevealed}
              aria-label={toggleLabel || '遮挡'}
              aria-pressed={Boolean(revealed)}
              title={`${revealTitle} (Space)`}
              data-tone={isMaskMode ? 'amber' : 'green'}
              className={`${compactIcons ? 'paper-btn-icon' : 'paper-btn paper-btn-compact'}${
                revealed ? ' is-active' : ''
              }`}
            >
              {isMaskMode ? (
                revealed ? (
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                )
              ) : compactIcons ? (
                revealed ? (
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                )
              ) : (
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className={compactIcons ? 'sr-only' : ''}>{toggleLabel || '遮挡'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMemorized}
            aria-label={actionLabel || '背会'}
            aria-pressed={isMemorized}
            title={`${memorizedTitle} (M)`}
            data-tone="green"
            className={`${compactIcons ? 'paper-btn-icon' : 'paper-btn paper-btn-compact'}${
              isMemorized ? ' is-active' : ''
            }`}
          >
            <Check className={`w-3.5 h-3.5 ${isMemorized ? 'stroke-[2.5]' : ''}`} aria-hidden="true" />
            <span className={compactIcons ? 'sr-only' : ''}>{actionLabel || '背会'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleStar}
            aria-label="收藏"
            aria-pressed={isStarred}
            title={`${starTitle} (S)`}
            data-tone="amber"
            className={`${compactIcons ? 'paper-btn-icon' : 'paper-btn paper-btn-compact'}${
              isStarred ? ' is-active' : ''
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-current' : ''}`} aria-hidden="true" />
            <span className={compactIcons ? 'sr-only' : ''}>收藏</span>
          </button>

          <button
            type="button"
            onClick={onCopy}
            aria-label="复制"
            title={copyTitle}
            data-tone="green"
            className={`${compactIcons ? 'paper-btn-icon' : 'paper-btn paper-btn-compact'}${
              isCopied ? ' is-active' : ''
            }`}
          >
            {isCopied ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className={compactIcons ? 'sr-only' : ''}>复制</span>
          </button>

          {onToggleImmersive && (
            <button
              type="button"
              onClick={onToggleImmersive}
              aria-label={isImmersive ? '退出沉浸' : '沉浸'}
              aria-pressed={isImmersive}
              title={immersiveTitle}
              data-tone="blue"
              className={`${compactIcons ? 'paper-btn-icon' : 'paper-btn paper-btn-compact'}${
                isImmersive ? ' is-active' : ''
              }`}
            >
              {isImmersive ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className={compactIcons ? 'sr-only' : ''}>
                {isImmersive ? '退出沉浸' : '沉浸'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Pop-down Quick Jump Drawer */}
      {jumpDrawerOpen && (
        <div className="paper-popover bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#191815] rounded-xl p-3.5 border border-[var(--paper-border,rgba(162,142,112,0.35))] shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">快速定位题目</span>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                {doneLabel}
              </span>
              {wrongItemIds.length > 0 && (
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
                  答错
                </span>
              )}
              {attemptedItemIds.length > 0 && (
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-sky-400 inline-block"></span>
                  已练
                </span>
              )}
              {starredItemIds.length > 0 && (
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
                  已收藏
                </span>
              )}
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-600 inline-block"></span>
                当前
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 max-h-52 overflow-y-auto overscroll-contain p-1">
            {allItemIds.map((itemId, idx) => {
              const isCurr = idx === currentIndex;
              const isDone = completedItemIds.includes(itemId);
              const isWrong = wrongItemIds.includes(itemId);
              const isAttempted = attemptedItemIds.includes(itemId);
              const isStar = starredItemIds.includes(itemId);

              let btnStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200';
              if (isCurr) {
                btnStyle = 'bg-blue-600 text-white ring-2 ring-blue-400 font-bold';
              } else if (isDone) {
                btnStyle = 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-400 font-bold';
              } else if (isWrong) {
                btnStyle = 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-400 font-bold';
              } else if (isAttempted) {
                btnStyle = 'bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-400/70 font-semibold';
              } else if (isStar) {
                btnStyle = 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300';
              }

              return (
                <button
                  key={itemId}
                  onClick={() => {
                    onJumpToIndex(idx);
                    setJumpDrawerOpen(false);
                  }}
                  className={`w-7 h-7 rounded-lg text-xs font-bold font-mono transition-colors relative cursor-pointer ${btnStyle}`}
                >
                  {idx + 1}
                  {isDone && !isCurr && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold">
                      ✓
                    </span>
                  )}
                  {!isDone && isWrong && !isCurr && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold">
                      ×
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
