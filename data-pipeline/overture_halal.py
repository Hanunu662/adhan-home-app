"""Places Overture Maps lists under the business category halal_restaurant (taxonomy primary or alternate).

Overture's places come from Meta and Microsoft business listings, under CDLA-Permissive-2.0 (and other open licences
per source). The category is the business's or provider's own label, not a check: Adhanest would show these only as
Unverified, with Overture credited, and never as certified or community-checked.

  python data-pipeline/overture_halal.py --release 2026-11-18.0 --out out/overture
Writes out/overture/halal.json (one record per place) and summary.json (counts by country).
"""
import argparse, json, pathlib

import duckdb

ap = argparse.ArgumentParser()
ap.add_argument('--release', required=True)
ap.add_argument('--out', required=True)
a = ap.parse_args()
out = pathlib.Path(a.out)
out.mkdir(parents=True, exist_ok=True)

con = duckdb.connect()
con.execute("INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2';")
src = f"s3://overturemaps-us-west-2/release/{a.release}/theme=places/type=place/*"
rows = con.execute(f"""
  SELECT id,
         names.primary AS name,
         taxonomy.primary AS category,
         addresses[1].freeform AS address, addresses[1].locality AS city, addresses[1].region AS region,
         upper(addresses[1].country) AS country,
         round(bbox.ymin, 6) AS lat, round(bbox.xmin, 6) AS lng,
         websites[1] AS website, phones[1] AS phone,
         round(confidence, 3) AS confidence,
         operating_status,
         list_transform(sources, lambda s: s.dataset) AS datasets,
         list_transform(sources, lambda s: s.license) AS licences
  FROM read_parquet('{src}', hive_partitioning = 1)
  WHERE (taxonomy.primary = 'halal_restaurant' OR list_contains(taxonomy.alternates, 'halal_restaurant'))
    AND coalesce(operating_status, 'open') <> 'permanently_closed'
    AND coalesce(confidence, 0) >= 0.5
""").fetchall()
cols = ['id', 'name', 'category', 'address', 'city', 'region', 'country', 'lat', 'lng', 'website', 'phone', 'confidence', 'operating_status', 'datasets', 'licences']
items = [dict(zip(cols, r)) for r in rows if r[1]]
(out / 'halal.json').write_text(json.dumps({'release': a.release, 'credit': '© Overture Maps Foundation (overturemaps.org); sources: Meta, Microsoft and others, CDLA-Permissive-2.0 and other open licences per record', 'items': items}, ensure_ascii=False, separators=(',', ':')))
by = {}
for i in items:
    by[i['country'] or '?'] = by.get(i['country'] or '?', 0) + 1
(out / 'summary.json').write_text(json.dumps({'release': a.release, 'places': len(items), 'by_country': dict(sorted(by.items(), key=lambda x: -x[1]))}, indent=1))
print(len(items), 'places;', ', '.join(f'{k} {v}' for k, v in sorted(by.items(), key=lambda x: -x[1])[:25]))
