// 题库来源与讲义锚点映射（用于离线 Markdown 导出与页面标注）

export function stripTrailingPptTag(title: string): string {
  return title
    .replace(/\s*[（(][^()（）]*(?:讲义|课件|p|P|真题|复习|EViews|第\d+周)[^()（）]*[）)]\s*$/, '')
    .trim();
}

export const RECITATION_PPT_REFS: Record<number, string> = {};
export const HOMEWORK_PPT_REFS: Record<number, string> = {};
export const TERM_PPT_REFS: Record<number, string> = {};
export const FILL_PPT_REFS: Record<number, string> = {};
export const CHOICE_PPT_REFS: Record<number, string> = {};
export const CALC_PPT_REFS: Record<number, string> = {};
export const SHORT_PPT_REFS: Record<number, string> = {};
export const ESSAY_PPT_REFS: Record<number, string> = {};
