"""Downloads the 99 Names files that the first pass couldn't (Commons asks for a slower pace)."""
import json, os, re, time, urllib.request
UA = "AdhanestAudioSearch/1.0 (https://github.com/Hanunu662/adhan-home-app; adhan-home-bot)"
d = "results/commons/series/Arabic_pronunciation_of_names_of_God_in_Islam"
os.makedirs(d, exist_ok=True)
for f in json.load(open(os.path.join(os.path.dirname(__file__), "missing.json"))):
    path = os.path.join(d, re.sub(r"[^\w.\-() ]", "_", f["title"][5:]))
    if os.path.exists(path):
        continue
    for i in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(f["url"], headers={"User-Agent": UA}), timeout=120) as r, open(path, "wb") as out:
                out.write(r.read())
            print("ok", f["title"])
            break
        except Exception as e:  # noqa: BLE001
            print("retry", i, f["title"], e)
            time.sleep(5 * (i + 1))
    time.sleep(2)
