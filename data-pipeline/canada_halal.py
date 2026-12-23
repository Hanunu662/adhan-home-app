"""Halal places in Canada from certifiers' own lists and businesses' own websites (23 Dec 2026).

Run by .github/workflows/canada-halal.yml (public repo, so its runners can reach these sites). Nothing goes into the
app from here: the results go to the canada-halal branch, and a separate, reviewed step matches them against the
places Adhanest already holds.

  python data-pipeline/canada_halal.py probe OUT URL...       save a few pages as they are (to see how a list loads)
  python data-pipeline/canada_halal.py hma OUT                HMA's current restaurant and store lists, each outlet page
  python data-pipeline/canada_halal.py geocode OUT FILE       map points for rows without one (Photon, then Nominatim)
  python data-pipeline/canada_halal.py overture OUT           Canadian Overture places that might serve halal, with a website
  python data-pipeline/canada_halal.py evidence OUT FILE...   read each place's own website for a plain halal statement

Rules: robots.txt is checked before every page (as AdhanHomeBot, which names itself and links back); one page at a
time per site with a pause; nothing is kept but facts (name, address, phone, what is certified, the page and the
date it was read) and, for websites, one short quote. A certifier's list is read only from the certifier's own site.
A place is never called halal because of its name, its cuisine or a listing's label.
"""
import concurrent.futures as cf, datetime, html, json, pathlib, re, sys, time, urllib.error, urllib.parse, urllib.request, urllib.robotparser

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
UA = 'AdhanHomeBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; halal guide, links every place back to its source)'
TODAY = datetime.date.today().isoformat()
_robots = {}


def allowed(url):
    p = urllib.parse.urlsplit(url)
    root = f'{p.scheme}://{p.netloc}'
    rp = _robots.get(root)
    if rp is None:
        rp = urllib.robotparser.RobotFileParser()
        try:
            req = urllib.request.Request(root + '/robots.txt', headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=15) as r:
                rp.parse(r.read(200_000).decode('utf-8', 'replace').splitlines())
        except urllib.error.HTTPError as e:
            rp.parse([] if e.code >= 400 else ['User-agent: *', 'Disallow: /'])
        except Exception:
            rp.parse([])
        _robots[root] = rp
    return rp.can_fetch(UA, url)


def get(url, pause=1.5, accept='text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.5'):
    """One page, if robots.txt allows it. Returns (final url, text) or (url, None)."""
    if not allowed(url):
        print('  robots.txt says no:', url, flush=True)
        return url, None
    time.sleep(pause)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': accept})
        with urllib.request.urlopen(req, timeout=25) as r:
            data = r.read(3_000_000)
            cs = r.headers.get_content_charset() or 'utf-8'
            return r.geturl(), data.decode(cs, 'replace')
    except Exception as e:
        print('  failed:', url, type(e).__name__, getattr(e, 'code', ''), flush=True)
        return url, None


def plain(h):
    h = re.sub(r'(?is)<(script|style|noscript|svg|template)\b.*?</\1>', ' ', h)
    h = re.sub(r'(?i)<(br|/p|/div|/li|/tr|/h\d|/section|/td|/th|/a)\b[^>]*>', ' \n ', h)
    return re.sub(r'[ \t\r\f\v]+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()


def flat(s):
    return re.sub(r'\s+', ' ', s).strip()


# ---------------------------------------------------------------- probe
def probe(out, urls):
    d = out / 'probe'
    d.mkdir(parents=True, exist_ok=True)
    report = []
    for u in urls:
        fu, t = get(u)
        name = re.sub(r'[^a-z0-9]+', '-', u.lower().split('://', 1)[-1]).strip('-')[:90]
        if t is not None:
            (d / f'{name}.txt').write_text(t[:800_000])
        report.append({'url': u, 'final': fu, 'ok': t is not None, 'bytes': len(t or ''), 'file': f'{name}.txt' if t else None,
                       'scripts': sorted(set(re.findall(r'<script[^>]+src="([^"]+)"', t or '')))[:60],
                       'endpoints': sorted(set(re.findall(r'(?:wp-json/[a-z0-9_/.-]+|admin-ajax\.php[^"\'\s]*|/api/[a-z0-9_/.-]+)', t or '', re.I)))[:60]})
    (d / 'report.json').write_text(json.dumps(report, indent=1))
    print(json.dumps(report, indent=1)[:4000])


# ---------------------------------------------------------------- HMA (Halal Monitoring Authority, Canada)
PROV = r'ON|Ontario|QC|Quebec|AB|Alberta|BC|British Columbia|MB|Manitoba|NS|Nova Scotia|NB|New Brunswick|SK|Saskatchewan|NL|PE'
REGION = {'ON': 'Ontario', 'QC': 'Quebec', 'AB': 'Alberta', 'BC': 'British Columbia', 'MB': 'Manitoba', 'NS': 'Nova Scotia', 'NB': 'New Brunswick',
          'SK': 'Saskatchewan', 'NL': 'Newfoundland and Labrador', 'PE': 'Prince Edward Island'}
POSTAL = re.compile(r'\b[ABCEGHJ-NPRSTVXY]\d[A-Z][ -]?\d[A-Z]\d\b')


def hma_address(card):
    """Port of certifier-import's hmaAddress: the address is what follows the last phone, email or 'Other
    Locations' marker, up to the postal code (or, without one, the province)."""
    post = POSTAL.search(card)
    prov = re.search(rf',?\s*\b(?:{PROV})\b', card)
    end = post.end() if post else prov.end() if prov else -1
    if end < 0:
        return None
    before = card[:end]
    cut = 0
    for rx in (r'\(?\d{3}\)?[ .-]?\d{3}[ .-]\d{4}', r'\S+@\S+', r'📍\s?[A-Z][\w\']*(?: [A-Z][\w\']*)*', r'Other Locations', r'(?i)\(store manager\)'):
        for m in re.finditer(rx, before):
            cut = max(cut, m.end())
    a = re.sub(r'^[\s,–-]+', '', before[cut:]).strip()
    return a[:200] if re.search(r'\d', a) and len(a) >= 8 else None


def hma_index_links(url, kind):
    fu, t = get(url)
    if not t:
        return None, []
    links = []
    for m in re.finditer(r'(?is)<a\b[^>]*href="(https://(?:hma\.)?hmacanada\.org/[^"#?]+)"[^>]*>(.*?)</a>', t):
        href, label = m.group(1), flat(plain(m.group(2)))
        path = urllib.parse.urlsplit(href).path.strip('/')
        if not label or not path or path.count('/') > 1:
            continue
        if path.split('/')[0] in ('hma-certified-restaurants', 'hma-certified-stores') and '/' in path or (
                '/' not in path and not re.match(r'^(hma-|certified|about|contact|category|tag|author|page|wp-|feed|news|events|blog|halal-|faq|services|apply|media|login|cart|shop|donat|privacy|terms|\d{4})', path)):
            links.append({'url': href if href.endswith('/') else href + '/', 'label': label, 'kind': kind})
    # Keep the first label per page, in page order.
    seen, out = set(), []
    for l in links:
        if l['url'] not in seen:
            seen.add(l['url'])
            out.append(l)
    return t, out


def hma(out):
    d = out / 'hma'
    d.mkdir(parents=True, exist_ok=True)
    lists = {'restaurant': 'https://hmacanada.org/hma-certified-restaurants/', 'store': 'https://hmacanada.org/hma-certified-stores/'}
    listed, index_text = [], {}
    for kind, url in lists.items():
        t, links = hma_index_links(url, kind)
        index_text[kind] = flat(plain(t or ''))[:60_000]
        # Only links whose label also appears in the list's own text, and not navigation.
        links = [l for l in links if len(l['label']) >= 3 and l['label'].lower() not in ('home', 'read more', 'view', 'learn more')]
        print(kind, len(links), 'outlets linked from', url, flush=True)
        listed += links
    if not listed:
        sys.exit('HMA lists unreachable this time: nothing written, the last results stay')
    (d / 'index_text.json').write_text(json.dumps(index_text, ensure_ascii=False, indent=0))
    rows = []
    for i, l in enumerate(listed):
        fu, t = get(l['url'])
        if not t:
            rows.append({**l, 'error': 'page'})
            continue
        txt = flat(plain(t))
        crumb = re.search(r'"position":3,"name":"([^"]+)"', t)
        title = re.search(r'(?is)<title>(.*?)</title>', t)
        name = html.unescape((crumb.group(1) if crumb else (title.group(1) if title else '')).replace('\\u0026', '&').replace('\\/', '/'))
        name = re.split(r'\s+[|–-]\s+', name)[0].strip() or l['label']
        # The outlet card: from "Certified Restaurant"/"Certified Store" to the "All ..." link after it. Store pages put
        # the name, phone and address before "Certified Products" / "Certified Outlet Overview" instead.
        start = next((txt.find(k) for k in ('Certified Restaurant ', 'Certified Store ') if txt.find(k) >= 0), -1)
        if start >= 0:
            end = txt.find('All ', start + 20)
            card = txt[start:end if end > start else start + 700]
        else:
            stop = min([i for i in (txt.find('Certified Products'), txt.find('Certified Outlet Overview')) if i >= 0] or [-1])
            at0 = txt.rfind(name, 0, stop) if stop > 0 else -1
            card = txt[max(0, at0 - 40):stop] if at0 >= 0 else (txt[max(0, stop - 700):stop] if stop > 0 else '')
        head = txt[:min(len(txt), 2500)]
        at = card.find(name)
        addr = hma_address(card[at + len(name):] if at >= 0 else card[card.find(' ') + 1:]) if card else None
        scope = re.search(r'Certified Products (.{3,300}?) Certified Outlet Overview', txt)
        phone = re.search(r'\(?\d{3}\)?[ .-]?\d{3}[ .-]\d{4}', card)
        web = re.search(r'\b(?:https?://)?(?:www\.)[a-z0-9.-]+\.[a-z]{2,}\b', card, re.I)
        valid = re.search(r'(?i)(?:valid|expir\w*|until)\s*(?:date)?\s*:?\s*([A-Z][a-z]+ \d{1,2},? \d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}/\d{1,2}/\d{4})', txt)
        rows.append({**l, 'page': fu, 'name': name, 'address': addr, 'phone': phone.group(0) if phone else None, 'website': web.group(0) if web else None,
                     'scope': flat(scope.group(1)) if scope else None, 'valid_until_text': valid.group(1) if valid else None,
                     'card': card[:900], 'head': head, 'read_on': TODAY})
        if i % 20 == 0:
            print(i, 'outlet pages read', flush=True)
    (d / 'outlets.json').write_text(json.dumps({'read_on': TODAY, 'lists': lists, 'outlets': rows}, ensure_ascii=False, indent=1))
    print(len(rows), 'HMA outlets;', sum(1 for r in rows if r.get('address')), 'with an address', flush=True)


# ---------------------------------------------------------------- geocoding (OpenStreetMap data)
def geocode(out, file):
    path = pathlib.Path(file)
    data = json.loads(path.read_text())
    items = data['outlets'] if isinstance(data, dict) and 'outlets' in data else data
    cache_p = out / 'geocache.json'
    cache = json.loads(cache_p.read_text()) if cache_p.exists() else {}
    n = 0
    for r in items:
        if r.get('lat') is not None or not r.get('address'):
            continue
        q = re.sub(r'#\s*\w+|\b(?:unit|suite|ste\.?)\s*\w+', '', r['address'], flags=re.I).strip(' ,')
        if q not in cache:
            hit = None
            time.sleep(1.1)
            try:
                req = urllib.request.Request('https://photon.komoot.io/api/?limit=1&q=' + urllib.parse.quote(q), headers={'User-Agent': UA})
                with urllib.request.urlopen(req, timeout=20) as resp:
                    f = [x for x in json.load(resp).get('features', []) if (x.get('properties', {}).get('countrycode') or '').lower() == 'ca']
                    if f:
                        p = f[0]['properties']
                        hit = {'lat': f[0]['geometry']['coordinates'][1], 'lng': f[0]['geometry']['coordinates'][0], 'by': 'photon',
                               'match': ' '.join(str(p.get(k, '')) for k in ('housenumber', 'street', 'city', 'postcode')).strip()}
            except Exception:
                pass
            if not hit:
                time.sleep(1.1)
                try:
                    req = urllib.request.Request('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ca&q=' + urllib.parse.quote(q), headers={'User-Agent': UA})
                    with urllib.request.urlopen(req, timeout=20) as resp:
                        j = json.load(resp)
                        if j:
                            hit = {'lat': float(j[0]['lat']), 'lng': float(j[0]['lon']), 'by': 'nominatim', 'match': j[0].get('display_name', '')[:160]}
                except Exception:
                    pass
            cache[q] = hit
            n += 1
        if cache.get(q):
            r.update({'lat': cache[q]['lat'], 'lng': cache[q]['lng'], 'coords_by': cache[q]['by'], 'coords_match': cache[q]['match']})
    cache_p.write_text(json.dumps(cache, ensure_ascii=False, indent=0))
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print(n, 'addresses looked up;', sum(1 for r in items if r.get('lat') is not None), 'of', len(items), 'on the map', flush=True)


# ---------------------------------------------------------------- Overture candidates
CUISINE_CATS = (r'halal|middle_eastern|pakistani|indian|afghan|turkish|lebanese|persian|iranian|arab|mediterranean|falafel|kebab|kabob|shawarma|'
                r'somali|ethiopian|eritrean|egyptian|moroccan|syrian|bangladeshi|malaysian|indonesian|uzbek|kurdish|iraqi|yemeni|palestinian|'
                r'jordanian|sudanese|nigerian|senegalese|afghani|caucasian|tajik|bosnian|albanian|butcher|meat_shop|international_grocery|'
                r'ethnic_grocery|asian_grocery|indian_grocery')
NAME_WORDS = r'halal|zabih|zabeeh|shawarma|shawerma|kabob|kebab|kabab|biryani|karahi|tikka|falafel|nihari|haleem|mandi|chapli|tandoor|doner|döner|gyro'


def overture(out, releases):
    import duckdb
    con = duckdb.connect()
    con.execute("INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2';")
    rel = None
    for r in releases:
        try:
            if con.execute(f"SELECT count(*) FROM glob('s3://overturemaps-us-west-2/release/{r}/theme=places/type=place/*')").fetchone()[0]:
                rel = r
                break
        except Exception as e:
            print('release', r, 'not found', type(e).__name__, flush=True)
    if not rel:
        sys.exit('no Overture release found')
    print('Overture release', rel, flush=True)
    src = f"s3://overturemaps-us-west-2/release/{rel}/theme=places/type=place/*"
    rows = con.execute(f"""
      SELECT id, names.primary AS name, taxonomy.primary AS category, taxonomy.alternates AS alternates,
             addresses[1].freeform AS address, addresses[1].locality AS city, addresses[1].region AS region, addresses[1].postcode AS postcode,
             upper(addresses[1].country) AS country, round(bbox.ymin, 6) AS lat, round(bbox.xmin, 6) AS lng,
             websites[1] AS website, phones[1] AS phone, round(confidence, 3) AS confidence, operating_status,
             list_transform(sources, lambda s: s.dataset) AS datasets, list_transform(sources, lambda s: s.license) AS licences
      FROM read_parquet('{src}', hive_partitioning = 1)
      WHERE bbox.xmin BETWEEN -141.1 AND -52.5 AND bbox.ymin BETWEEN 41.6 AND 70.0
        AND upper(addresses[1].country) = 'CA'
        AND coalesce(operating_status, 'open') <> 'permanently_closed'
        AND coalesce(confidence, 0) >= 0.55
        AND names.primary IS NOT NULL
        AND (regexp_matches(coalesce(taxonomy.primary, ''), '{CUISINE_CATS}')
             OR len(list_filter(coalesce(taxonomy.alternates, []), lambda c: regexp_matches(c, '{CUISINE_CATS}'))) > 0
             OR regexp_matches(lower(names.primary), '{NAME_WORDS}'))
    """).fetchall()
    cols = ['id', 'name', 'category', 'alternates', 'address', 'city', 'region', 'postcode', 'country', 'lat', 'lng', 'website', 'phone', 'confidence',
            'operating_status', 'datasets', 'licences']
    items = [dict(zip(cols, r)) for r in rows]
    d = out / 'overture'
    d.mkdir(parents=True, exist_ok=True)
    (d / 'candidates.json').write_text(json.dumps({'release': rel, 'credit': '© Overture Maps Foundation (overturemaps.org); sources Meta, Microsoft, Foursquare and others, CDLA-Permissive-2.0, Apache-2.0 and other open licences per record', 'items': items}, ensure_ascii=False, separators=(',', ':')))
    by = {}
    for i in items:
        by[i['region'] or '?'] = by.get(i['region'] or '?', 0) + 1
    print(len(items), 'candidates,', sum(1 for i in items if i['website']), 'with a website;', by, flush=True)


# ---------------------------------------------------------------- websites
def evidence(out, files, limit):
    import overture_evidence as oe
    items = []
    for f in files:
        j = json.loads(pathlib.Path(f).read_text())
        src = 'overture' if 'items' in j else 'existing'
        for p in (j['items'] if 'items' in j else j):
            if p.get('website') and not oe.NOT_OWN.search(p['website']):
                items.append({**p, 'from': src})
    # One read per website: places sharing a site (branches) are read once.
    by_site = {}
    for p in items:
        key = re.sub(r'^https?://(www\.)?', '', p['website'].strip().lower()).rstrip('/')
        by_site.setdefault(key, []).append(p)
    order = sorted(by_site.values(), key=lambda ps: (0 if any(x.get('from') == 'existing' for x in ps) else 1,
                                                       0 if any((x.get('region') or '') in ('ON', 'Ontario') for x in ps) else 1))
    order = order[:limit]
    print(len(items), 'places,', len(by_site), 'websites;', len(order), 'to read', flush=True)
    results, verdicts, done = [], {}, 0
    with cf.ThreadPoolExecutor(12) as pool:
        for ps, r in zip(order, pool.map(lambda ps: oe.safe_read(ps[0]), order)):
            done += 1
            verdicts[r['verdict']] = verdicts.get(r['verdict'], 0) + 1
            for p in ps:
                results.append({'from': p.get('from'), 'id': p.get('id'), 'slug': p.get('slug'), 'name': p.get('name'), 'address': p.get('address'), 'city': p.get('city'),
                                'region': p.get('region'), 'postcode': p.get('postcode'), 'country': p.get('country') or 'CA', 'lat': p.get('lat'), 'lng': p.get('lng'),
                                'website': p.get('website'), 'phone': p.get('phone'), 'category': p.get('category'), 'confidence': p.get('confidence'), 'licences': p.get('licences'),
                                'verdict': r['verdict'], 'quote': r.get('quote'), 'page': r.get('page'), 'certifier_named': r.get('certifier'), 'read_on': TODAY})
            if done % 200 == 0:
                print(done, 'sites read', verdicts, flush=True)
    d = out / 'evidence'
    d.mkdir(parents=True, exist_ok=True)
    (d / 'evidence.json').write_text(json.dumps({'read_on': TODAY, 'sites_read': len(order), 'verdicts': verdicts,
                                                 'results': [x for x in results if x['verdict'] in ('halal', 'some', 'not_halal', 'mentions')],
                                                 'silent': [{'id': x['id'], 'slug': x['slug'], 'verdict': x['verdict']} for x in results if x['verdict'] not in ('halal', 'some', 'not_halal', 'mentions')]},
                                                ensure_ascii=False, indent=0))
    print(len(order), 'sites read:', verdicts, flush=True)


if __name__ == '__main__':
    cmd, out = sys.argv[1], pathlib.Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    if cmd == 'probe':
        probe(out, sys.argv[3:])
    elif cmd == 'hma':
        hma(out)
    elif cmd == 'geocode':
        geocode(out, sys.argv[3])
    elif cmd == 'overture':
        overture(out, sys.argv[3].split(',') if len(sys.argv) > 3 else ['2026-12-17.0', '2026-12-16.0', '2026-12-10.0', '2026-12-09.0', '2026-11-18.0'])
    elif cmd == 'evidence':
        evidence(out, [a for a in sys.argv[3:] if not a.startswith('--limit=')], int(next((a.split('=')[1] for a in sys.argv[3:] if a.startswith('--limit=')), '6000')))
    else:
        sys.exit('unknown command')
