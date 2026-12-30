import fs from 'fs';
import path from 'path';

const ROOT_DIR = process.cwd();
let passedAssertions = 0;
let failedAssertions = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passedAssertions++;
  } else {
    console.error(`  [FAIL] ${message}`);
    failedAssertions++;
  }
}

async function runTests() {
  console.log('====================================================');
  console.log('  Econometrics Study Console - QA Suite             ');
  console.log('====================================================\n');

  console.log('--- Phase 1: File Existence Verification ---');
  const requiredFiles = [
    'src/data/types.ts',
    'src/data/chapters.ts',
    'src/data/handbookSections.ts',
    'src/data/econometricsData.ts',
    'src/data/recitation.ts',
    'src/data/homeworkData.ts',
    'src/data/homework.ts',
    'src/data/terminology.ts',
    'src/data/examData.ts',
    'src/data/exam.ts',
    'src/data/keywords.ts',
    'src/data/index.ts',
    'src/services/syncService.ts',
    'src/services/annotationStorage.ts',
    'src/components/common/MarkdownViewer.tsx',
    'src/components/common/ClayQuestionNav.tsx',
    'src/components/common/ChapterSelect.tsx',
    'src/components/common/EViewsTableCard.tsx',
    'src/components/common/StylusOverlay.tsx',
    'src/components/Header.tsx',
    'src/components/LeftSidebar.tsx',
    'src/components/RightSidebar.tsx',
    'src/components/RecitationCanvas.tsx',
    'src/components/HomeworkCanvas.tsx',
    'src/components/PracticeCanvas.tsx',
    'src/components/MockExamCanvas.tsx',
    'src/components/HandbookCanvas.tsx',
    'src/components/SyncModal.tsx',
    'src/App.tsx',
    'src/index.css',
    'public/handbook/index.html',
    'public/handbook/handbook-section.css',
    'public/handbook/handbook-themes.css',
    'public/handbook/handbook-themes.js',
    'public/handbook/handbook-annotations.css',
    'public/handbook/handbook-annotations.js',
    'src/data/handbookThemes.ts',
    'public/handbook/sections/ch1.html',
    'public/handbook/sections/eviews.html',
    'public/handbook/sections/types.html',
    'public/handbook/sections/cases.html',
    'public/handbook/sections/bank-finals.html',
    'docs/计量经济学_期末复习全书汇总.md',
  ];

  for (const file of requiredFiles) {
    const filePath = path.join(ROOT_DIR, file);
    assert(fs.existsSync(filePath), `File exists: ${file}`);
  }
  const sectionsDir = path.join(ROOT_DIR, 'public/handbook/sections');
  const sectionFiles = fs.existsSync(sectionsDir)
    ? fs.readdirSync(sectionsDir).filter((f) => f.endsWith('.html'))
    : [];
  assert(sectionFiles.length === 15, `public/handbook/sections contains exactly 15 HTML files (got ${sectionFiles.length})`);
  const sectionErrors = [];
  for (const f of sectionFiles) {
    const html = fs.readFileSync(path.join(sectionsDir, f), 'utf-8');
    if (html.includes('<span class="katex-error"')) sectionErrors.push(`${f}: katex-error`);
    if (html.includes('QuestionNoteModal')) sectionErrors.push(`${f}: QuestionNoteModal`);
    if (!html.includes('econ_stylus_v1:')) sectionErrors.push(`${f}: missing stylus layer`);
    if (!html.includes('data-hb-theme="hobonichi"')) sectionErrors.push(`${f}: missing data-hb-theme`);
    if (!html.includes('handbook-themes.css')) sectionErrors.push(`${f}: missing handbook-themes.css`);
    if (!html.includes('handbook-themes.js')) sectionErrors.push(`${f}: missing handbook-themes.js`);
    if (!html.includes('handbook-annotations.css')) sectionErrors.push(`${f}: missing handbook-annotations.css`);
    if (!html.includes('handbook-annotations.js')) sectionErrors.push(`${f}: missing handbook-annotations.js`);
  }
  assert(sectionErrors.length === 0, `All 15 handbook sections have 0 katex-error, 0 QuestionNoteModal, stylus layer, and 5-theme wiring (${sectionErrors.join(', ')})`);
  const annoCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-annotations.css'), 'utf-8');
  assert(
    !annoCss.includes('transition: all') &&
      !annoCss.includes('transition:all') &&
      !annoCss.includes('ease-in;') &&
      !annoCss.includes('ease-in ') &&
      !annoCss.includes('scale(0)') &&
      annoCss.includes('cubic-bezier(0.23, 1, 0.32, 1)') &&
      annoCss.includes('cubic-bezier(0.32, 0.72, 0, 1)') &&
      annoCss.includes('@media (hover: hover) and (pointer: fine)') &&
      annoCss.includes('@media (prefers-reduced-motion: reduce)') &&
      annoCss.includes('html[data-dark="true"]') &&
      annoCss.includes('html.dark'),
    'handbook-annotations.css passes /animate audit and supports both data-dark and .dark'
  );
  const annoJs = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-annotations.js'), 'utf-8');
  assert(
    annoJs.includes("COURSE_ID = 'econometrics'") &&
      annoJs.includes("hb_text_anno_v1:") &&
      annoJs.includes('HANDBOOK_ANNO_STATE') &&
      annoJs.includes('HANDBOOK_ANNO_DRAWER_TOGGLE'),
    'handbook-annotations.js scopes storage key to econometrics and wires postMessage sync'
  );
  const themesCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-themes.css'), 'utf-8');
  const themesCssNoPrint = themesCss.replace(/@media print\s*\{[\s\S]*$/m, '');
  assert(
    ['hobonichi', 'washi', 'minimal', 'mildliner'].every((t) => themesCss.includes(`data-hb-theme="${t}"`)) &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="hobonichi"]') &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="washi"]') &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="minimal"]') &&
      themesCss.includes('#1d4ed8') && themesCss.includes('#047857') && themesCss.includes('#b91c1c') &&
      themesCss.includes('--hb-user-font-size') &&
      themesCss.includes('hobonichi-grid') &&
      themesCss.includes('warm-lined') &&
      !/--hb-bg\s*:|--hb-page\s*:|--hb-paper-pattern\s*:|--hb-font\s*:|font-family\s*:/.test(themesCssNoPrint),
    'handbook-themes.css defines all themes, dark-mode overrides, RGB minimal inks, font-size scaling, and stays strictly decoupled from paper/font variables'
  );
  const hbSectionCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-section.css'), 'utf-8');
  assert(
    hbSectionCss.includes('data-paper="hobonichi-grid"') && hbSectionCss.includes('data-paper="warm-lined"'),
    'handbook-section.css defines hobonichi-grid and warm-lined paper textures'
  );
  const themesJs = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-themes.js'), 'utf-8');
  assert(
    themesJs.includes('applyFontSize') && themesJs.includes('study_handbook_fontsize_v1'),
    'handbook-themes.js wires applyFontSize and persists study_handbook_fontsize_v1'
  );
  const fullIndexHtml = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/index.html'), 'utf-8');
  assert(
    fullIndexHtml.includes('data-hb-theme="hobonichi"') &&
      fullIndexHtml.includes('data-paper="hobonichi-grid"') &&
      fullIndexHtml.includes('data-paper="warm-lined"') &&
      fullIndexHtml.includes('handbook-themes.css') &&
      fullIndexHtml.includes('handbook-themes.js') &&
      fullIndexHtml.includes('handbook-annotations.css') &&
      fullIndexHtml.includes('handbook-annotations.js'),
    'public/handbook/index.html wires up data-hb-theme, merged papers, handbook-themes.css, handbook-themes.js, and annotations'
  );
  const fontsDir = path.join(ROOT_DIR, 'public/handbook/fonts');
  const woffCount = fs.existsSync(fontsDir)
    ? fs.readdirSync(fontsDir).filter((f) => f.endsWith('.woff2')).length
    : 0;
  assert(woffCount >= 20, `public/handbook/fonts contains >= 20 KaTeX woff2 files (got ${woffCount})`);

  console.log('\n--- Phase 2: Architecture, Localization & Guardrails ---');
  try {
    const headerCode = fs.readFileSync(path.join(ROOT_DIR, 'src/components/Header.tsx'), 'utf-8');
    assert(!headerCode.includes('max-w-[1600px] mx-auto'), 'Header is full width');
    assert(headerCode.includes('计量经济学') && headerCode.includes('全本讲义'), 'Header displays 计量经济学 & 全本讲义');
    assert(headerCode.includes('h-14'), 'Header height is h-14');
    assert(!/<header[^>]*border-b/.test(headerCode), 'Outer <header> has no border-b');

    const appCode = fs.readFileSync(path.join(ROOT_DIR, 'src/App.tsx'), 'utf-8');
    assert(!appCode.includes('max-w-[1600px] w-full mx-auto'), 'App is full width layout');
    assert(appCode.includes('<RightSidebar'), 'RightSidebar is mounted');
    assert(appCode.includes('<HandbookCanvas'), 'HandbookCanvas 5th mode is mounted in App');
    assert(!appCode.includes('masteredList') && !appCode.includes('toggleMastered'), 'Clean memorized array (no legacy masteredList)');

    const indexCss = fs.readFileSync(path.join(ROOT_DIR, 'src/index.css'), 'utf-8');
    assert(
      indexCss.includes('.paper-canvas > header') && indexCss.includes('z-index: 40'),
      'index.css enforces .paper-canvas > header { z-index: 40 }'
    );
    assert(
      indexCss.includes(':not(header):not([data-portal-modal])'),
      'index.css excludes [data-portal-modal] from z-index: 1 stacking rule'
    );

    const viteConfig = fs.readFileSync(path.join(ROOT_DIR, 'vite.config.ts'), 'utf-8');
    assert(viteConfig.includes("base: '/econometrics-study-console/'"), "vite.config.ts sets base: '/econometrics-study-console/'");

    const syncCode = fs.readFileSync(path.join(ROOT_DIR, 'src/services/syncService.ts'), 'utf-8');
    assert(
      syncCode.includes('dweet.cc') &&
        syncCode.includes('sha256Hex') &&
        syncCode.includes("CLOUD_NAMESPACE = 'econ_v1:'") &&
        syncCode.includes("SYNC_CODE_PREFIX = 'ECON:'") &&
        syncCode.includes("typeof localStorage !== 'undefined'") &&
        !syncCode.includes('textdb.online'),
      'SyncService uses dweet.cc + pure-JS sha256Hex + econ_v1: + ECON: + SSR guard'
    );

    const syncModalCode = fs.readFileSync(path.join(ROOT_DIR, 'src/components/SyncModal.tsx'), 'utf-8');
    assert(syncModalCode.includes('createPortal'), 'SyncModal uses React createPortal');

    const mdViewerCode = fs.readFileSync(path.join(ROOT_DIR, 'src/components/common/MarkdownViewer.tsx'), 'utf-8');
    assert(
      mdViewerCode.includes('maskKeywords') &&
        mdViewerCode.includes('paper-mask-m2') &&
        !mdViewerCode.includes('repeating-linear-gradient'),
      'MarkdownViewer uses M2 exam-blank underline masking without diagonal striped tape'
    );
    assert(mdViewerCode.includes('ECONOMETRICS_KEYWORDS') && mdViewerCode.includes('text-rose-600 dark:text-rose-400'), 'MarkdownViewer imports ECONOMETRICS_KEYWORDS and uses rose-pink');
    assert(mdViewerCode.includes('text-emerald-600') && mdViewerCode.includes('text-indigo-700 dark:text-indigo-300'), 'MarkdownViewer implements 4-tier hierarchy');

    const handbookCode = fs.readFileSync(path.join(ROOT_DIR, 'src/components/HandbookCanvas.tsx'), 'utf-8');
    assert(
      handbookCode.includes('HANDBOOK_THEME_SYNC') &&
        handbookCode.includes('ECON_THEME_SYNC') &&
        handbookCode.includes('HANDBOOK_NAV') &&
        handbookCode.includes('HANDBOOK_STYLUS_TOGGLE') &&
        handbookCode.includes('HANDBOOK_STYLUS_STATE') &&
        handbookCode.includes('handbook/sections/') &&
        handbookCode.includes('<iframe'),
      'HandbookCanvas uses sectioned HTML + THEME_SYNC + HANDBOOK_NAV + HANDBOOK_STYLUS_TOGGLE/STATE'
    );

    const recCode = fs.readFileSync(path.join(ROOT_DIR, 'src/components/RecitationCanvas.tsx'), 'utf-8');
    const hwCode = fs.readFileSync(path.join(ROOT_DIR, 'src/components/HomeworkCanvas.tsx'), 'utf-8');
    const prCode = fs.readFileSync(path.join(ROOT_DIR, 'src/components/PracticeCanvas.tsx'), 'utf-8');
    assert(recCode.includes('onOpenHandbook') && recCode.includes('直达讲义'), 'RecitationCanvas has 直达讲义 shortcut');
    assert(hwCode.includes('onOpenHandbook') && hwCode.includes('直达讲义'), 'HomeworkCanvas has 直达讲义 shortcut');
    assert(prCode.includes('onOpenHandbook') && prCode.includes('直达讲义'), 'PracticeCanvas has 直达讲义 shortcut');
    assert(prCode.includes('multiChoices') && prCode.includes('StylusOverlay') && prCode.includes('EViewsTableCard'), 'PracticeCanvas mounts multi tab, StylusOverlay & EViewsTableCard');
    assert(!recCode.includes('my-auto') && !hwCode.includes('my-auto') && !prCode.includes('my-auto'), 'No my-auto clipping in main canvases');

    const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf-8');
    const studyStateCode = fs.readFileSync(path.join(ROOT_DIR, 'src/hooks/useStudyState.ts'), 'utf-8');
    assert(indexHtml.includes('计量经济学') && indexHtml.includes('econ_theme'), 'index.html rebranded with econ_theme');
    assert(studyStateCode.includes('econ_study_console_v1') && studyStateCode.includes('didMountRef'), 'useStudyState uses econ_study_console_v1 & didMountRef guard');

    // Check zero stale legacy course leaks across src/
    const walk = (dir) => {
      let res = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) res = res.concat(walk(full));
        else if (/\.(ts|tsx|css)$/.test(entry.name)) res.push(full);
      }
      return res;
    };
    const srcFiles = walk(path.join(ROOT_DIR, 'src'));
    const leaks = [];
    for (const f of srcFiles) {
      const txt = fs.readFileSync(f, 'utf-8');
      for (const bad of ['macro_', 'IF3:', 'CENTRAL_BANKING_KEYWORDS', '《宏观经济学》', '国际金融', '中央银行学', 'QuestionNoteModal']) {
        if (txt.includes(bad)) leaks.push(`${path.relative(ROOT_DIR, f)} -> ${bad}`);
      }
    }
    assert(leaks.length === 0, `Zero stale legacy tokens or QuestionNoteModal in src/ (${leaks.join(', ')})`);

    // v2.1 component contracts
    const readSrc = (rel) => fs.readFileSync(path.join(ROOT_DIR, rel), 'utf-8');
    const stylusSrc = readSrc('src/components/common/StylusOverlay.tsx');
    assert(!/canvas\.style\.(width|height)\s*=/.test(stylusSrc), 'StylusOverlay no longer hard-writes canvas.style.width/height');
    assert(stylusSrc.includes('16384'), 'StylusOverlay caps canvas buffer height at 16384');
    assert(fs.existsSync(path.join(ROOT_DIR, 'src/components/common/SourceSelect.tsx')), 'SourceSelect component exists');
    assert(fs.existsSync(path.join(ROOT_DIR, 'src/components/PracticePaperView.tsx')), 'PracticePaperView component exists');
    const typesSrc = readSrc('src/data/types.ts');
    assert(typesSrc.includes('QuestionSourceCategory') && typesSrc.includes('QUESTION_SOURCE_LABELS'), 'types.ts exports QuestionSourceCategory & QUESTION_SOURCE_LABELS');
    const headerSrc = readSrc('src/components/Header.tsx');
    assert(headerSrc.includes('onGoHome'), 'Header logo wired to onGoHome');
    const mockSrc = readSrc('src/components/MockExamCanvas.tsx');
    assert(!mockSrc.includes('<select'), 'MockExamCanvas has zero native <select>');
    assert(mockSrc.includes('返回模考封面'), 'MockExamCanvas has 返回模考封面 button');
    const practiceSrc = readSrc('src/components/PracticeCanvas.tsx');
    assert(!practiceSrc.includes('源自全书速记') && !practiceSrc.includes('全书速记 #'), 'PracticeCanvas has no 源自全书速记 badge');
    assert(practiceSrc.includes('econ_practice_view_mode') && practiceSrc.includes('econ_practice_exam_mode'), 'PracticeCanvas persists view mode & exam mode');
    const mdvSrc = readSrc('src/components/common/MarkdownViewer.tsx');
    assert(/\*\*/.test(mdvSrc) && mdvSrc.includes('MathText'), 'MarkdownViewer MathText handles **bold**');

    // v2.2.1 handbook sections: Style 1 + two-tier formulas (plain ordinary + tight 1px hairline key, zero green formula cards)
    const hbCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-section.css'), 'utf-8');
    assert(
      hbCss.includes('.katex-base') &&
        hbCss.includes('0.19.1') &&
        hbCss.includes('font-size: 15.2px;') &&
        hbCss.includes('line-height: 1.98;') &&
        hbCss.includes('.chapter-header') &&
        hbCss.includes('.hl-legend') &&
        hbCss.includes('.hl-bg-yellow') &&
        hbCss.includes('.eq-plain') &&
        hbCss.includes('.eq-key') &&
        hbCss.includes('--hb-key-line') &&
        !hbCss.includes('#f2fbf5') &&
        !hbCss.includes('#15803d') &&
        hbCss.includes('table.spec-table'),
      'handbook-section.css preserves KaTeX 0.19.1, Style 1 tokens, and two-tier formulas with zero green formula cards'
    );
    const legacyCssHits = ['.story-box', '.math-prep', '.proof-box', '.example-box', '.pitfall-box', '.math-box', '.volume-banner', '.pill-story', '.hl-y ', '.hl-r '].filter((s) => hbCss.includes(s));
    assert(legacyCssHits.length === 0, `handbook-section.css has zero legacy rainbow-box rules (${legacyCssHits.join(', ')})`);

    const hbDir = path.join(ROOT_DIR, 'public/handbook/sections');
    const expectedPages = { 'types.html': '11 / 15', 'cases.html': '12 / 15', 'bank-summary.html': '13 / 15', 'bank-quizzes.html': '14 / 15', 'bank-finals.html': '15 / 15' };
    const legacyClsRe = /class="[^"]*\b(story-box|math-prep|proof-box|example-box|pitfall-box|math-box|volume-banner|pill-story|pill-prep|pill-proof|pill-example|pill-pitfall|hl-y|hl-r|legend-box|formula-card)\b/;
    const hbIssues = [];
    let totalEqPlain = 0;
    let totalEqKey = 0;
    for (const f of fs.readdirSync(hbDir).filter((n) => n.endsWith('.html'))) {
      const html = fs.readFileSync(path.join(hbDir, f), 'utf-8');
      if (/<canvas|createElement\(['"]canvas['"]\)/.test(html)) hbIssues.push(`${f}: canvas`);
      if (!html.includes('hb-stylus-svg')) hbIssues.push(`${f}: no hb-stylus-svg`);
      if (/canvas\.style\.height/.test(html)) hbIssues.push(`${f}: canvas.style.height`);
      if (expectedPages[f] && !html.includes(expectedPages[f])) hbIssues.push(`${f}: page ${expectedPages[f]} missing`);
      if (legacyClsRe.test(html)) hbIssues.push(`${f}: legacy class`);
      if (!html.includes('class="chapter-header"')) hbIssues.push(`${f}: missing chapter-header`);
      if (!html.includes('class="hl-legend"')) hbIssues.push(`${f}: missing hl-legend`);
      totalEqPlain += (html.match(/class="eq-plain"/g) || []).length;
      totalEqKey += (html.match(/class="eq-key"/g) || []).length;
    }
    assert(hbIssues.length === 0, `All 15 handbook sections use Style 1 + SVG layer, 0 legacy boxes, 0 green formula-card, page numbers aligned (${hbIssues.join('; ')})`);
    assert(totalEqKey >= 15 && totalEqKey <= 30 && totalEqPlain > totalEqKey, `Two-tier formula split is selective (eq-key=${totalEqKey}, eq-plain=${totalEqPlain})`);

    const fullIdx = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/index.html'), 'utf-8');
    const fullBody = fullIdx.slice(fullIdx.indexOf('<body'), fullIdx.lastIndexOf('<script'));
    assert(
      fullIdx.includes('.katex-base') &&
        fullIdx.includes('0.19.1') &&
        fullIdx.includes('.eq-key') &&
        fullIdx.includes('.eq-plain') &&
        !fullIdx.includes('#f2fbf5') &&
        !fullIdx.includes('#15803d') &&
        fullIdx.includes('hb-stylus-svg') &&
        fullIdx.includes('econ_stylus_v1:') &&
        !/<canvas|createElement\(['"]canvas['"]\)/.test(fullIdx) &&
        !legacyClsRe.test(fullBody) &&
        !fullBody.includes('<span class="katex-error"') &&
        fullBody.includes('class="chapter-header"') &&
        fullBody.includes('class="hl-legend"'),
      'Full-book public/handbook/index.html uses Style 1 + two-tier formulas + KaTeX 0.19.1 + SVG layer with 0 green/legacy boxes'
    );
    const reqAnchors = ['sec8_1', 'sec8_2', 'sec8_3', 'sec8_4', 'type1', 'type9', 'case1', 'case5', 'paper-2019', 'paper-2022', 'vol1-banner', 'vol2-banner', 'bank', 'cases-banner'];
    const missAnchors = reqAnchors.filter((a) => !fullBody.includes(`id="${a}"`));
    assert(missAnchors.length === 0, `index.html preserves all required anchors (${missAnchors.join(', ')})`);

    // Check exported Markdown hygiene
    const mdPath = path.join(ROOT_DIR, 'docs/计量经济学_期末复习全书汇总.md');
    if (fs.existsSync(mdPath)) {
      const md = fs.readFileSync(mdPath, 'utf-8');
      assert(!md.includes('\\('), 'Exported MD has zero leftover \\(');
      assert(!/==\d+==/.test(md), 'Exported MD has zero leftover ==N==');
      assert(md.includes('0.7483') && md.includes('0.0956') && md.includes('0.0102'), 'Exported MD includes 2022-2023 Q4 corrected values');
      assert(md.includes('多项选择题专项'), 'Exported MD includes multi-choice section');
    }
  } catch (err) {
    console.error('Error checking layout & features:', err.message);
    failedAssertions++;
  }

  console.log('\n====================================================');
  console.log(`   QA Suite Finished: ${passedAssertions} PASSED, ${failedAssertions} FAILED`);
  console.log('====================================================\n');

  if (failedAssertions > 0) {
    process.exit(1);
  }
}

runTests();
