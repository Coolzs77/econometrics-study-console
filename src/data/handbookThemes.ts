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
    name: 'ほぼ日方格',
    shortName: '方格',
    tag: '手账',
    desc: '暖米 18px 方格纸 + 砖红点缀 + 温柔彩笔底涂（默认）',
    swatches: ['#faf8f2', '#c05a46', '#f9db6d', '#98cad8'],
  },
  {
    id: 'washi',
    name: '暖和纸胶带',
    shortName: '和纸',
    tag: '胶带',
    desc: '暖白横线纸 + 顶部条纹和纸胶带 + 贴胶黄便利贴',
    swatches: ['#fefbf4', '#d97a66', '#fef6d8', '#a8d4ee'],
  },
  {
    id: 'minimal',
    name: '学术极简',
    shortName: '极简',
    tag: '红绿蓝3色',
    desc: '纯白书页 + 衬线标题，零荧光底块，严格红 / 绿 / 蓝三色',
    swatches: ['#ffffff', '#1d4ed8', '#047857', '#b91c1c'],
  },
  {
    id: 'mildliner',
    name: '斑马划线',
    shortName: '划线',
    tag: '5色',
    desc: 'Zebra Mildliner 柔色半高荧光底涂，清爽手写划重点',
    swatches: ['#fcfcfa', '#f6df74', '#a9c8e8', '#a8d8b9', '#d2bce8'],
  },
  {
    id: 'classic10',
    name: '经典十色',
    shortName: '十色',
    tag: '10色',
    desc: '保留原版 5 底色 + 5 字色语义高亮，并跟随控制台纸张切换',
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
