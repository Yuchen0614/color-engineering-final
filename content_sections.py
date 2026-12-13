# -*- coding: utf-8 -*-
"""色彩工程學 期末複習站 — 課程內容（sections）

區塊 type：h3 / p / list / note / table / def / thm / ex / warn / prac / key
數學：行內 \( ... \)，獨立 \[ ... \]
"""

S = []

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "intro",
    "label": "00",
    "title_zh": "考試資訊與使用方式",
    "title_en": "Exam Logistics · How to use this site",
    "blocks": [
        {"type": "key", "title": "期末考（iLearn 公告原文）", "html":
         '<ul>'
         '<li><b>時間：12/15（二）下午 1:20 開始</b>，筆試。</li>'
         '<li><b>要帶計算機</b>；<b>不能用手機</b>；<b>不能帶講義</b>（考場不開書）。</li>'
         '<li><b>選擇題至少 60%</b>（老師原文：「選擇題少 60%」），其餘為計算／問答。</li>'
         '<li>12/8、12/22 是<b>期末報告</b>時間，與筆試分開。</li>'
         '<li>11/24、12/1 不上課，就是留給你準備的時間。</li>'
         '</ul>'
         '<p style="margin:8px 0 0">推論（非公告明文）：這門課<b>沒有期中考</b>，只有期末考，'
         '所以範圍是<b>整學期 CH1～CH3 全部</b>，不是只有 11/10 之後的 CH3。</p>'},
        {"type": "p", "html":
         "期末考選擇題佔六成以上，代表<b>觀念辨認題</b>（哪個公式／哪種體系／哪個現象）比長篇推導更值錢。"
         "老師每一份講義裡都埋了 1～2 題「Quick Question」，那種句型就是考題的長相："
         "英文問句 + 中英對照選項。本站把<b>講義裡出現過的每一題</b>都收進題庫了。"},
        {"type": "warn", "title": "拿 70 / 80 分的策略差異", "html":
         '<ul>'
         '<li><b>保 70</b>：把 CH3-1～CH3-3 的<b>名詞與現象</b>背熟（加法／減法混色、三刺激值、'
         '色度圖三個邊界、同色異譜、Munsell／NCS 標記法），這部分幾乎全是選擇題。</li>'
         '<li><b>衝 80</b>：加算<b>四種計算</b>——光度學四大量換算、xyY 座標、L*a*b* 與 ΔE、'
         'sRGB→XYZ 三步驟。這些一題 5～10 分，會算就拉開差距。</li>'
         '<li>CH1（光度學）與 CH3-3／CH3-4（色度學）是<b>唯二有公式</b>的章節，也是唯一能靠練習'
         '拿滿分的地方；CH2（眼睛解剖）純記憶，用零碎時間看圖。</li>'
         '</ul>'},
        {"type": "h3", "text": "建議的三天讀法"},
        {"type": "list", "html":
         '<ol>'
         '<li><b>第 1 天</b>：§1 光度學 → §3 色彩理論 → 做題庫（只挑這三章的題）。'
         '<b>動手玩「光度實驗室」與「混色實驗室」</b>，把公式變成畫面。</li>'
         '<li><b>第 2 天</b>：§5 色度圖 → §6 Lab／ΔE → §7 sRGB。'
         '這三節全部有計算，<b>每一題都在紙上算一次</b>，別只看懂。</li>'
         '<li><b>第 3 天（考前一天）</b>：§4 色彩體系 + §2 眼睛 + §8 再現／色覺障礙（背多分），'
         '然後做一次 30 題綜合測驗，錯題本練到全對，最後掃 §附錄 A 公式表。</li>'
         '</ol>'},
        {"type": "note", "html":
         "本站所有內容都出自你 iLearn 上的 9 份講義（CH1-1、CH1-2／1013、CH2、CH3-1～CH3-5、"
         "智慧健康照明、中文講義參考）。標「×」的段落是老師講義沒寫、但考試很可能延伸的補充，"
         "可以最後再看。"},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s1",
    "label": "§1",
    "title_zh": "光的本質與輻射度／光度學",
    "title_en": "Light · Radiometry & Photometry（CH1-1、CH1-2）",
    "blocks": [
        {"type": "def", "title": "三個核心分野", "html":
         '<table><tbody>'
         '<tr><th>分類</th><th>在問什麼</th><th>單位／依據</th></tr>'
         '<tr><td>輻射度量 Radiometry</td><td>客觀上有<b>多少能量</b>（絕對功率）</td><td>W、W/m²、W/sr…</td></tr>'
         '<tr><td>光度測定 Photometry</td><td>人眼<b>看起來多亮</b>（乘上 \(V(\\lambda)\) 加權）</td><td>lm、cd、lx、nit</td></tr>'
         '<tr><td>光譜測定 Spectrometry</td><td>能量<b>分布在哪些波長</b></td><td>nm、頻譜曲線</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">記法：<b>Radiometry 管物理、Photometry 管眼睛。</b>'
         '同一個 LED，輻射功率 1 W 但可能只有 0.1 W 落在可見光、其中又只有一部分被眼睛「當成亮的」。</p>'},
        {"type": "p", "html":
         "可見光範圍 <b>380 nm ～ 780 nm</b>（講義寫 380–780；很多書寫 400–700）。"
         "光速 \\(c_0 = 299{,}792{,}458\\ \\mathrm{m/s} \\approx 3\\times10^8\\ \\mathrm{m/s}\\)，"
         "換算好用：\\(30\\ \\mathrm{cm/ns}\\)。光子能量"},
        {"type": "div", "html":
         '<p>\\[E = \\frac{hc}{\\lambda}\\]</p>'
         '<p>波長越短、能量越高 → 這就是為什麼<b>紫外光會傷眼、紅外光只會熱</b>。</p>'},
        {"type": "list", "html":
         '<ul>'
         '<li><b>瑞利散射</b>（Rayleigh）：短波長散射強（\\(\\propto 1/\\lambda^4\\)）→ 天空藍、夕陽紅。</li>'
         '<li><b>薄膜干涉</b>：肥皂泡、油膜的彩色。</li>'
         '<li><b>螢光</b>：吸收短波長、放出長波長 → 螢光咖哩飯、螢光筆。</li>'
         '<li><b>吸收／穿透／反射／散射</b>：光與介質互動的四種基本行為，決定了物體的「物體色」。</li>'
         '</ul>'},
        {"type": "h3", "text": "四個一定要分清楚的量"},
        {"type": "table", "html":
         '<table><thead><tr><th>量</th><th>中文</th><th>定義</th><th>符號／單位</th><th>生活例</th></tr></thead><tbody>'
         '<tr><td>Luminous flux</td><td>光通量</td><td>光源「總共」發出的光，單位時間的能量（經 \(V(\\lambda)\) 加權）</td>'
         '<td>\\(\\Phi\\)／lm（流明）</td><td>燈泡包裝上的 800 lm</td></tr>'
         '<tr><td>Luminous intensity</td><td>光強度</td><td>「某個方向」單位立體角內的光通量 \\(I=d\\Phi/d\\omega\\)</td>'
         '<td>\\(I\\)／cd（燭光）</td><td>手電筒的聚光能力</td></tr>'
         '<tr><td>Illuminance</td><td>照度</td><td>「被打到的表面」單位面積收到的光通量 \\(E=d\\Phi/dA\\)</td>'
         '<td>\\(E\\)／lx（勒克斯 = lm/m²）</td><td>桌面夠不夠亮（看書 500 lx）</td></tr>'
         '<tr><td>Luminance</td><td>輝度（亮度）</td><td>「表面看出去」單位投影面積、單位立體角的光通量</td>'
         '<td>\\(L\\)／nit = cd/m²</td><td>螢幕刺不刺眼（手機 500 nit）</td></tr>'
         '</tbody></table>'},
        {"type": "warn", "title": "最常考的兩組混淆", "html":
         '<ul>'
         '<li><b>Illuminance（照度 E，被照面）vs Luminance（輝度 L，發光面）。</b>'
         '桌面是「照度」，燈管／螢幕表面是「輝度」。單位：lx 屬於照度、nit 屬於輝度。</li>'
         '<li><b>Radiant flux（W）vs Luminous flux（lm）。</b>100 W 紅外光打在人眼上<b>看不到</b>；'
         '1 W 紅光卻看得到 → 所以「亮不亮」不能用 W 判斷，要用 lm。</li>'
         '</ul>'},
        {"type": "h3", "text": "立體角與「點光源到底發多少光」"},
        {"type": "p", "html":
         "立體角 \\(\\Omega\\) 的單位是球面度 sr，整顆球是 \\(4\\pi\\ \\mathrm{sr}\\)。"
         "一個半角 \\(\\alpha\\) 的圓錐張開的立體角："},
        {"type": "div", "html":
         '<p>\\[\\Omega = 2\\pi(1-\\cos\\alpha) \\qquad\\Rightarrow\\qquad '
         '\\Phi = I\\cdot 2\\pi(1-\\cos\\alpha)\\]</p>'
         '<p>整顆球（\\(\\alpha = 180^\\circ\\)）時 \\(\\Phi = I\\cdot 4\\pi = 12.57\\,I\\)。</p>'},
        {"type": "ex", "title": "必背的換算例", "html":
         '<p>某燈泡在每個方向的強度都是 100 cd，求總光通量。</p>'
         '<p>\\[\\Phi = I \\times 4\\pi = 100 \\times 12.57 \\approx 1257\\ \\mathrm{lm}\\]</p>'
         '<p>若只算 120° 光束角（\\(\\alpha = 60^\\circ\\)）：'
         '\\(\\Phi = 100 \\times 2\\pi(1-\\cos 60^\\circ) = 100 \\times 2\\pi \\times 0.5 \\approx 314\\ \\mathrm{lm}\\)。</p>'},
        {"type": "h3", "text": "三個照明傳遞公式（會算就贏一半）"},
        {"type": "def", "title": "① 平方反比定律", "html":
         '<p>\\[E = \\frac{I\\cos\\theta}{d^2}\\]</p>'
         '<p>照度與<b>距離平方</b>成反比，\\(\\cos\\theta\\) 修正斜射。前提：點光源、距離遠大於光源尺寸'
         '（\\(l < d/10\\) 時誤差 1%）。</p>'},
        {"type": "def", "title": "② 朗伯光源 Lambertian source", "html":
         '<p>定義：<b>各方向輝度 L 相同</b>的表面。因為投影面積變小，所以光強度必須跟著變：</p>'
         '<p>\\[I(\\theta) = I_0\\cos\\theta \\qquad L = \\frac{I(\\theta)}{A\\cos\\theta} = \\frac{I_0}{A}\\ (\\text{定值})\\]</p>'
         '<p>半球總光通量：\\(\\Phi = \\pi I_0 = \\pi L A\\)。從一點看小面積朗伯光源的照度：</p>'
         '<p>\\[E_\\theta = E_0\\cos^4\\theta,\\qquad E_0 = L_0\\frac{A_1}{D^2}\\]</p>'
         '<p>那個 \\(\\cos^4\\) 是「一個 \\(\\cos\\) 來自距離、一個來自斜射、一個來自投影面積、'
         '一個來自光源本身也是朗伯」的結果，老師特別愛考它跟 \\(\\cos^3\\theta\\) 的差別。</p>'},
        {"type": "warn", "title": "Isotropic vs Lambertian 一句話分辨", "html":
         '<p><b>Isotropic（各向同性）</b>＝每個方向的<b>光強度 I</b> 相同（遠方的星星）。<br>'
         '<b>Lambertian（朗伯）</b>＝每個方向的<b>輝度 L</b> 相同（霧面紙、粗糙表面、很多 LED）。</p>'
         '<p>所以朗伯光源的 I 隨角度掉、L 不掉；各向同性光源的 I 不掉、L 會變。</p>'},
        {"type": "def", "title": "③ 積分球為什麼能量總光通量", "html":
         '<p>球面上任兩小塊 \\(dA_1, dA_2\\) 的連線與法線夾角相同（\\(\\theta_1=\\theta_2\\)），'
         '弦長 \\(d = 2r\\cos\\theta\\)，代入後 \\(\\theta\\) 完全消掉：</p>'
         '<p>\\[dE = \\frac{L\\,dA_1}{4r^2}\\quad(\\text{與角度無關})\\]</p>'
         '<p>→ 牆上的讀值只跟「總共打進去多少光」有關，所以積分球量得到總光通量，'
         '不管你燈具往哪個方向發光。</p>'},
        {"type": "h3", "text": "發光效率（Luminous efficacy）"},
        {"type": "p", "html":
         "\\(683\\ \\mathrm{lm/W}\\) 是 <b>555 nm 單色光的理論上限</b>（明視覺峰值 \\(V(555)=1\\)）。"
         "白光因為包含很多 \\(V(\\lambda)\\) 較低的波長，效率一定低於 683。"
         "這個 683 也是光通量積分的係數："},
        {"type": "div", "html":
         '<p>\\[\\Phi_v = 683\\int_{380}^{780}\\Phi_\\lambda(\\lambda)\\,V(\\lambda)\\,d\\lambda\\ \\ (\\mathrm{lm})\\]</p>'},
        {"type": "key", "title": "明視覺 vs 暗視覺（兩個峰值都要記）", "html":
         '<p>光度學的 <b>V(λ)</b> 是<b>明視覺（photopic）</b>曲線，峰值 <b>555 nm</b>；'
         '暗視覺（scotopic）另有一條 <b>V′(λ)</b>，峰值往藍移到大約 <b>507 nm</b>（稱為 '
         '<b>Purkinje shift</b>）。這就是為什麼入夜後「紅花看起來變黑、藍花反而亮」。'
         '考試若問「暗視覺最敏感的波長」→ 507 nm，不是 555 nm。</p>'},

        {"type": "warn", "html":
         '<p><b>Wall-plug efficiency（插座效率）</b>才是把「輸入電功率」算進去（lm/W 的 W 是電功率）。'
         '燈泡瓦數 ≠ 亮度：10 W LED 可能比 60 W 白熾燈還亮。考題問「燈泡瓦數可直接判斷亮度嗎」→ 不行。</p>'},
        {"type": "prac", "title": "隨堂三題（答案在解說）", "html":
         '<ol>'
         '<li>100 W 紅外光 vs 1 W 紅光，哪個「看起來」較亮？</li>'
         '<li>1 W 藍光、1 W 綠光、1 W 紅光，哪個最亮？</li>'
         '<li>某點光源 500 cd 垂直照在 2 m 外的桌面，照度多少？移到 3 m 呢？</li>'
         '</ol>'
         '<p style="margin-top:8px"><b>答：</b>①1 W 紅光（紅外光 \\(V\\approx 0\\)）；'
         '②綠光（\\(V\\) 在 555 nm 最大）；③\\(500/4=125\\ \\mathrm{lx}\\)，'
         '\\(500/9\\approx 55.6\\ \\mathrm{lx}\\)。</p>'},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s2",
    "label": "§2",
    "title_zh": "色覺與人眼構造",
    "title_en": "Color Vision & The Eye（CH2）",
    "blocks": [
        {"type": "p", "html":
         "CH2 幾乎沒有計算，全是名詞與數字，是<b>最好拿分的一章</b>。建議用「三套理論 + 一顆眼球 + 兩種適應」的骨架記。"},
        {"type": "h3", "text": "三套色覺理論（必考比較）"},
        {"type": "table", "html":
         '<table><thead><tr><th>理論</th><th>提出者／年代</th><th>主張</th><th>一句話</th></tr></thead><tbody>'
         '<tr><td>三原色說<br>Trichromatic theory</td><td>Young 1802 提出、Helmholtz 1849 量化</td>'
         '<td>視網膜有三種受光器（R、G、B 錐狀細胞），色覺＝三者應答的組合</td>'
         '<td>「紅光只叫醒 R，黃光同時叫醒 R+G」</td></tr>'
         '<tr><td>對立色說<br>Opponent-colors theory</td><td>Hering 1878</td>'
         '<td>三組對立受器：<b>R–G、Y–B、W–K（白–黑）</b>；基本色是 RGYB 四色（故稱四色說）</td>'
         '<td>「沒有帶綠味的紅」→ 紅綠不能同時存在</td></tr>'
         '<tr><td>階段說<br>Stage theory</td><td>Adams、Goth 等</td>'
         '<td>視網膜<b>初期是三色應答</b>，<b>後期轉換成對立色應答</b>再送進大腦</td>'
         '<td>「先三色、後對立」＝把前兩說串起來</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">考題常見陷阱：問「對立色說的基本色有幾種」→ <b>4 種</b>（R、G、Y、B），'
         '但受器是 <b>3 組</b>（R–G、Y–B、W–K）。</p>'},
        {"type": "h3", "text": "視覺細胞：數字要記"},
        {"type": "list", "html":
         '<ul>'
         '<li><b>錐狀細胞 cone</b>：約 <b>700 萬</b>個，3 種（R／G／B 或 L／M／S），負責<b>明視覺與色覺</b>。</li>'
         '<li><b>桿狀細胞 rod</b>：約 <b>1 億</b>個，負責<b>暗視覺</b>，<b>無色覺</b>、形態覺也差。</li>'
         '<li>視網膜厚度約 <b>0.3 mm</b>；眼球直徑約 <b>24 mm</b>（比成相機）。</li>'
         '<li><b>中央窩 fovea</b>（在黃斑上）：全部是錐狀細胞 → 視覺最敏銳、色覺最強。</li>'
         '<li><b>視盤／盲點</b>：視神經出口，沒有感光細胞 → 完全感覺不到光。</li>'
         '</ul>'},
        {"type": "table", "html":
         '<table><thead><tr><th>構造</th><th>折射率</th><th>功能／考點</th></tr></thead><tbody>'
         '<tr><td>角膜 cornea</td><td><b>1.376</b></td><td>眼球前 1/6、透明無血管；<b>主要屈光面</b>（前曲率 7.7 mm）；'
         '不平滑 → 散光</td></tr>'
         '<tr><td>鞏膜 sclera</td><td>—</td><td>白色不透明，維持形狀、保護；與角膜交界叫<b>輪部 limbus</b></td></tr>'
         '<tr><td>虹膜 iris</td><td>—</td><td>環狀肌（<b>副交感</b>，強光→縮瞳）／放射肌（<b>交感</b>，暗處→放大）</td></tr>'
         '<tr><td>睫狀體 ciliary body</td><td>—</td><td>睫狀肌：<b>交感→鬆弛→水晶體變薄→看遠</b>；'
         '<b>副交感→收縮→變厚→看近</b></td></tr>'
         '<tr><td>脈絡膜 choroid</td><td>—</td><td>供給視網膜營養、<b>吸收雜散光</b>避免眼內反射</td></tr>'
         '<tr><td>房水 aqueous humor</td><td><b>1.336</b></td><td>睫狀突分泌、許萊姆氏管排出；維持眼壓</td></tr>'
         '<tr><td>水晶體 lens</td><td><b>1.4085</b></td><td>雙凸、可調焦，眼球主要<b>調視</b>元件</td></tr>'
         '<tr><td>玻璃體 vitreous humor</td><td><b>1.335</b></td><td>佔眼球 <b>80%</b> 體積；眼內壓 10–21 mmHg</td></tr>'
         '</tbody></table>'},
        {"type": "h3", "text": "明適應與暗適應（時間數字會考）"},
        {"type": "table", "html":
         '<table><thead><tr><th></th><th>暗適應 dark adaptation</th><th>明適應 light adaptation</th></tr></thead><tbody>'
         '<tr><td>情境</td><td>明→暗（進電影院）</td><td>暗→明（走出戶外）</td></tr>'
         '<tr><td>機制</td><td>桿狀細胞色素被漂白，閾值下降需要時間</td><td>桿狀細胞過曝、錐狀細胞還沒接手 → 畏光</td></tr>'
         '<tr><td>時間</td><td><b>約 30 分鐘</b>恢復、<b>約 1 小時</b>到極值</td><td><b>40 秒～1 分鐘</b></td></tr>'
         '<tr><td>結果</td><td>看得到但<b>沒有色覺</b>、視力差</td><td>恢復正常視覺；光越強需要越久</td></tr>'
         '</tbody></table>'},
        {"type": "warn", "title": "常見錯法", "html":
         '<ul>'
         '<li>把「暗適應」的時間寫成幾秒。<b>30 分鐘 / 1 小時</b>才是正解。</li>'
         '<li>說桿狀細胞「能看到顏色」→ 錯，桿狀只給亮度，所以<b>昏暗下無色覺</b>。</li>'
         '<li>把中央窩講成「桿狀最多」→ 相反，中央窩<b>全是錐狀</b>。</li>'
         '</ul>'},
        {"type": "p", "html":
         "其他可能出題的小點：<b>視野 FOV</b>（中央視野 vs 周邊視野，周邊對光變化敏感但清晰度差）、"
         "<b>光學錯覺</b>（同一灰階因背景不同看起來不同 → 說明「顏色是大腦的解釋，不是光的物理量」，"
         "這句常拿來當 CH3 的開場）。"},
    ]
})

# ─────────────────────────────────────────────────────────────
S.append({
    "id": "s3",
    "label": "§3",
    "title_zh": "色彩理論、混色與三刺激值",
    "title_en": "Fundamentals of Color Theory（CH3-1）",
    "blocks": [
        {"type": "def", "title": "顏色形成的三要素", "html":
         '<p><b>物體（反射率）＋ 光源（頻譜）＋ 視覺系統（眼＋腦）</b>。三者缺一就沒有顏色。'
         '所以「這件衣服是什麼顏色」這個問題本身不完整——要指定光源與觀察者。</p>'},
        {"type": "h3", "text": "歷史：三個人物必記"},
        {"type": "table", "html":
         '<table><thead><tr><th>人物</th><th>貢獻</th><th>考點</th></tr></thead><tbody>'
         '<tr><td>Newton 牛頓</td><td>稜鏡分光（1666）、<i>Opticks</i>（1704）；主張光是<b>粒子</b>、'
         '白光由七色光<b>混合</b>而成</td><td>「白光不是最單純，而是所有色光的組合」</td></tr>'
         '<tr><td>Goethe 歌德</td><td><i>Theory of Colours</i>（色彩論）：<b>重視色彩心理作用</b>、'
         '六色環、明暗／黑白對比、補色的相反性（正／負、暖／冷、前進／後退）</td>'
         '<td>他透過稜鏡看白牆<b>沒看到七色</b> → 與牛頓的爭論點</td></tr>'
         '<tr><td>Maxwell 馬克士威</td><td>1861/5/17 在英國皇家學會展示<b>世界第一張彩色照片</b>'
         '（三色疊加的加法混色證明）</td><td>「彩色攝影／三原色的實證」</td></tr>'
         '</tbody></table>'},
        {"type": "h3", "text": "加法混色 vs 減法混色（最核心的比較）"},
        {"type": "table", "html":
         '<table><thead><tr><th></th><th>加法混色 Additive</th><th>減法混色 Subtractive</th></tr></thead><tbody>'
         '<tr><td>三原色</td><td><b>R、G、B</b>（色光三原色）</td><td><b>C、M、Y</b>（色料三原色）</td></tr>'
         '<tr><td>原理</td><td>光<b>相加</b>：越多越亮，全加＝白</td><td>顏料<b>吸收</b>：越多越暗，全加＝黑（理論）</td></tr>'
         '<tr><td>二次色</td><td>R+G=Y、G+B=C、R+B=M</td><td>C+M=B、C+Y=G、M+Y=R</td></tr>'
         '<tr><td>裝置</td><td>投影機、LED、螢幕、CRT</td><td>印刷（四色網點 CMY<b>K</b>）、油漆、水彩</td></tr>'
         '<tr><td>並置混色</td><td>像素並排，視網膜整合（真並置）</td><td>網點並排，油墨疊印（<b>擬並置</b>）</td></tr>'
         '</tbody></table>'
         '<p style="margin:8px 0 0">記法：<b>加法三原色 = 減法二次色</b>。R↔C、G↔M、B↔Y 互為補色，'
         '補色相加＝白（光）或黑（料）。</p>'},
        {"type": "h3", "text": "表色的用語（名詞題）"},
        {"type": "list", "html":
         '<ul>'
         '<li><b>色刺激 color stimulus</b>：進入眼睛、引起色感覺的光。</li>'
         '<li><b>物體色 object color</b>：分<b>表面色</b>（反射）與<b>穿透色</b>（透射，如濾鏡）。</li>'
         '<li><b>光源色 light-source color</b>：光源自己發出的顏色（霓虹燈、LED）。</li>'
         '<li><b>開口色 aperture color</b>：透過小孔看藍天，分不清是物體色還是光源色。</li>'
         '<li><b>有彩色 chromatic</b>／<b>無彩色 achromatic</b>（黑灰白，只有明度）。</li>'
         '<li><b>表色 color specification</b>：用數值定量表示顏色；其數值叫<b>表色值</b>；'
         '整套規則構成<b>表色系統／色度系統 color system</b>。</li>'
         '</ul>'},
        {"type": "h3", "text": "三刺激值的兩條路：錐狀細胞 vs 配色函數"},
        {"type": "p", "html":
         "第一條路是<b>生理</b>：三種錐狀細胞的頻譜感度 \\(l(\\lambda), m(\\lambda), s(\\lambda)\\)，"
         "與色刺激 \\(P(\\lambda)\\) 卷積得到 L、M、S："},
        {"type": "div", "html":
         '<p>\\[L=\\int_{vis} P(\\lambda)\\,l(\\lambda)\\,d\\lambda,\\quad '
         'M=\\int_{vis} P(\\lambda)\\,m(\\lambda)\\,d\\lambda,\\quad '
         'S=\\int_{vis} P(\\lambda)\\,s(\\lambda)\\,d\\lambda\\]</p>'},
        {"type": "p", "html":
         "第二條路是<b>心理物理</b>（實務上用這條）：用三個原刺激 \\([R],[G],[B]\\) 去「配」出同色，"
         "混合量 R、G、B 就是三刺激值："},
        {"type": "div", "html":
         '<p>\\[[F] = R[R] + G[G] + B[B]\\quad\\text{（色彩方程式 color equation）}\\]</p>'
         '<p>\\[R=\\int_{vis} P(\\lambda)\\,\\bar r(\\lambda)\\,d\\lambda,\\quad '
         'G=\\int_{vis} P(\\lambda)\\,\\bar g(\\lambda)\\,d\\lambda,\\quad '
         'B=\\int_{vis} P(\\lambda)\\,\\bar b(\\lambda)\\,d\\lambda\\]</p>'},
        {"type": "warn", "title": "這兩個最容易搞混", "html":
         '<ul>'
         '<li><b>基本頻譜感度 \\(l,m,s\\)</b>＝錐狀細胞真正的感光曲線（生理）。</li>'
         '<li><b>配色函數 \\(\\bar r,\\bar g,\\bar b\\)（或 CIE 的 \\(\\bar x,\\bar y,\\bar z\\)）</b>'
         '＝等色實驗「配」出來的曲線（心理物理）。<b>兩組數據不相等</b>，但可互相線性轉換（矩陣 A）。</li>'
         '<li>單色光的配色係數會出現<b>負值</b>——因為有些單色光無法用 R、G、B 相加配出，'
         '必須把原刺激加到待測側（這就是後來 CIE 改用虛構原刺激 X、Y、Z 的原因）。</li>'
         '</ul>'},
        {"type": "h3", "text": "色彩三屬性與表色方式"},
        {"type": "list", "html":
         '<ul>'
         '<li><b>色相 Hue</b>：顏色的種類（紅黃綠藍紫）。</li>'
         '<li><b>明度 Value / Lightness</b>：亮暗。</li>'
         '<li><b>彩度 Chroma / Saturation</b>：鮮豔程度（與灰色的距離）。</li>'
         '</ul>'
         '<p>表色方式有三類：①<b>數值化</b>（三刺激值、Lab）②<b>色票／色立體</b>（Munsell、PCCS）'
         '③<b>色名</b>（慣用色名「膚色、桃色」；系統色名「帶濃厚藍味的紫」）。'
         '色名好懂但<b>不利數值計算</b>；色票準確但<b>張數有限</b>。</p>'},
        {"type": "key", "title": "CIE 是什麼", "html":
         '<p><b>CIE＝Commission Internationale de l’Éclairage（國際照明委員會）</b>，'
         '制定 CIE 色度空間與表色系統。台灣的對口是 <b>CIE-Taiwan</b>（台灣照明委員會）。'
         '這個全名很愛考填空。</p>'},
    ]
})
