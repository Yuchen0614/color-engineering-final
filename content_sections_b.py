# -*- coding: utf-8 -*-
"""色彩工程學 期末複習站 — 課程內容 part B（§4～§9 與附錄）"""

S = []

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s4",
    "label": "§4",
    "title_zh": "色彩體系：Munsell / NCS / PCCS",
    "title_en": "Color Order Systems（CH3-2）",
    "blocks": [
        {"type": "p", "html":
         "色相環只有二維，表達不了明度；把色彩排成<b>三度空間的色立體</b>就能同時放色相、明度、彩度。"
         "兩個先驅："},
        {"type": "table", "html":
         '<table><thead><tr><th>先驅</th><th>模型</th><th>後世影響</th></tr></thead><tbody>'
         '<tr><td>Wundt（德國心理學家）</td><td><b>色球</b>：北極白、南極黑、經線＝色相、緯線＝明度</td>'
         '<td>→ <b>Munsell</b> 體系的基礎</td></tr>'
         '<tr><td>Ebbinghaus（德國心理學家）</td><td><b>雙金字塔</b>（底面接合）：四角放 R、Y、G、B，'
         '上下頂點放白、黑</td><td>→ <b>Ostwald</b> 體系的基礎</td></tr>'
         '</tbody></table>'},
        {"type": "h3", "text": "Munsell 曼塞爾體系（考最細）"},
        {"type": "def", "title": "色相 Hue", "html":
         '<ul>'
         '<li><b>5 主色</b>：R、Y、G、B、P；<b>5 中間色</b>：YR、GY、BG、PB、RP → 共 <b>10 色相</b>色環。</li>'
         '<li>每個色相再分 <b>10 等分</b>（1R…10R）→ 整圈 <b>100 個色相</b>。</li>'
         '<li><b>5R、5YR、5Y…</b> 是各色相的<b>中心</b>（編號 5 在主色相正中央）。</li>'
         '<li>只用 5、10 兩個編號 → <b>20 色相環</b>；用 2.5、5、7.5、10 → <b>40 色相環</b>'
         '（<b>日本 JIS 標準色票採 40 色相</b>）。</li>'
         '<li>1R 比較靠近 RP（逆時針）、10R 比較靠近 YR（順時針）。</li>'
         '</ul>'},
        {"type": "def", "title": "明度 Value", "html":
         '<ul>'
         '<li>以<b>無彩色</b>為基準：理想白＝<b>10</b>、理想黑＝<b>0</b>，中間依視感覺等間隔分 10 階（10/ … 0/）。</li>'
         '<li>實際色票做不出純白純黑，所以<b>實用只到 9.5～1.0</b>。</li>'
         '<li>有彩色的明度，是拿無彩色當比較基準去對照。</li>'
         '</ul>'},
        {"type": "def", "title": "彩度 Chroma", "html":
         '<ul>'
         '<li>以<b>無彩色＝0</b> 起算，色味越濃數字越大：/1、/2、/3…</li>'
         '<li>不同色相能達到的<b>最高彩度不同</b>（紅可以到 /14，某些藍綠只到 /8 左右），'
         '所以 Munsell 色立體是<b>不對稱的樹</b>（Color Tree）。</li>'
         '</ul>'},
        {"type": "ex", "title": "標記法（高頻考題）", "html":
         '<p><b>5R 5/14</b> ＝ 色相 <b>5R</b>、明度 <b>5</b>、彩度 <b>14</b>（鮮紅）。</p>'
         '<p><b>N5.5</b> ＝ 無彩色（Neutral）、明度 5.5（中灰）。</p>'
         '<p>題目若是「5R 5/14 的彩度是多少」→ 14；「明度是多少」→ 5。'
         '順序永遠是 <b>H V/C</b>。</p>'},
        {"type": "p", "html":
         "歷史小點：Munsell 1915 出版 <i>Atlas of the Munsell Color System</i>；1918 過世後成立 "
         "Munsell Color Company；1937 起 <b>美國光學會 OSA</b> 依 <b>CIE</b> 視感覺評量實驗修正，"
         "<b>1943 完成修正版</b>（把理想狀態拉向<b>心理等間隔</b>）。"},
        {"type": "h3", "text": "NCS 自然色彩體系"},
        {"type": "list", "html":
         '<ul>'
         '<li>源自 <b>Hering 的心理對立色</b>，用 <b>6 個心理原色</b>：白 W、黑 S、紅 R、綠 G、黃 Y、藍 B。</li>'
         '<li>任何顏色都用「<b>黑度 + 彩度 + 色相</b>」描述，白度不是直接寫的，而是 <b>100 − 黑度 − 彩度</b>。</li>'
         '<li>標記：<b>S 1050-Y90R</b> → S＝Standard（標準色票）、黑度 <b>10</b>、彩度 <b>50</b>、'
         '色相 <b>Y90R</b>（黃中帶 90% 紅味）。→ 白度 <b>= 100−10−50 = 40%</b>。</li>'
         '</ul>'},
        {"type": "ex", "title": "NCS 計算示範", "html":
         '<p>問「S 1050-Y90R 的 whiteness 是多少？」</p>'
         '<p>\\[w = 100 - s - c = 100 - 10 - 50 = \\mathbf{40}\\]</p>'
         '<p>若問「chromaticness」→ 50；「blackness」→ 10。三個數字加起來永遠 100。</p>'},
        {"type": "h3", "text": "PCCS 實用配色體系（日本色彩研究所）"},
        {"type": "list", "html":
         '<ul>'
         '<li>1951 年依「色彩的標準」色票制定；承續 <b>Munsell 的實務精神</b> + <b>Ostwald 的條理</b>。</li>'
         '<li><b>色相</b>：以心理四原色 R、Y、G、B 為中心，加上心理補色 → 8 色，再插中間色 → '
         '<b>12 → 24 色相</b>，編號 <b>1:pR、2:R … 24:RP</b>。</li>'
         '<li><b>明度</b>：白黑之間等距分割 → <b>17 階</b>（9.5 … 1.5 對應式的實用刻度）。</li>'
         '<li><b>彩度</b>：最高一律 <b>9s</b>（純色），數字越小越灰。</li>'
         '<li><b>色調 Tone</b>：<b>明度＋彩度的複合概念</b>（v 鮮豔、b 明亮、p 淺、lt 淡、d 暗、dk 深、'
         'g 灰、sf 柔、m 中 …）。<b>同色調的配色調和性較高</b>。</li>'
         '<li>表記：<b>2:R-4.5-9s</b>（純紅）＝ 色相 2:R、明度 4.5、彩度 9s；無彩 <b>N-4.5</b>。</li>'
         '<li>PCCS 色立體的好處：橫剖面（同明度）各色相彩度軸長度相同，<b>較規律</b>；'
         '各純色明度不同 → 立體略歪扭。</li>'
         '</ul>'},
        {"type": "table", "html":
         '<table><thead><tr><th></th><th>Munsell</th><th>NCS</th><th>PCCS</th></tr></thead><tbody>'
         '<tr><td>出身</td><td>美國，實務色票</td><td>瑞典，心理對立色</td><td>日本色彩研究所</td></tr>'
         '<tr><td>色相數</td><td>10 主 → 100（JIS 用 40）</td><td>4 基本＋2 無彩的組合</td><td>24</td></tr>'
         '<tr><td>明度</td><td>0–10（實用 1–9.5）</td><td>—（用黑白度表示）</td><td>17 階</td></tr>'
         '<tr><td>彩度</td><td>/0 起，各色相上限不同</td><td>chromaticness %</td><td>1s–9s</td></tr>'
         '<tr><td>標記例</td><td><b>5R 5/14</b>、N5.5</td><td><b>S 1050-Y90R</b></td><td><b>2:R-4.5-9s</b></td></tr>'
         '<tr><td>特色</td><td>色立體＝Color Tree</td><td>黑白度＋彩度總和 100</td><td>獨有 <b>Tone</b> 概念</td></tr>'
         '</tbody></table>'},
        {"type": "h3", "text": "色票與實務"},
        {"type": "list", "html":
         '<ul>'
         '<li><b>Pantone（彩通）</b>：業界通用色票（母公司／合作方 X-Rite）。</li>'
         '<li><b>CMYK 面積率</b>：如 <b>Y20 M80 C0 K80</b> 表示各版網點覆蓋率，不是濃度。</li>'
         '<li><b>ColorChecker 彩色導表（24 色，X-Rite）</b>：相機／螢幕色彩校正的標準盤。</li>'
         '<li><b>Ivoclar 假牙色樣本</b>：牙科比色的專用色票（很愛當「色票無所不在」的例子）。</li>'
         '</ul>'},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s5",
    "label": "§5",
    "title_zh": "色彩度量學與 CIE 色度圖",
    "title_en": "Colorimetry & The CIE Chromaticity Diagram（CH3-3）",
    "blocks": [
        {"type": "h3", "text": "三刺激值怎麼算（物體色）"},
        {"type": "def", "title": "物體色公式（背起來）", "html":
         '<p>\\[X=k\\sum_\\lambda R(\\lambda)\\,P(\\lambda)\\,\\bar x(\\lambda)\\,\\Delta\\lambda\\]</p>'
         '<p>\\[Y=k\\sum_\\lambda R(\\lambda)\\,P(\\lambda)\\,\\bar y(\\lambda)\\,\\Delta\\lambda\\]</p>'
         '<p>\\[Z=k\\sum_\\lambda R(\\lambda)\\,P(\\lambda)\\,\\bar z(\\lambda)\\,\\Delta\\lambda\\]</p>'
         '<p>其中 <b>R(λ)</b>＝物體反射率、<b>P(λ)</b>＝光源頻譜功率分佈、'
         '<b>\\(\\bar x\\bar y\\bar z\\)</b>＝CIE 配色函數、<b>Δλ</b>＝取樣間隔。'
         '正規化係數：</p>'
         '<p>\\[k=\\frac{100}{\\sum_\\lambda P(\\lambda)\\,\\bar y(\\lambda)\\,\\Delta\\lambda}\\]</p>'
         '<p>它的作用只有一個：讓<b>完全擴散反射面（R(λ)=1 的理想白）的 Y 剛好等於 100</b>。</p>'},
        {"type": "warn", "title": "物體色 vs 光源色", "html":
         '<p><b>物體色</b>用上面的 k 正規化（白 = 100）。<br>'
         '<b>光源色</b>不乘 R(λ)，而且要讓 <b>Y 等於自發光體的絕對亮度</b>（或取 k=683 之類的絕對係數），'
         '因為光源本身就是亮的。<b>有沒有 R(λ) 是兩者最大的差別。</b></p>'},
        {"type": "ex", "title": "為什麼同一件衣服在不同光源下顏色不同？", "html":
         '<p>因為 R(λ) 沒變，但 <b>P(λ) 變了</b>，乘出來的 X、Y、Z 就變 → 知覺顏色變。</p>'
         '<p>選項若出現「物體的反射光譜會隨光源改變」→ <b>錯</b>。反射率是材料性質，不會因為換燈泡而變；'
         '變的是「打上去的光」和「人眼收到的三刺激值」。</p>'},
        {"type": "h3", "text": "色度座標與 CIE xy 色度圖"},
        {"type": "def", "title": "定義", "html":
         '<p>\\[x=\\frac{X}{X+Y+Z},\\qquad y=\\frac{Y}{X+Y+Z},\\qquad z=\\frac{Z}{X+Y+Z}=1-x-y\\]</p>'
         '<p>因為 \\(x+y+z=1\\)，\\(z\\) 是多餘的，所以用 <b>(x, y)</b> 兩維畫圖，再另外帶一個亮度 \\(Y\\)，'
         '這就是 <b>xyY</b>。色度圖上的一點代表「顏色（色相＋彩度）」，不含亮度。</p>'},
        {"type": "ex", "title": "xyY 計算例（講義原題）", "html":
         '<p>顏色 1：\\((X,Y,Z)=(6,10,4)\\) → \\(x=6/20=0.3,\\ y=10/20=0.5,\\ z=0.2\\)</p>'
         '<p>顏色 2：\\((24,40,16)\\) → \\(x=0.3,\\ y=0.5,\\ z=0.2\\)，但 \\(Y=40\\)</p>'
         '<p>結論：<b>色度相同、亮度不同</b>（同顏色、不同亮）。這就是色度圖「把亮度抽掉」的意義。</p>'},
        {"type": "h3", "text": "色度圖上的四個地標（超愛考）"},
        {"type": "table", "html":
         '<table><thead><tr><th>名稱</th><th>是什麼</th></tr></thead><tbody>'
         '<tr><td><b>光譜軌跡</b> spectral locus</td><td>所有<b>單色光</b>（380–780 nm）的色度連成的馬蹄形曲線，'
         '是「最飽和」的邊界</td></tr>'
         '<tr><td><b>紫色邊界</b> purple boundary</td><td>連接光譜兩端（紅與紫）的<b>直線</b>；'
         '這條線上全是<b>不存在於光譜</b>的紫紅色（只有混色才做得到）</td></tr>'
         '<tr><td><b>等能量白點</b> equal-energy white</td><td>假想的 E 光源，'
         '<b>(x, y) = (1/3, 1/3)</b></td></tr>'
         '<tr><td><b>黑體軌跡</b> blackbody / Planckian locus</td>'
         '<td>黑體在不同溫度下的色度連成的曲線，上面的位置就是<b>色溫</b>；'
         '一般白光都落在這條線附近</td></tr>'
         '</tbody></table>'},
        {"type": "table", "title": "黑體軌跡溫度對照表（講義附）", "html":
         '<table><thead><tr><th>T (K)</th><th>x</th><th>y</th></tr></thead><tbody>'
         '<tr><td>1500</td><td>0.5857</td><td>0.3931</td></tr>'
         '<tr><td>2000</td><td>0.5267</td><td>0.4133</td></tr>'
         '<tr><td>2500</td><td>0.4770</td><td>0.4137</td></tr>'
         '<tr><td>2856（A 光源）</td><td>0.4475</td><td>0.4074</td></tr>'
         '<tr><td>3000</td><td>0.4369</td><td>0.4041</td></tr>'
         '<tr><td>4000</td><td>0.3802</td><td>0.3767</td></tr>'
         '<tr><td>5000</td><td>0.3444</td><td>0.3513</td></tr>'
         '<tr><td>5500</td><td>0.3314</td><td>0.3405</td></tr>'
         '<tr><td>6500（D65）</td><td>0.3118</td><td>0.3224</td></tr>'
         '<tr><td>7500</td><td>0.2978</td><td>0.3083</td></tr>'
         '<tr><td>10000</td><td>0.2762</td><td>0.2840</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">趨勢要看懂而不是死背：<b>溫度↑ → x、y 都↓ → 往藍白方向移動</b>。'
         '低色溫（2700 K）偏黃紅、高色溫（6500 K 以上）偏藍白。</p>'},
        {"type": "h3", "text": "為什麼要 u′v′ 均勻色度圖"},
        {"type": "def", "title": "u′v′ 公式", "html":
         '<p>\\[u\'=\\frac{4x}{-2x+12y+3}=\\frac{4X}{X+15Y+3Z}\\qquad '
         'v\'=\\frac{9y}{-2x+12y+3}=\\frac{9Y}{X+15Y+3Z}\\]</p>'
         '<p>原因：在 xy 圖上「一樣長的距離」在眼睛看起來<b>不是一樣大的色差</b>'
         '（MacAdam 橢圓大小不一，綠色區特別大）。u′v′ 把座標重投影，'
         '使圖上距離<b>較接近心理色差</b>。</p>'},
        {"type": "ex", "title": "u′v′ 計算", "html":
         '<p>取等能量白 \\((x,y)=(1/3,1/3)\\)：分母 \\(-2/3+4+3=19/3\\)，'
         '\\(u\'=(4/3)/(19/3)=4/19\\approx0.2105\\)、\\(v\'=3/(19/3)=9/19\\approx0.4737\\)。</p>'
         '<p>（等能量白的 u′v′ 是 (0.2105, 0.4737)，D65 大約是 (0.1978, 0.4683) —— 這兩個數字當常識記。）</p>'},
        {"type": "h3", "text": "量測儀器：三種要分清楚"},
        {"type": "table", "html":
         '<table><thead><tr><th>儀器</th><th>原理</th><th>優點／限制</th></tr></thead><tbody>'
         '<tr><td><b>色度計</b> colorimeter</td><td>三片濾光片模擬 \\(\\bar x\\bar y\\bar z\\) → 直接讀三刺激值</td>'
         '<td>快、便宜、可攜；<b>必須符合人眼色覺特性</b>，換光源或同色異譜時容易失準</td></tr>'
         '<tr><td><b>分光光度計</b> spectrophotometer</td><td>逐波長量反射／穿透光譜 R(λ)</td>'
         '<td>可算出<b>任何光源下</b>的顏色、可判同色異譜；慢、貴</td></tr>'
         '<tr><td><b>分光輻射計</b> spectroradiometer</td><td>直接量光源的頻譜輻射（要控制立體角）</td>'
         '<td>量光源色（螢幕、燈具）用</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0"><b>ICC color profile</b> 就是靠分光光度計量出的數據做跨媒體色彩管理。</p>'},
        {"type": "def", "title": "同色異譜 Metamerism（幾乎必考）", "html":
         '<p><b>兩個光譜分佈完全不同的色刺激，在某一光源下三刺激值相同（看起來一樣），'
         '換光源就不一樣了。</b></p>'
         '<p>成因：只有 3 個方程式（XYZ）卻要還原整條 SPD，解不唯一 → 很多光譜可以「配」出同一顏色。'
         '實務上就是「同一塊布在店裡和阳光下顏色不同」、「皮膚的真實光譜 vs 螢幕重現的光譜」。</p>'},
        {"type": "warn", "title": "四個容易被混淆的詞", "html":
         '<ul>'
         '<li><b>同色異譜 metamerism</b>：不同光譜、同顏色（換光源會破功）。</li>'
         '<li><b>色適應 chromatic adaptation</b>：眼睛自動補償光源色偏（白紙在鎢絲燈下仍覺得白）。</li>'
         '<li><b>同時對比 simultaneous contrast</b>：背景不同使同一塊色看起來不同。</li>'
         '<li><b>色域映射 gamut mapping</b>：把超出印表機色域的顏色壓進去（不是光譜問題）。</li>'
         '</ul>'},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s6",
    "label": "§6",
    "title_zh": "均勻色彩空間與色差",
    "title_en": "Uniform Color Spaces · L*a*b* · ΔE（CH3-4 前半）",
    "blocks": [
        {"type": "p", "html":
         "XYZ 和 xyY 的缺點：<b>數值差多少 ≠ 看起來差多少</b>。於是 CIE 在 1976 年提出兩個"
         "「盡量均勻」的空間：<b>L*a*b*</b>（物體色產業）與 <b>L*u*v*</b>（光源／顯示器產業）。"},
        {"type": "key", "title": "一句話記分工", "html":
         '<p><b>L*a*b* → 物體色</b>（印刷、紡織、塗料）；<b>L*u*v* → 光源色</b>（照明、顯示器）。</p>'},
        {"type": "h3", "text": "參考白 Reference white"},
        {"type": "list", "html":
         '<ul>'
         '<li>Lab 是<b>相對於某個參考白</b>(Xn, Yn, Zn) 算出來的，白點換了 Lab 就變。</li>'
         '<li>Yn 一律<b>正規化成 100</b>（這樣理想白的 L* = 100）。</li>'
         '<li>常見白點：<b>D65</b>（sRGB 參考白、約 6500 K）、<b>D50</b>（印刷／照相參考白、約 5000 K）、'
         '<b>等能量白 E</b>（假想，(1/3,1/3)）。</li>'
         '</ul>'},
        {"type": "h3", "text": "L*a*b* 公式（會考的只有這三行）"},
        {"type": "def", "title": "定義", "html":
         '<p>\\[L^*=116\\,f\\!\\left(\\frac{Y}{Y_n}\\right)-16\\]</p>'
         '<p>\\[a^*=500\\left[f\\!\\left(\\frac{X}{X_n}\\right)-f\\!\\left(\\frac{Y}{Y_n}\\right)\\right]\\]</p>'
         '<p>\\[b^*=200\\left[f\\!\\left(\\frac{Y}{Y_n}\\right)-f\\!\\left(\\frac{Z}{Z_n}\\right)\\right]\\]</p>'
         '<p>其中 \\(t\\) 可以是 X、Y、Z 任一個：</p>'
         '<p>\\[f\\!\\left(\\frac{t}{t_n}\\right)=\\begin{cases}'
         '\\left(\\dfrac{t}{t_n}\\right)^{1/3}, & 0.008856\\le \\dfrac{t}{t_n}\\le 1 \\quad(\\text{非暗色})\\\\[6pt]'
         '7.787\\left(\\dfrac{t}{t_n}\\right)+\\dfrac{16}{116}, & 0\\le \\dfrac{t}{t_n}<0.008856\\quad(\\text{暗色})'
         '\\end{cases}\\]</p>'},
        {"type": "warn", "title": "為什麼要分兩段？", "html":
         '<p>立方根在 0 附近<b>斜率無窮大</b>（一點點雜訊就爆掉），所以暗部改成<b>線性方程</b>接上去，'
         '在 \\(t/t_n=0.008856\\) 處兩段斜率與值都連續。'
         '考題會問「0.008856 是什麼界線」→ <b>暗色區與非暗色區的分界</b>；'
         '問「7.787 從哪來」→ 就是接線的斜率。</p>'},
        {"type": "def", "title": "LCh：把 a*b* 換成極座標", "html":
         '<p>\\[C_{ab}^*=\\sqrt{(a^*)^2+(b^*)^2}\\quad(\\text{彩度 chroma})\\]</p>'
         '<p>\\[h_{ab}=\\tan^{-1}\\!\\left(\\frac{b^*}{a^*}\\right)\\quad(\\text{色相角 hue angle})\\]</p>'
         '<p>LCh 與 Lab 是同一個空間的兩種座標：<b>L 不變、C 是半徑、h 是角度</b>。'
         '講義例子：某色 \\(C=43\\)、色相角 39°（2° 視角、D65 量測）。</p>'},
        {"type": "ex", "title": "Lab 座標的意義", "html":
         '<p>\\(+a^*\\) 紅、\\(-a^*\\) 綠；\\(+b^*\\) 黃、\\(-b^*\\) 藍；\\(L^*=0\\) 黑、100 白。'
         '<b>中性色（灰）</b>是 \\(a^*=b^*=0\\)。</p>'
         '<p>所以「某色 (60, 20, 30)」＝ 中等亮度、偏紅偏黃（橘）。'
         '它的 \\(C=\\sqrt{20^2+30^2}=\\sqrt{1300}\\approx36\\)、\\(h=\\tan^{-1}(30/20)\\approx56^\\circ\\)。</p>'},
        {"type": "h3", "text": "色差 ΔE：三代公式"},
        {"type": "def", "title": "① CIE 1976（ΔE*ab）— 就是三維歐氏距離", "html":
         '<p>\\[\\Delta E^*_{ab}=\\left[(\\Delta L^*)^2+(\\Delta a^*)^2+(\\Delta b^*)^2\\right]^{1/2}\\]</p>'
         '<p>\\[\\Delta L^*=L^*_1-L^*_2,\\quad \\Delta a^*=a^*_1-a^*_2,\\quad \\Delta b^*=b^*_1-b^*_2\\]</p>'},
        {"type": "ex", "title": "講義原題（必會）", "html":
         '<p>兩色 (60, 20, 30) 與 (60, 23, 34)，求 ΔE*ab。</p>'
         '<p>\\[\\Delta E=\\sqrt{0^2+(-3)^2+(-4)^2}=\\sqrt{25}=\\mathbf{5}\\]</p>'
         '<p>選 <b>B. 5</b>。這種題只要會減、會平方和、會開根號就有分，'
         '不要被「顏色差」三個字嚇到。</p>'},
        {"type": "def", "title": "② CIE 1994（ΔE*94）— 加入彩度修正", "html":
         '<p>\\[\\Delta E^*_{94}=\\left[\\left(\\frac{\\Delta L^*}{S_L}\\right)^2'
         '+\\left(\\frac{\\Delta C^*_{ab}}{S_C}\\right)^2'
         '+\\left(\\frac{\\Delta H^*_{ab}}{S_H}\\right)^2\\right]^{1/2}\\]</p>'
         '<p>\\[S_L=1,\\qquad S_C=1+0.045\\,C^*_{ab,s},\\qquad S_H=1+0.015\\,C^*_{ab,s}\\]</p>'
         '<p>其中 \\(C^*_{ab,s}\\) 是<b>基準彩度</b>（可取 \\(C_1\\)、\\(C_2\\) 或 \\(\\sqrt{C_1C_2}\\)）。'
         '彩度高的顏色容許較大色差（因為人眼對高彩度較不敏感）——這就是 0.045／0.015 的意義。</p>'},
        {"type": "def", "title": "③ CIEDE2000（ΔE00）— 加權＋旋轉項", "html":
         '<p>\\[\\Delta E_{00}=\\sqrt{\\left(\\frac{\\Delta L\'}{k_LS_L}\\right)^2'
         '+\\left(\\frac{\\Delta C\'}{k_CS_C}\\right)^2'
         '+\\left(\\frac{\\Delta H\'}{k_HS_H}\\right)^2'
         '+R_T\\left(\\frac{\\Delta C\'}{k_CS_C}\\right)\\left(\\frac{\\Delta H\'}{k_HS_H}\\right)}\\]</p>'
         '<p>\\[\\Delta\\theta=30\\exp\\!\\left[-\\left(\\frac{\\bar H\'-275^\\circ}{25}\\right)^2\\right],\\quad '
         'R_C=\\sqrt{\\frac{\\bar C\'^{\\,7}}{\\bar C\'^{\\,7}+25^7}},\\quad R_T=-2R_C\\sin(2\\Delta\\theta)\\]</p>'
         '<p>三個新東西：<b>參數因子 \\(k_L,k_C,k_H\\)</b>（依觀測條件調整）、'
         '<b>權重函數 \\(S_L,S_C,S_H\\)</b>、<b>旋轉項 \\(R_T\\)</b>。'
         '<b>\\(R_T\\) 專門修正藍色區（色相角 275° 附近）</b>的偏差——這句常直接考。</p>'},
        {"type": "table", "html":
         '<table><thead><tr><th>版本</th><th>多了什麼</th><th>典型考法</th></tr></thead><tbody>'
         '<tr><td>1976 ΔE*ab</td><td>三維歐氏距離，無權重</td><td>直接算數字</td></tr>'
         '<tr><td>1994 ΔE*94</td><td>加入 <b>彩度修正因子</b> \\(S_C,S_H\\)</td><td>問「為什麼要除以 S」</td></tr>'
         '<tr><td>2000 ΔE00</td><td>再加 \\(k\\) 參數、新權重、<b>\\(R_T\\) 藍色修正</b></td><td>問 \\(R_T\\) 修哪個區域 → 275°</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">實務判斷：\\(\\Delta E\\approx1\\) 是<b>剛好可察覺</b>（JND）；'
         '印刷品要求 \\(\\Delta E<2\\sim3\\)，\\(\\Delta E>5\\) 一般人一眼看得出來。</p>'},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s7",
    "label": "§7",
    "title_zh": "顯示器色彩：混色、sRGB、色域、色溫、階調",
    "title_en": "Display Color：sRGB → XYZ, Gamut, Gamma（CH3-4 後半）",
    "blocks": [
        {"type": "def", "title": "Grassmann 定律（色彩方程式的線性）", "html":
         '<p>\\[[F]=R[R]+G[G]+B[B]\\]</p>'
         '<p>三個重點：①三刺激值可以<b>相加</b>（兩色相加＝三刺激值相加）；'
         '②<b>等比例縮放</b>仍成立（乘上係數）；③混色結果只跟三刺激值有關，跟光譜無關。'
         '這正是「顯示器只要控制 R、G、B 三個數字就能重現顏色」的理論基礎。</p>'},
        {"type": "h3", "text": "LCD 為什麼是加法混色"},
        {"type": "list", "html":
         '<ul>'
         '<li>結構：<b>背光 → 偏光片 → TFT 陣列 → 液晶 → 彩色濾光片 → 偏光片</b>。</li>'
         '<li>背光（白光）穿過 <b>R／G／B 彩色濾光片</b>產生三個次像素，亮度各自由液晶控制，'
         '視網膜把三個次像素<b>空間並置混色</b>整合成一個像素顏色。</li>'
         '<li>和 CRT 不同：CRT 是螢光體自己發光；LCD 是「濾光 + 調變」。但同樣是<b>加法混色</b>。</li>'
         '<li>投影機用<b>色輪</b>（color wheel）分時產生 R、G、B，靠時間積分混色。</li>'
         '</ul>'},
        {"type": "h3", "text": "sRGB → XYZ 三步驟（超愛考流程題）"},
        {"type": "def", "title": "Step 1：8-bit → 正規化（0–1）", "html":
         '<p>\\[R\'_{sRGB}=R_{(8)}/255,\\qquad G\'_{sRGB}=G_{(8)}/255,\\qquad B\'_{sRGB}=B_{(8)}/255\\]</p>'},
        {"type": "def", "title": "Step 2：正規化 → 線性（gamma decode）", "html":
         '<p>講義的門檻值是 <b>0.03928</b>（多數教科書寫 0.04045，兩者差在 IEC 版本；<b>考試照講義寫 0.03928</b>）：</p>'
         '<p>\\[C_{sRGB}=\\frac{C\'_{sRGB}}{12.92}\\quad \\text{當 } C\'_{sRGB}\\le 0.03928\\]</p>'
         '<p>\\[C_{sRGB}=\\left[\\frac{C\'_{sRGB}+0.055}{1.055}\\right]^{2.4}\\quad \\text{當 } C\'_{sRGB}\\ge 0.03928\\]</p>'
         '<p>（C 代表 R、G、B，各自獨立計算。）這一步是在「把螢幕的非線性階調反過來」，'
         '還原成<b>與亮度成正比</b>的線性值。</p>'},
        {"type": "def", "title": "Step 3：線性 RGB → XYZ（矩陣）", "html":
         '<p>\\[\\begin{bmatrix}X\\\\Y\\\\Z\\end{bmatrix}='
         '\\begin{bmatrix}0.4124 & 0.3576 & 0.1805\\\\'
         '0.2126 & 0.7152 & 0.0722\\\\'
         '0.0193 & 0.1192 & 0.9505\\end{bmatrix}'
         '\\begin{bmatrix}R_{sRGB}\\\\G_{sRGB}\\\\B_{sRGB}\\end{bmatrix}\\]</p>'
         '<p>這個矩陣是 sRGB（<b>D65 白點</b>）的標準矩陣，第二列加起來 = 1（因為灰色時 Y 應等於 RGB 值）。</p>'},
        {"type": "warn", "title": "順序不能顛倒", "html":
         '<p><b>正規化 → 線性化 → 矩陣</b>。'
         '直接對 8-bit 數值做矩陣轉換是錯的（因為 8-bit 是<b>非線性</b>編碼）；'
         '先矩陣再線性化也錯。這題考過原題：答案就是「RGB 正規化 → RGB 線性化 → 矩陣轉換」。</p>'},
        {"type": "h3", "text": "顯示器的三個關鍵參數"},
        {"type": "list", "html":
         '<ul>'
         '<li><b>色溫 Color temperature</b>：白點在黑體軌跡上的位置（螢幕常用 D65 = 6500 K）。</li>'
         '<li><b>色域 Color gamut</b>：在色度圖上能重現的<b>三角形面積</b>（三個原色的頂點決定）。</li>'
         '<li><b>階調特性 Tone response</b>：輸入訊號 → 輸出亮度的曲線，用 <b>γ</b> 描述。</li>'
         '</ul>'},
        {"type": "def", "title": "階調反應曲線 TRC 與 gamma", "html":
         '<p>\\[Y = X^{\\gamma}\\]</p>'
         '<p>\\(X\\)＝正規化訊號（0–1）、\\(Y\\)＝正規化亮度。<b>γ 越大，中間調越暗</b>。'
         '典型值 γ≈2.2（講義曲線示範 1.8 與 2.6），sRGB 的實際曲線接近 γ=2.4 的指數＋線性段。</p>'
         '<p>量法：R、G、B 分開送 0–255（間隔 16），用色度計／分光光度計量亮度，'
         '再對 \\(Y=X^\\gamma\\) 擬合 → 得到三個通道各自的 TRC。'
         '「為什麼要分三個通道量」＝因為 R、G、B 的 gamma 通常不完全相同。</p>'},
        {"type": "ex", "title": "γ 計算例", "html":
         '<p>訊號 0.5、γ=2.2 → \\(Y=0.5^{2.2}\\approx0.218\\)（只有 21.8% 亮度）。</p>'
         '<p>訊號 0.5、γ=1.8 → \\(0.5^{1.8}\\approx0.287\\)。<b>γ 越小中間調越亮。</b></p>'},
        {"type": "h3", "text": "色域比較與實務應用"},
        {"type": "table", "html":
         '<table><thead><tr><th>色域</th><th>覆蓋</th><th>場合</th></tr></thead><tbody>'
         '<tr><td>sRGB</td><td>≈ NTSC 72%，最小</td><td>網頁、一般螢幕（IEC 規定）</td></tr>'
         '<tr><td>Adobe RGB</td><td>比 sRGB 大（綠／青更廣）</td><td>印刷、攝影</td></tr>'
         '<tr><td>DCI-P3</td><td>介於兩者，電影工業</td><td>數位電影、近年手機</td></tr>'
         '<tr><td>BT.2020</td><td>最大</td><td>ITU 超高解析電視（4K/8K）</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0"><b>三個色域應用例</b>：①顯示器色域變換與模擬；'
         '②考慮環境光後<b>暗部色域變小、彩度變差</b>（黑色被環境光「抬高」）；'
         '③螢幕色 vs 列印色 → 印表機色域小，鮮綠印出來就變濁（原題答案：<b>兩者色域不同</b>）。</p>'},
        {"type": "warn", "html":
         '<p>「可校色的顯示器」＝支援硬體 LUT／能調整 RGB gain、gamma、白點，'
         '配合色彩管理（ICC）才能做到跨裝置一致。</p>'},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s8",
    "label": "§8",
    "title_zh": "色彩再現的目標、色彩修正與色覺障礙",
    "title_en": "Color Reproduction · Color Correction · CVD（CH3-5）",
    "blocks": [
        {"type": "p", "html":
         "色彩再現不是只有「像不像」一種標準。Hunt（R.W.G. Hunt, 1970）把目標分成幾層，"
         "越往下越寬鬆、也越符合實務。"},
        {"type": "table", "html":
         '<table><thead><tr><th>種類</th><th>要求</th><th>白點</th><th>備註</th></tr></thead><tbody>'
         '<tr><td><b>光譜再現</b> Spectral</td><td>再現的<b>光譜分佈完全相同</b></td><td>相同</td>'
         '<td>最嚴格，幾乎不可能（需要同材質、同光源）</td></tr>'
         '<tr><td><b>色度學再現</b> Colorimetric</td><td>同一觀測條件下<b>三刺激值 XYZ 相同</b></td><td>相同</td>'
         '<td>允許同色異譜；<b>考題最愛這個</b></td></tr>'
         '<tr><td><b>精確再現</b> Exact</td><td>所有條件下看起來都一樣</td><td>相同</td>'
         '<td>實務上要靠光譜相同才做到</td></tr>'
         '<tr><td><b>等效再現</b> Equivalent</td><td>不同光譜、但在<b>各自的觀測條件</b>下看起來一樣</td>'
         '<td>可以不同</td><td>跨媒體（螢幕 vs 印刷）常用</td></tr>'
         '<tr><td><b>對應再現</b> Corresponding</td><td>觀看條件不同（亮度、環境、尺寸）仍感覺一致</td>'
         '<td>依條件</td><td>電影院 vs 家裡電視</td></tr>'
         '<tr><td><b>偏好再現</b> Preferred</td><td>不求相等，求<b>看起來更討喜</b></td><td>—</td>'
         '<td>記憶色：皮膚、天空、草綠都會被「加强」</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">講義的圖都是用「光譜曲線」對照說明：'
         '白點相同與否、光譜是否重疊，就是這幾種再現的差別。</p>'},
        {"type": "ex", "title": "辨認題的判準", "html":
         '<p>題目若說「<b>不同光譜、相同觀測條件下 XYZ 相同</b>」→ <b>色度學再現 Colorimetric</b>。</p>'
         '<p>若說「<b>光譜完全相同</b>」→ 光譜再現。若說「為了皮膚更好看而刻意偏紅」→ 偏好再現。</p>'},
        {"type": "h3", "text": "色彩修正（Color correction）"},
        {"type": "list", "html":
         '<li><b>正向轉換 Forward</b>：裝置訊號（RGB）→ XYZ／Lab（描述這個裝置的色彩特性）。</li>'
         '<li><b>反向轉換 Inverse</b>：想要的 XYZ／Lab → 裝置訊號（求出該送什麼值）。</li>'
         '<li>正向可以做表／模型，<b>反向沒有解析解</b>，通常用查表 + 內插（3D LUT）或反覆逼近。</li>'
         '<li>關係非線性（階調、通道串擾）時，<b>多項式回歸 polynomial regression</b> 比線性縮放有效；'
         '這也是講義原題的答案。</li>'
         '</ul>'},
        {"type": "h3", "text": "色覺障礙（CVD）"},
        {"type": "list", "html":
         '<ul>'
         '<li>起點：<b>John Dalton（1766–1844）</b>自己就是紅綠色盲，最早描述此現象。</li>'
         '<li><b>混淆色線 confusion line</b>：色度圖上，CVD 患者分不出來的顏色連成的線；'
         '線的方向對應哪一型缺損。</li>'
         '<li>分型（依 LMS 哪一組出問題）：<b>第 1 型 protan（L 錐）</b>、'
         '<b>第 2 型 deutan（M 錐）</b>、<b>第 3 型 tritan（S 錐）</b>。'
         '紅綠色盲（protan/deutan）最常見，藍黃色盲（tritan）罕見。</li>'
         '</ul>'},
        {"type": "table", "title": "四種檢測法（配對題）", "html":
         '<table><thead><tr><th>方法</th><th>做法</th><th>關鍵字</th></tr></thead><tbody>'
         '<tr><td><b>假性同色檢測</b> Pseudoisochromatic</td><td>看色點圖卡念數字（石原氏 Ishihara）</td>'
         '<td>最普及、只能篩檢紅綠</td></tr>'
         '<tr><td><b>數位式</b> Digital</td><td>螢幕版的色點／圖形測驗</td><td>需要校準過的螢幕</td></tr>'
         '<tr><td><b>色彩排列</b> Color arrangement（Farnsworth D-15 / Munsell 100 hue）</td>'
         '<td>把色票<b>依色相順序排</b>，看哪裡排錯</td><td>評估<b>辨色能力</b>、可定量錯誤分數</td></tr>'
         '<tr><td><b>色覺鏡</b> Anomaloscope</td><td>調整紅綠比例讓兩半同色</td><td>最精確、可判嚴重度</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">原題：「請人把色蓋依色相排列、評估辨色能力」→ <b>Farnsworth D-15 色彩排列檢測</b>。</p>'},
        {"type": "p", "html":
         "延伸：<b>色覺障礙模擬</b>（把影像轉成 protan/deutan 看到的樣子）是 UI／地圖設計的標準流程；"
         "講義也提到這對「用顏色當唯一編碼」的圖表是警訊。"},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s9",
    "label": "§9",
    "title_zh": "智慧健康照明（選讀，可能 1–2 題）",
    "title_en": "Healthy Lighting（智慧健康照明.pdf）",
    "blocks": [
        {"type": "p", "html":
         "這是老師的延伸／專題講義，跟 CH3 的色溫、光譜直接相關，考 1～2 題名詞題的機率不低。"
         "優先記<b>三層次、動態照明時程、CIE-277 的倍數</b>三件事。"},
        {"type": "def", "title": "健康照明三層次", "html":
         '<ol><li><b>安全的光</b>：避免藍紫光傷害。</li>'
         '<li><b>健康的光</b>：睡得好、工作效率高。</li>'
         '<li><b>醫療的光</b>：失眠、憂鬱症、失智、阿茲海默的輔助治療。</li></ol>'},
        {"type": "table", "title": "一天的動態照明配方（胡能忠教授團隊）", "html":
         '<table><thead><tr><th>時段</th><th>色溫變化</th><th>目的</th></tr></thead><tbody>'
         '<tr><td>06:00–10:00</td><td>2600 K → 6500 K</td><td>朝陽，調節醒睡節律</td></tr>'
         '<tr><td>10:00–15:00</td><td>6500 K → 12000 K</td><td>誘發警覺度</td></tr>'
         '<tr><td>15:00–18:00</td><td>6500 K → 2600 K</td><td>夕陽</td></tr>'
         '<tr><td>18:00–24:00</td><td>1600 K → 3600 K</td><td>放鬆與助眠</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">記憶邏輯：<b>早上偏藍（喚醒）、中午最藍、傍晚轉黃、晚上最紅（助眠）</b>。</p>'},
        {"type": "list", "html":
         '<ul>'
         '<li><b>晝夜節律</b>由大腦<b>視交叉上核 SCN</b>控制，靠光線校正生理時鐘。</li>'
         '<li>晨光 → <b>皮質醇 cortisol</b>、<b>血清素 serotonin</b>↑、體溫與血壓↑ → 清醒。</li>'
         '<li>日落 → <b>褪黑激素 melatonin</b>↑ → 想睡；<b>白天分泌過多褪黑激素與憂鬱、失眠有關</b>。</li>'
         '<li>光線治療（light therapy）＝用特定強度／波長／光譜重新設定節律；'
         '光會抑制血清素轉成褪黑激素。</li>'
         '</ul>'},
        {"type": "def", "title": "CIE-277（老人照明）的數字", "html":
         '<ul>'
         '<li>老人要在視網膜清晰成像，需要比年輕人多 <b>1.3 倍</b>照度。</li>'
         '<li>照度 10 lx → 需 <b>2.9 倍</b>；100 lx → <b>2.6 倍</b>；400 lx → <b>2.4 倍</b>'
         '（越暗的環境，差距越大）。</li>'
         '<li>3000 K 燈具下需 <b>1.5 倍</b>；5000 K 燈具下需 <b>2 倍</b>。</li>'
         '<li>藍光 <b>400–440 nm</b> 是黃斑病變風險因子，應被濾除；'
         '<b>450–550 nm</b> 對老人易造成強烈生理刺激。</li>'
         '<li>高亮度眩光讓老人不適 → 需防眩。</li>'
         '</ul>'},
        {"type": "p", "html":
         "專有名詞（可能出選擇題的感覺）：<b>CS 值（circadian stimulus）</b>用於「光環境」層級；"
         "<b>CAF（circadian action factor）</b>、<b>melanopic effect factor</b> 用於「燈具」層級。"
         "研究結論：<b>動態色溫光源</b>比固定色溫更能增加 δ 波（深睡）與副交感活性（HRV 的 nHFP），"
         "長照場域 <b>6000 lx / 5000 K</b> 的睡眠效率最好。"},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "apA",
    "label": "A",
    "title_zh": "公式速查表",
    "title_en": "Formula Sheet",
    "blocks": [
        {"type": "h3", "text": "光度學"},
        {"type": "table", "html":
         '<table><tbody>'
         '<tr><td>立體角</td><td>\\(\\Omega=2\\pi(1-\\cos\\alpha)\\)，整球 \\(4\\pi\\ \\mathrm{sr}\\)</td></tr>'
         '<tr><td>光強度 → 光通量</td><td>\\(\\Phi=I\\cdot2\\pi(1-\\cos\\alpha)\\)；全方向 \\(\\Phi=4\\pi I=12.57I\\)</td></tr>'
         '<tr><td>照度</td><td>\\(E=\\dfrac{I\\cos\\theta}{d^2}\\)</td></tr>'
         '<tr><td>光通量（頻譜）</td><td>\\(\\Phi_v=683\\int\\Phi_\\lambda V(\\lambda)\\,d\\lambda\\)</td></tr>'
         '<tr><td>朗伯光源</td><td>\\(I(\\theta)=I_0\\cos\\theta\\)，\\(\\Phi=\\pi I_0=\\pi LA\\)</td></tr>'
         '<tr><td>朗伯照度</td><td>\\(E_\\theta=E_0\\cos^4\\theta\\)，\\(E_0=L_0A_1/D^2\\)</td></tr>'
         '<tr><td>積分球</td><td>\\(dE=\\dfrac{L\\,dA}{4r^2}\\)（與角度無關）</td></tr>'
         '<tr><td>峰值效率</td><td>555 nm、\\(V=1\\)、\\(683\\ \\mathrm{lm/W}\\)</td></tr>'
         '</tbody></table>'},
        {"type": "h3", "text": "色彩度量"},
        {"type": "table", "html":
         '<table><tbody>'
         '<tr><td>物體色三刺激值</td><td>\\(X=k\\sum R(\\lambda)P(\\lambda)\\bar x(\\lambda)\\Delta\\lambda\\)（Y、Z 同）</td></tr>'
         '<tr><td>正規化</td><td>\\(k=100/\\sum P\\bar y\\Delta\\lambda\\) → 白 \\(Y=100\\)</td></tr>'
         '<tr><td>色度座標</td><td>\\(x=\\dfrac{X}{X+Y+Z},\\ y=\\dfrac{Y}{X+Y+Z},\\ z=1-x-y\\)</td></tr>'
         '<tr><td>等能量白</td><td>\\((x,y)=(1/3,1/3)\\)；\\((u\',v\')=(0.2105,0.4737)\\)</td></tr>'
         '<tr><td>u′v′</td><td>\\(u\'=\\dfrac{4x}{-2x+12y+3}=\\dfrac{4X}{X+15Y+3Z}\\)，'
         '\\(v\'=\\dfrac{9y}{-2x+12y+3}=\\dfrac{9Y}{X+15Y+3Z}\\)</td></tr>'
         '<tr><td>L*a*b*</td><td>\\(L^*=116f(Y/Y_n)-16\\)，\\(a^*=500[f(X/X_n)-f(Y/Y_n)]\\)，'
         '\\(b^*=200[f(Y/Y_n)-f(Z/Z_n)]\\)</td></tr>'
         '<tr><td>f(t) 分段</td><td>\\(t^{1/3}\\)（\\(t\\ge0.008856\\)）；\\(7.787t+16/116\\)（\\(t<0.008856\\)）</td></tr>'
         '<tr><td>LCh</td><td>\\(C^*=\\sqrt{a^{*2}+b^{*2}}\\)，\\(h=\\tan^{-1}(b^*/a^*)\\)</td></tr>'
         '<tr><td>ΔE*ab</td><td>\\(\\sqrt{(\\Delta L^*)^2+(\\Delta a^*)^2+(\\Delta b^*)^2}\\)</td></tr>'
         '<tr><td>ΔE*94</td><td>\\(S_L=1,\\ S_C=1+0.045C^*,\\ S_H=1+0.015C^*\\)</td></tr>'
         '<tr><td>ΔE00 旋轉</td><td>\\(R_T=-2R_C\\sin(2\\Delta\\theta)\\)，\\(\\Delta\\theta=30e^{-((\\bar H\'-275)/25)^2}\\)</td></tr>'
         '</tbody></table>'},
        {"type": "h3", "text": "顯示器"},
        {"type": "table", "html":
         '<table><tbody>'
         '<tr><td>正規化</td><td>\\(C\'=C_{(8)}/255\\)</td></tr>'
         '<tr><td>線性化</td><td>\\(C\'/12.92\\)（\\(C\'\\le0.03928\\)）；\\([(C\'+0.055)/1.055]^{2.4}\\)（\\(\\ge0.03928\\)）</td></tr>'
         '<tr><td>矩陣</td><td>\\([0.4124,0.3576,0.1805;\\ 0.2126,0.7152,0.0722;\\ 0.0193,0.1192,0.9505]\\)</td></tr>'
         '<tr><td>階調</td><td>\\(Y=X^{\\gamma}\\)，\\(\\gamma\\approx2.2\\)</td></tr>'
         '<tr><td>色溫錨點</td><td>2856 K (0.4475,0.4074)、6500 K (0.3118,0.3224)、10000 K (0.2762,0.2840)</td></tr>'
         '</tbody></table>'},
        {"type": "h3", "text": "色彩體系標記"},
        {"type": "table", "html":
         '<table><tbody>'
         '<tr><td>Munsell</td><td><b>H V/C</b>，例 5R 5/14；無彩 <b>N</b>5.5</td></tr>'
         '<tr><td>NCS</td><td><b>S sc-Hue</b>，例 S 1050-Y90R：黑 10、彩 50、白 40</td></tr>'
         '<tr><td>PCCS</td><td><b>[色相]:[明度]-[彩度]s</b>，例 2:R-4.5-9s；無彩 N-4.5</td></tr>'
         '</tbody></table>'},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "apB",
    "label": "B",
    "title_zh": "易混淆比較表與陷阱",
    "title_en": "Traps & Comparison Tables",
    "blocks": [
        {"type": "table", "title": "八組最常被搞混的對子", "html":
         '<table><thead><tr><th>A</th><th>B</th><th>分辨關鍵</th></tr></thead><tbody>'
         '<tr><td>Illuminance 照度（lx）</td><td>Luminance 輝度（nit）</td><td>「被照亮的面」vs「發光的面」</td></tr>'
         '<tr><td>Radiometry（W）</td><td>Photometry（lm）</td><td>有沒有乘 \(V(\\lambda)\)</td></tr>'
         '<tr><td>Isotropic</td><td>Lambertian</td><td>I 相同 vs L 相同</td></tr>'
         '<tr><td>加法混色 RGB</td><td>減法混色 CMY</td><td>越加越亮 vs 越加越暗</td></tr>'
         '<tr><td>配色函數 \\(\\bar x\\bar y\\bar z\\)</td><td>錐狀感度 l m s</td><td>心理物理實驗 vs 生理感光</td></tr>'
         '<tr><td>L*a*b*</td><td>L*u*v*</td><td>物體色 vs 光源色</td></tr>'
         '<tr><td>色度計</td><td>分光光度計</td><td>濾片讀三刺激值 vs 量整條光譜</td></tr>'
         '<tr><td>色度學再現</td><td>光譜再現</td><td>XYZ 相同 vs 光譜相同</td></tr>'
         '</tbody></table>'},
        {"type": "warn", "title": "十個一句話陷阱", "html":
         '<ol>'
         '<li>「瓦數越大越亮」→ 錯，lm 才是亮度。</li>'
         '<li>「照度與距離成反比」→ 錯，與距離<b>平方</b>成反比。</li>'
         '<li>「色度圖上距離等於色差」→ 錯，才需要 u′v′。</li>'
         '<li>「z 座標要另外量」→ 不用，\\(z=1-x-y\\)。</li>'
         '<li>「物體反射光譜會隨光源改變」→ 錯，變的是光源與三刺激值。</li>'
         '<li>「8-bit RGB 直接乘矩陣」→ 錯，要先正規化再線性化。</li>'
         '<li>「Lab 的參考白不影響結果」→ 錯，白點換了 Lab 就變。</li>'
         '<li>「ΔE 越大越像」→ 相反。</li>'
         '<li>「色票比色名不利於計算」→ 對，但色票張數有限；色名則是「好懂但無法算」。</li>'
         '<li>「暗適應只要幾秒」→ 約 30 分鐘、1 小時到極值。</li>'
         '</ol>'},
        {"type": "table", "title": "四種色覺檢測速記", "html":
         '<table><thead><tr><th>想測什麼</th><th>用哪個</th></tr></thead><tbody>'
         '<tr><td>快速篩檢紅綠色盲</td><td>假性同色圖卡（石原氏）</td></tr>'
         '<tr><td>精確判定缺損類型與嚴重度</td><td>色覺鏡 anomaloscope</td></tr>'
         '<tr><td>評估辨色能力（排序錯誤分數）</td><td>色彩排列 D-15 / 100 hue</td></tr>'
         '<tr><td>用螢幕做大量篩檢</td><td>數位式色覺檢測</td></tr>'
         '</tbody></table>'},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "apC",
    "label": "C",
    "title_zh": "考前 60 分鐘清單",
    "title_en": "Last-Hour Checklist",
    "blocks": [
        {"type": "key", "title": "進考場前一定要能默寫這 12 項", "html":
         '<ol>'
         '<li>四個光度量 + 單位（lm、cd、lx、nit）</li>'
         '<li>\\(\\Phi=4\\pi I\\) 與 \\(\\Phi=I\\cdot2\\pi(1-\\cos\\alpha)\\)</li>'
         '<li>\\(E=I\\cos\\theta/d^2\\)</li>'
         '<li>朗伯：\\(I=I_0\\cos\\theta\\)、\\(\\Phi=\\pi LA\\)、\\(E_\\theta=E_0\\cos^4\\theta\\)</li>'
         '<li>\\(V(\\lambda)\\) 峰值 555 nm、683 lm/W</li>'
         '<li>\\(x,y,z\\) 定義與 \\(x+y+z=1\\)</li>'
         '<li>色度圖四地標（光譜軌跡／紫色邊界／等能量白／黑體軌跡）</li>'
         '<li>u′v′ 兩條公式</li>'
         '<li>Lab 三條公式 + f(t) 的 0.008856 與 7.787</li>'
         '<li>ΔE*ab 開根號公式（並會手算 5 這種數字）</li>'
         '<li>sRGB 三步驟順序 + 矩陣第一列</li>'
         '<li>Munsell 5R 5/14、NCS S 1050-Y90R、PCCS 2:R-4.5-9s 三個標記怎麼讀</li>'
         '</ol>'},
        {"type": "list", "html":
         '<ul>'
         '<li><b>帶計算機</b>（手機禁用）。計算機先確認能算 \\(x^y\\)、\\(\\sqrt{}\\)、三角函數反函數。</li>'
         '<li>選擇題先掃一遍：<b>英文問句＋中英對照選項</b>，看不懂英文就看中文那行。</li>'
         '<li>計算題先把公式寫上去（部分分數），再代數字。</li>'
         '<li>單位一定要寫：lm / cd / lx / nit / K / nm。</li>'
         '<li>算 ΔE、xy、Lab 時<b>保留 3～4 位小數</b>，最後再取捨。</li>'
         '<li>不會的先跳過，選擇題 60% 先拿穩再回頭算。</li>'
         '</ul>'},
        {"type": "note", "html":
         "最後提醒：本範圍與題型是依 iLearn 公告（「選擇題至少 60%」「帶計算機」「12/15 13:20」）"
         "與講義內容推得，<b>公告沒有列出章節範圍</b>。考試前若有同學轉述老師課堂補充，以老師說的為準。"},
    ]
})
