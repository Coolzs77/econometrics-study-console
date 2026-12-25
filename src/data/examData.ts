// 《计量经济学》六大题型专项题库与 100 分期末模考组卷引擎
import {
  SingleChoiceQuestion,
  CalculationQuestion,
  FillInQuestion,
  ShortAnswerQuestion,
  EssayQuestion,
  ExamPaper,
  TrueFalseQuestion,
} from './types';
import { terminologyQuestions } from './terminology';

export { terminologyQuestions };
export const trueFalseQuestions: TrueFalseQuestion[] = [];

// ==================== 1. 填空题（40题，1分/题） ====================
export const fillInQuestions: FillInQuestion[] = [
  { id: 1, stem: '“计量经济学”的英文是_____，它是由挪威经济学家弗里希提出，是经济理论、统计学和数学三者的结合。', answers: ['Econometrics', 'econometrics'], points: 1, chapterId: 1, recitationQuestionId: 1, explanation: '2019–2020 期末填空第 1 题。' },
  { id: 2, stem: '计量经济学是以揭示经济活动中客观存在的_____关系为内容的分支学科。', answers: ['数量', '定量'], points: 1, chapterId: 1, recitationQuestionId: 1, explanation: '2019–2020 期末填空第 1 题 / 试题一第 1 题。' },
  { id: 3, stem: '计量经济学模型成功的三要素是理论、方法和_____。', answers: ['数据'], points: 1, chapterId: 1, recitationQuestionId: 2, explanation: '第一章核心考点，三者缺一不可。' },
  { id: 4, stem: '样本数据的质量通常从完整性、准确性、可比性和_____四个方面进行评价。', answers: ['一致性'], points: 1, chapterId: 1, recitationQuestionId: 4, explanation: '试题二填空第 1 题。' },
  { id: 5, stem: '计量经济模型的检验一般包括_____检验、统计学检验、计量经济学检验和预测检验。', answers: ['经济意义', '经济理论'], points: 1, chapterId: 1, recitationQuestionId: 5, explanation: '2022–2023 期末填空第 1 题。' },
  { id: 6, stem: '选择计量经济模型数学形式的主要依据是_____。', answers: ['经济行为理论', '经济理论'], points: 1, chapterId: 1, recitationQuestionId: 3, explanation: '试题三填空第 3 题。' },
  { id: 7, stem: '研究经济问题常用的三类样本数据是时间序列数据、_____数据和面板数据。', answers: ['截面', '横截面'], points: 1, chapterId: 1, recitationQuestionId: 4, explanation: '试题三填空第 4 题。' },
  { id: 8, stem: '给定解释变量 \\(X\\) 条件下，被解释变量 \\(Y\\) 的期望的轨迹被称为_____。', answers: ['总体回归线', '总体回归函数'], points: 1, chapterId: 2, recitationQuestionId: 7, explanation: '2019–2020 / 2022–2023 期末填空第 2 题。' },
  { id: 9, stem: '对样本数据进行直线拟合得到的轨迹被称为_____。', answers: ['样本回归线', '样本回归函数'], points: 1, chapterId: 2, recitationQuestionId: 7, explanation: '2019–2020 / 2022–2023 期末填空第 2 题。' },
  { id: 10, stem: '被解释变量观测值 \\(Y_i\\) 与其回归估计值 \\(\\hat{Y}_i\\) 之间的偏差称为_____。', answers: ['残差', '样本残差'], points: 1, chapterId: 2, recitationQuestionId: 8, explanation: '试题一填空第 2 题。' },
  { id: 11, stem: '被解释变量观测值 \\(Y_i\\) 与其总体均值 \\(\\bar{Y}\\) 之离差的平方和称为_____，简记为 TSS。', answers: ['总离差平方和', '总变差', '总体平方和'], points: 1, chapterId: 2, recitationQuestionId: 13, explanation: '试题四 / 复习总结。' },
  { id: 12, stem: '在经典线性回归假设下，普通最小二乘估计量（OLS）具备线性性、无偏性和_____（最小方差性）。', answers: ['有效性', '最优性'], points: 1, chapterId: 2, recitationQuestionId: 12, explanation: '试题一填空第 5 题，合称 BLUE。' },
  { id: 13, stem: '普通最小二乘估计（OLS）的准则函数是使_____达到最小。', answers: ['残差平方和', '剩余平方和'], points: 1, chapterId: 2, recitationQuestionId: 11, explanation: '数学表达为 \\(\\min \\sum (Y_i - \\hat{Y}_i)^2\\)。' },
  { id: 14, stem: '一元线性回归模型中，随机干扰项方差 \\(\\sigma^2\\) 的无偏估计量 \\(\\hat{\\sigma}^2 = \\frac{\\sum e_i^2}{n - \\_\\_}\\)。', answers: ['2'], points: 1, chapterId: 2, recitationQuestionId: 14, explanation: '扣除截距与斜率 2 个待估参数，自由度为 \\(n - 2\\)。' },
  { id: 15, stem: '在给定显著性水平 \\(\\alpha\\) 下，均值 \\(E(Y \\mid X = X_0)\\) 预测置信区间总是_____个值 \\(Y \\mid X = X_0\\) 预测的置信区间。', answers: ['窄于', '小于', '短于'], points: 1, chapterId: 2, recitationQuestionId: 18, explanation: '2022–2023 期末填空第 5 题；个值预测方差多出一项 \\(\\sigma^2\\)。' },
  { id: 16, stem: '在样本容量一定时，区间预测的置信带宽度在解释变量 \\(X\\) 的_____处最窄，预测精度最高。', answers: ['均值', '平均值'], points: 1, chapterId: 2, recitationQuestionId: 18, explanation: '方差项 \\((X_0 - \\bar{X})^2 / \\sum x_i^2\\) 在 \\(X_0 = \\bar{X}\\) 时取 0。' },
  { id: 17, stem: '对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则回归平方和 ESS 的自由度为_____。', answers: ['3'], points: 1, chapterId: 3, recitationQuestionId: 22, explanation: '2019–2020 / 2022–2023 期末填空第 3 题；ESS 自由度等于解释变量个数 \\(k = 3\\)。' },
  { id: 18, stem: '对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则残差平方和 RSS 的自由度为_____。', answers: ['16'], points: 1, chapterId: 3, recitationQuestionId: 22, explanation: '2022–2023 期末填空第 3 题；\\(n - k - 1 = 20 - 3 - 1 = 16\\)。' },
  { id: 19, stem: '对于含截距的三元线性回归模型 \\(Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + u\\)，运用 OLS 求得参数估计量的最小样本容量应满足 \\(n \\ge\\)_____。', answers: ['4'], points: 1, chapterId: 3, recitationQuestionId: 21, explanation: '共有 4 个待估参数，至少需要 4 组观测值。' },
  { id: 20, stem: '多元线性回归模型的矩阵 OLS 估计量公式为 \\(\\hat{\\boldsymbol{\\beta}} =\\)_____。', answers: ['(X\'X)^(-1)X\'Y', '(X^TX)^{-1}X^TY', '(X′X)⁻¹X′Y'], points: 1, chapterId: 3, recitationQuestionId: 20, explanation: '前提是矩阵 \\(X\\) 列满秩（不存在完全多重共线性）。' },
  { id: 21, stem: '对参数施加若干个线性约束条件的计量经济模型，一般被称为_____。', answers: ['受约束回归', '受约束回归模型', '受约束模型'], points: 1, chapterId: 3, recitationQuestionId: 25, explanation: '2022–2023 期末填空第 4 题。' },
  { id: 22, stem: '一般而言，受约束回归模型的残差平方和 \\(RSS_R\\) 总是_____无约束回归模型的残差平方和 \\(RSS_U\\)。', answers: ['大于等于', '不小于', '大于'], points: 1, chapterId: 3, recitationQuestionId: 25, explanation: '施加约束限制了优化空间，最小 RSS 不可能变小。' },
  { id: 23, stem: '调整的可决系数 \\(\\bar{R}^2\\) 通过引入_____惩罚项，消除了解释变量个数对 \\(R^2\\) 的影响。', answers: ['自由度'], points: 1, chapterId: 3, recitationQuestionId: 23, explanation: '公式为 \\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)}\\)。' },
  { id: 24, stem: '双对数模型 \\(\\ln Y = \\beta_0 + \\beta_1 \\ln X + u\\) 中，参数 \\(\\beta_1\\) 衡量的是 \\(Y\\) 关于 \\(X\\) 的_____。', answers: ['弹性', '常弹性'], points: 1, chapterId: 4, recitationQuestionId: 30, explanation: '\\(X\\) 每增加 1%，\\(Y\\) 平均变化 \\(\\beta_1\\%\\)。' },
  { id: 25, stem: '将非线性回归模型转化为线性回归模型常用的数学处理方法有直接置换法、_____和级数展开法。', answers: ['对数变换法', '对数变换'], points: 1, chapterId: 4, recitationQuestionId: 28, explanation: '试题四填空第 5 题。' },
  { id: 26, stem: '以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在异方差性。', answers: ['截面', '横截面'], points: 1, chapterId: 5, recitationQuestionId: 33, explanation: '试题三填空第 2 题。' },
  { id: 27, stem: '加权最小二乘法（WLS）常用于修正模型存在的_____问题。', answers: ['异方差', '异方差性'], points: 1, chapterId: 5, recitationQuestionId: 37, explanation: '2022–2023 期末填空第 6 题。' },
  { id: 28, stem: '普通最小二乘法（OLS）和加权最小二乘法（WLS）都是_____的特例。', answers: ['广义最小二乘法', 'GLS'], points: 1, chapterId: 5, recitationQuestionId: 38, explanation: '试题二填空第 5 题。' },
  { id: 29, stem: '以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在序列相关性。', answers: ['时间序列', '时序'], points: 1, chapterId: 6, recitationQuestionId: 40, explanation: '试题一填空第 4 题。' },
  { id: 30, stem: 'Durbin-Watson 检验法（DW 检验）常用于检验模型是否存在_____问题。', answers: ['序列相关', '自相关', '一阶自相关', '序列相关性'], points: 1, chapterId: 6, recitationQuestionId: 42, explanation: '2019–2020 期末填空第 5 题。' },
  { id: 31, stem: '广义差分方程法常用于修正模型存在的_____问题。', answers: ['序列相关', '自相关', '序列相关性'], points: 1, chapterId: 6, recitationQuestionId: 44, explanation: '2022–2023 期末填空第 6 题。' },
  { id: 32, stem: 'DW 统计量与残差一阶自相关系数 \\(\\hat{\\rho}\\) 的近似关系式为 \\(DW \\approx\\)_____。', answers: ['2(1-ρ)', '2(1-\\rho)', '2(1 - ρ)'], points: 1, chapterId: 6, recitationQuestionId: 42, explanation: '当 \\(\\rho=0\\) 时 \\(DW \\approx 2\\)；\\(\\rho=1\\) 时 \\(DW \\approx 0\\)；\\(\\rho=-1\\) 时 \\(DW \\approx 4\\)。' },
  { id: 33, stem: '用于检验高阶序列相关的 LM 检验（BG 检验）在大样本下统计量 \\(LM = (T - p)R^2\\) 渐近服从_____分布。', answers: ['卡方', 'χ²(p)', 'chi-square'], points: 1, chapterId: 6, recitationQuestionId: 43, explanation: '自由度为检验的滞后阶数 \\(p\\)。' },
  { id: 34, stem: '在多元线性回归模型中，解释变量之间呈现高度线性关系的现象称为_____。', answers: ['多重共线性'], points: 1, chapterId: 7, recitationQuestionId: 47, explanation: '试题一填空第 3 题。' },
  { id: 35, stem: '方差膨胀因子（VIF）常用于检验模型是否存在_____问题。', answers: ['多重共线性'], points: 1, chapterId: 7, recitationQuestionId: 49, explanation: '2019–2020 期末填空第 5 题。' },
  { id: 36, stem: '计量模型一旦出现内生解释变量（\\(\\operatorname{Cov}(X, u) \\neq 0\\)），OLS 估计量失效，此时可改用_____法（写一种即可）。', answers: ['工具变量', 'IV', '两阶段最小二乘', '2SLS'], points: 1, chapterId: 8, recitationQuestionId: 53, explanation: '2019–2020 期末填空第 6 题。' },
  { id: 37, stem: '狭义工具变量法（IV）参数估计量在小样本下是有偏的，但在大样本下具有_____。', answers: ['一致性', '渐近无偏性'], points: 1, chapterId: 8, recitationQuestionId: 54, explanation: '复习题库填空第 5 题：小样本有偏，大样本一致。' },
  { id: 38, stem: '对于分类定性变量，建模时常构造成只取 0 或 1 的人工变量，这类变量称为_____。', answers: ['虚拟变量'], points: 1, chapterId: 8, recitationQuestionId: 59, explanation: '2019–2020 期末填空第 4 题。' },
  { id: 39, stem: '对包含截距项的回归模型，若将四季（春、夏、秋、冬）引入模型，需设置_____个季节虚拟变量。', answers: ['3'], points: 1, chapterId: 8, recitationQuestionId: 60, explanation: '试题二填空第 3 题；\\(m - 1 = 4 - 1 = 3\\)。' },
  { id: 40, stem: '若将两个非平稳且不存在协整关系的时间序列直接回归，出现高 \\(R^2\\) 与低 DW 值的假象称为_____。', answers: ['伪回归', '谬误回归'], points: 1, chapterId: 8, recitationQuestionId: 64, explanation: '第 8.4 节核心考点，需先做单位根检验与差分/协整分析。' },
];

// ==================== 2. 单项选择题（50题，1分/题） ====================
export const singleChoiceQuestions: SingleChoiceQuestion[] = [
  {
    id: 1,
    stem: '弗里希将计量经济学定义为（ ）三者的结合。',
    options: {
      A: '经济理论、统计学和数学',
      B: '管理学、统计学和数学',
      C: '管理学、会计学和数学',
      D: '经济学、会计学和数学',
    },
    correctKey: 'A',
    rationale: 'Econometrics = 经济理论（定性指导）+ 统计学（数据收集与检验）+ 数学（方程表达与推导）。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 2,
    stem: '狭义计量经济学模型是指（ ）。',
    options: {
      A: '投入产出模型',
      B: '数学规划模型',
      C: '包含随机方程的经济数学模型',
      D: '模糊数学模型',
    },
    correctKey: 'C',
    rationale: '计量经济模型用随机性数学方程（包含随机干扰项 \\(u\\)）刻画经济变量间的数量因果关系。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 3,
    stem: '在同一时点上，由不同统计单位的相同统计指标组成的数据是（ ）。',
    options: { A: '时间序列数据', B: '面板数据', C: '横截面数据', D: '混合数据' },
    correctKey: 'C',
    rationale: '时间固定、个体变化为横截面数据（如某年全国 31 省 GDP）；个体固定、时间变化为时间序列数据。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 4,
    stem: '下列哪一项不属于计量经济学理论模型设计环节的要求？（ ）',
    options: {
      A: '确定模型所包含的变量',
      B: '确定模型的函数形式',
      C: '拟定待估计参数的理论期望符号或范围',
      D: '收集和分析样本数据',
    },
    correctKey: 'D',
    rationale: '2019–2020 期末单选第 3 题：收集样本数据是建模中独立的数据获取步骤，不属于理论模型设定。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 5,
    stem: '下列哪一项不属于计量经济学检验的内容？（ ）',
    options: {
      A: '模型整体线性的显著性检验',
      B: '多重共线性检验',
      C: '异方差检验',
      D: '序列相关性检验',
    },
    correctKey: 'A',
    rationale: '2019–2020 期末单选第 1 题：模型整体 F 检验属于“统计学检验”，不是“计量经济学准则检验”。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 6,
    stem: '下列回归结果中，没有通过经济意义检验的是（ ）。',
    options: {
      A: '消费 = 500 + 0.8 × 收入',
      B: '商品需求量 = 10 + 0.8 × 收入 + 0.9 × 价格',
      C: '商品供给量 = 20 + 0.75 × 价格',
      D: '产出 = 0.65 × 资本^0.6 × 劳动^0.4',
    },
    correctKey: 'B',
    rationale: '需求定律要求商品需求量与自身价格呈负相关，选项 B 中价格系数为 +0.9，违背经济理论。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 7,
    stem: '计量经济模型中，由模型系统内部决定、受其他变量影响的随机变量称为（ ）。',
    options: { A: '内生变量', B: '外生变量', C: '控制变量', D: '前定变量' },
    correctKey: 'A',
    rationale: '内生变量是模型求解的“果”；外生变量与滞后变量合称前定变量。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 8,
    stem: '经济计量分析工作的四个基本步骤依次是（ ）。',
    options: {
      A: '设定模型、检验模型、估计模型、改进模型',
      B: '设定模型、估计参数、检验模型、应用模型',
      C: '估计模型、应用模型、检验模型、改进模型',
      D: '检验模型、估计参数、设定模型、应用模型',
    },
    correctKey: 'B',
    rationale: '标准流程：设定模型 → 收集数据与估计参数 → 四大检验 → 结构分析/预测/政策评价。',
    points: 1,
    chapterId: 1,
  },
  {
    id: 9,
    stem: '相关分析与回归分析中，对变量随机性的典型假定区别是：回归分析中（ ）。',
    options: {
      A: '解释变量和被解释变量都是随机变量',
      B: '解释变量为非随机变量，被解释变量为随机变量',
      C: '解释变量和被解释变量都为非随机变量',
      D: '解释变量为随机变量，被解释变量为非随机变量',
    },
    correctKey: 'B',
    rationale: '相关分析中两变量地位对称且均随机；经典回归中 \\(Y\\) 随机，\\(X\\) 非随机（或在给定 \\(X\\) 条件下分析）。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 10,
    stem: '下列哪一个式子正确表示了总体回归模型（PRM）？（ ）',
    options: {
      A: '\\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\)',
      B: '\\(E(Y_i \\mid X_i) = \\beta_0 + \\beta_1 X_i\\)',
      C: '\\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)',
      D: '\\(Y_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i + e_i\\)',
    },
    correctKey: 'C',
    rationale: '含真实参数 \\(\\beta\\) 与随机干扰项 \\(u_i\\) 的为总体回归模型；B 为总体回归函数；D 为样本回归模型。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 11,
    stem: '经典假定中随机干扰项 \\(u_i\\) 具有零均值是指（ ）。',
    options: {
      A: '\\(E(u_i \\mid X_i) = 0\\)',
      B: '残差项 \\(e_i\\) 的期望恒为 0',
      C: '每个观测点的 \\(u_i\\) 取值都等于 0',
      D: '\\(u_i\\) 的样本观测平均值必然为 0',
    },
    correctKey: 'A',
    rationale: '零均值是总体条件期望性质 \\(E(u_i \\mid X_i) = 0\\)，不是说每个具体误差都为零。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 12,
    stem: '普通最小二乘法（OLS）确定样本回归方程的准则是使（ ）最小。',
    options: {
      A: '\\(\\left|\\sum (Y_i - \\hat{Y}_i)\\right|\\)',
      B: '\\(\\sum |Y_i - \\hat{Y}_i|\\)',
      C: '\\(\\sum (Y_i - \\hat{Y}_i)^2\\)',
      D: '\\(\\sum (Y_i - \\bar{Y})^2\\)',
    },
    correctKey: 'C',
    rationale: 'OLS 最小化残差平方和 \\(RSS = \\sum e_i^2 = \\sum (Y_i - \\hat{Y}_i)^2\\)。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 13,
    stem: '假定满足经典线性回归假设，关于 OLS 样本回归直线 \\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\) 的性质，不正确的是（ ）。',
    options: {
      A: '必然通过样本均值点 \\((\\bar{X}, \\bar{Y})\\)',
      B: '残差 \\(e_i\\) 的均值为 0（常数）',
      C: '拟合值 \\(\\hat{Y}_i\\) 的平均值与 \\(Y_i\\) 的平均值相等',
      D: '残差 \\(e_i\\) 与解释变量 \\(X_i\\) 之间存在一定相关性',
    },
    correctKey: 'D',
    rationale: '2022–2023 期末单选第 3 题：由 OLS 正规方程必有 \\(\\sum e_i X_i = 0\\)，残差与 \\(X_i\\) 样本正交不相关。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 14,
    stem: '参数估计量 \\(\\hat{\\beta}\\) 具备“有效性”是指（ ）。',
    options: {
      A: '\\(\\operatorname{Var}(\\hat{\\beta}) = 0\\)',
      B: '在所有线性无偏估计量中 \\(\\operatorname{Var}(\\hat{\\beta})\\) 最小',
      C: '\\(\\hat{\\beta} - \\beta = 0\\)',
      D: '残差平方和为零',
    },
    correctKey: 'B',
    rationale: '有效性即最小方差性：相同样本下估计量的抽样波动最小。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 15,
    stem: '总离差平方和 TSS、回归平方和 ESS 与残差平方和 RSS 的恒等关系是（ ）。',
    options: {
      A: '\\(RSS = TSS + ESS\\)',
      B: '\\(TSS = ESS + RSS\\)',
      C: '\\(ESS = RSS - TSS\\)',
      D: '\\(ESS = TSS + RSS\\)',
    },
    correctKey: 'B',
    rationale: '总波动 = 被回归线解释的波动 + 未被解释的残差波动，即 \\(TSS = ESS + RSS\\)。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 16,
    stem: '下面哪一组一元回归方程与相关系数必定是错误的？（ ）',
    options: {
      A: '\\(\\hat{Y} = 30 + 0.2X, \\; r = 0.8\\)',
      B: '\\(\\hat{Y} = -75 + 1.5X, \\; r = 0.91\\)',
      C: '\\(\\hat{Y} = 5 - 2.1X, \\; r = 0.78\\)',
      D: '\\(\\hat{Y} = -12 - 3.5X, \\; r = -0.96\\)',
    },
    correctKey: 'C',
    rationale: '一元回归中斜率 \\(\\hat{\\beta}_1 = r \\cdot \\frac{S_Y}{S_X}\\)，故斜率与相关系数 \\(r\\) 必须同号！C 中斜率负而 \\(r\\) 正，必错。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 17,
    stem: '已知两个正相关变量的一元线性回归模型 \\(R^2 = 0.64\\)，则二者的相关系数 \\(r\\) 为（ ）。',
    options: { A: '0.32', B: '0.40', C: '0.64', D: '0.80' },
    correctKey: 'D',
    rationale: '一元回归中 \\(r^2 = R^2 = 0.64\\)，且两变量正相关，故 \\(r = +\\sqrt{0.64} = 0.80\\)。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 18,
    stem: '用样本量 \\(n = 30\\) 估计一元线性回归模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)，在 \\(\\alpha = 0.05\\) 下检验 \\(H_0: \\beta_1 = 0\\)（双侧）的临界值为（ ）。',
    options: { A: '\\(t_{0.05}(30)\\)', B: '\\(t_{0.025}(30)\\)', C: '\\(t_{0.05}(28)\\)', D: '\\(t_{0.025}(28)\\)' },
    correctKey: 'D',
    rationale: '双侧检验用 \\(\\alpha/2 = 0.025\\)，一元回归自由度为 \\(n - 2 = 30 - 2 = 28\\)。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 19,
    stem: '在区间预测中，如果总体随机误差项方差 \\(\\sigma^2\\) 越大，则（ ）。',
    options: {
      A: '预测区间越宽，预测精度越低',
      B: '预测区间越宽，预测误差越小',
      C: '预测区间越窄，预测精度越高',
      D: '预测区间宽度不变',
    },
    correctKey: 'A',
    rationale: '预测区间半宽正比于 \\(\\hat{\\sigma}\\)，随机波动越大，区间越宽、精度越低。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 20,
    stem: '回归方程 \\(\\hat{Y} = 356 - 1.5X\\)（\\(X\\) 为产量台数，\\(Y\\) 为单位成本元/台）说明（ ）。',
    options: {
      A: '产量每增加 1 台，单位成本增加 356 元',
      B: '产量每增加 1 台，单位成本精确减少 1.5 元',
      C: '产量每增加 1 台，单位成本平均增加 356 元',
      D: '产量每增加 1 台，单位成本平均减少 1.5 元',
    },
    correctKey: 'D',
    rationale: '回归方程刻画的是条件期望变化，必须强调“平均”减少 1.5 元。',
    points: 1,
    chapterId: 2,
  },
  {
    id: 21,
    stem: '与一元线性回归相比，多元线性回归模型新增的一条基本假定是（ ）。',
    options: {
      A: '随机干扰项期望为零',
      B: '随机干扰项同方差',
      C: '随机干扰项无自相关',
      D: '解释变量之间无完全多重共线性',
    },
    correctKey: 'D',
    rationale: '多元回归需要 \\((X\'X)\\) 可逆，因此必须新增解释变量矩阵 \\(X\\) 列满秩（无完全多重共线性）假定。',
    points: 1,
    chapterId: 3,
  },
  {
    id: 22,
    stem: '对于有截距的 \\(k\\) 元线性模型 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\)（样本量为 \\(n\\)），下列说法错误的是（ ）。',
    options: {
      A: '\\(\\mathbf{Y}\\) 是 \\(n \\times 1\\) 列向量',
      B: '\\(\\mathbf{X}\\) 是 \\(n \\times k\\) 矩阵',
      C: '\\(\\boldsymbol{\\beta}\\) 是 \\((k+1) \\times 1\\) 列向量',
      D: '\\(\\mathbf{u}\\) 是 \\(n \\times 1\\) 列向量',
    },
    correctKey: 'B',
    rationale: '2019–2020 期末单选第 4 题：因为包含截距项，设计矩阵 \\(\\mathbf{X}\\) 必须多一列全 1 向量，维度应为 \\(n \\times (k+1)\\)。',
    points: 1,
    chapterId: 3,
  },
  {
    id: 23,
    stem: '在经典假设下用 OLS 估计有截距的 \\(k\\) 元模型，关于 \\(\\hat{\\boldsymbol{\\beta}}\\) 方差协方差矩阵的说法错误的是（ ）。',
    options: {
      A: '理论公式为 \\(\\sigma^2 (\\mathbf{X}\'\\mathbf{X})^{-1}\\)',
      B: '它的对角线元素全部相等',
      C: '它的维度是 \\((k+1) \\times (k+1)\\)',
      D: '它是一个对称方阵',
    },
    correctKey: 'B',
    rationale: '2019–2020 期末单选第 6 题：对角线元素为各参数的方差 \\(\\operatorname{Var}(\\hat{\\beta}_j)\\)，一般互不相等。',
    points: 1,
    chapterId: 3,
  },
  {
    id: 24,
    stem: '带截距的三元线性回归模型估计得 \\(\\sum e_i^2 = 800\\)，样本容量 \\(n = 24\\)，则 \\(\\hat{\\sigma}^2\\) 为（ ）。',
    options: { A: '33.33', B: '40.00', C: '38.09', D: '36.36' },
    correctKey: 'B',
    rationale: '2022–2023 期末单选第 4 题：带截距三元共有 4 个参数，自由度 \\(24 - 4 = 20\\)，故 \\(\\hat{\\sigma}^2 = 800 / 20 = 40\\)。',
    points: 1,
    chapterId: 3,
  },
  {
    id: 25,
    stem: '关于调整可决系数 \\(\\bar{R}^2\\) 与普通可决系数 \\(R^2\\) 的关系，叙述不正确的是（ ）。',
    options: {
      A: '\\(\\bar{R}^2\\) 与 \\(R^2\\) 均非负',
      B: '判断多元回归模型拟合优度时一般使用 \\(\\bar{R}^2\\)',
      C: '模型包含的解释变量个数越多，\\(\\bar{R}^2\\) 与 \\(R^2\\) 相差越大',
      D: '只要包含截距在内的参数个数大于 1 且 \\(R^2 < 1\\)，则 \\(\\bar{R}^2 < R^2\\)',
    },
    correctKey: 'A',
    rationale: '2022–2023 期末单选第 6 题：当拟合很差且解释变量过多时，\\(\\bar{R}^2\\) 完全可能为**负值**！',
    points: 1,
    chapterId: 3,
  },
  {
    id: 26,
    stem: '多元回归模型整体显著性 F 检验统计量（含截距，\\(k\\) 为解释变量个数）表示为（ ）。',
    options: {
      A: '\\(\\frac{ESS/(n-k-1)}{RSS/k}\\)',
      B: '\\(\\frac{ESS/k}{RSS/(n-k-1)}\\)',
      C: '\\(\\frac{R^2/(n-k-1)}{(1-R^2)/k}\\)',
      D: '\\(\\frac{TSS/k}{RSS/(n-k-1)}\\)',
    },
    correctKey: 'B',
    rationale: '分子是解释部分的均方 \\(ESS/k\\)，分母是残差均方 \\(RSS/(n-k-1)\\)，等价于 \\(\\frac{R^2/k}{(1-R^2)/(n-k-1)}\\)。',
    points: 1,
    chapterId: 3,
  },
  {
    id: 27,
    stem: '当多元回归模型的 \\(R^2 = 1\\) 时，整体显著性检验统计量 \\(F\\) 的取值为（ ）。',
    options: { A: '-1', B: '0', C: '1', D: '\\(+\\infty\\)' },
    correctKey: 'D',
    rationale: '\\(R^2 = 1\\) 时分母 \\(1 - R^2 = 0\\)，故 \\(F \\to +\\infty\\)。',
    points: 1,
    chapterId: 3,
  },
  {
    id: 28,
    stem: '在 \\(n = 30\\)、包含 3 个解释变量的带截距多元回归中，\\(R^2 = 0.8500\\)，则 \\(\\bar{R}^2\\) 约为（ ）。',
    options: { A: '0.8603', B: '0.8389', C: '0.8655', D: '0.8327' },
    correctKey: 'D',
    rationale: '\\(\\bar{R}^2 = 1 - (1 - 0.85) \\times \\frac{30-1}{30-3-1} = 1 - 0.15 \\times \\frac{29}{26} \\approx 0.8327\\)。',
    points: 1,
    chapterId: 3,
  },
  {
    id: 29,
    stem: '以下模型中，属于（参数）线性回归模型的是（ ）。',
    options: {
      A: '\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i^2\\)',
      B: '\\(E(Y_i \\mid X_i) = \\beta_1 + \\sqrt{\\beta_2} X_i\\)',
      C: '\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2^2 X_i\\)',
      D: '\\(Y_i = \\beta_1 + X_i / \\beta_2 + u_i\\)',
    },
    correctKey: 'A',
    rationale: '2022–2023 期末单选第 2 题：只需看待估参数 \\(\\beta\\) 是否都是一次线性进入，变量 \\(X_i^2\\) 平方完全不影响参数线性性。',
    points: 1,
    chapterId: 4,
  },
  {
    id: 30,
    stem: '以下模型中，不属于参数线性回归模型的是（ ）。',
    options: {
      A: '\\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)',
      B: '\\(Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i\\)',
      C: '\\(Y_i = \\beta_1 + \\beta_2^2 X_i + u_i\\)',
      D: '\\(Y_i = \\beta_1 + \\beta_2 (1/X_i) + u_i\\)',
    },
    correctKey: 'C',
    rationale: '2019–2020 期末单选第 2 题：C 中参数出现平方项 \\(\\beta_2^2\\)，不是参数线性模型。',
    points: 1,
    chapterId: 4,
  },
  {
    id: 31,
    stem: '估计得人均消费对人均收入的回归方程为 \\(\\ln \\hat{Y}_i = 2.00 + 0.75 \\ln X_i\\)，这表示收入每增加 1%，消费支出平均增加（ ）。',
    options: { A: '0.20%', B: '0.75%', C: '2.00%', D: '7.50%' },
    correctKey: 'B',
    rationale: '2022–2023 期末单选第 1 题：双对数模型的斜率直接就是弹性，即 0.75%。',
    points: 1,
    chapterId: 4,
  },
  {
    id: 32,
    stem: '在半对数模型 \\(Y_i = \\beta_0 + \\beta_1 \\ln X_i + u_i\\) 中，参数 \\(\\beta_1\\) 表示（ ）。',
    options: {
      A: '\\(X\\) 的绝对变化引起 \\(Y\\) 的绝对变化',
      B: '\\(Y\\) 关于 \\(X\\) 的弹性',
      C: '\\(X\\) 的相对变化引起 \\(Y\\) 期望值的绝对变化',
      D: '\\(X\\) 的绝对变化引起 \\(Y\\) 的相对变化',
    },
    correctKey: 'C',
    rationale: '线性-对数模型（lin-log）：\\(\\Delta Y \\approx \\beta_1 (\\Delta X / X)\\)，即 \\(X\\) 变 1%，\\(Y\\) 平均变 \\(\\beta_1/100\\) 单位。',
    points: 1,
    chapterId: 4,
  },
  {
    id: 33,
    stem: '在柯布—道格拉斯生产函数 \\(\\ln Q = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u\\) 中，若 \\(\\beta_1 + \\beta_2 = 1\\)，则表明（ ）。',
    options: {
      A: '规模报酬递增',
      B: '规模报酬递减',
      C: '规模报酬不变',
      D: '资本与劳动弹性相等',
    },
    correctKey: 'C',
    rationale: '\\(\\beta_1 + \\beta_2 > 1\\) 递增、\\(= 1\\) 不变、\\(< 1\\) 递减。',
    points: 1,
    chapterId: 4,
  },
  {
    id: 34,
    stem: '下列哪一种数学表达式刻画了随机干扰项存在异方差性？（ ）',
    options: {
      A: '\\(E(u_i) = 0\\)',
      B: '\\(E(u_i u_j) = 0 \\;(i \\neq j)\\)',
      C: '\\(E(u_i^2) = \\sigma^2\\)（常数）',
      D: '\\(E(u_i^2) = \\sigma_i^2\\)（随 \\(i\\) 变化）',
    },
    correctKey: 'D',
    rationale: '异方差即不同观测点的干扰项方差不再是同一常数，而是 \\(\\sigma_i^2\\)。',
    points: 1,
    chapterId: 5,
  },
  {
    id: 35,
    stem: '若回归模型存在异方差性，则普通最小二乘（OLS）估计量（ ）。',
    options: {
      A: '无偏且有效',
      B: '无偏且一致，但非有效',
      C: '有偏但有效',
      D: '有偏且非有效',
    },
    correctKey: 'B',
    rationale: '异方差不破坏线性性与无偏性，但破坏最小方差性（非有效），且常规标准误有偏导致 t/F 检验失真。',
    points: 1,
    chapterId: 5,
  },
  {
    id: 36,
    stem: '下列方法中，不是用于检验异方差性的是（ ）。',
    options: {
      A: '怀特检验（White）',
      B: '戈里瑟检验（Glejser）',
      C: '戈德菲尔德—匡特检验（G-Q）',
      D: '方差膨胀因子检验（VIF）',
    },
    correctKey: 'D',
    rationale: 'VIF 是检验多重共线性的指标，不是检验异方差的方法。',
    points: 1,
    chapterId: 5,
  },
  {
    id: 37,
    stem: '给定模型 \\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)，已知 \\(\\operatorname{Var}(u_i) = \\sigma^2 f(X_i)\\)，正确的 WLS 变换是两端同时（ ）。',
    options: {
      A: '除以 \\(f(X_i)\\)',
      B: '除以 \\(\\sqrt{f(X_i)}\\)',
      C: '除以 \\(f^2(X_i)\\)',
      D: '乘以 \\(f(X_i)\\)',
    },
    correctKey: 'B',
    rationale: '2022–2023 期末单选第 8 题：除以标准差比例因子 \\(\\sqrt{f(X_i)}\\)，新误差方差为 \\(\\frac{\\sigma^2 f(X_i)}{f(X_i)} = \\sigma^2\\)。',
    points: 1,
    chapterId: 5,
  },
  {
    id: 38,
    stem: '如果随机干扰项方差正比于 \\(X_i^2\\)，用加权最小二乘法（WLS）修正时，乘数权重 \\(w_i\\) 应选为（ ）。',
    options: {
      A: '\\(w_i = 1 / S_{Y_i}\\)',
      B: '\\(w_i = 1 / X_i\\)',
      C: '\\(w_i = 1 / \\sqrt{X_i}\\)',
      D: '\\(w_i = 1 / \\hat{Y}_i\\)',
    },
    correctKey: 'B',
    rationale: '2019–2020 期末单选第 7 题：\\(\\sqrt{X_i^2} = |X_i|\\)，故模型两边同除以 \\(X_i\\)（权重 \\(1/X_i\\)）。',
    points: 1,
    chapterId: 5,
  },
  {
    id: 39,
    stem: '正确表达随机干扰项存在序列相关（自相关）的是（ ）。',
    options: {
      A: '\\(\\operatorname{Cov}(u_i, u_j) \\neq 0 \\;(i \\neq j)\\)',
      B: '\\(\\operatorname{Cov}(u_i, u_j) = 0 \\;(i \\neq j)\\)',
      C: '\\(\\operatorname{Cov}(X_i, X_j) \\neq 0 \\;(i \\neq j)\\)',
      D: '\\(\\operatorname{Cov}(X_i, u_i) \\neq 0\\)',
    },
    correctKey: 'A',
    rationale: '序列相关专指不同时期/个体随机干扰项之间相关，不是 \\(X\\) 自身相关。',
    points: 1,
    chapterId: 6,
  },
  {
    id: 40,
    stem: '关于 Durbin-Watson（DW）检验适用条件的说法，错误的是（ ）。',
    options: {
      A: '解释变量 \\(X\\) 非随机',
      B: '主模型不包含截距项',
      C: '随机干扰项为一阶自回归 AR(1) 形式',
      D: '解释变量中不含因变量的滞后项',
    },
    correctKey: 'B',
    rationale: '2019–2020 期末单选第 10 题：DW 检验**必须**要求主模型**包含截距项**！',
    points: 1,
    chapterId: 6,
  },
  {
    id: 41,
    stem: '已知回归模型 DW 统计量的值为 0.74，则相应的广义差分变量应为（ ）。',
    options: {
      A: '\\(Y_t - 0.63 Y_{t-1}, \\; X_t - 0.63 X_{t-1}\\)',
      B: '\\(Y_t - 0.74 Y_{t-1}, \\; X_t - 0.74 X_{t-1}\\)',
      C: '\\(Y_t - 0.26 Y_{t-1}, \\; X_t - 0.26 X_{t-1}\\)',
      D: '\\(Y_t - 0.37 Y_{t-1}, \\; X_t - 0.37 X_{t-1}\\)',
    },
    correctKey: 'A',
    rationale: '2022–2023 期末单选第 9 题：\\(\\hat{\\rho} = 1 - DW/2 = 1 - 0.74/2 = 0.63\\)。',
    points: 1,
    chapterId: 6,
  },
  {
    id: 42,
    stem: '在 DW 检验中，若计算得到的 \\(DW\\) 值落在 \\(d_L < DW < d_U\\) 区间内，则结论是（ ）。',
    options: {
      A: '存在一阶正自相关',
      B: '存在一阶负自相关',
      C: '不存在一阶自相关',
      D: '无法判定（不确定区域）',
    },
    correctKey: 'D',
    rationale: '\\([d_L, d_U]\\) 与 \\([4-d_U, 4-d_L]\\) 是 DW 检验的两个盲区，不能下结论。',
    points: 1,
    chapterId: 6,
  },
  {
    id: 43,
    stem: '一阶差分法修正自相关主要适用于一阶自相关系数 \\(\\rho\\) 满足（ ）的情形。',
    options: { A: '\\(\\rho \\approx 0\\)', B: '\\(\\rho \\approx 1\\)', C: '\\(\\rho \\approx -1\\)', D: '\\(0 < \\rho < 0.3\\)' },
    correctKey: 'B',
    rationale: '一阶差分相当于取 \\(\\rho = 1\\) 的广义差分特例，仅在 \\(\\rho\\) 非常接近 1 时效果好。',
    points: 1,
    chapterId: 6,
  },
  {
    id: 44,
    stem: '对于二元回归模型，下列哪种关系表明存在多重共线性但不是完全共线性？（ ）',
    options: {
      A: '\\(X_{1i} + \\frac{1}{2} X_{2i} = 0\\)',
      B: '\\(X_{1i} e^{X_{2i}} + v_i = 0\\)',
      C: '\\(X_{1i} + \\frac{1}{2} X_{2i} + v_i = 0\\)（\\(v_i\\) 为小随机项）',
      D: '\\(X_{1i} + e^{X_{2i}} + v_i = 0\\)',
    },
    correctKey: 'C',
    rationale: '2022–2023 期末单选第 7 题：A 是完全共线性；B、D 是非线性关系；C 是带随机项的近似线性关系。',
    points: 1,
    chapterId: 7,
  },
  {
    id: 45,
    stem: '用方差膨胀因子（VIF）诊断多重共线性时，经验上当 \\(VIF_j\\) 大于（ ）时认为存在严重多重共线性。',
    options: { A: '1', B: '3', C: '5', D: '10' },
    correctKey: 'D',
    rationale: '2022–2023 期末单选第 5 题：教材与本课采用经验阈值 \\(VIF_j > 10\\)（对应辅助回归 \\(R_j^2 > 0.9\\)）。',
    points: 1,
    chapterId: 7,
  },
  {
    id: 46,
    stem: '如果模型存在较严重的多重共线性但仍坚持用 OLS 估计，下列说法错误的是（ ）。',
    options: {
      A: '在相同相关结构下模型的预测功能仍可能有意义',
      B: '参数估计量仍旧是无偏的',
      C: '在线性无偏估计量中 OLS 方差仍旧是最小的',
      D: '变量的显著性检验（t 检验）必然更显著',
    },
    correctKey: 'D',
    rationale: '2019–2020 期末单选第 8 题：多重共线性会放大方差、压小 \\(|t|\\) 值，导致变量显著性检验难以拒绝原假设。',
    points: 1,
    chapterId: 7,
  },
  {
    id: 47,
    stem: '选择工具变量 \\(Z\\) 替代内生解释变量时，不需要满足的条件是（ ）。',
    options: {
      A: '与所替代的内生解释变量高度相关',
      B: '与随机干扰项不相关',
      C: '工具变量不能是随机变量',
      D: '与模型中其他外生解释变量不高度相关',
    },
    correctKey: 'C',
    rationale: '2019–2020 期末单选第 9 题：工具变量完全可以是随机变量（如父母受教育年限、季度出生虚拟变量等），只要满足相关性与外生性即可。',
    points: 1,
    chapterId: 8,
  },
  {
    id: 48,
    stem: '使用两阶段最小二乘法（2SLS）或工具变量法（IV）得到的参数估计量具有的统计性质是（ ）。',
    options: {
      A: '小样本无偏、大样本一致',
      B: '小样本有偏、大样本一致',
      C: '小样本无偏、大样本不一致',
      D: '小样本有偏、大样本不一致',
    },
    correctKey: 'B',
    rationale: 'IV/2SLS 属于大样本渐近估计方法，小样本通常有偏，但样本量足够大时依概率收敛于真值（一致）。',
    points: 1,
    chapterId: 8,
  },
  {
    id: 49,
    stem: '对于含有截距项的线性回归模型，将具有 \\(m\\) 个互斥属性的定性变量引入模型，需要设置的虚拟变量个数是（ ）。',
    options: { A: '\\(m\\)', B: '\\(m - 1\\)', C: '\\(m + 1\\)', D: '\\(m - k\\)' },
    correctKey: 'B',
    rationale: '2022–2023 期末单选第 10 题：留出一个类别作为基准组（由截距承载），避免虚拟变量陷阱。',
    points: 1,
    chapterId: 8,
  },
  {
    id: 50,
    stem: '当两个时间序列本身不平稳且无协整关系时直接做 OLS 回归，最容易出现（ ）。',
    options: {
      A: '高 \\(R^2\\)、高 \\(t\\) 值、极低 \\(DW\\) 值的伪回归',
      B: '低 \\(R^2\\)、低 \\(t\\) 值、\\(DW \\approx 2\\)',
      C: '完全多重共线性',
      D: '虚拟变量陷阱',
    },
    correctKey: 'A',
    rationale: 'Granger-Newbold 经验法则：若 \\(R^2 > DW\\)，需高度警惕非平稳时间序列引发的伪回归。',
    points: 1,
    chapterId: 8,
  },
];

// ==================== 3. 计算与 EViews 读表分析题（12题，10分/题） ====================
export const calculationQuestions: CalculationQuestion[] = [
  {
    id: 1,
    chapterId: 4,
    title: '【2019–2020真题】工资二次项模型：线性判定、拟合对比、置信区间与拐点',
    question: `研究者收集了 \\(n = 9799\\) 名劳动者的工资（\\(wage\\)）与工作年限（\\(exper\\)）数据，估计两个模型：

- 模型(1)：\\(wage_i = \\beta_1 + \\beta_2 exper_i + u_{1i}\\)，结果：\\(\\hat{\\beta}_1 = 21.20411\\)，\\(\\hat{\\beta}_2 = 0.099198\\)，\\(R^2 = 0.006365\\)，\\(\\bar{R}^2 = 0.006264\\)，\\(SER = 16.02263\\)，\\(RSS = 2515131\\)。
- 模型(2)：\\(wage_i = \\alpha_1 + \\alpha_2 exper_i + \\alpha_3 exper_i^2 + u_{2i}\\)，结果：\\(\\hat{\\alpha}_1 = 16.22919\\)，\\(\\hat{\\alpha}_2 = 0.695976\\)（\\(se = 0.044243\\)），\\(\\hat{\\alpha}_3 = -0.012563\\)（\\(se = 0.000894\\)），\\(R^2 = 0.025998\\)，\\(\\bar{R}^2 = 0.025799\\)，\\(SER = 15.86436\\)，\\(RSS = 2465436\\)。

已知 \\(t_{0.975}(9796) = 1.9602\\)。请完成：
1. 判断模型(1)和模型(2)是否都是线性回归模型？说明理由。
2. 哪个模型对样本数据拟合更好？说明理由。
3. 计算模型(2)中 \\(\\alpha_2\\)（\\(exper\\) 系数）的 95% 置信区间（保留 4 位小数）。
4. 根据模型(2)，工作多少年时工资达到最高？（结果保留整数）`,
    totalPoints: 10,
    recitationQuestionId: 31,
    sampleAnswer: `**第 1 步：判断是否为线性回归模型（2分）**
都是线性回归模型。
理由：计量经济学的“线性”指的是**对参数 \\(\\beta, \\alpha\\) 线性**，不要求对变量 \\(exper\\) 线性；模型(2)中虽然出现 \\(exper^2\\)，但待估参数 \\(\\alpha_1, \\alpha_2, \\alpha_3\\) 全是一次项。

**第 2 步：比较拟合优度（2分）**
模型(2)拟合更好。
因为与模型(1)相比，模型(2)的：
- 调整可决系数更大：\\(\\bar{R}^2: 0.025799 > 0.006264\\)；
- 回归标准误更小：\\(SER: 15.86436 < 16.02263\\)；
- 残差平方和更小：\\(RSS: 2465436 < 2515131\\)。

**第 3 步：计算 \\(\\alpha_2\\) 的 95% 置信区间（4分）**
找数：\\(\\hat{\\alpha}_2 = 0.695976\\)，\\(se(\\hat{\\alpha}_2) = 0.044243\\)，\\(t_{0.025}(9796) = 1.9602\\)。
算半宽：
$$1.9602 \\times 0.044243 = 0.086725$$
算下限：
$$0.695976 - 0.086725 = 0.609251 \\approx 0.6093$$
算上限：
$$0.695976 + 0.086725 = 0.782701 \\approx 0.7827$$
结论：\\(\\alpha_2\\) 的 95% 置信区间为 \\([0.6093, \\; 0.7827]\\)。

**第 4 步：求最高工资对应工作年限拐点（2分）**
因为二次项系数 \\(\\hat{\\alpha}_3 = -0.012563 < 0\\)，抛物线开口向下，存在最大值。
令一阶导数为 0：
$$\\frac{\\partial \\widehat{wage}}{\\partial exper} = 0.695976 + 2 \\times (-0.012563) \\cdot exper = 0$$
解得：
$$exper^* = -\\frac{0.695976}{2 \\times (-0.012563)} = \\frac{0.695976}{0.025126} \\approx 27.6994 \\approx 28\\text{（年）}$$`,
    rubricPoints: [
      { point: '正确判断两模型均为参数线性回归模型', score: 2 },
      { point: '依据 \\(\\bar{R}^2\\)/SER/RSS 正确判断模型(2)拟合更好', score: 2 },
      { point: '正确算出 \\(\\alpha_2\\) 的 95% 置信区间 [0.6093, 0.7827]', score: 4 },
      { point: '正确求导求出最高工资拐点约 28 年', score: 2 },
    ],
  },
  {
    id: 2,
    chapterId: 8,
    title: '【2019–2020真题】工资完备虚拟变量与交互项模型读表分析',
    question: `基于同一批工资调查数据（\\(n=9799\\)），建立模型(3)：
$$wage_i = \\gamma_1 + \\gamma_2 educ_i + \\gamma_3 exper_i + \\gamma_4 west_i + \\gamma_5 mid_i + \\gamma_6 south_i + \\gamma_7 black_i + \\gamma_8 female_i + \\gamma_9 black_i \\cdot female_i + v_i$$
主要 EViews 输出系数如下（括号内为 p 值）：
- \\(C: -15.32428 \\;(0.0000)\\)
- \\(EDUC: 2.619504 \\;(0.0000)\\)
- \\(EXPER: 0.191707 \\;(0.0000)\\)
- \\(WEST: 0.291797 \\;(0.5062)\\)
- \\(MID: -2.174738 \\;(0.0000)\\)
- \\(SOUTH: -0.681550 \\;(0.0995)\\)
- \\(BLACK: -4.317660 \\;(0.0000)\\)
- \\(FEMALE: -4.209497 \\;(0.0000)\\)
- \\(BLACK \\times FEMALE: 3.260838 \\;(0.0012)\\)

请回答：
1. 指出该模型的参照组（基准组）群体是什么？
2. 计算“东北地区、白人、男性，教育 14 年、工作 23 年”的期望工资（保留 2 位小数）。
3. 相对东北地区，其他三个地区的工资差值分别是多少？在 5% 显著性水平下是否显著？
4. 种族和性别是否存在显著的交互影响？说明理由。`,
    totalPoints: 10,
    recitationQuestionId: 60,
    sampleAnswer: `**第 1 步：找参照组/基准组（2分）**
把公式里**没出现**的类别捡回来：
- 地区缺 \`northeast\` → 东北地区；
- 种族缺 \`white\` → 白人；
- 性别缺 \`male\` → 男性。
所以基准组群体为：**东北地区、白人、男性**。

**第 2 步：计算基准组特定个体的期望工资（3分）**
因为该个体属于基准组，所有虚拟变量全部取 0：
$$E(wage) = \\hat{\\gamma}_1 + \\hat{\\gamma}_2 \\times 14 + \\hat{\\gamma}_3 \\times 23$$
逐项代入：
$$= -15.32428 + 2.619504 \\times 14 + 0.191707 \\times 23$$
先算乘法：
$$2.619504 \\times 14 = 36.673056$$
$$0.191707 \\times 23 = 4.409261$$
再求和：
$$= -15.32428 + 36.673056 + 4.409261 = 25.758037 \\approx 25.76$$

**第 3 步：其他三地区相对东北地区的差值与显著性（3分）**
在 \\(\\alpha = 0.05\\) 下看 p 值：
- 西部（WEST）：差值 **+0.2918**，\\(p = 0.5062 > 0.05\\)，**不显著**；
- 中部（MID）：差值 **-2.1747**，\\(p = 0.0000 < 0.05\\)，**显著**（比东北显著低约 2.17）；
- 南部（SOUTH）：差值 **-0.6816**，\\(p = 0.0995 > 0.05\\)，**不显著**（仅在 10% 水平显著）。

**第 4 步：判断种族×性别交互项（2分）**
存在显著的交互影响。
因为交互项 \\(BLACK \\times FEMALE\\) 的系数为 \\(3.260838\\)，对应 \\(p = 0.0012 < 0.05\\)，统计显著。`,
    rubricPoints: [
      { point: '正确指出基准组为“东北地区、白人、男性”', score: 2 },
      { point: '正确算出期望工资 25.76', score: 3 },
      { point: '准确列出三地区差值并正确用 p 值判断 5% 显著性', score: 3 },
      { point: '正确依据交互项 p=0.0012 判断存在显著交互影响', score: 2 },
    ],
  },
  {
    id: 3,
    chapterId: 3,
    title: '【2022–2023真题第1–3题】交通事故回归表基准组、预测与空白项 a/b/c 求解',
    question: `收集 1981M01–1989M12 月度数据（\\(n = 108\\)），以致命交通事故率 \\(PRCFAT\\) 为因变量，构建模型(1)：
$$PRCFAT_t = \\beta_1 + \\beta_2 FEB_t + \\dots + \\beta_{10} OCT_t + \\beta_{11} NOV_t + \\beta_{12} DEC_t + \\beta_{13} UNEM_t + u_t$$
部分 EViews 输出如下：
- \\(C: 0.729122 \\;(se = 0.039315)\\)
- \\(OCT: 0.114739 \\;(se = 0.034038)\\)
- \\(UNEM: 0.010225 \\;(se = 0.003975, \\; t = a)\\)
- \\(R^2 = 0.541818\\)，Adjusted R-squared = \\(b\\)，F-statistic = \\(c\\)，\\(RSS = 0.488077\\)。

请完成：
1. 指出基础组是什么，并写出基础组期望致命交通事故率的理论表达式。
2. 给定失业率 \\(UNEM = 10\\)，计算 10 月份致命交通事故率的估计值（保留 2 位小数）。
3. 分别计算空白项 \\(a\\)、\\(b\\)、\\(c\\)（保留 4 位小数）。`,
    totalPoints: 10,
    recitationQuestionId: 23,
    sampleAnswer: `**第 1 步：确定基础组与理论表达式（2分）**
12 个月中唯独没放入模型的是 1 月份（\`JAN\`），故基础组为 **1 月份**。
当 \\(FEB = MAR = \\dots = DEC = 0\\) 时，基础组理论表达式为：
$$E(PRCFAT_t \\mid \\text{1月}, UNEM_t) = \\beta_1 + \\beta_{13} UNEM_t$$

**第 2 步：计算 10 月、\\(UNEM = 10\\) 的估计值（2分）**
此时 \\(OCT = 1\\)，其余月份虚拟变量均为 0：
$$\\widehat{PRCFAT} = \\hat{\\beta}_1 + \\hat{\\beta}_{10} + \\hat{\\beta}_{13} \\times 10$$
代入数值：
$$= 0.729122 + 0.114739 + 0.010225 \\times 10$$
$$= 0.843861 + 0.102250 = 0.946111 \\approx 0.95$$

**第 3 步：逐项求解空白项 a、b、c（6分）**
注意参数个数：11 个月份虚拟变量 + 1 个失业率 = **\\(k = 12\\)** 个解释变量（共 \\(k+1 = 13\\) 个待估参数），样本量 \\(n = 108\\)，残差自由度 \\(n - k - 1 = 108 - 12 - 1 = 95\\)。

- **求 \\(a\\)（UNEM 的 t 统计量）**：
$$a = \\frac{\\hat{\\beta}_{13}}{se(\\hat{\\beta}_{13})} = \\frac{0.010225}{0.003975} \\approx 2.5723$$

- **求 \\(b\\)（调整可决系数 \\(\\bar{R}^2\\)）**：
$$b = 1 - (1 - R^2) \\cdot \\frac{n - 1}{n - k - 1} = 1 - (1 - 0.541818) \\cdot \\frac{107}{95}$$
$$= 1 - 0.458182 \\times 1.126316 = 1 - 0.516057 \\approx 0.4839$$

- **求 \\(c\\)（整体显著性 F 统计量）**：
$$c = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)} = \\frac{0.541818 / 12}{0.458182 / 95}$$
$$= \\frac{0.0451515}{0.00482297} \\approx 9.3618$$`,
    rubricPoints: [
      { point: '正确指出 1 月为基准组并写出理论表达式', score: 2 },
      { point: '正确算出 10 月估计值 0.95', score: 2 },
      { point: '正确算出 a = 2.5723', score: 2 },
      { point: '正确算出 b = 0.4839', score: 2 },
      { point: '正确算出 c = 9.3618', score: 2 },
    ],
  },
  {
    id: 4,
    chapterId: 8,
    title: '【2022–2023真题第4题】虚拟变量“换基准组”系数换算',
    question: `延续上题交通事故案例，原模型(1)以 **1 月** 为基准组：
$$PRCFAT_t = \\beta_1 + \\beta_2 FEB_t + \\dots + \\beta_{10} OCT_t + \\beta_{11} NOV_t + \\beta_{12} DEC_t + \\beta_{13} UNEM_t + u_t$$
已知原模型估计值：\\(\\hat{\\beta}_1 = 0.729122\\)，\\(\\hat{\\beta}_{10} = 0.114739\\)，\\(\\hat{\\beta}_{12} = 0.019150\\)，\\(\\hat{\\beta}_{13} = 0.010225\\)。

现在研究人员改用 **12 月** 为新基准组，建立模型(2)：
$$PRCFAT_t = \\alpha_1 + \\alpha_2 JAN_t + \\dots + \\alpha_{11} OCT_t + \\alpha_{12} NOV_t + \\alpha_{13} UNEM_t + u_t$$
求参数估计值 \\(\\hat{\\alpha}_1\\)、\\(\\hat{\\alpha}_{11}\\)、\\(\\hat{\\alpha}_{13}\\)（保留 4 位小数），并用“绝对高度法”反验 10 月、\\(UNEM=10\\) 的预测值是否完全一致。`,
    totalPoints: 10,
    recitationQuestionId: 61,
    sampleAnswer: `**小白直觉（“量身高”原理）**
换基准组只是**换了一把尺子的零刻度**，每个月自己的“真实绝对高度”和失业率的影响根本没变！

**第 1 步：先把原模型里相关月份的“绝对截距高度”算出来（3分）**
- 1 月高度 = \\(\\hat{\\beta}_1 = 0.729122\\)
- 10 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{10} = 0.729122 + 0.114739 = 0.843861\\)
- 12 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272\\)

**第 2 步：算出新模型(2)的 3 个目标系数（5分）**
- 新截距 \\(\\hat{\\alpha}_1\\) 就是**新基准组（12 月）自己的高度**：
$$\\hat{\\alpha}_1 = \\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272 \\approx 0.7483$$

- 新 10 月系数 \\(\\hat{\\alpha}_{11}\\) 就是**10 月高度减 12 月高度**：
$$\\hat{\\alpha}_{11} = \\hat{\\beta}_{10} - \\hat{\\beta}_{12} = 0.114739 - 0.019150 = 0.095589 \\approx 0.0956$$

- 新失业率斜率 \\(\\hat{\\alpha}_{13}\\) **完全不变**：
$$\\hat{\\alpha}_{13} = \\hat{\\beta}_{13} = 0.010225 \\approx 0.0102$$

**第 3 步：代入反验（2分）**
用模型(2)算 10 月、\\(UNEM = 10\\) 的预测值：
$$\\widehat{PRCFAT} = 0.748272 + 0.095589 + 0.010225 \\times 10 = 0.946111 \\approx 0.95$$
与模型(1)算出的 \\(0.946111\\) **小数点后 6 位一模一样**，换算 100% 正确！`,
    rubricPoints: [
      { point: '正确求得新截距 \\(\\hat{\\alpha}_1 = 0.7483\\)', score: 3 },
      { point: '正确求得新 10 月虚拟变量系数 \\(\\hat{\\alpha}_{11} = 0.0956\\)', score: 3 },
      { point: '明确指出斜率 \\(\\hat{\\alpha}_{13} = 0.0102\\) 不变', score: 2 },
      { point: '成功反验预测值仍为 0.9461（0.95）', score: 2 },
    ],
  },
  {
    id: 5,
    chapterId: 6,
    title: '【2022–2023真题第5–7题】DW 检验、自相关系数与 Newey-West HAC 矫正',
    question: `延续交通事故回归模型(1)（\\(n = 108\\)）：
- OLS 回归报出 \\(DW = 0.844303\\)，\\(R^2 = 0.541818\\)，\\(\\bar{R}^2 = 0.483943\\)。
- 已知 \\(\\alpha = 0.05\\) 时临界值 \\(d_L = 1.42\\)，\\(d_U = 1.94\\)。
- 随后对残差做无截距辅助回归 \\(e_t = 0.569560 e_{t-1} + v_t\\)（\\(t = 7.209270, \\; p = 0.0000\\)）。
- 最后研究者使用 **HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = 5.0000)** 重估，发现所有变量 Coefficient 与 \\(R^2\\) 均未变化，但 Std. Error、t-Statistic、Prob. 明显变化（例如 \`OCT\` 的 \\(se\\) 从 0.034038 变为 0.030239，\`UNEM\` 的 \\(t\\) 从 2.5723 变为 2.4929）。

请完成：
1. 完成 DW 检验并给出检验结论。
2. 利用 DW 值估算一阶自相关系数 \\(\\hat{\\rho}\\)（保留 4 位小数），并与辅助回归系数对比。
3. 指出图 3 所采用的矫正方法名称，并说明矫正前后系数、标准误与检验指标的主要变化。`,
    totalPoints: 10,
    recitationQuestionId: 45,
    sampleAnswer: `**第 1 步：完成 DW 检验（4分）**
- 提出假设：\\(H_0: \\rho = 0\\)（不存在一阶自相关）；\\(H_1: \\rho \\neq 0\\)（存在一阶自相关）。
- 找临界值：\\(d_L = 1.42\\)，\\(d_U = 1.94\\)。
- 比较判断：
$$0 < DW = 0.844303 < d_L = 1.42$$
- 结论：在 95% 置信水平下拒绝 \\(H_0\\)，模型随机干扰项存在显著的**一阶正自相关**。

**第 2 步：估算 \\(\\hat{\\rho}\\) 并对比辅助回归（3分）**
利用近似公式：
$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.844303}{2} = 1 - 0.422152 = 0.577848 \\approx 0.5778$$
对比辅助回归结果 \\(e_t = 0.569560 e_{t-1}\\)（\\(p = 0.0000\\)）：两者数值非常接近（均在 0.57~0.58 附近），互相印证存在明显一阶正自相关。

**第 3 步：识别矫正方法及前后变化（3分）**
- 方法名称：**Newey-West HAC 稳健标准误法**（异方差与自相关一致协方差矩阵法）。
- 矫正前后主要变化：
  1. **不变项**：所有回归系数点估计值（Coefficient）、\\(R^2\\)、\\(\\bar{R}^2\\)、RSS、SER、AIC/SC 与 DW 值均完全不变（因为并未改变 OLS 点估计公式）。
  2. **变化项**：参数标准误（Std. Error）、\\(t\\) 统计量及对应 \\(p\\) 值被修正，并额外报告了 **Wald F-statistic = 8.876869**（\\(p = 0.0000\\)），从而恢复了大样本下假设检验的可靠性。`,
    rubricPoints: [
      { point: '规范写出假设并准确判定存在一阶正自相关', score: 4 },
      { point: '正确算出 \\(\\hat{\\rho} = 0.5778\\) 并与辅助回归 0.5696 对比', score: 3 },
      { point: '准确识别 Newey-West HAC 法并列出不变/变化指标', score: 3 },
    ],
  },
  {
    id: 6,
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
    sampleAnswer: `**第 1 步：算均值 \\(\\bar{X}\\) 与 \\(\\bar{Y}\\)（2分）**
$$\\bar{X} = \\frac{293}{10} = 29.3$$
$$\\bar{Y} = \\frac{81}{10} = 8.1$$

**第 2 步：算斜率估计值 \\(\\hat{\\beta}_1\\)（3分）**
$$\\hat{\\beta}_1 = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\frac{200.7}{992.1} \\approx 0.2023$$

**第 3 步：算截距估计值 \\(\\hat{\\beta}_0\\)（2分）**
$$\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X} = 8.1 - 0.2023 \\times 29.3$$
$$= 8.1 - 5.92739 = 2.17261 \\approx 2.1727$$
（注：用未四舍五入的 \\(\\hat{\\beta}_1 = 0.202298\\) 得 \\(2.1727\\)）
写出样本回归方程：
$$\\hat{Y}_i = 2.1727 + 0.2023 X_i$$

**第 4 步：算可决系数 \\(R^2\\)（3分）**
先算回归平方和 ESS：
$$ESS = \\hat{\\beta}_1^2 \\sum (X_i - \\bar{X})^2 = \\frac{200.7^2}{992.1} = \\frac{40280.49}{992.1} \\approx 40.6012$$
再算 \\(R^2\\)：
$$R^2 = \\frac{ESS}{TSS} = \\frac{40.6012}{44.9} \\approx 0.9043$$
含义：收入变动能解释人均年储蓄额总波动的 **90.43%**。`,
    rubricPoints: [
      { point: '正确算出均值 29.3 和 8.1', score: 2 },
      { point: '正确算出斜率 0.2023', score: 3 },
      { point: '正确算出截距 2.1727 并写出回归方程', score: 2 },
      { point: '正确算出可决系数 0.9043', score: 3 },
    ],
  },
  {
    id: 7,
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
- \\(H_0\\)：随机干扰项同方差（\\(\\sigma_1^2 = \\sigma_2^2\\)）；
- \\(H_1\\)：随机干扰项存在异方差（\\(\\sigma_1^2 > \\sigma_2^2\\)）。
- 一元回归含 2 个参数（\\(k+1=2\\)），每组样本量 \\(n_1 = n_2 = 13\\)，故分子、分母自由度均为：
$$df_1 = df_2 = 13 - 2 = 11$$

**第 2 步：计算 G-Q 检验 F 统计量并判断（4分）**
$$F = \\frac{RSS_1 / df_1}{RSS_2 / df_2} = \\frac{1536.8 / 11}{377.17 / 11} = \\frac{139.7091}{34.2882} \\approx 4.0746$$
查临界值 \\(F_{0.05}(11, 11) = 2.82\\)。
因为 \\(4.0746 > 2.82\\)，拒绝原假设 \\(H_0\\)，认定模型存在显著的**异方差性**。

**第 3 步：说明异方差后果（3分）**
1. OLS 估计量仍为线性、无偏、一致估计量，但**不再有效**（不是最小方差）。
2. 常规公式估计的参数方差**有偏**，导致 \\(t\\) 检验、\\(F\\) 检验和置信区间**失效**。
3. 区间预测精度下降。`,
    rubricPoints: [
      { point: '正确写出原/备择假设及自由度 (11, 11)', score: 3 },
      { point: '正确算出 F = 4.0746 > 2.82 并判定存在异方差', score: 4 },
      { point: '准确答出无偏非有效、检验失效、预测精度下降', score: 3 },
    ],
  },
  {
    id: 8,
    chapterId: 2,
    title: '【试题一/八经典】系数、标准误与 t 值三角反推及置信区间',
    question: `（1）基于 1990–2003 年共 14 年数据估计 GDP 对 M1 的双对数模型：
$$\\widehat{\\ln(GDP)} = 1.37 + 0.76 \\ln(M1)$$
已知截距标准误 \\(se(\\hat{\\beta}_0) = 0.15\\)，斜率 \\(t\\) 值 \\(= 23\\)。请补全 \\(se(\\hat{\\beta}_1)\\) 和 \\(t(\\hat{\\beta}_0)\\)。

（2）基于 12 年数据估计消费函数 \\(\\hat{Y} = -231.80 + 0.7194 X\\)，\\(se = (0.9453, \\; 0.0217)\\)。已知 \\(t_{0.025}(10) = 2.228\\)，\\(t_{0.025}(12) = 2.179\\)。请检验斜率显著性并求其 95% 置信区间（保留 4 位小数）。`,
    totalPoints: 10,
    recitationQuestionId: 17,
    sampleAnswer: `**记住核心三角公式**：\\(t = \\frac{\\hat{\\beta}}{se(\\hat{\\beta})} \\iff se = \\frac{\\hat{\\beta}}{t}\\)

**第（1）题：补全空白项（4分）**
- 求斜率标准误：
$$se(\\hat{\\beta}_1) = \\frac{0.76}{23} \\approx 0.0330$$
- 求截距 t 值：
$$t(\\hat{\\beta}_0) = \\frac{1.37}{0.15} \\approx 9.1333$$

**第（2）题：斜率显著性检验（3分）**
- 样本量 \\(n = 12\\)，一元回归自由度 \\(n - 2 = 10\\)，双侧 \\(\\alpha = 0.05\\) 临界值 \\(t_{0.025}(10) = 2.228\\)。
- 计算斜率 t 值：
$$t_1 = \\frac{0.7194}{0.0217} \\approx 33.152$$
- 因为 \\(|t_1| = 33.152 > 2.228\\)，拒绝 \\(H_0: \\beta_1 = 0\\)，斜率高度显著。

**第（2）题：斜率 95% 置信区间（3分）**
算半宽：
$$2.228 \\times 0.0217 = 0.048348$$
算下限：
$$0.7194 - 0.048348 = 0.671052 \\approx 0.6711$$
算上限：
$$0.7194 + 0.048348 = 0.767748 \\approx 0.7677$$
斜率 95% 置信区间为 \\([0.6711, \\; 0.7677]\\)。`,
    rubricPoints: [
      { point: '正确反推 se = 0.0330 和 t = 9.1333', score: 4 },
      { point: '选对自由度 10 并算出 t1 = 33.152 显著', score: 3 },
      { point: '正确求出斜率 95% 置信区间 [0.6711, 0.7677]', score: 3 },
    ],
  },
  {
    id: 9,
    chapterId: 3,
    title: '【试题一/八经典】方差分析表（ANOVA）补全与生产函数 F 检验',
    question: `（1）某三变量回归模型（含截距 + 2 个解释变量）方差分析表给出：\\(ESS = 65965\\)，\\(TSS = 66042\\)，TSS 自由度为 14。求样本容量 \\(n\\)、\\(RSS\\)、ESS 与 RSS 自由度、\\(R^2\\) 与 \\(\\bar{R}^2\\)（保留 4 位小数）。

（2）用 30 年数据估计生产函数 \\(\\widehat{\\ln Y} = 1.655 + 0.358 \\ln L + 0.745 \\ln K\\)，\\(R^2 = 0.955\\)。已知 \\(F_{0.05}(2, 27) = 3.42\\)。检验方程整体显著性并说明规模报酬情况。`,
    totalPoints: 10,
    recitationQuestionId: 24,
    sampleAnswer: `**第（1）题：补全 ANOVA 表（6分）**
- 样本容量：TSS 自由度为 \\(n - 1 = 14 \\implies n = 15\\)。
- 残差平方和：
$$RSS = TSS - ESS = 66042 - 65965 = 77$$
- 自由度：三变量（含截距，\\(k = 2\\)）下，ESS 自由度 \\(= k = 2\\)；RSS 自由度 \\(= n - k - 1 = 15 - 2 - 1 = 12\\)。
- 可决系数：
$$R^2 = \\frac{65965}{66042} \\approx 0.9988$$
- 调整可决系数：
$$\\bar{R}^2 = 1 - (1 - 0.998834) \\times \\frac{14}{12} \\approx 0.9986$$

**第（2）题：生产函数整体 F 检验（4分）**
- 原假设 \\(H_0: \\beta_L = \\beta_K = 0\\)；自由度 \\((k, n-k-1) = (2, 27)\\)。
- 计算 F 统计量：
$$F = \\frac{R^2 / 2}{(1 - R^2) / 27} = \\frac{0.955 / 2}{0.045 / 27} = \\frac{0.4775}{0.001667} = 286.5$$
- 因为 \\(286.5 > F_{0.05}(2, 27) = 3.42\\)，方程整体高度显著。
- 弹性之和 \\(0.358 + 0.745 = 1.103 > 1\\)，点估计初步显示可能存在**规模报酬递增**（若要严格检验需做受约束 F 检验 \\(H_0: \\beta_L + \\beta_K = 1\\)）。`,
    rubricPoints: [
      { point: '正确求出 n=15、RSS=77 与自由度 2/12', score: 3 },
      { point: '正确求出 R²=0.9988 与 adj-R²=0.9986', score: 3 },
      { point: '正确算出 F=286.5 并判定整体显著、解释弹性之和', score: 4 },
    ],
  },
  {
    id: 10,
    chapterId: 3,
    title: '受约束回归 F 检验：检验多余变量是否可以联合剔除',
    question: `用 \\(n = 30\\) 组样本估计一个含截距、共有 \\(k_U = 4\\) 个解释变量的无约束模型：
$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\beta_4 X_4 + u$$
测得无约束残差平方和 \\(RSS_U = 100\\)。现在想检验两个变量能否同时剔除（即 \\(H_0: \\beta_3 = \\beta_4 = 0\\)），重估受约束模型测得 \\(RSS_R = 120\\)。
已知 \\(F_{0.05}(2, 25) = 3.39\\)。请执行受约束 F 检验并给出是否剔除 \\(X_3, X_4\\) 的结论。`,
    totalPoints: 10,
    recitationQuestionId: 25,
    sampleAnswer: `**第 1 步：写出原假设与备择假设（2分）**
- \\(H_0: \\beta_3 = \\beta_4 = 0\\)（\\(X_3, X_4\\) 可联合剔除，约束成立）
- \\(H_1: \\beta_3, \\beta_4\\) 不全为零（至少有一个需保留）

**第 2 步：找准约束个数与自由度（3分）**
- 约束条件个数（剔除变量数）：\\(q = 2\\)
- 无约束模型待估参数总数：\\(k_U + 1 = 4 + 1 = 5\\)
- 分母自由度：\\(n - k_U - 1 = 30 - 4 - 1 = 25\\)

**第 3 步：代入受约束 F 公式计算（3分）**
$$F = \\frac{(RSS_R - RSS_U) / q}{RSS_U / (n - k_U - 1)}$$
$$= \\frac{(120 - 100) / 2}{100 / 25} = \\frac{10}{4} = 2.5000$$

**第 4 步：查表对比下结论（2分）**
在 \\(\\alpha = 0.05\\) 下，\\(F = 2.5000 < F_{0.05}(2, 25) = 3.39\\)。
因此**不能拒绝原假设 \\(H_0\\)**，即没有充分证据表明 \\(X_3, X_4\\) 联合显著，可以考虑将它们从模型中剔除。`,
    rubricPoints: [
      { point: '正确写出原/备择假设', score: 2 },
      { point: '准确算出 q=2 与分母自由度 25', score: 3 },
      { point: '正确计算 F = 2.5000', score: 3 },
      { point: '正确与 3.39 比较并得出不拒绝原假设的结论', score: 2 },
    ],
  },
  {
    id: 11,
    chapterId: 7,
    title: 'VIF 多重共线性计算与 WLS 异方差模型变换（试题二第3题整合）',
    question: `（1）某三元回归模型中，将 \\(X_1\\) 对 \\(X_2, X_3\\) 辅助回归得 \\(R_1^2 = 0.92\\)；将 \\(X_2\\) 对 \\(X_1, X_3\\) 辅助回归得 \\(R_2^2 = 0.95\\)；将 \\(X_3\\) 对 \\(X_1, X_2\\) 辅助回归得 \\(R_3^2 = 0.40\\)。计算三个变量的 \\(VIF\\) 并判断哪些变量存在严重多重共线性。

（2）若模型 \\(Y_t = \\beta_1 + \\beta_2 X_t + u_t\\) 存在异方差 \\(\\operatorname{Var}(u_t) = \\sigma^2 X_t^3\\)（\\(X_t > 0\\)），写出 WLS 变换后的模型并证明新误差项同方差。`,
    totalPoints: 10,
    recitationQuestionId: 49,
    sampleAnswer: `**第（1）题：计算 VIF 并诊断多重共线性（5分）**
套用公式 \\(VIF_j = \\frac{1}{1 - R_j^2}\\)（经验阈值：\\(VIF > 10\\) 为严重）：
- \\(VIF_1 = \\frac{1}{1 - 0.92} = \\frac{1}{0.08} = 12.50 > 10\\)（严重多重共线性）
- \\(VIF_2 = \\frac{1}{1 - 0.95} = \\frac{1}{0.05} = 20.00 > 10\\)（严重多重共线性）
- \\(VIF_3 = \\frac{1}{1 - 0.40} = \\frac{1}{0.60} \\approx 1.67 < 10\\)（无严重共线性）
结论：\\(X_1\\) 与 \\(X_2\\) 之间存在严重的多重共线性。

**第（2）题：WLS 变换及同方差证明（5分）**
因为方差与 \\(X_t^3\\) 成正比，所以标准差与 \\(\\sqrt{X_t^3} = X_t^{3/2}\\) 成正比。
在原模型两边同时除以 \\(X_t^{3/2}\\)：
$$\\frac{Y_t}{X_t^{3/2}} = \\beta_1 \\frac{1}{X_t^{3/2}} + \\beta_2 \\frac{X_t}{X_t^{3/2}} + \\frac{u_t}{X_t^{3/2}}$$
令新误差项 \\(v_t = \\frac{u_t}{X_t^{3/2}}\\)，求其方差：
$$\\operatorname{Var}(v_t) = \\operatorname{Var}\\left(\\frac{u_t}{X_t^{3/2}}\\right) = \\frac{1}{X_t^3} \\operatorname{Var}(u_t) = \\frac{1}{X_t^3} \\cdot \\sigma^2 X_t^3 = \\sigma^2$$
新误差项方差为常数 \\(\\sigma^2\\)，成功恢复同方差！随后对变换后模型直接执行无截距 OLS 估计即可。`,
    rubricPoints: [
      { point: '正确算出 VIF1=12.50, VIF2=20.00, VIF3=1.67', score: 3 },
      { point: '依据 VIF>10 准确指出 X1 与 X2 严重共线性', score: 2 },
      { point: '正确写出同除以 X^(3/2) 的 WLS 变换模型', score: 3 },
      { point: '完整证明 Var(v_t) = σ² 恢复同方差', score: 2 },
    ],
  },
  {
    id: 12,
    chapterId: 8,
    title: 'Koyck 几何分布滞后模型：短期乘数、长期乘数与平均滞后期',
    question: `某消费对收入的无限分布滞后模型满足 Koyck 几何递减假设（\\(\\beta_j = \\beta_0 \\lambda^j, \\; 0 < \\lambda < 1\\)），经 Koyck 变换后估计得自回归模型：
$$\\hat{Y}_t = 12.5 + 0.40 X_t + 0.60 Y_{t-1}$$
请计算：
1. 短期（当期）乘数 \\(\\beta_0\\)；
2. 滞后 1 期与滞后 2 期的动态乘数 \\(\\beta_1, \\beta_2\\)；
3. 长期总乘数 \\(\\beta\\)；
4. 平均滞后期 \\(\\bar{j}\\)（并解释其经济含义）。`,
    totalPoints: 10,
    recitationQuestionId: 57,
    sampleAnswer: `**先对照 Koyck 变换标准形式**：
$$Y_t = \\alpha(1 - \\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + (u_t - \\lambda u_{t-1})$$
由估计方程直接读出：\\(\\hat{\\beta}_0 = 0.40\\)，\\(\\hat{\\lambda} = 0.60\\)。

**第 1 步：短期乘数（2分）**
$$\\beta_0 = 0.40$$
含义：收入 \\(X\\) 当期增加 1 单位，当期消费 \\(Y\\) 平均增加 **0.40** 单位。

**第 2 步：滞后 1 期与 2 期乘数（3分）**
- 滞后 1 期：\\(\\beta_1 = \\beta_0 \\lambda = 0.40 \\times 0.60 = 0.24\\)
- 滞后 2 期：\\(\\beta_2 = \\beta_0 \\lambda^2 = 0.40 \\times 0.60^2 = 0.144\\)

**第 3 步：长期总乘数（3分）**
无穷等比数列求和：
$$\\beta = \\sum_{j=0}^{\\infty} \\beta_0 \\lambda^j = \\frac{\\beta_0}{1 - \\lambda} = \\frac{0.40}{1 - 0.60} = \\frac{0.40}{0.40} = 1.00$$
含义：收入永久性增加 1 单位，全部影响释放完毕后消费累计增加 **1.00** 单位。

**第 4 步：平均滞后期（2分）**
$$\\bar{j} = \\frac{\\lambda}{1 - \\lambda} = \\frac{0.60}{1 - 0.60} = 1.5\\text{（期）}$$
含义：收入变动对消费的总影响平均需要 **1.5 期** 才能显现（中位滞后期约在此附近）。`,
    rubricPoints: [
      { point: '正确识别 β₀=0.40 与 λ=0.60', score: 2 },
      { point: '正确算出 β₁=0.24 与 β₂=0.144', score: 3 },
      { point: '正确算出长期总乘数 1.00', score: 3 },
      { point: '正确算出平均滞后期 1.5 期并解释含义', score: 2 },
    ],
  },
];

// ==================== 4. 简答题（20题，6-7分/题） ====================
const rawShortAnswers: Array<{ id: number; chapterId: number; title: string; question: string; totalPoints: number; sampleAnswer: string }> = [
  {
    id: 1,
    chapterId: 2,
    title: '【2022–2023真题】正确设定的回归模型',
    question: '正确设置的回归模型，应该包含的内容有哪些？',
    totalPoints: 6,
    sampleAnswer: `1. **选择了正确的变量**（2分）：纳入所有对被解释变量有重要影响的相关解释变量，不遗漏关键变量、不随意塞入无关变量。\n2. **选择了正确的函数形式**（2分）：如线性、双对数、半对数或多项式等，符合经济理论与数据特征。\n3. **符合随机干扰项与参数约束假设**（2分）：误差项满足零均值等基本假定，且模型能用随机数学方程准确刻画经济关系。`,
  },
  {
    id: 2,
    chapterId: 2,
    title: '【2022–2023真题】随机误差项存在的原因',
    question: '在计量经济模型中，为什么会存在随机误差项（随机干扰项）？',
    totalPoints: 6,
    sampleAnswer: `1. **被遗漏的影响因素**（1.5分）：理论或认知所限未纳入模型的重要或未知变量。\n2. **众多细小随机因素与内在随机性**（1.5分）：大量微小但不可枚举的偶然因素及人类经济行为的内在随机波动。\n3. **数据残缺与测量误差**（1.5分）：统计调查、口径差异或代理变量引入的观测误差。\n4. **模型函数形式设定偏误**（1.5分）：用线性方程近似现实非线性关系产生的逼近误差。`,
  },
  {
    id: 3,
    chapterId: 3,
    title: '【2022–2023真题】多元经典线性回归基本假设',
    question: '针对多元线性回归分析，经典线性回归模型（CLRM）假设包括哪些？',
    totalPoints: 7,
    sampleAnswer: `1. **模型设定正确且参数线性**：变量选取与函数形式正确。\n2. **解释变量具变异性且无完全多重共线性**：设计矩阵 \\(X\\) 列满秩（\\(\\operatorname{rank}(X) = k+1\\)）。\n3. **条件零均值（严格外生性）**：\\(E(u_i \\mid X) = 0\\)，解释变量与干扰项不相关。\n4. **同方差性**：\\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2\\)（常数）。\n5. **无序列相关性**：\\(\\operatorname{Cov}(u_i, u_j \\mid X) = 0 \\;(i \\neq j)\\)。\n6. **正态性假设**：\\(u_i \\mid X \\sim N(0, \\sigma^2)\\)（用于精确的小样本 \\(t/F\\) 检验）。`,
  },
  {
    id: 4,
    chapterId: 2,
    title: '【2022–2023真题】OLS 估计量统计性质与符号表达',
    question: '在满足古典假定条件下，一元线性回归模型的 OLS 估计量有哪些统计性质？并用符号（\\(\\beta_0, \\beta_1\\)）简要说明。',
    totalPoints: 6,
    sampleAnswer: `1. **线性性**（2分）：\\(\\hat{\\beta}_0, \\hat{\\beta}_1\\) 都是观测值 \\(Y_i\\)（及干扰项 \\(u_i\\)）的线性组合，如 \\(\\hat{\\beta}_1 = \\sum w_i Y_i\\)。\n2. **无偏性**（2分）：重复抽样下期望等于总体真值：\\(E(\\hat{\\beta}_0) = \\beta_0\\)，\\(E(\\hat{\\beta}_1) = \\beta_1\\)。\n3. **有效性（最小方差性）**（2分）：在所有线性无偏估计量 \\(\\tilde{\\beta}_0, \\tilde{\\beta}_1\\) 中方差最小：\\(\\operatorname{Var}(\\hat{\\beta}_1) \\le \\operatorname{Var}(\\tilde{\\beta}_1)\\)，\\(\\operatorname{Var}(\\hat{\\beta}_0) \\le \\operatorname{Var}(\\tilde{\\beta}_0)\\)。三者合称 **BLUE**。`,
  },
  {
    id: 5,
    chapterId: 1,
    title: '计量经济学与相关学科的关系',
    question: '简述计量经济学与经济学、统计学、数学三者之间的关系。',
    totalPoints: 6,
    sampleAnswer: `1. **与经济学**：经济学提供定性理论与因果假设，计量经济学负责定量验证与发展理论。\n2. **与统计学**：统计学提供数据收集与整理方法，计量经济学运用这些数据估计和检验经济关系。\n3. **与数学**：数学提供模型表达、推导与求解工具，但计量经济学专用于经济领域且强调随机误差项。`,
  },
  {
    id: 6,
    chapterId: 1,
    title: '计量经济模型四大应用领域',
    question: '简述计量经济模型的主要应用领域及各自原理。',
    totalPoints: 6,
    sampleAnswer: `1. **结构分析**：通过弹性、乘数和比较静力分析研究变量间的定量影响。\n2. **经济预测**：模拟历史数据规律，对未来经济指标做点预测与区间预测。\n3. **政策评价**：通过工具-目标法或政策模拟比较不同政策方案的效果。\n4. **检验与发展经济理论**：用真实数据验证理论假说是否与客观事实相符。`,
  },
  {
    id: 7,
    chapterId: 1,
    title: '建立与应用计量经济模型的步骤与四大检验',
    question: '简述建立计量经济模型的基本步骤以及对模型的四类检验。',
    totalPoints: 6,
    sampleAnswer: `**步骤**：理论陈述/设定模型 → 收集高质量样本数据 → 参数估计 → 模型检验 → 模型应用。\n**四大检验**：\n1. **经济意义检验**：核对参数符号、大小与经济关系是否合理；\n2. **统计检验**：拟合优度 \\(R^2\\)、变量 \\(t\\) 检验、方程 \\(F\\) 检验；\n3. **计量经济学检验**：异方差、序列相关、多重共线性、内生性与设定偏误检验；\n4. **模型预测检验**：稳定性与样本外预测性能检验。`,
  },
  {
    id: 8,
    chapterId: 2,
    title: '总体回归模型与样本回归模型的区别与联系',
    question: '简述总体回归模型（PRM）与样本回归模型（SRF）的区别与联系。',
    totalPoints: 6,
    sampleAnswer: `**区别**：\n1. 描述对象不同：PRM 刻画总体全部观测值规律，SRF 刻画抽样样本规律；\n2. 已知性与随机性不同：PRM 参数 \\(\\beta\\) 是固定未知常数，SRF 参数 \\(\\hat{\\beta}\\) 是随样本变化的随机变量；\n3. 误差项不同：PRM 含不可观测的随机干扰项 \\(u_i\\)，SRF 含可观测的样本残差 \\(e_i\\)。\n**联系**：SRF 是 PRM 的估计式，建立 SRF 的目的正是为了推断和逼近未知的 PRM。`,
  },
  {
    id: 9,
    chapterId: 2,
    title: '回归分析与相关分析的区别与联系',
    question: '简述回归分析与相关分析的联系与区别。',
    totalPoints: 6,
    sampleAnswer: `**联系**：二者均研究变量间的非确定性统计依赖关系，相关分析是回归分析的基础，相关系数 \\(r\\) 与回归斜率符号一致（\\(r^2 = R^2\\)）。\n**区别**：\n1. 回归分析区分因果（有解释与被解释变量之分），相关分析地位对称；\n2. 回归方程 \\(Y\\) 对 \\(X\\) 与 \\(X\\) 对 \\(Y\\) 不同，而 \\(r_{XY} = r_{YX}\\)；\n3. 经典回归假定 \\(Y\\) 随机而 \\(X\\) 非随机，相关分析要求两变量均为随机变量。`,
  },
  {
    id: 10,
    chapterId: 3,
    title: '多元回归为何做完 F 检验还要做 t 检验',
    question: '对于多元线性回归模型，为什么在通过了整体显著性 F 检验之后，还要对每个回归系数分别进行 t 检验？',
    totalPoints: 6,
    sampleAnswer: `1. **检验假设不同**：F 检验检验所有解释变量对 \\(Y\\) 的**联合影响**（\\(H_0: \\beta_1 = \\dots = \\beta_k = 0\\)），拒绝 \\(H_0\\) 只说明“**至少有一个**”参数不为 0。\n2. **不能推出单个显著**：即使整体显著，仍可能有部分变量对 \\(Y\\) 无显著影响（如出现多重共线性或混入无关变量），因此必须逐个做 \\(t\\) 检验甄别。\n3. 注：只有在一元线性回归中，\\(F = t^2\\)，二者完全等价。`,
  },
  {
    id: 11,
    chapterId: 3,
    title: '调整可决系数的公式与作用',
    question: '写出调整的可决系数 \\(\\bar{R}^2\\) 的公式，并说明其主要作用与与普通 \\(R^2\\) 的区别。',
    totalPoints: 6,
    sampleAnswer: `**公式**：\\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)} = 1 - (1 - R^2)\\frac{n-1}{n-k-1}\\)。\n**作用**：\n1. **消除解释变量数量干扰**：每增一个变量，只有其 \\(|t| > 1\\) 时 \\(\\bar{R}^2\\) 才会上升，避免盲目堆变量；\n2. **跨模型可比**：可用于比较样本量或解释变量个数不同的多元回归模型拟合优度；\n3. **取值特点**：普通 \\(R^2 \\in [0, 1]\\)，而 \\(\\bar{R}^2\\) 小于 \\(R^2\\) 且在极差拟合下可能为负。`,
  },
  {
    id: 12,
    chapterId: 3,
    title: '受约束回归残差平方和性质',
    question: '为什么对回归模型施加约束条件后，残差平方和总是不会比无约束回归小？什么情况下两者相等？',
    totalPoints: 6,
    sampleAnswer: `1. **优化空间变小**（4分）：无约束 OLS 是在整个参数空间中寻找使 RSS 最小的点；施加约束条件相当于缩小了可行域，受限最小值 \\(RSS_R\\) 必然大于或等于全局最小值 \\(RSS_U\\)（即 \\(RSS_R \\ge RSS_U\\)）。\n2. **相等条件**（2分）：当无约束 OLS 估计值恰好满足所施加的约束条件时（例如在真实约束下抽样巧合），\\(RSS_R = RSS_U\\)。`,
  },
  {
    id: 13,
    chapterId: 5,
    title: '异方差性的产生原因与后果',
    question: '简述异方差性的主要产生原因及对 OLS 估计量的后果。',
    totalPoints: 6,
    sampleAnswer: `**产生原因**：① 遗漏重要解释变量或函数形式设定偏误；② 横截面个体规模差异悬殊（如收入与消费波动）；③ 测量误差随观测值变化；④ 数据汇总平均方式差异。\n**OLS 后果**：① 估计量仍保持**线性、无偏、一致**；② **丧失有效性**（不再是 BLUE）；③ 常规方差估计有偏，导致 \\(t/F\\) 检验与置信区间**失效**；④ 区间预测精度降低。`,
  },
  {
    id: 14,
    chapterId: 5,
    title: '加权最小二乘法（WLS）基本思想',
    question: '什么是加权最小二乘法（WLS）？它的基本思想是什么？',
    totalPoints: 6,
    sampleAnswer: `1. **定义**：WLS 是广义最小二乘法（GLS）的特例，用于在已知异方差结构时对原模型加权变换后再做 OLS 估计。\n2. **核心直觉**：异方差下各点误差波动不同——\\(\\sigma_i^2\\) 小的点信息更可靠、\\(\\sigma_i^2\\) 大的点噪声更大。\n3. **操作准则**：给小波动点赋予**较大权重**，给大波动点赋予**较小权重**（权重 \\(w_i = 1/\\sigma_i\\)），最小化加权残差平方和 \\(\\sum w_i^2 e_i^2\\)，从而恢复同方差并重获 BLUE。`,
  },
  {
    id: 15,
    chapterId: 5,
    title: '异方差常见检验方法',
    question: '简述检验异方差性的主要方法（至少写出 4 种）及 G-Q 检验的基本思想。',
    totalPoints: 6,
    sampleAnswer: `**主要方法**：① 图示检验法（残差平方散点图）；② **戈德菲尔德—匡特检验（G-Q）**；③ **怀特检验（White）**；④ **帕克检验（Park）与戈里瑟检验（Glejser）**；⑤ **BP 检验**。\n**G-Q 检验思想**：按引起异方差的解释变量排序，分成前后容量相等的两个子样本分别回归，比较两组残差平方和之比 \\(F = \\frac{RSS_2/df}{RSS_1/df}\\) 是否显著大于 1。`,
  },
  {
    id: 16,
    chapterId: 6,
    title: '序列相关性的产生原因与后果',
    question: '简述序列相关性（自相关）产生的原因及对 OLS 估计量的后果。',
    totalPoints: 6,
    sampleAnswer: `**产生原因**：① 经济变量固有的**惯性**；② 经济行为的**滞后效应**；③ 模型**设定偏误**（遗漏随时间相关的变量，造成虚假序列相关）；④ 数据平滑、插值等加工处理。\n**OLS 后果**：① 仍**线性、无偏、一致**（前提无滞后因变量）；② **丧失有效性**（非 BLUE）；③ 常见正自相关下**低估**干扰项方差和标准误，虚高 \\(t\\) 值导致假显著；④ 预测区间不可靠。`,
  },
  {
    id: 17,
    chapterId: 6,
    title: 'DW 检验的前提条件与两大局限性',
    question: '简述 DW 检验的适用前提条件与主要局限性。',
    totalPoints: 7,
    sampleAnswer: `**前提条件**：① 模型**包含截距项**；② 解释变量 \\(X\\) 非随机；③ 干扰项服从**一阶自回归** \\(u_t = \\rho u_{t-1} + v_t\\)；④ 解释变量中**不含滞后被解释变量**；⑤ 数据无缺失。\n**局限性**：① 存在两个**无法判定的盲区** \\([d_L, d_U]\\) 和 \\([4-d_U, 4-d_L]\\)；② **只能检验一阶自相关**，无法直接检验高阶自相关（需改用 BG/LM 检验）。`,
  },
  {
    id: 18,
    chapterId: 7,
    title: '多重共线性的后果与补救措施',
    question: '简述不完全多重共线性对 OLS 估计量的影响及常见补救措施。',
    totalPoints: 6,
    sampleAnswer: `**后果**：① 理论上仍为 **BLUE**（无偏、最小方差）；② 但样本方差和标准误被极大**放大**（\\(VIF > 10\\)），置信区间变宽，\\(t\\) 值变小，常出现**高 \\(R^2\\)、显著 \\(F\\)，但单个 \\(t\\) 检验不显著**；③ 系数估计值对微小数据变动极敏感，符号可能违背经济常理。\n**补救措施**：① **无需强行处理**（若用于预测且 \\(t\\) 值仍显著）；② 剔除不重要共线变量；③ 增加样本容量；④ 利用先验信息约束或做差分/比值变换；⑤ 岭回归或主成分回归。`,
  },
  {
    id: 19,
    chapterId: 8,
    title: '内生性产生原因、后果及工具变量双条件',
    question: '简述解释变量产生内生性的三大原因、对 OLS 的后果，以及合格工具变量必须满足的条件。',
    totalPoints: 7,
    sampleAnswer: `**三大原因**：① **遗漏重要变量**（且与保留变量相关）；② **联立方程双向因果**；③ **解释变量存在测量误差**。\n**后果**：OLS 估计量**既小样本有偏，又大样本不一致**。\n**工具变量 \\(Z\\) 条件**：① **相关性**：与内生解释变量 \\(X\\) 高度相关（避免弱工具变量）；② **外生性**：与随机干扰项 \\(u\\) 不相关（\\(\\operatorname{Cov}(Z, u) = 0\\)）；③ 与其余外生解释变量无严重多重共线性。`,
  },
  {
    id: 20,
    chapterId: 8,
    title: '虚拟变量引入原则及加法/乘法模式',
    question: '简述虚拟变量的引入原则，以及加法模式和乘法模式的区别。',
    totalPoints: 6,
    sampleAnswer: `**引入原则**：模型**含截距项**时，具有 \\(m\\) 个互斥属性的定性变量只能引入 **\\(m-1\\)** 个虚拟变量（余下 1 个作为基准组），否则陷入“虚拟变量陷阱”（完全多重共线性）；若不含截距项，可引入 \\(m\\) 个。\n**引入方式**：\n1. **加法模式**（\\(+\\gamma D_i\\)）：仅改变不同组别的**截距**（基准高度不同、斜率平行）；\n2. **乘法模式**（\\(+\\delta D_i X_i\\)）：改变不同组别的**斜率**（也可与加法同时使用，让截距和斜率都不同，实现组间差异或分段回归）。`,
  },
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

// ==================== 5. 综合证明与论述题（6题，20分/题） ====================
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
令权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)，则：
$$\\hat{\\beta}_1 = \\frac{\\sum x_i (Y_i - \\bar{Y})}{\\sum x_i^2} = \\frac{\\sum x_i Y_i}{\\sum x_i^2} = \\sum k_i Y_i$$
（因为 \\(\\sum x_i \\bar{Y} = \\bar{Y} \\sum x_i = 0\\)）。且 \\(k_i\\) 仅依赖 \\(X\\)，满足三条性质：
$$\\sum k_i = 0, \\qquad \\sum k_i X_i = \\sum k_i x_i = 1, \\qquad \\sum k_i^2 = \\frac{1}{\\sum x_i^2}$$
故 \\(\\hat{\\beta}_1\\) 是 \\(Y_i\\) 的线性函数。

**三、第 2 步：证明无偏性（4分）**
将 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 代入：
$$\\hat{\\beta}_1 = \\beta_0 \\sum k_i + \\beta_1 \\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i$$
两侧取条件期望：
$$E(\\hat{\\beta}_1 \\mid X) = \\beta_1 + \\sum k_i E(u_i \\mid X) = \\beta_1$$

**四、第 3 步：求方差并证明最小方差性（6分）**
由同方差与无自相关假定：
$$\\operatorname{Var}(\\hat{\\beta}_1 \\mid X) = \\sum k_i^2 \\operatorname{Var}(u_i \\mid X) = \\sigma^2 \\sum k_i^2 = \\frac{\\sigma^2}{\\sum x_i^2}$$
任取另一个线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum c_i Y_i = \\sum (k_i + d_i) Y_i\\)（其中 \\(d_i = c_i - k_i\\)）。
因 \\(\\tilde{\\beta}_1\\) 无偏，必有 \\(\\sum c_i = 0\\) 与 \\(\\sum c_i X_i = 1\\)，故推出：
$$\\sum d_i = 0, \\qquad \\sum d_i X_i = \\sum d_i x_i = 0$$
因此交叉项：
$$\\sum k_i d_i = \\frac{1}{\\sum x_i^2} \\sum x_i d_i = 0$$
计算 \\(\\tilde{\\beta}_1\\) 的方差：
$$\\operatorname{Var}(\\tilde{\\beta}_1 \\mid X) = \\sigma^2 \\sum (k_i + d_i)^2 = \\sigma^2 \\left(\\sum k_i^2 + \\sum d_i^2 + 2\\sum k_i d_i\\right) = \\operatorname{Var}(\\hat{\\beta}_1 \\mid X) + \\sigma^2 \\sum d_i^2$$
由于 \\(\\sigma^2 \\sum d_i^2 \\ge 0\\)，当且仅当所有 \\(d_i = 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号。

**五、结论（2分）**
综上，在满足高斯—马尔可夫四条假定下，OLS 估计量同时具备线性性、无偏性与最小方差性，即为 BLUE。`,
    rubric: {
      theory: { desc: '完整陈述高斯—马尔可夫四条假定并指出无需正态性', score: 4 },
      mechanism: { desc: '严密完成线性性与无偏性推导，准确给出权重三条性质', score: 8 },
      practice: { desc: '引入任意线性无偏估计量并完整证明交叉项为 0 与方差不等式', score: 6 },
      conclusion: { desc: '清晰点明取等号条件并总结 BLUE 含义', score: 2 },
    },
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
对于样本回归模型 \\(Y_i = \\hat{Y}_i + e_i\\)：
- 总离差平方和：\\(TSS = \\sum (Y_i - \\bar{Y})^2\\)；
- 回归平方和：\\(ESS = \\sum (\\hat{Y}_i - \\bar{Y})^2\\)；
- 残差平方和：\\(RSS = \\sum (Y_i - \\hat{Y}_i)^2 = \\sum e_i^2\\)。

**二、证明 TSS = ESS + RSS（8分）**
从总离差恒等拆分出发：
$$Y_i - \\bar{Y} = (\\hat{Y}_i - \\bar{Y}) + (Y_i - \\hat{Y}_i) = (\\hat{Y}_i - \\bar{Y}) + e_i$$
两边平方后对 \\(i = 1, \\dots, n\\) 求和：
$$\\sum (Y_i - \\bar{Y})^2 = \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum e_i^2 + 2\\sum (\\hat{Y}_i - \\bar{Y}) e_i$$
只需证明交叉项为 0。展开交叉项：
$$\\sum (\\hat{Y}_i - \\bar{Y}) e_i = \\sum \\hat{Y}_i e_i - \\bar{Y} \\sum e_i$$
由含截距 OLS 正规方程（一阶条件）可知：
1. \\(\\sum e_i = 0\\)；
2. 对每个解释变量 \\(X_{ji}\\) 均有 \\(\\sum X_{ji} e_i = 0\\)，于是：
$$\\sum \\hat{Y}_i e_i = \\sum (\\hat{\\beta}_0 + \\hat{\\beta}_1 X_{1i} + \\dots + \\hat{\\beta}_k X_{ki}) e_i = \\hat{\\beta}_0 \\sum e_i + \\sum_{j=1}^k \\hat{\\beta}_j \\sum X_{ji} e_i = 0$$
因此交叉项恒为 0，得证：
$$TSS = ESS + RSS$$

**三、推导 \\(R^2, \\bar{R}^2, F\\) 三者关系（6分）**
1. 由 \\(TSS = ESS + RSS\\) 两边同除以 TSS 得：
$$1 = \\frac{ESS}{TSS} + \\frac{RSS}{TSS} \\implies R^2 = \\frac{ESS}{TSS} = 1 - \\frac{RSS}{TSS}$$
2. 调整可决系数：
$$\\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k - 1}$$
3. 整体 F 统计量与 \\(R^2\\) 关系：
$$F = \\frac{ESS / k}{RSS / (n - k - 1)} = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)}$$
反解出 \\(1 - R^2 = \\frac{n - k - 1}{n - k - 1 + kF}\\)，代入 \\(\\bar{R}^2\\) 得：
$$\\bar{R}^2 = 1 - \\frac{n - 1}{n - k - 1 + kF}$$

**四、结论与适用边界（2分）**
证明关键依赖“模型含截距项”的正规方程 \\(\\sum e_i = 0\\)；无截距回归中该分解及 \\(R^2 \\in [0, 1]\\) 一般不再成立。`,
    rubric: {
      theory: { desc: '准确写出 TSS、ESS、RSS 定义与正规方程条件', score: 4 },
      mechanism: { desc: '零跳步展开交叉项并严密证明其恒为 0', score: 8 },
      practice: { desc: '完整推出 R²、adj-R² 与 F 统计量之间的代数恒等式', score: 6 },
      conclusion: { desc: '指出“必须含截距项”这一重要适用边界', score: 2 },
    },
  },
  {
    id: 3,
    chapterId: 5,
    topicCategory: 'violation-remedy',
    title: '异方差下 WLS 同方差恢复证明与三大修正方法对比',
    chapterRange: '第5章',
    question: '设多元回归模型 \\(Y_i = \\beta_0 + \\beta_1 X_{1i} + \\dots + \\beta_k X_{ki} + u_i\\) 存在异方差 \\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2 h_i\\)（\\(h_i > 0\\)）。证明 WLS 变换后误差项满足同方差性，并全面对比 WLS、FGLS 与 White 异方差稳健标准误的异同。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、异方差对 OLS 的影响（4分）**
异方差下 \\(E(u_i \\mid X) = 0\\) 仍然成立，故 OLS 仍线性、无偏、一致；但方差协方差矩阵 \\(\\operatorname{Var}(\\hat{\\beta}) = (X\'X)^{-1}X\'\\Omega X(X\'X)^{-1} \\neq \\sigma^2 (X\'X)^{-1}\\)，导致 OLS 丧失有效性且常规 \\(t/F\\) 检验失效。

**二、WLS 变换与同方差恢复证明（8分）**
因为 \\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2 h_i\\)，选取权重 \\(w_i = \\frac{1}{\\sqrt{h_i}}\\)，对原模型两边同乘 \\(w_i\\)：
$$\\frac{Y_i}{\\sqrt{h_i}} = \\beta_0 \\frac{1}{\\sqrt{h_i}} + \\beta_1 \\frac{X_{1i}}{\\sqrt{h_i}} + \\dots + \\beta_k \\frac{X_{ki}}{\\sqrt{h_i}} + \\frac{u_i}{\\sqrt{h_i}}$$
记变换后干扰项为 \\(u_i^* = \\frac{u_i}{\\sqrt{h_i}}\\)，逐条验证高斯—马尔可夫条件：
1. **条件零均值**：\\(E(u_i^* \\mid X) = \\frac{1}{\\sqrt{h_i}} E(u_i \\mid X) = 0\\)；
2. **条件同方差**：
$$\\operatorname{Var}(u_i^* \\mid X) = \\frac{1}{h_i} \\operatorname{Var}(u_i \\mid X) = \\frac{1}{h_i} \\cdot \\sigma^2 h_i = \\sigma^2\\text{（常数）}$$
3. **无自相关**：对 \\(i \\neq j\\)，
$$\\operatorname{Cov}(u_i^*, u_j^* \\mid X) = \\frac{1}{\\sqrt{h_i h_j}} \\operatorname{Cov}(u_i, u_j \\mid X) = 0$$
因此对变换后模型（注意原截距变成 \\(\\beta_0 / \\sqrt{h_i}\\)，回归时**不另加常数项**）做 OLS 估计，即可重新获得 **BLUE**。

**三、三大修正方法全景对比（6分）**
1. **WLS（已知 \\(h_i\\)）**：点估计改变，小样本精确 **BLUE**；缺点是现实中 \\(h_i\\) 往往未知。
2. **FGLS（未知 \\(h_i\\) 时先估计 \\(\\hat{h}_i\\)）**：常用 \\(\\ln(e_i^2)\\) 对 \\(X\\) 回归得拟合值 \\(\\hat{g}_i\\)，取 \\(\\hat{h}_i = \\exp(\\hat{g}_i)\\) 后做 WLS；大样本渐近有效，但小样本有偏。
3. **White 稳健标准误**：**不改变 OLS 点估计值**，也不要求猜测 \\(h_i\\) 形式，仅用 \\(e_i^2\\) 替代 \\(\\sigma_i^2\\) 修正标准误与 \\(t/F\\) 检验；操作简便，是现代实证研究最常用标配。

**四、实证选择结论（2分）**
先用 White 或 BP 检验确诊异方差；若大样本下不追求极致效率，首选 **White 稳健标准误**；若能准确建模方差结构，则用 **WLS/FGLS** 提升估计效率。`,
    rubric: {
      theory: { desc: '准确写出异方差下 OLS 无偏但非有效及方差矩阵公式', score: 4 },
      mechanism: { desc: '严密验证变换后零均值、同方差与无自相关三条性质', score: 8 },
      practice: { desc: '清晰对比 WLS、FGLS、White 稳健标准误的原理与优缺点', score: 6 },
      conclusion: { desc: '给出合理的实证检验与修正选择流程', score: 2 },
    },
  },
  {
    id: 4,
    chapterId: 8,
    topicCategory: 'violation-remedy',
    title: '内生性导致 OLS 不一致与工具变量（IV）一致性证明',
    chapterRange: '第8章',
    question: '在一元模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 中，若解释变量 \\(X_i\\) 与干扰项 \\(u_i\\) 相关（\\(\\operatorname{Cov}(X, u) \\neq 0\\)），证明 OLS 估计量 \\(\\hat{\\beta}_1^{OLS}\\) 是不一致的，并证明合格工具变量 \\(Z_i\\) 对应的 IV 估计量 \\(\\hat{\\beta}_1^{IV}\\) 是一致估计量。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、内生性来源与假定破坏（4分）**
遗漏重要变量、联立方程双向因果、解释变量测量误差会导致 \\(\\operatorname{Cov}(X, u) \\neq 0\\)，违背外生性假定，使 OLS 在大样本下也无法收敛于真值。

**二、证明 OLS 估计量不一致（8分）**
将 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 代入 OLS 斜率公式：
$$\\hat{\\beta}_1^{OLS} = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\beta_1 + \\frac{\\frac{1}{n}\\sum (X_i - \\bar{X}) u_i}{\\frac{1}{n}\\sum (X_i - \\bar{X})^2}$$
当样本量 \\(n \\to \\infty\\) 时，由大数定律取概率极限（plim）：
$$\\operatorname{plim} \\hat{\\beta}_1^{OLS} = \\beta_1 + \\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)}$$
因为 \\(\\operatorname{Cov}(X, u) \\neq 0\\)，偏误项 \\(\\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)}\\) **不会随样本量增大而消失**！
- 若 \\(\\operatorname{Cov}(X, u) > 0\\)，OLS **渐近高估**斜率；
- 若 \\(\\operatorname{Cov}(X, u) < 0\\)，OLS **渐近低估**斜率。
故 \\(\\hat{\\beta}_1^{OLS}\\) 既小样本有偏，又大样本**不一致**。

**三、证明 IV 估计量一致性（6分）**
选取满足两个条件的工具变量 \\(Z_i\\)：
1. 相关性：\\(\\operatorname{Cov}(Z, X) \\neq 0\\)；
2. 外生性：\\(\\operatorname{Cov}(Z, u) = 0\\)。
构造 IV 估计量（利用样本矩条件 \\(\\sum (Z_i - \\bar{Z})(Y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 X_i) = 0\\)）：
$$\\hat{\\beta}_1^{IV} = \\frac{\\sum (Z_i - \\bar{Z})(Y_i - \\bar{Y})}{\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})} = \\beta_1 + \\frac{\\frac{1}{n}\\sum (Z_i - \\bar{Z}) u_i}{\\frac{1}{n}\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})}$$
取概率极限（\\(n \\to \\infty\\)）：
$$\\operatorname{plim} \\hat{\\beta}_1^{IV} = \\beta_1 + \\frac{\\operatorname{Cov}(Z, u)}{\\operatorname{Cov}(Z, X)} = \\beta_1 + \\frac{0}{\\operatorname{Cov}(Z, X)} = \\beta_1$$
由此证明 \\(\\hat{\\beta}_1^{IV}\\) 是**一致估计量**！

**四、弱工具变量警示与结论（2分）**
若 \\(\\operatorname{Cov}(Z, X) \\approx 0\\)（弱工具变量），分母接近 0 会放大哪怕极微小的外生性偏误并使方差暴涨，因此实证中第一阶段 \\(F\\) 值通常要求大于 10。`,
    rubric: {
      theory: { desc: '准确陈述内生性三大来源与工具变量双条件', score: 4 },
      mechanism: { desc: '严密推导 OLS 概率极限偏误项 Cov(X,u)/Var(X) 并指出偏误方向', score: 8 },
      practice: { desc: '完整写出 IV 估计量并证明其概率极限收敛于真值 β₁', score: 6 },
      conclusion: { desc: '点明小样本有偏特性及弱工具变量风险', score: 2 },
    },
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
    sampleAnswer: `**一、建模困境与 Koyck 几何递减假定（4分）**
无限分布滞后模型有无穷多个参数，无法直接用有限样本做 OLS；即使截断为有限滞后模型，相邻滞后项 \\(X_t, X_{t-1}, \\dots\\) 之间也会引发严重多重共线性并损失大量自由度。
Koyck 假设参数按同一比例指数衰减：
$$\\beta_j = \\beta_0 \\lambda^j, \\qquad 0 < \\lambda < 1, \\quad j = 0, 1, 2, \\dots$$

**二、错位相减完整推导（8分）**
1. 写出第 \\(t\\) 期原方程（1）：
$$Y_t = \\alpha + \\beta_0 X_t + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + u_t$$
2. 写出滞后一期方程并两边同乘 \\(\\lambda\\) 得方程（2）：
$$\\lambda Y_{t-1} = \\lambda \\alpha + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1}$$
3. 用（1）式减去（2）式，从 \\(X_{t-1}\\) 往后无穷多项**全部抵消**：
$$Y_t - \\lambda Y_{t-1} = \\alpha(1 - \\lambda) + \\beta_0 X_t + (u_t - \\lambda u_{t-1})$$
4. 移项整理得 Koyck 最终自回归模型：
$$Y_t = \\alpha(1 - \\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t, \\qquad v_t = u_t - \\lambda u_{t-1}$$

**三、新误差项引发的三大病症（6分）**
1. **滞后被解释变量内生性（最致命）**：\\(Y_{t-1}\\) 含 \\(u_{t-1}\\)，而 \\(v_t = u_t - \\lambda u_{t-1}\\) 也含 \\(u_{t-1}\\)，故 \\(\\operatorname{Cov}(Y_{t-1}, v_t) = -\\lambda \\sigma^2 \\neq 0\\)，导致 OLS **有偏且不一致**！
2. **新误差项产生一阶移动平均自相关 MA(1)**：即便原 \\(u_t\\) 无自相关，\\(\\operatorname{Cov}(v_t, v_{t-1}) = -\\lambda \\sigma^2 \\neq 0\\)，破坏无自相关假定。
3. **DW 检验失效**：模型解释变量中出现了滞后被解释变量 \\(Y_{t-1}\\)，常规 DW 检验不再适用（需改用 **Durbin h 检验**或 LM 检验）。

**四、估计解法与结论（2分）**
应采用 **工具变量法（IV）**（常用 \\(X_{t-1}\\) 作为 \\(Y_{t-1}\\) 的工具变量，因其与 \\(Y_{t-1}\\) 相关但与 \\(v_t\\) 不相关）或最大似然估计法，获得一致估计量。`,
    rubric: {
      theory: { desc: '阐明无限滞后模型三大难点与几何衰减假设', score: 4 },
      mechanism: { desc: '严密完成错位相减并化简出最终方程与 v_t = u_t - λu_{t-1}', score: 8 },
      practice: { desc: '准确剖析内生性、MA(1) 自相关、DW 失效三大病症', score: 6 },
      conclusion: { desc: '正确给出 X_{t-1} 作工具变量与 Durbin h 检验结论', score: 2 },
    },
  },
  {
    id: 6,
    chapterId: 8,
    topicCategory: 'violation-remedy',
    title: '虚拟变量陷阱矩阵证明与第 15 周四大违背假定全景对比',
    chapterRange: '第5-8章',
    question: '（1）用线性代数证明为何含截距模型引入全部 \\(m\\) 个互斥虚拟变量会产生“虚拟变量陷阱”；（2）系统构建“异方差、序列相关、多重共线性、内生解释变量”四大违背假定问题的全景对比分析框架（数据来源、OLS 统计性质、检验方法、修正措施）。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `**一、虚拟变量陷阱证明（6分）**
设一个定性变量有 \\(m\\) 个互斥穷尽类别，构造虚拟变量 \\(D_1, D_2, \\dots, D_m\\)。对任意观测点 \\(i\\)，它**有且仅有一个**类别取 1，其余为 0，故恒有：
$$D_{1i} + D_{2i} + \\dots + D_{mi} = 1 \\qquad (\\forall i = 1, \\dots, n)$$
若模型同时包含截距项（对应设计矩阵 \\(\\mathbf{X}\\) 中全为 1 的列向量 \\(\\mathbf{1}\\)）和全部 \\(m\\) 个虚拟变量列向量 \\(\\mathbf{D}_1, \\dots, \\mathbf{D}_m\\)，则存在非零常数向量 \\(c = (1, -1, -1, \\dots, -1)\'\\) 使得：
$$1 \\cdot \\mathbf{1} - \\mathbf{D}_1 - \\mathbf{D}_2 - \\dots - \\mathbf{D}_m = \\mathbf{0}$$
因此 \\(\\mathbf{X}\\) **不满列秩**，\\(\\mathbf{X}\'\\mathbf{X}\\) 奇异不可逆（\\(|\\mathbf{X}\'\\mathbf{X}| = 0\\)），OLS 估计量 \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}\'\\mathbf{X})^{-1}\\mathbf{X}\'\\mathbf{Y}\\) **无唯一解**！
**规避方法**：保留截距项只放 \\(m - 1\\) 个虚拟变量，或删除截距项保留全部 \\(m\\) 个虚拟变量。

**二、第 15 周四大违背假定全景对比（12分）**

| 维度 | 异方差性（第5章） | 序列相关性（第6章） | 多重共线性（第7章） | 内生解释变量（第8章） |
|---|---|---|---|---|
| **高发数据** | 横截面数据 | 时间序列数据 | 宏观时序/滞后项 | 遗漏变量/双向因果 |
| **违背假定** | 同方差 \\(\\operatorname{Var}(u_i)=\\sigma^2\\) | 无自相关 \\(\\operatorname{Cov}(u_i,u_j)=0\\) | 无完全共线性（样本特征） | 严格外生 \\(\\operatorname{Cov}(X,u)=0\\) |
| **OLS 无偏/一致** | 无偏、一致 | 无偏、一致（无滞后 \\(Y\\)） | 不完全：无偏、一致；完全：无法估 | **有偏且不一致！** |
| **OLS 有效性** | 非有效（非 BLUE） | 非有效（非 BLUE） | 不完全：仍 BLUE（方差大） | 失效 |
| **检验方法** | White / BP / G-Q / 残差图 | DW / BG(LM) / Durbin h | VIF / 辅助回归 \\(R_j^2\\) / 高 \\(R^2\\) 低 \\(t\\) | Hausman 检验 / 过度识别检验 |
| **修正措施** | WLS / FGLS / White 稳健 SE | 广义差分 / C-O 迭代 / HAC | 增样本 / 删变量 / 差分 / 岭回归 | 工具变量 IV / 2SLS |

**三、核心记忆口诀（2分）**
- “**异方差与自相关**：不毁无偏毁方差（检验失真），改用加权/差分或稳健标准误。”
- “**不完全共线性**：仍是 BLUE 只是虚胖，看 VIF 超过 10 再动手。”
- “**内生性最致命**：大样本都不收敛，必须上工具变量（IV/2SLS）。”`,
    rubric: {
      theory: { desc: '用设计矩阵列线性相关严密证明虚拟变量陷阱并给出两种规避方式', score: 6 },
      mechanism: { desc: '准确对比四大问题的 OLS 无偏性、一致性与有效性差异', score: 6 },
      practice: { desc: '完整列出四大问题的高发数据、检验方法与修正措施', score: 6 },
      conclusion: { desc: '总结清晰好记的考场判别口诀与应对策略', score: 2 },
    },
  },
];

// ==================== 6. 100分期末模考组卷引擎 ====================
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
