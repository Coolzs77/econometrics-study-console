# -*- coding: utf-8 -*-
"""
Upgrade econometrics-study-console static handbook (handbook-section.css,
15 sections/*.html, and full-book index.html) to Style 1 (舒展纸感版 + 10色语义高亮法则).

Strict invariants:
1. Preserve KaTeX 0.19.1 minified CSS verbatim (NEVER mix 0.16.x CSS).
2. Preserve every pre-rendered .katex / .katex-display span byte-for-byte.
3. Preserve every HTML id anchor, img tag, EViews table, sec-eyebrow, sec-nav,
   and all JS scripts (theme sync, SVG stylus econ_stylus_v1:*, search/TOC in index.html).
4. Zero legacy rainbow-box classes (.story-box, .math-prep, .proof-box, .example-box,
   .pitfall-box, .math-box, .volume-banner, .pill-*, .hl-y, .hl-r, .legend-box).
5. Longest-phrase-first 10-color semantic highlighting on Vol 1 & Vol 2 prose,
   skipping .katex, <code>, <a>, <summary>, headings, and already-highlighted spans,
   with per-block deduplication.
"""

from __future__ import annotations

import os
import re
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = Path(r"e:\workspace\econometrics-study-console")
HB_DIR = ROOT / "public" / "handbook"
SECTIONS_DIR = HB_DIR / "sections"
CSS_PATH = HB_DIR / "handbook-section.css"
INDEX_PATH = HB_DIR / "index.html"

STYLE1_CSS = r"""
/* ==================== Style 1：计量精粹 · 舒展纸感版 + 10 色语义高亮法则（7 套暖纸 + 7 套字体 + 暗色兼容 + 矢量 EViews 表 + 纯矢量 SVG 批注） ==================== */
:root {
  --hb-bg: #f4f6f9;
  --hb-page: #ffffff;
  --hb-ink: #1f2937;
  --hb-heading: #0f172a;
  --hb-muted: #64748b;
  --hb-key-line: #475569;
  --hb-border: #cbd5e1;
  --hb-border-soft: #e2e8f0;
  --hb-surface: #f8fafc;
  --hb-accent: #1d4ed8;
  --hb-accent-soft: #eff6ff;
  --hb-font: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  --hb-paper-pattern: none;
}

html[data-paper="ivory"] {
  --hb-bg: #efe9dc; --hb-page: #f9f5eb; --hb-ink: #2c261f; --hb-heading: #1f1912;
  --hb-muted: #6e6353; --hb-border: #d5cbb8; --hb-border-soft: #e6dfd0;
  --hb-surface: #f2ece0; --hb-accent: #1e40af; --hb-accent-soft: #e8eef7;
}
html[data-paper="parchment"] {
  --hb-bg: #e6d5b0; --hb-page: #f2e5c6; --hb-ink: #342618; --hb-heading: #24190d;
  --hb-muted: #725c42; --hb-border: #ceb892; --hb-border-soft: #e0cfa9;
  --hb-surface: #ebdcb8; --hb-accent: #92400e; --hb-accent-soft: #f7ecd4;
}
html[data-paper="sage"] {
  --hb-bg: #dde9de; --hb-page: #edf5ee; --hb-ink: #1f2f24; --hb-heading: #132218;
  --hb-muted: #526a58; --hb-border: #c2d5c4; --hb-border-soft: #d6e4d8;
  --hb-surface: #e3eee4; --hb-accent: #0f766e; --hb-accent-soft: #dff0ec;
}
html[data-paper="kraft"] {
  --hb-bg: #dcc8a8; --hb-page: #eadac0; --hb-ink: #312316; --hb-heading: #21160b;
  --hb-muted: #6e5840; --hb-border: #c6af8b; --hb-border-soft: #d9c5a4;
  --hb-surface: #e2cfa9; --hb-accent: #854d0e; --hb-accent-soft: #f1e3cb;
}
html[data-paper="grid"] {
  --hb-bg: #eceae2; --hb-page: #fbf9f3; --hb-ink: #242933; --hb-heading: #111827;
  --hb-muted: #64748b;
  --hb-key-line: #475569; --hb-border: #d4d8de; --hb-border-soft: #e3e6ea;
  --hb-surface: #f3f1ea; --hb-accent: #1d4ed8; --hb-accent-soft: #e7eefb;
  --hb-paper-pattern:
    linear-gradient(to right, rgba(100,116,139,0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(100,116,139,0.08) 1px, transparent 1px);
}
html[data-paper="lined"] {
  --hb-bg: #efece3; --hb-page: #fcfaf3; --hb-ink: #23262e; --hb-heading: #111827;
  --hb-muted: #64748b;
  --hb-key-line: #475569; --hb-border: #d8d5cc; --hb-border-soft: #e6e3da;
  --hb-surface: #f5f2ea; --hb-accent: #be123c; --hb-accent-soft: #fcebf0;
  --hb-paper-pattern: repeating-linear-gradient(to bottom, transparent 0px, transparent 29px, rgba(59,130,246,0.09) 29px, rgba(59,130,246,0.09) 30px);
}
html[data-paper="default"] {
  --hb-bg: #f4f6f9; --hb-page: #fcfcfd; --hb-ink: #1f2937; --hb-heading: #0f172a;
  --hb-muted: #64748b;
  --hb-key-line: #475569; --hb-border: #cbd5e1; --hb-border-soft: #e2e8f0;
  --hb-surface: #f8fafc; --hb-accent: #1d4ed8; --hb-accent-soft: #eff6ff;
}

/* 暗色模式兼容 data-dark="true" 与 .dark */
html[data-dark="true"], html.dark {
  --hb-bg: #0f131a; --hb-page: #171c25; --hb-ink: #e2e8f0; --hb-heading: #f8fafc;
  --hb-muted: #94a3b8; --hb-border: #334155; --hb-border-soft: #263040;
  --hb-key-line: #64748b;
  --hb-surface: #1e2532; --hb-accent: #60a5fa; --hb-accent-soft: #1e2f4a;
}
html[data-dark="true"][data-paper="ivory"], html.dark[data-paper="ivory"] { --hb-bg: #12110f; --hb-page: #191815; --hb-surface: #22201c; }
html[data-dark="true"][data-paper="parchment"], html.dark[data-paper="parchment"] { --hb-bg: #14110d; --hb-page: #1c1813; --hb-surface: #262019; }
html[data-dark="true"][data-paper="sage"], html.dark[data-paper="sage"] { --hb-bg: #0e1410; --hb-page: #141b17; --hb-surface: #1c2620; }
html[data-dark="true"][data-paper="kraft"], html.dark[data-paper="kraft"] { --hb-bg: #13100c; --hb-page: #1b1713; --hb-surface: #251f19; }

html[data-font="system"] { --hb-font: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; }
html[data-font="song"] { --hb-font: "Songti SC", "SimSun", "Source Han Serif SC", "Noto Serif SC", serif; }
html[data-font="kai"] { --hb-font: "KaiTi", "STKaiti", "Kaiti SC", "cwTeXKai", serif; }
html[data-font="fangsong"] { --hb-font: "FangSong", "STFangsong", "FangSong_GB2312", "Noto Serif SC", serif; }
html[data-font="yuanti"] { --hb-font: "Hiragino Sans GB", "YouYuan", "STYuanti", "Microsoft YaHei", sans-serif; }
html[data-font="serif-mix"] { --hb-font: "Times New Roman", "Songti SC", "SimSun", "Noto Serif SC", serif; }
html[data-font="mono-clean"] { --hb-font: "JetBrains Mono", "Cascadia Code", "Consolas", "Microsoft YaHei", monospace; }

@page { size: A4 portrait; margin: 15mm 14mm; }
* { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  background: var(--hb-bg);
  color: var(--hb-ink);
  font-family: var(--hb-font);
  font-size: 15.2px;
  line-height: 1.98;
  overflow-x: clip;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  scroll-behavior: smooth;
}
[id] { scroll-margin-top: 20px; }

.sec-wrap {
  padding: 20px 16px 48px;
}
.sec-shell {
  max-width: 840px;
  margin: 0 auto;
  background-color: var(--hb-page);
  background-image: var(--hb-paper-pattern);
  background-size: 24px 24px;
  border: 1px solid var(--hb-border-soft);
  border-radius: 12px;
  padding: 44px 52px 58px;
  box-shadow: 0 6px 24px rgba(15, 23, 42, 0.05);
}
.doc-shell {
  max-width: 880px;
  padding: 46px 56px 62px;
}
html[data-paper="lined"] .sec-shell { background-size: 100% 30px; }

.sec-eyebrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  color: var(--hb-muted);
  border-bottom: 1px dashed var(--hb-border);
  padding-bottom: 8px;
  margin-bottom: 24px;
}
.sec-eyebrow-group { font-weight: 700; color: var(--hb-accent); letter-spacing: 0.04em; }
.sec-eyebrow-idx { font-variant-numeric: tabular-nums; white-space: nowrap; }

.sec-body {
  min-width: 0;
  font-size: 1em;
  line-height: 1.98;
  color: var(--hb-ink);
  overflow-wrap: break-word;
}

/* KaTeX 防拥挤与防溢出 */
.katex { font-size: 1.04em; padding: 0 1.5px; }
.katex-display { margin: 0.55em 0; overflow-x: auto; overflow-y: hidden; max-width: 100%; padding: 3px 2px; }
.katex-error { color: #b91c1c; background: #fee2e2; padding: 0 4px; border-radius: 3px; font-family: Consolas, monospace; }
html[data-dark="true"] .katex, html.dark .katex { color: inherit; }

.formula-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 22px; align-items: center; }
.keep-together { page-break-inside: avoid !important; break-inside: avoid !important; }

.eq-row { display: flex; align-items: center; gap: 14px; max-width: 100%; }
.eq-main { min-width: 0; max-width: 100%; overflow-x: auto; overflow-y: hidden; flex: 1; }
.eq-main .katex-display { margin: 0.2em 0; }
.eq-num { font-size: 0.84em; color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; flex-shrink: 0; }

/* 基础排版与留白节奏 */
.sec-body p { margin: 0 0 16px; text-align: justify; }
.sec-body ul, .sec-body ol, .clean-list {
  margin: 8px 0 18px;
  padding-left: 1.48em;
}
.sec-body li, .clean-list li {
  margin-bottom: 8px;
  line-height: 1.92;
  overflow-wrap: break-word;
}
code {
  font-family: "Cascadia Code", "Consolas", "Courier New", monospace;
  background: var(--hb-surface);
  color: var(--hb-heading);
  border: 1px solid var(--hb-border-soft);
  padding: 0 5px;
  border-radius: 4px;
  font-size: 0.88em;
}
.sec-body a {
  color: var(--hb-accent);
  text-decoration: none;
  border-bottom: 1px dotted var(--hb-border);
}
.sec-body a:hover { border-bottom-color: var(--hb-accent); }

/* 章节头部（Style 1 舒展纸感） */
.chapter-header {
  border-bottom: 2px solid var(--hb-accent);
  padding-bottom: 18px;
  margin-bottom: 24px;
}
.chapter-kicker {
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--hb-accent);
  text-transform: uppercase;
  margin-bottom: 6px;
}
.chapter-title {
  font-size: 1.85em;
  font-weight: 700;
  line-height: 1.28;
  margin: 0 0 10px;
  color: var(--hb-heading);
  border: none;
  padding: 0;
}
.chapter-lead {
  margin: 0 0 14px;
  color: var(--hb-muted);
  font-size: 0.96em;
  line-height: 1.85;
}
.chapter-outline {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-size: 0.88em;
}
.chapter-outline a {
  color: var(--hb-accent);
  text-decoration: none;
  border-bottom: 1px dotted var(--hb-border);
  padding-bottom: 1px;
}
.chapter-outline a:hover { border-bottom-color: var(--hb-accent); }

/* 十色语义高亮图例（默认收起） */
.hl-legend {
  margin: 0 0 26px;
  padding: 10px 15px;
  border: 1px solid var(--hb-border-soft);
  border-radius: 8px;
  background: var(--hb-surface);
  font-size: 0.83em;
  line-height: 1.65;
  color: var(--hb-muted);
}
.hl-legend > summary {
  cursor: pointer;
  list-style: none;
  font-weight: 600;
  color: var(--hb-heading);
  user-select: none;
}
.hl-legend > summary::-webkit-details-marker { display: none; }
.hl-legend > summary::before {
  content: "▸ ";
  color: var(--hb-accent);
  font-size: 0.95em;
}
.hl-legend[open] > summary::before { content: "▾ "; }
.hl-legend-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 24px;
  margin-top: 10px;
}
.hl-legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

/* 10 色语义高亮（5 底色 + 5 字色，浅色 / 暗色高对比双模式） */
.hl-bg-yellow { background-color: #fef08a; color: #111827; padding: 1px 4px; border-radius: 3px; font-weight: 600; }
.hl-bg-blue   { background-color: #dbeafe; color: #1e3a8a; padding: 1px 4px; border-radius: 3px; font-weight: 600; }
.hl-bg-red    { background-color: #fee2e2; color: #991b1b; padding: 1px 4px; border-radius: 3px; font-weight: 700; }
.hl-bg-green  { background-color: #dcfce7; color: #14532d; padding: 1px 4px; border-radius: 3px; font-weight: 600; }
.hl-bg-purple { background-color: #f3e8ff; color: #581c87; padding: 1px 4px; border-radius: 3px; font-weight: 700; }

.hl-fg-blue    { color: #1d4ed8; font-weight: 600; }
.hl-fg-teal    { color: #0f766e; font-weight: 500; }
.hl-fg-green   { color: #047857; font-weight: 600; }
.hl-fg-orange  { color: #c2410c; font-weight: 500; }
.hl-fg-magenta { color: #be185d; font-weight: 600; }

html[data-dark="true"] .hl-bg-yellow, html.dark .hl-bg-yellow { background-color: rgba(250, 204, 21, 0.24); color: #fef08a; }
html[data-dark="true"] .hl-bg-blue,   html.dark .hl-bg-blue   { background-color: rgba(59, 130, 246, 0.26); color: #bfdbfe; }
html[data-dark="true"] .hl-bg-red,    html.dark .hl-bg-red    { background-color: rgba(239, 68, 68, 0.26);  color: #fecaca; }
html[data-dark="true"] .hl-bg-green,  html.dark .hl-bg-green  { background-color: rgba(34, 197, 94, 0.24);  color: #bbf7d0; }
html[data-dark="true"] .hl-bg-purple, html.dark .hl-bg-purple { background-color: rgba(168, 85, 247, 0.26); color: #e9d5ff; }

html[data-dark="true"] .hl-fg-blue,    html.dark .hl-fg-blue    { color: #60a5fa; }
html[data-dark="true"] .hl-fg-teal,    html.dark .hl-fg-teal    { color: #2dd4bf; }
html[data-dark="true"] .hl-fg-green,   html.dark .hl-fg-green   { color: #34d399; }
html[data-dark="true"] .hl-fg-orange,  html.dark .hl-fg-orange  { color: #fb923c; }
html[data-dark="true"] .hl-fg-magenta, html.dark .hl-fg-magenta { color: #f472b6; }

/* 第一 / 第二部分分隔条 */
.part-marker {
  text-align: center;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--hb-muted);
  margin: 18px 0 28px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.part-marker::before, .part-marker::after {
  content: "";
  flex: 1 1 0;
  border-top: 1px dashed var(--hb-border);
}
.examples-marker { color: var(--hb-accent); }

/* 正文小节与知识点标题 */
.chapter-sec {
  margin-top: 44px;
  min-width: 0;
  max-width: 100%;
}
.sec-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  border-bottom: 1px solid var(--hb-border-soft);
  padding-bottom: 7px;
  margin: 40px 0 20px;
}
.sec-head:first-child { margin-top: 12px; }
.sec-num {
  font-family: "Cascadia Code", "Consolas", monospace;
  font-size: 0.88em;
  font-weight: 700;
  color: var(--hb-accent);
  white-space: nowrap;
  flex-shrink: 0;
}
.sec-head h2, .sec-head h3 {
  margin: 0;
  font-size: 1.24em;
  font-weight: 700;
  line-height: 1.42;
  color: var(--hb-heading);
  border: none;
  padding: 0;
}
.sec-body h3:not(.sec-inline-h) {
  font-size: 1.06em;
  font-weight: 700;
  color: var(--hb-accent);
  margin: 26px 0 10px;
}
.tag-core {
  display: inline-block;
  margin-left: 8px;
  padding: 0 7px;
  border-radius: 4px;
  font-size: 0.72em;
  font-weight: 700;
  line-height: 1.7;
  vertical-align: middle;
  color: #991b1b;
  background: #fee2e2;
}
html[data-dark="true"] .tag-core, html.dark .tag-core {
  color: #fecaca;
  background: rgba(239, 68, 68, 0.24);
}

/* 两级公式排版（Scheme 1：普通公式素颜居中 + 仅重要必背公式套紧贴 1px 细框，零绿底） */
.hl-eq-box-chip {
  display: inline-block;
  padding: 0 6px;
  border: 1px solid var(--hb-key-line);
  border-radius: 3px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--hb-heading);
  background: transparent;
}
.eq-plain,
.formula-card {
  margin: 16px 0;
  padding: 2px 0;
  background: transparent;
  border: none;
  color: inherit;
  text-align: center;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  page-break-inside: avoid;
  break-inside: avoid;
}
.eq-key {
  width: fit-content;
  max-width: 100%;
  margin: 18px auto;
  padding: 10px 22px;
  border: 1px solid var(--hb-key-line);
  border-radius: 3px;
  background: transparent;
  color: inherit;
  text-align: center;
  overflow-x: auto;
  overflow-y: hidden;
  page-break-inside: avoid;
  break-inside: avoid;
}
.eq-plain .katex-display,
.eq-key .katex-display,
.formula-card .katex-display {
  margin: 0.25em 0;
}
.eq-plain .katex,
.eq-key .katex,
.formula-card .katex {
  color: inherit;
}

/* 淡紫答案块 */
.ans-block {
  background: #f7f1ff;
  border-left: 3.5px solid #7c3aed;
  color: #4c1d95;
  padding: 10px 16px;
  margin: 12px 0;
  border-radius: 0 6px 6px 0;
  font-size: 0.96em;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
}
.ans-block p:last-child, .ans-block ul:last-child { margin-bottom: 0; }
html[data-dark="true"] .ans-block, html.dark .ans-block {
  background: rgba(124, 58, 237, 0.16);
  border-left-color: #a78bfa;
  color: #ede9fe;
}

/* 克制边注与勘误/避坑注 */
.intuition-note {
  margin: 16px 0 22px 6px;
  padding: 6px 0 6px 15px;
  border-left: 2.5px solid var(--hb-border);
  color: var(--hb-muted);
  font-size: 0.94em;
  line-height: 1.88;
}
.intuition-note::before {
  content: attr(data-label) "：";
  font-weight: 700;
  color: var(--hb-heading);
}
.intuition-note strong { color: var(--hb-heading); }
.intuition-note p { margin: 0 0 10px; }
.intuition-note p:last-child, .intuition-note ul:last-child, .intuition-note ol:last-child { margin-bottom: 0; }

.errata-note {
  margin: 18px 0 22px 6px;
  padding: 10px 15px;
  border-left: 2.5px solid #dc2626;
  background: rgba(254, 226, 226, 0.34);
  border-radius: 0 6px 6px 0;
  color: #7f1d1d;
  font-size: 0.93em;
  line-height: 1.85;
}
.errata-note::before {
  content: attr(data-label) "：";
  font-weight: 700;
  color: #991b1b;
}
.errata-note p { margin: 0 0 10px; }
.errata-note p:last-child, .errata-note ul:last-child, .errata-note ol:last-child { margin-bottom: 0; }
html[data-dark="true"] .errata-note, html.dark .errata-note {
  background: rgba(127, 29, 29, 0.25);
  border-left-color: #f87171;
  color: #fecaca;
}
html[data-dark="true"] .errata-note::before, html.dark .errata-note::before { color: #fca5a5; }

/* 可展开推导 / 解题套路块 */
.derivation {
  margin: 20px 0;
  padding: 14px 18px;
  background: var(--hb-surface);
  border-radius: 8px;
  border: 1px solid var(--hb-border-soft);
  max-width: 100%;
  min-width: 0;
}
.derivation > summary {
  list-style: none;
  cursor: pointer;
  font-weight: 700;
  color: var(--hb-heading);
  font-size: 0.97em;
  margin-bottom: 8px;
  user-select: none;
}
.derivation > summary::-webkit-details-marker { display: none; }
.derivation > summary::before {
  content: "▸ ";
  color: var(--hb-accent);
  font-size: 0.9em;
}
.derivation[open] > summary::before { content: "▾ "; }
.derivation-body {
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding-top: 4px;
}
.derivation-body p:last-child, .derivation-body ul:last-child, .derivation-body ol:last-child { margin-bottom: 0; }

/* 第二部分 · 例题演练 */
.examples-section {
  margin-top: 52px;
  padding-top: 24px;
  border-top: 3px double var(--hb-accent);
  min-width: 0;
  max-width: 100%;
}
.example-item {
  padding: 16px 0 22px;
  margin: 20px 0 26px;
  border-bottom: 1px solid var(--hb-border-soft);
  min-width: 0;
  max-width: 100%;
  page-break-inside: avoid;
}
.example-item:last-child {
  border-bottom: none;
  margin-bottom: 8px;
  padding-bottom: 6px;
}
.ex-header {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.ex-badge {
  font-size: 0.8em;
  font-weight: 700;
  color: #1e3a8a;
  background: #dbeafe;
  padding: 2px 8px;
  border-radius: 4px;
  white-space: nowrap;
}
html[data-dark="true"] .ex-badge, html.dark .ex-badge {
  color: #bfdbfe;
  background: rgba(59, 130, 246, 0.25);
}
.ex-header h3 {
  margin: 0 !important;
  font-size: 1.04em !important;
  color: var(--hb-heading) !important;
}
.ex-stem {
  margin: 0 0 12px !important;
  color: var(--hb-ink);
  font-size: 0.98em;
  line-height: 1.88;
}
.ex-solution { min-width: 0; max-width: 100%; }
.ex-solution p:last-child, .ex-solution ul:last-child, .ex-solution ol:last-child { margin-bottom: 0; }
.ex-step {
  display: flex;
  gap: 11px;
  margin-bottom: 11px;
  align-items: flex-start;
  min-width: 0;
  max-width: 100%;
}
.ex-step > div { min-width: 0; max-width: 100%; flex: 1; overflow-x: auto; overflow-y: hidden; }
.step-tag {
  font-size: 0.78em;
  font-weight: 700;
  color: var(--hb-muted);
  background: var(--hb-surface);
  border: 1px solid var(--hb-border-soft);
  padding: 2px 7px;
  border-radius: 4px;
  white-space: nowrap;
  margin-top: 3px;
  flex-shrink: 0;
}

/* 标准学术三线表（spec-table & data-table & vol3 普通表格统一） */
.table-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  margin: 18px 0 22px;
  -webkit-overflow-scrolling: touch;
}
table.spec-table, table.data-table, .vol3-scope table:not(.eviews-table) {
  width: 100%;
  border-collapse: collapse;
  min-width: 440px;
  font-size: 0.91em;
  line-height: 1.72;
  page-break-inside: avoid;
}
.vol3-scope table:not(.eviews-table) {
  margin: 14px auto;
}
table.spec-table .katex, table.data-table .katex, .vol3-scope table:not(.eviews-table) .katex { font-size: 0.95em; }
table.spec-table th, table.data-table th, .vol3-scope table:not(.eviews-table) th {
  border-top: 1.6px solid var(--hb-heading);
  border-bottom: 1px solid var(--hb-border);
  border-left: none;
  border-right: none;
  padding: 9px 10px;
  font-weight: 700;
  text-align: left;
  color: var(--hb-heading);
  background: var(--hb-surface);
}
table.spec-table td, table.data-table td, .vol3-scope table:not(.eviews-table) td {
  padding: 9px 10px;
  border-top: none;
  border-left: none;
  border-right: none;
  border-bottom: 1px solid var(--hb-border-soft);
  vertical-align: top;
}
table.spec-table tbody tr:last-child td, table.data-table tbody tr:last-child td, .vol3-scope table:not(.eviews-table) tbody tr:last-child td {
  border-bottom: 1.6px solid var(--hb-heading);
}

/* 导读总览卡片 */
.cover-summary-card, .cover-toc-card {
  background: var(--hb-surface);
  border: 1px solid var(--hb-border-soft);
  border-radius: 10px;
  padding: 16px 20px;
  margin: 20px 0;
}
.cover-toc-title {
  font-size: 0.96em;
  font-weight: 700;
  color: var(--hb-heading);
  border-bottom: 1px solid var(--hb-border-soft);
  padding-bottom: 6px;
  margin-bottom: 12px;
  text-align: center;
}
.cover-toc-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 20px;
  font-size: 0.9em;
  line-height: 1.75;
}
.style1-guide-list {
  margin: 14px 0 0;
  padding: 12px 16px 0;
  border-top: 1px dashed var(--hb-border);
  font-size: 0.9em;
  line-height: 1.85;
  color: var(--hb-ink);
  text-align: left;
}
.style1-guide-list p { margin: 0 0 8px; }
.style1-guide-list p:last-child { margin-bottom: 0; }

/* 配图 */
.img-wrap {
  text-align: center;
  margin: 20px 0 24px;
  page-break-inside: avoid;
}
.img-wrap img {
  max-width: 86%;
  height: auto;
  border: 1px solid var(--hb-border);
  border-radius: 6px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
}
.img-caption {
  font-size: 0.84em;
  color: var(--hb-muted);
  margin-top: 7px;
}

/* 卷三 复习与真题（舒展纸感对齐） */
.vol3-scope {
  font-size: 1em;
  line-height: 1.98;
  min-width: 0;
}
.vol3-scope h1 {
  font-size: 1.5em;
  font-weight: 700;
  color: var(--hb-heading);
  border-bottom: 2px solid var(--hb-accent);
  padding-bottom: 8px;
  margin: 34px 0 16px;
  page-break-after: avoid;
}
.vol3-scope > h1:first-child, .vol3-scope > h2:first-child { margin-top: 6px; }
.vol3-scope h2 {
  font-size: 1.18em;
  font-weight: 700;
  color: var(--hb-heading);
  border-bottom: 1px solid var(--hb-border-soft);
  padding-bottom: 5px;
  margin: 28px 0 12px;
}
.vol3-scope h3 {
  font-size: 1.04em;
  font-weight: 700;
  color: var(--hb-accent);
  margin: 20px 0 8px;
}
.para-indent { text-indent: 2em; }
.indent-1 { padding-left: 2em; text-indent: 0; }
.indent-2 { padding-left: 3.6em; text-indent: 0; }
.center-title { text-align: center !important; font-weight: 700; margin: 16px 0 12px; }
.table-caption { text-align: center !important; font-weight: 700; font-size: 0.94em; color: var(--hb-heading); margin: 18px 0 6px; }
.formula-center { text-align: center !important; margin: 12px auto !important; line-height: 1.95; overflow-x: auto; overflow-y: hidden; }
.exam-q { margin-top: 14px; margin-bottom: 6px; }
.mcq-options-lines { padding-left: 1.8em; margin: 4px 0 12px; }
.mcq-opt-line { display: block; line-height: 1.78; margin-bottom: 4px; padding-right: 10px; }

/* 纯矢量 EViews 输出表 */
.eviews-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  margin: 14px auto 18px auto;
  padding: 8px 4px;
  font-family: "Times New Roman", "SimSun", serif;
  font-size: 9.5pt;
  line-height: 1.48;
  color: var(--hb-ink);
  page-break-inside: avoid;
  -webkit-overflow-scrolling: touch;
}
.eviews-table { width: fit-content; min-width: 72%; max-width: 100%; margin: 0 auto; border-collapse: collapse; font-size: 9.3pt; }
.eviews-table th, .eviews-table td { border: none !important; background: transparent !important; padding: 2.5pt 6.5pt; vertical-align: middle; color: inherit; }
.eviews-meta-th { border: none !important; background: transparent !important; padding: 0 6.5pt 5pt 6.5pt !important; text-align: left !important; font-family: "Times New Roman", serif !important; font-weight: normal !important; font-size: 9pt !important; line-height: 1.42 !important; }
.eviews-coef-head th { border-top: 0.9pt solid currentColor !important; border-bottom: 0.9pt solid currentColor !important; font-weight: normal; font-family: "Times New Roman", serif; text-align: right; }
.eviews-coef-head th:first-child { text-align: left; }
.eviews-coef-row td { text-align: right; font-variant-numeric: tabular-nums; }
.eviews-coef-row td:first-child { text-align: left; }
.eviews-divider-top td, .eviews-divider-top th { border-top: 2.2pt double currentColor !important; padding-top: 4pt; }
.eviews-divider-bot td { border-bottom: 2.2pt double currentColor !important; padding-bottom: 4pt; }
.eviews-stat-row td:nth-child(1), .eviews-stat-row td:nth-child(3) { text-align: left; }
.eviews-stat-row td:nth-child(2), .eviews-stat-row td:nth-child(4) { text-align: right; font-variant-numeric: tabular-nums; padding-right: 12pt; }
.eviews-stat-row td:nth-child(4) { padding-right: 6.5pt; }

.answer-space { width: 100%; margin: 4px 0 12px; border-bottom: 0.6pt dashed var(--hb-border); page-break-inside: avoid; }
.ans-tf-fix { height: 20px; }
.ans-short { height: 32px; }
.ans-calc { height: 46px; }
.ans-essay { height: 60px; }

/* 试卷分隔 */
.paper-divider { margin: 38px 0 22px; border-top: 2px dashed var(--hb-border); padding-top: 16px; }
.anchor-shim { display: block; height: 0; overflow: hidden; scroll-margin-top: 62px; }

/* 底部上一节 / 下一节 */
.sec-nav {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 12px;
  margin-top: 40px;
  padding-top: 18px;
  border-top: 1px solid var(--hb-border-soft);
}
.sec-nav-btn {
  appearance: none;
  flex: 0 1 48%;
  min-width: 0;
  border: 1px solid var(--hb-border);
  background: var(--hb-surface);
  color: var(--hb-heading);
  border-radius: 9px;
  padding: 10px 14px;
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.4;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
}
.sec-nav-btn.next { text-align: right; margin-left: auto; }
.sec-nav-btn:hover { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent); }
.sec-nav-label { font-size: 11px; color: var(--hb-muted); font-weight: 600; }
.sec-nav-title { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* 移动端 375px 严格零横向溢出 */
@media (max-width: 720px) {
  html, body { font-size: 14.5px; line-height: 1.9; }
  .sec-wrap { padding: 8px 6px 30px; }
  .sec-shell { padding: 20px 14px 28px; border-radius: 8px; }
  .doc-shell { padding: 22px 14px 32px; border-radius: 8px; }
  .chapter-title { font-size: 1.52em; }
  .sec-head h2, .sec-head h3 { font-size: 1.12em; }
  .cover-toc-grid { grid-template-columns: 1fr !important; }
  .formula-grid-2 { grid-template-columns: 1fr !important; }
  .hl-legend-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .hl-legend-item { white-space: normal; }
  .ex-step { flex-direction: column; gap: 4px; }
  .step-tag { align-self: flex-start; margin-top: 0; }
  .sec-nav { flex-direction: column; }
  .sec-nav-btn { flex: 1 1 auto; }
  .sec-nav-btn.next { text-align: left; margin-left: 0; }
  .img-wrap img { max-width: 100%; }
  .eq-key { width: 100%; padding: 10px 12px; }
  table.spec-table, table.data-table, .vol3-scope table:not(.eviews-table) { min-width: 380px; }
}

/* 打印模式 */
@media print {
  html, body, html[data-paper], html[data-dark="true"], html.dark {
    background: #ffffff !important;
    color: #111827 !important;
    --hb-bg: #ffffff; --hb-page: #ffffff; --hb-ink: #111827; --hb-heading: #0f172a;
    --hb-muted: #475569; --hb-border: #cbd5e1; --hb-border-soft: #e2e8f0;
    --hb-surface: #f8fafc; --hb-accent: #1d4ed8; --hb-accent-soft: #eff6ff;
    --hb-paper-pattern: none;
  }
  .sec-wrap { padding: 0; }
  .sec-shell, .doc-shell { padding: 0; max-width: none; border: none; border-radius: 0; box-shadow: none; background: #ffffff !important; }
  .sec-nav, .hb-stylus-fab, .hb-stylus-bar { display: none !important; }
  .hl-legend { background: #ffffff !important; }
  .katex-display, .formula-center, .eviews-wrap, .eq-plain, .eq-key, .formula-card, .ans-block, .table-wrap { overflow: visible !important; }
  .eq-plain, .eq-key, .formula-card, .example-item, .derivation { break-inside: avoid; }
}

/* ==================== 纯矢量 SVG 覆层手写批注层（Stylus Overlay v2.1） ==================== */
.sec-shell, .doc-shell { position: relative; }
.hb-stylus-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  z-index: 40;
}
.hb-stylus-svg.idle-empty { display: none; }
.hb-stylus-svg.active {
  display: block;
  pointer-events: auto;
  touch-action: none;
  cursor: crosshair;
}
.hb-stylus-svg.active.eraser { cursor: cell; }
.hb-stylus-svg path {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
  pointer-events: none;
}
.hb-stylus-svg path.hb-hl { mix-blend-mode: multiply; }
html[data-dark="true"] .hb-stylus-svg path.hb-hl,
html.dark .hb-stylus-svg path.hb-hl { mix-blend-mode: screen; }
.hb-stylus-fab {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 95;
  height: 38px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid var(--hb-border);
  background: var(--hb-page);
  color: var(--hb-heading);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
}
.hb-stylus-fab:hover {
  border-color: var(--hb-accent);
  color: var(--hb-accent);
  background: var(--hb-accent-soft);
}
.hb-stylus-fab.has-ink::after {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #dc2626;
  margin-left: 2px;
}
.hb-stylus-bar {
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  z-index: 98;
  display: none;
  align-items: center;
  flex-wrap: nowrap;
  gap: 5px;
  padding: 6px 10px;
  max-width: calc(100vw - 16px);
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid var(--hb-border);
  background: var(--hb-page);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.22);
  font-size: 12px;
}
.hb-stylus-bar.open { display: flex; }
.hb-st-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--hb-ink);
  border-radius: 7px;
  height: 28px;
  padding: 0 8px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.hb-st-btn:hover { background: var(--hb-surface); }
.hb-st-btn.active {
  background: var(--hb-accent-soft);
  border-color: var(--hb-accent);
  color: var(--hb-accent);
}
.hb-st-btn.done {
  background: var(--hb-accent);
  color: #ffffff;
  margin-left: 2px;
}
.hb-st-sep {
  width: 1px;
  height: 18px;
  background: var(--hb-border-soft);
  flex: 0 0 1px;
  margin: 0 2px;
}
.hb-st-color {
  width: 18px;
  height: 18px;
  flex: 0 0 18px;
  border-radius: 999px;
  border: 2px solid transparent;
  cursor: pointer;
  padding: 0;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.16);
}
.hb-st-color.active {
  border-color: var(--hb-heading);
  transform: scale(1.12);
}
@media print {
  .hb-stylus-fab, .hb-stylus-bar { display: none !important; }
}
"""

INDEX_LAYOUT_CSS = r"""
/* ======== 整本模式顶部工具栏与侧边目录 ======== */
.hb-toolbar {
  position: sticky;
  top: 0;
  z-index: 90;
  height: 48px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--hb-page);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--hb-border-soft);
  color: var(--hb-heading);
  font-size: 13px;
}
.hb-btn {
  appearance: none;
  border: 1px solid var(--hb-border);
  background: var(--hb-page);
  color: var(--hb-heading);
  border-radius: 7px;
  height: 30px;
  padding: 0 10px;
  font-size: 12.5px;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  transition: background 0.15s, border-color 0.15s;
}
.hb-btn:hover { background: var(--hb-accent-soft); border-color: var(--hb-accent); color: var(--hb-accent); }
.hb-brand {
  font-weight: 700;
  font-size: 13.5px;
  color: var(--hb-heading);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hb-search-box {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  background: var(--hb-page);
  border: 1px solid var(--hb-border);
  border-radius: 8px;
  padding: 0 6px;
  height: 32px;
  min-width: 180px;
  max-width: 340px;
  flex: 1 1 240px;
}
.hb-search-box:focus-within { border-color: var(--hb-accent); box-shadow: 0 0 0 2px rgba(29, 78, 216, 0.12); }
.hb-search-input {
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--hb-ink);
  font-family: inherit;
  font-size: 12.5px;
}
.hb-search-count { font-size: 11px; color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-icon-btn {
  border: none;
  background: transparent;
  color: var(--hb-muted);
  width: 22px;
  height: 22px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.hb-icon-btn:hover { background: var(--hb-surface); color: var(--hb-heading); }

.hb-layout { display: flex; align-items: flex-start; min-height: calc(100vh - 48px); }
.hb-sidebar {
  position: sticky;
  top: 48px;
  height: calc(100vh - 48px);
  width: 264px;
  flex: 0 0 264px;
  overflow-y: auto;
  background: var(--hb-surface);
  border-right: 1px solid var(--hb-border-soft);
  padding: 12px 10px 32px;
  transition: margin-left 0.2s ease, opacity 0.2s ease;
  font-size: 12.5px;
  line-height: 1.45;
}
.hb-sidebar.collapsed { margin-left: -264px; opacity: 0; pointer-events: none; }
.hb-toc-head {
  font-weight: 700;
  font-size: 11.5px;
  letter-spacing: 0.08em;
  color: var(--hb-muted);
  padding: 2px 8px 8px;
  border-bottom: 1px solid var(--hb-border-soft);
  margin-bottom: 6px;
}
.hb-toc-item {
  display: block;
  text-decoration: none;
  color: var(--hb-ink);
  padding: 4.5px 8px;
  border-radius: 6px;
  margin-bottom: 1.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-left: 2.5px solid transparent;
  transition: background 0.12s, color 0.12s;
}
.hb-toc-item:hover { background: var(--hb-accent-soft); color: var(--hb-accent); }
.hb-toc-item.active {
  background: var(--hb-accent-soft);
  color: var(--hb-accent);
  border-left-color: var(--hb-accent);
  font-weight: 700;
}
.hb-toc-l1 { font-weight: 700; margin-top: 8px; font-size: 12.5px; }
.hb-toc-l2 { padding-left: 16px; font-size: 12px; }
.hb-toc-l3 { padding-left: 28px; font-size: 11.5px; color: var(--hb-muted); }

.hb-backdrop {
  display: none;
  position: fixed;
  inset: 48px 0 0 0;
  background: rgba(15, 23, 42, 0.35);
  z-index: 79;
}
.hb-main { flex: 1 1 auto; min-width: 0; padding: 22px 18px 64px; }
.doc-shell {
  max-width: 880px;
  margin: 0 auto;
  background-color: var(--hb-page);
  background-image: var(--hb-paper-pattern);
  background-size: 24px 24px;
  color: var(--hb-ink);
  padding: 46px 56px 62px;
  border-radius: 12px;
  border: 1px solid var(--hb-border-soft);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
}
html[data-paper="lined"] .doc-shell { background-size: 100% 30px; }
.doc-shell [id] { scroll-margin-top: 62px; }
.full-book-divider { border: none; border-top: 1px dashed var(--hb-border); margin: 48px 0; }
.vol-divider { margin: 52px 0 28px; }
.hb-top-btn {
  position: fixed;
  right: 22px;
  bottom: 66px;
  z-index: 85;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid var(--hb-border);
  background: var(--hb-page);
  color: var(--hb-heading);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14);
  cursor: pointer;
  font-size: 16px;
  display: none;
  align-items: center;
  justify-content: center;
}
.hb-top-btn.show { display: inline-flex; }
.hb-top-btn:hover { border-color: var(--hb-accent); color: var(--hb-accent); }
mark.hb-hit { background: #fde047; color: #0f172a; border-radius: 2px; padding: 0 1px; }
mark.hb-hit-cur { background: #f97316; color: #ffffff; box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.35); }

/* 封面 */
.cover {
  border: 1.5px solid var(--hb-border);
  border-radius: 12px;
  padding: 44px 36px 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background: linear-gradient(180deg, var(--hb-surface) 0%, var(--hb-page) 42%, var(--hb-surface) 100%);
  page-break-after: always;
  margin-bottom: 32px;
}
.cover-eyebrow { font-size: 8.5pt; letter-spacing: 2.5px; color: var(--hb-accent); font-weight: 700; margin-bottom: 10px; }
.cover h1 { font-size: 32pt; color: var(--hb-heading); margin: 0 0 10px 0; letter-spacing: 4px; border: none; }
.cover-subtitle { font-size: 13pt; color: var(--hb-ink); font-weight: 600; margin-bottom: 16px; }
.cover-badge {
  display: inline-block;
  background: var(--hb-accent-soft);
  color: var(--hb-accent);
  border: 1px solid var(--hb-border);
  border-radius: 999px;
  padding: 5px 14px;
  font-size: 8.6pt;
  font-weight: 600;
  margin-bottom: 24px;
}
.cover-footer { margin-top: 22px; font-size: 8.8pt; color: var(--hb-muted); line-height: 1.7; }
.new-page { page-break-before: always; break-before: page; }

@media (max-width: 980px) {
  .hb-sidebar {
    position: fixed;
    top: 48px;
    left: 0;
    z-index: 80;
    box-shadow: 6px 0 24px rgba(15, 23, 42, 0.18);
    margin-left: 0;
    transform: translateX(-100%);
    transition: transform 0.2s ease;
    opacity: 1;
    pointer-events: auto;
  }
  .hb-sidebar.collapsed { margin-left: 0; opacity: 1; pointer-events: auto; }
  .hb-sidebar.open-mobile { transform: translateX(0); }
  .hb-backdrop.open-mobile { display: block; }
  .hb-main { padding: 12px 8px 48px; }
  .doc-shell { padding: 22px 16px; border-radius: 8px; }
  .hb-brand { display: none; }
  .hb-search-box { min-width: 120px; }
}
@media print {
  .hb-toolbar, .hb-sidebar, .hb-backdrop, .hb-top-btn { display: none !important; }
  .hb-layout { display: block; min-height: 0; }
  .hb-main { padding: 0; }
  .cover { min-height: 258mm; padding: 22mm 16mm 16mm 16mm; margin-bottom: 0; justify-content: flex-start; }
  .cover-badge { white-space: nowrap; font-size: 8.4pt; padding: 4px 13px; }
  .cover-footer { margin-top: auto; }
  mark.hb-hit, mark.hb-hit-cur { background: transparent !important; color: inherit !important; box-shadow: none !important; }
}
"""

LEGEND_HTML = """<details class="hl-legend">
  <summary>十色语义高亮图例（点击展开）</summary>
  <div class="hl-legend-grid">
    <div class="hl-legend-item"><span class="hl-bg-yellow">明黄底</span> 必背结论 / 核心得分词</div>
    <div class="hl-legend-item"><span class="hl-bg-blue">天蓝底</span> 核心概念 / 模型与术语名</div>
    <div class="hl-legend-item"><span class="hl-bg-red">浅红底</span> 否定词 / 易错红线 / 原资料勘误</div>
    <div class="hl-legend-item"><span class="hl-eq-box-chip">细框公式</span> 核心必背公式（其余公式素颜居中）</div>
    <div class="hl-legend-item"><span class="hl-bg-purple">淡紫底</span> 例题答案与最终数值</div>
    <div class="hl-legend-item"><span class="hl-fg-blue">蓝色字</span> 估计方法 / 检验法与定理</div>
    <div class="hl-legend-item"><span class="hl-fg-teal">青绿字</span> 核心变量 / 统计量</div>
    <div class="hl-legend-item"><span class="hl-fg-green">翠绿字</span> 成立条件 / 判定阈值</div>
    <div class="hl-legend-item"><span class="hl-fg-orange">橙色字</span> 因果机制 / 偏误方向</div>
    <div class="hl-legend-item"><span class="hl-fg-magenta">玫红字</span> 易混概念对比辨析</div>
  </div>
</details>"""

STYLE1_GUIDE_HTML = """<div class="style1-guide-list">
  <p><strong>版式说明（Style 1 · 舒展纸感版 + 十色语义高亮）：</strong>本讲义取消堆叠彩虹卡片，正文采用 15.2px / 1.98 倍舒展行高与三线学术表格，辅助内容统一归为四类轻量结构：</p>
  <p>· <strong>克制边注</strong>（灰色左线）：生活案例、考场认题、数学补给与直觉拆解；</p>
  <p>· <strong>推导与套路</strong>（可折叠浅底块）：考试必背证明与分步解题流程；</p>
  <p>· <strong>避坑红线</strong>（细红左线）：高频否定词、陷阱与原资料勘误；</p>
  <p>· <strong>公式分级</strong>（无绿底）：普通/推导公式完全素颜居中，仅少数核心必背公式套紧贴 <code>1px</code> 细框（类似 LaTeX <code>\boxed{}</code>）；例题最终结论使用淡紫左线答案块。</p>
</div>"""

SECTION_META = {
    "intro": {
        "kicker": "导读 · Course Overview",
        "lead": "按白秀广教授第 1–8 章课堂体系与《计量案例.doc》编排，采用舒展纸感版式与十色语义高亮法则，附三卷总览与高频考点导航。",
        "marker": "第一部分 · 课程定位与复习路线",
        "highlight": True,
        "ch_num": "00",
    },
    "ch1": {
        "kicker": "第一卷 · 第 1 章",
        "lead": "厘清计量经济学“三位一体”学科定位、随机干扰项产生原因、经典单方程建模四大步骤与四大检验体系。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "01",
    },
    "ch2": {
        "kicker": "第一卷 · 第 2 章",
        "lead": "围绕 OLS 参数估计、高斯—马尔可夫定理（BLUE）完整四步证明、平方和分解与 t 检验/预测区间展开。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "02",
    },
    "ch3": {
        "kicker": "第一卷 · 第 3 章",
        "lead": "从多元矩阵 OLS 估计量与无偏性/协方差矩阵出发，掌握调整可决系数、整体 F 检验与受约束 F / Chow 检验。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "03",
    },
    "ch4": {
        "kicker": "第一卷 · 第 4 章",
        "lead": "掌握双对数、半对数、倒数与多项式等可线性化曲线模型的变换形式及系数弹性/百分比经济含义。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "04",
    },
    "ch5": {
        "kicker": "第一卷 · 第 5 章",
        "lead": "系统梳理异方差性的后果、五大检验方法（含 Spearman / G-Q / White / Glejser / Park）与加权最小二乘法（WLS）修正。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "05",
    },
    "ch6": {
        "kicker": "第一卷 · 第 6 章",
        "lead": "重点掌握序列相关性的后果、DW 统计量与四大局限、五区间判定规则及广义差分法（GLS）/ HAC 修正。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "06",
    },
    "ch7": {
        "kicker": "第一卷 · 第 7 章",
        "lead": "区分完全与不完全多重共线性，辨析其对 BLUE 性质与标准误的影响，掌握高 R² 低 t 症状、VIF 检验与常用补救。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "07",
    },
    "ch8": {
        "kicker": "第一卷 · 第 8 章",
        "lead": "完整涵盖 §8.1 随机解释变量与工具变量法（IV/2SLS）、§8.2 滞后变量与 Koyck 变换、§8.3 虚拟变量与陷阱证明、§8.4 时间趋势项与伪回归。",
        "marker": "第一部分 · 正文精讲",
        "highlight": True,
        "ch_num": "08",
    },
    "eviews": {
        "kicker": "第二卷 · 专题 A",
        "lead": "结合 2019–2020 期末真题 EViews 输出实图，逐段拆解表头、系数表、底部 14 项指标及 8 条反推勾稽公式网。",
        "marker": "第一部分 · 读表拆解",
        "highlight": True,
        "ch_num": "A",
    },
    "types": {
        "kicker": "第二卷 · 专题 B",
        "lead": "覆盖 11 套复习试题与历年真题的 9 大高频题型，每类均按“认题—直觉—分步套路—真题演练”四步整理。",
        "marker": "第一部分 · 九大题型精解",
        "highlight": True,
        "ch_num": "B",
    },
    "cases": {
        "kicker": "第二卷 · 精选案例",
        "lead": "源自白秀广教授配套《计量案例.doc》，保留原版数据表与纯矢量 EViews 输出表，串起第 2–8 章五项核心实证技能。",
        "marker": "第一部分 · 五大案例详解",
        "highlight": True,
        "ch_num": "案",
    },
    "bank-summary": {
        "kicker": "第三卷 · 复习总结",
        "lead": "保留原版高频名词解释与简答汇总，统一采用舒展纸感版式与十色语义高亮，便于考前集中查漏补缺。",
        "marker": "第一部分 · 核心概念与总结",
        "highlight": False,
        "ch_num": "总",
    },
    "bank-quizzes": {
        "kicker": "第三卷 · 复习试题",
        "lead": "收录《计量经济学》复习题一及试题一至试题九，完整保留纯矢量 EViews 表与答案块，公式统一为简洁素颜居中。",
        "marker": "第一部分 · 复习题与试题一至九",
        "highlight": False,
        "ch_num": "练",
    },
    "bank-finals": {
        "kicker": "第三卷 · 历年真题",
        "lead": "完整收录 2019–2020 与 2022–2023 本科期末考试真题及纯矢量回归表。",
        "marker": "第一部分 · 历年期末真题",
        "highlight": False,
        "ch_num": "真",
    },
}

# Longest-phrase-first 10-color semantic dictionary for Vol 1 & Vol 2 prose
SEMANTIC_TERMS = [
    # Background Highlights
    ("一门经济学学科", "hl-bg-yellow"),
    ("最佳线性无偏估计量", "hl-bg-yellow"),
    ("调整后的可决系数", "hl-bg-yellow"),
    ("经济意义检验", "hl-bg-yellow"),
    ("统计学检验", "hl-bg-yellow"),
    ("计量经济学检验", "hl-bg-yellow"),
    ("模型预测检验", "hl-bg-yellow"),
    ("样本回归函数", "hl-bg-yellow"),
    ("总体回归函数", "hl-bg-yellow"),
    ("可决系数", "hl-bg-yellow"),
    ("无偏性", "hl-bg-yellow"),
    ("有效性", "hl-bg-yellow"),
    ("一致性", "hl-bg-yellow"),
    ("自由度", "hl-bg-yellow"),
    ("BLUE", "hl-bg-yellow"),

    ("高斯—马尔可夫定理", "hl-bg-blue"),
    ("高斯-马尔可夫定理", "hl-bg-blue"),
    ("二阶段最小二乘法", "hl-bg-blue"),
    ("普通最小二乘法", "hl-bg-blue"),
    ("加权最小二乘法", "hl-bg-blue"),
    ("广义最小二乘法", "hl-bg-blue"),
    ("戈德菲尔特-匡特检验", "hl-bg-blue"),
    ("Koyck 变换", "hl-bg-blue"),
    ("科伊克变换", "hl-bg-blue"),
    ("工具变量法", "hl-bg-blue"),
    ("广义差分法", "hl-bg-blue"),
    ("双对数模型", "hl-bg-blue"),
    ("半对数模型", "hl-bg-blue"),
    ("常弹性模型", "hl-bg-blue"),
    ("多重共线性", "hl-bg-blue"),
    ("序列相关性", "hl-bg-blue"),
    ("异方差性", "hl-bg-blue"),
    ("计量经济学", "hl-bg-blue"),
    ("怀特检验", "hl-bg-blue"),
    ("G-Q 检验", "hl-bg-blue"),
    ("DW 检验", "hl-bg-blue"),
    ("Chow 检验", "hl-bg-blue"),
    ("豪斯曼检验", "hl-bg-blue"),

    ("完全多重共线性", "hl-bg-red"),
    ("虚拟变量陷阱", "hl-bg-red"),
    ("不可直接比较", "hl-bg-red"),
    ("严重低估", "hl-bg-red"),
    ("不再有效", "hl-bg-red"),
    ("并非无偏", "hl-bg-red"),
    ("不能使用", "hl-bg-red"),
    ("不是最佳", "hl-bg-red"),
    ("伪回归", "hl-bg-red"),
    ("不一致", "hl-bg-red"),
    ("有偏", "hl-bg-red"),
    ("失效", "hl-bg-red"),
    ("虚高", "hl-bg-red"),

    # Foreground Colors
    ("科克伦-奥克特迭代法", "hl-fg-blue"),
    ("Durbin 两步法", "hl-fg-blue"),
    ("Breusch-Godfrey", "hl-fg-blue"),
    ("Newey-West", "hl-fg-blue"),
    ("LM 检验", "hl-fg-blue"),
    ("Spearman", "hl-fg-blue"),
    ("Glejser", "hl-fg-blue"),
    ("White", "hl-fg-blue"),
    ("2SLS", "hl-fg-blue"),
    ("HAC", "hl-fg-blue"),
    ("OLS", "hl-fg-blue"),
    ("WLS", "hl-fg-blue"),
    ("GLS", "hl-fg-blue"),

    ("方差膨胀因子", "hl-fg-teal"),
    ("被解释变量", "hl-fg-teal"),
    ("随机干扰项", "hl-fg-teal"),
    ("随机误差项", "hl-fg-teal"),
    ("总离差平方和", "hl-fg-teal"),
    ("回归平方和", "hl-fg-teal"),
    ("残差平方和", "hl-fg-teal"),
    ("解释变量", "hl-fg-teal"),
    ("内生变量", "hl-fg-teal"),
    ("外生变量", "hl-fg-teal"),
    ("滞后变量", "hl-fg-teal"),
    ("前定变量", "hl-fg-teal"),
    ("虚拟变量", "hl-fg-teal"),
    ("控制变量", "hl-fg-teal"),
    ("基准组", "hl-fg-teal"),
    ("VIF", "hl-fg-teal"),

    ("不能拒绝原假设", "hl-fg-green"),
    ("拒绝原假设", "hl-fg-green"),
    ("规模报酬不变", "hl-fg-green"),
    ("古典假定", "hl-fg-green"),
    ("严格外生", "hl-fg-green"),
    ("无自相关", "hl-fg-green"),
    ("同方差", "hl-fg-green"),
    ("不显著", "hl-fg-green"),
    ("显著", "hl-fg-green"),
    ("满秩", "hl-fg-green"),

    ("单向依存关系", "hl-fg-orange"),
    ("边际消费倾向", "hl-fg-orange"),
    ("正自相关", "hl-fg-orange"),
    ("负自相关", "hl-fg-orange"),
    ("滞后效应", "hl-fg-orange"),
    ("倒 U 型", "hl-fg-orange"),
    ("单调递增", "hl-fg-orange"),
    ("弹性", "hl-fg-orange"),
    ("乘数", "hl-fg-orange"),

    ("不完全多重共线性", "hl-fg-magenta"),
    ("相关分析", "hl-fg-magenta"),
    ("回归分析", "hl-fg-magenta"),
    ("均值预测", "hl-fg-magenta"),
    ("个值预测", "hl-fg-magenta"),
    ("参数线性", "hl-fg-magenta"),
    ("变量线性", "hl-fg-magenta"),
]

# Sort strictly longest-first to avoid partial collisions
SEMANTIC_TERMS.sort(key=lambda x: len(x[0]), reverse=True)
TERM_CLASS = dict(SEMANTIC_TERMS)
# ASCII words require non-letter boundary
def _term_pattern(term: str) -> str:
    esc = re.escape(term)
    if re.fullmatch(r"[A-Za-z0-9\- ]+", term):
        return r"(?<![A-Za-z0-9_])" + esc + r"(?![A-Za-z0-9_])"
    return esc

HIGHLIGHT_RE = re.compile("|".join(_term_pattern(t) for t, _ in SEMANTIC_TERMS))

SKIP_TAGS = {"script", "style", "code", "pre", "a", "summary", "h1", "h2", "h3", "h4", "h5", "h6"}
HL_CLASSES = {
    "hl-bg-yellow", "hl-bg-blue", "hl-bg-red", "hl-bg-green", "hl-bg-purple",
    "hl-fg-blue", "hl-fg-teal", "hl-fg-green", "hl-fg-orange", "hl-fg-magenta",
}


def has_skip_ancestor(node: Tag, stop_root: Tag) -> bool:
    cur = node
    while cur is not None and cur is not stop_root:
        if isinstance(cur, Tag):
            if cur.name in SKIP_TAGS:
                return True
            cls = set(cur.get("class") or [])
            if "katex" in cls or "katex-display" in cls or "eviews-wrap" in cls or "eviews-table" in cls:
                return True
            if cls & HL_CLASSES:
                return True
        cur = cur.parent
    return False


def apply_semantic_highlighting(root: Tag, soup: BeautifulSoup) -> int:
    count = 0
    for block in root.find_all(["p", "li", "td"]):
        # Skip blocks nested inside eviews tables, katex, or headings
        if block.find_parent(class_=["katex", "katex-display", "eviews-wrap", "eviews-table", "hl-legend"]):
            continue
        if block.find_parent(["header", "summary", "nav"]):
            continue
        seen: set[str] = set()
        # Collect direct/nested NavigableStrings belonging to this block (do not double-process child <p>/<li>)
        text_nodes = []
        for desc in block.descendants:
            if not isinstance(desc, NavigableString):
                continue
            if not desc.strip():
                continue
            # Ensure nearest p/li/td ancestor is this block
            nearest_block = desc.find_parent(["p", "li", "td"])
            if nearest_block is not block:
                continue
            if has_skip_ancestor(desc.parent, block):
                continue
            text_nodes.append(desc)

        for tn in text_nodes:
            s = str(tn)
            if not HIGHLIGHT_RE.search(s):
                continue
            pos = 0
            parts = []
            changed = False
            for m in HIGHLIGHT_RE.finditer(s):
                term = m.group(0)
                if term in seen:
                    continue
                seen.add(term)
                cls = TERM_CLASS[term]
                if m.start() > pos:
                    parts.append(NavigableString(s[pos:m.start()]))
                span = soup.new_tag("span", attrs={"class": cls})
                span.string = term
                parts.append(span)
                pos = m.end()
                changed = True
                count += 1
            if changed:
                if pos < len(s):
                    parts.append(NavigableString(s[pos:]))
                for node in parts:
                    tn.insert_before(node)
                tn.extract()
    return count


def strip_brackets(title: str) -> str:
    t = title.strip()
    t = re.sub(r"^【([^】]+)】\s*", r"\1：", t)
    t = t.rstrip("：:")
    return t


def parse_sec_num_and_title(text: str, ch_num: str, idx: int) -> tuple[str, str]:
    t = text.strip()
    m = re.match(r"^§(\d+)\.(\d+)\s*(.*)$", t)
    if m:
        maj = m.group(1).zfill(2) if len(m.group(1)) == 1 else m.group(1)
        return f"{maj}.{m.group(2)}", m.group(3).strip() or t
    m = re.match(r"^题型\s*(\d+)[：:]\s*(.*)$", t)
    if m:
        return f"T{m.group(1)}", m.group(2).strip() or t
    m = re.match(r"^案例([一二三四五六七八九十]+)[：:]\s*(.*)$", t)
    if m:
        return f"C{idx}", m.group(2).strip() or t
    m = re.match(r"^(\d+)\.\s*(.*)$", t)
    if m:
        return f"{ch_num}.{m.group(1)}", m.group(2).strip() or t
    if ch_num.isdigit():
        return f"{ch_num}.{idx}", t
    return f"{ch_num}.{idx}", t


SEC_HEAD_PREFIX_RE = re.compile(
    r"^\s*(?:§\d+\.\d+\s*|\d+\.\s*|题型\s*\d+[：:]\s*|案例[一二三四五六七八九十]+[：:]\s*)"
)


def strip_sec_head_prefix(h2_el: Tag) -> None:
    """Strip duplicated leading section-number prefix from the first NavigableString inside h2_el."""
    for child in list(h2_el.contents):
        if isinstance(child, NavigableString):
            raw = str(child)
            if not raw.strip():
                continue
            cleaned = SEC_HEAD_PREFIX_RE.sub("", raw, count=1)
            if cleaned != raw:
                if cleaned.strip():
                    child.replace_with(NavigableString(cleaned))
                else:
                    child.extract()
            return
        # Stop at first element (e.g. a KaTeX token)
        return


def extract_box_title(box: Tag) -> tuple[str, str]:
    title_el = box.find("div", class_="box-title", recursive=False)
    if not title_el:
        return "", ""
    inner_html = title_el.decode_contents().strip()
    plain = title_el.get_text(" ", strip=True)
    title_el.decompose()
    return plain, inner_html


def append_clean_title_nodes(target: Tag, soup: BeautifulSoup, html_t: str, strip_prefix_re: str = "") -> bool:
    """Append title HTML preserving any protected data-katex-tok spans inside it."""
    if not html_t:
        return False
    cleaned = html_t.strip()
    # Strip leading 【...】 keeping inner HTML intact
    m = re.match(r"^【([^】]+)】\s*(.*)$", cleaned, re.DOTALL)
    if m:
        cleaned = f"{m.group(1)}：{m.group(2)}" if m.group(2).strip() else m.group(1)
    cleaned = re.sub(r"[：:\s]+$", "", cleaned)
    if strip_prefix_re:
        cleaned = re.sub(strip_prefix_re, "", cleaned).strip()
    if not cleaned:
        return False
    frag = BeautifulSoup(cleaned, "lxml")
    if frag.body:
        for child in list(frag.body.contents):
            target.append(child.extract())
    return True


def story_label_for(sec_id: str, plain_title: str) -> str:
    if sec_id in ("intro", "cases"):
        return "导读"
    if sec_id == "types":
        return "考场认题" if "①" in plain_title else "阅读提示"
    if sec_id == "eviews":
        return "读表提示"
    return "生活案例"


def math_prep_label_for(sec_id: str, plain_title: str) -> str:
    if sec_id == "types":
        return "生活直觉"
    if sec_id == "eviews":
        return "判显著口诀"
    return "数学补给"


def protect_katex(html: str) -> tuple[str, dict[str, str]]:
    """
    Replace every <span class="katex-display">...</span> and standalone <span class="katex">...</span>
    with unique sentinel comments so BeautifulSoup never modifies KaTeX SVG/HTML internals.
    Uses balanced <span> depth counting.
    """
    tokens: dict[str, str] = {}
    out: list[str] = []
    i = 0
    n = len(html)
    pattern = re.compile(r'<span class="(?:katex-display|katex)"(?:\s|>)', re.ASCII)

    while i < n:
        m = pattern.search(html, i)
        if not m:
            out.append(html[i:])
            break
        start = m.start()
        out.append(html[i:start])
        # Find balanced closing </span>
        depth = 0
        j = start
        end = -1
        span_tag = re.compile(r"<(/?)span(?:\s[^>]*)?>", re.DOTALL)
        while j < n:
            sm = span_tag.search(html, j)
            if not sm:
                break
            if sm.group(1) == "/":
                depth -= 1
                if depth == 0:
                    end = sm.end()
                    break
            else:
                depth += 1
            j = sm.end()
        if end == -1:
            out.append(html[start:])
            break
        raw = html[start:end]
        key = f"__KATEX_TOK_{len(tokens)}__"
        tokens[key] = raw
        out.append(f'<span data-katex-tok="{key}"></span>')
        i = end
    return "".join(out), tokens


def restore_katex(html: str, tokens: dict[str, str]) -> str:
    def repl(m: re.Match[str]) -> str:
        key = m.group(1)
        return tokens.get(key, m.group(0))
    return re.sub(r'<span data-katex-tok="(__KATEX_TOK_\d+__)"></span>', repl, html)


def transform_sec_body_fragment(sec_id: str, raw_inner_html: str, is_full_book: bool = False) -> tuple[str, int, int]:
    """
    Transform a single section's inner HTML to Style 1.
    Returns (transformed_html, katex_count, highlight_count).
    """
    meta = SECTION_META[sec_id]
    protected, katex_tokens = protect_katex(raw_inner_html)
    soup = BeautifulSoup(protected, "lxml")
    body = soup.body if soup.body else soup

    # Remove .volume-banner (keep its id on a zero-height anchor shim if present)
    for vb in body.find_all("div", class_="volume-banner"):
        vb_id = vb.get("id")
        if vb_id:
            shim = soup.new_tag("span", id=vb_id, attrs={"class": "anchor-shim"})
            vb.replace_with(shim)
        else:
            vb.decompose()

    # Replace legacy inline highlight classes
    for el in body.find_all(class_="hl-y"):
        cls = [c for c in (el.get("class") or []) if c != "hl-y"]
        cls.append("hl-bg-yellow")
        el["class"] = cls
    for el in body.find_all(class_="hl-r"):
        cls = [c for c in (el.get("class") or []) if c != "hl-r"]
        cls.append("hl-bg-red")
        el["class"] = cls

    # Remove legacy 5-box legend in intro.html and insert Style 1 guide
    for lg in body.find_all("div", class_="legend-box"):
        guide_soup = BeautifulSoup(STYLE1_GUIDE_HTML, "lxml")
        guide_el = guide_soup.body.find()
        lg.replace_with(guide_el)

    # Convert h3.sec -> .sec-head with outline collection
    outline_links: list[tuple[str, str]] = []
    sec_counter = 0
    for h3 in list(body.find_all("h3", class_="sec")):
        sec_counter += 1
        existing_id = h3.get("id") or f"sec-{sec_id}-{sec_counter}"
        plain_text = h3.get_text(" ", strip=True)
        sec_num, sec_title = parse_sec_num_and_title(plain_text, meta["ch_num"], sec_counter)
        # Keep concise outline label
        short_outline = plain_text if len(plain_text) <= 28 else plain_text[:26] + "…"
        outline_links.append((existing_id, short_outline))

        head = soup.new_tag("div", id=existing_id, attrs={"class": "sec-head"})
        num_span = soup.new_tag("span", attrs={"class": "sec-num"})
        num_span.string = sec_num
        h2_el = soup.new_tag("h2")
        for child in list(h3.contents):
            h2_el.append(child.extract())
        # Strip leading duplicate "§8.1 " / "1. " / "题型 N：" / "案例X：" while preserving KaTeX tokens
        strip_sec_head_prefix(h2_el)
        head.append(num_span)
        head.append(h2_el)
        h3.replace_with(head)

    # For Vol 3, collect top-level h2/h1 outline links
    if sec_id.startswith("bank-"):
        vol3 = body.find("div", class_="vol3-scope") or body
        for hd in vol3.find_all(["h1", "h2"]):
            hd_id = hd.get("id")
            if not hd_id or hd_id == sec_id:
                continue
            txt = hd.get_text(" ", strip=True)
            short = txt if len(txt) <= 24 else txt[:22] + "…"
            outline_links.append((hd_id, short))
            if len(outline_links) >= 12:
                break

    # Convert legacy boxes
    # 1. Two-tier formula classification:
    #    - Ordinary formulas (.math-box / .formula-card) -> .eq-plain (zero bg, zero border)
    #    - Only ~20 core must-memorize formulas -> .eq-key (tight 1px hairline frame, zero bg)
    KEY_FORMULA_INDICES: dict[str, set[int]] = {
        "ch2": {5, 8, 14, 19, 20, 22, 23},
        "ch3": {3, 4, 5, 6, 7},
        "ch5": {1},
        "ch6": {2, 3},
        "ch7": {0},
        "ch8": {1, 4, 5},
        "eviews": {0},
    }
    key_set = KEY_FORMULA_INDICES.get(sec_id, set())
    eq_idx = 0
    for box in list(body.find_all("div", class_=lambda c: c and ("math-box" in c.split() or "formula-card" in c.split()))):
        if eq_idx in key_set:
            box["class"] = ["eq-key"]
        else:
            box["class"] = ["eq-plain"]
        eq_idx += 1

    # 2. .story-box -> aside.intuition-note
    for box in list(body.find_all("div", class_="story-box")):
        plain_t, html_t = extract_box_title(box)
        label = story_label_for(sec_id, plain_t)
        aside = soup.new_tag("aside", attrs={"class": "intuition-note", "data-label": label})
        if html_t:
            st = soup.new_tag("strong")
            ok = append_clean_title_nodes(st, soup, html_t, r"^(?:生活案例引入|考场一眼认题|①\s*考场一眼认题)[：:\s]*")
            if ok and st.get_text(" ", strip=True) != label:
                aside.append(st)
                aside.append(NavigableString(" "))
            elif ok and st.find(attrs={"data-katex-tok": True}):
                aside.append(st)
                aside.append(NavigableString(" "))
        for child in list(box.contents):
            aside.append(child.extract())
        box.replace_with(aside)

    # 3. .math-prep -> aside.intuition-note
    for box in list(body.find_all("div", class_="math-prep")):
        plain_t, html_t = extract_box_title(box)
        label = math_prep_label_for(sec_id, plain_t)
        aside = soup.new_tag("aside", attrs={"class": "intuition-note", "data-label": label})
        if html_t:
            st = soup.new_tag("strong")
            ok = append_clean_title_nodes(st, soup, html_t, r"^(?:小白数学补给站|小白矩阵求导补给站|②\s*为什么要这么算（生活直觉）|②\s*为什么要背这张表（生活直觉）)[：:\s]*")
            if ok and (st.get_text(" ", strip=True) != label or st.find(attrs={"data-katex-tok": True})):
                aside.append(st)
                aside.append(NavigableString(" "))
        for child in list(box.contents):
            aside.append(child.extract())
        box.replace_with(aside)

    # 4. .pitfall-box -> aside.errata-note
    for box in list(body.find_all("div", class_="pitfall-box")):
        plain_t, html_t = extract_box_title(box)
        aside = soup.new_tag("aside", attrs={"class": "errata-note", "data-label": "避坑红线"})
        if html_t:
            p_head = soup.new_tag("p")
            st = soup.new_tag("strong")
            if append_clean_title_nodes(st, soup, html_t):
                p_head.append(st)
                aside.append(p_head)
        for child in list(box.contents):
            aside.append(child.extract())
        box.replace_with(aside)

    # 5. .proof-box -> details.derivation[open]
    for box in list(body.find_all("div", class_="proof-box")):
        plain_t, html_t = extract_box_title(box)
        prefix = "套路" if sec_id == "types" else "推导"
        det = soup.new_tag("details", attrs={"class": "derivation", "open": ""})
        summ = soup.new_tag("summary")
        sp = soup.new_tag("span")
        sp.append(NavigableString(f"{prefix} · "))
        if not append_clean_title_nodes(sp, soup, html_t):
            sp.append(NavigableString("推导与证明"))
        summ.append(sp)
        det.append(summ)
        db = soup.new_tag("div", attrs={"class": "derivation-body"})
        for child in list(box.contents):
            db.append(child.extract())
        det.append(db)
        box.replace_with(det)

    # 6. .example-box -> article.example-item
    converted_examples: list[Tag] = []
    for box in list(body.find_all("div", class_="example-box")):
        plain_t, html_t = extract_box_title(box)
        badge_txt = "案例结论" if sec_id == "cases" else "例题演练"
        art = soup.new_tag("article", attrs={"class": "example-item"})
        hd = soup.new_tag("div", attrs={"class": "ex-header"})
        bg = soup.new_tag("span", attrs={"class": "ex-badge"})
        bg.string = badge_txt
        h3_el = soup.new_tag("h3")
        if not append_clean_title_nodes(h3_el, soup, html_t, r"^④(?:-[AB])?\s*"):
            h3_el.string = "例题演练"
        hd.append(bg)
        hd.append(h3_el)
        art.append(hd)
        sol = soup.new_tag("div", attrs={"class": "ex-solution"})
        for child in list(box.contents):
            sol.append(child.extract())
        art.append(sol)
        box.replace_with(art)
        converted_examples.append(art)

    # Ch3 has a single worked example at the end — separate it into Part II .examples-section
    if sec_id == "ch3" and converted_examples:
        ex_sec = soup.new_tag("section", id="ch3-examples", attrs={"class": "examples-section"})
        pm = soup.new_tag("div", attrs={"class": "part-marker examples-marker"})
        pm_sp = soup.new_tag("span")
        pm_sp.string = "第二部分 · 本章例题演练"
        pm.append(pm_sp)
        ex_sec.append(pm)
        first_ex = converted_examples[0]
        first_ex.insert_before(ex_sec)
        for ex in converted_examples:
            ex_sec.append(ex.extract())

    # Convert tables: table.data-table -> .table-wrap > table.spec-table
    for tbl in list(body.find_all("table", class_="data-table")):
        tbl["class"] = ["spec-table"]
        parent = tbl.parent
        # Unwrap bare <div style="overflow-x:auto;"> wrapper
        if parent and parent.name == "div" and not parent.get("class") and "overflow-x" in (parent.get("style") or ""):
            wrap = soup.new_tag("div", attrs={"class": "table-wrap"})
            parent.replace_with(wrap)
            wrap.append(tbl)
        elif not (parent and parent.name == "div" and "table-wrap" in (parent.get("class") or [])):
            wrap = soup.new_tag("div", attrs={"class": "table-wrap"})
            tbl.insert_before(wrap)
            wrap.append(tbl.extract())

    # Also wrap bare .vol3-scope tables (not eviews-table) inside .table-wrap for 375px scroll safety
    if sec_id.startswith("bank-"):
        vol3 = body.find("div", class_="vol3-scope")
        if vol3:
            for tbl in list(vol3.find_all("table")):
                cls = tbl.get("class") or []
                if "eviews-table" in cls:
                    continue
                if tbl.parent and tbl.parent.name == "div" and "table-wrap" in (tbl.parent.get("class") or []):
                    continue
                wrap = soup.new_tag("div", attrs={"class": "table-wrap"})
                tbl.insert_before(wrap)
                wrap.append(tbl.extract())

    # Replace top heading with Style 1 .chapter-header + .hl-legend + .part-marker
    top_heading = None
    if sec_id.startswith("bank-"):
        vol3 = body.find("div", class_="vol3-scope")
        if vol3:
            top_heading = vol3.find("h1", class_="center-title") or vol3.find("h1")
    else:
        top_heading = body.find("h2", class_="chapter")

    if top_heading is not None:
        h_id = top_heading.get("id") or sec_id
        title_txt = top_heading.get_text(" ", strip=True)
        heading_tag = "h2" if is_full_book else "h1"

        outline_html = ""
        if outline_links:
            links_str = "".join(f'<a href="#{aid}">{lbl}</a>' for aid, lbl in outline_links)
            outline_html = f'\n  <nav class="chapter-outline" aria-label="本节结构">{links_str}</nav>'

        header_html = (
            f'<header class="chapter-header" id="{h_id}">\n'
            f'  <div class="chapter-kicker">{meta["kicker"]}</div>\n'
            f'  <{heading_tag} class="chapter-title">{title_txt}</{heading_tag}>\n'
            f'  <p class="chapter-lead">{meta["lead"]}</p>{outline_html}\n'
            f'</header>\n'
            f'{LEGEND_HTML}\n'
            f'<div class="part-marker"><span>{meta["marker"]}</span></div>'
        )
        hdr_soup = BeautifulSoup(header_html, "lxml")
        hdr_nodes = list(hdr_soup.body.contents)
        anchor_parent = top_heading.parent
        # If top_heading is inside .vol3-scope, insert header nodes before .vol3-scope and remove old h1
        if sec_id.startswith("bank-") and anchor_parent and "vol3-scope" in (anchor_parent.get("class") or []):
            for node in hdr_nodes:
                anchor_parent.insert_before(node)
            # Keep id on header; remove original h1
            top_heading.decompose()
        else:
            for node in hdr_nodes:
                top_heading.insert_before(node)
            top_heading.decompose()

    # Apply 10-color semantic highlighting on Vol 1 & Vol 2
    hl_count = 0
    if meta["highlight"]:
        hl_count = apply_semantic_highlighting(body, soup)

    # Remove any leftover stray data-label or pill classes check
    final_html = body.decode_contents()
    final_html = restore_katex(final_html, katex_tokens)
    return final_html, len(katex_tokens), hl_count


def upgrade_css() -> None:
    css = CSS_PATH.read_text(encoding="utf-8")
    katex_line = css.splitlines()[0]
    if ".katex-base" not in katex_line or "0.19.1" not in katex_line:
        raise RuntimeError("KaTeX 0.19.1 header line not found in handbook-section.css")
    CSS_PATH.write_text(katex_line + "\n" + STYLE1_CSS.lstrip("\n"), encoding="utf-8")
    print(f"[CSS] Updated handbook-section.css (KaTeX 0.19.1 preserved, {len(STYLE1_CSS)} chars Style 1 CSS)")


def upgrade_sections() -> dict[str, tuple[str, int]]:
    results: dict[str, tuple[str, int]] = {}
    section_order = [
        "intro", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7", "ch8",
        "eviews", "types", "cases", "bank-summary", "bank-quizzes", "bank-finals",
    ]
    for sec_id in section_order:
        path = SECTIONS_DIR / f"{sec_id}.html"
        raw = path.read_text(encoding="utf-8")
        # Locate <div class="sec-body"> ... </div> right before <nav class="sec-nav"
        m_open = re.search(r'<div class="sec-body">\s*', raw)
        m_nav = raw.find('<nav class="sec-nav"')
        if not m_open or m_nav == -1:
            raise RuntimeError(f"Could not locate sec-body boundaries in {path}")
        # Find the closing </div> immediately preceding <nav class="sec-nav"
        close_idx = raw.rfind("</div>", m_open.end(), m_nav)
        if close_idx == -1:
            raise RuntimeError(f"Could not locate closing </div> of sec-body in {path}")

        inner_before = raw[m_open.end():close_idx]
        # Count original KaTeX occurrences for zero-loss check
        orig_katex = len(re.findall(r'<span class="(?:katex-display|katex)"', inner_before))

        new_inner, katex_tok_count, hl_count = transform_sec_body_fragment(sec_id, inner_before, is_full_book=False)
        new_raw = raw[:m_open.end()] + "\n" + new_inner.strip() + "\n      " + raw[close_idx:]

        # Verify zero KaTeX loss and zero katex-error
        new_katex = len(re.findall(r'<span class="(?:katex-display|katex)"', new_inner))
        if new_katex < katex_tok_count:
            raise RuntimeError(f"{sec_id}: KaTeX count mismatch ({new_katex} < {katex_tok_count})")
        if '<span class="katex-error"' in new_inner:
            raise RuntimeError(f"{sec_id}: found katex-error!")

        # Check zero legacy classes inside sec-body
        legacy_hits = re.findall(r'class="[^"]*\b(story-box|math-prep|proof-box|example-box|pitfall-box|math-box|volume-banner|pill-story|pill-prep|pill-proof|pill-example|pill-pitfall|hl-y|hl-r|legend-box)\b', new_inner)
        if legacy_hits:
            raise RuntimeError(f"{sec_id}: leftover legacy classes: {set(legacy_hits)}")

        path.write_text(new_raw, encoding="utf-8")
        results[sec_id] = (new_inner, katex_tok_count)
        print(f"[SEC] {sec_id:14s}: katex={katex_tok_count:4d} (orig_spans={orig_katex:4d}), new_hl={hl_count:3d}, bytes={len(new_raw):7d}")
    return results


def build_index_html(section_order_for_book: list[str]) -> None:
    raw_idx = INDEX_PATH.read_text(encoding="utf-8")
    # Preserve KaTeX <style> #1 verbatim
    s1_end = raw_idx.find("</style>")
    s2_start = raw_idx.find("<style>", s1_end)
    s2_end = raw_idx.find("</style>", s2_start)
    if s1_end == -1 or s2_start == -1 or s2_end == -1:
        raise RuntimeError("Could not locate <style> blocks in index.html")

    # Preserve head up to style #1 </style>
    head_part = raw_idx[:s1_end + len("</style>")]

    # Rebuild style #2 using Style 1 CSS + index layout CSS
    style2_block = f"\n<style>\n{STYLE1_CSS}\n{INDEX_LAYOUT_CSS}\n</style>\n"

    # Preserve header + sidebar + backdrop + <main><div class="doc-shell" id="doc-shell">
    body_start = raw_idx.find("</head>")
    doc_open_m = re.search(r'<div class="doc-shell" id="doc-shell">\s*', raw_idx)
    if body_start == -1 or not doc_open_m:
        raise RuntimeError("Could not locate doc-shell in index.html")

    chrome_part = raw_idx[body_start:doc_open_m.end()]

    # Preserve cover section from index.html (replacing legacy .legend-box inside cover)
    cover_start = raw_idx.find('<section class="cover"', doc_open_m.end())
    cover_end = raw_idx.find("</section>", cover_start) + len("</section>")
    cover_html = raw_idx[cover_start:cover_end]
    cover_soup = BeautifulSoup(cover_html, "lxml")
    for lg in cover_soup.find_all("div", class_="legend-box"):
        guide_soup = BeautifulSoup(STYLE1_GUIDE_HTML, "lxml")
        lg.replace_with(guide_soup.body.find())
    cover_html = cover_soup.body.find("section").decode()

    # Locate closing </div> of .doc-shell right before </main>
    main_close = raw_idx.find("</main>", cover_end)
    tail_part = raw_idx[raw_idx.rfind("</div>", cover_end, main_close):]

    # Assemble full-book body from the newly upgraded sections/*.html (with h1.chapter-title -> h2.chapter-title)
    parts: list[str] = [cover_html]
    banner_before = {
        "ch1": '<div class="part-marker vol-divider" id="vol1-banner"><span>第一卷 · 零基础全 8 章私教详讲</span></div>',
        "eviews": '<div class="part-marker vol-divider" id="vol2-banner"><span>第二卷 · EViews 读表与 9 大题型宝典</span></div>',
        "bank-summary": '<span id="vol3-banner" class="anchor-shim"></span><div class="part-marker vol-divider" id="bank"><span>第三卷 · 复习总结与历年真题库</span></div>',
        "bank-quizzes": '<div class="part-marker vol-divider" id="bank-papers"><span>第三卷 · 第二部分 复习题与试题一至九</span></div>',
        "cases": '<div class="part-marker vol-divider" id="cases-banner"><span>第四卷 · 老师精选 5 大计量经济学经典案例</span></div>',
    }
    for sec_id in section_order_for_book:
        sec_raw = (SECTIONS_DIR / f"{sec_id}.html").read_text(encoding="utf-8")
        m_open = re.search(r'<div class="sec-body">\s*', sec_raw)
        m_nav = sec_raw.find('<nav class="sec-nav"')
        close_idx = sec_raw.rfind("</div>", m_open.end(), m_nav)
        inner = sec_raw[m_open.end():close_idx].strip()
        # Keep only one <h1> on the cover page
        inner = re.sub(r'<h1 class="chapter-title">(.*?)</h1>', r'<h2 class="chapter-title">\1</h2>', inner, flags=re.DOTALL)
        # Remove duplicate <details class="hl-legend"> in chapters except intro (keep one clean legend on intro or keep all — keeping in each section is fine and matches spec, let's check)
        if sec_id in banner_before:
            parts.append(banner_before[sec_id])
        else:
            parts.append('<hr class="full-book-divider" />')
        parts.append(inner)

    new_index = head_part + style2_block + chrome_part + "\n" + "\n\n".join(parts) + "\n      " + tail_part
    # Sanity check: ensure no legacy classes remain in full-book HTML body
    body_only = new_index[new_index.find("<body"):new_index.rfind("<script")]
    legacy_hits = re.findall(r'class="[^"]*\b(story-box|math-prep|proof-box|example-box|pitfall-box|math-box|volume-banner|pill-story|pill-prep|pill-proof|pill-example|pill-pitfall|hl-y|hl-r|legend-box)\b', body_only)
    if legacy_hits:
        raise RuntimeError(f"index.html leftover legacy classes: {set(legacy_hits)}")
    if '<span class="katex-error"' in body_only:
        raise RuntimeError("index.html found katex-error!")

    # Verify every sidebar TOC href="#..." target exists in new_index
    toc_targets = re.findall(r'class="hb-toc-item[^"]*"\s+data-target="([^"]+)"', chrome_part)
    missing_targets = [t for t in toc_targets if f'id="{t}"' not in new_index]
    if missing_targets:
        raise RuntimeError(f"index.html missing TOC targets: {missing_targets}")

    INDEX_PATH.write_text(new_index, encoding="utf-8")
    print(f"[INDEX] Updated index.html ({len(new_index)} bytes, {len(toc_targets)} TOC anchors verified)")


def main() -> None:
    upgrade_css()
    upgrade_sections()
    # Match existing index.html sidebar order (Vol 1 -> Vol 2 -> Vol 3 -> Vol 4 cases)
    build_index_html([
        "intro", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7", "ch8",
        "eviews", "types", "bank-summary", "bank-quizzes", "bank-finals", "cases",
    ])
    print("DONE: All handbook files upgraded to Style 1 successfully.")


if __name__ == "__main__":
    main()
