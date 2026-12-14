// 由 build.py 自動產生，請勿手改
window.CE_DATA = {
 "meta": {
  "title": "色彩工程學 · 期末衝刺",
  "subtitle": "1151 COLOR ENGINEERING（光電二合）｜Ch1 光度學 → Ch3 色彩度量 · 色差 · 顯示器",
  "exam": "12/15（二）13:20 筆試 · 帶計算機 · 禁手機與講義 · 選擇題 ≥60%",
  "updated": "2026-12-13"
 },
 "sections": [
  {
   "id": "intro",
   "label": "00",
   "title_zh": "考試資訊與使用方式",
   "title_en": "Exam Logistics · How to use this site",
   "blocks": [
    {
     "type": "key",
     "title": "期末考（iLearn 公告原文）",
     "html": "<ul><li><b>時間：12/15（二）下午 1:20 開始</b>，筆試。</li><li><b>要帶計算機</b>；<b>不能用手機</b>；<b>不能帶講義</b>（考場不開書）。</li><li><b>選擇題至少 60%</b>（老師原文：「選擇題少 60%」），其餘為計算／問答。</li><li>12/8、12/22 是<b>期末報告</b>時間，與筆試分開。</li><li>11/24、12/1 不上課，就是留給你準備的時間。</li></ul><p style=\"margin:8px 0 0\">推論（非公告明文）：這門課<b>沒有期中考</b>，只有期末考，所以範圍是<b>整學期 CH1～CH3 全部</b>，不是只有 11/10 之後的 CH3。</p>"
    },
    {
     "type": "p",
     "html": "期末考選擇題佔六成以上，代表<b>觀念辨認題</b>（哪個公式／哪種體系／哪個現象）比長篇推導更值錢。老師每一份講義裡都埋了 1～2 題「Quick Question」，那種句型就是考題的長相：英文問句 + 中英對照選項。本站把<b>講義裡出現過的每一題</b>都收進題庫了。"
    },
    {
     "type": "warn",
     "title": "拿 70 / 80 分的策略差異",
     "html": "<ul><li><b>保 70</b>：把 CH3-1～CH3-3 的<b>名詞與現象</b>背熟（加法／減法混色、三刺激值、色度圖三個邊界、同色異譜、Munsell／NCS 標記法），這部分幾乎全是選擇題。</li><li><b>衝 80</b>：加算<b>四種計算</b>——光度學四大量換算、xyY 座標、L*a*b* 與 ΔE、sRGB→XYZ 三步驟。這些一題 5～10 分，會算就拉開差距。</li><li>CH1（光度學）與 CH3-3／CH3-4（色度學）是<b>唯二有公式</b>的章節，也是唯一能靠練習拿滿分的地方；CH2（眼睛解剖）純記憶，用零碎時間看圖。</li></ul>"
    },
    {
     "type": "h3",
     "text": "建議的三天讀法"
    },
    {
     "type": "list",
     "html": "<ol><li><b>第 1 天</b>：§1 光度學 → §3 色彩理論 → 做題庫（只挑這三章的題）。<b>動手玩「光度實驗室」與「混色實驗室」</b>，把公式變成畫面。</li><li><b>第 2 天</b>：§5 色度圖 → §6 Lab／ΔE → §7 sRGB。這三節全部有計算，<b>每一題都在紙上算一次</b>，別只看懂。</li><li><b>第 3 天（考前一天）</b>：§4 色彩體系 + §2 眼睛 + §8 再現／色覺障礙（背多分），然後做一次 30 題綜合測驗，錯題本練到全對，最後掃 §附錄 A 公式表。</li></ol>"
    },
    {
     "type": "note",
     "html": "本站所有內容都出自你 iLearn 上的 9 份講義（CH1-1、CH1-2／1013、CH2、CH3-1～CH3-5、智慧健康照明、中文講義參考）。標「×」的段落是老師講義沒寫、但考試很可能延伸的補充，可以最後再看。"
    },
    {
     "type": "h3",
     "text": "新增：每節最後的「🧪 加強例題」與「深入解析」"
    },
    {
     "type": "p",
     "html": "這版多了兩層東西。每一節的本文後面會先接上一段<b>深入解析</b>（把講義一句話帶過的地方拆開來講、補推導、補對照表），最後才是一組<b>加強例題</b>：每題都有「下一步」按鈕，一步一個動作，先自己在紙上算完再按。例題的標示 ★ 是難度（●●● 最難）。"
    },
    {
     "type": "list",
     "html": "<ul><li>只想抓分數：本文章節 + 公式速查表（附錄 A）就夠。</li><li>想真的會算：每節的加強例題全部做一次，錯的抄到紙上重算。</li><li>想要觀念更紮實：深入解析裡的表格與推導，考試不一定直接考，但題目一變形就看得出有沒有讀懂。</li></ul>"
    },
    {
     "type": "note",
     "html": "這一版新增了 <b>17 張圖解</b>（inline SVG，離線也看得到）：每個計算章節的本文後面都會出現「圖解：…」，把公式對應的幾何畫出來。看不懂文字時先看圖，再回頭讀那一段，通常就會通了。"
    }
   ]
  },
  {
   "id": "s1",
   "label": "§1",
   "title_zh": "光的本質與輻射度／光度學",
   "title_en": "Light · Radiometry & Photometry（CH1-1、CH1-2）",
   "blocks": [
    {
     "type": "def",
     "title": "三個核心分野",
     "html": "<table><tbody><tr><th>分類</th><th>在問什麼</th><th>單位／依據</th></tr><tr><td>輻射度量 Radiometry</td><td>客觀上有<b>多少能量</b>（絕對功率）</td><td>W、W/m²、W/sr…</td></tr><tr><td>光度測定 Photometry</td><td>人眼<b>看起來多亮</b>（乘上 \\(V(\\lambda)\\) 加權）</td><td>lm、cd、lx、nit</td></tr><tr><td>光譜測定 Spectrometry</td><td>能量<b>分布在哪些波長</b></td><td>nm、頻譜曲線</td></tr></tbody></table><p style=\"margin:8px 0 0\">記法：<b>Radiometry 管物理、Photometry 管眼睛。</b>同一個 LED，輻射功率 1 W 但可能只有 0.1 W 落在可見光、其中又只有一部分被眼睛「當成亮的」。</p>"
    },
    {
     "type": "p",
     "html": "可見光範圍 <b>380 nm ～ 780 nm</b>（講義寫 380–780；很多書寫 400–700）。光速 \\(c_0 = 299{,}792{,}458\\ \\mathrm{m/s} \\approx 3\\times10^8\\ \\mathrm{m/s}\\)，換算好用：\\(30\\ \\mathrm{cm/ns}\\)。光子能量"
    },
    {
     "type": "div",
     "html": "<p>\\[E = \\frac{hc}{\\lambda}\\]</p><p>波長越短、能量越高 → 這就是為什麼<b>紫外光會傷眼、紅外光只會熱</b>。</p>"
    },
    {
     "type": "list",
     "html": "<ul><li><b>瑞利散射</b>（Rayleigh）：短波長散射強（\\(\\propto 1/\\lambda^4\\)）→ 天空藍、夕陽紅。</li><li><b>薄膜干涉</b>：肥皂泡、油膜的彩色。</li><li><b>螢光</b>：吸收短波長、放出長波長 → 螢光咖哩飯、螢光筆。</li><li><b>吸收／穿透／反射／散射</b>：光與介質互動的四種基本行為，決定了物體的「物體色」。</li></ul>"
    },
    {
     "type": "h3",
     "text": "四個一定要分清楚的量"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>量</th><th>中文</th><th>定義</th><th>符號／單位</th><th>生活例</th></tr></thead><tbody><tr><td>Luminous flux</td><td>光通量</td><td>光源「總共」發出的光，單位時間的能量（經 \\(V(\\lambda)\\) 加權）</td><td>\\(\\Phi\\)／lm（流明）</td><td>燈泡包裝上的 800 lm</td></tr><tr><td>Luminous intensity</td><td>光強度</td><td>「某個方向」單位立體角內的光通量 \\(I=d\\Phi/d\\omega\\)</td><td>\\(I\\)／cd（燭光）</td><td>手電筒的聚光能力</td></tr><tr><td>Illuminance</td><td>照度</td><td>「被打到的表面」單位面積收到的光通量 \\(E=d\\Phi/dA\\)</td><td>\\(E\\)／lx（勒克斯 = lm/m²）</td><td>桌面夠不夠亮（看書 500 lx）</td></tr><tr><td>Luminance</td><td>輝度（亮度）</td><td>「表面看出去」單位投影面積、單位立體角的光通量</td><td>\\(L\\)／nit = cd/m²</td><td>螢幕刺不刺眼（手機 500 nit）</td></tr></tbody></table>"
    },
    {
     "type": "warn",
     "title": "最常考的兩組混淆",
     "html": "<ul><li><b>Illuminance（照度 E，被照面）vs Luminance（輝度 L，發光面）。</b>桌面是「照度」，燈管／螢幕表面是「輝度」。單位：lx 屬於照度、nit 屬於輝度。</li><li><b>Radiant flux（W）vs Luminous flux（lm）。</b>100 W 紅外光打在人眼上<b>看不到</b>；1 W 紅光卻看得到 → 所以「亮不亮」不能用 W 判斷，要用 lm。</li></ul>"
    },
    {
     "type": "h3",
     "text": "立體角與「點光源到底發多少光」"
    },
    {
     "type": "p",
     "html": "立體角 \\(\\Omega\\) 的單位是球面度 sr，整顆球是 \\(4\\pi\\ \\mathrm{sr}\\)。一個半角 \\(\\alpha\\) 的圓錐張開的立體角："
    },
    {
     "type": "div",
     "html": "<p>\\[\\Omega = 2\\pi(1-\\cos\\alpha) \\qquad\\Rightarrow\\qquad \\Phi = I\\cdot 2\\pi(1-\\cos\\alpha)\\]</p><p>整顆球（\\(\\alpha = 180^\\circ\\)）時 \\(\\Phi = I\\cdot 4\\pi = 12.57\\,I\\)。</p>"
    },
    {
     "type": "ex",
     "title": "必背的換算例",
     "html": "<p>某燈泡在每個方向的強度都是 100 cd，求總光通量。</p><p>\\[\\Phi = I \\times 4\\pi = 100 \\times 12.57 \\approx 1257\\ \\mathrm{lm}\\]</p><p>若只算 120° 光束角（\\(\\alpha = 60^\\circ\\)）：\\(\\Phi = 100 \\times 2\\pi(1-\\cos 60^\\circ) = 100 \\times 2\\pi \\times 0.5 \\approx 314\\ \\mathrm{lm}\\)。</p>"
    },
    {
     "type": "h3",
     "text": "三個照明傳遞公式（會算就贏一半）"
    },
    {
     "type": "def",
     "title": "① 平方反比定律",
     "html": "<p>\\[E = \\frac{I\\cos\\theta}{d^2}\\]</p><p>照度與<b>距離平方</b>成反比，\\(\\cos\\theta\\) 修正斜射。前提：點光源、距離遠大於光源尺寸（\\(l < d/10\\) 時誤差 1%）。</p>"
    },
    {
     "type": "def",
     "title": "② 朗伯光源 Lambertian source",
     "html": "<p>定義：<b>各方向輝度 L 相同</b>的表面。因為投影面積變小，所以光強度必須跟著變：</p><p>\\[I(\\theta) = I_0\\cos\\theta \\qquad L = \\frac{I(\\theta)}{A\\cos\\theta} = \\frac{I_0}{A}\\ (\\text{定值})\\]</p><p>半球總光通量：\\(\\Phi = \\pi I_0 = \\pi L A\\)。從一點看小面積朗伯光源的照度：</p><p>\\[E_\\theta = E_0\\cos^4\\theta,\\qquad E_0 = L_0\\frac{A_1}{D^2}\\]</p><p>那個 \\(\\cos^4\\) 是「一個 \\(\\cos\\) 來自距離、一個來自斜射、一個來自投影面積、一個來自光源本身也是朗伯」的結果，老師特別愛考它跟 \\(\\cos^3\\theta\\) 的差別。</p>"
    },
    {
     "type": "warn",
     "title": "Isotropic vs Lambertian 一句話分辨",
     "html": "<p><b>Isotropic（各向同性）</b>＝每個方向的<b>光強度 I</b> 相同（遠方的星星）。<br><b>Lambertian（朗伯）</b>＝每個方向的<b>輝度 L</b> 相同（霧面紙、粗糙表面、很多 LED）。</p><p>所以朗伯光源的 I 隨角度掉、L 不掉；各向同性光源的 I 不掉、L 會變。</p>"
    },
    {
     "type": "def",
     "title": "③ 積分球為什麼能量總光通量",
     "html": "<p>球面上任兩小塊 \\(dA_1, dA_2\\) 的連線與法線夾角相同（\\(\\theta_1=\\theta_2\\)），弦長 \\(d = 2r\\cos\\theta\\)，代入後 \\(\\theta\\) 完全消掉：</p><p>\\[dE = \\frac{L\\,dA_1}{4r^2}\\quad(\\text{與角度無關})\\]</p><p>→ 牆上的讀值只跟「總共打進去多少光」有關，所以積分球量得到總光通量，不管你燈具往哪個方向發光。</p>"
    },
    {
     "type": "h3",
     "text": "發光效率（Luminous efficacy）"
    },
    {
     "type": "p",
     "html": "\\(683\\ \\mathrm{lm/W}\\) 是 <b>555 nm 單色光的理論上限</b>（明視覺峰值 \\(V(555)=1\\)）。白光因為包含很多 \\(V(\\lambda)\\) 較低的波長，效率一定低於 683。這個 683 也是光通量積分的係數："
    },
    {
     "type": "div",
     "html": "<p>\\[\\Phi_v = 683\\int_{380}^{780}\\Phi_\\lambda(\\lambda)\\,V(\\lambda)\\,d\\lambda\\ \\ (\\mathrm{lm})\\]</p>"
    },
    {
     "type": "key",
     "title": "明視覺 vs 暗視覺（兩個峰值都要記）",
     "html": "<p>光度學的 <b>V(λ)</b> 是<b>明視覺（photopic）</b>曲線，峰值 <b>555 nm</b>；暗視覺（scotopic）另有一條 <b>V′(λ)</b>，峰值往藍移到大約 <b>507 nm</b>（稱為 <b>Purkinje shift</b>）。這就是為什麼入夜後「紅花看起來變黑、藍花反而亮」。考試若問「暗視覺最敏感的波長」→ 507 nm，不是 555 nm。</p>"
    },
    {
     "type": "warn",
     "html": "<p><b>Wall-plug efficiency（插座效率）</b>才是把「輸入電功率」算進去（lm/W 的 W 是電功率）。燈泡瓦數 ≠ 亮度：10 W LED 可能比 60 W 白熾燈還亮。考題問「燈泡瓦數可直接判斷亮度嗎」→ 不行。</p>"
    },
    {
     "type": "prac",
     "title": "隨堂三題（答案在解說）",
     "html": "<ol><li>100 W 紅外光 vs 1 W 紅光，哪個「看起來」較亮？</li><li>1 W 藍光、1 W 綠光、1 W 紅光，哪個最亮？</li><li>某點光源 500 cd 垂直照在 2 m 外的桌面，照度多少？移到 3 m 呢？</li></ol><p style=\"margin-top:8px\"><b>答：</b>①1 W 紅光（紅外光 \\(V\\approx 0\\)）；②綠光（\\(V\\) 在 555 nm 最大）；③\\(500/4=125\\ \\mathrm{lx}\\)，\\(500/9\\approx 55.6\\ \\mathrm{lx}\\)。</p>"
    },
    {
     "type": "h3",
     "text": "深入：四個量之間的換算鏈"
    },
    {
     "type": "p",
     "html": "光度學的計算題幾乎都是這條鏈上的一兩步。動手前先問自己：<b>題目給的是哪一個量、要的是哪一個量</b>，再看中間那一步需要什麼條件（等向？朗伯？球面？）。"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>從</th><th>到</th><th>公式</th><th>需要的前提</th></tr></thead><tbody><tr><td>Φ</td><td>I</td><td>\\(I=\\Phi/4\\pi\\)</td><td>等向光源</td></tr><tr><td>I</td><td>Φ</td><td>\\(\\Phi=4\\pi I\\)；\\(\\Phi=2\\pi I(1-\\cos\\alpha)\\)</td><td>整顆球／半角 α 的圓錐</td></tr><tr><td>I</td><td>E</td><td>\\(E=I\\cos\\theta/d^2\\)</td><td>點光源、垂直距離 d</td></tr><tr><td>L</td><td>I</td><td>\\(I_0=LA\\)</td><td>朗伯光源、法線方向</td></tr><tr><td>L</td><td>Φ</td><td>\\(\\Phi=\\pi LA\\)</td><td>朗伯光源、只算半球</td></tr><tr><td>Φ</td><td>E</td><td>\\(E=\\Phi/(4\\pi d^2)\\)</td><td>等向光源、球面距離 d</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "深入：平方反比的分母為什麼是 d²"
    },
    {
     "type": "p",
     "html": "一顆燈泡總共發出 Φ 的光。那些光穿過距離 d 的球面時，要攤在 \\(4\\pi d^2\\) 的面積上，所以每 1 m² 只分到 \\(\\Phi/4\\pi d^2\\)。距離變兩倍，面積變四倍，照度剩四分之一——平方就是從球面積來的。"
    },
    {
     "type": "div",
     "html": "<p>\\[E=\\frac{\\Phi}{4\\pi d^2}\\quad(\\text{等向光源})\\]</p>"
    },
    {
     "type": "warn",
     "title": "什麼時候平方反比不成立",
     "html": "<ul><li>光源<b>不小</b>：距離要遠大於光源尺寸（講義給的門檻是 \\(l<d/10\\)）才能當點光源。</li><li><b>線光源／面光源</b>：靠很近時（例如燈管正下方 20 cm）會偏離平方反比，近距離衰減比 \\(1/d^2\\) 慢（長燈管接近 \\(1/d\\)）。</li><li>有<b>反射或遮擋</b>：真實房間的桌面照度還會收到牆壁反射的貢獻。</li></ul>"
    },
    {
     "type": "h3",
     "text": "深入：朗伯的 cos⁴ 是四個 cos 疊出來的"
    },
    {
     "type": "p",
     "html": "講義直接給 \\(E_\\theta=E_0\\cos^4\\theta\\)，很多人背了就忘。把它拆開就只有四個來源："
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>#</th><th>來源</th><th>貢獻</th></tr></thead><tbody><tr><td>1</td><td>光源是朗伯：法線光強度 \\(I(\\theta)=I_0\\cos\\theta\\)</td><td>1 個 cos</td></tr><tr><td>2、3</td><td>距離變長：\\(d'=D/\\cos\\theta\\) → \\(d'^2\\) 在分母</td><td>2 個 cos</td></tr><tr><td>4</td><td>接收面被斜打：有效投影面積只算 \\(\\cos\\theta\\)</td><td>1 個 cos</td></tr></tbody></table>"
    },
    {
     "type": "div",
     "html": "<p>\\[E_\\theta=\\frac{I_0\\cos\\theta}{(D/\\cos\\theta)^2}\\cos\\theta =\\frac{I_0}{D^2}\\cos^4\\theta=E_0\\cos^4\\theta\\]</p>"
    },
    {
     "type": "note",
     "html": "如果題目說「接收面一直正對光源」（例如用一個小球感測器），斜射那一項就不見了，只剩 \\(\\cos^3\\theta\\)。所以 \\(\\cos^4\\) 與 \\(\\cos^3\\) 的差別，就是「接收面有沒有正對光源」。"
    },
    {
     "type": "h3",
     "text": "深入：等向 vs 朗伯，用一顆 LED 講清楚"
    },
    {
     "type": "def",
     "title": "同一顆元件的兩種說法",
     "html": "<p>假設 LED 發光面 \\(A=1\\ \\mathrm{cm^2}\\)、亮度 \\(L=3000\\ \\mathrm{cd/m^2}\\)（霧面、朗伯）。</p><p>法線方向：\\(I_0=LA=3000\\times10^{-4}=0.3\\ \\mathrm{cd}\\)。</p><p>45° 方向：\\(I=0.3\\cos45^\\circ\\approx0.21\\ \\mathrm{cd}\\)，但從 45° 看過去的亮度<b>還是 3000 cd/m²</b>——因為投影面積也乘了 \\(\\cos45^\\circ\\)，一除就回去了。</p><p>這就是兩者的分界：<b>等向 → I 不變、L 變；朗伯 → L 不變、I 變。</b></p>"
    },
    {
     "type": "warn",
     "html": "<p>題目問「某燈在 0° 是 10 cd，60° 是多少？」先看有沒有說朗伯：朗伯 → \\(10\\cos60^\\circ=5\\ \\mathrm{cd}\\)；等向 → 還是 10 cd。沒看清就代 cos，是這裡最常見的錯。</p>"
    },
    {
     "type": "h3",
     "text": "圖解：把 §1 的四個量與幾何畫出來"
    },
    {
     "type": "p",
     "html": "四張圖分別對應上面的四件事：換算鏈、立體角、平方反比、cos⁴。看圖記得住，就算公式忘了一行也能推回來。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 214\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>光度學四個量的換算鏈</title><defs><marker id=\"a11\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"var(--line-2)\"/></marker></defs><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><rect x=\"18\" y=\"46\" width=\"164\" height=\"56\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"1.4\"/><text x=\"100\" y=\"70\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--fg-soft)\">光通量 Φ</text><text x=\"100\" y=\"88\" text-anchor=\"middle\" fill=\"var(--muted)\">lm（流明）</text><rect x=\"278\" y=\"46\" width=\"164\" height=\"56\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"70\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--fg-soft)\">光強度 I</text><text x=\"360\" y=\"88\" text-anchor=\"middle\" fill=\"var(--muted)\">cd（燭光）</text><rect x=\"538\" y=\"46\" width=\"164\" height=\"56\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"1.4\"/><text x=\"620\" y=\"70\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--fg-soft)\">照度 E</text><text x=\"620\" y=\"88\" text-anchor=\"middle\" fill=\"var(--muted)\">lx = lm/m²</text><rect x=\"278\" y=\"138\" width=\"164\" height=\"56\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"162\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--fg-soft)\">輝度 L</text><text x=\"360\" y=\"180\" text-anchor=\"middle\" fill=\"var(--muted)\">nit = cd/m²</text><line x1=\"184\" y1=\"74\" x2=\"274\" y2=\"74\" stroke=\"var(--line-2)\" stroke-width=\"1.6\" marker-end=\"url(#a11)\"/><text x=\"229\" y=\"62\" text-anchor=\"middle\" fill=\"var(--muted)\">÷ 4π</text><text x=\"229\" y=\"92\" text-anchor=\"middle\" fill=\"var(--muted)\">（等向光源）</text><line x1=\"444\" y1=\"74\" x2=\"534\" y2=\"74\" stroke=\"var(--line-2)\" stroke-width=\"1.6\" marker-end=\"url(#a11)\"/><text x=\"489\" y=\"62\" text-anchor=\"middle\" fill=\"var(--muted)\">÷ d²</text><text x=\"489\" y=\"92\" text-anchor=\"middle\" fill=\"var(--muted)\">（平方反比）</text><line x1=\"360\" y1=\"136\" x2=\"360\" y2=\"106\" stroke=\"var(--line-2)\" stroke-width=\"1.6\" marker-end=\"url(#a11)\"/><text x=\"368\" y=\"126\" fill=\"var(--muted)\">I₀ = L·A（朗伯、法線方向）</text></g></svg>",
     "cap": "圖 1-1　四個量的換算鏈。左→右是「量」的換算，箭頭上方是除什麼、下方是前提條件。Φ、I、E、L 的單位千萬不要混。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 262\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>立體角與圓錐</title><g fill=\"var(--fg-soft)\" font-size=\"12.5\"><circle cx=\"250\" cy=\"118\" r=\"96\" fill=\"none\" stroke=\"var(--line-2)\" stroke-width=\"1.6\"/><path d=\"M250,118 L331.4,168.9 A96,96 0 0,0 250,22 Z\" fill=\"var(--brand)\" fill-opacity=\".10\" stroke=\"none\"/><line x1=\"250\" y1=\"118\" x2=\"331.4\" y2=\"168.9\" stroke=\"var(--brand)\" stroke-width=\"1.3\"/><line x1=\"250\" y1=\"118\" x2=\"250.0\" y2=\"22.0\" stroke=\"var(--brand)\" stroke-width=\"1.3\"/><circle cx=\"250\" cy=\"118\" r=\"3.2\" fill=\"var(--fg-soft)\"/><path d=\"M 284,118 A 34,34 0 0,0 278.8,136.0\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.2\"/><text x=\"290\" y=\"140\" fill=\"var(--muted)\">α</text><text x=\"250\" y=\"244\" text-anchor=\"middle\" fill=\"var(--fg-soft)\">立體角 Ω = 2π(1 − cos α)</text><text x=\"392\" y=\"70\" fill=\"var(--fg-soft)\">整顆球：α = 180°，Ω = 4π ≈ 12.57 sr</text><text x=\"392\" y=\"96\" fill=\"var(--fg-soft)\">半角 60°（光束角 120°）：Ω = 2π(1−cos60°) = 3.14 sr</text><text x=\"392\" y=\"122\" fill=\"var(--fg-soft)\">半角 30°：Ω = 2π(1−cos30°) = 0.84 sr</text><text x=\"392\" y=\"160\" fill=\"var(--muted)\">Φ = I · Ω，光束越窄，同樣 I 能擠出的總通量越少</text><text x=\"392\" y=\"186\" fill=\"var(--muted)\">但同樣瓦數的燈，把光集中在 Ω 內 → 正下方照度更大</text></g></svg>",
     "cap": "圖 1-2　立體角。半角 α 越大，圓錐張開的立體角越大（最大 4π）。Φ = I·Ω：同一個 I，光束越窄總通量越少。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 262\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>平方反比</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><line x1=\"60\" y1=\"130\" x2=\"640\" y2=\"40\" stroke=\"var(--line-2)\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\"/><line x1=\"60\" y1=\"130\" x2=\"640\" y2=\"220\" stroke=\"var(--line-2)\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\"/><circle cx=\"60\" cy=\"130\" r=\"6\" fill=\"var(--ex)\"/><text x=\"54\" y=\"156\" fill=\"var(--muted)\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">點光源 Φ</text><rect x=\"220\" y=\"105\" width=\"14\" height=\"50\" fill=\"var(--brand)\" fill-opacity=\".22\" stroke=\"var(--brand)\"/><text x=\"227\" y=\"93\" text-anchor=\"middle\" fill=\"var(--brand)\" font-weight=\"700\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">d = 1 m</text><text x=\"227\" y=\"175\" text-anchor=\"middle\" fill=\"var(--muted)\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">面積 1 m²</text><text x=\"227\" y=\"193\" text-anchor=\"middle\" fill=\"var(--brand)\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">照度 ×1/1</text><rect x=\"390\" y=\"80\" width=\"14\" height=\"100\" fill=\"var(--def)\" fill-opacity=\".22\" stroke=\"var(--def)\"/><text x=\"397\" y=\"68\" text-anchor=\"middle\" fill=\"var(--def)\" font-weight=\"700\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">d = 2 m</text><text x=\"397\" y=\"200\" text-anchor=\"middle\" fill=\"var(--muted)\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">面積 4 m²</text><text x=\"397\" y=\"218\" text-anchor=\"middle\" fill=\"var(--def)\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">照度 ×1/4</text><rect x=\"570\" y=\"52\" width=\"14\" height=\"156\" fill=\"var(--prac)\" fill-opacity=\".22\" stroke=\"var(--prac)\"/><text x=\"577\" y=\"40\" text-anchor=\"middle\" fill=\"var(--prac)\" font-weight=\"700\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">d = 3 m</text><text x=\"577\" y=\"228\" text-anchor=\"middle\" fill=\"var(--muted)\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">面積 9 m²</text><text x=\"577\" y=\"246\" text-anchor=\"middle\" fill=\"var(--prac)\" style=\"paint-order:stroke;stroke:var(--panel);stroke-width:4px\">照度 ×1/9</text><text x=\"20\" y=\"252\" fill=\"var(--muted)\">同樣的光通量攤在球面上：距離變 n 倍 → 球面積變 n² 倍 → 照度剩 1/n²</text></g></svg>",
     "cap": "圖 1-3　平方反比。同樣的 Φ 攤在 r 的球面上，面積 4πr² 與 r² 成正比，所以照度掉 1/r²。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 306\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>朗伯光源的 cos⁴ 幾何</title><defs><marker id=\"a14\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"var(--line-2)\"/></marker></defs><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><rect x=\"300\" y=\"34\" width=\"120\" height=\"10\" rx=\"3\" fill=\"var(--brand)\" fill-opacity=\".25\" stroke=\"var(--brand)\"/><text x=\"360\" y=\"24\" text-anchor=\"middle\" fill=\"var(--fg-soft)\">朗伯光源（面積 A、亮度 L）</text><line x1=\"120\" y1=\"250\" x2=\"640\" y2=\"250\" stroke=\"var(--line-2)\" stroke-width=\"1.4\"/><text x=\"128\" y=\"266\" fill=\"var(--muted)\">被照平面（桌面）</text><line x1=\"360\" y1=\"44\" x2=\"360\" y2=\"250\" stroke=\"var(--muted)\" stroke-dasharray=\"5 4\" stroke-width=\"1.2\"/><text x=\"368\" y=\"180\" fill=\"var(--muted)\">D</text><line x1=\"360\" y1=\"44\" x2=\"560\" y2=\"250\" stroke=\"var(--brand)\" stroke-width=\"1.6\" marker-end=\"url(#a14)\"/><text x=\"470\" y=\"150\" fill=\"var(--brand)\" transform=\"rotate(46 470 150)\">d′ = D / cos θ</text><path d=\"M 360,110 A 66,66 0 0,1 407,90\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.2\"/><text x=\"372\" y=\"106\" fill=\"var(--muted)\">θ</text><circle cx=\"360\" cy=\"252\" r=\"3.4\" fill=\"var(--fg-soft)\"/><circle cx=\"560\" cy=\"252\" r=\"3.4\" fill=\"var(--brand)\"/><text x=\"566\" y=\"244\" fill=\"var(--brand)\">P</text><text x=\"600\" y=\"70\" fill=\"var(--muted)\">4 個 cos：</text><text x=\"600\" y=\"90\" fill=\"var(--fg-soft)\">① 光源本身</text><text x=\"600\" y=\"108\" fill=\"var(--fg-soft)\">②③ 距離² </text><text x=\"600\" y=\"126\" fill=\"var(--fg-soft)\">④ 斜射</text><text x=\"600\" y=\"150\" fill=\"var(--brand)\" font-weight=\"700\">→ cos⁴θ</text><text x=\"20\" y=\"292\" fill=\"var(--muted)\">E_θ = (L·A / D²) · cos⁴θ：θ 一拉大，距離變長（cos²）、斜射（cos）、光源朗伯（cos）三個效應一起掉</text></g></svg>",
     "cap": "圖 1-4　cos⁴ 的幾何。斜著看一點 P：距離變長 D/cosθ（平方 → 2 個 cos）、接收面斜射（1 個 cos）、光源是朗伯（1 個 cos）。"
    }
   ]
  },
  {
   "id": "s2",
   "label": "§2",
   "title_zh": "色覺與人眼構造",
   "title_en": "Color Vision & The Eye（CH2）",
   "blocks": [
    {
     "type": "p",
     "html": "CH2 幾乎沒有計算，全是名詞與數字，是<b>最好拿分的一章</b>。建議用「三套理論 + 一顆眼球 + 兩種適應」的骨架記。"
    },
    {
     "type": "h3",
     "text": "三套色覺理論（必考比較）"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>理論</th><th>提出者／年代</th><th>主張</th><th>一句話</th></tr></thead><tbody><tr><td>三原色說<br>Trichromatic theory</td><td>Young 1802 提出、Helmholtz 1849 量化</td><td>視網膜有三種受光器（R、G、B 錐狀細胞），色覺＝三者應答的組合</td><td>「紅光只叫醒 R，黃光同時叫醒 R+G」</td></tr><tr><td>對立色說<br>Opponent-colors theory</td><td>Hering 1878</td><td>三組對立受器：<b>R–G、Y–B、W–K（白–黑）</b>；基本色是 RGYB 四色（故稱四色說）</td><td>「沒有帶綠味的紅」→ 紅綠不能同時存在</td></tr><tr><td>階段說<br>Stage theory</td><td>Adams、Goth 等</td><td>視網膜<b>初期是三色應答</b>，<b>後期轉換成對立色應答</b>再送進大腦</td><td>「先三色、後對立」＝把前兩說串起來</td></tr></tbody></table><p style=\"margin:8px 0 0\">考題常見陷阱：問「對立色說的基本色有幾種」→ <b>4 種</b>（R、G、Y、B），但受器是 <b>3 組</b>（R–G、Y–B、W–K）。</p>"
    },
    {
     "type": "h3",
     "text": "視覺細胞：數字要記"
    },
    {
     "type": "list",
     "html": "<ul><li><b>錐狀細胞 cone</b>：約 <b>700 萬</b>個，3 種（R／G／B 或 L／M／S），負責<b>明視覺與色覺</b>。</li><li><b>桿狀細胞 rod</b>：約 <b>1 億</b>個，負責<b>暗視覺</b>，<b>無色覺</b>、形態覺也差。</li><li>視網膜厚度約 <b>0.3 mm</b>；眼球直徑約 <b>24 mm</b>（比成相機）。</li><li><b>中央窩 fovea</b>（在黃斑上）：全部是錐狀細胞 → 視覺最敏銳、色覺最強。</li><li><b>視盤／盲點</b>：視神經出口，沒有感光細胞 → 完全感覺不到光。</li></ul>"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>構造</th><th>折射率</th><th>功能／考點</th></tr></thead><tbody><tr><td>角膜 cornea</td><td><b>1.376</b></td><td>眼球前 1/6、透明無血管；<b>主要屈光面</b>（前曲率 7.7 mm）；不平滑 → 散光</td></tr><tr><td>鞏膜 sclera</td><td>—</td><td>白色不透明，維持形狀、保護；與角膜交界叫<b>輪部 limbus</b></td></tr><tr><td>虹膜 iris</td><td>—</td><td>環狀肌（<b>副交感</b>，強光→縮瞳）／放射肌（<b>交感</b>，暗處→放大）</td></tr><tr><td>睫狀體 ciliary body</td><td>—</td><td>睫狀肌：<b>交感→鬆弛→水晶體變薄→看遠</b>；<b>副交感→收縮→變厚→看近</b></td></tr><tr><td>脈絡膜 choroid</td><td>—</td><td>供給視網膜營養、<b>吸收雜散光</b>避免眼內反射</td></tr><tr><td>房水 aqueous humor</td><td><b>1.336</b></td><td>睫狀突分泌、許萊姆氏管排出；維持眼壓</td></tr><tr><td>水晶體 lens</td><td><b>1.4085</b></td><td>雙凸、可調焦，眼球主要<b>調視</b>元件</td></tr><tr><td>玻璃體 vitreous humor</td><td><b>1.335</b></td><td>佔眼球 <b>80%</b> 體積；眼內壓 10–21 mmHg</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "明適應與暗適應（時間數字會考）"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th></th><th>暗適應 dark adaptation</th><th>明適應 light adaptation</th></tr></thead><tbody><tr><td>情境</td><td>明→暗（進電影院）</td><td>暗→明（走出戶外）</td></tr><tr><td>機制</td><td>桿狀細胞色素被漂白，閾值下降需要時間</td><td>桿狀細胞過曝、錐狀細胞還沒接手 → 畏光</td></tr><tr><td>時間</td><td><b>約 30 分鐘</b>恢復、<b>約 1 小時</b>到極值</td><td><b>40 秒～1 分鐘</b></td></tr><tr><td>結果</td><td>看得到但<b>沒有色覺</b>、視力差</td><td>恢復正常視覺；光越強需要越久</td></tr></tbody></table>"
    },
    {
     "type": "warn",
     "title": "常見錯法",
     "html": "<ul><li>把「暗適應」的時間寫成幾秒。<b>30 分鐘 / 1 小時</b>才是正解。</li><li>說桿狀細胞「能看到顏色」→ 錯，桿狀只給亮度，所以<b>昏暗下無色覺</b>。</li><li>把中央窩講成「桿狀最多」→ 相反，中央窩<b>全是錐狀</b>。</li></ul>"
    },
    {
     "type": "p",
     "html": "其他可能出題的小點：<b>視野 FOV</b>（中央視野 vs 周邊視野，周邊對光變化敏感但清晰度差）、<b>光學錯覺</b>（同一灰階因背景不同看起來不同 → 說明「顏色是大腦的解釋，不是光的物理量」，這句常拿來當 CH3 的開場）。"
    },
    {
     "type": "h3",
     "text": "深入：把眼球當相機來對照"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>相機</th><th>眼球</th><th>做什麼</th></tr></thead><tbody><tr><td>鏡頭</td><td>角膜 + 水晶體</td><td>屈光（角膜出大部分力，水晶體做微調）</td></tr><tr><td>光圈</td><td>虹膜 / 瞳孔</td><td>控制進光量（強光縮瞳）</td></tr><tr><td>對焦環</td><td>睫狀肌 + 水晶體</td><td>調視（看近變厚、看遠變薄）</td></tr><tr><td>感光元件</td><td>視網膜</td><td>錐狀（彩色、亮）／桿狀（黑白、暗）</td></tr><tr><td>影像處理</td><td>大腦</td><td>白平衡、填補盲點、對比補償</td></tr></tbody></table>"
    },
    {
     "type": "p",
     "html": "角膜負責大約 2/3 的屈光力（前曲率半徑 7.7 mm、折射率 1.376，跟空氣差很多），水晶體只做剩下的微調。所以角膜一變形（散光、圓錐角膜），就算水晶體再努力也補不回來。"
    },
    {
     "type": "h3",
     "text": "深入：調視與瞳孔，誰收縮誰放鬆"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>刺激</th><th>交感 / 副交感</th><th>肌肉</th><th>結果</th></tr></thead><tbody><tr><td>看遠</td><td>交感</td><td>睫狀肌鬆弛</td><td>水晶體變薄（屈光力↓）</td></tr><tr><td>看近</td><td>副交感</td><td>睫狀肌收縮</td><td>水晶體變厚（屈光力↑）</td></tr><tr><td>強光</td><td>副交感</td><td>瞳孔括約肌收縮</td><td>縮瞳</td></tr><tr><td>暗處</td><td>交感</td><td>瞳孔放射肌收縮</td><td>放大瞳孔</td></tr></tbody></table>"
    },
    {
     "type": "note",
     "html": "題型：「強光下瞳孔縮小是由哪一種自主神經控制」→ 副交感。把兩列記成「副交感＝近、縮（看近、縮瞳）；交感＝遠、大」就好。"
    },
    {
     "type": "h3",
     "text": "深入：暗適應那條曲線（兩段折線）"
    },
    {
     "type": "p",
     "html": "暗適應曲線（閾值對時間作圖）有兩段：前 5–10 分鐘是錐狀細胞在撐，之後桿狀細胞接手，曲線才大幅往下掉，約 30 分鐘接近完成、1 小時到最低。折線轉折點叫做 <b>Kohlrausch bend</b>。"
    },
    {
     "type": "p",
     "html": "入夜之後桿狀細胞的峰值在 <b>507 nm</b>，比明視覺的 555 nm 往藍移，所以「紅花變黑、藍花反而亮」（Purkinje shift）。這也解釋夜間開車為什麼紅燈要特別設計得亮。"
    },
    {
     "type": "h3",
     "text": "圖解：眼球構造一次看"
    },
    {
     "type": "p",
     "html": "重點只有四個：角膜出大部分屈光力、水晶體負責調焦、視網膜上有兩種感光細胞、中央窩全是錐狀。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 700 330\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>眼球構造簡圖</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><circle cx=\"300\" cy=\"150\" r=\"104\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"2\"/><path d=\"M 208,102 Q 160,150 208,198\" fill=\"none\" stroke=\"var(--def)\" stroke-width=\"3\"/><text x=\"86\" y=\"46\" fill=\"var(--def)\" font-weight=\"700\">角膜</text><text x=\"70\" y=\"64\" fill=\"var(--muted)\">1.376（主要屈光面）</text><ellipse cx=\"234\" cy=\"150\" rx=\"14\" ry=\"42\" fill=\"var(--brand)\" fill-opacity=\".18\" stroke=\"var(--brand)\" stroke-width=\"1.8\"/><text x=\"192\" y=\"228\" fill=\"var(--brand)\" font-weight=\"700\">水晶體</text><text x=\"160\" y=\"246\" fill=\"var(--muted)\">1.4085・睫狀肌調焦</text><line x1=\"220\" y1=\"98\" x2=\"220\" y2=\"128\" stroke=\"var(--ex)\" stroke-width=\"3\"/><line x1=\"220\" y1=\"172\" x2=\"220\" y2=\"202\" stroke=\"var(--ex)\" stroke-width=\"3\"/><text x=\"210\" y=\"84\" fill=\"var(--ex)\" font-weight=\"700\" text-anchor=\"end\">虹膜／瞳孔</text><path d=\"M 362,66 A 104,104 0 0,0 362,234\" fill=\"none\" stroke=\"var(--warn)\" stroke-width=\"3\"/><text x=\"340\" y=\"46\" fill=\"var(--warn)\" font-weight=\"700\">視網膜</text><text x=\"260\" y=\"18\" fill=\"var(--muted)\">0.3 mm・錐狀 700 萬／桿狀 1 億</text><circle cx=\"396\" cy=\"150\" r=\"4.5\" fill=\"var(--warn)\"/><text x=\"412\" y=\"154\" fill=\"var(--warn)\" font-weight=\"700\">中央窩</text><text x=\"412\" y=\"172\" fill=\"var(--muted)\">全是錐狀 → 最敏銳</text><line x1=\"396\" y1=\"190\" x2=\"450\" y2=\"234\" stroke=\"var(--line-2)\" stroke-width=\"12\" stroke-linecap=\"round\"/><text x=\"410\" y=\"260\" fill=\"var(--muted)\">視神經／盲點</text></g></svg>",
     "cap": "圖 2-1　眼球構造示意（不按比例）。光從左邊進來 → 角膜 → 瞳孔 → 水晶體 → 視網膜成像。視神經出口沒有感光細胞，就是盲點。"
    }
   ]
  },
  {
   "id": "s3",
   "label": "§3",
   "title_zh": "色彩理論、混色與三刺激值",
   "title_en": "Fundamentals of Color Theory（CH3-1）",
   "blocks": [
    {
     "type": "def",
     "title": "顏色形成的三要素",
     "html": "<p><b>物體（反射率）＋ 光源（頻譜）＋ 視覺系統（眼＋腦）</b>。三者缺一就沒有顏色。所以「這件衣服是什麼顏色」這個問題本身不完整——要指定光源與觀察者。</p>"
    },
    {
     "type": "h3",
     "text": "歷史：三個人物必記"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>人物</th><th>貢獻</th><th>考點</th></tr></thead><tbody><tr><td>Newton 牛頓</td><td>稜鏡分光（1666）、<i>Opticks</i>（1704）；主張光是<b>粒子</b>、白光由七色光<b>混合</b>而成</td><td>「白光不是最單純，而是所有色光的組合」</td></tr><tr><td>Goethe 歌德</td><td><i>Theory of Colours</i>（色彩論）：<b>重視色彩心理作用</b>、六色環、明暗／黑白對比、補色的相反性（正／負、暖／冷、前進／後退）</td><td>他透過稜鏡看白牆<b>沒看到七色</b> → 與牛頓的爭論點</td></tr><tr><td>Maxwell 馬克士威</td><td>1861/5/17 在英國皇家學會展示<b>世界第一張彩色照片</b>（三色疊加的加法混色證明）</td><td>「彩色攝影／三原色的實證」</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "加法混色 vs 減法混色（最核心的比較）"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th></th><th>加法混色 Additive</th><th>減法混色 Subtractive</th></tr></thead><tbody><tr><td>三原色</td><td><b>R、G、B</b>（色光三原色）</td><td><b>C、M、Y</b>（色料三原色）</td></tr><tr><td>原理</td><td>光<b>相加</b>：越多越亮，全加＝白</td><td>顏料<b>吸收</b>：越多越暗，全加＝黑（理論）</td></tr><tr><td>二次色</td><td>R+G=Y、G+B=C、R+B=M</td><td>C+M=B、C+Y=G、M+Y=R</td></tr><tr><td>裝置</td><td>投影機、LED、螢幕、CRT</td><td>印刷（四色網點 CMY<b>K</b>）、油漆、水彩</td></tr><tr><td>並置混色</td><td>像素並排，視網膜整合（真並置）</td><td>網點並排，油墨疊印（<b>擬並置</b>）</td></tr></tbody></table><p style=\"margin:8px 0 0\">記法：<b>加法三原色 = 減法二次色</b>。R↔C、G↔M、B↔Y 互為補色，補色相加＝白（光）或黑（料）。</p>"
    },
    {
     "type": "h3",
     "text": "表色的用語（名詞題）"
    },
    {
     "type": "list",
     "html": "<ul><li><b>色刺激 color stimulus</b>：進入眼睛、引起色感覺的光。</li><li><b>物體色 object color</b>：分<b>表面色</b>（反射）與<b>穿透色</b>（透射，如濾鏡）。</li><li><b>光源色 light-source color</b>：光源自己發出的顏色（霓虹燈、LED）。</li><li><b>開口色 aperture color</b>：透過小孔看藍天，分不清是物體色還是光源色。</li><li><b>有彩色 chromatic</b>／<b>無彩色 achromatic</b>（黑灰白，只有明度）。</li><li><b>表色 color specification</b>：用數值定量表示顏色；其數值叫<b>表色值</b>；整套規則構成<b>表色系統／色度系統 color system</b>。</li></ul>"
    },
    {
     "type": "h3",
     "text": "三刺激值的兩條路：錐狀細胞 vs 配色函數"
    },
    {
     "type": "p",
     "html": "第一條路是<b>生理</b>：三種錐狀細胞的頻譜感度 \\(l(\\lambda), m(\\lambda), s(\\lambda)\\)，與色刺激 \\(P(\\lambda)\\) 卷積得到 L、M、S："
    },
    {
     "type": "div",
     "html": "<p>\\[L=\\int_{vis} P(\\lambda)\\,l(\\lambda)\\,d\\lambda,\\quad M=\\int_{vis} P(\\lambda)\\,m(\\lambda)\\,d\\lambda,\\quad S=\\int_{vis} P(\\lambda)\\,s(\\lambda)\\,d\\lambda\\]</p>"
    },
    {
     "type": "p",
     "html": "第二條路是<b>心理物理</b>（實務上用這條）：用三個原刺激 \\([R],[G],[B]\\) 去「配」出同色，混合量 R、G、B 就是三刺激值："
    },
    {
     "type": "div",
     "html": "<p>\\[[F] = R[R] + G[G] + B[B]\\quad\\text{（色彩方程式 color equation）}\\]</p><p>\\[R=\\int_{vis} P(\\lambda)\\,\\bar r(\\lambda)\\,d\\lambda,\\quad G=\\int_{vis} P(\\lambda)\\,\\bar g(\\lambda)\\,d\\lambda,\\quad B=\\int_{vis} P(\\lambda)\\,\\bar b(\\lambda)\\,d\\lambda\\]</p>"
    },
    {
     "type": "warn",
     "title": "這兩個最容易搞混",
     "html": "<ul><li><b>基本頻譜感度 \\(l,m,s\\)</b>＝錐狀細胞真正的感光曲線（生理）。</li><li><b>配色函數 \\(\\bar r,\\bar g,\\bar b\\)（或 CIE 的 \\(\\bar x,\\bar y,\\bar z\\)）</b>＝等色實驗「配」出來的曲線（心理物理）。<b>兩組數據不相等</b>，但可互相線性轉換（矩陣 A）。</li><li>單色光的配色係數會出現<b>負值</b>——因為有些單色光無法用 R、G、B 相加配出，必須把原刺激加到待測側（這就是後來 CIE 改用虛構原刺激 X、Y、Z 的原因）。</li></ul>"
    },
    {
     "type": "h3",
     "text": "色彩三屬性與表色方式"
    },
    {
     "type": "list",
     "html": "<ul><li><b>色相 Hue</b>：顏色的種類（紅黃綠藍紫）。</li><li><b>明度 Value / Lightness</b>：亮暗。</li><li><b>彩度 Chroma / Saturation</b>：鮮豔程度（與灰色的距離）。</li></ul><p>表色方式有三類：①<b>數值化</b>（三刺激值、Lab）②<b>色票／色立體</b>（Munsell、PCCS）③<b>色名</b>（慣用色名「膚色、桃色」；系統色名「帶濃厚藍味的紫」）。色名好懂但<b>不利數值計算</b>；色票準確但<b>張數有限</b>。</p>"
    },
    {
     "type": "key",
     "title": "CIE 是什麼",
     "html": "<p><b>CIE＝Commission Internationale de l’Éclairage（國際照明委員會）</b>，制定 CIE 色度空間與表色系統。台灣的對口是 <b>CIE-Taiwan</b>（台灣照明委員會）。這個全名很愛考填空。</p>"
    },
    {
     "type": "h3",
     "text": "深入：三刺激值是怎麼量出來的（等色實驗）"
    },
    {
     "type": "list",
     "html": "<ol><li>先挑三個原刺激：常見是 R=700 nm、G=546.1 nm、B=435.8 nm。</li><li>拿待測的單色光（例如 500 nm）放在視野一半，另一半用 R、G、B 三色去配，直到兩半看起來一樣。</li><li>有些波長不管怎麼調都配不出來（例如青綠光），於是把其中一個原色<b>加到待測側</b>再配，這時候那個原色的係數在方程式裡就是<b>負的</b>。</li><li>把所有波長的係數連成曲線，就是配色函數 \\(\\bar r,\\bar g,\\bar b\\)。負值很麻煩，所以 CIE 1931 改用三個<b>虛構原刺激</b> X、Y、Z，讓 \\(\\bar x,\\bar y,\\bar z\\) 全部 ≥ 0，而且刻意讓 \\(\\bar y=V(\\lambda)\\)（亮度）。</li></ol>"
    },
    {
     "type": "div",
     "html": "<p>\\[[F]=R[R]+G[G]+B[B]\\]</p>"
    },
    {
     "type": "note",
     "html": "負值的意義：不是「光的量可以是負的」，而是「這個顏色的色相超出 R、G、B 三個原點撐出來的範圍，要搬到另一邊去配」。3 個原點只能在色度圖上畫出一個三角形，三角形外的顏色就得用負號。"
    },
    {
     "type": "h3",
     "text": "深入：加法是相加，減法是相乘"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th></th><th>加法混色（光）</th><th>減法混色（顏料／濾鏡）</th></tr></thead><tbody><tr><td>數學形式</td><td>通量相加：\\(\\Phi_{total}=\\Phi_1+\\Phi_2\\)</td><td>透過率相乘：\\(R_{out}(\\lambda)=R_1(\\lambda)\\cdot R_2(\\lambda)\\cdot P(\\lambda)\\)</td></tr><tr><td>越多越…</td><td>越亮（全加＝白）</td><td>越暗（全疊＝黑）</td></tr><tr><td>R + G</td><td>黃（光頻譜裡 530 與 630 兩個峰）</td><td>不是黃，是顏料把綠吃掉了之類的結果</td></tr><tr><td>三原色</td><td>R、G、B</td><td>C（吸紅）、M（吸綠）、Y（吸藍）</td></tr></tbody></table>"
    },
    {
     "type": "p",
     "html": "顏料混色的正確講法是<b>吸收</b>：黃色顏料吸收藍（400–500 nm）、紅色顏料吸收大部分藍綠；兩者混在一起，反射光譜是兩個吸收帶相乘，剩下來的往往是橙紅。同一個「紅」，在螢幕上是加紅光、在印刷上是把綠跟藍吸掉——做法相反、結果可以同色異譜。"
    },
    {
     "type": "ex",
     "title": "為什麼 580 nm 黃光跟螢幕的黃看起來一樣？",
     "html": "<p>螢幕的黃是 630 + 530 nm 兩個尖峰；580 nm 黃光是一根平滑的峰。光譜完全不同，但乘上三條配色函數積分之後，得到的三刺激值一樣 → 大腦收到同樣的三個訊號 → 同一個顏色。這就是講義反覆出現的<b>同色異譜</b>，也是「顏色不是光的物理性質，是三刺激值」的實例。</p>"
    },
    {
     "type": "h3",
     "text": "圖解：混色與同色異譜"
    },
    {
     "type": "p",
     "html": "加法混色是「光疊上去」（螢幕、投影機），減法混色是「減掉某些波長」（印刷、濾鏡）。兩張圖放一起看最清楚為什麼螢幕的黃不等於顏料的黃。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 268\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>加法與減法混色</title><g font-size=\"12.5\"><rect x=\"10\" y=\"8\" width=\"330\" height=\"250\" rx=\"12\" fill=\"var(--panel)\" stroke=\"var(--line-2)\"/><rect x=\"16\" y=\"40\" width=\"318\" height=\"212\" rx=\"9\" fill=\"#0a0d14\"/><text x=\"24\" y=\"32\" fill=\"var(--fg-soft)\" font-weight=\"700\">加法混色（光）</text><circle cx=\"140\" cy=\"130\" r=\"62\" fill=\"#ff2d2d\" style=\"mix-blend-mode:screen\" fill-opacity=\".95\"/><circle cx=\"216\" cy=\"130\" r=\"62\" fill=\"#22c55e\" style=\"mix-blend-mode:screen\" fill-opacity=\".95\"/><circle cx=\"178\" cy=\"190\" r=\"62\" fill=\"#2f6bff\" style=\"mix-blend-mode:screen\" fill-opacity=\".95\"/><text x=\"94\" y=\"186\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">R</text><text x=\"268\" y=\"186\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">B</text><text x=\"178\" y=\"62\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">G</text><text x=\"178\" y=\"132\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">R+G=Y</text><text x=\"140\" y=\"216\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">R+B=M</text><text x=\"222\" y=\"216\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">G+B=C</text><text x=\"178\" y=\"176\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">W</text><rect x=\"360\" y=\"8\" width=\"350\" height=\"250\" rx=\"12\" fill=\"var(--panel)\" stroke=\"var(--line-2)\"/><text x=\"374\" y=\"32\" fill=\"var(--fg-soft)\" font-weight=\"700\">減法混色（色料／濾光片）</text><rect x=\"366\" y=\"40\" width=\"338\" height=\"212\" rx=\"9\" fill=\"#ffffff\"/><circle cx=\"490\" cy=\"130\" r=\"62\" fill=\"#00d5e6\" style=\"mix-blend-mode:multiply\" fill-opacity=\".9\"/><circle cx=\"566\" cy=\"130\" r=\"62\" fill=\"#ff2fd0\" style=\"mix-blend-mode:multiply\" fill-opacity=\".9\"/><circle cx=\"528\" cy=\"190\" r=\"62\" fill=\"#ffe033\" style=\"mix-blend-mode:multiply\" fill-opacity=\".9\"/><text x=\"452\" y=\"214\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">C</text><text x=\"604\" y=\"214\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">Y</text><text x=\"528\" y=\"60\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">M</text><text x=\"528\" y=\"132\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">C+M=藍</text><text x=\"490\" y=\"222\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">C+Y=綠</text><text x=\"566\" y=\"222\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">M+Y=紅</text><text x=\"528\" y=\"176\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#00000066;stroke-width:3px\">K</text></g></svg>",
     "cap": "圖 3-1　加法 vs 減法。左：R+G=黃、G+B=青、R+B=洋紅，三個相加＝白。右：C、M、Y 疊起來越來越暗，全部疊滿＝黑。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 252\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>同色異譜：螢幕黃與單色黃</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><rect x=\"14\" y=\"10\" width=\"330\" height=\"200\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\"/><text x=\"26\" y=\"32\" fill=\"var(--fg-soft)\" font-weight=\"700\">螢幕黃：R+G 兩個尖峰</text><line x1=\"34\" y1=\"184\" x2=\"328\" y2=\"184\" stroke=\"var(--line-2)\"/><text x=\"34\" y=\"202\" fill=\"var(--muted)\">400</text><text x=\"328\" y=\"202\" fill=\"var(--muted)\" text-anchor=\"end\">700 nm</text><rect x=\"372\" y=\"10\" width=\"330\" height=\"200\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\"/><text x=\"384\" y=\"32\" fill=\"var(--fg-soft)\" font-weight=\"700\">鈉燈黃：589 nm 一根</text><line x1=\"392\" y1=\"184\" x2=\"686\" y2=\"184\" stroke=\"var(--line-2)\"/><text x=\"392\" y=\"202\" fill=\"var(--muted)\">400</text><text x=\"686\" y=\"202\" fill=\"var(--muted)\" text-anchor=\"end\">700 nm</text><path d=\"M 53.2,184 L 131.6,184 L 141.4,64 L 151.2,184 L 229.6,184 L 239.4,64 L 249.2,184\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2\"/><text x=\"141.4\" y=\"56\" fill=\"var(--muted)\" font-size=\"11\">530</text><text x=\"239.4\" y=\"56\" fill=\"var(--muted)\" font-size=\"11\">630</text><path d=\"M 528.8,184 L 557.2,64 L 585.6,184 L 528.8,184 L 528.8,184\" fill=\"none\" stroke=\"var(--ex)\" stroke-width=\"2\"/><text x=\"557.2\" y=\"56\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">589</text><text x=\"20\" y=\"238\" fill=\"var(--fg-soft)\">兩條光譜差很多，但乘上 x̄ ȳ z̄ 積分後三刺激值相同 → 人眼看起來一樣（同色異譜）</text></g></svg>",
     "cap": "圖 3-2　同色異譜。螢幕黃是兩個峰、鈉燈黃是一根線，光譜完全不同，但三刺激值一樣。"
    }
   ]
  },
  {
   "id": "s4",
   "label": "§4",
   "title_zh": "色彩體系：Munsell / NCS / PCCS",
   "title_en": "Color Order Systems（CH3-2）",
   "blocks": [
    {
     "type": "p",
     "html": "色相環只有二維，表達不了明度；把色彩排成<b>三度空間的色立體</b>就能同時放色相、明度、彩度。兩個先驅："
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>先驅</th><th>模型</th><th>後世影響</th></tr></thead><tbody><tr><td>Wundt（德國心理學家）</td><td><b>色球</b>：北極白、南極黑、經線＝色相、緯線＝明度</td><td>→ <b>Munsell</b> 體系的基礎</td></tr><tr><td>Ebbinghaus（德國心理學家）</td><td><b>雙金字塔</b>（底面接合）：四角放 R、Y、G、B，上下頂點放白、黑</td><td>→ <b>Ostwald</b> 體系的基礎</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "Munsell 曼塞爾體系（考最細）"
    },
    {
     "type": "def",
     "title": "色相 Hue",
     "html": "<ul><li><b>5 主色</b>：R、Y、G、B、P；<b>5 中間色</b>：YR、GY、BG、PB、RP → 共 <b>10 色相</b>色環。</li><li>每個色相再分 <b>10 等分</b>（1R…10R）→ 整圈 <b>100 個色相</b>。</li><li><b>5R、5YR、5Y…</b> 是各色相的<b>中心</b>（編號 5 在主色相正中央）。</li><li>只用 5、10 兩個編號 → <b>20 色相環</b>；用 2.5、5、7.5、10 → <b>40 色相環</b>（<b>日本 JIS 標準色票採 40 色相</b>）。</li><li>1R 比較靠近 RP（逆時針）、10R 比較靠近 YR（順時針）。</li></ul>"
    },
    {
     "type": "def",
     "title": "明度 Value",
     "html": "<ul><li>以<b>無彩色</b>為基準：理想白＝<b>10</b>、理想黑＝<b>0</b>，中間依視感覺等間隔分 10 階（10/ … 0/）。</li><li>實際色票做不出純白純黑，所以<b>實用只到 9.5～1.0</b>。</li><li>有彩色的明度，是拿無彩色當比較基準去對照。</li></ul>"
    },
    {
     "type": "def",
     "title": "彩度 Chroma",
     "html": "<ul><li>以<b>無彩色＝0</b> 起算，色味越濃數字越大：/1、/2、/3…</li><li>不同色相能達到的<b>最高彩度不同</b>（紅可以到 /14，某些藍綠只到 /8 左右），所以 Munsell 色立體是<b>不對稱的樹</b>（Color Tree）。</li></ul>"
    },
    {
     "type": "ex",
     "title": "標記法（高頻考題）",
     "html": "<p><b>5R 5/14</b> ＝ 色相 <b>5R</b>、明度 <b>5</b>、彩度 <b>14</b>（鮮紅）。</p><p><b>N5.5</b> ＝ 無彩色（Neutral）、明度 5.5（中灰）。</p><p>題目若是「5R 5/14 的彩度是多少」→ 14；「明度是多少」→ 5。順序永遠是 <b>H V/C</b>。</p>"
    },
    {
     "type": "p",
     "html": "歷史小點：Munsell 1915 出版 <i>Atlas of the Munsell Color System</i>；1918 過世後成立 Munsell Color Company；1937 起 <b>美國光學會 OSA</b> 依 <b>CIE</b> 視感覺評量實驗修正，<b>1943 完成修正版</b>（把理想狀態拉向<b>心理等間隔</b>）。"
    },
    {
     "type": "h3",
     "text": "NCS 自然色彩體系"
    },
    {
     "type": "list",
     "html": "<ul><li>源自 <b>Hering 的心理對立色</b>，用 <b>6 個心理原色</b>：白 W、黑 S、紅 R、綠 G、黃 Y、藍 B。</li><li>任何顏色都用「<b>黑度 + 彩度 + 色相</b>」描述，白度不是直接寫的，而是 <b>100 − 黑度 − 彩度</b>。</li><li>標記：<b>S 1050-Y90R</b> → S＝Standard（標準色票）、黑度 <b>10</b>、彩度 <b>50</b>、色相 <b>Y90R</b>（黃中帶 90% 紅味）。→ 白度 <b>= 100−10−50 = 40%</b>。</li></ul>"
    },
    {
     "type": "ex",
     "title": "NCS 計算示範",
     "html": "<p>問「S 1050-Y90R 的 whiteness 是多少？」</p><p>\\[w = 100 - s - c = 100 - 10 - 50 = \\mathbf{40}\\]</p><p>若問「chromaticness」→ 50；「blackness」→ 10。三個數字加起來永遠 100。</p>"
    },
    {
     "type": "h3",
     "text": "PCCS 實用配色體系（日本色彩研究所）"
    },
    {
     "type": "list",
     "html": "<ul><li>1951 年依「色彩的標準」色票制定；承續 <b>Munsell 的實務精神</b> + <b>Ostwald 的條理</b>。</li><li><b>色相</b>：以心理四原色 R、Y、G、B 為中心，加上心理補色 → 8 色，再插中間色 → <b>12 → 24 色相</b>，編號 <b>1:pR、2:R … 24:RP</b>。</li><li><b>明度</b>：白黑之間等距分割 → <b>17 階</b>（9.5 … 1.5 對應式的實用刻度）。</li><li><b>彩度</b>：最高一律 <b>9s</b>（純色），數字越小越灰。</li><li><b>色調 Tone</b>：<b>明度＋彩度的複合概念</b>（v 鮮豔、b 明亮、p 淺、lt 淡、d 暗、dk 深、g 灰、sf 柔、m 中 …）。<b>同色調的配色調和性較高</b>。</li><li>表記：<b>2:R-4.5-9s</b>（純紅）＝ 色相 2:R、明度 4.5、彩度 9s；無彩 <b>N-4.5</b>。</li><li>PCCS 色立體的好處：橫剖面（同明度）各色相彩度軸長度相同，<b>較規律</b>；各純色明度不同 → 立體略歪扭。</li></ul>"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th></th><th>Munsell</th><th>NCS</th><th>PCCS</th></tr></thead><tbody><tr><td>出身</td><td>美國，實務色票</td><td>瑞典，心理對立色</td><td>日本色彩研究所</td></tr><tr><td>色相數</td><td>10 主 → 100（JIS 用 40）</td><td>4 基本＋2 無彩的組合</td><td>24</td></tr><tr><td>明度</td><td>0–10（實用 1–9.5）</td><td>—（用黑白度表示）</td><td>17 階</td></tr><tr><td>彩度</td><td>/0 起，各色相上限不同</td><td>chromaticness %</td><td>1s–9s</td></tr><tr><td>標記例</td><td><b>5R 5/14</b>、N5.5</td><td><b>S 1050-Y90R</b></td><td><b>2:R-4.5-9s</b></td></tr><tr><td>特色</td><td>色立體＝Color Tree</td><td>黑白度＋彩度總和 100</td><td>獨有 <b>Tone</b> 概念</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "色票與實務"
    },
    {
     "type": "list",
     "html": "<ul><li><b>Pantone（彩通）</b>：業界通用色票（母公司／合作方 X-Rite）。</li><li><b>CMYK 面積率</b>：如 <b>Y20 M80 C0 K80</b> 表示各版網點覆蓋率，不是濃度。</li><li><b>ColorChecker 彩色導表（24 色，X-Rite）</b>：相機／螢幕色彩校正的標準盤。</li><li><b>Ivoclar 假牙色樣本</b>：牙科比色的專用色票（很愛當「色票無所不在」的例子）。</li></ul>"
    },
    {
     "type": "h3",
     "text": "深入：三個體系的標記，逐位拆開"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>體系</th><th>寫法</th><th>每一位</th><th>例</th></tr></thead><tbody><tr><td>Munsell</td><td>H V/C</td><td>色相　明度　彩度</td><td><b>7.5R 6/8</b></td></tr><tr><td>NCS</td><td>S bb cc-H</td><td>標準色票　黑度　彩度　色相</td><td><b>S 2050-B20G</b></td></tr><tr><td>PCCS</td><td>色相-明度-彩度</td><td>編號 明度 彩度（%s）</td><td><b>2:R-4.5-9s</b></td></tr></tbody></table>"
    },
    {
     "type": "p",
     "html": "記法：<b>Munsell 斜線後面只有彩度、NCS 沒有白度欄位、PCCS 彩度帶 s。</b>考題很愛把三個體系的數字混在一起問「哪個是彩度」，只要記得各自的順序，這一類題就是送分。"
    },
    {
     "type": "h3",
     "text": "深入：NCS 的色相編號怎麼讀"
    },
    {
     "type": "p",
     "html": "NCS 的色相是四個心理原色（R、G、Y、B）圍成一圈，標記是「<b>甲色 + 數字 + 乙色</b>」，數字代表<b>帶多少乙色</b>。所以 <b>Y90R</b> 是「黃中帶 90% 的紅」；<b>B20G</b> 是「藍中帶 20% 的綠」；只有一個字母（例如 <b>Y</b>）就是純的 Y 色相。"
    },
    {
     "type": "h3",
     "text": "深入：為什麼 Munsell 色立體是一棵不對稱的樹"
    },
    {
     "type": "p",
     "html": "理想上色立體應該是對稱的，但各色相能做出的最高彩度差很多：紅色可以到 /14，某些藍綠色只能到 /8 左右。把每個色相在每個明度下能到的最濃顏色連起來，外形凹凸不平，像一堆伸長短不一的樹枝，所以叫 Color Tree。"
    },
    {
     "type": "note",
     "html": "「色相環」只有二維（沒明度）、「色立體」有三維。這一組詞常一起出現的還有「色相／明度／彩度」，不要跟「色調 tone」（PCCS 專屬）混。"
    },
    {
     "type": "h3",
     "text": "圖解：色相環與色立體"
    },
    {
     "type": "p",
     "html": "色相環是二維的（看不出明度），Munsell 把色彩排進三維空間才叫色立體。記這兩個圖，Munsell 那一節的標記法就不用死背。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 360\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>Munsell 10 色相環</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><circle cx=\"240\" cy=\"170\" r=\"120\" fill=\"none\" stroke=\"var(--line-2)\" stroke-width=\"1.4\"/><circle cx=\"240\" cy=\"170\" r=\"60\" fill=\"none\" stroke=\"var(--line-2)\" stroke-dasharray=\"3 5\"/><circle cx=\"240.0\" cy=\"50.0\" r=\"9\" fill=\"#e03131\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"240.0\" y=\"28.0\" text-anchor=\"middle\" font-weight=\"700\">R</text><text x=\"240.0\" y=\"98.0\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">5R</text><circle cx=\"310.5\" cy=\"72.9\" r=\"9\" fill=\"#f08c00\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"325.8\" y=\"55.9\" text-anchor=\"middle\" font-weight=\"700\">YR</text><circle cx=\"354.1\" cy=\"132.9\" r=\"9\" fill=\"#e6c200\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"378.9\" y=\"128.9\" text-anchor=\"middle\" font-weight=\"700\">Y</text><text x=\"312.3\" y=\"150.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">5Y</text><circle cx=\"354.1\" cy=\"207.1\" r=\"9\" fill=\"#82c91e\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"378.9\" y=\"219.1\" text-anchor=\"middle\" font-weight=\"700\">GY</text><circle cx=\"310.5\" cy=\"267.1\" r=\"9\" fill=\"#2f9e44\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"325.8\" y=\"292.1\" text-anchor=\"middle\" font-weight=\"700\">G</text><text x=\"284.7\" y=\"235.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">5G</text><circle cx=\"240.0\" cy=\"290.0\" r=\"9\" fill=\"#12b886\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"240.0\" y=\"320.0\" text-anchor=\"middle\" font-weight=\"700\">BG</text><circle cx=\"169.5\" cy=\"267.1\" r=\"9\" fill=\"#1c7ed6\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"154.2\" y=\"292.1\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"195.3\" y=\"235.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">5B</text><circle cx=\"125.9\" cy=\"207.1\" r=\"9\" fill=\"#5f3dc4\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"101.1\" y=\"219.1\" text-anchor=\"middle\" font-weight=\"700\">PB</text><circle cx=\"125.9\" cy=\"132.9\" r=\"9\" fill=\"#ae3ec9\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"101.1\" y=\"128.9\" text-anchor=\"middle\" font-weight=\"700\">P</text><text x=\"167.7\" y=\"150.5\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">5P</text><circle cx=\"169.5\" cy=\"72.9\" r=\"9\" fill=\"#d6336c\" stroke=\"var(--panel)\" stroke-width=\"2\"/><text x=\"154.2\" y=\"55.9\" text-anchor=\"middle\" font-weight=\"700\">RP</text><text x=\"240\" y=\"344\" text-anchor=\"middle\" fill=\"var(--fg-soft)\">10 色相（5 主色 + 5 中間色）</text><text x=\"470\" y=\"60\" fill=\"var(--fg-soft)\">每個色相再分 10 等分（1R…10R）</text><text x=\"470\" y=\"84\" fill=\"var(--fg-soft)\">→ 整圈 100 個色相</text><text x=\"470\" y=\"116\" fill=\"var(--fg-soft)\">編號「5」在色相正中央：5R 就是純紅的代表</text><text x=\"470\" y=\"152\" fill=\"var(--muted)\">常用簡化：</text><text x=\"470\" y=\"174\" fill=\"var(--fg-soft)\">只用 5、10 → 20 色相環</text><text x=\"470\" y=\"196\" fill=\"var(--fg-soft)\">用 2.5、5、7.5、10 → 40 色相環（JIS 色票）</text></g></svg>",
     "cap": "圖 4-1　Munsell 的 10 個基本色相。編號 5 在每個色相正中間，所以 5R 是純紅的代表、7.5R 就往 YR 偏。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 376\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>Munsell 色立體（Color Tree）</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"330\" stroke=\"var(--line-2)\" stroke-width=\"1.6\"/><line x1=\"355\" y1=\"30.0\" x2=\"365\" y2=\"30.0\" stroke=\"var(--line-2)\"/><text x=\"350\" y=\"34.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"end\">10</text><line x1=\"355\" y1=\"90.0\" x2=\"365\" y2=\"90.0\" stroke=\"var(--line-2)\"/><text x=\"350\" y=\"94.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"end\">8</text><line x1=\"355\" y1=\"150.0\" x2=\"365\" y2=\"150.0\" stroke=\"var(--line-2)\"/><text x=\"350\" y=\"154.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"end\">6</text><line x1=\"355\" y1=\"210.0\" x2=\"365\" y2=\"210.0\" stroke=\"var(--line-2)\"/><text x=\"350\" y=\"214.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"end\">4</text><line x1=\"355\" y1=\"270.0\" x2=\"365\" y2=\"270.0\" stroke=\"var(--line-2)\"/><text x=\"350\" y=\"274.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"end\">2</text><line x1=\"355\" y1=\"330.0\" x2=\"365\" y2=\"330.0\" stroke=\"var(--line-2)\"/><text x=\"350\" y=\"334.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"end\">0</text><text x=\"360\" y=\"18\" fill=\"var(--muted)\" text-anchor=\"middle\">明度 V</text><line x1=\"360\" y1=\"150.0\" x2=\"610\" y2=\"150.0\" stroke=\"#e03131\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"626\" y=\"154.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5R</text><line x1=\"360\" y1=\"120.0\" x2=\"530\" y2=\"120.0\" stroke=\"#f08c00\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"546\" y=\"124.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5YR</text><line x1=\"360\" y1=\"90.0\" x2=\"540\" y2=\"90.0\" stroke=\"#e6c200\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"556\" y=\"94.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5Y</text><line x1=\"360\" y1=\"105.0\" x2=\"240\" y2=\"105.0\" stroke=\"#82c91e\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"224\" y=\"109.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5GY</text><line x1=\"360\" y1=\"150.0\" x2=\"240\" y2=\"150.0\" stroke=\"#2f9e44\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"224\" y=\"154.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5G</text><line x1=\"360\" y1=\"180.0\" x2=\"250\" y2=\"180.0\" stroke=\"#12b886\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"234\" y=\"184.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5BG</text><line x1=\"360\" y1=\"195.0\" x2=\"470\" y2=\"195.0\" stroke=\"#1c7ed6\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"486\" y=\"199.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5B</text><line x1=\"360\" y1=\"225.0\" x2=\"250\" y2=\"225.0\" stroke=\"#5f3dc4\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"234\" y=\"229.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5PB</text><line x1=\"360\" y1=\"180.0\" x2=\"530\" y2=\"180.0\" stroke=\"#ae3ec9\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"546\" y=\"184.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5P</text><line x1=\"360\" y1=\"165.0\" x2=\"560\" y2=\"165.0\" stroke=\"#d6336c\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-opacity=\".55\"/><text x=\"576\" y=\"169.0\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"middle\">5RP</text><text x=\"20\" y=\"360\" fill=\"var(--fg-soft)\">每個色相能到的最高彩度不同（紅到 /14、某些藍綠只到 /8 左右）→ 外形凹凸，像一棵不對稱的樹</text></g></svg>",
     "cap": "圖 4-2　Munsell 色立體（不對稱的 Color Tree）。縱軸是明度，樹枝長度是該色相能到的最高彩度；紅色最長、藍綠最短。"
    }
   ]
  },
  {
   "id": "s5",
   "label": "§5",
   "title_zh": "色彩度量學與 CIE 色度圖",
   "title_en": "Colorimetry & The CIE Chromaticity Diagram（CH3-3）",
   "blocks": [
    {
     "type": "h3",
     "text": "三刺激值怎麼算（物體色）"
    },
    {
     "type": "def",
     "title": "物體色公式（背起來）",
     "html": "<p>\\[X=k\\sum_\\lambda R(\\lambda)\\,P(\\lambda)\\,\\bar x(\\lambda)\\,\\Delta\\lambda\\]</p><p>\\[Y=k\\sum_\\lambda R(\\lambda)\\,P(\\lambda)\\,\\bar y(\\lambda)\\,\\Delta\\lambda\\]</p><p>\\[Z=k\\sum_\\lambda R(\\lambda)\\,P(\\lambda)\\,\\bar z(\\lambda)\\,\\Delta\\lambda\\]</p><p>其中 <b>R(λ)</b>＝物體反射率、<b>P(λ)</b>＝光源頻譜功率分佈、<b>\\(\\bar x\\bar y\\bar z\\)</b>＝CIE 配色函數、<b>Δλ</b>＝取樣間隔。正規化係數：</p><p>\\[k=\\frac{100}{\\sum_\\lambda P(\\lambda)\\,\\bar y(\\lambda)\\,\\Delta\\lambda}\\]</p><p>它的作用只有一個：讓<b>完全擴散反射面（R(λ)=1 的理想白）的 Y 剛好等於 100</b>。</p>"
    },
    {
     "type": "warn",
     "title": "物體色 vs 光源色",
     "html": "<p><b>物體色</b>用上面的 k 正規化（白 = 100）。<br><b>光源色</b>不乘 R(λ)，而且要讓 <b>Y 等於自發光體的絕對亮度</b>（或取 k=683 之類的絕對係數），因為光源本身就是亮的。<b>有沒有 R(λ) 是兩者最大的差別。</b></p>"
    },
    {
     "type": "ex",
     "title": "為什麼同一件衣服在不同光源下顏色不同？",
     "html": "<p>因為 R(λ) 沒變，但 <b>P(λ) 變了</b>，乘出來的 X、Y、Z 就變 → 知覺顏色變。</p><p>選項若出現「物體的反射光譜會隨光源改變」→ <b>錯</b>。反射率是材料性質，不會因為換燈泡而變；變的是「打上去的光」和「人眼收到的三刺激值」。</p>"
    },
    {
     "type": "h3",
     "text": "色度座標與 CIE xy 色度圖"
    },
    {
     "type": "def",
     "title": "定義",
     "html": "<p>\\[x=\\frac{X}{X+Y+Z},\\qquad y=\\frac{Y}{X+Y+Z},\\qquad z=\\frac{Z}{X+Y+Z}=1-x-y\\]</p><p>因為 \\(x+y+z=1\\)，\\(z\\) 是多餘的，所以用 <b>(x, y)</b> 兩維畫圖，再另外帶一個亮度 \\(Y\\)，這就是 <b>xyY</b>。色度圖上的一點代表「顏色（色相＋彩度）」，不含亮度。</p>"
    },
    {
     "type": "ex",
     "title": "xyY 計算例（講義原題）",
     "html": "<p>顏色 1：\\((X,Y,Z)=(6,10,4)\\) → \\(x=6/20=0.3,\\ y=10/20=0.5,\\ z=0.2\\)</p><p>顏色 2：\\((24,40,16)\\) → \\(x=0.3,\\ y=0.5,\\ z=0.2\\)，但 \\(Y=40\\)</p><p>結論：<b>色度相同、亮度不同</b>（同顏色、不同亮）。這就是色度圖「把亮度抽掉」的意義。</p>"
    },
    {
     "type": "h3",
     "text": "色度圖上的四個地標（超愛考）"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>名稱</th><th>是什麼</th></tr></thead><tbody><tr><td><b>光譜軌跡</b> spectral locus</td><td>所有<b>單色光</b>（380–780 nm）的色度連成的馬蹄形曲線，是「最飽和」的邊界</td></tr><tr><td><b>紫色邊界</b> purple boundary</td><td>連接光譜兩端（紅與紫）的<b>直線</b>；這條線上全是<b>不存在於光譜</b>的紫紅色（只有混色才做得到）</td></tr><tr><td><b>等能量白點</b> equal-energy white</td><td>假想的 E 光源，<b>(x, y) = (1/3, 1/3)</b></td></tr><tr><td><b>黑體軌跡</b> blackbody / Planckian locus</td><td>黑體在不同溫度下的色度連成的曲線，上面的位置就是<b>色溫</b>；一般白光都落在這條線附近</td></tr></tbody></table>"
    },
    {
     "type": "table",
     "title": "黑體軌跡溫度對照表（講義附）",
     "html": "<table><thead><tr><th>T (K)</th><th>x</th><th>y</th></tr></thead><tbody><tr><td>1500</td><td>0.5857</td><td>0.3931</td></tr><tr><td>2000</td><td>0.5267</td><td>0.4133</td></tr><tr><td>2500</td><td>0.4770</td><td>0.4137</td></tr><tr><td>2856（A 光源）</td><td>0.4475</td><td>0.4074</td></tr><tr><td>3000</td><td>0.4369</td><td>0.4041</td></tr><tr><td>4000</td><td>0.3802</td><td>0.3767</td></tr><tr><td>5000</td><td>0.3444</td><td>0.3513</td></tr><tr><td>5500</td><td>0.3314</td><td>0.3405</td></tr><tr><td>6500（D65）</td><td>0.3118</td><td>0.3224</td></tr><tr><td>7500</td><td>0.2978</td><td>0.3083</td></tr><tr><td>10000</td><td>0.2762</td><td>0.2840</td></tr></tbody></table><p style=\"margin:8px 0 0\">趨勢要看懂而不是死背：<b>溫度↑ → x、y 都↓ → 往藍白方向移動</b>。低色溫（2700 K）偏黃紅、高色溫（6500 K 以上）偏藍白。</p>"
    },
    {
     "type": "h3",
     "text": "為什麼要 u′v′ 均勻色度圖"
    },
    {
     "type": "def",
     "title": "u′v′ 公式",
     "html": "<p>\\[u'=\\frac{4x}{-2x+12y+3}=\\frac{4X}{X+15Y+3Z}\\qquad v'=\\frac{9y}{-2x+12y+3}=\\frac{9Y}{X+15Y+3Z}\\]</p><p>原因：在 xy 圖上「一樣長的距離」在眼睛看起來<b>不是一樣大的色差</b>（MacAdam 橢圓大小不一，綠色區特別大）。u′v′ 把座標重投影，使圖上距離<b>較接近心理色差</b>。</p>"
    },
    {
     "type": "ex",
     "title": "u′v′ 計算",
     "html": "<p>取等能量白 \\((x,y)=(1/3,1/3)\\)：分母 \\(-2/3+4+3=19/3\\)，\\(u'=(4/3)/(19/3)=4/19\\approx0.2105\\)、\\(v'=3/(19/3)=9/19\\approx0.4737\\)。</p><p>（等能量白的 u′v′ 是 (0.2105, 0.4737)，D65 大約是 (0.1978, 0.4683) —— 這兩個數字當常識記。）</p>"
    },
    {
     "type": "h3",
     "text": "量測儀器：三種要分清楚"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>儀器</th><th>原理</th><th>優點／限制</th></tr></thead><tbody><tr><td><b>色度計</b> colorimeter</td><td>三片濾光片模擬 \\(\\bar x\\bar y\\bar z\\) → 直接讀三刺激值</td><td>快、便宜、可攜；<b>必須符合人眼色覺特性</b>，換光源或同色異譜時容易失準</td></tr><tr><td><b>分光光度計</b> spectrophotometer</td><td>逐波長量反射／穿透光譜 R(λ)</td><td>可算出<b>任何光源下</b>的顏色、可判同色異譜；慢、貴</td></tr><tr><td><b>分光輻射計</b> spectroradiometer</td><td>直接量光源的頻譜輻射（要控制立體角）</td><td>量光源色（螢幕、燈具）用</td></tr></tbody></table><p style=\"margin:8px 0 0\"><b>ICC color profile</b> 就是靠分光光度計量出的數據做跨媒體色彩管理。</p>"
    },
    {
     "type": "def",
     "title": "同色異譜 Metamerism（幾乎必考）",
     "html": "<p><b>兩個光譜分佈完全不同的色刺激，在某一光源下三刺激值相同（看起來一樣），換光源就不一樣了。</b></p><p>成因：只有 3 個方程式（XYZ）卻要還原整條 SPD，解不唯一 → 很多光譜可以「配」出同一顏色。實務上就是「同一塊布在店裡和阳光下顏色不同」、「皮膚的真實光譜 vs 螢幕重現的光譜」。</p>"
    },
    {
     "type": "warn",
     "title": "四個容易被混淆的詞",
     "html": "<ul><li><b>同色異譜 metamerism</b>：不同光譜、同顏色（換光源會破功）。</li><li><b>色適應 chromatic adaptation</b>：眼睛自動補償光源色偏（白紙在鎢絲燈下仍覺得白）。</li><li><b>同時對比 simultaneous contrast</b>：背景不同使同一塊色看起來不同。</li><li><b>色域映射 gamut mapping</b>：把超出印表機色域的顏色壓進去（不是光譜問題）。</li></ul>"
    },
    {
     "type": "h3",
     "text": "深入：從三刺激值到色度座標，做了什麼"
    },
    {
     "type": "div",
     "html": "<p>\\[S=X+Y+Z,\\qquad x=\\frac{X}{S},\\quad y=\\frac{Y}{S},\\quad z=\\frac{Z}{S},\\qquad x+y+z=1\\]</p>"
    },
    {
     "type": "p",
     "html": "除以 S 就只是把「總量」拿掉、只留三個數的比例。所以 (6, 10, 4) 跟 (24, 40, 16) 的色度座標一模一樣，差的是亮度（後者是前者的 4 倍）。色度圖回答「什麼顏色」，亮度 Y 要另外標。"
    },
    {
     "type": "h3",
     "text": "深入：色度圖上的混色＝連線與槓桿定律"
    },
    {
     "type": "p",
     "html": "兩個顏色相加，新顏色一定落在兩點的連線上。位置偏向哪一邊，看各自的貢獻比例——權重用 <b>S (=X+Y+Z)</b>，不是用亮度 Y："
    },
    {
     "type": "div",
     "html": "<p>\\[x_{mix}=\\frac{S_1x_1+S_2x_2}{S_1+S_2}\\qquad y_{mix}=\\frac{S_1y_1+S_2y_2}{S_1+S_2}\\]</p>"
    },
    {
     "type": "p",
     "html": "這個「槓桿」也就是為什麼把 RGB 三原色的頂點連起來會得到一個三角形（色域）：三角形內任一點都能由三個頂點以某組比例混出來，三角形外的混不出來。"
    },
    {
     "type": "h3",
     "text": "深入：主波長 λd 與色純度 pe"
    },
    {
     "type": "def",
     "title": "怎麼在圖上讀出來",
     "html": "<p><b>主波長（dominant wavelength, \\(\\lambda_d\\)）</b>：從白點畫一條線穿過樣本點，延長到光譜軌跡的交點。交在紫色邊界線上的話，改寫成<b>補色波長</b>（前面加負號）。</p><p><b>色純度（excitation purity, \\(p_e\\)）</b>：樣本點離白點多遠，佔整段連線的比例：</p><p>\\[p_e=\\frac{x-x_n}{x_\\lambda-x_n}\\]</p><p>白點上 → \\(p_e=0\\)（純白）；光譜軌跡上 → \\(p_e=1\\)（最飽和的單色光）。</p>"
    },
    {
     "type": "table",
     "title": "三個常出現的白點（記 xy 就夠）",
     "html": "<table><thead><tr><th>光源</th><th>色溫</th><th>xy</th><th>u′v′</th><th>在哪看到</th></tr></thead><tbody><tr><td>A（鎢絲燈）</td><td>2856 K</td><td>(0.4476, 0.4074)</td><td>(0.2560, 0.5241)</td><td>低色溫偏黃</td></tr><tr><td>D65</td><td>約 6500 K</td><td>(0.3127, 0.3290)</td><td>(0.1978, 0.4683)</td><td>sRGB 白點、日光的平均</td></tr><tr><td>E（等能量白）</td><td>—</td><td>(1/3, 1/3)</td><td>(0.2105, 0.4737)</td><td>假想的理論白</td></tr></tbody></table>"
    },
    {
     "type": "note",
     "html": "黑體軌跡上的 xy 會隨溫度升高而變小（往左下方走），所以「色溫」跟「色度座標」是一一對應的；但只有落在軌跡附近的白光才能用色溫說清楚，偏軌跡太遠的燈（例如粉紅光）要用 <b>CCT（相關色溫）</b> 或直接給 Duv。"
    },
    {
     "type": "h3",
     "text": "圖解：混色槓桿與主波長"
    },
    {
     "type": "p",
     "html": "色度圖上有兩件事一定要會看：兩色混色的落點（連線＋槓桿），以及怎麼從樣本點讀出主波長與純度。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 280\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>色度圖上的混色與槓桿定律</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><line x1=\"90\" y1=\"120\" x2=\"630\" y2=\"120\" stroke=\"var(--line-2)\" stroke-width=\"3\"/><circle cx=\"90\" cy=\"120\" r=\"8\" fill=\"var(--def)\"/><text x=\"90\" y=\"104\" text-anchor=\"middle\" fill=\"var(--def)\" font-weight=\"700\">色 1（S₁）</text><circle cx=\"630\" cy=\"120\" r=\"8\" fill=\"var(--ex)\"/><text x=\"630\" y=\"104\" text-anchor=\"middle\" fill=\"var(--ex)\" font-weight=\"700\">色 2（S₂）</text><circle cx=\"420\" cy=\"120\" r=\"8\" fill=\"var(--brand)\"/><text x=\"420\" y=\"154\" text-anchor=\"middle\" fill=\"var(--brand)\" font-weight=\"700\">混合色</text><text x=\"360\" y=\"188\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">S₁ : S₂ = 3 : 1 → 混色點靠近色 2</text><text x=\"360\" y=\"236\" text-anchor=\"middle\" font-weight=\"700\">x_mix = (S₁x₁ + S₂x₂) / (S₁ + S₂)</text><text x=\"360\" y=\"262\" text-anchor=\"middle\" fill=\"var(--muted)\">權重用 S = X + Y + Z，不是亮度 Y</text></g></svg>",
     "cap": "圖 5-1　槓桿定律。兩色混合的色度一定落在連線上，距端點的遠近跟各自的 S（不是亮度 Y）成反比。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 484\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>主波長與色純度</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><path d=\"M 141.4,423.8 L 132.2,418.1 L 115.2,400.3 L 97.9,367.0 L 73.8,294.9 L 54.3,186.7 L 57.3,92.6 L 89.0,55.4 L 131.2,67.8 L 170.5,90.8 L 208.3,118.3 L 245.9,148.4 L 283.2,179.5 L 319.1,209.7 L 352.0,237.5 L 379.2,260.4 L 399.5,277.6 L 413.0,289.0 L 421.6,296.2 L 427.5,301.2 L 430.9,304.0 L 435.7,308.1 Z\" fill=\"var(--brand)\" fill-opacity=\".12\" stroke=\"var(--brand)\" stroke-width=\"1.6\"/><line x1=\"50\" y1=\"426\" x2=\"490\" y2=\"426\" stroke=\"var(--line-2)\"/><line x1=\"50\" y1=\"26\" x2=\"50\" y2=\"426\" stroke=\"var(--line-2)\"/><text x=\"492\" y=\"440\" fill=\"var(--muted)\" font-size=\"11\">x</text><text x=\"34\" y=\"30\" fill=\"var(--muted)\" font-size=\"11\">y</text><line x1=\"225.0\" y1=\"277.9\" x2=\"359.8\" y2=\"243.8\" stroke=\"var(--muted)\" stroke-width=\"1.4\" stroke-dasharray=\"5 3\"/><circle cx=\"225.0\" cy=\"277.9\" r=\"4.5\" fill=\"var(--fg-soft)\"/><text x=\"215.0\" y=\"297.9\" fill=\"var(--fg-soft)\" font-size=\"11\">白點 (1/3, 1/3)</text><circle cx=\"286.2\" cy=\"261.6\" r=\"5\" fill=\"var(--ex)\"/><text x=\"278.2\" y=\"249.6\" fill=\"var(--ex)\" font-weight=\"700\" font-size=\"11\" text-anchor=\"end\">樣本 (0.45, 0.37)</text><circle cx=\"359.8\" cy=\"243.8\" r=\"5\" fill=\"var(--warn)\"/><text x=\"371.8\" y=\"233.8\" fill=\"var(--warn)\" font-weight=\"700\" font-size=\"11\">光譜軌跡 λd</text><text x=\"371.8\" y=\"251.8\" fill=\"var(--muted)\" font-size=\"11\">(0.59, 0.41)</text><text x=\"321.0\" y=\"337.9\" fill=\"var(--brand)\" font-size=\"11\">p_e = WP / WL = 0.50</text><text x=\"540\" y=\"70\" fill=\"var(--fg-soft)\" font-weight=\"700\">怎麼讀</text><text x=\"540\" y=\"96\" fill=\"var(--fg-soft)\">1. 白點 W 畫過樣本 P</text><text x=\"540\" y=\"118\" fill=\"var(--fg-soft)\">2. 延長交光譜軌跡於 L</text><text x=\"540\" y=\"140\" fill=\"var(--fg-soft)\">3. L 對應的波長就是主波長 λd</text><text x=\"540\" y=\"162\" fill=\"var(--fg-soft)\">4. 純度 p_e = WP / WL（50%）</text><text x=\"540\" y=\"184\" fill=\"var(--muted)\"></text><text x=\"540\" y=\"206\" fill=\"var(--muted)\">白點上 p_e = 0（白）</text><text x=\"540\" y=\"228\" fill=\"var(--muted)\">光譜軌跡上 p_e = 1（最飽和）</text><text x=\"20\" y=\"470\" fill=\"var(--muted)\" font-size=\"11\">示意圖（光譜軌跡用 CIE 1931 標準值簡化描點），交點在黃橘區約 595 nm</text></g></svg>",
     "cap": "圖 5-2　主波長與色純度。白點 → 樣本 → 光譜軌跡三點共線；純度 = 樣本離白點多遠／整段多長。這個例子的 p_e = 0.50。"
    }
   ]
  },
  {
   "id": "s6",
   "label": "§6",
   "title_zh": "均勻色彩空間與色差",
   "title_en": "Uniform Color Spaces · L*a*b* · ΔE（CH3-4 前半）",
   "blocks": [
    {
     "type": "p",
     "html": "XYZ 和 xyY 的缺點：<b>數值差多少 ≠ 看起來差多少</b>。於是 CIE 在 1976 年提出兩個「盡量均勻」的空間：<b>L*a*b*</b>（物體色產業）與 <b>L*u*v*</b>（光源／顯示器產業）。"
    },
    {
     "type": "key",
     "title": "一句話記分工",
     "html": "<p><b>L*a*b* → 物體色</b>（印刷、紡織、塗料）；<b>L*u*v* → 光源色</b>（照明、顯示器）。</p>"
    },
    {
     "type": "h3",
     "text": "參考白 Reference white"
    },
    {
     "type": "list",
     "html": "<ul><li>Lab 是<b>相對於某個參考白</b>(Xn, Yn, Zn) 算出來的，白點換了 Lab 就變。</li><li>Yn 一律<b>正規化成 100</b>（這樣理想白的 L* = 100）。</li><li>常見白點：<b>D65</b>（sRGB 參考白、約 6500 K）、<b>D50</b>（印刷／照相參考白、約 5000 K）、<b>等能量白 E</b>（假想，(1/3,1/3)）。</li></ul>"
    },
    {
     "type": "h3",
     "text": "L*a*b* 公式（會考的只有這三行）"
    },
    {
     "type": "def",
     "title": "定義",
     "html": "<p>\\[L^*=116\\,f\\!\\left(\\frac{Y}{Y_n}\\right)-16\\]</p><p>\\[a^*=500\\left[f\\!\\left(\\frac{X}{X_n}\\right)-f\\!\\left(\\frac{Y}{Y_n}\\right)\\right]\\]</p><p>\\[b^*=200\\left[f\\!\\left(\\frac{Y}{Y_n}\\right)-f\\!\\left(\\frac{Z}{Z_n}\\right)\\right]\\]</p><p>其中 \\(t\\) 可以是 X、Y、Z 任一個：</p><p>\\[f\\!\\left(\\frac{t}{t_n}\\right)=\\begin{cases}\\left(\\dfrac{t}{t_n}\\right)^{1/3}, & 0.008856\\le \\dfrac{t}{t_n}\\le 1 \\quad(\\text{非暗色})\\\\[6pt]7.787\\left(\\dfrac{t}{t_n}\\right)+\\dfrac{16}{116}, & 0\\le \\dfrac{t}{t_n}<0.008856\\quad(\\text{暗色})\\end{cases}\\]</p>"
    },
    {
     "type": "warn",
     "title": "為什麼要分兩段？",
     "html": "<p>立方根在 0 附近<b>斜率無窮大</b>（一點點雜訊就爆掉），所以暗部改成<b>線性方程</b>接上去，在 \\(t/t_n=0.008856\\) 處兩段斜率與值都連續。考題會問「0.008856 是什麼界線」→ <b>暗色區與非暗色區的分界</b>；問「7.787 從哪來」→ 就是接線的斜率。</p>"
    },
    {
     "type": "def",
     "title": "LCh：把 a*b* 換成極座標",
     "html": "<p>\\[C_{ab}^*=\\sqrt{(a^*)^2+(b^*)^2}\\quad(\\text{彩度 chroma})\\]</p><p>\\[h_{ab}=\\tan^{-1}\\!\\left(\\frac{b^*}{a^*}\\right)\\quad(\\text{色相角 hue angle})\\]</p><p>LCh 與 Lab 是同一個空間的兩種座標：<b>L 不變、C 是半徑、h 是角度</b>。講義例子：某色 \\(C=43\\)、色相角 39°（2° 視角、D65 量測）。</p>"
    },
    {
     "type": "ex",
     "title": "Lab 座標的意義",
     "html": "<p>\\(+a^*\\) 紅、\\(-a^*\\) 綠；\\(+b^*\\) 黃、\\(-b^*\\) 藍；\\(L^*=0\\) 黑、100 白。<b>中性色（灰）</b>是 \\(a^*=b^*=0\\)。</p><p>所以「某色 (60, 20, 30)」＝ 中等亮度、偏紅偏黃（橘）。它的 \\(C=\\sqrt{20^2+30^2}=\\sqrt{1300}\\approx36\\)、\\(h=\\tan^{-1}(30/20)\\approx56^\\circ\\)。</p>"
    },
    {
     "type": "h3",
     "text": "色差 ΔE：三代公式"
    },
    {
     "type": "def",
     "title": "① CIE 1976（ΔE*ab）— 就是三維歐氏距離",
     "html": "<p>\\[\\Delta E^*_{ab}=\\left[(\\Delta L^*)^2+(\\Delta a^*)^2+(\\Delta b^*)^2\\right]^{1/2}\\]</p><p>\\[\\Delta L^*=L^*_1-L^*_2,\\quad \\Delta a^*=a^*_1-a^*_2,\\quad \\Delta b^*=b^*_1-b^*_2\\]</p>"
    },
    {
     "type": "ex",
     "title": "講義原題（必會）",
     "html": "<p>兩色 (60, 20, 30) 與 (60, 23, 34)，求 ΔE*ab。</p><p>\\[\\Delta E=\\sqrt{0^2+(-3)^2+(-4)^2}=\\sqrt{25}=\\mathbf{5}\\]</p><p>選 <b>B. 5</b>。這種題只要會減、會平方和、會開根號就有分，不要被「顏色差」三個字嚇到。</p>"
    },
    {
     "type": "def",
     "title": "② CIE 1994（ΔE*94）— 加入彩度修正",
     "html": "<p>\\[\\Delta E^*_{94}=\\left[\\left(\\frac{\\Delta L^*}{S_L}\\right)^2+\\left(\\frac{\\Delta C^*_{ab}}{S_C}\\right)^2+\\left(\\frac{\\Delta H^*_{ab}}{S_H}\\right)^2\\right]^{1/2}\\]</p><p>\\[S_L=1,\\qquad S_C=1+0.045\\,C^*_{ab,s},\\qquad S_H=1+0.015\\,C^*_{ab,s}\\]</p><p>其中 \\(C^*_{ab,s}\\) 是<b>基準彩度</b>（可取 \\(C_1\\)、\\(C_2\\) 或 \\(\\sqrt{C_1C_2}\\)）。彩度高的顏色容許較大色差（因為人眼對高彩度較不敏感）——這就是 0.045／0.015 的意義。</p>"
    },
    {
     "type": "def",
     "title": "③ CIEDE2000（ΔE00）— 加權＋旋轉項",
     "html": "<p>\\[\\Delta E_{00}=\\sqrt{\\left(\\frac{\\Delta L'}{k_LS_L}\\right)^2+\\left(\\frac{\\Delta C'}{k_CS_C}\\right)^2+\\left(\\frac{\\Delta H'}{k_HS_H}\\right)^2+R_T\\left(\\frac{\\Delta C'}{k_CS_C}\\right)\\left(\\frac{\\Delta H'}{k_HS_H}\\right)}\\]</p><p>\\[\\Delta\\theta=30\\exp\\!\\left[-\\left(\\frac{\\bar H'-275^\\circ}{25}\\right)^2\\right],\\quad R_C=\\sqrt{\\frac{\\bar C'^{\\,7}}{\\bar C'^{\\,7}+25^7}},\\quad R_T=-2R_C\\sin(2\\Delta\\theta)\\]</p><p>三個新東西：<b>參數因子 \\(k_L,k_C,k_H\\)</b>（依觀測條件調整）、<b>權重函數 \\(S_L,S_C,S_H\\)</b>、<b>旋轉項 \\(R_T\\)</b>。<b>\\(R_T\\) 專門修正藍色區（色相角 275° 附近）</b>的偏差——這句常直接考。</p>"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>版本</th><th>多了什麼</th><th>典型考法</th></tr></thead><tbody><tr><td>1976 ΔE*ab</td><td>三維歐氏距離，無權重</td><td>直接算數字</td></tr><tr><td>1994 ΔE*94</td><td>加入 <b>彩度修正因子</b> \\(S_C,S_H\\)</td><td>問「為什麼要除以 S」</td></tr><tr><td>2000 ΔE00</td><td>再加 \\(k\\) 參數、新權重、<b>\\(R_T\\) 藍色修正</b></td><td>問 \\(R_T\\) 修哪個區域 → 275°</td></tr></tbody></table><p style=\"margin:8px 0 0\">實務判斷：\\(\\Delta E\\approx1\\) 是<b>剛好可察覺</b>（JND）；印刷品要求 \\(\\Delta E<2\\sim3\\)，\\(\\Delta E>5\\) 一般人一眼看得出來。</p>"
    },
    {
     "type": "h3",
     "text": "深入：L*a*b* 是怎麼設計出來的"
    },
    {
     "type": "p",
     "html": "目標很單純：讓「數值差」 跟「看起來差」成正比。XYZ 做不到（同樣的距離在綠色區看起來大、紫色區小），所以 Lab 對三個比值取<b>立方根</b>——立方根會壓縮大的值、放大小的值，形狀接近人眼對亮度的反應（近似史蒂芬定律）。"
    },
    {
     "type": "p",
     "html": "116 與 16 這兩個數字是湊出來的：當 \\(Y/Y_n=1\\)（理想白），\\(f=1\\) → \\(L^*=116-16=100\\)；Y=0 時線性段給 \\(f=16/116\\) → \\(L^*=0\\)。所以 L* 剛好 0～100，這是刻意配的。"
    },
    {
     "type": "h3",
     "text": "深入：反推回 XYZ 也很常用"
    },
    {
     "type": "div",
     "html": "<p>\\[f_y=\\frac{L^*+16}{116},\\quad f_x=f_y+\\frac{a^*}{500},\\quad f_z=f_y-\\frac{b^*}{200}\\]</p><p>\\[X=X_n\\,f_x^3,\\qquad Y=Y_n\\,f_y^3,\\qquad Z=Z_n\\,f_z^3\\quad(\\text{當 } f^3>0.008856)\\]</p>"
    },
    {
     "type": "note",
     "html": "題型：「給 Lab，求 XYZ」比「給 XYZ 求 Lab」少見但真的很愛考反推。先把 fy 算出來，再從 fx、fz 反推，順序不能反。"
    },
    {
     "type": "h3",
     "text": "深入：ΔE 的數字怎麼讀"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>ΔE*ab</th><th>一般人的感受</th><th>實務門檻</th></tr></thead><tbody><tr><td>&lt; 1</td><td>幾乎看不出來（儀器才分得出）</td><td>高階印刷、塗料配色的內部容許</td></tr><tr><td>1～2</td><td>仔細看／受過訓練的人才看得出來</td><td>顧客端容許邊界</td></tr><tr><td>2～3</td><td>並排比較明顯看得出來</td><td>商業印刷可接受的常見上限</td></tr><tr><td>&gt; 5</td><td>一眼就看出不同色</td><td>退回重做</td></tr></tbody></table>"
    },
    {
     "type": "p",
     "html": "這個表只適用 ΔE*ab（76 版）。同一組顏色用 ΔE94 或 ΔE00 算出來會比較小，因為後兩代已經把「高彩度區人眼不敏感」除進去了。所以比值要附版本，「ΔE=3 算不算合格」要先問是 76 還是 00。"
    },
    {
     "type": "h3",
     "text": "圖解：L* 曲線與 Lab 的三個軸"
    },
    {
     "type": "p",
     "html": "這兩張圖解釋了 §6 最難懂的兩個地方：為什麼要分兩段（左圖的紅色接點）與 a*、b* 的方向（右圖）。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 760 410\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>L* 與 Y/Yn 的曲線</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><rect x=\"70\" y=\"30\" width=\"420\" height=\"320\" fill=\"none\" stroke=\"var(--line-2)\"/><text x=\"70.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.0</text><text x=\"154.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.2</text><text x=\"238.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.4</text><text x=\"322.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.6</text><text x=\"406.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.8</text><text x=\"490.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">1.0</text><text x=\"62\" y=\"354.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">0</text><text x=\"62\" y=\"290.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">20</text><text x=\"62\" y=\"226.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">40</text><text x=\"62\" y=\"162.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">60</text><text x=\"62\" y=\"98.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">80</text><text x=\"62\" y=\"34.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">100</text><text x=\"280\" y=\"390\" text-anchor=\"middle\" fill=\"var(--muted)\">Y / Yn</text><text x=\"40\" y=\"22\" fill=\"var(--muted)\" font-size=\"11\">L*</text><path d=\"M 70.0,350.0 L 73.7,324.4\" fill=\"none\" stroke=\"var(--ex)\" stroke-width=\"2.4\"/><path d=\"M 75.8,312.1 L 77.9,302.6 L 80.0,294.5 L 82.0,287.6 L 84.1,281.4 L 86.2,275.8 L 88.3,270.6 L 90.4,265.8 L 92.5,261.4 L 94.5,257.2 L 96.6,253.2 L 98.7,249.4 L 100.8,245.9 L 102.9,242.4 L 104.9,239.2 L 107.0,236.0 L 109.1,233.0 L 111.2,230.0 L 113.3,227.2 L 115.3,224.4 L 117.4,221.8 L 119.5,219.2 L 121.6,216.7 L 123.7,214.2 L 125.8,211.8 L 127.8,209.5 L 129.9,207.2 L 132.0,205.0 L 134.1,202.8 L 136.2,200.7 L 138.2,198.6 L 140.3,196.6 L 142.4,194.6 L 144.5,192.6 L 146.6,190.7 L 148.7,188.8 L 150.7,187.0 L 152.8,185.1 L 154.9,183.4 L 157.0,181.6 L 159.1,179.8 L 161.1,178.1 L 163.2,176.5 L 165.3,174.8 L 167.4,173.2 L 169.5,171.5 L 171.5,170.0 L 173.6,168.4 L 175.7,166.8 L 177.8,165.3 L 179.9,163.8 L 182.0,162.3 L 184.0,160.8 L 186.1,159.4 L 188.2,157.9 L 190.3,156.5 L 192.4,155.1 L 194.4,153.7 L 196.5,152.4 L 198.6,151.0 L 200.7,149.7 L 202.8,148.3 L 204.8,147.0 L 206.9,145.7 L 209.0,144.4 L 211.1,143.2 L 213.2,141.9 L 215.3,140.6 L 217.3,139.4 L 219.4,138.2 L 221.5,137.0 L 223.6,135.8 L 225.7,134.6 L 227.7,133.4 L 229.8,132.2 L 231.9,131.0 L 234.0,129.9 L 236.1,128.7 L 238.2,127.6 L 240.2,126.5 L 242.3,125.4 L 244.4,124.3 L 246.5,123.2 L 248.6,122.1 L 250.6,121.0 L 252.7,119.9 L 254.8,118.9 L 256.9,117.8 L 259.0,116.8 L 261.0,115.7 L 263.1,114.7 L 265.2,113.7 L 267.3,112.6 L 269.4,111.6 L 271.5,110.6 L 273.5,109.6 L 275.6,108.6 L 277.7,107.7 L 279.8,106.7 L 281.9,105.7 L 283.9,104.7 L 286.0,103.8 L 288.1,102.8 L 290.2,101.9 L 292.3,100.9 L 294.3,100.0 L 296.4,99.1 L 298.5,98.2 L 300.6,97.2 L 302.7,96.3 L 304.8,95.4 L 306.8,94.5 L 308.9,93.6 L 311.0,92.7 L 313.1,91.9 L 315.2,91.0 L 317.2,90.1 L 319.3,89.2 L 321.4,88.4 L 323.5,87.5 L 325.6,86.6 L 327.7,85.8 L 329.7,84.9 L 331.8,84.1 L 333.9,83.3 L 336.0,82.4 L 338.1,81.6 L 340.1,80.8 L 342.2,80.0 L 344.3,79.1 L 346.4,78.3 L 348.5,77.5 L 350.5,76.7 L 352.6,75.9 L 354.7,75.1 L 356.8,74.3 L 358.9,73.5 L 361.0,72.8 L 363.0,72.0 L 365.1,71.2 L 367.2,70.4 L 369.3,69.6 L 371.4,68.9 L 373.4,68.1 L 375.5,67.4 L 377.6,66.6 L 379.7,65.8 L 381.8,65.1 L 383.8,64.4 L 385.9,63.6 L 388.0,62.9 L 390.1,62.1 L 392.2,61.4 L 394.3,60.7 L 396.3,59.9 L 398.4,59.2 L 400.5,58.5 L 402.6,57.8 L 404.7,57.1 L 406.7,56.4 L 408.8,55.6 L 410.9,54.9 L 413.0,54.2 L 415.1,53.5 L 417.2,52.8 L 419.2,52.1 L 421.3,51.5 L 423.4,50.8 L 425.5,50.1 L 427.6,49.4 L 429.6,48.7 L 431.7,48.0 L 433.8,47.4 L 435.9,46.7 L 438.0,46.0 L 440.0,45.3 L 442.1,44.7 L 444.2,44.0 L 446.3,43.4 L 448.4,42.7 L 450.5,42.0 L 452.5,41.4 L 454.6,40.7 L 456.7,40.1 L 458.8,39.4 L 460.9,38.8 L 462.9,38.1 L 465.0,37.5 L 467.1,36.9 L 469.2,36.2 L 471.3,35.6 L 473.3,35.0 L 475.4,34.3 L 477.5,33.7 L 479.6,33.1 L 481.7,32.5 L 483.8,31.8 L 485.8,31.2 L 487.9,30.6 L 490.0,30.0\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.4\"/><circle cx=\"73.7\" cy=\"324.4\" r=\"5\" fill=\"var(--warn)\"/><text x=\"89.7\" y=\"312.4\" fill=\"var(--warn)\" font-size=\"11\">接點 0.008856 → L* = 8</text><circle cx=\"154.0\" cy=\"184.1\" r=\"4\" fill=\"var(--fg-soft)\"/><text x=\"168.0\" y=\"172.1\" fill=\"var(--fg-soft)\" font-size=\"11\">Y=20 → L*=51.8</text><circle cx=\"72.1\" cy=\"335.5\" r=\"4\" fill=\"var(--fg-soft)\"/><text x=\"86.1\" y=\"353.5\" fill=\"var(--fg-soft)\" font-size=\"11\">Y=0.5 → L*=4.5</text><text x=\"530\" y=\"70\" fill=\"var(--fg-soft)\" font-weight=\"700\">兩段式</text><text x=\"530\" y=\"96\" fill=\"var(--fg-soft)\">f(t) = t^(1/3)　t ≥ 0.008856</text><text x=\"530\" y=\"120\" fill=\"var(--fg-soft)\">f(t) = 7.787t + 16/116　t &lt; 0.008856</text><text x=\"530\" y=\"156\" fill=\"var(--muted)\">接點上兩段的值與斜率都連續：</text><text x=\"530\" y=\"178\" fill=\"var(--muted)\">116 × 0.2069 − 16 = 8.0</text><text x=\"530\" y=\"200\" fill=\"var(--muted)\">903.3 × 0.008856 = 8.0</text><text x=\"530\" y=\"236\" fill=\"var(--muted)\">暗部改線性 → 避免立方根在 0 附近</text><text x=\"530\" y=\"256\" fill=\"var(--muted)\">斜率無限大、一點雜訊就爆掉</text></g></svg>",
     "cap": "圖 6-1　L* 對 Y/Yn。紅色接點 (0.008856, L*=8) 以下改用線性段，所以很暗的時候 L* 掉得比立方根慢。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 370\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>L*a*b* 的三個軸</title><defs><marker id=\"a62\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"var(--line-2)\"/></marker></defs><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><line x1=\"360\" y1=\"200\" x2=\"360\" y2=\"40\" stroke=\"var(--line-2)\" stroke-width=\"1.8\" marker-end=\"url(#a62)\"/><line x1=\"360\" y1=\"200\" x2=\"600\" y2=\"200\" stroke=\"var(--line-2)\" stroke-width=\"1.8\" marker-end=\"url(#a62)\"/><line x1=\"360\" y1=\"200\" x2=\"190\" y2=\"310\" stroke=\"var(--line-2)\" stroke-width=\"1.8\" marker-end=\"url(#a62)\"/><text x=\"360\" y=\"34\" text-anchor=\"middle\" font-weight=\"700\">L*（+ 白 / − 黑）</text><text x=\"540\" y=\"188\" font-weight=\"700\" fill=\"var(--warn)\">+a* 紅</text><text x=\"170\" y=\"332\" font-weight=\"700\" fill=\"var(--brand)\">−a* 綠</text><text x=\"230\" y=\"176\" font-weight=\"700\" fill=\"var(--ex)\">+b* 黃</text><text x=\"420\" y=\"308\" font-weight=\"700\" fill=\"var(--def)\">−b* 藍</text><circle cx=\"360\" cy=\"200\" r=\"4.5\" fill=\"var(--fg-soft)\"/><text x=\"370\" y=\"222\" fill=\"var(--muted)\" font-size=\"11\">原點：a*=b*=0（灰）</text><text x=\"30\" y=\"352\" fill=\"var(--muted)\">L* 0（黑）～100（白）；a* 管紅綠、b* 管黃藍；C* = √(a*²+b*²) 是到軸的距離，h 是角度</text></g></svg>",
     "cap": "圖 6-2　Lab 的三個軸。L* 上下（黑↔白）、a* 左右（綠↔紅）、b* 進出畫面（藍↔黃）。灰色就是原點。"
    }
   ]
  },
  {
   "id": "s7",
   "label": "§7",
   "title_zh": "顯示器色彩：混色、sRGB、色域、色溫、階調",
   "title_en": "Display Color：sRGB → XYZ, Gamut, Gamma（CH3-4 後半）",
   "blocks": [
    {
     "type": "def",
     "title": "Grassmann 定律（色彩方程式的線性）",
     "html": "<p>\\[[F]=R[R]+G[G]+B[B]\\]</p><p>三個重點：①三刺激值可以<b>相加</b>（兩色相加＝三刺激值相加）；②<b>等比例縮放</b>仍成立（乘上係數）；③混色結果只跟三刺激值有關，跟光譜無關。這正是「顯示器只要控制 R、G、B 三個數字就能重現顏色」的理論基礎。</p>"
    },
    {
     "type": "h3",
     "text": "LCD 為什麼是加法混色"
    },
    {
     "type": "list",
     "html": "<ul><li>結構：<b>背光 → 偏光片 → TFT 陣列 → 液晶 → 彩色濾光片 → 偏光片</b>。</li><li>背光（白光）穿過 <b>R／G／B 彩色濾光片</b>產生三個次像素，亮度各自由液晶控制，視網膜把三個次像素<b>空間並置混色</b>整合成一個像素顏色。</li><li>和 CRT 不同：CRT 是螢光體自己發光；LCD 是「濾光 + 調變」。但同樣是<b>加法混色</b>。</li><li>投影機用<b>色輪</b>（color wheel）分時產生 R、G、B，靠時間積分混色。</li></ul>"
    },
    {
     "type": "h3",
     "text": "sRGB → XYZ 三步驟（超愛考流程題）"
    },
    {
     "type": "def",
     "title": "Step 1：8-bit → 正規化（0–1）",
     "html": "<p>\\[R'_{sRGB}=R_{(8)}/255,\\qquad G'_{sRGB}=G_{(8)}/255,\\qquad B'_{sRGB}=B_{(8)}/255\\]</p>"
    },
    {
     "type": "def",
     "title": "Step 2：正規化 → 線性（gamma decode）",
     "html": "<p>講義的門檻值是 <b>0.03928</b>（多數教科書寫 0.04045，兩者差在 IEC 版本；<b>考試照講義寫 0.03928</b>）：</p><p>\\[C_{sRGB}=\\frac{C'_{sRGB}}{12.92}\\quad \\text{當 } C'_{sRGB}\\le 0.03928\\]</p><p>\\[C_{sRGB}=\\left[\\frac{C'_{sRGB}+0.055}{1.055}\\right]^{2.4}\\quad \\text{當 } C'_{sRGB}\\ge 0.03928\\]</p><p>（C 代表 R、G、B，各自獨立計算。）這一步是在「把螢幕的非線性階調反過來」，還原成<b>與亮度成正比</b>的線性值。</p>"
    },
    {
     "type": "def",
     "title": "Step 3：線性 RGB → XYZ（矩陣）",
     "html": "<p>\\[\\begin{bmatrix}X\\\\Y\\\\Z\\end{bmatrix}=\\begin{bmatrix}0.4124 & 0.3576 & 0.1805\\\\0.2126 & 0.7152 & 0.0722\\\\0.0193 & 0.1192 & 0.9505\\end{bmatrix}\\begin{bmatrix}R_{sRGB}\\\\G_{sRGB}\\\\B_{sRGB}\\end{bmatrix}\\]</p><p>這個矩陣是 sRGB（<b>D65 白點</b>）的標準矩陣，第二列加起來 = 1（因為灰色時 Y 應等於 RGB 值）。</p>"
    },
    {
     "type": "warn",
     "title": "順序不能顛倒",
     "html": "<p><b>正規化 → 線性化 → 矩陣</b>。直接對 8-bit 數值做矩陣轉換是錯的（因為 8-bit 是<b>非線性</b>編碼）；先矩陣再線性化也錯。這題考過原題：答案就是「RGB 正規化 → RGB 線性化 → 矩陣轉換」。</p>"
    },
    {
     "type": "h3",
     "text": "顯示器的三個關鍵參數"
    },
    {
     "type": "list",
     "html": "<ul><li><b>色溫 Color temperature</b>：白點在黑體軌跡上的位置（螢幕常用 D65 = 6500 K）。</li><li><b>色域 Color gamut</b>：在色度圖上能重現的<b>三角形面積</b>（三個原色的頂點決定）。</li><li><b>階調特性 Tone response</b>：輸入訊號 → 輸出亮度的曲線，用 <b>γ</b> 描述。</li></ul>"
    },
    {
     "type": "def",
     "title": "階調反應曲線 TRC 與 gamma",
     "html": "<p>\\[Y = X^{\\gamma}\\]</p><p>\\(X\\)＝正規化訊號（0–1）、\\(Y\\)＝正規化亮度。<b>γ 越大，中間調越暗</b>。典型值 γ≈2.2（講義曲線示範 1.8 與 2.6），sRGB 的實際曲線接近 γ=2.4 的指數＋線性段。</p><p>量法：R、G、B 分開送 0–255（間隔 16），用色度計／分光光度計量亮度，再對 \\(Y=X^\\gamma\\) 擬合 → 得到三個通道各自的 TRC。「為什麼要分三個通道量」＝因為 R、G、B 的 gamma 通常不完全相同。</p>"
    },
    {
     "type": "ex",
     "title": "γ 計算例",
     "html": "<p>訊號 0.5、γ=2.2 → \\(Y=0.5^{2.2}\\approx0.218\\)（只有 21.8% 亮度）。</p><p>訊號 0.5、γ=1.8 → \\(0.5^{1.8}\\approx0.287\\)。<b>γ 越小中間調越亮。</b></p>"
    },
    {
     "type": "h3",
     "text": "色域比較與實務應用"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>色域</th><th>覆蓋</th><th>場合</th></tr></thead><tbody><tr><td>sRGB</td><td>≈ NTSC 72%，最小</td><td>網頁、一般螢幕（IEC 規定）</td></tr><tr><td>Adobe RGB</td><td>比 sRGB 大（綠／青更廣）</td><td>印刷、攝影</td></tr><tr><td>DCI-P3</td><td>介於兩者，電影工業</td><td>數位電影、近年手機</td></tr><tr><td>BT.2020</td><td>最大</td><td>ITU 超高解析電視（4K/8K）</td></tr></tbody></table><p style=\"margin:8px 0 0\"><b>三個色域應用例</b>：①顯示器色域變換與模擬；②考慮環境光後<b>暗部色域變小、彩度變差</b>（黑色被環境光「抬高」）；③螢幕色 vs 列印色 → 印表機色域小，鮮綠印出來就變濁（原題答案：<b>兩者色域不同</b>）。</p>"
    },
    {
     "type": "warn",
     "html": "<p>「可校色的顯示器」＝支援硬體 LUT／能調整 RGB gain、gamma、白點，配合色彩管理（ICC）才能做到跨裝置一致。</p>"
    },
    {
     "type": "h3",
     "text": "深入：為什麼要 gamma decode（不是廠商亂加）"
    },
    {
     "type": "p",
     "html": "8-bit 只有 256 階。人眼對「暗部」的變化比亮部敏感很多——暗部每一階實際亮度變化很小，亮部同一階的亮度跳變很大。如果線性分配 256 階，暗部會出現色階斷層（banding）。所以 sRGB 把階數<b>非線性</b>分配：暗部多分幾階，這就叫 gamma encode。反過來，做任何運算（矩陣、平均、混色）之前都必須先 decode 回線性，否則算出來的數字沒有物理意義。"
    },
    {
     "type": "warn",
     "title": "這一題幾乎每年都出",
     "html": "<p>「sRGB 的 8-bit R=128 是不是亮度 50%？」→ <b>不是</b>，解碼後只有 21.6%。所以「把螢幕 RGB 值直接平均」或「直接把 8-bit 值丟進 XYZ 矩陣」都是錯的。</p>"
    },
    {
     "type": "h3",
     "text": "深入：那個 3×3 矩陣的三列分別在說什麼"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>列</th><th>係數</th><th>意義</th></tr></thead><tbody><tr><td>X</td><td>0.4124 0.3576 0.1805</td><td>紅、綠、藍對 X 的貢獻；加總 0.9505＝D65 的 X</td></tr><tr><td>Y</td><td>0.2126 0.7152 0.0722</td><td>亮度；這三個數字就是人眼對 R、G、B 的亮度權重（G 最亮、B 最暗）</td></tr><tr><td>Z</td><td>0.0193 0.1192 0.9505</td><td>藍為主；加總 1.0890＝D65 的 Z</td></tr></tbody></table>"
    },
    {
     "type": "p",
     "html": "檢核技巧：給灰色 (v, v, v)（線性值相同），算出來 X:Y:Z = 0.9505 : 1 : 1.0890，換成色度座標剛好 (0.3127, 0.3290) = D65 白點。算完矩陣用這個對一下，就知道有沒有抄錯係數。"
    },
    {
     "type": "h3",
     "text": "深入：色域就是色度圖上的三角形面積"
    },
    {
     "type": "p",
     "html": "顯示器三個原色的色度座標連成三角形，三角形內就是它能顯示的顏色。知道頂點就能算面積（不需要背圖）："
    },
    {
     "type": "div",
     "html": "<p>\\[A=\\tfrac12\\left|x_R(y_G-y_B)+x_G(y_B-y_R)+x_B(y_R-y_G)\\right|\\]</p>"
    },
    {
     "type": "note",
     "html": "sRGB 三個頂點約 R(0.64, 0.33)、G(0.30, 0.60)、B(0.15, 0.06)，代入得到 0.112（xy 單位）；NTSC 的三角形面積約 0.158，比值 0.112/0.158 ≈ 71%，這就是「sRGB ≈ NTSC 72%」那個數字的來源。"
    },
    {
     "type": "h3",
     "text": "圖解：gamma 曲線與色域三角形"
    },
    {
     "type": "p",
     "html": "γ 那條曲線（圖 7-1）是為什麼「8-bit 128 不是 50% 亮度」的答案；色域那張圖（圖 7-2）是「為什麼鮮綠印不出來」的答案。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 410\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>gamma 曲線比較</title><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><rect x=\"74\" y=\"30\" width=\"400\" height=\"320\" fill=\"none\" stroke=\"var(--line-2)\"/><text x=\"74.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.0</text><text x=\"66\" y=\"354.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">0.0</text><text x=\"154.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.2</text><text x=\"66\" y=\"290.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">0.2</text><text x=\"234.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.4</text><text x=\"66\" y=\"226.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">0.4</text><text x=\"314.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.6</text><text x=\"66\" y=\"162.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">0.6</text><text x=\"394.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">0.8</text><text x=\"66\" y=\"98.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">0.8</text><text x=\"474.0\" y=\"368\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">1.0</text><text x=\"66\" y=\"34.0\" text-anchor=\"end\" fill=\"var(--muted)\" font-size=\"11\">1.0</text><text x=\"274\" y=\"390\" text-anchor=\"middle\" fill=\"var(--muted)\">訊號（正規化）</text><text x=\"30\" y=\"20\" fill=\"var(--muted)\" font-size=\"11\">亮度 Y</text><path d=\"M 74.0,350.0 L 76.0,348.4 L 78.0,346.8 L 80.0,345.2 L 82.0,343.6 L 84.0,342.0 L 86.0,340.4 L 88.0,338.8 L 90.0,337.2 L 92.0,335.6 L 94.0,334.0 L 96.0,332.4 L 98.0,330.8 L 100.0,329.2 L 102.0,327.6 L 104.0,326.0 L 106.0,324.4 L 108.0,322.8 L 110.0,321.2 L 112.0,319.6 L 114.0,318.0 L 116.0,316.4 L 118.0,314.8 L 120.0,313.2 L 122.0,311.6 L 124.0,310.0 L 126.0,308.4 L 128.0,306.8 L 130.0,305.2 L 132.0,303.6 L 134.0,302.0 L 136.0,300.4 L 138.0,298.8 L 140.0,297.2 L 142.0,295.6 L 144.0,294.0 L 146.0,292.4 L 148.0,290.8 L 150.0,289.2 L 152.0,287.6 L 154.0,286.0 L 156.0,284.4 L 158.0,282.8 L 160.0,281.2 L 162.0,279.6 L 164.0,278.0 L 166.0,276.4 L 168.0,274.8 L 170.0,273.2 L 172.0,271.6 L 174.0,270.0 L 176.0,268.4 L 178.0,266.8 L 180.0,265.2 L 182.0,263.6 L 184.0,262.0 L 186.0,260.4 L 188.0,258.8 L 190.0,257.2 L 192.0,255.6 L 194.0,254.0 L 196.0,252.4 L 198.0,250.8 L 200.0,249.2 L 202.0,247.6 L 204.0,246.0 L 206.0,244.4 L 208.0,242.8 L 210.0,241.2 L 212.0,239.6 L 214.0,238.0 L 216.0,236.4 L 218.0,234.8 L 220.0,233.2 L 222.0,231.6 L 224.0,230.0 L 226.0,228.4 L 228.0,226.8 L 230.0,225.2 L 232.0,223.6 L 234.0,222.0 L 236.0,220.4 L 238.0,218.8 L 240.0,217.2 L 242.0,215.6 L 244.0,214.0 L 246.0,212.4 L 248.0,210.8 L 250.0,209.2 L 252.0,207.6 L 254.0,206.0 L 256.0,204.4 L 258.0,202.8 L 260.0,201.2 L 262.0,199.6 L 264.0,198.0 L 266.0,196.4 L 268.0,194.8 L 270.0,193.2 L 272.0,191.6 L 274.0,190.0 L 276.0,188.4 L 278.0,186.8 L 280.0,185.2 L 282.0,183.6 L 284.0,182.0 L 286.0,180.4 L 288.0,178.8 L 290.0,177.2 L 292.0,175.6 L 294.0,174.0 L 296.0,172.4 L 298.0,170.8 L 300.0,169.2 L 302.0,167.6 L 304.0,166.0 L 306.0,164.4 L 308.0,162.8 L 310.0,161.2 L 312.0,159.6 L 314.0,158.0 L 316.0,156.4 L 318.0,154.8 L 320.0,153.2 L 322.0,151.6 L 324.0,150.0 L 326.0,148.4 L 328.0,146.8 L 330.0,145.2 L 332.0,143.6 L 334.0,142.0 L 336.0,140.4 L 338.0,138.8 L 340.0,137.2 L 342.0,135.6 L 344.0,134.0 L 346.0,132.4 L 348.0,130.8 L 350.0,129.2 L 352.0,127.6 L 354.0,126.0 L 356.0,124.4 L 358.0,122.8 L 360.0,121.2 L 362.0,119.6 L 364.0,118.0 L 366.0,116.4 L 368.0,114.8 L 370.0,113.2 L 372.0,111.6 L 374.0,110.0 L 376.0,108.4 L 378.0,106.8 L 380.0,105.2 L 382.0,103.6 L 384.0,102.0 L 386.0,100.4 L 388.0,98.8 L 390.0,97.2 L 392.0,95.6 L 394.0,94.0 L 396.0,92.4 L 398.0,90.8 L 400.0,89.2 L 402.0,87.6 L 404.0,86.0 L 406.0,84.4 L 408.0,82.8 L 410.0,81.2 L 412.0,79.6 L 414.0,78.0 L 416.0,76.4 L 418.0,74.8 L 420.0,73.2 L 422.0,71.6 L 424.0,70.0 L 426.0,68.4 L 428.0,66.8 L 430.0,65.2 L 432.0,63.6 L 434.0,62.0 L 436.0,60.4 L 438.0,58.8 L 440.0,57.2 L 442.0,55.6 L 444.0,54.0 L 446.0,52.4 L 448.0,50.8 L 450.0,49.2 L 452.0,47.6 L 454.0,46.0 L 456.0,44.4 L 458.0,42.8 L 460.0,41.2 L 462.0,39.6 L 464.0,38.0 L 466.0,36.4 L 468.0,34.8 L 470.0,33.2 L 472.0,31.6 L 474.0,30.0\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\"/><path d=\"M 74.0,350.0 L 76.0,350.0 L 78.0,349.9 L 80.0,349.8 L 82.0,349.7 L 84.0,349.6 L 86.0,349.4 L 88.0,349.2 L 90.0,349.0 L 92.0,348.8 L 94.0,348.5 L 96.0,348.3 L 98.0,348.0 L 100.0,347.7 L 102.0,347.3 L 104.0,347.0 L 106.0,346.6 L 108.0,346.2 L 110.0,345.8 L 112.0,345.4 L 114.0,344.9 L 116.0,344.5 L 118.0,344.0 L 120.0,343.5 L 122.0,343.0 L 124.0,342.4 L 126.0,341.9 L 128.0,341.3 L 130.0,340.7 L 132.0,340.1 L 134.0,339.5 L 136.0,338.8 L 138.0,338.2 L 140.0,337.5 L 142.0,336.8 L 144.0,336.1 L 146.0,335.4 L 148.0,334.7 L 150.0,333.9 L 152.0,333.1 L 154.0,332.3 L 156.0,331.5 L 158.0,330.7 L 160.0,329.9 L 162.0,329.0 L 164.0,328.2 L 166.0,327.3 L 168.0,326.4 L 170.0,325.5 L 172.0,324.6 L 174.0,323.6 L 176.0,322.7 L 178.0,321.7 L 180.0,320.7 L 182.0,319.7 L 184.0,318.7 L 186.0,317.6 L 188.0,316.6 L 190.0,315.5 L 192.0,314.5 L 194.0,313.4 L 196.0,312.3 L 198.0,311.1 L 200.0,310.0 L 202.0,308.8 L 204.0,307.7 L 206.0,306.5 L 208.0,305.3 L 210.0,304.1 L 212.0,302.9 L 214.0,301.6 L 216.0,300.4 L 218.0,299.1 L 220.0,297.8 L 222.0,296.6 L 224.0,295.2 L 226.0,293.9 L 228.0,292.6 L 230.0,291.2 L 232.0,289.9 L 234.0,288.5 L 236.0,287.1 L 238.0,285.7 L 240.0,284.3 L 242.0,282.9 L 244.0,281.4 L 246.0,280.0 L 248.0,278.5 L 250.0,277.0 L 252.0,275.5 L 254.0,274.0 L 256.0,272.5 L 258.0,270.9 L 260.0,269.4 L 262.0,267.8 L 264.0,266.2 L 266.0,264.6 L 268.0,263.0 L 270.0,261.4 L 272.0,259.8 L 274.0,258.1 L 276.0,256.4 L 278.0,254.8 L 280.0,253.1 L 282.0,251.4 L 284.0,249.7 L 286.0,247.9 L 288.0,246.2 L 290.0,244.4 L 292.0,242.7 L 294.0,240.9 L 296.0,239.1 L 298.0,237.3 L 300.0,235.5 L 302.0,233.7 L 304.0,231.8 L 306.0,230.0 L 308.0,228.1 L 310.0,226.2 L 312.0,224.3 L 314.0,222.4 L 316.0,220.5 L 318.0,218.6 L 320.0,216.6 L 322.0,214.7 L 324.0,212.7 L 326.0,210.7 L 328.0,208.7 L 330.0,206.7 L 332.0,204.7 L 334.0,202.6 L 336.0,200.6 L 338.0,198.5 L 340.0,196.5 L 342.0,194.4 L 344.0,192.3 L 346.0,190.2 L 348.0,188.0 L 350.0,185.9 L 352.0,183.8 L 354.0,181.6 L 356.0,179.4 L 358.0,177.3 L 360.0,175.1 L 362.0,172.8 L 364.0,170.6 L 366.0,168.4 L 368.0,166.1 L 370.0,163.9 L 372.0,161.6 L 374.0,159.3 L 376.0,157.0 L 378.0,154.7 L 380.0,152.4 L 382.0,150.1 L 384.0,147.7 L 386.0,145.4 L 388.0,143.0 L 390.0,140.6 L 392.0,138.3 L 394.0,135.9 L 396.0,133.4 L 398.0,131.0 L 400.0,128.6 L 402.0,126.1 L 404.0,123.7 L 406.0,121.2 L 408.0,118.7 L 410.0,116.2 L 412.0,113.7 L 414.0,111.2 L 416.0,108.6 L 418.0,106.1 L 420.0,103.5 L 422.0,101.0 L 424.0,98.4 L 426.0,95.8 L 428.0,93.2 L 430.0,90.6 L 432.0,87.9 L 434.0,85.3 L 436.0,82.6 L 438.0,80.0 L 440.0,77.3 L 442.0,74.6 L 444.0,71.9 L 446.0,69.2 L 448.0,66.5 L 450.0,63.7 L 452.0,61.0 L 454.0,58.2 L 456.0,55.5 L 458.0,52.7 L 460.0,49.9 L 462.0,47.1 L 464.0,44.3 L 466.0,41.4 L 468.0,38.6 L 470.0,35.7 L 472.0,32.9 L 474.0,30.0\" fill=\"none\" stroke=\"var(--ex)\" stroke-width=\"2.2\"/><path d=\"M 74.0,350.0 L 76.0,350.0 L 78.0,350.0 L 80.0,350.0 L 82.0,349.9 L 84.0,349.9 L 86.0,349.9 L 88.0,349.8 L 90.0,349.7 L 92.0,349.7 L 94.0,349.6 L 96.0,349.5 L 98.0,349.3 L 100.0,349.2 L 102.0,349.1 L 104.0,348.9 L 106.0,348.8 L 108.0,348.6 L 110.0,348.4 L 112.0,348.2 L 114.0,348.0 L 116.0,347.8 L 118.0,347.5 L 120.0,347.3 L 122.0,347.0 L 124.0,346.7 L 126.0,346.4 L 128.0,346.1 L 130.0,345.8 L 132.0,345.4 L 134.0,345.1 L 136.0,344.7 L 138.0,344.3 L 140.0,343.9 L 142.0,343.5 L 144.0,343.1 L 146.0,342.6 L 148.0,342.2 L 150.0,341.7 L 152.0,341.2 L 154.0,340.7 L 156.0,340.2 L 158.0,339.7 L 160.0,339.1 L 162.0,338.6 L 164.0,338.0 L 166.0,337.4 L 168.0,336.8 L 170.0,336.1 L 172.0,335.5 L 174.0,334.8 L 176.0,334.2 L 178.0,333.5 L 180.0,332.8 L 182.0,332.0 L 184.0,331.3 L 186.0,330.6 L 188.0,329.8 L 190.0,329.0 L 192.0,328.2 L 194.0,327.4 L 196.0,326.5 L 198.0,325.7 L 200.0,324.8 L 202.0,323.9 L 204.0,323.0 L 206.0,322.1 L 208.0,321.1 L 210.0,320.2 L 212.0,319.2 L 214.0,318.2 L 216.0,317.2 L 218.0,316.2 L 220.0,315.2 L 222.0,314.1 L 224.0,313.0 L 226.0,311.9 L 228.0,310.8 L 230.0,309.7 L 232.0,308.5 L 234.0,307.4 L 236.0,306.2 L 238.0,305.0 L 240.0,303.8 L 242.0,302.5 L 244.0,301.3 L 246.0,300.0 L 248.0,298.7 L 250.0,297.4 L 252.0,296.1 L 254.0,294.8 L 256.0,293.4 L 258.0,292.0 L 260.0,290.6 L 262.0,289.2 L 264.0,287.8 L 266.0,286.3 L 268.0,284.9 L 270.0,283.4 L 272.0,281.9 L 274.0,280.4 L 276.0,278.8 L 278.0,277.3 L 280.0,275.7 L 282.0,274.1 L 284.0,272.5 L 286.0,270.8 L 288.0,269.2 L 290.0,267.5 L 292.0,265.8 L 294.0,264.1 L 296.0,262.4 L 298.0,260.6 L 300.0,258.9 L 302.0,257.1 L 304.0,255.3 L 306.0,253.5 L 308.0,251.6 L 310.0,249.8 L 312.0,247.9 L 314.0,246.0 L 316.0,244.1 L 318.0,242.1 L 320.0,240.2 L 322.0,238.2 L 324.0,236.2 L 326.0,234.2 L 328.0,232.2 L 330.0,230.1 L 332.0,228.1 L 334.0,226.0 L 336.0,223.9 L 338.0,221.7 L 340.0,219.6 L 342.0,217.4 L 344.0,215.2 L 346.0,213.0 L 348.0,210.8 L 350.0,208.5 L 352.0,206.3 L 354.0,204.0 L 356.0,201.7 L 358.0,199.4 L 360.0,197.0 L 362.0,194.7 L 364.0,192.3 L 366.0,189.9 L 368.0,187.5 L 370.0,185.0 L 372.0,182.5 L 374.0,180.1 L 376.0,177.6 L 378.0,175.0 L 380.0,172.5 L 382.0,169.9 L 384.0,167.4 L 386.0,164.8 L 388.0,162.1 L 390.0,159.5 L 392.0,156.8 L 394.0,154.1 L 396.0,151.4 L 398.0,148.7 L 400.0,146.0 L 402.0,143.2 L 404.0,140.4 L 406.0,137.6 L 408.0,134.8 L 410.0,131.9 L 412.0,129.1 L 414.0,126.2 L 416.0,123.3 L 418.0,120.4 L 420.0,117.4 L 422.0,114.4 L 424.0,111.5 L 426.0,108.4 L 428.0,105.4 L 430.0,102.4 L 432.0,99.3 L 434.0,96.2 L 436.0,93.1 L 438.0,90.0 L 440.0,86.8 L 442.0,83.6 L 444.0,80.4 L 446.0,77.2 L 448.0,74.0 L 450.0,70.7 L 452.0,67.4 L 454.0,64.1 L 456.0,60.8 L 458.0,57.5 L 460.0,54.1 L 462.0,50.7 L 464.0,47.3 L 466.0,43.9 L 468.0,40.5 L 470.0,37.0 L 472.0,33.5 L 474.0,30.0\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.2\"/><path d=\"M 74.0,350.0 L 76.0,350.0 L 78.0,350.0 L 80.0,350.0 L 82.0,350.0 L 84.0,350.0 L 86.0,350.0 L 88.0,349.9 L 90.0,349.9 L 92.0,349.9 L 94.0,349.9 L 96.0,349.8 L 98.0,349.8 L 100.0,349.7 L 102.0,349.7 L 104.0,349.6 L 106.0,349.6 L 108.0,349.5 L 110.0,349.4 L 112.0,349.3 L 114.0,349.2 L 116.0,349.1 L 118.0,349.0 L 120.0,348.8 L 122.0,348.7 L 124.0,348.6 L 126.0,348.4 L 128.0,348.2 L 130.0,348.1 L 132.0,347.9 L 134.0,347.7 L 136.0,347.5 L 138.0,347.3 L 140.0,347.0 L 142.0,346.8 L 144.0,346.6 L 146.0,346.3 L 148.0,346.0 L 150.0,345.7 L 152.0,345.4 L 154.0,345.1 L 156.0,344.8 L 158.0,344.5 L 160.0,344.1 L 162.0,343.8 L 164.0,343.4 L 166.0,343.0 L 168.0,342.6 L 170.0,342.2 L 172.0,341.7 L 174.0,341.3 L 176.0,340.8 L 178.0,340.4 L 180.0,339.9 L 182.0,339.4 L 184.0,338.8 L 186.0,338.3 L 188.0,337.8 L 190.0,337.2 L 192.0,336.6 L 194.0,336.0 L 196.0,335.4 L 198.0,334.8 L 200.0,334.1 L 202.0,333.5 L 204.0,332.8 L 206.0,332.1 L 208.0,331.4 L 210.0,330.6 L 212.0,329.9 L 214.0,329.1 L 216.0,328.3 L 218.0,327.5 L 220.0,326.7 L 222.0,325.9 L 224.0,325.0 L 226.0,324.1 L 228.0,323.2 L 230.0,322.3 L 232.0,321.4 L 234.0,320.5 L 236.0,319.5 L 238.0,318.5 L 240.0,317.5 L 242.0,316.5 L 244.0,315.4 L 246.0,314.3 L 248.0,313.3 L 250.0,312.1 L 252.0,311.0 L 254.0,309.9 L 256.0,308.7 L 258.0,307.5 L 260.0,306.3 L 262.0,305.1 L 264.0,303.8 L 266.0,302.5 L 268.0,301.2 L 270.0,299.9 L 272.0,298.6 L 274.0,297.2 L 276.0,295.8 L 278.0,294.4 L 280.0,293.0 L 282.0,291.6 L 284.0,290.1 L 286.0,288.6 L 288.0,287.1 L 290.0,285.5 L 292.0,284.0 L 294.0,282.4 L 296.0,280.8 L 298.0,279.1 L 300.0,277.5 L 302.0,275.8 L 304.0,274.1 L 306.0,272.4 L 308.0,270.6 L 310.0,268.8 L 312.0,267.0 L 314.0,265.2 L 316.0,263.4 L 318.0,261.5 L 320.0,259.6 L 322.0,257.7 L 324.0,255.7 L 326.0,253.7 L 328.0,251.7 L 330.0,249.7 L 332.0,247.7 L 334.0,245.6 L 336.0,243.5 L 338.0,241.4 L 340.0,239.2 L 342.0,237.0 L 344.0,234.8 L 346.0,232.6 L 348.0,230.3 L 350.0,228.1 L 352.0,225.7 L 354.0,223.4 L 356.0,221.0 L 358.0,218.7 L 360.0,216.2 L 362.0,213.8 L 364.0,211.3 L 366.0,208.8 L 368.0,206.3 L 370.0,203.7 L 372.0,201.1 L 374.0,198.5 L 376.0,195.9 L 378.0,193.2 L 380.0,190.5 L 382.0,187.8 L 384.0,185.1 L 386.0,182.3 L 388.0,179.5 L 390.0,176.6 L 392.0,173.8 L 394.0,170.9 L 396.0,167.9 L 398.0,165.0 L 400.0,162.0 L 402.0,159.0 L 404.0,155.9 L 406.0,152.9 L 408.0,149.8 L 410.0,146.6 L 412.0,143.5 L 414.0,140.3 L 416.0,137.1 L 418.0,133.8 L 420.0,130.5 L 422.0,127.2 L 424.0,123.9 L 426.0,120.5 L 428.0,117.1 L 430.0,113.6 L 432.0,110.2 L 434.0,106.7 L 436.0,103.1 L 438.0,99.6 L 440.0,96.0 L 442.0,92.4 L 444.0,88.7 L 446.0,85.0 L 448.0,81.3 L 450.0,77.6 L 452.0,73.8 L 454.0,70.0 L 456.0,66.1 L 458.0,62.2 L 460.0,58.3 L 462.0,54.4 L 464.0,50.4 L 466.0,46.4 L 468.0,42.3 L 470.0,38.3 L 472.0,34.1 L 474.0,30.0\" fill=\"none\" stroke=\"var(--prac)\" stroke-width=\"2.2\"/><path d=\"M 74.0,350.0 L 76.0,349.9 L 78.0,349.8 L 80.0,349.6 L 82.0,349.5 L 84.0,349.4 L 86.0,349.3 L 88.0,349.1 L 90.0,349.0 L 92.0,348.9 L 94.0,348.7 L 96.0,348.6 L 98.0,348.4 L 100.0,348.3 L 102.0,348.1 L 104.0,347.9 L 106.0,347.7 L 108.0,347.5 L 110.0,347.3 L 112.0,347.0 L 114.0,346.8 L 116.0,346.5 L 118.0,346.3 L 120.0,346.0 L 122.0,345.7 L 124.0,345.4 L 126.0,345.1 L 128.0,344.8 L 130.0,344.4 L 132.0,344.1 L 134.0,343.7 L 136.0,343.4 L 138.0,343.0 L 140.0,342.6 L 142.0,342.2 L 144.0,341.7 L 146.0,341.3 L 148.0,340.8 L 150.0,340.4 L 152.0,339.9 L 154.0,339.4 L 156.0,338.9 L 158.0,338.4 L 160.0,337.8 L 162.0,337.3 L 164.0,336.7 L 166.0,336.2 L 168.0,335.6 L 170.0,335.0 L 172.0,334.4 L 174.0,333.7 L 176.0,333.1 L 178.0,332.4 L 180.0,331.7 L 182.0,331.0 L 184.0,330.3 L 186.0,329.6 L 188.0,328.9 L 190.0,328.1 L 192.0,327.3 L 194.0,326.6 L 196.0,325.8 L 198.0,324.9 L 200.0,324.1 L 202.0,323.3 L 204.0,322.4 L 206.0,321.5 L 208.0,320.6 L 210.0,319.7 L 212.0,318.8 L 214.0,317.8 L 216.0,316.9 L 218.0,315.9 L 220.0,314.9 L 222.0,313.9 L 224.0,312.9 L 226.0,311.8 L 228.0,310.8 L 230.0,309.7 L 232.0,308.6 L 234.0,307.5 L 236.0,306.4 L 238.0,305.2 L 240.0,304.0 L 242.0,302.9 L 244.0,301.7 L 246.0,300.4 L 248.0,299.2 L 250.0,298.0 L 252.0,296.7 L 254.0,295.4 L 256.0,294.1 L 258.0,292.8 L 260.0,291.4 L 262.0,290.1 L 264.0,288.7 L 266.0,287.3 L 268.0,285.9 L 270.0,284.4 L 272.0,283.0 L 274.0,281.5 L 276.0,280.0 L 278.0,278.5 L 280.0,277.0 L 282.0,275.4 L 284.0,273.9 L 286.0,272.3 L 288.0,270.7 L 290.0,269.1 L 292.0,267.4 L 294.0,265.8 L 296.0,264.1 L 298.0,262.4 L 300.0,260.7 L 302.0,258.9 L 304.0,257.2 L 306.0,255.4 L 308.0,253.6 L 310.0,251.8 L 312.0,249.9 L 314.0,248.1 L 316.0,246.2 L 318.0,244.3 L 320.0,242.4 L 322.0,240.4 L 324.0,238.5 L 326.0,236.5 L 328.0,234.5 L 330.0,232.5 L 332.0,230.4 L 334.0,228.4 L 336.0,226.3 L 338.0,224.2 L 340.0,222.1 L 342.0,219.9 L 344.0,217.8 L 346.0,215.6 L 348.0,213.4 L 350.0,211.2 L 352.0,208.9 L 354.0,206.6 L 356.0,204.4 L 358.0,202.0 L 360.0,199.7 L 362.0,197.4 L 364.0,195.0 L 366.0,192.6 L 368.0,190.2 L 370.0,187.7 L 372.0,185.3 L 374.0,182.8 L 376.0,180.3 L 378.0,177.8 L 380.0,175.2 L 382.0,172.6 L 384.0,170.1 L 386.0,167.4 L 388.0,164.8 L 390.0,162.2 L 392.0,159.5 L 394.0,156.8 L 396.0,154.1 L 398.0,151.3 L 400.0,148.5 L 402.0,145.7 L 404.0,142.9 L 406.0,140.1 L 408.0,137.2 L 410.0,134.4 L 412.0,131.5 L 414.0,128.5 L 416.0,125.6 L 418.0,122.6 L 420.0,119.6 L 422.0,116.6 L 424.0,113.6 L 426.0,110.5 L 428.0,107.4 L 430.0,104.3 L 432.0,101.2 L 434.0,98.0 L 436.0,94.9 L 438.0,91.6 L 440.0,88.4 L 442.0,85.2 L 444.0,81.9 L 446.0,78.6 L 448.0,75.3 L 450.0,72.0 L 452.0,68.6 L 454.0,65.2 L 456.0,61.8 L 458.0,58.3 L 460.0,54.9 L 462.0,51.4 L 464.0,47.9 L 466.0,44.4 L 468.0,40.8 L 470.0,37.2 L 472.0,33.6 L 474.0,30.0\" fill=\"none\" stroke=\"var(--warn)\" stroke-width=\"2.6\" stroke-dasharray=\"7 3\"/><text x=\"530\" y=\"64\" fill=\"var(--fg-soft)\" font-weight=\"700\">曲線越彎，中間調越暗</text><line x1=\"530\" y1=\"88\" x2=\"562\" y2=\"88\" stroke=\"var(--muted)\" stroke-width=\"3\"/><text x=\"570\" y=\"92\" fill=\"var(--fg-soft)\">γ = 1.0（線性）</text><line x1=\"530\" y1=\"114\" x2=\"562\" y2=\"114\" stroke=\"var(--ex)\" stroke-width=\"3\"/><text x=\"570\" y=\"118\" fill=\"var(--fg-soft)\">γ = 1.8</text><line x1=\"530\" y1=\"140\" x2=\"562\" y2=\"140\" stroke=\"var(--brand)\" stroke-width=\"3\"/><text x=\"570\" y=\"144\" fill=\"var(--fg-soft)\">γ = 2.2</text><line x1=\"530\" y1=\"166\" x2=\"562\" y2=\"166\" stroke=\"var(--prac)\" stroke-width=\"3\"/><text x=\"570\" y=\"170\" fill=\"var(--fg-soft)\">γ = 2.6</text><line x1=\"530\" y1=\"192\" x2=\"562\" y2=\"192\" stroke=\"var(--warn)\" stroke-width=\"3\"/><text x=\"570\" y=\"196\" fill=\"var(--fg-soft)\">sRGB 分段</text><text x=\"530\" y=\"240\" fill=\"var(--muted)\">訊號 0.5 時：</text><text x=\"530\" y=\"262\" fill=\"var(--fg-soft)\">γ=2.2 → 0.218</text><text x=\"530\" y=\"282\" fill=\"var(--fg-soft)\">sRGB → 0.214</text><text x=\"530\" y=\"312\" fill=\"var(--muted)\">曲線都在「對角線下方」→ 螢幕</text><text x=\"530\" y=\"332\" fill=\"var(--muted)\">收到的訊號比以為的暗</text></g></svg>",
     "cap": "圖 7-1　不同 γ 的階調反應曲線。對角線是 γ=1（線性），螢幕的 γ=2.2 落在對角線下方 → 送進去的訊號越高，亮度爬得越慢。"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 452\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>色域三角形比較</title><g font-size=\"12\" fill=\"var(--fg-soft)\"><path d=\"M 128.7,401.9 L 120.4,396.5 L 104.9,379.6 L 89.4,348.0 L 67.6,279.4 L 49.9,176.7 L 52.6,87.2 L 81.3,52.0 L 119.5,63.7 L 155.1,85.5 L 189.3,111.7 L 223.2,140.3 L 256.9,169.8 L 289.4,198.5 L 319.2,224.9 L 343.8,246.7 L 362.3,263.0 L 374.5,273.8 L 382.3,280.7 L 387.5,285.4 L 390.7,288.1 L 395.0,292.0 Z\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"1.3\"/><polygon points=\"350.0,264.7 188.5,150.7 117.2,378.7\" fill=\"none\" stroke=\"var(--def)\" stroke-width=\"1.8\"/><polygon points=\"350.0,264.7 145.8,104.2 117.2,378.7\" fill=\"none\" stroke=\"var(--ex)\" stroke-width=\"1.8\" stroke-dasharray=\"6 3\"/><polygon points=\"369.0,268.9 171.9,112.7 117.2,378.7\" fill=\"none\" stroke=\"var(--prac)\" stroke-width=\"1.8\" stroke-dasharray=\"3 3\"/><polygon points=\"382.3,280.7 126.8,67.5 108.2,384.6\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"1.8\" stroke-dasharray=\"1.5 2.5\"/><line x1=\"500\" y1=\"70\" x2=\"546\" y2=\"70\" stroke=\"var(--def)\" stroke-width=\"2.6\"/><text x=\"556\" y=\"74\" fill=\"var(--fg-soft)\" font-weight=\"700\">sRGB</text><line x1=\"500\" y1=\"104\" x2=\"546\" y2=\"104\" stroke=\"var(--ex)\" stroke-width=\"2.6\" stroke-dasharray=\"6 3\"/><text x=\"556\" y=\"108\" fill=\"var(--fg-soft)\" font-weight=\"700\">Adobe RGB</text><line x1=\"500\" y1=\"138\" x2=\"546\" y2=\"138\" stroke=\"var(--prac)\" stroke-width=\"2.6\" stroke-dasharray=\"3 3\"/><text x=\"556\" y=\"142\" fill=\"var(--fg-soft)\" font-weight=\"700\">DCI-P3</text><line x1=\"500\" y1=\"172\" x2=\"546\" y2=\"172\" stroke=\"var(--brand)\" stroke-width=\"2.6\" stroke-dasharray=\"1.5 2.5\"/><text x=\"556\" y=\"176\" fill=\"var(--fg-soft)\" font-weight=\"700\">BT.2020</text><text x=\"500\" y=\"220\" fill=\"var(--muted)\">三角形頂點就是三原色</text><text x=\"500\" y=\"240\" fill=\"var(--muted)\">（R 0.64,0.33／G 0.30,0.60</text><text x=\"500\" y=\"260\" fill=\"var(--muted)\">／B 0.15,0.06，sRGB）</text><text x=\"500\" y=\"292\" fill=\"var(--muted)\">面積比 ≈ NTSC 比例</text><text x=\"500\" y=\"312\" fill=\"var(--muted)\">sRGB 0.112 → 約 71%</text><text x=\"20\" y=\"438\" fill=\"var(--muted)\" font-size=\"11\">示意圖：只用標準三原色座標畫三角形，沒有畫整個色度圖的刻度</text></g></svg>",
     "cap": "圖 7-2　四種色域。sRGB 最小、BT.2020 最大；印表機的色域又比 sRGB 小，所以螢幕上看得到的鮮綠印不出來。"
    }
   ]
  },
  {
   "id": "s8",
   "label": "§8",
   "title_zh": "色彩再現的目標、色彩修正與色覺障礙",
   "title_en": "Color Reproduction · Color Correction · CVD（CH3-5）",
   "blocks": [
    {
     "type": "p",
     "html": "色彩再現不是只有「像不像」一種標準。Hunt（R.W.G. Hunt, 1970）把目標分成幾層，越往下越寬鬆、也越符合實務。"
    },
    {
     "type": "table",
     "html": "<table><thead><tr><th>種類</th><th>要求</th><th>白點</th><th>備註</th></tr></thead><tbody><tr><td><b>光譜再現</b> Spectral</td><td>再現的<b>光譜分佈完全相同</b></td><td>相同</td><td>最嚴格，幾乎不可能（需要同材質、同光源）</td></tr><tr><td><b>色度學再現</b> Colorimetric</td><td>同一觀測條件下<b>三刺激值 XYZ 相同</b></td><td>相同</td><td>允許同色異譜；<b>考題最愛這個</b></td></tr><tr><td><b>精確再現</b> Exact</td><td>所有條件下看起來都一樣</td><td>相同</td><td>實務上要靠光譜相同才做到</td></tr><tr><td><b>等效再現</b> Equivalent</td><td>不同光譜、但在<b>各自的觀測條件</b>下看起來一樣</td><td>可以不同</td><td>跨媒體（螢幕 vs 印刷）常用</td></tr><tr><td><b>對應再現</b> Corresponding</td><td>觀看條件不同（亮度、環境、尺寸）仍感覺一致</td><td>依條件</td><td>電影院 vs 家裡電視</td></tr><tr><td><b>偏好再現</b> Preferred</td><td>不求相等，求<b>看起來更討喜</b></td><td>—</td><td>記憶色：皮膚、天空、草綠都會被「加强」</td></tr></tbody></table><p style=\"margin:8px 0 0\">講義的圖都是用「光譜曲線」對照說明：白點相同與否、光譜是否重疊，就是這幾種再現的差別。</p>"
    },
    {
     "type": "ex",
     "title": "辨認題的判準",
     "html": "<p>題目若說「<b>不同光譜、相同觀測條件下 XYZ 相同</b>」→ <b>色度學再現 Colorimetric</b>。</p><p>若說「<b>光譜完全相同</b>」→ 光譜再現。若說「為了皮膚更好看而刻意偏紅」→ 偏好再現。</p>"
    },
    {
     "type": "h3",
     "text": "色彩修正（Color correction）"
    },
    {
     "type": "list",
     "html": "<li><b>正向轉換 Forward</b>：裝置訊號（RGB）→ XYZ／Lab（描述這個裝置的色彩特性）。</li><li><b>反向轉換 Inverse</b>：想要的 XYZ／Lab → 裝置訊號（求出該送什麼值）。</li><li>正向可以做表／模型，<b>反向沒有解析解</b>，通常用查表 + 內插（3D LUT）或反覆逼近。</li><li>關係非線性（階調、通道串擾）時，<b>多項式回歸 polynomial regression</b> 比線性縮放有效；這也是講義原題的答案。</li></ul>"
    },
    {
     "type": "h3",
     "text": "色覺障礙（CVD）"
    },
    {
     "type": "list",
     "html": "<ul><li>起點：<b>John Dalton（1766–1844）</b>自己就是紅綠色盲，最早描述此現象。</li><li><b>混淆色線 confusion line</b>：色度圖上，CVD 患者分不出來的顏色連成的線；線的方向對應哪一型缺損。</li><li>分型（依 LMS 哪一組出問題）：<b>第 1 型 protan（L 錐）</b>、<b>第 2 型 deutan（M 錐）</b>、<b>第 3 型 tritan（S 錐）</b>。紅綠色盲（protan/deutan）最常見，藍黃色盲（tritan）罕見。</li></ul>"
    },
    {
     "type": "table",
     "title": "四種檢測法（配對題）",
     "html": "<table><thead><tr><th>方法</th><th>做法</th><th>關鍵字</th></tr></thead><tbody><tr><td><b>假性同色檢測</b> Pseudoisochromatic</td><td>看色點圖卡念數字（石原氏 Ishihara）</td><td>最普及、只能篩檢紅綠</td></tr><tr><td><b>數位式</b> Digital</td><td>螢幕版的色點／圖形測驗</td><td>需要校準過的螢幕</td></tr><tr><td><b>色彩排列</b> Color arrangement（Farnsworth D-15 / Munsell 100 hue）</td><td>把色票<b>依色相順序排</b>，看哪裡排錯</td><td>評估<b>辨色能力</b>、可定量錯誤分數</td></tr><tr><td><b>色覺鏡</b> Anomaloscope</td><td>調整紅綠比例讓兩半同色</td><td>最精確、可判嚴重度</td></tr></tbody></table><p style=\"margin:8px 0 0\">原題：「請人把色蓋依色相排列、評估辨色能力」→ <b>Farnsworth D-15 色彩排列檢測</b>。</p>"
    },
    {
     "type": "p",
     "html": "延伸：<b>色覺障礙模擬</b>（把影像轉成 protan/deutan 看到的樣子）是 UI／地圖設計的標準流程；講義也提到這對「用顏色當唯一編碼」的圖表是警訊。"
    },
    {
     "type": "h3",
     "text": "深入：六種再現的判準樹"
    },
    {
     "type": "list",
     "html": "<ol><li>光譜一模一樣嗎？→ 是：<b>光譜再現</b>（實務上幾乎不可能，要同材質同光源）。</li><li>不是。那「同一個觀測條件」下 XYZ 一樣嗎？→ 是：<b>色度學再現</b>。</li><li>觀測條件不同（亮度、環境、尺寸都換了），但感覺一樣嗎？→ <b>等效再現</b>（跨媒體最常用）。</li><li>觀測條件、光譜都不同，但大腦會補償成一致？→ <b>對應再現</b>（電影院 vs 客廳電視）。</li><li>不求相等，只求更好看？→ <b>偏好再現</b>（皮膚、天空、草綠會刻意加色）。</li></ol>"
    },
    {
     "type": "p",
     "html": "「精確再現 Exact」比較特殊：要求所有條件下看起來都一樣，實務上要靠近光譜相同才做得到，所以它是理論上的最嚴格標準，不是實務常用的分類。"
    },
    {
     "type": "h3",
     "text": "深入：為什麼逆向轉換沒有公式"
    },
    {
     "type": "p",
     "html": "正向（RGB → XYZ）是明確的公式：gamma decode + 矩陣，可微、可寫。逆向要解「哪一組 RGB 會得到這個 XYZ」——矩陣可以反轉，但前面還有一層非線性（gamma），而且超出色域的 XYZ 根本沒有解。所以實務上做成 <b>3D LUT + 內插</b>，色域外的顏色先做 gamut mapping 再查表。"
    },
    {
     "type": "note",
     "html": "題目問「關係非線性時用什麼方法做色彩修正」→ 多項式回歸（polynomial regression）或查表內插，不是線性縮放。這是講義原題的答案。"
    },
    {
     "type": "h3",
     "text": "圖解：正向／反向轉換"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 268\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>正向與反向的色彩轉換</title><defs><marker id=\"a82\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"var(--line-2)\"/></marker></defs><g font-size=\"12.5\" fill=\"var(--fg-soft)\"><rect x=\"40\" y=\"60\" width=\"190\" height=\"64\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"1.5\"/><text x=\"135\" y=\"88\" text-anchor=\"middle\" font-weight=\"700\">裝置訊號 RGB</text><text x=\"135\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\">0–255（非線性）</text><rect x=\"490\" y=\"60\" width=\"190\" height=\"64\" rx=\"10\" fill=\"var(--panel)\" stroke=\"var(--line-2)\" stroke-width=\"1.5\"/><text x=\"585\" y=\"88\" text-anchor=\"middle\" font-weight=\"700\">XYZ / Lab</text><text x=\"585\" y=\"108\" text-anchor=\"middle\" fill=\"var(--muted)\">色彩描述</text><defs><marker id=\"a83\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"var(--line-2)\"/></marker></defs><line x1=\"234\" y1=\"82\" x2=\"482\" y2=\"82\" stroke=\"var(--brand)\" stroke-width=\"2\" marker-end=\"url(#a82)\"/><text x=\"358\" y=\"70\" text-anchor=\"middle\" fill=\"var(--brand)\" font-weight=\"700\">正向 Forward</text><text x=\"358\" y=\"58\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">gamma decode + 矩陣：有公式</text><line x1=\"482\" y1=\"112\" x2=\"234\" y2=\"112\" stroke=\"var(--ex)\" stroke-width=\"2\" marker-end=\"url(#a83)\"/><text x=\"358\" y=\"136\" text-anchor=\"middle\" fill=\"var(--ex)\" font-weight=\"700\">反向 Inverse</text><text x=\"358\" y=\"154\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">非線性方程 → 3D LUT + 內插</text><rect x=\"180\" y=\"196\" width=\"380\" height=\"52\" rx=\"10\" fill=\"none\" stroke=\"var(--warn)\" stroke-dasharray=\"6 4\"/><text x=\"370\" y=\"218\" text-anchor=\"middle\" fill=\"var(--warn)\" font-weight=\"700\">色域外：沒有解</text><text x=\"370\" y=\"238\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">先做 gamut mapping 壓進色域，再查表</text></g></svg>",
     "cap": "圖 8-1　色彩修正的兩個方向。正向有公式可以寫，反向要被查表（3D LUT）；資訊在轉換途中會丟失，因為裝置色域有限。"
    }
   ]
  },
  {
   "id": "s9",
   "label": "§9",
   "title_zh": "智慧健康照明（選讀，可能 1–2 題）",
   "title_en": "Healthy Lighting（智慧健康照明.pdf）",
   "blocks": [
    {
     "type": "p",
     "html": "這是老師的延伸／專題講義，跟 CH3 的色溫、光譜直接相關，考 1～2 題名詞題的機率不低。優先記<b>三層次、動態照明時程、CIE-277 的倍數</b>三件事。"
    },
    {
     "type": "def",
     "title": "健康照明三層次",
     "html": "<ol><li><b>安全的光</b>：避免藍紫光傷害。</li><li><b>健康的光</b>：睡得好、工作效率高。</li><li><b>醫療的光</b>：失眠、憂鬱症、失智、阿茲海默的輔助治療。</li></ol>"
    },
    {
     "type": "table",
     "title": "一天的動態照明配方（胡能忠教授團隊）",
     "html": "<table><thead><tr><th>時段</th><th>色溫變化</th><th>目的</th></tr></thead><tbody><tr><td>06:00–10:00</td><td>2600 K → 6500 K</td><td>朝陽，調節醒睡節律</td></tr><tr><td>10:00–15:00</td><td>6500 K → 12000 K</td><td>誘發警覺度</td></tr><tr><td>15:00–18:00</td><td>6500 K → 2600 K</td><td>夕陽</td></tr><tr><td>18:00–24:00</td><td>1600 K → 3600 K</td><td>放鬆與助眠</td></tr></tbody></table><p style=\"margin:8px 0 0\">記憶邏輯：<b>早上偏藍（喚醒）、中午最藍、傍晚轉黃、晚上最紅（助眠）</b>。</p>"
    },
    {
     "type": "list",
     "html": "<ul><li><b>晝夜節律</b>由大腦<b>視交叉上核 SCN</b>控制，靠光線校正生理時鐘。</li><li>晨光 → <b>皮質醇 cortisol</b>、<b>血清素 serotonin</b>↑、體溫與血壓↑ → 清醒。</li><li>日落 → <b>褪黑激素 melatonin</b>↑ → 想睡；<b>白天分泌過多褪黑激素與憂鬱、失眠有關</b>。</li><li>光線治療（light therapy）＝用特定強度／波長／光譜重新設定節律；光會抑制血清素轉成褪黑激素。</li></ul>"
    },
    {
     "type": "def",
     "title": "CIE-277（老人照明）的數字",
     "html": "<ul><li>老人要在視網膜清晰成像，需要比年輕人多 <b>1.3 倍</b>照度。</li><li>照度 10 lx → 需 <b>2.9 倍</b>；100 lx → <b>2.6 倍</b>；400 lx → <b>2.4 倍</b>（越暗的環境，差距越大）。</li><li>3000 K 燈具下需 <b>1.5 倍</b>；5000 K 燈具下需 <b>2 倍</b>。</li><li>藍光 <b>400–440 nm</b> 是黃斑病變風險因子，應被濾除；<b>450–550 nm</b> 對老人易造成強烈生理刺激。</li><li>高亮度眩光讓老人不適 → 需防眩。</li></ul>"
    },
    {
     "type": "p",
     "html": "專有名詞（可能出選擇題的感覺）：<b>CS 值（circadian stimulus）</b>用於「光環境」層級；<b>CAF（circadian action factor）</b>、<b>melanopic effect factor</b> 用於「燈具」層級。研究結論：<b>動態色溫光源</b>比固定色溫更能增加 δ 波（深睡）與副交感活性（HRV 的 nHFP），長照場域 <b>6000 lx / 5000 K</b> 的睡眠效率最好。"
    },
    {
     "type": "h3",
     "text": "深入：光 → 視覺 → 生理時鐘的路徑"
    },
    {
     "type": "list",
     "html": "<ol><li>光進入眼睛，除了錐狀／桿狀，還打到視網膜裡的一層 <b>ipRGC（含黑色素蛋白 melanopsin）</b>，對藍光（約 480 nm）最敏感。</li><li>訊號走視網膜下視丘路徑到<b>視交叉上核 SCN</b>——身體的主時鐘。</li><li>SCN 再透過交感神經控制松果體分泌<b>褪黑激素</b>：有光（尤其藍光）→ 抑制分泌 → 清醒；暗 → 分泌增加 → 想睡。</li><li>早上皮質醇（cortisol）與血清素（serotonin）上升、體溫血壓上升 → 清醒；晚上褪黑激素上升 → 入睡。</li></ol>"
    },
    {
     "type": "p",
     "html": "所以「健康照明」的核心不是把燈調亮，而是<b>照著生理時鐘的時程改色溫與光譜</b>：早上偏藍讓 SCN 知道「天亮了」，晚上轉黃紅減少對褪黑激素的抑制。"
    },
    {
     "type": "table",
     "title": "CIE-277 的數字整理（背倍數就夠）",
     "html": "<table><thead><tr><th>條件</th><th>老人相對年輕人的需求</th></tr></thead><tbody><tr><td>看清視網膜影像（基本）</td><td>1.3 倍照度</td></tr><tr><td>10 lx 的暗環境</td><td>2.9 倍</td></tr><tr><td>100 lx</td><td>2.6 倍</td></tr><tr><td>400 lx</td><td>2.4 倍</td></tr><tr><td>3000 K 燈具</td><td>1.5 倍</td></tr><tr><td>5000 K 燈具</td><td>2.0 倍</td></tr></tbody></table>"
    },
    {
     "type": "warn",
     "html": "<p>趨勢題：<b>環境越暗、燈色溫越高，老人需要的倍數越大</b>。藍光 400–440 nm 是黃斑病變風險因子（要濾掉）；450–550 nm 對老人易造成強烈生理刺激。</p>"
    },
    {
     "type": "h3",
     "text": "圖解：一天的照明時程"
    },
    {
     "type": "fig",
     "html": "<svg viewBox=\"0 0 720 340\" role=\"img\" aria-label=\"圖解\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;display:block;max-width:100%\"><title>動態照明時程與褪黑激素</title><g font-size=\"12\" fill=\"var(--fg-soft)\"><rect x=\"70.0\" y=\"50\" width=\"124.4\" height=\"90\" fill=\"#fff4e0\" stroke=\"var(--line-2)\"/><text x=\"132.2\" y=\"80\" text-anchor=\"middle\" fill=\"#333\" font-weight=\"700\">2600 K → 6500 K</text><text x=\"132.2\" y=\"100\" text-anchor=\"middle\" fill=\"#555\" font-size=\"11\">朝陽：喚醒、調節節律</text><text x=\"132.2\" y=\"158\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">06:00–10:00</text><rect x=\"194.4\" y=\"50\" width=\"155.6\" height=\"90\" fill=\"#f2f7ff\" stroke=\"var(--line-2)\"/><text x=\"272.2\" y=\"80\" text-anchor=\"middle\" fill=\"#333\" font-weight=\"700\">6500 K → 12000 K</text><text x=\"272.2\" y=\"100\" text-anchor=\"middle\" fill=\"#555\" font-size=\"11\">最藍：拉高警覺</text><text x=\"272.2\" y=\"158\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">10:00–15:00</text><rect x=\"350.0\" y=\"50\" width=\"93.3\" height=\"90\" fill=\"#fff1e0\" stroke=\"var(--line-2)\"/><text x=\"396.7\" y=\"80\" text-anchor=\"middle\" fill=\"#333\" font-weight=\"700\">6500 K → 2600 K</text><text x=\"396.7\" y=\"100\" text-anchor=\"middle\" fill=\"#555\" font-size=\"11\">夕陽：慢慢轉黃</text><text x=\"396.7\" y=\"158\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">15:00–18:00</text><rect x=\"443.3\" y=\"50\" width=\"186.7\" height=\"90\" fill=\"#ffe8e0\" stroke=\"var(--line-2)\"/><text x=\"536.7\" y=\"80\" text-anchor=\"middle\" fill=\"#333\" font-weight=\"700\">1600 K → 3600 K</text><text x=\"536.7\" y=\"100\" text-anchor=\"middle\" fill=\"#555\" font-size=\"11\">低色溫：助眠</text><text x=\"536.7\" y=\"158\" text-anchor=\"middle\" fill=\"var(--muted)\" font-size=\"11\">18:00–24:00</text><text x=\"70\" y=\"34\" fill=\"var(--muted)\" font-size=\"11\">早上偏藍（喚醒）</text><text x=\"630\" y=\"34\" fill=\"var(--muted)\" font-size=\"11\" text-anchor=\"end\">晚上偏紅（助眠）</text><line x1=\"70\" y1=\"300\" x2=\"630\" y2=\"300\" stroke=\"var(--line-2)\"/><path d=\"M 70.0,295.0 L 77.8,295.0 L 85.6,295.0 L 93.3,295.0 L 101.1,295.0 L 108.9,295.0 L 116.7,295.0 L 124.4,295.0 L 132.2,295.0 L 140.0,295.0 L 147.8,295.0 L 155.6,295.0 L 163.3,295.0 L 171.1,295.0 L 178.9,295.0 L 186.7,295.0 L 194.4,295.0 L 202.2,295.0 L 210.0,295.0 L 217.8,295.0 L 225.6,295.0 L 233.3,295.0 L 241.1,295.0 L 248.9,295.0 L 256.7,295.0 L 264.4,295.0 L 272.2,295.0 L 280.0,295.0 L 287.8,295.0 L 295.6,295.0 L 303.3,295.0 L 311.1,295.0 L 318.9,295.0 L 326.7,295.0 L 334.4,295.0 L 342.2,295.0 L 350.0,295.0 L 357.8,291.5 L 365.6,287.9 L 373.3,284.4 L 381.1,280.8 L 388.9,277.3 L 396.7,273.8 L 404.4,270.2 L 412.2,266.7 L 420.0,263.1 L 427.8,259.6 L 435.6,256.0 L 443.3,252.5 L 451.1,249.0 L 458.9,245.4 L 466.7,241.9 L 474.4,238.3 L 482.2,234.8 L 490.0,231.2 L 497.8,227.7 L 505.6,224.2 L 513.3,220.6 L 521.1,217.1 L 528.9,213.5 L 536.7,210.0 L 544.4,210.0 L 552.2,210.0 L 560.0,210.0 L 567.8,210.0 L 575.6,210.0 L 583.3,210.0 L 591.1,210.0 L 598.9,210.0 L 606.7,210.0 L 614.4,210.0 L 622.2,210.0 L 630.0,210.0\" fill=\"none\" stroke=\"var(--prac)\" stroke-width=\"2.4\"/><text x=\"70\" y=\"188\" fill=\"var(--prac)\" font-weight=\"700\">褪黑激素（示意）</text><text x=\"70\" y=\"322\" fill=\"var(--muted)\" font-size=\"11\">白天被光壓住、晚上才升高 → 所以晚上的照明要「少藍光」才不會把它又壓下去</text></g></svg>",
     "cap": "圖 9-1　動態照明時程與褪黑激素。色溫早上轉藍、傍晚轉紅；晚上（18:00 後）低色溫是為了不要抑制褪黑激素。"
    }
   ]
  },
  {
   "id": "apA",
   "label": "A",
   "title_zh": "公式速查表",
   "title_en": "Formula Sheet",
   "blocks": [
    {
     "type": "h3",
     "text": "光度學"
    },
    {
     "type": "table",
     "html": "<table><tbody><tr><td>立體角</td><td>\\(\\Omega=2\\pi(1-\\cos\\alpha)\\)，整球 \\(4\\pi\\ \\mathrm{sr}\\)</td></tr><tr><td>光強度 → 光通量</td><td>\\(\\Phi=I\\cdot2\\pi(1-\\cos\\alpha)\\)；全方向 \\(\\Phi=4\\pi I=12.57I\\)</td></tr><tr><td>照度</td><td>\\(E=\\dfrac{I\\cos\\theta}{d^2}\\)</td></tr><tr><td>光通量（頻譜）</td><td>\\(\\Phi_v=683\\int\\Phi_\\lambda V(\\lambda)\\,d\\lambda\\)</td></tr><tr><td>朗伯光源</td><td>\\(I(\\theta)=I_0\\cos\\theta\\)，\\(\\Phi=\\pi I_0=\\pi LA\\)</td></tr><tr><td>朗伯照度</td><td>\\(E_\\theta=E_0\\cos^4\\theta\\)，\\(E_0=L_0A_1/D^2\\)</td></tr><tr><td>積分球</td><td>\\(dE=\\dfrac{L\\,dA}{4r^2}\\)（與角度無關）</td></tr><tr><td>峰值效率</td><td>555 nm、\\(V=1\\)、\\(683\\ \\mathrm{lm/W}\\)</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "色彩度量"
    },
    {
     "type": "table",
     "html": "<table><tbody><tr><td>物體色三刺激值</td><td>\\(X=k\\sum R(\\lambda)P(\\lambda)\\bar x(\\lambda)\\Delta\\lambda\\)（Y、Z 同）</td></tr><tr><td>正規化</td><td>\\(k=100/\\sum P\\bar y\\Delta\\lambda\\) → 白 \\(Y=100\\)</td></tr><tr><td>色度座標</td><td>\\(x=\\dfrac{X}{X+Y+Z},\\ y=\\dfrac{Y}{X+Y+Z},\\ z=1-x-y\\)</td></tr><tr><td>等能量白</td><td>\\((x,y)=(1/3,1/3)\\)；\\((u',v')=(0.2105,0.4737)\\)</td></tr><tr><td>u′v′</td><td>\\(u'=\\dfrac{4x}{-2x+12y+3}=\\dfrac{4X}{X+15Y+3Z}\\)，\\(v'=\\dfrac{9y}{-2x+12y+3}=\\dfrac{9Y}{X+15Y+3Z}\\)</td></tr><tr><td>L*a*b*</td><td>\\(L^*=116f(Y/Y_n)-16\\)，\\(a^*=500[f(X/X_n)-f(Y/Y_n)]\\)，\\(b^*=200[f(Y/Y_n)-f(Z/Z_n)]\\)</td></tr><tr><td>f(t) 分段</td><td>\\(t^{1/3}\\)（\\(t\\ge0.008856\\)）；\\(7.787t+16/116\\)（\\(t<0.008856\\)）</td></tr><tr><td>LCh</td><td>\\(C^*=\\sqrt{a^{*2}+b^{*2}}\\)，\\(h=\\tan^{-1}(b^*/a^*)\\)</td></tr><tr><td>ΔE*ab</td><td>\\(\\sqrt{(\\Delta L^*)^2+(\\Delta a^*)^2+(\\Delta b^*)^2}\\)</td></tr><tr><td>ΔE*94</td><td>\\(S_L=1,\\ S_C=1+0.045C^*,\\ S_H=1+0.015C^*\\)</td></tr><tr><td>ΔE00 旋轉</td><td>\\(R_T=-2R_C\\sin(2\\Delta\\theta)\\)，\\(\\Delta\\theta=30e^{-((\\bar H'-275)/25)^2}\\)</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "顯示器"
    },
    {
     "type": "table",
     "html": "<table><tbody><tr><td>正規化</td><td>\\(C'=C_{(8)}/255\\)</td></tr><tr><td>線性化</td><td>\\(C'/12.92\\)（\\(C'\\le0.03928\\)）；\\([(C'+0.055)/1.055]^{2.4}\\)（\\(\\ge0.03928\\)）</td></tr><tr><td>矩陣</td><td>\\([0.4124,0.3576,0.1805;\\ 0.2126,0.7152,0.0722;\\ 0.0193,0.1192,0.9505]\\)</td></tr><tr><td>階調</td><td>\\(Y=X^{\\gamma}\\)，\\(\\gamma\\approx2.2\\)</td></tr><tr><td>色溫錨點</td><td>2856 K (0.4475,0.4074)、6500 K (0.3118,0.3224)、10000 K (0.2762,0.2840)</td></tr></tbody></table>"
    },
    {
     "type": "h3",
     "text": "色彩體系標記"
    },
    {
     "type": "table",
     "html": "<table><tbody><tr><td>Munsell</td><td><b>H V/C</b>，例 5R 5/14；無彩 <b>N</b>5.5</td></tr><tr><td>NCS</td><td><b>S sc-Hue</b>，例 S 1050-Y90R：黑 10、彩 50、白 40</td></tr><tr><td>PCCS</td><td><b>[色相]:[明度]-[彩度]s</b>，例 2:R-4.5-9s；無彩 N-4.5</td></tr></tbody></table>"
    }
   ]
  },
  {
   "id": "apB",
   "label": "B",
   "title_zh": "易混淆比較表與陷阱",
   "title_en": "Traps & Comparison Tables",
   "blocks": [
    {
     "type": "table",
     "title": "八組最常被搞混的對子",
     "html": "<table><thead><tr><th>A</th><th>B</th><th>分辨關鍵</th></tr></thead><tbody><tr><td>Illuminance 照度（lx）</td><td>Luminance 輝度（nit）</td><td>「被照亮的面」vs「發光的面」</td></tr><tr><td>Radiometry（W）</td><td>Photometry（lm）</td><td>有沒有乘 \\(V(\\lambda)\\)</td></tr><tr><td>Isotropic</td><td>Lambertian</td><td>I 相同 vs L 相同</td></tr><tr><td>加法混色 RGB</td><td>減法混色 CMY</td><td>越加越亮 vs 越加越暗</td></tr><tr><td>配色函數 \\(\\bar x\\bar y\\bar z\\)</td><td>錐狀感度 l m s</td><td>心理物理實驗 vs 生理感光</td></tr><tr><td>L*a*b*</td><td>L*u*v*</td><td>物體色 vs 光源色</td></tr><tr><td>色度計</td><td>分光光度計</td><td>濾片讀三刺激值 vs 量整條光譜</td></tr><tr><td>色度學再現</td><td>光譜再現</td><td>XYZ 相同 vs 光譜相同</td></tr></tbody></table>"
    },
    {
     "type": "warn",
     "title": "十個一句話陷阱",
     "html": "<ol><li>「瓦數越大越亮」→ 錯，lm 才是亮度。</li><li>「照度與距離成反比」→ 錯，與距離<b>平方</b>成反比。</li><li>「色度圖上距離等於色差」→ 錯，才需要 u′v′。</li><li>「z 座標要另外量」→ 不用，\\(z=1-x-y\\)。</li><li>「物體反射光譜會隨光源改變」→ 錯，變的是光源與三刺激值。</li><li>「8-bit RGB 直接乘矩陣」→ 錯，要先正規化再線性化。</li><li>「Lab 的參考白不影響結果」→ 錯，白點換了 Lab 就變。</li><li>「ΔE 越大越像」→ 相反。</li><li>「色票比色名不利於計算」→ 對，但色票張數有限；色名則是「好懂但無法算」。</li><li>「暗適應只要幾秒」→ 約 30 分鐘、1 小時到極值。</li></ol>"
    },
    {
     "type": "table",
     "title": "四種色覺檢測速記",
     "html": "<table><thead><tr><th>想測什麼</th><th>用哪個</th></tr></thead><tbody><tr><td>快速篩檢紅綠色盲</td><td>假性同色圖卡（石原氏）</td></tr><tr><td>精確判定缺損類型與嚴重度</td><td>色覺鏡 anomaloscope</td></tr><tr><td>評估辨色能力（排序錯誤分數）</td><td>色彩排列 D-15 / 100 hue</td></tr><tr><td>用螢幕做大量篩檢</td><td>數位式色覺檢測</td></tr></tbody></table>"
    }
   ]
  },
  {
   "id": "apC",
   "label": "C",
   "title_zh": "考前 60 分鐘清單",
   "title_en": "Last-Hour Checklist",
   "blocks": [
    {
     "type": "key",
     "title": "進考場前一定要能默寫這 12 項",
     "html": "<ol><li>四個光度量 + 單位（lm、cd、lx、nit）</li><li>\\(\\Phi=4\\pi I\\) 與 \\(\\Phi=I\\cdot2\\pi(1-\\cos\\alpha)\\)</li><li>\\(E=I\\cos\\theta/d^2\\)</li><li>朗伯：\\(I=I_0\\cos\\theta\\)、\\(\\Phi=\\pi LA\\)、\\(E_\\theta=E_0\\cos^4\\theta\\)</li><li>\\(V(\\lambda)\\) 峰值 555 nm、683 lm/W</li><li>\\(x,y,z\\) 定義與 \\(x+y+z=1\\)</li><li>色度圖四地標（光譜軌跡／紫色邊界／等能量白／黑體軌跡）</li><li>u′v′ 兩條公式</li><li>Lab 三條公式 + f(t) 的 0.008856 與 7.787</li><li>ΔE*ab 開根號公式（並會手算 5 這種數字）</li><li>sRGB 三步驟順序 + 矩陣第一列</li><li>Munsell 5R 5/14、NCS S 1050-Y90R、PCCS 2:R-4.5-9s 三個標記怎麼讀</li></ol>"
    },
    {
     "type": "list",
     "html": "<ul><li><b>帶計算機</b>（手機禁用）。計算機先確認能算 \\(x^y\\)、\\(\\sqrt{}\\)、三角函數反函數。</li><li>選擇題先掃一遍：<b>英文問句＋中英對照選項</b>，看不懂英文就看中文那行。</li><li>計算題先把公式寫上去（部分分數），再代數字。</li><li>單位一定要寫：lm / cd / lx / nit / K / nm。</li><li>算 ΔE、xy、Lab 時<b>保留 3～4 位小數</b>，最後再取捨。</li><li>不會的先跳過，選擇題 60% 先拿穩再回頭算。</li></ul>"
    },
    {
     "type": "note",
     "html": "最後提醒：本範圍與題型是依 iLearn 公告（「選擇題至少 60%」「帶計算機」「12/15 13:20」）與講義內容推得，<b>公告沒有列出章節範圍</b>。考試前若有同學轉述老師課堂補充，以老師說的為準。"
    }
   ]
  }
 ],
 "quiz": [
  {
   "sec": "s1",
   "type": "mc",
   "q": "100 W 的紅外光與 1 W 的紅光，哪一個「看起來」比較亮？",
   "choices": [
    "100 W 紅外光",
    "1 W 紅光",
    "一樣亮",
    "無法比較"
   ],
   "a": 1,
   "why": "人眼的感光範圍約 380–780 nm，紅外光幾乎落在可見範圍外（\\(V(\\lambda)\\approx0\\)），所以不論瓦數多大都不亮。<b>亮度要看 lm，不是看 W。</b>",
   "ansText": "1 W 紅光",
   "lv": 1,
   "id": "q001"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "1 W 藍光、1 W 綠光、1 W 紅光，哪一個看起來最亮？",
   "choices": [
    "1 W 藍光",
    "1 W 綠光",
    "1 W 紅光",
    "三者相同"
   ],
   "a": 1,
   "why": "\\(V(\\lambda)\\) 在 555 nm（綠光）達峰值 1，藍光與紅光都低得多。所以同樣輻射功率下綠光最亮。",
   "ansText": "1 W 綠光",
   "lv": 1,
   "id": "q002"
  },
  {
   "sec": "s1",
   "type": "num",
   "q": "某點光源的光強度為 100 cd，發光角度 120°（半角 \\(\\alpha=60^\\circ\\)）。此光束內的總光通量約為多少 lm？（取 π≈3.14）",
   "a": 314,
   "tol": 6,
   "why": "\\(\\Phi=I\\cdot2\\pi(1-\\cos60^\\circ)=100\\times2\\pi\\times0.5\\approx314\\ \\mathrm{lm}\\)。",
   "ansText": "314 lm（≈100π）",
   "lv": 2,
   "id": "q003"
  },
  {
   "sec": "s1",
   "type": "num",
   "q": "同上，若這顆燈泡往所有方向均勻發光（4π），光強度仍為 100 cd，總光通量是多少 lm？",
   "a": 1257,
   "tol": 15,
   "why": "\\(\\Phi=4\\pi I=12.57\\times100\\approx1257\\ \\mathrm{lm}\\)。",
   "ansText": "1257 lm（≈400π）",
   "lv": 2,
   "id": "q004"
  },
  {
   "sec": "s1",
   "type": "num",
   "q": "某點光源 500 cd 垂直照射 2 m 外的桌面，照度是多少 lux？",
   "a": 125,
   "tol": 1,
   "why": "\\(E=I/d^2=500/2^2=125\\ \\mathrm{lx}\\)（\\(\\theta=0\\)，\\(\\cos\\theta=1\\)）。",
   "ansText": "125 lx",
   "lv": 2,
   "id": "q005"
  },
  {
   "sec": "s1",
   "type": "num",
   "q": "同上光源移到 3 m 遠，照度變為多少 lux？（取一位小數）",
   "a": 55.6,
   "tol": 0.5,
   "why": "平方反比：\\(500/3^2=500/9\\approx55.6\\ \\mathrm{lx}\\)。距離變 1.5 倍，照度變 1/2.25。",
   "ansText": "55.6 lx",
   "lv": 2,
   "id": "q006"
  },
  {
   "sec": "s1",
   "type": "num",
   "q": "一朗伯光源輝度 \\(L=5000\\ \\mathrm{nit}\\)、發光面積 0.01 m²，其半球總光通量約多少 lm？（π≈3.14）",
   "a": 157,
   "tol": 3,
   "why": "朗伯光源：\\(\\Phi=\\pi L A=3.14\\times5000\\times0.01\\approx157\\ \\mathrm{lm}\\)。",
   "ansText": "157 lm",
   "lv": 2,
   "id": "q007"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "關於 Illuminance 與 Luminance，下列何者正確？",
   "choices": [
    "照度是「發光面」的亮度，單位 nit",
    "照度是「被照面」單位面積收到的光通量，單位 lux",
    "輝度的單位是 lm/m²",
    "兩者其實是同一個物理量"
   ],
   "a": 1,
   "why": "照度 E 描述<b>被照亮的面</b>（lm/m² = lx）；輝度 L 描述<b>發光面或反射面看出去的亮度</b>（cd/m² = nit）。這是考題最常挖的洞。",
   "ansText": "照度是「被照面」單位面積收到的光通量，單位 lux",
   "lv": 1,
   "id": "q008"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "下列哪一個是「Isotropic source（各向同性光源）」的正確定義？",
   "choices": [
    "各方向的<b>輝度 L</b> 相同",
    "各方向的<b>光強度 I</b> 相同",
    "各方向的色溫相同",
    "各方向的 SPD 相同"
   ],
   "a": 1,
   "why": "Isotropic 是 I 相同（例如遠方的恒星可近似為各向同性點光源）；各方向 L 相同才是 Lambertian。兩者一字之差，考題就靠這個分辨。",
   "ansText": "各方向的<b>光強度 I</b> 相同",
   "lv": 1,
   "id": "q009"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "Lambertian 表面的光強度隨角度變化為何？",
   "choices": [
    "\\(I(\\theta)=I_0\\)（不變）",
    "\\(I(\\theta)=I_0\\cos\\theta\\)",
    "\\(I(\\theta)=I_0\\cos^2\\theta\\)",
    "\\(I(\\theta)=I_0\\cos^4\\theta\\)"
   ],
   "a": 1,
   "why": "朗伯表面要維持「各方向輝度相同」，投影面積變小 \\(\\cos\\theta\\)，所以光強度必須乘 \\(\\cos\\theta\\)。\\(\\cos^4\\theta\\) 是「小面積朗伯光源照到平行面上的照度」，不要混淆。（原題選項有 \\(\\cos^3\\theta\\) 的版本）",
   "ansText": "\\(I(\\theta)=I_0\\cos\\theta\\)",
   "lv": 1,
   "id": "q010"
  },
  {
   "sec": "s1",
   "type": "num",
   "q": "一朗伯光源正下方的照度 \\(E_0\\)，在偏離 60° 的位置其照度約為 \\(E_0\\) 的幾倍？（給小數，例如 0.25）",
   "a": 0.0625,
   "tol": 0.01,
   "why": "\\(E_\\theta=E_0\\cos^4\\theta=E_0(0.5)^4=E_0/16=0.0625E_0\\)。",
   "ansText": "0.0625（=1/16）",
   "lv": 2,
   "id": "q011"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "積分球能測「總光通量」的關鍵理由是？",
   "choices": [
    "球壁塗白漆會反射所有波長",
    "球面上任兩點的幾何使 \\(\\theta\\) 相依項完全抵消，讀值只與總通量有關",
    "球內真空可避免吸收",
    "球體可把光完全吸收"
   ],
   "a": 1,
   "why": "球面上 \\(\\theta_1=\\theta_2\\)、弦長 \\(d=2r\\cos\\theta\\)，代入後得 \\(dE=L\\,dA/(4r^2)\\)，與角度無關 → 讀值只反映總光通量，不看燈具的配光。",
   "ansText": "球面上任兩點的幾何使 \\(\\theta\\) 相依項完全抵消，讀值只與總通量有關",
   "lv": 1,
   "id": "q012"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "明視覺（photopic）下發光效率的理論上限出現在哪個波長、數值多少？",
   "choices": [
    "450 nm，683 lm/W",
    "555 nm，683 lm/W",
    "555 nm，100 lm/W",
    "650 nm，683 lm/W"
   ],
   "a": 1,
   "why": "\\(V(\\lambda)\\) 在 555 nm 為 1，換算係數 \\(K_m=683\\ \\mathrm{lm/W}\\)。這兩個數字一起考。",
   "ansText": "555 nm，683 lm/W",
   "lv": 1,
   "id": "q013"
  },
  {
   "sec": "s1",
   "type": "num",
   "q": "555 nm 的單色光，輻射功率 2 W，其光通量為多少 lm？",
   "a": 1366,
   "tol": 10,
   "why": "\\(\\Phi=683\\times2=1366\\ \\mathrm{lm}\\)（555 nm 時 V=1，所以直接用 683 乘）。",
   "ansText": "1366 lm",
   "lv": 2,
   "id": "q014"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "「Radiant flux（W）」與「Luminous flux（lm）」的差別在於？",
   "choices": [
    "單位制不同，本質相同",
    "luminous flux 多乘了人眼感知函數 \\(V(\\lambda)\\) 做加權",
    "luminous flux 只算紅光",
    "radiant flux 只算可見光"
   ],
   "a": 1,
   "why": "光度學是輻射度學的子集：把輻射光譜乘上 \\(V(\\lambda)\\) 再積分（×683），就得到人眼感知的 lm。所以亮度<b>不是</b>能量的線性函數。",
   "ansText": "luminous flux 多乘了人眼感知函數 \\(V(\\lambda)\\) 做加權",
   "lv": 1,
   "id": "q015"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "暗視覺（scotopic）最敏感的波長約在哪裡？",
   "choices": [
    "507 nm",
    "555 nm",
    "650 nm",
    "450 nm"
   ],
   "a": 0,
   "why": "明視覺 V(λ) 峰值 555 nm；暗視覺 V′(λ) 峰值約 507 nm（往藍移，Purkinje shift）。這也是為什麼夜晚紅花看起來發黑。",
   "ansText": "507 nm",
   "lv": 1,
   "id": "q016"
  },
  {
   "sec": "s1",
   "type": "mc",
   "q": "燈泡標示 10 W，最正確的解讀是？",
   "choices": [
    "亮度一定比 60 W 白熾燈暗",
    "10 W 是輸入電功率，亮度要看它的 lm 與 lm/W",
    "10 W 等於 10 lm",
    "瓦數與亮度成正比"
   ],
   "a": 1,
   "why": "瓦數是電功率；<b>亮度看 lm</b>。現代 LED 的 lm/W 遠高於白熾燈，所以 10 W LED 常比 60 W 燈泡亮。考題問「燈泡瓦數可直接判斷亮度嗎」→ 不行。",
   "ansText": "10 W 是輸入電功率，亮度要看它的 lm 與 lm/W",
   "lv": 1,
   "id": "q017"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "「人眼有三種分別感受 R、G、B 的受光器，色覺由三者應答組合而成」是哪個理論？",
   "choices": [
    "對立色說",
    "三原色說（Young–Helmholtz）",
    "階段說",
    "四色說"
   ],
   "a": 1,
   "why": "三原色說：Young 1802 提出、Helmholtz 1849 量化。對立色說才是 Hering（R–G、Y–B、W–K）。",
   "ansText": "三原色說（Young–Helmholtz）",
   "lv": 1,
   "id": "q018"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "對立色說（Hering）主張的三組對立受器是？",
   "choices": [
    "R–G、Y–B、W–K",
    "R–B、G–Y、W–K",
    "R–G、B–Y、K–W",
    "只有 R–G 一組"
   ],
   "a": 0,
   "why": "紅–綠、黃–藍、白–黑。基本色是 R、G、Y、B 四色（故稱四色說），但受器是 3 組 —— 這兩個數字最容易互相陷害。",
   "ansText": "R–G、Y–B、W–K",
   "lv": 1,
   "id": "q019"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "階段說（stage theory）的核心主張是？",
   "choices": [
    "視網膜只有對立色應答",
    "視網膜初期為三色應答、後期轉為對立色應答再送大腦",
    "色覺完全由大腦皮質決定",
    "三色與對立色是互相排斥的兩種人"
   ],
   "a": 1,
   "why": "Adams、Goth 等人：錐狀細胞先做三色應答，之後的神經層轉成對立色訊號。它把三原色說與對立色說「串」起來，不是二選一。",
   "ansText": "視網膜初期為三色應答、後期轉為對立色應答再送大腦",
   "lv": 1,
   "id": "q020"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "人類視網膜中錐狀細胞與桿狀細胞的數量約為？",
   "choices": [
    "錐狀 1 億、桿狀 700 萬",
    "錐狀 700 萬、桿狀 1 億",
    "兩者各 5000 萬",
    "錐狀 700 萬、桿狀 700 萬"
   ],
   "a": 1,
   "why": "錐狀約 700 萬（彩色、明視覺）、桿狀約 1 億（暗視覺、無色覺）。",
   "ansText": "錐狀 700 萬、桿狀 1 億",
   "lv": 1,
   "id": "q021"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "視覺最敏銳、且全部由錐狀細胞構成的位置是？",
   "choices": [
    "視盤（盲點）",
    "中央窩（黃斑中央）",
    "視網膜周邊",
    "睫狀體"
   ],
   "a": 1,
   "why": "中央窩全為錐狀細胞 → 對光與色彩最敏感、解析度最高。視盤沒有感光細胞，是盲點。",
   "ansText": "中央窩（黃斑中央）",
   "lv": 1,
   "id": "q022"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "下列關於虹膜（iris）的敘述，何者正確？",
   "choices": [
    "環狀肌由交感神經控制，強光時瞳孔放大",
    "放射肌由副交感神經控制，暗處瞳孔縮小",
    "環狀肌由副交感神經控制，強光時縮瞳；放射肌由交感神經控制，暗處放大瞳孔",
    "虹膜主要負責調焦"
   ],
   "a": 2,
   "why": "強光 → 副交感 → 環狀肌收縮 → 縮瞳（保護視網膜）；暗處 → 交感 → 放射肌收縮 → 瞳孔放大。調焦是睫狀肌與水晶體的工作。",
   "ansText": "環狀肌由副交感神經控制，強光時縮瞳；放射肌由交感神經控制，暗處放大瞳孔",
   "lv": 1,
   "id": "q023"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "睫狀肌與水晶體的關係，下列何者正確？",
   "choices": [
    "交感興奮→睫狀肌收縮→水晶體變厚→看近",
    "副交感興奮→睫狀肌收縮→水晶體變厚→看近",
    "交感興奮→水晶體變厚→看遠",
    "睫狀肌與調視無關"
   ],
   "a": 1,
   "why": "副交感 → 睫狀肌收縮 → 水晶體變厚（曲率大）→ 看近；交感 → 鬆弛 → 變薄 → 看遠。",
   "ansText": "副交感興奮→睫狀肌收縮→水晶體變厚→看近",
   "lv": 1,
   "id": "q024"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "角膜、房水、水晶體、玻璃體的折射率依序約為？",
   "choices": [
    "1.376、1.336、1.4085、1.335",
    "1.335、1.376、1.336、1.4085",
    "1.4085、1.335、1.376、1.336",
    "都約 1.33"
   ],
   "a": 0,
   "why": "角膜 1.376（前曲率 7.7 mm，主要屈光面）、房水 1.336、水晶體 1.4085、玻璃體 1.335。水晶體折射率最高這點常考。",
   "ansText": "1.376、1.336、1.4085、1.335",
   "lv": 1,
   "id": "q025"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "暗適應（dark adaptation）大約需要多久才能恢復、多久達到極值？",
   "choices": [
    "幾秒／30 秒",
    "約 30 分鐘／約 1 小時",
    "約 5 分鐘／10 分鐘",
    "約 6 小時／12 小時"
   ],
   "a": 1,
   "why": "桿狀細胞色素被強光漂白，閾值需時間下降：<b>約 30 分鐘恢復、約 1 小時達極值</b>，而且仍不如明視覺清晰、也沒有色覺。",
   "ansText": "約 30 分鐘／約 1 小時",
   "lv": 1,
   "id": "q026"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "明適應（light adaptation）所需時間約為？",
   "choices": [
    "40 秒～1 分鐘",
    "30 分鐘",
    "1 小時",
    "0.1 秒"
   ],
   "a": 0,
   "why": "從暗到明約 40 秒～1 分鐘；光越強需要的時間越長。「暗適應 30 分鐘／1 小時」與「明適應 40 秒～1 分鐘」是一組對照數字。",
   "ansText": "40 秒～1 分鐘",
   "lv": 1,
   "id": "q027"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "佔眼球體積約 80%、維持眼內壓 10–21 mmHg 的是？",
   "choices": [
    "房水",
    "水晶體",
    "玻璃體",
    "脈絡膜"
   ],
   "a": 2,
   "why": "玻璃體是膠狀物、無血管神經，佔眼球 80% 體積，折射率 1.335。房水由睫狀突分泌、許萊姆氏管排出，體積小但負責營養與眼壓調節。",
   "ansText": "玻璃體",
   "lv": 1,
   "id": "q028"
  },
  {
   "sec": "s2",
   "type": "mc",
   "q": "「昏暗環境下看不清顏色」的最主要原因是？",
   "choices": [
    "瞳孔太小",
    "桿狀細胞主導視覺，但桿狀細胞不具辨色能力",
    "水晶體變厚",
    "角膜散光"
   ],
   "a": 1,
   "why": "暗處只有桿狀細胞被激發（錐狀細胞色素無法移動），桿狀細胞只給亮度、不給顏色 → 無色覺。",
   "ansText": "桿狀細胞主導視覺，但桿狀細胞不具辨色能力",
   "lv": 1,
   "id": "q029"
  },
  {
   "sec": "s2",
   "type": "tf",
   "q": "在完全黑暗的環境中，經過充分暗適應後仍可清楚辨認物體的顏色。",
   "a": 1,
   "why": "錯。暗適應後看得到東西，但<b>沒有色覺</b>（桿狀細胞不辨色），而且清晰度也不如明視覺。",
   "ansText": "錯",
   "lv": 1,
   "id": "q030"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "以稜鏡實驗主張「白光是各種色光的混合」、並在 1704 年出版《Opticks》的是？",
   "choices": [
    "Goethe",
    "Newton",
    "Maxwell",
    "Hering"
   ],
   "a": 1,
   "why": "Newton 稜鏡分光、主張光為粒子、白光由七色混合。Goethe 則強調色彩心理作用、提出六色環。",
   "ansText": "Newton",
   "lv": 1,
   "id": "q031"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "Goethe《色彩論》與 Newton 最大的差異在於？",
   "choices": [
    "Goethe 主張光速不變",
    "Goethe 重視色彩的心理作用與明暗對比，Newton 重在物理分光",
    "Goethe 發明了加法混色",
    "Goethe 完全否定稜鏡實驗"
   ],
   "a": 1,
   "why": "Goethe 透過稜鏡看白牆沒看到七色（他看到的是邊緣的色帶），因此轉向「色彩是眼與腦的產物」，強調黑白對比、補色的相反性（正／負、暖／冷、前進／後退）。",
   "ansText": "Goethe 重視色彩的心理作用與明暗對比，Newton 重在物理分光",
   "lv": 1,
   "id": "q032"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "世界上第一張彩色照片（1861 年，英國皇家學會）是由誰展示？",
   "choices": [
    "牛頓",
    "馬克士威 Maxwell",
    "歌德",
    "赫姆霍茲"
   ],
   "a": 1,
   "why": "Maxwell 用紅、綠、藍三片濾鏡分別拍攝再疊加，實證了加法混色三原色。他的本業其實是電磁學（馬克士威方程組）。",
   "ansText": "馬克士威 Maxwell",
   "lv": 1,
   "id": "q033"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "色光加法混色中，「紅 + 綠」會得到什麼顏色？",
   "choices": [
    "青 Cyan",
    "洋紅 Magenta",
    "黃 Yellow",
    "白 White"
   ],
   "a": 2,
   "why": "R+G=Y、G+B=C、R+B=M，三者全加＝白。這是投影機、螢幕的原理。",
   "ansText": "黃 Yellow",
   "lv": 1,
   "id": "q034"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "色料減法混色中，「青 + 洋紅」會得到什麼顏色？",
   "choices": [
    "紅",
    "綠",
    "藍",
    "黑"
   ],
   "a": 2,
   "why": "C+M=B、C+Y=G、M+Y=R。減法混色的二次色正好是加法混色的三原色。",
   "ansText": "藍",
   "lv": 1,
   "id": "q035"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "印刷四色 CMYK 的 K 主要作用是？",
   "choices": [
    "增加彩度",
    "用黑色取代三色疊印、加深暗部並節省油墨",
    "提高解析度",
    "作為螢光增豔劑"
   ],
   "a": 1,
   "why": "理論上 C+M+Y 全疊應為黑，但實際油墨不純會偏褐，所以另外加 K（black）來加深暗部。",
   "ansText": "用黑色取代三色疊印、加深暗部並節省油墨",
   "lv": 1,
   "id": "q036"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "「透過小孔窺探藍天，分不清看到的是物體色還是光源色」這種顏色稱為？",
   "choices": [
    "表面色",
    "穿透色",
    "開口色 aperture color",
    "無彩色"
   ],
   "a": 2,
   "why": "開口色 aperature/apperture color：失去表面感的顏色。<b>表面色</b>是反射、<b>穿透色</b>是透射。",
   "ansText": "開口色 aperture color",
   "lv": 1,
   "id": "q037"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "數值化表色系統中，「表色值」指的是？",
   "choices": [
    "顏色的名稱（如膚色）",
    "用來表示顏色的數值（如三刺激值、Lab）",
    "色票的紙張材質",
    "光源的色溫"
   ],
   "a": 1,
   "why": "表色（color specification）＝用數值定量表示顏色；那些數值就是表色值；整套規則形成表色系統／色度系統。",
   "ansText": "用來表示顏色的數值（如三刺激值、Lab）",
   "lv": 1,
   "id": "q038"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "關於配色函數（color matching functions）與錐狀細胞頻譜感度，下列何者正確？",
   "choices": [
    "兩者是同一組數據",
    "配色函數由等色實驗（心理物理）求得，與錐狀感度不相等但可線性轉換",
    "配色函數只能為正值",
    "錐狀感度是由配色函數推導出來的生理量測"
   ],
   "a": 1,
   "why": "配色函數是「用三個原刺激去配出同色」的實驗結果，數據上與 l(λ)、m(λ)、s(λ) 不相等，但兩者以 3×3 矩陣（A）互相轉換。而且<b>單色光的配色係數會出現負值</b>。",
   "ansText": "配色函數由等色實驗（心理物理）求得，與錐狀感度不相等但可線性轉換",
   "lv": 1,
   "id": "q039"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "為什麼 CIE 後來改用虛構的 X、Y、Z 原刺激，而不用真實的 R、G、B？",
   "choices": [
    "因為 R、G、B 太貴",
    "因為用真實 R、G、B 配某些單色光時會出現負的混合量，X、Y、Z 可讓配色函數全為正且 Y 直接代表亮度",
    "因為 X、Y、Z 是錐狀細胞的名稱",
    "因為 R、G、B 不能做加法混色"
   ],
   "a": 1,
   "why": "改成虛構原刺激後 \\(\\bar x\\bar y\\bar z\\) 全為正、運算方便，而且刻意讓 \\(\\bar y\\) 等於 V(λ)，使 Y 直接就是亮度。",
   "ansText": "因為用真實 R、G、B 配某些單色光時會出現負的混合量，X、Y、Z 可讓配色函數全為正且 Y 直接代表亮度",
   "lv": 1,
   "id": "q040"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "彩色電視、彩色印刷與彩色照相之所以能成立，最主要的理論基礎是？",
   "choices": [
    "對立色說",
    "三原色說（三刺激值可線性組合）",
    "階段說",
    "都卜勒效應"
   ],
   "a": 1,
   "why": "只要控制三個原色的量就能重現絕大多數顏色 → 三原色說的實證。這也是 Grassmann 定律的應用。",
   "ansText": "三原色說（三刺激值可線性組合）",
   "lv": 1,
   "id": "q041"
  },
  {
   "sec": "s3",
   "type": "mc",
   "q": "「同一件衣服在日光下與在鎢絲燈下看起來顏色不同」最根本的原因是？",
   "choices": [
    "衣服的反射光譜隨光源改變",
    "不同光源的頻譜功率分佈（SPD）不同",
    "人眼錐狀細胞數量改變",
    "衣服本身會發光"
   ],
   "a": 1,
   "why": "反射率 R(λ) 是材料性質不會變；變的是 P(λ)（光源 SPD），乘出來的 X、Y、Z 因此不同。<b>「反射光譜會隨光源改變」是錯的選項。</b>",
   "ansText": "不同光源的頻譜功率分佈（SPD）不同",
   "lv": 1,
   "id": "q042"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "提出「色球」結構（北極白、南極黑、經線色相、緯線明度）的德國心理學家是？",
   "choices": [
    "Ebbinghaus",
    "Wundt",
    "Munsell",
    "Ostwald"
   ],
   "a": 1,
   "why": "Wundt 色球 → 成為 Munsell 體系的基礎；Ebbinghaus 雙金字塔（四角 R、Y、G、B）→ 成為 Ostwald 的基礎。",
   "ansText": "Wundt",
   "lv": 1,
   "id": "q043"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "Munsell 修正版體系中，基本主色（principal hues）共有幾個？加上中間色共幾個色相？",
   "choices": [
    "3 個主色、6 個色相",
    "5 個主色、10 個色相",
    "4 個主色、8 個色相",
    "10 個主色、20 個色相"
   ],
   "a": 1,
   "why": "5 主色 R、Y、G、B、P；5 中間色 YR、GY、BG、PB、RP → 10 色相，每色相再分 10 等分成 100 色相。",
   "ansText": "5 個主色、10 個色相",
   "lv": 1,
   "id": "q044"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "在 Munsell 體系中「5R 5/14」代表什麼？",
   "choices": [
    "色相 5R、明度 5、彩度 14",
    "色相 5R、彩度 5、明度 14",
    "明度 5R、色相 5、彩度 14",
    "色相 14、明度 5、彩度 5"
   ],
   "a": 0,
   "why": "固定順序是 <b>H V/C</b>：色相 5R、明度 5、彩度 14（鮮紅）。無彩色寫成 N5.5（中灰）。",
   "ansText": "色相 5R、明度 5、彩度 14",
   "lv": 1,
   "id": "q045"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "日本 JIS 標準色票採用 Munsell 的幾色相分類？",
   "choices": [
    "10 色相",
    "20 色相",
    "40 色相",
    "100 色相"
   ],
   "a": 2,
   "why": "用 2.5、5、7.5、10 四個編號就會得到 40 色相環，JIS 採此分類；只用 5 與 10 則是 20 色相。",
   "ansText": "40 色相",
   "lv": 1,
   "id": "q046"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "Munsell 體系中，理想白與理想黑的明度值分別是？",
   "choices": [
    "100 與 0",
    "10 與 0",
    "1 與 0",
    "9.5 與 1.0"
   ],
   "a": 1,
   "why": "理想白 10、理想黑 0；但實際色票做不出理想值，所以實用刻度只到 <b>9.5～1.0</b>。",
   "ansText": "10 與 0",
   "lv": 1,
   "id": "q047"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "NCS 色彩體系的三個描述量是？",
   "choices": [
    "色相、明度、彩度",
    "黑度 blackness、彩度 chromaticness、色相 hue（白度 = 100−黑度−彩度）",
    "紅綠藍三刺激值",
    "L*、a*、b*"
   ],
   "a": 1,
   "why": "NCS 用 6 個心理原色（W、S、R、G、Y、B）組成知覺描述：黑度 + 彩度 + 色相，白度不是獨立寫出來的，而是算出來的。",
   "ansText": "黑度 blackness、彩度 chromaticness、色相 hue（白度 = 100−黑度−彩度）",
   "lv": 1,
   "id": "q048"
  },
  {
   "sec": "s4",
   "type": "num",
   "q": "NCS 標記「S 1050-Y90R」的 whiteness（白度）百分比是多少？",
   "a": 40,
   "tol": 0.5,
   "why": "\\(w=100-s-c=100-10-50=40\\)（%）。黑度 10、彩度 50、白度 40，三者相加 100。",
   "ansText": "40%",
   "lv": 2,
   "id": "q049"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "PCCS 體系中「Tone（色調）」的定義是？",
   "choices": [
    "只有明度的粗分類",
    "只有彩度的粗分類",
    "明度與彩度的複合概念",
    "色相與明度的乘積"
   ],
   "a": 2,
   "why": "色調＝明度＋彩度的複合（v 鮮豔、b 明亮、p 淺、d 暗、g 灰…）。同色調的配色調和性較高。",
   "ansText": "明度與彩度的複合概念",
   "lv": 1,
   "id": "q050"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "PCCS 表記「2:R-4.5-9s」代表什麼？",
   "choices": [
    "色相 2:R、明度 4.5、彩度 9s 的純紅",
    "色相 2、明度 R、彩度 4.5",
    "紅色佔 2%、明度 4.5",
    "彩度 2、色相 R、明度 4.5"
   ],
   "a": 0,
   "why": "格式是 [色相編號:色相名]-[明度]-[彩度]s，最高彩度一律 9s；無彩色寫 N-4.5。",
   "ansText": "色相 2:R、明度 4.5、彩度 9s 的純紅",
   "lv": 1,
   "id": "q051"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "PCCS 的明度分成幾個階？",
   "choices": [
    "10 階",
    "12 階",
    "17 階",
    "24 階"
   ],
   "a": 2,
   "why": "白黑之間等距細分到 17 階（9.5…1.5 的實用刻度）。色相則是 24。",
   "ansText": "17 階",
   "lv": 1,
   "id": "q052"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "你有人像海報上的鮮藍色，想讓它「柔一點、亮一點」。該怎麼調整？",
   "choices": [
    "降低明度、提高彩度",
    "提高明度、降低彩度",
    "同時降低明度與彩度",
    "只改色相"
   ],
   "a": 1,
   "why": "「亮」對應明度↑、「柔（不鮮豔）」對應彩度↓。所以提高明度、降低彩度。（這也是講義 Quick Question 的原題。）",
   "ansText": "提高明度、降低彩度",
   "lv": 1,
   "id": "q053"
  },
  {
   "sec": "s4",
   "type": "mc",
   "q": "關於色票（color chip）與色名（color name）的比較，何者正確？",
   "choices": [
    "色名精確且利於計算",
    "色票張數無限且利於計算",
    "色票準確客觀但張數有限；色名易溝通但不利數值計算",
    "兩者都不能用於工業"
   ],
   "a": 2,
   "why": "Munsell／PCCS 等色票準確統一但數量有限；慣用色名（膚色、桃色）易理解但無法計算。",
   "ansText": "色票準確客觀但張數有限；色名易溝通但不利數值計算",
   "lv": 1,
   "id": "q054"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "物體色三刺激值計算中的正規化係數 \\(k\\) 主要作用是？",
   "choices": [
    "讓計算變快",
    "讓完全擴散反射面（理想白）的 Y 剛好等於 100",
    "把 XYZ 轉成 Lab",
    "補償光源的色溫"
   ],
   "a": 1,
   "why": "\\(k=100/\\sum P(\\lambda)\\bar y(\\lambda)\\Delta\\lambda\\)。它的唯一目的就是「白＝100」，這樣不同光源下的 Y 才有共同基準。",
   "ansText": "讓完全擴散反射面（理想白）的 Y 剛好等於 100",
   "lv": 1,
   "id": "q055"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "物體色與光源色的三刺激值計算，最大差別是？",
   "choices": [
    "物體色多乘了反射率 R(λ)，光源色沒有",
    "光源色多乘了反射率",
    "兩者完全相同",
    "光源色不能算 Z"
   ],
   "a": 0,
   "why": "物體色的 SPD 要乘上物體反射率 R(λ)；光源色直接用光源 SPD，並讓 Y 代表絕對亮度。",
   "ansText": "物體色多乘了反射率 R(λ)，光源色沒有",
   "lv": 1,
   "id": "q056"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "CIE xy 色度圖中，連接光譜兩端的直線（紫色邊界）代表？",
   "choices": [
    "紅外光的軌跡",
    "所有單色光的軌跡",
    "不存在於光譜中的紫紅色（只能靠混色得到）",
    "黑體輻射軌跡"
   ],
   "a": 2,
   "why": "紫色邊界 purple boundary 上的顏色是紅與紫混合的結果，光譜裡沒有對應的單色光。",
   "ansText": "不存在於光譜中的紫紅色（只能靠混色得到）",
   "lv": 1,
   "id": "q057"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "等能量白（equal-energy white）的色度座標是？",
   "choices": [
    "(0.310, 0.316)",
    "(0.333, 0.333)",
    "(0.448, 0.407)",
    "(0.198, 0.468)"
   ],
   "a": 1,
   "why": "假想的 E 光源，\\(x=y=1/3\\)。附帶：(0.4475,0.4074) 是 A 光源 2856 K、(0.3118,0.3224) 是 D65 6500 K、u′v′ 的 (0.198,0.468) 是 D65。",
   "ansText": "(0.333, 0.333)",
   "lv": 1,
   "id": "q058"
  },
  {
   "sec": "s5",
   "type": "num",
   "q": "某色 \\(X=6,\\ Y=10,\\ Z=4\\)，其色度座標 \\(x\\) 為多少？",
   "a": 0.3,
   "tol": 0.005,
   "why": "\\(x=X/(X+Y+Z)=6/20=0.3\\)；\\(y=10/20=0.5\\)、\\(z=0.2\\)。若另一色 (24,40,16) 也是 x=0.3、y=0.5，但 Y=40 → 同色度、不同亮度。",
   "ansText": "0.3",
   "lv": 2,
   "id": "q059"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "色度圖上，\\(z\\) 座標為什麼不需要另外畫一個軸？",
   "choices": [
    "因為 z 恆等於 0",
    "因為 x+y+z=1，z 可由 x、y 算出",
    "因為 z 代表亮度",
    "因為 z 只對光源色有意義"
   ],
   "a": 1,
   "why": "\\(z=1-x-y\\)。色度圖是 2D 的，亮度 Y 另外帶著，所以完整的空間叫 xyY。",
   "ansText": "因為 x+y+z=1，z 可由 x、y 算出",
   "lv": 1,
   "id": "q060"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "為什麼 CIE 要另外提出 u′v′ 均勻色度圖？",
   "choices": [
    "為了增加可表示的波長範圍",
    "因為 xy 圖無法表示白光",
    "為了讓圖上的距離更接近人眼感知的色差",
    "為了把亮度直接放進色度座標"
   ],
   "a": 2,
   "why": "xy 圖是非均勻的（MacAdam 橢圓），同樣的距離在不同位置感覺不同；u′v′ 重新投影讓距離較接近心理色差。（講義原題答案 C。）",
   "ansText": "為了讓圖上的距離更接近人眼感知的色差",
   "lv": 1,
   "id": "q061"
  },
  {
   "sec": "s5",
   "type": "num",
   "q": "等能量白 \\((x,y)=(1/3,1/3)\\) 換成 u′v′，其 \\(u'\\) 約為多少？（三位小數）",
   "a": 0.2105,
   "tol": 0.003,
   "why": "\\(u'=\\frac{4x}{-2x+12y+3}=\\frac{4/3}{-2/3+4+3}=\\frac{4/3}{19/3}=\\frac{4}{19}\\approx0.2105\\)。",
   "ansText": "0.2105（= 4/19）",
   "lv": 2,
   "id": "q062"
  },
  {
   "sec": "s5",
   "type": "num",
   "q": "同上題，等能量白的 \\(v'\\) 約為多少？（三位小數）",
   "a": 0.4737,
   "tol": 0.003,
   "why": "\\(v'=\\frac{9y}{-2x+12y+3}=\\frac{3}{19/3}=\\frac{9}{19}\\approx0.4737\\)。",
   "ansText": "0.4737（= 9/19）",
   "lv": 2,
   "id": "q063"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "「兩塊布在店裡的燈下看起來一樣，拿到太陽下卻明顯不同」這是什麼現象？",
   "choices": [
    "加法混色",
    "同色異譜 metamerism",
    "色適應 chromatic adaptation",
    "色域映射"
   ],
   "a": 1,
   "why": "同色異譜：光譜不同、在某光源下三刺激值相同；換光源就破功。會讓人誤選的「色適應」是眼睛自己補償光源色偏，兩者不同。",
   "ansText": "同色異譜 metamerism",
   "lv": 1,
   "id": "q064"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "同色異譜現象能夠存在的根本原因是？",
   "choices": [
    "人眼只有三種錐狀細胞",
    "因為只有三個方程式（XYZ）卻要還原整條光譜，解不唯一",
    "因為色度計不夠靈敏",
    "因為光源不穩定"
   ],
   "a": 1,
   "why": "3 個限制式 vs 無限多條 SPD → 有無窮多組光譜可配出同一顏色。這也是「螢幕重現膚色永遠不會真的等於真皮膚光譜」的原因。",
   "ansText": "因為只有三個方程式（XYZ）卻要還原整條光譜，解不唯一",
   "lv": 1,
   "id": "q065"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "要判斷兩塊樣品會不會「同色異譜」，最需要的儀器是？",
   "choices": [
    "色度計",
    "分光光度計（能取得整條反射光譜）",
    "照度計",
    "色覺鏡"
   ],
   "a": 1,
   "why": "色度計只給三刺激值（在某光源下），無法判斷換光源後是否仍同色；分光光度計量出 R(λ) 後可算出任何光源下的結果，也能判同色異譜。",
   "ansText": "分光光度計（能取得整條反射光譜）",
   "lv": 1,
   "id": "q066"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "色度計（colorimeter）最關鍵的限制是？",
   "choices": [
    "無法量測顏色",
    "必須符合人眼色覺特性（濾片需模擬 \\(\\bar x\\bar y\\bar z\\)），換光源或同色異譜時易失準",
    "只能在暗室使用",
    "只能量黑色"
   ],
   "a": 1,
   "why": "色度計快、便宜、可攜，但本質上是「用濾片模擬三刺激值」，光譜不匹配就會偏。",
   "ansText": "必須符合人眼色覺特性（濾片需模擬 \\(\\bar x\\bar y\\bar z\\)），換光源或同色異譜時易失準",
   "lv": 1,
   "id": "q067"
  },
  {
   "sec": "s5",
   "type": "mc",
   "q": "ICC color profile 的主要用途是？",
   "choices": [
    "壓縮圖片",
    "實現跨媒體（螢幕、印表機、相機）的色彩管理與轉換",
    "增加螢幕解析度",
    "量測色溫"
   ],
   "a": 1,
   "why": "由分光光度計量得的裝置特性建立 profile，讓同一份檔案在不同裝置上看起來一致。",
   "ansText": "實現跨媒體（螢幕、印表機、相機）的色彩管理與轉換",
   "lv": 1,
   "id": "q068"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "CIE L*a*b* 與 L*u*v* 的產業分工，下列何者正確？",
   "choices": [
    "Lab 給光源、Luv 給物體",
    "Lab 給物體色（印刷、紡織），Luv 給光源色（照明、顯示器）",
    "兩者完全等價，可互換使用",
    "Lab 只用於紙張"
   ],
   "a": 1,
   "why": "講義明講：\\(L^*a^*b^*\\) → 物體色產業；\\(L^*u^*v^*\\) → 光源／顯示器產業。",
   "ansText": "Lab 給物體色（印刷、紡織），Luv 給光源色（照明、顯示器）",
   "lv": 1,
   "id": "q069"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "L*a*b* 公式中 \\(f(t/t_n)\\) 在 \\(t/t_n<0.008856\\) 時改用線性式，原因是？",
   "choices": [
    "節省計算時間",
    "立方根在 0 附近斜率無窮大，暗部改用線性以避免雜訊放大",
    "因為暗部沒有顏色",
    "為了讓 L*=0"
   ],
   "a": 1,
   "why": "0.008856 是暗色與非暗色的分界；線性段斜率 7.787、截距 16/116，在分界點與立方根段<b>值與斜率都連續</b>。",
   "ansText": "立方根在 0 附近斜率無窮大，暗部改用線性以避免雜訊放大",
   "lv": 1,
   "id": "q070"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "Lab 中的 \\(+a^*\\)、\\(-a^*\\)、\\(+b^*\\)、\\(-b^*\\) 分別代表？",
   "choices": [
    "紅、綠、黃、藍",
    "黃、藍、紅、綠",
    "紅、藍、黃、綠",
    "亮、暗、飽和、不飽和"
   ],
   "a": 0,
   "why": "\\(+a^*\\) 紅、\\(-a^*\\) 綠、\\(+b^*\\) 黃、\\(-b^*\\) 藍；\\(L^*\\) 是明度。中性色的 a*=b*=0。",
   "ansText": "紅、綠、黃、藍",
   "lv": 1,
   "id": "q071"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "LCh 空間的三個座標是？",
   "choices": [
    "L*、C*、h（明度、彩度、色相角）",
    "L*、x、y",
    "X、Y、Z",
    "a*、b*、z"
   ],
   "a": 0,
   "why": "\\(C^*=\\sqrt{a^{*2}+b^{*2}}\\)（半徑）、\\(h=\\tan^{-1}(b^*/a^*)\\)（角度）。和 Lab 是同一個空間的極座標版本。",
   "ansText": "L*、C*、h（明度、彩度、色相角）",
   "lv": 1,
   "id": "q072"
  },
  {
   "sec": "s6",
   "type": "num",
   "q": "某色 \\(a^*=20,\\ b^*=30\\)，其 \\(C^*_{ab}\\) 約為多少？（一位小數）",
   "a": 36.1,
   "tol": 0.3,
   "why": "\\(C^*=\\sqrt{20^2+30^2}=\\sqrt{1300}\\approx36.06\\)。順便可算色相角 \\(h=\\tan^{-1}(30/20)\\approx56^\\circ\\)（偏橘紅）。",
   "ansText": "36.1",
   "lv": 2,
   "id": "q073"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "CIE 1976 ΔE*ab 的幾何意義是？",
   "choices": [
    "Lab 空間中的歐氏距離",
    "色度圖上的距離",
    "亮度差",
    "色相角差"
   ],
   "a": 0,
   "why": "\\(\\Delta E^*_{ab}=\\sqrt{(\\Delta L^*)^2+(\\Delta a^*)^2+(\\Delta b^*)^2}\\)。1994 與 2000 版才加入權重（因為人眼對不同區域的敏感度不同）。",
   "ansText": "Lab 空間中的歐氏距離",
   "lv": 1,
   "id": "q074"
  },
  {
   "sec": "s6",
   "type": "num",
   "q": "兩色 Lab 座標為 (60, 20, 30) 與 (60, 23, 34)，以 CIE 1976 公式求 ΔE*ab。",
   "a": 5,
   "tol": 0.1,
   "why": "ΔL=0、Δa=−3、Δb=−4 → \\(\\sqrt{0+9+16}=5\\)。這是講義原題，選項為 3／5／7／12，答案 5。",
   "ansText": "5",
   "lv": 2,
   "id": "q075"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "CIE 1994 色差公式中的 \\(S_C=1+0.045C^*\\)、\\(S_H=1+0.015C^*\\) 之意義是？",
   "choices": [
    "彩度越高容許的色差越大（人眼對高彩度較不敏感）",
    "彩度越高要求越嚴格",
    "只是歸一化常數",
    "修正藍色區域"
   ],
   "a": 0,
   "why": "加入「彩度修正因子」就是 94 版相對 76 版的改進；修正<b>藍色</b>區域（色相角 275°）是 2000 版的 \\(R_T\\)。",
   "ansText": "彩度越高容許的色差越大（人眼對高彩度較不敏感）",
   "lv": 1,
   "id": "q076"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "CIEDE2000 中的旋轉項 \\(R_T\\) 專門修正哪個區域？",
   "choices": [
    "紅色（約 0°）",
    "黃色（約 90°）",
    "藍色（色相角約 275°）",
    "綠色（約 180°）"
   ],
   "a": 2,
   "why": "\\(R_T=-2R_C\\sin(2\\Delta\\theta)\\)，\\(\\Delta\\theta=30e^{-((\\bar H'-275)/25)^2}\\)，高斯形狀中心在 275°，就是藍色區。",
   "ansText": "藍色（色相角約 275°）",
   "lv": 1,
   "id": "q077"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "參考白（reference white）對 Lab 計算的影響是？",
   "choices": [
    "完全不影響",
    "白點不同（D65／D50／E），同一顏色的 Lab 值就不同",
    "只影響 L*",
    "只影響 b*"
   ],
   "a": 1,
   "why": "Lab 是相對於 \\((X_n,Y_n,Z_n)\\) 定義的，所以<b>報 Lab 值一定要註明白點與視角</b>。例如講義例子「2° 視角、D65 光源」。",
   "ansText": "白點不同（D65／D50／E），同一顏色的 Lab 值就不同",
   "lv": 1,
   "id": "q078"
  },
  {
   "sec": "s6",
   "type": "mc",
   "q": "實務上 ΔE 約多少時，人眼「剛好可察覺」差異？",
   "choices": [
    "0.01",
    "1",
    "10",
    "50"
   ],
   "a": 1,
   "why": "JND（just noticeable difference）約 \\(\\Delta E\\approx1\\)；印刷品通常要求 \\(\\Delta E<2\\sim3\\)。",
   "ansText": "1",
   "lv": 1,
   "id": "q079"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "把 8-bit sRGB 轉成 CIE XYZ，正確的步驟順序是？",
   "choices": [
    "矩陣轉換 → RGB 正規化 → RGB 線性化",
    "RGB 正規化 → RGB 線性化 → 矩陣轉換",
    "RGB 正規化 → 矩陣轉換 → RGB 線性化",
    "直接對 8-bit 數值做矩陣轉換"
   ],
   "a": 1,
   "why": "先 /255 正規化，再用 gamma decode 轉成線性值，最後乘 3×3 矩陣得到 XYZ。8-bit 值是非線性編碼，直接乘矩陣會錯。（講義原題。）",
   "ansText": "RGB 正規化 → RGB 線性化 → 矩陣轉換",
   "lv": 1,
   "id": "q080"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "sRGB 線性化（gamma decode）在低訊號段的門檻與斜率是？",
   "choices": [
    "0.03928、12.92",
    "0.04045、2.4",
    "0.008856、7.787",
    "0.5、2.2"
   ],
   "a": 0,
   "why": "講義寫 0.03928（多數教科書寫 0.04045），低於門檻時除以 12.92（線性段），高於門檻時用 \\([(C+0.055)/1.055]^{2.4}\\)。<b>0.008856/7.787 是 Lab 的參數，別搞混。</b>",
   "ansText": "0.03928、12.92",
   "lv": 1,
   "id": "q081"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "sRGB 的 RGB→XYZ 矩陣第二列（0.2126, 0.7152, 0.0722）加起來等於 1，意義是？",
   "choices": [
    "紅色佔比最高",
    "灰色（R=G=B）時 Y 等於該值，符合亮度的定義",
    "藍光最弱",
    "只是巧合"
   ],
   "a": 1,
   "why": "讓 \\(R=G=B\\) 時 \\(Y=R=G=B\\)，這樣灰階的亮度才與訊號一致。這也是為什麼 G 的係數最大（人眼對綠最敏感）。",
   "ansText": "灰色（R=G=B）時 Y 等於該值，符合亮度的定義",
   "lv": 1,
   "id": "q082"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "顯示器階調反應曲線（TRC）通常用什麼函數描述？",
   "choices": [
    "\\(Y=X+\\gamma\\)",
    "\\(Y=X^{\\gamma}\\)",
    "\\(Y=\\log X\\)",
    "\\(Y=e^{X}\\)"
   ],
   "a": 1,
   "why": "\\(Y=X^\\gamma\\)，\\(X\\) 是正規化訊號、\\(Y\\) 是正規化亮度。\\(\\gamma\\approx2.2\\)，γ 越大中間調越暗。",
   "ansText": "\\(Y=X^{\\gamma}\\)",
   "lv": 1,
   "id": "q083"
  },
  {
   "sec": "s7",
   "type": "num",
   "q": "某顯示器 γ=2.2，輸入正規化訊號 0.5，輸出正規化亮度約為多少？（三位小數）",
   "a": 0.218,
   "tol": 0.01,
   "why": "\\(Y=0.5^{2.2}\\approx0.218\\)。若 γ=1.8 則約 0.287 —— γ 越小中間調越亮。",
   "ansText": "0.218",
   "lv": 2,
   "id": "q084"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "量測顯示器 TRC 時，為什麼要對 R、G、B 三個通道分別量？",
   "choices": [
    "因為三個通道的 gamma 通常不完全相同",
    "因為只有紅色會發光",
    "因為藍光不能量",
    "因為三通道共用同一組液晶"
   ],
   "a": 1,
   "why": "講義示範的做法是固定其他兩通道、只掃描單一通道 0–255（間隔 16），分別得到三條 TRC，因為各通道的實際響應曲線不同。",
   "ansText": "因為只有紅色會發光",
   "lv": 1,
   "id": "q085"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "在螢幕上看起來鮮豔的綠色，印出來卻變濁，最可能的原因是？",
   "choices": [
    "螢幕與印表機的色域不同（印表機色域較小）",
    "螢幕解析度較高",
    "印表機用的像素較少",
    "觀看距離不同"
   ],
   "a": 0,
   "why": "印刷色域（尤其綠色／青色）比 sRGB 小，超出色域的顏色只能被「壓」進來，彩度因此下降。（講義原題答案 A。）",
   "ansText": "螢幕與印表機的色域不同（印表機色域較小）",
   "lv": 1,
   "id": "q086"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "LCD 顯示器產生顏色的方式是？",
   "choices": [
    "背光經 R／G／B 彩色濾光片後，由液晶控制亮度，靠視網膜做空間並置加法混色",
    "三色螢光體自行發光",
    "油墨疊印的減法混色",
    "靠偏光片旋轉產生顏色"
   ],
   "a": 0,
   "why": "背光（白）→ 偏光片 → TFT → 液晶 → 彩色濾光片 → 偏光片。CRT 才是螢光體自發光；兩者都屬加法混色。",
   "ansText": "背光經 R／G／B 彩色濾光片後，由液晶控制亮度，靠視網膜做空間並置加法混色",
   "lv": 1,
   "id": "q087"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "投影機的色輪（color wheel）主要作用為何？",
   "choices": [
    "把白光過濾成單一波長",
    "分時產生 R、G、B 三個原色畫面，靠時間積分混合成彩色",
    "散熱",
    "提升對比"
   ],
   "a": 1,
   "why": "色輪 + DMD／LCoS 分時投影，人眼時間解析度不足就把三色整合成一個顏色（時間性加法混色）。",
   "ansText": "分時產生 R、G、B 三個原色畫面，靠時間積分混合成彩色",
   "lv": 1,
   "id": "q088"
  },
  {
   "sec": "s7",
   "type": "mc",
   "q": "考慮環境光之後，顯示器的暗部色域會如何變化？",
   "choices": [
    "變大",
    "變小、彩度變差（因為環境光把黑色「抬高」）",
    "不變",
    "只影響紅色"
   ],
   "a": 1,
   "why": "環境光在螢幕表面反射，使暗部無法真正變黑，可用的亮度動態被壓縮 → 暗部色域縮小、彩度下降。",
   "ansText": "變小、彩度變差（因為環境光把黑色「抬高」）",
   "lv": 1,
   "id": "q089"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "兩個顯示器產生完全不同的光譜分佈，但在相同觀測條件下 CIE XYZ 三刺激值相同、看起來一樣。這屬於哪一種色彩再現？",
   "choices": [
    "光譜色彩再現",
    "色度學色彩再現 Colorimetric",
    "偏好色彩再現",
    "對應色彩再現"
   ],
   "a": 1,
   "why": "色度學再現只要求三刺激值相同（允許同色異譜）；光譜再現要求光譜完全相同，是更嚴格的層級。（講義原題。）",
   "ansText": "色度學色彩再現 Colorimetric",
   "lv": 1,
   "id": "q090"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "「皮膚、天空、草地在再現時刻意加强成記憶中更討喜的顏色」屬於？",
   "choices": [
    "光譜再現",
    "色度學再現",
    "偏好色彩再現 Preferred",
    "精確再現"
   ],
   "a": 2,
   "why": "偏好再現不追求與原物相等，而是追求看起來更好看（記憶色）。這是相機／手機影像調色的常見策略。",
   "ansText": "偏好色彩再現 Preferred",
   "lv": 1,
   "id": "q091"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "色彩修正中的「反向轉換（inverse）」通常怎麼做？",
   "choices": [
    "直接解解析解",
    "查表 + 內插（如 3D LUT）或反覆逼近",
    "把矩陣轉置",
    "不需要做"
   ],
   "a": 1,
   "why": "正向（RGB→XYZ）可建模，反向（XYZ→RGB）通常沒有解析解，因為映射可能不可逆（色域外）。",
   "ansText": "查表 + 內插（如 3D LUT）或反覆逼近",
   "lv": 1,
   "id": "q092"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "螢幕 RGB 與 XYZ 之間的關係是非線性的，最適合用什麼方法建立轉換模型？",
   "choices": [
    "簡單線性縮放",
    "只調整白點",
    "多項式回歸（polynomial regression）",
    "提高螢幕解析度"
   ],
   "a": 2,
   "why": "非線性關係用線性模型誤差大，多項式回歸可以吸收通道串擾與非線性。（講義原題答案 C。）",
   "ansText": "多項式回歸（polynomial regression）",
   "lv": 1,
   "id": "q093"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "若要用「排序色蓋」評估一個人的辨色能力，該用哪種檢測？",
   "choices": [
    "假性同色圖卡檢測",
    "數位式色覺檢測",
    "色彩排列檢測（Farnsworth D-15）",
    "色覺鏡 anomaloscope"
   ],
   "a": 2,
   "why": "把色票依色相順序排列，看哪裡排錯 → 可算出錯誤分數，評估辨色能力。石原氏是篩檢、色覺鏡是最精確的判定。（講義原題。）",
   "ansText": "色彩排列檢測（Farnsworth D-15）",
   "lv": 1,
   "id": "q094"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "紅綠色盲主要對應哪兩型色覺缺損？",
   "choices": [
    "第 1 型 protan 與第 2 型 deutan",
    "第 2 型 deutan 與第 3 型 tritan",
    "只有第 3 型 tritan",
    "第 1 型與第 3 型"
   ],
   "a": 0,
   "why": "protan（L 錐，第 1 型）與 deutan（M 錐，第 2 型）是紅綠色盲；tritan（S 錐，第 3 型）是藍黃色盲，罕見。",
   "ansText": "第 1 型 protan 與第 2 型 deutan",
   "lv": 1,
   "id": "q095"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "「混淆色線 confusion line」指的是？",
   "choices": [
    "色度圖上 CVD 患者無法區分的顏色連線",
    "光譜軌跡的別名",
    "黑體軌跡的別名",
    "等色差線"
   ],
   "a": 0,
   "why": "不同型 CVD 的混淆線方向不同（protan/deutan 往某一點收斂），因此可由錯誤方向判斷缺損類型。",
   "ansText": "色度圖上 CVD 患者無法區分的顏色連線",
   "lv": 1,
   "id": "q096"
  },
  {
   "sec": "s8",
   "type": "mc",
   "q": "最早系統性描述色盲、自己也是患者的科學家是？",
   "choices": [
    "Hering",
    "John Dalton",
    "Maxwell",
    "Helmholtz"
   ],
   "a": 1,
   "why": "道耳吞 John Dalton（1766–1844），所以紅綠色盲早期被稱為 Daltonism。",
   "ansText": "John Dalton",
   "lv": 1,
   "id": "q097"
  },
  {
   "sec": "s9",
   "type": "mc",
   "q": "健康照明的三個層次由低到高是？",
   "choices": [
    "醫療的光 → 健康的光 → 安全的光",
    "安全的光 → 健康的光 → 醫療的光",
    "健康的光 → 安全的光 → 醫療的光",
    "三者無先後"
   ],
   "a": 1,
   "why": "①安全的光（避免藍紫光傷害）②健康的光（睡得好、效率高）③醫療的光（失眠、憂鬱、失智的輔助治療）。",
   "ansText": "安全的光 → 健康的光 → 醫療的光",
   "lv": 1,
   "id": "q098"
  },
  {
   "sec": "s9",
   "type": "mc",
   "q": "依動態照明建議，晚間 18:00–24:00 應採用哪種色溫範圍？",
   "choices": [
    "6500–12000 K",
    "2600–6500 K",
    "1600–3600 K",
    "固定在 5000 K"
   ],
   "a": 2,
   "why": "晚上要低色溫、少藍光以促進褪黑激素分泌、幫助放鬆入睡；09–15 才是 6500–12000 K 的高色溫警覺時段。",
   "ansText": "1600–3600 K",
   "lv": 1,
   "id": "q099"
  },
  {
   "sec": "s9",
   "type": "mc",
   "q": "依 CIE-277，老年人在相同環境下需要比年輕人多多少照度？",
   "choices": [
    "約 1.3 倍",
    "約 3 倍",
    "約 0.8 倍",
    "完全相同"
   ],
   "a": 0,
   "why": "為了在視網膜清楚成像，老人約需 1.3 倍照度；環境越暗差距越大（10 lx 時需 2.9 倍）。",
   "ansText": "約 1.3 倍",
   "lv": 1,
   "id": "q100"
  },
  {
   "sec": "s9",
   "type": "mc",
   "q": "CIE-277 指出哪個波段的藍光是黃斑病變的風險因子、應被濾除？",
   "choices": [
    "400–440 nm",
    "450–500 nm",
    "500–550 nm",
    "600–650 nm"
   ],
   "a": 0,
   "why": "藍光 400–440 nm 是風險因子；450–550 nm 對老人易造成強烈生理刺激與神經內分泌反應。",
   "ansText": "400–440 nm",
   "lv": 1,
   "id": "q101"
  },
  {
   "sec": "s9",
   "type": "mc",
   "q": "晝夜節律主要由大腦哪個部位控制？",
   "choices": [
    "視交叉上核 SCN",
    "小腦",
    "海馬迴",
    "甲狀腺"
   ],
   "a": 0,
   "why": "SCN（suprachiasmatic nucleus）接收視網膜的光訊號來校正生理時鐘：晨光促皮質醇／血清素，夜晚促褪黑激素。",
   "ansText": "視交叉上核 SCN",
   "lv": 1,
   "id": "q102"
  },
  {
   "sec": "s9",
   "type": "mc",
   "q": "研究顯示動態色溫光源相對固定色溫光源的主要益處是？",
   "choices": [
    "增加 δ 波與副交感活性，提升深睡比例",
    "提升螢幕解析度",
    "降低色溫到 0 K",
    "完全取代自然光"
   ],
   "a": 0,
   "why": "δ 波（0.3–4 Hz）代表慢波深睡；HRV 的 nHFP 代表副交感活性。實驗中以 6000 lx / 5000 K 的睡眠效率最佳。",
   "ansText": "增加 δ 波與副交感活性，提升深睡比例",
   "lv": 1,
   "id": "q103"
  },
  {
   "sec": "apB",
   "type": "mc",
   "q": "下列哪一組「物理量—單位」完全正確？",
   "choices": [
    "光通量 lm、光強度 cd、照度 lx、輝度 nit",
    "光通量 cd、光強度 lm、照度 nit、輝度 lx",
    "光通量 lx、光強度 cd、照度 lm、輝度 nit",
    "光通量 nit、光強度 lx、照度 cd、輝度 lm"
   ],
   "a": 0,
   "why": "lm（通量）、cd（強度）、lx（照度）、nit=cd/m²（輝度）。這題四個對四個，是最容易拿分的背誦題，也最容易寫錯。",
   "ansText": "光通量 lm、光強度 cd、照度 lx、輝度 nit",
   "lv": 1,
   "id": "q104"
  },
  {
   "sec": "apB",
   "type": "mc",
   "q": "下列何者<b>不是</b>加法混色的例子？",
   "choices": [
    "投影機三色疊加",
    "手機螢幕的 RGB 次像素",
    "彩色印刷的 CMYK 網點",
    "LED 混光燈具"
   ],
   "a": 2,
   "why": "CMYK 是減法混色（油墨吸收）。其餘三者都是光的相加。",
   "ansText": "彩色印刷的 CMYK 網點",
   "lv": 1,
   "id": "q105"
  },
  {
   "sec": "apB",
   "type": "mc",
   "q": "關於色度圖上的距離與色差的關係，下列敘述何者正確？",
   "choices": [
    "xy 圖上等距就是等色差",
    "xy 圖上等距不代表等色差，所以有 u′v′ 圖",
    "Lab 不能算色差",
    "色差只能用眼睛判斷"
   ],
   "a": 1,
   "why": "xy 圖非均勻（MacAdam 橢圓），u′v′ 重新投影後距離才較接近心理色差；Lab 則是三維的均勻空間，可以直接算 ΔE。",
   "ansText": "xy 圖上等距不代表等色差，所以有 u′v′ 圖",
   "lv": 1,
   "id": "q106"
  },
  {
   "sec": "apB",
   "type": "tf",
   "q": "在 xyY 色彩空間中，只要 (x, y) 相同，兩個顏色就一定看起來完全一樣。",
   "a": 1,
   "why": "錯。(x,y) 只描述色度，亮度 Y 可以不同 → 「同顏色、不同亮度」。要「看起來完全一樣」還要 Y 相同。",
   "ansText": "錯",
   "lv": 1,
   "id": "q107"
  },
  {
   "sec": "apB",
   "type": "tf",
   "q": "色度計（colorimeter）可以直接取得物體完整的反射光譜。",
   "a": 1,
   "why": "錯。色度計用濾片模擬 \\(\\bar x\\bar y\\bar z\\) 直接讀三刺激值；要完整光譜必須用分光光度計。",
   "ansText": "錯",
   "lv": 1,
   "id": "q108"
  },
  {
   "sec": "apB",
   "type": "tf",
   "q": "ΔE*ab 的值越小，代表兩個顏色越接近。",
   "a": 0,
   "why": "對。ΔE 是色差量，越接近 0 越像；\\(\\Delta E\\approx1\\) 是剛好可察覺的門檻。",
   "ansText": "對",
   "lv": 1,
   "id": "q109"
  },
  {
   "sec": "apB",
   "type": "tf",
   "q": "Munsell 體系中，不同色相能達到的最高彩度都相同。",
   "a": 1,
   "why": "錯。各色相的彩度上限不同（紅色可到 14 左右，某些藍綠只到 8），所以色立體是不對稱的「色彩樹」。",
   "ansText": "錯",
   "lv": 1,
   "id": "q110"
  },
  {
   "sec": "apB",
   "type": "tf",
   "q": "CIE 1931 的 \\(\\bar y(\\lambda)\\) 刻意設計成與明視覺效率函數 \\(V(\\lambda)\\) 相同，使 Y 直接代表亮度。",
   "a": 0,
   "why": "對。這是 CIE XYZ 相對 RGB 的一大優點：Y 就是亮度，不用另外換算。",
   "ansText": "對",
   "lv": 1,
   "id": "q111"
  }
 ],
 "cards": [
  {
   "id": "c001",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "光通量、光強度、照度、輝度的單位？",
   "a": "lm、cd、lx、nit(=cd/m²)",
   "sec": "s1"
  },
  {
   "id": "c002",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "立體角公式（半角 α 的圓錐）",
   "a": "\\(\\Omega=2\\pi(1-\\cos\\alpha)\\)；整球 4π sr",
   "sec": "s1"
  },
  {
   "id": "c003",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "光強度 → 光通量",
   "a": "\\(\\Phi=I\\cdot2\\pi(1-\\cos\\alpha)\\)；全方向 \\(4\\pi I=12.57I\\)",
   "sec": "s1"
  },
  {
   "id": "c004",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "照度的平方反比定律",
   "a": "\\(E=\\dfrac{I\\cos\\theta}{d^2}\\)",
   "sec": "s1"
  },
  {
   "id": "c005",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "朗伯光源的兩個特徵",
   "a": "\\(I(\\theta)=I_0\\cos\\theta\\)、\\(L\\) 各方向相同；\\(\\Phi=\\pi LA\\)",
   "sec": "s1"
  },
  {
   "id": "c006",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "朗伯光源照到平行面的照度",
   "a": "\\(E_\\theta=E_0\\cos^4\\theta\\)（點光源是 cos³）",
   "sec": "s1"
  },
  {
   "id": "c007",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "明視覺峰值波長與 lm/W",
   "a": "555 nm、683 lm/W（\\(V=1\\)）",
   "sec": "s1"
  },
  {
   "id": "c008",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "明視覺與暗視覺的峰值波長",
   "a": "明視覺 V(λ) 555 nm；暗視覺 V′(λ) 約 507 nm（Purkinje shift）",
   "sec": "s1"
  },
  {
   "id": "c009",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "Isotropic 與 Lambertian 差在哪？",
   "a": "Isotropic：各方向 I 相同；Lambertian：各方向 L 相同",
   "sec": "s1"
  },
  {
   "id": "c010",
   "cat": "§1 光的本質與輻射度／光度學",
   "q": "積分球為什麼能量總光通量？",
   "a": "球面上 \\(\\theta\\) 相依項抵消，\\(dE=L\\,dA/(4r^2)\\) 與角度無關",
   "sec": "s1"
  },
  {
   "id": "c011",
   "cat": "§2 色覺與人眼構造",
   "q": "三原色說 vs 對立色說 vs 階段說",
   "a": "Young–Helmholtz（RGB 三受器）／Hering（R–G、Y–B、W–K）／初期三色、後期對立",
   "sec": "s2"
  },
  {
   "id": "c012",
   "cat": "§2 色覺與人眼構造",
   "q": "對立色說的基本色有幾種？受器幾組？",
   "a": "基本色 4 種（R、G、Y、B）；受器 3 組",
   "sec": "s2"
  },
  {
   "id": "c013",
   "cat": "§2 色覺與人眼構造",
   "q": "錐狀、桿狀細胞數量",
   "a": "錐狀約 700 萬（色覺）、桿狀約 1 億（暗視覺）",
   "sec": "s2"
  },
  {
   "id": "c014",
   "cat": "§2 色覺與人眼構造",
   "q": "暗適應／明適應的時間",
   "a": "暗適應約 30 分鐘恢復、1 小時達極值；明適應 40 秒–1 分鐘",
   "sec": "s2"
  },
  {
   "id": "c015",
   "cat": "§2 色覺與人眼構造",
   "q": "角膜、水晶體、玻璃體的折射率",
   "a": "1.376、1.4085、1.335（房水 1.336）",
   "sec": "s2"
  },
  {
   "id": "c016",
   "cat": "§2 色覺與人眼構造",
   "q": "虹膜兩組肌肉的作用",
   "a": "環狀肌（副交感）強光縮瞳；放射肌（交感）暗處放大",
   "sec": "s2"
  },
  {
   "id": "c017",
   "cat": "§2 色覺與人眼構造",
   "q": "睫狀肌看遠看近",
   "a": "交感鬆弛→水晶體薄→看遠；副交感收縮→厚→看近",
   "sec": "s2"
  },
  {
   "id": "c018",
   "cat": "§3 色彩理論、混色與三刺激值",
   "q": "加法混色的三個二次色",
   "a": "R+G=Y、G+B=C、R+B=M；全加＝白",
   "sec": "s3"
  },
  {
   "id": "c019",
   "cat": "§3 色彩理論、混色與三刺激值",
   "q": "減法混色的三個二次色",
   "a": "C+M=B、C+Y=G、M+Y=R；理論全加＝黑",
   "sec": "s3"
  },
  {
   "id": "c020",
   "cat": "§3 色彩理論、混色與三刺激值",
   "q": "色彩方程式",
   "a": "\\([F]=R[R]+G[G]+B[B]\\)",
   "sec": "s3"
  },
  {
   "id": "c021",
   "cat": "§3 色彩理論、混色與三刺激值",
   "q": "配色函數與錐狀感度的關係",
   "a": "不相等，但可用 3×3 矩陣互轉；配色函數來自等色實驗",
   "sec": "s3"
  },
  {
   "id": "c022",
   "cat": "§3 色彩理論、混色與三刺激值",
   "q": "開口色、表面色、穿透色",
   "a": "小孔看藍天／反射的物體色／透射的物體色",
   "sec": "s3"
  },
  {
   "id": "c023",
   "cat": "§4 色彩體系",
   "q": "Munsell 標記 5R 5/14 怎麼讀？",
   "a": "色相 5R、明度 5、彩度 14（順序 H V/C）；無彩寫 N5.5",
   "sec": "s4"
  },
  {
   "id": "c024",
   "cat": "§4 色彩體系",
   "q": "Munsell 的 10 個色相",
   "a": "R、YR、Y、GY、G、BG、B、PB、P、RP；每色相分 10 → 100 色相",
   "sec": "s4"
  },
  {
   "id": "c025",
   "cat": "§4 色彩體系",
   "q": "NCS 標記 S 1050-Y90R 的三個數字",
   "a": "黑度 10、彩度 50、白度 40（100−10−50）",
   "sec": "s4"
  },
  {
   "id": "c026",
   "cat": "§4 色彩體系",
   "q": "PCCS 的 24 色相與 17 明度階",
   "a": "1:pR … 24:RP；明度 17 階；彩度最高 9s；表記 2:R-4.5-9s",
   "sec": "s4"
  },
  {
   "id": "c027",
   "cat": "§4 色彩體系",
   "q": "PCCS 的 Tone 是什麼？",
   "a": "明度＋彩度的複合概念（v/b/p/lt/d/dk/g…），同色調配色較調和",
   "sec": "s4"
  },
  {
   "id": "c028",
   "cat": "§5 色彩度量學與 CIE 色度圖",
   "q": "物體色三刺激值公式",
   "a": "\\(X=k\\sum R(\\lambda)P(\\lambda)\\bar x(\\lambda)\\Delta\\lambda\\)；\\(k=100/\\sum P\\bar y\\Delta\\lambda\\)",
   "sec": "s5"
  },
  {
   "id": "c029",
   "cat": "§5 色彩度量學與 CIE 色度圖",
   "q": "色度座標定義",
   "a": "\\(x=X/(X+Y+Z)\\)、\\(y=Y/(X+Y+Z)\\)、\\(z=1-x-y\\)",
   "sec": "s5"
  },
  {
   "id": "c030",
   "cat": "§5 色彩度量學與 CIE 色度圖",
   "q": "色度圖四個地標",
   "a": "光譜軌跡／紫色邊界／等能量白 (1/3,1/3)／黑體軌跡（色溫）",
   "sec": "s5"
  },
  {
   "id": "c031",
   "cat": "§5 色彩度量學與 CIE 色度圖",
   "q": "u′v′ 公式",
   "a": "\\(u'=\\frac{4x}{-2x+12y+3}\\)、\\(v'=\\frac{9y}{-2x+12y+3}\\)",
   "sec": "s5"
  },
  {
   "id": "c032",
   "cat": "§5 色彩度量學與 CIE 色度圖",
   "q": "為什麼要 u′v′？",
   "a": "xy 圖距離非均勻（MacAdam 橢圓），u′v′ 讓距離接近心理色差",
   "sec": "s5"
  },
  {
   "id": "c033",
   "cat": "§5 色彩度量學與 CIE 色度圖",
   "q": "同色異譜 metamerism",
   "a": "不同光譜、同三刺激值；換光源就不同。需分光光度計才判得出來",
   "sec": "s5"
  },
  {
   "id": "c034",
   "cat": "§5 色彩度量學與 CIE 色度圖",
   "q": "色度計 vs 分光光度計",
   "a": "濾片讀三刺激值（快、易受同色異譜影響）／逐波長量光譜（可算任何光源）",
   "sec": "s5"
  },
  {
   "id": "c035",
   "cat": "§6 均勻色彩空間與色差",
   "q": "L*a*b* 三條公式",
   "a": "\\(L^*=116f(Y/Y_n)-16\\)、\\(a^*=500[f(X/X_n)-f(Y/Y_n)]\\)、\\(b^*=200[f(Y/Y_n)-f(Z/Z_n)]\\)",
   "sec": "s6"
  },
  {
   "id": "c036",
   "cat": "§6 均勻色彩空間與色差",
   "q": "f(t) 的兩段與門檻",
   "a": "\\(t^{1/3}\\)（≥0.008856）／\\(7.787t+16/116\\)（<0.008856）",
   "sec": "s6"
  },
  {
   "id": "c037",
   "cat": "§6 均勻色彩空間與色差",
   "q": "LCh 的 C 與 h",
   "a": "\\(C^*=\\sqrt{a^{*2}+b^{*2}}\\)、\\(h=\\tan^{-1}(b^*/a^*)\\)",
   "sec": "s6"
  },
  {
   "id": "c038",
   "cat": "§6 均勻色彩空間與色差",
   "q": "ΔE*ab 公式",
   "a": "\\(\\sqrt{(\\Delta L^*)^2+(\\Delta a^*)^2+(\\Delta b^*)^2}\\)；(60,20,30) vs (60,23,34) → 5",
   "sec": "s6"
  },
  {
   "id": "c039",
   "cat": "§6 均勻色彩空間與色差",
   "q": "ΔE94 的兩個修正因子",
   "a": "\\(S_C=1+0.045C^*\\)、\\(S_H=1+0.015C^*\\)（彩度越高容許越大）",
   "sec": "s6"
  },
  {
   "id": "c040",
   "cat": "§6 均勻色彩空間與色差",
   "q": "ΔE00 的 R_T 修什麼？",
   "a": "藍色區（色相角 275°），\\(R_T=-2R_C\\sin(2\\Delta\\theta)\\)",
   "sec": "s6"
  },
  {
   "id": "c041",
   "cat": "§6 均勻色彩空間與色差",
   "q": "Lab vs Luv 的產業分工",
   "a": "Lab → 物體色（印刷紡織）；Luv → 光源色（照明顯示器）",
   "sec": "s6"
  },
  {
   "id": "c042",
   "cat": "§7 顯示器色彩",
   "q": "sRGB → XYZ 三步驟",
   "a": "÷255 正規化 → gamma decode（≤0.03928 除 12.92，否則 2.4 次方）→ 3×3 矩陣",
   "sec": "s7"
  },
  {
   "id": "c043",
   "cat": "§7 顯示器色彩",
   "q": "sRGB 矩陣第一列",
   "a": "0.4124, 0.3576, 0.1805（第二列 0.2126, 0.7152, 0.0722）",
   "sec": "s7"
  },
  {
   "id": "c044",
   "cat": "§7 顯示器色彩",
   "q": "階調反應曲線",
   "a": "\\(Y=X^{\\gamma}\\)，γ≈2.2；γ 越大中間調越暗",
   "sec": "s7"
  },
  {
   "id": "c045",
   "cat": "§7 顯示器色彩",
   "q": "顯示器三個關鍵參數",
   "a": "色溫、色域、階調特性",
   "sec": "s7"
  },
  {
   "id": "c046",
   "cat": "§7 顯示器色彩",
   "q": "色域大小排序（常識）",
   "a": "sRGB < Adobe RGB ≈ DCI-P3 < BT.2020",
   "sec": "s7"
  },
  {
   "id": "c047",
   "cat": "§8 色彩再現的目標、色彩修正與色覺障礙",
   "q": "Hunt 的六種色彩再現",
   "a": "Spectral／Colorimetric／Exact／Equivalent／Corresponding／Preferred",
   "sec": "s8"
  },
  {
   "id": "c048",
   "cat": "§8 色彩再現的目標、色彩修正與色覺障礙",
   "q": "色度學再現的判準",
   "a": "同觀測條件下 XYZ 相同（允許同色異譜）；光譜再現才要求光譜相同",
   "sec": "s8"
  },
  {
   "id": "c049",
   "cat": "§8 色彩再現的目標、色彩修正與色覺障礙",
   "q": "四種色覺檢測",
   "a": "假性同色（石原）／數位式／色彩排列 D-15／色覺鏡 anomaloscope",
   "sec": "s8"
  },
  {
   "id": "c050",
   "cat": "§8 色彩再現的目標、色彩修正與色覺障礙",
   "q": "紅綠色盲的兩型",
   "a": "第 1 型 protan（L 錐）、第 2 型 deutan（M 錐）；tritan 是藍黃",
   "sec": "s8"
  },
  {
   "id": "c051",
   "cat": "§9 智慧健康照明",
   "q": "健康照明三層次",
   "a": "安全的光 → 健康的光 → 醫療的光",
   "sec": "s9"
  },
  {
   "id": "c052",
   "cat": "§9 智慧健康照明",
   "q": "動態照明四個時段",
   "a": "06–10：2600→6500K；10–15：6500→12000K；15–18：6500→2600K；18–24：1600→3600K",
   "sec": "s9"
  },
  {
   "id": "c053",
   "cat": "§9 智慧健康照明",
   "q": "CIE-277 老人的照度需求",
   "a": "約 1.3 倍；10 lx 時 2.9 倍、100 lx 2.6 倍、400 lx 2.4 倍",
   "sec": "s9"
  },
  {
   "id": "c054",
   "cat": "§9 智慧健康照明",
   "q": "藍光傷害波段",
   "a": "400–440 nm（黃斑病變風險因子）；450–550 nm 對老人刺激強",
   "sec": "s9"
  }
 ],
 "extras": {
  "s1": [
   {
    "n": "例 1-1",
    "title": "等向光源的三連問：Φ、E、圓盤上的光通量",
    "lv": 1,
    "tags": [
     "Φ=4πI",
     "E=I/d²",
     "單位換算"
    ],
    "problem": "一顆燈泡在各方向的光強度都是 100 cd。(a) 總光通量 Φ？(b) 距離 3 m 正前方的照度？(c) 那個位置放一片直徑 10 cm 的圓盤，落在盤面上的光通量是多少？",
    "steps": [
     {
      "h": "Step 1 · 先認出這是等向光源",
      "b": "「各方向都一樣」＝I 不隨角度變，可以用整顆球的立體角 4π。如果題目給的是光束角，就不能用 4π（見例 1-2）。"
     },
     {
      "h": "Step 2 · 光通量",
      "b": "\\(\\Phi=4\\pi I=4\\pi\\times100=1256.6\\ \\mathrm{lm}\\approx1257\\ \\mathrm{lm}\\)"
     },
     {
      "h": "Step 3 · 照度（平方反比）",
      "b": "\\(E=\\dfrac{I}{d^2}=\\dfrac{100}{3^2}=11.1\\ \\mathrm{lx}\\)"
     },
     {
      "h": "Step 4 · 圓盤收到的光通量",
      "b": "面積 \\(A=\\pi r^2=\\pi(0.05)^2=7.85\\times10^{-3}\\ \\mathrm{m^2}\\)<br>\\(\\Phi_{盤}=E\\times A=11.1\\times7.85\\times10^{-3}=0.087\\ \\mathrm{lm}\\)"
     }
    ],
    "ans": "(a) 1257 lm　(b) 11.1 lx　(c) 約 0.087 lm",
    "tip": "(c) 問的是「面積收到的通量」，就是照度 × 面積。不要再乘一次 4π，那是算整顆球在用的。"
   },
   {
    "n": "例 1-2",
    "title": "圓錐光束：立體角不是 4π",
    "lv": 2,
    "tags": [
     "Ω=2π(1−cosα)",
     "光束角"
    ],
    "problem": "一顆 200 cd 的聚光燈，光只打在半角 30° 的圓錐內，圓錐內各方向光強度相同。求總光通量。",
    "steps": [
     {
      "h": "Step 1 · 半角 α 的立體角",
      "b": "圓錐張開的立體角 \\(\\Omega=2\\pi(1-\\cos\\alpha)\\)。半角 30° → \\(\\cos30^\\circ=0.866\\)"
     },
     {
      "h": "Step 2 · 代入立體角",
      "b": "\\(\\Omega=2\\pi(1-0.866)=2\\pi\\times0.134=0.842\\ \\mathrm{sr}\\)"
     },
     {
      "h": "Step 3 · Φ = I·Ω",
      "b": "\\(\\Phi=200\\times0.842=168\\ \\mathrm{lm}\\)"
     },
     {
      "h": "Step 4 · 對照：當成等向會錯多少",
      "b": "若誤用 4π：\\(\\Phi=4\\pi\\times200=2513\\ \\mathrm{lm}\\)，差 15 倍。"
     }
    ],
    "ans": "約 168 lm",
    "tip": "「光束角」是全角（2α），「半角」是它的一半。題目給 60° 光束角，α 就是 30°。反之，要算「光通量」就別忘了 cosα 也要換算成弧度。"
   },
   {
    "n": "例 1-3",
    "title": "朗伯小平板：I₀、Φ、E₀、cos⁴",
    "lv": 3,
    "tags": [
     "朗伯",
     "cos⁴",
     "Φ=πLA"
    ],
    "problem": "一片 1 cm² 的霧面 LED，法線方向亮度 L = 5000 cd/m²（朗伯光源）。(a) 法線光強度 I₀ (b) 半球總光通量 (c) 正下方 2 m 的照度 (d) 斜 60° 方向（接收面在正下方平面）的照度。",
    "steps": [
     {
      "h": "Step 1 · I₀ = L·A",
      "b": "\\(I_0=LA=5000\\times(1\\times10^{-4})=0.5\\ \\mathrm{cd}\\)<br>（1 cm² = 1×10⁻⁴ m²，先把面積換成 m² 再乘）"
     },
     {
      "h": "Step 2 · 半球總光通量 Φ = πLA",
      "b": "\\(\\Phi=\\pi LA=\\pi I_0=\\pi\\times0.5=1.57\\ \\mathrm{lm}\\)"
     },
     {
      "h": "Step 3 · 正下方照度",
      "b": "\\(E_0=\\dfrac{I_0}{d^2}=\\dfrac{0.5}{2^2}=0.125\\ \\mathrm{lx}\\)"
     },
     {
      "h": "Step 4 · 斜 60°：乘 cos⁴",
      "b": "\\(E_\\theta=E_0\\cos^4\\theta=0.125\\times(0.5)^4=0.125\\times0.0625=7.8\\times10^{-3}\\ \\mathrm{lx}\\)<br>掉到正下方的 1/16。"
     }
    ],
    "ans": "(a) 0.5 cd　(b) 1.57 lm　(c) 0.125 lx　(d) 7.8×10⁻³ lx",
    "tip": "Φ = πI₀ 只對朗伯光源成立（半球積分出來是 π 不是 4π）。若接收面是「一直正對光源」的球感測器，斜射那一項不見，只剩 cos³。"
   },
   {
    "n": "例 1-4",
    "title": "瓦數不是亮度：三種光源的 lm/W",
    "lv": 1,
    "tags": [
     "發光效率",
     "lm/W",
     "683"
    ],
    "problem": "(a) 60 W 白熾燈、800 lm (b) 10 W LED 燈泡、800 lm (c) 1 W 的 555 nm 單色光。分別求發光效率，並說明哪一個「最亮」。",
    "steps": [
     {
      "h": "Step 1 · 白熾燈",
      "b": "\\(800/60=13.3\\ \\mathrm{lm/W}\\)"
     },
     {
      "h": "Step 2 · LED 燈泡",
      "b": "\\(800/10=80\\ \\mathrm{lm/W}\\)"
     },
     {
      "h": "Step 3 · 555 nm 單色光",
      "b": "\\(683\\times1=683\\ \\mathrm{lm/W}\\)（V(555)=1，理論上限）"
     },
     {
      "h": "Step 4 · 「哪個最亮」",
      "b": "亮不亮看 lm（或照度）。第一、二個都是 800 lm → 一樣亮，但 LED 只用 1/6 的電。第三個是 683 lm → 比 800 lm 少一點點，但只吃 1 W。"
     }
    ],
    "ans": "13.3 / 80 / 683 lm/W；兩顆 800 lm 的燈泡一樣亮， LED 省 6 倍電",
    "tip": "683 lm/W 是理論天花板（單色 555 nm）。白光包了很多 V(λ)<1 的波長，所以一定低於 683。"
   },
   {
    "n": "例 1-5",
    "title": "總光通量大 ≠ 局部照度大",
    "lv": 2,
    "tags": [
     "比較",
     "立體角",
     "聚光"
    ],
    "problem": "甲：等向光源 100 cd。乙：只打半角 60° 的圓錐、圓錐內 50 cd。兩顆都掛在 2 m 高。求正下方照度與總光通量，並比較。",
    "steps": [
     {
      "h": "Step 1 · 正下方照度",
      "b": "甲：\\(E=100/4=25\\ \\mathrm{lx}\\)；乙：\\(E=50/4=12.5\\ \\mathrm{lx}\\)"
     },
     {
      "h": "Step 2 · 甲的總光通量",
      "b": "\\(4\\pi\\times100=1257\\ \\mathrm{lm}\\)"
     },
     {
      "h": "Step 3 · 乙的總光通量",
      "b": "\\(\\Phi=2\\pi I(1-\\cos60^\\circ)=2\\pi\\times50\\times0.5=157\\ \\mathrm{lm}\\)"
     },
     {
      "h": "Step 4 · 比較",
      "b": "乙的總光通量只有甲的 1/8，但正下方照度是甲的 1/2 → 乙把光都集中在前方。"
     }
    ],
    "ans": "甲 25 lx／1257 lm；乙 12.5 lx／157 lm",
    "tip": "這題就是「省電燈泡 vs 聚光燈」：包裝上的 lm 是總量，桌面看的是 lx。買燈要留意的量是 lm；設計照明要算的是 lx。"
   }
  ],
  "s2": [
   {
    "n": "例 2-1",
    "title": "三句敘述挑錯",
    "lv": 1,
    "tags": [
     "暗適應",
     "中央窩",
     "桿狀細胞"
    ],
    "problem": "判斷對錯並改正：(1) 進電影院大約 30 秒就能看清楚。(2) 中央窩以桿狀細胞為主。(3) 桿狀細胞在昏暗時也能分辨顏色。",
    "steps": [
     {
      "h": "Step 1 · (1)",
      "b": "錯。暗適應要<b>約 30 分鐘</b>才接近完成、<b>1 小時</b>到極值。30 秒是錯的數字。"
     },
     {
      "h": "Step 2 · (2)",
      "b": "錯。中央窩（fovea）<b>全是錐狀細胞</b>，沒有桿狀 → 所以中央窩視覺最敏銳、色覺最強。"
     },
     {
      "h": "Step 3 · (3)",
      "b": "錯。桿狀只提供「亮暗」，<b>沒有色覺</b> → 昏暗下看東西是灰的。"
     }
    ],
    "ans": "三句都錯，改法如上",
    "tip": "看到「秒」「中央窩」「桿狀＋顏色」這三個字串就先打問號，這是老師出題的固定句型。"
   },
   {
    "n": "例 2-2",
    "title": "情境題：暗適應 + Purkinje 一次考三件事",
    "lv": 2,
    "tags": [
     "明暗適應",
     "507 nm"
    ],
    "problem": "晚上騎車，從亮路燈下騎進完全沒燈的路段：前 5 分鐘幾乎看不到路，之後輪廓慢慢出來，但認不出前面車子的紅色尾燈。用三個現象解釋。",
    "steps": [
     {
      "h": "Step 1 · 前 5 分鐘看不到",
      "b": "暗適應還沒完成（要 30 分鐘）。這段時間閾值還很高，桿狀細胞的色素還在恢復。"
     },
     {
      "h": "Step 2 · 之後看到輪廓",
      "b": "桿狀細胞接手，靈敏度上升；桿狀負責形狀、輪廓，但不負責顏色。"
     },
     {
      "h": "Step 3 · 看不出紅色",
      "b": "暗視覺曲線 V′(λ) 峰值在 <b>507 nm</b>，往藍移；紅光（600 nm 以上）對 V′ 貢獻幾乎是 0 → 紅色消失。這就是 <b>Purkinje shift</b>。"
     }
    ],
    "ans": "暗適應要 30 分鐘；輪廓靠桿狀細胞；紅色消失是 V′ 峰值在 507 nm",
    "tip": "問「暗視覺最敏感的波長」→ 507 nm；「明視覺」→ 555 nm。兩個都要記。"
   }
  ],
  "s3": [
   {
    "n": "例 3-1",
    "title": "Grassmann 線性：縮放與相加",
    "lv": 2,
    "tags": [
     "Grassmann",
     "色彩方程式"
    ],
    "problem": "某色 [F₁] = 0.4[R] + 0.5[G] + 0.1[B]。(a) 亮度變一半、色度不變的 [F₂]？(b) [F₁] + [F₂] 的三刺激值與色度？",
    "steps": [
     {
      "h": "Step 1 · 縮放",
      "b": "全部係數乘 0.5：\\([F_2]=0.2[R]+0.25[G]+0.05[B]\\)"
     },
     {
      "h": "Step 2 · 相加",
      "b": "\\([F_1]+[F_2]=0.6[R]+0.75[G]+0.15[B]\\)"
     },
     {
      "h": "Step 3 · 看比例",
      "b": "\\(0.6:0.75:0.15=0.4:0.5:0.1\\)（同除 1.5）→ 比例沒變"
     },
     {
      "h": "Step 4 · 結論",
      "b": "相加只改變「總量」，不改變「比例」；<b>比例才決定顏色</b>。"
     }
    ],
    "ans": "(a) 0.2 / 0.25 / 0.05　(b) 0.6 / 0.75 / 0.15，色度同 [F₁]、亮度 1.5 倍",
    "tip": "這就是 Grassmann ②等比例縮放、③相加 兩條的實例。只要比例不變，顏色就不變。"
   },
   {
    "n": "例 3-2",
    "title": "藍衣服在黃光下為什麼變黑",
    "lv": 2,
    "tags": [
     "物體色",
     "R(λ)·P(λ)"
    ],
    "problem": "一件衣服白天看是藍色（反射率 R(λ) 在 450 nm 附近高、600 nm 以上接近 0），拿到鈉燈黃光（約 589 nm）下，會看起來是什麼顏色？",
    "steps": [
     {
      "h": "Step 1 · 物體色公式",
      "b": "\\(X=k\\sum R(\\lambda)P(\\lambda)\\bar x(\\lambda)\\Delta\\lambda\\)（Y、Z 同理）"
     },
     {
      "h": "Step 2 · 兩個光譜有沒有重疊",
      "b": "R(λ) 只在藍區有值；P(λ) 只有 589 nm → <b>相乘後幾乎為 0</b>"
     },
     {
      "h": "Step 3 · 結果",
      "b": "沒有光反射進眼睛 → 看起來接近黑色（暗藍）"
     },
     {
      "h": "Step 4 · 換回白光",
      "b": "白光含藍區 → R(λ) 有反射 → 恢復藍色。沒變的是 R(λ)，變的是 P(λ)"
     }
    ],
    "ans": "近乎黑色（暗到看不出藍）",
    "tip": "選項若寫「物體的反射光譜會隨光源改變」→ 錯。反射率是材料自己的，換燈泡不會變。"
   },
   {
    "n": "例 3-3",
    "title": "螢幕的黃 vs 單色黃：同色異譜",
    "lv": 3,
    "tags": [
     "同色異譜",
     "等色實驗"
    ],
    "problem": "螢幕上的黃（R=255、G=255、B=0）跟鈉燈的 589 nm 黃光，人眼看起來幾乎一樣。它們的光譜一樣嗎？為什麼會一樣？",
    "steps": [
     {
      "h": "Step 1 · 光譜長什麼樣",
      "b": "螢幕：約 630 nm 與 530 nm <b>兩個尖峰</b>；鈉燈：589 nm <b>一根</b>。光譜完全不同。"
     },
     {
      "h": "Step 2 · 那為什麼看起來一樣",
      "b": "各自乘上 \\(\\bar x,\\bar y,\\bar z\\) 積分後得到的三刺激值剛好相同 → 眼睛收到的三個訊號相同。"
     },
     {
      "h": "Step 3 · 為什麼會這樣（數學）",
      "b": "只有 3 條方程式（X、Y、Z），光譜卻是連續函數（無限多點）→ 解不唯一，很多光譜可以配出同一顏色。"
     },
     {
      "h": "Step 4 · 它的名字與後果",
      "b": "同色異譜 metamerism。換光源或換觀察者就可能破功——這就是「店裡看跟太陽下看顏色不同」的原因。"
     }
    ],
    "ans": "光譜不同、三刺激值相同 → 同色異譜",
    "tip": "這題最愛考反向：不是「光譜相同才同色」，而是「三刺激值相同就同色」。"
   }
  ],
  "s4": [
   {
    "n": "例 4-1",
    "title": "讀 Munsell 標記 7.5R 6/8",
    "lv": 1,
    "tags": [
     "Munsell",
     "H V/C"
    ],
    "problem": "說明 7.5R 6/8 三個數字的意義，並指出這個色相在色環上的位置。",
    "steps": [
     {
      "h": "Step 1 · 順序 H V/C",
      "b": "色相 7.5R、明度 6、彩度 8"
     },
     {
      "h": "Step 2 · 色相位置",
      "b": "5R 是 R 的中心；7.5R 往 10R（YR 那一側）偏 → 紅色帶一點橘"
     },
     {
      "h": "Step 3 · 明度 6",
      "b": "理想白 10、理想黑 0（實用 1–9.5）→ 6 偏亮"
     },
     {
      "h": "Step 4 · 彩度 8",
      "b": "鮮豔但不到最濃（紅可到 /14）"
     }
    ],
    "ans": "H = 7.5R、V = 6、C = 8，色相在 5R 與 10R 之間偏 YR 側",
    "tip": "斜線後面只有彩度。若寫成「7.5R/6/8」也是同一個意思；寫成「R7.5 6/8」就錯。"
   },
   {
    "n": "例 4-2",
    "title": "NCS：S 2050-B20G 的三個數字",
    "lv": 2,
    "tags": [
     "NCS",
     "whiteness"
    ],
    "problem": "(a) 黑度、彩度、白度各多少？(b) 色相 B20G 是什麼意思？",
    "steps": [
     {
      "h": "Step 1 · 讀標記",
      "b": "S = 標準色票；20 = 黑度；50 = 彩度；B20G = 色相"
     },
     {
      "h": "Step 2 · 白度要自己減",
      "b": "\\(w=100-s-c=100-20-50=30\\)"
     },
     {
      "h": "Step 3 · 色相 B20G",
      "b": "從 B 往 G 的方向走，數字 20 代表帶 20% 的 G → 藍 80% 帶 20% 綠"
     },
     {
      "h": "Step 4 · 檢查",
      "b": "\\(20+50+30=100\\)：三個數字加起來一定是 100"
     }
    ],
    "ans": "黑 20、彩 50、白 30；色相為藍中帶約 20% 綠",
    "tip": "NCS 的數字順序是「黑度在前、彩度在後」，跟 Munsell 的「明度在前、彩度在後」不同，很容易被調包。"
   },
   {
    "n": "例 4-3",
    "title": "PCCS 標記與 tone",
    "lv": 2,
    "tags": [
     "PCCS",
     "tone"
    ],
    "problem": "(a) 2:R-4.5-9s 的三個數字各是什麼？(b) N-5 是什麼？(c) 什麼叫「同色調配色」？",
    "steps": [
     {
      "h": "Step 1 · 色相 2:R",
      "b": "PCCS 有 24 色相，編號 1:pR（帶紫紅）、2:R（紅）→ 2:R 是心理四原色之一的紅"
     },
     {
      "h": "Step 2 · 明度 4.5、彩度 9s",
      "b": "明度 17 階里的 4.5；彩度最高 9s → 9s 是純紅"
     },
     {
      "h": "Step 3 · N-5",
      "b": "N = 無彩色，5 = 明度 → 中灰"
     },
     {
      "h": "Step 4 · tone",
      "b": "tone 是「明度＋彩度」的複合概念（v 鮮豔、b 明亮、p 淺、lt 淡、d 暗、dk 深、g 灰、sf 柔、m 中）。同色調配色＝不同色相但落在同一個明度-彩度格子 → 視覺上協調。"
     }
    ],
    "ans": "(a) 色相 2:R、明度 4.5、彩度 9s（純紅）(b) 明度 5 的中灰 (c) 明度與彩度都落在同一 tone 的配色",
    "tip": "tone 是 PCCS 才有的概念，Munsell 與 NCS 沒有。這是 PCCS 最常被問的差異點。"
   }
  ],
  "s5": [
   {
    "n": "例 5-1",
    "title": "XYZ → xy",
    "lv": 1,
    "tags": [
     "色度座標"
    ],
    "problem": "某色 (X, Y, Z) = (40, 50, 60)，求 (x, y, z)。",
    "steps": [
     {
      "h": "Step 1 · 先求總和 S",
      "b": "\\(S=X+Y+Z=40+50+60=150\\)"
     },
     {
      "h": "Step 2 · 三個座標",
      "b": "\\(x=40/150=0.267,\\quad y=50/150=0.333,\\quad z=60/150=0.400\\)"
     },
     {
      "h": "Step 3 · 檢查",
      "b": "\\(0.267+0.333+0.400=1.000\\) ✓"
     }
    ],
    "ans": "(0.267, 0.333)，z = 0.400",
    "tip": "z 不用背公式：z = 1 − x − y。算完一定加總檢查一次，這題就能保分。"
   },
   {
    "n": "例 5-2",
    "title": "xyY → XYZ（反推）",
    "lv": 1,
    "tags": [
     "xyY",
     "反推"
    ],
    "problem": "已知 x = 0.30、y = 0.40、Y = 50，求 X、Y、Z。",
    "steps": [
     {
      "h": "Step 1 · 由 Y 與 y 換出 S",
      "b": "\\(y=Y/S\\Rightarrow S=Y/y=50/0.40=125\\)"
     },
     {
      "h": "Step 2 · 用 S 乘回比例",
      "b": "\\(X=xS=0.30\\times125=37.5\\)"
     },
     {
      "h": "Step 3 · Z 用 1−x−y",
      "b": "z = 1 − 0.30 − 0.40 = 0.30 → \\(Z=0.30\\times125=37.5\\)"
     }
    ],
    "ans": "X = 37.5、Y = 50、Z = 37.5",
    "tip": "記住「S = Y/y」是撬開這題的鑰匙：Y 是題目給的亮度，y 是比例，相除就是總量。這題在講義出現過類似型。"
   },
   {
    "n": "例 5-3",
    "title": "xy → u′v′",
    "lv": 2,
    "tags": [
     "u′v′"
    ],
    "problem": "把 (x, y) = (0.30, 0.40) 換成 u′v′。",
    "steps": [
     {
      "h": "Step 1 · 算分母",
      "b": "\\(d=-2x+12y+3=-0.6+4.8+3=7.2\\)"
     },
     {
      "h": "Step 2 · u′",
      "b": "\\(u'=4x/d=1.2/7.2=0.1667\\)"
     },
     {
      "h": "Step 3 · v′",
      "b": "\\(v'=9y/d=3.6/7.2=0.5000\\)"
     }
    ],
    "ans": "u′ = 0.167、v′ = 0.500",
    "tip": "分母是 12y 不是 12x，這是最常見的手滑。算完可用等能量白檢查：u′=4/19≈0.211、v′=9/19≈0.474。"
   },
   {
    "n": "例 5-4",
    "title": "黑體軌跡：哪個偏黃、哪個偏藍",
    "lv": 1,
    "tags": [
     "色溫",
     "黑體軌跡"
    ],
    "problem": "用講義附表判斷：3000 K → (0.4369, 0.4041)、6500 K → (0.3118, 0.3224)。(a) 哪個偏黃紅、哪個偏藍白？(b) 溫度上升時座標往哪個方向走？(c) 2500 K 跟 10000 K 哪個比較暖？",
    "steps": [
     {
      "h": "Step 1 · 讀座標",
      "b": "3000 K 的 x、y 都比 6500 K 大 → 座標圖上偏右（紅黃側）→ 偏黃紅"
     },
     {
      "h": "Step 2 · 6500 K",
      "b": "x = 0.31、y = 0.32 在圖的中央附近，就是日光白（D65 附近）"
     },
     {
      "h": "Step 3 · 趨勢",
      "b": "表上 1500 → 10000 K，x 從 0.586 掉到 0.276、y 從 0.393 掉到 0.284 → 溫度↑，兩者↓，往左下（藍白）移動"
     },
     {
      "h": "Step 4 · 暖度",
      "b": "2500 K 偏低色溫 → 暖黃；10000 K 高色溫 → 冷藍"
     }
    ],
    "ans": "(a) 3000 K 偏黃紅、6500 K 偏白 (b) 往左下（x、y 都變小）(c) 2500 K 較暖",
    "tip": "「色溫高＝看起來藍」直覺上很奇怪，因為烤鐵片越燒越藍白。記「數字高 = 藍白」。"
   },
   {
    "n": "例 5-5",
    "title": "主波長與色純度（在圖上量比例）",
    "lv": 3,
    "tags": [
     "λd",
     "purity"
    ],
    "problem": "白點 (x_n, y_n) = (0.31, 0.33)，樣本 (0.45, 0.37)，白點經過樣本點延伸交光譜軌跡於 (0.59, 0.41)（約落在 595 nm 附近）。求色純度 p_e，並說明主波長大約多少。",
    "steps": [
     {
      "h": "Step 1 · 先確認三點共線",
      "b": "斜率：\\((0.37-0.33)/(0.45-0.31)=0.04/0.14=0.286\\)；\\((0.41-0.33)/(0.59-0.31)=0.08/0.28=0.286\\) ✓ 共線"
     },
     {
      "h": "Step 2 · 用 x 算 purity",
      "b": "\\(p_e=\\dfrac{x-x_n}{x_\\lambda-x_n}=\\dfrac{0.45-0.31}{0.59-0.31}=\\dfrac{0.14}{0.28}=0.50\\)"
     },
     {
      "h": "Step 3 · 用 y 檢查",
      "b": "\\((0.37-0.33)/(0.41-0.33)=0.04/0.08=0.50\\) ✓ 兩軸都可以，結果要一樣"
     },
     {
      "h": "Step 4 · 主波長",
      "b": "交點 (0.59, 0.41) 在光譜軌跡的黃橘區，對照光譜軌跡大約 595 nm"
     }
    ],
    "ans": "色純度 50%；主波長約 595 nm（黃橘）",
    "tip": "p_e = 0 在白點、p_e = 1 在光譜軌跡。如果交點落在紫色邊界線上，就要寫「補色波長」並加負號。"
   }
  ],
  "s6": [
   {
    "n": "例 6-1",
    "title": "L*：Y/Yn = 0.2（中灰）",
    "lv": 1,
    "tags": [
     "L*",
     "立方根段"
    ],
    "problem": "某灰卡量到 Y = 20（參考白 Yn = 100），求 L*。",
    "steps": [
     {
      "h": "Step 1 · 算比例並判斷用哪一段",
      "b": "\\(Y/Y_n=20/100=0.2\\)；\\(0.2>0.008856\\) → 用立方根那一段"
     },
     {
      "h": "Step 2 · 取立方根",
      "b": "\\(f(0.2)=0.2^{1/3}=0.5848\\)"
     },
     {
      "h": "Step 3 · 代入 L*",
      "b": "\\(L^*=116\\times0.5848-16=67.84-16=51.8\\)"
     }
    ],
    "ans": "L* ≈ 51.8",
    "tip": "116 與 16 不用背來源，但一定要背公式。0.008856 是判斷兩段的門檻，判斷錯會算成 3.8 而不是 4.5 那一型。"
   },
   {
    "n": "例 6-2",
    "title": "L*：暗部要用線性段（Y/Yn = 0.005）",
    "lv": 2,
    "tags": [
     "L*",
     "0.008856",
     "7.787"
    ],
    "problem": "某深色樣本 Y = 0.5（Yn = 100），求 L*。",
    "steps": [
     {
      "h": "Step 1 · 算比例",
      "b": "\\(Y/Y_n=0.005<0.008856\\) → <b>線性段</b>：\\(f=7.787t+16/116\\)"
     },
     {
      "h": "Step 2 · 代線性段",
      "b": "\\(f=7.787\\times0.005+0.1379=0.0389+0.1379=0.1769\\)"
     },
     {
      "h": "Step 3 · 代 L*",
      "b": "\\(L^*=116\\times0.1769-16=20.52-16=4.5\\)"
     },
     {
      "h": "Step 4 · 對照：用錯段會多少",
      "b": "\\(0.005^{1/3}=0.1710\\to L^*=3.8\\)。<b>差 0.7</b>——暗部差 0.7 的 L* 已經看得出來。"
     }
    ],
    "ans": "L* ≈ 4.5",
    "tip": "題目故意給很小的 Y 就是在考你有沒有檢查門檻（0.008856）。沒檢查就掉陷阱。"
   },
   {
    "n": "例 6-3",
    "title": "完整算一組 L*a*b*（D65 白點）",
    "lv": 2,
    "tags": [
     "Lab",
     "a*",
     "b*"
    ],
    "problem": "參考白 D65（Xn, Yn, Zn）=(95.05, 100, 108.89)。某色 (X, Y, Z) = (47.52, 45, 32.67)。求 L*、a*、b*。",
    "steps": [
     {
      "h": "Step 1 · 三個比值",
      "b": "X/Xn = 0.50、Y/Yn = 0.45、Z/Zn = 0.30（都 > 0.008856 → 全用立方根）"
     },
     {
      "h": "Step 2 · 取立方根",
      "b": "\\(f_x=0.50^{1/3}=0.7937\\)、\\(f_y=0.45^{1/3}=0.7663\\)、\\(f_z=0.30^{1/3}=0.6694\\)"
     },
     {
      "h": "Step 3 · L*",
      "b": "\\(L^*=116\\times0.7663-16=72.9\\)"
     },
     {
      "h": "Step 4 · a* 與 b*",
      "b": "\\(a^*=500(f_x-f_y)=500\\times0.0274=13.7\\)（紅）<br>\\(b^*=200(f_y-f_z)=200\\times0.0969=19.4\\)（黃）"
     }
    ],
    "ans": "L* = 72.9、a* = 13.7、b* = 19.4 → 偏亮的橘黃色",
    "tip": "a* 用 fx − fy、b* 用 fy − fz，兩個都從 fy 出發往兩邊；符號錯通常就是這裡顛倒。"
   },
   {
    "n": "例 6-4",
    "title": "同一組顏色：ΔE*ab = 5，那 ΔE*94 是多少？",
    "lv": 3,
    "tags": [
     "ΔE94",
     "S_C",
     "S_H"
    ],
    "problem": "兩色 L*a*b* 分別是 (60, 20, 30) 與 (60, 23, 34)。(a) ΔE*ab？(b) 用 ΔE*94（C_s 取幾何平均）算大概多少？",
    "steps": [
     {
      "h": "Step 1 · ΔE*ab",
      "b": "\\(\\sqrt{0^2+3^2+4^2}=\\sqrt{25}=5\\)"
     },
     {
      "h": "Step 2 · 兩色彩度與 ΔC、ΔH",
      "b": "\\(C_1=\\sqrt{20^2+30^2}=36.1\\)；\\(C_2=\\sqrt{23^2+34^2}=41.0\\)<br>\\(\\Delta C=4.99\\)；\\(\\Delta H=\\sqrt{\\Delta E^2-\\Delta C^2}=\\sqrt{25-24.9}=0.26\\)"
     },
     {
      "h": "Step 3 · 權重 SC、SH（C_s = √(C₁C₂) = 38.5）",
      "b": "\\(S_C=1+0.045\\times38.5=2.73\\)；\\(S_H=1+0.015\\times38.5=1.58\\)"
     },
     {
      "h": "Step 4 · ΔE*94",
      "b": "\\(\\sqrt{(4.99/2.73)^2+(0.26/1.58)^2}=\\sqrt{3.34+0.03}=1.8\\)"
     }
    ],
    "ans": "(a) ΔE*ab = 5　(b) ΔE*94 ≈ 1.8（同一組顏色，數字差快 3 倍）",
    "tip": "高彩度色的色差在 ΔE94 會被壓小，因為人眼對高彩度不敏感，這就是 S_C、S_H 的用意。"
   },
   {
    "n": "例 6-5",
    "title": "Lab → LCh：把直角座標換成極座標",
    "lv": 1,
    "tags": [
     "LCh",
     "色相角"
    ],
    "problem": "(a) (L*, a*, b*) = (60, 20, 30) 的 C*ab 與 h_ab？(b) 講義例子 C = 43、h = 39°，跟 (a) 哪個更偏紅？",
    "steps": [
     {
      "h": "Step 1 · 彩度 C*",
      "b": "\\(C_{ab}^*=\\sqrt{20^2+30^2}=\\sqrt{1300}=36.1\\)"
     },
     {
      "h": "Step 2 · 色相角 h",
      "b": "\\(h_{ab}=\\tan^{-1}(30/20)=56.3^\\circ\\)"
     },
     {
      "h": "Step 3 · 角度方向",
      "b": "0° 是 +a*（紅）、90° 是 +b*（黃）；56° 是紅偏黃（橘）"
     },
     {
      "h": "Step 4 · 比大小",
      "b": "39° 比 56° 更靠近 0°（紅）→ 講義那個色比 (a) 更偏紅"
     }
    ],
    "ans": "(a) C* = 36.1、h = 56.3° (b) 39° 那個更偏紅",
    "tip": "LCh 沒有新空間：L 不變、C 是半徑、h 是角度。換算只需要學直角坐標轉極座標。"
   },
   {
    "n": "例 6-6",
    "title": "換參考白，Lab 跟著變",
    "lv": 2,
    "tags": [
     "參考白",
     "D50 / D65"
    ],
    "problem": "一個樣本 Z = 30，Y/Yn 固定 0.7。分別用 D65（Zn = 108.89）與 D50（Zn = 82.49）當參考白，b* 大概差多少？",
    "steps": [
     {
      "h": "Step 1 · 兩個 Z/Zn",
      "b": "D65：\\(30/108.89=0.2756\\)；D50：\\(30/82.49=0.3637\\)"
     },
     {
      "h": "Step 2 · 取立方根",
      "b": "\\(0.2756^{1/3}=0.6508\\)；\\(0.3637^{1/3}=0.7136\\)"
     },
     {
      "h": "Step 3 · fy 與 b*",
      "b": "\\(f_y=0.7^{1/3}=0.8879\\)<br>D65：\\(b^*=200(0.8879-0.6508)=+47.4\\)<br>D50：\\(b^*=200(0.8879-0.7136)=+34.9\\)"
     },
     {
      "h": "Step 4 · 結論",
      "b": "同一塊樣本，只因為參考白換了，b* 就差 12.5 → Lab 值一定要附「用了哪個參考白」"
     }
    ],
    "ans": "b* 差約 12.5（D65 的值比 D50 更黃）",
    "tip": "D65 參考白、D50 參考白、E 白點是講義反覆出現的三個。報 Lab 沒講參考白，等於沒寫單位。"
   }
  ],
  "s7": [
   {
    "n": "例 7-1",
    "title": "128 灰：8-bit → 線性 → XYZ",
    "lv": 2,
    "tags": [
     "gamma decode",
     "矩陣"
    ],
    "problem": "螢幕送 (R,G,B) = (128, 128, 128)。求線性值與 XYZ。",
    "steps": [
     {
      "h": "Step 1 · 正規化",
      "b": "\\(128/255=0.50196\\)"
     },
     {
      "h": "Step 2 · gamma decode",
      "b": "\\(\\left(\\dfrac{0.502+0.055}{1.055}\\right)^{2.4}=(0.5279)^{2.4}=0.2159\\)"
     },
     {
      "h": "Step 3 · 乘上矩陣（三列直接加總）",
      "b": "\\(X=0.2159\\times0.9505=0.2052\\)<br>\\(Y=0.2159\\times1.0000=0.2159\\)<br>\\(Z=0.2159\\times1.0890=0.2351\\)"
     },
     {
      "h": "Step 4 · 白點檢查",
      "b": "\\((0.2052, 0.2159, 0.2351)\\to x=0.3127,\\ y=0.3290\\)＝D65 ✓"
     }
    ],
    "ans": "線性值 0.216；XYZ = (0.205, 0.216, 0.235)",
    "tip": "「128 是 50% 亮度」是錯的，解碼後只有 21.6%。灰色的 X、Y、Z 剛好都落在 D65 白點上，這是最快的檢查法。"
   },
   {
    "n": "例 7-2",
    "title": "純紅 (255, 0, 0) 的色度座標",
    "lv": 1,
    "tags": [
     "sRGB",
     "原色",
     "xy"
    ],
    "problem": "螢幕送純紅 (255, 0, 0)，求 XYZ 與 (x, y)。",
    "steps": [
     {
      "h": "Step 1 · 正規化與解碼",
      "b": "R′ = 1 → R = 1；G = B = 0（0 與 1 兩者都是解碼後不動）"
     },
     {
      "h": "Step 2 · 矩陣乘積只留第一行",
      "b": "(X, Y, Z) = (0.4124, 0.2126, 0.0193)"
     },
     {
      "h": "Step 3 · 總和",
      "b": "S = 0.4124 + 0.2126 + 0.0193 = 0.6443"
     },
     {
      "h": "Step 4 · 色度座標",
      "b": "\\(x=0.4124/0.6443=0.640\\)；\\(y=0.2126/0.6443=0.330\\)"
     }
    ],
    "ans": "XYZ = (0.4124, 0.2126, 0.0193)；xy = (0.640, 0.330)（sRGB 紅頂點）",
    "tip": "三個 sRGB 原色頂點坐标：R(0.64, 0.33)、G(0.30, 0.60)、B(0.15, 0.06)。這三個數字＝色域的三角形，值得記。"
   },
   {
    "n": "例 7-3",
    "title": "純綠與純藍的頂點",
    "lv": 1,
    "tags": [
     "sRGB",
     "頂點"
    ],
    "problem": "用同一組矩陣求 (0,255,0) 與 (0,0,255) 的 xy。",
    "steps": [
     {
      "h": "Step 1 · 純綠取第二行",
      "b": "(X, Y, Z) = (0.3576, 0.7152, 0.1192)；S = 1.1920"
     },
     {
      "h": "Step 2 · 綠的 xy",
      "b": "\\(x=0.3576/1.1920=0.300\\)；\\(y=0.7152/1.1920=0.600\\)"
     },
     {
      "h": "Step 3 · 純藍取第三行",
      "b": "(X, Y, Z) = (0.1805, 0.0722, 0.9505)；S = 1.2032"
     },
     {
      "h": "Step 4 · 藍的 xy",
      "b": "\\(x=0.1805/1.2032=0.150\\)；\\(y=0.0722/1.2032=0.060\\)"
     }
    ],
    "ans": "綠 (0.30, 0.60)、藍 (0.15, 0.06)",
    "tip": "綠的 y（0.60）特別高，就是為什麼色域在綠色那片特別寬。三個點畫在 xy 圖上就是 sRGB 三角形。"
   },
   {
    "n": "例 7-4",
    "title": "反算：要達到 20% 亮度，要送多少 8-bit？",
    "lv": 2,
    "tags": [
     "gamma encode",
     "反算"
    ],
    "problem": "希望某通道的線性亮度 C = 0.20，求 sRGB 編碼值（0–1）與 8-bit 值。",
    "steps": [
     {
      "h": "Step 1 · 用解碼公式的反函數",
      "b": "\\(C'=1.055\\,C^{1/2.4}-0.055\\)（因為 C > 0.0031308）"
     },
     {
      "h": "Step 2 · 先開次方",
      "b": "\\(0.20^{1/2.4}=0.5114\\)"
     },
     {
      "h": "Step 3 · 代入",
      "b": "\\(C'=1.055\\times0.5114-0.055=0.4845\\)"
     },
     {
      "h": "Step 4 · 換成 8-bit",
      "b": "\\(0.4845\\times255\\approx124\\)"
     }
    ],
    "ans": "C′ ≈ 0.485，8-bit 約 124",
    "tip": "這題的另一種問法：「螢幕送 124，亮度是 20%」→ 兩邊都要會互相換。指數 1/2.4 是常見手誤點（有人寫 2.4）。"
   },
   {
    "n": "例 7-5",
    "title": "γ=2.2 的螢幕與 sRGB 曲線，差多少？",
    "lv": 2,
    "tags": [
     "gamma",
     "TRC"
    ],
    "problem": "訊號 0.5 時：(a) 純 γ=2.2 的輸出亮度？(b) sRGB 分段公式的輸出亮度？(c) 差多少？",
    "steps": [
     {
      "h": "Step 1 · γ=2.2",
      "b": "\\(0.5^{2.2}=0.2176\\)"
     },
     {
      "h": "Step 2 · sRGB 分段（0.5 > 0.04045 → 指數段）",
      "b": "\\(\\left(\\dfrac{0.5+0.055}{1.055}\\right)^{2.4}=(0.5261)^{2.4}=0.2140\\)"
     },
     {
      "h": "Step 3 · 比較",
      "b": "0.2176 與 0.2140，差 0.0036（約 1.7%）——中間調幾乎一樣"
     },
     {
      "h": "Step 4 · 差在暗部",
      "b": "訊號 0.02：γ=2.2 → 0.00019；sRGB 線性段 → 0.02/12.92 = 0.00155，差 8 倍。所以暗部必須用分段式"
     }
    ],
    "ans": "(a) 0.218 (b) 0.214 (c) 差 1.7%，但暗部差很多（分段線性段的用意）",
    "tip": "sRGB 不是純 2.2，是「接近 2.4 的指數 + 暗部線性段」。考題若問「sRGB 的 gamma 大約多少」→ 2.2～2.4 都算對，2.4 比較精確。"
   },
   {
    "n": "例 7-6",
    "title": "色域面積：sRGB 為什麼是 NTSC 的 72%",
    "lv": 2,
    "tags": [
     "色域",
     "面積"
    ],
    "problem": "sRGB 三個頂點 R(0.64, 0.33)、G(0.30, 0.60)、B(0.15, 0.06)。(a) 三角形面積？(b) NTSC 面積約 0.158，比值多少？",
    "steps": [
     {
      "h": "Step 1 · 面積公式",
      "b": "\\(A=\\tfrac12\\left|x_R(y_G-y_B)+x_G(y_B-y_R)+x_B(y_R-y_G)\\right|\\)"
     },
     {
      "h": "Step 2 · 逐項代入",
      "b": "\\(=0.5\\,|\\,0.64(0.60-0.06)+0.30(0.06-0.33)+0.15(0.33-0.60)\\,|\\)<br>\\(=0.5\\,|\\,0.3456-0.0810-0.0405\\,|=0.5\\times0.2241=0.112\\)"
     },
     {
      "h": "Step 3 · 跟 NTSC 比",
      "b": "\\(0.112/0.158=70.9\\%\\)"
     },
     {
      "h": "Step 4 · 意義",
      "b": "這就是規格表上「sRGB ≈ NTSC 72%」的來源"
     }
    ],
    "ans": "面積 0.112；比值 ≈ 71%",
    "tip": "面積比 ≠ 看起來的顏色數。色域大不代表比較好看，只代表「能顯示的顏色比較多」。"
   }
  ],
  "s8": [
   {
    "n": "例 8-1",
    "title": "三個情境，各是哪一種再現？",
    "lv": 1,
    "tags": [
     "再現目標"
    ],
    "problem": "(1) 印出來的樣張與螢幕，在 D50 燈箱下 XYZ 相同。(2) 同一張照片在螢幕跟印刷品上，各自的角度、亮度不同，看起來感覺一樣。(3) 攝影師把膚色調得比實際更紅潤。",
    "steps": [
     {
      "h": "Step 1 · (1) 同一觀測條件 + XYZ 相同",
      "b": "→ <b>色度學再現 Colorimetric</b>。注意沒有說光譜相同，所以不是光譜再現。"
     },
     {
      "h": "Step 2 · (2) 不同條件，各自看起來一樣",
      "b": "→ <b>等效再現 Equivalent</b>（跨媒體最常用）"
     },
     {
      "h": "Step 3 · (3) 不求相等、求好看",
      "b": "→ <b>偏好再現 Preferred</b>（記憶色：皮膚、天空、草綠）"
     }
    ],
    "ans": "(1) 色度學 (2) 等效 (3) 偏好",
    "tip": "記這三個判準：同條件 XYZ 相同 = 色度學；不同條件各自一樣 = 等效；故意加色 = 偏好。"
   },
   {
    "n": "例 8-2",
    "title": "為什麼逆向轉換沒有公式？",
    "lv": 2,
    "tags": [
     "色彩修正",
     "3D LUT"
    ],
    "problem": "正向（裝置 RGB → XYZ）有明確公式，為什麼逆向（XYZ → 裝置 RGB）要用查表？",
    "steps": [
     {
      "h": "Step 1 · 正向有公式",
      "b": "gamma decode + 3×3 矩陣，都有解析式、可微"
     },
     {
      "h": "Step 2 · 逆向卡在哪",
      "b": "反矩陣能解線性部分，但前面還隔了一層非線性（gamma），加上通道間有串擾（cross-talk），所以要解非線性方程"
     },
     {
      "h": "Step 3 · 非線性方程的問題",
      "b": "可能多解、也可能無解（XYZ 落在色域外就無解）"
     },
     {
      "h": "Step 4 · 實務做法",
      "b": "<b>3D LUT + 內插</b>（或反覆逼近）；色域外的先 gamut mapping。關係非線性時用多項式回歸比線性縮放好——這是講義原題答案"
     }
    ],
    "ans": "逆向是非線性方程，可能多解或無解 → 用 3D LUT + 內插 + gamut mapping",
    "tip": "「正向表、反向查」四個字記住就夠。考題問「用什麼方法做非線性色彩修正」→ 多項式回歸。"
   }
  ],
  "s9": [
   {
    "n": "例 9-1",
    "title": "CIE-277 的倍數怎麼用",
    "lv": 1,
    "tags": [
     "CIE-277",
     "老人照明"
    ],
    "problem": "年輕人在桌面上需要 100 lx。同樣的視覺作業，老人需要多少照度？如果環境很暗（年輕人只需 10 lx），老人需要多少？",
    "steps": [
     {
      "h": "Step 1 · 查倍數",
      "b": "CIE-277：100 lx → 2.6 倍；10 lx → 2.9 倍"
     },
     {
      "h": "Step 2 · 代入",
      "b": "\\(100\\times2.6=260\\ \\mathrm{lx}\\)；\\(10\\times2.9=29\\ \\mathrm{lx}\\)"
     },
     {
      "h": "Step 3 · 看趨勢",
      "b": "環境越暗，倍數越大（2.4 → 2.6 → 2.9）"
     }
    ],
    "ans": "260 lx；29 lx",
    "tip": "還有一個獨立條件：3000 K 燈下要 1.5 倍、5000 K 燈下要 2.0 倍。倍數與色溫是兩組不同的條件，不要混。"
   },
   {
    "n": "例 9-2",
    "title": "晚上該用高色溫還是低色溫？",
    "lv": 1,
    "tags": [
     "褪黑激素",
     "動態照明"
    ],
    "problem": "晚上 10 點在臥室，應該用 6500 K 還是 2700 K？用 SCN、褪黑激素、ipRGC 三個詞解釋。",
    "steps": [
     {
      "h": "Step 1 · 光打到哪",
      "b": "藍光（約 480 nm）打到視網膜的 ipRGC（melanopsin）"
     },
     {
      "h": "Step 2 · 訊號去哪",
      "b": "視網膜下視丘路徑 → 視交叉上核 SCN（主時鐘）"
     },
     {
      "h": "Step 3 · 生理反應",
      "b": "SCN 收到光訊號 → 交感抑制松果體 → <b>褪黑激素下降</b> → 清醒"
     },
     {
      "h": "Step 4 · 所以晚上選哪個",
      "b": "6500 K 藍光多 → 抑制褪黑激素 → 難睡；<b>2700 K 低色溫</b>藍光少 → 不壓 melatonin → 助眠。講義的動態時程 18:00–24:00 就是 1600 K → 3600 K"
     }
    ],
    "ans": "2700 K（低色溫）；藍光少才不會壓抑褪黑激素",
    "tip": "「晚上幫你睡得著的照明」關鍵字：低色溫、少藍光、促褪黑激素。反過來早上的高色溫是為了「喚醒」。"
   }
  ]
 }
};
