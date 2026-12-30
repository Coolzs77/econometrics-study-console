# 《计量经济学》期末复习控制台与全本高清讲义

![Version](https://img.shields.io/badge/version-2.5.0-2563eb)
![Updated](https://img.shields.io/badge/updated-2026--12--30-059669)
![Stack](https://img.shields.io/badge/React_18-Vite_6_%2B_TypeScript_%2B_KaTeX-0f766e)
![License](https://img.shields.io/badge/license-Private_Study-64748b)

面向西北农林科技大学《计量经济学》（白秀广教授第 1–8 章课堂体系与《计量案例.doc》）的期末复习控制台。项目同时提供**四维交互刷题与 100 分模拟考场**、**内置 15 节分章高清讲义（含 5 大经典案例，iframe 按需加载）**、**题卡与讲义纯净覆层手写批注（仅本地持久化）**、**单文件离线全书 Markdown 导出**与**全矢量高清 PDF**。

- 在线站点：[https://coolzs77.github.io/econometrics-study-console/](https://coolzs77.github.io/econometrics-study-console/)
- 5 大案例讲义直达：[cases.html](https://coolzs77.github.io/econometrics-study-console/handbook/sections/cases.html)
- 离线汇总：[docs/计量经济学_期末复习全书汇总.md](docs/计量经济学_期末复习全书汇总.md)（277 KB，4,810 行）
- 讲义静态源：[public/handbook/sections/](public/handbook/sections/)（15 个独立分章 HTML + 整本备用 `index.html` + 20 个 KaTeX `.woff2`）

---

## 核心功能

| 模块 | 内容规模 | 关键能力 |
| :--- | :--- | :--- |
| **全书速记** | 8 章 / 64 张 | 覆盖 §1.1–§8.4（含随机解释变量/IV、Koyck 变换、虚拟变量陷阱、伪回归），超长公式改为 `\begin{aligned}` 多行折行，支持四层级高亮与胶带遮挡背诵 |
| **平时作业与 EViews 10 专题** | 14 题（每章 1–2 道示范题） | 精简重构为最具代表性的 14 道章节示范题（`1/2/2/2/2/2/1/2`），覆盖手算 OLS、BLUE 证明、受约束 F/Chow 检验、2019–2020 真题、2022–2023 交通事故、案例二/四/五与 IV/Koyck；含 6 题 11 张完整原生矢量 `EViewsTableCard` 与多张 Markdown 三线表；支持纯净覆层手写批注 |
| **七大题型专项** | 238 题 | 名词解释 32、填空 40、单选 82（勘误第 1 章内生变量为 A）、**多选 38**（剔除超纲第 10 章联立方程题）、计算与读表 16（含 8 题 13 张 `EViewsTableCard`）、简答 24、综合证明与论述 6；全量标注 **`历年真题 / 老师题库 / 老师案例 / 教材核心`** 四类来源筛选，统一为 `1. 题目主干` 卷面排版，支持**「单题 / 整卷」切换**与**防剧透「考场模式」** |
| **100 分期末模考** | 32 题 / 120 分钟 | 严格按 `5×3(15) + 10×1(10) + 10×1(10) + 2×10(20) + 4道简答(6+6+6+7=25) + 1×20(20) = 100 分` 组卷；顶部新增「返回模考封面」（暂存草稿返回/放弃重置），左上角 Logo 可一键返回控制台首页；全站 `0` 原生 `<select>` |
| **全本讲义（第 5 模式）** | 15 节分章 HTML + 整本 | 按节加载，采用 **Style 1（舒展纸感版 + 两级公式排版 + 十色语义高亮）**：`15.2px` / `1.98` 倍行高，**彻底去除绿底公式卡片**，全书 138 条独立公式中 **118 条普通/推导式完全素颜居中（`.eq-plain`），仅精选 20 条核心必背公式（14.5%）套紧贴 `1px` 细框（`.eq-key`）**；保留 KaTeX `0.19.1` 预渲染零损耗、7 套纸张/字体主题、暗色模式、纯矢量 `<svg>` 手写批注与锚点直达 |
| **纯净覆层手写批注** | 全题卡 + 全 15 节讲义 | 讲义使用矢量 `<svg viewBox="0 0 1000 1000">`，题卡使用被动贴合 `StylusOverlay`（不写死行内 `style.height`），均支持细/中画笔、荧光高亮、橡皮擦、5 色墨水、撤销与清空，按 `econ_stylus_v1:*` 仅存本机 `localStorage` |

---

## 实机界面演示

| 控制台全本讲义（Style 1 + 方案 1 顶栏） | 第一章绪论（十色高亮图例展开 · 暖纸主题） |
| :---: | :---: |
| ![控制台全本讲义 Style 1](docs/images/v22_console_handbook_1440.png) | ![第一章 Style 1 与十色图例](docs/images/v22_handbook_style1_ch1_1440.png) |

| 第二章一元回归（两级公式：普通素颜 vs 紧贴细框） | 第二章暗色模式（两级公式高对比） |
| :---: | :---: |
| ![第二章两级公式亮色](docs/images/v22_handbook_style1_ch2_1440.png) | ![第二章两级公式暗色](docs/images/v22_handbook_style1_dark_1440.png) |

| 题型专项（L4 单行顶栏 + 来源筛选） | 期末模考（顶部「返回模考封面」+ 零原生 `<select>`） |
| :---: | :---: |
| ![题型专项 L4 单行顶栏](docs/images/v22_l4_practice_desktop.png) | ![期末模考返回封面](docs/images/v21_mock_testing_return_1440.png) |

---

## 系统架构与数据流转

```mermaid
flowchart LR
    Src["课程原始资料<br/>白秀广教授第 1–8 章体系<br/>+ 复习题/试题一至九 + 真题<br/>+ 《计量案例.doc》5 大案例"] --> Data["单一数据源 src/data/*<br/>64速记 / 20作业 / 238专项 / 100分模考"]
    Src --> Handbook["15 节分章 HTML + 整本备用<br/>2,536 个静态 KaTeX 公式<br/>(零运行时公式闪烁)"]

    Data --> Web["React 18 + Vite 6 + KaTeX<br/>EViewsTableCard + StylusOverlay"]
    Data --> Export["scripts/export_review_md.ts<br/>docs/计量经济学_期末复习全书汇总.md"]
    Handbook --> Static["public/handbook/sections/*.html<br/>+ index.html + fonts/*.woff2 (20 个)"]

    Static -->|按需 iframe + postMessage 主题/批注联动| Web
    Web --> Sync["localStorage 持久化<br/>+ ECON: 离线同步码<br/>+ dweet.cc 云端同步<br/>(手写笔迹仅本地存储)"]
```

---

## 诚实边界与已知说明

1. **云端同步服务边界**：`syncService.ts` 使用公共免鉴权 KV 服务 `dweet.cc`（`application/x-www-form-urlencoded`），通过 `econ_v1_` + SHA-256 哈希映射键名并做了写入回读校验。公共服务不保证长期 SLA，建议重要进度定期复制 `ECON:` 离线同步码本地留存。手写批注数据（`econ_stylus_v1:*`）为避免超出公共 KV 容量，仅保存在本机浏览器 `localStorage`，不参与云端同步。
2. **原题库历史排版遗留**：第三卷（`bank-quizzes.html`）完整保留了原题库文本；`src/data/` 与第二卷专题 B（`#type6` / `#type8`）已修正广义差分笔误与 2022–2023 第 4 题换基准组数值（`0.7483`、`0.0956`、`0.0102`），并勘误第 1 章“内生变量”单选题答案为 `A`。
3. **分章序号一致**：v2.1 已校准 `types.html`（`11/15`）、`cases.html`（`12/15`）、`bank-summary.html`（`13/15`）、`bank-quizzes.html`（`14/15`）、`bank-finals.html`（`15/15`）的静态页头与上下节跳转，与外层工具栏完全一致。
4. **跨源打印行为**：`HandbookCanvas` 中的“打印”按钮在同源托管（含 GitHub Pages 与本地预览）下可直接调起讲义 `iframe` 打印；异源环境会自动回退为新窗口打开打印。

---

## 快速上手与校验命令

```powershell
# 安装依赖
npm install

# 本地开发
npm run dev

# 导出单文件离线 Markdown 全书汇总
npm run export:md

# 运行完整类型检查、数据/层级/UI/架构校验与生产构建
npx tsc --noEmit
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build

# 部署到 GitHub Pages（需本机 git credential manager 已保存 github.com 凭据）
npm run deploy
```

---

## 📝 更新日志 (Changelog)

| 版本 | 日期 | 变更摘要 |
| :--- | :--- | :--- |
| `v2.5.0` | 2026-12-30 | **讲义上线划词批注系统（2. 右侧眉批纸 + 柔彩 Mildliner 亮/暗双态 5 色）**：支持跨行内 KaTeX 公式等高划词、纯 SVG 图标暖纸工具条（荧光笔/实下划线/双下划线/波浪线/圆角细框/眉批/复制）、零位移标记（`text-decoration` / `box-shadow` / 零宽角标）、无边框单一纸面输入框（`Ctrl+↵` 保存 / `Esc` 取消）、宽屏右侧章节化眉批纸（`>=1020px`，无眉批时自动隐藏保持原居中排版；窄屏折叠为角标）、按章节分组抽屉与 Markdown 导出；控制台工具栏新增「划词」按钮并与手写批注层互斥共存，`localStorage` 按课程与章节隔离持久化。 |
| `v2.4.0` | 2026-12-30 | **去重合并手账纸张为 9 套全局纸张质感，并打通顶部「正文字号」实时控制讲义字体大小**：将 `hobonichi`（18px 暖灰微格）与 `washi`（32px 暖棕横线）去重并入 `PAPER_THEMES`（`minimal`/`mildliner` 白纸归入 `default` 极简白纸），同步支持主控制台与讲义（含整本及暗色模式）；打通 `App.tsx → HandbookCanvas → postMessage → handbook-themes.js` 字号同步链路（`14–24px` 映射为 `12.2–22.2px`，默认 `17→15.2px`），并在独立新窗口通过 `study_handbook_fontsize_v1` 持久化。 |
| `v2.3.1` | 2026-12-30 | **彻底解绑讲义 5 套配色风格与顶部 7 套纸张质感 / 7 套阅读字体**：移除 `handbook-themes.css` 对 `--hb-bg` / `--hb-page` / `--hb-paper-pattern` / `--hb-font` / `font-family` 的覆盖，让 `data-paper`（7 纸张）与 `data-font`（7 字体）和 `data-hb-theme`（5 配色装饰：`hobonichi` 默认 / `washi` / `minimal` 红绿蓝三色 / `mildliner` / `classic10`）支持任意正交组合；在 `verify_suite.mjs` 新增防耦合断言并通过 Chrome 实测。 |
| `v2.3.0` | 2026-12-30 | 全本讲义上线 **5 套可切换主题**（工具栏新增「主题」下拉按钮 + 独立新窗口悬浮钮，默认 `ほぼ日方格`）：完整还原图二 `hobonichi`（18px 暖米方格 + 砖红点缀 + 暖粉边注）与图一 `washi`（32px 横线纸 + 顶部条纹胶带 + 贴胶黄便利贴），升级 `minimal` 为严格红/绿/蓝三色学术风，并保留 `mildliner`（5色）与 `classic10`（10色 + 原版 7 纸张联动）；同步适配暗色模式、动态图例与打印洁白模式，保持 Scheme 1 两级紧贴细框公式与 375px 零溢出。 |
| `v2.2.1` | 2026-12-30 | 根据阅读反馈彻底去除绿底 `.formula-card`，上线**两级公式排版（Scheme 1 紧贴细框）**：118 条普通/推导式保持 `.eq-plain` 无框无底素颜居中，仅精选 20 条核心必背公式（14.5%）套用 `.eq-key` 贴合公式宽度的 `1px` 细框（移动端自适应全宽），同步更新折叠图例、`verify_suite.mjs` 与双端 Chrome 实测。 |
| `v2.2.0` | 2026-12-30 | 按最新 `course-study-console` 规范将全部 15 节分章讲义与整本 `index.html` 升级为 **Style 1（舒展纸感版 + 十色语义高亮法则）**：保留 KaTeX `0.19.1` 预渲染公式（全量零损耗）、7 套纸张/字体主题、暗色模式、纯矢量 EViews 表与纯矢量 `<svg>` 手写批注；移除所有旧版彩虹卡片与 `hl-y`/`hl-r`，补齐可折叠十色图例、`.sec-head` 无重复编号标题、`.intuition-note`/`.errata-note` 克制边注、可折叠推导块、三线学术表及第三章例题独立分区；巩固方案 1 活页文具控件与 L4 单行全合一题卡头；强化 `verify_suite.mjs` 并完成双端 Chrome 实测。 |
| `v2.1.0` | 2026-12-28 | 将 15 节讲义与整本/离线 HTML 手写批注层重构为纯矢量 `<svg>`（消除 `bank-summary.html` 窄宽切换 `3,013px` 空白尾与 `bank-quizzes.html` 超 `32,767px` 画布丢块），校准后 5 节页码与导航链；修复 `StylusOverlay.tsx` 行内尺寸写死；期末模考新增「返回模考封面」（暂存草稿/放弃重置）与 Logo 一键回首页，并替换 5 处原生 `<select>`；平时作业精选为 14 道每章示范题（`1/2/2/2/2/2/1/2`，6 题 11 张 `EViewsTableCard`）；全 238 道专项题补齐 `历年真题 / 老师题库 / 老师案例 / 教材核心` 来源筛选（修复 43 条末尾截断标签并彻底移除「源自全书速记」），统一为 `1. 题目主干` 并上线「单题 / 整卷」视图切换与防剧透「考场模式」；修复 `MathText` 内联 `**粗体**` 星号原样显示。 |
| `v2.0.0` | 2026-12-28 | 题库扩充至 64 速记 / 20 作业（融入《计量案例.doc》5 大案例，7 题 13 张 `EViewsTableCard`）/ 32 名解 / 40 填空 / 82 单选（勘误第 1 章内生变量为 A）/ **38 多选**（剔除第 10 章超纲题）/ 16 计算（8 题 13 张 `EViewsTableCard`）/ 24 简答 / 6 论述；长公式改为 `\begin{aligned}` 折行；新增 `cases.html`（共 15 节分章讲义，2,536 个静态 KaTeX 公式）；上线题卡与讲义纯净覆层手写批注（`StylusOverlay`，归一化坐标本地持久化）；修复 `EViewsTableCard` 挖空徽章匹配 `a (____)` 失效问题；更新双轨文档与全套测试套件。 |
| `v1.1.0` | 2026-12-25 | 「全本讲义」改为 14 个分章独立 HTML（默认按章加载，首屏更轻），外层改为单行无横滚工具栏（自定义分组下拉 + 上/下一节 + 整本/沉浸/打印/新窗口）；整本版保留作为备用。 |
| `v1.0.0` | 2026-12-25 | 首个完整版本发布：完成 8 章 64 张速记卡、16 道作业与 EViews 10 专题、152 道六大题型专项题库、100 分模考引擎、第 5 主模式「全本讲义」iframe 融合（2,412 个 KaTeX 公式 + 7 套主题同步 + 锚点直达）、离线 Markdown 汇总导出、122 页全矢量 PDF 与 42 条中文书签、双端真机验收与自动化测试套件。 |
