import type { HomeworkQuestion } from './types';

// 精选 14 道每章最具示范意义的代表题（平时作业 + 必考证明 + 期末真题 + 老师精选案例 + EViews 10 读表，覆盖第 1–8 章）
export const homeworkQuestions: HomeworkQuestion[] = [
  // ==================== 第一章（1 题） ====================
  {
    id: 1,
    chapterId: 1,
    chapterTitle: '第一章 绪论',
    question: '某研究组拟分析“2010–2023 年全国 31 个省份的人均研发投入对专利申请量的影响”。请判断：\n（1）该数据集属于哪一类样本数据？货币型研发投入应如何预处理？\n（2）请完整列出建立该计量经济学模型的四大步骤与四大检验体系。',
    points: 4,
    keywords: ['面板数据', '可比性', '经济意义检验', '计量经济学检验'],
    answer: `- 根据第1章（§1.2），本题考察数据类型识别与经典建模闭环：\t==4==

  - *（一）数据类型与货币数据预处理*
    - 该数据同时涵盖“31 个省份（截面维度）”和“2010–2023 年（时间维度）”，属于**面板数据**（Panel Data）。
    - 跨年份货币变量须按**可比性**原则，用 CPI 或价格指数平减为同一基期的不变价（剔除通货膨胀干扰）。

  - *（二）建模四大步骤*
    - 第 1 步：**理论模型设计**（依据经济学理论选变量、定函数形式与误差项假定）；
    - 第 2 步：**样本数据收集**（满足真实性、完整性、可比性、充分性）；
    - 第 3 步：**模型参数估计**（选用匹配的 OLS / GLS / IV / 面板估计方法）；
    - 第 4 步：**模型检验与实际应用**（结构分析、预测、政策评价、理论检验）。

  - *（三）四大检验体系（缺一不可）*
    - **经济意义检验**：核对系数正负号与大小是否符合研发促进创新的理论预期；
    - **统计学检验**：拟合优度（\\(R^2, \\bar{R}^2\\)）、单变量 **t检验** 与总体 **F检验**；
    - **计量经济学检验**：排查异方差、自相关、多重共线性与内生性；
    - **模型预测检验**：检验样本外推预测误差，避免过拟合。`
  },

  // ==================== 第二章（2 题） ====================
  {
    id: 2,
    chapterId: 2,
    chapterTitle: '第二章 一元线性回归模型',
    question: '【手算 OLS 全流程】已知 5 个家庭的月收入 \\(X\\)（万元）与月消费 \\(Y\\)（万元）观测值：\n\n| 样本编号 \\(i\\) | 1 | 2 | 3 | 4 | 5 |\n| :--- | :---: | :---: | :---: | :---: | :---: |\n| 月收入 \\(X_i\\)（万元） | 1 | 2 | 3 | 4 | 5 |\n| 月消费 \\(Y_i\\)（万元） | 0.9 | 1.5 | 2.2 | 2.7 | 3.7 |\n\n请逐步手算：（1）均值与离差平方和/乘积和；（2）OLS 估计方程；（3）残差平方和 \\(RSS\\)、无偏方差估计 \\(\\hat{\\sigma}^2\\) 及可决系数 \\(R^2\\)。',
    points: 6,
    keywords: ['普通最小二乘法', 'OLS', '残差平方和', '可决系数'],
    answer: `- 根据第2章（§2.3–§2.4），按“算均值 → 列离差 → 套公式”逐步手算：\t==6==

  - *（一）计算均值与离差汇总*
    - \\(\\bar{X} = \\frac{1+2+3+4+5}{5} = 3\\)，\\(\\bar{Y} = \\frac{0.9+1.5+2.2+2.7+3.7}{5} = \\frac{11.0}{5} = 2.2\\)。
    - 离差 \\(x_i = X_i - 3\\)：\\(-2, -1, 0, 1, 2\\)，故 \\(\\sum x_i^2 = 4 + 1 + 0 + 1 + 4 = 10\\)。
    - 离差 \\(y_i = Y_i - 2.2\\)：\\(-1.3, -0.7, 0, 0.5, 1.5\\)。
    - 交叉乘积和：$$\\begin{aligned} \\sum x_i y_i &= (-2)(-1.3) + (-1)(-0.7) + 0 + (1)(0.5) + (2)(1.5) \\\\ &= 2.6 + 0.7 + 0 + 0.5 + 3.0 = 6.8 \\end{aligned}$$

  - *（二）求 OLS 参数与回归直线*
    - 斜率：$$\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{6.8}{10} = 0.68$$
    - 截距：$$\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X} = 2.2 - 0.68 \\times 3 = 0.16$$
    - 样本回归直线：\\(\\hat{Y}_i = 0.16 + 0.68 X_i\\)（边际消费倾向为 0.68，合理）。

  - *（三）求 TSS、ESS、RSS、σ̂² 与 R²*
    - 总平方和：\\(TSS = \\sum y_i^2 = 1.69 + 0.49 + 0 + 0.25 + 2.25 = 4.68\\)。
    - 回归平方和：\\(ESS = \\hat{\\beta}_1^2 \\sum x_i^2 = 0.68^2 \\times 10 = 4.624\\)。
    - **残差平方和**：\\(RSS = TSS - ESS = 4.68 - 4.624 = 0.056\\)。
    - 无偏误差方差：\\(\\hat{\\sigma}^2 = \\frac{RSS}{n - 2} = \\frac{0.056}{3} \\approx 0.0187\\)。
    - **可决系数**：$$R^2 = \\frac{ESS}{TSS} = \\frac{4.624}{4.68} \\approx 0.9880$$`
  },
  {
    id: 3,
    chapterId: 2,
    chapterTitle: '第二章 一元线性回归模型',
    question: '【必考证明】试在经典线性回归模型假定下，完整证明一元 OLS 斜率估计量 \\(\\hat{\\beta}_1\\) 的无偏性与最小方差性（即最佳线性无偏估计量 BLUE），并说明证明过程中每一步分别用到了哪条经典假定。',
    points: 8,
    keywords: ['高斯-马尔可夫定理', 'BLUE', '零条件均值', '同方差性', '无自相关'],
    answer: `- 根据第2章（§2.3），引入确定性权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)（\\(\\sum k_i = 0,\\; \\sum k_i X_i = 1,\\; \\sum k_i^2 = \\frac{1}{\\sum x_i^2}\\)）：\t==8==

  - *（一）线性性（用到：X 非随机、有变异性）*
    - \\(\\hat{\\beta}_1 = \\frac{\\sum x_i(Y_i - \\bar{Y})}{\\sum x_i^2} = \\sum k_i Y_i - \\bar{Y}\\sum k_i = \\sum k_i Y_i\\)，因 \\(k_i\\) 全为常数，故是 \\(Y_i\\) 的线性组合。

  - *（二）无偏性（用到：零条件均值 E(u|X)=0）*
    - 代入 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 得 \\(\\hat{\\beta}_1 = \\beta_0\\sum k_i + \\beta_1\\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i\\)。
    - 取条件期望：$$E(\\hat{\\beta}_1\\mid X) = \\beta_1 + \\sum k_i E(u_i\\mid X) = \\beta_1$$

  - *（三）方差公式（用到：同方差性 + 无自相关）*
    - 交叉项因无自相关归零，方差因同方差提出来：
    $$\\begin{aligned} \\operatorname{Var}(\\hat{\\beta}_1\\mid X) &= \\sum k_i^2 E(u_i^2\\mid X) + 2\\sum_{i<j} k_i k_j E(u_i u_j\\mid X) \\\\ &= \\sigma^2\\sum k_i^2 = \\frac{\\sigma^2}{\\sum x_i^2} \\end{aligned}$$

  - *（四）最小方差性（Best）*
    - 设任一竞争线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum c_i Y_i\\)，无偏性强制 \\(\\sum c_i = 0,\\; \\sum c_i X_i = 1\\)。
    - 令 \\(d_i = c_i - k_i\\)，则 \\(\\sum d_i = 0,\\; \\sum d_i X_i = 0\\)，于是 \\(\\sum k_i d_i = \\frac{1}{\\sum x_i^2}(\\sum X_i d_i - \\bar{X}\\sum d_i) = 0\\)。
    $$\\begin{aligned} \\operatorname{Var}(\\tilde{\\beta}_1) &= \\sigma^2\\sum (k_i + d_i)^2 = \\sigma^2\\sum k_i^2 + \\sigma^2\\sum d_i^2 \\\\ &= \\operatorname{Var}(\\hat{\\beta}_1) + \\sigma^2\\sum d_i^2 \\ge \\operatorname{Var}(\\hat{\\beta}_1) \\end{aligned}$$
    - 当且仅当 \\(d_i \\equiv 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号，BLUE 证毕。`
  },

  // ==================== 第三章（2 题） ====================
  {
    id: 4,
    chapterId: 3,
    chapterTitle: '第三章 多元线性回归模型',
    question: '【受约束 F 检验与规模报酬不变】用 \\(n=28\\) 个行业样本估计柯布-道格拉斯生产函数 \\(\\ln Y = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u\\)，无约束回归得 \\(RSS_U = 0.25\\)；施加规模报酬不变约束 \\(\\beta_1 + \\beta_2 = 1\\) 后回归得 \\(RSS_R = 0.30\\)。在 \\(\\alpha=0.05\\)（\\(F_{0.05}(1,25)=4.24\\)）下检验该行业是否规模报酬不变。',
    points: 5,
    keywords: ['受约束回归', '规模报酬不变', 'F检验', '自由度'],
    answer: `- 根据第3章（§3.5），按“写假设 → 找参数 → 算 F → 判结论”四步求解：\t==5==

  - *（一）提出原假设与备择假设*
    - \\(H_0: \\beta_1 + \\beta_2 = 1\\)（规模报酬不变）；\\(H_1: \\beta_1 + \\beta_2 \\neq 1\\)。

  - *（二）确定受约束模型写法与自由度*
    - 将 \\(\\beta_2 = 1 - \\beta_1\\) 代入原方程，整理得受约束回归：
    $$\\ln(Y/L) = \\beta_0 + \\beta_1 \\ln(K/L) + u$$
    - 本题样本量 \\(n = 28\\)，原解释变量个数 \\(k = 2\\)，约束个数 \\(q = 1\\)，分母自由度 \\(n - k - 1 = 28 - 2 - 1 = 25\\)。

  - *（三）计算受约束 F 统计量*
    - $$\\begin{aligned} F &= \\frac{(RSS_R - RSS_U)/q}{RSS_U/(n - k - 1)} = \\frac{(0.30 - 0.25)/1}{0.25 / 25} \\\\ &= \\frac{0.05}{0.01} = 5.00 \\end{aligned}$$

  - *（四）结论*
    - 因 \\(F = 5.00 > F_{0.05}(1, 25) = 4.24\\)，在 5% 显著性水平下**拒绝原假设** \\(H_0\\)，说明该行业不满足规模报酬不变。`
  },
  {
    id: 5,
    chapterId: 3,
    chapterTitle: '第三章 多元线性回归模型',
    question: '【Chow 结构突变检验】研究我国某商品出口函数（\\(k=2\\)，含截距项）在加入 WTO 前后是否发生结构突变。总样本 \\(n=30\\)（前段 \\(n_1=14\\)，后段 \\(n_2=16\\)），合并回归 \\(RSS_R = 48.0\\)，前段 \\(RSS_1 = 16.0\\)，后段 \\(RSS_2 = 20.0\\)。已知 \\(F_{0.05}(3, 24) = 3.01\\)，试进行检验。',
    points: 5,
    keywords: ['邹氏检验', 'Chow检验', '结构突变检验', 'F检验'],
    answer: `- 根据第3章（§3.5），Chow 检验本质上是参数全相等的**受约束回归** F 检验：\t==5==

  - *（一）设定假设与计算无约束残差平方和*
    - \\(H_0\\)：加入 WTO 前后回归模型的截距与全部斜率均相等（结构稳定）。
    - 无约束残差平方和：\\(RSS_U = RSS_1 + RSS_2 = 16.0 + 20.0 = 36.0\\)。

  - *（二）确定分子与分母自由度*
    - 约束个数 \\(q = k + 1 = 2 + 1 = 3\\)；
    - 无约束自由度：\\(n - 2(k+1) = 30 - 2 \\times 3 = 24\\)（也等于 \\((14-3)+(16-3)=24\\)）。

  - *（三）计算 Chow F 统计量*
    - $$\\begin{aligned} F &= \\frac{(RSS_R - RSS_U)/(k+1)}{RSS_U/(n - 2k - 2)} = \\frac{(48.0 - 36.0)/3}{36.0 / 24} \\\\ &= \\frac{4.0}{1.5} \\approx 2.6667 \\end{aligned}$$

  - *（四）判定结论*
    - 因 \\(F = 2.6667 < F_{0.05}(3, 24) = 3.01\\)，在 5% 显著性水平下**不能拒绝原假设**，没有充分证据表明存在结构突变。`
  },

  // ==================== 第四章（2 题） ====================
  {
    id: 6,
    chapterId: 4,
    chapterTitle: '第四章 非线性回归模型的线性化',
    question: '【2019–2020 期末真题第 1 题】在工资调查（\\(n=9799\\)）中分别用 EViews 估计如下两个模型，完整回归报告见下方表格。\n$$\\begin{aligned} wage_i &= \\beta_1 + \\beta_2 exper_i + u_{1i} \\quad (1) \\\\ wage_i &= \\alpha_1 + \\alpha_2 exper_i + \\alpha_3 exper_i^2 + u_{2i} \\quad (2) \\end{aligned}$$\n请回答：\n（1）两个模型都是线性回归模型吗？\n（2）哪个拟合更好？\n（3）计算 \\(exper\\) 系数的 95% 置信区间（\\(t_{0.975}(9796)=1.9602\\)，\\(t_{0.95}(9796)=1.6450\\)，保留 4 位小数）；\n（4）最高工资对应的工作年数（保留整数）。',
    points: 10,
    keywords: ['参数线性', '调整可决系数', '置信区间', '拐点', '多项式模型'],
    eviewsTables: [
      {
        title: '模型(1)：WAGE ~ C + EXPER',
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
        title: '模型(2)：WAGE ~ C + EXPER + EXPER^2',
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
    answer: `- 根据 2019–2020 期末真题及第4章（§4.1–§4.2），逐小题分步解答：\t==10==

  - *（一）模型(1)与模型(2)都是线性回归模型吗*
    - **都是线性回归模型**。计量经济学中的“线性”指的是**对参数线性**。
    - 模型(2)虽然含变量的平方项 \\(exper^2\\)，但对待估参数 \\(\\alpha_1, \\alpha_2, \\alpha_3\\) 仍是一次线性关系，令 \\(Z = exper^2\\) 即可直接跑 OLS。

  - *（二）哪个模型拟合得更好*
    - **模型(2)拟合更好**。两模型被解释变量均为 WAGE（可直接比较）：
    - 模型(2)的 **调整可决系数** \\(\\bar{R}^2 = 0.025799 > 0.006264\\)；残差平方和 \\(SSR = 2465436 < 2515131\\)；且 AIC（8.366333 < 8.386085）与 SC（8.368534 < 8.387552）均更小。

  - *（三）EXPER 参数的 95% 置信区间（保留 4 位小数）*
    - 临界值：双侧 \\(\\alpha = 0.05\\) 查 \\(t_{0.975}(9796) = 1.9602\\)（不要误选单侧值 1.6450！）。
    - 误差边际：\\(1.9602 \\times 0.044243 \\approx 0.086725\\)。
    - 下限：\\(0.695976 - 0.086725 = 0.609251 \\approx 0.6093\\)。
    - 上限：\\(0.695976 + 0.086725 = 0.782701 \\approx 0.7827\\)。
    - 故 95% 置信区间为 **\\([0.6093,\\; 0.7827]\\)**（不含 0，参数显著）。

  - *（四）最高工资对应的工作年限（拐点）*
    - 二次项系数 \\(-0.012563 < 0\\)（开口向下，存在最大值）。对 \\(exper\\) 求导并令为 0：
    $$\\begin{aligned} \\frac{d\\,\\widehat{wage}}{d\\,exper} &= 0.695976 + 2\\times(-0.012563)\\,exper = 0 \\\\ exper^* &= \\frac{0.695976}{0.025126} \\approx 27.6994 \\approx 28\\text{（年）} \\end{aligned}$$`
  },
  {
    id: 7,
    chapterId: 4,
    chapterTitle: '第四章 非线性回归模型的线性化',
    question: '【计量案例二：美国咖啡需求双对数与线性弹性对比】下表为 1970–1980 年美国咖啡人均每日消费量 \\(Y\\)（杯）与实际零售价格 \\(X\\)（美元/磅）数据（\\(n=11\\)）：\n\n| 年份 | 1970 | 1971 | 1972 | 1973 | 1974 | 1975 | 1976 | 1977 | 1978 | 1979 | 1980 |\n| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| 消费 \\(Y\\) | 2.57 | 2.50 | 2.35 | 2.30 | 2.25 | 2.20 | 2.11 | 1.94 | 1.97 | 2.06 | 2.02 |\n| 价格 \\(X\\) | 0.77 | 0.74 | 0.72 | 0.73 | 0.76 | 0.75 | 1.08 | 1.81 | 1.39 | 1.20 | 1.17 |\n\n下方给出双对数模型（\\(\\ln Y\\) 对 \\(\\ln X\\)）与线性模型（\\(Y\\) 对 \\(X\\)）的完整 EViews 回归报告。\n请解答：\n（1）写出双对数模型的估计式并解释斜率系数 \\(-0.253046\\) 的经济含义；\n（2）利用样本均值 \\(\\bar{X}, \\bar{Y}\\) 计算线性模型的平均价格弹性，并比较它与双对数常弹性的异同；\n（3）能否直接比较两个模型的普通 \\(R^2\\)？应注意什么？',
    points: 6,
    keywords: ['双对数模型', '常弹性', '弹性分析', '可比性'],
    eviewsTables: [
      {
        title: '表 1：咖啡需求双对数模型 LY ~ C + LX（1970–1980）',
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
        title: '表 2：咖啡需求线性模型 Y ~ C + X（1970–1980）',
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
    answer: `- 根据《计量案例.doc》案例二及第4章（§4.1–§4.2）：\t==6==

  - *（一）双对数模型估计式与弹性含义*
    - 估计方程：$$\\widehat{\\ln Y_t} = 0.777418 - 0.253046\\,\\ln X_t$$
    - 斜率系数 \\(-0.253046\\) 即**常弹性**：咖啡实际零售价格每上涨 **1%**，人均每日咖啡需求量平均减少 **0.2530%**（约 0.25%）。
    - 因弹性绝对值 \\(|-0.253| < 1\\)，表明美国消费者对咖啡的需求属于**缺乏价格弹性**（具有日常饮品刚性）。

  - *（二）线性模型的样本均值弹性计算与对比*
    - 样本均值：\\(\\bar{X} = 1.010909\\)（美元/磅），\\(\\bar{Y} = 2.206364\\)（杯/日）。
    - 线性斜率 \\(-0.479529\\) 表示价格每涨 1 美元/磅，每人每日少喝约 0.48 杯。在均值处的点弹性：
    $$E_p = \\hat{\\beta}_1 \\cdot \\frac{\\bar{X}}{\\bar{Y}} = -0.479529 \\times \\frac{1.010909}{2.206364} \\approx -0.2197$$
    - **对比异同**：数值接近（均为缺乏弹性）；但线性模型弹性随 \\((X,Y)\\) 取值点变化，而双对数模型在任意价格点上弹性恒为 **-0.2530**。

  - *（三）关于 R² 可比性的严谨提示（考试高频陷阱）*
    - 原案例直观提到双对数 \\(R^2=0.7448\\) 高于线性 \\(R^2=0.6628\\)，但**严格计量学上不能直接比较因变量不同（\\(\\ln Y\\) vs \\(Y\\)）的两个普通 \\(R^2\\)**；应先将 \\(\\widehat{\\ln Y}\\) 还原回 \\(Y\\) 的预测值再比较残差平方和，或采用 Box-Cox / 修正 AIC 准则。
    - 同时注意两模型 「DW ≈ 0.68–0.73」，提示均存在正自相关，后续实证应进一步做自相关检验与矫正。`
  },

  // ==================== 第五章（2 题） ====================
  {
    id: 8,
    chapterId: 5,
    chapterTitle: '第五章 异方差性',
    question: '【计量案例五：高技术行业 R&D 支出异方差全流程】下表为 2003 年我国 15 个高技术行业大中型工业企业销售收入 \\(X\\)（万元）与 R&D 经费 \\(Y\\)（万元）截面数据及 Spearman 排序结果：\n\n| 序号 | 行业名称 | 销售收入 \\(X\\) | R&D 经费 \\(Y\\) | \\(X\\) 秩 | \\(\\|e\\|\\) 秩 | \\(d_i\\) | \\(d_i^2\\) |\n| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |\n| 1 | 化学药品原药 | 6138364 | 79993 | 9 | 5 | 4 | 16 |\n| 2 | 化学药品制剂 | 6119040 | 87986 | 8 | 2 | 6 | 36 |\n| 3 | 生物生化制品 | 1042836 | 15238 | 4 | 6 | 2 | 4 |\n| 4 | 航空航天器 | 5227228 | 222590 | 7 | 12 | -5 | 25 |\n| 5 | 通信设备制造 | 30145417 | 776355 | 14 | 15 | -1 | 1 |\n| 6 | 雷达及配套 | 589635 | 13478 | 2 | 1 | 1 | 1 |\n| 7 | 广播电视设备 | 228104 | 5791 | 1 | 3 | -2 | 4 |\n| 8 | 电子器件制造 | 15398967 | 210412 | 10 | 8 | 2 | 4 |\n| 9 | 电子元件制造 | 15749754 | 126238 | 11 | 11 | 0 | 0 |\n| 10 | 家用视听设备 | 20641606 | 225139 | 13 | 10 | 3 | 9 |\n| 11 | 其它电子设备 | 1982900 | 27605 | 5 | 4 | 1 | 1 |\n| 12 | 计算机整机 | 30940208 | 172070 | 15 | 14 | 1 | 1 |\n| 13 | 计算机外设 | 18620663 | 59556 | 12 | 13 | -1 | 1 |\n| 14 | 医疗仪器器械 | 869452 | 10883 | 3 | 7 | -4 | 16 |\n| 15 | 仪器仪表制造 | 3747445 | 71778 | 6 | 9 | -3 | 9 |\n\n下方给出原 OLS、Glejser 辅助回归（\\(|e|\\) 对销售收入 \\(X\\)）与 WLS（权重 \\(1/E\\)）的 3 张完整 EViews 回归报告。\n请解答：\n（1）根据 \\(\\sum d_i^2 = 128\\) 计算 Spearman 等级相关系数 \\(r_s\\) 与 \\(t\\) 统计量（已知 \\(t_{0.025}(13)=2.1604\\)），并结合 Glejser 报告判断是否存在异方差；\n（2）比较原 OLS 与 WLS 报告的斜率系数与标准误，说明本案例中 OLS 标准误偏误的方向。',
    points: 8,
    keywords: ['斯皮尔曼等级相关检验', 'Spearman检验', '戈里瑟检验', '异方差性', 'WLS'],
    eviewsTables: [
      {
        title: '表 1：原 OLS 回归报告 R&D ~ C + 销售收入（n=15）',
        dependentVar: 'R&D',
        method: 'Least Squares',
        sample: '1 15',
        includedObs: '15',
        rows: [
          { variable: 'C', coef: '7555.035', stdError: '52744.76', tStat: '0.143238', prob: '0.8883' },
          { variable: '产品销售收入', coef: '0.012651', stdError: '0.003585', tStat: '3.528735', prob: '0.0037' },
        ],
        statsLeft: [
          ['R-squared', '0.489234'],
          ['Adjusted R-squared', '0.449944'],
          ['S.E. of regression', '143143.5'],
          ['Sum squared resid', '2.66E+11'],
          ['Log likelihood', '-198.2849'],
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
        title: '表 2：Glejser 辅助回归 |e| ~ 产品销售收入（无截距）',
        dependentVar: '|e|',
        method: 'Least Squares',
        sample: '1 15',
        includedObs: '15',
        rows: [
          { variable: '产品销售收入', coef: '0.007801', stdError: '0.001230', tStat: '6.339790', prob: '0.0000' },
        ],
        statsLeft: [
          ['R-squared', '0.620822'],
          ['Adjusted R-squared', '0.620822'],
          ['S.E. of regression', '70108.71'],
          ['Sum squared resid', '6.88E+10'],
          ['Log likelihood', '-188.1337'],
        ],
        statsRight: [
          ['Mean dependent var', '75228.82'],
          ['S.D. dependent var', '113854.6'],
          ['Akaike info criterion', '25.21782'],
          ['Schwarz criterion', '25.26503'],
          ['Durbin-Watson stat', '1.158573'],
        ],
      },
      {
        title: '表 3：WLS 加权回归报告（Weighting series: 1/E）',
        dependentVar: 'Y',
        method: 'Least Squares',
        sample: '1 15',
        includedObs: '15',
        extraNote: 'Weighting series: 1/E（Weighted Statistics 下方为 Unweighted Statistics）',
        rows: [
          { variable: 'C', coef: '4946.260', stdError: '1361.723', tStat: '3.632354', prob: '0.0030' },
          { variable: 'X', coef: '0.013169', stdError: '0.000369', tStat: '35.64895', prob: '0.0000' },
        ],
        statsLeft: [
          ['Weighted R-squared', '0.990271'],
          ['Weighted Adj. R-squared', '0.989523'],
          ['Weighted S.E. of reg.', '6631.286'],
          ['Weighted SSR', '5.72E+08'],
          ['Log likelihood', '-152.2041'],
          ['Weighted F-statistic', '1270.847'],
          ['Prob(F-statistic)', '0.000000'],
        ],
        statsRight: [
          ['Unweighted R-squared', '0.488182'],
          ['Unweighted Adj. R²', '0.448812'],
          ['Unweighted S.E. of reg.', '143290.8'],
          ['Unweighted SSR', '2.67E+11'],
          ['Durbin-Watson stat', '1.356682'],
        ],
      },
    ],
    answer: `- 根据《计量案例.doc》案例五及第5章（§5.1–§5.2）：\t==8==

  - *（一）Spearman 等级相关检验与 Glejser 交叉印证*
    - 代入 \\(n = 15,\\; \\sum d_i^2 = 128\\)：
    $$\\begin{aligned} r_s &= 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)} = 1 - \\frac{6 \\times 128}{15 \\times 224} \\\\ &= 1 - \\frac{768}{3360} \\approx 0.771429 \\end{aligned}$$
    - 计算 **t检验** 统计量（自由度 \\(n - 2 = 13\\)）：
    $$\\begin{aligned} t &= \\frac{r_s\\sqrt{n - 2}}{\\sqrt{1 - r_s^2}} = \\frac{0.771429 \\times \\sqrt{13}}{\\sqrt{1 - 0.771429^2}} \\\\ &= \\frac{2.781425}{0.636316} \\approx 4.3711 \\end{aligned}$$
    - 因 \\(|t| = 4.3711 > t_{0.025}(13) = 2.1604\\)，拒绝同方差原假设；同时 **Glejser 回归** 中销售收入系数为 **0.007801**（t=6.3398, p=0.0000），高度显著，双重证实存在显著**异方差性**（且 \\(|e_i|\\) 与 \\(X_i\\) 近似成正比）。

  - *（二）OLS 与 WLS 报告关键对比*
    - **斜率系数**：OLS 为 **0.012651**，WLS 为 **0.013169**，二者相差甚微（印证异方差下 OLS 仍**无偏**）。
    - **标准误与 t 值**：OLS 斜率标准误为 **0.003585**（t=3.5287），WLS 降至 **0.000369**（t=35.6490）；常数项也由不显著（p=0.8883）变为高度显著（p=0.0030）。

  - *（三）偏误方向结论（高频易错提示）*
    - 在本案例中，OLS **高估**了斜率标准误（偏误方向向上），印证异方差下标准误偏误方向无法事先预知。
    - 不可直接用 WLS 的 「Weighted R² = 0.9903」 与原 OLS 的 「R² = 0.4892」 比大小，须看 「Unweighted R² = 0.4882」。`
  },
  {
    id: 9,
    chapterId: 5,
    chapterTitle: '第五章 异方差性',
    question: '【WLS 同方差变换推导与权重选取】已知一元回归 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 存在异方差，且 \\(\\operatorname{Var}(u_i) = \\sigma^2 X_i^2\\)。请：\n（1）推导加权变换后的回归方程并证明新误差项满足同方差性；\n（2）对比若 \\(\\operatorname{Var}(u_i) = \\sigma^2 X_i\\) 时权重应如何选取，并写出 EViews 10 中执行 WLS 与 White 稳健标准误的操作步骤。',
    points: 5,
    keywords: ['加权最小二乘法', 'WLS', '同方差性', 'White稳健标准误', 'EViews'],
    answer: `- 根据第5章（§5.2）及 EViews 10 实操指南：\t==5==

  - *（一）确定权重并变换原方程*
    - 因 \\(\\sigma_i = \\sigma X_i\\)，应选择权重 \\(w_i = 1/X_i\\)（方程两边同除以 \\(X_i\\)）：
    $$\\frac{Y_i}{X_i} = \\beta_0 \\frac{1}{X_i} + \\beta_1 + \\frac{u_i}{X_i}$$
    - 注意：变换后原截距 \\(\\beta_0\\) 变成了变量 \\(1/X_i\\) 的斜率，原斜率 \\(\\beta_1\\) 变成了新常数项！

  - *（二）证明新误差项满足同方差性*
    - 记 \\(u_i^* = u_i / X_i\\)，计算其方差：
    $$\\begin{aligned} \\operatorname{Var}(u_i^*) &= \\operatorname{Var}\\left(\\frac{u_i}{X_i}\\right) = \\frac{1}{X_i^2}\\operatorname{Var}(u_i) \\\\ &= \\frac{\\sigma^2 X_i^2}{X_i^2} = \\sigma^2 = \\text{常数} \\end{aligned}$$
    - 新误差项方差恒为 \\(\\sigma^2\\)，彻底恢复同方差性，对其跑 OLS 即重新满足 BLUE。

  - *（三）常见权重速查与 EViews 10 实操*
    - 若 \\(\\operatorname{Var}(u_i) = \\sigma^2 X_i\\)，则标准差为 \\(\\sigma\\sqrt{X_i}\\)，应选权重 \\(w_i = 1/\\sqrt{X_i}\\)（两边同除以 \\(\\sqrt{X_i}\\)）。
    - **WLS 法**：方程估计窗口 → 「Options」 → 勾选 「Weight」 → 选 「Type: Inverse std. dev.」，或直接输入变换后方程 「ls (y/x) (1/x) c」。
    - **White 稳健标准误法**：方程窗口 → 「Options」 → 「Coefficient covariance matrix」 下拉选择 「Huber-White-Hinkley (HC1)」。`
  },

  // ==================== 第六章（2 题） ====================
  {
    id: 10,
    chapterId: 6,
    chapterTitle: '第六章 序列相关性（自相关）',
    question: '【2022–2023 期末真题：交通事故回归表 1–3 小题 + 基准组切换】1981M01–1989M12 月度数据（\\(n=108\\)）建立如下回归模型，完整 EViews 报告见下方表格：\n$$\\begin{aligned} PRCFAT_t &= \\beta_1 + \\beta_2 FEB_t + \\beta_3 MAR_t + \\dots + \\beta_{12} DEC_t \\\\ &\\quad + \\beta_{13} UNEM_t + u_t \\end{aligned}$$\n请解答：\n（1）指出基准组及期望致命事故率的理论表达式；\n（2）\\(UNEM=10\\) 时 10 月份估计值（保留 2 位小数）；\n（3）补全表格中的琥珀色空白项 a、b、c（保留 4 位小数）；\n（4）若模型(2)改为保留截距 \\(\\alpha_1\\)、省去 12 月 DEC（以 12 月为新基准组），求 \\(\\hat{\\alpha}_1\\)、\\(\\hat{\\alpha}_{11}\\)（OCT）、\\(\\hat{\\alpha}_{13}\\)（UNEM）（保留 4 位小数）。',
    points: 10,
    keywords: ['基准组', '换基准组', 't-Statistic', 'Adjusted R-squared', 'F-statistic'],
    eviewsTables: [
      {
        title: '图 1：交通事故 OLS 回归报告（1981M01–1989M12）',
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
    answer: `- 根据 2022–2023 期末真题图 1（共 \\(n=108\\)，11 个月份虚拟变量 + 1 个失业率，故 \\(k=12,\\; n-k-1=95\\)）：\t==10==

  - *（一）基准组及其期望致命事故率理论表达式*
    - 12 个月份中唯一被省略的是 1 月（JAN），故**基准组为 1 月份（JAN）**。
    - 令 「FEB=...=DEC=0」，得基准组理论表达式：
    $$E(PRCFAT_t \\mid JAN_t=1,\\; UNEM_t) = \\beta_1 + \\beta_{13}\\,UNEM_t$$

  - *（二）UNEM=10 时 10 月份估计值（保留 2 位小数）*
    - 10 月份取 「OCT=1」，其余月份虚拟变量全为 0，代入系数：
    $$\\begin{aligned} \\widehat{PRCFAT} &= 0.729122 + 0.114739 + 0.010225 \\times 10 \\\\ &= 0.946111 \\approx 0.95 \\end{aligned}$$

  - *（三）补全空白项 a、b、c（保留 4 位小数）*
    - $$a = t_{UNEM} = \\frac{0.010225}{0.003975} \\approx 2.5723$$
    - $$\\begin{aligned} b = \\bar{R}^2 &= 1 - (1 - 0.541818)\\times\\frac{107}{95} \\approx 0.4839 \\\\ c = F &= \\frac{0.541818 / 12}{0.458182 / 95} = \\frac{0.0451515}{0.0048230} \\approx 9.3618 \\end{aligned}$$

  - *（四）换基准组求 α̂₁、α̂₁₁、α̂₁₃（先算绝对高度，再减新基准组）*
    - 新截距（12 月绝对高度）：$$\\hat{\\alpha}_1 = 0.729122 + 0.019150 = 0.748272 \\approx 0.7483$$
    - 10 月相对 12 月差值：$$\\hat{\\alpha}_{11} = 0.114739 - 0.019150 = 0.095589 \\approx 0.0956$$
    - 失业率斜率不变：$$\\hat{\\alpha}_{13} = 0.010225 \\approx 0.0102$$
    - （反验：UNEM=10 时 10 月预测值 \\(0.748272 + 0.095589 + 0.102250 = 0.946111\\)，完全一致！）`
  },
  {
    id: 11,
    chapterId: 6,
    chapterTitle: '第六章 序列相关性（自相关）',
    question: '【2022–2023 期末真题：第 4、6、7 小题（DW 与 HAC 矫正）】承接交通事故案例（\\(n=108\\)，原回归 \\(DW=0.844303\\)，95% 置信度临界值 \\(d_L=1.42,\\; d_U=1.94\\)），残差辅助回归与矫正报告见下方两张 EViews 表。\n请解答：\n（1）执行 DW 检验并计算一阶自相关系数估计值 \\(\\hat{\\rho}\\)（保留 4 位小数），并与图 2 辅助回归结果相互印证；\n（2）说明图 3 采用的矫正方法名称及矫正前后的主要变化；\n（3）结合换基准组结果简述为什么改变基准组不会影响 DW 与 \\(R^2\\)。',
    points: 9,
    keywords: ['DW检验', '正自相关', 'HAC稳健标准误', 'Newey-West'],
    eviewsTables: [
      {
        title: '图 2：残差一阶辅助回归 ET ~ ET(-1)',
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
        title: '图 3：Newey-West HAC 稳健标准误矫正报告',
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
          ['Wald F-statistic', '8.876869 (p=0.0000)'],
        ],
      },
    ],
    answer: `- 根据 2022–2023 期末真题及第6章（§6.1–§6.2）：\t==9==

  - *（一）德宾-沃森（DW）检验与 ρ̂ 印证*
    - 假设：\\(H_0: \\rho = 0\\)（无一阶自相关）；\\(H_1: \\rho \\neq 0\\)。
    - 因 \\(DW = 0.844303 < d_L = 1.42\\)，落入正自相关拒绝域，**拒绝 \\(H_0\\)**，判定存在显著**一阶正自相关**。
    - 一阶自相关系数估计：$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.844303}{2} = 0.5778$$
    - 图 2 残差辅助回归给出 「ET(-1) = 0.569560」（t=7.2093, p=0.0000），与 DW 近似值 0.5778 高度一致，双重印证正自相关。

  - *（二）图 3 矫正方法与前后主要变化*
    - 矫正方法为 **HAC（Newey-West）稳健标准误**（Bartlett 核，固定带宽 5.0000）。
    - **保持不变**：所有回归系数（如 C=0.729122, UNEM=0.010225）、\\(R^2=0.541818\\)、\\(\\bar{R}^2=0.483943\\)、SSR=0.488077、DW=0.844303 与普通 F=9.361782。
    - **发生变化**：各变量 「Std. Error」、「t-Statistic」、「Prob.」 得到矫正（如 UNEM 的 t 值由 2.5723 修正为 2.4929、p 值由 0.0118 变为 0.0144），并新增稳健统计量 「Wald F-statistic = 8.876869」（p=0.000000）。

  - *（三）换基准组为何不改变 DW 与 R²*
    - 更换基准组只是对虚拟变量列做可逆线性重排，设计矩阵列空间完全不变，故每个样本的拟合值 \\(\\hat{Y}_t\\) 与残差 \\(e_t\\) 恒等不变，从而 \\(R^2\\)、\\(\\bar{R}^2\\)、SSR 与 DW 统计量均保持不变。`
  },

  // ==================== 第七章（1 题） ====================
  {
    id: 12,
    chapterId: 7,
    chapterTitle: '第七章 多重共线性',
    question: '【多重共线性 VIF 诊断 + 案例四消费收入财富先验合并】下表为《计量案例.doc》案例四中 10 个家庭的消费支出 \\(Y\\)、收入 \\(X_1\\) 与财富 \\(X_2\\) 截面数据：\n\n| 样本 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| 消费 \\(Y\\) | 70 | 65 | 90 | 95 | 110 | 115 | 120 | 140 | 155 | 150 |\n| 收入 \\(X_1\\) | 80 | 100 | 120 | 140 | 160 | 180 | 200 | 220 | 240 | 260 |\n| 财富 \\(X_2\\) | 810 | 1009 | 1273 | 1425 | 1633 | 1876 | 2052 | 2201 | 2435 | 2686 |\n\n二元回归显示整体 \\(R^2 \\approx 0.96\\)、\\(F\\) 高度显著，但 \\(X_1, X_2\\) 各自 \\(t\\) 检验均不显著且 \\(X_2\\) 符号为负；辅助回归 \\(X_2\\) 对 \\(X_1\\) 的可决系数高达 \\(R_2^2 \\approx 0.9979\\)。请解答：\n（1）计算方差膨胀因子 \\(VIF\\) 并诊断问题；\n（2）说明如何利用**先验信息**（假定 \\(\\beta_2 = 0.1\\beta_1\\)）合并变量并求解。',
    points: 6,
    keywords: ['多重共线性', '方差膨胀因子', 'VIF', '先验信息', '辅助回归'],
    answer: `- 根据《计量案例.doc》案例四及第7章（§7.1–§7.2）：\t==6==

  - *（一）综合症状与 VIF 定量诊断*
    - 整体 \\(R^2 \\approx 0.96\\) 很高、**F检验** 极显著，但单个解释变量 **t检验** 均不显著且财富系数符号为负（违背经济常识），呈现典型严重**多重共线性**特征。
    - 计算方差膨胀因子：$$VIF_2 = \\frac{1}{1 - R_2^2} = \\frac{1}{1 - 0.9979} \\approx 476.19 \\gg 10$$
    - 观察表格可见每期 \\(X_2 \\approx 10 X_1\\)，两变量近似完全线性相关，导致参数方差膨胀约 476 倍、标准误放大约 21.8 倍。

  - *（二）利用先验信息合并变量消除共线性*
    - 依据理论先验信息假定 \\(\\beta_2 = \\frac{1}{10}\\beta_1 = 0.1\\beta_1\\)，代入原方程 \\(Y_i = \\beta_0 + \\beta_1 X_{1i} + \\beta_2 X_{2i} + u_i\\)：
    $$Y_i = \\beta_0 + \\beta_1 (X_{1i} + 0.1 X_{2i}) + u_i = \\beta_0 + \\beta_1 Z_i + u_i$$
    - 构造合成变量 \\(Z_i = X_{1i} + 0.1 X_{2i}\\) 做一元 OLS 估计出 \\(\\hat{\\beta}_1\\)，再由 \\(\\hat{\\beta}_2 = 0.1\\hat{\\beta}_1\\) 反推出财富系数，彻底回避共线性干扰。

  - *（三）其他常用缓解手段*
    - 还可结合增大样本容量、将截面与时间序列信息融合、逐步回归或岭回归等方法（警惕随意删减核心变量引发**遗漏重要变量**偏误）。`
  },

  // ==================== 第八章（2 题） ====================
  {
    id: 13,
    chapterId: 8,
    chapterTitle: '第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）',
    question: '【2019–2020 期末真题第 2 题：完备虚拟变量与交互项】工资调查（\\(n=9799\\)）建立如下含虚拟变量与交互项的回归模型，完整 EViews 报告见下方表格：\n$$\\begin{aligned} wage_i &= \\gamma_1 + \\gamma_2 educ_i + \\gamma_3 exper_i + \\gamma_4 west_i + \\gamma_5 mid_i \\\\ &\\quad + \\gamma_6 south_i + \\gamma_7 black_i + \\gamma_8 female_i + \\gamma_9 black\\cdot female_i + v_i \\end{aligned}$$\n请回答：\n（1）基础组是谁？\n（2）东北、白人、男性且 \\(educ=14\\)、\\(exper=23\\) 的期望工资（保留 2 位小数）；\n（3）其余三区与东北的工资差及 5% 显著性；\n（4）性别与种族是否存在显著交互影响？',
    points: 10,
    keywords: ['虚拟变量', '基准组', '交互项', 'Prob.'],
    eviewsTables: [
      {
        title: '图 3：完备虚拟变量与交互项工资回归（Sample: 1 9799）',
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
    answer: `- 根据 2019–2020 期末真题图 3 及第8章（§8.3）：\t==10==

  - *（一）确定参照组（基础组）*
    - 地区省去东北（NORTHEAST），种族省去白人（WHITE），性别省去男性（MALE）。
    - 故不考虑定量变量时，基础组为：**东北地区、白人、男性**。

  - *（二）计算目标群体的期望工资（保留 2 位小数）*
    - 所有虚拟变量取 0，仅代入截距、「EDUC=14」 与 「EXPER=23」：
    $$\\begin{aligned} \\widehat{WAGE} &= -15.32428 + 2.619504 \\times 14 + 0.191707 \\times 23 \\\\ &= -15.32428 + 36.673056 + 4.409261 = 25.758037 \\approx 25.76 \\end{aligned}$$

  - *（三）其余三地区与东北的工资差及 5% 显著性检验*
    - **西部地区（WEST）**：高 **0.2918**，但 「Prob. = 0.5062 > 0.05」，**不显著**；
    - **中部地区（MID）**：低 **2.1747**，「Prob. = 0.0000 < 0.05」，**高度显著**；
    - **南部地区（SOUTH）**：低 **0.6816**，「Prob. = 0.0995 > 0.05」（在 10% 显著，但在 **5% 水平下不显著**）。

  - *（四）性别与种族的交互影响判定*
    - **存在显著交互影响**。交互项 「BLACK*FEMALE」 系数为 **3.260838**，「Prob. = 0.0012 < 0.05」（t=3.2286），在 1% 水平下高度显著异于 0；表明黑人女性相对白人男性的工资差距小于“黑人效应+女性效应”的简单相加。`
  },
  {
    id: 14,
    chapterId: 8,
    chapterTitle: '第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）',
    question: '【IV 工具变量一致性证明 + Koyck 分布滞后乘数推导】请分别完成：\n（1）用矩阵形式证明内生性下工具变量估计量 \\(\\hat{\\boldsymbol{\\beta}}_{IV} = (\\mathbf{Z}\'\\mathbf{X})^{-1}\\mathbf{Z}\'\\mathbf{Y}\\) 具有一致性；\n（2）对无限分布滞后模型 \\(Y_t = \\alpha + \\sum \\beta_0 \\lambda^i X_{t-i} + u_t\\) 进行 Koyck 变换推导，计算 \\(\\lambda=0.6,\\; \\beta_0=0.4\\) 时的短期与长期乘数，并指出变换后新误差项带来的两个问题。',
    points: 8,
    keywords: ['工具变量法', '一致性', '科伊克变换', '长期乘数', '内生性'],
    answer: `- 根据第8章（§8.1–§8.2），两道最核心推导一次打通：\t==8==

  - *（一）IV 估计量一致性证明（满足相关性 Σ_{ZX} 非奇异、外生性 plim(Z'u/n)=0）*
    - 将真实模型 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\) 代入：
    $$\\begin{aligned} \\hat{\\boldsymbol{\\beta}}_{IV} &= (\\mathbf{Z}'\\mathbf{X})^{-1}\\mathbf{Z}'(\\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}) \\\\ &= \\boldsymbol{\\beta} + \\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{X}\\right)^{-1}\\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{u}\\right) \\end{aligned}$$
    - 两边取概率极限（\\(n \\to \\infty\\)）：
    $$\\operatorname{plim}\\hat{\\boldsymbol{\\beta}}_{IV} = \\boldsymbol{\\beta} + \\Sigma_{ZX}^{-1} \\cdot \\mathbf{0} = \\boldsymbol{\\beta}$$
    - 故 **IV 估计量在大样本下一致**。

  - *（二）Koyck 错位相减推导*
    - ①：\\(Y_t = \\alpha + \\beta_0 X_t + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + u_t\\)；
    - ②（滞后乘 \\(\\lambda\\)）：\\(\\lambda Y_{t-1} = \\alpha\\lambda + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1}\\)。
    - ① − ② 移项得：
    $$\\begin{aligned} Y_t &= \\alpha(1-\\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t \\\\ v_t &= u_t - \\lambda u_{t-1} \\end{aligned}$$

  - *（三）短期与长期乘数计算（β₀=0.4, λ=0.6）*
    - **短期（即期）乘数**：\\(\\beta_0 = 0.4\\)。
    - **长期（总）乘数**：\\(\\frac{\\beta_0}{1 - \\lambda} = \\frac{0.4}{1 - 0.6} = 1.0\\)。

  - *（四）新误差项 v_t 的两大问题与对策*
    - ① 含 \\(u_t\\) 与 \\(u_{t-1}\\) 导致一阶 MA(1) **自相关**；② 与 \\(Y_{t-1}\\) 同期相关引发**内生性**。
    - 不可直接 OLS 或用 DW 检验，须改用**工具变量法**（如以 \\(X_{t-1}\\) 作 \\(Y_{t-1}\\) 的工具变量）。`
  }
];

export const TOTAL_HOMEWORK_QUESTIONS = homeworkQuestions.length;
export default homeworkQuestions;
