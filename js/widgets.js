/* ==========================================================================
   widgets.js — 色彩工程學互動實驗室
   每個 lab 都是 function(host, opts)，自己 append 內容、註冊 CE.redraws
   ========================================================================== */
window.CE = window.CE || {};

(function () {
  'use strict';

  /* ================================================================== *
   * 0. 色彩學共用數學：CIE 1931 CMF（Wyman et al. 2013 多瓣高斯近似）
   *    + 黑體輻射 + XYZ ↔ sRGB + Lab
   * ================================================================== */

  function pg(x, mu, s1, s2) {           /* piecewise Gaussian */
    var s = x < mu ? s1 : s2;
    var t = (x - mu) / s;
    return Math.exp(-0.5 * t * t);
  }
  function cmfX(l) { return 1.056 * pg(l, 599.8, 37.9, 31.0) + 0.362 * pg(l, 442.0, 16.0, 26.7) - 0.065 * pg(l, 501.1, 20.4, 26.2); }
  function cmfY(l) { return 0.821 * pg(l, 568.8, 46.9, 40.5) + 0.286 * pg(l, 530.9, 16.3, 31.1); }
  function cmfZ(l) { return 1.217 * pg(l, 437.0, 11.8, 36.0) + 0.681 * pg(l, 459.0, 26.0, 13.8); }

  /* 普朗克黑體（相對值即可，色度只看比例） */
  function planck(l, T) {
    var lm = l * 1e-9;
    var c1 = 3.7418e-16, c2 = 1.4388e-2;
    return (c1 / Math.pow(lm, 5)) / (Math.exp(c2 / (lm * T)) - 1);
  }

  /* 光譜 → XYZ（Σ, 5 nm） */
  function spectrumToXYZ(f) {
    var X = 0, Y = 0, Z = 0;
    for (var l = 380; l <= 780; l += 5) {
      var P = f(l);
      X += P * cmfX(l); Y += P * cmfY(l); Z += P * cmfZ(l);
    }
    return [X, Y, Z];
  }
  function xyOf(XYZ) {
    var s = XYZ[0] + XYZ[1] + XYZ[2];
    if (!(s > 0)) return null;
    return [XYZ[0] / s, XYZ[1] / s];
  }
  function blackbodyXY(T) { return xyOf(spectrumToXYZ(function (l) { return planck(l, T); })); }

  /* XYZ → 線性 sRGB（D65） */
  function xyzToLinearRGB(X, Y, Z) {
    return [
      3.2406 * X - 1.5372 * Y - 0.4986 * Z,
      -0.9689 * X + 1.8758 * Y + 0.0415 * Z,
      0.0557 * X - 0.2040 * Y + 1.0570 * Z
    ];
  }
  function linToSrgb8(v) {
    v = Math.max(0, Math.min(1, v));
    var s = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
    return Math.round(Math.max(0, Math.min(1, s)) * 255);
  }
  function hex2(n) { return ('0' + n.toString(16)).slice(-2); }

  /* Lab → sRGB（D65 白點）for swatches */
  var WX = 0.95047, WY = 1.0, WZ = 1.08883;
  function labToRgb(L, a, b) {
    var fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200;
    function inv(t) { return t > 6 / 29 ? t * t * t : 3 * (6 / 29) * (6 / 29) * (t - 4 / 29); }
    var X = WX * inv(fx), Y = WY * inv(fy), Z = WZ * inv(fz);
    var lin = xyzToLinearRGB(X, Y, Z);
    return [linToSrgb8(lin[0]), linToSrgb8(lin[1]), linToSrgb8(lin[2])];
  }
  function rgbToLab(r8, g8, b8) {
    function lin(c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
    var r = lin(r8), g = lin(g8), b = lin(b8);
    var X = 0.4124 * r + 0.3576 * g + 0.1805 * b;
    var Y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    var Z = 0.0193 * r + 0.1192 * g + 0.9505 * b;
    function f(t) { return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; }
    var fx = f(X / WX), fy = f(Y / WY), fz = f(Z / WZ);
    return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
  }

  /* 光譜軌跡（380–780 nm 的 xy 多邊形），只算一次 */
  /* 光譜軌跡：420–650 nm 用解析近似（誤差 <0.005），兩端用標準表值補齊 */
  var LOCUS = (function () {
    var pts = [
      { l: 380, x: 0.1741, y: 0.0050 },
      { l: 390, x: 0.1738, y: 0.0049 },
      { l: 400, x: 0.1733, y: 0.0048 },
      { l: 410, x: 0.1726, y: 0.0048 }
    ];
    for (var l = 420; l <= 650; l += 5) {
      var X = cmfX(l), Y = cmfY(l), Z = cmfZ(l);
      var s = X + Y + Z;
      if (!(s > 1e-6)) continue;
      var x = X / s, y = Y / s;
      if (!isFinite(x) || !isFinite(y)) continue;
      pts.push({ l: l, x: x, y: y });
    }
    pts.push({ l: 660, x: 0.7191, y: 0.2809 });
    pts.push({ l: 680, x: 0.7334, y: 0.2666 });
    pts.push({ l: 700, x: 0.7347, y: 0.2653 });
    pts.push({ l: 780, x: 0.7347, y: 0.2653 });
    return pts;
  })();

  function insideLocus(x, y) {
    var inside = false;
    for (var i = 0, j = LOCUS.length - 1; i < LOCUS.length; j = i++) {
      var xi = LOCUS[i].x, yi = LOCUS[i].y, xj = LOCUS[j].x, yj = LOCUS[j].y;
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }

  /* McCamy 近似：CCT = 449n³ + 3525n² + 6823.3n + 5520.33, n=(x−0.3320)/(0.1858−y) */
  function mcCamy(x, y) {
    var n = (x - 0.3320) / (0.1858 - y);
    var T = 449 * n * n * n + 3525 * n * n + 6823.3 * n + 5520.33;
    return T;
  }

  function cctOf(xy) {
    /* 由黑體軌跡搜尋最近點（1500–20000 K，對數取樣） */
    var best = null;
    for (var i = 0; i <= 160; i++) {
      var T = 1500 * Math.pow(20000 / 1500, i / 160);
      var p = blackbodyXY(T);
      if (!p) continue;
      var d = Math.pow(p[0] - xy[0], 2) + Math.pow(p[1] - xy[1], 2);
      if (!best || d < best.d) best = { T: T, d: d, xy: p };
    }
    return best;
  }

  /* ================================================================== *
   * 1. 小工具：產生 slider row / 數值顯示
   * ================================================================== */
  function labCSS() {
    if (document.getElementById('lab-css')) return;
    var st = document.createElement('style');
    st.id = 'lab-css';
    st.textContent = [
      '.widget{border:1px solid var(--line);border-radius:16px;margin:22px 0;overflow:hidden;background:var(--panel)}',
      '.widgethead{display:flex;align-items:center;gap:10px;padding:11px 15px;background:var(--panel-2);border-bottom:1px solid var(--line)}',
      '.widgethead .wt{font-weight:700;font-size:14px}',
      '.widgethead .wh{margin-left:auto;font-size:12px;color:var(--muted)}',
      '.widgetbody{padding:14px 15px 16px}',
      '.labgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:12px 18px}',
      '.labrow{display:flex;align-items:center;gap:9px;margin:7px 0;font-size:13px}',
      '.labrow label{min-width:74px;color:var(--fg-soft)}',
      '.labrow input[type=range]{flex:1;accent-color:var(--brand);min-width:70px}',
      '.labrow .val{min-width:62px;text-align:right;font-family:var(--mono);font-size:12.5px;color:var(--brand-ink)}',
      '.labout{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:12px}',
      '.labcell{background:var(--panel-2);border:1px solid var(--line);border-radius:11px;padding:9px 11px}',
      '.labcell .k{font-size:11.5px;color:var(--muted)}',
      '.labcell .v{font-family:var(--mono);font-size:15px;font-weight:700;margin-top:2px}',
      '.labcanvas{width:100%;display:block;border-radius:12px;margin-top:10px;touch-action:none}',
      '.swatch{width:100%;height:52px;border-radius:10px;border:1px solid var(--line-2);margin-top:8px}',
      '.labnote{font-size:12.5px;color:var(--muted);margin-top:9px;line-height:1.6}',
      '.labchips{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}',
      '.lablegend{display:flex;flex-wrap:wrap;gap:14px;font-size:12px;color:var(--muted);margin-top:8px}',
      '.lablegend i{display:inline-block;width:16px;height:3px;border-radius:2px;margin-right:5px;vertical-align:middle}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function row(host, label, min, max, step, value, fmt, onInput) {
    var d = CE.el('div', 'labrow');
    var lb = CE.el('label', null, label);
    var inp = document.createElement('input');
    inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = value;
    var val = CE.el('span', 'val', fmt ? fmt(value) : value);
    inp.addEventListener('input', function () {
      val.textContent = fmt ? fmt(+inp.value) : inp.value;
      onInput(+inp.value);
    });
    d.appendChild(lb); d.appendChild(inp); d.appendChild(val);
    host.appendChild(d);
    return { el: d, input: inp, set: function (v) { inp.value = v; val.textContent = fmt ? fmt(v) : v; } };
  }

  function cell(host, k, v) {
    var d = CE.el('div', 'labcell');
    d.innerHTML = '<div class="k">' + k + '</div><div class="v">' + v + '</div>';
    host.appendChild(d);
    return d;
  }

  function chips(host, items) {
    var box = CE.el('div', 'labchips');
    items.forEach(function (it) {
      var b = CE.el('button', 'btn ghost', it.label);
      b.style.fontSize = '12px';
      b.onclick = it.on;
      box.appendChild(b);
    });
    host.appendChild(box);
    return box;
  }

  /* ================================================================== *
   * LAB: chroma — CIE 1931 xy 色度圖 + 黑體軌跡 + sRGB 色域
   * ================================================================== */
  function labChroma(host) {
    labCSS();
    var canvas = document.createElement('canvas');
    canvas.className = 'labcanvas';
    canvas.style.height = '430px';
    host.appendChild(canvas);

    var out = CE.el('div', 'labout');
    host.appendChild(out);
    var cXy = cell(out, '色度座標 (x, y)', '—');
    var cUv = cell(out, 'u′v′', '—');
    var cCct = cell(out, '相關色溫 CCT', '—');
    var cRgb = cell(out, '近似 sRGB', '—');
    var sw = CE.el('div', 'swatch');
    host.appendChild(sw);

    var note = CE.el('div', 'labnote', '點圖或拖曳：放上量測點。曲線是黑體軌跡（標示色溫），三角形是 sRGB 色域，' +
      '兩顆白點分別是 D65 與等能量白 E。滑鼠移出圖外不會更新數值。');
    host.appendChild(note);

    chips(host, [
      { label: 'D65 白', on: function () { setPoint(0.3127, 0.3290); } },
      { label: '等能量白', on: function () { setPoint(1 / 3, 1 / 3); } },
      { label: 'A 光源 2856 K', on: function () { setPoint(0.4475, 0.4074); } },
      { label: 'sRGB 紅原色', on: function () { setPoint(0.64, 0.33); } },
      { label: 'sRGB 綠原色', on: function () { setPoint(0.30, 0.60); } },
      { label: 'sRGB 藍原色', on: function () { setPoint(0.15, 0.06); } }
    ]);

    var plot = new CE.Plot(canvas, { xmin: 0, xmax: 0.8, ymin: 0, ymax: 0.9, h: 430,
      pad: { l: 34, r: 12, t: 12, b: 26 } });
    var marker = [0.3127, 0.3290];      /* 預設放在 D65，面板不會空著 */

    function setPoint(x, y) {
      marker = [x, y];
      updateReadout();
      redraw();
    }

    function updateReadout() {
      if (!marker) return;
      var x = marker[0], y = marker[1];
      cXy.innerHTML = '<div class="k">色度座標 (x, y)</div><div class="v">' + x.toFixed(4) + ', ' + y.toFixed(4) + '</div>';
      var den = -2 * x + 12 * y + 3;
      var u = 4 * x / den, v = 9 * y / den;
      cUv.innerHTML = '<div class="k">u′v′</div><div class="v">' + u.toFixed(4) + ', ' + v.toFixed(4) + '</div>';
      var Tc = mcCamy(x, y);
      if (isFinite(Tc) && Tc > 800 && Tc < 40000) {
        cCct.innerHTML = '<div class="k">CCT（McCamy 近似）</div><div class="v">' + Math.round(Tc / 10) * 10 + ' K</div>';
      } else {
        cCct.innerHTML = '<div class="k">CCT（McCamy 近似）</div><div class="v">不適用</div>';
      }
      /* 以 Y=1 反推 RGB 只做示意 */
      var S = 1 / y;
      var X = x * S, Y = 1, Z = (1 - x - y) * S;
      var lin = xyzToLinearRGB(X / 1.0, Y / 1.0, Z / 1.0);
      var mx = Math.max(lin[0], lin[1], lin[2], 1e-6);
      var r = linToSrgb8(lin[0] / mx), g = linToSrgb8(lin[1] / mx), b = linToSrgb8(lin[2] / mx);
      cRgb.innerHTML = '<div class="k">近似 sRGB（已正規化）</div><div class="v">' + r + ', ' + g + ', ' + b + '</div>';
      sw.style.background = 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    function redraw() {
      plot.resize();
      var ctx = plot.ctx;
      plot.background();

      /* --- 色域填色：逐格算 xy → 近似 RGB --- */
      var step = 3;
      for (var px = plot.pad.l; px < plot.w - plot.pad.r; px += step) {
        for (var py = plot.pad.t; py < plot.h - plot.pad.b; py += step) {
          var x = plot.ix(px), y = plot.iy(py);
          if (!insideLocus(x, y)) continue;
          var S = 1 / Math.max(y, 1e-4);
          var lin = xyzToLinearRGB(x * S, 1, (1 - x - y) * S);
          var mx = Math.max(lin[0], lin[1], lin[2], 1e-6);
          ctx.fillStyle = 'rgb(' + linToSrgb8(lin[0] / mx) + ',' + linToSrgb8(lin[1] / mx) + ',' + linToSrgb8(lin[2] / mx) + ')';
          ctx.fillRect(px, py, step, step);
        }
      }

      plot.grid({ stepx: 0.1, stepy: 0.1 });

      /* --- 光譜軌跡 --- */
      var pts = LOCUS.map(function (p) { return [p.x, p.y]; });
      plot.poly(pts, { color: 'rgba(30,30,30,0.75)', width: 1.6 });
      plot.poly(pts.slice().reverse().concat(pts.slice(0, 1)), { color: 'rgba(30,30,30,0.75)', width: 1.6 });
      ctx.save();
      ctx.strokeStyle = 'rgba(30,30,30,0.6)'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(plot.mx(LOCUS[0].x), plot.my(LOCUS[0].y));
      ctx.lineTo(plot.mx(LOCUS[LOCUS.length - 1].x), plot.my(LOCUS[LOCUS.length - 1].y));
      ctx.stroke();
      ctx.restore();

      /* --- 黑體軌跡 --- */
      var bb = [];
      for (var i = 0; i <= 120; i++) {
        var T = 1500 * Math.pow(20000 / 1500, i / 120);
        var p = blackbodyXY(T);
        if (p) bb.push(p);
      }
      plot.poly(bb, { color: '#e8e8e8', width: 2.2 });
      plot.poly(bb, { color: '#555', width: 1.1, dash: [4, 4] });
      var TICKS = [[2000, -30, -12], [2856, 4, -13], [4000, -34, -11], [6500, 6, -12], [10000, 8, -4]];
      TICKS.forEach(function (tt) {
        var p = blackbodyXY(tt[0]);
        if (!p) return;
        plot.dot(p[0], p[1], { r: 2.8, color: '#222', stroke: '#fff' });
        plot.label(p[0], p[1], tt[0] + 'K', { dx: tt[1], dy: tt[2], halo: true,
          font: '11px ui-monospace,monospace', color: '#111' });
      });

      /* --- sRGB 三角形 --- */
      var g = [[0.64, 0.33], [0.30, 0.60], [0.15, 0.06], [0.64, 0.33]];
      plot.poly(g, { color: 'rgba(255,255,255,0.95)', width: 2.2 });
      plot.poly(g, { color: 'rgba(0,0,0,0.65)', width: 1, dash: [5, 4] });
      [['R', 0.64, 0.33, 8, 14], ['G', 0.30, 0.60, 7, -10], ['B', 0.15, 0.06, 7, -10]]
        .forEach(function (v) {
          plot.dot(v[1], v[2], { r: 4.5, color: '#fff', stroke: '#111' });
          plot.label(v[1], v[2], v[0], { dx: v[3], dy: v[4], color: '#111', halo: true,
            font: 'bold 13px ui-sans-serif, system-ui' });
        });

      /* --- 白點 --- */
      plot.dot(0.3127, 0.3290, { r: 4.5, color: '#fff', stroke: '#222' });
      plot.label(0.3127, 0.3290, 'D65', { dx: 8, dy: 12, color: '#111', halo: true, font: '11px ui-sans-serif' });
      plot.dot(1 / 3, 1 / 3, { r: 3.6, color: '#fff', stroke: '#222' });
      plot.label(1 / 3, 1 / 3, 'E', { dx: -13, dy: -10, color: '#111', halo: true, font: '11px ui-sans-serif' });

      /* --- 標記 --- */
      if (marker) {
        plot.dot(marker[0], marker[1], { r: 6, color: '#e01b24', stroke: '#fff' });
        ctx.save();
        ctx.strokeStyle = '#e01b24'; ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(plot.mx(marker[0]), plot.pad.t);
        ctx.lineTo(plot.mx(marker[0]), plot.h - plot.pad.b);
        ctx.moveTo(plot.pad.l, plot.my(marker[1]));
        ctx.lineTo(plot.w - plot.pad.r, plot.my(marker[1]));
        ctx.stroke();
        ctx.restore();
        plot.label(marker[0], marker[1], ' (' + marker[0].toFixed(3) + ', ' + marker[1].toFixed(3) + ')',
          { dx: 7, dy: -12, color: '#b3141c', halo: true, font: '11px ui-monospace,monospace' });
      }

      /* 軸標題 */
      plot.label(0.8, 0.9, '', {});
      ctx.save();
      ctx.fillStyle = CE.cssVar('--muted') || '#888';
      ctx.font = '11px ui-monospace,monospace';
      ctx.fillText('x', plot.w - plot.pad.r - 10, plot.h - plot.pad.b + 20);
      ctx.fillText('y', plot.pad.l - 24, plot.pad.t + 10);
      ctx.restore();
    }

    plot.onPointer(function (p) {
      marker = [Math.max(0, Math.min(0.8, p.x)), Math.max(0, Math.min(0.9, p.y))];
      updateReadout();
      redraw();
    });

    CE.redraws = CE.redraws || [];
    CE.redraws.push(redraw);
    updateReadout();
    redraw();
  }

  /* ================================================================== *
   * LAB: spectra — V(λ) 加權與發光效率
   * ================================================================== */
  function labSpectra(host) {
    labCSS();
    var canvas = document.createElement('canvas');
    canvas.className = 'labcanvas';
    canvas.style.height = '300px';
    host.appendChild(canvas);

    var out = CE.el('div', 'labout');
    host.appendChild(out);
    var cRad = cell(out, '輻射功率（積分）', '—');
    var cLum = cell(out, '光通量', '—');
    var cEff = cell(out, '發光效率', '—');
    var note = CE.el('div', 'labnote', '');
    host.appendChild(note);

    var state = { mode: 'bb2856' };
    var MODES = [
      ['mono555', '555 nm 單色光'],
      ['mono450', '450 nm 單色光'],
      ['mono650', '650 nm 單色光'],
      ['bb2856', '2856 K 黑體（A 光源）'],
      ['bb6500', '6500 K 黑體（近似 D65）'],
      ['led', '白光 LED（藍光 + 螢光）']
    ];
    chips(host, MODES.map(function (m) {
      return { label: m[1], on: function () { state.mode = m[0]; redraw(); } };
    }));

    function spd(l) {
      switch (state.mode) {
        case 'mono555': return (l >= 550 && l <= 560) ? 1 : 0;
        case 'mono450': return (l >= 445 && l <= 455) ? 1 : 0;
        case 'mono650': return (l >= 645 && l <= 655) ? 1 : 0;
        case 'bb2856': return planck(l, 2856) / 3e12;
        case 'bb6500': return planck(l, 6500) / 1.4e13;
        case 'led': {
          /* 450 nm 窄峰 + 寬螢光帶（示意） */
          var blue = pg(l, 452, 9, 9) * 1.0;
          var phos = pg(l, 560, 70, 70) * 0.62;
          return blue + phos;
        }
      }
      return 0;
    }

    var plot = new CE.Plot(canvas, { xmin: 380, xmax: 780, ymin: 0, ymax: 1.05, h: 300,
      pad: { l: 38, r: 14, t: 14, b: 26 } });

    function redraw() {
      plot.resize();
      plot.background();
      plot.grid({ stepx: 50, stepy: 0.2 });

      var spdPts = [], vPts = [], maxP = 0;
      for (var l = 380; l <= 780; l += 2) {
        var P0 = spd(l);
        if (P0 > maxP) maxP = P0;
        spdPts.push([l, P0]);
        vPts.push([l, cmfY(l)]);
      }
      var k = maxP > 0.92 ? 0.92 / maxP : 1;      /* 別讓曲線撞到頂端被切掉 */
      spdPts = spdPts.map(function (q) { return [q[0], q[1] * k]; });
      /* SPD 底下填色，讓單色光的窄峰也看得出來 */
      var ctx2 = plot.ctx;
      ctx2.save();
      ctx2.beginPath();
      ctx2.moveTo(plot.mx(380), plot.my(0));
      spdPts.forEach(function (q) { ctx2.lineTo(plot.mx(q[0]), plot.my(q[1])); });
      ctx2.lineTo(plot.mx(780), plot.my(0));
      ctx2.closePath();
      ctx2.fillStyle = 'rgba(224,27,36,0.22)';
      ctx2.fill();
      ctx2.restore();

      plot.poly(vPts, { color: 'rgba(150,150,150,0.95)', width: 1.6, dash: [5, 4] });
      plot.poly(spdPts, { color: '#e01b24', width: 2.4 });

      var rad = 0, lum = 0;
      /* 分母要算「全部輻射」：黑體有很多能量落在紅外，只算可見光會把效率高估 10 倍 */
      for (var l2 = 300; l2 <= 2500; l2 += 2) rad += spd(l2) * 2;
      for (var l3 = 380; l3 <= 780; l3 += 2) lum += spd(l3) * cmfY(l3) * 2 * 683;
      var eff = rad > 0 ? lum / rad : 0;
      cRad.innerHTML = '<div class="k">輻射功率（相對 W）</div><div class="v">' + rad.toFixed(1) + '</div>';
      cLum.innerHTML = '<div class="k">光通量（相對 lm）</div><div class="v">' + Math.round(lum) + '</div>';
      cEff.innerHTML = '<div class="k">發光效率</div><div class="v">' + Math.round(eff) + ' lm/W</div>';
      note.innerHTML = '虛線是 \\(V(\\lambda)\\)（人眼明視覺敏感度，峰值在 555 nm）。' +
        '紅線是光源的頻譜，<b>兩者重疊面積越大，同樣瓦數看起來越亮</b>。' +
        '這正是「100 W 紅外光不如 1 W 綠光」的量化說法；任何光源的效率都不可能超過 683 lm/W。' +
        '<br>圖只畫 <b>380–780 nm</b>，但黑體有大量能量落在紅外（看不到也不發光），' +
        '所以 2856 K 的發光效率只有 20 lm/W 左右 —— 這就是白熾燈泡很耗電的原因。';
      CE.render.typeset(note);

      plot.label(560, 1, 'V(λ)', { color: '#777', font: '11px ui-sans-serif' });
      plot.label(430, Math.min(0.8, Math.max(0.35, spd(430) * k)), 'SPD', { color: '#e01b24', halo: true, font: '11px ui-sans-serif' });
      var pc = plot.ctx;
      pc.save();
      pc.fillStyle = CE.cssVar('--muted') || '#888';
      pc.font = '11px ui-monospace,monospace';
      pc.fillText('λ (nm)', plot.w - plot.pad.r - 42, plot.h - plot.pad.b + 20);
      pc.fillText('V / 相對強度', plot.pad.l + 2, plot.pad.t - 2);
      pc.restore();
    }

    CE.redraws = CE.redraws || [];
    CE.redraws.push(redraw);
    redraw();
  }

  /* ================================================================== *
   * LAB: photo — 光度學換算（I ↔ Φ ↔ E）
   * ================================================================== */
  function labPhoto(host) {
    labCSS();
    var st = { I: 500, d: 2.0, th: 0, ang: 60 };
    var grid = CE.el('div', 'labgrid');
    host.appendChild(grid);

    var canvas = document.createElement('canvas');
    canvas.className = 'labcanvas';
    canvas.style.height = '250px';
    host.appendChild(canvas);

    row(grid, '光強度 I (cd)', 10, 2000, 10, st.I, function (v) { return v + ' cd'; }, function (v) { st.I = v; redraw(); });
    row(grid, '距離 d (m)', 0.5, 6, 0.1, st.d, function (v) { return v.toFixed(1) + ' m'; }, function (v) { st.d = v; redraw(); });
    row(grid, '入射角 θ (°)', 0, 80, 1, st.th, function (v) { return v + '°'; }, function (v) { st.th = v; redraw(); });
    row(grid, '光束半角 α (°)', 5, 90, 1, st.ang, function (v) { return v + '°'; }, function (v) { st.ang = v; redraw(); });

    var out = CE.el('div', 'labout');
    host.appendChild(out);
    var cE = cell(out, '照度 E = Icosθ/d²', '—');
    var cPhi = cell(out, '光束內光通量', '—');
    var cAll = cell(out, '全方向總通量 4πI', '—');
    var cLux = cell(out, '相當於', '—');
    var note = CE.el('div', 'labnote', '參考值：月光約 0.1 lx、走廊 100 lx、閱讀 500 lx、陰天戶外 1000–10000 lx、晴天 100000 lx。' +
      '單位換算：1 lx = 1 lm/m²；1 nit = 1 cd/m²。');
    host.appendChild(note);

    var plot = new CE.Plot(canvas, { xmin: -1, xmax: 1, ymin: 0, ymax: 1, h: 250,
      pad: { l: 10, r: 10, t: 10, b: 10 } });

    function luxLabel(lx) {
      if (lx < 1) return '極暗（月光級）';
      if (lx < 50) return '昏暗（路燈級）';
      if (lx < 200) return '室內一般照明';
      if (lx < 800) return '工作面／閱讀';
      if (lx < 5000) return '明亮室內／陰天';
      return '戶外日光級';
    }

    function redraw() {
      plot.resize();
      plot.background();
      var ctx = plot.ctx;
      var W = plot.w, H = plot.h;

      var cos = Math.cos(st.th * Math.PI / 180);
      var E = st.I * cos / (st.d * st.d);
      var phi = st.I * 2 * Math.PI * (1 - Math.cos(st.ang * Math.PI / 180));
      var all = st.I * 4 * Math.PI;

      cE.innerHTML = '<div class="k">照度 E (lx)</div><div class="v">' + E.toFixed(1) + '</div>';
      cPhi.innerHTML = '<div class="k">光束內 Φ (lm)</div><div class="v">' + phi.toFixed(0) + '</div>';
      cAll.innerHTML = '<div class="k">4πI (lm)</div><div class="v">' + all.toFixed(0) + '</div>';
      cLux.innerHTML = '<div class="k">亮度感受</div><div class="v" style="font-size:12.5px">' + luxLabel(E) + '</div>';

      /* 畫：燈在左上、光錐、被照面 */
      ctx.save();
      var lampX = W * 0.5, lampY = 26;
      var surfY = H - 34;
      var halfPx = Math.tan(st.ang * Math.PI / 180) * (surfY - lampY);
      var spotHalf = Math.max(6, Math.min(halfPx, W * 0.46));

      ctx.fillStyle = CE.cssVar('--brand') || '#3b5bdb';
      ctx.beginPath(); ctx.arc(lampX, lampY, 6, 0, 6.2832); ctx.fill();

      var grad = ctx.createLinearGradient(0, lampY, 0, surfY);
      grad.addColorStop(0, 'rgba(255,214,102,0.55)');
      grad.addColorStop(1, 'rgba(255,214,102,0.10)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(lampX, lampY);
      ctx.lineTo(lampX - spotHalf, surfY);
      ctx.lineTo(lampX + spotHalf, surfY);
      ctx.closePath(); ctx.fill();

      ctx.strokeStyle = CE.cssVar('--line-2') || '#ccc';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(10, surfY); ctx.lineTo(W - 10, surfY); ctx.stroke();

      /* 光斑大小 ~ 距離；亮度以顏色深淺示意 */
      var intensityShade = Math.min(1, E / 800);
      ctx.fillStyle = 'rgba(255,190,40,' + (0.25 + 0.55 * intensityShade) + ')';
      ctx.beginPath();
      ctx.ellipse(lampX, surfY, Math.max(5, spotHalf * 0.45), 6, 0, 0, 6.2832);
      ctx.fill();

      ctx.fillStyle = CE.cssVar('--fg') || '#000';
      ctx.font = '11.5px ui-monospace,monospace';
      ctx.fillText('I = ' + st.I + ' cd', lampX + 10, lampY + 4);
      ctx.fillText('d = ' + st.d.toFixed(1) + ' m', lampX + spotHalf * 0.5 + 6, (lampY + surfY) / 2);
      ctx.fillText('E = ' + E.toFixed(0) + ' lx', 12, surfY - 8);
      ctx.restore();
    }

    CE.redraws = CE.redraws || [];
    CE.redraws.push(redraw);
    redraw();
  }

  /* ================================================================== *
   * LAB: mix — 加法 / 減法混色
   * ================================================================== */
  function labMix(host) {
    labCSS();
    var st = { r: 200, g: 60, b: 40, c: 0, m: 80, y: 100, k: 0 };
    var wrap = CE.el('div', 'labgrid');
    host.appendChild(wrap);

    var left = CE.el('div'); var right = CE.el('div');
    wrap.appendChild(left); wrap.appendChild(right);

    var swA = CE.el('div', 'swatch'); left.appendChild(swA);
    left.appendChild(CE.el('div', 'labnote', '<b>加法混色</b>（螢幕、投影機）：R、G、B 光相加，全部 255 → 白。'));
    var outA = CE.el('div', 'labout'); left.appendChild(outA);
    var cA = cell(outA, '色光結果', '—');

    row(left, 'R', 0, 255, 1, st.r, function (v) { return v; }, function (v) { st.r = v; redraw(); });
    row(left, 'G', 0, 255, 1, st.g, function (v) { return v; }, function (v) { st.g = v; redraw(); });
    row(left, 'B', 0, 255, 1, st.b, function (v) { return v; }, function (v) { st.b = v; redraw(); });

    var swS = CE.el('div', 'swatch'); right.appendChild(swS);
    right.appendChild(CE.el('div', 'labnote', '<b>減法混色</b>（印刷、油漆）：C、M、Y 油墨吸收光，全部 100% → 黑。'));
    var outS = CE.el('div', 'labout'); right.appendChild(outS);
    var cS = cell(outS, '色料結果', '—');
    row(right, 'C %', 0, 100, 1, st.c, function (v) { return v + '%'; }, function (v) { st.c = v; redraw(); });
    row(right, 'M %', 0, 100, 1, st.m, function (v) { return v + '%'; }, function (v) { st.m = v; redraw(); });
    row(right, 'Y %', 0, 100, 1, st.y, function (v) { return v + '%'; }, function (v) { st.y = v; redraw(); });
    row(right, 'K %', 0, 100, 1, st.k, function (v) { return v + '%'; }, function (v) { st.k = v; redraw(); });

    chips(host, [
      { label: '加法：R+G', on: function () { st.r = 255; st.g = 255; st.b = 0; sync(); } },
      { label: '加法：三色全開', on: function () { st.r = st.g = st.b = 255; sync(); } },
      { label: '減法：C+M', on: function () { st.c = 100; st.m = 100; st.y = 0; st.k = 0; sync(); } },
      { label: '減法：CMY 全滿', on: function () { st.c = st.m = st.y = 100; st.k = 0; sync(); } },
      { label: '重設', on: function () { st.r = 200; st.g = 60; st.b = 40; st.c = 0; st.m = 80; st.y = 100; st.k = 0; sync(); } }
    ]);

    var sliders = [];
    function sync() {
      var inputs = host.querySelectorAll('input[type=range]');
      var vals = [st.r, st.g, st.b, st.c, st.m, st.y, st.k];
      inputs.forEach(function (inp, i) {
        inp.value = vals[i];
        inp.dispatchEvent(new Event('input'));
      });
    }

    function nameOf(r, g, b) {
      var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mx - mn < 12) return mx > 200 ? '白' : mx < 40 ? '黑' : '灰（無彩色）';
      var d = mx - mn;
      if (d < 60) return '偏灰的彩色';
      return '有彩色';
    }

    function redraw() {
      swA.style.background = 'rgb(' + st.r + ',' + st.g + ',' + st.b + ')';
      var hex = '#' + hex2(st.r) + hex2(st.g) + hex2(st.b);
      cA.innerHTML = '<div class="k">RGB 與 HEX</div><div class="v" style="font-size:13px">' +
        st.r + ',' + st.g + ',' + st.b + ' · ' + hex + '</div>' +
        '<div class="labnote" style="margin-top:4px">' + nameOf(st.r, st.g, st.b) + '</div>';

      var c = st.c / 100, m = st.m / 100, y = st.y / 100, k = st.k / 100;
      var R = Math.round(255 * (1 - Math.min(1, c + k)));
      var G = Math.round(255 * (1 - Math.min(1, m + k)));
      var B = Math.round(255 * (1 - Math.min(1, y + k)));
      swS.style.background = 'rgb(' + R + ',' + G + ',' + B + ')';
      var hex2s = '#' + hex2(R) + hex2(G) + hex2(B);
      cS.innerHTML = '<div class="k">等效 RGB 與 HEX</div><div class="v" style="font-size:13px">' +
        R + ',' + G + ',' + B + ' · ' + hex2s + '</div>' +
        '<div class="labnote" style="margin-top:4px">' + nameOf(R, G, B) + '</div>';
    }

    CE.redraws = CE.redraws || [];
    CE.redraws.push(redraw);
    redraw();
  }

  /* ================================================================== *
   * LAB: srgb — 8-bit sRGB → XYZ → Lab 逐步計算
   * ================================================================== */
  function labSrgb(host) {
    labCSS();
    var st = { r: 200, g: 60, b: 40 };
    var grid = CE.el('div', 'labgrid');
    host.appendChild(grid);
    row(grid, 'R (0–255)', 0, 255, 1, st.r, null, function (v) { st.r = v; redraw(); });
    row(grid, 'G (0–255)', 0, 255, 1, st.g, null, function (v) { st.g = v; redraw(); });
    row(grid, 'B (0–255)', 0, 255, 1, st.b, null, function (v) { st.b = v; redraw(); });

    chips(host, [
      { label: '18% 灰 (119)', on: function () { st.r = st.g = st.b = 119; sync(); } },
      { label: '白 (255)', on: function () { st.r = st.g = st.b = 255; sync(); } },
      { label: 'sRGB 紅', on: function () { st.r = 255; st.g = 0; st.b = 0; sync(); } },
      { label: 'sRGB 綠', on: function () { st.r = 0; st.g = 255; st.b = 0; sync(); } },
      { label: 'sRGB 藍', on: function () { st.r = 0; st.g = 0; st.b = 255; sync(); } }
    ]);

    var sw = CE.el('div', 'swatch');
    host.appendChild(sw);

    var out = CE.el('div', 'labout');
    host.appendChild(out);
    var c1 = cell(out, '① 正規化 R′G′B′', '—');
    var c2 = cell(out, '② 線性化 RGB', '—');
    var c3 = cell(out, '③ XYZ', '—');
    var c4 = cell(out, 'Lab（D65）', '—');
    var c5 = cell(out, 'xy 色度', '—');
    var note = CE.el('div', 'labnote', '順序不能換：<b>正規化 → 線性化 → 矩陣</b>。' +
      '線性化的門檻用講義的 0.03928（教科書 0.04045），低於門檻走除以 12.92 的線性段。');
    host.appendChild(note);

    function sync() {
      host.querySelectorAll('input[type=range]').forEach(function (inp, i) {
        inp.value = [st.r, st.g, st.b][i];
        inp.dispatchEvent(new Event('input'));
      });
    }

    function redraw() {
      sw.style.background = 'rgb(' + st.r + ',' + st.g + ',' + st.b + ')';
      var R1 = st.r / 255, G1 = st.g / 255, B1 = st.b / 255;
      function lin(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
      var R = lin(R1), G = lin(G1), B = lin(B1);
      var X = 0.4124 * R + 0.3576 * G + 0.1805 * B;
      var Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
      var Z = 0.0193 * R + 0.1192 * G + 0.9505 * B;
      var lab = rgbToLab(st.r, st.g, st.b);
      var s = X + Y + Z;

      c1.innerHTML = '<div class="k">① 正規化</div><div class="v" style="font-size:13px">' +
        R1.toFixed(3) + ', ' + G1.toFixed(3) + ', ' + B1.toFixed(3) + '</div>';
      c2.innerHTML = '<div class="k">② 線性化</div><div class="v" style="font-size:13px">' +
        R.toFixed(4) + ', ' + G.toFixed(4) + ', ' + B.toFixed(4) + '</div>';
      c3.innerHTML = '<div class="k">③ XYZ</div><div class="v" style="font-size:13px">' +
        X.toFixed(3) + ', ' + Y.toFixed(3) + ', ' + Z.toFixed(3) + '</div>';
      c4.innerHTML = '<div class="k">Lab (D65)</div><div class="v" style="font-size:13px">' +
        lab[0].toFixed(1) + ', ' + lab[1].toFixed(1) + ', ' + lab[2].toFixed(1) + '</div>';
      c5.innerHTML = '<div class="k">xy 色度</div><div class="v" style="font-size:13px">' +
        (X / s).toFixed(3) + ', ' + (Y / s).toFixed(3) + '</div>';
    }

    CE.redraws = CE.redraws || [];
    CE.redraws.push(redraw);
    redraw();
  }

  /* ================================================================== *
   * LAB: de — ΔE76 / ΔE94 / ΔE00
   * ================================================================== */
  function labDE(host) {
    labCSS();
    var st = { L1: 60, a1: 20, b1: 30, L2: 60, a2: 23, b2: 34 };
    var grid = CE.el('div', 'labgrid');
    host.appendChild(grid);
    var g1 = CE.el('div'); var g2 = CE.el('div');
    grid.appendChild(g1); grid.appendChild(g2);

    var sw1 = CE.el('div', 'swatch'); g1.appendChild(sw1);
    g1.appendChild(CE.el('div', 'labnote', '顏色 1'));
    row(g1, 'L*', 0, 100, 0.5, st.L1, function (v) { return v.toFixed(1); }, function (v) { st.L1 = v; redraw(); });
    row(g1, 'a*', -80, 80, 0.5, st.a1, function (v) { return v.toFixed(1); }, function (v) { st.a1 = v; redraw(); });
    row(g1, 'b*', -80, 80, 0.5, st.b1, function (v) { return v.toFixed(1); }, function (v) { st.b1 = v; redraw(); });

    var sw2 = CE.el('div', 'swatch'); g2.appendChild(sw2);
    g2.appendChild(CE.el('div', 'labnote', '顏色 2'));
    row(g2, 'L*', 0, 100, 0.5, st.L2, function (v) { return v.toFixed(1); }, function (v) { st.L2 = v; redraw(); });
    row(g2, 'a*', -80, 80, 0.5, st.a2, function (v) { return v.toFixed(1); }, function (v) { st.a2 = v; redraw(); });
    row(g2, 'b*', -80, 80, 0.5, st.b2, function (v) { return v.toFixed(1); }, function (v) { st.b2 = v; redraw(); });

    var out = CE.el('div', 'labout');
    host.appendChild(out);
    var c76 = cell(out, 'ΔE*ab (1976)', '—');
    var c94 = cell(out, 'ΔE*94', '—');
    var c00 = cell(out, 'ΔE00', '—');
    var cVerd = cell(out, '判斷', '—');
    var note = CE.el('div', 'labnote', '預設值是講義原題 (60,20,30) vs (60,23,34) → ΔE*ab = 5。' +
      '切到公差很小的值（例如只差 0.5）看看三代公式給的數字有什麼不同。');
    host.appendChild(note);

    function redraw() {
      var r1 = labToRgb(st.L1, st.a1, st.b1), r2 = labToRgb(st.L2, st.a2, st.b2);
      sw1.style.background = 'rgb(' + r1.join(',') + ')';
      sw2.style.background = 'rgb(' + r2.join(',') + ')';

      var dL = st.L1 - st.L2, da = st.a1 - st.a2, db = st.b1 - st.b2;
      var e76 = Math.sqrt(dL * dL + da * da + db * db);

      var C1 = Math.sqrt(st.a1 * st.a1 + st.b1 * st.b1);
      var C2 = Math.sqrt(st.a2 * st.a2 + st.b2 * st.b2);
      var dC = C1 - C2;
      var h1 = Math.atan2(st.b1, st.a1), h2 = Math.atan2(st.b2, st.a2);
      var dh = (h1 - h2) * 180 / Math.PI;
      while (dh > 180) dh -= 360;
      while (dh < -180) dh += 360;
      var dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh * Math.PI / 360);
      var Cs = Math.sqrt(C1 * C2);
      var SC = 1 + 0.045 * Cs, SH = 1 + 0.015 * Cs;
      var e94 = Math.sqrt(dL * dL + Math.pow(dC / SC, 2) + Math.pow(dH / SH, 2));

      /* CIEDE2000（kL=kC=kH=1） */
      var Cbar = (C1 + C2) / 2;
      var G = 0.5 * (1 - Math.sqrt(Math.pow(Cbar, 7) / (Math.pow(Cbar, 7) + Math.pow(25, 7))));
      var a1p = (1 + G) * st.a1, a2p = (1 + G) * st.a2;
      var C1p = Math.sqrt(a1p * a1p + st.b1 * st.b1), C2p = Math.sqrt(a2p * a2p + st.b2 * st.b2);
      function hp(a, b) {
        if (a === 0 && b === 0) return 0;
        var h = Math.atan2(b, a) * 180 / Math.PI;
        return h >= 0 ? h : h + 360;
      }
      var h1p = hp(a1p, st.b1), h2p = hp(a2p, st.b2);
      var dLp = st.L2 - st.L1, dCp = C2p - C1p;
      var dhp;
      if (C1p * C2p === 0) dhp = 0;
      else {
        dhp = h2p - h1p;
        if (dhp > 180) dhp -= 360;
        else if (dhp < -180) dhp += 360;
      }
      var dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(dhp * Math.PI / 360);
      var Lbp = (st.L1 + st.L2) / 2, Cbp = (C1p + C2p) / 2;
      var hbp;
      if (C1p * C2p === 0) hbp = h1p + h2p;
      else if (Math.abs(h1p - h2p) <= 180) hbp = (h1p + h2p) / 2;
      else if (h1p + h2p < 360) hbp = (h1p + h2p + 360) / 2;
      else hbp = (h1p + h2p - 360) / 2;
      var T = 1 - 0.17 * Math.cos((hbp - 30) * Math.PI / 180) + 0.24 * Math.cos(2 * hbp * Math.PI / 180)
        + 0.32 * Math.cos((3 * hbp + 6) * Math.PI / 180) - 0.20 * Math.cos((4 * hbp - 63) * Math.PI / 180);
      var dTheta = 30 * Math.exp(-Math.pow((hbp - 275) / 25, 2));
      var RC = Math.sqrt(Math.pow(Cbp, 7) / (Math.pow(Cbp, 7) + Math.pow(25, 7)));
      var SL = 1 + 0.015 * Math.pow(Lbp - 50, 2) / Math.sqrt(20 + Math.pow(Lbp - 50, 2));
      var SC2 = 1 + 0.045 * Cbp, SH2 = 1 + 0.015 * Cbp * T;
      var RT = -2 * RC * Math.sin(2 * dTheta * Math.PI / 180);
      var e00 = Math.sqrt(Math.pow(dLp / SL, 2) + Math.pow(dCp / SC2, 2) + Math.pow(dHp / SH2, 2)
        + RT * (dCp / SC2) * (dHp / SH2));

      c76.innerHTML = '<div class="k">ΔE*ab (1976)</div><div class="v">' + e76.toFixed(2) + '</div>';
      c94.innerHTML = '<div class="k">ΔE*94</div><div class="v">' + e94.toFixed(2) + '</div>';
      c00.innerHTML = '<div class="k">ΔE00</div><div class="v">' + e00.toFixed(2) + '</div>';
      var v = e00 < 1 ? '肉眼幾乎看不出來' : e00 < 2 ? '受過訓練才看得出來' : e00 < 5 ? '一般人看得出來' : '明顯色差，退貨級';
      cVerd.innerHTML = '<div class="k">ΔE00 判斷</div><div class="v" style="font-size:12.5px">' + v + '</div>';
    }

    CE.redraws = CE.redraws || [];
    CE.redraws.push(redraw);
    redraw();
  }

  /* ================================================================== *
   * 掛載
   * ================================================================== */
  var LABS = {
    chroma: labChroma,
    spectra: labSpectra,
    photo: labPhoto,
    mix: labMix,
    srgb: labSrgb,
    de: labDE
  };

  var TITLES = {
    photo: '光度學實驗室 · I → Φ → E',
    spectra: '頻譜加權實驗室 · 為什麼 100 W 紅外光不亮',
    mix: '混色實驗室 · 加法 vs 減法',
    chroma: 'CIE xy 色度圖實驗室 · 黑體軌跡與色溫',
    de: '色差實驗室 · ΔE76 / 94 / 00',
    srgb: 'sRGB → XYZ → Lab 逐步計算機'
  };

  /* 供驗收腳本檢查內部數學（不影響 UI） */
  CE._chroma = { inside: insideLocus, locus: LOCUS, cct: cctOf, mcCamy: mcCamy,
    cmf: function (l) { return [cmfX(l), cmfY(l), cmfZ(l)]; },
    bb: blackbodyXY, lab: rgbToLab, lab2rgb: labToRgb };

  CE.widgets = {
    mount: function (host, secId, ctx) {
      labCSS();
      var plan = (CE.widgets.plan || {})[secId] || [];
      if (!plan.length) return;
      plan.forEach(function (item) {
        var fn = LABS[item.lab];
        if (!fn) { if (window.console) console.warn('[labs] 未知的 lab:', item.lab); return; }
        var box = CE.el('div', 'widget');
        box.setAttribute('data-lab', item.lab);
        var head = CE.el('div', 'widgethead');
        head.innerHTML = '<span class="wt">🧪 ' + (item.title || TITLES[item.lab] || '互動實驗') + '</span>' +
          '<span class="wh">動手拖看看</span>';
        box.appendChild(head);
        var body = CE.el('div', 'widgetbody');
        box.appendChild(body);
        host.appendChild(box);              /* 先進 DOM，再渲染（canvas 才量得到寬度） */
        try { fn(body, item.opts || {}); }
        catch (e) {
          console.error('[labs]', item.lab, e);
          body.innerHTML = '<p class="note">互動元件載入失敗：' + CE.esc(e.message) + '</p>';
        }
      });
    }
  };
})();
