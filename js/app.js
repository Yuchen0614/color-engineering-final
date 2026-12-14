/* ==========================================================================
   app.js — 色彩工程學期末站：資料組裝、路由、導覽、搜尋、進度
   ========================================================================== */
window.CE = window.CE || {};

(function () {
  'use strict';

  var DATA = window.CE_DATA || { sections: [], quiz: [], cards: [], meta: {} };
  var SECTIONS = DATA.sections;
  var QUIZ = DATA.quiz;
  var CARDS = DATA.cards;

  var byId = {};
  SECTIONS.forEach(function (s) { byId[s.id] = s; });

  CE.data = {
    sections: SECTIONS,
    ordered: SECTIONS.map(function (s) { return s.id; }),
    byId: byId,
    quiz: QUIZ,
    cards: CARDS,
    meta: DATA.meta
  };

  /* 進度環只算這幾節（附錄不列入） */
  var MAIN = SECTIONS.filter(function (s) { return /^s\d+$/.test(s.id); }).map(function (s) { return s.id; });

  /* ------------------------------------------------------------------ *
   * 互動實驗室掛載表
   * ------------------------------------------------------------------ */
  CE.widgets.plan = {
    s1: [{ lab: 'photo' }, { lab: 'spectra' }],
    s3: [{ lab: 'mix' }],
    s5: [{ lab: 'chroma' }],
    s6: [{ lab: 'de' }],
    s7: [{ lab: 'srgb' }]
  };

  /* ------------------------------------------------------------------ *
   * 搜尋索引
   * ------------------------------------------------------------------ */
  function stripTags(h) {
    return String(h || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\\[()\[\]]/g, ' ')
      .replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var INDEX = (function () {
    var out = [];
    SECTIONS.forEach(function (sec) {
      var h = 0;
      sec.blocks.forEach(function (b) {
        var anchor = null, label = null;
        if (b.type === 'h3') {
          h++;
          anchor = 'h-' + sec.id + '-' + h;
          label = b.text;
        }
        var text = stripTags(b.title) + ' ' + stripTags(b.html || b.text || '');
        if (text.length < 2) return;
        out.push({ sec: sec.id, anchor: anchor, head: label, text: text });
      });
    });
    return out;
  })();

  /* ------------------------------------------------------------------ *
   * 導覽
   * ------------------------------------------------------------------ */
  var NAV_GROUPS = [
    { title: '先看這個', ids: ['intro'] },
    { title: 'CH1 · 光與色覺', ids: ['s1', 's2'] },
    { title: 'CH3 前半 · 理論與體系', ids: ['s3', 's4'] },
    { title: 'CH3 後半 · 度量與再現', ids: ['s5', 's6', 's7', 's8'] },
    { title: '延伸', ids: ['s9'] },
    { title: '附錄', ids: ['apA', 'apB', 'apC'] }
  ];

  function navHTML() {
    var html = '';
    NAV_GROUPS.forEach(function (g) {
      html += '<div class="navgrp">' + g.title + '</div>';
      g.ids.forEach(function (id) {
        var s = byId[id];
        if (!s) return;
        var lab = !!(CE.widgets.plan[id] && CE.widgets.plan[id].length);
        html += '<a class="navitem' + (CE.store.isRead(id) ? ' done' : '') + '" data-sec="' + id + '" href="#/s/' + id + '">' +
          '<span class="k">' + CE.esc(s.label || '·') + '</span>' +
          '<span class="t">' + CE.esc(s.title_zh || s.title_en) + (lab ? ' 🧪' : '') + '</span>' +
          '<span class="tick">✓</span></a>';
      });
    });
    html += '<div class="navgrp">重點整理</div>' +
      '<a class="navitem" href="#/concepts"><span class="k">◧</span><span class="t">觀念總覽（可列印）</span></a>' +
      '<a class="navitem" href="#/traps"><span class="k">⚠</span><span class="t">易錯陷阱 20 條</span></a>';
    html += '<div class="navgrp">練習與工具</div>' +
      '<a class="navitem" href="#/quiz"><span class="k">✎</span><span class="t">題庫測驗（' + QUIZ.length + ' 題）</span></a>' +
      '<a class="navitem" href="#/cards"><span class="k">▤</span><span class="t">記憶卡（' + CARDS.length + ' 張）</span></a>' +
      '<a class="navitem" href="#/progress"><span class="k">◲</span><span class="t">學習進度儀表板</span></a>';
    return html;
  }

  function refreshNav() {
    var nav = CE.$('#nav');
    if (nav) nav.innerHTML = navHTML();
    markActive();
  }

  function markActive() {
    var cur = (location.hash.match(/^#\/s\/([\w]+)/) || [])[1];
    CE.$$('.navitem').forEach(function (a) {
      var on = a.dataset.sec === cur || (a.getAttribute('href') || '') === location.hash.split('#')[1] && false;
      a.classList.toggle('active', !!on);
    });
  }

  function updateRing() {
    var total = MAIN.length || 1;
    var done = CE.store.readCount(MAIN);
    var pct = Math.round(100 * done / total);
    var c = 2 * Math.PI * 16;
    var el = CE.$('#ring .fg');
    if (el) {
      el.setAttribute('stroke-dasharray', c.toFixed(2));
      el.setAttribute('stroke-dashoffset', (c * (1 - pct / 100)).toFixed(2));
    }
    var t = CE.$('#ringtxt');
    if (t) t.textContent = pct + '%';
  }

  /* ------------------------------------------------------------------ *
   * 視圖
   * ------------------------------------------------------------------ */
  function sectionView(id) {
    var sec = byId[id];
    var view = CE.$('#view');
    var shell = CE.$('#shell');
    if (!sec) { location.hash = '#/'; return; }
    CE.redraws = [];
    var ctx = CE.render.renderSection(view, sec, (DATA.extras || {})[sec.id] || null);
    shell.classList.add('with-toc');
    buildTOC(ctx);
    markActive();
    document.title = (sec.label ? sec.label + ' ' : '') + (sec.title_zh || sec.title_en) + ' · 色彩工程學期末';
    window.scrollTo(0, 0);
  }

  function buildTOC(ctx) {
    var toc = CE.$('#toc');
    if (!toc) return;
    var heads = ctx && ctx.heads ? ctx.heads : [];
    toc.innerHTML = '<div class="tt">本頁目錄</div>' +
      (heads.length ? heads.map(function (h) {
        return '<a href="#' + h.id + '" data-h="' + h.id + '">' + CE.esc(h.text) + '</a>';
      }).join('') : '<div class="hint">（這一節沒有小標題）</div>');
    CE.render.typeset(toc);
  }

  function homeView() {
    var view = CE.$('#view');
    var shell = CE.$('#shell');
    shell.classList.add('with-toc');
    var toc = CE.$('#toc');
    if (toc) {
      toc.innerHTML = '<div class="tt">快速跳轉</div>' +
        SECTIONS.map(function (s) {
          return '<a href="#/s/' + s.id + '">' + CE.esc((s.label ? s.label + ' ' : '') + (s.title_zh || s.title_en)) + '</a>';
        }).join('');
    }
    var done = CE.store.readCount(MAIN);
    var st = CE.store.state.quiz;
    var acc = st.asked ? Math.round(100 * st.correct / st.asked) : 0;

    view.innerHTML =
      '<div class="wrap">' +
      '<div class="hero">' +
      '<div class="eyebrow">1151 · COLOR ENGINEERING · 光電二合</div>' +
      '<h1>色彩工程學 · 期末衝刺站</h1>' +
      '<div class="exambar">' +
      '<b>期末考 12/15（二）13:20</b><span>筆試</span><span>帶計算機</span>' +
      '<span>禁手機、禁講義</span><span>選擇題 ≥ 60%</span></div>' +
      '<p class="lede">把 CH1 光度學、CH2 色覺，到 CH3 的色彩體系、色度圖、Lab／ΔE、sRGB 全部整理成' +
      '<b>可以動手玩的形式</b>：xy 色度圖可點、ΔE 與 sRGB 可算、光度學可拖。<br>' +
      '目標很明確：<b>選擇題 60% 先拿穩，再把四種計算題吃下來。</b></p>' +
      '<div class="row" style="margin-top:18px">' +
      '<a class="btn primary" href="#/s/intro">先看考試資訊 ▸</a>' +
      '<a class="btn" href="#/quiz">直接測驗</a>' +
      '<a class="btn" href="#/s/apA">公式速查表</a>' +
      '<a class="btn" href="#/progress">我的進度 ' + done + '/' + MAIN.length + '</a>' +
      '</div></div>' +

      '<div class="statgrid">' +
      '<div class="stat"><div class="k">已讀章節</div><div class="v">' + done + '/' + MAIN.length + '</div></div>' +
      '<div class="stat"><div class="k">題庫總數</div><div class="v">' + QUIZ.length + '</div></div>' +
      '<div class="stat"><div class="k">作答過</div><div class="v">' + st.asked + '</div></div>' +
      '<div class="stat"><div class="k">正確率</div><div class="v">' + acc + '%</div></div>' +
      '<div class="stat"><div class="k">錯題本</div><div class="v">' + CE.store.wrongList().length + '</div></div>' +
      '</div>' +

      '<h3 class="sub" style="border:none;padding:0;margin-top:26px">九個單元</h3>' +
      '<div class="gridcards">' +
      SECTIONS.filter(function (s) { return /^s\d+$/.test(s.id); }).map(function (s) {
        var hasLab = !!(CE.widgets.plan[s.id]);
        return '<a class="gcard" href="#/s/' + s.id + '">' +
          '<div class="k">' + CE.esc(s.label) + (hasLab ? ' · 🧪 有實驗室' : '') + '</div>' +
          '<div class="t">' + CE.esc(s.title_zh) + '</div>' +
          '<div class="d">' + CE.esc(s.title_en) + '</div></a>';
      }).join('') +
      '</div>' +

      '<h3 class="sub" style="border:none;padding:0;margin-top:26px">考前衝刺用的三頁</h3>' +
      '<div class="gridcards">' +
      '<a class="gcard" href="#/s/apA"><div class="k">FORMULA</div><div class="t">公式速查表</div>' +
      '<div class="d">光度學 8 條、色彩度量 11 條、顯示器 5 條、體系標記 3 條</div></a>' +
      '<a class="gcard" href="#/traps"><div class="k">TRAPS</div><div class="t">易錯陷阱與比較表</div>' +
      '<div class="d">八組最容易被混淆的對子 + 十個一句話陷阱</div></a>' +
      '<a class="gcard" href="#/s/apC"><div class="k">LAST HOUR</div><div class="t">考前 60 分鐘清單</div>' +
      '<div class="d">進考場前要能默寫的 12 項</div></a>' +
      '</div>' +

      '<div class="box key" style="margin-top:26px"><div class="bt"><span>🔑</span><span>這個站的用法（照這樣做，兩天可以到 80）</span></div>' +
      '<ol>' +
      '<li><b>先花 10 分鐘看 §0 考試資訊</b>：12/15 13:20、帶計算機、禁手機與講義、選擇題 ≥60%。</li>' +
      '<li><b>§1 與 §5 一定要玩實驗室</b>：光度學的 4π、平方反比、xy 色度圖與黑體軌跡，' +
      '玩過一次比讀三遍有用。</li>' +
      '<li><b>§6 與 §7 每題都在紙上算一次</b>：ΔE 開根號、Lab 三段式、sRGB 三步驟。這幾題是 80 分的分水嶺。</li>' +
      '<li><b>做一次 30 題綜合測驗</b>，錯的自動進錯題本，隔天只練錯題。</li>' +
      '<li>考前 10 分鐘：翻 <a href="#/cards">記憶卡</a> + 掃 <a href="#/s/apA">公式表</a>。</li>' +
      '</ol></div>' +
      '</div>';
    document.title = '色彩工程學 · 期末衝刺站';
    window.scrollTo(0, 0);
  }

  function progressView() {
    var view = CE.$('#view');
    var shell = CE.$('#shell');
    shell.classList.add('with-toc');
    var toc = CE.$('#toc');
    if (toc) toc.innerHTML = '<div class="tt">本頁目錄</div><a href="#pg-sec">章節進度</a><a href="#pg-quiz">測驗統計</a>';

    var st = CE.store.state.quiz;
    var acc = st.asked ? Math.round(100 * st.correct / st.asked) : 0;
    var rows = MAIN.map(function (id) {
      var s = byId[id];
      var q = st.bySec[id];
      var cnt = QUIZ.filter(function (x) { return x.sec === id; }).length;
      return '<tr><td>' + CE.esc(s.label + ' ' + s.title_zh) + '</td>' +
        '<td class="c">' + (CE.store.isRead(id) ? '✅' : '—') + '</td>' +
        '<td class="c">' + (q ? q.c + ' / ' + q.a : '—') + '</td>' +
        '<td class="c">' + cnt + '</td>' +
        '<td class="c"><button class="btn ghost" data-goto="' + id + '">前往</button></td></tr>';
    }).join('');

    view.innerHTML =
      '<div class="wrap">' +
      '<div class="sechead"><div class="num">DASHBOARD</div><h1>學習進度儀表板</h1>' +
      '<div class="en">Where you stand</div></div>' +
      '<div class="statgrid">' +
      '<div class="stat"><div class="k">已讀章節</div><div class="v">' + CE.store.readCount(MAIN) + '/' + MAIN.length + '</div></div>' +
      '<div class="stat"><div class="k">累計作答</div><div class="v">' + st.asked + '</div></div>' +
      '<div class="stat"><div class="k">正確率</div><div class="v">' + acc + '%</div></div>' +
      '<div class="stat"><div class="k">錯題本</div><div class="v">' + CE.store.wrongList().length + '</div></div>' +
      '<div class="stat"><div class="k">記憶卡</div><div class="v">' + CE.store.state.cards.known.length + '/' + CARDS.length + '</div></div>' +
      '</div>' +
      '<h3 class="sub" id="pg-sec">章節進度</h3>' +
      '<div class="tblwrap"><table><thead><tr><th>章節</th><th class="c">已讀</th><th class="c">測驗成績</th><th class="c">題庫題數</th><th class="c"></th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>' +
      '<h3 class="sub" id="pg-quiz">測驗統計 · 分章</h3>' +
      perSecChart() +
      '<div class="row" style="margin-top:18px">' +
      '<button class="btn" id="pg-resetq">重設測驗紀錄</button>' +
      '<button class="btn" id="pg-resetc">重設記憶卡</button>' +
      '<button class="btn" id="pg-resetall">全部重設</button>' +
      '</div>' +
      '<p class="note" style="margin-top:12px">紀錄只存在你這台電腦的瀏覽器（localStorage），不會上傳。</p>' +
      '</div>';

    view.onclick = function (e) {
      var b = e.target.closest('[data-goto]');
      if (b) location.hash = '#/s/' + b.dataset.goto;
    };
    CE.$('#pg-resetq').onclick = function () {
      if (confirm('重設所有測驗紀錄與錯題本？')) { CE.store.resetQuiz(); progressView(); CE.toast('已重設測驗紀錄'); }
    };
    CE.$('#pg-resetc').onclick = function () {
      if (confirm('重設記憶卡進度？')) { CE.store.resetCards(); progressView(); CE.toast('已重設記憶卡'); }
    };
    CE.$('#pg-resetall').onclick = function () {
      if (confirm('全部重設（含已讀章節）？')) {
        try { localStorage.clear(); } catch (e) { }
        location.reload();
      }
    };
    window.scrollTo(0, 0);
  }

  function perSecChart() {
    var st = CE.store.state.quiz;
    var html = '';
    MAIN.forEach(function (id) {
      var s = byId[id], q = st.bySec[id];
      var pct = q && q.a ? Math.round(100 * q.c / q.a) : 0;
      html += '<div style="margin:10px 0"><div class="row" style="justify-content:space-between">' +
        '<span style="font-size:13.5px">' + CE.esc(s.label + ' ' + s.title_zh) + '</span>' +
        '<span class="hint">' + (q ? q.c + '/' + q.a + '（' + pct + '%）' : '還沒測驗') + '</span></div>' +
        '<div class="pbar" style="margin-top:5px"><i style="width:' + pct + '%"></i></div></div>';
    });
    return html;
  }

  /* ---- 搜尋 ---- */
  function showSearch(q) {
    var view = CE.$('#view');
    var shell = CE.$('#shell');
    shell.classList.remove('with-toc');
    var toc = CE.$('#toc'); if (toc) toc.innerHTML = '';
    var needle = q.toLowerCase();
    var hits = INDEX.filter(function (e) { return e.text.toLowerCase().indexOf(needle) >= 0; });
    var html = '<div class="wrap"><div class="sechead"><div class="num">SEARCH</div><h1>搜尋「' +
      CE.esc(q) + '」</h1><div class="en">' + hits.length + ' 個結果</div></div>';
    if (!hits.length) {
      html += '<div class="box warn"><div class="bt"><span>⚠</span><span>找不到</span></div>' +
        '換個關鍵字試試，例如 <code>色度</code>、<code>Lab</code>、<code>ΔE</code>、<code>照度</code>、<code>Munsell</code>、<code>sRGB</code>。</div>';
    } else {
      html += '<div>';
      hits.slice(0, 60).forEach(function (e) {
        var i = e.text.toLowerCase().indexOf(needle);
        var a = Math.max(0, i - 60), b = Math.min(e.text.length, i + 130);
        var snip = (a > 0 ? '…' : '') + e.text.slice(a, b) + (b < e.text.length ? '…' : '');
        var sec = byId[e.sec];
        html += '<a href="#/s/' + e.sec + (e.anchor ? '#' + e.anchor : '') + '" style="display:block;padding:11px 14px;border:1px solid var(--line);border-radius:12px;margin-bottom:9px;background:var(--panel)">' +
          '<div style="font-size:11.5px;color:var(--muted);margin-bottom:3px">' +
          CE.esc((sec.label ? sec.label + ' ' : '') + (sec.title_zh || '')) + (e.head ? ' › ' + CE.esc(e.head) : '') +
          '</div><div style="font-size:13.5px;color:var(--fg-soft)">' +
          CE.esc(snip).replace(new RegExp('(' + needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark style="background:var(--brand-soft);color:var(--brand-ink);border-radius:3px">$1</mark>') +
          '</div></a>';
      });
      html += '</div>';
    }
    html += '</div>';
    view.innerHTML = html;
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ *
   * 路由
   * ------------------------------------------------------------------ */
  function route() {
    CE.redraws = [];
    var h = location.hash || '#/';
    var m;
    if ((m = h.match(/^#\/s\/([\w]+)/))) {
      sectionView(m[1]);
      var sub = (h.split('#')[2] || '');
      if (sub) {
        var el = document.getElementById(sub);
        if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 140);
      }
      return;
    }
    if (h.indexOf('#/quiz') === 0) {
      var toc = CE.$('#toc'); if (toc) toc.innerHTML = '';
      CE.$('#shell').classList.remove('with-toc');
      CE.Quiz.view(CE.$('#view'));
      return;
    }
    if (h.indexOf('#/cards') === 0) {
      var t2 = CE.$('#toc'); if (t2) t2.innerHTML = '';
      CE.$('#shell').classList.remove('with-toc');
      CE.cardsView(CE.$('#view'));
      return;
    }
    if (h.indexOf('#/concepts') === 0) {
      var t3 = CE.$('#toc'); if (t3) t3.innerHTML = '';
      CE.$('#shell').classList.remove('with-toc');
      CE.pages.concepts(CE.$('#view'));
      return;
    }
    if (h.indexOf('#/traps') === 0) {
      var t4 = CE.$('#toc'); if (t4) t4.innerHTML = '';
      CE.$('#shell').classList.remove('with-toc');
      CE.pages.traps(CE.$('#view'));
      return;
    }
    if (h.indexOf('#/progress') === 0) { progressView(); return; }
    homeView();
  }

  window.addEventListener('hashchange', route);

  /* ------------------------------------------------------------------ *
   * 啟動
   * ------------------------------------------------------------------ */
  function boot() {
    CE.store.applyTheme();
    refreshNav();
    updateRing();
    route();

    CE.$('#btn-theme').onclick = function () {
      var t = CE.store.cycleTheme();
      CE.toast('主題：' + ({ auto: '跟隨系統', light: '淺色', dark: '深色' })[t]);
      (CE.redraws || []).forEach(function (f) { try { f(); } catch (e) { } });
    };
    CE.$('#btn-quiz').onclick = function () { location.hash = '#/quiz'; };
    CE.$('#mobmenu').onclick = function () { CE.$('#sidebar').classList.toggle('open'); };
    CE.$('#fab-top').onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    CE.$$('.navitem, .sidebar a').forEach(function (a) {
      a.addEventListener('click', function () { CE.$('#sidebar').classList.remove('open'); });
    });

    var q = CE.$('#q');
    var tmr = null;
    q.addEventListener('input', function () {
      clearTimeout(tmr);
      var v = q.value.trim();
      tmr = setTimeout(function () {
        if (v.length >= 1) showSearch(v); else route();
      }, 180);
    });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { q.value = ''; route(); }
    });

    var bar = CE.$('#readbar');
    function onScroll() {
      var hh = document.documentElement.scrollHeight - window.innerHeight;
      var p = hh > 0 ? Math.min(100, 100 * window.scrollY / hh) : 0;
      if (bar) bar.style.width = p + '%';
      var heads = CE.$$('h3.sub');
      var tocLinks = CE.$$('#toc a');
      if (heads.length && tocLinks.length) {
        var best = null, bestTop = -1e9;
        heads.forEach(function (x) {
          var t = x.getBoundingClientRect().top;
          if (t < 140 && t > bestTop) { bestTop = t; best = x.id; }
        });
        tocLinks.forEach(function (a) { a.classList.toggle('on', a.dataset.h === best); });
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    var rz = null;
    window.addEventListener('resize', function () {
      clearTimeout(rz);
      rz = setTimeout(function () { (CE.redraws || []).forEach(function (f) { try { f(); } catch (e) { } }); }, 160);
    });

    document.addEventListener('keydown', function (e) {
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === 'j' || e.key === 'k') {
        var idx = CE.data.ordered.indexOf((location.hash.match(/^#\/s\/(\w+)/) || [])[1]);
        if (idx < 0) idx = 0;
        var n = e.key === 'j' ? idx + 1 : idx - 1;
        if (n >= 0 && n < CE.data.ordered.length) location.hash = '#/s/' + CE.data.ordered[n];
      }
      if (e.key === 't') CE.$('#btn-theme').click();
    });
  }

  CE.app = {
    refreshNav: refreshNav,
    updateRing: updateRing,
    route: route,
    showSearch: showSearch,
    MAIN: MAIN
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
