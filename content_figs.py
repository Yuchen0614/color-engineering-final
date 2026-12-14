# -*- coding: utf-8 -*-
"""色彩工程學 期末站 — 圖解（inline SVG，不依賴 canvas）
FIGS = { section_id: [block, ...] }  區塊 type: fig = {type:'fig', html:svg, cap:'圖 …'}
"""
import math

FIGS = {}

INK = "var(--fg-soft)"
MUT = "var(--muted)"
LIN = "var(--line-2)"
ACC = "var(--brand)"
BLU = "var(--def)"
RED = "var(--warn)"
AMB = "var(--ex)"
PUR = "var(--prac)"


def _svg(body, vb, title=None):
    t = ('<title>%s</title>' % title) if title else ''
    return ('<svg viewBox="%s" role="img" aria-label="圖解" xmlns="http://www.w3.org/2000/svg" '
            'style="width:100%%;height:auto;display:block;max-width:100%%">%s%s</svg>' % (vb, t, body))


def arrow_def(uid, color=None):
    c = color or LIN
    return ('<defs><marker id="%s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
            'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="%s"/></marker></defs>' % (uid, c))


# ══════════════════════ §1 ══════════════════════
def _fig_chain():
    boxes = [(18, 46, "光通量 Φ", "lm（流明）"), (278, 46, "光強度 I", "cd（燭光）"),
             (538, 46, "照度 E", "lx = lm/m²"), (278, 138, "輝度 L", "nit = cd/m²")]
    b = arrow_def("a11") + '<g font-size="12.5" fill="%s">' % INK
    for x, y, t1, t2 in boxes:
        b += ('<rect x="%d" y="%d" width="164" height="56" rx="10" fill="var(--panel)" stroke="%s" stroke-width="1.4"/>'
              % (x, y, LIN))
        b += ('<text x="%d" y="%d" text-anchor="middle" font-size="14" font-weight="700" fill="%s">%s</text>'
              % (x + 82, y + 24, INK, t1))
        b += ('<text x="%d" y="%d" text-anchor="middle" fill="%s">%s</text>' % (x + 82, y + 42, MUT, t2))
    # arrows
    b += ('<line x1="184" y1="74" x2="274" y2="74" stroke="%s" stroke-width="1.6" marker-end="url(#a11)"/>' % LIN)
    b += ('<text x="229" y="62" text-anchor="middle" fill="%s">÷ 4π</text>' % MUT)
    b += ('<text x="229" y="92" text-anchor="middle" fill="%s">（等向光源）</text>' % MUT)
    b += ('<line x1="444" y1="74" x2="534" y2="74" stroke="%s" stroke-width="1.6" marker-end="url(#a11)"/>' % LIN)
    b += ('<text x="489" y="62" text-anchor="middle" fill="%s">÷ d²</text>' % MUT)
    b += ('<text x="489" y="92" text-anchor="middle" fill="%s">（平方反比）</text>' % MUT)
    b += ('<line x1="360" y1="136" x2="360" y2="106" stroke="%s" stroke-width="1.6" marker-end="url(#a11)"/>' % LIN)
    b += ('<text x="368" y="126" fill="%s">I₀ = L·A（朗伯、法線方向）</text>' % MUT)
    b += ('</g>')
    return _svg(b, "0 0 720 214", "光度學四個量的換算鏈")


def _fig_solidangle():
    cx, cy, R = 250, 118, 96
    b = '<g fill="%s" font-size="12.5">' % INK
    b += '<circle cx="%d" cy="%d" r="%d" fill="none" stroke="%s" stroke-width="1.6"/>' % (cx, cy, R, LIN)
    # cone half angle 32°
    a = math.radians(32)
    x1, y1 = cx + R * math.cos(a), cy + R * math.sin(a)
    x2, y2 = cx, cy - R
    b += ('<path d="M%d,%d L%.1f,%.1f A%d,%d 0 0,0 %d,%d Z" fill="%s" fill-opacity=".10" stroke="none"/>'
          % (cx, cy, x1, y1, R, R, x2, y2, ACC))
    b += ('<line x1="%d" y1="%d" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.3"/>' % (cx, cy, x1, y1, ACC))
    b += ('<line x1="%d" y1="%d" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.3"/>' % (cx, cy, x2, y2, ACC))
    b += '<circle cx="%d" cy="%d" r="3.2" fill="%s"/>' % (cx, cy, INK)
    b += '<path d="M %d,%d A 34,34 0 0,0 %.1f,%.1f" fill="none" stroke="%s" stroke-width="1.2"/>' % (
        cx + 34, cy, cx + 34 * math.cos(a), cy + 34 * math.sin(a), MUT)
    b += '<text x="%d" y="%d" fill="%s">α</text>' % (cx + 40, cy + 22, MUT)
    b += '<text x="%d" y="%d" text-anchor="middle" fill="%s">立體角 Ω = 2π(1 − cos α)</text>' % (cx, 244, INK)
    # right side notes
    b += '<text x="392" y="70" fill="%s">整顆球：α = 180°，Ω = 4π ≈ 12.57 sr</text>' % INK
    b += '<text x="392" y="96" fill="%s">半角 60°（光束角 120°）：Ω = 2π(1−cos60°) = 3.14 sr</text>' % INK
    b += '<text x="392" y="122" fill="%s">半角 30°：Ω = 2π(1−cos30°) = 0.84 sr</text>' % INK
    b += '<text x="392" y="160" fill="%s">Φ = I · Ω，光束越窄，同樣 I 能擠出的總通量越少</text>' % MUT
    b += '<text x="392" y="186" fill="%s">但同樣瓦數的燈，把光集中在 Ω 內 → 正下方照度更大</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 262", "立體角與圓錐")


def _fig_inverse():
    sx, sy = 60, 130
    b = '<g font-size="12.5" fill="%s">' % INK
    halo = 'style="paint-order:stroke;stroke:var(--panel);stroke-width:4px"'
    # cone
    b += '<line x1="%d" y1="%d" x2="640" y2="40" stroke="%s" stroke-width="1.4" stroke-dasharray="6 4"/>' % (sx, sy, LIN)
    b += '<line x1="%d" y1="%d" x2="640" y2="220" stroke="%s" stroke-width="1.4" stroke-dasharray="6 4"/>' % (sx, sy, LIN)
    b += '<circle cx="%d" cy="%d" r="6" fill="%s"/>' % (sx, sy, AMB)
    b += '<text x="%d" y="%d" fill="%s" %s>點光源 Φ</text>' % (sx - 6, sy + 26, MUT, halo)
    cols = [(220, ACC, "1", 25, "1 m"), (390, BLU, "2", 50, "2 m"), (570, PUR, "3", 78, "3 m")]
    for x, col, n, h, dlab in cols:
        b += '<rect x="%d" y="%d" width="14" height="%d" fill="%s" fill-opacity=".22" stroke="%s"/>' % (x, sy - h, 2 * h, col, col)
        b += '<text x="%d" y="%d" text-anchor="middle" fill="%s" font-weight="700" %s>d = %s</text>' % (x + 7, sy - h - 12, col, halo, dlab)
        b += '<text x="%d" y="%d" text-anchor="middle" fill="%s" %s>面積 %d m²</text>' % (x + 7, sy + h + 20, MUT, halo, int(n) ** 2)
        b += '<text x="%d" y="%d" text-anchor="middle" fill="%s" %s>照度 ×1/%d</text>' % (x + 7, sy + h + 38, col, halo, int(n) ** 2)
    b += '<text x="20" y="252" fill="%s">同樣的光通量攤在球面上：距離變 n 倍 → 球面積變 n² 倍 → 照度剩 1/n²</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 262", "平方反比")


def _fig_cos4():
    b = arrow_def("a14")
    b += '<g font-size="12.5" fill="%s">' % INK
    # source plate at top
    b += '<rect x="300" y="34" width="120" height="10" rx="3" fill="%s" fill-opacity=".25" stroke="%s"/>' % (ACC, ACC)
    b += '<text x="360" y="24" text-anchor="middle" fill="%s">朗伯光源（面積 A、亮度 L）</text>' % INK
    # ground line
    b += '<line x1="120" y1="250" x2="640" y2="250" stroke="%s" stroke-width="1.4"/>' % LIN
    b += '<text x="128" y="266" fill="%s">被照平面（桌面）</text>' % MUT
    # vertical
    b += '<line x1="360" y1="44" x2="360" y2="250" stroke="%s" stroke-dasharray="5 4" stroke-width="1.2"/>' % MUT
    b += '<text x="368" y="180" fill="%s">D</text>' % MUT
    # oblique line
    b += '<line x1="360" y1="44" x2="560" y2="250" stroke="%s" stroke-width="1.6" marker-end="url(#a14)"/>' % ACC
    b += '<text x="470" y="150" fill="%s" transform="rotate(46 470 150)">d′ = D / cos θ</text>' % ACC
    # theta arc
    b += '<path d="M 360,110 A 66,66 0 0,1 407,90" fill="none" stroke="%s" stroke-width="1.2"/>' % MUT
    b += '<text x="372" y="106" fill="%s">θ</text>' % MUT
    b += '<circle cx="360" cy="252" r="3.4" fill="%s"/>' % INK
    b += '<circle cx="560" cy="252" r="3.4" fill="%s"/>' % ACC
    b += '<text x="566" y="244" fill="%s">P</text>' % ACC
    # right list of 4 cos
    b += '<text x="600" y="70" fill="%s">4 個 cos：</text>' % MUT
    b += '<text x="600" y="90" fill="%s">① 光源本身</text>' % INK
    b += '<text x="600" y="108" fill="%s">②③ 距離² </text>' % INK
    b += '<text x="600" y="126" fill="%s">④ 斜射</text>' % INK
    b += '<text x="600" y="150" fill="%s" font-weight="700">→ cos⁴θ</text>' % ACC
    b += '<text x="20" y="292" fill="%s">E_θ = (L·A / D²) · cos⁴θ：θ 一拉大，距離變長（cos²）、斜射（cos）、光源朗伯（cos）三個效應一起掉</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 306", "朗伯光源的 cos⁴ 幾何")


FIGS["s1"] = [
    {"type": "h3", "text": "圖解：把 §1 的四個量與幾何畫出來"},
    {"type": "p", "html": "四張圖分別對應上面的四件事：換算鏈、立體角、平方反比、cos⁴。看圖記得住，就算公式忘了一行也能推回來。"},
    {"type": "fig", "html": _fig_chain(),
     "cap": "圖 1-1　四個量的換算鏈。左→右是「量」的換算，箭頭上方是除什麼、下方是前提條件。Φ、I、E、L 的單位千萬不要混。"},
    {"type": "fig", "html": _fig_solidangle(),
     "cap": "圖 1-2　立體角。半角 α 越大，圓錐張開的立體角越大（最大 4π）。Φ = I·Ω：同一個 I，光束越窄總通量越少。"},
    {"type": "fig", "html": _fig_inverse(),
     "cap": "圖 1-3　平方反比。同樣的 Φ 攤在 r 的球面上，面積 4πr² 與 r² 成正比，所以照度掉 1/r²。"},
    {"type": "fig", "html": _fig_cos4(),
     "cap": "圖 1-4　cos⁴ 的幾何。斜著看一點 P：距離變長 D/cosθ（平方 → 2 個 cos）、接收面斜射（1 個 cos）、光源是朗伯（1 個 cos）。"},
]

# ══════════════════════ §2 ══════════════════════
def _fig_eye():
    cx, cy, R = 300, 150, 104
    b = '<g font-size="12.5" fill="%s">' % INK
    b += '<circle cx="%d" cy="%d" r="%d" fill="var(--panel)" stroke="%s" stroke-width="2"/>' % (cx, cy, R, LIN)
    # cornea bulge on left
    b += ('<path d="M %d,%d Q %d,%d %d,%d" fill="none" stroke="%s" stroke-width="3"/>'
          % (cx - 92, cy - 48, cx - 140, cy, cx - 92, cy + 48, BLU))
    b += '<text x="%d" y="%d" fill="%s" font-weight="700">角膜</text>' % (cx - 214, cy - 104, BLU)
    b += '<text x="%d" y="%d" fill="%s">1.376（主要屈光面）</text>' % (cx - 230, cy - 86, MUT)
    # lens
    b += ('<ellipse cx="%d" cy="%d" rx="14" ry="42" fill="%s" fill-opacity=".18" stroke="%s" stroke-width="1.8"/>'
          % (cx - 66, cy, ACC, ACC))
    b += '<text x="%d" y="%d" fill="%s" font-weight="700">水晶體</text>' % (cx - 108, cy + 78, ACC)
    b += '<text x="%d" y="%d" fill="%s">1.4085・睫狀肌調焦</text>' % (cx - 140, cy + 96, MUT)
    # iris
    b += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="3"/>' % (cx - 80, cy - 52, cx - 80, cy - 22, AMB)
    b += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="3"/>' % (cx - 80, cy + 22, cx - 80, cy + 52, AMB)
    b += '<text x="%d" y="%d" fill="%s" font-weight="700" text-anchor="end">虹膜／瞳孔</text>' % (cx - 90, cy - 66, AMB)
    # retina arc
    b += ('<path d="M %d,%d A %d,%d 0 0,0 %d,%d" fill="none" stroke="%s" stroke-width="3"/>'
          % (cx + 62, cy - 84, 104, 104, cx + 62, cy + 84, RED))
    b += '<text x="%d" y="%d" fill="%s" font-weight="700">視網膜</text>' % (cx + 40, cy - 104, RED)
    b += '<text x="%d" y="%d" fill="%s">0.3 mm・錐狀 700 萬／桿狀 1 億</text>' % (cx - 40, cy - 132, MUT)
    # fovea
    b += '<circle cx="%d" cy="%d" r="4.5" fill="%s"/>' % (cx + 96, cy, RED)
    b += '<text x="%d" y="%d" fill="%s" font-weight="700">中央窩</text>' % (cx + 112, cy + 4, RED)
    b += '<text x="%d" y="%d" fill="%s">全是錐狀 → 最敏銳</text>' % (cx + 112, cy + 22, MUT)
    # optic nerve
    b += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="12" stroke-linecap="round"/>' % (
        cx + 96, cy + 40, cx + 150, cy + 84, LIN)
    b += '<text x="%d" y="%d" fill="%s">視神經／盲點</text>' % (cx + 110, cy + 110, MUT)
    b += '</g>'
    return _svg(b, "0 0 700 330", "眼球構造簡圖")


FIGS["s2"] = [
    {"type": "h3", "text": "圖解：眼球構造一次看"},
    {"type": "p", "html": "重點只有四個：角膜出大部分屈光力、水晶體負責調焦、視網膜上有兩種感光細胞、中央窩全是錐狀。"},
    {"type": "fig", "html": _fig_eye(),
     "cap": "圖 2-1　眼球構造示意（不按比例）。光從左邊進來 → 角膜 → 瞳孔 → 水晶體 → 視網膜成像。視神經出口沒有感光細胞，就是盲點。"},
]

# ══════════════════════ §3 ══════════════════════
def _fig_additive():
    b = '<g font-size="12.5">'
    b += '<rect x="10" y="8" width="330" height="250" rx="12" fill="var(--panel)" stroke="%s"/>' % LIN
    b += '<rect x="16" y="40" width="318" height="212" rx="9" fill="#0a0d14"/>'
    b += '<text x="24" y="32" fill="%s" font-weight="700">加法混色（光）</text>' % INK
    cs = [(140, 130), (216, 130), (178, 190)]
    cols = ["#ff2d2d", "#22c55e", "#2f6bff"]
    for (x, y), c in zip(cs, cols):
        b += ('<circle cx="%d" cy="%d" r="62" fill="%s" style="mix-blend-mode:screen" fill-opacity=".95"/>'
              % (x, y, c))
    lab = [(94, 186, "R"), (268, 186, "B"), (178, 62, "G"),
           (178, 132, "R+G=Y"), (140, 216, "R+B=M"), (222, 216, "G+B=C"), (178, 176, "W")]
    for x, y, t in lab:
        b += '<text x="%d" y="%d" text-anchor="middle" fill="#fff" font-weight="700" style="paint-order:stroke;stroke:#00000066;stroke-width:3px">%s</text>' % (x, y, t)
    # subtractive panel
    b += '<rect x="360" y="8" width="350" height="250" rx="12" fill="var(--panel)" stroke="%s"/>' % LIN
    b += '<text x="374" y="32" fill="%s" font-weight="700">減法混色（色料／濾光片）</text>' % INK
    b += '<rect x="366" y="40" width="338" height="212" rx="9" fill="#ffffff"/>'
    cs2 = [(490, 130), (566, 130), (528, 190)]
    cols2 = ["#00d5e6", "#ff2fd0", "#ffe033"]
    for (x, y), c in zip(cs2, cols2):
        b += ('<circle cx="%d" cy="%d" r="62" fill="%s" style="mix-blend-mode:multiply" fill-opacity=".9"/>'
              % (x, y, c))
    lab2 = [(452, 214, "C"), (604, 214, "Y"), (528, 60, "M"),
            (528, 132, "C+M=藍"), (490, 222, "C+Y=綠"), (566, 222, "M+Y=紅"), (528, 176, "K")]
    for x, y, t in lab2:
        b += '<text x="%d" y="%d" text-anchor="middle" fill="#fff" font-weight="700" style="paint-order:stroke;stroke:#00000066;stroke-width:3px">%s</text>' % (x, y, t)
    b += '</g>'
    return _svg(b, "0 0 720 268", "加法與減法混色")


def _fig_metamer():
    b = '<g font-size="12.5" fill="%s">' % INK
    # axis helper
    def axis(x0, y0, w, h, title):
        s = '<rect x="%d" y="%d" width="%d" height="%d" rx="10" fill="var(--panel)" stroke="%s"/>' % (x0, y0, w, h, LIN)
        s += '<text x="%d" y="%d" fill="%s" font-weight="700">%s</text>' % (x0 + 12, y0 + 22, INK, title)
        s += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s"/>' % (x0 + 20, y0 + h - 26, x0 + w - 16, y0 + h - 26, LIN)
        s += '<text x="%d" y="%d" fill="%s">400</text>' % (x0 + 20, y0 + h - 8, MUT)
        s += '<text x="%d" y="%d" fill="%s" text-anchor="end">700 nm</text>' % (x0 + w - 16, y0 + h - 8, MUT)
        return s
    b += axis(14, 10, 330, 200, "螢幕黃：R+G 兩個尖峰")
    b += axis(372, 10, 330, 200, "鈉燈黃：589 nm 一根")
    # peaks
    def nm(x0, w):  # 400..700 mapping
        return lambda lam: x0 + (lam - 400) / 300.0 * (w - 36)

    X = nm(14, 330)
    base = 10 + 200 - 26
    b += '<path d="M %.1f,%d L %.1f,%d L %.1f,%d L %.1f,%d L %.1f,%d L %.1f,%d L %.1f,%d" fill="none" stroke="%s" stroke-width="2"/>' % (
        X(440), base, X(520), base, X(530), base - 120, X(540), base, X(620), base, X(630), base - 120, X(640), base, ACC)
    b += '<text x="%.1f" y="%d" fill="%s" font-size="11">530</text>' % (X(530), base - 128, MUT)
    b += '<text x="%.1f" y="%d" fill="%s" font-size="11">630</text>' % (X(630), base - 128, MUT)
    X2 = nm(372, 330)
    b += '<path d="M %.1f,%d L %.1f,%d L %.1f,%d L %.1f,%d L %.1f,%d" fill="none" stroke="%s" stroke-width="2"/>' % (
        X2(560), base, X2(589), base - 120, X2(618), base, X2(560), base, X2(560), base, AMB)
    b += '<text x="%.1f" y="%d" fill="%s" font-size="11" text-anchor="middle">589</text>' % (X2(589), base - 128, MUT)
    b += '<text x="20" y="238" fill="%s">兩條光譜差很多，但乘上 x̄ ȳ z̄ 積分後三刺激值相同 → 人眼看起來一樣（同色異譜）</text>' % INK
    b += '</g>'
    return _svg(b, "0 0 720 252", "同色異譜：螢幕黃與單色黃")


FIGS["s3"] = [
    {"type": "h3", "text": "圖解：混色與同色異譜"},
    {"type": "p", "html": "加法混色是「光疊上去」（螢幕、投影機），減法混色是「減掉某些波長」（印刷、濾鏡）。兩張圖放一起看最清楚為什麼螢幕的黃不等於顏料的黃。"},
    {"type": "fig", "html": _fig_additive(),
     "cap": "圖 3-1　加法 vs 減法。左：R+G=黃、G+B=青、R+B=洋紅，三個相加＝白。右：C、M、Y 疊起來越來越暗，全部疊滿＝黑。"},
    {"type": "fig", "html": _fig_metamer(),
     "cap": "圖 3-2　同色異譜。螢幕黃是兩個峰、鈉燈黃是一根線，光譜完全不同，但三刺激值一樣。"},
]

# ══════════════════════ §4 ══════════════════════
def _fig_huewheel():
    cx, cy, R = 240, 170, 120
    hues = [("R", 0, "#e03131"), ("YR", 36, "#f08c00"), ("Y", 72, "#e6c200"), ("GY", 108, "#82c91e"),
            ("G", 144, "#2f9e44"), ("BG", 180, "#12b886"), ("B", 216, "#1c7ed6"), ("PB", 252, "#5f3dc4"),
            ("P", 288, "#ae3ec9"), ("RP", 324, "#d6336c")]
    b = '<g font-size="12.5" fill="%s">' % INK
    b += '<circle cx="%d" cy="%d" r="%d" fill="none" stroke="%s" stroke-width="1.4"/>' % (cx, cy, R, LIN)
    b += '<circle cx="%d" cy="%d" r="%d" fill="none" stroke="%s" stroke-dasharray="3 5"/>' % (cx, cy, int(R * .5), LIN)
    for name, deg, col in hues:
        a = math.radians(deg - 90)
        x, y = cx + R * math.cos(a), cy + R * math.sin(a)
        b += '<circle cx="%.1f" cy="%.1f" r="9" fill="%s" stroke="var(--panel)" stroke-width="2"/>' % (x, y, col)
        xt, yt = cx + (R + 26) * math.cos(a), cy + (R + 26) * math.sin(a)
        b += '<text x="%.1f" y="%.1f" text-anchor="middle" font-weight="700">%s</text>' % (xt, yt + 4, name)
        if name in ("R", "Y", "G", "B", "P"):
            b += '<text x="%.1f" y="%.1f" text-anchor="middle" fill="%s" font-size="11">5%s</text>' % (
                cx + (R - 44) * math.cos(a), cy + (R - 44) * math.sin(a) + 4, MUT, name)
    b += '<text x="%d" y="%d" text-anchor="middle" fill="%s">10 色相（5 主色 + 5 中間色）</text>' % (cx, 344, INK)
    b += '<text x="470" y="60" fill="%s">每個色相再分 10 等分（1R…10R）</text>' % INK
    b += '<text x="470" y="84" fill="%s">→ 整圈 100 個色相</text>' % INK
    b += '<text x="470" y="116" fill="%s">編號「5」在色相正中央：5R 就是純紅的代表</text>' % INK
    b += '<text x="470" y="152" fill="%s">常用簡化：</text>' % MUT
    b += '<text x="470" y="174" fill="%s">只用 5、10 → 20 色相環</text>' % INK
    b += '<text x="470" y="196" fill="%s">用 2.5、5、7.5、10 → 40 色相環（JIS 色票）</text>' % INK
    b += '</g>'
    return _svg(b, "0 0 720 360", "Munsell 10 色相環")


def _fig_munsell_tree():
    b = '<g font-size="12.5" fill="%s">' % INK
    ax_x, top, bot = 360, 30, 330
    b += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1.6"/>' % (ax_x, top, ax_x, bot, LIN)
    for i, v in enumerate([10, 8, 6, 4, 2, 0]):
        y = top + (bot - top) * i / 5.0
        b += '<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="%s"/>' % (ax_x - 5, y, ax_x + 5, y, LIN)
        b += '<text x="%d" y="%.1f" fill="%s" font-size="11" text-anchor="end">%d</text>' % (ax_x - 10, y + 4, MUT, v)
    b += '<text x="%d" y="%d" fill="%s" text-anchor="middle">明度 V</text>' % (ax_x, top - 12, MUT)
    # branches: (label, y-v, half-length, color, side)
    br = [("5R", 6.0, 250, "#e03131", 1), ("5YR", 7.0, 170, "#f08c00", 1), ("5Y", 8.0, 180, "#e6c200", 1),
          ("5GY", 7.5, 120, "#82c91e", -1), ("5G", 6.0, 120, "#2f9e44", -1), ("5BG", 5.0, 110, "#12b886", -1),
          ("5B", 4.5, 110, "#1c7ed6", 1), ("5PB", 3.5, 110, "#5f3dc4", -1), ("5P", 5.0, 170, "#ae3ec9", 1),
          ("5RP", 5.5, 200, "#d6336c", 1)]
    for name, v, L, col, side in br:
        y = top + (bot - top) * (10 - v) / 10.0
        x2 = ax_x + side * L
        b += '<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="%s" stroke-width="7" stroke-linecap="round" stroke-opacity=".55"/>' % (
            ax_x, y, x2, y, col)
        b += '<text x="%d" y="%.1f" fill="%s" font-size="11" text-anchor="middle">%s</text>' % (
            x2 + side * 16, y + 4, MUT, name)
    b += '<text x="20" y="360" fill="%s">每個色相能到的最高彩度不同（紅到 /14、某些藍綠只到 /8 左右）→ 外形凹凸，像一棵不對稱的樹</text>' % INK
    b += '</g>'
    return _svg(b, "0 0 720 376", "Munsell 色立體（Color Tree）")


FIGS["s4"] = [
    {"type": "h3", "text": "圖解：色相環與色立體"},
    {"type": "p", "html": "色相環是二維的（看不出明度），Munsell 把色彩排進三維空間才叫色立體。記這兩個圖，Munsell 那一節的標記法就不用死背。"},
    {"type": "fig", "html": _fig_huewheel(),
     "cap": "圖 4-1　Munsell 的 10 個基本色相。編號 5 在每個色相正中間，所以 5R 是純紅的代表、7.5R 就往 YR 偏。"},
    {"type": "fig", "html": _fig_munsell_tree(),
     "cap": "圖 4-2　Munsell 色立體（不對稱的 Color Tree）。縱軸是明度，樹枝長度是該色相能到的最高彩度；紅色最長、藍綠最短。"},
]

# ══════════════════════ §5 ══════════════════════
LOCUS = [(380, 0.1741, 0.0050), (450, 0.1566, 0.0177), (470, 0.1241, 0.0578), (480, 0.0913, 0.1327),
         (490, 0.0454, 0.2950), (500, 0.0082, 0.5384), (510, 0.0139, 0.7502), (520, 0.0743, 0.8338),
         (530, 0.1547, 0.8059), (540, 0.2296, 0.7543), (550, 0.3016, 0.6923), (560, 0.3731, 0.6245),
         (570, 0.4441, 0.5547), (580, 0.5125, 0.4866), (590, 0.5752, 0.4242), (600, 0.6270, 0.3725),
         (610, 0.6658, 0.3340), (620, 0.6915, 0.3083), (630, 0.7079, 0.2920), (640, 0.7190, 0.2809),
         (650, 0.7256, 0.2744), (700, 0.7347, 0.2653)]


def _xy_map(x0, y0, w, h, xmax=0.8, ymax=0.9):
    def f(x, y):
        return x0 + (x / xmax) * w, y0 + h - (y / ymax) * h
    return f


def _locus_path(f):
    pts = [f(x, y) for _, x, y in LOCUS]
    d = "M %.1f,%.1f" % pts[0]
    for p in pts[1:]:
        d += " L %.1f,%.1f" % p
    d += " Z"  # close along purple boundary
    return d


def _fig_chroma_geo():
    f = _xy_map(50, 26, 420, 400)
    b = '<g font-size="12.5" fill="%s">' % INK
    b += '<path d="%s" fill="%s" fill-opacity=".12" stroke="%s" stroke-width="1.6"/>' % (_locus_path(f), ACC, ACC)
    # axes
    b += '<line x1="50" y1="426" x2="490" y2="426" stroke="%s"/>' % LIN
    b += '<line x1="50" y1="26" x2="50" y2="426" stroke="%s"/>' % LIN
    b += '<text x="492" y="440" fill="%s" font-size="11">x</text>' % MUT
    b += '<text x="34" y="30" fill="%s" font-size="11">y</text>' % MUT
    # white point E
    wx, wy = f(1 / 3, 1 / 3)
    # sample and spectral intersection (collinear)
    sx_, sy_ = f(0.45, 0.37)
    lx, ly = f(0.59, 0.41)
    b += '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.4" stroke-dasharray="5 3"/>' % (
        wx, wy, lx, ly, MUT)
    b += '<circle cx="%.1f" cy="%.1f" r="4.5" fill="%s"/>' % (wx, wy, INK)
    b += '<text x="%.1f" y="%.1f" fill="%s" font-size="11">白點 (1/3, 1/3)</text>' % (wx - 10, wy + 20, INK)
    b += '<circle cx="%.1f" cy="%.1f" r="5" fill="%s"/>' % (sx_, sy_, AMB)
    b += '<text x="%.1f" y="%.1f" fill="%s" font-weight="700" font-size="11" text-anchor="end">樣本 (0.45, 0.37)</text>' % (sx_ - 8, sy_ - 12, AMB)
    b += '<circle cx="%.1f" cy="%.1f" r="5" fill="%s"/>' % (lx, ly, RED)
    b += '<text x="%.1f" y="%.1f" fill="%s" font-weight="700" font-size="11">光譜軌跡 λd</text>' % (lx + 12, ly - 10, RED)
    b += '<text x="%.1f" y="%.1f" fill="%s" font-size="11">(0.59, 0.41)</text>' % (lx + 12, ly + 8, MUT)
    b += '<text x="%.1f" y="%.1f" fill="%s" font-size="11">p_e = WP / WL = 0.50</text>' % (wx + 96, wy + 60, ACC)
    b += '<text x="540" y="70" fill="%s" font-weight="700">怎麼讀</text>' % INK
    lines = ["1. 白點 W 畫過樣本 P", "2. 延長交光譜軌跡於 L", "3. L 對應的波長就是主波長 λd",
             "4. 純度 p_e = WP / WL（50%）", "", "白點上 p_e = 0（白）", "光譜軌跡上 p_e = 1（最飽和）"]
    for i, t in enumerate(lines):
        b += '<text x="540" y="%d" fill="%s">%s</text>' % (96 + i * 22, INK if i < 4 else MUT, t)
    b += '<text x="20" y="470" fill="%s" font-size="11">示意圖（光譜軌跡用 CIE 1931 標準值簡化描點），交點在黃橘區約 595 nm</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 484", "主波長與色純度")


def _fig_lever():
    b = '<g font-size="12.5" fill="%s">' % INK
    A = (90, 120); B = (630, 120); M = (420, 120)
    b += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="3"/>' % (A[0], A[1], B[0], B[1], LIN)
    for (x, y), lbl, col, dy in [(A, "色 1（S₁）", BLU, -16), (B, "色 2（S₂）", AMB, -16), (M, "混合色", ACC, 34)]:
        b += '<circle cx="%d" cy="%d" r="8" fill="%s"/>' % (x, y, col)
        b += '<text x="%d" y="%d" text-anchor="middle" fill="%s" font-weight="700">%s</text>' % (x, y + dy, col, lbl)
    b += '<text x="%d" y="%d" text-anchor="middle" fill="%s" font-size="11">S₁ : S₂ = 3 : 1 → 混色點靠近色 2</text>' % (360, 188, MUT)
    b += '<text x="360" y="236" text-anchor="middle" font-weight="700">x_mix = (S₁x₁ + S₂x₂) / (S₁ + S₂)</text>'
    b += '<text x="360" y="262" text-anchor="middle" fill="%s">權重用 S = X + Y + Z，不是亮度 Y</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 280", "色度圖上的混色與槓桿定律")


FIGS["s5"] = [
    {"type": "h3", "text": "圖解：混色槓桿與主波長"},
    {"type": "p", "html": "色度圖上有兩件事一定要會看：兩色混色的落點（連線＋槓桿），以及怎麼從樣本點讀出主波長與純度。"},
    {"type": "fig", "html": _fig_lever(),
     "cap": "圖 5-1　槓桿定律。兩色混合的色度一定落在連線上，距端點的遠近跟各自的 S（不是亮度 Y）成反比。"},
    {"type": "fig", "html": _fig_chroma_geo(),
     "cap": "圖 5-2　主波長與色純度。白點 → 樣本 → 光譜軌跡三點共線；純度 = 樣本離白點多遠／整段多長。這個例子的 p_e = 0.50。"},
]

# ══════════════════════ §6 ══════════════════════
def _fig_Lcurve():
    x0, y0, w, h = 70, 30, 420, 320

    def f(t, L):
        return x0 + t * w, y0 + h - (L / 100.0) * h
    b = '<g font-size="12.5" fill="%s">' % INK
    b += '<rect x="%d" y="%d" width="%d" height="%d" fill="none" stroke="%s"/>' % (x0, y0, w, h, LIN)
    # axes ticks
    for i in range(0, 6):
        t = i / 5.0
        X, _ = f(t, 0)
        b += '<text x="%.1f" y="%d" text-anchor="middle" fill="%s" font-size="11">%.1f</text>' % (X, y0 + h + 18, MUT, t)
    for L in range(0, 101, 20):
        _, Y = f(0, L)
        b += '<text x="%d" y="%.1f" text-anchor="end" fill="%s" font-size="11">%d</text>' % (x0 - 8, Y + 4, MUT, L)
    b += '<text x="%d" y="%d" text-anchor="middle" fill="%s">Y / Yn</text>' % (x0 + w // 2, y0 + h + 40, MUT)
    b += '<text x="%d" y="%d" fill="%s" font-size="11">L*</text>' % (x0 - 30, y0 - 8, MUT)
    # linear segment 0 .. 0.008856  (L = 903.3 t)
    t_j = 0.008856
    L_j = 116 * t_j ** (1 / 3) - 16
    pts = [f(0, 0), f(t_j, L_j)]
    b += '<path d="M %.1f,%.1f L %.1f,%.1f" fill="none" stroke="%s" stroke-width="2.4"/>' % (pts[0][0], pts[0][1], pts[1][0], pts[1][1], AMB)
    # cube root segment
    seg = []
    for i in range(1, 201):
        t = t_j + (1 - t_j) * i / 200.0
        L = 116 * t ** (1 / 3) - 16
        seg.append(f(t, L))
    d = "M %.1f,%.1f " % seg[0] + " ".join("L %.1f,%.1f" % p for p in seg[1:])
    b += '<path d="%s" fill="none" stroke="%s" stroke-width="2.4"/>' % (d, ACC)
    jx, jy = f(t_j, L_j)
    b += '<circle cx="%.1f" cy="%.1f" r="5" fill="%s"/>' % (jx, jy, RED)
    b += '<text x="%.1f" y="%.1f" fill="%s" font-size="11">接點 0.008856 → L* = 8</text>' % (jx + 16, jy - 12, RED)
    # sample points
    for t, lab in [(0.2, "Y=20 → L*=51.8"), (0.005, "Y=0.5 → L*=4.5")]:
        L = 116 * t ** (1 / 3) - 16 if t >= t_j else 903.3 * t
        X, Y = f(t, L)
        b += '<circle cx="%.1f" cy="%.1f" r="4" fill="%s"/>' % (X, Y, INK)
        b += '<text x="%.1f" y="%.1f" fill="%s" font-size="11">%s</text>' % (X + 14, Y + (-12 if t >= 0.05 else 18), INK, lab)
    b += '<text x="530" y="70" fill="%s" font-weight="700">兩段式</text>' % INK
    b += '<text x="530" y="96" fill="%s">f(t) = t^(1/3)　t ≥ 0.008856</text>' % INK
    b += '<text x="530" y="120" fill="%s">f(t) = 7.787t + 16/116　t &lt; 0.008856</text>' % INK
    b += '<text x="530" y="156" fill="%s">接點上兩段的值與斜率都連續：</text>' % MUT
    b += '<text x="530" y="178" fill="%s">116 × 0.2069 − 16 = 8.0</text>' % MUT
    b += '<text x="530" y="200" fill="%s">903.3 × 0.008856 = 8.0</text>' % MUT
    b += '<text x="530" y="236" fill="%s">暗部改線性 → 避免立方根在 0 附近</text>' % MUT
    b += '<text x="530" y="256" fill="%s">斜率無限大、一點雜訊就爆掉</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 760 410", "L* 與 Y/Yn 的曲線")


def _fig_labaxes():
    b = '<g font-size="12.5" fill="%s">' % INK
    ox, oy = 360, 200
    b += '<line x1="%d" y1="%d" x2="%d" y2="40" stroke="%s" stroke-width="1.8" marker-end="url(#a62)"/>' % (ox, oy, ox, LIN)
    b += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1.8" marker-end="url(#a62)"/>' % (ox, oy, ox + 240, oy, LIN)
    b += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1.8" marker-end="url(#a62)"/>' % (ox, oy, ox - 170, oy + 110, LIN)
    b += '<text x="%d" y="34" text-anchor="middle" font-weight="700">L*（+ 白 / − 黑）</text>' % ox
    b += '<text x="%d" y="%d" font-weight="700" fill="%s">+a* 紅</text>' % (ox + 180, oy - 12, RED)
    b += '<text x="%d" y="%d" font-weight="700" fill="%s">−a* 綠</text>' % (ox - 190, oy + 132, ACC)
    b += '<text x="%d" y="%d" font-weight="700" fill="%s">+b* 黃</text>' % (ox - 130, oy - 24, AMB)
    b += '<text x="%d" y="%d" font-weight="700" fill="%s">−b* 藍</text>' % (ox + 60, oy + 108, BLU)
    b += '<circle cx="%d" cy="%d" r="4.5" fill="%s"/><text x="%d" y="%d" fill="%s" font-size="11">原點：a*=b*=0（灰）</text>' % (
        ox, oy, INK, ox + 10, oy + 22, MUT)
    b += '<text x="30" y="352" fill="%s">L* 0（黑）～100（白）；a* 管紅綠、b* 管黃藍；C* = √(a*²+b*²) 是到軸的距離，h 是角度</text>' % MUT
    b += '</g>'
    return _svg(arrow_def("a62") + b, "0 0 720 370", "L*a*b* 的三個軸")


FIGS["s6"] = [
    {"type": "h3", "text": "圖解：L* 曲線與 Lab 的三個軸"},
    {"type": "p", "html": "這兩張圖解釋了 §6 最難懂的兩個地方：為什麼要分兩段（左圖的紅色接點）與 a*、b* 的方向（右圖）。"},
    {"type": "fig", "html": _fig_Lcurve(),
     "cap": "圖 6-1　L* 對 Y/Yn。紅色接點 (0.008856, L*=8) 以下改用線性段，所以很暗的時候 L* 掉得比立方根慢。"},
    {"type": "fig", "html": _fig_labaxes(),
     "cap": "圖 6-2　Lab 的三個軸。L* 上下（黑↔白）、a* 左右（綠↔紅）、b* 進出畫面（藍↔黃）。灰色就是原點。"},
]

# ══════════════════════ §7 ══════════════════════
def _fig_gamma():
    x0, y0, w, h = 74, 30, 400, 320

    def f(x, y):
        return x0 + x * w, y0 + h - y * h
    b = '<g font-size="12.5" fill="%s">' % INK
    b += '<rect x="%d" y="%d" width="%d" height="%d" fill="none" stroke="%s"/>' % (x0, y0, w, h, LIN)
    for i in range(0, 6):
        t = i / 5.0
        X, _ = f(t, 0)
        b += '<text x="%.1f" y="%d" text-anchor="middle" fill="%s" font-size="11">%.1f</text>' % (X, y0 + h + 18, MUT, t)
        _, Y = f(0, t)
        b += '<text x="%d" y="%.1f" text-anchor="end" fill="%s" font-size="11">%.1f</text>' % (x0 - 8, Y + 4, MUT, t)
    b += '<text x="%d" y="%d" text-anchor="middle" fill="%s">訊號（正規化）</text>' % (x0 + w // 2, y0 + h + 40, MUT)
    b += '<text x="30" y="20" fill="%s" font-size="11">亮度 Y</text>' % MUT

    def curve(fn, col, dash=None, width=2.2):
        pts = []
        for i in range(0, 201):
            xx = i / 200.0
            pts.append(f(xx, fn(xx)))
        d = "M %.1f,%.1f " % pts[0] + " ".join("L %.1f,%.1f" % p for p in pts[1:])
        da = (' stroke-dasharray="%s"' % dash) if dash else ''
        return '<path d="%s" fill="none" stroke="%s" stroke-width="%.1f"%s/>' % (d, col, width, da)

    def srgb(x):
        return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4
    b += curve(lambda x: x, MUT, "5 4", 1.4)
    b += curve(lambda x: x ** 1.8, AMB)
    b += curve(lambda x: x ** 2.2, ACC)
    b += curve(lambda x: x ** 2.6, PUR)
    b += curve(srgb, RED, "7 3", 2.6)
    b += '<text x="530" y="64" fill="%s" font-weight="700">曲線越彎，中間調越暗</text>' % INK
    legend = [("γ = 1.0（線性）", MUT), ("γ = 1.8", AMB), ("γ = 2.2", ACC), ("γ = 2.6", PUR), ("sRGB 分段", RED)]
    for i, (t, c) in enumerate(legend):
        b += '<line x1="530" y1="%d" x2="562" y2="%d" stroke="%s" stroke-width="3"/>' % (88 + i * 26, 88 + i * 26, c)
        b += '<text x="570" y="%d" fill="%s">%s</text>' % (92 + i * 26, INK, t)
    b += '<text x="530" y="240" fill="%s">訊號 0.5 時：</text>' % MUT
    b += '<text x="530" y="262" fill="%s">γ=2.2 → 0.218</text>' % INK
    b += '<text x="530" y="282" fill="%s">sRGB → 0.214</text>' % INK
    b += '<text x="530" y="312" fill="%s">曲線都在「對角線下方」→ 螢幕</text>' % MUT
    b += '<text x="530" y="332" fill="%s">收到的訊號比以為的暗</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 410", "gamma 曲線比較")


def _fig_gamut():
    f = _xy_map(46, 24, 380, 380)
    b = '<g font-size="12" fill="%s">' % INK
    b += '<path d="%s" fill="var(--panel)" stroke="%s" stroke-width="1.3"/>' % (_locus_path(f), LIN)
    tris = [
        ("sRGB", (0.64, 0.33, 0.30, 0.60, 0.15, 0.06), BLU, "none"),
        ("Adobe RGB", (0.64, 0.33, 0.21, 0.71, 0.15, 0.06), AMB, "6 3"),
        ("DCI-P3", (0.680, 0.320, 0.265, 0.690, 0.150, 0.060), PUR, "3 3"),
        ("BT.2020", (0.708, 0.292, 0.170, 0.797, 0.131, 0.046), ACC, "1.5 2.5"),
    ]
    for name, c, col, dash in tris:
        p1 = f(c[0], c[1]); p2 = f(c[2], c[3]); p3 = f(c[4], c[5])
        da = (' stroke-dasharray="%s"' % dash) if dash != "none" else ''
        b += '<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="none" stroke="%s" stroke-width="1.8"%s/>' % (
            p1[0], p1[1], p2[0], p2[1], p3[0], p3[1], col, da)
    # legend
    for i, (name, c, col, dash) in enumerate(tris):
        y = 70 + i * 34
        da = (' stroke-dasharray="%s"' % dash) if dash != "none" else ''
        b += '<line x1="500" y1="%d" x2="546" y2="%d" stroke="%s" stroke-width="2.6"%s/>' % (y, y, col, da)
        b += '<text x="556" y="%d" fill="%s" font-weight="700">%s</text>' % (y + 4, INK, name)
    b += '<text x="500" y="220" fill="%s">三角形頂點就是三原色</text>' % MUT
    b += '<text x="500" y="240" fill="%s">（R 0.64,0.33／G 0.30,0.60</text>' % MUT
    b += '<text x="500" y="260" fill="%s">／B 0.15,0.06，sRGB）</text>' % MUT
    b += '<text x="500" y="292" fill="%s">面積比 ≈ NTSC 比例</text>' % MUT
    b += '<text x="500" y="312" fill="%s">sRGB 0.112 → 約 71%%</text>' % MUT
    b += '<text x="20" y="438" fill="%s" font-size="11">示意圖：只用標準三原色座標畫三角形，沒有畫整個色度圖的刻度</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 452", "色域三角形比較")


FIGS["s7"] = [
    {"type": "h3", "text": "圖解：gamma 曲線與色域三角形"},
    {"type": "p", "html": "γ 那條曲線（圖 7-1）是為什麼「8-bit 128 不是 50% 亮度」的答案；色域那張圖（圖 7-2）是「為什麼鮮綠印不出來」的答案。"},
    {"type": "fig", "html": _fig_gamma(),
     "cap": "圖 7-1　不同 γ 的階調反應曲線。對角線是 γ=1（線性），螢幕的 γ=2.2 落在對角線下方 → 送進去的訊號越高，亮度爬得越慢。"},
    {"type": "fig", "html": _fig_gamut(),
     "cap": "圖 7-2　四種色域。sRGB 最小、BT.2020 最大；印表機的色域又比 sRGB 小，所以螢幕上看得到的鮮綠印不出來。"},
]

# ══════════════════════ §8 ══════════════════════
def _fig_edges():
    b = '<g font-size="12.5" fill="%s">' % INK
    b += '<rect x="40" y="60" width="190" height="64" rx="10" fill="var(--panel)" stroke="%s" stroke-width="1.5"/>' % LIN
    b += '<text x="135" y="88" text-anchor="middle" font-weight="700">裝置訊號 RGB</text>'
    b += '<text x="135" y="108" text-anchor="middle" fill="%s">0–255（非線性）</text>' % MUT
    b += '<rect x="490" y="60" width="190" height="64" rx="10" fill="var(--panel)" stroke="%s" stroke-width="1.5"/>' % LIN
    b += '<text x="585" y="88" text-anchor="middle" font-weight="700">XYZ / Lab</text>'
    b += '<text x="585" y="108" text-anchor="middle" fill="%s">色彩描述</text>' % MUT
    b = arrow_def("a82") + b
    b += arrow_def("a83")
    b += '<line x1="234" y1="82" x2="482" y2="82" stroke="%s" stroke-width="2" marker-end="url(#a82)"/>' % ACC
    b += '<text x="358" y="70" text-anchor="middle" fill="%s" font-weight="700">正向 Forward</text>' % ACC
    b += '<text x="358" y="58" text-anchor="middle" fill="%s" font-size="11">gamma decode + 矩陣：有公式</text>' % MUT
    b += '<line x1="482" y1="112" x2="234" y2="112" stroke="%s" stroke-width="2" marker-end="url(#a83)"/>' % AMB
    b += '<text x="358" y="136" text-anchor="middle" fill="%s" font-weight="700">反向 Inverse</text>' % AMB
    b += '<text x="358" y="154" text-anchor="middle" fill="%s" font-size="11">非線性方程 → 3D LUT + 內插</text>' % MUT
    b += '<rect x="180" y="196" width="380" height="52" rx="10" fill="none" stroke="%s" stroke-dasharray="6 4"/>' % RED
    b += '<text x="370" y="218" text-anchor="middle" fill="%s" font-weight="700">色域外：沒有解</text>' % RED
    b += '<text x="370" y="238" text-anchor="middle" fill="%s" font-size="11">先做 gamut mapping 壓進色域，再查表</text>' % MUT
    b += '</g>'
    return _svg(b, "0 0 720 268", "正向與反向的色彩轉換")


FIGS["s8"] = [
    {"type": "h3", "text": "圖解：正向／反向轉換"},
    {"type": "fig", "html": _fig_edges(),
     "cap": "圖 8-1　色彩修正的兩個方向。正向有公式可以寫，反向要被查表（3D LUT）；資訊在轉換途中會丟失，因為裝置色域有限。"},
]

# ══════════════════════ §9 ══════════════════════
def _fig_schedule():
    b = '<g font-size="12" fill="%s">' % INK
    x0, w = 70, 560
    y0, h = 50, 90

    def xof(hour):
        return x0 + (hour - 6) / 18.0 * w
    bands = [(6, 10, "#ffd08a", "#fff4e0", "2600 K → 6500 K", "朝陽：喚醒、調節節律"),
             (10, 15, "#dbe7ff", "#f2f7ff", "6500 K → 12000 K", "最藍：拉高警覺"),
             (15, 18, "#ffd9a8", "#fff1e0", "6500 K → 2600 K", "夕陽：慢慢轉黃"),
             (18, 24, "#ffb3a0", "#ffe8e0", "1600 K → 3600 K", "低色溫：助眠")]
    for a, bb, c1, c2, t1, t2 in bands:
        xa, xb = xof(a), xof(bb)
        b += '<rect x="%.1f" y="%d" width="%.1f" height="%d" fill="%s" stroke="%s"/>' % (xa, y0, xb - xa, h, c2, LIN)
        b += '<text x="%.1f" y="%d" text-anchor="middle" fill="#333" font-weight="700">%s</text>' % ((xa + xb) / 2, y0 + 30, t1)
        b += '<text x="%.1f" y="%d" text-anchor="middle" fill="#555" font-size="11">%s</text>' % ((xa + xb) / 2, y0 + 50, t2)
        b += '<text x="%.1f" y="%d" text-anchor="middle" fill="%s" font-size="11">%02d:00–%02d:00</text>' % ((xa + xb) / 2, y0 + h + 18, MUT, a, bb)
    b += '<text x="%d" y="%d" fill="%s" font-size="11">早上偏藍（喚醒）</text>' % (x0, y0 - 16, MUT)
    b += '<text x="%d" y="%d" fill="%s" font-size="11" text-anchor="end">晚上偏紅（助眠）</text>' % (x0 + w, y0 - 16, MUT)
    # melatonin curve: low in day, rising at night
    pts = []
    for i in range(0, 73):
        hr = 6 + 18 * i / 72.0
        if hr < 15:
            m = 0.05
        elif hr < 21:
            m = 0.05 + 0.85 * (hr - 15) / 6.0
        else:
            m = 0.90
        pts.append((xof(hr), 300 - m * 100))
    d = "M %.1f,%.1f " % pts[0] + " ".join("L %.1f,%.1f" % p for p in pts[1:])
    b += '<line x1="%d" y1="300" x2="%d" y2="300" stroke="%s"/>' % (x0, x0 + w, LIN)
    b += '<path d="%s" fill="none" stroke="%s" stroke-width="2.4"/>' % (d, PUR)
    b += '<text x="%d" y="188" fill="%s" font-weight="700">褪黑激素（示意）</text>' % (x0, PUR)
    b += '<text x="%d" y="322" fill="%s" font-size="11">白天被光壓住、晚上才升高 → 所以晚上的照明要「少藍光」才不會把它又壓下去</text>' % (x0, MUT)
    b += '</g>'
    return _svg(b, "0 0 720 340", "動態照明時程與褪黑激素")


FIGS["s9"] = [
    {"type": "h3", "text": "圖解：一天的照明時程"},
    {"type": "fig", "html": _fig_schedule(),
     "cap": "圖 9-1　動態照明時程與褪黑激素。色溫早上轉藍、傍晚轉紅；晚上（18:00 後）低色溫是為了不要抑制褪黑激素。"},
]

# ══════════════════════ intro ══════════════════════
FIGS["intro"] = [
    {"type": "note", "html":
     "這一版新增了 <b>17 張圖解</b>（inline SVG，離線也看得到）：每個計算章節的本文後面都會出現「圖解：…」，"
     "把公式對應的幾何畫出來。看不懂文字時先看圖，再回頭讀那一段，通常就會通了。"},
]
