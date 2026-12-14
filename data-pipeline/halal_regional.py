"""Halal places from Geofabrik's regional OpenStreetMap extracts, per Adhanest import area.

Why: the app's weekly OpenStreetMap refresh asked the public Overpass servers one city at a time. Those servers are
often overloaded, and the main one (overpass-api.de) asks apps to go elsewhere. Geofabrik publishes a daily file
per country (and per US state and Canadian province), free to download, with the same OpenStreetMap data under the
ODbL. This script reads files already cut down to places tagged diet:halal=yes|only|limited (osmium tags-filter in
the workflow) and writes one file per import area, in the same JSON shape Overpass returns, so the database's own
halal_osm_ingest reads it unchanged.

Nothing here decides what's halal: only what mappers tagged diet:halal is kept, and the app shows those places as
"Community-reported", linked to their OpenStreetMap page. A place is never added because of its name or cuisine.

  python data-pipeline/halal_regional.py --areas data-pipeline/halal_areas.json --countries ES,PT \
      --out out/halal file1.osm.pbf [file2.osm.pbf ...]
"""
import argparse, datetime, json, math, pathlib, sys

import osmium

VALUES = {'yes', 'only', 'limited'}
COPYRIGHT = 'The data included in this document is from www.openstreetmap.org. The data is made available under ODbL.'


def km(a_lat, a_lng, b_lat, b_lng):
    r = math.pi / 180
    x = math.sin((b_lat - a_lat) * r / 2) ** 2 + math.cos(a_lat * r) * math.cos(b_lat * r) * math.sin((b_lng - a_lng) * r / 2) ** 2
    return 12742 * math.asin(math.sqrt(x))


class Halal(osmium.SimpleHandler):
    """Every node and way tagged diet:halal=yes|only|limited, with a point (a way's point is the middle of its nodes)."""

    def __init__(self):
        super().__init__()
        self.els, self.skipped = {}, 0

    def keep(self, tags):
        return tags.get('diet:halal') in VALUES and 'name' in tags

    def node(self, n):
        if self.keep(n.tags) and n.location.valid():
            self.els[f'node/{n.id}'] = {'type': 'node', 'id': n.id, 'lat': round(n.location.lat, 7), 'lon': round(n.location.lon, 7), 'tags': dict(n.tags)}

    def way(self, w):
        if not self.keep(w.tags):
            return
        pts = [(nd.location.lat, nd.location.lon) for nd in w.nodes if nd.location.valid()]
        if not pts:
            self.skipped += 1
            return
        lat = sum(p[0] for p in pts) / len(pts)
        lon = sum(p[1] for p in pts) / len(pts)
        self.els[f'way/{w.id}'] = {'type': 'way', 'id': w.id, 'center': {'lat': round(lat, 7), 'lon': round(lon, 7)}, 'tags': dict(w.tags)}

    def relation(self, r):
        # Restaurants are almost never relations, and a relation's point needs its member ways; Overpass's 'out
        # center' would give one, so these are the only rows the regional files can miss. Counted, not guessed.
        if self.keep(r.tags):
            self.skipped += 1


def point(e):
    c = e.get('center') or e
    return c['lat'], c['lon']


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('--areas', required=True)
    ap.add_argument('--countries', required=True, help='comma-separated codes whose areas this run covers')
    ap.add_argument('--out', required=True)
    ap.add_argument('--source', default='Geofabrik regional extracts')
    ap.add_argument('--whole', action='append', default=[], metavar='CC=FILE',
                    help='also write <cc>-all.json with every place in this country\'s file(s), not only the city areas')
    ap.add_argument('files', nargs='+')
    a = ap.parse_args(argv)

    countries = {c.strip().upper() for c in a.countries.split(',') if c.strip()}
    areas = [x for x in json.loads(pathlib.Path(a.areas).read_text()) if x['country'] in countries]
    if not areas:
        sys.exit(f'no import areas for {sorted(countries)}')

    by_file = {}
    for w in a.whole:
        cc, _, f = w.partition('=')
        by_file.setdefault(f, set()).add(cc.strip().upper())
    whole = {}
    els, skipped, newest = {}, 0, None
    for f in a.files:
        h = Halal()
        h.apply_file(f, locations=True)
        els.update(h.els)
        for cc in by_file.get(f, ()):
            whole.setdefault(cc, {}).update(h.els)
        skipped += h.skipped
        stamp = osmium.io.Reader(f, osmium.osm.osm_entity_bits.NOTHING).header().get('osmosis_replication_timestamp')
        newest = max(filter(None, [newest, stamp])) if stamp else newest
        print(f'{f}: {len(h.els)} tagged halal, {h.skipped} without a point', file=sys.stderr)

    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    summary = []
    for area in areas:
        inside = [e for e in els.values() if km(area['lat'], area['lng'], *point(e)) <= area['km']]
        inside.sort(key=lambda e: (e['type'], e['id']))
        body = {
            'version': 0.6,
            'generator': f'Adhanest regional import ({a.source})',
            'osm3s': {'timestamp_osm_base': newest or datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'copyright': COPYRIGHT},
            'elements': inside,
        }
        (out / f"{area['key']}.json").write_text(json.dumps(body, ensure_ascii=False, separators=(',', ':')))
        summary.append({'key': area['key'], 'country': area['country'], 'places': len(inside)})
    # The rest of the country: places outside every city circle (a town, a motorway services). The database keeps these
    # under the area <cc>-all, which its refresh job never asks Overpass about (it's far too big for Overpass).
    stamp = newest or datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    # Only places outside every city circle: the ones inside are already in their city's file (and keep its name).
    in_city = {(e['type'], e['id']) for area in areas for e in els.values() if km(area['lat'], area['lng'], *point(e)) <= area['km']}
    for cc, got in sorted(whole.items()):
        every = sorted((e for e in got.values() if (e['type'], e['id']) not in in_city), key=lambda e: (e['type'], e['id']))
        body = {'version': 0.6, 'generator': f'Adhanest regional import ({a.source})', 'osm3s': {'timestamp_osm_base': stamp, 'copyright': COPYRIGHT}, 'elements': every}
        (out / f"{cc.lower()}-all.json").write_text(json.dumps(body, ensure_ascii=False, separators=(',', ':')))
        summary.append({'key': f'{cc.lower()}-all', 'country': cc, 'places': len(every)})
    (out / f"summary-{'-'.join(sorted(countries))[:60]}.json").write_text(json.dumps({'files': a.files, 'tagged': len(els), 'without_point': skipped, 'areas': summary}, indent=1))
    print(f'{len(areas)} areas written, {len(els)} places tagged halal in all, {skipped} skipped', file=sys.stderr)


if __name__ == '__main__':
    main()
