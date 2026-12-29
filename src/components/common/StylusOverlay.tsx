import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  PenTool,
  Highlighter,
  Eraser,
  Undo2,
  Trash2,
  X,
} from 'lucide-react';
import {
  StylusStroke,
  StylusTool,
  NormalizedStrokePoint,
  loadAnnotations,
  saveAnnotations,
  clearAnnotations,
} from '../../services/annotationStorage';

const INK_COLORS = [
  { hex: '#dc2626', label: '红墨' },
  { hex: '#2563eb', label: '蓝墨' },
  { hex: '#059669', label: '绿墨' },
  { hex: '#d97706', label: '琥珀' },
  { hex: '#1e293b', label: '深墨' },
] as const;

const PEN_WIDTHS = [
  { value: 2, label: '细' },
  { value: 3.6, label: '中' },
] as const;

export interface StylusOverlayProps {
  scopeKey: string;
  children: React.ReactNode;
  className?: string;
  headerLeft?: React.ReactNode;
  headerRightExtra?: React.ReactNode;
}

function renderStroke(
  ctx: CanvasRenderingContext2D,
  stroke: StylusStroke,
  w: number,
  h: number
) {
  const pts = stroke.points;
  if (!pts || pts.length === 0) return;

  ctx.save();
  ctx.lineCap = stroke.tool === 'highlighter' ? 'square' : 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = stroke.color;
  ctx.lineWidth = stroke.width;
  if (stroke.tool === 'highlighter') {
    ctx.globalAlpha = 0.34;
    ctx.globalCompositeOperation = 'multiply';
  } else {
    ctx.globalAlpha = 0.92;
  }

  if (pts.length === 1) {
    ctx.fillStyle = stroke.color;
    ctx.beginPath();
    ctx.arc(pts[0].rx * w, pts[0].ry * h, stroke.width / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(pts[0].rx * w, pts[0].ry * h);
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const midX = ((prev.rx + curr.rx) / 2) * w;
    const midY = ((prev.ry + curr.ry) / 2) * h;
    ctx.quadraticCurveTo(prev.rx * w, prev.ry * h, midX, midY);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last.rx * w, last.ry * h);
  ctx.stroke();
  ctx.restore();
}

/**
 * 纯净覆层手写批注容器（无文字小纸条弹窗）：
 * - 默认折叠为右上角极简「批注」笔形按钮（有笔迹时显示小红点）
 * - 激活后展开单行工具栏：普通画笔（细/中）/ 荧光高亮笔 / 橡皮擦 / 5 色墨水 / 撤销 / 清空 / 退出
 * - Pointer Events 兼容鼠标、触屏与平板手写笔；归一化坐标 (rx, ry) + ResizeObserver 自适应重绘
 * - 本地按 scopeKey 持久化，不写入云端同步
 */
export const StylusOverlay: React.FC<StylusOverlayProps> = ({
  scopeKey,
  children,
  className = '',
  headerLeft,
  headerRightExtra,
}) => {
  const [isActive, setIsActive] = useState(false);
  const [tool, setTool] = useState<StylusTool>('pen');
  const [color, setColor] = useState<string>('#dc2626');
  const [penWidth, setPenWidth] = useState<number>(2);
  const [strokes, setStrokes] = useState<StylusStroke[]>(() => loadAnnotations(scopeKey));
  const [history, setHistory] = useState<StylusStroke[][]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef<boolean>(false);
  const activeStrokeRef = useRef<StylusStroke | null>(null);
  const strokesRef = useRef<StylusStroke[]>(strokes);
  strokesRef.current = strokes;

  // Reload annotations when scopeKey changes
  useEffect(() => {
    const loaded = loadAnnotations(scopeKey);
    setStrokes(loaded);
    strokesRef.current = loaded;
    setHistory([]);
    drawingRef.current = false;
    activeStrokeRef.current = null;
  }, [scopeKey]);

  const hasInkRef = useRef<boolean>(strokes.length > 0);
  hasInkRef.current = strokes.length > 0;
  const isActiveRef = useRef<boolean>(isActive);
  isActiveRef.current = isActive;

  const redraw = useCallback((forceClear = false) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const hasContent = hasInkRef.current || Boolean(activeStrokeRef.current);
    if (!hasContent && !isActiveRef.current && !forceClear) {
      return;
    }

    const width = container.offsetWidth;
    const height = container.offsetHeight;
    if (width <= 0 || height <= 0) return;

    const rawDpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const maxBufferH = 16384;
    const effDpr = height * rawDpr > maxBufferH ? Math.max(0.25, maxBufferH / height) : rawDpr;
    const targetW = Math.max(1, Math.round(width * effDpr));
    const targetH = Math.max(1, Math.min(maxBufferH, Math.round(height * effDpr)));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(effDpr, 0, 0, effDpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (!hasContent) return;

    for (const s of strokesRef.current) {
      renderStroke(ctx, s, width, height);
    }
    if (activeStrokeRef.current) {
      renderStroke(ctx, activeStrokeRef.current, width, height);
    }
  }, []);

  // Redraw when strokes or active state change
  useEffect(() => {
    redraw(strokes.length === 0);
  }, [strokes, isActive, redraw]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => redraw());
      observer.observe(container);
    }
    const onResize = () => redraw();
    window.addEventListener('resize', onResize);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [redraw]);

  const getNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): NormalizedStrokePoint | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      rx: (e.clientX - rect.left) / rect.width,
      ry: (e.clientY - rect.top) / rect.height,
      p: e.pressure && e.pressure > 0 ? e.pressure : undefined,
    };
  };

  const eraseAt = (pt: NormalizedStrokePoint) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const radius = 20;
    const px = pt.rx * rect.width;
    const py = pt.ry * rect.height;

    const prev = strokesRef.current;
    const next = prev.filter(
      (s) =>
        !s.points.some(
          (p) => Math.hypot(p.rx * rect.width - px, p.ry * rect.height - py) < radius
        )
    );
    if (next.length !== prev.length) {
      setStrokes(next);
      saveAnnotations(scopeKey, next);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isActive) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore unsupported capture
    }

    const pt = getNormalizedPoint(e);
    if (!pt) return;

    if (tool === 'eraser') {
      setHistory((h) => [...h.slice(-19), strokesRef.current]);
      drawingRef.current = true;
      eraseAt(pt);
      return;
    }

    drawingRef.current = true;
    activeStrokeRef.current = {
      tool,
      color,
      width: tool === 'highlighter' ? 16 : penWidth,
      points: [pt],
    };
    redraw();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isActive || !drawingRef.current) return;
    e.preventDefault();
    e.stopPropagation();

    const pt = getNormalizedPoint(e);
    if (!pt) return;

    if (tool === 'eraser') {
      eraseAt(pt);
      return;
    }

    const curr = activeStrokeRef.current;
    if (!curr) return;
    const last = curr.points[curr.points.length - 1];
    if (last && Math.hypot(pt.rx - last.rx, pt.ry - last.ry) < 0.0015) return;
    curr.points.push(pt);
    redraw();
  };

  const finishDrawing = (e?: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (e) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (tool === 'eraser') return;

    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (finished && finished.points.length > 0) {
      const prev = strokesRef.current;
      setHistory((h) => [...h.slice(-19), prev]);
      const next = [...prev, finished];
      setStrokes(next);
      saveAnnotations(scopeKey, next);
    } else {
      redraw();
    }
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setStrokes(prev);
    saveAnnotations(scopeKey, prev);
  };

  const handleClear = () => {
    if (strokes.length === 0) return;
    setHistory((h) => [...h.slice(-19), strokes]);
    setStrokes([]);
    clearAnnotations(scopeKey);
  };

  const hasInk = strokes.length > 0;
  const hasUnifiedHeader = headerLeft !== undefined || headerRightExtra !== undefined;

  const collapsedToggleBtn = (
    <button
      type="button"
      onClick={() => setIsActive(true)}
      aria-label="开启手写批注"
      title="开启手写批注（仅本地保存）"
      className="paper-btn paper-btn-compact relative"
    >
      <PenTool className="w-3 h-3" aria-hidden="true" />
      <span>批注</span>
      {hasInk && (
        <span
          className="w-1.5 h-1.5 rounded-full bg-rose-500"
          aria-label="已有手写笔迹"
        />
      )}
    </button>
  );

  return (
    <div
      ref={containerRef}
      data-stylus-scope={scopeKey}
      className={`relative ${className}`}
    >
      {/* Collapsed toggle button (unified L4 row when header slots provided) or active single-row toolbar */}
      {hasUnifiedHeader ? (
        <>
          {isActive && (
            <div
              data-stylus-toolbar="true"
              onClick={(e) => e.stopPropagation()}
              className="sticky top-1 z-30 flex items-center justify-end gap-1 mb-1.5"
            >
              <div className="flex flex-wrap items-center gap-1 px-2 py-1 rounded-lg bg-[var(--paper-surface,#fbf8f1)]/96 dark:bg-[#1b1916]/96 backdrop-blur-md border border-[var(--paper-border,rgba(162,142,112,0.45))] shadow-sm text-[11px]">
                {/* Pen */}
                <button
                  type="button"
                  onClick={() => setTool('pen')}
                  aria-pressed={tool === 'pen'}
                  title="普通画笔"
                  className={`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                    tool === 'pen'
                      ? 'bg-teal-600 text-white'
                      : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
                  }`}
                >
                  <PenTool className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden sm:inline">画笔</span>
                </button>
                {tool === 'pen' && (
                  <div className="flex items-center gap-0.5 border-r border-[var(--paper-border)] pr-1 mr-0.5">
                    {PEN_WIDTHS.map((w) => (
                      <button
                        key={w.value}
                        type="button"
                        onClick={() => setPenWidth(w.value)}
                        aria-pressed={penWidth === w.value}
                        title={`笔触：${w.label}`}
                        className={`h-6 w-6 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                          penWidth === w.value
                            ? 'bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900'
                            : 'text-stone-500 hover:bg-stone-200/70 dark:hover:bg-stone-800'
                        }`}
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setTool('highlighter')}
                  aria-pressed={tool === 'highlighter'}
                  title="荧光高亮笔"
                  className={`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                    tool === 'highlighter'
                      ? 'bg-amber-500 text-white'
                      : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
                  }`}
                >
                  <Highlighter className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden sm:inline">荧光</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTool('eraser')}
                  aria-pressed={tool === 'eraser'}
                  title="橡皮擦"
                  className={`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                    tool === 'eraser'
                      ? 'bg-rose-600 text-white'
                      : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
                  }`}
                >
                  <Eraser className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden sm:inline">橡皮</span>
                </button>
                {tool !== 'eraser' && (
                  <div className="flex items-center gap-1 px-1 border-x border-[var(--paper-border)]">
                    {INK_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setColor(c.hex)}
                        aria-label={c.label}
                        title={c.label}
                        style={{ backgroundColor: c.hex }}
                        className={`w-3.5 h-3.5 rounded-full border border-black/20 transition-transform cursor-pointer ${
                          color === c.hex ? 'scale-125 ring-2 ring-teal-500 ring-offset-1' : ''
                        }`}
                      />
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  aria-label="撤销上一笔"
                  title="撤销"
                  className="h-6 w-6 rounded-md inline-flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 disabled:opacity-30 transition-colors cursor-pointer"
                >
                  <Undo2 className="w-3 h-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={strokes.length === 0}
                  aria-label="清空批注"
                  title="清空"
                  className="h-6 px-1.5 rounded-md inline-flex items-center gap-0.5 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 disabled:opacity-30 font-semibold transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden sm:inline">清空</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsActive(false)}
                  aria-label="退出批注模式"
                  title="退出批注"
                  className="h-6 px-1.5 rounded-md inline-flex items-center gap-0.5 bg-stone-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-100 hover:bg-stone-300/80 dark:hover:bg-stone-700 font-semibold transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                  <span>退出</span>
                </button>
              </div>
            </div>
          )}
          <div
            data-stylus-toolbar={isActive ? undefined : 'true'}
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 min-h-[28px] pb-2 mb-3 border-b border-dashed border-stone-300/70 dark:border-stone-700/70"
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 text-xs text-stone-600 dark:text-stone-400">
              {headerLeft}
            </div>
            <div className="flex items-center gap-1.5 shrink-0 ml-auto">
              {headerRightExtra}
              {!isActive && collapsedToggleBtn}
            </div>
          </div>
        </>
      ) : (
      <div
        data-stylus-toolbar="true"
        onClick={(e) => e.stopPropagation()}
        className={`flex items-center justify-end gap-1 mb-1.5 ${isActive ? 'sticky top-1 z-30' : 'relative z-20'}`}
      >
        {!isActive ? collapsedToggleBtn : (
          <div className="flex flex-wrap items-center gap-1 px-2 py-1 rounded-lg bg-[var(--paper-surface,#fbf8f1)]/96 dark:bg-[#1b1916]/96 backdrop-blur-md border border-[var(--paper-border,rgba(162,142,112,0.45))] shadow-sm text-[11px]">
            {/* Pen */}
            <button
              type="button"
              onClick={() => setTool('pen')}
              aria-pressed={tool === 'pen'}
              title="普通画笔"
              className={`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                tool === 'pen'
                  ? 'bg-teal-600 text-white'
                  : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
            >
              <PenTool className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">画笔</span>
            </button>

            {/* Pen widths when pen is active */}
            {tool === 'pen' && (
              <div className="flex items-center gap-0.5 border-r border-[var(--paper-border)] pr-1 mr-0.5">
                {PEN_WIDTHS.map((w) => (
                  <button
                    key={w.value}
                    type="button"
                    onClick={() => setPenWidth(w.value)}
                    aria-pressed={penWidth === w.value}
                    title={`笔触：${w.label}`}
                    className={`h-6 w-6 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                      penWidth === w.value
                        ? 'bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900'
                        : 'text-stone-500 hover:bg-stone-200/70 dark:hover:bg-stone-800'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            )}

            {/* Highlighter */}
            <button
              type="button"
              onClick={() => setTool('highlighter')}
              aria-pressed={tool === 'highlighter'}
              title="荧光高亮笔"
              className={`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                tool === 'highlighter'
                  ? 'bg-amber-500 text-white'
                  : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
            >
              <Highlighter className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">荧光</span>
            </button>

            {/* Eraser */}
            <button
              type="button"
              onClick={() => setTool('eraser')}
              aria-pressed={tool === 'eraser'}
              title="橡皮擦"
              className={`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                tool === 'eraser'
                  ? 'bg-rose-600 text-white'
                  : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
            >
              <Eraser className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">橡皮</span>
            </button>

            {/* 5 Ink Colors */}
            {tool !== 'eraser' && (
              <div className="flex items-center gap-1 px-1 border-x border-[var(--paper-border)]">
                {INK_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setColor(c.hex)}
                    aria-label={c.label}
                    title={c.label}
                    style={{ backgroundColor: c.hex }}
                    className={`w-3.5 h-3.5 rounded-full border border-black/20 transition-transform cursor-pointer ${
                      color === c.hex ? 'scale-125 ring-2 ring-teal-500 ring-offset-1' : ''
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Undo */}
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              aria-label="撤销上一笔"
              title="撤销"
              className="h-6 w-6 rounded-md inline-flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 disabled:opacity-30 transition-colors cursor-pointer"
            >
              <Undo2 className="w-3 h-3" aria-hidden="true" />
            </button>

            {/* Clear */}
            <button
              type="button"
              onClick={handleClear}
              disabled={strokes.length === 0}
              aria-label="清空批注"
              title="清空"
              className="h-6 px-1.5 rounded-md inline-flex items-center gap-0.5 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 disabled:opacity-30 font-semibold transition-colors cursor-pointer"
            >
              <Trash2 className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">清空</span>
            </button>

            {/* Exit */}
            <button
              type="button"
              onClick={() => setIsActive(false)}
              aria-label="退出批注模式"
              title="退出批注"
              className="h-6 px-1.5 rounded-md inline-flex items-center gap-0.5 bg-stone-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-100 hover:bg-stone-300/80 dark:hover:bg-stone-700 font-semibold transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" aria-hidden="true" />
              <span>退出</span>
            </button>
          </div>
        )}
      </div>
      )}

      {/* Content Slot */}
      <div className="relative z-10">{children}</div>

      {/* Transparent Overlay Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrawing}
        onPointerCancel={finishDrawing}
        onPointerLeave={finishDrawing}
        style={{
          touchAction: isActive ? 'none' : 'auto',
        }}
        className={`absolute inset-0 w-full h-full z-20 rounded-inherit ${
          isActive
            ? tool === 'eraser'
              ? 'pointer-events-auto cursor-cell'
              : 'pointer-events-auto cursor-crosshair'
            : 'pointer-events-none'
        }`}
      />
    </div>
  );
};
