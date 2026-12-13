/* ==========================================================================
   pages.js — 兩個整併視圖
     #/concepts  九個單元的觀念總覽（跳過例題區塊，適合列印）
     #/traps     易錯陷阱與比較表（附錄 B 全展開）
   ========================================================================== */
window.CE = window.CE || {};

(function () {
  'use strict';

  var UNITS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'];
  var el = CE.el;

  function sec(id) { return CE.data.byId[id]; }

  function pageHead(kicker, title, en, lede, stats, actions) {
    var d = el('div', 'pagehead');
    d.innerHTML =
      '<div class="num">' + kicker + '</div>' +
      '<h1>' + title + '</h1>' +
      '<div class="en">' + en + '</div>' +
      '<p class="lede">' + lede + '</p>';
    if (stats && stats.length) {
      var m = el('div', 'meta');
      stats.forEach(function (t) { m.innerHTML += '<span class="pill">' + t + '</span>'; });
      d.appendChild(m);
    }
    if (actions && actions.length) {
      var r = el('div', 'row');
      r.style.marginTop = '14px';
      actions.forEach(function (a) {
        var b = el('button', 'btn' + (a.primary ? ' primary' : ''), a.label);
        b.onclick = a.on;
        r.appendChild(b);
      });
      d.appendChild(r);
    }
    return d;
  }

  function jumpBar(items, prefix) {
    var bar = el('div', 'jumpbar');
    var inner = el('div', 'jumpinner');
    items.forEach(function (s) {
      var a = el('a', 'chip', (s.label || '') + ' ' + (s.title_zh || s.title_en));
      a.href = '#' + prefix + '-' + s.id;
      inner.appendChild(a);
    });
    bar.appendChild(inner);
    return bar;
  }

  function unitHead(s, prefix) {
    var d = el('div', 'unithead');
    d.id = prefix + '-' + s.id;
    d.innerHTML =
      '<span class="k">' + CE.esc(s.label || '') + '</span>' +
      '<h2>' + CE.esc(s.title_zh || s.title_en) + '</h2>' +
      (s.title_zh && s.title_en ? '<span class="en">' + CE.esc(s.title_en) + '</span>' : '') +
      '<a class="totop" href="#top">回頂端 ↑</a>';
    return d;
  }

  /* ======================================================================
     觀念總覽
     ====================================================================== */
  function conceptsView(host) {
    var units = CE.data.sections.filter(function (s) { return UNITS.indexOf(s.id) >= 0; });

    var wrap = el('div', 'wrap');
    wrap.id = 'top';

    var nBlocks = 0, nTbl = 0;
    units.forEach(function (s) {
      s.blocks.forEach(function (b) {
        if (b.type === 'ex' || b.type === 'prac') return;
        nBlocks++;
        if (b.type === 'table') nTbl++;
      });
    });

    wrap.appendChild(pageHead('CONCEPTS', '九個單元 · 觀念總覽',
      'All Concepts · One Printable Page',
      '把 §1–§9 的定義、公式、比較表全部抽出來放在同一頁，<b>不含實驗室與例題</b>，' +
      '適合考前快速掃描與列印。要動手玩圖形請回到各章；要練題請到 <a href="#/quiz">題庫</a>。',
      [nBlocks + ' 個觀念區塊', nTbl + ' 張比較表', '9 個單元', '可列印'],
      [{ label: '🖨 列印這一頁', on: function () { window.print(); } },
       { label: '⚠ 易錯陷阱', on: function () { location.hash = '#/traps'; } },
       { label: '✎ 去測驗', primary: true, on: function () { location.hash = '#/quiz'; } }]));

    wrap.appendChild(jumpBar(units, 'c'));

    units.forEach(function (s) {
      var box = el('section', 'unit');
      box.appendChild(unitHead(s, 'c'));
      var ctx = { secId: s.id, h: 0, heads: [] };
      var n = 0;
      s.blocks.forEach(function (b) {
        if (b.type === 'ex' || b.type === 'prac') return;
        box.appendChild(CE.render.blockEl(b, ctx));
        n++;
      });
      if (!n) box.appendChild(el('p', 'note', '（這一節沒有純觀念區塊）'));
      wrap.appendChild(box);
    });

    host.innerHTML = '';
    host.appendChild(wrap);
    CE.render.typeset(wrap);
    document.title = '觀念總覽 · 色彩工程學期末';
    window.scrollTo(0, 0);
  }

  /* ======================================================================
     易錯陷阱
     ====================================================================== */
  function trapsView(host) {
    var s = sec('apB') || sec('apA');
    var wrap = el('div', 'wrap');
    wrap.id = 'top';

    wrap.appendChild(pageHead('TRAPS', '易錯陷阱與比較表',
      'Common Traps · Side-by-side',
      '選擇題就是在考「你會不會被這幾組相似名詞騙」。這一頁把最容易混淆的對子並排，' +
      '加上十個一句話陷阱，考前 10 分鐘掃一遍最有效。',
      ['8 組對照', '10 條陷阱', '4 種色覺檢測'],
      [{ label: '🖨 列印', on: function () { window.print(); } },
       { label: '→ 公式速查表', on: function () { location.hash = '#/s/apA'; } },
       { label: '✎ 測驗', primary: true, on: function () { location.hash = '#/quiz'; } }]));

    if (s) {
      var ctx = { secId: s.id, h: 0, heads: [] };
      s.blocks.forEach(function (b) { wrap.appendChild(CE.render.blockEl(b, ctx)); });
    }

    var extra = el('div', 'box key');
    extra.innerHTML = '<div class="bt"><span>🔑</span><span>看到題目先問自己這三句</span></div>' +
      '<ol><li>這題在問<b>物理量</b>（W、lm、lx、nit）還是<b>知覺</b>（色相、彩度、明度）？</li>' +
      '<li>這題的<b>觀測條件</b>有沒有變（光源、白點、視角、亮度）？條件一變答案常常就變。</li>' +
      '<li>有沒有<b>單位</b>陷阱？lx 對照度、nit 對輝度、K 對色溫、nm 對波長。</li></ol>';
    wrap.appendChild(extra);

    host.innerHTML = '';
    host.appendChild(wrap);
    CE.render.typeset(wrap);
    document.title = '易錯陷阱 · 色彩工程學期末';
    window.scrollTo(0, 0);
  }

  CE.pages = { concepts: conceptsView, traps: trapsView };
})();
