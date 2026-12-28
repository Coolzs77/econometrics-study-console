export interface HandbookSectionMeta {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  group: '导读' | '第一卷 零基础8章' | '第二卷 专题与题型' | '第三卷 复习与真题';
}

export const HANDBOOK_GROUPS: HandbookSectionMeta['group'][] = [
  '导读',
  '第一卷 零基础8章',
  '第二卷 专题与题型',
  '第三卷 复习与真题',
];

export const HANDBOOK_SECTIONS: HandbookSectionMeta[] = [
  { id: 'intro', label: '讲义导读与学习路径', shortLabel: '导读', badge: '序', group: '导读' },
  { id: 'ch1', label: '第一章 绪论', shortLabel: '绪论', badge: '01', group: '第一卷 零基础8章' },
  { id: 'ch2', label: '第二章 一元线性回归模型', shortLabel: '一元回归', badge: '02', group: '第一卷 零基础8章' },
  { id: 'ch3', label: '第三章 多元线性回归模型', shortLabel: '多元回归', badge: '03', group: '第一卷 零基础8章' },
  { id: 'ch4', label: '第四章 非线性回归模型的线性化', shortLabel: '非线性', badge: '04', group: '第一卷 零基础8章' },
  { id: 'ch5', label: '第五章 异方差性', shortLabel: '异方差', badge: '05', group: '第一卷 零基础8章' },
  { id: 'ch6', label: '第六章 序列相关性（自相关）', shortLabel: '自相关', badge: '06', group: '第一卷 零基础8章' },
  { id: 'ch7', label: '第七章 多重共线性', shortLabel: '共线性', badge: '07', group: '第一卷 零基础8章' },
  { id: 'ch8', label: '第八章 特殊解释变量', shortLabel: '特殊变量', badge: '08', group: '第一卷 零基础8章' },
  { id: 'eviews', label: '专题 A：EViews 回归表逐行拆解', shortLabel: 'EViews读表', badge: 'A', group: '第二卷 专题与题型' },
  { id: 'types', label: '专题 B：全 9 大题型保姆级解法', shortLabel: '9大题型', badge: 'B', group: '第二卷 专题与题型' },
  { id: 'cases', label: '老师精选 5 大计量案例', shortLabel: '5大案例', badge: '案', group: '第二卷 专题与题型' },
  { id: 'bank-summary', label: '第一部分 复习总结', shortLabel: '复习总结', badge: '总', group: '第三卷 复习与真题' },
  { id: 'bank-quizzes', label: '第二部分 复习题与试题一至九', shortLabel: '复习试题', badge: '练', group: '第三卷 复习与真题' },
  { id: 'bank-finals', label: '2019–2020 与 2022–2023 期末真题', shortLabel: '期末真题', badge: '真', group: '第三卷 复习与真题' },
];

const SECTION_ID_SET = new Set(HANDBOOK_SECTIONS.map((s) => s.id));

/**
 * 将任意讲义锚点（如 sec8_1 / type3 / case2 / paper-2022 / bank）解析为对应的独立章节文件 ID 与内部 hash。
 */
export function resolveHandbookTarget(anchor?: string): { sectionId: string; hash: string } {
  const raw = (anchor || '').replace(/^#/, '').trim();
  if (!raw) return { sectionId: 'ch1', hash: '' };
  if (SECTION_ID_SET.has(raw)) return { sectionId: raw, hash: '' };
  if (/^sec8_[1-4]$/.test(raw)) return { sectionId: 'ch8', hash: raw };
  if (/^type[1-9]$/.test(raw)) return { sectionId: 'types', hash: raw };
  if (/^case[1-5]$/.test(raw)) return { sectionId: 'cases', hash: raw };
  if (raw === 'bank') return { sectionId: 'bank-summary', hash: '' };
  if (raw === 'bank-papers' || raw === 'paper-r1' || /^paper-[1-9]$/.test(raw)) {
    return { sectionId: 'bank-quizzes', hash: raw };
  }
  if (raw === 'paper-2019' || raw === 'paper-2022') {
    return { sectionId: 'bank-finals', hash: raw };
  }
  return { sectionId: 'ch1', hash: '' };
}
