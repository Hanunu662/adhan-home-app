"""Taiwan's official list of Muslim-friendly and halal-certified restaurants (14 Dec 2026).

Source: Tourism Administration, Ministry of Transportation and Communications, "穆斯林友善餐廳" on data.gov.tw
(dataset 41629), Open Government Data License, version 1.0 (commercial use allowed, with attribution).
The certificates themselves come from the Chinese Muslim Association and other certifiers named in each row.

  python taiwan_halal.py fetch out/taiwan        downloads the CSV, decodes it, writes raw.json (every column)
  python taiwan_halal.py geocode out/taiwan      adds lat/lng from OpenStreetMap's Nominatim, one address a
                                                 second, with a cache (places.json)
"""
import csv, io, json, os, re, sys, time, urllib.parse, urllib.request

URL = 'https://media.taiwan.net.tw/od/05_IAD/%E7%A9%86%E6%96%AF%E6%9E%97%E5%8F%8B%E5%96%84%E9%A4%90%E5%BB%B3.csv'
DATASET = 'https://data.gov.tw/dataset/41629'
UA = 'AdhanestBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; halal places from Taiwan open data)'


def get(url, timeout=60):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def decode(raw: bytes) -> str:
    for enc in ('utf-8-sig', 'utf-16', 'big5', 'cp950'):
        try:
            t = raw.decode(enc)
            if '餐' in t or '穆斯林' in t:
                return t
        except UnicodeDecodeError:
            pass
    return raw.decode('utf-8', 'replace')


def fetch(out):
    os.makedirs(out, exist_ok=True)
    t = decode(get(URL))
    rows = list(csv.reader(io.StringIO(t)))
    head = [h.strip() for h in rows[0]]
    items = [dict(zip(head, [c.strip() for c in r])) for r in rows[1:] if any(c.strip() for c in r)]
    json.dump({'source': DATASET, 'csv': URL, 'licence': 'Open Government Data License, version 1.0', 'header': head, 'items': items},
              open(os.path.join(out, 'raw.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(items), 'rows;', 'columns:', head)


def col(item, *names):
    for n in names:
        for k, v in item.items():
            if n in k and v:
                return v
    return ''


def _search(q, cache):
    if q not in cache:
        url = 'https://nominatim.openstreetmap.org/search?' + urllib.parse.urlencode({'q': q, 'format': 'jsonv2', 'limit': 1, 'countrycodes': 'tw', 'accept-language': 'zh-TW'})
        try:
            hits = json.loads(get(url, 30))
            cache[q] = [float(hits[0]['lat']), float(hits[0]['lon']), hits[0].get('display_name', ''), hits[0].get('addresstype') or hits[0].get('type', '')] if hits else None
        except Exception as e:  # noqa: BLE001
            print('geocode failed', q, e)
            cache[q] = None
        time.sleep(1.1)  # Nominatim's policy: at most one request a second
    return cache[q]


def geocode(out):
    """Each address, most exact first: the full address, then its lane (巷, short in Taiwan, so still within
    a street or two), then the English address. A road on its own is too long to pin a restaurant, so a place
    found only that way gets no map point."""
    raw = json.load(open(os.path.join(out, 'raw.json')))
    cache_p = os.path.join(out, 'geocache.json')
    cache = json.load(open(cache_p)) if os.path.exists(cache_p) else {}
    places = []
    for it in raw['items']:
        zh = col(it, '地址')
        en = it.get('Address') or ''
        tries = []
        if zh:
            tries.append(('address', zh))
            lane = re.match(r'^(.*?\d+巷)', zh)
            if lane:
                tries.append(('lane', lane.group(1)))
        if en:
            tries.append(('address', en))
        hit, how = None, None
        for how_, q in tries:
            h = _search(q, cache)
            if h and len(h) > 3 and h[3] in ('road', 'city', 'town', 'village', 'suburb', 'county', 'state', 'district', 'city_district', 'quarter', 'neighbourhood') and how_ == 'address':
                continue  # matched only a road or an area: not exact enough
            # A lane has to be the lane itself, not the road it comes off.
            if h and how_ == 'lane' and re.search(r'(\d+巷)$', q).group(1) not in (h[2] or ''):
                continue
            if h:
                hit, how = h, how_
                break
        places.append({**it, '_lat': hit[0] if hit else None, '_lng': hit[1] if hit else None, '_matched': hit[2] if hit else None, '_precision': how})
    json.dump(cache, open(cache_p, 'w'), ensure_ascii=False, indent=0)
    json.dump({**{k: v for k, v in raw.items() if k != 'items'}, 'places': places}, open(os.path.join(out, 'places.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(places), 'places,', sum(1 for p in places if p['_lat']), 'with a map point')


if __name__ == '__main__':
    {'fetch': fetch, 'geocode': geocode}[sys.argv[1]](sys.argv[2])
