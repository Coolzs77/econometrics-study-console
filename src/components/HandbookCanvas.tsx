import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  BookOpenText,
  ExternalLink,
  Printer,
  Maximize2,
  Minimize2,
  Table2,
  ListChecks,
  FileText,
  Loader2,
} from 'lucide-react';
import { PaperThemeId, FontThemeId } from '../data/appearance';

export interface HandbookCanvasProps {
  anchor?: string;
  onAnchorChange?: (anchor: string) => void;
  paperTheme: PaperThemeId;
  fontTheme: FontThemeId;
  isImmersive?: boolean;
  onToggleImmersive?: () => void;
}

const CHAPTER_SHORTCUTS = [
  { id: 'ch1', label: '1 绪论' },
  { id: 'ch2', label: '2 一元' },
  { id: 'ch3', label: '3 多元' },
  { id: 'ch4', label: '4 非线性' },
  { id: 'ch5', label: '5 异方差' },
  { id: 'ch6', label: '6 自相关' },
  { id: 'ch7', label: '7 共线性' },
  { id: 'ch8', label: '8 特殊变量' },
] as const;

const SPECIAL_SHORTCUTS = [
  { id: 'eviews', label: 'EViews读表', icon: Table2 },
  { id: 'type1', label: '9大题型', icon: ListChecks },
  { id: 'bank', label: '历年真题', icon: FileText },
] as const;

function getHandbookBaseUrl(): string {
  const base = import.meta.env?.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}handbook/index.html`;
}

export const HandbookCanvas: React.FC<HandbookCanvasProps> = ({
  anchor = '',
  onAnchorChange,
  paperTheme,
  fontTheme,
  isImmersive = false,
  onToggleImmersive,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState(anchor || 'ch1');
  const initialSrcRef = useRef<string>(
    `${getHandbookBaseUrl()}${anchor ? `#${encodeURIComponent(anchor)}` : ''}`
  );

  const isDark =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  const postThemeSync = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      const darkNow =
        typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
      win.postMessage(
        {
          type: 'ECON_THEME_SYNC',
          paperTheme,
          fontTheme,
          isDark: darkNow,
        },
        '*'
      );
    } catch {
      // Ignore postMessage errors before iframe ready
    }
  }, [paperTheme, fontTheme]);

  const scrollToAnchor = useCallback(
    (targetAnchor: string) => {
      if (!targetAnchor) return;
      setActiveAnchor(targetAnchor);
      onAnchorChange?.(targetAnchor);
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      try {
        win.postMessage({ type: 'ECON_SCROLL_TO', anchor: targetAnchor }, '*');
      } catch {
        // Ignore cross-origin errors
      }
      try {
        const doc = win.document;
        const el = doc?.getElementById(targetAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } catch {
        // Fallback hash update handled by postMessage listener inside handbook
      }
    },
    [onAnchorChange]
  );

  // Sync theme when paperTheme or fontTheme changes
  useEffect(() => {
    if (loaded) {
      postThemeSync();
    }
  }, [loaded, paperTheme, fontTheme, isDark, postThemeSync]);

  // Also observe <html> dark class toggle so dark mode switches immediately sync into iframe
  useEffect(() => {
    if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;
    const observer = new MutationObserver(() => {
      if (loaded) postThemeSync();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [loaded, postThemeSync]);

  // Scroll when anchor prop changes externally (e.g. clicking "直达讲义" from a question card)
  useEffect(() => {
    if (!anchor) return;
    setActiveAnchor(anchor);
    if (loaded) {
      scrollToAnchor(anchor);
    }
  }, [anchor, loaded, scrollToAnchor]);

  // Keyboard shortcut: F toggles immersive reading mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey && onToggleImmersive) {
        e.preventDefault();
        onToggleImmersive();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onToggleImmersive]);

  const handleIframeLoad = () => {
    setLoaded(true);
    postThemeSync();
    if (anchor) {
      setTimeout(() => scrollToAnchor(anchor), 120);
    }
  };

  const handlePrint = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) {
      window.open(getHandbookBaseUrl(), '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      win.focus();
      win.print();
    } catch {
      window.open(getHandbookBaseUrl(), '_blank', 'noopener,noreferrer');
    }
  };

  const openHref = `${getHandbookBaseUrl()}${activeAnchor ? `#${encodeURIComponent(activeAnchor)}` : ''}`;

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 bg-transparent overflow-hidden">
      {/* Compact single-line toolbar */}
      <div className="shrink-0 px-2.5 sm:px-4 py-1.5 paper-chrome-surface border-b border-[var(--paper-border)] flex items-center justify-between gap-2 overflow-hidden">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0 py-0.5">
          <span className="hidden sm:inline-flex items-center gap-1 pr-1.5 mr-1 border-r border-[var(--paper-border)] text-xs font-bold text-teal-700 dark:text-teal-300 shrink-0">
            <BookOpenText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>讲义</span>
          </span>

          {CHAPTER_SHORTCUTS.map((item) => {
            const isActive = activeAnchor === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToAnchor(item.id)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-teal-600 text-white'
                    : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <span className="w-px h-4 bg-[var(--paper-border)] mx-0.5 shrink-0" aria-hidden="true" />

          {SPECIAL_SHORTCUTS.map((item) => {
            const Icon = item.icon;
            const isActive = activeAnchor === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToAnchor(item.id)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-amber-600 text-white'
                    : 'text-stone-700 dark:text-stone-200 hover:bg-amber-500/15'
                }`}
              >
                <Icon className="w-3 h-3" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right utility actions */}
        <div className="flex items-center gap-1 shrink-0">
          {onToggleImmersive && (
            <button
              type="button"
              onClick={onToggleImmersive}
              aria-label={isImmersive ? '退出沉浸阅读' : '沉浸阅读 (F)'}
              aria-pressed={isImmersive}
              title={isImmersive ? '退出沉浸阅读 (F)' : '沉浸阅读 (F)'}
              className={`h-7 px-2 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                isImmersive
                  ? 'bg-sky-600 text-white border-sky-700'
                  : 'border-[var(--paper-border)] bg-[var(--paper-surface)]/80 text-stone-700 dark:text-stone-200 hover:text-sky-600'
              }`}
            >
              {isImmersive ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden xl:inline">{isImmersive ? '退出沉浸' : '沉浸'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handlePrint}
            aria-label="打印或保存 PDF"
            title="打印或另存为 PDF"
            className="h-7 px-2 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)]/80 text-stone-700 dark:text-stone-200 hover:text-teal-700 dark:hover:text-teal-300 text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">打印/存PDF</span>
          </button>

          <a
            href={openHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="新窗口打开全本讲义"
            title="新窗口打开全本讲义"
            className="h-7 px-2 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)]/80 text-stone-700 dark:text-stone-200 hover:text-sky-600 dark:hover:text-sky-400 text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">新窗口打开</span>
          </a>
        </div>
      </div>

      {/* Full-height warm paper iframe container */}
      <div className="relative flex-1 min-h-0 w-full bg-[var(--paper-surface,#f9f5eb)] dark:bg-[#191815]">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-stone-500 dark:text-stone-400 pointer-events-none z-10">
            <Loader2 className="w-5 h-5 animate-spin text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>正在加载全本高清讲义…</span>
          </div>
        )}
        <iframe
          ref={iframeRef}
          src={initialSrcRef.current}
          title="计量经济学全本零基础讲义"
          onLoad={handleIframeLoad}
          className="w-full h-full border-0 block bg-[var(--paper-surface,#f9f5eb)] dark:bg-[#191815]"
        />
      </div>
    </div>
  );
};
