# 《计量经济学》期末复习控制台与全本高清讲义

![Version](https://img.shields.io/badge/version-1.1.0-2563eb)
![Updated](https://img.shields.io/badge/updated-2026--12--25-059669)
![Stack](https://img.shields.io/badge/React_18-Vite_6_%2B_TypeScript_%2B_KaTeX-0f766e)
![License](https://img.shields.io/badge/license-Private_Study-64748b)

面向西北农林科技大学《计量经济学》（白秀广教授第 1–8 章课堂体系）的期末复习控制台。项目同时提供**四维交互刷题与 100 分模拟考场**、**内置全本零基础高清讲义（iframe 按需加载，主包体积 0 KB 增加）**、**单文件离线全书 Markdown 导出**与**全矢量高清 PDF**。

- 在线站点：[https://coolzs77.github.io/econometrics-study-console/](https://coolzs77.github.io/econometrics-study-console/)
- 离线汇总：[docs/计量经济学_期末复习全书汇总.md](docs/计量经济学_期末复习全书汇总.md)（215 KB，3,430 行）
- 讲义静态源：[public/handbook/index.html](public/handbook/index.html)（含 `public/handbook/fonts/` 20 个 KaTeX `.woff2`）

---

## 核心功能

| 模块 | 内容规模 | 关键能力 |
| :--- | :--- | :--- |
| **全书速记** | 8 章 / 64 张（226 点） | 覆盖 §1.1–§8.4（含随机解释变量/IV、Koyck 变换、虚拟变量陷阱、伪回归），支持四层级高亮与胶带遮挡背诵 |
| **平时作业与 EViews 10 专题** | 16 题 | 含核心证明、2019–2020 工资二次项与虚拟变量、2022–2023 交通事故回归表与 DW/HAC 矫正、第 15 周四大违背假定对比表 |
| **六大题型专项** | 152 题 | 名词解释 24、填空 40、单选 50、计算与读表 12、简答 20、综合证明与论述 6；单选作答与历史错题次数永久留存 |
| **100 分期末模考** | 32 题 / 120 分钟 | 严格按 `5×3(15) + 10×1(10) + 10×1(10) + 2×10(20) + 4道简答(6+6+6+7=25) + 1×20(20) = 100 分` 组卷 |
| **全本讲义（第 5 模式）** | 三卷 / 122 页矢量源 | 按需 `iframe` 加载 `handbook/index.html`（2,412 个 KaTeX 预渲染公式），支持 7 套纸张/字体主题实时同步（`ECON_THEME_SYNC`）、章节锚点直达、全文检索与 `F` 沉浸阅读 |

---

## 系统架构与数据流转

```mermaid
flowchart LR
    Src["课程原始资料<br/>白秀广教授第 1–8 章体系<br/>+ 复习题一/试题一至九<br/>+ 2019–2020 / 2022–2023 真题"] --> Data["单一数据源 src/data/*<br/>64速记 / 16专题 / 152专项 / 100分模考"]
    Src --> Handbook["三卷全本高清 HTML 构建<br/>2,412 个静态 KaTeX 公式<br/>(零运行时公式闪烁)"]

    Data --> Web["React 18 + Vite 6 + KaTeX<br/>实体纸张复习控制台"]
    Data --> Export["scripts/export_review_md.ts<br/>docs/计量经济学_期末复习全书汇总.md"]
    Handbook --> Static["public/handbook/index.html<br/>+ fonts/*.woff2 (20 个)"]
    Handbook --> PDF["Chrome Headless 导出<br/>+ pymupdf 42 条三级中文书签<br/>(122 页全矢量 PDF)"]

    Static -->|按需 iframe + postMessage 主题同步| Web
    Web --> Sync["localStorage 持久化<br/>+ ECON: 离线同步码<br/>+ dweet.cc 云端同步"]
```

---

## 诚实边界与已知说明

1. **云端同步服务边界**：`syncService.ts` 使用公共免鉴权 KV 服务 `dweet.cc`（`application/x-www-form-urlencoded`），通过 `econ_v1_` + SHA-256 哈希映射键名并做了写入回读校验。公共服务不保证长期 SLA，且不具备服务端账户密码鉴权，建议重要进度定期复制 `ECON:` 离线同步码本地留存。
2. **原题库历史排版遗留**：第三卷（`econ_final.html`）完整保留了原题库内容。其中原 PDF/OCR 源第 59 页广义差分公式存在历史笔误（`0.60.6` 与 `DEBT_{T-1}`），为保持与原题文本一致未做静默改写；第二卷专题 B（`#type6` / `#type8`）与题库 `src/data/` 均已使用正确步骤与数值（如 2022–2023 第 4 题换基准组：`0.7483`、`0.0956`、`0.0102`）。
3. **跨源打印行为**：`HandbookCanvas` 中的“打印/存 PDF”按钮在同源托管（含 GitHub Pages 与本地预览）下可直接调起讲义 `iframe` 打印；若被嵌入异源环境则会回退为新窗口打开打印。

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
| `v1.1.0` | 2026-12-25 | 「全本讲义」改为 14 个分章独立 HTML（默认按章加载，首屏更轻），外层改为单行无横滚工具栏（自定义分组下拉 + 上/下一节 + 整本/沉浸/打印/新窗口）；整本版保留作为备用。 |
| `v1.0.0` | 2026-12-25 | 首个完整版本发布：完成 8 章 64 张速记卡、16 道作业与 EViews 10 专题、152 道六大题型专项题库、100 分模考引擎、第 5 主模式「全本讲义」iframe 融合（2,412 个 KaTeX 公式 + 7 套主题同步 + 锚点直达）、离线 Markdown 汇总导出、122 页全矢量 PDF 与 42 条中文书签、双端真机验收与自动化测试套件。 |
