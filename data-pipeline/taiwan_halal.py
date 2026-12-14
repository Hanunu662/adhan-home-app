"""Taiwan's official list of Muslim-friendly and halal-certified restaurants (14 Dec 2026).

Source: Tourism Administration, Ministry of Transportation and Communications, "穆斯林友善餐廳" on data.gov.tw
(dataset 41629), Open Government Data License, version 1.0 (commercial use allowed, with attribution).
The certificates themselves come from the Chinese Muslim Association and other certifiers named in each row.

  python taiwan_halal.py fetch out/taiwan        downloads the CSV, decodes it, writes raw.json (every column)
  python taiwan_halal.py geocode out/taiwan      adds lat/lng from OpenStreetMap's Nominatim, one address a
                                                 second, with a cache (places.json)
"""
import csv, hashlib, io, json, os, re, sys, time, unicodedata, urllib.parse, urllib.request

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


TOURISM = {'restaurants': '7779', 'hotels': '7780'}  # data.gov.tw: 餐飲 / 旅館民宿 - 觀光資訊資料庫 (Open Government Data License 1.0)


def tourism_rows(dataset):
    """Rows with a map point from one of the Tourism Administration's databases, found through data.gov.tw's own API."""
    meta = json.loads(get(f'https://data.gov.tw/api/v2/rest/dataset/{dataset}', 60))
    urls = [u for u in re.findall(r'https?://[^"\s]+', json.dumps(meta)) if re.search(r'(json|zip)(\?|$)', u, re.I) and 'data.gov.tw' not in u]
    rows = []
    for url in urls[:4]:
        try:
            raw = get(url, 120)
        except Exception as e:  # noqa: BLE001
            print('could not read', url, e)
            continue
        blobs = []
        if raw[:2] == b'PK':
            import zipfile
            with zipfile.ZipFile(io.BytesIO(raw)) as z:
                blobs = [z.read(n) for n in z.namelist() if n.lower().endswith('.json')]
        else:
            blobs = [raw]
        for b in blobs:
            try:
                data = json.loads(b.decode('utf-8-sig'))
            except Exception:  # noqa: BLE001
                continue
            stack = [data]
            while stack:
                v = stack.pop()
                if isinstance(v, list):
                    stack.extend(v)
                elif isinstance(v, dict):
                    lat, lng = v.get('PositionLat', v.get('Py')), v.get('PositionLon', v.get('Px'))
                    if lat is not None and lng is not None:
                        pa = v.get('PostalAddress')
                        addr = ''.join(str(pa.get(k) or '') for k in ('City', 'Town', 'StreetAddress')) if isinstance(pa, dict) else str(v.get('Add') or pa or '')
                        name = v.get('RestaurantName') or v.get('HotelName') or v.get('Name') or ''
                        rows.append((addr, lat, lng, name))
                    else:
                        stack.extend(x for x in v.values() if isinstance(x, (list, dict)))
        if rows:
            break
    return rows


def norm_addr(a: str) -> str:
    a = unicodedata.normalize('NFKC', a or '').replace('台', '臺').replace(' ', '')
    a = re.sub(r'^\d{3,6}', '', a)  # postcode in front
    a = re.sub(r'(號).*$', r'\1', a)  # floor and room after the number
    return a


def match(out):
    """Map points from the Tourism Administration's own restaurant and hotel databases (same agency, open data),
    for places whose address matches one there exactly (after tidying 台/臺, postcodes and floors)."""
    data = json.load(open(os.path.join(out, 'places.json')))
    index = {}
    for kind, dataset in TOURISM.items():
        try:
            rows = tourism_rows(dataset)
        except Exception as e:  # noqa: BLE001
            print('could not read', kind, e)
            continue
        n = 0
        for addr, lat, lng, name in rows:
            try:
                y, x = float(lat), float(lng)
            except (TypeError, ValueError):
                continue
            if not (119 < x < 123 and 21 < y < 26.5):
                continue
            key = norm_addr(addr)
            if key:
                index.setdefault(key, (y, x, f'{kind}: {name}'))
                n += 1
        print(kind, len(rows), 'rows,', n, 'with a point')
    got = 0
    for p in data['places']:
        if p.get('_precision') == 'address':
            continue
        hit = index.get(norm_addr(col(p, '地址')))
        if hit:
            p['_lat'], p['_lng'], p['_matched'], p['_precision'] = hit[0], hit[1], hit[2], 'tourism-db'
            got += 1
    json.dump(data, open(os.path.join(out, 'places.json'), 'w'), ensure_ascii=False, indent=1)
    print(got, 'places matched by address in the tourism databases;', sum(1 for p in data['places'] if p['_lat']), 'with a map point now')


# Restaurant certifications only (hotel, product and environment certificates aren't places to eat on their own).
FOOD = {'MR': 'Muslim Restaurant (MR): run by Muslims, all food halal',
        'MFR': 'Muslim-Friendly Restaurant (MFR): certified to serve halal food, not run by Muslims; ask which dishes are halal if it matters to you',
        'HK': 'Halal kitchen certified', 'HR': 'Halal restaurant certified'}
CUISINE = {'chinese': 'chinese', 'indian': 'indian', 'thai': 'thai', 'indonesian': 'indonesian', 'malaysian': 'malaysian', 'japanese': 'japanese',
           'korean': 'korean', 'turkish': 'turkish', 'middle eastern': 'middle_eastern', 'arab': 'arab', 'pakistani': 'pakistani', 'western': 'western',
           'italian': 'italian', 'vietnamese': 'vietnamese', 'beef noodle': 'noodle', 'noodle': 'noodle', 'burger': 'burger', 'buffet': 'buffet',
           'bakery': 'bakery', 'cafe': 'coffee_shop', 'coffee': 'coffee_shop'}


def slugify(t):
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower())).strip('-')


def pick(out):
    """Rows ready for halal_places: restaurant certificates with an exact map point (full address, its lane, or the
    same address in the Tourism Administration's databases)."""
    data = json.load(open(os.path.join(out, 'places.json')))
    rows, skipped = [], {'not a restaurant certificate': 0, 'no exact map point': 0}
    for p in data['places']:
        codes = [c.strip() for c in p.get('認證別 Type of Certification', '').split('/') if c.strip()]
        food = [c for c in codes if c in FOOD]
        if not food:
            skipped['not a restaurant certificate'] += 1
            continue
        if p.get('_lat') is None:
            skipped['no exact map point'] += 1
            continue
        clean = lambda t: '' if (t or '').strip() in ('', '-') else t.strip()
        # A hotel certified for its restaurant may give only the hotel's name.
        en = clean(p.get('Name of Restaurant')) or clean(p.get('Name of Company'))
        zh = clean(p.get('餐廳名稱')) or clean(p.get('單位名稱'))
        if not en and not zh:
            skipped['no exact map point'] += 0
            continue
        name = en if not zh or zh == en else (f'{en} ({zh})' if en else zh)
        org = (p.get('Certification Organization') or col(p, '認證單位')).strip()
        typ = (p.get('Type') or '').lower()
        cuisine = sorted({v for k, v in CUISINE.items() if k in typ})
        zaddr = col(p, '地址')
        rows.append({
            'slug': f"tw:{slugify(en or 'restaurant')[:60]}-{hashlib.sha1(zaddr.encode()).hexdigest()[:6]}",
            'name': name[:200], 'category': 'restaurant', 'cuisine': cuisine,
            'address': (p.get('Address') or zaddr)[:300], 'city': (p.get('City / County') or col(p, '縣市'))[:120], 'country': 'TW',
            'lat': p['_lat'], 'lng': p['_lng'], 'coords_source': 'nominatim' if p.get('_precision') in ('address', 'lane') else None,
            'status': 'certified', 'certifier': org[:120], 'menu': 'all' if 'MR' in food else 'unknown',
            'halal_scope': '; '.join(FOOD[c] for c in food)[:300],
            'evidence_url': 'https://data.gov.tw/dataset/41629',
            'evidence_note': (f"On Taiwan's official list of Muslim-friendly and halal-certified restaurants (Tourism Administration, "
                              f"data.gov.tw 41629, Open Government Data License 1.0). Certificate: {', '.join(food)} from {org}. "
                              f"Map point: {'© OpenStreetMap contributors' if p.get('_precision') in ('address', 'lane') else 'the Tourism Administration database'}.")[:800],
        })
    json.dump(rows, open(os.path.join(out, 'import.json'), 'w'), ensure_ascii=False, indent=0)
    print(len(rows), 'rows;', skipped)


if __name__ == '__main__':
    {'fetch': fetch, 'geocode': geocode, 'match': match, 'pick': pick}[sys.argv[1]](sys.argv[2])
