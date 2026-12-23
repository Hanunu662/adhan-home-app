"""Ontario's 401, QEW and 400 as simple lines, for Adhanest's road-trip helper (halal stops near the highway).

From OpenStreetMap (© OpenStreetMap contributors, ODbL 1.0) through a public Overpass instance: the route relations
tagged ref=401 / QEW / 400 in Ontario's network, thinned to about one point a kilometre (enough to tell whether a
place is within a few kilometres of the road), plus the cities and towns OpenStreetMap lists within 6 km of each.

  python data-pipeline/ontario_highways.py OUT
Writes OUT/highways/ontario.json: {"credit", "read_on", "highways": {"401": {"name", "lines": [[[lat, lng], ...]], "towns": [...]}}}
"""
import datetime, json, math, pathlib, sys, time, urllib.parse, urllib.request

UA = 'AdhanHomeBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; halal guide road-trip helper)'
SERVERS = ['https://overpass.private.coffee/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']
NAMES = {'401': 'Highway 401', 'QEW': 'Queen Elizabeth Way (QEW)', '400': 'Highway 400'}


def ask(q):
    for s in SERVERS:
        for attempt in range(2):
            try:
                req = urllib.request.Request(s, data=urllib.parse.urlencode({'data': q}).encode(), headers={'User-Agent': UA})
                with urllib.request.urlopen(req, timeout=240) as r:
                    return json.load(r)
            except Exception as e:
                print('overpass', s, type(e).__name__, getattr(e, 'code', ''), flush=True)
                time.sleep(20)
    sys.exit('no Overpass server answered')


def km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def thin(line, step=1.0):
    out = [line[0]]
    for p in line[1:-1]:
        if km(out[-1], p) >= step:
            out.append(p)
    if km(out[-1], line[-1]) > 0.05:
        out.append(line[-1])
    return out


def main():
    out = pathlib.Path(sys.argv[1]) / 'highways'
    out.mkdir(parents=True, exist_ok=True)
    result = {}
    for ref in ('401', 'QEW', '400'):
        q = f'[out:json][timeout:200];rel["type"="route"]["route"="road"]["network"~"^CA:ON"]["ref"="{ref}"]->.r;way(r.r)->.w;.w out geom;node(around.w:6000)["place"~"^(city|town)$"]->.t;.t out;'
        j = ask(q)
        ways = [[(round(g['lat'], 5), round(g['lon'], 5)) for g in e.get('geometry', [])] for e in j['elements'] if e['type'] == 'way' and e.get('geometry')]
        # One point a kilometre per way, and a way already covered (the other carriageway, within 300 m) is skipped.
        kept = []
        for w in sorted(ways, key=len, reverse=True):
            t = thin(w)
            if len(t) >= 2 and kept and all(min(km(p, q2) for line in kept for q2 in line) < 0.3 for p in t[:: max(1, len(t) // 5)]):
                continue
            kept.append(t)
        towns = sorted({(e['tags'].get('name'), e['tags'].get('place'), round(e['lat'], 4), round(e['lon'], 4)) for e in j['elements'] if e['type'] == 'node' and e.get('tags', {}).get('name')})
        result[ref] = {'name': NAMES[ref], 'lines': [[list(p) for p in line] for line in kept],
                       'towns': [{'name': n, 'kind': k, 'lat': la, 'lng': lo} for n, k, la, lo in towns]}
        print(ref, len(ways), 'ways ->', len(kept), 'lines,', sum(len(l) for l in kept), 'points,', len(towns), 'towns', flush=True)
        time.sleep(10)
    (out / 'ontario.json').write_text(json.dumps({'credit': '© OpenStreetMap contributors (ODbL 1.0)', 'read_on': datetime.date.today().isoformat(), 'highways': result}, ensure_ascii=False, separators=(',', ':')))


if __name__ == '__main__':
    main()
