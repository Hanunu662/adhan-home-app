"""Find freely licensed recordings of people on Wikimedia Commons for Adhanest (19 Dec 2026):
the 99 Names of Allah (one recording per name) and the phrase salla Allahu alayhi wa sallam.
Writes results/commons/report.json (every candidate with its licence, author and duration) and downloads the
candidates to results/commons/files/. Nothing is chosen here: the app only uses files whose licence allows it,
and the names are matched letter for letter (vowel marks ignored)."""
import json, os, re, sys, time, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = "AdhanestAudioSearch/1.0 (https://github.com/Hanunu662/adhan-home-app; adhan-home-bot)"
OUT = "results/commons"
os.makedirs(f"{OUT}/files", exist_ok=True)


def get(params):
    params = {**params, "format": "json", "formatversion": "2"}
    url = API + "?" + urllib.parse.urlencode(params)
    for i in range(5):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except Exception as e:  # noqa: BLE001
            print("retry", i, e, file=sys.stderr)
            time.sleep(3 + i * 3)
    return {}


MARKS = re.compile("[\u064B-\u0652\u0670\u0640\u06E1]")


def plain(s):
    s = MARKS.sub("", s)
    s = re.sub("[إأآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه").replace("ؤ", "و").replace("ئ", "ي")
    return re.sub(r"\s+", " ", s).strip()


# 1) Every Arabic recording made with Lingua Libre (titles only).
titles = []
cont = {}
cats = ["Category:Lingua Libre pronunciation-ara", "Category:Arabic pronunciation", "Category:Arabic pronunciation of names of God"]
for cat in cats:
    cont = {}
    while True:
        d = get({"action": "query", "list": "categorymembers", "cmtitle": cat, "cmtype": "file", "cmlimit": "500", **cont})
        for m in d.get("query", {}).get("categorymembers", []):
            titles.append(m["title"])
        if "continue" not in d:
            break
        cont = d["continue"]
    print(cat, len(titles))
titles = sorted(set(titles))
with open(f"{OUT}/ara_titles.txt", "w") as f:
    f.write("\n".join(titles))

# 2) Searches across all of Commons for the salawat phrase and for "names of Allah" audio.
searches = [
    "صلى الله عليه وسلم",
    "صلى الله عليه و سلم",
    "sallallahu alaihi wasallam",
    "salla allahu alayhi wa sallam",
    "asma ul husna",
    "أسماء الله الحسنى",
    "99 names of Allah",
    "names of God Islam pronunciation",
]
found = {}
for q in searches:
    d = get({"action": "query", "list": "search", "srsearch": f"{q} filetype:audio", "srnamespace": "6", "srlimit": "100"})
    found[q] = [h["title"] for h in d.get("query", {}).get("search", [])]
    print(q, len(found[q]))

names = json.load(open(os.path.join(os.path.dirname(__file__), "names99.json")))
want = {}
for nm in names:
    p = plain(nm["ar"])
    bare = p[2:] if p.startswith("ال") else p
    want[nm["n"]] = {"ar": nm["ar"], "tr": nm["tr"], "plain": p, "bare": bare}


def word_of(title):
    # "File:LL-Q13955 (ara)-Speaker-الرحمن.wav" → "الرحمن"
    t = title.split(":", 1)[-1]
    t = re.sub(r"\.(wav|ogg|oga|mp3|opus|flac|webm)$", "", t, flags=re.I)
    if t.startswith("LL-"):
        t = t.split("-", 2)[-1]
        t = t.split("-", 1)[-1] if "-" in t else t
    return t


matches = {n: [] for n in want}
for t in titles:
    w = plain(word_of(t))
    for n, x in want.items():
        if w == x["plain"] or w == x["bare"] or w == "ال" + x["bare"]:
            matches[n].append(t)

salawat = []
for t in titles:
    if plain("صلى الله عليه وسلم") in plain(word_of(t)).replace(" و ", " و"):
        salawat.append(t)
for q, lst in found.items():
    if "صلى" in q or "salla" in q.lower():
        salawat += lst
salawat = sorted(set(salawat))


def info(title_list):
    out = {}
    for i in range(0, len(title_list), 40):
        chunk = title_list[i : i + 40]
        d = get({"action": "query", "titles": "|".join(chunk), "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata|mediatype"})
        for p in d.get("query", {}).get("pages", []):
            ii = (p.get("imageinfo") or [{}])[0]
            em = ii.get("extmetadata", {})
            val = lambda k: re.sub("<[^>]+>", "", (em.get(k) or {}).get("value", ""))
            out[p["title"]] = {
                "url": ii.get("url"),
                "mime": ii.get("mime"),
                "size": ii.get("size"),
                "duration": ii.get("duration"),
                "licence": val("LicenseShortName"),
                "licenceUrl": val("LicenseUrl"),
                "artist": val("Artist"),
                "credit": val("Credit"),
                "description": val("ImageDescription")[:300],
            }
    return out


all_titles = sorted(set(sum(matches.values(), []) + salawat + sum(found.values(), [])))
meta = info(all_titles)


def fetch(title):
    m = meta.get(title) or {}
    url = m.get("url")
    if not url:
        return None
    name = re.sub(r"[^\w.\-() ]", "_", title.split(":", 1)[-1])
    path = f"{OUT}/files/{name}"
    if os.path.exists(path):
        return path
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=120) as r, open(path, "wb") as f:
            f.write(r.read())
        time.sleep(0.4)
        return path
    except Exception as e:  # noqa: BLE001
        print("download failed", title, e, file=sys.stderr)
        return None


report = {"names": {}, "salawat": [], "searches": found, "araTitleCount": len(titles)}
for n, lst in matches.items():
    report["names"][n] = {**want[n], "candidates": [{"title": t, **meta.get(t, {}), "file": fetch(t)} for t in lst[:6]]}
report["salawat"] = [{"title": t, **meta.get(t, {}), "file": fetch(t)} for t in salawat[:30]]
for q, lst in found.items():
    for t in lst[:30]:
        fetch(t)
with open(f"{OUT}/report.json", "w") as f:
    json.dump(report, f, ensure_ascii=False, indent=1)
have = sum(1 for v in report["names"].values() if v["candidates"])
print(f"names with at least one recording: {have}/99; salawat candidates: {len(report['salawat'])}")
