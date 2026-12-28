# 《计量经济学》期末复习控制台与全本高清讲义

![Version](https://img.shields.io/badge/version-2.0.0-2563eb)
![Updated](https://img.shields.io/badge/updated-2026--12--28-059669)
![Stack](https://img.shields.io/badge/React_18-Vite_6_%2B_TypeScript_%2B_KaTeX-0f766e)
![License](https://img.shields.io/badge/license-Private_Study-64748b)

面向西北农林科技大学《计量经济学》（白秀广教授第 1–8 章课堂体系与《计量案例.doc》）的期末复习控制台。项目同时提供**四维交互刷题与 100 分模拟考场**、**内置 15 节分章高清讲义（含 5 大经典案例，iframe 按需加载）**、**题卡与讲义纯净覆层手写批注（仅本地持久化）**、**单文件离线全书 Markdown 导出**与**全矢量高清 PDF**。

- 在线站点：[https://coolzs77.github.io/econometrics-study-console/](https://coolzs77.github.io/econometrics-study-console/)
- 5 大案例讲义直达：[cases.html](https://coolzs77.github.io/econometrics-study-console/handbook/sections/cases.html)
- 离线汇总：[docs/计量经济学_期末复习全书汇总.md](docs/计量经济学_期末复习全书汇总.md)（289 KB，4,993 行）
- 讲义静态源：[public/handbook/sections/](public/handbook/sections/)（15 个独立分章 HTML + 整本备用 `index.html` + 20 个 KaTeX `.woff2`）

---

## 核心功能

| 模块 | 内容规模 | 关键能力 |
| :--- | :--- | :--- |
| **全书速记** | 8 章 / 64 张 | 覆盖 §1.1–§8.4（含随机解释变量/IV、Koyck 变换、虚拟变量陷阱、伪回归），超长公式改为 `\begin{aligned}` 多行折行，支持四层级高亮与胶带遮挡背诵 |
| **平时作业与 EViews 10 专题** | 20 题 | 融入《计量案例.doc》5 大案例，含 7 题共 13 张完整原生矢量 `EViewsTableCard` 与多张 Markdown 三线表；支持纯净覆层手写批注 |
| **七大题型专项** | 238 题 | 名词解释 32、填空 40、单选 82（勘误第 1 章内生变量为 A）、**多选 38**（严格剔除超纲第 10 章联立方程题）、计算与读表 16（含 8 题 13 张 `EViewsTableCard`）、简答 24、综合证明与论述 6；单/多选作答与历史错题次数永久留存 |
| **100 分期末模考** | 32 题 / 120 分钟 | 严格按 `5×3(15) + 10×1(10) + 10×1(10) + 2×10(20) + 4道简答(6+6+6+7=25) + 1×20(20) = 100 分` 组卷 |
| **全本讲义（第 5 模式）** | 15 节分章 HTML | 默认按节加载（含新增 `cases.html` 5 大案例，合计 2,536 个预渲染 KaTeX 公式），支持 7 套纸张/字体主题实时同步（`HANDBOOK_THEME_SYNC`）、锚点直达、`F` 沉浸阅读与跨 `iframe` 手写批注联动 |
| **纯净覆层手写批注** | 全题卡 + 全 15 节讲义 | 基于 Pointer Events 与归一化相对坐标 `(rx, ry)` + `ResizeObserver` 重绘，支持细/中画笔、荧光高亮、橡皮擦、5 色墨水、撤销与清空，按 `econ_stylus_v1:*` 仅存本机 `localStorage` |

---

## 实机界面演示

| 计算/读表题（正文级排版 + 矢量 EViews 表） | 多选题专项（提交判分 + 错题留存） |
| :---: | :---: |
| ![计算题 #2 矢量 EViews 表](docs/images/v2_calc_q2_eviews_1440.png) | ![多选题判分与错题统计](docs/images/v2_multi_graded_1440.png) |

| 题卡手写批注（画笔 + 荧光高亮） | 全本讲义 5 大案例（跨 iframe 批注） |
| :---: | :---: |
| ![题卡手写批注](docs/images/v2_card_stylus_active_1440.png) | ![cases.html 跨 iframe 手写批注](docs/images/v2_cases_stylus_1440.png) |

| 平时作业 #12（双张 EViews 表） | 移动端 375×812（归一化笔迹缩放） |
| :---: | :---: |
| ![作业 #12 双 EViews 表](docs/images/v2_hw_q12_eviews_1440.png) | ![移动端 375px 自适应与笔迹缩放](docs/images/v2_mobile_cases_ink_375.png) |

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
3. **分章序号提示差异**：新增 `cases.html` 在外层工具栏分组（`HandbookCanvas`）中排在第二卷第 `12 / 15` 节，而静态 HTML 页头右上角保留了构建时的顺序号 `15 / 15`，不影响阅读、跳转与锚点定位。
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
| `v2.0.0` | 2026-12-28 | 题库扩充至 64 速记 / 20 作业（融入《计量案例.doc》5 大案例，7 题 13 张 `EViewsTableCard`）/ 32 名解 / 40 填空 / 82 单选（勘误第 1 章内生变量为 A）/ **38 多选**（剔除第 10 章超纲题）/ 16 计算（8 题 13 张 `EViewsTableCard`）/ 24 简答 / 6 论述；长公式改为 `\begin{aligned}` 折行；新增 `cases.html`（共 15 节分章讲义，2,536 个静态 KaTeX 公式）；上线题卡与讲义纯净覆层手写批注（`StylusOverlay`，归一化坐标本地持久化）；修复 `EViewsTableCard` 挖空徽章匹配 `a (____)` 失效问题；更新双轨文档与全套测试套件。 |
| `v1.1.0` | 2026-12-25 | 「全本讲义」改为 14 个分章独立 HTML（默认按章加载，首屏更轻），外层改为单行无横滚工具栏（自定义分组下拉 + 上/下一节 + 整本/沉浸/打印/新窗口）；整本版保留作为备用。 |
| `v1.0.0` | 2026-12-25 | 首个完整版本发布：完成 8 章 64 张速记卡、16 道作业与 EViews 10 专题、152 道六大题型专项题库、100 分模考引擎、第 5 主模式「全本讲义」iframe 融合（2,412 个 KaTeX 公式 + 7 套主题同步 + 锚点直达）、离线 Markdown 汇总导出、122 页全矢量 PDF 与 42 条中文书签、双端真机验收与自动化测试套件。 |
