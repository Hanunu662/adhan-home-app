"""Checks Overture Maps places labelled halal_restaurant one by one: does the restaurant's OWN website say it serves
halal food? Only places whose own site says so (a quoted line and the page it's on) are kept, as evidence for
Adhanest to show them as "Restaurant says halal" with that quote. A label in a listing is never enough on its own.

Same rules as Adhanest's halal-site-check function (backend/supabase/functions/halal-site-check/read.ts), plus the
word for halal in the other languages these sites are written in. robots.txt is respected (as AdhanHomeBot), at most
four pages per site (home, then a halal, FAQ, about or menu page), one site at a time per host, a gentle pace.

  python data-pipeline/overture_evidence.py --places overture/halal.json --out out/evidence
Writes out/evidence/evidence.json: {"checked", "kept": [...], "verdicts": {...}}.
"""
import argparse, concurrent.futures as cf, datetime, html, json, pathlib, re, threading, time, unicodedata, urllib.parse, urllib.request, urllib.robotparser

UA = 'AdhanHomeBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; reads a restaurant page once for its halal statement)'
NOT_OWN = re.compile(r'facebook|instagram|share\.google|wa\.me|whatsapp|linktr|tiktok|ubereats|doordash|deliveroo|just-?eat|grubhub|foodpanda|talabat|zomato|swiggy|google\.|yelp|tripadvisor|menulog|skipthedishes|grab\.com|gojek|wolt|glovo|thefork|opentable|bit\.ly|tinyurl', re.I)
# Countries where halal food is harder to find go first.
FIRST = ['JP', 'KR', 'TW', 'CN', 'HK', 'VN', 'TH', 'PH', 'KH', 'LA', 'MM', 'MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'IT', 'ES', 'PT', 'GR', 'PL',
         'CZ', 'HU', 'RO', 'RS', 'HR', 'SI', 'SK', 'BG', 'UA', 'RU', 'GE', 'FI', 'NO', 'SE', 'DK', 'IS', 'IE', 'AU', 'NZ', 'ZA', 'CH', 'AT']

# ---- the wording (read.ts, with other languages added) ----
HALAL = re.compile(r'\b(halal|halāl|halaal|zabi?hah?|dhabiha)\b|حلال|ハラール|ハラル|할랄|清真|ฮาลาล|халяль|халал', re.I)
NOT = re.compile(r"\b(not|no|isn['’]?t|aren['’]?t|non|pas|sin|senza|kein|keine|tidak|bukan)[\s-]+(?:[a-zà-ÿ]+\s+){0,2}(halal|zabi?hah?)\b(?![\s-]*certif)|\bhalal\b[^.]{0,30}\b(not available|unavailable|no longer)\b", re.I)
ALL = re.compile(
    r"\b(100\s?%|all|fully|entirely|only|every(?:thing)?|exclusively|completely|tout|toute|toutes|tous|uniquement|todo|toda|todos|solo|tutto|tutta|alles|nur|semua|hanya)\b[^.!?]{0,60}\b(halal|zabi?hah?)\b"
    r"|\b(halal|zabi?hah?)\b[- ](certified|certifi[ée]e?s?|certificad[oa]s?|certificat[oa]|zertifiziert)"
    r"|\b(certified|certifi[ée]e?s?|certificad[oa]s?|certificat[oa]|zertifiziert|bersertifikat|tersertifikasi|sertifikat)\b[^.!?]{0,25}\bhalal\b"
    r"|\b(we are|we're|is|are|everything is|nous sommes|est|somos|es|siamo|sind|ist|adalah)\s+(a\s+)?(100\s?%\s+)?halal\b"
    r"|\bhalal (restaurant|kitchen|food|meat|meats|cuisine|menu)\b|\b(restaurant|cuisine|viande|viandes|restaurante|carne|carnes|ristorante|cucina|fleisch|küche|makanan|restoran|daging)\s+halal\b"
    r"|\b(halal|zabi?hah?)\b[^.!?]{0,25}\bonly\b|\bserves?\s+(only\s+)?(halal|zabi?hah?)\b"
    r"|حلال|ハラール認証|ハラル認証|할랄\s?인증|清真|ฮาลาล", re.I)
SOME = re.compile(r"\bhalal\b[^.!?]{0,30}\b(options?|available|on request|upon request|menu items?|items?|disponible|disponibles|opciones?|opzioni|tersedia)\b|\b(some|selected|select|certain|quelques|certains|algunos|alcuni)\b[^.!?]{0,30}\bhalal\b|\bhalal\s+(chicken|beef|lamb|goat|veal|turkey|mutton|wings|burgers?|poulet|boeuf|bœuf|agneau|pollo|cordero|ayam)\b|ハラール(対応|メニュー)|할랄\s?메뉴", re.I)
ONE_MEAT = re.compile(r'\b(chicken|beef|lamb|goat|veal|turkey|mutton|poulet|boeuf|bœuf|agneau|pollo|cordero|ayam)\b', re.I)
WHOLE = re.compile(r'\b(meat|meats|food|foods|menu|everything|entire|kitchen|restaurant|cuisine|ingredients|viande|viandes|carne|carnes|restaurante|ristorante|makanan|restoran|tout|todo|tutto)\b|認証|인증|清真|ฮาลาล|حلال', re.I)
CERTIFIERS = [(re.compile(p, re.I), n) for p, n in [
    (r'\bHMA\b|halal monitoring authority', 'HMA'), (r'\bHMC\b|halal monitoring committee', 'HMC'), (r'\bISNA\b', 'ISNA'),
    (r'\bIFANCA\b', 'IFANCA'), (r'\bHFSAA\b|halal food standards alliance', 'HFSAA'), (r'halal monitoring services|\bHMS\b', 'HMS'),
    (r'halal food authority|\bHFA\b', 'HFA'), (r'\bJAKIM\b', 'JAKIM'), (r'\bMUIS\b', 'MUIS'), (r'\bMUI\b', 'MUI'), (r'\bESMA\b', 'ESMA'),
    (r'halal advisory group|\bHAG\b', 'Halal Advisory Group'), (r'\bHIA\b|halal integrity alliance', 'HIA'), (r'\bAFIC\b', 'AFIC'),
    (r'halal food council', 'Halal Food Council'), (r'\bSANHA\b', 'SANHA'), (r'\bMJC\b', 'MJC'), (r'\bHMCC\b|ahmcc', 'AHMCC'),
    (r'\bAVS\b|a votre service', 'AVS'), (r'\bJMA\b|japan muslim association|日本ムスリム協会', 'Japan Muslim Association'),
    (r'\bJHA\b|japan halal association|日本ハラール協会', 'Japan Halal Association'), (r'\bKMF\b|korea muslim federation|한국이슬람교', 'Korea Muslim Federation'),
    (r'\bCICOT\b', 'CICOT'), (r'halal italia', 'Halal Italia'), (r'instituto halal', 'Instituto Halal')]]


def text_of(page):
    body = re.sub(r'(?is)<(script|style|noscript|svg|template)\b.*?</\1>', ' ', page)
    title = re.search(r'(?is)<title[^>]*>(.*?)</title>', body)
    body = re.sub(r'(?i)<(br|/p|/div|/li|/tr|/h\d|/section|/td|/th)\b[^>]*>', '\n', body)
    body = html.unescape(re.sub(r'<[^>]+>', ' ', body))
    return (html.unescape(title.group(1)).strip() if title else ''), body


def sentences(body):
    out = []
    for line in body.split('\n'):
        line = re.sub(r'\s+', ' ', line).strip()
        if not line:
            continue
        for s in re.split(r'(?<=[.!?。！？])\s+', line):
            s = s.strip()
            if 3 <= len(s) <= 600:
                out.append(s)
    return out


def judge(lines):
    hits = [s for s in lines if HALAL.search(s)]
    if not hits:
        return {'verdict': 'silent', 'quote': None, 'certifier': None}
    named = next((n for s in hits for r, n in CERTIFIERS if r.search(s)), None)
    neg = next((s for s in hits if NOT.search(s)), None)
    every = [s for s in hits if ALL.search(s) and not NOT.search(s)]
    whole = next((s for s in every if not ONE_MEAT.search(s) or WHOLE.search(s)), None)
    some = next((s for s in every if ONE_MEAT.search(s) and not WHOLE.search(s)), None) or next((s for s in hits if SOME.search(s) and not NOT.search(s)), None)
    cut = lambda s: s if len(s) <= 300 else re.sub(r'\s+\S*$', '', s[:297]) + '…'
    if neg and not whole:
        return {'verdict': 'not_halal', 'quote': cut(neg), 'certifier': None}
    if whole:
        return {'verdict': 'halal', 'quote': cut(whole), 'certifier': named}
    if some:
        return {'verdict': 'some', 'quote': cut(some), 'certifier': named}
    return {'verdict': 'mentions', 'quote': cut(hits[0]), 'certifier': named}


# ---- fetching politely ----
_robots, _locks, _guard = {}, {}, threading.Lock()


def ok_host(u):
    h = (u.hostname or '').lower()
    return u.scheme in ('http', 'https') and '.' in h and not re.match(r'^\d+\.\d+\.\d+\.\d+$', h) and not h.endswith(('.local', '.internal', '.localhost'))


def fetch(url, limit=1_200_000):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'text/html,text/plain;q=0.9'})
    with urllib.request.urlopen(req, timeout=12) as r:
        if not re.search(r'text/(html|plain)|xhtml', r.headers.get('Content-Type', '')):
            return r.geturl(), ''
        data = r.read(limit)
        cs = r.headers.get_content_charset() or 'utf-8'
    return r.geturl(), data.decode(cs, 'replace')


def allowed(url):
    p = urllib.parse.urlsplit(url)
    root = f'{p.scheme}://{p.netloc}'
    with _guard:
        rp = _robots.get(root)
    if rp is None:
        rp = urllib.robotparser.RobotFileParser()
        try:
            req = urllib.request.Request(root + '/robots.txt', headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=10) as r:
                rp.parse(r.read(200_000).decode('utf-8', 'replace').splitlines())
        except urllib.error.HTTPError as e:
            rp.parse([] if e.code >= 400 else ['User-agent: *', 'Disallow: /'])
        except Exception:
            rp.parse([])
        with _guard:
            _robots[root] = rp
    return rp.can_fetch(UA, url)


def read_site(place):
    site = place['website'].strip()
    if not re.match(r'^https?://', site, re.I):
        site = 'https://' + site
    start = urllib.parse.urlsplit(site)
    if not ok_host(start):
        return {'verdict': 'error'}
    host = start.netloc.lower().removeprefix('www.')
    with _guard:
        lock = _locks.setdefault(host, threading.Lock())
    with lock:  # one page at a time per site
        if not allowed(site):
            return {'verdict': 'blocked'}
        try:
            url, page = fetch(site)
        except Exception:
            return {'verdict': 'error'}
        pages = [(url, *text_of(page))]
        base = urllib.parse.urlsplit(url)
        links = []
        for m in re.finditer(r'(?is)<a\b[^>]*href\s*=\s*["\']([^"\'#]+)["\'][^>]*>(.{0,200}?)</a>', page):
            try:
                u = urllib.parse.urlsplit(urllib.parse.urljoin(url, m.group(1)))
            except ValueError:
                continue
            if u.scheme not in ('http', 'https') or u.netloc.lower().removeprefix('www.') != base.netloc.lower().removeprefix('www.'):
                continue
            t = (u.path + ' ' + re.sub(r'<[^>]+>', ' ', m.group(2))).lower()
            rank = 0 if re.search(r'halal|zabiha|ハラール|할랄|清真', t) else 1 if re.search(r'faq|question', t) else 2 if re.search(r'about|story|who-we-are|propos|nosotros|chi-siamo', t) else 3 if re.search(r'menu|carta|carte|speisekarte|メニュー', t) else 9
            if rank < 9 and not re.search(r'\.(pdf|jpe?g|png|webp|gif|zip|docx?)$', u.path, re.I):
                links.append((rank, urllib.parse.urlunsplit(u)))
        seen = {url.rstrip('/')}
        for _, link in sorted(links):
            if len(pages) >= 4:
                break
            if link.rstrip('/') in seen or not allowed(link):
                continue
            seen.add(link.rstrip('/'))
            time.sleep(0.5)
            try:
                u2, p2 = fetch(link)
                if p2:
                    pages.append((u2, *text_of(p2)))
            except Exception:
                pass
    # The site has to be this restaurant's: its name (a distinctive word of it) appears somewhere on these pages.
    words = [w for w in re.findall(r'[a-z0-9]{4,}', unicodedata.normalize('NFKD', place['name']).lower()) if w not in GENERIC]
    hay = unicodedata.normalize('NFKD', ' '.join(t + ' ' + b for _, t, b in pages)).lower()
    if words and not any(w in hay for w in words) and not (place['name'] in hay):
        return {'verdict': 'not_theirs'}
    best = {'verdict': 'silent', 'quote': None, 'certifier': None, 'page': None}
    order = ['halal', 'not_halal', 'some', 'mentions', 'silent']
    for u, _, body in pages:
        j = judge(sentences(body))
        if order.index(j['verdict']) < order.index(best['verdict']):
            best = {**j, 'page': u}
    return best


def safe_read(place):
    try:
        return read_site(place)
    except Exception:  # one odd site never stops the rest
        return {'verdict': 'error'}


GENERIC = {'restaurant', 'restaurants', 'grill', 'kitchen', 'shawarma', 'halal', 'cuisine', 'house', 'food', 'foods', 'cafe', 'pizza', 'express', 'the', 'and', 'bar', 'lounge', 'market',
           'bakery', 'sweets', 'burger', 'burgers', 'chicken', 'indian', 'pakistani', 'lebanese', 'turkish', 'middle', 'eastern', 'mediterranean', 'kebab', 'doner', 'restaurante', 'ristorante'}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--places', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--limit', type=int, default=4000)
    ap.add_argument('--min-confidence', type=float, default=0.6)
    a = ap.parse_args()
    data = json.loads(pathlib.Path(a.places).read_text())
    items = [p for p in data['items'] if p.get('website') and not NOT_OWN.search(p['website']) and (p.get('confidence') or 0) >= a.min_confidence]
    items.sort(key=lambda p: (FIRST.index(p['country']) if p.get('country') in FIRST else len(FIRST), -(p.get('confidence') or 0)))
    items = items[: a.limit]
    print(f'{len(items)} places with their own website to check', flush=True)
    kept, verdicts = [], {}
    done = 0
    with cf.ThreadPoolExecutor(12) as pool:
        for p, r in zip(items, pool.map(safe_read, items)):
            done += 1
            verdicts[r['verdict']] = verdicts.get(r['verdict'], 0) + 1
            if r['verdict'] in ('halal', 'some') and r.get('quote'):
                kept.append({**{k: p.get(k) for k in ('id', 'name', 'address', 'city', 'region', 'country', 'lat', 'lng', 'website', 'phone', 'confidence', 'licences')},
                             'verdict': r['verdict'], 'quote': r['quote'], 'page': r['page'], 'certifier_named': r.get('certifier')})
            if done % 200 == 0:
                print(f'{done} checked, {len(kept)} say halal on their own site', flush=True)
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    (out / 'evidence.json').write_text(json.dumps({
        'checked': len(items), 'read': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'release': data.get('release'), 'credit': data.get('credit'), 'verdicts': verdicts, 'kept': kept,
    }, ensure_ascii=False, indent=1))
    print(f'{len(items)} checked: {verdicts}; kept {len(kept)}')


if __name__ == '__main__':
    main()
