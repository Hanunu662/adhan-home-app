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


def ask(q, must=True):
    for s in SERVERS * 2:
        for attempt in range(2):
            try:
                req = urllib.request.Request(s, data=urllib.parse.urlencode({'data': q}).encode(), headers={'User-Agent': UA})
                with urllib.request.urlopen(req, timeout=240) as r:
                    return json.load(r)
            except Exception as e:
                print('overpass', s, type(e).__name__, getattr(e, 'code', ''), flush=True)
                time.sleep(30)
    if must:
        sys.exit('no Overpass server answered')
    return None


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
    # Cities and towns in southern Ontario once (a plain box query is cheap), then the roads one at a time.
    towns_all = [e for e in ask('[out:json][timeout:120];node["place"~"^(city|town)$"](41.6,-83.3,46.6,-74.3);out;')['elements'] if e.get('tags', {}).get('name')]
    print(len(towns_all), 'cities and towns in the box', flush=True)
    for ref in ('401', 'QEW', '400'):
        time.sleep(15)
        j = ask(f'[out:json][timeout:180];rel["type"="route"]["route"="road"]["network"~"^CA:ON"]["ref"="{ref}"];way(r);out geom;', must=False)
        if j is None:
            print(ref, 'not read this time (servers busy); the others are kept', flush=True)
            continue
        ways = [[(round(g['lat'], 5), round(g['lon'], 5)) for g in e.get('geometry', [])] for e in j['elements'] if e['type'] == 'way' and e.get('geometry')]
        # One point a kilometre per way, and a way already covered (the other carriageway, within 300 m) is skipped.
        kept = []
        for w in sorted(ways, key=len, reverse=True):
            t = thin(w)
            if len(t) >= 2 and kept and all(min(km(p, q2) for line in kept for q2 in line) < 0.3 for p in t[:: max(1, len(t) // 5)]):
                continue
            kept.append(t)
        pts = [p for line in kept for p in line]
        towns = []
        for e in towns_all:
            here = (e['lat'], e['lon'])
            if pts and min(km(here, p) for p in pts) <= 6:
                towns.append({'name': e['tags']['name'], 'kind': e['tags'].get('place'), 'lat': round(e['lat'], 4), 'lng': round(e['lon'], 4)})
        result[ref] = {'name': NAMES[ref], 'lines': [[list(p) for p in line] for line in kept], 'towns': sorted(towns, key=lambda t: t['name'])}
        print(ref, len(ways), 'ways ->', len(kept), 'lines,', len(pts), 'points,', len(towns), 'towns', flush=True)
    (out / 'ontario.json').write_text(json.dumps({'credit': '© OpenStreetMap contributors (ODbL 1.0)', 'read_on': datetime.date.today().isoformat(), 'highways': result}, ensure_ascii=False, separators=(',', ':')))


if __name__ == '__main__':
    main()
