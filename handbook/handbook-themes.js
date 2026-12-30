(function() {
  var STORAGE_KEY = 'study_handbook_theme_v1';
  var FONT_SIZE_KEY = 'study_handbook_fontsize_v1';
  var DEFAULT_THEME = 'hobonichi';
  var THEMES = [
    {
      id: 'hobonichi',
      name: 'ほぼ日手账',
      tag: '默认',
      desc: '砖红点缀 + 暖粉左线胶囊边注 + 温柔彩笔底涂（自由搭配 9 种纸张与 7 种字体）',
      swatches: ['#c05a46', '#f9db6d', '#98cad8', '#eb988a'],
      legend: [
        ['hl-bg-yellow', '鹅黄彩笔', '必背结论 / 得分词'],
        ['hl-bg-blue', '雾蓝彩笔', '核心概念 / 模型名'],
        ['hl-bg-red', '浅红彩笔', '否定词 / 易错红线'],
        ['hl-bg-purple', '淡紫彩笔', '答案与最终数值'],
        ['hl-fg-blue', '蓝笔字', '估计与检验方法'],
        ['hl-fg-teal', '青笔字', '核心变量 / 统计量'],
        ['hl-fg-green', '绿笔字', '成立条件 / 阈值'],
        ['hl-fg-orange', '橙笔字', '传导与边际效应'],
        ['hl-eq-box-chip', '细框公式', '核心必背公式（其余素颜居中）']
      ]
    },
    {
      id: 'washi',
      name: '和纸胶带',
      tag: '手账',
      desc: '顶部斜条纹和纸胶带 + 贴胶淡黄便利贴 + 温柔彩笔底涂（自由搭配 9 种纸张与 7 种字体）',
      swatches: ['#d97a66', '#fef6d8', '#a8d4ee', '#f7b2a2'],
      legend: [
        ['hl-bg-yellow', '鹅黄彩笔', '必背结论 / 得分词'],
        ['hl-bg-blue', '雾蓝彩笔', '核心概念 / 模型名'],
        ['hl-bg-red', '浅红彩笔', '否定词 / 易错红线'],
        ['hl-bg-purple', '淡紫彩笔', '答案与最终数值'],
        ['hl-fg-blue', '蓝笔字', '估计与检验方法'],
        ['hl-fg-teal', '青笔字', '核心变量 / 统计量'],
        ['hl-fg-green', '绿笔字', '成立条件 / 阈值'],
        ['hl-fg-orange', '橙笔字', '传导与边际效应'],
        ['hl-eq-box-chip', '细框公式', '核心必背公式（其余素颜居中）']
      ]
    },
    {
      id: 'minimal',
      name: '学术极简',
      tag: '红绿蓝3色',
      desc: '零荧光底块，严格红 / 绿 / 蓝三色墨水划重点（自由搭配 9 种纸张与 7 种字体）',
      swatches: ['#1d4ed8', '#047857', '#b91c1c'],
      legend: [
        ['hl-bg-blue', '学术蓝', '核心概念 / 模型名 / 核心变量 / 答案强调'],
        ['hl-bg-yellow', '深森绿', '必背结论 / 成立条件 / 性质结论（加粗 + 细底线）'],
        ['hl-bg-red', '朱砂红', '否定词 / 易错红线 / 易混对比 / 勘误提示'],
        ['hl-eq-box-chip', '细框公式', '教材风细框（其余公式素颜居中）']
      ]
    },
    {
      id: 'mildliner',
      name: '斑马划线',
      tag: '5色',
      desc: 'Zebra Mildliner 柔色半高荧光底涂（自由搭配 9 种纸张与 7 种字体）',
      swatches: ['#f6df74', '#a9c8e8', '#f2aeae', '#a8d8b9', '#d2bce8'],
      legend: [
        ['hl-bg-yellow', '柔柠黄', '必背结论 / 推导方向'],
        ['hl-bg-blue', '烟灰蓝', '核心概念 / 理论模型名'],
        ['hl-bg-red', '蜜桃粉', '否定词 / 易错红线 / 对比辨析'],
        ['hl-bg-green', '薄荷绿', '变量要素 / 成立条件'],
        ['hl-bg-purple', '薰衣草', '最终数值 / 参考答案块'],
        ['hl-eq-box-chip', '细框公式', '核心必背公式（其余素颜居中）']
      ]
    },
    {
      id: 'classic10',
      name: '经典十色',
      tag: '10色',
      desc: '保留原版 5 底色 + 5 字色语义高亮（自由搭配 9 种纸张与 7 种字体）',
      swatches: ['#fef08a', '#dbeafe', '#fee2e2', '#dcfce7', '#f3e8ff'],
      legend: null
    }
  ];

  function findTheme(id) {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === id) return THEMES[i];
    }
    return null;
  }

  function loadTheme() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && findTheme(saved)) return saved;
    } catch (_) {}
    return DEFAULT_THEME;
  }

  function saveTheme(id) {
    try { window.localStorage.setItem(STORAGE_KEY, id); } catch (_) {}
  }

  function applyFontSize(rawSize, persist) {
    var n = Number(rawSize);
    if (!Number.isFinite(n)) return;
    var clamped = Math.max(14, Math.min(24, Math.round(n)));
    var px = Math.round((clamped - 1.8) * 10) / 10;
    document.documentElement.style.setProperty('--hb-user-font-size', px + 'px');
    document.documentElement.setAttribute('data-hb-font-scaled', 'true');
    if (persist) {
      try { window.localStorage.setItem(FONT_SIZE_KEY, String(clamped)); } catch (_) {}
    }
  }

  function loadFontSize() {
    try {
      var raw = window.localStorage.getItem(FONT_SIZE_KEY);
      if (raw !== null && raw !== '') {
        var n = Number(raw);
        if (Number.isFinite(n) && n >= 14 && n <= 24) return n;
      }
    } catch (_) {}
    return null;
  }

  function syncLegends(meta) {
    var legends = document.querySelectorAll('details.hl-legend');
    for (var i = 0; i < legends.length; i++) {
      var leg = legends[i];
      var sum = leg.querySelector('summary');
      var grid = leg.querySelector('.hl-legend-grid');
      if (!sum || !grid) continue;
      if (!leg.dataset.origCached) {
        leg.dataset.origSummary = sum.textContent || '';
        leg.dataset.origGrid = grid.innerHTML || '';
        leg.dataset.origCached = '1';
      }
      if (!meta.legend) {
        sum.textContent = leg.dataset.origSummary;
        grid.innerHTML = leg.dataset.origGrid;
      } else {
        sum.textContent = meta.name + '（' + meta.tag + '）配色图例（点击展开）';
        var html = '';
        for (var j = 0; j < meta.legend.length; j++) {
          var it = meta.legend[j];
          html += '<div class="hl-legend-item"><span class="' + it[0] + '">' + it[1] + '</span> ' + it[2] + '</div>';
        }
        grid.innerHTML = html;
      }
    }
  }

  var fabDot = null;
  var fabLabel = null;
  var menuEl = null;

  function syncStandaloneUI(meta) {
    if (fabDot) fabDot.style.background = meta.swatches[0];
    if (fabLabel) fabLabel.textContent = '配色：' + meta.name;
    if (menuEl) {
      var opts = menuEl.querySelectorAll('[data-hb-opt]');
      for (var i = 0; i < opts.length; i++) {
        var isAct = opts[i].getAttribute('data-hb-opt') === meta.id;
        opts[i].classList.toggle('active', isAct);
        opts[i].setAttribute('aria-checked', isAct ? 'true' : 'false');
      }
    }
  }

  function applyTheme(rawId, persist, notifyParent) {
    var meta = findTheme(rawId) || findTheme(DEFAULT_THEME);
    document.documentElement.setAttribute('data-hb-theme', meta.id);
    if (persist) saveTheme(meta.id);
    syncLegends(meta);
    syncStandaloneUI(meta);
    if (notifyParent && window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: 'HANDBOOK_THEME_CHANGED', handbookTheme: meta.id }, '*');
      } catch (_) {}
    }
  }

  function mountStandaloneSwitcher() {
    if (window.self !== window.top) return;
    if (document.getElementById('hb-theme-fab')) return;

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'hb-theme-fab';
    fab.className = 'hb-theme-fab';
    fab.setAttribute('aria-haspopup', 'menu');
    fab.setAttribute('aria-expanded', 'false');
    fab.title = '切换讲义配色风格';

    fabDot = document.createElement('span');
    fabDot.className = 'hb-theme-dot';
    fabLabel = document.createElement('span');
    var caret = document.createElement('span');
    caret.textContent = '▾';
    caret.setAttribute('aria-hidden', 'true');
    fab.appendChild(fabDot);
    fab.appendChild(fabLabel);
    fab.appendChild(caret);

    menuEl = document.createElement('div');
    menuEl.className = 'hb-theme-menu';
    menuEl.setAttribute('role', 'menu');
    menuEl.setAttribute('aria-label', '选择讲义配色风格');
    var head = document.createElement('div');
    head.className = 'hb-theme-menu-head';
    head.textContent = '讲义配色风格（独立于纸张与字体）';
    menuEl.appendChild(head);

    THEMES.forEach(function(t) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hb-theme-opt';
      btn.setAttribute('role', 'menuitemradio');
      btn.setAttribute('data-hb-opt', t.id);
      var dots = t.swatches.map(function(c) { return '<span style="background:' + c + '"></span>'; }).join('');
      btn.innerHTML =
        '<span class="hb-theme-opt-row">' +
          '<span>' + t.name + '</span>' +
          '<span class="hb-theme-opt-tag">' + t.tag + '</span>' +
          '<span class="hb-theme-opt-dots">' + dots + '</span>' +
        '</span>' +
        '<span class="hb-theme-opt-desc">' + t.desc + '</span>';
      btn.addEventListener('click', function() {
        applyTheme(t.id, true, true);
        setOpen(false);
      });
      menuEl.appendChild(btn);
    });

    function setOpen(open) {
      menuEl.classList.toggle('open', open);
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    fab.addEventListener('click', function(e) {
      e.stopPropagation();
      setOpen(!menuEl.classList.contains('open'));
    });
    document.addEventListener('mousedown', function(e) {
      if (!menuEl.contains(e.target) && !fab.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') setOpen(false);
    });

    document.body.appendChild(menuEl);
    document.body.appendChild(fab);
    var cur = findTheme(document.documentElement.getAttribute('data-hb-theme')) || findTheme(DEFAULT_THEME);
    syncStandaloneUI(cur);
  }

  var initialId = loadTheme();
  document.documentElement.setAttribute('data-hb-theme', initialId);
  var initialFontSize = loadFontSize();
  if (initialFontSize !== null) applyFontSize(initialFontSize, false);

  function init() {
    applyTheme(loadTheme(), false, false);
    var savedFs = loadFontSize();
    if (savedFs !== null) applyFontSize(savedFs, false);
    mountStandaloneSwitcher();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.addEventListener('message', function(e) {
    var d = e && e.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'HANDBOOK_THEME_SYNC' || d.type === 'ECON_THEME_SYNC' || d.type === 'ACTUARIAL_THEME_SYNC' || d.type === 'MACRO_THEME_SYNC') {
      var next = d.handbookTheme || d.hbTheme;
      if (next && findTheme(next)) {
        applyTheme(next, true, false);
      }
      if (typeof d.fontSize === 'number' && Number.isFinite(d.fontSize)) {
        applyFontSize(d.fontSize, true);
      }
    }
  });

  window.addEventListener('storage', function(e) {
    if (e.key === STORAGE_KEY && e.newValue && findTheme(e.newValue)) {
      applyTheme(e.newValue, false, false);
    } else if (e.key === FONT_SIZE_KEY && e.newValue !== null && e.newValue !== '') {
      var n = Number(e.newValue);
      if (Number.isFinite(n) && n >= 14 && n <= 24) applyFontSize(n, false);
    }
  });
})();
