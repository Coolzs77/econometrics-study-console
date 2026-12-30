export type HandbookThemeId =
  | 'hobonichi'
  | 'washi'
  | 'minimal'
  | 'mildliner'
  | 'classic10';

export const DEFAULT_HANDBOOK_THEME: HandbookThemeId = 'hobonichi';
export const HANDBOOK_THEME_STORAGE_KEY = 'study_handbook_theme_v1';

export interface HandbookThemeMeta {
  id: HandbookThemeId;
  name: string;
  shortName: string;
  tag: string;
  desc: string;
  swatches: string[];
}

export const HANDBOOK_THEMES: HandbookThemeMeta[] = [
  {
    id: 'hobonichi',
    name: 'ほぼ日手账',
    shortName: '手账',
    tag: '默认',
    desc: '砖红点缀 + 暖粉左线胶囊边注 + 温柔彩笔底涂（自由搭配 9 种纸张与 7 种字体）',
    swatches: ['#c05a46', '#f9db6d', '#98cad8', '#eb988a'],
  },
  {
    id: 'washi',
    name: '和纸胶带',
    shortName: '胶带',
    tag: '手账',
    desc: '顶部斜条纹和纸胶带 + 贴胶淡黄便利贴 + 温柔彩笔底涂（自由搭配 9 种纸张与 7 种字体）',
    swatches: ['#d97a66', '#fef6d8', '#a8d4ee', '#f7b2a2'],
  },
  {
    id: 'minimal',
    name: '学术极简',
    shortName: '极简',
    tag: '红绿蓝3色',
    desc: '零荧光底块，严格红 / 绿 / 蓝三色墨水划重点（自由搭配 9 种纸张与 7 种字体）',
    swatches: ['#1d4ed8', '#047857', '#b91c1c'],
  },
  {
    id: 'mildliner',
    name: '斑马划线',
    shortName: '划线',
    tag: '5色',
    desc: 'Zebra Mildliner 柔色半高荧光底涂（自由搭配 9 种纸张与 7 种字体）',
    swatches: ['#f6df74', '#a9c8e8', '#f2aeae', '#a8d8b9', '#d2bce8'],
  },
  {
    id: 'classic10',
    name: '经典十色',
    shortName: '十色',
    tag: '10色',
    desc: '保留原版 5 底色 + 5 字色语义高亮（自由搭配 9 种纸张与 7 种字体）',
    swatches: ['#fef08a', '#dbeafe', '#fee2e2', '#dcfce7', '#f3e8ff'],
  },
];

export function isValidHandbookTheme(val: unknown): val is HandbookThemeId {
  return (
    val === 'hobonichi' ||
    val === 'washi' ||
    val === 'minimal' ||
    val === 'mildliner' ||
    val === 'classic10'
  );
}

export function loadSavedHandbookTheme(): HandbookThemeId {
  if (typeof window === 'undefined') return DEFAULT_HANDBOOK_THEME;
  try {
    const raw = window.localStorage.getItem(HANDBOOK_THEME_STORAGE_KEY);
    if (isValidHandbookTheme(raw)) return raw;
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return DEFAULT_HANDBOOK_THEME;
}
