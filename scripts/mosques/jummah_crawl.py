"""Reads each mosque's own website (rendered like a browser, so script-loaded timetables show) and lists every
Jumu'ah time it publishes, to compare with what Adhanest has (19 Dec 2026, Hannan: "some mosques have 3 Jummas,
some have 2 ... do a thorough research on all mosques"). Follows up to three links that look like prayer-time
pages. Writes results/mosques/jummah.json and a short summary. Read-only: it changes nothing anywhere."""
import asyncio, json, os, re, sys, time
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = "results/mosques"
os.makedirs(OUT, exist_ok=True)
LIST = json.load(open(os.path.join(HERE, os.environ.get("LIST_FILE", "list.json"))))
TAG = os.environ.get("TAG", "jummah")
LIMIT = int(os.environ.get("LIMIT", "0")) or len(LIST)

TIME = re.compile(r"\b(\d{1,2})[:.h](\d{2})\s*(a\.?\s?m\.?|p\.?\s?m\.?)?", re.I)
# English and Arabic like the app's reader, plus the words mosques use elsewhere (worldwide check): Malay/Indonesian
# Jumaat/Jum'at, Turkish Cuma, German Freitagsgebet, French vendredi/joumou'a, Dutch vrijdaggebed, Urdu, Bengali.
JUM = re.compile(r"\bjum[mu]*['’]?a?h?\b|jumu|jum['’]?aa?t\b|friday prayer|friday salah|khutb|cuma\b|freitag|vendredi|joumou|vrijdag|خطبة|الجمعة|جمعہ|জুম", re.I)
LINK = re.compile(r"prayer|salah|salat|namaz|iqam|jumu|jumm|juma|friday|timing|schedule|times", re.I)


def minutes(h, m, ap):
    a = (ap or "").lower().replace(".", "").replace(" ", "")
    if a == "am":
        return (h % 12) * 60 + m
    if a == "pm":
        return ((h % 12) + 12) * 60 + m
    if h > 12:
        return h * 60 + m
    return (h if 11 <= h <= 12 else h + 12 if h <= 4 else h) * 60 + m


def hhmm(x):
    return f"{x // 60 % 24:02d}:{x % 60:02d}"


def jumuah_in(text):
    """Same rules as the app's reader (backend timetable-reader/parse.ts jumuahIn), with the snippet it came from."""
    lines = [l.strip() for l in text.split("\n") if l.strip()]
    found, seen = [], set()
    for i, line in enumerate(lines):
        if not JUM.search(line):
            continue
        if len(line) > 200:
            scope = " | ".join(line[m.start(): m.start() + 70] for m in JUM.finditer(line))
        elif TIME.search(line):
            scope = line
        else:
            scope = lines[i + 1] if i + 1 < len(lines) else ""
        for t in TIME.finditer(scope):
            h, mi = int(t.group(1)), int(t.group(2))
            if h > 23 or mi > 59:
                continue
            x = minutes(h, mi, t.group(3))
            if x < 660 or x > 990 or hhmm(x) in seen:
                continue
            seen.add(hhmm(x))
            found.append({"at": hhmm(x), "said": scope[:160]})
        if len(found) >= 6:
            break
    return found


async def text_of(page):
    parts = []
    for f in page.frames:
        try:
            parts.append(await f.evaluate("() => document.body ? document.body.innerText : ''"))
        except Exception:  # noqa: BLE001
            pass
    return "\n".join(parts)


async def read_site(ctx, m, sem):
    async with sem:
        url = m["website"]
        out = {"id": m["id"], "name": m["name"], "city": m.get("city"), "set": m["set"], "website": url, "db": m.get("db_jumuah"), "pages": [], "found": [], "error": None}
        page = await ctx.new_page()
        try:
            await page.goto(url, timeout=25000, wait_until="domcontentloaded")
            await page.wait_for_timeout(3500)
            t = await text_of(page)
            out["pages"].append(page.url)
            found = jumuah_in(t)
            links = await page.evaluate("""() => [...document.querySelectorAll('a[href]')].map(a => [a.innerText.trim().slice(0,60), a.href]).filter(([t,h]) => h.startsWith('http'))""")
            host = re.sub(r"^www\.", "", re.sub(r"^https?://([^/]+).*", r"\1", page.url))
            cand = []
            for label, href in links:
                if LINK.search(label) or LINK.search(href.split("?")[0]):
                    h2 = re.sub(r"^www\.", "", re.sub(r"^https?://([^/]+).*", r"\1", href))
                    if (h2 == host or re.search(r"masjidal|mawaqit|masjidbox|athan|iqamah|masjidplus|muslimpro", h2)) and href not in cand and not href.lower().endswith((".jpg", ".png")):
                        cand.append(href)
            for href in cand[:3]:
                try:
                    await page.goto(href, timeout=20000, wait_until="domcontentloaded")
                    await page.wait_for_timeout(2500)
                    out["pages"].append(page.url)
                    more = jumuah_in(await text_of(page))
                    have = {f["at"] for f in found}
                    found += [f for f in more if f["at"] not in have]
                except Exception as e:  # noqa: BLE001
                    out.setdefault("link_errors", []).append(f"{href}: {type(e).__name__}")
            out["found"] = found[:6]
        except Exception as e:  # noqa: BLE001
            out["error"] = f"{type(e).__name__}: {str(e)[:120]}"
        finally:
            await page.close()
        db_times = sorted({(j.get("khutbah") or j.get("at") or j.get("iqamah")) for j in (m.get("db_jumuah") or []) if isinstance(j, dict)})
        out["db_times"] = db_times
        out["site_times"] = [f["at"] for f in out["found"]]
        out["more_on_site"] = len(out["site_times"]) > len(db_times)
        print(f"{m['id'][:40]:40} db={db_times} site={out['site_times']} {'ERR ' + out['error'] if out['error'] else ''}", flush=True)
        with open(f"{OUT}/{TAG}-{os.environ.get('SHARD', '0')}.jsonl", "a") as fh:
            fh.write(json.dumps(out, ensure_ascii=False) + "\n")
        return out


async def main():
    t0 = time.time()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36 AdhanestMosqueCheck/1.0", ignore_https_errors=True)
        await ctx.route(re.compile(r"\.(png|jpe?g|gif|webp|mp4|webm|woff2?|ttf)(\?|$)", re.I), lambda r: r.abort())
        sem = asyncio.Semaphore(int(os.environ.get("PAR", "8")))
        done = set()
        for fn in ("results/mosques/done-run1.txt",):
            if os.path.exists(fn) and TAG == "jummah":
                done |= {x.strip() for x in open(fn) if x.strip()}
        import glob
        for fn in glob.glob(f"{OUT}/{TAG}-*.jsonl"):  # resume: skip what an earlier run already read
            for line in open(fn):
                try:
                    done.add(json.loads(line)["id"])
                except Exception:  # noqa: BLE001
                    pass
        todo = [m for m in LIST[:LIMIT] if m["id"] not in done]
        k, n = int(os.environ.get("SHARD", "0")), int(os.environ.get("SHARDS", "1"))
        todo = todo[k::n]
        print(f"shard {k}/{n}: {len(todo)} mosques", flush=True)
        res = await asyncio.gather(*[read_site(ctx, m, sem) for m in todo])
        await b.close()
    json.dump(res, open(f"{OUT}/{TAG}-shard{os.environ.get('SHARD', '0')}.json", "w"), ensure_ascii=False, indent=1)
    ca = [r for r in res if r["set"] == "CA-directory"]
    summ = {
        "checked": len(res),
        "minutes": round((time.time() - t0) / 60, 1),
        "errors": sum(1 for r in res if r["error"]),
        "site_lists_jummah": sum(1 for r in res if r["site_times"]),
        "site_lists_2_or_more": sum(1 for r in res if len(r["site_times"]) >= 2),
        "app_has_fewer_than_site": sum(1 for r in res if r["more_on_site"]),
        "canada_checked": len(ca),
        "canada_site_lists_jummah": sum(1 for r in ca if r["site_times"]),
        "canada_app_has_none_but_site_does": sum(1 for r in ca if r["site_times"] and not r["db_times"]),
    }
    json.dump(summ, open(f"{OUT}/{TAG}-summary-shard{os.environ.get('SHARD', '0')}.json", "w"), indent=1)
    print(json.dumps(summ, indent=1))


asyncio.run(main())
