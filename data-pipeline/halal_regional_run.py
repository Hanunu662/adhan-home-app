"""Runs one group of halal_extracts.json: downloads each Geofabrik file once, keeps only places tagged diet:halal
(osmium tags-filter), deletes the big file, then writes the group's area files with halal_regional.py.

  python data-pipeline/halal_regional_run.py --group uk-ireland-iberia --out out/halal
"""
import argparse, json, pathlib, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
UA = 'AdhanestBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; weekly halal import)'


def fetch(path, work):
    url = f'https://download.geofabrik.de/{path}-latest.osm.pbf'
    big = work / (path.replace('/', '_') + '.osm.pbf')
    small = work / (path.replace('/', '_') + '.halal.osm.pbf')
    if small.exists():
        return small
    # curl -4: GitHub's runners have no IPv6 route, and Python's urllib gave up on Geofabrik's IPv6 address
    # ("Network is unreachable") on 14 Dec instead of falling back to IPv4.
    r = subprocess.run(['curl', '-4', '-fsSL', '--retry', '5', '--retry-delay', '45', '--retry-connrefused', '--connect-timeout', '30', '-A', UA, '-o', str(big), url])
    if r.returncode != 0 or not big.exists() or big.stat().st_size < 1024:
        print(f'{path}: download failed (curl exit {r.returncode})', file=sys.stderr)
        return None
    mb = big.stat().st_size >> 20
    subprocess.run(['osmium', 'tags-filter', str(big), 'nwr/diet:halal=yes,only,limited', '-o', str(small), '--overwrite'], check=True)
    big.unlink()
    print(f'{path}: {mb} MB read, {small.stat().st_size >> 10} KB kept', file=sys.stderr)
    return small


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--group', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--work', default='work')
    a = ap.parse_args()
    group = json.loads((HERE / 'halal_extracts.json').read_text())['groups'][a.group]
    work = pathlib.Path(a.work)
    work.mkdir(parents=True, exist_ok=True)
    got, files, whole = [], [], []
    for country, paths in group.items():
        small = [fetch(p, work) for p in paths]
        if all(small):
            got.append(country)
            files += [str(s) for s in small if str(s) not in files]
            # A file that covers more than one country (malaysia-singapore-brunei) isn't written as one country.
            shared = any(str(s) in [str(x) for c2, ps in group.items() if c2 != country for x in (work / (p.replace('/', '_') + '.halal.osm.pbf') for p in ps)] for s in small)
            if not shared:
                whole += [f'{country}={s}' for s in small]
        else:
            print(f'{country}: skipped, a file could not be downloaded', file=sys.stderr)
    if not got:
        sys.exit('nothing downloaded')
    sys.argv = ['halal_regional.py', '--areas', str(HERE / 'halal_areas.json'), '--countries', ','.join(got), '--out', a.out,
                '--source', f'Geofabrik extracts, group {a.group}', *[x for w in whole for x in ('--whole', w)], *files]
    sys.path.insert(0, str(HERE))
    import halal_regional
    halal_regional.main()


if __name__ == '__main__':
    main()
