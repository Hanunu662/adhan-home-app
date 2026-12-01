#!/usr/bin/env python3
"""Compare two independent digital copies of the King Fahd Complex (KFGQPC) Hafs text, verse by verse:
  A. Quran Foundation API, field text_qpc_hafs (Quran.com)
  B. QuranEnc.com API, arabic_text (the Uthmanic Hafs v20 text that matches the KFGQPC font)
Neither is Tanzil. The script only reads public APIs, slowly, and writes a report; it never edits text.
"""
import json, sys, time, unicodedata, urllib.request

UA = "AdhanHomeQuranCheck/1.0 (+https://hanunu662.github.io/adhan-home-app/)"


def get(url):
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"}), timeout=60) as r:
                return json.load(r)
        except Exception as e:  # noqa: BLE001
            print(f"retry {url}: {e}", file=sys.stderr)
            time.sleep(5 * (i + 1))
    raise RuntimeError(url)


def letters(s):
    """Only the base letters: drops vowel marks, pause signs, verse-number glyphs and spacing."""
    s = unicodedata.normalize("NFKD", s)
    keep = []
    for ch in s:
        o = ord(ch)
        if 0x0621 <= o <= 0x064A or ch in "ٱ":
            keep.append(ch)
    t = "".join(keep).replace("ٱ", "ا").replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي")
    return t


report = {"compared": 0, "identical_letters": 0, "differences": [], "missing": []}
for sura in range(1, 115):
    qf, page = {}, 1
    while page:
        a = get(f"https://api.quran.com/api/v4/verses/by_chapter/{sura}?fields=text_qpc_hafs&per_page=50&page={page}")
        qf.update({v["verse_key"]: v.get("text_qpc_hafs", "") for v in a.get("verses", [])})
        page = (a.get("pagination") or {}).get("next_page")
    b = get(f"https://quranenc.com/api/v1/translation/sura/english_saheeh/{sura}")
    enc = {f"{int(x['sura'])}:{int(x['aya'])}": x.get("arabic_text", "") for x in b.get("result", [])}
    for key in sorted(set(qf) | set(enc), key=lambda k: int(k.split(":")[1])):
        if key not in qf or key not in enc:
            report["missing"].append(key)
            continue
        report["compared"] += 1
        if letters(qf[key]) == letters(enc[key]):
            report["identical_letters"] += 1
        else:
            report["differences"].append({"key": key, "qf": qf[key], "quranenc": enc[key]})
    time.sleep(1)

report["differences"] = report["differences"][:200]
json.dump(report, open(sys.argv[1] if len(sys.argv) > 1 else "quran_check.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps({k: (len(v) if isinstance(v, list) else v) for k, v in report.items()}))
