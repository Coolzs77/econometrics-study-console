// Local-only hand-drawn stylus annotation persistence (intentionally excluded from dweet.cc cloud sync)

export type StylusTool = 'pen' | 'highlighter' | 'eraser';

export interface NormalizedStrokePoint {
  rx: number; // relative x in [0, 1]
  ry: number; // relative y in [0, 1]
  p?: number; // optional pointer pressure
}

export interface StylusStroke {
  tool: 'pen' | 'highlighter';
  color: string;
  width: number; // stroke width in CSS px at standard width
  points: NormalizedStrokePoint[];
}

const STORAGE_PREFIX = 'econ_stylus_v1:';
const MAX_POINTS_PER_STROKE = 600;
const MAX_STROKES_PER_SCOPE = 200;

function hasLocalStorage(): boolean {
  return (
    typeof localStorage !== 'undefined' &&
    typeof localStorage.getItem === 'function' &&
    typeof localStorage.setItem === 'function' &&
    typeof localStorage.removeItem === 'function'
  );
}

function getKey(scopeKey: string): string {
  return `${STORAGE_PREFIX}${scopeKey}`;
}

function roundCoord(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function sanitizeStrokes(raw: unknown): StylusStroke[] {
  if (!Array.isArray(raw)) return [];
  const out: StylusStroke[] = [];
  for (const item of raw.slice(-MAX_STROKES_PER_SCOPE)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Partial<StylusStroke>;
    const tool = obj.tool === 'highlighter' ? 'highlighter' : 'pen';
    const color = typeof obj.color === 'string' && obj.color.trim() ? obj.color : '#dc2626';
    const width = Number.isFinite(obj.width) && (obj.width as number) > 0 ? Number(obj.width) : tool === 'highlighter' ? 16 : 2;
    if (!Array.isArray(obj.points) || obj.points.length < 1) continue;
    const pts: NormalizedStrokePoint[] = [];
    for (const pt of obj.points.slice(0, MAX_POINTS_PER_STROKE)) {
      if (!pt || typeof pt !== 'object') continue;
      const rx = Number((pt as NormalizedStrokePoint).rx);
      const ry = Number((pt as NormalizedStrokePoint).ry);
      if (!Number.isFinite(rx) || !Number.isFinite(ry)) continue;
      const cleanPt: NormalizedStrokePoint = {
        rx: roundCoord(Math.min(1.05, Math.max(-0.05, rx))),
        ry: roundCoord(Math.min(1.05, Math.max(-0.05, ry))),
      };
      const pr = Number((pt as NormalizedStrokePoint).p);
      if (Number.isFinite(pr) && pr > 0) {
        cleanPt.p = Math.round(pr * 100) / 100;
      }
      pts.push(cleanPt);
    }
    if (pts.length > 0) {
      out.push({ tool, color, width, points: pts });
    }
  }
  return out;
}

export function loadAnnotations(scopeKey: string): StylusStroke[] {
  if (!scopeKey || !hasLocalStorage()) return [];
  try {
    const raw = localStorage.getItem(getKey(scopeKey));
    if (!raw) return [];
    return sanitizeStrokes(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveAnnotations(scopeKey: string, strokes: StylusStroke[]): boolean {
  if (!scopeKey || !hasLocalStorage()) return false;
  try {
    const clean = sanitizeStrokes(strokes);
    if (clean.length === 0) {
      localStorage.removeItem(getKey(scopeKey));
      return true;
    }
    const serialized = JSON.stringify(clean);
    // Soft quota guard: skip writing single massive payload > 350 KB
    if (serialized.length > 350 * 1024) {
      return false;
    }
    localStorage.setItem(getKey(scopeKey), serialized);
    return true;
  } catch {
    return false;
  }
}

export function clearAnnotations(scopeKey: string): void {
  if (!scopeKey || !hasLocalStorage()) return;
  try {
    localStorage.removeItem(getKey(scopeKey));
  } catch {
    // Ignore storage errors
  }
}

export function hasAnnotations(scopeKey: string): boolean {
  if (!scopeKey || !hasLocalStorage()) return false;
  try {
    const raw = localStorage.getItem(getKey(scopeKey));
    return Boolean(raw && raw !== '[]');
  } catch {
    return false;
  }
}
