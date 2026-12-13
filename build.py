# -*- coding: utf-8 -*-
"""把 Python 內容輸出成前端用的 js/data.js（window.CE_DATA = {...}）"""
import json, os, sys, re

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from content_sections import S as SA
from content_sections_b import S as SB
from content_quiz import Q
from content_cards import CARDS

SECTIONS = SA + SB

# 檢查：id 不重複、quiz 的 sec 都存在
ids = [s["id"] for s in SECTIONS]
assert len(ids) == len(set(ids)), "section id 重複：%s" % ids
byid = set(ids)
bad = [q for q in Q if q["sec"] not in byid]
assert not bad, "題庫 sec 不存在：%s" % {q["sec"] for q in bad}

for i, q in enumerate(Q):
    q["id"] = "q%03d" % (i + 1)

LABEL = {s["id"]: (s["label"] + " " + s["title_zh"].split("：")[0].split("（")[0]).strip()
         for s in SECTIONS}
CARDS_OUT = []
for i, (front, back, secid) in enumerate(CARDS):
    CARDS_OUT.append({
        "id": "c%03d" % (i + 1),
        "cat": LABEL.get(secid, secid),
        "q": front,
        "a": back,
        "sec": secid,
    })

# 掃描控制字元 / 未轉義的 $ / 配對檢查
problems = []
for s in SECTIONS:
    for b in s["blocks"]:
        for key in ("html", "title", "text"):
            v = b.get(key)
            if not isinstance(v, str):
                continue
            for ch in v:
                if ord(ch) < 32 and ch not in "\n":
                    problems.append((s["id"], key, "control char U+%04X" % ord(ch)))
            if v.count("$") % 2:
                problems.append((s["id"], key, "未成對的 $"))
            _open = v.count("\\[") - v.count("\\\\[")     # 扣掉 LaTeX 換行 \\[6pt]
            _close = v.count("\\]") - v.count("\\\\]")
            if _open != _close:
                problems.append((s["id"], key, "\\[ 與 \\] 數量不符"))

for q in Q:
    for key in ("q", "why"):
        v = q.get(key, "")
        for ch in v:
            if ord(ch) < 32 and ch not in "\n":
                problems.append((q["id"], key, "control char U+%04X" % ord(ch)))

data = {
    "meta": {
        "title": "色彩工程學 · 期末衝刺",
        "subtitle": "1151 COLOR ENGINEERING（光電二合）｜Ch1 光度學 → Ch3 色彩度量 · 色差 · 顯示器",
        "exam": "12/15（二）13:20 筆試 · 帶計算機 · 禁手機與講義 · 選擇題 ≥60%",
        "updated": "2026-12-13",
    },
    "sections": SECTIONS,
    "quiz": Q,
    "cards": CARDS_OUT,
}

out = os.path.join(HERE, "js", "data.js")
os.makedirs(os.path.dirname(out), exist_ok=True)
tmp = out + ".tmp"
with open(tmp, "w", encoding="utf-8") as fh:
    fh.write("// 由 build.py 自動產生，請勿手改\nwindow.CE_DATA = ")
    json.dump(data, fh, ensure_ascii=False, indent=1)
    fh.write(";\n")
os.replace(tmp, out)

# 快取破壞：把 index.html 的 ?v=N 換成檔案最新 mtime（Chrome 對 file:// 也會吃快取）
import glob
idx = os.path.join(HERE, "index.html")
if os.path.exists(idx):
    files = glob.glob(os.path.join(HERE, "js", "*.js")) + [os.path.join(HERE, "assets", "style.css")]
    ver = str(int(max(os.path.getmtime(f) for f in files if os.path.exists(f))))
    html = open(idx, encoding="utf-8").read()
    html2 = re.sub(r"\?v=\d+", "?v=" + ver, html)
    if html2 != html:
        open(idx, "w", encoding="utf-8").write(html2)
    print("cache-bust version:", ver)

print("sections: %d | quiz: %d | cards: %d | bytes: %d"
      % (len(SECTIONS), len(Q), len(CARDS_OUT), os.path.getsize(out)))
if problems:
    print("!! 警告 %d 筆：" % len(problems))
    for p in problems[:20]:
        print("   ", p)
else:
    print("content lint: OK")
