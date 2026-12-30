(function() {
  var COURSE_ID = 'econometrics';
  var COURSE_TITLE = '计量经济学';
  var MATH_CHAR = '\uFFFC';

  var pathName = (window.location.pathname || '').replace(/\\/g, '/');
  var filePart = pathName.split('/').pop() || 'index';
  var pageKey = filePart.replace(/\.html?$/i, '') || 'index';
  var STORAGE_KEY = 'hb_text_anno_v1:' + COURSE_ID + ':' + pageKey;

  var shell = document.getElementById('sec-shell') || document.getElementById('doc-shell');
  if (!shell) return;
  var root = shell.querySelector('.sec-body') || shell;
  root.classList.add('hb-anno-root');

  var ghostLayer = shell.querySelector('.u-sel-ghost-layer');
  if (!ghostLayer) {
    ghostLayer = document.createElement('div');
    ghostLayer.className = 'u-sel-ghost-layer';
    ghostLayer.setAttribute('aria-hidden', 'true');
    shell.insertBefore(ghostLayer, shell.firstChild);
  }

  var stageEl = shell.parentElement;
  if (stageEl && stageEl.classList.contains('sec-wrap')) {
    stageEl.classList.add('hb-anno-stage');
  } else {
    stageEl = document.createElement('div');
    stageEl.className = 'hb-anno-stage';
    shell.parentNode.insertBefore(stageEl, shell);
    stageEl.appendChild(shell);
  }

  var marginRail = stageEl.querySelector('.hb-margin-rail');
  if (!marginRail) {
    marginRail = document.createElement('aside');
    marginRail.className = 'hb-margin-rail';
    marginRail.setAttribute('aria-label', '右侧眉批纸');
    stageEl.appendChild(marginRail);
  }

  var ICONS = {
    highlight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>',
    underline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/></svg>',
    double:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v5a5 5 0 0 0 10 0V3"/><line x1="4" y1="17" x2="20" y2="17"/><line x1="4" y1="21" x2="20" y2="21"/></svg>',
    wavy:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v5a5 5 0 0 0 10 0V3"/><path d="M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>',
    box:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="3.5"/></svg>',
    note:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    copy:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    trash:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>',
    edit:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    check:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    close:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    list:      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>'
  };

  var COLORS = [
    { id: 'yellow', name: '黄', lineVar: '--an-yellow-line' },
    { id: 'blue',   name: '蓝', lineVar: '--an-blue-line' },
    { id: 'rose',   name: '粉', lineVar: '--an-rose-line' },
    { id: 'green',  name: '绿', lineVar: '--an-green-line' },
    { id: 'purple', name: '紫', lineVar: '--an-purple-line' }
  ];

  var TOOLS = [
    { kind: 'highlight', title: '荧光笔' },
    { kind: 'underline', title: '实下划线' },
    { kind: 'double',    title: '双下划线' },
    { kind: 'wavy',      title: '波浪线' },
    { kind: 'box',       title: '重点圈词' }
  ];

  var pop = document.createElement('div');
  pop.className = 'anno-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', '划词批注');
  var popInner = document.createElement('div');
  popInner.className = 'anno-pop-inner';
  pop.appendChild(popInner);
  document.body.appendChild(pop);

  var noteTip = document.createElement('div');
  noteTip.className = 'u-note-tip';
  noteTip.innerHTML =
    '<div class="u-note-tip-head"><span class="card-sec-dot" data-tip-dot></span><span data-tip-sec></span></div>' +
    '<div class="u-note-tip-body" data-tip-body></div>';
  document.body.appendChild(noteTip);
  var tipDot = noteTip.querySelector('[data-tip-dot]');
  var tipSec = noteTip.querySelector('[data-tip-sec]');
  var tipBody = noteTip.querySelector('[data-tip-body]');

  var hasHbToolbar = !!document.querySelector('.hb-toolbar');
  var drawer = document.createElement('aside');
  drawer.className = 'anno-drawer' + (hasHbToolbar ? ' has-hb-toolbar' : '');
  drawer.setAttribute('aria-label', '划词批注清单');
  drawer.innerHTML =
    '<div class="drawer-head">' +
      '<span>划词批注（<span data-dr-total>0</span>）</span>' +
      '<button type="button" class="drawer-btn" data-dr-close>收起</button>' +
    '</div>' +
    '<div class="drawer-filters" data-dr-filters>' +
      '<button type="button" class="flt-chip active" data-flt="all">全部</button>' +
      '<button type="button" class="flt-chip" data-flt="yellow">黄</button>' +
      '<button type="button" class="flt-chip" data-flt="blue">蓝</button>' +
      '<button type="button" class="flt-chip" data-flt="rose">粉</button>' +
      '<button type="button" class="flt-chip" data-flt="green">绿</button>' +
      '<button type="button" class="flt-chip" data-flt="purple">紫</button>' +
      '<button type="button" class="flt-chip" data-flt="has-note">含眉批</button>' +
    '</div>' +
    '<div class="drawer-sec-chips" data-dr-sec-chips></div>' +
    '<div class="drawer-list" data-dr-list></div>' +
    '<div class="drawer-foot">' +
      '<button type="button" class="drawer-btn" data-dr-export>复制 MD</button>' +
      '<button type="button" class="drawer-btn" data-dr-clear>清空</button>' +
    '</div>';
  document.body.appendChild(drawer);

  var drawerTotal = drawer.querySelector('[data-dr-total]');
  var drawerSecChips = drawer.querySelector('[data-dr-sec-chips]');
  var drawerList = drawer.querySelector('[data-dr-list]');

  var toastEl = document.createElement('div');
  toastEl.className = 'hb-anno-toast';
  document.body.appendChild(toastEl);

  var fabCountEl = null;
  if (window.self === window.top) {
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'hb-anno-fab';
    fab.setAttribute('aria-label', '打开划词批注清单');
    fab.innerHTML = ICONS.list + '<span>划词</span><span class="hb-anno-fab-count" data-fab-cnt>0</span>';
    fabCountEl = fab.querySelector('[data-fab-cnt]');
    fab.addEventListener('click', function() { toggleDrawer(); });
    document.body.appendChild(fab);
  }

  var annotations = [];
  var undoStack = [];
  var activeFilter = 'all';
  var activeSection = 'all';
  var pendingSelection = null;
  var editingAnnoId = null;
  var editingNoteOpen = false;
  var popOpenScrollY = 0;
  var lastColor = 'yellow';
  var toastTimer = null;
  var selRafId = 0;
  var railRaf = 0;

  function colorMeta(id) {
    for (var i = 0; i < COLORS.length; i++) if (COLORS[i].id === id) return COLORS[i];
    return COLORS[0];
  }
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('open');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function() { toastEl.classList.remove('open'); }, 1700);
  }
  function genId() {
    return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }
  function saveState() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(annotations)); } catch (_) {}
  }
  function pushUndo() {
    undoStack.push(JSON.stringify(annotations));
    if (undoStack.length > 30) undoStack.shift();
  }
  function notifyParentState() {
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({
          type: 'HANDBOOK_ANNO_STATE',
          count: annotations.length,
          drawerOpen: drawer.classList.contains('open')
        }, '*');
      } catch (_) {}
    }
  }
  function toggleDrawer(forceOpen) {
    var nextOpen = typeof forceOpen === 'boolean' ? forceOpen : !drawer.classList.contains('open');
    drawer.classList.toggle('open', nextOpen);
    notifyParentState();
  }
  function isStylusActive() {
    return !!document.querySelector('.hb-stylus-svg.active');
  }
  function isMarginLayoutActive() {
    return window.innerWidth >= 1020 && stageEl.classList.contains('has-margin-notes');
  }

  /* ==================== 通用章节标题解析 ==================== */
  function pageFallbackTitle() {
    var h1 = root.querySelector('h1.chapter-title') || document.querySelector('h1.chapter-title');
    var t = h1 ? h1.textContent.trim() : '';
    if (!t) t = (document.title || '').split('·')[0].trim();
    if (!t) t = COURSE_TITLE;
    return { key: 'page-intro', short: '导语', label: t.length > 22 ? (t.slice(0, 22) + '…') : t };
  }

  function formatHeadingEl(el) {
    if (!el) return pageFallbackTitle();
    if (el.classList && el.classList.contains('sec-head')) {
      var numEl = el.querySelector('.sec-num');
      var h2El = el.querySelector('h2, h3');
      var rawNum = numEl ? numEl.textContent.trim() : '';
      var prettyNum = '';
      if (rawNum) {
        if (/^§/.test(rawNum)) prettyNum = rawNum;
        else if (/^\d/.test(rawNum)) prettyNum = '§' + rawNum.replace(/^0+(?=\d)/, '');
        else prettyNum = rawNum;
      }
      var title = h2El ? h2El.textContent.trim() : '';
      var shortTitle = title.split(/[：:（(]/)[0].trim() || title;
      if (shortTitle.length > 18) shortTitle = shortTitle.slice(0, 18) + '…';
      var label = (prettyNum ? (prettyNum + ' ') : '') + shortTitle;
      return {
        key: el.id || rawNum || shortTitle,
        short: prettyNum || shortTitle.slice(0, 8),
        label: label.trim() || pageFallbackTitle().label
      };
    }
    var rawText = (el.textContent || '').replace(/\s+/g, ' ').trim();
    var cutText = rawText.split(/[：:（(]/)[0].trim() || rawText;
    if (cutText.length > 22) cutText = cutText.slice(0, 22) + '…';
    return {
      key: el.id || cutText,
      short: cutText.length > 10 ? cutText.slice(0, 10) : cutText,
      label: cutText || pageFallbackTitle().label
    };
  }

  function getHeadingList() {
    var all = root.querySelectorAll('.sec-head, h2, h1.chapter-title');
    var list = [];
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.tagName === 'H2' && el.closest && el.closest('.sec-head')) continue;
      if (el.closest && el.closest('.anno-drawer, .anno-pop, .u-note-tip')) continue;
      list.push(el);
    }
    return list;
  }

  function getSectionInfoForNode(node) {
    if (!node) return pageFallbackTitle();
    var heads = getHeadingList();
    var matched = null;
    for (var i = 0; i < heads.length; i++) {
      var pos = heads[i].compareDocumentPosition(node);
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) matched = heads[i];
      else break;
    }
    return formatHeadingEl(matched);
  }

  function getSectionInfoForAnno(anno) {
    var mark = root.querySelector('mark.u-anno[data-anno-id="' + anno.id + '"]');
    return getSectionInfoForNode(mark);
  }

  /* ==================== 同行统一高度合并选区 ==================== */
  function clearGhostSelection() { ghostLayer.innerHTML = ''; }

  function mergeClientRectsByLine(clientRects) {
    var raw = [];
    for (var i = 0; i < clientRects.length; i++) {
      var r = clientRects[i];
      if (r.width < 1 || r.height < 1 || r.height > 44) continue;
      raw.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom, height: r.height, midY: (r.top + r.bottom) / 2 });
    }
    raw.sort(function(a, b) {
      if (Math.abs(a.midY - b.midY) > 10) return a.midY - b.midY;
      return a.left - b.left;
    });

    var lines = [];
    for (var j = 0; j < raw.length; j++) {
      var cur = raw[j];
      var target = null;
      for (var k = lines.length - 1; k >= 0; k--) {
        var ln = lines[k];
        var overlap = Math.min(cur.bottom, ln.refBottom) - Math.max(cur.top, ln.refTop);
        if (Math.abs(cur.midY - ln.midY) <= 12 || overlap >= 4) { target = ln; break; }
      }
      if (!target) {
        var isNormal = cur.height >= 14 && cur.height <= 32;
        lines.push({
          left: cur.left, right: cur.right, minTop: cur.top, maxBottom: cur.bottom,
          refTop: cur.top, refBottom: cur.bottom, midY: cur.midY,
          hasNormal: isNormal, normalTop: isNormal ? cur.top : 0, normalBottom: isNormal ? cur.bottom : 0, normalCount: isNormal ? 1 : 0
        });
      } else {
        target.left = Math.min(target.left, cur.left);
        target.right = Math.max(target.right, cur.right);
        target.minTop = Math.min(target.minTop, cur.top);
        target.maxBottom = Math.max(target.maxBottom, cur.bottom);
        target.refTop = Math.min(target.refTop, cur.top);
        target.refBottom = Math.max(target.refBottom, cur.bottom);
        if (cur.height >= 14 && cur.height <= 32) {
          target.normalTop += cur.top; target.normalBottom += cur.bottom; target.normalCount += 1; target.hasNormal = true;
          target.midY = ((target.normalTop / target.normalCount) + (target.normalBottom / target.normalCount)) / 2;
        } else if (!target.hasNormal) {
          target.midY = (target.minTop + target.maxBottom) / 2;
        }
      }
    }

    return lines.map(function(ln) {
      var top = ln.hasNormal ? (ln.normalTop / ln.normalCount) : ln.minTop;
      var bottom = ln.hasNormal ? (ln.normalBottom / ln.normalCount) : ln.maxBottom;
      top = Math.min(top, ln.minTop + 1);
      bottom = Math.max(bottom, ln.maxBottom - 1);
      var h = Math.max(18, Math.min(30, bottom - top));
      var mid = (top + bottom) / 2;
      return { left: ln.left, right: ln.right, top: mid - h / 2, height: h, width: ln.right - ln.left };
    });
  }

  function renderMergedSelectionRects(clientRects) {
    clearGhostSelection();
    var merged = mergeClientRectsByLine(clientRects);
    if (!merged.length) return [];
    var sr = shell.getBoundingClientRect();
    for (var i = 0; i < merged.length; i++) {
      var m = merged[i];
      var box = document.createElement('div');
      box.className = 'u-sel-ghost';
      box.style.left = Math.round(m.left - sr.left) + 'px';
      box.style.top = Math.round(m.top - sr.top) + 'px';
      box.style.width = Math.round(m.width) + 'px';
      box.style.height = Math.round(m.height) + 'px';
      ghostLayer.appendChild(box);
    }
    return merged;
  }

  function copyPlainText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function() { showToast(label || '已复制'); },
        function() { showToast(label || '已准备复制内容'); }
      );
    } else {
      showToast(label || '已准备复制内容');
    }
  }

  /* ==================== 线性化单元收集（严禁切入 .katex / SVG 批注层） ==================== */
  function isInsideKatex(node) {
    var cur = node.nodeType === 1 ? node : node.parentNode;
    while (cur && cur !== root) {
      if (cur.classList && cur.classList.contains('katex')) return cur;
      cur = cur.parentNode;
    }
    return null;
  }

  function shouldSkipElement(el) {
    if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'SVG') return true;
    var cl = el.classList;
    if (!cl) return false;
    return (
      cl.contains('u-anno-badge-anchor') ||
      cl.contains('u-anno-badge') ||
      cl.contains('katex-mathml') ||
      cl.contains('hb-stylus-svg') ||
      cl.contains('hb-stylus-bar') ||
      cl.contains('hb-stylus-fab') ||
      cl.contains('u-sel-ghost-layer') ||
      cl.contains('sec-nav') ||
      cl.contains('sec-eyebrow') ||
      cl.contains('hb-theme-fab') ||
      cl.contains('hb-theme-menu')
    );
  }

  function collectSegments() {
    var segments = [];
    var cursor = 0;
    function walk(node) {
      if (node.nodeType === 3) {
        var txt = node.nodeValue || '';
        if (txt.length > 0) {
          segments.push({ type: 'text', node: node, start: cursor, end: cursor + txt.length });
          cursor += txt.length;
        }
        return;
      }
      if (node.nodeType !== 1) return;
      if (shouldSkipElement(node)) return;
      if (node.classList && node.classList.contains('katex')) {
        segments.push({ type: 'math', node: node, start: cursor, end: cursor + 1 });
        cursor += 1;
        return;
      }
      var kids = node.childNodes;
      for (var i = 0; i < kids.length; i++) walk(kids[i]);
    }
    walk(root);
    return { segments: segments, total: cursor };
  }

  function getLinearText() {
    var info = collectSegments();
    var out = '';
    for (var i = 0; i < info.segments.length; i++) {
      var seg = info.segments[i];
      out += seg.type === 'math' ? MATH_CHAR : (seg.node.nodeValue || '');
    }
    return out;
  }

  function domPointToLinear(node, offset) {
    var info = collectSegments();
    var kEl = isInsideKatex(node);
    if (kEl) {
      for (var m = 0; m < info.segments.length; m++) {
        if (info.segments[m].type === 'math' && info.segments[m].node === kEl) {
          return offset === 0 ? info.segments[m].start : info.segments[m].end;
        }
      }
    }
    if (node.nodeType === 3) {
      for (var i = 0; i < info.segments.length; i++) {
        var seg = info.segments[i];
        if (seg.type === 'text' && seg.node === node) return seg.start + Math.min(offset, seg.end - seg.start);
      }
    }
    var probe = document.createRange();
    try { probe.setStart(node, offset); probe.collapse(true); } catch (_) { return null; }
    for (var j = 0; j < info.segments.length; j++) {
      var s = info.segments[j];
      var cmp = document.createRange();
      cmp.selectNode(s.node);
      if (probe.compareBoundaryPoints(Range.START_TO_START, cmp) <= 0) return s.start;
    }
    return info.total;
  }

  function buildRangeOffsets(range) {
    if (!root.contains(range.startContainer) || !root.contains(range.endContainer)) return null;
    var s = domPointToLinear(range.startContainer, range.startOffset);
    var e = domPointToLinear(range.endContainer, range.endOffset);
    if (s === null || e === null) return null;
    if (e < s) { var tmp = s; s = e; e = tmp; }
    if (e <= s) return null;
    var linear = getLinearText();
    var quote = linear.slice(s, e);
    if (!quote.replace(/[\s\uFFFC]/g, '').length && quote.indexOf(MATH_CHAR) === -1) return null;
    var cleanQuote = quote.replace(/\uFFFC/g, '[公式]').replace(/\s+/g, ' ').trim();
    if (!cleanQuote) return null;
    var sec = getSectionInfoForNode(range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentNode);
    return { start: s, end: e, quote: cleanQuote, secLabel: sec.label, secShort: sec.short };
  }

  /* ==================== DOM 包裹与渲染 ==================== */
  function unwrapAllMarks() {
    var anchors = root.querySelectorAll('.u-anno-badge-anchor');
    for (var a = 0; a < anchors.length; a++) anchors[a].remove();
    var badges = root.querySelectorAll('.u-anno-badge');
    for (var b = 0; b < badges.length; b++) badges[b].remove();
    var marks = root.querySelectorAll('mark.u-anno');
    for (var i = marks.length - 1; i >= 0; i--) {
      var m = marks[i];
      var parent = m.parentNode;
      if (!parent) continue;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
    }
    root.normalize();
  }

  function applySingleAnnoToDom(anno, seqNum) {
    var info = collectSegments();
    var start = anno.start, end = anno.end;
    var touched = [], slices = [];
    for (var i = 0; i < info.segments.length; i++) {
      var seg = info.segments[i];
      if (seg.end <= start || seg.start >= end) continue;
      if (seg.type === 'math') {
        slices.push({ type: 'math', node: seg.node });
      } else {
        var ls = Math.max(0, start - seg.start);
        var le = Math.min(seg.end - seg.start, end - seg.start);
        if (le > ls) {
          var sub = seg.node.nodeValue.slice(ls, le);
          if (sub.trim().length > 0 || seg.end < end) slices.push({ type: 'text', node: seg.node, ls: ls, le: le });
        }
      }
    }
    for (var k = slices.length - 1; k >= 0; k--) {
      var sl = slices[k];
      if (sl.type === 'math') {
        var parent = sl.node.parentNode;
        if (!parent || (parent.tagName === 'MARK' && parent.getAttribute('data-anno-id') === anno.id)) continue;
        var mWrap = document.createElement('mark');
        mWrap.className = 'u-anno u-anno-math';
        mWrap.setAttribute('data-anno-id', anno.id);
        mWrap.setAttribute('data-kind', anno.kind);
        mWrap.setAttribute('data-color', anno.color);
        parent.insertBefore(mWrap, sl.node);
        mWrap.appendChild(sl.node);
        touched.push(mWrap);
      } else {
        var target = sl.node;
        if (sl.le < target.nodeValue.length) target.splitText(sl.le);
        if (sl.ls > 0) target = target.splitText(sl.ls);
        var p = target.parentNode;
        if (!p) continue;
        var mk = document.createElement('mark');
        mk.className = 'u-anno';
        mk.setAttribute('data-anno-id', anno.id);
        mk.setAttribute('data-kind', anno.kind);
        mk.setAttribute('data-color', anno.color);
        p.insertBefore(mk, target);
        mk.appendChild(target);
        touched.push(mk);
      }
    }
    if (anno.note && touched.length > 0) {
      var lastMark = touched[0];
      var anchor = document.createElement('span');
      anchor.className = 'u-anno-badge-anchor';
      var badge = document.createElement('span');
      badge.className = 'u-anno-badge';
      badge.setAttribute('data-anno-id', anno.id);
      badge.style.setProperty('--uc-ln', 'var(' + colorMeta(anno.color).lineVar + ')');
      badge.textContent = String(seqNum);
      badge.title = '查看眉批';
      anchor.appendChild(badge);
      lastMark.parentNode.insertBefore(anchor, lastMark.nextSibling);
    }
  }

  function renderAll() {
    unwrapAllMarks();
    var sorted = annotations.slice().sort(function(a, b) {
      if (a.start !== b.start) return a.start - b.start;
      return b.end - a.end;
    });
    var noteSeq = 0;
    for (var i = 0; i < sorted.length; i++) {
      var a = sorted[i];
      applySingleAnnoToDom(a, a.note ? (++noteSeq) : 0);
    }
    var cnt = String(annotations.length);
    if (fabCountEl) fabCountEl.textContent = cnt;
    drawerTotal.textContent = cnt;
    renderMarginRail();
    renderDrawerList();
    notifyParentState();
  }

  /* ==================== 右侧眉批纸（无眉批时自动隐藏，保持原排版居中） ==================== */
  function renderMarginRail() {
    marginRail.innerHTML = '';
    var withNotes = annotations
      .filter(function(a) { return a.note && a.note.trim().length > 0; })
      .sort(function(a, b) { return a.start - b.start; });

    if (!withNotes.length) {
      marginRail.classList.remove('has-notes');
      stageEl.classList.remove('has-margin-notes');
      marginRail.style.minHeight = '';
      return;
    }

    marginRail.classList.add('has-notes');
    stageEl.classList.add('has-margin-notes');

    var railRect = marginRail.getBoundingClientRect();
    var placedBottom = 0;
    var cards = [];

    withNotes.forEach(function(a) {
      var sec = getSectionInfoForAnno(a);
      var mark = root.querySelector('mark.u-anno[data-anno-id="' + a.id + '"]');
      var idealTop = mark ? Math.max(0, mark.getBoundingClientRect().top - railRect.top - 4) : 0;

      var card = document.createElement('article');
      card.className = 'margin-card';
      card.setAttribute('data-anno-id', a.id);
      card.style.setProperty('--mc-accent', 'var(' + colorMeta(a.color).lineVar + ')');
      card.style.top = idealTop + 'px';

      var head = document.createElement('div');
      head.className = 'card-sec-row';
      var pill = document.createElement('span');
      pill.className = 'card-sec-pill';
      pill.title = sec.label;
      var dot = document.createElement('span');
      dot.className = 'card-sec-dot';
      var txt = document.createElement('span');
      txt.className = 'card-sec-text';
      txt.textContent = sec.label;
      pill.appendChild(dot);
      pill.appendChild(txt);
      head.appendChild(pill);

      var acts = document.createElement('div');
      acts.className = 'margin-card-actions';
      var editBtn = document.createElement('button');
      editBtn.type = 'button'; editBtn.className = 'card-icon-btn'; editBtn.title = '编辑'; editBtn.innerHTML = ICONS.edit;
      editBtn.addEventListener('click', function(ev) { ev.stopPropagation(); openEditorForExisting(a.id, true); });
      var delBtn = document.createElement('button');
      delBtn.type = 'button'; delBtn.className = 'card-icon-btn danger'; delBtn.title = '删除'; delBtn.innerHTML = ICONS.trash;
      delBtn.addEventListener('click', function(ev) { ev.stopPropagation(); deleteAnno(a.id); });
      acts.appendChild(editBtn);
      acts.appendChild(delBtn);
      head.appendChild(acts);

      var quoteEl = document.createElement('div');
      quoteEl.className = 'card-quote';
      quoteEl.textContent = a.quote;

      var noteEl = document.createElement('div');
      noteEl.className = 'card-note';
      noteEl.textContent = a.note;

      card.appendChild(head);
      card.appendChild(quoteEl);
      card.appendChild(noteEl);

      card.addEventListener('mouseenter', function() { toggleLinkHighlight(a.id, true); });
      card.addEventListener('mouseleave', function() { toggleLinkHighlight(a.id, false); });
      card.addEventListener('click', function() { jumpToAnno(a.id); });

      marginRail.appendChild(card);
      cards.push({ card: card, idealTop: idealTop });
    });

    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var top = Math.max(c.idealTop, placedBottom);
      c.card.style.top = top + 'px';
      placedBottom = top + c.card.offsetHeight + 12;
    }
    marginRail.style.minHeight = Math.max(240, placedBottom + 20) + 'px';
  }

  function scheduleMarginSync() {
    if (!marginRail.classList.contains('has-notes') || railRaf) return;
    railRaf = window.requestAnimationFrame(function() {
      railRaf = 0;
      renderMarginRail();
    });
  }

  function toggleLinkHighlight(id, on) {
    var els = document.querySelectorAll('[data-anno-id="' + id + '"]');
    for (var i = 0; i < els.length; i++) els[i].classList.toggle('is-linked', on);
  }

  /* ==================== 按章节分组的批注清单抽屉 ==================== */
  function renderDrawerList() {
    drawerList.innerHTML = '';
    var allSorted = annotations.slice().sort(function(a, b) { return a.start - b.start; });

    var secOrder = [], secMap = {};
    allSorted.forEach(function(a) {
      var sec = getSectionInfoForAnno(a);
      a._secKey = sec.key; a._secShort = sec.short; a._secLabel = sec.label;
      if (!secMap[sec.key]) { secMap[sec.key] = { key: sec.key, short: sec.short, label: sec.label, count: 0 }; secOrder.push(sec.key); }
      secMap[sec.key].count += 1;
    });

    if (activeSection !== 'all' && !secMap[activeSection]) activeSection = 'all';

    drawerSecChips.innerHTML = '';
    if (secOrder.length > 0) {
      var allChip = document.createElement('button');
      allChip.type = 'button';
      allChip.className = 'flt-chip' + (activeSection === 'all' ? ' active' : '');
      allChip.textContent = '全部章节';
      allChip.addEventListener('click', function() { activeSection = 'all'; renderDrawerList(); });
      drawerSecChips.appendChild(allChip);

      secOrder.forEach(function(k) {
        var meta = secMap[k];
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'flt-chip' + (activeSection === k ? ' active' : '');
        chip.setAttribute('data-sec-flt', k);
        chip.title = meta.label;
        chip.textContent = meta.short + ' (' + meta.count + ')';
        chip.addEventListener('click', function() { activeSection = k; renderDrawerList(); });
        drawerSecChips.appendChild(chip);
      });
    }

    var items = allSorted;
    if (activeFilter === 'has-note') items = items.filter(function(a) { return a.note && a.note.trim().length > 0; });
    else if (activeFilter !== 'all') items = items.filter(function(a) { return a.color === activeFilter; });
    if (activeSection !== 'all') items = items.filter(function(a) { return a._secKey === activeSection; });

    if (!items.length) {
      var empty = document.createElement('div');
      empty.style.cssText = 'padding:24px 10px;text-align:center;color:var(--an-ink-muted);font-size:12px;line-height:1.7;';
      empty.textContent = annotations.length ? '当前筛选下暂无批注。' : '拖选讲义任意文字即可柔彩高亮、下划线、圈词或写右侧眉批。';
      drawerList.appendChild(empty);
      return;
    }

    var gOrder = [], groups = {};
    items.forEach(function(a) {
      if (!groups[a._secKey]) { groups[a._secKey] = { label: a._secLabel, items: [] }; gOrder.push(a._secKey); }
      groups[a._secKey].items.push(a);
    });

    gOrder.forEach(function(gk) {
      var g = groups[gk];
      var grpEl = document.createElement('section');
      grpEl.className = 'drawer-sec-group';
      grpEl.setAttribute('data-sec-group', gk);

      var headEl = document.createElement('div');
      headEl.className = 'drawer-sec-head';
      var hTitle = document.createElement('span');
      hTitle.textContent = g.label;
      var hCount = document.createElement('span');
      hCount.textContent = String(g.items.length);
      headEl.appendChild(hTitle);
      headEl.appendChild(hCount);
      grpEl.appendChild(headEl);

      g.items.forEach(function(a) {
        var card = document.createElement('div');
        card.className = 'drawer-item';
        card.style.setProperty('--mc-accent', 'var(' + colorMeta(a.color).lineVar + ')');

        var top = document.createElement('div');
        top.className = 'drawer-item-top';
        var pill = document.createElement('span');
        pill.className = 'card-sec-pill';
        var dot = document.createElement('span');
        dot.className = 'card-sec-dot';
        var txt = document.createElement('span');
        txt.className = 'card-sec-text';
        txt.textContent = a._secLabel;
        pill.appendChild(dot);
        pill.appendChild(txt);
        var del = document.createElement('button');
        del.type = 'button'; del.className = 'card-icon-btn danger'; del.title = '删除'; del.innerHTML = ICONS.trash;
        del.addEventListener('click', function(ev) { ev.stopPropagation(); deleteAnno(a.id); });
        top.appendChild(pill);
        top.appendChild(del);

        var qt = document.createElement('div');
        qt.className = 'card-quote';
        qt.textContent = a.quote;

        card.appendChild(top);
        card.appendChild(qt);
        if (a.note) {
          var nt = document.createElement('div');
          nt.className = 'card-note';
          nt.style.fontSize = '12.5px';
          nt.textContent = a.note;
          card.appendChild(nt);
        }
        card.addEventListener('click', function() { jumpToAnno(a.id); });
        grpEl.appendChild(card);
      });
      drawerList.appendChild(grpEl);
    });
  }

  function jumpToAnno(id) {
    var marks = root.querySelectorAll('mark.u-anno[data-anno-id="' + id + '"]');
    if (!marks.length) return;
    marks[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      m.classList.add('is-flash');
      (function(el) { setTimeout(function() { el.classList.remove('is-flash'); }, 900); })(m);
    }
  }

  /* ==================== CRUD ==================== */
  function findAnno(id) {
    for (var i = 0; i < annotations.length; i++) if (annotations[i].id === id) return annotations[i];
    return null;
  }
  function addAnno(kind, color, note) {
    if (!pendingSelection) return;
    pushUndo();
    var item = {
      id: genId(),
      start: pendingSelection.start,
      end: pendingSelection.end,
      quote: pendingSelection.quote,
      kind: kind,
      color: color || lastColor,
      note: note || '',
      createdAt: Date.now()
    };
    lastColor = item.color;
    annotations.push(item);
    saveState(); pendingSelection = null; closePop(); renderAll();
    showToast(item.note ? '已保存眉批' : '已标记');
  }
  function updateAnno(id, patch) {
    var a = findAnno(id);
    if (!a) return;
    pushUndo();
    if (patch.kind) a.kind = patch.kind;
    if (patch.color) { a.color = patch.color; lastColor = patch.color; }
    if (typeof patch.note === 'string') a.note = patch.note;
    saveState(); renderAll();
  }
  function deleteAnno(id) {
    var idx = -1;
    for (var i = 0; i < annotations.length; i++) if (annotations[i].id === id) { idx = i; break; }
    if (idx === -1) return;
    pushUndo(); annotations.splice(idx, 1);
    saveState(); closePop(); renderAll(); showToast('已删除');
  }

  /* ==================== 悬浮工具条 & 单一纸面书写卡 ==================== */
  function positionPop(rect) {
    pop.classList.toggle('is-editing', editingNoteOpen);
    pop.classList.remove('is-below');
    pop.style.left = '-9999px'; pop.style.top = '-9999px';
    var pw = pop.offsetWidth || 292;
    var ph = pop.offsetHeight || 40;
    var left = rect.left + rect.width / 2 - pw / 2;
    left = Math.max(8, Math.min(window.innerWidth - pw - 8, left));
    var top = rect.top - ph - 10;
    if (top < 12) {
      top = Math.min(window.innerHeight - ph - 10, rect.bottom + 10);
      pop.classList.add('is-below');
    }
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
    popOpenScrollY = window.scrollY || 0;
    pop.classList.add('open');
  }

  function closePop() {
    pop.classList.remove('open');
    pop.classList.remove('is-editing');
    editingAnnoId = null; editingNoteOpen = false; pendingSelection = null;
    clearGhostSelection();
  }

  function makeIconBtn(iconSvg, title, opts) {
    opts = opts || {};
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'anno-act' + (opts.active ? ' active' : '') + (opts.danger ? ' danger' : '');
    btn.title = title; btn.setAttribute('aria-label', title);
    if (opts.tool) btn.setAttribute('data-tool', opts.tool);
    btn.innerHTML = iconSvg;
    btn.addEventListener('mousedown', function(ev) { ev.preventDefault(); });
    return btn;
  }

  function autoGrowTextarea(ta) {
    ta.style.height = 'auto';
    ta.style.height = Math.max(64, Math.min(168, ta.scrollHeight)) + 'px';
  }

  function renderPopContent(targetRect) {
    var existing = editingAnnoId ? findAnno(editingAnnoId) : null;
    var selColor = existing ? existing.color : lastColor;
    var selKind = existing ? existing.kind : 'highlight';
    var ctxSec = existing ? getSectionInfoForAnno(existing).label : (pendingSelection ? pendingSelection.secLabel : '');
    var ctxQuote = existing ? existing.quote : (pendingSelection ? pendingSelection.quote : '');

    popInner.innerHTML = '';
    var bar = document.createElement('div');
    bar.className = 'anno-pop-bar';

    var colorRow = document.createElement('div');
    colorRow.className = 'anno-row';
    COLORS.forEach(function(c) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'anno-dot' + (c.id === selColor ? ' active' : '');
      dot.setAttribute('data-c', c.id);
      dot.title = c.name; dot.setAttribute('aria-label', c.name);
      dot.addEventListener('mousedown', function(ev) { ev.preventDefault(); });
      dot.addEventListener('click', function() {
        if (existing) { updateAnno(existing.id, { color: c.id }); renderPopContent(targetRect); }
        else { lastColor = c.id; addAnno('highlight', c.id, ''); }
      });
      colorRow.appendChild(dot);
    });
    bar.appendChild(colorRow);

    var div1 = document.createElement('span');
    div1.className = 'anno-div';
    bar.appendChild(div1);

    TOOLS.forEach(function(t) {
      var btn = makeIconBtn(ICONS[t.kind], t.title, { active: existing && existing.kind === t.kind, tool: t.kind });
      btn.addEventListener('click', function() {
        if (existing) { updateAnno(existing.id, { kind: t.kind }); renderPopContent(targetRect); }
        else { addAnno(t.kind, lastColor, ''); }
      });
      bar.appendChild(btn);
    });

    var noteBtn = makeIconBtn(ICONS.note, '写眉批', { active: editingNoteOpen, tool: 'note' });
    noteBtn.addEventListener('click', function() {
      editingNoteOpen = !editingNoteOpen;
      renderPopContent(targetRect);
      if (editingNoteOpen) {
        var ta = popInner.querySelector('textarea');
        if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
      }
    });
    bar.appendChild(noteBtn);

    var copyBtn = makeIconBtn(ICONS.copy, '复制选中文本', { tool: 'copy' });
    copyBtn.addEventListener('click', function() {
      if (ctxQuote) copyPlainText(ctxQuote, '已复制选中文本');
      closePop();
    });
    bar.appendChild(copyBtn);

    if (existing) {
      var delBtn = makeIconBtn(ICONS.trash, '删除批注', { danger: true, tool: 'delete' });
      delBtn.addEventListener('click', function() { deleteAnno(existing.id); });
      bar.appendChild(delBtn);
    }
    popInner.appendChild(bar);

    var editor = document.createElement('div');
    editor.className = 'anno-editor' + (editingNoteOpen ? ' open' : '');

    var ctx = document.createElement('div');
    ctx.className = 'anno-editor-ctx';
    var cDot = document.createElement('span');
    cDot.className = 'card-sec-dot';
    cDot.style.background = 'var(' + colorMeta(selColor).lineVar + ')';
    var cSec = document.createElement('span');
    cSec.className = 'anno-editor-ctx-sec';
    cSec.textContent = ctxSec;
    var cQ = document.createElement('span');
    cQ.className = 'anno-editor-ctx-q';
    cQ.textContent = '· “' + ctxQuote + '”';
    ctx.appendChild(cDot); ctx.appendChild(cSec); ctx.appendChild(cQ);

    var ta = document.createElement('textarea');
    ta.placeholder = '写下这一节的眉批…';
    ta.value = existing ? (existing.note || '') : '';
    ta.addEventListener('input', function() { autoGrowTextarea(ta); });
    ta.addEventListener('keydown', function(ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); commitNote(); }
      else if (ev.key === 'Escape') { ev.preventDefault(); closePop(); }
    });

    function commitNote() {
      var val = ta.value.trim();
      if (existing) { updateAnno(existing.id, { note: val }); closePop(); showToast('已保存眉批'); }
      else { addAnno(selKind, lastColor, val); }
    }

    var foot = document.createElement('div');
    foot.className = 'anno-editor-foot';
    var kbd = document.createElement('span');
    kbd.className = 'anno-kbd';
    kbd.textContent = 'Ctrl+↵ 保存';
    var btns = document.createElement('div');
    btns.className = 'anno-editor-btns';
    var cancelBtn = document.createElement('button');
    cancelBtn.type = 'button'; cancelBtn.className = 'anno-ed-btn'; cancelBtn.title = '取消'; cancelBtn.setAttribute('aria-label', '取消'); cancelBtn.innerHTML = ICONS.close;
    cancelBtn.addEventListener('click', closePop);
    var saveBtn = document.createElement('button');
    saveBtn.type = 'button'; saveBtn.className = 'anno-ed-btn primary'; saveBtn.title = '保存'; saveBtn.setAttribute('aria-label', '保存'); saveBtn.innerHTML = ICONS.check;
    saveBtn.addEventListener('click', commitNote);
    btns.appendChild(cancelBtn); btns.appendChild(saveBtn);
    foot.appendChild(kbd); foot.appendChild(btns);

    editor.appendChild(ctx); editor.appendChild(ta); editor.appendChild(foot);
    popInner.appendChild(editor);

    if (editingNoteOpen) autoGrowTextarea(ta);
    positionPop(targetRect);
  }

  function openEditorForExisting(id, openNote) {
    var mark = root.querySelector('mark.u-anno[data-anno-id="' + id + '"]');
    if (!mark) return;
    clearGhostSelection(); pendingSelection = null;
    editingAnnoId = id; editingNoteOpen = !!openNote;
    renderPopContent(mark.getBoundingClientRect());
    if (editingNoteOpen) {
      var ta = popInner.querySelector('textarea');
      if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    }
  }

  /* ==================== 屏蔽右键菜单 & 拦截 Edge 划词迷你菜单 ==================== */
  root.addEventListener('contextmenu', function(ev) {
    if (isStylusActive()) return;
    ev.preventDefault();
  });

  document.addEventListener('selectionchange', function() {
    if (selRafId) return;
    selRafId = window.requestAnimationFrame(function() {
      selRafId = 0;
      if (isStylusActive() || pop.classList.contains('open')) return;
      var sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) { clearGhostSelection(); return; }
      var r = sel.getRangeAt(0);
      if (!root.contains(r.startContainer) || !root.contains(r.endContainer)) { clearGhostSelection(); return; }
      renderMergedSelectionRects(r.getClientRects());
    });
  });

  function handleSelectionEnd() {
    if (isStylusActive()) return;
    var sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
    var range = sel.getRangeAt(0);
    var info = buildRangeOffsets(range);
    if (!info) return;
    var rect = range.getBoundingClientRect();
    var clientRects = range.getClientRects();
    if (rect.width === 0 && rect.height === 0) return;

    var merged = renderMergedSelectionRects(clientRects);
    var anchorRect = merged.length ? {
      left: merged[0].left,
      top: merged[0].top,
      right: merged[0].right,
      bottom: merged[merged.length - 1].top + merged[merged.length - 1].height,
      width: merged[0].width,
      height: merged[0].height
    } : rect;

    sel.removeAllRanges();
    editingAnnoId = null; editingNoteOpen = false; pendingSelection = info;
    renderPopContent(anchorRect);
  }

  root.addEventListener('mouseup', function() { setTimeout(handleSelectionEnd, 0); });
  root.addEventListener('touchend', function() { setTimeout(handleSelectionEnd, 60); });

  root.addEventListener('click', function(ev) {
    if (isStylusActive()) return;
    var sel = window.getSelection();
    if (sel && !sel.isCollapsed) return;
    var badge = ev.target.closest ? ev.target.closest('.u-anno-badge') : null;
    if (badge) { ev.stopPropagation(); openEditorForExisting(badge.getAttribute('data-anno-id'), true); return; }
    var mk = ev.target.closest ? ev.target.closest('mark.u-anno') : null;
    if (mk) { ev.stopPropagation(); openEditorForExisting(mk.getAttribute('data-anno-id'), false); }
  });

  root.addEventListener('mouseover', function(ev) {
    var el = ev.target.closest ? ev.target.closest('[data-anno-id]') : null;
    if (!el) return;
    var id = el.getAttribute('data-anno-id');
    toggleLinkHighlight(id, true);
    if (!isMarginLayoutActive() && el.classList.contains('u-anno-badge')) {
      var a = findAnno(id);
      if (a && a.note) {
        var sec = getSectionInfoForAnno(a);
        tipDot.style.background = 'var(' + colorMeta(a.color).lineVar + ')';
        tipSec.textContent = sec.label;
        tipBody.textContent = a.note;
        var r = el.getBoundingClientRect();
        noteTip.style.left = Math.max(8, Math.min(window.innerWidth - 260, r.left - 110)) + 'px';
        noteTip.style.top = Math.max(12, r.top - noteTip.offsetHeight - 10) + 'px';
        noteTip.classList.add('open');
      }
    }
  });
  root.addEventListener('mouseout', function(ev) {
    var el = ev.target.closest ? ev.target.closest('[data-anno-id]') : null;
    if (!el) return;
    toggleLinkHighlight(el.getAttribute('data-anno-id'), false);
    noteTip.classList.remove('open');
  });

  document.addEventListener('mousedown', function(ev) {
    if (!pop.contains(ev.target) && !(ev.target.closest && ev.target.closest('mark.u-anno, .u-anno-badge'))) closePop();
  });

  /* ==================== 抽屉事件与导出 Markdown ==================== */
  function exportMarkdown() {
    var title = pageFallbackTitle().label;
    var lines = ['# ' + COURSE_TITLE + ' · ' + title + ' 划词批注', ''];
    var sorted = annotations.slice().sort(function(a, b) { return a.start - b.start; });
    if (!sorted.length) {
      lines.push('> 暂无批注。');
    } else {
      var gOrder = [], gMap = {};
      sorted.forEach(function(a) {
        var sec = getSectionInfoForAnno(a);
        if (!gMap[sec.key]) { gMap[sec.key] = { label: sec.label, items: [] }; gOrder.push(sec.key); }
        gMap[sec.key].items.push(a);
      });
      gOrder.forEach(function(k) {
        var g = gMap[k];
        lines.push('## ' + g.label, '');
        g.items.forEach(function(a, idx) {
          lines.push((idx + 1) + '. ' + a.quote);
          if (a.note) lines.push('   - ' + a.note);
        });
        lines.push('');
      });
    }
    var md = lines.join('\n').trim();
    copyPlainText(md, '已按章节复制 ' + sorted.length + ' 条批注（MD）');
    return md;
  }

  drawer.querySelector('[data-dr-close]').addEventListener('click', function() { toggleDrawer(false); });
  drawer.querySelector('[data-dr-export]').addEventListener('click', exportMarkdown);
  drawer.querySelector('[data-dr-clear]').addEventListener('click', function() {
    if (!annotations.length) return;
    if (!window.confirm('确定清空本页所有划词批注与眉批吗？')) return;
    pushUndo(); annotations = [];
    saveState(); closePop(); renderAll(); showToast('已清空本页批注');
  });

  var fltChips = drawer.querySelectorAll('[data-dr-filters] .flt-chip');
  for (var f = 0; f < fltChips.length; f++) {
    fltChips[f].addEventListener('click', function() {
      activeFilter = this.getAttribute('data-flt');
      for (var k = 0; k < fltChips.length; k++) fltChips[k].classList.remove('active');
      this.classList.add('active');
      renderDrawerList();
    });
  }

  document.addEventListener('keydown', function(ev) {
    var tag = ev.target && ev.target.tagName;
    if (tag === 'TEXTAREA' || tag === 'INPUT') return;
    if (ev.key === 'Escape') {
      if (pop.classList.contains('open')) closePop();
      else if (drawer.classList.contains('open')) toggleDrawer(false);
    } else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z' && undoStack.length > 0) {
      if (isStylusActive()) return;
      ev.preventDefault();
      annotations = JSON.parse(undoStack.pop());
      saveState(); closePop(); renderAll(); showToast('已撤销');
    }
  });

  window.addEventListener('resize', function() {
    scheduleMarginSync();
    if (pop.classList.contains('open')) closePop();
  });
  window.addEventListener('scroll', function() {
    if (pop.classList.contains('open') && !editingNoteOpen && Math.abs((window.scrollY || 0) - popOpenScrollY) > 28) closePop();
  }, { passive: true });

  /* ==================== 与控制台父窗口及多标签页通信 ==================== */
  window.addEventListener('message', function(e) {
    var d = e && e.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'HANDBOOK_ANNO_DRAWER_TOGGLE') {
      toggleDrawer(typeof d.open === 'boolean' ? d.open : undefined);
    } else if (d.type === 'HANDBOOK_STYLUS_TOGGLE' && d.active === true) {
      closePop();
    } else if (
      d.type === 'HANDBOOK_THEME_SYNC' ||
      d.type === 'ECON_THEME_SYNC' ||
      d.type === 'ACTUARIAL_THEME_SYNC' ||
      d.type === 'MACRO_THEME_SYNC'
    ) {
      scheduleMarginSync();
      setTimeout(scheduleMarginSync, 60);
    }
  });

  window.addEventListener('storage', function(e) {
    if (e.key === STORAGE_KEY) {
      annotations = loadState();
      closePop();
      renderAll();
    }
  });

  /* ==================== 初始化与防偏移重排 ==================== */
  annotations = loadState();
  renderAll();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleMarginSync);
  }
  window.addEventListener('load', scheduleMarginSync);
  if (typeof ResizeObserver === 'function') {
    var ro = new ResizeObserver(scheduleMarginSync);
    ro.observe(root);
  }
  root.addEventListener('toggle', scheduleMarginSync, true);
})();
