import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  BookOpen,
  ExternalLink,
  Printer,
  Maximize2,
  Minimize2,
  Loader2,
  PenTool,
  Highlighter,
} from 'lucide-react';
import { PaperThemeId, FontThemeId, FONT_SIZE_DEFAULT } from '../data/appearance';
import {
  HANDBOOK_THEMES,
  HandbookThemeId,
  HANDBOOK_THEME_STORAGE_KEY,
  isValidHandbookTheme,
  loadSavedHandbookTheme,
} from '../data/handbookThemes';
import {
  HANDBOOK_GROUPS,
  HANDBOOK_SECTIONS,
  resolveHandbookTarget,
} from '../data/handbookSections';

export { HANDBOOK_SECTIONS, resolveHandbookTarget };

export interface HandbookCanvasProps {
  anchor?: string;
  onAnchorChange?: (anchor: string) => void;
  paperTheme: PaperThemeId;
  fontTheme: FontThemeId;
  fontSize?: number;
  isImmersive?: boolean;
  onToggleImmersive?: () => void;
}

function getBasePrefix(): string {
  const base = import.meta.env?.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

function buildSectionUrl(sectionId: string, hash: string, fullBook: boolean): string {
  const prefix = getBasePrefix();
  if (fullBook) {
    const targetHash = hash || sectionId;
    return `${prefix}handbook/index.html${targetHash ? `#${encodeURIComponent(targetHash)}` : ''}`;
  }
  return `${prefix}handbook/sections/${encodeURIComponent(sectionId)}.html${hash ? `#${encodeURIComponent(hash)}` : ''}`;
}

export const HandbookCanvas: React.FC<HandbookCanvasProps> = ({
  anchor = '',
  onAnchorChange,
  paperTheme,
  fontTheme,
  fontSize = FONT_SIZE_DEFAULT,
  isImmersive = false,
  onToggleImmersive,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const themeDropdownRef = useRef<HTMLDivElement>(null);

  const initialTarget = useMemo(() => resolveHandbookTarget(anchor), []);
  const [sectionId, setSectionId] = useState<string>(initialTarget.sectionId);
  const [hash, setHash] = useState<string>(initialTarget.hash);
  const [isFullBook, setIsFullBook] = useState<boolean>(false);
  const [stylusActive, setStylusActive] = useState<boolean>(false);
  const [textAnnoCount, setTextAnnoCount] = useState<number>(0);
  const [annoDrawerOpen, setAnnoDrawerOpen] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState<boolean>(false);
  const [handbookTheme, setHandbookTheme] = useState<HandbookThemeId>(() => loadSavedHandbookTheme());
  const [highlightedIdx, setHighlightedIdx] = useState<number>(0);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [iframeSrc, setIframeSrc] = useState<string>(() =>
    buildSectionUrl(initialTarget.sectionId, initialTarget.hash, false)
  );

  const currentThemeMeta = useMemo(
    () => HANDBOOK_THEMES.find((t) => t.id === handbookTheme) || HANDBOOK_THEMES[0],
    [handbookTheme]
  );

  const currentIdx = Math.max(
    0,
    HANDBOOK_SECTIONS.findIndex((s) => s.id === sectionId)
  );
  const currentMeta = HANDBOOK_SECTIONS[currentIdx] || HANDBOOK_SECTIONS[0];

  const groupedSections = useMemo(
    () =>
      HANDBOOK_GROUPS.map((group) => ({
        group,
        items: HANDBOOK_SECTIONS.filter((s) => s.group === group),
      })),
    []
  );

  const postThemeSync = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      const darkNow =
        typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
      const payload = { paperTheme, fontTheme, fontSize, handbookTheme, isDark: darkNow };
      win.postMessage({ type: 'HANDBOOK_THEME_SYNC', ...payload }, '*');
      win.postMessage({ type: 'ECON_THEME_SYNC', ...payload }, '*');
    } catch {
      // Ignore before iframe is ready
    }
  }, [paperTheme, fontTheme, fontSize, handbookTheme]);

  const postScrollTo = useCallback((targetAnchor: string) => {
    if (!targetAnchor) return;
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage({ type: 'HANDBOOK_SCROLL_TO', anchor: targetAnchor }, '*');
      win.postMessage({ type: 'ECON_SCROLL_TO', anchor: targetAnchor }, '*');
    } catch {
      // Ignore cross-origin errors
    }
    try {
      const el = win.document?.getElementById(targetAnchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      // Fallback handled by postMessage listener inside handbook
    }
  }, []);

  const navigateTo = useCallback(
    (nextSectionId: string, nextHash = '', forceFull?: boolean) => {
      const useFull = forceFull ?? isFullBook;
      const changedDoc = useFull !== isFullBook || nextSectionId !== sectionId;
      setSectionId(nextSectionId);
      setHash(nextHash);
      onAnchorChange?.(nextHash || nextSectionId);

      if (useFull && !changedDoc) {
        postScrollTo(nextHash || nextSectionId);
        return;
      }

      if (!useFull && !changedDoc && nextHash) {
        postScrollTo(nextHash);
        return;
      }

      if (changedDoc || useFull !== isFullBook) {
        setLoaded(false);
        setTextAnnoCount(0);
        setAnnoDrawerOpen(false);
        setIframeSrc(buildSectionUrl(nextSectionId, nextHash, useFull));
      }
    },
    [isFullBook, sectionId, onAnchorChange, postScrollTo]
  );

  // React to external anchor prop changes (e.g. from LeftSidebar or card footer "直达讲义")
  useEffect(() => {
    if (!anchor) return;
    const target = resolveHandbookTarget(anchor);
    if (isFullBook) {
      setSectionId(target.sectionId);
      setHash(target.hash);
      if (loaded) postScrollTo(target.hash || target.sectionId);
      return;
    }
    if (target.sectionId !== sectionId) {
      setLoaded(false);
      setTextAnnoCount(0);
      setAnnoDrawerOpen(false);
      setSectionId(target.sectionId);
      setHash(target.hash);
      setIframeSrc(buildSectionUrl(target.sectionId, target.hash, false));
    } else if (target.hash !== hash) {
      setHash(target.hash);
      if (loaded && target.hash) postScrollTo(target.hash);
    }
  }, [anchor, isFullBook, sectionId, hash, loaded, postScrollTo]);

  // Theme sync on paperTheme / fontTheme / fontSize / handbookTheme change
  useEffect(() => {
    if (loaded) postThemeSync();
  }, [loaded, paperTheme, fontTheme, fontSize, handbookTheme, postThemeSync]);

  // Persist handbook theme selection
  const handleSelectHandbookTheme = useCallback((nextId: HandbookThemeId) => {
    setHandbookTheme(nextId);
    setThemeMenuOpen(false);
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(HANDBOOK_THEME_STORAGE_KEY, nextId);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Observe <html> dark mode class toggle
  useEffect(() => {
    if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;
    const observer = new MutationObserver(() => {
      if (loaded) postThemeSync();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [loaded, postThemeSync]);

  // Listen for prev/next HANDBOOK_NAV messages posted by section HTML buttons
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onMessage = (e: MessageEvent) => {
      const data = e.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'HANDBOOK_NAV' && typeof data.sectionId === 'string') {
        const target = resolveHandbookTarget(data.sectionId);
        navigateTo(target.sectionId, target.hash, false);
      } else if (data.type === 'HANDBOOK_STYLUS_STATE' && typeof data.active === 'boolean') {
        setStylusActive(data.active);
      } else if (data.type === 'HANDBOOK_ANNO_STATE') {
        if (typeof data.count === 'number') setTextAnnoCount(data.count);
        if (typeof data.drawerOpen === 'boolean') setAnnoDrawerOpen(data.drawerOpen);
      } else if (data.type === 'HANDBOOK_THEME_CHANGED' && isValidHandbookTheme(data.handbookTheme)) {
        setHandbookTheme(data.handbookTheme);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [navigateTo]);

  // Custom dropdown outside click & keyboard navigation
  useEffect(() => {
    if (!menuOpen) return;
    setHighlightedIdx(currentIdx);

    const handlePointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIdx((prev) => (prev + 1) % HANDBOOK_SECTIONS.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIdx((prev) => (prev - 1 + HANDBOOK_SECTIONS.length) % HANDBOOK_SECTIONS.length);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const chosen = HANDBOOK_SECTIONS[highlightedIdx];
        if (chosen) {
          navigateTo(chosen.id, '');
          setMenuOpen(false);
        }
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, currentIdx, highlightedIdx, navigateTo]);

  // Theme dropdown outside click & Escape
  useEffect(() => {
    if (!themeMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [themeMenuOpen]);

  // Keyboard shortcut: F toggles immersive reading mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (menuOpen || themeMenuOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey && onToggleImmersive) {
        e.preventDefault();
        onToggleImmersive();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, themeMenuOpen, onToggleImmersive]);

  const handleToggleFullBook = () => {
    const nextFull = !isFullBook;
    setIsFullBook(nextFull);
    setLoaded(false);
    setTextAnnoCount(0);
    setAnnoDrawerOpen(false);
    setIframeSrc(buildSectionUrl(sectionId, hash, nextFull));
  };

  const handlePrev = () => {
    if (currentIdx <= 0) return;
    navigateTo(HANDBOOK_SECTIONS[currentIdx - 1].id, '');
  };

  const handleNext = () => {
    if (currentIdx >= HANDBOOK_SECTIONS.length - 1) return;
    navigateTo(HANDBOOK_SECTIONS[currentIdx + 1].id, '');
  };

  const postStylusToggle = useCallback((active: boolean) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage({ type: 'HANDBOOK_STYLUS_TOGGLE', active }, '*');
    } catch {
      // Ignore before iframe is ready
    }
  }, []);

  const handleToggleStylus = () => {
    const next = !stylusActive;
    setStylusActive(next);
    postStylusToggle(next);
  };

  const handleToggleAnnoDrawer = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage({ type: 'HANDBOOK_ANNO_DRAWER_TOGGLE' }, '*');
    } catch {
      // Ignore before iframe is ready
    }
  };

  const handleIframeLoad = () => {
    setLoaded(true);
    postThemeSync();
    if (stylusActive) {
      setTimeout(() => postStylusToggle(true), 120);
    }
    if (isFullBook) {
      setTimeout(() => postScrollTo(hash || sectionId), 100);
    } else if (hash) {
      setTimeout(() => postScrollTo(hash), 100);
    }
  };

  const handlePrint = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) {
      window.open(iframeSrc, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      win.focus();
      win.print();
    } catch {
      window.open(iframeSrc, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 bg-transparent overflow-hidden">
      {/* Single unified, zero-scroll toolbar */}
      <div className="shrink-0 px-2 sm:px-4 py-1.5 paper-chrome-surface border-b border-[var(--paper-border)] flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Left: Custom grouped chapter selector + Prev/Next */}
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 flex-1">
          <div ref={dropdownRef} className="relative min-w-0 flex-1 max-w-[260px]">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              aria-label="选择讲义章节"
              onClick={() => {
                setThemeMenuOpen(false);
                setMenuOpen((prev) => !prev);
              }}
              className="paper-btn w-full justify-between"
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <span className="font-mono text-[10px] font-bold px-1 py-0.5 rounded bg-teal-500/12 text-teal-700 dark:text-teal-300 shrink-0 leading-none">
                  {currentMeta.badge}
                </span>
                <span className="truncate">{currentMeta.label}</span>
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 opacity-60 transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {menuOpen && (
              <div
                role="listbox"
                aria-label="讲义章节目录"
                className="paper-popover absolute left-0 mt-1.5 z-50 w-72 max-w-[calc(100vw-3.5rem)] max-h-[70vh] overflow-y-auto overscroll-contain rounded-xl bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#1b1916] border border-[var(--paper-border,rgba(162,142,112,0.45))] shadow-2xl p-1.5 space-y-1.5"
              >
                {groupedSections.map(({ group, items }) => (
                  <div key={group} className="space-y-0.5">
                    <div className="px-2 pt-1 pb-0.5 text-[10px] font-bold tracking-wide text-stone-500 dark:text-stone-400">
                      {group}
                    </div>
                    {items.map((item) => {
                      const flatIdx = HANDBOOK_SECTIONS.findIndex((s) => s.id === item.id);
                      const isSelected = item.id === sectionId;
                      const isHighlighted = flatIdx === highlightedIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setHighlightedIdx(flatIdx)}
                          onClick={() => {
                            navigateTo(item.id, '');
                            setMenuOpen(false);
                          }}
                          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-left cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-teal-500/12 dark:bg-teal-500/20 text-teal-800 dark:text-teal-200 font-bold'
                              : isHighlighted
                              ? 'bg-stone-200/60 dark:bg-stone-800/80 text-stone-900 dark:text-stone-100'
                              : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-stone-800/60'
                          }`}
                        >
                          <span
                            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 leading-none ${
                              isSelected
                                ? 'bg-teal-600/15 text-teal-700 dark:text-teal-300'
                                : 'bg-stone-200/70 dark:bg-stone-800 text-stone-500 dark:text-stone-400'
                            }`}
                          >
                            {item.badge}
                          </span>
                          <span className="flex-1 truncate">{item.label}</span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIdx <= 0}
            aria-label="上一节"
            title="上一节"
            className="paper-btn-icon shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <span className="hidden sm:inline-flex text-[11px] font-mono font-semibold text-stone-600 dark:text-stone-400 tabular-nums px-0.5 shrink-0">
            {currentIdx + 1} / {HANDBOOK_SECTIONS.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            disabled={currentIdx >= HANDBOOK_SECTIONS.length - 1}
            aria-label="下一节"
            title="下一节"
            className="paper-btn-icon shrink-0"
          >
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Right: Theme dropdown, Stylus toggle, Full-book toggle, Immersive, Print, Open in new tab */}
        <div className="flex items-center gap-1 shrink-0">
          <div ref={themeDropdownRef} className="relative shrink-0">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
              aria-label="切换讲义主题"
              title={`当前讲义主题：${currentThemeMeta.name}（点击切换）`}
              onClick={() => {
                setMenuOpen(false);
                setThemeMenuOpen((prev) => !prev);
              }}
              className={`paper-btn paper-btn-compact w-7 lg:w-auto px-0 lg:px-2 shrink-0${
                themeMenuOpen ? ' is-active' : ''
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/20 dark:border-white/25 shrink-0"
                style={{ backgroundColor: currentThemeMeta.swatches[1] || currentThemeMeta.swatches[0] }}
                aria-hidden="true"
              />
              <span className="hidden lg:inline">主题 · {currentThemeMeta.shortName}</span>
            </button>

            {themeMenuOpen && (
              <div
                role="menu"
                aria-label="选择讲义主题"
                className="paper-popover absolute right-0 mt-1.5 z-50 w-72 max-w-[calc(100vw-1.5rem)] rounded-xl bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#1b1916] border border-[var(--paper-border,rgba(162,142,112,0.45))] shadow-2xl p-1.5 space-y-0.5"
              >
                <div className="px-2 pt-1 pb-1 text-[10px] font-bold tracking-wide text-stone-500 dark:text-stone-400">
                  讲义配色风格（纸张与字体在顶部自由搭配）
                </div>
                {HANDBOOK_THEMES.map((theme) => {
                  const isSelected = theme.id === handbookTheme;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectHandbookTheme(theme.id)}
                      className={`w-full flex flex-col gap-0.5 px-2.5 py-2 rounded-lg text-left cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-amber-500/12 dark:bg-amber-400/15 ring-1 ring-amber-600/40 dark:ring-amber-400/40'
                          : 'hover:bg-stone-200/60 dark:hover:bg-stone-800/70'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2 w-full">
                        <span className="flex items-center gap-1.5 min-w-0">
                          <span className="text-xs font-bold text-stone-900 dark:text-stone-100 whitespace-nowrap">
                            {theme.name}
                          </span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-stone-200/80 dark:bg-stone-800 text-stone-600 dark:text-stone-300 leading-none shrink-0">
                            {theme.tag}
                          </span>
                          <span className="inline-flex items-center gap-0.5 shrink-0" aria-hidden="true">
                            {theme.swatches.map((c, i) => (
                              <span
                                key={`${theme.id}-${i}`}
                                className="w-2 h-2 rounded-full border border-black/15 dark:border-white/20"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </span>
                        </span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
                        {theme.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleAnnoDrawer}
            aria-label={annoDrawerOpen ? '收起划词批注清单' : '打开划词批注清单'}
            aria-pressed={annoDrawerOpen}
            title="划词批注清单：拖选正文即可柔彩高亮、下划线、圈词或写右侧眉批"
            data-tone="amber"
            className={`paper-btn paper-btn-compact w-7 lg:w-auto px-0 lg:px-2 shrink-0${
              annoDrawerOpen ? ' is-active' : ''
            }`}
          >
            <Highlighter className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">
              划词{textAnnoCount > 0 ? ` (${textAnnoCount})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={handleToggleStylus}
            aria-label={stylusActive ? '关闭手写批注' : '开启手写批注'}
            aria-pressed={stylusActive}
            title={stylusActive ? '关闭讲义手写批注' : '开启讲义手写批注（仅本地保存）'}
            data-tone="rose"
            className={`paper-btn paper-btn-compact w-7 lg:w-auto px-0 lg:px-2 shrink-0${
              stylusActive ? ' is-active' : ''
            }`}
          >
            <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">{stylusActive ? '批注中' : '批注'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleFullBook}
            aria-label={isFullBook ? '切回分章阅读' : '切换整本模式'}
            aria-pressed={isFullBook}
            title={isFullBook ? '当前整本模式（点击切回分章阅读）' : '切换到整本模式（含搜索与目录）'}
            data-tone="teal"
            className={`paper-btn paper-btn-compact w-7 lg:w-auto px-0 lg:px-2 shrink-0${
              isFullBook ? ' is-active' : ''
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">{isFullBook ? '分章' : '整本'}</span>
          </button>

          {onToggleImmersive && (
            <button
              type="button"
              onClick={onToggleImmersive}
              aria-label={isImmersive ? '退出沉浸阅读' : '沉浸阅读 (F)'}
              aria-pressed={isImmersive}
              title={isImmersive ? '退出沉浸阅读 (F)' : '沉浸阅读 (F)'}
              data-tone="blue"
              className={`paper-btn paper-btn-compact w-7 lg:w-auto px-0 lg:px-2 shrink-0${
                isImmersive ? ' is-active' : ''
              }`}
            >
              {isImmersive ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">{isImmersive ? '退出沉浸' : '沉浸'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handlePrint}
            aria-label="打印或保存 PDF"
            title={isFullBook ? '打印整本或另存为 PDF' : '打印当前章节或另存为 PDF'}
            className="paper-btn paper-btn-compact w-7 lg:w-auto px-0 lg:px-2 shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">打印</span>
          </button>

          <a
            href={iframeSrc}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="新窗口打开讲义"
            title="新窗口打开当前讲义"
            className="paper-btn paper-btn-compact w-7 lg:w-auto px-0 lg:px-2 shrink-0 no-underline"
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
            <span>{isFullBook ? '正在加载整本讲义…' : `正在加载「${currentMeta.shortLabel}」…`}</span>
          </div>
        )}
        <iframe
          key={iframeSrc}
          ref={iframeRef}
          src={iframeSrc}
          title={isFullBook ? '计量经济学全本零基础讲义' : `计量经济学讲义 · ${currentMeta.label}`}
          onLoad={handleIframeLoad}
          className="w-full h-full border-0 block bg-[var(--paper-surface,#f9f5eb)] dark:bg-[#191815]"
        />
      </div>
    </div>
  );
};
