"""Second pass (19 Dec 2026): the 99 Names series found on Commons ("01-ar-rahman.ogg", "Ar-الرحمن.oga").
Reads each series' categories, lists every file in them with licence, author, description and duration, and
downloads them to results/commons/series/<category>/. Also saves the salawat recording found in the first pass."""
import json, os, re, sys, time, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = "AdhanestAudioSearch/1.0 (https://github.com/Hanunu662/adhan-home-app; adhan-home-bot)"
OUT = "results/commons/series"
os.makedirs(OUT, exist_ok=True)


def get(params):
    params = {**params, "format": "json", "formatversion": "2"}
    url = API + "?" + urllib.parse.urlencode(params)
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                return json.load(r)
        except Exception as e:  # noqa: BLE001
            print("retry", i, e, file=sys.stderr)
            time.sleep(3 + 3 * i)
    return {}


seeds = ["File:01-ar-rahman.ogg", "File:Ar-الرحمن.oga", "File:66-al-wahid.ogg", "File:LL-Q13955 (ara)-Fjmustak-صلى الله عليه وسلم.wav"]
d = get({"action": "query", "titles": "|".join(seeds), "prop": "categories|imageinfo", "cllimit": "50", "iiprop": "url|extmetadata|user|timestamp"})
seed_info = {}
cats = set()
for p in d.get("query", {}).get("pages", []):
    c = [x["title"] for x in p.get("categories", [])]
    ii = (p.get("imageinfo") or [{}])[0]
    em = ii.get("extmetadata", {})
    seed_info[p["title"]] = {"categories": c, "user": ii.get("user"), "timestamp": ii.get("timestamp"), **{k: re.sub("<[^>]+>", "", (em.get(k) or {}).get("value", "")) for k in ["LicenseShortName", "Artist", "Credit", "ImageDescription", "Attribution", "UsageTerms"]}}
    for x in c:
        if not re.search(r"(Lingua Libre pronunciation-ara$|^Category:Arabic pronunciation$|Self-published|CC-BY|CC-Zero|GFDL|Files with|Audio files$|Uploaded with)", x):
            cats.add(x)
print(json.dumps(seed_info, ensure_ascii=False, indent=1))
print("categories:", cats)

report = {"seeds": seed_info, "series": {}}
for cat in sorted(cats):
    titles, cont = [], {}
    while True:
        r = get({"action": "query", "list": "categorymembers", "cmtitle": cat, "cmtype": "file", "cmlimit": "500", **cont})
        titles += [m["title"] for m in r.get("query", {}).get("categorymembers", [])]
        if "continue" not in r or len(titles) > 400:
            break
        cont = r["continue"]
    print(cat, len(titles))
    if len(titles) > 400:
        report["series"][cat] = {"count": len(titles), "skipped": "too many files"}
        continue
    files = []
    for i in range(0, len(titles), 40):
        r = get({"action": "query", "titles": "|".join(titles[i : i + 40]), "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata|user"})
        for p in r.get("query", {}).get("pages", []):
            ii = (p.get("imageinfo") or [{}])[0]
            em = ii.get("extmetadata", {})
            val = lambda k: re.sub("<[^>]+>", "", (em.get(k) or {}).get("value", ""))
            files.append({"title": p["title"], "url": ii.get("url"), "mime": ii.get("mime"), "size": ii.get("size"), "duration": ii.get("duration"), "user": ii.get("user"), "licence": val("LicenseShortName"), "artist": val("Artist"), "credit": val("Credit"), "description": val("ImageDescription")[:300]})
    folder = os.path.join(OUT, re.sub(r"[^\w\-]+", "_", cat.split(":", 1)[1])[:60])
    os.makedirs(folder, exist_ok=True)
    for f in files:
        if not f["url"] or not (f["mime"] or "").startswith(("audio", "application/ogg", "video/webm")):
            continue
        name = re.sub(r"[^\w.\-() ]", "_", f["title"].split(":", 1)[1])
        path = os.path.join(folder, name)
        f["file"] = path
        if os.path.exists(path):
            continue
        try:
            with urllib.request.urlopen(urllib.request.Request(f["url"], headers={"User-Agent": UA}), timeout=120) as r, open(path, "wb") as out:
                out.write(r.read())
            time.sleep(0.3)
        except Exception as e:  # noqa: BLE001
            print("download failed", f["title"], e, file=sys.stderr)
    report["series"][cat] = {"count": len(files), "files": files}

with open(os.path.join(OUT, "report.json"), "w") as f:
    json.dump(report, f, ensure_ascii=False, indent=1)
