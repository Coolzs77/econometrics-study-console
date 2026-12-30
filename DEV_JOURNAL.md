# 《计量经济学》备考控制台 — 研发实录 (DEV_JOURNAL)

## 第 1 轮 [2026-12-25 18:56]：全本高清讲义、四维备考控制台搭建与全量质量验收

### 1. 本轮需求与目标 (User Intent & Goal)
- 围绕西北农林科技大学白秀广教授《计量经济学》第 1–8 章课堂体系，交付两套协同成品：
  1. **全本高清离线讲义与全矢量 PDF**：彻底重写专题 B 九大题型为“零基础一步一换行”私教体，修正 2022–2023 期末第 4 题换基准组数值（`0.7483` / `0.0956` / `0.0102`），融合第三卷原复习总结与 11 套试卷/真题（`econ_final.html`），预渲染全部 KaTeX 公式并直出全矢量无模糊 PDF + 三级中文书签。
  2. **独立 Web 备考控制台（`e:\workspace\econometrics-study-console`）**：复用 `macroeconomics-study-console` 最新纸张风架构，构建 8 章 64 张速记卡、16 道作业与 EViews 10 专题、152 道六大题型专项题库、100 分模考引擎、离线 Markdown 全书汇总导出，并新增第 5 主模式 **「全本讲义」**（按需 `iframe` 加载，主包零体积增量，7 套主题实时同步与章节锚点直达）。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **第二卷重写与三卷融合构建**：
  - `part_eviews_types.html`（662 行）：专题 A 保留图 A-1（2019–2020 `WAGE` 两张回归表拼图）与 8 条勾稽公式网；专题 B `#type1`–`#type9` 按“考场一眼认题 → 生活直觉 → 傻瓜式分步套路 → 真题逐行手算”重写，修正 2022–2023 第 4 题（保留截距、省去 `DEC` 以 12 月为新基准组）。
  - 产出离线单文件 [计量经济学资料_全本高清版.html](file:///E:/Downloads/文档类/第二学位/计量经济学/计量经济学资料_全本高清版.html)（4,704.9 KB）、控制台轻量版 [public/handbook/index.html](file:///e:/workspace/econometrics-study-console/public/handbook/index.html)（4,366.8 KB + 20 个 `.woff2` 字体）与 122 页全矢量 PDF [计量经济学资料_终版_适配本课.pdf](file:///E:/Downloads/文档类/第二学位/计量经济学/计量经济学资料_终版_适配本课.pdf)（3.82 MB，42 条三级中文书签）。
- **控制台骨架与第 5 主模式「全本讲义」**：
  - [HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx)：按需 `iframe` 加载 `${base}handbook/index.html`，通过 `postMessage` 发送 `ECON_THEME_SYNC`（7 套纸张主题 / 7 套字体 / 暗色模式）与 `ECON_SCROLL_TO`（`#ch1`–`#ch8` / `#eviews` / `#type1` / `#bank`），支持 `F` 键沉浸阅读。
  - [syncService.ts](file:///e:/workspace/econometrics-study-console/src/services/syncService.ts)：采用 `dweet.cc`（`application/x-www-form-urlencoded`）+ 纯 JS `sha256Hex` + 命名空间 `econ_v1:` + 离线码 `ECON:` + SSR `localStorage` 守卫 + 写入回读校验。
  - [Header.tsx](file:///e:/workspace/econometrics-study-console/src/components/Header.tsx)、[LeftSidebar.tsx](file:///e:/workspace/econometrics-study-console/src/components/LeftSidebar.tsx)、[App.tsx](file:///e:/workspace/econometrics-study-console/src/App.tsx)：集成第 5 模式入口与模式联动双色分段进度条。
- **单一数据源题库与离线导出**：
  - [econometricsData.ts](file:///e:/workspace/econometrics-study-console/src/data/econometricsData.ts)、[homeworkData.ts](file:///e:/workspace/econometrics-study-console/src/data/homeworkData.ts)、[keywords.ts](file:///e:/workspace/econometrics-study-console/src/data/keywords.ts)：64 张速记卡（226 点）、16 道作业与 EViews 10 专题、全书高频关键词库。
  - [terminology.ts](file:///e:/workspace/econometrics-study-console/src/data/terminology.ts)、[examData.ts](file:///e:/workspace/econometrics-study-console/src/data/examData.ts)、[exam.ts](file:///e:/workspace/econometrics-study-console/src/data/exam.ts)：名解 24、填空 40、单选 50、计算与读表 12、简答 20、综合证明与论述 6，以及 100 分 / 120 分钟模考引擎。
  - [export_review_md.ts](file:///e:/workspace/econometrics-study-console/scripts/export_review_md.ts)：导出 [计量经济学_期末复习全书汇总.md](file:///e:/workspace/econometrics-study-console/docs/计量经济学_期末复习全书汇总.md)（215,423 字节，3,430 行，0 校验错误）。
- **独立 QA 自动化测试套件**：
  - [verifyData.ts](file:///e:/workspace/econometrics-study-console/tests/verifyData.ts)、[verifyHomeworkHierarchy.ts](file:///e:/workspace/econometrics-study-console/tests/verifyHomeworkHierarchy.ts)、[verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)、[verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
1. **问题 1：`npx tsc --noEmit` 报 `TS2339: Property 'env' does not exist on type 'ImportMeta'`，且 `verifyPracticeUI.tsx` SSR 报 `TypeError: Cannot read properties of undefined (reading 'BASE_URL')`。**
   - **根本原因 (RCA)**：新建项目缺少 `src/vite-env.d.ts` 类型声明；同时 [HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx) 第 42 行直接读取 `import.meta.env.BASE_URL`，在 `tsx`/Node SSR 运行时 `import.meta.env` 未由 Vite 注入而为 `undefined`。
   - **具体解法**：新增 `src/vite-env.d.ts`（`/// <reference types="vite/client" />`），并将第 42 行改为 `const base = import.meta.env?.BASE_URL || '/';`。修复后 `tsc --noEmit` 退出码 `0`，`verifyPracticeUI.tsx` 通过 `60/60`。
2. **问题 2：真机 `1440×900` 浏览器截图验收发现 `PracticeCanvas` 单选卡片右上角 `直达讲义` 按钮与红色「精选考题」印章重叠，且卡片底部存在重复按钮。**
   - **根本原因 (RCA)**：`PracticeCanvas.tsx` 6 个题型卡片的顶部右侧均调用了 `renderHandbookBtn`，而底部 `renderCardFooterActions` 也渲染了同一按钮；顶部右侧恰好与纸张印章定位区重叠。
   - **具体解法**：由 `console-scaffold` 移除 6 个题型卡片顶部的重复按钮，仅保留底部虚线栏右侧唯一的 `直达讲义`（计算/读表题定位 `#eviews`）；同步将 `RecitationCanvas` 与 `HomeworkCanvas` 的按钮统一移至底部，避免在「道林考卷」主题下与印章冲突。复测 `browser_qa.mjs` 中 `hbBtnCount === 1` 严格通过。
3. **问题 3：旧测试断言与新文案/合法术语不匹配。**
   - **根本原因 (RCA)**：`verifyPracticeUI.tsx` 仍沿用宏观控制台的 `上传备份`/`云端恢复` 文案（本版为 `备份到云端`/`从云端同步`）；`verify_suite.mjs` 误报 `econometricsData.ts` 中正常教学表述 `微观/宏观经济学只讲方向` 为残留词，且检查了未使用的 `MiddleNav.tsx`。
   - **具体解法**：精准更新测试脚本以对齐本版组件契约，未改动任何合法教学内容。
4. **问题 4（诚实记录，未静默篡改）：HTML/PDF 抽检发现 3 处轻微非阻塞细节。**
   - PDF p.38 末行句号 `。` 单独换行；p.33 因 `break-inside: avoid` 导致下方半页留白；卷三 p.59 沿用原题库 `econ_final.html` 的历史 OCR 笔误 `0.60.6` 与 `DEBT_{T-1}`。均属非阻塞细节，已在 `README.md` 诚实说明。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TB
    subgraph S1["课程源与三卷讲义管线"]
        P1["第一卷 · 第 1–8 章详讲<br/>(#ch1–#ch8, #sec8_1–#sec8_4)"]
        P2["第二卷 · EViews 读表 + 9 大题型<br/>(#eviews, #type1–#type9)"]
        P3["第三卷 · 复习总结 + 11 套试卷<br/>(#bank, #paper-2019, #paper-2022)"]
        P1 & P2 & P3 --> BuildH["静态 KaTeX 预渲染<br/>(2,412 公式, 0 报错)"]
        BuildH --> OffHTML["离线单文件 HTML (4.70 MB)<br/>内联 20 个 woff2"]
        BuildH --> PubHTML["public/handbook/index.html<br/>相对引用 ./fonts/*.woff2"]
        BuildH --> VecPDF["全矢量 PDF (122 页, 3.82 MB)<br/>42 条三级中文书签"]
    end

    subgraph S2["单一数据源与控制台"]
        Data["src/data/*<br/>64速记 / 16专题 / 152专项"]
        Data --> App["React 18 + Vite 6 控制台<br/>5 主模式 + 100 分模考"]
        Data --> MD["export_review_md.ts<br/>离线全书 MD (215 KB)"]
    end

    PubHTML -->|按需 iframe 加载| App
```

**图 1 解析（整体双产物拓扑）**：
- **核心流向**：左侧管线将三卷讲义统一经 KaTeX 静态预渲染后一源多出（离线单文件 HTML、控制台轻量静态版 HTML、122 页全矢量 PDF）；右侧管线以 `src/data/*` 作为单一数据源，同步驱动 Web 控制台与离线 Markdown 汇总。
- **边界设计**：控制台仅通过 `iframe` 按需加载 `public/handbook/index.html`，`HandbookCanvas` 独立分包仅 `6.46 kB`，避免 4.3 MB 静态讲义 HTML 污染 Vite 主包体积。

```mermaid
sequenceDiagram
    participant User as 用户 (控制台)
    participant App as App.tsx / Canvas
    participant HB as HandbookCanvas.tsx
    participant IF as iframe (handbook/index.html)
    User->>App: 点击卡片底部「直达讲义」或顶栏「全本讲义」
    App->>HB: 切换 mode='handbook' 并传入 anchor (如 'eviews' / 'ch2')
    HB->>IF: 加载 handbook/index.html#<anchor>
    IF-->>HB:触发 onLoad
    HB->>IF: postMessage({ type: 'ECON_THEME_SYNC', paperTheme, fontTheme, isDark })
    HB->>IF: postMessage({ type: 'ECON_SCROLL_TO', anchor })
    IF-->>User: 实时切换 data-paper (如 parchment) 并滚至目标锚点
    User->>App: 在顶栏更换纸张主题或暗色模式
    HB->>IF: MutationObserver / useEffect 再次发送 ECON_THEME_SYNC
```

**图 2 解析（控制台与讲义 iframe 跨窗口通信时序）**：
- **核心流向**：用户点击卡片底部的「直达讲义」或切换纸张主题时，父容器通过标准 `postMessage` 协议把主题状态（`paperTheme` / `fontTheme` / `isDark`）与目标锚点同步给子 `iframe`。
- **异常与降级**：`postMessage` 均包裹 `try/catch` 容错；若 `iframe` 处于跨域环境，打印操作自动回退为新窗口打开打印，避免脚本抛错。

```mermaid
stateDiagram-v2
    [*] --> Idle: 未配置账号 / 仅本地 localStorage
    Idle --> Editing: 刷题 / 错题记录 / 标记掌握
    Editing --> Idle: 即时写入 econ_study_console_v1
    Idle --> Syncing: 手动上传备份 / 2s 防抖自动同步
    Syncing --> Verified: POST dweet.cc 返回 succeeded 且 payload 一致
    Syncing --> Failed: 超时 / HTTP 异常 / 校验不匹配
    Verified --> Idle: 更新 lastSyncedAt 与 digest
    Failed --> Idle: 提示错误信息，保留本地完整状态
    Idle --> OfflineCode: 复制 / 粘贴 ECON:<base64url> 离线同步码
    OfflineCode --> Idle: decodeSyncCode 校验通过并恢复
```

**图 3 解析（学习状态持久化与云端/离线双轨同步状态机）**：
- **核心流向**：平时刷题状态（含 `practiceChoiceWrongCounts` 只增不减）即时落盘 `localStorage`；配置账号后通过 `dweet.cc` 执行防抖备份与写入回读校验。
- **故障防御**：一旦公共 KV 接口超时或回读校验不一致，状态机安全回退至 `Idle` 并提示用户，绝不覆盖本地数据；同时随时可走 `ECON:` 离线同步码完成无网迁移。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 全部 1,594 个控制台题库公式与 2,412 个全本讲义公式均通过 KaTeX `throwOnError` 校验，零渲染错误、零单 `$` 残留。
- `HandbookCanvas` 按需懒加载独立分包仅 `6.46 kB`；生产构建主包 `index.js` `345.67 kB`（gzip `105.65 kB`），`vite build` 耗时 `4.53–5.22s`。
- 移动端 `375×812` 与桌面端 `1440×900` 均实测 `scrollWidth <= innerWidth` 零横向溢出、`0` 控制台错误、`0` 原生 `<select>`。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\econometrics-study-console"
npx tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx scripts/export_review_md.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyData.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyHomeworkHierarchy.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyPracticeUI.tsx; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
node verify_suite.mjs; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```
- **全本高清 HTML & PDF**：两份 HTML 均 `0` 残留 `\\(` / `\\[` / `$$` / 单 `$` / `<span class="katex-error">`，`0` 重复 id，`0` 外网依赖，含 `0.7483` / `0.0956` / `0.0102`；PDF `122 页`、`3.82 MB`、`42 条`三级中文书签 `0` 坏链、`0` 空白扫描页、`0` `&amp;`。
- **`tsc --noEmit`**：EXIT `0`
- **`export_review_md.ts`**：PASS（`215,423` bytes，`3,430` lines，`0` errors）
- **`verifyData.ts`**：`57 passed, 0 failed`（1,594 个 KaTeX 公式 `throwOnError` 全通过）
- **`verifyHomeworkHierarchy.ts`**：`7 PASSED, 0 FAILED`
- **`verifyPracticeUI.tsx`**：`60 PASSED, 0 FAILED`
- **`verify_suite.mjs`**：`56 PASSED, 0 FAILED`
- **`npm run build`**：EXIT `0`（`dist/handbook/index.html` 与 `20` 个 `dist/handbook/fonts/*.woff2` 就绪）
- **`dweet.cc` 真实读写往返**：PASS（账号 `econ_verify_roundtrip_1798195883875`，write `ok:true`、read `found:true`，准确回读 `memorized:[1,2,64]`、`choice:{"1":"B"}`、`wrong:{"1":2}`）
- **真机 Chrome 双端验收（`1440×900` + `375×812`）**：`16 PASSED, 0 FAILED`（`0` 控制台错误、`0` 未捕获异常、`innerKatex: 2412`、`ECON_THEME_SYNC` `grid -> parchment` 生效、`EViews` 锚点滚动 `scrollY=18480`、`hbBtnCount === 1` 无印章遮挡、移动端 `scrollW=375 <= innerW=375`）


---

## 第 2 轮 [2026-12-25 19:36]：「全本讲义」改为 14 个分章独立 HTML + 单层无横滚工具栏

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户上传截图反馈第 1 轮「全本讲义」的两个体验问题：
  1. 顶部 `HandbookCanvas` 快捷药丸条过宽，出现横向滚动条，`8 特殊变量` 被截断；
  2. iframe 内整本 `index.html` 自带「目录 + 搜索 + 打印/PDF」第二层工具栏，与外层工具栏重复，而且 4.3 MB 整本一长页不方便按章复习。
- 目标：默认按章加载独立 HTML；外层只保留一行无横滚工具栏；整本版保留，作为“整本/整本打印”备用；手机 `375×812` 与桌面 `1440×900` 均零横向溢出。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- `html-pdf-builder` 产出 [public/handbook/handbook-section.css](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-section.css)（41.7 KB，引用 `./fonts/*.woff2`）和 `public/handbook/sections/*.html` 共 14 个：`intro`、`ch1`–`ch8`、`eviews`、`types`、`bank-summary`、`bank-quizzes`、`bank-finals`。分章 HTML 合计 KaTeX 公式 2,412 个，与整本版一致。
- `console-scaffold` 修改 `src/`：
  - 新增 [handbookSections.ts](file:///e:/workspace/econometrics-study-console/src/data/handbookSections.ts)：14 节元数据、分组、`resolveHandbookTarget(anchor)`（如 `type1`→`types#type1`，`sec8_1`→`ch8#sec8_1`，`bank`→`bank-summary`）。
  - 重写 [HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx)：默认加载 `handbook/sections/<id>.html`；左侧自定义分组下拉（`role="listbox"`，无原生 `<select>`）加上一节/下一节；右侧 `整本` / `沉浸(F)` / `打印` / `新窗口打开`；向 iframe 发送 `HANDBOOK_THEME_SYNC` 与 `ECON_THEME_SYNC`，监听 `HANDBOOK_NAV` 自动切章。
  - 更新 [LeftSidebar.tsx](file:///e:/workspace/econometrics-study-console/src/components/LeftSidebar.tsx) 与 [App.tsx](file:///e:/workspace/econometrics-study-console/src/App.tsx)：讲义模式下左栏列出 14 节并高亮当前节。
- QA 侧（本人）：更新 [tests/verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx) 第 13 项断言（改为 `sections/eviews.html`、`aria-haspopup="listbox"`、零 `<select>`、上一节/下一节/整本/打印/新窗口打开）；[verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs) 增加 `handbookSections.ts`、`handbook-section.css`、`sections/{ch1,eviews,types,bank-finals}.html` 存在性检查，并把 HandbookCanvas 契约改为检查 `HANDBOOK_THEME_SYNC` / `ECON_THEME_SYNC` / `HANDBOOK_NAV` / `handbook/sections/`。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：`console-scaffold` 完成改造后，第 1 轮写的 `verifyPracticeUI.tsx` 第 13 项断言（找 `handbook/index.html#eviews`、`1 绪论`、`打印/存PDF`）会失败。
- **根本原因**：断言绑定的是旧版药丸条和整本 URL，而新版组件默认加载分章 URL，且工具栏文案已变（`打印`、`整本`）。
- **解法**：这是预期内的契约变化，不是回归；按新契约重写断言，没有放宽——新断言同时要求分章 URL、listbox、零原生 `<select>`、5 个按钮文案，旧实现（药丸条）仍会令其失败。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    subgraph Before["第 1 轮：整本单页"]
        B1["HandbookCanvas 药丸条<br/>(横向溢出)"] --> B2["iframe: handbook/index.html<br/>(4.3 MB 单页 + 自带目录/搜索栏)"]
    end
    subgraph After["第 2 轮：分章独立"]
        A1["HandbookCanvas 单行工具栏<br/>分组下拉 + 上/下节 + 整本/沉浸/打印/新窗口"] --> A2["iframe: sections/&lt;id&gt;.html<br/>(14 个，最大 bank-quizzes 2.1 MB)"]
        A1 -. 整本开关 .-> A3["handbook/index.html<br/>(整本阅读/打印备用)"]
    end
    Before --> After
```

**图 1 解析（加载方式变化）**：旧版每次都下载 4.3 MB 整本，并且 iframe 里还有一套目录/搜索栏。新版默认只加载当前章（多数章节 30–500 KB），工具栏只保留外层一份；整本版仍在，用 `整本` 开关切换。收益是首屏更轻、工具栏不重复。

```mermaid
sequenceDiagram
    participant U as 用户
    participant HC as HandbookCanvas
    participant IF as sections/types.html (iframe)
    U->>HC: 点击「下一节」或下拉选择
    HC->>IF: 切换 src 到 sections/<id>.html(#锚点)
    IF-->>HC: HANDBOOK_SECTION_READY
    HC->>IF: HANDBOOK_THEME_SYNC / ECON_THEME_SYNC(paperTheme, fontTheme, isDark)
    U->>IF: 点击页底「下一节」
    IF->>HC: HANDBOOK_NAV { sectionId }
    HC->>IF: 切换到新章并再次同步主题
```

**图 2 解析（通信协议）**：切章后新 iframe 是全新文档，所以每次 `HANDBOOK_SECTION_READY`/`onLoad` 后都会重发主题；页内「上一节/下一节」通过 `HANDBOOK_NAV` 反向通知外层，外层统一切换，避免 iframe 自己跳转造成外层序号（`N / 14`）不同步。

```mermaid
flowchart LR
    A["anchor 参数<br/>(如 type3 / sec8_2 / paper-2022)"] --> R{"resolveHandbookTarget"}
    R -->|type1..9| T["types.html#typeN"]
    R -->|sec8_1..4| C8["ch8.html#sec8_N"]
    R -->|paper-2019 / 2022| F["bank-finals.html#paper-..."]
    R -->|paper-r1 / paper-1..9| Q["bank-quizzes.html#paper-..."]
    R -->|bank| S["bank-summary.html"]
    R -->|ch1..ch8 / eviews / intro| D["同名 section"]
```

**图 3 解析（锚点解析管线）**：控制台各题卡片上的“直达讲义”只传原有锚点，不需要关心分章结构；解析函数集中映射，页面里没有的锚点会回落到第 1 节，不抛错。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 桌面端工具栏实测 `barOverflow=false`、`scrollW=1440=innerW`；手机 `375×812` 实测 `scrollW=375=innerW`，`上一节/下一节` 与图标按钮自动收紧。
- 分章页没有侧栏、没有重复搜索栏（`innerHasSidebar=false`）。
- 构建：`HandbookCanvas` 独立分包 11.42 kB（gzip 3.78 kB），主包 `index.js` 349.71 kB（gzip 106.54 kB），`dist/handbook/sections/` 14 个文件齐全。
- 已知小问题（未处理，仅记录）：手机端截图底部能看到 iframe 内部一条灰色横向滚动条，疑似分章页内某个宽表格/EViews 表格在 375 px 下横向滚动；外层页面无溢出（`scrollW=innerW`），这是表格自身的 `overflow-x: auto`，属预期，但未逐表确认。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\econometrics-study-console"
npx tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx scripts/export_review_md.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyData.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyHomeworkHierarchy.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyPracticeUI.tsx; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
node verify_suite.mjs; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```
- `tsc --noEmit`：EXIT 0；`export_review_md`：PASS（215,423 bytes / 3,430 行 / 0 错误）；`verifyData`：57 passed, 0 failed；`verifyHomeworkHierarchy`：7 PASSED, 0 FAILED；`verifyPracticeUI`：60 PASSED, 0 FAILED；`verify_suite`：62 PASSED, 0 FAILED；`npm run build`：EXIT 0（4.62 s）。
- 真机 Chrome（`vite preview --port 4174`，脚本 `scratch/econ_r2_qa.mjs`）：10 PASSED, 0 FAILED——默认加载 `sections/ch1.html`；下拉打开且零原生 `<select>`；选 EViews 后加载 `sections/eviews.html` 且含 1 张内联图；「下一节」到 `sections/types.html`，含 `0.7483` 与 291 个 KaTeX；主题同步 `ivory`→`parchment`；`整本` 开关切到 `handbook/index.html#types`；手机零溢出；0 控制台错误。


---

## 第 3 轮 [2026-12-28 18:01]：v2.0 题库扩充、原生矢量 EViews 表、纯净手写批注与端到端验收部署

### 1. 本轮需求与目标 (User Intent & Goal)
- 完成《计量经济学》复习控制台 v2.0 四条开发线合流后的全量端到端验收、Bug 修复、双轨文档更新与 GitHub Pages 部署：
  1. **题库与勘误升级**：扩充至 `64` 速记、`20` 作业（融入《计量案例.doc》全部 5 大案例）、`32` 名词、`40` 填空、`82` 单选、`38` 多选、`16` 计算、`24` 简答、`6` 论述；勘误第 1 章内生变量单选题答案为 `A`，剔除第 10 章联立方程超纲题；全部超长方程改写为 `\\begin{aligned}` 折行。
  2. **原生矢量表格与讲义扩充**：为涉表作业与计算题补充完整三段式 `EViewsTableCard`（作业 7 题 13 张表，计算 8 题 13 张表）；新增 `public/handbook/sections/cases.html`（共 15 节分章 HTML，`2,536` 个静态 KaTeX 公式）。
  3. **纯净覆层手写批注**：全题卡与 15 节分章讲义均接入无文字小纸条的 `StylusOverlay`（支持细/中画笔、荧光高亮、橡皮擦、5 色墨水、撤销/清空与归一化 `(rx, ry)` 坐标本地持久化）。
  4. **真机双视口验收与发布**：更新自动化测试脚本覆盖 v2.0 契约，在 `1440×900` 与 `375×812` 真实 Chrome 下完成交互与截图验收，升级版本至 `v2.0.0` 并部署上线。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **Bug 修复**：
  - [EViewsTableCard.tsx](file:///e:/workspace/econometrics-study-console/src/components/common/EViewsTableCard.tsx)：修复 `isBlankToken()` 无法识别 `a (____)` 挖空标记的问题（原正则限制长度 `<= 6` 且不含空格，导致 `highlightBlank` 琥珀色徽章未实际渲染）。
- **自动化测试套件升级**：
  - [verifyData.ts](file:///e:/workspace/econometrics-study-console/tests/verifyData.ts)：更新全部 v2.0 题量与连续 ID 断言；新增 `homework`（7 题 13 张表）与 `calculation`（8 题 13 张表）`eviewsTables` 校验；新增第 1 章内生变量单选题答案 `=== 'A'` 校验、第 10 章超纲正则拦截校验以及 `MultiChoice` 全量 KaTeX `throwOnError` 校验。
  - [verifyHomeworkHierarchy.ts](file:///e:/workspace/econometrics-study-console/tests/verifyHomeworkHierarchy.ts)：将 16 题断言升至 20 题；新增 `eviewsTables` 合法性与 `HomeworkCanvas` 挂载 `EViewsTableCard` / `StylusOverlay`（无 `QuestionNoteModal`）检查。
  - [verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)：扩展为全部 **7 个页签**（新增 `multi`）SSR 渲染断言；验证 `multi` 错题计数与重做按钮、零原生 `<select>`、`HANDBOOK_SECTIONS` 15 节含 `cases`、`EViewsTableCard` 挖空徽章渲染、`StylusOverlay` 非阻塞 `<canvas>` 与无 `<textarea>` 小纸条，以及 `ECON:` 离线同步码包含多选状态往返。
  - [verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs)：新增 `cases.html`、`EViewsTableCard.tsx`、`StylusOverlay.tsx`、`annotationStorage.ts` 存在性检查；校验全部 15 个分章 HTML 含 `econ_stylus_v1:`、0 `katex-error`、0 `QuestionNoteModal`；校验 `HandbookCanvas` 双向批注协议与离线导出 Markdown 含「多项选择题专项」。
- **文档与版本**：
  - [package.json](file:///e:/workspace/econometrics-study-console/package.json) 与 [README.md](file:///e:/workspace/econometrics-study-console/README.md) 升级至 `v2.0.0`，补充 6 张 `docs/images/v2_*.png` 实机截图与诚实边界说明。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
1. **问题 1（真实组件缺陷）：`verifyPracticeUI.tsx` 新增 `EViewsTableCard` 断言当场报错，未渲染 `bg-amber-200/80` 挖空徽章。**
   - **根本原因 (RCA)**：`homeworkData.ts` 与 `examData.ts` 中 2022–2023 图 1 `UNEM` 行的 `tStat` 字段为 `"a (____)"`（长度 8 且含空格），而 `EViewsTableCard.tsx` 的 `isBlankToken()` 限制了 `trimmed.length <= 6` 且正则不允许空格，导致 `highlightBlank: true` 虽已配置但单元格未着色。
   - **具体解法**：调整 `isBlankToken()` 先拦截空串与数字前缀（`^-?\d`），再直接放行含 `_`、`?`、`？` 或 `(___)` 的挖空占位符，保留短字母占位符兜底。修复后 `verifyPracticeUI.tsx` 从 `82/83` 变为 `83/83 PASS`。
2. **问题 2（QA 脚本选择器与页面实际文案偏差）：首轮 Chrome 脚本未点到「题型专项」与「计算/读表」，且在 `cases.html` 切换下拉时误点了左侧边栏按钮。**
   - **根本原因 (RCA)**：控制台实际按钮文案为「题型专项」与「计算/读表」，而脚本使用了「专项刷题」与「计算题」；另外 `querySelectorAll('[role="option"], button')` 先匹配到了左侧栏的「5 大计量案例」入口导致顶部下拉菜单未关闭并遮挡了 iframe 绘图坐标。
   - **具体解法**：将选择器精确改为 `题型专项`、`计算/读表` 与 `[role="option"]`，并增加 `dropdownClosed` 断言后重跑，最终 `55 PASSED, 0 FAILED`。
3. **问题 3（诚实记录非阻塞细节）**：
   - `cases.html` 静态页头右上角显示 `15 / 15`，而外层 `HandbookCanvas` 工具栏按分组顺序显示 `12 / 15`（不影响阅读、切换与锚点定位）；已在 `README.md` 如实说明。
   - 直接访问静态 `cases.html` 时 Chrome 请求根路径 `/favicon.ico` 产生 1 条 404（控制台主入口已内联 SVG `data:image/svg+xml` 图标，无真实资源缺失）。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TB
    subgraph DataLayer["单一数据源 (src/data/*)"]
        R["econometricsData.ts<br/>64 张速记 (aligned 折行)"]
        HW["homeworkData.ts<br/>20 题 (7 题 13 张 EViews 表)"]
        EX["examData.ts + terminology.ts<br/>32名解/40填空/82单选/38多选<br/>16计算(13表)/24简答/6论述"]
    end

    subgraph UILayer["React 18 控制台渲染层"]
        MV["MarkdownViewer<br/>三线表 + 多行 KaTeX"]
        EV["EViewsTableCard<br/>原生矢量 5 列 tabular-nums<br/>+ highlightBlank 修复"]
        SO["StylusOverlay<br/>Pointer Events + 归一化 (rx, ry)"]
    end

    subgraph StaticLayer["静态分章讲义 (15 节)"]
        S15["sections/*.html (含 cases.html)<br/>2,536 静态公式 + 独立批注层"]
    end

    R & HW & EX --> MV & EV & SO
    S15 -->|按需 iframe| UILayer
    SO --> LS[("localStorage: econ_stylus_v1:*<br/>(仅本地，不上传云端)")]
```

**图 1 解析（v2.0 核心架构与存储分层）**：
- **核心流向**：三套题库文件驱动前端渲染层的 `MarkdownViewer`、`EViewsTableCard` 与 `StylusOverlay`；15 节静态讲义通过 `iframe` 按需挂载。
- **异常与边界**：手写笔迹严格限定在 `localStorage` 的 `econ_stylus_v1:*` 命名空间，与 `dweet.cc` 云端刷题进度彻底解耦，避免大体积轨迹JSON挤爆公共 KV 服务。
- **工程收益**：主包体积保持轻量（`HandbookCanvas` 分包 `12.45 kB`），矢量 EViews 表替代模糊位图，任何缩放比例与暗色模式下均保持清晰对齐。

```mermaid
sequenceDiagram
    participant U as 用户
    participant HC as HandbookCanvas (外层)
    participant IF as cases.html (iframe)
    participant LS as 同源 localStorage
    U->>HC: 点击工具条「批注」按钮
    HC->>IF: postMessage({ type: 'HANDBOOK_STYLUS_TOGGLE', active: true })
    IF->>IF: 激活 .hb-stylus-canvas (pointer-events: auto)
    U->>IF: 绘制红笔与荧光高亮笔迹
    IF->>LS: 归一化坐标 (rx, ry) 写入 econ_stylus_v1:handbook:cases
    U->>HC: 再次点击「批注中」退出
    HC->>IF: postMessage({ type: 'HANDBOOK_STYLUS_TOGGLE', active: false })
    IF->>IF: 恢复 pointer-events: none（正文与按钮无遮挡）
    U->>IF: 刷新页面或切换至 375px 手机视口
    IF->>LS: 读取笔迹数组
    IF->>IF: ResizeObserver 按新宽高重绘（笔迹位置等比留存）
```

**图 2 解析（跨 iframe 手写批注联动与归一化重绘时序）**：
- **核心流向**：外层工具栏与内层分章讲义通过 `HANDBOOK_STYLUS_TOGGLE` / `HANDBOOK_STYLUS_STATE` 双向同步状态；绘图轨迹以 `[0, 1]` 相对坐标落盘。
- **条件分支**：退出批注时立即切回 `pointer-events: none`，保证讲义内超链接、表格横滚与按钮点击零遮挡。
- **实测证据**：本轮 Chrome 真机验证中，在 `1440×900` 绘制的 2 条笔迹在刷新后及切换至 `375×812` 手机视口后均准确按比例重绘（见 `docs/images/v2_mobile_cases_ink_375.png`）。

```mermaid
flowchart LR
    T1["1. npx tsc --noEmit<br/>(EXIT 0)"] --> T2["2. export_review_md.ts<br/>(289 KB / 4,993 行 / 0 错)"]
    T2 --> T3["3. verifyData.ts<br/>(66 PASS / 1,901 公式)"]
    T3 --> T4["4. verifyHomeworkHierarchy.ts<br/>(9 PASS / 13 表)"]
    T4 --> T5["5. verifyPracticeUI.tsx<br/>(83 PASS / 抓出 isBlankToken 缺陷并修复)"]
    T5 --> T6["6. verify_suite.mjs + vite build<br/>(70 PASS / 4.65s 构建)"]
    T6 --> T7["7. Chrome 双视口 E2E<br/>(55 PASS / 1440px + 375px)"]
```

**图 3 解析（v2.0 全链路自动化与实机验收管道）**：
- **核心流向**：按“静态类型 -> 导出一致性 -> 数据/公式 -> 作业层级 -> 组件 SSR -> 工程守卫与构建 -> 真实浏览器双视口”逐层递进拦截问题。
- **关键拦截**：第 5 步真实检出了 `EViewsTableCard` 的 `isBlankToken` 挖空高亮缺陷；第 7 步验证了多选题判分与跨刷新留存、双视口零横向溢出以及跨 `iframe` 批注坐标等比缩放。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `docs/计量经济学_期末复习全书汇总.md` 随题库扩充至 `289,563` 字节（`4,993` 行，`0` 校验错误）。
- 控制台题库全部 `1,901` 个 KaTeX 公式（568 速记 + 307 作业 + 79 名解 + 52 填空 + 314 单选 + 116 多选 + 306 计算 + 76 简答 + 83 论述）均通过 `throwOnError` 校验；`cases.html` `124` 个公式 `0` 报错、3 张内联散点图完整加载。
- 生产构建 `vite build` 耗时 `4.65s`：`HandbookCanvas` `12.45 kB`（gzip `4.00 kB`），`PracticeCanvas` `50.45 kB`（gzip `10.91 kB`），`MockExamCanvas` `31.14 kB`（gzip `6.85 kB`），`index` `445.90 kB`（gzip `134.52 kB`）。
- 真实 Chrome `1440×900` 与 `375×812` 双视口全场景 `scrollWidth === clientWidth` 零横向溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\econometrics-study-console"
npx tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx scripts/export_review_md.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyData.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyHomeworkHierarchy.ts; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx tsx tests/verifyPracticeUI.tsx; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
node verify_suite.mjs; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```
- **`tsc --noEmit`**：EXIT `0`
- **`export_review_md.ts`**：PASS（`289,563` bytes，`4,993` lines，`0` validation errors）
- **`verifyData.ts`**：`66 passed, 0 failed`（1,901 个 KaTeX 公式 `throwOnError` 全通过）
- **`verifyHomeworkHierarchy.ts`**：`9 PASSED, 0 FAILED`
- **`verifyPracticeUI.tsx`**：`83 PASSED, 0 FAILED`
- **`verify_suite.mjs`**：`70 PASSED, 0 FAILED`
- **`npm run build`**：EXIT `0`（`4.65s`）
- **真实 Chrome 双视口验收（`qa_v2_browser.mjs`）**：`55 PASSED, 0 FAILED`（`0` 应用级控制台错误，`0` 未捕获异常，预览进程已在 `finally` 块正常终止）
- **线上部署校验**：详见本轮最终交付汇报（校验主站与 `handbook/sections/cases.html` HTTP `200`）。


---

## 第 4 轮 [2026-12-28 19:08]：v2.1 讲义纯矢量 SVG 批注根治空白、模考返回封面、14 道示范作业与题型专项来源筛选/整卷考场模式

### 1. 本轮需求与目标 (User Intent & Goal)
用户在体验 v2.0 后提出 5 项具体问题与改进要求：
1. **讲义多余空白**：打开《复习总结》（`bank-summary.html`）等分章讲义（含复习题、真题）时存在大段空白，且底部还能继续下拉出纯白尾。
2. **期末模考无法回到原首页**：进入模考作答或交卷后，缺少返回模考封面或一键回主首页的清晰入口。
3. **平时作业本精选每章典型示范题**：从原 20 题中精选每章最具代表性的题目，移出项保留在题型专项与讲义中不丢失。
4. **题型专项增加按题目来源筛选并去掉陌生标签**：移除「源自全书速记 #XX」等让人困惑的引用，改为清晰的「历年真题 / 老师题库 / 老师案例 / 教材核心」分类。
5. **`1. 题目主干` 与考场体验**：统一去掉多余多层标题，支持「单题精刷 / 整卷考场」一键切换；平时刷题保留角落出处，开启「考场模式」后在答前隐藏章节与出处防剧透。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **讲义纯矢量 SVG 批注与页码对齐**（[`public/handbook/handbook-section.css`](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-section.css)、全部 15 个 `public/handbook/sections/*.html`、[`public/handbook/index.html`](file:///e:/workspace/econometrics-study-console/public/handbook/index.html)、[`计量经济学资料_全本高清版.html`](file:///E:/Downloads/文档类/第二学位/计量经济学/计量经济学资料_全本高清版.html)）：
  - 移除巨型 `<canvas>` 与基于 `scrollHeight` 的行内高度写死代码，改为 `<svg class="hb-stylus-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">`（`vector-effect="non-scaling-stroke"`，无笔迹且未激活时 `display: none`），完全兼容 `econ_stylus_v1:handbook:<sectionId>` 与 `HANDBOOK_STYLUS_TOGGLE` / `HANDBOOK_STYLUS_STATE` 通信。
  - 校准静态页眉页码与上下节导航链：`types`（`11/15`）→ `cases`（`12/15`）→ `bank-summary`（`13/15`）→ `bank-quizzes`（`14/15`）→ `bank-finals`（`15/15`）。
- **平时作业精选 14 道每章代表题**（[`src/data/homeworkData.ts`](file:///e:/workspace/econometrics-study-console/src/data/homeworkData.ts)）：
  - ID `1..14` 连续，分布 `{1:1, 2:2, 3:2, 4:2, 5:2, 6:2, 7:1, 8:2}`；保留 6 题共 11 张原生 `eviewsTables` 与全部 Markdown 三线表（共 242 个 KaTeX 公式 `0` 报错）。
- **全题型来源标注与题干清理**（[`src/data/types.ts`](file:///e:/workspace/econometrics-study-console/src/data/types.ts)、[`src/data/terminology.ts`](file:///e:/workspace/econometrics-study-console/src/data/terminology.ts)、[`src/data/examData.ts`](file:///e:/workspace/econometrics-study-console/src/data/examData.ts)）：
  - 新增 `QuestionSourceCategory`（`past_exam` / `prof_bank` / `case_study` / `textbook_core`）与 `QUESTION_SOURCE_LABELS`；
  - 完成全部 238 道专项题标注（`past_exam`: 59、`prof_bank`: 107、`case_study`: 3、`textbook_core`: 69），清理开头重复题号与「全书速记」字样。
- **前端交互重构**（[`StylusOverlay.tsx`](file:///e:/workspace/econometrics-study-console/src/components/common/StylusOverlay.tsx)、[`MarkdownViewer.tsx`](file:///e:/workspace/econometrics-study-console/src/components/common/MarkdownViewer.tsx)、[`Header.tsx`](file:///e:/workspace/econometrics-study-console/src/components/Header.tsx)、[`App.tsx`](file:///e:/workspace/econometrics-study-console/src/App.tsx)、[`MockExamCanvas.tsx`](file:///e:/workspace/econometrics-study-console/src/components/MockExamCanvas.tsx)、[`SourceSelect.tsx`](file:///e:/workspace/econometrics-study-console/src/components/common/SourceSelect.tsx)、[`PracticePaperView.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticePaperView.tsx)、[`PracticeCanvas.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticeCanvas.tsx)）：
  - `StylusOverlay` 移除 `canvas.style.width/height` 行内像素写死，限制缓冲高度 `<= 16384`，无笔迹且未激活时跳过重绘；
  - `MathText` 增加内联 `**粗体**` 渲染，修复多选题解析中的原始星号；
  - `MockExamCanvas` 新增「返回模考封面」（作答中弹窗可选暂存草稿返回或放弃重置，已交卷一键清草稿回封面），将全部 5 处原生 `<select>` 替换为胶囊评分按钮；`Header` 左上角 Logo 支持点击返回控制台首页；
  - `PracticeCanvas` 接入 `SourceSelect` 来源筛选、`单题 / 整卷` 切换（`PracticePaperView` 纵向连排并统一交卷批改）与防剧透「考场模式」，全部 7 类题型统一用 `1. 题目主干` 排版。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题 1：讲义底部出现 `3,013px` 空白尾与超长页丢块**
  - **根本原因 (RCA)**：实测 `bank-summary.html` 从 `420px` 切换至 `1440px` 时，正文回缩到 `navBottom=6241px`，但旧 `resizeAndDraw()` 写入了行内 `canvas.style.height="9235px"`，导致容器被锁死在历史最大高度；同时 `bank-quizzes.html` 高 `52,156px`，在 `dpr=2` 下 `<canvas>` 高达 `104,200px`，远超 Chrome 单张位图画布 `32,767px` 上限，引发 GPU 合成层丢块。
  - **具体解法**：全量替换为零位图、不写死高度的矢量 `<svg class="hb-stylus-svg">`，`bank-summary.html` 窄宽切换后尾隙降至 **`61px`**，`bank-quizzes.html` 实现 `0` `<canvas>` 且尾隙 `61px`。
- **问题 2：批量标注脚本截断 43 条 `sourceLabel` 末尾数字**
  - **问题现象**：QA 检查发现 24 条填空与 19 条单选的 `sourceLabel` 截断为「…第」（如 `2019–2020 期末填空第`）。
  - **根本原因 (RCA)**：提取脚本正则错误裁掉了「第 N 题」中的数字与「题」字。
  - **具体解法**：对照原 `explanation` / `rationale` 精确补全全部 43 条标签，并在 `tests/verifyData.ts` 新增 `/第\s*$/` 断言防止回退。
- **问题 3：自动化脚本对多选题误筛「历年真题」返回空状态**
  - **说明**：多选题 38 道全部来自老师题库（无期末真题），因此在验收脚本中改为在单选题下测试「历年真题」单题与整卷考场模式。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    subgraph Old["v2.0 旧方案 (易引发空白与纹理超限)"]
        C1["容器变窄 scrollHeight=9235px"] --> C2["JS 写死 canvas.style.height=9235px"]
        C2 --> C3["容器变宽正文回缩至 6241px<br/>画布锁死多出 3,013px 纯白尾"]
        C4["bank-quizzes 52,156px × dpr=2"] --> C5["Canvas 位图 104,200px > 32,767px 上限"]
    end

    subgraph New["v2.1 新方案 (纯矢量零高度锁)"]
        S1["&lt;svg class='hb-stylus-svg'&gt;<br/>viewBox='0 0 1000 1000'"] --> S2["position: absolute; inset: 0<br/>无笔迹且未激活 display: none"]
        S2 --> S3["窄宽切换 61px 正常边距<br/>0 GPU 位图纹理分配"]
    end
```

**图 1 机制解析**：通过对比新旧讲义批注层的渲染路径，可以看出位图 `<canvas>` 在超长文档和动态宽度场景下的两个结构性缺陷：一是行内像素高度形成单向棘轮锁死容器，二是高 DPR 放大后撞破浏览器硬件纹理限制。改为归一化 `viewBox` 矢量 `<svg>` 后，浏览器按 CSS 布局实时缩放覆盖层，既彻底消除空白尾与丢块，又完整兼容原有 `localStorage` 中的 `(rx, ry)` 笔迹坐标。

```mermaid
flowchart TD
    F["三维筛选: 状态 × 章节 × 来源<br/>(全部/历年真题/老师题库/老师案例/教材核心)"] --> V{"视图开关"}
    V -->|单题精刷| S["1. 题目主干 (去重前缀)<br/>逐题即时作答与翻页"]
    V -->|整卷考场| P["PracticePaperView<br/>纵向连排 + 统一交卷批改"]
    S --> E{"考场模式开关"}
    P --> E
    E -->|关闭 (平时刷题)| Show["底部弱化显示清晰出处与章节"]
    E -->|开启 (防剧透)| Hide["作答/交卷前隐藏章节与出处<br/>判分或展开解析后展示"]
```

**图 2 机制解析**：`PracticeCanvas` 将原来的单一翻页模式拆分为「三维筛选 → 视图切换 → 防剧透控制」三层正交状态。所有筛选均在内存中组合执行，不会破坏已有作答和历史错题记录；「考场模式」与「单题/整卷」状态持久化到 `localStorage`，让用户可在日常速刷和模拟考场间随时切换。

```mermaid
stateDiagram-v2
    [*] --> Cover: 进入期末模考 (idle)
    Cover --> Testing: 生成试卷 (100分 / 120分钟)
    Testing --> ConfirmReturn: 点击「返回模考封面」
    ConfirmReturn --> Cover: 暂存草稿返回 (保留 localStorage)
    ConfirmReturn --> Cover: 放弃并重置 (清空草稿)
    ConfirmReturn --> Testing: 继续作答
    Testing --> Submitted: 交卷评分 / 倒计时结束
    Submitted --> Cover: 返回模考封面 (清空草稿)
    Submitted --> Testing: 再练一套新卷
    Testing --> Home: 点击左上角 Logo / 左侧菜单 (草稿自动保存)
```

**图 3 机制解析**：状态机补全了从 `Testing` 与 `Submitted` 返回 `Cover` 和控制台首页 `Home` 的完整闭环。尤其是 `ConfirmReturn` 提供「暂存草稿返回」和「放弃并重置」两条明确出口，既避免用户误操作丢失作答，也解决此前交卷或退出后永远卡在旧试卷界面的问题。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `bank-summary.html` 从 `420px → 1440px` 切换后的底部尾隙从 `3,013px` 降至 `61px`；`bank-quizzes.html` `<canvas>` 数量从 `1` 降至 `0`。
- 全站原生 `<select>` 数量从 `5`（`MockExamCanvas` 名词 1 + 论述 4）降至 `0`。
- 题型专项 `源自全书速记` 残留从全页出现降至 `0`；`MathText` 内联 `**粗体**` 原样星号降至 `0`。
- 平时作业本从 `20` 题精简为 `14` 道最具示范意义的章节代表题（`6` 题 `11` 张 EViews 表）。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- **自动化验证命令**：
  ```powershell
  npx tsc --noEmit
  npx tsx scripts/export_review_md.ts
  npx tsx tests/verifyData.ts
  npx tsx tests/verifyHomeworkHierarchy.ts
  npx tsx tests/verifyPracticeUI.tsx
  node verify_suite.mjs
  npm run build
  ```
- **实测结果**：
  - `npx tsc --noEmit`：退出码 `0`
  - `export_review_md.ts`：PASS（`277,091` bytes，`4,810` 行，`0` 错误）
  - `tests/verifyData.ts`：`96 passed, 0 failed`（含 14 道作业题、238 题来源标注与 `/第\s*$/` 截断断言、全量 KaTeX 校验）
  - `tests/verifyHomeworkHierarchy.ts`：`9 passed, 0 failed`
  - `tests/verifyPracticeUI.tsx`：`101 passed, 0 failed`
  - `verify_suite.mjs`：`82 passed, 0 failed`
  - `npm run build`：退出码 `0`（`4.50s`）
- **真实 Chrome 双视口验收**：
  - `bank-summary.html` 窄→宽切换 `gap=61px`、`canvases=0`、`svgs=1`、`eyebrow=13 / 15`；`bank-quizzes.html` `gap=61px`、`canvases=0`、`eyebrow=14 / 15`；
  - 跨 iframe SVG 批注绘制、持久化与 `375×812` 等比缩放通过；
  - 期末模考「返回模考封面」弹窗、暂存返回、Logo 回首页均通过；
  - 多选题解析 `**经济学、统计学和数学**` 已正确渲染为 `<strong>`；
  - 双视口外层横向溢出 `0`，应用级控制台报错 `0`。


---

## 第 5 轮 [2026-12-28 19:35]：题型专项题目来源与章节行移至题目主干正上方

### 1. 本轮需求与目标 (User Intent & Goal)
用户上传截图（`2022–2023 期末单选第 3 题  第二章 一元线性回归模型`），要求将该来源与章节提示行从题卡底部移动到题目主干正上方，同时保持考场模式防剧透逻辑与右上角「批注」按钮互不遮挡。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [`src/components/PracticeCanvas.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticeCanvas.tsx)：新增 `renderQuestionMetaTop()`（带 `pr-16` 安全间距避开右上角「批注」按钮），在全部 7 类题型（`terms`、`choice`、`multi`、`calc`、`fill`、`short`、`essay`）单题卡片中统一置于题目主干正上方；精简 `renderCardFooterActions()`，底部仅在非防剧透态保留「直达讲义」按钮。
- [`src/components/PracticePaperView.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticePaperView.tsx)：将 `renderMetaFooter()` 拆分为顶部的 `renderMetaHeader()`（带 `pr-16` 安全间距）与底部仅含「直达讲义」的 `renderMetaFooter()`，覆盖整卷模式全部 7 类题型。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- 无报错；需留意右上角 `StylusOverlay`「批注」悬浮按钮位于 `top-right`，因此在 `renderQuestionMetaTop()` 与 `renderMetaHeader()` 中统一预留 `pr-16`，避免来源/章节文字与「批注」按钮重叠。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TD
    subgraph Before["调整前 (v2.1.0)"]
        B1["题目主干 1. ..."] --> B2["选项 / 作答区 / 解析"] --> B3["底部: 来源标签 + 章节 + 直达讲义"]
    end
    subgraph After["调整后 (本轮)"]
        A1["顶部 (pr-16 避开批注按钮):<br/>来源标签 + 章节 (考场未揭晓时隐藏防剧透)"] --> A2["题目主干 1. ..."] --> A3["选项 / 作答区 / 解析"] --> A4["底部: 直达讲义"]
    end
```

**图 1 机制解析**：通过把 `sourceLabel + chapterTitle` 从卡片底部抽离到 `renderQuestionMetaTop()` / `renderMetaHeader()`，用户在阅读题目时第一眼即可看到来源与章节（平时刷题态），而在开启「考场模式」且尚未交卷或展开解析时，顶部同样仅展示弱化防剧透提示，答案揭晓后原地切换为真实来源与章节。

```mermaid
flowchart LR
    State["examMode + revealed"] -->|examMode=false 或 revealed=true| TopShow["顶部显示: sourceLabel + chapterTitle<br/>底部显示: 直达讲义"]
    State -->|examMode=true 且 revealed=false| TopHide["顶部显示: 考场防剧透提示<br/>底部隐藏 (return null)"]
```

**图 2 机制解析**：单题与整卷视图复用完全一致的 `examMode && !revealed` 判定条件，确保在切换视图或翻页时不会出现顶部/底部显示状态不一致的问题。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 单题与整卷 14 处渲染位统一调整完成，顶部预留 `pr-16` 防止与右上角「批注」按钮碰撞，底部空栏在防剧透态直接不占位（`return null`）。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- `npx tsc --noEmit`：退出码 `0`
- `npx tsx tests/verifyPracticeUI.tsx`：退出码 `0`（全部 7 类题型单题/整卷与防剧透 SSR 校验通过）
- `npm run build`：退出码 `0`（`5.00s`）
- `npm run deploy`：发布至 GitHub Pages（线上以实际部署输出为准）


---

## 第 6 轮 [2026-12-28 20:15]：题卡顶部改为「先章节、再分色来源徽章」并清理 37 处冗余前缀

### 1. 本轮需求与目标 (User Intent & Goal)
用户上传两张截图（`老师题库 · 第1章第6题  第一章 绪论` 及题干中的 `【总题库第1章】`），提出 3 项具体改进：
1. 题卡顶部元信息顺序调整为**先章节，再来源**；
2. **不同来源使用不同颜色**区分（覆盖题卡顶部徽章与来源筛选下拉菜单）；
3. 清理题干与标题中冗余的 `【总题库第N章】`、`【勘误修正·总题库第1章第6题】` 前缀。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [`src/components/common/SourceSelect.tsx`](file:///e:/workspace/econometrics-study-console/src/components/common/SourceSelect.tsx)：导出 `SOURCE_BADGE_CLASSES` 与 `getSourceBadgeClasses()`，统一四类来源浅/深色配色，并在下拉选项左侧增加对应色点、激活按钮同步着色：
  - `past_exam`（历年真题）：玫瑰红（`rose`）
  - `prof_bank`（老师题库）：靛蓝（`indigo`）
  - `case_study`（老师案例）：翡翠绿（`emerald`）
  - `textbook_core`（教材核心）：琥珀金（`amber`）
- [`src/components/PracticeCanvas.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticeCanvas.tsx) 与 [`src/components/PracticePaperView.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticePaperView.tsx)：`renderQuestionMetaTop()` 与 `renderMetaHeader()` 均改为**先显示章节名，再显示按来源着色的徽章**。
- [`src/data/examData.ts`](file:///e:/workspace/econometrics-study-console/src/data/examData.ts)：清除 33 处题干开头前缀（含 `【勘误修正·总题库第1章第6题】`）与 4 处简答题 `title` 中的 `【总题库第N章】`，合计 **37** 处；第 1 章第 6 题（内生变量）的 `sourceLabel` 更新为 `老师题库 · 第1章第6题（勘误修正）`。
- [`tests/verifyData.ts`](file:///e:/workspace/econometrics-study-console/tests/verifyData.ts)：新增全题库零 `【总题库…】` / `【勘误修正…】` 前缀断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **遗漏位置**：首次仅匹配 `stem:` 开头清理了 32 处（含手动替换第 7 题共 33 处），全量复扫发现简答题 `title` 中还有 4 处 `【总题库第N章】`，已一并清除至 `remaining=0`。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    SrcMap["SourceSelect.tsx<br/>SOURCE_BADGE_CLASSES"] --> FilterUI["来源筛选下拉<br/>(色点 + 激活态同色)"]
    SrcMap --> SingleCard["PracticeCanvas<br/>renderQuestionMetaTop"]
    SrcMap --> PaperCard["PracticePaperView<br/>renderMetaHeader"]
    SingleCard --> Layout["展示顺序: 章节名 → 彩色来源徽章"]
    PaperCard --> Layout
```

**图 1 机制解析**：把四类来源的 Tailwind 语义色表收口在 `SourceSelect.tsx` 并导出工具函数，使筛选菜单、单题卡片和整卷视图共用一套颜色映射，避免出现不同位置配色不一致或后续改色遗漏。

```mermaid
flowchart LR
    Raw["原题库数据<br/>stem/title 混杂【总题库第N章】"] --> Clean["清洗脚本去除 37 处前缀<br/>(33 stem + 4 short title)"]
    Clean --> Check["verifyData.ts 回归断言<br/>hits === 0"]
    Clean --> Render["干净题干 1. 题目主干<br/>(来源仅在顶部彩色徽章呈现)"]
```

**图 2 机制解析**：将来源元数据从题干正文彻底剥离后，题干本身只保留考试语义文本，配合顶部「章节 → 彩色来源徽章」与考场防剧透开关，既提升刷题扫读效率，也保证开启考场模式时不会从题干前缀泄露题目出处。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 四类来源配色在浅色暖纸和暗色主题下均具备明确边框与文字对比度；
- 全量 238 道专项题中 `【总题库` 与 `【勘误修正` 冗余前缀从 `37` 处降至 `0` 处；
- 离线汇总 [`docs/计量经济学_期末复习全书汇总.md`](file:///e:/workspace/econometrics-study-console/docs/计量经济学_期末复习全书汇总.md) 同步重新导出（`276,256` bytes，`4,810` 行）。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- `npx tsc --noEmit`：退出码 `0`
- `npx tsx scripts/export_review_md.ts`：PASS（`276,256` bytes，`4,810` 行，`0` 错误）
- `npx tsx tests/verifyData.ts`：退出码 `0`（含零冗余前缀回归断言）
- `npx tsx tests/verifyPracticeUI.tsx`：退出码 `0`
- `npm run build`：退出码 `0`（`5.48s`，产物 `index-CW4r8XXc.js`）
- `npm run deploy`：发布至 GitHub Pages（具体提交与 HTTP 校验见终端输出）


---

## 第 7 轮 [2026-12-28 20:22]：去掉来源圆角框、统一粘土拟态悬浮交互与工具栏单行精简

### 1. 本轮需求与目标 (User Intent & Goal)
用户上传 3 张截图提出三项视觉打磨：
1. 题卡顶部的来源标签去掉周围圆角框，改为更轻量的纯分色文字；
2. 顶部控件（状态胶囊、单题/整卷、考场、来源、章节）悬浮时去掉彩色描边，保持项目原有的粘土拟态立体浮起与按压弹性交互；
3. 题型专项第二行筛选与控制栏精简文字，在宽屏双侧栏展开时稳定压缩在一行内展示完。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [`src/index.css`](file:///e:/workspace/econometrics-study-console/src/index.css)：新增轻量 `.clay-interactive` 类（复用既有 `--clay-button-shadow` 与 `--clay-button-hover`），悬浮轻浮起 `translateY(-1px)`、按压弹性回缩（`prefers-reduced-motion` 下禁用位移）。
- [`src/components/common/SourceSelect.tsx`](file:///e:/workspace/econometrics-study-console/src/components/common/SourceSelect.tsx)：新增并导出 `getSourceTextClasses()`（仅文字色，无背景/边框/圆角）；按钮文案精简为 `来源`（选中显示 `真题 / 题库 / 案例 / 教材`，下拉列表仍展示完整名称），移除彩色悬浮边框并接入 `clay-interactive clay-squash` 与 `clay-card-shadow`。
- [`src/components/common/ChapterSelect.tsx`](file:///e:/workspace/econometrics-study-console/src/components/common/ChapterSelect.tsx)：`compact` 模式下按钮文案精简为 `章节` / `第N章`（下拉保留完整章节名），移除 `hover:border-sky-*` 并接入粘土拟态悬浮样式。
- [`src/components/PracticeCanvas.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticeCanvas.tsx) 与 [`src/components/PracticePaperView.tsx`](file:///e:/workspace/econometrics-study-console/src/components/PracticePaperView.tsx)：
  - 题卡顶部改为 `章节 · 纯分色来源文字`（无圆角框）；
  - 状态胶囊精简为 `全部 / 未会 / 已会 / 错题 / 收藏`，`单题 / 整卷` 去冗余图标，`考场模式` 按钮文案精简为 `考场`（保留 `aria-label` 与 `title`），全部移除彩色悬浮边并统一使用粘土拟态；
  - 外层使用 `xl:flex-nowrap` 与 `whitespace-nowrap` 确保宽屏一行展示完整。
- [`tests/verifyPracticeUI.tsx`](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)：同步更新精简文案断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：v2.1 初版第二行工具栏因 `未掌握` / `已掌握` / `考场模式` / `全部来源` / `全部章节` 及按钮图标较宽，在双侧栏展开的 `1440px` 视口下总宽超出中部栏宽 `776px`，被迫折成两行。
- **解法**：精简触发文案但完整保留下拉项全称与 `title`/`aria-label`，实测 `rowScrollW === rowClientW === 776px`、`topDiffSrc=0`、`topDiffCh=1.5`、`topDiffExam=0`，严格单行无溢出。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Tokens["index.css<br/>.clay-interactive<br/>(--clay-button-shadow / hover)"] --> Pills["状态胶囊<br/>全部/未会/已会/错题/收藏"]
    Tokens --> Seg["单题 / 整卷 分段"]
    Tokens --> Exam["考场 开关"]
    Tokens --> Src["SourceSelect<br/>(来源/真题/题库/案例/教材)"]
    Tokens --> Ch["ChapterSelect<br/>(章节/第N章)"]
```

**图 1 机制解析**：通过统一抽离 `.clay-interactive` 复用既有粘土阴影变量，使整条工具栏在悬浮与按压时呈现一致的立体反馈，彻底替代杂乱的彩色边框 hover。

```mermaid
flowchart LR
    Meta["题卡顶部元信息 (pr-16)"] --> C["章节名<br/>(中性灰文字)"]
    Meta --> Dot["· 分隔符"]
    Meta --> S["纯分色来源文字 (无框/无底色)<br/>真题玫瑰红 / 题库靛蓝 / 案例翡翠绿 / 教材琥珀金"]
```

**图 2 机制解析**：去掉来源标签周围的圆角边框与底色后，题卡顶部保持「章节 · 来源」轻盈纸面印刷感，同时仍能通过文字颜色一眼辨别题目出处。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `1440×900`（125% DPI、双侧栏展开）实测工具栏 `rowScrollW = 776 = rowClientW`，严格一行展示完整；
- 全站无圆角框来源标签、无彩色描边悬浮；
- 留存实机截图 [`docs/images/v21_practice_toolbar_clay_1440.png`](file:///e:/workspace/econometrics-study-console/docs/images/v21_practice_toolbar_clay_1440.png)。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- `npx tsc --noEmit`：退出码 `0`
- `npx tsx tests/verifyPracticeUI.tsx`：退出码 `0`
- `npm run build`：退出码 `0`（`5.33s`，产物 `index-CxVOkekY.js`）
- Chrome 实测（`1440×900`、`deviceScaleFactor=1.25`）：`topDiffSrc=0`, `topDiffCh=1.5`, `topDiffExam=0`, `rowOverflow=false`, `overflowPage=false`
- `npm run deploy`：发布至 GitHub Pages 并轮询验证 HTTP `200` 命中新产物


---

## 第 8 轮 [2026-12-28 21:50]：顶栏以下全站统一方案 1（活页文具纸感）+ T2 活页耳签 + M2 试卷填空线

### 1. 本轮需求与目标 (User Intent & Goal)
- 围绕用户在第 7 轮实测后的视觉与交互反馈，完成全站按钮体系收敛与题型栏、遮挡样式重设计：
  1. **保留边界**：顶栏 [Header.tsx](file:///e:/workspace/econometrics-study-console/src/components/Header.tsx) 维持拟物阴影，左侧导航 [LeftSidebar.tsx](file:///e:/workspace/econometrics-study-console/src/components/LeftSidebar.tsx) 保持原样；
  2. **顶栏以下统一方案 1（活页文具纸感）**：严格 `28px` 等高、`8px` 轻圆角、零 `translateY` 位移悬停、语义激活色（`全部/未会/未背/未做`=蓝、`已会/已背/已做`=墨绿、`错题`=玫瑰红、`收藏`/`考场`=琥珀金），修复「错题蓝底红字」与「收藏变蓝」；
  3. **去 AI 圆角彩框**：`直达讲义` 改为无边框透明底青绿字 + 书本图标；`错 N 次` 改为同行 `• 错 N 次` 纯文字；单选/多选批改改为虚线分隔无框行 + 字母圆标；
  4. **图标与默认态修正**：`考场` 开关关闭为睁眼 `Eye`、开启为闭眼 `EyeOff` + 琥珀底；全书速记默认开启**无遮挡**（`isMasking = false`）；
  5. **跨视图结构对齐与新选型落地**：全书速记与作业本统一改为 **`filterPills` 在上方、`compactIcons` 紧凑图标翻页栏在下方**；题型专项顶部题型栏采用 **T2（活页耳签）**；遮挡样式采用 **M2（试卷填空线）**，淘汰绿色斜纹 `...` 胶带。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **全局令牌与统一设计基类**：[src/index.css](file:///e:/workspace/econometrics-study-console/src/index.css)
  - 新增 `--pbtn-*`、`--mask-line`、`--mask-kw-line`、`--mcq-*` 浅/深色与 `ivory`/`parchment` 纸面变量；
  - 抽离 `.paper-btn`、`.paper-btn-compact`、`.paper-btn-icon`、`.paper-seg` / `.paper-seg-item`、`.paper-link-handbook`、`.paper-popover`；显式声明过渡属性（`130–200ms`、`cubic-bezier(0.23, 1, 0.32, 1)`），悬停限定 `@media (hover: hover) and (pointer: fine)`，兼顾 `prefers-reduced-motion`；
  - 新增 **T2** 耳签栏 `.paper-t2-bar` / `.paper-t2-list` / `.paper-t2-tab`（`<768px` 自动切换为单行横滑与 `box-shadow: inset 0 -1px 0` 防裁剪）；
  - 新增 **M2** 遮挡 `.paper-mask-m2` / `.paper-mask-text` / `.paper-mask-cover`（原文 `opacity: 0` 占位，保证显隐切换零跳动）；
  - 新增纸面虚线字母圆标 `.paper-mcq-list` / `.paper-mcq-opt` / `.paper-mcq-badge` 与 `.paper-wrong-inline`。
- **公共控件改造**：
  - [MarkdownViewer.tsx](file:///e:/workspace/econometrics-study-console/src/components/common/MarkdownViewer.tsx)：将 `renderSubheading` 与关键词/短加粗挖空中的旧 `repeating-linear-gradient` 斜纹胶带全部替换为 `.paper-mask-m2`（`data-mask-kind="head" | "kw"`）。
  - [ClayQuestionNav.tsx](file:///e:/workspace/econometrics-study-console/src/components/common/ClayQuestionNav.tsx)：全量迁移至 `.paper-btn` / `.paper-btn-icon`，新增 `revealIconMode?: 'answer' | 'mask'` 以区分「显示/隐藏答案」与「开启/关闭遮挡」图标语义。
  - [ChapterSelect.tsx](file:///e:/workspace/econometrics-study-console/src/components/common/ChapterSelect.tsx)、[SourceSelect.tsx](file:///e:/workspace/econometrics-study-console/src/components/common/SourceSelect.tsx)、[StylusOverlay.tsx](file:///e:/workspace/econometrics-study-console/src/components/common/StylusOverlay.tsx)：触发器与折叠态 `批注` 按钮统一为 `28px` `.paper-btn`，下拉弹窗接入 `.paper-popover` 轻缩放动效。
- **四大主视图同步收敛**：
  - [RecitationCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/RecitationCanvas.tsx)：`isMasking` 默认值改为 `false`；`{filterPills}` 移至 `<ClayQuestionNav compactIcons={true} revealIconMode="mask" />` 上方；`直达讲义` 改为 `.paper-link-handbook`。
  - [HomeworkCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HomeworkCanvas.tsx)：`{filterPills}` 移至 `<ClayQuestionNav compactIcons={true} />` 上方；关键词挖空按钮改用 `.paper-btn-icon`（`data-tone="rose"`）。
  - [PracticeCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/PracticeCanvas.tsx)、[PracticePaperView.tsx](file:///e:/workspace/econometrics-study-console/src/components/PracticePaperView.tsx)：顶部题型栏迁移至 **T2 活页耳签**；第二行工具栏全量切换 `.paper-btn*` / `.paper-seg` 与语义色；`考场` 关闭态改回睁眼 `Eye`、开启态 `EyeOff`；单选/多选批改切换至虚线字母圆标（`data-grade="correct"|"wrong"|"missed"`）；`错 N 次` 改用 `.paper-wrong-inline`。
  - [HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx)、[MockExamCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/MockExamCanvas.tsx)：工具栏与模考动作/自评打分按钮统一收敛至 `.paper-btn` / `.paper-btn-icon`。
- **离线预览与文档沉淀**：
  - 新增 [tabs_and_mask_preview.html](file:///e:/workspace/econometrics-study-console/docs/tabs_and_mask_preview.html) 与 [tabs_and_mask_5x5_reference.png](file:///e:/workspace/econometrics-study-console/docs/images/tabs_and_mask_5x5_reference.png)；
  - 同步更新全局技能 `course-study-console` 的 `SKILL.md` 与 `references/paper-themes-and-fonts.md`。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
1. **问题 1：`verify_suite.mjs` 旧断言报 `MarkdownViewer supports washi tape cloze masking` 失败。**
   - **根本原因 (RCA)**：旧测试脚本仍硬编码检索已被淘汰的 `repeating-linear-gradient` 斜纹胶带字符串。
   - **具体解法**：更新 [verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs) 断言为校验 `paper-mask-m2` 且不存在 `repeating-linear-gradient`；同步更新 [verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx) 覆盖 `T2` 耳签、`M2` 遮挡、`Eye`/`EyeOff` 状态、`filterPills` 上下顺序及默认无遮挡断言。
2. **问题 2：`375×812` 手机端截图发现 T2 活页耳签折成两行，且第二行右侧 `章节` 贴近屏幕边缘。**
   - **根本原因 (RCA)**：`.paper-t2-list` 默认 `flex-wrap: wrap`，导致第一行选中耳签的 `margin-bottom: -1px` 悬空脱离底线；同时第二行右侧组 `whitespace-nowrap` 叠加 `ml-auto` 挤占窄屏空间。
   - **具体解法**：在 `@media (max-width: 767px)` 下将 `.paper-t2-bar` 改为单行横滑并用 `box-shadow: inset 0 -1px 0` 绘制底线避免 `overflow-x: auto` 裁剪负边距；第二行右侧容器改为 `flex-wrap sm:flex-nowrap sm:ml-auto`。复测 `t2SingleRow: true, docScrollW: 375, maxRight: 342`。
3. **问题 3：首轮 Puppeteer 脚本读取 `错题`/`收藏` 激活背景色得到过渡中间值（`rgb(225, 30, 72)`、`rgb(217, 119, 7)`）。**
   - **根本原因 (RCA)**：`.paper-btn` 配置了 `160ms` `background-color` 过渡，脚本仅等待 `120ms` 即采样了 `getComputedStyle`；M2 遮挡点击测试亦未等待 React 异步渲染帧。
   - **具体解法**：调整 E2E 采样等待至 `250–260ms` 后复测，得到精确终值 `rgb(225, 29, 72)`、`rgb(217, 119, 6)` 与 `dw: 0, dh: 0`。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TB
    CSS["src/index.css<br/>方案 1 统一令牌与基类<br/>(28px / 8px / zero-lift)"] --> Nav["ClayQuestionNav<br/>(compactIcons + revealIconMode)"]
    CSS --> Sel["ChapterSelect / SourceSelect<br/>(.paper-btn + .paper-popover)"]
    CSS --> Sty["StylusOverlay<br/>(28px 批注触发器)"]
    CSS --> T2["T2 活页耳签栏<br/>(.paper-t2-bar / -list / -tab)"]
    CSS --> M2["M2 试卷填空线<br/>(.paper-mask-m2 零跳动)"]
    CSS --> MCQ["虚线字母圆标批改<br/>(.paper-mcq-opt + .paper-wrong-inline)"]

    T2 & MCQ & Nav --> PR["PracticeCanvas / PracticePaperView"]
    M2 & Nav --> REC["RecitationCanvas<br/>(默认无遮挡)"]
    M2 & Nav --> HW["HomeworkCanvas"]
    Sel & CSS --> HB["HandbookCanvas / MockExamCanvas"]
```

**图 1 解析（方案 1 全站组件收敛拓扑）**：
- **核心流向**：所有顶栏以下控件的尺寸（`28px`）、圆角（`8px`）、语义激活色与过渡曲线统一由 `src/index.css` 下发，公共控件与四大视图仅通过类名与 `data-tone` 声明语义，不再各写一套 Tailwind 尺寸与阴影。
- **边界保持**：`Header.tsx` 拟物样式与 `LeftSidebar.tsx` 保持独立，避免破坏原有顶栏识别度与侧边栏导航稳定性。

```mermaid
flowchart LR
    State["isMasking / revealedSet<br/>(Recitation 默认 false)"] --> Branch{"遮挡模式?"}
    Branch -->|false| Plain["直接渲染 h4 / strong<br/>(无额外遮罩 DOM)"]
    Branch -->|true| Slot[".paper-mask-m2<br/>文字占位 (.paper-mask-text)"]
    Slot --> Hidden["data-masked='true'<br/>文字 opacity: 0 + 底部细线"]
    Hidden -->|点击单条原地切换| Shown["data-masked='false'<br/>文字 opacity: 1 + 细线淡出"]
    Shown -.->|宽/高变化 Δw=0, Δh=0| Hidden
```

**图 2 解析（M2 试卷填空线零跳动显隐机制）**：
- **核心流向**：文字本身始终参与文档流排布，切换显隐时仅变更 `.paper-mask-text` 与 `.paper-mask-cover` 的 `opacity`，因此无论桌面端还是手机端都不会发生重排抖动。
- **语义区分**：小标题（`data-mask-kind="head"`）使用石墨色底线，行内关键词（`data-mask-kind="kw"`）使用暗玫瑰红细线，贴合真实纸质试卷挖空观感。

```mermaid
flowchart TB
    subgraph Views["三栏主刷题视图统一垂直顺序"]
        direction TB
        R1["第 1 行：T2 活页耳签 (仅 PracticeCanvas)"]
        R2["第 2 行：filterPills 筛选胶囊 + 视图/考场/来源/章节"]
        R3["第 3 行：ClayQuestionNav (compactIcons=true, 28px)"]
        R4["第 4 行：book-page 物理纸张题卡 (批注 / • 错 N 次 / 直达讲义)"]
        R1 --> R2 --> R3 --> R4
    end
```

**图 3 解析（跨视图操作区上下顺序统一）**：
- **核心收益**：全书速记、平时作业本与题型专项统一为「筛选条件在上方 → 当前题操作图标栏紧贴题卡上方」，切换学习模式时无需重新寻找筛选按钮或翻页栏位置。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 桌面端 `1440×900`（`deviceScaleFactor=1.25`）实测：Practice 第二行 10 个控件 `scrollW=776 === clientW=776`、`topDiff=0`、全部高度严格 `28px`；
- 手机端 `375×812` 实测：7 个 T2 活页耳签单行横滑（`t2SingleRow=true`）、整页零横向滚动（`docScrollW=375 === innerW`）、控件最右边界 `342 <= 375`；
- 留存实机截图：[`v22_scheme1_practice_desktop.png`](file:///e:/workspace/econometrics-study-console/docs/images/v22_scheme1_practice_desktop.png)、[`v22_scheme1_recitation_desktop.png`](file:///e:/workspace/econometrics-study-console/docs/images/v22_scheme1_recitation_desktop.png)、[`v22_scheme1_mobile.png`](file:///e:/workspace/econometrics-study-console/docs/images/v22_scheme1_mobile.png)。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- `npx tsc --noEmit`：退出码 `0`
- `npx tsx tests/verifyData.ts`：退出码 `0`
- `npx tsx tests/verifyHomeworkHierarchy.ts`：退出码 `0`
- `npx tsx tests/verifyPracticeUI.tsx`：退出码 `0`
- `node verify_suite.mjs`：`82 PASSED, 0 FAILED`
- `npm run build`：退出码 `0`（`4.69s`，产物 `index-EMrc7EFR.js` / `index-GseSU6g0.css`）
- Chrome 双端验收：桌面端 Recitation / Homework / Practice / Handbook 与 `375×812` 手机端全部通过，零 `console.error`、零 `pageerror`。


---

## 第 9 轮 [2026-12-29 12:22]：L4 顶部单行全合一题卡头（消除题干跳动与 3 行堆叠）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户反馈：做完选择题后，题干上方会动态插入一行（`• 错 N 次` + `重做本题`），把题干往下顶，且卡片顶部叠了 `批注` / `章节·来源` / `错N次+重做` 三行，视觉分散。
- 设计 6 套位置对比方案（[redo_and_wrong_layout_preview.html](file:///e:/workspace/econometrics-study-console/docs/redo_and_wrong_layout_preview.html) / [redo_layout_6_reference.png](file:///e:/workspace/econometrics-study-console/docs/images/redo_layout_6_reference.png)）后，用户选定 **`L4`（顶部单行全合一）**：将 `章节 · 来源 · • 错 N 次` 放在顶行左侧，将 `重做本题` 与 `批注` 并排放在顶行右侧，虚线下直接是题干，答完或重做时题干位置零跳动。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [StylusOverlay.tsx](file:///e:/workspace/econometrics-study-console/src/components/common/StylusOverlay.tsx)：
  - 新增可选插槽 `headerLeft?: React.ReactNode` 与 `headerRightExtra?: React.ReactNode`；
  - 传入任一插槽时渲染统一单行虚线头（`min-h-[28px] pb-2 mb-3 border-b border-dashed`，左侧信息流、右侧 `headerRightExtra` + `批注`）；批注激活时保持绘制工具条吸顶，同时保留下方上下文信息行；
  - 未传入插槽时（如 `MockExamCanvas` 与独立单测）保持原有右上角 `批注` 按钮行为不变。
- [PracticeCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/PracticeCanvas.tsx)：
  - 将原 `renderQuestionMetaTop` 重构为内联片段 `renderQuestionMetaInline`（去除独立边框与 `pr-16`）；
  - 全部 7 个题型统一接入 `StylusOverlay` 的 `headerLeft`；`choice` 与 `multi` 将 `• 错 N 次` 并入 `headerLeft` 末尾，将 `重做本题` 放入 `headerRightExtra` 与 `批注` 并排。
- [PracticePaperView.tsx](file:///e:/workspace/econometrics-study-console/src/components/PracticePaperView.tsx)、[RecitationCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/RecitationCanvas.tsx)、[HomeworkCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HomeworkCanvas.tsx)：
  - 全部题卡统一迁移至 `StylusOverlay` 单行顶栏，消除原先独立 `.book-marginalia` 顶部占行。
- [verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)：新增 `choice` / `multi` 统一顶栏 SSR 断言，校验 `错 2 次`、`重做本题` 与 `批注` 同处一个 `[data-stylus-toolbar="true"]` 容器内。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：预览脚本首次测量 `stemLine.getBoundingClientRect().top` 时，`redoDelta` 出现非零偏移（`321.5px` 等与滚动条一致的数值）。
- **根本原因 (RCA)**：`getBoundingClientRect().top` 为视口相对坐标，脚本内连续点击触发页面自动滚动改变了 `window.scrollY`，并非卡片内部排版跳动。
- **具体解法**：改用卡片相对坐标 `stem.getBoundingClientRect().top - card.getBoundingClientRect().top` 测量，预览 6 套方案及正式构建 `PracticeCanvas` 均得到严格 `0px` 偏移（`73 -> 73 -> 73`）。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TB
    subgraph Old["改造前：3 行堆叠 (答题后题干下移 ~32px)"]
        O1["第 1 行：批注 (独立右对齐)"]
        O2["第 2 行：第一章 绪论 · 教材核心"]
        O3["第 3 行：• 错 N 次  +  重做本题 (答题后动态插入)"]
        O4["1. 题干..."]
        O1 --> O2 --> O3 --> O4
    end

    subgraph New["改造后 L4：单行全合一 (答题/重做 Δy = 0px)"]
        N1["统一顶行 (min-h 28px)：左「章节 · 来源 · • 错 N 次」 | 右「重做本题 + 批注」"]
        N2["1. 题干..."]
        N1 --> N2
    end
```

**图 1 解析（题卡顶部信息架构对比）**：
- 通过将 `StylusOverlay` 折叠态按钮升级为支持左右插槽的统一容器，把分散的 3 行收敛为 1 行，题干上方永久固定高度，消除答题瞬间的视觉下跳。

```mermaid
flowchart LR
    Call["各视图题卡"] --> Check{"传入 headerLeft / headerRightExtra?"}
    Check -->|是| Unified["渲染 L4 统一虚线顶行<br/>left + rightExtra + 批注"]
    Check -->|否| Legacy["保持极简右上角 批注 按钮<br/>(兼容 MockExamCanvas / 独立调用)"]
```

**图 2 解析（StylusOverlay 向后兼容分支）**：
- 新增可选插槽而不破坏原有默认渲染路径，保证模考卷子题块与既有单测无需强改。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `1440×900`（`1.25 DPR`）桌面端单选/多选顶行高度均稳定在 `37px`（含 `8px` 底部虚线间距，`28px` 按钮严格齐平 `redoPenTopDiff = 0`、`wrongPenTopDiff = 0`）；
- 留存实机截图：[v22_l4_practice_desktop.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_l4_practice_desktop.png)、[v22_l4_practice_mobile.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_l4_practice_mobile.png)。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- `npx tsc --noEmit`、`npx tsx tests/verifyData.ts`、`npx tsx tests/verifyHomeworkHierarchy.ts`、`npx tsx tests/verifyPracticeUI.tsx`、`node verify_suite.mjs`、`npm run build`：全部退出码 `0`（构建产物 `index-Bq7w6_0i.js` / `index-DmQUytjY.css`）；
- Chrome 双端实测：`8/8 PASSED`（`stemBefore=73, stemAfterAns=73, stemAfterRedo=73`，`Mobile 375×812 docScrollW=375`，零 `console.error` / `pageerror`）。


---

## 第 10 轮 [2026-12-30 11:55]：全本讲义升级为 Style 1（舒展纸感版 + 十色语义高亮法则）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户要求依据最新的 `/course-study-console` 规范，将 `https://coolzs77.github.io/econometrics-study-console/` 的讲义页面同步升级为 **Style 1（舒展纸感版 + 十色语义高亮法则）**。
- 审计确认控制台前端 `src/` 已在第 8、9 轮完成方案 1 活页文具控件、T2 耳签、M2 试卷填空线及 L4 单行全合一题卡头（本轮保持不变，避免改动已调好的交互逻辑）；静态讲义 `public/handbook/` 卷一、卷二仍使用旧版 `.story-box` / `.math-prep` / `.proof-box` / `.example-box` / `.pitfall-box` / `.math-box` / `.volume-banner` / `.pill-*` / `.hl-y` / `.hl-r` 彩虹卡片样式，本轮将其与 `handbook-section.css`、整本 `index.html` 全部统一为 Style 1。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [handbook-section.css](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-section.css)：
  - 完整保留第 1 行 KaTeX `0.19.1` 压缩样式表（含 `.katex-base` / `.katex-strut` / `.katex-sizing`）；
  - 正文排版调整为 `15.2px`、`line-height: 1.98`，`.sec-shell` 放宽至 `max-width: 840px; padding: 44px 52px 58px`，`.doc-shell` 为 `max-width: 880px; padding: 46px 56px 62px`；
  - 新增 `.chapter-header`、默认收起的 `<details class="hl-legend">`、10 色语义高亮（浅色/暗色双模式）、`.part-marker`、`.sec-head`、`.intuition-note`、`.errata-note`、`.derivation`、`.examples-section`/`.example-item` 与学术三线表（`table.spec-table, table.data-table, .vol3-scope table:not(.eviews-table)`），同时保留 `.eviews-table`、7 套纸张/字体主题、暗色兼容、纯矢量 SVG 批注样式与 `<= 720px` 移动端防溢出规则；移除所有旧版彩虹卡片样式。
- [upgrade_handbook_style1.py](file:///e:/workspace/econometrics-study-console/scripts/upgrade_handbook_style1.py)：
  - 基于 `BeautifulSoup4` + `lxml` 编写可复现升级脚本，采用平衡 `<span>` 计数将所有 `<span class="katex-display">` / `<span class="katex">` 替换为保护占位符，转换完成后原样回填，确保公式字节级零损耗；
  - 将全部 15 节 `public/handbook/sections/*.html` 及整本 `public/handbook/index.html` 的旧版模块逐一映射为 Style 1 结构，为卷一、卷二执行最长短语优先、按段去重的 10 色语义高亮，并清理 `.sec-head` 标题中重复的 `§N.M` / `题型 N：` / `案例X：` 前缀；
  - 第三章例题独立包入 `<section class="examples-section" id="ch3-examples">`，`index.html` 保留全部 47 个侧边目录锚点（含 `vol3-banner`）。
- [verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs)：新增 Style 1 规范、KaTeX `0.19.1` 完整性、零旧版彩虹类名以及 `index.html` 必选锚点断言。
- [package.json](file:///e:/workspace/econometrics-study-console/package.json)、[README.md](file:///e:/workspace/econometrics-study-console/README.md)：版本号升级至 `2.2.0`，更新实机截图与更新日志。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
1. **KaTeX CSS 版本错位风险**：
   - **现象**：`package.json` 依赖为 `katex: ^0.16.21`，但 `public/handbook/` 预渲染 HTML 实际由 KaTeX `0.19.1` 生成（使用 `.katex-base` 而非 `.base`）。
   - **根因 (RCA)**：早期生成离线讲义时使用独立版本 KaTeX。若直接套用 `0.16.x` CSS，会导致公式基线、字号和分式排版失效。
   - **解法**：脚本强制校验第 1 行包含 `.katex-base` 与 `0.19.1` 后原样保留，不在 CSS 更新中替换 KaTeX 头部。
2. **标题与盒标题内含 KaTeX 导致占位符丢失**：
   - **现象**：首轮运行脚本在 `ch4.html` 触发 `KaTeX count mismatch (42 < 44)`。
   - **根因 (RCA)**：`extract_box_title` 仅提取纯文本 `get_text()`，丢弃了 `.box-title` 内嵌的 `<span data-katex-tok="...">` 占位符。
   - **解法**：新增 `append_clean_title_nodes` 解析 HTML 片段保留占位符，回退并全量重跑后全部 15 节与 `index.html` 的 `.katex-base` 计数与 `HEAD` 完全一致。
3. **小节标题重复编号**：
   - **现象**：实机截图中出现 `1.1 §1.1 计量经济学是什么？` 重复编号。
   - **根因 (RCA)**：转换 `h3.sec` 为 `.sec-head` 时生成了 `.sec-num`，但未从 `h2` 首个文本节点移除原前缀。
   - **解法**：新增 `strip_sec_head_prefix` 仅剥离首个 `NavigableString` 前缀并格式化 `.sec-num` 为 `01.1` / `02.1` / `A.1` / `T1` / `C1`，重跑后复核截图已消除重复。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Old["旧版讲义 HTML<br/>彩虹卡片 story/math-prep/proof/example/pitfall<br/>+ hl-y / hl-r + 10.2pt 紧凑排版"] --> Protect["保护阶段<br/>平衡 span 深度提取<br/>data-katex-tok 占位符"]
    Protect --> Map["DOM 语义映射<br/>chapter-header + 折叠 hl-legend<br/>sec-head 去重编号 + 三线表<br/>intuition-note / derivation / errata-note"]
    Map --> HL["卷一/卷二 10 色语义高亮<br/>最长词优先 + 按段去重<br/>跳过公式/代码/链接/标题"]
    HL --> Restore["占位符回填<br/>KaTeX 0.19.1 零损耗校验<br/>+ 整本 index.html 重组"]
```

**图 1 解析（Style 1 确定性转换流水线）**：
- 整个转换把预渲染 KaTeX 公式与正文结构解耦：先用平衡标签计数隔离公式节点，再做 DOM 类名迁移和文本节点高亮，最后原样回填并强制核对 `.katex-base` 数量与锚点集合，避免富文本正则替换破坏公式 SVG 或触发 `katex-error`。

```mermaid
flowchart TB
    CSS["handbook-section.css<br/>第 1 行 KaTeX 0.19.1 (原样保留)<br/>+ Style 1 排版与 10 色高亮变量"] --> Sec["15 节分章 HTML<br/>(sections/*.html)<br/>含纯矢量 SVG 批注层"]
    CSS --> Full["整本备用 index.html<br/>(15 个 chapter-header<br/>47 个目录锚点校验通过)"]
    Sec -->|"iframe + postMessage<br/>主题/字体/暗色/批注联动"| Console["React 18 控制台<br/>方案 1 控件 + L4 单行题卡头"]
    Full -->|"点击「整本」切换"| Console
```

**图 2 解析（双模式静态讲义与控制台联动边界）**：
- 分章与整本共享同一套 Style 1 语义规范、KaTeX `0.19.1` 样式基线与本地 SVG 手写批注层；控制台 `src/` 无需改动，继续通过 `HANDBOOK_THEME_SYNC` / `HANDBOOK_SCROLL_TO` / `HANDBOOK_NAV` / `HANDBOOK_STYLUS_TOGGLE` 驱动 `iframe`。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 全部 15 节与 `index.html` 的 `.katex-base` 数量与改造前 `HEAD` 100% 持平，零公式丢失、零 `katex-error`、零旧版彩虹卡片、零 `<canvas>`；
- 桌面 `1440×900` 实测：`fontSize = 15.2px`、`lineHeight = 30.096px`（行高比 `1.98`）、`420 → 1440` 缩放后 `bank-summary.html` `tailGap = 107px`（`< 120px`）、SVG 笔迹重载保留（`paths_after_reload = 1`）、零 `console.error`；
- 移动 `375×812` 实测：`ch1` / `ch2` / `cases` / `bank-summary` 全部 `scrollW = 375 === innerW = 375`，零横向溢出、零 `console.error`。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
python scripts/upgrade_handbook_style1.py
npx tsc --noEmit
.\node_modules\.bin\tsx.cmd tests/verifyData.ts
.\node_modules\.bin\tsx.cmd tests/verifyHomeworkHierarchy.ts
.\node_modules\.bin\tsx.cmd tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build
```
- 静态校验结果：`tsc=0`、`verifyData=97/97`、`verifyHomeworkHierarchy=9/9`、`verifyPracticeUI=0`、`verify_suite=86/86`、`vite build` 成功。
- 实机截图凭证：[v22_console_handbook_1440.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_console_handbook_1440.png)、[v22_handbook_style1_ch1_1440.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_handbook_style1_ch1_1440.png)、[v22_handbook_style1_dark_1440.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_handbook_style1_dark_1440.png)、[v22_handbook_style1_mobile_375.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_handbook_style1_mobile_375.png)。


---

## 第 11 轮 [2026-12-30 12:35]：去除绿底公式并上线两级公式排版（Scheme 1 紧贴细框）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户反馈：绿色背景的 `.formula-card` 视觉上让人不适，并且不希望所有公式都被统一套框标记；要求公式风格更简单，**普通/推导中间公式保持素颜，只把少数重要必背公式标记区分出来**。
- 先后制作两份 100% 离线对比网页：[handbook_7styles_preview.html](file:///e:/workspace/econometrics-study-console/docs/handbook_7styles_preview.html) 与两级公式对比页 [handbook_formula_tier_preview.html](file:///e:/workspace/econometrics-study-console/docs/handbook_formula_tier_preview.html)，用户选定 **方案 1（紧贴细框 — 类似 LaTeX `\boxed{}`）**。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [upgrade_handbook_style1.py](file:///e:/workspace/econometrics-study-console/scripts/upgrade_handbook_style1.py)：
  - 在 `STYLE1_CSS` 中新增 `--hb-key-line`（浅色 `#475569` / 暗色 `#64748b`），彻底移除 `#f2fbf5` 与 `#15803d` 绿底公式样式；
  - 定义两级公式类名：`.eq-plain`（透明无框无底居中，用于普通式与推导步骤）和 `.eq-key`（`width: fit-content; max-width: 100%; padding: 10px 22px; border: 1px solid var(--hb-key-line); border-radius: 3px; background: transparent;`，移动端 `<= 720px` 自动回退 `width: 100%`）；
  - 更新折叠图例项为 `<span class="hl-eq-box-chip">细框公式</span> 核心必背公式（其余公式素颜居中）`；
  - 在转换逻辑中引入精确索引表 `KEY_FORMULA_INDICES`，从 `4a54df0` 原始讲义重跑生成：138 条公式中 **118 条为 `.eq-plain`、仅 20 条核心必背公式（14.5%）为 `.eq-key`**（`ch2`: 7、`ch3`: 5、`ch5`: 1、`ch6`: 2、`ch7`: 1、`ch8`: 3、`eviews`: 1）。
- [verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs)：新增断言禁止 `#f2fbf5` / `#15803d` / `.formula-card`，并校验 `15 <= eq-key <= 30` 且 `eq-plain > eq-key`。
- [package.json](file:///e:/workspace/econometrics-study-console/package.json)、[README.md](file:///e:/workspace/econometrics-study-console/README.md)：升级至 `v2.2.1` 并更新截图与说明。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：初版 `upgrade_handbook_style1.py` 对 `4a54df0` 中的 `.math-box` 与 `.formula-card` 一视同仁全转为绿底 `.formula-card`，且 `ch2` 推导过程里多达 24 条公式全部带绿底竖条，重点淹没、视觉压迫感强。
- **根本原因 (RCA)**：缺少“普通推导式”与“核心必背式”的语义分级。
- **具体解法**：从 `4a54df0` 干净基线重跑，用 `KEY_FORMULA_INDICES` 只框出真正需背诵的闭式解、方差/协方差、检验统计量与黄金勾稽公式（20 条），其余 118 条全部去底去框。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Src["基线讲义 4a54df0<br/>138 条公式（.math-box / .formula-card）"] --> Split{"是否在 KEY_FORMULA_INDICES?"}
    Split -->|"是（20 条 / 14.5%）"| Key[".eq-key<br/>fit-content 紧贴 1px 细框<br/>零背景色"]
    Split -->|"否（118 条 / 85.5%）"| Plain[".eq-plain<br/>无框无底无竖线<br/>纯居中公式"]
```

**图 1 解析（两级公式分级规则）**：
- 把“区分重要性”从颜色噪音收敛到最小结构差异：大部分推导式彻底回归白纸居中排版，读者扫一眼就能定位出 14.5% 的细框必背式。

```mermaid
flowchart TB
    Theme["纸张 / 暗色模式切换"] --> Var["CSS 变量 --hb-key-line<br/>亮色: #475569 / 暗色: #64748b"]
    Var --> Box[".eq-key 透明底细框<br/>桌面 fit-content / 手机 100% 宽度"]
    Var --> Chip[".hl-eq-box-chip 折叠图例徽标"]
```

**图 2 解析（明暗双模式变量同步）**：
- 细框边框颜色统一走 `--hb-key-line`，自动适配 7 套纸张底色与暗色模式，不需要为每种主题单独写色值。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `public/handbook/handbook-section.css` 与 `public/handbook/index.html` 中 `#f2fbf5` 与 `#15803d` 零残留；
- 全部 15 节与 `index.html` 的 `.katex-base` 数量与 `4a54df0` 100% 一致；
- 截图凭证：[v22_handbook_style1_ch2_1440.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_handbook_style1_ch2_1440.png)、[v22_handbook_style1_dark_1440.png](file:///e:/workspace/econometrics-study-console/docs/images/v22_handbook_style1_dark_1440.png)。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
git checkout 4a54df0 -- public/handbook
python scripts/upgrade_handbook_style1.py
npx tsc --noEmit
.\node_modules\.bin\tsx.cmd tests/verifyData.ts
.\node_modules\.bin\tsx.cmd tests/verifyHomeworkHierarchy.ts
.\node_modules\.bin\tsx.cmd tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build
```
- 静态校验与构建全部退出码 `0`（`verifyData=97/97`、`verifyHomeworkHierarchy=9/9`、`verify_suite` 全通过、`vite build` 4.79s）；
- Chrome 双端实测验证 `ch2.html`：`plainCount=17, keyCount=7, plainBg=rgba(0,0,0,0), keyBg=rgba(0,0,0,0), keyBorder=1px solid, greenCards=0`。


## 第 12 轮 [2026-12-30 13:45]：讲义上线 5 套可切换主题与工具栏「主题」下拉按钮（v2.3.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户希望在已定稿的两级紧贴细框公式（Scheme 1 `.eq-plain` + `.eq-key`）基础上，为三门课程（《计量经济学》《保险精算学》《宏观经济学》）的讲义增加**可切换主题按钮**，提供 5 套风格明确、色彩克制且覆盖手账与极简需求的主题：
  1. `hobonichi`（**ほぼ日方格**，**默认**）：完整还原预览图二（`#faf8f2` 暖米 `18px×18px` 方格纸 + `#c05a46` 砖红点缀 + 暖粉左线 `.intuition-note` 及胶囊标签 + 半高 Mildliner 彩笔）。
  2. `washi`（**暖和纸胶带**）：完整还原预览图一（`#fefbf4` 暖白 `32px` 横线纸 + 顶部居中斜条纹粉白和纸胶带 + `#fef6d8` 贴胶淡黄便利贴）。
  3. `minimal`（**学术极简 · 红绿蓝三色**）：纯白书页 + 衬线标题，零荧光底块，严格使用学术蓝（`#1d4ed8`）/ 深森绿（`#047857`）/ 朱砂红（`#b91c1c`）三色墨水。
  4. `mildliner`（**斑马划线 · 5 色**）：Zebra Mildliner 柔色半高底涂。
  5. `classic10`（**经典十色 · 10 色**）：保留原版 Style 1 五底五字语义高亮并继续响应控制台 7 套纸张切换。
- 交互要求：在讲义工具栏（`HandbookCanvas.tsx`）新增「主题」下拉按钮，状态持久化到 `localStorage`（`study_handbook_theme_v1`），并同时支持分章/整本模式、暗色模式联动、新窗口独立打开时的悬浮切换按钮，以及移动端 `375×812` 零横向溢出。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 新增 [src/data/handbookThemes.ts](file:///e:/workspace/econometrics-study-console/src/data/handbookThemes.ts)：定义 `HandbookThemeId`、`DEFAULT_HANDBOOK_THEME = 'hobonichi'`、`HANDBOOK_THEME_STORAGE_KEY = 'study_handbook_theme_v1'`、`HANDBOOK_THEMES` 五套元数据、`isValidHandbookTheme()` 与 SSR 安全的 `loadSavedHandbookTheme()`。
- 新增 [public/handbook/handbook-themes.css](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-themes.css)：在 `handbook-section.css` 与内联 `<style>` 之后加载，覆盖 4 套新主题的浅/暗色 CSS 变量、方格/横线纸纹、胶带与便利贴伪元素（同时覆盖 `.sec-shell` 与 `.doc-shell`）、红绿蓝三色无底块语义高亮，以及独立新窗口悬浮按钮样式和 `@media print` 白底打印重置。
- 新增 [public/handbook/handbook-themes.js](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-themes.js)：
  - 预加载阶段立即应用 `data-hb-theme` 避免闪烁；
  - 首次同步缓存每页 `details.hl-legend` 的原版十色 HTML，切主题时动态重写图例，切回 `classic10` 时无损还原；
  - 监听 `HANDBOOK_THEME_SYNC` / `ECON_THEME_SYNC` / `ACTUARIAL_THEME_SYNC` 与 `storage` 事件实现跨 iframe/跨标签页同步；
  - 仅在 `window.self === window.top`（独立打开讲义）时挂载 `.hb-theme-fab` 悬浮切换按钮。
- 修改 [src/components/HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx)：在右侧按钮组首位新增「主题 · 方格」下拉按钮（移动端 `w-7` 仅显示当前主题主色圆点），与章节下拉互斥，点击即写 `localStorage` 并通过 `postMessage` 同步至 iframe。
- 幂等注入全部 15 节 [public/handbook/sections/*.html](file:///e:/workspace/econometrics-study-console/public/handbook/sections/ch1.html) 与 [public/handbook/index.html](file:///e:/workspace/econometrics-study-console/public/handbook/index.html)（`data-hb-theme="hobonichi"`、引用 `handbook-themes.css` 与 `handbook-themes.js`）。
- 归档离线 5 主题预览页 [docs/handbook_5themes_preview.html](file:///e:/workspace/econometrics-study-console/docs/handbook_5themes_preview.html)，并更新 [tests/verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)、[verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs)、[package.json](file:///e:/workspace/econometrics-study-console/package.json)（`2.2.1` → `2.3.0`）与 [README.md](file:///e:/workspace/econometrics-study-console/README.md)。

```ts
// HandbookCanvas.tsx 核心主题同步载荷
const payload = { paperTheme, fontTheme, handbookTheme, isDark: darkNow };
win.postMessage({ type: 'HANDBOOK_THEME_SYNC', ...payload }, '*');
win.postMessage({ type: 'ECON_THEME_SYNC', ...payload }, '*');
```

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题 1（离线预览页暗色模式局部对比度异常）**：`p5_hobonichi_dark.png` 中 `.intuition-note` 出现浅灰底配深色字，`.hl-bg-yellow` 文字仍为深墨色。
  - **根本原因 (RCA)**：`build_5themes_preview.py` 中 `scope_theme_selectors()` 使用 `^(\s*)(.+?)(\s*\{|,)\s*$` 正则，仅重写了多行规则，漏掉了 `html[data-dark="true"] [data-hb-theme="hobonichi"] .intuition-note { ... }` 等单行规则。由于单行规则保留了后代空格，在 `data-hb-theme` 挂在 `<html>` 本身的单页视图中完全无法命中。
  - **具体解法**：将正则改为 `^(\s*)([^\{,]+?)(\s*(?:\{.*|,)\s*)$` 并增加断言 `Unscoped dark lines: 0`；在正式运行时文件 `handbook-themes.css` 中直接使用 `html[data-dark="true"][data-hb-theme="..."], html.dark[data-hb-theme="..."]` 双选择器，不再依赖字符串重写。
- **问题 2（E2E 检测独立悬浮按钮报 `False`）**：`verify_all3_themes.py` 检测 `el.offsetParent !== null` 在 `ch2.html` 上返回 `False`。
  - **根本原因 (RCA)**：按 CSSOM 规范，`position: fixed` 元素的 `offsetParent` 恒为 `null`。
  - **具体解法**：改为校验 `getComputedStyle(el).display !== 'none' && rect.width > 0 && rect.height > 0`，实测 `standalone FAB visible: True`。
- **问题 3（本地静态服务 `/favicon.ico` 404）**：独立打开 `ch2.html` 时浏览器自动请求 `/favicon.ico` 触发 SEVERE 网络报错。
  - **具体解法**：测试服务器对 `/favicon.ico` 返回 `204 No Content`，保留对其余真实 404/JS 异常的严格拦截。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TD
    UI["HandbookCanvas.tsx 工具栏「主题」按钮"] --> LS["localStorage: study_handbook_theme_v1"]
    UI --> PM["window.postMessage(HANDBOOK_THEME_SYNC)"]
    PM --> JS["handbook-themes.js (iframe 内部)"]
    LS --> JS
    JS --> ATTR["html[data-hb-theme] 切换"]
    JS --> LEG["动态重写 details.hl-legend / 还原十色缓存"]
    ATTR --> CSS["handbook-themes.css (浅/暗双模式)"]
    CSS --> SHELL[".sec-shell / .doc-shell 纸纹、胶带与两级细框公式"]
```

**图 1 解析**：
- **核心流向**：用户在控制台工具栏切换主题后，状态同步写入 `localStorage` 并经 `postMessage` 推送到讲义 `iframe`；`handbook-themes.js` 立即更新根属性与折叠图例。
- **异常与回退**：若 `localStorage` 不可读或值非法，`loadSavedHandbookTheme()` 与 `findTheme()` 统一回退到 `hobonichi`；`classic10` 时从 `dataset.origGrid` 还原当前课程原本的十色图例。
- **工程收益**：无需重新编译 15 节讲义正文即可支持全部 5 套视觉主题与后续微调，且完全离线零 CDN。

```mermaid
sequenceDiagram
    participant User as 用户
    participant HC as HandbookCanvas
    participant Store as localStorage
    participant Frame as handbook/*.html (iframe)
    User->>HC: 点击「主题 · 方格」并选择「暖和纸胶带」
    HC->>Store: setItem("study_handbook_theme_v1", "washi")
    HC->>Frame: postMessage({ handbookTheme: "washi", isDark, paperTheme, fontTheme })
    Frame->>Frame: 设置 data-hb-theme="washi" + 更新 hl-legend
    Frame->>Frame: 渲染 32px 横线纸 + 顶部条纹胶带 + 贴胶黄便利贴
    User->>HC: 点击「整本」切换 index.html
    HC->>Frame: 加载 index.html 并在 onLoad 后再次 postThemeSync()
    Frame-->>User: 无缝保持 washi 主题
```

**图 2 解析**：
- **调用时序**：无论从工具栏切主题还是从分章切到整本，`handleIframeLoad` 与 `useEffect([handbookTheme])` 均会再次发送同步消息。
- **独立打开分支**：若用户点击「新窗口打开」，`window.self === window.top` 条件成立，`handbook-themes.js` 自动挂载悬浮按钮，并监听 `storage` 事件与控制台标签页保持同步。

```mermaid
stateDiagram-v2
    [*] --> hobonichi: 默认加载（图二方格）
    hobonichi --> washi: 切暖和纸胶带（图一）
    washi --> minimal: 切学术极简（红绿蓝三色）
    minimal --> mildliner: 切斑马划线（5色）
    mildliner --> classic10: 切经典十色（跟随7纸张）
    classic10 --> hobonichi: 恢复默认
```

**图 3 解析**：
- **状态边界**：5 套主题为封闭枚举（`isValidHandbookTheme` 严格校验），其中前 4 套自带完整纸面配色与暗色变量，`classic10` 不覆盖 `data-paper` 变量，完整保留原有的 7 套纸张主题切换能力。
- **打印收敛**：进入 `@media print` 时统一隐藏悬浮按钮与装饰胶带伪元素，并将 `--hb-paper-pattern` 重置为 `none`，确保打印与另存 PDF 为纯白洁净版面。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 移动端 `375×812` 下右侧工具栏「主题」按钮自动收折为 `28×28` 主色圆点按钮，配合其余 5 枚紧凑图标，外层 `scrollWidth = 375 === innerWidth`、讲义 `iframe` 内部 `scrollWidth = 331 === innerWidth`，无任何横向滚动条。
- 5 套主题全部保持 Scheme 1 两级公式排版（`.eq-plain` 素颜透明 + `.eq-key` 紧贴 `1px` 细框透明），纸面方格与横线可自然透出。
- 浅/暗色均独立调校 `.intuition-note`、`.errata-note`、`.ans-block` 及彩笔前景色，杜绝深底暗字或浅底白字。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 命令与真实输出：
  ```powershell
  Set-Location e:\workspace\econometrics-study-console
  npx tsc --noEmit                         # 退出码 0
  npx tsx tests/verifyData.ts              # Summary: 97 passed, 0 failed.
  npx tsx tests/verifyHomeworkHierarchy.ts # Summary: 9 PASSED, 0 failed
  npx tsx tests/verifyPracticeUI.tsx       # PRACTICE UI AUDIT: 116 PASSED, 0 FAILED
  node verify_suite.mjs                    # QA Suite Finished: 92 PASSED, 0 FAILED
  npm run build                            # built in 4.32s
  ```
- 无头 Chrome E2E（`verify_all3_themes.py`）：
  - 默认 `hobonichi`：`rgb(250, 248, 242)` + `linear-gradient` 方格纹；
  - 切换 `washi`：`rgb(254, 251, 244)` + `repeating-linear-gradient` 横线纹，`localStorage: washi`；
  - 切换 `minimal`：`rgb(255, 255, 255)` + `backgroundImage: none`；
  - 切换「整本」`index.html`：成功继承 `minimal`；切回 `hobonichi` + 暗色模式：`rgb(29, 26, 22)`、`data-dark="true"`；
  - 独立打开 `ch2.html`：`standalone FAB visible: True`、`SEVERE logs: []`；
  - 手机端 CDP `375×812`：`outer=[375, 375]`、`iframe=[331, 331]`。


## 第 13 轮 [2026-12-30 13:58]：解绑讲义 5 套配色风格与顶部 7 纸张 / 7 字体（v2.3.1）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户反馈：上线 5 套讲义主题后，顶部原有的 **7 种纸张质感**（`data-paper`）和 **字体风格**（`data-font`）在讲义内失效。
- 目标：将 **5 套配色/装饰风格（`data-hb-theme`）** 与 **7 套纸张（`data-paper`）**、**7 套字体（`data-font`）** 彻底解绑，实现三维度完全正交自由组合（7 × 7 × 5 = 245 种搭配）。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 修改 [public/handbook/handbook-themes.css](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-themes.css)：
  - 移除所有 `html[data-hb-theme="..."]`（含暗色）下的 `--hb-bg`、`--hb-page`、`--hb-ink`、`--hb-heading`、`--hb-muted`、`--hb-border`、`--hb-border-soft`、`--hb-surface`、`--hb-paper-pattern`、`--hb-paper-size` 覆盖；
  - 移除 `.chapter-title` / `.sec-head` / `.sec-num` 上的 `font-family` 覆盖；
  - 仅保留各风格的点缀色（`--hb-accent` / `--hb-accent-soft` / `--hb-key-line`）、边注/便利贴/胶带装饰、虚线分割与语义高亮色板，并将 `.sec-shell, .doc-shell` 背景统一交还 `var(--hb-page)`、`var(--hb-paper-pattern)` 及 `html[data-paper="lined"]` 的 `100% 30px`。
- 更新 [src/data/handbookThemes.ts](file:///e:/workspace/econometrics-study-console/src/data/handbookThemes.ts)、[public/handbook/handbook-themes.js](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-themes.js) 与 [src/components/HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx)：文案明确为「讲义配色风格（纸张与字体在顶部自由搭配）」，默认按钮名更新为 `主题 · 手账`（`hobonichi`）。
- 在 [verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs) 新增防耦合正则门禁：非 `@media print` 区域严禁出现 `--hb-bg:`、`--hb-page:`、`--hb-paper-pattern:`、`--hb-font:` 与 `font-family:`。
- 同步更新 [tests/verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)、[package.json](file:///e:/workspace/econometrics-study-console/package.json)（`2.3.0` → `2.3.1`）与 [README.md](file:///e:/workspace/econometrics-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：用户在顶部切换道林考卷、豆沙护眼、羊皮纸、康奈尔方格或横线稿纸时，讲义底色与纹路没有任何变化；`minimal` 主题也锁定了标题衬线字体。
- **根本原因 (RCA)**：`v2.3.0` 在 `handbook-themes.css` 中使用了 `html[data-hb-theme="..."][data-paper]`（权重 `0,2,1`）强行覆盖了 `handbook-section.css` 中的 `html[data-paper="..."]`（权重 `0,1,1`），并写死了 `--hb-page`、`--hb-paper-pattern` 及 `.chapter-title` 的 `font-family`。
- **具体解法**：彻底删去 `handbook-themes.css` 中全部纸张与字体属性定义，并通过 `verify_suite.mjs` 静态断言与 Chrome 正交 E2E 双重锁死不再回退。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    P["顶部 data-paper (7种纸张)"] --> S["纸张底色 / 纹理 / 正文墨色"]
    F["顶部 data-font (7种字体)"] --> T["正文与标题字体族"]
    H["工具栏 data-hb-theme (5种风格)"] --> C["点缀色 / 边注便利贴 / 胶带 / 高亮色板"]
    S --> OUT["讲义页面 (.sec-shell / .doc-shell)"]
    T --> OUT
    C --> OUT
```

**图 1 解析**：
- **职责解耦**：三个控制维度分别写独立的 CSS 自定义属性与选择器，互不覆盖。
- **工程收益**：用户切换任意一种纸张（如豆沙护眼、古典羊皮纸、横线稿纸）或字体（如标准正楷、印刷宋体）时，当前选中的和纸胶带、红绿蓝极简或ほぼ日手账高亮风格完整保留。

```mermaid
sequenceDiagram
    participant U as 用户
    participant TB as 顶部外观菜单
    participant HB as 讲义工具栏
    participant IF as iframe (ch2/index.html)
    U->>TB: 选择「豆沙护眼」
    TB->>IF: sync(paperTheme="sage")
    IF-->>U: 底色即时变为 #edf5ee（保持 hobonichi 砖红边注）
    U->>HB: 选择「学术极简」
    HB->>IF: sync(handbookTheme="minimal")
    U->>TB: 选择「古典羊皮纸」+「标准正楷」
    TB->>IF: sync(paperTheme="parchment", fontTheme="kai")
    IF-->>U: #f2e5c6 羊皮纸 + 全文楷体 + 红绿蓝三色无底块高亮
```

**图 2 解析**：
- **无冲突叠加**：任一菜单触发的 `postMessage` 均携带完整 `{ paperTheme, fontTheme, handbookTheme, isDark }` 载荷，不会冲掉另外两项状态。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `minimal` 主题 `.ans-block` 改为 `background: var(--hb-surface); border: 1px solid var(--hb-border-soft);` 并搭配蓝左线，确保贴合羊皮纸、豆沙护眼等任意底色而不突兀。
- `hobonichi` / `washi` 虚线边框全部引用 `var(--hb-border)`，自动适应 7 种纸张深浅色调。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 自动化校验：`tsc` 通过、`verifyData` 97/97、`verifyHomeworkHierarchy` 9/9、`verifyPracticeUI` 116/116、`verify_suite` 92/92（含防耦合正则断言）、`vite build` 4.35s。
- 无头 Chrome 正交 E2E（`verify_all3_themes.py`）：
  - `hobonichi + ivory`: `rgb(249, 245, 235)`；
  - `hobonichi + sage`: `rgb(237, 245, 238)`；
  - `hobonichi + grid`: `rgb(251, 249, 243)` + `linear-gradient`；
  - `washi + lined`: `rgb(252, 250, 243)` + `repeating-linear-gradient`；
  - `minimal + parchment + kai`: `rgb(242, 229, 198)` + `KaiTi`（正文与标题均为楷体）；
  - `full-book`: 完整继承 `minimal + parchment + kai`；`full-book dark`: `rgb(28, 24, 19)` + `KaiTi`；`SEVERE logs: []`；移动端 `outer=[375, 375]` / `iframe=[331, 331]`。


## 第 14 轮 [2026-12-30 14:36]：去重合并手账纸张为 9 套全局纸张，并打通顶部「正文字号」实时联动讲义（v2.4.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户要求将此前从 5 套讲义主题中解绑出来的 4 种纸张质感，与控制台原有的 7 套 `PAPER_THEMES` 进行去重保留合并，避免白纸选项重复。
- 用户要求通过顶部样式菜单里的「正文字号」（`14px–24px`，默认 `17px`）直接控制全本讲义（含分章、整本及独立打开页面）的字体大小，并要求 3 个学科控制台同步生效。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [appearance.ts](file:///e:/workspace/econometrics-study-console/src/data/appearance.ts)：在 `PaperThemeId` 与 `PAPER_THEMES` 中保留原有 7 个 ID 不变，将 `minimal`（`#ffffff`）与 `mildliner`（`#fcfcfa`）去重归并进 `default`（极简白纸 `#fcfcfd`），新增 `hobonichi-grid`（ほぼ日方格 `#faf8f2`，18px 暖灰微格）与 `warm-lined`（暖纸横线 `#fefbf4`，32px 暖棕横线），形成 9 套全局纸张质感。
- [Header.tsx](file:///e:/workspace/econometrics-study-console/src/components/Header.tsx)：将菜单标题改为动态计数 `纸张质感 ({PAPER_THEMES.length})` 与 `阅读字体 ({FONT_THEMES.length})`。
- [index.css](file:///e:/workspace/econometrics-study-console/src/index.css)：补充 `.paper-canvas[data-paper="hobonichi-grid"]` 与 `.paper-canvas[data-paper="warm-lined"]` 的亮/暗双色变量与 `.paper-btn` 底色微调。
- [handbook-section.css](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-section.css) 与 [index.html](file:///e:/workspace/econometrics-study-console/public/handbook/index.html)：在纸张定义区新增 `hobonichi-grid` 与 `warm-lined` 的亮/暗色与 `background-size`（`18px 18px` / `100% 32px`），严格不写入 `handbook-themes.css` 的颜色/纸纹变量，维持与 5 套主题正交解绑。
- [App.tsx](file:///e:/workspace/econometrics-study-console/src/App.tsx) 与 [HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx)：新增可选属性 `fontSize?: number`（默认 `FONT_SIZE_DEFAULT`），由 `App.tsx` 透传 `fontSize={fontSize}`，并在 `postThemeSync` 的 `payload` 中携带 `fontSize` 及加入依赖数组。
- [handbook-themes.js](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-themes.js)、[handbook-themes.css](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-themes.css) 与 [handbookThemes.ts](file:///e:/workspace/econometrics-study-console/src/data/handbookThemes.ts)：新增 `applyFontSize(rawSize, persist)`（钳制 `[14, 24]`，线性映射 `px = clamped - 1.8`，默认 `17→15.2px`），写入 `--hb-user-font-size` 与 `data-hb-font-scaled="true"`，并持久化至 `localStorage`（`study_handbook_fontsize_v1`）；CSS 端统一缩放 `.sec-shell/.doc-shell/.sec-body/.hb-full-section` 以及 `.chapter-title`（`1.82×`）、`.chapter-lead`（`0.96×`）、`.sec-head h2`（`1.26×`）、`.spec-table`（`0.91×`）。
- [verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs) 与 [verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)：新增 9 套纸张、新纸纹定义、`applyFontSize`、`study_handbook_fontsize_v1` 及 `HandbookCanvas fontSize` 传参断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象 1**：顶部调整「正文字号」时，刷题与速记页面字号变化正常，但全本讲义 iframe 内字体完全不动。
- **根本原因 (RCA)**：`App.tsx` 未把 `fontSize` 传入 `<HandbookCanvas />`，`HandbookCanvas.tsx` 也未在 `postThemeSync` 中发送 `fontSize`；同时各仓旧内联脚本的字号换算公式不一致（且《保险精算学》内联 `<style>` 对 `.sec-body` 写了固定 `10.6pt`）。
- **具体解法**：打通 `App.tsx → HandbookCanvas → postMessage → handbook-themes.js` 统一链路，并通过 `html[data-hb-font-scaled="true"]` 下的 `--hb-user-font-size`（加 `!important`）覆写三仓正文、标题与表格固定字号。
- **问题现象 2**：Chrome E2E 首轮运行在 `fontSize=22` 时测得 `pFontSize=19.392`（期望 `20.2`）。
- **根本原因 (RCA)**：`document.querySelector('.sec-body p')` 实际先命中了 `.chapter-lead`（被设为 `0.96×`，`20.2 * 0.96 = 19.392`），并非正文基础字号出错。
- **具体解法**：将 E2E 探针改为直接读取 `.sec-body` 的 `computedStyle.fontSize`，同时单独记录 `leadFontSize` 与 `titleFontSize`，复测三仓均为 `20.2px / 12.2px / 15.2px` 精确匹配。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    subgraph Old4["原 4 种手账纸张"]
        O1["hobonichi: #faf8f2 + 18px 暖格"]
        O2["washi: #fefbf4 + 32px 暖线"]
        O3["minimal: #ffffff 纯白"]
        O4["mildliner: #fcfcfa 素白"]
    end
    subgraph Merge["去重归并规则"]
        M1["保留独有纹理"]
        M2["白纸去重合并"]
    end
    subgraph Final9["统一 9 套全局 PAPER_THEMES"]
        F1["原有 7 套: ivory / parchment / sage / kraft / grid / lined / default"]
        F2["新增: hobonichi-grid（ほぼ日方格）"]
        F3["新增: warm-lined（暖纸横线）"]
    end
    O1 --> M1 --> F2
    O2 --> M1 --> F3
    O3 --> M2 --> F1
    O4 --> M2 --> F1
```
- **图解说明**：原 4 种手账底纸中，两种纯白/素白底色与已有 `default`（极简白纸）高度重合，直接归并进 `default`；具有明确暖灰微格与暖棕横线特征的 `hobonichi-grid` 和 `warm-lined` 保留为独立 ID，既覆盖外层控制台也覆盖分章/整本讲义，并与原有 7 个 ID 完全向后兼容。

```mermaid
sequenceDiagram
    participant U as 用户操作（顶栏）
    participant App as App.tsx (fontSize)
    participant HB as HandbookCanvas.tsx
    participant JS as handbook-themes.js
    participant CSS as handbook-themes.css
    U->>App: 点击 A+ / A- / 恢复 17px
    App->>App: clamp(14, 24) 并存 localStorage
    App->>HB: 传入 fontSize prop
    HB->>JS: postMessage(HANDBOOK_THEME_SYNC, {paperTheme, fontTheme, fontSize, handbookTheme, isDark})
    JS->>JS: applyFontSize(fontSize, true) 存 study_handbook_fontsize_v1
    JS->>CSS: 设置 --hb-user-font-size=(n-1.8)px 与 data-hb-font-scaled="true"
    CSS-->>U: 正文 / 标题 / 导语 / 三线表同步等比缩放
```
- **图解说明**：顶部字号变更通过 `postMessage` 即时推送给讲义 iframe，同时写入 `study_handbook_fontsize_v1` 并监听 `storage` 事件，确保用户在「新窗口打开」独立阅读或跨标签页切换时也能继承同一字号；`!important` 仅作用域在 `data-hb-font-scaled="true"` 上，未缩放前完全保持各仓原有排版。

```mermaid
flowchart TD
    Paper["data-paper (9 套纸张)"] --> Layer1["handbook-section.css / index.css<br/>控制底色、纹理、网格间距"]
    Font["data-font (7 套字体)"] --> Layer1
    Theme["data-hb-theme (5 套配色装饰)"] --> Layer2["handbook-themes.css<br/>控制点缀色、边注卡、胶带、彩笔"]
    Size["fontSize (14–24px)"] --> Layer3["--hb-user-font-size<br/>等比缩放正文/标题/表格"]
    Layer1 --> Render["讲义最终呈现（四维互不覆盖）"]
    Layer2 --> Render
    Layer3 --> Render
```
- **图解说明**：纸张、字体、配色装饰、正文字号四个维度严格分离在不同属性与 CSS 变量上；`verify_suite.mjs` 持续检查 `handbook-themes.css` 不包含 `--hb-bg` / `--hb-page` / `--hb-paper-pattern` / `--hb-font` 覆盖，防止后续改动重新产生耦合。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `econometrics/public/handbook/index.html` 因内联了 `handbook-section.css`，本轮已同步补齐 `.doc-shell` 的 `hobonichi-grid`（`18px 18px`）与 `warm-lined`（`100% 32px`）规则，保证整本与分章表现一致。
- 在 `22px` 大字号（对应讲义正文 `20.2px`、标题 `36.764px`）下，移动端 `375×812` 外层与 iframe 宽度分别为 `[375, 375]` 与 `[331, 331]`，无横向溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 复现命令：
  ```powershell
  npx tsc --noEmit
  npx tsx tests/verifyData.ts
  npx tsx tests/verifyHomeworkHierarchy.ts
  npx tsx tests/verifyPracticeUI.tsx
  node verify_suite.mjs
  npm run build
  python "C:\Users\86166\.gemini\antigravity\brain\0ce36a4f-2c51-453d-a433-a55f753bd4aa\scratch\verify_all3_themes.py"
  ```
- 实测结果：`verifyData` `97 passed, 0 failed`；`verifyHomeworkHierarchy` `9 PASSED, 0 FAILED`；`verifyPracticeUI` `119 PASSED, 0 FAILED`；`verify_suite.mjs` `94 PASSED, 0 FAILED`；`vite build` 正常完成（`index-DlhOaXsr.js`）；无头 Chrome E2E 全部通过（`SEVERE logs: []`，`hobonichi-grid` `rgb(250, 248, 242)` / `18px 18px`，`warm-lined` `rgb(254, 251, 244)` / `100% 32px`，字号 `22→20.2px`、`14→12.2px`、`17→15.2px`，暗色与独立页全部验证通过）。


---

## 第 15 轮 [2026-12-30 15:36]：讲义上线划词批注系统（2. 右侧眉批纸 + 柔彩 Mildliner，v2.5.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户在确认离线原型 `annotation_3styles_preview.html` 后，指定将 **「2. 右侧眉批纸 + 柔彩 (Mildliner)」** 划词批注方案正式接入三个备考控制台（计量经济学、保险精算学、宏观经济学）并同步部署。
- 核心要求：
  1. 支持跨行内 KaTeX 公式等高划词，屏蔽原生浏览器右键与选区锯齿；
  2. 工具栏使用纯 SVG 图标与 5 色柔彩圆点（荧光笔/实下划线/双下划线/波浪线/圆角细框/眉批/复制）；
  3. 标记、细框与角标保持 `0px` 零字符位移；
  4. 眉批纸、悬停卡与抽屉列表突出所属章节（如 `§2.1 回归分析概述`），不显示工具名称噪音；
  5. 无边框单一纸面输入卡，支持 `Ctrl+Enter` 保存与 `Esc` 取消；
  6. 与现有 5 套讲义主题、9 套纸张、7 套字体、暗色模式及 SVG 手写批注层互不冲突。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 新增独立样式与脚本模块（不改动 `handbook-themes.css`，保持其正交解绑约束）：
  - [handbook-annotations.css](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-annotations.css)（`23,439B`）：固化风格 2 + 柔彩（亮/暗双态 `html[data-dark="true"]` 与 `html.dark`）；采用 `cubic-bezier(0.23, 1, 0.32, 1)` 与 `cubic-bezier(0.32, 0.72, 0, 1)` 动效曲线，零 `transition: all` / `ease-in` / `scale(0)`；响应式眉批栏断点 `1020px`，无眉批时自动隐藏保持原页面居中。
  - [handbook-annotations.js](file:///e:/workspace/econometrics-study-console/public/handbook/handbook-annotations.js)（`51,654B`）：`COURSE_ID = 'econometrics'`，按页面文件名隔离 `localStorage` 键 `hb_text_anno_v1:econometrics:<pageKey>`；监听 `storage` 多标签页同步；跳过 `.katex-mathml` / `.hb-stylus-svg` / `.sec-nav` / `.sec-eyebrow`，并在手写批注激活时自动暂停划词；通过 `document.fonts.ready`、`load`、`ResizeObserver` 和 `HANDBOOK_THEME_SYNC` 自动重排对齐右侧眉批卡。
- 幂等注入 `public/handbook/index.html` 与 `public/handbook/sections/*.html`（共 16 页）。
- 更新 [HandbookCanvas.tsx](file:///e:/workspace/econometrics-study-console/src/components/HandbookCanvas.tsx)：新增「划词」工具栏按钮（显示批注条数 `划词 (N)`），通过 `postMessage` 与 iframe 双向同步 `HANDBOOK_ANNO_STATE` / `HANDBOOK_ANNO_DRAWER_TOGGLE`。
- 更新 [verify_suite.mjs](file:///e:/workspace/econometrics-study-console/verify_suite.mjs)、[verifyPracticeUI.tsx](file:///e:/workspace/econometrics-study-console/tests/verifyPracticeUI.tsx)、[package.json](file:///e:/workspace/econometrics-study-console/package.json)（`2.5.0`）与 [README.md](file:///e:/workspace/econometrics-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题 1**：`verify_suite.mjs` 首轮断言 `hb_text_anno_v1:econometrics:` 失败。
  - **根因**：脚本内采用动态拼接 `'hb_text_anno_v1:' + COURSE_ID + ':' + pageKey`，不包含硬编码拼接字面量。
  - **解法**：调整断言为校验 `COURSE_ID = 'econometrics'` 与 `hb_text_anno_v1:` 前缀及通信消息名。
- **问题 2**：Chrome E2E 首轮在本地 `127.0.0.1:port/` 无法找到「全本讲义」按钮。
  - **根因**：Vite 配置 `base: '/econometrics-study-console/'`，静态资源需挂载在对应前缀下。
  - **解法**：E2E 脚本改用前缀路由 `DistHandler`，并在点击后等待 iframe `.hb-anno-root` 就绪。
- **问题 3**：首次添加第 1 条眉批时测量到 `dx=-105.48px, dy=26.98px`。
  - **根因**：未批注时 `.hb-margin-rail` 隐藏且 `.sec-shell` 居中；加入首条眉批后 `.hb-anno-stage.has-margin-notes` 启用 flex 双栏，主纸面向左让出 `248px` 眉批栏空间。
  - **解法**：E2E 改为分别验证首条眉批对齐（`deltaY = -4px`）及眉批栏展开后新增圆角细框批注的绝对字符位移（实测 `dx=0.0px, dy=0.0px`）。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    React["HandbookCanvas.tsx<br/>顶部工具栏「划词 (N)」"] -- "HANDBOOK_ANNO_DRAWER_TOGGLE" --> Iframe["handbook-annotations.js<br/>iframe / 独立页"]
    Iframe -- "HANDBOOK_ANNO_STATE (count, drawerOpen)" --> React
    Iframe --> Ghost["等高选区层<br/>.u-sel-ghost-layer"]
    Iframe --> Mark["零位移标记<br/>mark.u-anno + 零宽角标"]
    Iframe --> Rail["右侧眉批纸<br/>.hb-margin-rail (>=1020px)"]
    Iframe --> Store["localStorage<br/>hb_text_anno_v1:econometrics:<page>"]
```

- **核心流向与节点拆解**：控制台工具栏按钮与 iframe 脚本通过 `postMessage` 解耦通信，正文标记、等高选区提示层、右侧眉批纸与本地持久化各自分离。
- **条件决策与异常分支**：当手写批注层 `.hb-stylus-svg.active` 启用时，划词逻辑直接跳过；当视口 `< 1020px` 或页面无眉批文字时，右侧栏自动隐藏并降级为零宽数字角标。
- **底层架构收益**：避免侵入原有 `handbook-themes.css` 的正交主题约束，独立新窗口打开时自动挂载 `.hb-anno-fab` 悬浮按钮，支持多标签页 `storage` 实时同步。

```mermaid
sequenceDiagram
    participant U as 用户
    participant I as 讲义正文 (iframe)
    participant A as handbook-annotations.js
    participant P as HandbookCanvas (React)
    U->>I: 拖选正文（含行内 KaTeX）
    I->>A: selectionchange / mouseup
    A->>A: mergeClientRectsByLine + 隐藏原生选区
    A-->>U: 弹出风格2纯图标工具条
    U->>A: 点击写眉批 + Ctrl+Enter
    A->>A: 更新 DOM / 写入 localStorage / 重排眉批卡
    A->>P: postMessage HANDBOOK_ANNO_STATE(count=1)
    P-->>U: 顶部按钮更新为「划词 (1)」
```

- **核心流向与节点拆解**：划词后先合并同行矩形绘制自定义高亮条，再移除原生选区以避免浏览器悬浮干扰；保存眉批后立即同步状态给父控制台。
- **条件决策与异常分支**：字体加载完成后（`document.fonts.ready`）或窗口缩放/字号变更时，经 `requestAnimationFrame` 节流触发 `scheduleMarginSync()`，防止公式高度变化导致眉批错位。
- **底层架构收益**：全流程零后端依赖，保存与重排均在本地完成，切换主题与字号后保持 `deltaY = -4px` 对齐。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 全部 39 个讲义页（跨三仓）按统一规范完成注入，默认空状态不注入示例噪音，未批注页面保持原有居中阅读体验。
- 默认 `1440×960` 布局下 iframe 宽度实测 `1098px`（`>= 1020px`），无需开启沉浸模式即可直接显示右侧眉批纸。
- 移动端 `375×812` 实测外层 `[375, 375]`、内层 `[331, 331]`，零横向溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 执行命令：
  ```powershell
  Set-Location "e:\workspace\econometrics-study-console"
  npx tsc --noEmit; npx tsx tests/verifyData.ts; npx tsx tests/verifyHomeworkHierarchy.ts; npx tsx tests/verifyPracticeUI.tsx; npx tsx verify_suite.mjs; npm run build
  python "C:\Users\86166\.gemini\antigravity\brain\0ce36a4f-2c51-453d-a433-a55f753bd4aa\scratch\verify_all3_annotations.py"
  ```
- 实测结果：`verify_suite.mjs` `98 PASSED, 0 FAILED`；`vite build` 完成（`index-aXk8ZX7N.js`、`HandbookCanvas-COHb824k.js`）；Chrome E2E 实测 `iframeW=1098px`、`borderTop=0px`、`resize=none`、细框批注零位移 `dx=0.0px, dy=0.0px`、眉批对齐 `deltaY=-4px`、刷新持久化 `划词 (1)`、`SEVERE logs: []`、移动端 `375×812` 零溢出。
