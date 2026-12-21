"""Finds mosque websites the open map data doesn't list, so Adhanest's timetable reader can read their own iqamah times.

Most of the 532,000 mosques in the directory have no website in OpenStreetMap, Overture or Wikidata. Common Crawl's
public web graph (https://commoncrawl.org/web-graphs, free to use) lists every registered domain its crawler saw.
This picks the domains whose names look like a mosque's (masjid, mosque, moschee, mosquée, camii, jamia, islamic
centre... in many languages), opens each home page once (robots.txt respected, Adhanest's own user agent, one request
per site, nothing behind a login), and keeps only the pages that are plainly a mosque's own site and talk about
prayers. From those it writes down a few public facts: the site's name, where its own map pin or address puts it,
its postcode and phone number. Nothing else from the page is kept.

The matching to a mosque in the directory happens in the database (Supabase function website-discover), and only
where the site's own map pin sits within a few hundred metres of that mosque and the names agree, so a site is never
attached to the wrong mosque on a guess.

  python data-pipeline/discover_websites.py --out out/discovery
Writes out/discovery/candidates.json: {"made", "release", "domains_seen", "checked", "sites": [{"domain", "url",
"name", "geo": [[lat, lng]], "postcodes", "phones", "prayer_links"}]}
"""
import argparse, concurrent.futures, datetime, gzip, html, io, json, pathlib, re, sys, threading, time, urllib.parse, urllib.request, urllib.robotparser

UA = 'AdhanestBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; finds mosque timetables)'
BASE = 'https://data.commoncrawl.org/projects/hyperlinkgraph'
RELEASES = ['cc-main-2026-sep-oct-nov', 'cc-main-2026-aug-sep-oct', 'cc-main-2026-jul-aug-sep', 'cc-main-2026-jun-jul-aug', 'cc-main-2026-may-jun-jul']

# Words in a domain name that point at a mosque, in the languages mosques name themselves in (domain names are
# Latin letters or punycode). Broad words like "muslim" or "islamic" bring in shops and blogs too; the page check
# below throws those out.
DOMAIN_WORDS = re.compile(
    r'masjid|masjed|mesjid|musjid|masged|mosque|mosquee|moschee|moskee|moske|moskeen|mezquita|mesquita|moschea|meczet|'
    r'dzamij|xhami|camii|camisi|jamia|jamea|jaame|jaamia|jamiat|jame-|jamemasjid|islamic|islamique|islamisch|islamico|islamska|'
    r'islamcent|islamicent|islamsk|muslim|musulman|moslim|moslem|ummah|musalla|musallah|imambar|markaz|darul|'
    r'daralsalam|tawheed|tawhid|taqwa|alnoor|al-noor|annoor|alfalah|al-falah',
    re.I)
# Domains that are plainly not one mosque's own site.
NOT_A_MOSQUE = re.compile(r'shop|store|fashion|halal(food|meat)|travel|tours|hajj|umrah|bank|finance|news|tv|radio|'
                          r'quiz|game|apps?$|dating|marriage|matrimon|wedding|hijab|abaya|perfume|book(s|store)?$', re.I)

PRAYER_WORDS = re.compile(
    r'\b(salah|salat|salaat|iqamah|iqama|iqamat|jama.?at|jamaat|jumu.?ah|jumma|jummah|juma|namaz|prayer times?|'
    r'prayer timetable|friday prayer|congregational prayer|horaires? de pri[eè]re|heures? de pri[eè]re|gebetszeiten|'
    r'namaz vakit|vakitleri|horarios? de (oraci[oó]n|rezo)|gebedstijden|orari (di|della) preghiera|godziny modlitw|'
    r'mawaqit|أوقات الصلاة|مواقيت الصلاة|الإقامة|نماز|اوقات نماز)\b', re.I)
MOSQUE_WORDS = re.compile(
    r'\b(masjid|masjed|musjid|mosque|mosqu[eé]e|moschee|moskee|moske|mezquita|mesquita|moschea|meczet|d[zž]amija|xhamia|'
    r'camii|cami|jamia|jami|jame|islamic (centre|center|society|association|community|cultural)|centre islamique|'
    r'islamisches zentrum|islamitisch|musalla|imambargah|مسجد|جامع|مصلى)\b', re.I)

robots, robots_lock = {}, threading.Lock()


def allowed(url):
    p = urllib.parse.urlsplit(url)
    root = f'{p.scheme}://{p.netloc}'
    with robots_lock:
        rp = robots.get(root)
    if rp is None:
        rp = urllib.robotparser.RobotFileParser()
        try:
            req = urllib.request.Request(root + '/robots.txt', headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=12) as r:
                rp.parse(r.read(200_000).decode('utf-8', 'replace').splitlines())
        except urllib.error.HTTPError as e:
            rp.parse([] if e.code in (404, 410) else ['User-agent: *', 'Disallow: /'])
        except Exception:
            rp.parse([])
        with robots_lock:
            robots[root] = rp
    return rp.can_fetch(UA, url)


def domains(release, limit=None):
    """Registered domains from the web graph's domain list whose names look like a mosque's."""
    for path in (f'{BASE}/{release}/domain/{release}-domain-vertices.txt.gz',):
        req = urllib.request.Request(path, headers={'User-Agent': UA})
        with urllib.request.urlopen(req, timeout=120) as r, gzip.open(r, 'rt', encoding='utf-8', errors='replace') as f:
            seen = 0
            for line in f:
                seen += 1
                parts = line.rstrip('\n').split('\t')
                if len(parts) < 2:
                    continue
                rev = parts[1]
                labels = rev.split('.')
                name = '.'.join(reversed(labels))
                core = '.'.join(labels[1:]) if len(labels) > 1 else name  # the part before the TLD
                if DOMAIN_WORDS.search(core) and not NOT_A_MOSQUE.search(core):
                    yield name, seen
                if limit and seen >= limit:
                    return


def fetch(url, max_bytes=900_000):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5'})
    with urllib.request.urlopen(req, timeout=15) as r:
        if 'html' not in (r.headers.get('Content-Type') or 'text/html'):
            return None, r.geturl()
        data = r.read(max_bytes)
        charset = r.headers.get_content_charset() or 'utf-8'
    return data.decode(charset, 'replace'), r.geturl()


def text_of(page):
    page = re.sub(r'(?is)<(script|style|noscript|svg|template)\b.*?</\1>', ' ', page)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', page))).strip()


def first(pattern, page):
    m = re.search(pattern, page, re.I | re.S)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', m.group(1)))).strip()[:140] if m else ''


GEO = [
    re.compile(r'!3d(-?\d{1,2}\.\d{3,})!4d(-?\d{1,3}\.\d{3,})'),                     # Google Maps embed: !3d<lat>!4d<lng>
    re.compile(r'!2d(-?\d{1,3}\.\d{3,})!3d(-?\d{1,2}\.\d{3,})'),                     # Google Maps embed: !2d<lng>!3d<lat>
    re.compile(r'google\.[a-z.]+/maps[^"\'\s<>]*?@(-?\d{1,2}\.\d{3,}),(-?\d{1,3}\.\d{3,})'),
    re.compile(r'[?&](?:q|ll|center|daddr|destination)=(-?\d{1,2}\.\d{3,}),\s*(-?\d{1,3}\.\d{3,})'),
    re.compile(r'mlat=(-?\d{1,2}\.\d{3,})&(?:amp;)?mlon=(-?\d{1,3}\.\d{3,})'),
    re.compile(r'openstreetmap\.org/#map=\d+/(-?\d{1,2}\.\d{3,})/(-?\d{1,3}\.\d{3,})'),
    re.compile(r'"latitude"\s*:\s*"?(-?\d{1,2}\.\d{3,})"?\s*,\s*"longitude"\s*:\s*"?(-?\d{1,3}\.\d{3,})'),
    re.compile(r'name=["\'](?:geo\.position|ICBM)["\'][^>]*content=["\'](-?\d{1,2}\.\d{3,})[;,]\s*(-?\d{1,3}\.\d{3,})'),
]
POSTCODE = [
    re.compile(r'\b([A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2})\b'),          # UK
    re.compile(r'\b([ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\s?\d[ABCEGHJ-NPRSTV-Z]\d)\b'),  # Canada
    re.compile(r'\b(?:A[LKZR]|C[AOT]|DE|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|RI|S[CD]|T[NX]|UT|V[AT]|W[AIVY]|DC)\s+(\d{5})(?:-\d{4})?\b'),  # US
]
PHONE = re.compile(r'(?:tel:|\+|\()\s*([\d][\d\s().-]{7,18}\d)')


def facts(domain):
    """The public facts on one mosque's home page, or None when it isn't plainly a mosque's own site."""
    for root in (f'https://{domain}/', f'https://www.{domain}/', f'http://{domain}/'):
        try:
            if not allowed(root):
                return {'domain': domain, 'robots': True}
            page, final = fetch(root)
            if page is None:
                continue
            break
        except Exception:
            page = None
    if not page:
        return None
    text = text_of(page)[:60_000]
    title = first(r'<title[^>]*>(.*?)</title>', page)
    site = first(r'<meta[^>]+property=["\']og:site_name["\'][^>]+content=["\']([^"\']+)', page)
    h1 = first(r'<h1[^>]*>(.*?)</h1>', page)
    name = site or title or h1
    if not MOSQUE_WORDS.search(' '.join([title, site, h1, text[:4000]])) or not PRAYER_WORDS.search(text):
        return None
    geo = []
    for rx in GEO:
        for m in rx.finditer(page):
            a, b = float(m.group(1)), float(m.group(2))
            lat, lng = (b, a) if rx.pattern.startswith('!2d') else (a, b)
            if -60 < lat < 75 and -180 <= lng <= 180 and (abs(lat) > 0.01 or abs(lng) > 0.01):
                p = [round(lat, 6), round(lng, 6)]
                if p not in geo:
                    geo.append(p)
    codes = []
    for rx in POSTCODE:
        for m in rx.finditer(text[:20_000]):
            c = m.group(1).upper().replace(' ', '')
            if c not in codes:
                codes.append(c)
    phones = []
    for m in PHONE.finditer(page[:400_000]):
        d = re.sub(r'\D', '', m.group(1))
        if 9 <= len(d) <= 15 and d not in phones:
            phones.append(d)
    links = []
    for m in re.finditer(r'<a\b[^>]*href=["\']([^"\'#]+)["\'][^>]*>(.{0,120}?)</a>', page, re.I | re.S):
        label = re.sub(r'<[^>]+>', ' ', m.group(2))
        if PRAYER_WORDS.search(f'{m.group(1)} {label}') or re.search(r'timetable|prayer|salah|iqam|namaz', m.group(1), re.I):
            try:
                u = urllib.parse.urljoin(final, html.unescape(m.group(1)))
            except Exception:
                continue
            if urllib.parse.urlsplit(u).netloc.endswith(domain) and u not in links:
                links.append(u)
    return {'domain': domain, 'url': final, 'name': name, 'geo': geo[:5], 'postcodes': codes[:3], 'phones': phones[:3], 'prayer_links': links[:5]}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True)
    ap.add_argument('--release', default=None)
    ap.add_argument('--limit', type=int, default=None, help='only the first N lines of the domain list (testing)')
    ap.add_argument('--max-sites', type=int, default=80_000)
    ap.add_argument('--workers', type=int, default=32)
    ap.add_argument('--minutes', type=float, default=300)
    a = ap.parse_args()
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    stop_at = time.time() + a.minutes * 60
    found, release, seen = [], None, 0
    for rel in ([a.release] if a.release else RELEASES):
        try:
            for name, seen in domains(rel, a.limit):
                found.append(name)
                if len(found) >= a.max_sites:
                    break
            release = rel
            break
        except urllib.error.HTTPError as e:
            print(f'{rel}: {e.code}, trying an older release')
            found = []
    if not release:
        sys.exit('no web graph release could be read')
    print(f'{release}: {seen} domains read, {len(found)} look like a mosque\'s')
    sites, checked, robots_no = [], 0, 0
    with concurrent.futures.ThreadPoolExecutor(a.workers) as pool:
        futures = {}
        it = iter(found)
        def submit():
            for d in it:
                futures[pool.submit(facts, d)] = d
                return True
            return False
        for _ in range(a.workers * 2):
            submit()
        while futures:
            done, _ = concurrent.futures.wait(list(futures), return_when=concurrent.futures.FIRST_COMPLETED)
            for f in done:
                futures.pop(f)
                checked += 1
                try:
                    r = f.result()
                except Exception:
                    r = None
                if r and r.get('robots'):
                    robots_no += 1
                elif r:
                    sites.append(r)
                if time.time() < stop_at:
                    submit()
            if checked % 2000 == 0:
                print(f'{checked} checked, {len(sites)} mosque sites')
    sites.sort(key=lambda s: s['domain'])
    made = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    (out / 'candidates.json').write_text(json.dumps({'made': made, 'release': release, 'domains_seen': seen, 'looked_like_mosques': len(found),
                                                     'checked': checked, 'robots_said_no': robots_no, 'sites': sites}, ensure_ascii=False))
    with_geo = sum(1 for s in sites if s['geo'])
    print(f'{checked} checked, {robots_no} robots.txt said no, {len(sites)} mosque sites ({with_geo} with their own map pin)')


if __name__ == '__main__':
    main()
