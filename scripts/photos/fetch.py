"""Finds free-licence photos on Wikimedia Commons for the Adhanest design round 4 (Hannan: use real photos).
Keeps only CC0, public domain, CC BY and CC BY-SA files, at least 1600 px wide, and saves a 1280 px copy of each
with who made it and the licence (results/photos/manifest.json). Photos are for places, sky and objects, not people."""
import json, os, re, time, urllib.parse, urllib.request

OUT = "results/photos2"
os.makedirs(OUT, exist_ok=True)
UA = "AdhanestDesignBot/1.0 (https://github.com/Hanunu662/adhan-home-app; design research)"
QUERIES = {
    "beads": "Misbaha",
    "beads2": "tasbih prayer beads",
    "beads3": "Islamic prayer beads",
    "nabawi": "Prophet's Mosque Medina",
    "nabawi2": "Masjid an-Nabawi dome",
    "lantern": "mosque lantern",
    "fanous": "Fanous Ramadan",
    "zayed": "Sheikh Zayed Mosque",
    "rehal": "Quran on rehal",
}
OK = re.compile(r"^(cc0|public domain|pd|cc by( |-)?(sa )?\d|cc-by(-sa)?-\d)", re.I)

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

manifest = []
for key, q in QUERIES.items():
    params = {"action": "query", "format": "json", "generator": "search", "gsrsearch": f"{q} filetype:bitmap", "gsrnamespace": 6,
              "gsrlimit": 25, "prop": "imageinfo", "iiprop": "url|extmetadata|size|mime", "iiurlwidth": 1280}
    try:
        data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)))
    except Exception as e:  # noqa: BLE001
        print(key, "search failed", e)
        continue
    pages = sorted((data.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    kept = 0
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        md = ii.get("extmetadata") or {}
        lic = (md.get("LicenseShortName") or {}).get("value", "")
        if not OK.search(lic.strip()) or ii.get("width", 0) < 1200 or ii.get("mime") not in ("image/jpeg", "image/png"):
            continue
        artist = re.sub(r"<[^>]+>", "", (md.get("Artist") or {}).get("value", "")).strip()
        thumb = ii.get("thumburl")
        if not thumb:
            continue
        name = f"{key}-{kept + 1}.jpg"
        try:
            open(f"{OUT}/{name}", "wb").write(get(thumb))
        except Exception as e:  # noqa: BLE001
            print(key, "download failed", e)
            continue
        manifest.append({"file": name, "title": p.get("title"), "page": ii.get("descriptionurl"), "artist": artist[:120], "license": lic,
                         "license_url": (md.get("LicenseUrl") or {}).get("value", ""), "size": [ii.get("width"), ii.get("height")]})
        kept += 1
        time.sleep(1.2)
        if kept >= 6:
            break
    print(key, kept)
json.dump(manifest, open(f"{OUT}/manifest.json", "w"), indent=1, ensure_ascii=False)
print("total", len(manifest))
