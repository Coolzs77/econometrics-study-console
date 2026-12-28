// 《计量经济学》v2.0 七大题型专项题库与 100 分期末模考组卷引擎
import {
  SingleChoiceQuestion,
  MultiChoiceQuestion,
  CalculationQuestion,
  FillInQuestion,
  ShortAnswerQuestion,
  EssayQuestion,
  ExamPaper,
  TrueFalseQuestion,
  QuestionSourceCategory,
} from './types';
import { terminologyQuestions } from './terminology';

export { terminologyQuestions };
export const trueFalseQuestions: TrueFalseQuestion[] = [];

// ==================== 1. 填空题（40题，1分/题） ====================
export const fillInQuestions: FillInQuestion[] = [
  { id: 1, stem: '“计量经济学”的英文是_____，它是由挪威经济学家弗里希提出，是经济理论、统计学和数学三者的结合。', answers: ['Econometrics', 'econometrics'], points: 1, chapterId: 1, recitationQuestionId: 1, explanation: '2019–2020 期末填空第 1 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末填空第 1 题' },
  { id: 2, stem: '计量经济学是以揭示经济活动中客观存在的_____关系为内容的分支学科。', answers: ['数量', '定量'], points: 1, chapterId: 1, recitationQuestionId: 1, explanation: '2019–2020 期末填空第 1 题 / 试题一第 1 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末填空第 1 题' },
  { id: 3, stem: '计量经济学模型成功的三要素是理论、方法和_____。', answers: ['数据'], points: 1, chapterId: 1, recitationQuestionId: 2, explanation: '第一章核心考点，三者缺一不可。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 4, stem: '样本数据的质量通常从完整性、准确性、可比性和_____四个方面进行评价。', answers: ['一致性'], points: 1, chapterId: 1, recitationQuestionId: 4, explanation: '试题二填空第 1 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题二填空第 1 题' },
  { id: 5, stem: '计量经济模型的检验一般包括_____检验、统计学检验、计量经济学检验和预测检验。', answers: ['经济意义', '经济理论'], points: 1, chapterId: 1, recitationQuestionId: 5, explanation: '2022–2023 期末填空第 1 题。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末填空第 1 题' },
  { id: 6, stem: '选择计量经济模型数学形式的主要依据是_____。', answers: ['经济行为理论', '经济理论'], points: 1, chapterId: 1, recitationQuestionId: 3, explanation: '试题三填空第 3 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题三填空第 3 题' },
  { id: 7, stem: '研究经济问题常用的三类样本数据是时间序列数据、_____数据和面板数据。', answers: ['截面', '横截面'], points: 1, chapterId: 1, recitationQuestionId: 4, explanation: '试题三填空第 4 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题三填空第 4 题' },
  { id: 8, stem: '给定解释变量 \\(X\\) 条件下，被解释变量 \\(Y\\) 的期望的轨迹被称为_____。', answers: ['总体回归线', '总体回归函数'], points: 1, chapterId: 2, recitationQuestionId: 7, explanation: '2019–2020 / 2022–2023 期末填空第 2 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末真题' },
  { id: 9, stem: '对样本数据进行直线拟合得到的轨迹被称为_____。', answers: ['样本回归线', '样本回归函数'], points: 1, chapterId: 2, recitationQuestionId: 7, explanation: '2019–2020 / 2022–2023 期末填空第 2 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末真题' },
  { id: 10, stem: '被解释变量观测值 \\(Y_i\\) 与其回归估计值 \\(\\hat{Y}_i\\) 之间的偏差称为_____。', answers: ['残差', '样本残差'], points: 1, chapterId: 2, recitationQuestionId: 8, explanation: '试题一填空第 2 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题一填空第 2 题' },
  { id: 11, stem: '被解释变量观测值 \\(Y_i\\) 与其总体均值 \\(\\bar{Y}\\) 之离差的平方和称为_____，简记为 TSS。', answers: ['总离差平方和', '总变差', '总体平方和'], points: 1, chapterId: 2, recitationQuestionId: 13, explanation: '试题四 / 复习总结。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题四' },
  { id: 12, stem: '在经典线性回归假设下，普通最小二乘估计量（OLS）具备线性性、无偏性和_____（最小方差性）。', answers: ['有效性', '最优性'], points: 1, chapterId: 2, recitationQuestionId: 12, explanation: '试题一填空第 5 题，合称 BLUE。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题一填空第 5 题' },
  { id: 13, stem: '普通最小二乘估计（OLS）的准则函数是使_____达到最小。', answers: ['残差平方和', '剩余平方和'], points: 1, chapterId: 2, recitationQuestionId: 11, explanation: '数学表达为 \\(\\min \\sum (Y_i - \\hat{Y}_i)^2\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 14, stem: '一元线性回归模型中，随机干扰项方差 \\(\\sigma^2\\) 的无偏估计量 \\(\\hat{\\sigma}^2 = \\frac{\\sum e_i^2}{n - \\_\\_}\\)。', answers: ['2'], points: 1, chapterId: 2, recitationQuestionId: 14, explanation: '扣除截距与斜率 2 个待估参数，自由度为 \\(n - 2\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 15, stem: '在给定显著性水平 \\(\\alpha\\) 下，均值 \\(E(Y \\mid X = X_0)\\) 预测置信区间总是_____个值 \\(Y \\mid X = X_0\\) 预测的置信区间。', answers: ['窄于', '小于', '短于'], points: 1, chapterId: 2, recitationQuestionId: 18, explanation: '2022–2023 期末填空第 5 题；个值预测方差多出一项 \\(\\sigma^2\\)。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末填空第 5 题' },
  { id: 16, stem: '在样本容量一定时，区间预测的置信带宽度在解释变量 \\(X\\) 的_____处最窄，预测精度最高。', answers: ['均值', '平均值'], points: 1, chapterId: 2, recitationQuestionId: 18, explanation: '方差项 \\((X_0 - \\bar{X})^2 / \\sum x_i^2\\) 在 \\(X_0 = \\bar{X}\\) 时取 0。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 17, stem: '对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则回归平方和 ESS 的自由度为_____。', answers: ['3'], points: 1, chapterId: 3, recitationQuestionId: 22, explanation: '2019–2020 / 2022–2023 期末填空第 3 题；ESS 自由度等于解释变量个数 \\(k = 3\\)。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末真题' },
  { id: 18, stem: '对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则残差平方和 RSS 的自由度为_____。', answers: ['16'], points: 1, chapterId: 3, recitationQuestionId: 22, explanation: '2022–2023 期末填空第 3 题；\\(n - k - 1 = 20 - 3 - 1 = 16\\)。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末填空第 3 题' },
  { id: 19, stem: '对于含截距的三元线性回归模型 \\(Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + u\\)，运用 OLS 求得参数估计量的最小样本容量应满足 \\(n \\ge\\)_____。', answers: ['4'], points: 1, chapterId: 3, recitationQuestionId: 21, explanation: '共有 4 个待估参数，至少需要 4 组观测值。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 20, stem: '多元线性回归模型的矩阵 OLS 估计量公式为 \\(\\hat{\\boldsymbol{\\beta}} =\\)_____。', answers: ["(X'X)^(-1)X'Y", '(X^TX)^{-1}X^TY', '(X′X)⁻¹X′Y'], points: 1, chapterId: 3, recitationQuestionId: 20, explanation: '前提是矩阵 \\(X\\) 列满秩（不存在完全多重共线性）。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 21, stem: '对参数施加若干个线性约束条件的计量经济模型，一般被称为_____。', answers: ['受约束回归', '受约束回归模型', '受约束模型'], points: 1, chapterId: 3, recitationQuestionId: 25, explanation: '2022–2023 期末填空第 4 题。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末填空第 4 题' },
  { id: 22, stem: '一般而言，受约束回归模型的残差平方和 \\(RSS_R\\) 总是_____无约束回归模型的残差平方和 \\(RSS_U\\)。', answers: ['大于等于', '不小于', '大于'], points: 1, chapterId: 3, recitationQuestionId: 25, explanation: '施加约束限制了优化空间，最小 RSS 不可能变小。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 23, stem: '调整的可决系数 \\(\\bar{R}^2\\) 通过引入_____惩罚项，消除了解释变量个数对 \\(R^2\\) 的影响。', answers: ['自由度'], points: 1, chapterId: 3, recitationQuestionId: 23, explanation: '公式为 \\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)}\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 24, stem: '双对数模型 \\(\\ln Y = \\beta_0 + \\beta_1 \\ln X + u\\) 中，参数 \\(\\beta_1\\) 衡量的是 \\(Y\\) 关于 \\(X\\) 的_____。', answers: ['弹性', '常弹性'], points: 1, chapterId: 4, recitationQuestionId: 30, explanation: '\\(X\\) 每增加 1%，\\(Y\\) 平均变化 \\(\\beta_1\\%\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 25, stem: '将非线性回归模型转化为线性回归模型常用的数学处理方法有直接置换法、_____和级数展开法。', answers: ['对数变换法', '对数变换'], points: 1, chapterId: 4, recitationQuestionId: 28, explanation: '试题四填空第 5 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题四填空第 5 题' },
  { id: 26, stem: '以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在异方差性。', answers: ['截面', '横截面'], points: 1, chapterId: 5, recitationQuestionId: 33, explanation: '试题三填空第 2 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题三填空第 2 题' },
  { id: 27, stem: '加权最小二乘法（WLS）常用于修正模型存在的_____问题。', answers: ['异方差', '异方差性'], points: 1, chapterId: 5, recitationQuestionId: 37, explanation: '2022–2023 期末填空第 6 题。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末填空第 6 题' },
  { id: 28, stem: '普通最小二乘法（OLS）和加权最小二乘法（WLS）都是_____的特例。', answers: ['广义最小二乘法', 'GLS'], points: 1, chapterId: 5, recitationQuestionId: 38, explanation: '试题二填空第 5 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题二填空第 5 题' },
  { id: 29, stem: '以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在序列相关性。', answers: ['时间序列', '时序'], points: 1, chapterId: 6, recitationQuestionId: 40, explanation: '试题一填空第 4 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题一填空第 4 题' },
  { id: 30, stem: 'Durbin-Watson 检验法（DW 检验）常用于检验模型是否存在_____问题。', answers: ['序列相关', '自相关', '一阶自相关', '序列相关性'], points: 1, chapterId: 6, recitationQuestionId: 42, explanation: '2019–2020 期末填空第 5 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末填空第 5 题' },
  { id: 31, stem: '广义差分方程法常用于修正模型存在的_____问题。', answers: ['序列相关', '自相关', '序列相关性'], points: 1, chapterId: 6, recitationQuestionId: 44, explanation: '2022–2023 期末填空第 6 题。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末填空第 6 题' },
  { id: 32, stem: 'DW 统计量与残差一阶自相关系数 \\(\\hat{\\rho}\\) 的近似关系式为 \\(DW \\approx\\)_____。', answers: ['2(1-ρ)', '2(1-\\rho)', '2(1 - ρ)'], points: 1, chapterId: 6, recitationQuestionId: 42, explanation: '当 \\(\\rho=0\\) 时 \\(DW \\approx 2\\)；\\(\\rho=1\\) 时 \\(DW \\approx 0\\)；\\(\\rho=-1\\) 时 \\(DW \\approx 4\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 33, stem: '用于检验高阶序列相关的 LM 检验（BG 检验）在大样本下统计量 \\(LM = (T - p)R^2\\) 渐近服从_____分布。', answers: ['卡方', 'χ²(p)', 'chi-square'], points: 1, chapterId: 6, recitationQuestionId: 43, explanation: '自由度为检验的滞后阶数 \\(p\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 34, stem: '在多元线性回归模型中，解释变量之间呈现高度线性关系的现象称为_____。', answers: ['多重共线性'], points: 1, chapterId: 7, recitationQuestionId: 47, explanation: '试题一填空第 3 题。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题一填空第 3 题' },
  { id: 35, stem: '方差膨胀因子（VIF）常用于检验模型是否存在_____问题。', answers: ['多重共线性'], points: 1, chapterId: 7, recitationQuestionId: 49, explanation: '2019–2020 期末填空第 5 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末填空第 5 题' },
  { id: 36, stem: '计量模型一旦出现内生解释变量（\\(\\operatorname{Cov}(X, u) \\neq 0\\)），OLS 估计量失效，此时可改用_____法（写一种即可）。', answers: ['工具变量', 'IV', '两阶段最小二乘', '2SLS'], points: 1, chapterId: 8, recitationQuestionId: 53, explanation: '2019–2020 期末填空第 6 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末填空第 6 题' },
  { id: 37, stem: '狭义工具变量法（IV）参数估计量在小样本下是有偏的，但在大样本下具有_____。', answers: ['一致性', '渐近无偏性'], points: 1, chapterId: 8, recitationQuestionId: 54, explanation: '复习题库填空第 5 题：小样本有偏，大样本一致。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 复习题库填空' },
  { id: 38, stem: '对于分类定性变量，建模时常构造成只取 0 或 1 的人工变量，这类变量称为_____。', answers: ['虚拟变量'], points: 1, chapterId: 8, recitationQuestionId: 59, explanation: '2019–2020 期末填空第 4 题。', sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末填空第 4 题' },
  { id: 39, stem: '对包含截距项的回归模型，若将四季（春、夏、秋、冬）引入模型，需设置_____个季节虚拟变量。', answers: ['3'], points: 1, chapterId: 8, recitationQuestionId: 60, explanation: '试题二填空第 3 题；\\(m - 1 = 4 - 1 = 3\\)。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题二填空第 3 题' },
  { id: 40, stem: '若将两个非平稳且不存在协整关系的时间序列直接回归，出现高 \\(R^2\\) 与低 DW 值的假象称为_____。', answers: ['伪回归', '谬误回归'], points: 1, chapterId: 8, recitationQuestionId: 64, explanation: '第 8.4 节核心考点，需先做单位根检验与差分/协整分析。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
];

// ==================== 2. 单项选择题（82题，1分/题，含总题库融合与勘误） ====================
export const singleChoiceQuestions: SingleChoiceQuestion[] = [
  { id: 1, stem: '弗里希将计量经济学定义为（ ）三者的结合。', options: { A: '经济理论、统计学和数学', B: '管理学、统计学和数学', C: '管理学、会计学和数学', D: '经济学、会计学和数学' }, correctKey: 'A', rationale: 'Econometrics = 经济理论（定性指导）+ 统计学（数据收集与检验）+ 数学（方程表达与推导）。', points: 1, chapterId: 1, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 2, stem: '狭义计量经济学模型是指（ ）。', options: { A: '投入产出模型', B: '数学规划模型', C: '包含随机方程的经济数学模型', D: '模糊数学模型' }, correctKey: 'C', rationale: '计量经济模型用随机性数学方程（包含随机干扰项 \\(u\\)）刻画经济变量间的数量因果关系。', points: 1, chapterId: 1, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 3, stem: '在同一时点上，由不同统计单位的相同统计指标组成的数据是（ ）。', options: { A: '时间序列数据', B: '面板数据', C: '横截面数据', D: '混合数据' }, correctKey: 'C', rationale: '时间固定、个体变化为横截面数据（如某年全国 31 省 GDP）；个体固定、时间变化为时间序列数据。', points: 1, chapterId: 1, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 4, stem: '下列哪一项不属于计量经济学理论模型设计环节的要求？（ ）', options: { A: '确定模型所包含的变量', B: '确定模型的函数形式', C: '拟定待估计参数的理论期望符号或范围', D: '收集和分析样本数据' }, correctKey: 'D', rationale: '2019–2020 期末单选第 3 题：收集样本数据是建模中独立的数据获取步骤，不属于理论模型设定。', points: 1, chapterId: 1, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 3 题' },
  { id: 5, stem: '下列哪一项不属于计量经济学检验的内容？（ ）', options: { A: '模型整体线性的显著性检验', B: '多重共线性检验', C: '异方差检验', D: '序列相关性检验' }, correctKey: 'A', rationale: '2019–2020 期末单选第 1 题：模型整体 F 检验属于“统计学检验”，不是“计量经济学准则检验”。', points: 1, chapterId: 1, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 1 题' },
  { id: 6, stem: '下列回归结果中，没有通过经济意义检验的是（ ）。', options: { A: '消费 = 500 + 0.8 × 收入', B: '商品需求量 = 10 + 0.8 × 收入 + 0.9 × 价格', C: '商品供给量 = 20 + 0.75 × 价格', D: '产出 = 0.65 × 资本^0.6 × 劳动^0.4' }, correctKey: 'B', rationale: '需求定律要求商品需求量与自身价格呈负相关，选项 B 中价格系数为 +0.9，违背经济理论。', points: 1, chapterId: 1, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 7, stem: '【勘误修正·总题库第1章第6题】在计量经济模型中，由模型系统内部因素决定、表现为具一定概率分布且受其他变量影响的随机变量称为（ ）。', options: { A: '内生变量', B: '外生变量', C: '滞后变量', D: '前定变量' }, correctKey: 'A', rationale: '原题库文档误标为 B，正确应为 **A 内生变量**！内生变量是模型求解的“果”；外生变量与滞后变量合称前定变量。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章第6题' },
  { id: 8, stem: '经济计量分析工作的四个基本步骤依次是（ ）。', options: { A: '设定模型、检验模型、估计模型、改进模型', B: '设定模型、估计参数、检验模型、应用模型', C: '估计模型、应用模型、检验模型、改进模型', D: '检验模型、估计参数、设定模型、应用模型' }, correctKey: 'B', rationale: '标准流程：设定模型 → 收集数据与估计参数 → 四大检验 → 结构分析/预测/政策评价。', points: 1, chapterId: 1, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 9, stem: '【总题库第1章】计量经济学成为一门独立学科的标志是（ ）。', options: { A: '1930 年世界计量经济学会成立', B: '1933 年《计量经济学》（Econometrica）会刊创刊', C: '1969 年诺贝尔经济学奖设立', D: '1926 年弗里希提出 Econometrics 一词' }, correctKey: 'B', rationale: '1933 年创刊《Econometrica》标志着计量经济学作为独立学科正式诞生。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章' },
  { id: 10, stem: '【总题库第1章】外生变量和滞后变量统称为（ ）。', options: { A: '控制变量', B: '解释变量', C: '被解释变量', D: '前定变量' }, correctKey: 'D', rationale: '在当期模型求解之前已经确定数值的变量（外生变量与滞后变量）统称为前定变量。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章' },
  { id: 11, stem: '【总题库第1章】同一统计指标、同一统计单位按时间先后顺序记录形成的数据列是（ ）。', options: { A: '时期数据', B: '混合数据', C: '时间序列数据', D: '横截面数据' }, correctKey: 'C', rationale: '按时间顺序排列、反映同一主体动态演变的数据即为时间序列数据。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章' },
  { id: 12, stem: '【总题库第1章】描述微观主体经济活动中变量关系的计量经济模型称为（ ）。', options: { A: '微观计量经济模型', B: '宏观计量经济模型', C: '理论计量经济模型', D: '应用计量经济模型' }, correctKey: 'A', rationale: '按研究经济对象层次划分，分为微观与宏观计量经济模型。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章' },
  { id: 13, stem: '【总题库第1章】计量经济学是（ ）的一个分支学科。', options: { A: '统计学', B: '数学', C: '经济学', D: '数理统计学' }, correctKey: 'C', rationale: '计量经济学本质上是运用数学与统计工具揭示经济规律的经济学分支学科。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章' },
  { id: 14, stem: '相关分析与回归分析中，对变量随机性的典型假定区别是：回归分析中（ ）。', options: { A: '解释变量和被解释变量都是随机变量', B: '解释变量为非随机变量，被解释变量为随机变量', C: '解释变量和被解释变量都为非随机变量', D: '解释变量为随机变量，被解释变量为非随机变量' }, correctKey: 'B', rationale: '相关分析中两变量地位对称且均随机；经典回归中 \\(Y\\) 随机，\\(X\\) 非随机（或在给定 \\(X\\) 条件下分析）。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 15, stem: '下列哪一个式子正确表示了总体回归模型（PRM）？（ ）', options: { A: '\\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\)', B: '\\(E(Y_i \\mid X_i) = \\beta_0 + \\beta_1 X_i\\)', C: '\\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)', D: '\\(Y_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i + e_i\\)' }, correctKey: 'C', rationale: '含真实参数 \\(\\beta\\) 与随机干扰项 \\(u_i\\) 的为总体回归模型；B 为总体回归函数；D 为样本回归模型。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 16, stem: '经典假定中随机干扰项 \\(u_i\\) 具有零均值是指（ ）。', options: { A: '\\(E(u_i \\mid X_i) = 0\\)', B: '残差项 \\(e_i\\) 的期望恒为 0', C: '每个观测点的 \\(u_i\\) 取值都等于 0', D: '\\(u_i\\) 的样本观测平均值必然为 0' }, correctKey: 'A', rationale: '零均值是总体条件期望性质 \\(E(u_i \\mid X_i) = 0\\)，不是说每个具体误差都为零。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 17, stem: '普通最小二乘法（OLS）确定样本回归方程的准则是使（ ）最小。', options: { A: '\\(\\left|\\sum (Y_i - \\hat{Y}_i)\\right|\\)', B: '\\(\\sum |Y_i - \\hat{Y}_i|\\)', C: '\\(\\sum (Y_i - \\hat{Y}_i)^2\\)', D: '\\(\\sum (Y_i - \\bar{Y})^2\\)' }, correctKey: 'C', rationale: 'OLS 最小化残差平方和 \\(RSS = \\sum e_i^2 = \\sum (Y_i - \\hat{Y}_i)^2\\)。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 18, stem: '假定满足经典线性回归假设，关于 OLS 样本回归直线 \\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\) 的性质，不正确的是（ ）。', options: { A: '必然通过样本均值点 \\((\\bar{X}, \\bar{Y})\\)', B: '残差 \\(e_i\\) 的均值为 0（常数）', C: '拟合值 \\(\\hat{Y}_i\\) 的平均值与 \\(Y_i\\) 的平均值相等', D: '残差 \\(e_i\\) 与解释变量 \\(X_i\\) 之间存在一定相关性' }, correctKey: 'D', rationale: '2022–2023 期末单选第 3 题：由 OLS 正规方程必有 \\(\\sum e_i X_i = 0\\)，残差与 \\(X_i\\) 样本正交不相关。', points: 1, chapterId: 2, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 3 题' },
  { id: 19, stem: '参数估计量 \\(\\hat{\\beta}\\) 具备“有效性”是指（ ）。', options: { A: '\\(\\operatorname{Var}(\\hat{\\beta}) = 0\\)', B: '在所有线性无偏估计量中 \\(\\operatorname{Var}(\\hat{\\beta})\\) 最小', C: '\\(\\hat{\\beta} - \\beta = 0\\)', D: '残差平方和为零' }, correctKey: 'B', rationale: '有效性即最小方差性：相同样本下估计量的抽样波动最小。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 20, stem: '总离差平方和 TSS、回归平方和 ESS 与残差平方和 RSS 的恒等关系是（ ）。', options: { A: '\\(RSS = TSS + ESS\\)', B: '\\(TSS = ESS + RSS\\)', C: '\\(ESS = RSS - TSS\\)', D: '\\(ESS = TSS + RSS\\)' }, correctKey: 'B', rationale: '总波动 = 被回归线解释的波动 + 未被解释的残差波动，即 \\(TSS = ESS + RSS\\)。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 21, stem: '下面哪一组一元回归方程与相关系数必定是错误的？（ ）', options: { A: '\\(\\hat{Y} = 30 + 0.2X, \\; r = 0.8\\)', B: '\\(\\hat{Y} = -75 + 1.5X, \\; r = 0.91\\)', C: '\\(\\hat{Y} = 5 - 2.1X, \\; r = 0.78\\)', D: '\\(\\hat{Y} = -12 - 3.5X, \\; r = -0.96\\)' }, correctKey: 'C', rationale: '一元回归中斜率 \\(\\hat{\\beta}_1 = r \\cdot \\frac{S_Y}{S_X}\\)，故斜率与相关系数 \\(r\\) 必须同号！C 中斜率负而 \\(r\\) 正，必错。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 22, stem: '已知两个正相关变量的一元线性回归模型 \\(R^2 = 0.64\\)，则二者的相关系数 \\(r\\) 为（ ）。', options: { A: '0.32', B: '0.40', C: '0.64', D: '0.80' }, correctKey: 'D', rationale: '一元回归中 \\(r^2 = R^2 = 0.64\\)，且两变量正相关，故 \\(r = +\\sqrt{0.64} = 0.80\\)。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 23, stem: '用样本量 \\(n = 30\\) 估计一元线性回归模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)，在 \\(\\alpha = 0.05\\) 下检验 \\(H_0: \\beta_1 = 0\\)（双侧）的临界值为（ ）。', options: { A: '\\(t_{0.05}(30)\\)', B: '\\(t_{0.025}(30)\\)', C: '\\(t_{0.05}(28)\\)', D: '\\(t_{0.025}(28)\\)' }, correctKey: 'D', rationale: '双侧检验用 \\(\\alpha/2 = 0.025\\)，一元回归自由度为 \\(n - 2 = 30 - 2 = 28\\)。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 24, stem: '在区间预测中，如果总体随机误差项方差 \\(\\sigma^2\\) 越大，则（ ）。', options: { A: '预测区间越宽，预测精度越低', B: '预测区间越宽，预测误差越小', C: '预测区间越窄，预测精度越高', D: '预测区间宽度不变' }, correctKey: 'A', rationale: '预测区间半宽正比于 \\(\\hat{\\sigma}\\)，随机波动越大，区间越宽、精度越低。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 25, stem: '回归方程 \\(\\hat{Y} = 356 - 1.5X\\)（\\(X\\) 为产量台数，\\(Y\\) 为单位成本元/台）说明（ ）。', options: { A: '产量每增加 1 台，单位成本增加 356 元', B: '产量每增加 1 台，单位成本精确减少 1.5 元', C: '产量每增加 1 台，单位成本平均增加 356 元', D: '产量每增加 1 台，单位成本平均减少 1.5 元' }, correctKey: 'D', rationale: '回归方程刻画的是条件期望变化，必须强调“平均”减少 1.5 元。', points: 1, chapterId: 2, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 26, stem: '【总题库第2章】变量之间的关系可以分为两大类，分别是（ ）。', options: { A: '函数关系与相关关系', B: '线性相关关系和非线性相关关系', C: '正相关关系和负相关关系', D: '简单相关关系和复杂相关关系' }, correctKey: 'A', rationale: '确定性关系为函数关系，不确定性统计依存关系为相关关系。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章' },
  { id: 27, stem: '【总题库第2章】相关关系是指（ ）。', options: { A: '变量间的非独立关系', B: '变量间的确定因果关系', C: '变量间的函数关系', D: '变量间不确定性的依存关系' }, correctKey: 'D', rationale: '相关关系不唯一确定取值，但存在统计上的相互依存趋势。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章' },
  { id: 28, stem: '【总题库第2章】对一元线性回归模型进行斜率 \\(t\\) 检验时，若 \\(|t| > t_{\\alpha/2}(n-2)\\)，则（ ）。', options: { A: '拒绝 \\(H_0: \\beta_1 = 0\\)，说明解释变量显著', B: '接受 \\(H_0: \\beta_1 = 0\\)，说明解释变量不显著', C: '说明 \\(\\hat{\\beta}_1\\) 必然无偏', D: '说明模型拟合优度 \\(R^2 = 1\\)' }, correctKey: 'A', rationale: '\\(|t|\\) 落入拒绝域，以 \\(1 - \\alpha\\) 的置信度拒绝斜率为零的原假设。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章' },
  { id: 29, stem: '【总题库第2章】在一元线性回归中，\\(Y_i\\) 的拟合值与观测值的残差平方和 \\(\\sum e_i^2 = 0\\) 意味着（ ）。', options: { A: '样本相关系数 \\(r = 0\\)', B: '\\(R^2 = 1\\)，所有样本点完全落在回归直线上', C: '斜率估计值 \\(\\hat{\\beta}_1 = 0\\)', D: '截距项 \\(\\hat{\\beta}_0 = 0\\)' }, correctKey: 'B', rationale: '\\(RSS = 0\\) 说明无任何拟合残差，\\(R^2 = 1 - 0 = 1\\)。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章' },
  { id: 30, stem: '【总题库第2章】在样本量不变的条件下，欲缩小回归参数置信区间的宽度，应当（ ）。', options: { A: '降低置信度 \\(1 - \\alpha\\) 或提高拟合优度', B: '提高置信度 \\(1 - \\alpha\\)', C: '使 \\(X\\) 的观测值更加集中', D: '减小样本容量 \\(n\\)' }, correctKey: 'A', rationale: '降低置信度减小临界值 \\(t_{\\alpha/2}\\)，提高拟合优度减小 \\(\\hat{\\sigma}\\)，均会收窄置信区间。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章' },
  { id: 31, stem: '与一元线性回归相比，多元线性回归模型新增的一条基本假定是（ ）。', options: { A: '随机干扰项期望为零', B: '随机干扰项同方差', C: '随机干扰项无自相关', D: '解释变量之间无完全多重共线性' }, correctKey: 'D', rationale: '多元回归需要 \\((X\'X)\\) 可逆，因此必须新增解释变量矩阵 \\(X\\) 列满秩（无完全多重共线性）假定。', points: 1, chapterId: 3, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 32, stem: '对于有截距的 \\(k\\) 元线性模型 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\)（样本量为 \\(n\\)），下列说法错误的是（ ）。', options: { A: '\\(\\mathbf{Y}\\) 是 \\(n \\times 1\\) 列向量', B: '\\(\\mathbf{X}\\) 是 \\(n \\times k\\) 矩阵', C: '\\(\\boldsymbol{\\beta}\\) 是 \\((k+1) \\times 1\\) 列向量', D: '\\(\\mathbf{u}\\) 是 \\(n \\times 1\\) 列向量' }, correctKey: 'B', rationale: '2019–2020 期末单选第 4 题：因为包含截距项，设计矩阵 \\(\\mathbf{X}\\) 必须多一列全 1 向量，维度应为 \\(n \\times (k+1)\\)。', points: 1, chapterId: 3, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 4 题' },
  { id: 33, stem: '在经典假设下用 OLS 估计有截距的 \\(k\\) 元模型，关于 \\(\\hat{\\boldsymbol{\\beta}}\\) 方差协方差矩阵的说法错误的是（ ）。', options: { A: '理论公式为 \\(\\sigma^2 (\\mathbf{X}\'\\mathbf{X})^{-1}\\)', B: '它的对角线元素全部相等', C: '它的维度是 \\((k+1) \\times (k+1)\\)', D: '它是一个对称方阵' }, correctKey: 'B', rationale: '2019–2020 期末单选第 6 题：对角线元素为各参数的方差 \\(\\operatorname{Var}(\\hat{\\beta}_j)\\)，一般互不相等。', points: 1, chapterId: 3, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 6 题' },
  { id: 34, stem: '带截距的三元线性回归模型估计得 \\(\\sum e_i^2 = 800\\)，样本容量 \\(n = 24\\)，则 \\(\\hat{\\sigma}^2\\) 为（ ）。', options: { A: '33.33', B: '40.00', C: '38.09', D: '36.36' }, correctKey: 'B', rationale: '2022–2023 期末单选第 4 题：带截距三元共有 4 个参数，自由度 \\(24 - 4 = 20\\)，故 \\(\\hat{\\sigma}^2 = 800 / 20 = 40\\)。', points: 1, chapterId: 3, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 4 题' },
  { id: 35, stem: '关于调整可决系数 \\(\\bar{R}^2\\) 与普通可决系数 \\(R^2\\) 的关系，叙述不正确的是（ ）。', options: { A: '\\(\\bar{R}^2\\) 与 \\(R^2\\) 均非负', B: '判断多元回归模型拟合优度时一般使用 \\(\\bar{R}^2\\)', C: '模型包含的解释变量个数越多，\\(\\bar{R}^2\\) 与 \\(R^2\\) 相差越大', D: '只要包含截距在内的参数个数大于 1 且 \\(R^2 < 1\\)，则 \\(\\bar{R}^2 < R^2\\)' }, correctKey: 'A', rationale: '2022–2023 期末单选第 6 题：当拟合很差且解释变量过多时，\\(\\bar{R}^2\\) 完全可能为**负值**！', points: 1, chapterId: 3, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 6 题' },
  { id: 36, stem: '多元回归模型整体显著性 F 检验统计量（含截距，\\(k\\) 为解释变量个数）表示为（ ）。', options: { A: '\\(\\frac{ESS/(n-k-1)}{RSS/k}\\)', B: '\\(\\frac{ESS/k}{RSS/(n-k-1)}\\)', C: '\\(\\frac{R^2/(n-k-1)}{(1-R^2)/k}\\)', D: '\\(\\frac{TSS/k}{RSS/(n-k-1)}\\)' }, correctKey: 'B', rationale: '分子是解释部分的均方 \\(ESS/k\\)，分母是残差均方 \\(RSS/(n-k-1)\\)，等价于 \\(\\frac{R^2/k}{(1-R^2)/(n-k-1)}\\)。', points: 1, chapterId: 3, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 37, stem: '当多元回归模型的 \\(R^2 = 1\\) 时，整体显著性检验统计量 \\(F\\) 的取值为（ ）。', options: { A: '-1', B: '0', C: '1', D: '\\(+\\infty\\)' }, correctKey: 'D', rationale: '\\(R^2 = 1\\) 时分母 \\(1 - R^2 = 0\\)，故 \\(F \\to +\\infty\\)。', points: 1, chapterId: 3, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 38, stem: '在 \\(n = 30\\)、包含 3 个解释变量的带截距多元回归中，\\(R^2 = 0.8500\\)，则 \\(\\bar{R}^2\\) 约为（ ）。', options: { A: '0.8603', B: '0.8389', C: '0.8655', D: '0.8327' }, correctKey: 'D', rationale: '\\(\\bar{R}^2 = 1 - (1 - 0.85) \\times \\frac{30-1}{30-3-1} = 1 - 0.15 \\times \\frac{29}{26} \\approx 0.8327\\)。', points: 1, chapterId: 3, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 39, stem: '【总题库第3章】多元线性回归中，每新增一个解释变量，普通可决系数 \\(R^2\\) 将（ ）。', options: { A: '一定减小', B: '不变或增大（单调不减）', C: '先增大后减小', D: '可能变为负数' }, correctKey: 'B', rationale: '加入新变量不会增大最小 RSS，故 \\(R^2\\) 绝不会下降，必须使用 \\(\\bar{R}^2\\) 判断是否真的改善拟合。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章' },
  { id: 40, stem: '【总题库第3章】含截距二元模型 \\(Y_i = \\beta_0 + \\beta_1 X_{1i} + \\beta_2 X_{2i} + u_i\\) 总体 F 检验的原假设是（ ）。', options: { A: '\\(H_0: \\beta_0 = \\beta_1 = \\beta_2 = 0\\)', B: '\\(H_0: \\beta_1 = \\beta_2 = 0\\)', C: '\\(H_0: \\beta_1 = 0\\)', D: '\\(H_0: \\beta_2 \\neq 0\\)' }, correctKey: 'B', rationale: '整体 F 检验只检验**斜率参数**是否同时为 0，不包含截距项 \\(\\beta_0\\)。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章' },
  { id: 41, stem: '【总题库第3章】某不含截距的三元回归估计得 \\(\\sum e_t^2 = 800\\)，样本容量 \\(n = 24\\)，则 \\(\\hat{\\sigma}^2\\) 为（ ）。', options: { A: '33.33', B: '40.00', C: '38.10', D: '36.36' }, correctKey: 'C', rationale: '不含截距仅 3 个参数，自由度为 \\(24 - 3 = 21\\)，故 \\(\\hat{\\sigma}^2 = 800 / 21 \\approx 38.10\\)（对比带截距题为 40）。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章' },
  { id: 42, stem: '【总题库第3章】利用 Chow 检验检验两组样本回归结构是否发生突变时，检验统计量服从（ ）。', options: { A: '正态分布', B: 't 分布', C: 'F 分布', D: '均匀分布' }, correctKey: 'C', rationale: 'Chow 检验本质上是受约束回归 F 检验，比较合并回归 \\(RSS_R\\) 与分组回归 \\(RSS_1 + RSS_2\\)。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章' },
  { id: 43, stem: '以下模型中，属于（参数）线性回归模型的是（ ）。', options: { A: '\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i^2\\)', B: '\\(E(Y_i \\mid X_i) = \\beta_1 + \\sqrt{\\beta_2} X_i\\)', C: '\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2^2 X_i\\)', D: '\\(Y_i = \\beta_1 + X_i / \\beta_2 + u_i\\)' }, correctKey: 'A', rationale: '2022–2023 期末单选第 2 题：只需看待估参数 \\(\\beta\\) 是否都是一次线性进入，变量 \\(X_i^2\\) 平方完全不影响参数线性性。', points: 1, chapterId: 4, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 2 题' },
  { id: 44, stem: '以下模型中，不属于参数线性回归模型的是（ ）。', options: { A: '\\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)', B: '\\(Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i\\)', C: '\\(Y_i = \\beta_1 + \\beta_2^2 X_i + u_i\\)', D: '\\(Y_i = \\beta_1 + \\beta_2 (1/X_i) + u_i\\)' }, correctKey: 'C', rationale: '2019–2020 期末单选第 2 题：C 中参数出现平方项 \\(\\beta_2^2\\)，不是参数线性模型。', points: 1, chapterId: 4, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 2 题' },
  { id: 45, stem: '估计得人均消费对人均收入的回归方程为 \\(\\ln \\hat{Y}_i = 2.00 + 0.75 \\ln X_i\\)，这表示收入每增加 1%，消费支出平均增加（ ）。', options: { A: '0.20%', B: '0.75%', C: '2.00%', D: '7.50%' }, correctKey: 'B', rationale: '2022–2023 期末单选第 1 题：双对数模型的斜率直接就是弹性，即 0.75%。', points: 1, chapterId: 4, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 1 题' },
  { id: 46, stem: '在半对数模型 \\(Y_i = \\beta_0 + \\beta_1 \\ln X_i + u_i\\) 中，参数 \\(\\beta_1\\) 表示（ ）。', options: { A: '\\(X\\) 的绝对变化引起 \\(Y\\) 的绝对变化', B: '\\(Y\\) 关于 \\(X\\) 的弹性', C: '\\(X\\) 的相对变化引起 \\(Y\\) 期望值的绝对变化', D: '\\(X\\) 的绝对变化引起 \\(Y\\) 的相对变化' }, correctKey: 'C', rationale: '线性-对数模型（lin-log）：\\(\\Delta Y \\approx \\beta_1 (\\Delta X / X)\\)，即 \\(X\\) 变 1%，\\(Y\\) 平均变 \\(\\beta_1/100\\) 单位。', points: 1, chapterId: 4, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 47, stem: '在柯布—道格拉斯生产函数 \\(\\ln Q = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u\\) 中，若 \\(\\beta_1 + \\beta_2 = 1\\)，则表明（ ）。', options: { A: '规模报酬递增', B: '规模报酬递减', C: '规模报酬不变', D: '资本与劳动弹性相等' }, correctKey: 'C', rationale: '\\(\\beta_1 + \\beta_2 > 1\\) 递增、\\(= 1\\) 不变、\\(< 1\\) 递减。', points: 1, chapterId: 4, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 48, stem: '【总题库第4章】在半对数增长模型 \\(\\ln Y_t = \\beta_0 + \\beta_1 t + u_t\\) 中，斜率 \\(\\beta_1\\) 近似表示 \\(Y\\) 的（ ）。', options: { A: '每期绝对增长量', B: '每期相对变化率（瞬时增长率）', C: '长期弹性', D: '边际倾向' }, correctKey: 'B', rationale: '\\(\\frac{d \\ln Y}{dt} = \\frac{dY/Y}{dt} = \\beta_1\\)，乘以 100% 即为每期百分比增长率。', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第4章' },
  { id: 49, stem: '【总题库第4章】关于比较两个回归模型的 \\(R^2\\) 大小，下列做法正确的是（ ）。', options: { A: '直接比较 \\(Y \\sim X\\) 与 \\(\\ln Y \\sim \\ln X\\) 的 \\(R^2\\)', B: '直接比较 \\(\\ln Y \\sim X\\) 与 \\(\\ln Y \\sim \\ln X\\) 的 \\(R^2\\)', C: '直接比较 \\(1/Y \\sim X\\) 与 \\(Y \\sim X\\) 的 \\(R^2\\)', D: '任何两个模型的 \\(R^2\\) 都可直接比较' }, correctKey: 'B', rationale: '只有**被解释变量形式完全相同**（TSS 相同）的模型才允许直接比较 \\(R^2\\) 或 \\(\\bar{R}^2\\)！', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第4章' },
  { id: 50, stem: '下列哪一种数学表达式刻画了随机干扰项存在异方差性？（ ）', options: { A: '\\(E(u_i) = 0\\)', B: '\\(E(u_i u_j) = 0 \\;(i \\neq j)\\)', C: '\\(E(u_i^2) = \\sigma^2\\)（常数）', D: '\\(E(u_i^2) = \\sigma_i^2\\)（随 \\(i\\) 变化）' }, correctKey: 'D', rationale: '异方差即不同观测点的干扰项方差不再是同一常数，而是 \\(\\sigma_i^2\\)。', points: 1, chapterId: 5, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 51, stem: '若回归模型存在异方差性，则普通最小二乘（OLS）估计量（ ）。', options: { A: '无偏且有效', B: '无偏且一致，但非有效', C: '有偏但有效', D: '有偏且非有效' }, correctKey: 'B', rationale: '异方差不破坏线性性与无偏性，但破坏最小方差性（非有效），且常规标准误有偏导致 t/F 检验失真。', points: 1, chapterId: 5, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 52, stem: '下列方法中，不是用于检验异方差性的是（ ）。', options: { A: '怀特检验（White）', B: '戈里瑟检验（Glejser）', C: '戈德菲尔德—匡特检验（G-Q）', D: '方差膨胀因子检验（VIF）' }, correctKey: 'D', rationale: 'VIF 是检验多重共线性的指标，不是检验异方差的方法。', points: 1, chapterId: 5, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 53, stem: '给定模型 \\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)，已知 \\(\\operatorname{Var}(u_i) = \\sigma^2 f(X_i)\\)，正确的 WLS 变换是两端同时（ ）。', options: { A: '除以 \\(f(X_i)\\)', B: '除以 \\(\\sqrt{f(X_i)}\\)', C: '除以 \\(f^2(X_i)\\)', D: '乘以 \\(f(X_i)\\)' }, correctKey: 'B', rationale: '2022–2023 期末单选第 8 题：除以标准差比例因子 \\(\\sqrt{f(X_i)}\\)，新误差方差为 \\(\\frac{\\sigma^2 f(X_i)}{f(X_i)} = \\sigma^2\\)。', points: 1, chapterId: 5, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 8 题' },
  { id: 54, stem: '如果随机干扰项方差正比于 \\(X_i^2\\)，用加权最小二乘法（WLS）修正时，乘数权重 \\(w_i\\) 应选为（ ）。', options: { A: '\\(w_i = 1 / S_{Y_i}\\)', B: '\\(w_i = 1 / X_i\\)', C: '\\(w_i = 1 / \\sqrt{X_i}\\)', D: '\\(w_i = 1 / \\hat{Y}_i\\)' }, correctKey: 'B', rationale: '2019–2020 期末单选第 7 题：\\(\\sqrt{X_i^2} = |X_i|\\)，故模型两边同除以 \\(X_i\\)（权重 \\(1/X_i\\)）。', points: 1, chapterId: 5, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 7 题' },
  { id: 55, stem: '【总题库第5章】加权最小二乘法克服异方差的主要原理是通过赋予不同观测点不同权数，即（ ）。', options: { A: '重视大误差的作用，轻视小误差的作用', B: '重视小误差的作用，轻视大误差的作用', C: '给所有观测点赋予相同权重', D: '直接剔除方差大的全部样本' }, correctKey: 'B', rationale: '方差小的点信息更可靠，赋较大权数 \\(1/\\sigma_i\\)；方差大的点噪声大，赋较小权数。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章' },
  { id: 56, stem: '【总题库第5章】Goldfeld-Quandt（G-Q）检验异方差时，排序后将样本分成两部分分别回归，其检验统计量服从（ ）。', options: { A: 't 分布', B: 'F 分布', C: '卡方分布', D: '标准正态分布' }, correctKey: 'B', rationale: '两组残差均方之比 \\(F = \\frac{RSS_2/df_2}{RSS_1/df_1} \\sim F(df_2, df_1)\\)。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章' },
  { id: 57, stem: '【总题库第5章】White 异方差稳健标准误法的主要特点是（ ）。', options: { A: '同时改变 OLS 点估计值与标准误', B: '不改变 OLS 点估计值，仅修正标准误与 t/F 检验', C: '必须事先知道异方差的具体函数形式', D: '只能用于时间序列数据' }, correctKey: 'B', rationale: 'White SE 直接沿用 \\(\\hat{\\beta}_{OLS}\\)，利用 \\(e_i^2\\) 构建大样本一致的协方差矩阵。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章' },
  { id: 58, stem: '【总题库第5章】在 White 异方差检验中，若辅助回归含 \\(m\\) 个回归元（不含常数项），样本量为 \\(n\\)，统计量 \\(n R^2\\) 渐近服从（ ）。', options: { A: '\\(\\chi^2(m)\\)', B: '\\(\\chi^2(n - m)\\)', C: '\\(F(m, n-m)\\)', D: '\\(t(n - m)\\)' }, correctKey: 'A', rationale: 'LM 型检验统计量 \\(n R^2\\) 渐近服从自由度为辅助回归斜率项个数 \\(m\\) 的卡方分布。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章' },
  { id: 59, stem: '正确表达随机干扰项存在序列相关（自相关）的是（ ）。', options: { A: '\\(\\operatorname{Cov}(u_i, u_j) \\neq 0 \\;(i \\neq j)\\)', B: '\\(\\operatorname{Cov}(u_i, u_j) = 0 \\;(i \\neq j)\\)', C: '\\(\\operatorname{Cov}(X_i, X_j) \\neq 0 \\;(i \\neq j)\\)', D: '\\(\\operatorname{Cov}(X_i, u_i) \\neq 0\\)' }, correctKey: 'A', rationale: '序列相关专指不同时期/个体随机干扰项之间相关，不是 \\(X\\) 自身相关。', points: 1, chapterId: 6, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 60, stem: '关于 Durbin-Watson（DW）检验适用条件的说法，错误的是（ ）。', options: { A: '解释变量 \\(X\\) 非随机', B: '主模型不包含截距项', C: '随机干扰项为一阶自回归 AR(1) 形式', D: '解释变量中不含因变量的滞后项' }, correctKey: 'B', rationale: '2019–2020 期末单选第 10 题：DW 检验**必须**要求主模型**包含截距项**！', points: 1, chapterId: 6, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 10 题' },
  { id: 61, stem: '已知回归模型 DW 统计量的值为 0.74，则相应的广义差分变量应为（ ）。', options: { A: '\\(Y_t - 0.63 Y_{t-1}, \\; X_t - 0.63 X_{t-1}\\)', B: '\\(Y_t - 0.74 Y_{t-1}, \\; X_t - 0.74 X_{t-1}\\)', C: '\\(Y_t - 0.26 Y_{t-1}, \\; X_t - 0.26 X_{t-1}\\)', D: '\\(Y_t - 0.37 Y_{t-1}, \\; X_t - 0.37 X_{t-1}\\)' }, correctKey: 'A', rationale: '2022–2023 期末单选第 9 题：\\(\\hat{\\rho} = 1 - DW/2 = 1 - 0.74/2 = 0.63\\)。', points: 1, chapterId: 6, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 9 题' },
  { id: 62, stem: '在 DW 检验中，若计算得到的 \\(DW\\) 值落在 \\(d_L < DW < d_U\\) 区间内，则结论是（ ）。', options: { A: '存在一阶正自相关', B: '存在一阶负自相关', C: '不存在一阶自相关', D: '无法判定（不确定区域）' }, correctKey: 'D', rationale: '\\([d_L, d_U]\\) 与 \\([4-d_U, 4-d_L]\\) 是 DW 检验的两个盲区，不能下结论。', points: 1, chapterId: 6, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 63, stem: '一阶差分法修正自相关主要适用于一阶自相关系数 \\(\\rho\\) 满足（ ）的情形。', options: { A: '\\(\\rho \\approx 0\\)', B: '\\(\\rho \\approx 1\\)', C: '\\(\\rho \\approx -1\\)', D: '\\(0 < \\rho < 0.3\\)' }, correctKey: 'B', rationale: '一阶差分相当于取 \\(\\rho = 1\\) 的广义差分特例，仅在 \\(\\rho\\) 非常接近 1 时效果好。', points: 1, chapterId: 6, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 64, stem: '【总题库第6章】若样本残差一阶自相关系数接近于 \\(-1\\)，则 DW 统计量近似等于（ ）。', options: { A: '0', B: '1', C: '2', D: '4' }, correctKey: 'D', rationale: '\\(DW \\approx 2(1 - (-1)) = 4\\)。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章' },
  { id: 65, stem: '【总题库第6章】下列哪一种序列相关可以直接使用 DW 检验？（ ）', options: { A: '\\(u_t = \\rho u_{t-1} + v_t\\)', B: '\\(u_t = \\rho_1 u_{t-1} + \\rho_2 u_{t-2} + v_t\\)', C: '\\(u_t = v_t + \\theta v_{t-1}\\)', D: '模型包含滞后因变量 \\(Y_{t-1}\\) 时的自相关' }, correctKey: 'A', rationale: 'DW 检验仅适用于一阶自回归 AR(1) 且不含滞后被解释变量的模型。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章' },
  { id: 66, stem: '【总题库第6章】当模型包含滞后被解释变量 \\(Y_{t-1}\\) 时，应选用哪一种统计量检验一阶自相关？（ ）', options: { A: 'DW 检验', B: 'Durbin h 检验或 BG（LM）检验', C: 'G-Q 检验', D: 'VIF 检验' }, correctKey: 'B', rationale: '含 \\(Y_{t-1}\\) 时 DW 偏向 2 失效，应使用大样本 Durbin h 检验或拉格朗日乘数 BG 检验。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章' },
  { id: 67, stem: '【总题库第6章】在时间序列存在常见正自相关时，直接用 OLS 估计通常会导致（ ）。', options: { A: '低估标准误，虚高 \\(|t|\\) 值，产生假显著', B: '高估标准误，压低 \\(|t|\\) 值', C: '参数估计量必然大样本不一致', D: '产生完全多重共线性' }, correctKey: 'A', rationale: '正自相关与趋势型 \\(X\\) 结合时会严重低估残差方差估计，使 t 检验过度拒绝原假设。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章' },
  { id: 68, stem: '【总题库第6章】Newey-West HAC 稳健标准误法主要解决（ ）。', options: { A: '完全多重共线性', B: '内生解释变量偏误', C: '异方差与序列相关并存时的标准误与推断失真', D: '虚拟变量陷阱' }, correctKey: 'C', rationale: 'HAC（Heteroskedasticity and Autocorrelation Consistent）不改变点估计，仅修正方差协方差矩阵。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章' },
  { id: 69, stem: '对于二元回归模型，下列哪种关系表明存在多重共线性但不是完全共线性？（ ）', options: { A: '\\(X_{1i} + \\frac{1}{2} X_{2i} = 0\\)', B: '\\(X_{1i} e^{X_{2i}} + v_i = 0\\)', C: '\\(X_{1i} + \\frac{1}{2} X_{2i} + v_i = 0\\)（\\(v_i\\) 为小随机项）', D: '\\(X_{1i} + e^{X_{2i}} + v_i = 0\\)' }, correctKey: 'C', rationale: '2022–2023 期末单选第 7 题：A 是完全共线性；B、D 是非线性关系；C 是带随机项的近似线性关系。', points: 1, chapterId: 7, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 7 题' },
  { id: 70, stem: '用方差膨胀因子（VIF）诊断多重共线性时，经验上当 \\(VIF_j\\) 大于（ ）时认为存在严重多重共线性。', options: { A: '1', B: '3', C: '5', D: '10' }, correctKey: 'D', rationale: '2022–2023 期末单选第 5 题：教材与本课采用经验阈值 \\(VIF_j > 10\\)（对应辅助回归 \\(R_j^2 > 0.9\\)）。', points: 1, chapterId: 7, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 5 题' },
  { id: 71, stem: '如果模型存在较严重的多重共线性但仍坚持用 OLS 估计，下列说法错误的是（ ）。', options: { A: '在相同相关结构下模型的预测功能仍可能有意义', B: '参数估计量仍旧是无偏的', C: '在线性无偏估计量中 OLS 方差仍旧是最小的', D: '变量的显著性检验（t 检验）必然更显著' }, correctKey: 'D', rationale: '2019–2020 期末单选第 8 题：多重共线性会放大方差、压小 \\(|t|\\) 值，导致变量显著性检验难以拒绝原假设。', points: 1, chapterId: 7, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 8 题' },
  { id: 72, stem: '【总题库第7章】在二元回归模型中，两解释变量相关系数 \\(r_{12} = 0.5\\) 与 \\(r_{12} = 0\\) 相比，参数估计量方差会变为原来的（ ）倍。', options: { A: '1.00', B: '1.33', C: '1.80', D: '2.00' }, correctKey: 'B', rationale: '\\(VIF = \\frac{1}{1 - r_{12}^2} = \\frac{1}{1 - 0.5^2} = \\frac{1}{0.75} \\approx 1.33\\)。', points: 1, chapterId: 7, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章' },
  { id: 73, stem: '【总题库第7章】下列哪一种症状是多元回归存在严重多重共线性的典型表现？（ ）', options: { A: '\\(R^2\\) 很高且 F 显著，但单个解释变量的 t 检验大多不显著', B: '\\(R^2\\) 很低且 F 不显著，但所有 t 检验高度显著', C: 'DW 统计量接近 0', D: '残差平方和恰好为 0' }, correctKey: 'A', rationale: '解释变量高度共线导致无法区分各自独立贡献，表现为整体显著但单个不显著。', points: 1, chapterId: 7, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章' },
  { id: 74, stem: '【总题库第7章】若将某解释变量完全相同的数值以不同单位（如元和万元）同时放入同一回归模型，会导致（ ）。', options: { A: '异方差性', B: '序列相关性', C: '完全多重共线性', D: '模型内生性' }, correctKey: 'C', rationale: '\\(X_2 = 10000 X_1\\) 属于精确线性相关，矩阵 \\(X\'X\\) 不可逆。', points: 1, chapterId: 7, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章' },
  { id: 75, stem: '选择工具变量 \\(Z\\) 替代内生解释变量时，不需要满足的条件是（ ）。', options: { A: '与所替代的内生解释变量高度相关', B: '与随机干扰项不相关', C: '工具变量不能是随机变量', D: '与模型中其他外生解释变量不高度相关' }, correctKey: 'C', rationale: '2019–2020 期末单选第 9 题：工具变量完全可以是随机变量（如父母受教育年限、季度出生虚拟变量等），只要满足相关性与外生性即可。', points: 1, chapterId: 8, sourceCategory: 'past_exam', sourceLabel: '2019–2020 期末单选第 9 题' },
  { id: 76, stem: '使用两阶段最小二乘法（2SLS）或工具变量法（IV）得到的参数估计量具有的统计性质是（ ）。', options: { A: '小样本无偏、大样本一致', B: '小样本有偏、大样本一致', C: '小样本无偏、大样本不一致', D: '小样本有偏、大样本不一致' }, correctKey: 'B', rationale: 'IV/2SLS 属于大样本渐近估计方法，小样本通常有偏，但样本量足够大时依概率收敛于真值（一致）。', points: 1, chapterId: 8, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
  { id: 77, stem: '对于含有截距项的线性回归模型，将具有 \\(m\\) 个互斥属性的定性变量引入模型，需要设置的虚拟变量个数是（ ）。', options: { A: '\\(m\\)', B: '\\(m - 1\\)', C: '\\(m + 1\\)', D: '\\(m - k\\)' }, correctKey: 'B', rationale: '2022–2023 期末单选第 10 题：留出一个类别作为基准组（由截距承载），避免虚拟变量陷阱。', points: 1, chapterId: 8, sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末单选第 10 题' },
  { id: 78, stem: '【总题库第8章】假定正确模型为 \\(Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + u\\)，若遗漏了与 \\(X_1\\) 相关的变量 \\(X_2\\)，则 \\(\\hat{\\beta}_1\\) 的 OLS 估计量是（ ）。', options: { A: '无偏且一致', B: '无偏但不一致', C: '有偏但一致', D: '有偏且不一致' }, correctKey: 'D', rationale: '遗漏与保留变量相关的变量会导致 \\(X_1\\) 产生内生性，OLS 既小样本有偏又大样本不一致。', points: 1, chapterId: 8, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第8章' },
  { id: 79, stem: '【总题库第8章】若模型误加入了与真实模型无关的解释变量 \\(X_3\\)，则其余参数的 OLS 估计量是（ ）。', options: { A: '有偏且不一致', B: '有偏但一致', C: '无偏且一致，但方差变大（丧失有效性）', D: '无偏且方差更小' }, correctKey: 'C', rationale: '加入无关变量不破坏外生性故仍无偏一致，但浪费自由度并放大估计量方差。', points: 1, chapterId: 8, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第8章' },
  { id: 80, stem: '【总题库第8章】检验解释变量是否存在内生性（即与误差项相关），最常用的检验是（ ）。', options: { A: 'White 检验', B: 'Hausman 检验', C: 'DW 检验', D: 'G-Q 检验' }, correctKey: 'B', rationale: 'Hausman 检验通过比较 OLS 与 IV/2SLS 估计量（或第一阶段残差显著性）判断内生性。', points: 1, chapterId: 8, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第8章' },
  { id: 81, stem: '【总题库第8章】在模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + \\beta_2 D_i X_i + u_i\\)（\\(D=1\\) 表示城镇，\\(D=0\\) 表示农村）中，这属于（ ）。', options: { A: '纯截距变动（加法）模型', B: '纯斜率变动（乘法）模型', C: '虚拟变量陷阱模型', D: '双对数弹性模型' }, correctKey: 'B', rationale: '交互项 \\(D_i X_i\\) 只改变了城镇与农村组的斜率（\\(\\beta_1 + \\beta_2\\) vs \\(\\beta_1\\)），截距相同。', points: 1, chapterId: 8, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第8章' },
  { id: 82, stem: '当两个时间序列本身不平稳且无协整关系时直接做 OLS 回归，最容易出现（ ）。', options: { A: '高 \\(R^2\\)、高 \\(t\\) 值、极低 \\(DW\\) 值的伪回归', B: '低 \\(R^2\\)、低 \\(t\\) 值、\\(DW \\approx 2\\)', C: '完全多重共线性', D: '虚拟变量陷阱' }, correctKey: 'A', rationale: 'Granger-Newbold 经验法则：若 \\(R^2 > DW\\)，需高度警惕非平稳时间序列引发的伪回归。', points: 1, chapterId: 8, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
];

// ==================== 3. 多项选择题（38题，2分/题，源自总题库第1–8章与真题） ====================
export const multiChoiceQuestions: MultiChoiceQuestion[] = [
  { id: 1, stem: '计量经济学是以下哪些学科相结合的综合性学科？（ ）', options: { A: '统计学', B: '数理经济学', C: '经济统计学', D: '数学', E: '经济学' }, correctKeys: ['A', 'D', 'E'], rationale: '弗里希将计量经济学定义为**经济学、统计学和数学**三者的有机结合。', points: 2, chapterId: 1, source: '总题库第1章多选第1题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章多选第1题' },
  { id: 2, stem: '从内容角度看，计量经济学可分为（ ）。', options: { A: '理论计量经济学', B: '狭义计量经济学', C: '应用计量经济学', D: '广义计量经济学', E: '金融计量经济学' }, correctKeys: ['A', 'C'], rationale: '按研究内容划分，分为理论计量经济学与应用计量经济学。', points: 2, chapterId: 1, source: '总题库第1章多选第2题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章多选第2题' },
  { id: 3, stem: '从变量因果关系角度看，经济变量可分为（ ）。', options: { A: '解释变量', B: '被解释变量', C: '内生变量', D: '外生变量', E: '控制变量' }, correctKeys: ['A', 'B'], rationale: '按因果地位分为解释变量（因）与被解释变量（果）；按是否由系统决定分为内生与外生变量。', points: 2, chapterId: 1, source: '总题库第1章多选第4题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章多选第4题' },
  { id: 4, stem: '从变量是否由模型系统内部决定看，经济变量可分为（ ）。', options: { A: '解释变量', B: '被解释变量', C: '内生变量', D: '外生变量', E: '控制变量' }, correctKeys: ['C', 'D'], rationale: '系统内部决定为内生变量，系统外部给定为外生变量。', points: 2, chapterId: 1, source: '总题库第1章多选第5题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章多选第5题' },
  { id: 5, stem: '使用时序数据进行经济计量分析时，要求指标统计在哪些方面具有可比性？（ ）', options: { A: '对象及范围可比', B: '时间可比', C: '口径可比', D: '计算方法可比', E: '内容可比' }, correctKeys: ['A', 'B', 'C', 'D', 'E'], rationale: '样本数据质量要求统计对象、时间、口径、计算方法与内容全面可比。', points: 2, chapterId: 1, source: '总题库第1章多选第6题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章多选第6题' },
  { id: 6, stem: '一个完整的单方程计量经济模型由以下哪些部分构成？（ ）', options: { A: '变量', B: '参数', C: '随机误差项', D: '方程式', E: '虚拟变量' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: '变量、参数、随机误差项和数学方程式是必备要素；虚拟变量只是按需引入的特殊解释变量。', points: 2, chapterId: 1, source: '总题库第1章多选第7题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章多选第7题' },
  { id: 7, stem: '可以作为单方程计量经济学模型解释变量的有（ ）。', options: { A: '外生经济变量', B: '外生条件变量', C: '外生政策变量', D: '滞后被解释变量', E: '当期联立内生变量' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: '外生变量与滞后被解释变量均属前定变量，可作为单方程解释变量；当期联立内生变量会引发内生性偏误。', points: 2, chapterId: 1, source: '试题七多选第24题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题七多选第24题' },
  { id: 8, stem: '经济计量模型的评价与检验准则主要有（ ）。', options: { A: '经济理论准则', B: '数学准则', C: '统计准则', D: '预测准则', E: '经济计量准则' }, correctKeys: ['A', 'C', 'D', 'E'], rationale: '四大检验：经济意义检验、统计检验、计量经济学检验、模型预测检验（不含单独的“数学准则”）。', points: 2, chapterId: 1, source: '试题六多选第21题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题六多选第21题' },
  { id: 9, stem: '应用计量经济模型进行结构分析的主要方法有（ ）。', options: { A: '均值分析', B: '弹性分析', C: '比较静力分析', D: '方差分析', E: '乘数分析' }, correctKeys: ['B', 'C', 'E'], rationale: '结构分析常用弹性分析、乘数分析与比较静力分析。', points: 2, chapterId: 1, source: '试题九多选第25题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题九多选第25题' },
  { id: 10, stem: '下列现象中属于相关关系（而非确定函数关系）的有（ ）。', options: { A: '家庭消费支出与收入', B: '商品销售额与销售量、销售价格', C: '物价水平与商品需求量', D: '小麦亩产与施肥量', E: '学习成绩总分与各门课程分数' }, correctKeys: ['A', 'C', 'D'], rationale: 'B（销售额=量×价）和 E（总分=各科之和）是精确恒等的函数关系，其余为随机相关关系。', points: 2, chapterId: 2, source: '总题库第2章多选第1题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章多选第1题' },
  { id: 11, stem: '回归分析中估计待估参数的主要方法有（ ）。', options: { A: '相关系数法', B: '方差分析法', C: '最小二乘估计法 (OLS)', D: '极大似然法 (ML)', E: '矩估计法 (MM)' }, correctKeys: ['C', 'D', 'E'], rationale: 'OLS、ML、MM 是参数估计的三大核心方法；经典正态假设下 OLS 与 ML 的系数估计量一致。', points: 2, chapterId: 2, source: '总题库第2章多选第6题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章多选第6题' },
  { id: 12, stem: '对于经典线性回归模型，参数 OLS 估计量在满足基本假设时具有的优良小样本性质（BLUE）包括（ ）。', options: { A: '线性性', B: '无偏性', C: '最小方差性（有效性）', D: '确定性', E: '零误差性' }, correctKeys: ['A', 'B', 'C'], rationale: 'BLUE = Best（最小方差/有效）Linear（线性）Unbiased（无偏）Estimator。', points: 2, chapterId: 2, source: '总题库第2章多选第8题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章多选第8题' },
  { id: 13, stem: '含截距一元线性回归模型中，OLS 残差 \\(e_i = Y_i - \\hat{Y}_i\\) 恒满足的代数性质有（ ）。', options: { A: '\\(\\sum e_i = 0\\)', B: '\\(\\sum e_i Y_i = 0\\)', C: '\\(\\sum e_i X_i = 0\\)', D: '\\(\\sum e_i \\hat{Y}_i = 0\\)', E: '\\(\\sum e_i^2 = 0\\)' }, correctKeys: ['A', 'C', 'D'], rationale: '由正规方程直接得 \\(\\sum e_i = 0\\)、\\(\\sum e_i X_i = 0\\)，进而推出 \\(\\sum e_i \\hat{Y}_i = 0\\)；而 \\(\\sum e_i Y_i = \\sum e_i^2 > 0\\)。', points: 2, chapterId: 2, source: '试题八多选第21题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题八多选第21题' },
  { id: 14, stem: '下列关于总体回归模型（PRM）与样本回归模型（SRF）的表述中，正确的有（ ）。', options: { A: '\\(Y = \\beta_0 + \\beta_1 X\\)', B: '\\(Y = \\beta_0 + \\beta_1 X + u\\)', C: '\\(\\hat{Y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 X\\)', D: '\\(E(Y \\mid X) = \\beta_0 + \\beta_1 X\\)', E: '\\(Y = \\hat{\\beta}_0 + \\hat{\\beta}_1 X + e\\)' }, correctKeys: ['B', 'C', 'D', 'E'], rationale: 'B 是 PRM，D 是 PRF，C 是 SRF，E 是 SRM；A 漏掉了随机干扰项 \\(u\\)。', points: 2, chapterId: 2, source: '试题八多选第24题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题八多选第24题' },
  { id: 15, stem: '关于调整可决系数 \\(\\bar{R}^2\\)（设 \\(k\\) 为含截距在内的参数总个数），下列正确表达式有（ ）。', options: { A: '\\(1 - \\frac{TSS/(n-1)}{RSS/(n-k)}\\)', B: '\\(1 - \\frac{RSS/(n-k)}{TSS/(n-1)}\\)', C: '\\(1 - (1 - R^2)\\frac{n-1}{n-k}\\)', D: '\\(1 - (1 - R^2)\\frac{n-k}{n-1}\\)', E: '\\(1 - (1 + R^2)\\frac{n-k}{n-1}\\)' }, correctKeys: ['B', 'C'], rationale: '注意分子是残差均方 \\(RSS/(n-k)\\)，分母是总均方 \\(TSS/(n-1)\\)，化简得 \\(1 - (1-R^2)\\frac{n-1}{n-k}\\)。', points: 2, chapterId: 3, source: '试题八多选第25题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题八多选第25题' },
  { id: 16, stem: '多元回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + u_i\\) 通过了整体显著性 F 检验，则真实参数可能的情况有（ ）。', options: { A: '\\(\\beta_2 = 0, \\beta_3 = 0\\)', B: '\\(\\beta_2 \\neq 0, \\beta_3 \\neq 0\\)', C: '\\(\\beta_2 = 0, \\beta_3 \\neq 0\\)', D: '\\(\\beta_2 \\neq 0, \\beta_3 = 0\\)', E: '\\(\\beta_1 = 0, \\beta_2 = 0, \\beta_3 = 0\\)' }, correctKeys: ['B', 'C', 'D'], rationale: '拒绝 \\(H_0: \\beta_2 = \\beta_3 = 0\\) 仅意味着两个斜率参数**不全为零**（至少一个不为零）。', points: 2, chapterId: 3, source: '试题六多选第22题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题六多选第22题' },
  { id: 17, stem: '设 \\(k\\) 为含截距在内的参数总个数，多元回归整体显著性 F 检验统计量的正确表达式有（ ）。', options: { A: '\\(\\frac{ESS/(n-k)}{RSS/(k-1)}\\)', B: '\\(\\frac{ESS/(k-1)}{RSS/(n-k)}\\)', C: '\\(\\frac{R^2/(k-1)}{(1-R^2)/(n-k)}\\)', D: '\\(\\frac{(1-R^2)/(n-k)}{R^2/(k-1)}\\)', E: '\\(\\frac{R^2/(n-k)}{(1-R^2)/(k-1)}\\)' }, correctKeys: ['B', 'C'], rationale: '分子自由度为斜率个数 \\(k-1\\)，分母自由度为残差自由度 \\(n-k\\)。', points: 2, chapterId: 3, source: '试题九多选第23题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题九多选第23题' },
  { id: 18, stem: '在多元线性回归分析中，关于调整可决系数 \\(\\bar{R}^2\\) 与普通 \\(R^2\\) 的关系，正确的有（ ）。', options: { A: '一般有 \\(\\bar{R}^2 < R^2\\)（\\(k > 1, R^2 < 1\\)）', B: '\\(\\bar{R}^2 \\ge R^2\\)', C: '\\(\\bar{R}^2\\) 只能大于零', D: '\\(\\bar{R}^2\\) 可能为负值', E: '新变量 \\(|t| > 1\\) 时 \\(\\bar{R}^2\\) 才会上升' }, correctKeys: ['A', 'D', 'E'], rationale: '引入自由度惩罚后 \\(\\bar{R}^2 < R^2\\)，极差拟合下可能为负，且仅当新变量 \\(|t| > 1\\) 时才提高 \\(\\bar{R}^2\\)。', points: 2, chapterId: 3, source: '总题库第3章多选第7题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章多选第7题' },
  { id: 19, stem: '关于回归平方和 ESS（\\(\\sum \\hat{y}_i^2\\)），下列说法正确的有（ ）。', options: { A: '观测值 \\(Y_i\\) 与均值 \\(\\bar{Y}\\) 离差平方和', B: '拟合值 \\(\\hat{Y}_i\\) 与均值 \\(\\bar{Y}\\) 离差平方和', C: 'TSS 与 RSS 之差', D: '反映解释变量变动所解释的 \\(Y\\) 的离差大小', E: '反映随机因素造成的不可解释波动' }, correctKeys: ['B', 'C', 'D'], rationale: 'A 是 TSS，E 是 RSS；B、C、D 均准确刻画回归平方和 ESS。', points: 2, chapterId: 3, source: '试题六多选第24题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题六多选第24题' },
  { id: 20, stem: '将非线性回归模型转换为线性回归模型，常用的数学处理方法有（ ）。', options: { A: '直接置换法', B: '对数变换法', C: '级数展开法', D: '广义最小二乘法', E: '加权最小二乘法' }, correctKeys: ['A', 'B', 'C'], rationale: 'D、E 是修正异方差/自相关的估计方法，不是非线性模型线性化变换法。', points: 2, chapterId: 4, source: '总题库第3章多选第1题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章多选第1题' },
  { id: 21, stem: '在双对数模型 \\(\\ln Y_i = \\ln \\beta_0 + \\beta_1 \\ln X_i + u_i\\) 中，下列判断正确的有（ ）。', options: { A: '\\(Y\\) 与 \\(X\\) 是非线性的', B: '\\(Y\\) 与 \\(\\beta_1\\) 是非线性的', C: '\\(\\ln Y\\) 与 \\(\\beta_1\\) 是线性的', D: '\\(\\ln Y\\) 与 \\(\\ln X\\) 是线性的', E: '\\(Y\\) 与 \\(\\ln X\\) 是线性的' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: '对数变换后在 \\((\\ln Y, \\ln X)\\) 空间及参数 \\(\\beta_1\\) 上呈线性，但在原变量 \\((Y, X)\\) 上是非线性幂函数。', points: 2, chapterId: 4, source: '试题五多选第24题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题五多选第24题' },
  { id: 22, stem: '下列计量经济分析中，最可能存在异方差问题的有（ ）。', options: { A: '用横截面数据建立家庭消费支出对家庭收入的回归', B: '用横截面数据建立企业产出对资本和劳动的回归', C: '同一国家 10 年 GDP 恒等式核算', D: '用小样本时间序列回归', E: '对企业规模差异悬殊的 15 个行业做 R&D 支出回归' }, correctKeys: ['A', 'B', 'E'], rationale: '横截面数据且个体规模差异悬殊（如高低收入家庭、大小企业/行业）是异方差最高发场景。', points: 2, chapterId: 5, source: '总题库第5章多选第1题 / 案例五', sourceCategory: 'case_study', sourceLabel: '老师案例 · 案例五' },
  { id: 23, stem: '在存在异方差的条件下，普通最小二乘（OLS）估计量仍具备的统计性质有（ ）。', options: { A: '线性性', B: '无偏性', C: '最小方差性', D: '一致性', E: '有效性' }, correctKeys: ['A', 'B', 'D'], rationale: '异方差不改变 \\(E(u \\mid X) = 0\\)，故 OLS 仍线性、无偏、一致，但丧失最小方差性（非有效）。', points: 2, chapterId: 5, source: '总题库第5章多选第2题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章多选第2题' },
  { id: 24, stem: '异方差性将会导致哪些不良后果？（ ）', options: { A: 'OLS 估计量有偏且不一致', B: 'OLS 估计量非有效（不再是 BLUE）', C: '常规方差公式估计的标准误有偏', D: '常规 t 检验与 F 检验失效', E: '基于 OLS 的区间预测不可靠' }, correctKeys: ['B', 'C', 'D', 'E'], rationale: 'A 错！异方差下 OLS 仍无偏且一致，真正被破坏的是有效性及标准误/显著性检验/区间预测。', points: 2, chapterId: 5, source: '总题库第5章多选第3题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章多选第3题' },
  { id: 25, stem: '下列哪些方法可用于检验异方差性？（ ）', options: { A: '残差图分析法', B: '方差膨胀因子法 (VIF)', C: 'Goldfeld-Quandt 分段比较法', D: 'DW 检验法', E: 'White 检验与 Glejser 检验' }, correctKeys: ['A', 'C', 'E'], rationale: 'VIF 检多重共线性，DW 检一阶自相关；其余均为异方差检验方法。', points: 2, chapterId: 5, source: '总题库第5章多选第4题 / 试题七', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章多选第4题' },
  { id: 26, stem: '设模型 \\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)，\\(\\operatorname{Var}(u_i) = \\sigma^2 f(X_i)\\)，为消除异方差对原模型变换的错误形式有（ ）。', options: { A: '保持原模型不变', B: '两边同除以 \\(\\sqrt{f(X_i)}\\)', C: '两边同除以 \\(f^2(X_i)\\)', D: '两边同乘以 \\(f(X_i)\\)', E: '两边同除以 \\(f(X_i)\\)' }, correctKeys: ['A', 'C', 'D', 'E'], rationale: '只有两边同除以标准差比例因子 **\\(\\sqrt{f(X_i)}\\)** 才能使新误差方差恒为 \\(\\sigma^2\\)。', points: 2, chapterId: 5, source: '复习题一多选第4题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 复习题一多选第4题' },
  { id: 27, stem: '当模型存在一阶自回归序列相关时，DW 检验不适用的情况有（ ）。', options: { A: '高阶线性自回归形式的序列相关', B: '模型不含截距项', C: '模型包含滞后被解释变量 \\(Y_{t-1}\\)', D: '样本数据存在缺失值', E: '正的一阶线性自回归形式 AR(1)' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: 'DW 检验专用于含截距、无滞后被解释变量、无缺失值的一阶自回归 AR(1) 误差项。', points: 2, chapterId: 6, source: '总题库第6章多选第1/3题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章多选第1' },
  { id: 28, stem: '已知 DW 临界值为 \\(d_L\\) 和 \\(d_U\\)，则 DW 检验的“不能确定（不确定）”区间包括（ ）。', options: { A: '\\(d_U \\le DW \\le 4 - d_U\\)', B: '\\(4 - d_U \\le DW \\le 4 - d_L\\)', C: '\\(d_L \\le DW \\le d_U\\)', D: '\\(4 - d_L \\le DW \\le 4\\)', E: '\\(0 \\le DW \\le d_L\\)' }, correctKeys: ['B', 'C'], rationale: '左右两个过渡盲区 \\([d_L, d_U]\\) 和 \\([4-d_U, 4-d_L]\\) 无法判定是否存在自相关。', points: 2, chapterId: 6, source: '总题库第6章多选第2题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章多选第2题' },
  { id: 29, stem: '下列哪些方法可用于检验序列相关性（含一阶与高阶）？（ ）', options: { A: '残差图法', B: 'DW 检验法', C: 'Breusch-Godfrey (BG/LM) 检验', D: 'Durbin h 检验', E: 'Glejser 检验' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: 'Glejser 检验用于异方差；其余四种均用于检验序列相关。', points: 2, chapterId: 6, source: '试题九多选第22题拓展', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题九多选第22题拓展' },
  { id: 30, stem: '序列相关情形下，常用的参数估计与矫正方法有（ ）。', options: { A: '一阶差分法（\\(\\rho \\approx 1\\)）', B: '广义差分法', C: '科克伦—奥克特 (C-O) 迭代法', D: 'Newey-West HAC 稳健标准误法', E: '岭回归估计法' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: '岭回归用于多重共线性；其余四种均针对序列相关性。', points: 2, chapterId: 6, source: '试题八多选第22题拓展', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题八多选第22题拓展' },
  { id: 31, stem: '下列哪些回归分析中很可能出现多重共线性问题？（ ）', options: { A: '资本投入与劳动投入同时作为生产函数解释变量', B: '仅含单一收入变量的简单消费函数', C: '当期收入与前期收入同时作为消费的解释变量', D: '价格、地区与消费风俗同时作为解释变量', E: '施肥量与施肥量平方同时作为小麦亩产解释变量' }, correctKeys: ['A', 'C', 'E'], rationale: '资本与劳动具共同趋势（A）、滞后变量高度相关（C）、一次项与二次项高度相关（E），易产生共线性。', points: 2, chapterId: 7, source: '总题库第7章多选第1题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章多选第1题' },
  { id: 32, stem: '当模型中解释变量之间存在高度（不完全）多重共线性时，会导致（ ）。', options: { A: '各个解释变量对被解释变量的单独影响难以精确鉴别', B: '部分解释变量与随机误差项高度相关', C: '参数估计量的方差放大、精度大幅下降', D: '系数估计值对样本数据微小变动十分敏感', E: '随机误差项必然产生序列相关' }, correctKeys: ['A', 'C', 'D'], rationale: '多重共线性是解释变量之间的样本问题，不破坏外生性（B 错），也不会直接造成误差项自相关（E 错）。', points: 2, chapterId: 7, source: '总题库第7章多选第2题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章多选第2题' },
  { id: 33, stem: '下述统计量可以用来诊断多重共线性严重程度的有（ ）。', options: { A: '简单相关系数 \\(r\\)', B: 'DW 值', C: '方差膨胀因子 (VIF)', D: '辅助回归判定系数 \\(R_j^2\\)', E: '误差项一阶自相关系数' }, correctKeys: ['A', 'C', 'D'], rationale: 'B、E 用于诊断序列相关；相关系数、VIF 与辅助回归 \\(R_j^2\\) 均用于诊断多重共线性。', points: 2, chapterId: 7, source: '总题库第7章多选第3题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章多选第3题' },
  { id: 34, stem: '常见的缓解或处理多重共线性的方法有（ ）。', options: { A: '保留重要解释变量，剔除次要共线变量', B: '利用先验信息合并变量或施加参数约束', C: '增大样本容量', D: '变量差分或对数/比值转换', E: '岭回归与主成分回归' }, correctKeys: ['A', 'B', 'C', 'D', 'E'], rationale: '以上五类均为教材与总题库认可的多重共线性常用缓解手段。', points: 2, chapterId: 7, source: '总题库第7章多选第5题 / 试题五', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章多选第5题' },
  { id: 35, stem: '在包含内生解释变量的回归模型中，可用作合格工具变量 \\(Z\\) 的变量必须具备的条件有（ ）。', options: { A: '与所替代的内生解释变量高度相关（相关性）', B: '与其他外生解释变量高度相关', C: '与随机干扰项高度相关', D: '与所替代的内生解释变量不相关', E: '与随机干扰项不相关（外生性）' }, correctKeys: ['A', 'E'], rationale: '工具变量的黄金双条件：**相关**（与内生 \\(X\\)）且**外生**（与干扰项 \\(u\\) 不相关）。', points: 2, chapterId: 8, source: '总题库第8章多选第2题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第8章多选第2题' },
  { id: 36, stem: '关于虚拟变量的表述，正确的有（ ）。', options: { A: '是定性（质的）因素的数量化', B: '通常取值为 0 或 1', C: '主要用于代表质的因素', D: '在分段回归中也可辅助刻画数量因素的门槛效应', E: '含截距时 \\(m\\) 类属性需引入 \\(m\\) 个虚拟变量' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: 'E 错！含截距时 \\(m\\) 类互斥属性只能引入 \\(m - 1\\) 个虚拟变量，否则陷入虚拟变量陷阱。', points: 2, chapterId: 8, source: '总题库第8章多选第3题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第8章多选第3题' },
  { id: 37, stem: '在消费（\\(Y\\)）对收入（\\(X\\)）回归中引入性别虚拟变量 \\(D\\)（男=1，女=0），以下设定合理的有（ ）。', options: { A: '\\(Y = \\beta_0 + \\alpha_0 D + \\beta_1 X + u\\)（加法变截距）', B: '\\(Y = \\beta_0 + \\beta_1 X + \\alpha_1 (DX) + u\\)（乘法变斜率）', C: '\\(Y = \\beta_0 + \\alpha_0 D + \\beta_1 X + \\alpha_1 (DX) + u\\)（截距斜率同变）', D: '\\(Y = \\beta_0 + \\alpha_0 D + \\alpha_1 (1-D) + \\beta_1 X + u\\)', E: '\\(Y = \\beta_0 + \\beta_1 X + u\\)（仅在无性别差异假设下）' }, correctKeys: ['A', 'B', 'C'], rationale: 'D 中 \\(D + (1-D) = 1\\) 与截距列完全共线，陷入虚拟变量陷阱！A/B/C 为三种经典合理设定。', points: 2, chapterId: 8, source: '试题五多选第23题', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 试题五多选第23题' },
  { id: 38, stem: '关于非平稳时间序列、伪回归与协整关系的说法，正确的有（ ）。', options: { A: '两个无协整关系的非平稳序列直接回归易产生伪回归', B: '伪回归常表现为高 \\(R^2\\)、显著 \\(t\\) 值与极低的 \\(DW\\) 值', C: '当 \\(R^2 > DW\\) 时需高度警惕伪回归', D: '若非平稳序列之间存在协整关系，则仍可能存在长期均衡', E: '所有时间序列只要样本量足够大就不会出现伪回归' }, correctKeys: ['A', 'B', 'C', 'D'], rationale: 'E 错！伪回归在大样本下不仅不会消失，反而会使虚高 t 值更加显著（拒绝真零假设的概率趋于 1）。', points: 2, chapterId: 8, source: '第8.4节课件综合', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 必考知识点' },
];

// ==================== 4. 计算与 EViews 读表分析题（16题，10分/题，100% 完整 EViews 表） ====================
export const calculationQuestions: CalculationQuestion[] = [
  {
    id: 1,
    chapterId: 4,
    title: '【2019–2020真题】工资二次项模型：线性判定、拟合对比、置信区间与拐点',
    question: `研究者收集了 \\(n = 9799\\) 名劳动者的工资（\\(WAGE\\)）与工作年限（\\(EXPER\\)）数据，分别构建了两个回归模型：

$$
\\begin{aligned}
(1)\\quad wage_i &= \\beta_1 + \\beta_2 exper_i + u_{1i} \\\\
(2)\\quad wage_i &= \\alpha_1 + \\alpha_2 exper_i + \\alpha_3 exper_i^2 + u_{2i}
\\end{aligned}
$$

两份完整 EViews 10 回归报告如下表所示。已知 \\(t_{0.975}(9796) = 1.9602\\)，\\(t_{0.95}(9796) = 1.6450\\)。

1. 请判断模型 (1) 和模型 (2) 是否都是线性回归模型？简要说明理由。
2. 对比两份 EViews 报告，哪个模型对样本数据拟合得更好？说明理由。
3. 根据模型 (2)，给定 \\(\\alpha = 0.05\\)，计算 \\(exper\\) 系数 \\(\\alpha_2\\) 的 95% 置信区间（保留 4 位小数）。
4. 根据模型 (2)，为获得最高工资水平，工作年限 \\(exper\\) 应为多少年？（保留整数）`,
    totalPoints: 10,
    recitationQuestionId: 31,
    eviewsTables: [
      {
        title: '表 1：模型 (1) EViews 回归输出（WAGE ~ C + EXPER）',
        dependentVar: 'WAGE',
        method: 'Least Squares',
        sample: '1 9799',
        includedObs: '9799',
        rows: [
          { variable: 'C', coef: '21.20411', stdError: '0.327554', tStat: '64.73461', prob: '0.0000' },
          { variable: 'EXPER', coef: '0.099198', stdError: '0.012522', tStat: '7.922147', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared', '0.006365'],
          ['Adjusted R-squared', '0.006264'],
          ['S.E. of regression', '16.02263'],
          ['Sum squared resid', '2515131.'],
          ['Log likelihood', '-41085.62'],
          ['F-statistic', '62.76041'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Mean dependent var', '23.46008'],
          ['S.D. dependent var', '16.07305'],
          ['Akaike info criterion', '8.386085'],
          ['Schwarz criterion', '8.387552'],
          ['Hannan-Quinn criter.', '8.386582'],
          ['Durbin-Watson stat', '1.699728'],
        ],
      },
      {
        title: '表 2：模型 (2) EViews 回归输出（WAGE ~ C + EXPER + EXPER^2）',
        dependentVar: 'WAGE',
        method: 'Least Squares',
        sample: '1 9799',
        includedObs: '9799',
        rows: [
          { variable: 'C', coef: '16.22919', stdError: '0.480134', tStat: '33.80140', prob: '0.0000' },
          { variable: 'EXPER', coef: '0.695976', stdError: '0.044243', tStat: '15.73093', prob: '0.0000' },
          { variable: 'EXPER^2', coef: '-0.012563', stdError: '0.000894', tStat: '-14.05179', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared', '0.025998'],
          ['Adjusted R-squared', '0.025799'],
          ['S.E. of regression', '15.86436'],
          ['Sum squared resid', '2465436.'],
          ['Log likelihood', '-40987.85'],
          ['F-statistic', '130.7358'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Mean dependent var', '23.46008'],
          ['S.D. dependent var', '16.07305'],
          ['Akaike info criterion', '8.366333'],
          ['Schwarz criterion', '8.368534'],
          ['Hannan-Quinn criter.', '8.367079'],
          ['Durbin-Watson stat', '1.708656'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：判断是否为线性回归模型（2分）**
都是线性回归模型。
理由：计量经济学的“线性”指的是**对参数 \\(\\beta, \\alpha\\) 线性**，不要求对变量 \\(exper\\) 线性；模型 (2) 中虽然出现 \\(exper^2\\)，但待估参数 \\(\\alpha_1, \\alpha_2, \\alpha_3\\) 全是一次项。

**第 2 步：比较拟合优度（2分）**
模型 (2) 拟合更好。
因为与模型 (1) 相比，模型 (2) 的：
- 调整可决系数更大：\\(\\bar{R}^2: 0.025799 > 0.006264\\)；
- 回归标准误更小：\\(SER: 15.86436 < 16.02263\\)；
- 残差平方和更小：\\(RSS: 2465436 < 2515131\\)；
- AIC/SC 更小（\\(8.3663 < 8.3861\\)），且 \\(EXPER^2\\) 高度显著（\\(p = 0.0000\\)）。

**第 3 步：计算 \\(\\alpha_2\\) 的 95% 置信区间（4分）**
找数：\\(\\hat{\\alpha}_2 = 0.695976\\)，\\(se(\\hat{\\alpha}_2) = 0.044243\\)，双侧临界值 \\(t_{0.025}(9796) = 1.9602\\)。
算半宽：
$$1.9602 \\times 0.044243 = 0.086725$$
算下限与上限：
$$
\\begin{aligned}
\\text{下限} &= 0.695976 - 0.086725 = 0.609251 \\approx 0.6093 \\\\
\\text{上限} &= 0.695976 + 0.086725 = 0.782701 \\approx 0.7827
\\end{aligned}
$$
结论：\\(\\alpha_2\\) 的 95% 置信区间为 \\([0.6093, \\; 0.7827]\\)。

**第 4 步：求最高工资对应工作年限拐点（2分）**
因二次项系数 \\(\\hat{\\alpha}_3 = -0.012563 < 0\\)，抛物线开口向下，存在最大值。
令一阶导数为 0：
$$
\\begin{aligned}
\\frac{\\partial \\widehat{wage}}{\\partial exper} &= 0.695976 + 2 \\times (-0.012563) \\cdot exper = 0 \\\\
exper^* &= -\\frac{0.695976}{2 \\times (-0.012563)} = 27.6994 \\approx 28\\text{（年）}
\\end{aligned}
$$`,
    rubricPoints: [
      { point: '正确判断两模型均为参数线性回归模型', score: 2 },
      { point: '依据 \\(\\bar{R}^2\\)/SER/RSS/AIC 正确判断模型(2)拟合更好', score: 2 },
      { point: '正确算出 \\(\\alpha_2\\) 的 95% 置信区间 [0.6093, 0.7827]', score: 4 },
      { point: '正确求导求出最高工资拐点约 28 年', score: 2 },
    ],
    sourceCategory: 'past_exam',
    sourceLabel: '2019–2020 期末真题',
  },
  {
    id: 2,
    chapterId: 8,
    title: '【2019–2020真题】工资完备虚拟变量与交互项模型读表分析',
    question: `基于同一批工资调查数据（\\(n = 9799\\)），定性变量地区（东北/西部/中部/南部）、种族（白人/黑人）、性别（男性/女性）引入如下模型 (3)：

$$
\\begin{aligned}
wage_i &= \\gamma_1 + \\gamma_2 educ_i + \\gamma_3 exper_i + \\gamma_4 west_i + \\gamma_5 mid_i + \\gamma_6 south_i \\\\
       &\\quad + \\gamma_7 black_i + \\gamma_8 female_i + \\gamma_9 (black_i \\cdot female_i) + v_i
\\end{aligned}
$$

完整 EViews 回归输出如下表所示。请依次回答：
1. 在不考虑定量变量（\\(educ\\) 与 \\(exper\\)）时，指出该模型的参照组（基准组）群体是什么？
2. 计算“东北地区、白人、男性，受教育 14 年、工作经历 23 年”群体的期望工资（保留 2 位小数）。
3. 相对东北地区，其他三个地区的工资差值分别是多少？在 5% 显著性水平下是否统计显著？
4. 性别和种族对工资是否存在显著的交互影响？简要说明理由。`,
    totalPoints: 10,
    recitationQuestionId: 60,
    eviewsTables: [
      {
        title: '图 3：模型 (3) 完备虚拟变量与交互项 EViews 回归输出',
        dependentVar: 'WAGE',
        method: 'Least Squares',
        sample: '1 9799',
        includedObs: '9799',
        rows: [
          { variable: 'C', coef: '-15.32428', stdError: '0.920388', tStat: '-16.64980', prob: '0.0000' },
          { variable: 'EDUC', coef: '2.619504', stdError: '0.053171', tStat: '49.26547', prob: '0.0000' },
          { variable: 'EXPER', coef: '0.191707', stdError: '0.011291', tStat: '16.97901', prob: '0.0000' },
          { variable: 'WEST', coef: '0.291797', stdError: '0.438966', tStat: '0.664737', prob: '0.5062' },
          { variable: 'MID', coef: '-2.174738', stdError: '0.429589', tStat: '-5.062371', prob: '0.0000' },
          { variable: 'SOUTH', coef: '-0.681550', stdError: '0.413749', tStat: '-1.647255', prob: '0.0995' },
          { variable: 'BLACK', coef: '-4.317660', stdError: '0.744270', tStat: '-5.801200', prob: '0.0000' },
          { variable: 'FEMALE', coef: '-4.209497', stdError: '0.304749', tStat: '-13.81301', prob: '0.0000' },
          { variable: 'BLACK*FEMALE', coef: '3.260838', stdError: '1.009984', tStat: '3.228605', prob: '0.0012' },
        ],
        statsLeft: [
          ['R-squared', '0.218129'],
          ['Adjusted R-squared', '0.217490'],
          ['S.E. of regression', '14.21815'],
          ['Sum squared resid', '1979105.'],
          ['Log likelihood', '-39911.31'],
          ['F-statistic', '341.4065'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Mean dependent var', '23.46008'],
          ['S.D. dependent var', '16.07305'],
          ['Akaike info criterion', '8.147833'],
          ['Schwarz criterion', '8.154437'],
          ['Hannan-Quinn criter.', '8.150071'],
          ['Durbin-Watson stat', '1.855476'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：找参照组/基准组（2分）**
把模型里**未放入**的类别找回来：
- 地区缺 \\(northeast\\) → **东北地区**；
- 种族缺 \\(white\\) → **白人**；
- 性别缺 \\(male\\) → **男性**。
故参照组群体为：**东北地区、白人、男性**。

**第 2 步：计算基准组特定个体期望工资（3分）**
该个体属于基准组，全部虚拟变量取 0：
$$
\\begin{aligned}
E(wage) &= \\hat{\\gamma}_1 + \\hat{\\gamma}_2 \\times 14 + \\hat{\\gamma}_3 \\times 23 \\\\
        &= -15.32428 + 2.619504 \\times 14 + 0.191707 \\times 23 \\\\
        &= -15.32428 + 36.673056 + 4.409261 \\\\
        &= 25.758037 \\approx 25.76
\\end{aligned}
$$

**第 3 步：三地区相对东北地区的差值与 5% 显著性（3分）**
对照上表系数与 \\(Prob.\\) 值（显著性水平 \\(\\alpha = 0.05\\)）：
- 西部（WEST）：差值 **+0.2918**，\\(p = 0.5062 > 0.05\\)，**不显著**；
- 中部（MID）：差值 **-2.1747**，\\(p = 0.0000 < 0.05\\)，**显著**（比东北显著低约 2.17）；
- 南部（SOUTH）：差值 **-0.6816**，\\(p = 0.0995 > 0.05\\)，**不显著**（仅在 10% 水平显著）。

**第 4 步：判断种族 × 性别交互影响（2分）**
存在显著的交互影响。
上表中交互项 \\(BLACK \\times FEMALE\\) 的系数为 \\(3.260838\\)，\\(t = 3.228605\\)，\\(p = 0.0012 < 0.05\\)，拒绝“无交互作用”的原假设。`,
    rubricPoints: [
      { point: '正确指出基准组为“东北地区、白人、男性”', score: 2 },
      { point: '正确算出期望工资 25.76', score: 3 },
      { point: '准确列出三地区差值并正确用 p 值判断 5% 显著性', score: 3 },
      { point: '正确依据交互项 p=0.0012 判断存在显著交互影响', score: 2 },
    ],
    sourceCategory: 'past_exam',
    sourceLabel: '2019–2020 期末真题',
  },
  {
    id: 3,
    chapterId: 3,
    title: '【2022–2023真题第1–3题】交通事故回归表基准组、预测与空白项 a/b/c 求解',
    question: `收集 1981M01–1989M12 月度数据（\\(n = 108\\)），部分样本与变量定义见下表：

| year | month | PRCFAT | UNEM |
|---:|:---:|---:|---:|
| 1981 | JAN | 0.90 | 7.9 |
| 1981 | FEB | 0.91 | 8.0 |
| 1981 | MAR | 0.91 | 7.4 |
| 1981 | APR | 0.98 | 7.2 |
| 1981 | JUN | 1.08 | 6.7 |
| 1981 | JUL | 1.22 | 7.4 |
| 1989 | AUG | 0.98 | 4.7 |
| 1989 | OCT | 0.87 | 4.6 |
| 1989 | DEC | 0.84 | 4.8 |

| 变量 | 定义 | 取值说明 |
|:---|:---|:---|
| month | 月度 | 定性变量，转为 12 个虚拟变量 \\(JAN_t \\dots DEC_t\\) |
| PRCFAT | 交通事故率 | 定量变量，致命交通事故百分数 |
| UNEM | 失业率 | 定量变量，百分数值（%） |

研究人员构建模型 (1)：

$$
\\begin{aligned}
PRCFAT_t &= \\beta_1 + \\beta_2 FEB_t + \\beta_3 MAR_t + \\beta_4 APR_t + \\beta_5 MAY_t + \\beta_6 JUN_t \\\\
         &\\quad + \\beta_7 JUL_t + \\beta_8 AUG_t + \\beta_9 SEP_t + \\beta_{10} OCT_t + \\beta_{11} NOV_t + \\beta_{12} DEC_t \\\\
         &\\quad + \\beta_{13} UNEM_t + u_t
\\end{aligned}
$$

请结合下方完整 EViews 输出（挖空项 \\(a, b, c\\) 已高亮）回答：
1. 指出基础组是什么，并写出基础组期望致命交通事故率的理论表达式。
2. 给定失业率 \\(UNEM = 10\\)，计算 10 月份（\\(OCT = 1\\)）致命交通事故率估计值（保留 2 位小数）。
3. 分别计算空白项 \\(a\\)、\\(b\\)、\\(c\\)（保留 4 位小数）。`,
    totalPoints: 10,
    recitationQuestionId: 23,
    eviewsTables: [
      {
        title: '图 1：交通事故模型 (1) EViews OLS 报告（含挖空项 a / b / c）',
        dependentVar: 'PRCFAT',
        method: 'Least Squares',
        sample: '1981M01 1989M12',
        includedObs: '108',
        rows: [
          { variable: 'C', coef: '0.729122', stdError: '0.039315', tStat: '18.54564', prob: '0.0000' },
          { variable: 'FEB', coef: '-0.004413', stdError: '0.033790', tStat: '-0.130588', prob: '0.8964' },
          { variable: 'MAR', coef: '0.004964', stdError: '0.033822', tStat: '0.146775', prob: '0.8836' },
          { variable: 'APR', coef: '0.069838', stdError: '0.033915', tStat: '2.059235', prob: '0.0422' },
          { variable: 'MAY', coef: '0.096234', stdError: '0.034032', tStat: '2.827713', prob: '0.0057' },
          { variable: 'JUN', coef: '0.116009', stdError: '0.033918', tStat: '3.420254', prob: '0.0009' },
          { variable: 'JUL', coef: '0.175646', stdError: '0.033798', tStat: '5.196869', prob: '0.0000' },
          { variable: 'AUG', coef: '0.203946', stdError: '0.033926', tStat: '6.011451', prob: '0.0000' },
          { variable: 'SEP', coef: '0.176106', stdError: '0.034049', tStat: '5.172256', prob: '0.0000' },
          { variable: 'OCT', coef: '0.114739', stdError: '0.034038', tStat: '3.370942', prob: '0.0911' },
          { variable: 'NOV', coef: '0.022436', stdError: '0.033992', tStat: '0.660009', prob: '0.5108' },
          { variable: 'DEC', coef: '0.019150', stdError: '0.034054', tStat: '0.562330', prob: '0.5752' },
          { variable: 'UNEM', coef: '0.010225', stdError: '0.003975', tStat: 'a (____)', prob: '0.0118', highlightBlank: true },
        ],
        statsLeft: [
          ['R-squared', '0.541818'],
          ['Adjusted R-squared', 'b (____)'],
          ['S.E. of regression', '0.071677'],
          ['Sum squared resid', '0.488077'],
          ['Log likelihood', '138.3230'],
          ['F-statistic', 'c (____)'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Mean dependent var', '0.885636'],
          ['S.D. dependent var', '0.099778'],
          ['Akaike info criterion', '-2.320795'],
          ['Schwarz criterion', '-1.997946'],
          ['Hannan-Quinn criter.', '-2.189892'],
          ['Durbin-Watson stat', '0.844303'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：确定基础组与理论表达式（2分）**
12 个月中唯独未放入模型的是 1 月份（\\(JAN\\)），故基础组为 **1 月份**。
当 \\(FEB = MAR = \\dots = DEC = 0\\) 时：
$$E(PRCFAT_t \\mid \\text{1月}, UNEM_t) = \\beta_1 + \\beta_{13} UNEM_t$$

**第 2 步：计算 10 月、\\(UNEM = 10\\) 的估计值（2分）**
$$
\\begin{aligned}
\\widehat{PRCFAT} &= \\hat{\\beta}_1 + \\hat{\\beta}_{10} + \\hat{\\beta}_{13} \\times 10 \\\\
                  &= 0.729122 + 0.114739 + 0.010225 \\times 10 \\\\
                  &= 0.946111 \\approx 0.95
\\end{aligned}
$$

**第 3 步：求解空白项 a、b、c（6分）**
模型含 11 个月度虚拟变量 + 1 个失业率 = **\\(k = 12\\)** 个解释变量（共 13 个待估参数），\\(n = 108\\)，残差自由度 \\(n - k - 1 = 95\\)。
- **求 \\(a\\)**：
$$a = \\frac{0.010225}{0.003975} \\approx 2.5723$$
- **求 \\(b\\)**：
$$b = 1 - (1 - 0.541818) \\times \\frac{107}{95} = 1 - 0.516057 \\approx 0.4839$$
- **求 \\(c\\)**：
$$c = \\frac{0.541818 / 12}{0.458182 / 95} = \\frac{0.0451515}{0.00482297} \\approx 9.3618$$`,
    rubricPoints: [
      { point: '正确指出 1 月为基准组并写出理论表达式', score: 2 },
      { point: '正确算出 10 月估计值 0.95', score: 2 },
      { point: '正确算出 a = 2.5723', score: 2 },
      { point: '正确算出 b = 0.4839', score: 2 },
      { point: '正确算出 c = 9.3618', score: 2 },
    ],
    sourceCategory: 'past_exam',
    sourceLabel: '2022–2023 期末真题',
  },
  {
    id: 4,
    chapterId: 8,
    title: '【2022–2023真题第4题】虚拟变量“换基准组”系数换算',
    question: `延续上题交通事故案例，原模型 (1) 以 **1 月** 为基准组：

$$
\\begin{aligned}
(1)\\quad PRCFAT_t &= \\beta_1 + \\beta_2 FEB_t + \\dots + \\beta_{10} OCT_t + \\beta_{11} NOV_t \\\\
                   &\\quad + \\beta_{12} DEC_t + \\beta_{13} UNEM_t + u_t
\\end{aligned}
$$

已知原估计值：\\(\\hat{\\beta}_1 = 0.729122\\)，\\(\\hat{\\beta}_{10} = 0.114739\\)，\\(\\hat{\\beta}_{12} = 0.019150\\)，\\(\\hat{\\beta}_{13} = 0.010225\\)。

现在改用 **12 月** 为新基准组，建立模型 (2)：

$$
\\begin{aligned}
(2)\\quad PRCFAT_t &= \\alpha_1 + \\alpha_2 JAN_t + \\dots + \\alpha_{11} OCT_t + \\alpha_{12} NOV_t \\\\
                   &\\quad + \\alpha_{13} UNEM_t + u_t
\\end{aligned}
$$

求 \\(\\hat{\\alpha}_1\\)、\\(\\hat{\\alpha}_{11}\\)、\\(\\hat{\\alpha}_{13}\\)（保留 4 位小数），并用“绝对高度法”反验 10 月、\\(UNEM=10\\) 的预测值是否完全一致。`,
    totalPoints: 10,
    recitationQuestionId: 61,
    sampleAnswer: `**小白直觉（“量身高”原理）**
换基准组只是**换了一把尺子的零刻度**，每个月自己的“真实绝对高度”和失业率斜率根本没变！

**第 1 步：算出各月“绝对截距高度”（3分）**
- 1 月高度 = \\(\\hat{\\beta}_1 = 0.729122\\)
- 10 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{10} = 0.729122 + 0.114739 = 0.843861\\)
- 12 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272\\)

**第 2 步：算出新模型 (2) 的 3 个目标系数（5分）**
$$
\\begin{aligned}
\\hat{\\alpha}_1 &= \\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272 \\approx 0.7483 \\\\
\\hat{\\alpha}_{11} &= \\hat{\\beta}_{10} - \\hat{\\beta}_{12} = 0.114739 - 0.019150 = 0.095589 \\approx 0.0956 \\\\
\\hat{\\alpha}_{13} &= \\hat{\\beta}_{13} = 0.010225 \\approx 0.0102
\\end{aligned}
$$

**第 3 步：代入反验（2分）**
用模型 (2) 算 10 月、\\(UNEM = 10\\) 的预测值：
$$\\widehat{PRCFAT} = 0.748272 + 0.095589 + 0.010225 \\times 10 = 0.946111 \\approx 0.95$$
与模型 (1) 算出的 \\(0.946111\\) 小数点后 6 位完全一致！`,
    rubricPoints: [
      { point: '正确求得新截距 \\(\\hat{\\alpha}_1 = 0.7483\\)', score: 3 },
      { point: '正确求得新 10 月系数 \\(\\hat{\\alpha}_{11} = 0.0956\\)', score: 3 },
      { point: '明确指出斜率 \\(\\hat{\\alpha}_{13} = 0.0102\\) 不变', score: 2 },
      { point: '成功反验预测值仍为 0.9461（0.95）', score: 2 },
    ],
    sourceCategory: 'past_exam',
    sourceLabel: '2022–2023 期末真题',
  },
  {
    id: 5,
    chapterId: 6,
    title: '【2022–2023真题第5–7题】DW 检验、残差辅助回归与 Newey-West HAC 矫正全表',
    question: `延续交通事故模型 (1)（\\(n = 108\\)），原 OLS 报告中 \\(DW = 0.844303\\)，已知 95% 置信水平下临界值 \\(d_L = 1.42\\)，\\(d_U = 1.94\\)。研究者进一步做了残差辅助回归（图 2）以及某种稳健矫正报告（图 3），完整 EViews 输出如下。

1. 完成 DW 检验并给出检验结论。
2. 用 DW 计算 \\(\\hat{\\rho}\\)（保留 4 位小数），并与图 2 残差辅助回归系数比较。
3. 指出图 3 所采用的矫正方法名称，并对比矫正前后哪些指标不变、哪些指标改变。`,
    totalPoints: 10,
    recitationQuestionId: 45,
    eviewsTables: [
      {
        title: '图 2：残差一阶自相关辅助回归 EViews 报告（ET ~ ET(-1)）',
        dependentVar: 'ET',
        method: 'Least Squares',
        sample: '1981M02 1989M12',
        includedObs: '107 after adjustments',
        rows: [
          { variable: 'ET(-1)', coef: '0.569560', stdError: '0.079004', tStat: '7.209270', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared', '0.328893'],
          ['Adjusted R-squared', '0.328893'],
          ['S.E. of regression', '0.055110'],
          ['Sum squared resid', '0.321931'],
          ['Log likelihood', '158.8078'],
          ['Durbin-Watson stat', '2.171208'],
        ],
        statsRight: [
          ['Mean dependent var', '-0.000851'],
          ['S.D. dependent var', '0.067272'],
          ['Akaike info criterion', '-2.949679'],
          ['Schwarz criterion', '-2.924699'],
          ['Hannan-Quinn criter.', '-2.939552'],
        ],
      },
      {
        title: '图 3：Newey-West HAC 矫正后 EViews 回归报告',
        dependentVar: 'PRCFAT',
        method: 'Least Squares',
        sample: '1981M01 1989M12',
        includedObs: '108',
        extraNote: 'HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = 5.0000)',
        rows: [
          { variable: 'C', coef: '0.729122', stdError: '0.032158', tStat: '22.67322', prob: '0.0000' },
          { variable: 'FEB', coef: '-0.004413', stdError: '0.019286', tStat: '-0.228800', prob: '0.8195' },
          { variable: 'MAR', coef: '0.004964', stdError: '0.025108', tStat: '0.197722', prob: '0.8437' },
          { variable: 'APR', coef: '0.069838', stdError: '0.029779', tStat: '2.345218', prob: '0.0211' },
          { variable: 'MAY', coef: '0.096234', stdError: '0.024874', tStat: '3.868792', prob: '0.0002' },
          { variable: 'JUN', coef: '0.116009', stdError: '0.038660', tStat: '3.000752', prob: '0.0034' },
          { variable: 'JUL', coef: '0.175646', stdError: '0.042875', tStat: '4.096730', prob: '0.0001' },
          { variable: 'AUG', coef: '0.203946', stdError: '0.033239', tStat: '6.135676', prob: '0.0000' },
          { variable: 'SEP', coef: '0.176108', stdError: '0.033052', tStat: '5.328139', prob: '0.0000' },
          { variable: 'OCT', coef: '0.114739', stdError: '0.030239', tStat: '3.794433', prob: '0.0003' },
          { variable: 'NOV', coef: '0.022435', stdError: '0.029942', tStat: '0.749279', prob: '0.4555' },
          { variable: 'DEC', coef: '0.019150', stdError: '0.027293', tStat: '0.701624', prob: '0.4846' },
          { variable: 'UNEM', coef: '0.010225', stdError: '0.004102', tStat: '2.492857', prob: '0.0144' },
        ],
        statsLeft: [
          ['R-squared', '0.541818'],
          ['Adjusted R-squared', '0.483943'],
          ['S.E. of regression', '0.071677'],
          ['Sum squared resid', '0.488077'],
          ['Log likelihood', '138.3230'],
          ['F-statistic', '9.361782'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Mean dependent var', '0.885636'],
          ['S.D. dependent var', '0.099778'],
          ['Akaike info criterion', '-2.320795'],
          ['Schwarz criterion', '-1.997946'],
          ['Hannan-Quinn criter.', '-2.189892'],
          ['Durbin-Watson stat', '0.844303'],
          ['Wald F-statistic', '8.876869'],
          ['Prob(Wald F-statistic)', '0.000000'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：完成 DW 检验（4分）**
- 假设：\\(H_0: \\rho = 0\\)（不存在一阶自相关）；\\(H_1: \\rho \\neq 0\\)（存在一阶自相关）。
- 判断：\\(0 < DW = 0.844303 < d_L = 1.42\\)。
- 结论：拒绝 \\(H_0\\)，模型存在显著的**一阶正自相关**。

**第 2 步：估算 \\(\\hat{\\rho}\\) 并对比图 2（3分）**
$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.844303}{2} = 0.577848 \\approx 0.5778$$
图 2 残差无截距辅助回归得 \\(\\hat{\\rho} = 0.569560\\)（\\(t = 7.2093, \\; p = 0.0000\\)），二者高度吻合，互相印证一阶正自相关。

**第 3 步：识别矫正方法及前后变化（3分）**
- 方法：**Newey-West HAC 稳健标准误法**（Bartlett 核函数，带宽 5）。
- **不变项**：所有回归系数点估计值（Coefficient）、\\(R^2\\)、\\(\\bar{R}^2\\)、RSS、SER、AIC/SC 与 DW 值均完全不变。
- **变化项**：标准误（Std. Error）、\\(t\\) 值与 \\(p\\) 值被修正（如 \\(UNEM\\) 的 \\(se\\) 从 0.003975 变为 0.004102，\\(t\\) 从 2.5723 变为 2.4929，\\(p\\) 从 0.0118 变为 0.0144），并新增报告 **Wald F-statistic = 8.876869**（\\(p = 0.0000\\)）。`,
    rubricPoints: [
      { point: '规范写出假设并准确判定存在一阶正自相关', score: 4 },
      { point: '正确算出 \\(\\hat{\\rho} = 0.5778\\) 并与辅助回归 0.5696 对比', score: 3 },
      { point: '准确识别 Newey-West HAC 法并列出不变/变化指标', score: 3 },
    ],
    sourceCategory: 'past_exam',
    sourceLabel: '2022–2023 期末真题',
  },
  {
    id: 6,
    chapterId: 6,
    title: '【试题一经典】国债发行量与 GDP 双对数 EViews 表读表、DW 检验与广义差分',
    question: `利用 1985–2003 年共 19 年数据研究经济增长与国债发行的关系，建立双对数模型 \\(\\ln(GDP_t) = \\beta_0 + \\beta_1 \\ln(DEBT_t) + u_t\\)，完整 EViews 输出如下表所示。已知 \\(\\alpha = 0.05\\) 时 \\(d_L = 1.074\\)，\\(d_U = 1.536\\)。

1. 写出样本回归方程并解释斜率系数 \\(0.65\\) 的经济含义。
2. 完成 DW 检验，判断模型是否存在一阶自相关？
3. 利用 DW 计算近似一阶自相关系数 \\(\\hat{\\rho}\\)，并写出修正后的广义差分回归方程。`,
    totalPoints: 10,
    recitationQuestionId: 44,
    eviewsTables: [
      {
        title: '试题一原表：LOG(GDP) ~ C + LOG(DEBT) EViews 回归输出',
        dependentVar: 'LOG(GDP)',
        method: 'Least Squares',
        sample: '1985 2003',
        includedObs: '19',
        extraNote: '注：原试题印刷的 Adjusted R-squared (0.983) 高于 R-squared (0.981) 属原卷排版笔误，理论上应为 1-(1-0.981)×18/17 ≈ 0.980。',
        rows: [
          { variable: 'C', coef: '6.03', stdError: '0.14', tStat: '43.2', prob: '0.0000' },
          { variable: 'LOG(DEBT)', coef: '0.65', stdError: '0.02', tStat: '32.8', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared', '0.981'],
          ['Adjusted R-squared', '0.983*'],
          ['S.E. of regression', '0.11'],
          ['Sum squared resid', '0.21'],
          ['Log likelihood', '15.8'],
          ['F-statistic', '1075.5'],
          ['Prob(F-statistic)', '0.0000'],
        ],
        statsRight: [
          ['Mean dependent var', '10.53'],
          ['S.D. dependent var', '0.86'],
          ['Akaike info criterion', '-1.46'],
          ['Schwarz criterion', '-1.36'],
          ['Durbin-Watson stat', '0.81'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：回归方程与经济含义（3分）**
$$\\widehat{\\ln(GDP_t)} = 6.03 + 0.65 \\ln(DEBT_t)$$
双对数模型斜率即为弹性：国债发行量 \\(DEBT\\) 每增加 **1%**，国内生产总值 \\(GDP\\) 平均增长 **0.65%**。

**第 2 步：DW 检验（3分）**
- 假设：\\(H_0: \\rho = 0\\)；\\(H_1: \\rho \\neq 0\\)。
- 比较：\\(0 < DW = 0.81 < d_L = 1.074\\)。
- 结论：拒绝 \\(H_0\\)，模型存在显著的**一阶正自相关**。

**第 3 步：估算 \\(\\hat{\\rho}\\) 并写广义差分方程（4分）**
$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.81}{2} = 0.595 \\approx 0.60$$
将原方程滞后一期乘以 \\(0.60\\)，与当期方程相减（修正原卷印刷笔误 \\(0.60.6\\) 与 \\(T-1\\)）：
$$
\\begin{aligned}
\\ln(GDP_t) - 0.60\\ln(GDP_{t-1}) &= 0.40\\beta_0 + \\beta_1\\bigl(\\ln(DEBT_t) - 0.60\\ln(DEBT_{t-1})\\bigr) + v_t
\\end{aligned}
$$
对变换后的新模型执行 OLS 即可消除一阶正自相关。`,
    rubricPoints: [
      { point: '正确写出回归方程并解释弹性 0.65 含义', score: 3 },
      { point: '正确依据 DW=0.81 < dL=1.074 判定一阶正自相关', score: 3 },
      { point: '正确算出 ρ≈0.595（0.60）并写出准确广义差分方程', score: 4 },
    ],
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 试题一经典',
  },
  {
    id: 7,
    chapterId: 3,
    title: '【试题七经典】农村居民消费支出双对数模型完整 EViews 读表与四大检验',
    question: `考察从事农业经营收入（\\(X_1\\)）和其他收入（\\(X_2\\)）对农村居民消费支出（\\(Y\\)）的影响，建立双对数模型 \\(\\ln Y = b_0 + b_1 \\ln X_1 + b_2 \\ln X_2 + u\\)，完整 EViews 输出如下表所示。已知 \\(t_{0.025}(28) = 2.048\\)，\\(F_{0.05}(2, 28) = 3.34\\)，\\(d_U = 1.57\\)。

请完成：
1. 写出回归方程并解释 \\(b_1, b_2\\) 的经济含义。
2. 完成单个变量显著性 \\(t\\) 检验（\\(\\alpha = 0.05\\)）。
3. 校验 \\(\\bar{R}^2\\) 与整体显著性 \\(F\\) 统计量并下结论。
4. 判断模型是否存在一阶自相关。`,
    totalPoints: 10,
    recitationQuestionId: 24,
    eviewsTables: [
      {
        title: '试题七原表：LNY ~ C + LNX1 + LNX2 EViews 回归输出',
        dependentVar: 'LNY',
        method: 'Least Squares',
        sample: '1 31',
        includedObs: '31',
        rows: [
          { variable: 'C', coef: '1.602583', stdError: '0.860976', tStat: '1.861356', prob: '0.0732' },
          { variable: 'LNX1', coef: '0.325408', stdError: '0.103769', tStat: '3.135885', prob: '0.0040' },
          { variable: 'LNX2', coef: '0.507078', stdError: '0.048599', tStat: '10.43388', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared', '0.796507'],
          ['Adjusted R-squared', '0.781971'],
          ['S.E. of regression', '0.170267'],
          ['Sum squared resid', '0.811744'],
          ['Log likelihood', '12.47256'],
          ['F-statistic', '54.79831'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Mean dependent var', '7.448706'],
          ['S.D. dependent var', '0.364648'],
          ['Akaike info criterion', '-0.611133'],
          ['Schwarz criterion', '-0.472360'],
          ['Durbin-Watson stat', '1.964715'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：回归方程与经济含义（3分）**
$$\\widehat{\\ln Y} = 1.602583 + 0.325408 \\ln X_1 + 0.507078 \\ln X_2$$
- 其他收入不变时，人均经营收入每增加 **1%**，人均消费支出平均增加 **0.3254%**；
- 经营收入不变时，人均其他收入每增加 **1%**，人均消费支出平均增加 **0.5071%**。

**第 2 步：变量显著性 t 检验（2分）**
自由度 \\(n - k - 1 = 31 - 2 - 1 = 28\\)，临界值 \\(t_{0.025}(28) = 2.048\\)：
- \\(t_1 = 3.1359 > 2.048\\)（\\(p = 0.0040 < 0.05\\)），\\(LNX1\\) 显著；
- \\(t_2 = 10.4339 > 2.048\\)（\\(p = 0.0000 < 0.05\\)），\\(LNX2\\) 高度显著。

**第 3 步：校验 \\(\\bar{R}^2\\) 与整体 F 检验（3分）**
$$
\\begin{aligned}
\\bar{R}^2 &= 1 - (1 - 0.796507) \\times \\frac{30}{28} \\approx 0.781972 \\\\
F &= \\frac{0.796507 / 2}{(1 - 0.796507) / 28} \\approx 54.7984 > 3.34
\\end{aligned}
$$
且 \\(Prob(F) = 0.000000\\)，故方程整体高度显著，两类收入共同解释消费对数总变差的 **79.65%**。

**第 4 步：自相关 DW 检验（2分）**
\\(d_U = 1.57 < DW = 1.964715 < 4 - d_U = 2.43\\)（且接近 2），故在 95% 置信水平下**不存在一阶自相关**。`,
    rubricPoints: [
      { point: '正确写出方程并解释双对数偏弹性含义', score: 3 },
      { point: '正确用自由度 28 或 p 值完成 t 检验', score: 2 },
      { point: '正确验算 adj-R² 与 F 统计量并判整体显著', score: 3 },
      { point: '正确依据 dU < DW < 4-dU 判无一阶自相关', score: 2 },
    ],
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 试题七经典',
  },
  {
    id: 8,
    chapterId: 4,
    title: '【案例二】美国咖啡需求函数：双对数弹性模型与线性模型对比',
    question: `基于 1970–1980 年美国咖啡消费量 \\(Y\\)（杯/日·人）与实际零售价格 \\(X\\)（美元/磅）数据（\\(n = 11\\)，均值 \\(\\bar{Y} = 2.206364\\)，\\(\\bar{X} = 1.010909\\)），分别估计双对数模型与线性模型，完整 EViews 输出如下两表。

1. 写出双对数模型与线性模型的回归方程。
2. 解释双对数模型价格弹性 \\(-0.2530\\) 的含义，判断咖啡是否富有价格弹性。
3. 计算线性模型在样本均值处的平均价格弹性，并与双对数模型常弹性对比。
4. 提示：能否直接对比两表的 \\(R^2\\)（0.7448 vs 0.6628）来决定模型优劣？说明理由。`,
    totalPoints: 10,
    recitationQuestionId: 30,
    eviewsTables: [
      {
        title: '案例二表 1：双对数模型 EViews 输出（LY ~ C + LX）',
        dependentVar: 'LY',
        method: 'Least Squares',
        sample: '1970 1980',
        includedObs: '11',
        rows: [
          { variable: 'C', coef: '0.777418', stdError: '0.015242', tStat: '51.00455', prob: '0.0000' },
          { variable: 'LX', coef: '-0.253046', stdError: '0.049374', tStat: '-5.125086', prob: '0.0006' },
        ],
        statsLeft: [
          ['R-squared', '0.744800'],
          ['Adjusted R-squared', '0.716445'],
          ['S.E. of regression', '0.050148'],
          ['Sum squared resid', '0.022633'],
          ['Log likelihood', '18.41600'],
          ['F-statistic', '26.26651'],
          ['Prob(F-statistic)', '0.000624'],
        ],
        statsRight: [
          ['Mean dependent var', '0.787284'],
          ['S.D. dependent var', '0.094174'],
          ['Akaike info criterion', '-2.984727'],
          ['Schwarz criterion', '-2.912383'],
          ['Durbin-Watson stat', '0.680136'],
        ],
      },
      {
        title: '案例二表 2：线性模型 EViews 输出（Y ~ C + X）',
        dependentVar: 'Y',
        method: 'Least Squares',
        sample: '1970 1980',
        includedObs: '11',
        rows: [
          { variable: 'C', coef: '2.691124', stdError: '0.121622', tStat: '22.12686', prob: '0.0000' },
          { variable: 'X', coef: '-0.479529', stdError: '0.114022', tStat: '-4.205592', prob: '0.0023' },
        ],
        statsLeft: [
          ['R-squared', '0.662757'],
          ['Adjusted R-squared', '0.625286'],
          ['S.E. of regression', '0.128703'],
          ['Sum squared resid', '0.149080'],
          ['Log likelihood', '8.048108'],
          ['F-statistic', '17.68700'],
          ['Prob(F-statistic)', '0.002288'],
        ],
        statsRight: [
          ['Mean dependent var', '2.206364'],
          ['S.D. dependent var', '0.210251'],
          ['Akaike info criterion', '-1.099656'],
          ['Schwarz criterion', '-1.027311'],
          ['Durbin-Watson stat', '0.726590'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：写出两模型回归方程（2分）**
$$
\\begin{aligned}
\\widehat{\\ln Y} &= 0.777418 - 0.253046 \\ln X \\\\
\\hat{Y} &= 2.691124 - 0.479529 X
\\end{aligned}
$$

**第 2 步：双对数弹性解释（2分）**
咖啡实际零售价格每上涨 **1%**，每日人均咖啡需求量平均下降 **0.2530%**。因 \\(|-0.2530| < 1\\)，说明咖啡需求**缺乏价格弹性**（生活刚需/习惯品特征）。

**第 3 步：计算线性模型均值弹性并对比（3分）**
$$E = \\hat{\\beta}_1 \\cdot \\frac{\\bar{X}}{\\bar{Y}} = -0.479529 \\times \\frac{1.010909}{2.206364} \\approx -0.2197$$
线性模型的弹性随价格与消费量水平不断变动；双对数模型在整个样本区间内弹性恒定为 **-0.2530**，经济学含义更直观。

**第 4 步：能否直接比较两个 \\(R^2\\)？（3分）**
**严格来说不能直接比较！**
因为两模型的被解释变量分别是 \\(\\ln Y\\) 与 \\(Y\\)，总离差平方和 TSS 量纲与数值完全不同；只有先将 \\(\\widehat{\\ln Y}\\) 还原成 \\(\\hat{Y} = \\exp(\\widehat{\\ln Y})\\) 再计算同量纲残差平方和，或结合散点图线性度/经济含义判断，才是严谨做法。此外两表 \\(DW\\) 均在 0.68~0.73，提示时序存在正自相关。`,
    rubricPoints: [
      { point: '正确写出双对数与线性两回归方程', score: 2 },
      { point: '正确解释弹性 -0.2530 并判定缺乏弹性', score: 2 },
      { point: '正确算出均值弹性 -0.2197 并说明常弹性与变弹性区别', score: 3 },
      { point: '准确指出因变量形式不同不可直接比较原始 R²', score: 3 },
    ],
    sourceCategory: 'case_study',
    sourceLabel: '老师案例 · 案例二',
  },
  {
    id: 9,
    chapterId: 5,
    title: '【案例五】高技术行业 R&D 支出异方差：OLS、Glejser 检验与 WLS 全对比',
    question: `利用我国 2003 年 15 个高技术行业（\\(n = 15\\)）的销售收入 \\(X\\) 与研发经费 \\(Y\\)（R&D）截面数据，依次得到初始 OLS、Glejser 无截距辅助回归（\\(|e_i| \\sim X_i\\)）以及 WLS 加权回归的完整 EViews 报告如下。

1. 根据 Glejser 辅助回归表，判断是否拒绝同方差原假设？
2. 对比初始 OLS 与 WLS 回归表，说明斜率系数、标准误与 \\(t\\) 值发生了怎样的变化？
3. 本案例中初始 OLS 对斜率标准误是高估了还是低估了？给出量化比例。`,
    totalPoints: 10,
    recitationQuestionId: 37,
    eviewsTables: [
      {
        title: '案例五表 1：初始 OLS 回归输出（R&D ~ C + X）',
        dependentVar: 'R&D',
        method: 'Least Squares',
        sample: '1 15',
        includedObs: '15',
        rows: [
          { variable: 'C', coef: '7555.035', stdError: '52744.76', tStat: '0.143238', prob: '0.8883' },
          { variable: 'X (产品销售收入)', coef: '0.012651', stdError: '0.003585', tStat: '3.528735', prob: '0.0037' },
        ],
        statsLeft: [
          ['R-squared', '0.489234'],
          ['Adjusted R-squared', '0.449944'],
          ['S.E. of regression', '143143.5'],
          ['Sum squared resid', '2.66E+11'],
          ['F-statistic', '12.45197'],
          ['Prob(F-statistic)', '0.003704'],
        ],
        statsRight: [
          ['Mean dependent var', '140340.8'],
          ['S.D. dependent var', '193004.9'],
          ['Akaike info criterion', '26.70465'],
          ['Schwarz criterion', '26.79906'],
          ['Durbin-Watson stat', '1.222721'],
        ],
      },
      {
        title: '案例五表 2：Glejser 异方差检验辅助回归（|E| ~ X）',
        dependentVar: 'ABS(E)',
        method: 'Least Squares',
        sample: '1 15',
        includedObs: '15',
        rows: [
          { variable: 'X (产品销售收入)', coef: '0.007801', stdError: '0.001230', tStat: '6.339790', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared', '0.620822'],
          ['Adjusted R-squared', '0.620822'],
          ['S.E. of regression', '70108.71'],
          ['Sum squared resid', '6.88E+10'],
        ],
        statsRight: [
          ['Mean dependent var', '75228.82'],
          ['S.D. dependent var', '113854.6'],
          ['Durbin-Watson stat', '1.158573'],
        ],
      },
      {
        title: '案例五表 3：WLS 加权最小二乘回归输出（权重 1/E）',
        dependentVar: 'Y (R&D)',
        method: 'Least Squares (WLS)',
        sample: '1 15',
        includedObs: '15',
        extraNote: 'Weighting series: 1/E（加权后统计量）',
        rows: [
          { variable: 'C', coef: '4946.260', stdError: '1361.723', tStat: '3.632354', prob: '0.0030' },
          { variable: 'X', coef: '0.013169', stdError: '0.000369', tStat: '35.64895', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared (Weighted)', '0.990271'],
          ['Adjusted R-squared', '0.989523'],
          ['S.E. of regression', '6631.286'],
          ['Sum squared resid', '5.72E+08'],
          ['F-statistic', '1270.847'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Mean dependent var', '49541.99'],
          ['S.D. dependent var', '64785.77'],
          ['Akaike info criterion', '20.56055'],
          ['Schwarz criterion', '20.65496'],
          ['Durbin-Watson stat', '1.356682'],
        ],
      },
    ],
    sampleAnswer: `**第 1 步：Glejser 异方差检验结论（3分）**
辅助回归 \\(|e_i| = 0.007801 X_i\\) 中，销售收入系数 \\(t = 6.339790\\)，\\(p = 0.0000 < 0.01\\)，高度显著。
故**拒绝同方差原假设**，表明模型存在严重的异方差性（残差波动随行业规模增大而放大）。

**第 2 步：OLS 与 WLS 对比（4分）**
- **斜率系数变化很小**：从 \\(0.012651\\) 变为 \\(0.013169\\)（因为异方差不破坏 OLS 的无偏性）；
- **标准误大幅下降**：从 \\(0.003585\\) 降至 \\(0.000369\\)；
- **t 统计量显著提升**：从 \\(3.5287\\) 升至 \\(35.6490\\)（截距项也从不显著变为显著，\\(p = 0.0030\\)）。

**第 3 步：偏误方向与量化比例（3分）**
本案例中初始 OLS **高估了斜率标准误**。
$$\\frac{se_{WLS}}{se_{OLS}} = \\frac{0.000369}{0.003585} \\approx 0.1029$$
即 WLS 标准误仅为初始 OLS 的约 **10.3%**（初始 OLS 标准误约高估了近 **9.7 倍**），说明异方差下标准误偏误方向事前不可知、必须检测并修正。`,
    rubricPoints: [
      { point: '依据 Glejser t=6.3398 (p=0.0000) 拒绝同方差', score: 3 },
      { point: '准确对比斜率近似、标准误大幅下降与 t 值变化', score: 4 },
      { point: '正确指出 OLS 高估标准误并给出量化比例 10.3%', score: 3 },
    ],
    sourceCategory: 'case_study',
    sourceLabel: '老师案例 · 案例五',
  },
  {
    id: 10,
    chapterId: 2,
    title: '【试题五第26题】一元线性回归 OLS 手算与可决系数',
    question: `根据某地区居民过去 10 年（\\(n = 10\\)）的人均年储蓄额 \\(Y\\) 和人均年收入额 \\(X\\) 的历史数据，算得：
- \\(\\sum X_i = 293\\)
- \\(\\sum Y_i = 81\\)
- \\(\\sum (X_i - \\bar{X})(Y_i - \\bar{Y}) = 200.7\\)
- \\(\\sum (X_i - \\bar{X})^2 = 992.1\\)
- \\(\\sum (Y_i - \\bar{Y})^2 = 44.9\\)

求：（1）储蓄 \\(Y\\) 关于收入 \\(X\\) 的 OLS 线性回归方程；（2）该回归方程的可决系数 \\(R^2\\)（结果均保留 4 位小数）。`,
    totalPoints: 10,
    recitationQuestionId: 11,
    sampleAnswer: `**第 1 步：算均值（2分）**
$$\\bar{X} = \\frac{293}{10} = 29.3, \\qquad \\bar{Y} = \\frac{81}{10} = 8.1$$

**第 2 步：算斜率 \\(\\hat{\\beta}_1\\)（3分）**
$$\\hat{\\beta}_1 = \\frac{200.7}{992.1} \\approx 0.2023$$

**第 3 步：算截距 \\(\\hat{\\beta}_0\\)（2分）**
$$\\hat{\\beta}_0 = 8.1 - 0.202298 \\times 29.3 \\approx 2.1727$$
样本回归方程：\\(\\hat{Y}_i = 2.1727 + 0.2023 X_i\\)。

**第 4 步：算可决系数 \\(R^2\\)（3分）**
$$ESS = \\frac{200.7^2}{992.1} \\approx 40.6012, \\qquad R^2 = \\frac{40.6012}{44.9} \\approx 0.9043$$
含义：收入变动能解释人均年储蓄额总波动的 **90.43%**。`,
    rubricPoints: [
      { point: '正确算出均值 29.3 和 8.1', score: 2 },
      { point: '正确算出斜率 0.2023', score: 3 },
      { point: '正确算出截距 2.1727 并写出回归方程', score: 2 },
      { point: '正确算出可决系数 0.9043', score: 3 },
    ],
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 试题五第26题',
  },
  {
    id: 11,
    chapterId: 5,
    title: '【试题五第27题】Goldfeld-Quandt（G-Q）分段异方差检验',
    question: `收集某商品在 \\(n = 26\\) 个城市的销售量 \\(Y\\) 和销售价格 \\(X\\) 的横截面数据，做一元线性回归。将 26 组数据按 \\(X\\) 从大到小排序，中间剔除 \\(c = 0\\) 组：
- 前 13 组（高价组）回归残差平方和 \\(RSS_1 = 1536.8\\)；
- 后 13 组（低价组）回归残差平方和 \\(RSS_2 = 377.17\\)。

已知 \\(F_{0.05}(11, 11) = 2.82\\)，\\(F_{0.05}(12, 12) = 2.69\\)。
1. 在 5% 显著性水平下检验是否存在异方差性。
2. 简要说明存在异方差会对 OLS 分析造成什么影响。`,
    totalPoints: 10,
    recitationQuestionId: 35,
    sampleAnswer: `**第 1 步：确定假设与自由度（3分）**
- \\(H_0\\)：同方差（\\(\\sigma_1^2 = \\sigma_2^2\\)）；\\(H_1\\)：存在异方差（\\(\\sigma_1^2 > \\sigma_2^2\\)）。
- 一元回归含 2 个参数，每组自由度均为：\\(df_1 = df_2 = 13 - 2 = 11\\)。

**第 2 步：计算 G-Q 检验 F 统计量（4分）**
$$F = \\frac{1536.8 / 11}{377.17 / 11} = \\frac{139.7091}{34.2882} \\approx 4.0746 > F_{0.05}(11, 11) = 2.82$$
故拒绝原假设，模型存在显著的**异方差性**。

**第 3 步：说明异方差后果（3分）**
1. OLS 估计量仍线性、无偏、一致，但**非有效**（非 BLUE）；
2. 常规方差估计有偏，\\(t/F\\) 检验与置信区间**失效**；
3. 区间预测精度下降。`,
    rubricPoints: [
      { point: '正确写出原/备择假设及自由度 (11, 11)', score: 3 },
      { point: '正确算出 F = 4.0746 > 2.82 并判定存在异方差', score: 4 },
      { point: '准确答出无偏非有效、检验失效、预测精度下降', score: 3 },
    ],
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 试题五第27题',
  },
  {
    id: 12,
    chapterId: 2,
    title: '【试题一/八经典】系数、标准误与 t 值三角反推及置信区间',
    question: `（1）基于 1990–2003 年共 14 年数据估计 GDP 对 M1 的双对数模型：
$$\\widehat{\\ln(GDP)} = 1.37 + 0.76 \\ln(M1)$$
已知截距标准误 \\(se(\\hat{\\beta}_0) = 0.15\\)，斜率 \\(t\\) 值 \\(= 23\\)。请补全 \\(se(\\hat{\\beta}_1)\\) 和 \\(t(\\hat{\\beta}_0)\\)。

（2）基于 12 年数据估计消费函数 \\(\\hat{Y} = -231.80 + 0.7194 X\\)，\\(se = (0.9453, \\; 0.0217)\\)。已知 \\(t_{0.025}(10) = 2.228\\)，\\(t_{0.025}(12) = 2.179\\)。请检验斜率显著性并求其 95% 置信区间（保留 4 位小数）。`,
    totalPoints: 10,
    recitationQuestionId: 17,
    sampleAnswer: `**核心三角公式**：\\(t = \\frac{\\hat{\\beta}}{se(\\hat{\\beta})} \\iff se = \\frac{\\hat{\\beta}}{t}\\)

**第（1）题：补全空白项（4分）**
$$se(\\hat{\\beta}_1) = \\frac{0.76}{23} \\approx 0.0330, \\qquad t(\\hat{\\beta}_0) = \\frac{1.37}{0.15} \\approx 9.1333$$

**第（2）题：斜率显著性检验（3分）**
自由度 \\(n - 2 = 10\\)，临界值 \\(t_{0.025}(10) = 2.228\\)。
$$t_1 = \\frac{0.7194}{0.0217} \\approx 33.152 > 2.228$$
拒绝 \\(H_0\\)，斜率高度显著。

**第（2）题：95% 置信区间（3分）**
$$
\\begin{aligned}
\\text{半宽} &= 2.228 \\times 0.0217 = 0.048348 \\\\
\\text{区间} &= [0.7194 - 0.048348, \\; 0.7194 + 0.048348] \\approx [0.6711, \\; 0.7677]
\\end{aligned}
$$`,
    rubricPoints: [
      { point: '正确反推 se = 0.0330 和 t = 9.1333', score: 4 },
      { point: '选对自由度 10 并算出 t1 = 33.152 显著', score: 3 },
      { point: '正确求出斜率 95% 置信区间 [0.6711, 0.7677]', score: 3 },
    ],
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 试题一',
  },
  {
    id: 13,
    chapterId: 3,
    title: '【试题一/八经典】方差分析表（ANOVA）三线表补全与生产函数 F 检验',
    question: `（1）某含截距三变量回归模型（\\(k = 2\\) 个解释变量）方差分析表如下：

| 方差来源 | 平方和 (SS) | 自由度 (d.f.) | 均方 (MS) |
|:---|---:|---:|---:|
| 来自回归 (ESS) | 65965 | （a） | （d） |
| 来自残差 (RSS) | （c） | （b） | （e） |
| 总离差 (TSS) | 66042 | 14 | — |

求样本容量 \\(n\\)、空白项（a）–（e）、可决系数 \\(R^2\\) 与调整可决系数 \\(\\bar{R}^2\\)（保留 4 位小数）。

（2）用 30 年数据估计生产函数 \\(\\widehat{\\ln Y} = 1.655 + 0.358 \\ln L + 0.745 \\ln K\\)，\\(R^2 = 0.955\\)。已知 \\(F_{0.05}(2, 27) = 3.42\\)。检验方程整体显著性并说明规模报酬情况。`,
    totalPoints: 10,
    recitationQuestionId: 24,
    sampleAnswer: `**第（1）题：补全 ANOVA 三线表（6分）**
- 样本容量：\\(n - 1 = 14 \\implies n = 15\\)。
- （a）ESS 自由度 \\(= k = 2\\)；
- （b）RSS 自由度 \\(= n - k - 1 = 15 - 2 - 1 = 12\\)；
- （c）\\(RSS = 66042 - 65965 = 77\\)；
- （d）回归均方 \\(MS_E = 65965 / 2 = 32982.5\\)；
- （e）残差均方 \\(MS_R = 77 / 12 \\approx 6.4167\\)；
- 可决系数：\\(R^2 = 65965 / 66042 \\approx 0.9988\\)；
- 调整可决系数：\\(\\bar{R}^2 = 1 - (1 - 0.998834) \\times \\frac{14}{12} \\approx 0.9986\\)。

**第（2）题：生产函数整体 F 检验（4分）**
$$F = \\frac{0.955 / 2}{(1 - 0.955) / 27} = \\frac{0.4775}{0.001667} = 286.5 > F_{0.05}(2, 27) = 3.42$$
方程整体高度显著；弹性之和 \\(0.358 + 0.745 = 1.103 > 1\\)，点估计初步显示可能存在**规模报酬递增**。`,
    rubricPoints: [
      { point: '正确求出 n=15、RSS=77 及全部自由度与均方', score: 3 },
      { point: '正确求出 R²=0.9988 与 adj-R²=0.9986', score: 3 },
      { point: '正确算出 F=286.5 并判定整体显著、解释弹性之和', score: 4 },
    ],
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 试题一',
  },
  {
    id: 14,
    chapterId: 3,
    title: '受约束回归 F 检验：检验多余变量是否可以联合剔除',
    question: `用 \\(n = 30\\) 组样本估计含截距、\\(k_U = 4\\) 个解释变量的无约束模型：
$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\beta_4 X_4 + u$$
测得 \\(RSS_U = 100\\)。欲检验 \\(H_0: \\beta_3 = \\beta_4 = 0\\)，重估受约束模型得 \\(RSS_R = 120\\)。
已知 \\(F_{0.05}(2, 25) = 3.39\\)。执行受约束 F 检验并下结论。`,
    totalPoints: 10,
    recitationQuestionId: 25,
    sampleAnswer: `**第 1 步：假设（2分）**
\\(H_0: \\beta_3 = \\beta_4 = 0\\)；\\(H_1: \\beta_3, \\beta_4\\) 不全为零。

**第 2 步：约束个数与自由度（3分）**
\\(q = 2\\)，无约束参数总数 \\(k_U + 1 = 5\\)，分母自由度 \\(30 - 5 = 25\\)。

**第 3 步：计算受约束 F 统计量（3分）**
$$F = \\frac{(120 - 100) / 2}{100 / 25} = \\frac{10}{4} = 2.5000$$

**第 4 步：结论（2分）**
因 \\(2.5000 < F_{0.05}(2, 25) = 3.39\\)，**不能拒绝原假设 \\(H_0\\)**，可考虑将 \\(X_3, X_4\\) 联合剔除。`,
    rubricPoints: [
      { point: '正确写出原/备择假设', score: 2 },
      { point: '准确算出 q=2 与分母自由度 25', score: 3 },
      { point: '正确计算 F = 2.5000', score: 3 },
      { point: '正确与 3.39 比较并得出不拒绝原假设结论', score: 2 },
    ],
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 经典计算专题',
  },
  {
    id: 15,
    chapterId: 7,
    title: 'VIF 多重共线性计算与 WLS 异方差模型变换（试题二第3题整合）',
    question: `（1）某三元回归模型中，将 \\(X_1\\) 对 \\(X_2, X_3\\) 辅助回归得 \\(R_1^2 = 0.92\\)；\\(X_2\\) 对 \\(X_1, X_3\\) 得 \\(R_2^2 = 0.95\\)；\\(X_3\\) 对 \\(X_1, X_2\\) 得 \\(R_3^2 = 0.40\\)。计算三个变量的 \\(VIF\\) 并判断共线性严重程度。

（2）若模型 \\(Y_t = \\beta_1 + \\beta_2 X_t + u_t\\) 存在异方差 \\(\\operatorname{Var}(u_t) = \\sigma^2 X_t^3\\)（\\(X_t > 0\\)），写出 WLS 变换模型并证明新误差项同方差。`,
    totalPoints: 10,
    recitationQuestionId: 49,
    sampleAnswer: `**第（1）题：计算 VIF（5分）**
- \\(VIF_1 = \\frac{1}{1 - 0.92} = 12.50 > 10\\)（严重多重共线性）
- \\(VIF_2 = \\frac{1}{1 - 0.95} = 20.00 > 10\\)（严重多重共线性）
- \\(VIF_3 = \\frac{1}{1 - 0.40} \\approx 1.67 < 10\\)（无严重共线性）
结论：\\(X_1\\) 与 \\(X_2\\) 之间存在严重的多重共线性。

**第（2）题：WLS 变换及证明（5分）**
两边同除以 \\(\\sqrt{X_t^3} = X_t^{3/2}\\)：
$$\\frac{Y_t}{X_t^{3/2}} = \\beta_1 \\frac{1}{X_t^{3/2}} + \\beta_2 \\frac{X_t}{X_t^{3/2}} + \\frac{u_t}{X_t^{3/2}}$$
令 \\(v_t = u_t / X_t^{3/2}\\)：
$$\\operatorname{Var}(v_t) = \\frac{1}{X_t^3} \\operatorname{Var}(u_t) = \\frac{1}{X_t^3} \\cdot \\sigma^2 X_t^3 = \\sigma^2$$
恢复同方差，再做无截距 OLS 即可。`,
    rubricPoints: [
      { point: '正确算出 VIF1=12.50, VIF2=20.00, VIF3=1.67', score: 3 },
      { point: '准确指出 X1 与 X2 严重共线性', score: 2 },
      { point: '正确写出同除以 X^(3/2) 的 WLS 模型', score: 3 },
      { point: '完整证明 Var(v_t) = σ²', score: 2 },
    ],
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 试题二第3题整合）',
  },
  {
    id: 16,
    chapterId: 8,
    title: 'Koyck 几何分布滞后模型：短期乘数、长期乘数与平均滞后期',
    question: `某消费对收入的无限分布滞后模型满足 Koyck 几何递减假设（\\(\\beta_j = \\beta_0 \\lambda^j, \\; 0 < \\lambda < 1\\)），经 Koyck 变换后估计得自回归模型：
$$\\hat{Y}_t = 12.5 + 0.40 X_t + 0.60 Y_{t-1}$$
请计算：（1）短期乘数 \\(\\beta_0\\)；（2）滞后 1 期与 2 期乘数 \\(\\beta_1, \\beta_2\\)；（3）长期总乘数 \\(\\beta\\)；（4）平均滞后期 \\(\\bar{j}\\)。`,
    totalPoints: 10,
    recitationQuestionId: 57,
    sampleAnswer: `对照标准形式 \\(Y_t = \\alpha(1-\\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + (u_t - \\lambda u_{t-1})\\)，得 \\(\\hat{\\beta}_0 = 0.40\\)，\\(\\hat{\\lambda} = 0.60\\)。

1. **短期乘数**（2分）：\\(\\beta_0 = 0.40\\)；
2. **滞后 1 期与 2 期乘数**（3分）：\\(\\beta_1 = 0.40 \\times 0.60 = 0.24\\)，\\(\\beta_2 = 0.40 \\times 0.60^2 = 0.144\\)；
3. **长期总乘数**（3分）：\\(\\beta = \\frac{0.40}{1 - 0.60} = 1.00\\)；
4. **平均滞后期**（2分）：\\(\\bar{j} = \\frac{0.60}{1 - 0.60} = 1.5\\text{（期）}\\)。`,
    rubricPoints: [
      { point: '正确识别 β₀=0.40 与 λ=0.60', score: 2 },
      { point: '正确算出 β₁=0.24 与 β₂=0.144', score: 3 },
      { point: '正确算出长期总乘数 1.00', score: 3 },
      { point: '正确算出平均滞后期 1.5 期', score: 2 },
    ],
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 经典计算专题',
  },
];

// ==================== 5. 简答题（24题，6-7分/题） ====================
const rawShortAnswers: Array<{ id: number; chapterId: number; title: string; question: string; totalPoints: number; sampleAnswer: string; sourceCategory?: QuestionSourceCategory; sourceLabel?: string }> = [
  { id: 1, chapterId: 2, title: '【2022–2023真题】正确设定的回归模型', question: '正确设置的回归模型，应该包含的内容有哪些？', totalPoints: 6, sampleAnswer: '1. **选择了正确的变量**（2分）：纳入所有相关重要解释变量，不遗漏关键变量、不随意塞入无关变量。\n2. **选择了正确的函数形式**（2分）：如线性、双对数、半对数或多项式等，符合经济理论与数据特征。\n3. **符合随机干扰项与参数约束假设**（2分）：误差项满足零均值等基本假定，且能用随机数学方程准确刻画经济关系。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末真题' },
  { id: 2, chapterId: 2, title: '【2022–2023真题】随机误差项存在的原因', question: '在计量经济模型中，为什么会存在随机误差项（随机干扰项）？', totalPoints: 6, sampleAnswer: '1. **被遗漏的影响因素**（1.5分）：理论或认知所限未纳入模型的重要或未知变量。\n2. **众多细小随机因素与内在随机性**（1.5分）：大量微小偶然因素及人类经济行为的内在随机波动。\n3. **数据残缺与测量误差**（1.5分）：统计调查、口径差异或代理变量引入的观测误差。\n4. **模型函数形式设定偏误**（1.5分）：用线性方程近似现实非线性关系产生的逼近误差。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末真题' },
  { id: 3, chapterId: 3, title: '【2022–2023真题】多元经典线性回归基本假设', question: '针对多元线性回归分析，经典线性回归模型（CLRM）假设包括哪些？', totalPoints: 7, sampleAnswer: '1. **模型设定正确且参数线性**：变量选取与函数形式正确。\n2. **解释变量具变异性且无完全多重共线性**：设计矩阵 \\(X\\) 列满秩（\\(\\operatorname{rank}(X) = k+1\\)）。\n3. **条件零均值（严格外生性）**：\\(E(u_i \\mid X) = 0\\)。\n4. **同方差性**：\\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2\\)。\n5. **无序列相关性**：\\(\\operatorname{Cov}(u_i, u_j \\mid X) = 0 \\;(i \\neq j)\\)。\n6. **正态性假设**：\\(u_i \\mid X \\sim N(0, \\sigma^2)\\)（用于精确小样本 \\(t/F\\) 检验）。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末真题' },
  { id: 4, chapterId: 2, title: '【2022–2023真题】OLS 估计量统计性质与符号表达', question: '在满足古典假定条件下，一元线性回归模型的 OLS 估计量有哪些统计性质？并用符号（\\(\\beta_0, \\beta_1\\)）简要说明。', totalPoints: 6, sampleAnswer: '1. **线性性**（2分）：\\(\\hat{\\beta}_0, \\hat{\\beta}_1\\) 均为观测值 \\(Y_i\\) 的线性组合。\n2. **无偏性**（2分）：\\(E(\\hat{\\beta}_0) = \\beta_0\\)，\\(E(\\hat{\\beta}_1) = \\beta_1\\)。\n3. **有效性（最小方差性）**（2分）：在所有线性无偏估计量 \\(\\tilde{\\beta}_0, \\tilde{\\beta}_1\\) 中方差最小：\\(\\operatorname{Var}(\\hat{\\beta}_j) \\le \\operatorname{Var}(\\tilde{\\beta}_j)\\)。三者合称 **BLUE**。', sourceCategory: 'past_exam', sourceLabel: '2022–2023 期末真题' },
  { id: 5, chapterId: 1, title: '计量经济学与相关学科的关系', question: '简述计量经济学与经济学、统计学、数学三者之间的关系。', totalPoints: 6, sampleAnswer: '1. **与经济学**：经济学提供定性理论与因果假设，计量经济学负责定量验证与发展。\n2. **与统计学**：统计学提供数据收集与整理方法，计量经济学运用其数据估计与检验。\n3. **与数学**：数学提供方程表达与推导工具，计量经济学专用于经济领域且强调随机误差项。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 6, chapterId: 1, title: '计量经济模型四大应用领域', question: '简述计量经济模型的主要应用领域及各自原理。', totalPoints: 6, sampleAnswer: '1. **结构分析**：通过弹性、乘数和比较静力分析研究定量影响。\n2. **经济预测**：模拟历史规律进行点预测与区间预测。\n3. **政策评价**：通过工具-目标法或政策模拟比较方案效果。\n4. **检验与发展经济理论**：用样本数据验证理论假说是否符合客观事实。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 7, chapterId: 1, title: '建立计量经济模型的步骤与四大检验', question: '简述建立计量经济模型的基本步骤以及对模型的四类检验。', totalPoints: 6, sampleAnswer: '**步骤**：设定理论模型 → 收集高质量样本数据 → 参数估计 → 四大检验 → 模型应用。\n**四大检验**：① 经济意义检验；② 统计检验（\\(R^2, t, F\\)）；③ 计量经济学检验（异方差、自相关、共线性、内生性、设定偏误）；④ 模型预测检验（稳定性与样本外预测）。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 8, chapterId: 2, title: '总体回归模型与样本回归模型的区别与联系', question: '简述总体回归模型（PRM）与样本回归模型（SRF）的区别与联系。', totalPoints: 6, sampleAnswer: '**区别**：① 描述对象不同（总体 vs 样本）；② 参数随机性不同（固定未知常数 vs 随样本变化的随机变量）；③ 误差项不同（不可观测 \\(u_i\\) vs 可观测残差 \\(e_i\\)）。\n**联系**：SRF 是 PRM 的估计式，建立 SRF 是为了推断未知的 PRM。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 9, chapterId: 2, title: '回归分析与相关分析的区别与联系', question: '简述回归分析与相关分析的联系与区别。', totalPoints: 6, sampleAnswer: '**联系**：均研究非确定性统计依赖关系，一元回归中 \\(r^2 = R^2\\) 且斜率与 \\(r\\) 同号。\n**区别**：① 回归区分因果、相关地位对称；② 回归 \\(Y\\) 对 \\(X\\) 与 \\(X\\) 对 \\(Y\\) 不同，而 \\(r_{XY} = r_{YX}\\)；③ 经典回归假定 \\(Y\\) 随机而 \\(X\\) 非随机，相关要求均随机。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 10, chapterId: 3, title: '多元回归为何做完 F 检验还要做 t 检验', question: '对于多元线性回归模型，为什么在通过了整体显著性 F 检验之后，还要对每个回归系数分别进行 t 检验？', totalPoints: 6, sampleAnswer: '1. F 检验检验所有解释变量的**联合影响**，拒绝 \\(H_0\\) 只说明“**至少有一个**”参数不为 0。\n2. 不能据此推断每个变量都显著（可能存在共线性或无关变量），因此必须逐个做 \\(t\\) 检验。\n3. 仅在一元回归中 \\(F = t^2\\)，二者完全等价。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 11, chapterId: 3, title: '调整可决系数的公式与作用', question: '写出调整的可决系数 \\(\\bar{R}^2\\) 的公式，并说明其主要作用与与普通 \\(R^2\\) 的区别。', totalPoints: 6, sampleAnswer: '**公式**：\\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)} = 1 - (1 - R^2)\\frac{n-1}{n-k-1}\\)。\n**作用**：消除解释变量数量干扰（仅当新变量 \\(|t| > 1\\) 才上升），便于跨模型比较；区别在于普通 \\(R^2 \\in [0, 1]\\)，而 \\(\\bar{R}^2\\) 在极差拟合下可能为负。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 12, chapterId: 3, title: '受约束回归残差平方和性质', question: '为什么对回归模型施加约束条件后，残差平方和总是不会比无约束回归小？什么情况下两者相等？', totalPoints: 6, sampleAnswer: '1. 施加约束缩小了参数优化的可行域，受限最小值 \\(RSS_R\\) 必然 \\(\\ge\\) 全局最小值 \\(RSS_U\\)。\n2. 当无约束 OLS 估计值恰好满足所施加的约束条件时，\\(RSS_R = RSS_U\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 13, chapterId: 5, title: '异方差性的产生原因与后果', question: '简述异方差性的主要产生原因及对 OLS 估计量的后果。', totalPoints: 6, sampleAnswer: '**原因**：① 遗漏变量或设定偏误；② 横截面个体规模差异悬殊；③ 测量误差随观测值变化；④ 数据汇总方式差异。\n**后果**：① 仍**线性、无偏、一致**；② **丧失有效性**（非 BLUE）；③ 方差估计有偏致 \\(t/F\\) 检验失效；④ 区间预测精度降低。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 14, chapterId: 5, title: '加权最小二乘法（WLS）基本思想', question: '什么是加权最小二乘法（WLS）？它的基本思想是什么？', totalPoints: 6, sampleAnswer: 'WLS 是 GLS 的特例。因不同观测点误差波动不同——\\(\\sigma_i^2\\) 小的点信息更可靠，所以对小波动点赋**较大权数**、对大波动点赋**较小权数**（\\(w_i = 1/\\sigma_i\\)），最小化 \\(\\sum w_i^2 e_i^2\\)，从而恢复同方差并重获 BLUE。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 15, chapterId: 5, title: '异方差常见检验方法与 G-Q 思想', question: '简述检验异方差性的主要方法（至少写出 4 种）及 G-Q 检验的基本思想。', totalPoints: 6, sampleAnswer: '**方法**：① 残差图示法；② Goldfeld-Quandt（G-Q）检验；③ White 检验；④ Park 与 Glejser 检验；⑤ BP 检验。\n**G-Q 思想**：按引起异方差的 \\(X\\) 排序，分成前后两段子样本分别回归，比较均方比 \\(F = \\frac{RSS_2/df_2}{RSS_1/df_1}\\) 是否显著大于 1。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 16, chapterId: 6, title: '序列相关性的产生原因与后果', question: '简述序列相关性（自相关）产生的原因及对 OLS 估计量的后果。', totalPoints: 6, sampleAnswer: '**原因**：① 经济变量惯性；② 经济行为滞后；③ 模型设定偏误（虚假序列相关）；④ 数据平滑插值处理。\n**后果**：① 无滞后 \\(Y\\) 时仍**线性、无偏、一致**；② **丧失有效性**；③ 常见正自相关下**低估**标准误、虚高 \\(t\\) 值；④ 预测区间不可靠。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 17, chapterId: 6, title: 'DW 检验的前提条件与两大局限性', question: '简述 DW 检验的适用前提条件与主要局限性。', totalPoints: 7, sampleAnswer: '**前提**：① 含截距项；② \\(X\\) 非随机；③ 误差项为 AR(1)；④ 不含滞后被解释变量 \\(Y_{t-1}\\)；⑤ 无缺失值。\n**局限**：① 存在两个无法判定的盲区 \\([d_L, d_U]\\) 与 \\([4-d_U, 4-d_L]\\)；② 仅能检验一阶自相关，高阶需改用 BG/LM 检验。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 18, chapterId: 6, title: '【总题库第6章】广义差分与一阶差分的区别', question: '简述一阶差分法与广义差分法的主要区别及适用条件。', totalPoints: 6, sampleAnswer: '1. **形式区别**：广义差分用 \\(Y_t - \\rho Y_{t-1}\\) 对 \\(X_t - \\rho X_{t-1}\\) 回归；一阶差分直接取 \\(\\rho = 1\\)（\\(\\Delta Y_t\\) 对 \\(\\Delta X_t\\)）。\n2. **适用条件**：一阶差分是广义差分的特例，仅在 **\\(\\rho \\approx 1\\)** 时效果好；广义差分适用于任意已知或可估的 \\(\\rho\\)（如 C-O 迭代法）。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章' },
  { id: 19, chapterId: 6, title: '【总题库第6章】虚假序列相关与处理', question: '什么是虚假序列相关？遇到虚假序列相关时应如何处理？', totalPoints: 6, sampleAnswer: '1. **含义**：误差项本身未必有真实惯性，而是因为**遗漏重要解释变量**或**函数形式设定错误**，把系统性变化挤进残差项而呈现出表面自相关。\n2. **处理**：应首先排查并**重新设定模型**（补入遗漏变量、调整函数形式），而不是盲目执行差分法。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章' },
  { id: 20, chapterId: 7, title: '多重共线性的后果与补救措施', question: '简述不完全多重共线性对 OLS 估计量的影响及常见补救措施。', totalPoints: 6, sampleAnswer: '**后果**：① 理论上仍为 **BLUE**；② 方差与标准误大幅放大（\\(VIF > 10\\)），常现**高 \\(R^2\\)、显著 \\(F\\)，但单个 \\(t\\) 不显著**；③ 系数对微调极敏感，符号可能失真。\n**补救**：① t 显著且仅用于预测时可不处理；② 剔除次要共线变量；③ 增样本量；④ 先验约束/差分/比值变换；⑤ 岭回归或主成分回归。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 21, chapterId: 7, title: '【总题库第7章】多重共线性的诊断症状', question: '从哪些回归现象或指标可以诊断模型可能存在严重的多重共线性？', totalPoints: 6, sampleAnswer: '1. **整体显著但局部不显著**：\\(R^2\\) 与 \\(F\\) 值很高，但各变量 \\(t\\) 检验不显著。\n2. **符号反常与极度敏感**：增加或删减少量样本/变量后，系数大小剧变甚至正负号翻转。\n3. **定量指标预警**：两两简单相关系数 \\(|r|\\) 接近 1，或辅助回归 \\(R_j^2 > 0.9\\)（即 **\\(VIF_j > 10\\)**）。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第7章' },
  { id: 22, chapterId: 8, title: '内生性产生原因、后果及工具变量双条件', question: '简述解释变量产生内生性的三大原因、对 OLS 的后果，以及合格工具变量必须满足的条件。', totalPoints: 7, sampleAnswer: '**三大原因**：① 遗漏重要变量（且与保留变量相关）；② 联立方程双向因果；③ 解释变量测量误差。\n**后果**：OLS 估计量**有偏且不一致**。\n**工具变量条件**：① 相关性（与内生 \\(X\\) 高度相关）；② 外生性（\\(\\operatorname{Cov}(Z, u) = 0\\)）；③ 与其余外生解释变量无严重共线性。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 23, chapterId: 8, title: '虚拟变量引入原则及加法/乘法模式', question: '简述虚拟变量的引入原则，以及加法模式和乘法模式的区别。', totalPoints: 6, sampleAnswer: '**原则**：含截距时 \\(m\\) 个互斥类别只能引入 **\\(m-1\\)** 个虚拟变量（余下作基准组），否则陷入虚拟变量陷阱；无截距时可引入 \\(m\\) 个。\n**方式**：① **加法模式**（\\(+\\gamma D_i\\)）仅改变截距高度；② **乘法模式**（\\(+\\delta D_i X_i\\)）改变斜率，亦可两者并用实现截距与斜率同时变化。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 简答必背' },
  { id: 24, chapterId: 8, title: '【总题库第8章】遗漏变量与多选无关变量后果对比', question: '模型设定偏误中，遗漏重要相关变量与多选无关变量对 OLS 估计量各有什么后果？', totalPoints: 6, sampleAnswer: '1. **遗漏相关变量**：若遗漏变量与保留变量相关，则 OLS 估计量**有偏且不一致**，方差估计也有偏，\\(t/F\\) 检验失真（最严重）。\n2. **多选无关变量**：OLS 估计量仍**无偏且一致**，但浪费自由度且一般导致参数方差增大（**丧失有效性**），后果相对较轻。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第8章' },
];

export const shortAnswerQuestions: ShortAnswerQuestion[] = rawShortAnswers.map((q) => {
  const half = Math.floor(q.totalPoints / 2);
  return {
    ...q,
    points: q.totalPoints,
    rubricPoints: [
      { point: '核心定义、公式或前提条件表述准确', score: half },
      { point: '分点逻辑完整、关键结论与辨析无遗漏', score: q.totalPoints - half },
    ],
  };
});

// ==================== 6. 综合证明与论述题（6题，20分/题） ====================
export const essayQuestions: EssayQuestion[] = [
  {
    id: 1,
    chapterId: 2,
    topicCategory: 'theory-proof',
    title: '高斯—马尔可夫定理：一元 OLS 斜率估计量 BLUE 完整证明',
    chapterRange: '第2章',
    question: '写出经典线性回归模型满足高斯—马尔可夫假定时的条件，并完整证明一元线性回归模型中 OLS 斜率估计量 \\(\\hat{\\beta}_1\\) 是最佳线性无偏估计量（BLUE）。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、前提假定（4分）**
1. 模型正确设定：\\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)；
2. \\(X_i\\) 在样本中具变异性（\\(\\sum x_i^2 > 0\\)，其中 \\(x_i = X_i - \\bar{X}\\)）；
3. 零均值：\\(E(u_i \\mid X) = 0\\)；
4. 同方差且无自相关：\\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2\\)，\\(\\operatorname{Cov}(u_i, u_j \\mid X) = 0 \\;(i \\neq j)\\)。
（注：证明 BLUE **不需要正态性假定**！）

**二、第 1 步：证明线性性（4分）**
令权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)，则 \\(\\hat{\\beta}_1 = \\frac{\\sum x_i Y_i}{\\sum x_i^2} = \\sum k_i Y_i\\)，且满足：
$$\\sum k_i = 0, \\qquad \\sum k_i X_i = \\sum k_i x_i = 1, \\qquad \\sum k_i^2 = \\frac{1}{\\sum x_i^2}$$

**三、第 2 步：证明无偏性（4分）**
$$
\\begin{aligned}
\\hat{\\beta}_1 &= \\beta_0 \\sum k_i + \\beta_1 \\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i \\\\
E(\\hat{\\beta}_1 \\mid X) &= \\beta_1 + \\sum k_i E(u_i \\mid X) = \\beta_1
\\end{aligned}
$$

**四、第 3 步：证明最小方差性（6分）**
任取另一线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum (k_i + d_i) Y_i\\)。由无偏性知 \\(\\sum d_i = 0\\)、\\(\\sum d_i X_i = \\sum d_i x_i = 0\\)，故交叉项 \\(\\sum k_i d_i = 0\\)。
$$
\\begin{aligned}
\\operatorname{Var}(\\tilde{\\beta}_1 \\mid X) &= \\sigma^2 \\sum (k_i + d_i)^2 \\\\
&= \\sigma^2 \\sum k_i^2 + \\sigma^2 \\sum d_i^2 + 2\\sigma^2 \\sum k_i d_i \\\\
&= \\operatorname{Var}(\\hat{\\beta}_1 \\mid X) + \\sigma^2 \\sum d_i^2 \\ge \\operatorname{Var}(\\hat{\\beta}_1 \\mid X)
\\end{aligned}
$$
当且仅当所有 \\(d_i = 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号。

**五、结论（2分）**
OLS 估计量同时具备线性性、无偏性与最小方差性，即为 BLUE。`,
    rubric: {
      theory: { desc: '完整陈述高斯—马尔可夫四条假定并指出无需正态性', score: 4 },
      mechanism: { desc: '严密完成线性性与无偏性推导，准确给出权重三条性质', score: 8 },
      practice: { desc: '引入任意线性无偏估计量并完整证明交叉项为 0 与方差不等式', score: 6 },
      conclusion: { desc: '清晰点明取等号条件并总结 BLUE 含义', score: 2 },
    },
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 必考证明与综合',
  },
  {
    id: 2,
    chapterId: 2,
    topicCategory: 'theory-proof',
    title: '总离差平方和分解 TSS = ESS + RSS 证明及统计量恒等关系',
    chapterRange: '第2-3章',
    question: '利用 OLS 正规方程完整证明 \\(TSS = ESS + RSS\\)，并推导可决系数 \\(R^2\\)、调整可决系数 \\(\\bar{R}^2\\) 与整体显著性检验 \\(F\\) 统计量之间的数量关系。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、基本定义（4分）**
\\(TSS = \\sum (Y_i - \\bar{Y})^2\\)，\\(ESS = \\sum (\\hat{Y}_i - \\bar{Y})^2\\)，\\(RSS = \\sum e_i^2\\)。

**二、证明 TSS = ESS + RSS（8分）**
$$
\\begin{aligned}
Y_i - \\bar{Y} &= (\\hat{Y}_i - \\bar{Y}) + e_i \\\\
\\sum (Y_i - \\bar{Y})^2 &= \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum e_i^2 + 2\\sum (\\hat{Y}_i - \\bar{Y}) e_i
\\end{aligned}
$$
由含截距正规方程 \\(\\sum e_i = 0\\) 与 \\(\\sum X_{ji} e_i = 0\\)，得：
$$\\sum (\\hat{Y}_i - \\bar{Y}) e_i = \\hat{\\beta}_0 \\sum e_i + \\sum_{j=1}^k \\hat{\\beta}_j \\sum X_{ji} e_i - \\bar{Y}\\sum e_i = 0$$
故 \\(TSS = ESS + RSS\\)。

**三、推导 \\(R^2, \\bar{R}^2, F\\) 三者关系（6分）**
$$
\\begin{aligned}
R^2 &= \\frac{ESS}{TSS} = 1 - \\frac{RSS}{TSS} \\\\
\\bar{R}^2 &= 1 - (1 - R^2)\\frac{n - 1}{n - k - 1} \\\\
F &= \\frac{ESS / k}{RSS / (n - k - 1)} = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)} \\\\
\\bar{R}^2 &= 1 - \\frac{n - 1}{n - k - 1 + kF}
\\end{aligned}
$$

**四、适用边界（2分）**
关键依赖“模型含截距项”；无截距回归中该分解一般不成立。`,
    rubric: {
      theory: { desc: '准确写出 TSS、ESS、RSS 定义与正规方程条件', score: 4 },
      mechanism: { desc: '零跳步展开交叉项并严密证明其恒为 0', score: 8 },
      practice: { desc: '完整推出 R²、adj-R² 与 F 统计量之间的代数恒等式', score: 6 },
      conclusion: { desc: '指出“必须含截距项”这一重要适用边界', score: 2 },
    },
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 必考证明与综合',
  },
  {
    id: 3,
    chapterId: 5,
    topicCategory: 'violation-remedy',
    title: '异方差下 WLS 同方差恢复证明与三大修正方法对比',
    chapterRange: '第5章',
    question: '设多元回归模型存在异方差 \\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2 h_i\\)（\\(h_i > 0\\)）。证明 WLS 变换后误差项满足同方差性，并全面对比 WLS、FGLS 与 White 异方差稳健标准误的异同。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、异方差对 OLS 的影响（4分）**
异方差不破坏 \\(E(u_i \\mid X) = 0\\)，OLS 仍线性、无偏、一致；但 \\(\\operatorname{Var}(\\hat{\\beta}) = (X'X)^{-1}X'\\Omega X(X'X)^{-1} \\neq \\sigma^2(X'X)^{-1}\\)，丧失有效性且常规 \\(t/F\\) 检验失效。

**二、WLS 变换与同方差证明（8分）**
两边同乘权重 \\(w_i = 1/\\sqrt{h_i}\\)，令 \\(u_i^* = u_i/\\sqrt{h_i}\\)：
$$
\\begin{aligned}
E(u_i^* \\mid X) &= \\frac{1}{\\sqrt{h_i}} E(u_i \\mid X) = 0 \\\\
\\operatorname{Var}(u_i^* \\mid X) &= \\frac{1}{h_i} \\cdot \\sigma^2 h_i = \\sigma^2 \\\\
\\operatorname{Cov}(u_i^*, u_j^* \\mid X) &= 0 \\quad (i \\neq j)
\\end{aligned}
$$
对变换模型做无新增常数项 OLS，即可重获 **BLUE**。

**三、三大方法对比（6分）**
1. **WLS（已知 \\(h_i\\)）**：点估计改变，小样本精确 BLUE；
2. **FGLS（未知 \\(h_i\\) 时先估 \\(\\hat{h}_i\\)）**：大样本渐近有效，小样本有偏；
3. **White 稳健标准误**：**不改变 OLS 点估计**，不需猜测 \\(h_i\\) 形式，仅修正标准误与 \\(t/F\\) 检验，是实证标配。

**四、结论（2分）**
先用 White/BP 确诊，再按样本量与对方差结构的先验掌握选择 White SE 或 WLS/FGLS。`,
    rubric: {
      theory: { desc: '准确写出异方差下 OLS 无偏但非有效及方差矩阵公式', score: 4 },
      mechanism: { desc: '严密验证变换后零均值、同方差与无自相关三条性质', score: 8 },
      practice: { desc: '清晰对比 WLS、FGLS、White 稳健标准误的原理与优缺点', score: 6 },
      conclusion: { desc: '给出合理的实证检验与修正选择流程', score: 2 },
    },
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 必考证明与综合',
  },
  {
    id: 4,
    chapterId: 8,
    topicCategory: 'violation-remedy',
    title: '内生性导致 OLS 不一致与工具变量（IV）一致性证明',
    chapterRange: '第8章',
    question: '在一元模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 中，若 \\(\\operatorname{Cov}(X, u) \\neq 0\\)，证明 OLS 估计量 \\(\\hat{\\beta}_1^{OLS}\\) 是不一致的，并证明合格工具变量 \\(Z_i\\) 对应的 IV 估计量是一致估计量。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、内生性来源（4分）**
遗漏重要变量、联立方程双向因果、解释变量测量误差会导致 \\(\\operatorname{Cov}(X, u) \\neq 0\\)。

**二、证明 OLS 不一致（8分）**
$$
\\begin{aligned}
\\hat{\\beta}_1^{OLS} &= \\beta_1 + \\frac{\\frac{1}{n}\\sum (X_i - \\bar{X}) u_i}{\\frac{1}{n}\\sum (X_i - \\bar{X})^2} \\\\
\\operatorname{plim} \\hat{\\beta}_1^{OLS} &= \\beta_1 + \\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)} \\neq \\beta_1
\\end{aligned}
$$
偏误项随样本量增大永不消失；正相关高估、负相关低估。

**三、证明 IV 一致性（6分）**
取满足 \\(\\operatorname{Cov}(Z, X) \\neq 0\\) 与 \\(\\operatorname{Cov}(Z, u) = 0\\) 的工具变量 \\(Z\\)：
$$
\\begin{aligned}
\\hat{\\beta}_1^{IV} &= \\frac{\\sum (Z_i - \\bar{Z})(Y_i - \\bar{Y})}{\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})} = \\beta_1 + \\frac{\\frac{1}{n}\\sum (Z_i - \\bar{Z}) u_i}{\\frac{1}{n}\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})} \\\\
\\operatorname{plim} \\hat{\\beta}_1^{IV} &= \\beta_1 + \\frac{\\operatorname{Cov}(Z, u)}{\\operatorname{Cov}(Z, X)} = \\beta_1
\\end{aligned}
$$

**四、警示与结论（2分）**
IV 在小样本下仍有偏，且需防范弱工具变量（第一阶段 \\(F > 10\\)）。`,
    rubric: {
      theory: { desc: '准确陈述内生性三大来源与工具变量双条件', score: 4 },
      mechanism: { desc: '严密推导 OLS 概率极限偏误项 Cov(X,u)/Var(X) 并指出偏误方向', score: 8 },
      practice: { desc: '完整写出 IV 估计量并证明其概率极限收敛于真值 β₁', score: 6 },
      conclusion: { desc: '点明小样本有偏特性及弱工具变量风险', score: 2 },
    },
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 必考证明与综合',
  },
  {
    id: 5,
    chapterId: 8,
    topicCategory: 'model-specification',
    title: 'Koyck 变换完整推导、新误差项三大病症与解法',
    chapterRange: '第8章',
    question: '针对无限分布滞后模型 \\(Y_t = \\alpha + \\sum_{j=0}^{\\infty} \\beta_j X_{t-j} + u_t\\)，完整推导 Koyck 几何递减变换过程，深入剖析变换后模型面临的三大计量经济学病症，并给出相应的估计方法。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、Koyck 几何递减假设（4分）**
无限滞后参数无穷多无法估计；假定 \\(\\beta_j = \\beta_0 \\lambda^j\\)（\\(0 < \\lambda < 1\\)）。

**二、错位相减推导（8分）**
$$
\\begin{aligned}
Y_t &= \\alpha + \\beta_0 X_t + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + u_t \\\\
\\lambda Y_{t-1} &= \\lambda \\alpha + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1} \\\\
Y_t - \\lambda Y_{t-1} &= \\alpha(1 - \\lambda) + \\beta_0 X_t + (u_t - \\lambda u_{t-1}) \\\\
Y_t &= \\alpha(1 - \\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t, \\quad v_t = u_t - \\lambda u_{t-1}
\\end{aligned}
$$

**三、新误差项三大病症（6分）**
1. **内生性**：\\(\\operatorname{Cov}(Y_{t-1}, v_t) = -\\lambda \\sigma^2 \\neq 0\\)，OLS 有偏且不一致；
2. **MA(1) 自相关**：\\(\\operatorname{Cov}(v_t, v_{t-1}) = -\\lambda \\sigma^2 \\neq 0\\)；
3. **DW 检验失效**：因含滞后被解释变量 \\(Y_{t-1}\\)，需改用 **Durbin h 检验**或 LM 检验。

**四、解法（2分）**
常用 \\(X_{t-1}\\) 作为 \\(Y_{t-1}\\) 的工具变量执行 **IV** 估计以获一致性。`,
    rubric: {
      theory: { desc: '阐明无限滞后模型三大难点与几何衰减假设', score: 4 },
      mechanism: { desc: '严密完成错位相减并化简出最终方程与 v_t = u_t - λu_{t-1}', score: 8 },
      practice: { desc: '准确剖析内生性、MA(1) 自相关、DW 失效三大病症', score: 6 },
      conclusion: { desc: '正确给出 X_{t-1} 作工具变量与 Durbin h 检验结论', score: 2 },
    },
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 必考证明与综合',
  },
  {
    id: 6,
    chapterId: 8,
    topicCategory: 'violation-remedy',
    title: '虚拟变量陷阱矩阵证明与第 15 周四大违背假定全景对比',
    chapterRange: '第5-8章',
    question: '（1）用线性代数证明为何含截距模型引入全部 \\(m\\) 个互斥虚拟变量会产生“虚拟变量陷阱”；（2）系统构建“异方差、序列相关、多重共线性、内生解释变量”四大违背假定问题的全景对比分析框架。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、虚拟变量陷阱证明（6分）**
对任意观测点 \\(i\\) 恒有 \\(D_{1i} + D_{2i} + \\dots + D_{mi} = 1\\)。若模型同时保留截距列 \\(\\mathbf{1}\\) 与全部 \\(m\\) 列 \\(\\mathbf{D}_1, \\dots, \\mathbf{D}_m\\)，则：
$$1 \\cdot \\mathbf{1} - \\mathbf{D}_1 - \\mathbf{D}_2 - \\dots - \\mathbf{D}_m = \\mathbf{0}$$
设计矩阵 \\(\\mathbf{X}\\) 列不满秩，\\(\\mathbf{X}'\\mathbf{X}\\) 奇异不可逆，OLS 无唯一解。
**规避方法**：保留截距仅设 \\(m-1\\) 个虚拟变量，或去截距设 \\(m\\) 个。

**二、第 15 周四大违背假定全景对比（12分）**

| 维度 | 异方差性（第5章） | 序列相关性（第6章） | 多重共线性（第7章） | 内生解释变量（第8章） |
|:---|:---|:---|:---|:---|
| **高发数据** | 横截面数据 | 时间序列数据 | 宏观时序/滞后项 | 遗漏变量/双向因果 |
| **违背假定** | 同方差 \\(\\operatorname{Var}(u_i)=\\sigma^2\\) | 无自相关 \\(\\operatorname{Cov}(u_i,u_j)=0\\) | 无完全共线性（样本特征） | 严格外生 \\(\\operatorname{Cov}(X,u)=0\\) |
| **OLS 无偏/一致** | 无偏、一致 | 无偏、一致（无滞后 \\(Y\\)） | 不完全：无偏、一致 | **有偏且不一致！** |
| **OLS 有效性** | 非有效 | 非有效 | 不完全：仍 BLUE（方差大） | 失效 |
| **检验方法** | White / BP / G-Q / Glejser | DW / BG(LM) / Durbin h | VIF / 辅助回归 \\(R_j^2\\) | Hausman / 过度识别检验 |
| **修正措施** | WLS / FGLS / White SE | 广义差分 / C-O / HAC | 增样本 / 删变量 / 岭回归 | 工具变量 IV / 2SLS |

**三、核心记忆口诀（2分）**
- 异方差与自相关：不毁无偏毁方差，加权/差分或稳健 SE；
- 不完全共线性：仍是 BLUE 只是虚胖，看 \\(VIF > 10\\) 再动手；
- 内生性最致命：大样本也不收敛，必须上 IV / 2SLS。`,
    rubric: {
      theory: { desc: '用设计矩阵列线性相关严密证明虚拟变量陷阱并给出两种规避方式', score: 6 },
      mechanism: { desc: '准确对比四大问题的 OLS 无偏性、一致性与有效性差异', score: 6 },
      practice: { desc: '完整列出四大问题的高发数据、检验方法与修正措施', score: 6 },
      conclusion: { desc: '总结清晰好记的考场判别口诀与应对策略', score: 2 },
    },
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 必考证明与综合',
  },
];

// ==================== 7. 100分期末模考组卷引擎 ====================
function sampleN<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

/**
 * 生成 100 分制《计量经济学》期末模拟试卷：
 * 名词解释 5×3 (15) + 填空 10×1 (10) + 单选 10×1 (10) + 计算与读表 2×10 (20) + 简答 4题 (6+6+6+7=25) + 综合证明 1×20 (20) = 100 分
 */
export function generateMockExamPaper(): ExamPaper {
  const terms = sampleN(terminologyQuestions, 5);
  const fillIns = sampleN(fillInQuestions, 10);
  const singleChoices = sampleN(singleChoiceQuestions, 10);
  const calculations = sampleN(calculationQuestions, 2);
  const shortsRaw = sampleN(shortAnswerQuestions, 4);
  const shortAnswers = shortsRaw.map((q, idx) => {
    const pts = idx === 3 ? 7 : 6;
    const half = Math.floor(pts / 2);
    return {
      ...q,
      points: pts,
      totalPoints: pts,
      rubricPoints: [
        { point: '核心定义、公式或前提条件表述准确', score: half },
        { point: '分点逻辑完整、关键结论与辨析无遗漏', score: pts - half },
      ],
    };
  });
  const essay = sampleN(essayQuestions, 1)[0];

  return {
    id: `econ-exam-${Date.now()}`,
    createdAt: Date.now(),
    durationMinutes: 120,
    terms,
    fillIns,
    singleChoices,
    calculations,
    shortAnswers,
    essay,
    totalPoints: 100,
  };
}
