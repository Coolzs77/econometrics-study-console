import { ChapterMeta } from './types';

// 严格对齐西北农林科技大学白秀广教授《计量经济学》第 1–8 章教学大纲
export const chaptersMeta: ChapterMeta[] = [
  {
    id: 1,
    title: '第一章 绪论',
    totalQuestions: 6,
    totalPoints: 20,
    sections: [
      { id: '1.1', title: '第一节 计量经济学概述与模型要素', questionCount: 3, points: 10 },
      { id: '1.2', title: '第二节 变量、数据类型与建模步骤', questionCount: 3, points: 10 },
    ],
  },
  {
    id: 2,
    title: '第二章 一元线性回归模型',
    totalQuestions: 12,
    totalPoints: 42,
    sections: [
      { id: '2.1', title: '第一节 总体回归、样本回归与古典假定', questionCount: 4, points: 14 },
      { id: '2.2', title: '第二节 OLS 估计、BLUE 证明与拟合优度', questionCount: 4, points: 14 },
      { id: '2.3', title: '第三节 显著性检验、置信区间与预测', questionCount: 4, points: 14 },
    ],
  },
  {
    id: 3,
    title: '第三章 多元线性回归模型',
    totalQuestions: 9,
    totalPoints: 32,
    sections: [
      { id: '3.1', title: '第一节 模型设定、矩阵 OLS 与自由度', questionCount: 3, points: 11 },
      { id: '3.2', title: '第二节 调整可决系数、t/F 检验与受约束回归', questionCount: 4, points: 14 },
      { id: '3.3', title: '第三节 多元回归预测与偏回归系数解释', questionCount: 2, points: 7 },
    ],
  },
  {
    id: 4,
    title: '第四章 非线性回归模型的线性化',
    totalQuestions: 5,
    totalPoints: 18,
    sections: [
      { id: '4.1', title: '第一节 双对数、半对数、倒数与多项式模型', questionCount: 3, points: 11 },
      { id: '4.2', title: '第二节 弹性/半弹性解释与拐点计算', questionCount: 2, points: 7 },
    ],
  },
  {
    id: 5,
    title: '第五章 异方差性',
    totalQuestions: 7,
    totalPoints: 25,
    sections: [
      { id: '5.1', title: '第一节 异方差来源、后果与检验方法', questionCount: 4, points: 14 },
      { id: '5.2', title: '第二节 WLS、FGLS 与 White 稳健标准误', questionCount: 3, points: 11 },
    ],
  },
  {
    id: 6,
    title: '第六章 序列相关性（自相关）',
    totalQuestions: 7,
    totalPoints: 25,
    sections: [
      { id: '6.1', title: '第一节 自相关来源、后果与 DW/BG 检验', questionCount: 4, points: 14 },
      { id: '6.2', title: '第二节 广义差分、C-O 迭代与 HAC 矫正', questionCount: 3, points: 11 },
    ],
  },
  {
    id: 7,
    title: '第七章 多重共线性',
    totalQuestions: 5,
    totalPoints: 18,
    sections: [
      { id: '7.1', title: '第一节 产生原因、OLS 后果与 VIF 诊断', questionCount: 3, points: 11 },
      { id: '7.2', title: '第二节 缓解与修正多重共线性的方法', questionCount: 2, points: 7 },
    ],
  },
  {
    id: 8,
    title: '第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）',
    totalQuestions: 13,
    totalPoints: 46,
    sections: [
      { id: '8.1', title: '第一节 随机解释变量、内生性与 IV/2SLS', questionCount: 4, points: 14 },
      { id: '8.2', title: '第二节 滞后变量模型与 Koyck 变换', questionCount: 3, points: 11 },
      { id: '8.3', title: '第三节 虚拟变量设定、陷阱与换基准组', questionCount: 3, points: 11 },
      { id: '8.4', title: '第四节 时间变量、平稳性、单位根与伪回归', questionCount: 3, points: 10 },
    ],
  },
];

export default chaptersMeta;
