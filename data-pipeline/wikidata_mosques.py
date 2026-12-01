#!/usr/bin/env python3
"""Mosques from Wikidata (CC0) -> JSON chunks + manifest the database can fetch itself.

Wikidata's data is CC0 (public domain dedication), so names in other languages, websites and the
country can be stored and shown freely. We ask the public query service one country at a time, slowly,
with a descriptive User-Agent, as its usage policy asks.

Religion (P140) is kept only as a claim with a flag saying whether Wikidata cites a source for it. The
app never infers a mosque's affiliation; an uncited claim is not shown as a fact.

    python3 scripts/wikidata_mosques.py --out-dir out/wikidata
    python3 scripts/wikidata_mosques.py --country CA --out-dir /tmp/wd
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from collections import Counter

ENDPOINTS = ["https://query.wikidata.org/sparql", "https://qlever.cs.uni-freiburg.de/api/wikidata"]
UA = "AdhanHomeData/1.0 (https://hanunu662.github.io/adhan-home-app/; open-data mosque directory)"
MOSQUE = "Q32815"


PREFIXES = """PREFIX wd: <http://www.wikidata.org/entity/>
PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX p: <http://www.wikidata.org/prop/>
PREFIX ps: <http://www.wikidata.org/prop/statement/>
PREFIX prov: <http://www.w3.org/ns/prov#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
"""


def sparql(query: str, tries: int = 3) -> list[dict]:
    """The Wikidata query service first; QLever's copy of the same CC0 data if it refuses or times out."""
    last = None
    for endpoint in ENDPOINTS:
        url = endpoint + "?" + urllib.parse.urlencode({"query": PREFIXES + query, "format": "json"})
        for i in range(tries):
            try:
                req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/sparql-results+json"})
                with urllib.request.urlopen(req, timeout=120) as r:
                    return json.load(r)["results"]["bindings"]
            except Exception as e:  # noqa: BLE001 - retry on timeouts and 429s, then try the next endpoint
                last = e
                wait = 10 * (i + 1)
                print(f"  {endpoint} failed ({e}); retrying in {wait}s", file=sys.stderr)
                time.sleep(wait)
    raise RuntimeError(f"query kept failing: {last}")


def val(b: dict, k: str) -> str | None:
    return b[k]["value"] if k in b else None


def qid(u: str | None) -> str | None:
    return u.rsplit("/", 1)[-1] if u else None


def countries() -> list[tuple[str, str, int]]:
    rows = sparql(f"""
      SELECT ?c ?iso (COUNT(DISTINCT ?item) AS ?n) WHERE {{
        ?item wdt:P31 wd:{MOSQUE}; wdt:P625 ?coord; wdt:P17 ?c. ?c wdt:P297 ?iso.
      }} GROUP BY ?c ?iso ORDER BY DESC(?n)""")
    return [(qid(val(r, "c")), val(r, "iso"), int(val(r, "n"))) for r in rows]


def country_rows(cq: str) -> list[dict]:
    return sparql(f"""
      SELECT ?item ?coord ?en ?ar ?web ?addr ?rel ?relref ?alt WHERE {{
        ?item wdt:P31 wd:{MOSQUE}; wdt:P625 ?coord; wdt:P17 wd:{cq}.
        OPTIONAL {{ ?item rdfs:label ?en FILTER(LANG(?en) = "en") }}
        OPTIONAL {{ ?item rdfs:label ?ar FILTER(LANG(?ar) = "ar") }}
        OPTIONAL {{ ?item skos:altLabel ?alt FILTER(LANG(?alt) IN ("en", "ar", "ur", "tr", "fr", "id", "ms", "bn", "fa", "de")) }}
        OPTIONAL {{ ?item wdt:P856 ?web }}
        OPTIONAL {{ ?item wdt:P6375 ?addr }}
        OPTIONAL {{ ?item p:P140 ?rs. ?rs ps:P140 ?rel. OPTIONAL {{ ?rs prov:wasDerivedFrom ?relref }} }}
      }}""")


def labels(qids: list[str]) -> dict[str, str]:
    out: dict[str, str] = {}
    for i in range(0, len(qids), 200):
        vals = " ".join(f"wd:{q}" for q in qids[i:i + 200])
        for r in sparql(f'SELECT ?x ?l WHERE {{ VALUES ?x {{ {vals} }} ?x rdfs:label ?l FILTER(LANG(?l) = "en") }}'):
            out[qid(val(r, "x"))] = val(r, "l")
    return out


def point(wkt: str) -> tuple[float, float] | None:
    m = re.match(r"Point\(([-\d.eE]+) ([-\d.eE]+)\)", wkt or "")
    if not m:
        return None
    lng, lat = float(m.group(1)), float(m.group(2))
    return (lat, lng) if -90 <= lat <= 90 and -180 <= lng <= 180 else None


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--country", help="Only this two-letter country")
    ap.add_argument("--out-dir", default="wikidata-out")
    ap.add_argument("--pause", type=float, default=2.0, help="Seconds between queries")
    a = ap.parse_args()
    os.makedirs(a.out_dir, exist_ok=True)

    todo = countries()
    if a.country:
        todo = [t for t in todo if t[1].upper() == a.country.upper()]
    items: dict[str, dict] = {}
    for cq, iso, n in todo:
        print(f"{iso}: {n}", file=sys.stderr)
        try:
            rows = country_rows(cq)
        except RuntimeError:
            print(f"  skipped {iso}", file=sys.stderr)
            continue
        for r in rows:
            q = qid(val(r, "item"))
            p = point(val(r, "coord"))
            if not q or not p:
                continue
            it = items.setdefault(q, {"external_id": q, "lat": p[0], "lng": p[1], "country": iso.upper(), "names": {}, "alts": set(),
                                      "websites": set(), "address": None, "religion": {}})
            if val(r, "en"):
                it["names"]["en"] = val(r, "en")
            if val(r, "ar"):
                it["names"]["ar"] = val(r, "ar")
            if val(r, "alt"):
                it["alts"].add(val(r, "alt"))
            if val(r, "web"):
                it["websites"].add(val(r, "web"))
            if val(r, "addr"):
                it["address"] = val(r, "addr")
            if val(r, "rel"):
                rq = qid(val(r, "rel"))
                it["religion"][rq] = it["religion"].get(rq, False) or bool(val(r, "relref"))
        time.sleep(a.pause)

    rel_names = labels(sorted({q for it in items.values() for q in it["religion"]}))
    out, files, per_country = [], [], Counter()
    for it in items.values():
        name = it["names"].get("en") or it["names"].get("ar") or next(iter(it["alts"]), None)
        if not name:
            continue
        out.append({
            "external_id": it["external_id"], "name": " ".join(name.split())[:160], "name_ar": it["names"].get("ar"),
            "lat": round(it["lat"], 7), "lng": round(it["lng"], 7), "city": None, "region": None, "country": it["country"],
            "address": it["address"], "postcode": None,
            "website": sorted(it["websites"])[0][:300] if it["websites"] else None, "phone": None, "confidence": None, "source_updated": None,
            "url": f"https://www.wikidata.org/wiki/{it['external_id']}",
            "extra": {"alt_names": sorted(it["alts"])[:12],
                      "religion_claims": [{"qid": q, "label": rel_names.get(q), "cited": c} for q, c in it["religion"].items()]},
        })
        per_country[it["country"]] += 1
    for i in range(0, len(out), 3000):
        name = f"wikidata_{i // 3000 + 1:04d}.json"
        with open(os.path.join(a.out_dir, name), "w", encoding="utf-8") as f:
            json.dump(out[i:i + 3000], f, ensure_ascii=False, separators=(",", ":"))
        files.append({"file": name, "rows": len(out[i:i + 3000])})
    manifest = {"provider": "wikidata", "source": "Wikidata", "licence": "CC0 1.0",
                "generated_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
                "kept": len(out), "countries": dict(per_country.most_common()), "files": files}
    with open(os.path.join(a.out_dir, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)
    print(json.dumps({"kept": len(out), "countries": len(per_country), "files": len(files)}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
