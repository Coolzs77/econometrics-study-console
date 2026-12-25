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
