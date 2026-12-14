"""Pick the Overture places Adhanest can list as "the restaurant says halal" (14 Dec 2026).

Input: evidence.json from overture_evidence.py (places whose own site the judge read as saying halal).
On top of the judge:
  - the page must be the business's own: not a directory, delivery app, social page or auto-made listing site
    (and a page on another host only when it's clearly the same business moving domains);
  - the halal words must be more than the business's own name (Adhanest never marks a place halal because of
    its name);
  - places set aside on a person's review (overture_reviewed.json: by Overture id, with the reason) stay out.
Output: import.json, rows ready for halal_places (status restaurant, source business, import_area overture),
with the quote cut to 15 words and Overture credited in the note.
"""

import json, re, sys, unicodedata, urllib.parse
from difflib import SequenceMatcher

import os
d = json.load(open(sys.argv[1]))
REVIEWED = {r['id'] for r in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'overture_reviewed.json')))}
NOT_OWN = re.compile(r'(^|\.)(tabelog|yelp|tripadvisor|facebook|instagram|google|goo\.gl|ubereats|doordash|grubhub|skipthedishes|'
                     r'zomato|foursquare|linktr|keeq|jeeq|edan|umaps|jmaps|menupages|allmenus|seamless|postmates|deliveroo|'
                     r'justeat|just-eat|foodpanda|grab|toasttab|square\.site|business\.site|wixsite|zabihah|halaltrip|hungrygowhere|'
                     r'burpple|opentable|restaurantguru|sirved|menuweb|waze|apple|bing|yahoo|wanderlog|happycow|groupon)\.', re.I)
HAL = re.compile(r'halal|حلال|ハラル|ハラール|할랄|清真|ฮาลาล|халяль|helal|zabiha|zabihah', re.I)
GENERIC = {'halal', 'food', 'foods', 'restaurant', 'kitchen', 'grill', 'cafe', 'house', 'express', 'the', 'and', 'eat', 'shop', 'gyro', 'kabob', 'kebab', 'pizza', 'chicken'}

def host(u):
    u = u if '://' in u else 'http://' + u
    return (urllib.parse.urlparse(u).hostname or '').lower().removeprefix('www.')

def label(h):
    parts = h.split('.')
    return parts[-3] if len(parts) >= 3 and parts[-2] in ('co', 'com', 'org', 'net') and len(parts[-1]) == 2 else (parts[-2] if len(parts) >= 2 else h)

def toks(s):
    s = unicodedata.normalize('NFKC', s).lower().replace('’', '').replace("'", '')
    return [t for t in re.split(r'[^\w]+', s) if t]

def outside_name(quote, name):
    q, n = toks(quote), toks(name)
    keep = [True] * len(q)
    # Drop every run of 2+ consecutive name words in the quote (the name, or most of it), and the name if it's one word.
    for i in range(len(q)):
        for j in range(len(n)):
            k = 0
            while i + k < len(q) and j + k < len(n) and q[i + k] == n[j + k]:
                k += 1
            if k >= 2 or (k == 1 and len(n) == 1):
                for m in range(i, i + k):
                    keep[m] = False
    rest = ' '.join(t for t, ok in zip(q, keep) if ok)
    return bool(HAL.search(rest))

def same_business(a, b):
    la, lb = label(a), label(b)
    if la == lb:
        return True
    m = SequenceMatcher(None, la, lb).find_longest_match(0, len(la), 0, len(lb))
    common = la[m.a:m.a + m.size]
    return m.size >= 6 and common not in GENERIC and not all(w in GENERIC for w in re.findall('[a-z]+', common))

keep, why = [], {}
for x in d['kept']:
    w, p = host(x['website']), host(x['page'])
    if x['id'] in REVIEWED:
        r = 'set aside on review'
    elif not w or not p:
        r = 'no host'
    elif NOT_OWN.search(w) or NOT_OWN.search(p):
        r = 'not their own site'
    elif w != p and not same_business(w, p):
        r = 'page on another business'
    elif not outside_name(x['quote'], x['name']):
        r = 'halal only in the name'
    elif not x.get('city') and not x.get('region'):
        r = 'no town'
    else:
        r = None
    if r:
        why[r] = why.get(r, 0) + 1
    else:
        keep.append(x)
print(json.dumps(why), len(keep), file=sys.stderr)


def category(name):
    n = name.lower()
    if re.search(r'food ?truck|food ?cart|\bcart\b', n): return 'food_truck'
    if re.search(r'\b(mart|market|grocery|supermarket|store)\b', n): return 'grocery'
    if re.search(r'\bbutcher|meat shop|boucherie|carnicer', n): return 'butcher'
    if re.search(r'bakery|boulangerie|patisserie|panader', n): return 'bakery'
    if re.search(r'\b(cafe|café|coffee)\b', n) and not re.search(r'restaurant|grill|kitchen', n): return 'cafe'
    return 'restaurant'

def short(q, words=15):
    q = re.sub(r'[\u200b-\u200f\u2060\ufeff]', '', q)
    q = re.sub(r'\s+', ' ', re.sub(r'section\.innerHTML\s*=\s*.', '', q)).strip(' "\'|-').rstrip('.。!')
    w = q.split(' ')
    return ' '.join(w[:words]) + ('…' if len(w) > words else '')

ALL = re.compile(r'100\s*%|\ball (of )?(our|the)?\s*(food|meat|dishes|menu|items)|everything is halal|entire menu|fully halal|tout est halal|alles .*halal|todo .*halal', re.I)
rows = []
for x in keep:
    q = short(x['quote'])
    menu = 'some' if x['verdict'] == 'some' else ('all' if ALL.search(x['quote']) else 'unknown')
    slug = 'ovt:' + re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', x['name']).encode('ascii', 'ignore').decode().lower()).strip('-')[:60] + '-' + x['id'][:8]
    rows.append({
        'slug': re.sub(r'-+', '-', slug.replace('ovt:-', 'ovt:place-')),
        'name': x['name'][:200], 'category': category(x['name']), 'address': (x.get('address') or None) and x['address'][:300],
        'city': (x.get('city') or x.get('region'))[:120], 'region': (x.get('region') or None) and x['region'][:120], 'country': x['country'],
        'lat': x['lat'], 'lng': x['lng'], 'phone': (x.get('phone') or None) and x['phone'][:60], 'website': x['website'][:300],
        # A certifier the site names isn't one we checked with: it goes in the note, not the certifier field.
        'menu': menu, 'certifier': None,
        'evidence_url': x['page'][:500],
        'evidence_note': (f'Their own website: “{q}”.' + (f' They name {x["certifier_named"]} as their certifier (not checked with {x["certifier_named"]}).' if x.get('certifier_named') else '') + (' Place details from Overture Maps (© Overture Maps Foundation; Meta, Microsoft and Foursquare data, CDLA Permissive 2.0 and Apache 2.0).' if 'Apache-2.0' in (x.get('licences') or []) else ' Place details from Overture Maps (© Overture Maps Foundation, CDLA Permissive 2.0).'))[:800],
        'overture_id': x['id'],
    })
json.dump(rows, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print(len(rows), 'rows', file=sys.stderr)
