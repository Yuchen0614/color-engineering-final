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
 ]
};
