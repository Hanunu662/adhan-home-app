#!/usr/bin/env python3
"""Mosques from Overture Maps places -> SQL files that load into mosque_import.

Overture publishes its places as GeoParquet on public S3/Azure (CDLA Permissive 2.0). This script
reads only the mosques, keeps the fields we use, and writes SQL in chunks small enough for the
Supabase SQL editor or the database tools. After loading them, run (repeat until "left" is 0):

    select api_merge_import('overture', 'Overture Maps', 5000);

That links each place to the same mosque already in our directory (same rules as the API's
duplicate check) or adds it as a new listing with source "Overture Maps". Existing listings are
never changed. Credit: "Places: Overture Maps Foundation (CDLA Permissive 2.0)".

Needs: python3 -m pip install duckdb   (and a network that can reach Overture's S3 bucket)

Examples:
    python3 scripts/overture_mosques.py --country CA --out-dir /tmp/overture
    python3 scripts/overture_mosques.py --bbox=-80.3,43.0,-79.4,43.6 --out-dir /tmp/overture
    python3 scripts/overture_mosques.py --list-categories          # check the category name first
    python3 scripts/overture_mosques.py --source 'sample/*.parquet' --out-dir /tmp/test   # local files
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.request

import duckdb

BUCKET = "s3://overturemaps-us-west-2/release/{release}/theme=places/type=place/*"
STAC = "https://stac.overturemaps.org/catalog.json"
CHUNK_BYTES = 1_500_000  # the database tools reject queries over about 2 MB
COLS = "provider, external_id, name, lat, lng, name_ar, city, region, country, address, postcode, website, phone, url, confidence, source_updated, extra"


def latest_release() -> str:
    with urllib.request.urlopen(STAC, timeout=30) as r:
        return json.load(r)["latest"]


def q(v) -> str:
    """A SQL literal. Strings are single-quoted with quotes doubled; NUL bytes are dropped."""
    if v is None:
        return "null"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, (int, float)):
        return repr(float(v)) if isinstance(v, float) else str(v)
    s = str(v).replace("\x00", "")
    return "'" + s.replace("'", "''") + "'"


def clean_url(u: str | None) -> str | None:
    if not u:
        return None
    u = u.strip().split()[0]
    if not re.match(r"^https?://", u, re.I):
        u = "https://" + u
    return u[:300] if re.match(r"^https?://[^\s/$.?#].[^\s]*$", u, re.I) else None


def columns(con, src: str) -> set[str]:
    return {r[0] for r in con.execute(f"describe select * from read_parquet('{src}', hive_partitioning=1) limit 0").fetchall()}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--release", default="latest", help="Overture release, e.g. 2026-10-21.0 (default: latest)")
    ap.add_argument("--source", help="Read these parquet files instead of Overture's bucket (glob)")
    ap.add_argument("--country", help="Two-letter country code, from the place's address")
    ap.add_argument("--bbox", help="west,south,east,north (write --bbox=-80.3,43,-79.4,43.6 when it starts with a minus)")
    ap.add_argument("--category", default="mosque", help="Overture category id (default: mosque)")
    ap.add_argument("--min-confidence", type=float, default=0.6, help="Skip places Overture is less sure of (0 to 1)")
    ap.add_argument("--out-dir", default="overture-out")
    ap.add_argument("--list-categories", action="store_true", help="Print categories that look Islamic, with counts, and stop")
    ap.add_argument("--format", choices=["sql", "json"], default="sql", help="sql: chunks for the SQL editor; json: chunks + manifest the database can fetch itself")
    a = ap.parse_args()

    release = None
    if a.source:
        src = a.source
    else:
        release = a.release if a.release != "latest" else latest_release()
        src = BUCKET.format(release=release)
    if "'" in src:
        sys.exit("bad source path")

    con = duckdb.connect()
    if src.startswith("s3://"):
        con.execute("install httpfs; load httpfs; set s3_region='us-west-2';")
    cols = columns(con, src)
    if "taxonomy" in cols:
        cat = "taxonomy.primary"
    elif "categories" in cols:  # releases before September 2026
        cat = "categories.primary"
    else:
        sys.exit("this release has neither taxonomy nor categories")

    if a.format == "json":
        os.makedirs(a.out_dir, exist_ok=True)
        try:
            desc = con.execute(f"describe select * from read_parquet('{src}', hive_partitioning=1) limit 0").fetchall()
            with open(os.path.join(a.out_dir, "schema.txt"), "w", encoding="utf-8") as fh:
                fh.write("\n".join(f"{r[0]}: {r[1]}" for r in desc))
        except Exception as e:  # noqa: BLE001 - diagnostics only
            print(f"schema check failed: {e}", file=sys.stderr)

    if a.list_categories:
        rows = con.execute(
            f"select {cat} c, count(*) n from read_parquet('{src}', hive_partitioning=1) "
            f"where regexp_matches({cat}, '(mosq|islam|masjid|musall|muslim)') group by 1 order by 2 desc"
        ).fetchall()
        for c, n in rows:
            print(f"{n:>9}  {c}")
        return 0

    if a.category == "mosque":
        # Match the category wherever this release keeps it (primary, alternates, hierarchy, basic
        # category), never the place's name: "Mosque Street Bakery" isn't a mosque. Since the September
        # 2026 taxonomy, mosques are "muslim_place_of_worship" (128,353 places in the 2026-11 diagnostics).
        fields = [f"coalesce(cast({c} as varchar), '')" for c in ("taxonomy", "categories", "basic_category") if c in cols]
        blob = " || ' ' || ".join(fields) if fields else "''"
        where = [f"regexp_matches(lower({blob}), '(^|[^a-z])(mosque|masjid|musalla|muslim_place_of_worship|islamic_place_of_worship|islamic_center)([^a-z]|$)')", "coalesce(confidence, 0) >= ?"]
        params: list = [a.min_confidence]
    else:
        where = [f"{cat} = ?", "coalesce(confidence, 0) >= ?"]
        params = [a.category, a.min_confidence]
    if "operating_status" in cols:
        where.append("coalesce(operating_status, 'open') <> 'permanently_closed'")
    if a.bbox:
        w, s, e, n = (float(x) for x in a.bbox.split(","))
        where.append("bbox.xmin between ? and ? and bbox.ymin between ? and ?")
        params += [w, e, s, n]
    if a.country:
        if not re.fullmatch(r"[A-Za-z]{2}", a.country):
            sys.exit("--country must be two letters")
        where.append("upper(addresses[1].country) = ?")
        params.append(a.country.upper())

    sql = f"""
      select id,
             names.primary as name,
             try(names.common['ar']) as name_ar,
             (bbox.ymin + bbox.ymax) / 2 as lat,
             (bbox.xmin + bbox.xmax) / 2 as lng,
             addresses[1].locality as city,
             addresses[1].region as region,
             addresses[1].country as country,
             addresses[1].freeform as address,
             addresses[1].postcode as postcode,
             websites[1] as website,
             phones[1] as phone,
             confidence,
             (select max(x.update_time) from unnest(sources) as t(x)) as updated,
             (select list(distinct x.dataset) from unnest(sources) as t(x)) as datasets,
             cast({cat} as varchar) as category,
             {"socials" if "socials" in cols else "null"} as socials,
             {"emails" if "emails" in cols else "null"} as emails
      from read_parquet('{src}', hive_partitioning=1)
      where {' and '.join(where)} and names.primary is not null
      order by id
    """
    rows = con.execute(sql, params).fetchall()

    os.makedirs(a.out_dir, exist_ok=True)
    if a.format == "json" and not rows and a.category == "mosque":
        # Nothing matched: record what the category fields hold for mosque-like places, to fix the filter.
        # Two looks, for fixing the filter only (never to import by name): the religious categories this
        # release uses, and how places whose name says masjid or mosque are categorised.
        out = []
        bc = "basic_category" if "basic_category" in cols else "null"
        for title, q in (
            ("religious categories", f"select {cat}::varchar c, {bc}::varchar b, count(*) n from read_parquet('{src}', hive_partitioning=1) "
             f"where regexp_matches(lower(coalesce(cast({cat} as varchar), '') || ' ' || coalesce(cast({bc} as varchar), '')), '(worship|relig|islam|muslim|church|temple|mosq|masj)') group by 1, 2 order by 3 desc limit 60"),
            ("categories of places named masjid or mosque", f"select {cat}::varchar c, {bc}::varchar b, count(*) n from read_parquet('{src}', hive_partitioning=1) "
             f"where regexp_matches(lower(names.primary), '(masjid|mosque|mosquée|moschee|cami|مسجد)') group by 1, 2 order by 3 desc limit 40"),
        ):
            try:
                rows_ = con.execute(q).fetchall()
                out.append(f"## {title}")
                out += [f"{n}\t{b}\t{c}" for c, b, n in rows_]
            except Exception as e:  # noqa: BLE001
                out.append(f"## {title}: failed: {e}")
        with open(os.path.join(a.out_dir, "diagnostics.txt"), "w", encoding="utf-8") as fh:
            fh.write("\n".join(out))
    if a.format == "json":
        return write_json(a, rows, release, src, cat)
    head = f"insert into mosque_import ({COLS}) values\n"
    tail = (
        "\non conflict (provider, external_id) do update set name = excluded.name, lat = excluded.lat, lng = excluded.lng, "
        "name_ar = excluded.name_ar, city = excluded.city, region = excluded.region, country = excluded.country, "
        "address = excluded.address, postcode = excluded.postcode, website = excluded.website, phone = excluded.phone, "
        "confidence = excluded.confidence, source_updated = excluded.source_updated, extra = excluded.extra, loaded_at = now();\n"
    )
    files: list[str] = []
    buf: list[str] = []
    size = 0
    kept = 0

    def flush():
        nonlocal buf, size
        if not buf:
            return
        path = os.path.join(a.out_dir, f"overture_{len(files) + 1:04d}.sql")
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + ",\n".join(buf) + tail)
        files.append(path)
        buf, size = [], 0

    for (oid, name, name_ar, lat, lng, city, region, country, address, postcode, website, phone, conf, updated, datasets, _cat, _soc, _em) in rows:
        if lat is None or lng is None or not (-90 <= lat <= 90 and -180 <= lng <= 180):
            continue
        name = " ".join(str(name).split())[:160]
        if len(name) < 2:
            continue
        extra = json.dumps({"release": release, "datasets": [d for d in (datasets or []) if d]}, ensure_ascii=False)
        country = country.upper() if isinstance(country, str) and re.fullmatch(r"[A-Za-z]{2}", country) else None
        vals = [
            "overture", str(oid), name, round(float(lat), 7), round(float(lng), 7), name_ar, city, region, country,
            address, postcode, clean_url(website), (phone or None) and str(phone)[:40], None,
            None if conf is None else round(float(conf), 3), updated.isoformat() if hasattr(updated, "isoformat") else updated,
        ]
        row = "(" + ", ".join(q(v) for v in vals) + ", " + q(extra) + "::jsonb)"
        if size + len(row) > CHUNK_BYTES:
            flush()
        buf.append(row)
        size += len(row) + 2
        kept += 1
    flush()

    print(json.dumps({"release": release, "source": src, "category_field": cat, "found": len(rows), "kept": kept, "files": files}, indent=2))
    print("\nLoad each file, then run until left is 0:\n  select api_merge_import('overture', 'Overture Maps', 5000);", file=sys.stderr)
    return 0


def write_json(a, rows, release, src, cat) -> int:
    """Chunks of at most 3,000 places as JSON arrays, plus manifest.json with counts per country.
    Each place keeps the datasets it came from, so the app can credit "Data from Meta" and so on."""
    from collections import Counter
    import datetime as dt

    files, buf, kept, per_country, per_dataset = [], [], 0, Counter(), Counter()

    def flush():
        nonlocal buf
        if buf:
            name = f"overture_{len(files) + 1:04d}.json"
            with open(os.path.join(a.out_dir, name), "w", encoding="utf-8") as f:
                json.dump(buf, f, ensure_ascii=False, separators=(",", ":"))
            files.append({"file": name, "rows": len(buf)})
            buf = []

    for (oid, name, name_ar, lat, lng, city, region, country, address, postcode, website, phone, conf, updated, datasets, category, socials, emails) in rows:
        if lat is None or lng is None or not (-90 <= lat <= 90 and -180 <= lng <= 180):
            continue
        name = " ".join(str(name).split())[:160]
        if len(name) < 2:
            continue
        country = country.upper() if isinstance(country, str) and re.fullmatch(r"[A-Za-z]{2}", country) else None
        ds = [d for d in (datasets or []) if d]
        socials = [clean_url(x) for x in (socials or []) if x][:4]
        emails = [str(x).strip()[:120] for x in (emails or []) if x and "@" in str(x)][:2]
        buf.append({
            "external_id": str(oid), "name": name, "name_ar": name_ar, "lat": round(float(lat), 7), "lng": round(float(lng), 7),
            "city": city, "region": region, "country": country, "address": address, "postcode": postcode,
            "website": clean_url(website), "phone": (phone or None) and str(phone)[:40],
            "confidence": None if conf is None else round(float(conf), 3),
            "source_updated": updated.isoformat() if hasattr(updated, "isoformat") else updated,
            "extra": {"release": release, "datasets": ds, "category": category, "socials": [x for x in socials if x], "emails": emails},
        })
        kept += 1
        per_country[country or "??"] += 1
        for d in ds:
            per_dataset[d] += 1
        if len(buf) >= 3000:
            flush()
    flush()
    manifest = {
        "provider": "overture", "source": "Overture Maps Foundation, Places theme", "release": release, "category_field": cat,
        "licence": "Per dataset: CDLA Permissive 2.0 (Meta, Microsoft and others), Apache 2.0 (Foursquare), CC0 (AllThePlaces)",
        "generated_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"), "min_confidence": a.min_confidence,
        "found": len(rows), "kept": kept, "countries": dict(per_country.most_common()), "datasets": dict(per_dataset.most_common()), "files": files,
    }
    with open(os.path.join(a.out_dir, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)
    print(json.dumps({k: manifest[k] for k in ("release", "found", "kept")} | {"files": len(files), "countries": len(per_country)}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
