"""Reads the words off mosques' timetables that are posted as a picture or a scanned PDF, so Adhanest's timetable
reader can find today's iqamah times in them the same way it reads a PDF with text in it.

Runs weekly in GitHub Actions (.github/workflows/timetable-ocr.yml). Never guesses a time: it only writes down the
words and where they sit on the page. The timetable reader (Supabase function timetable-reader) does the rest, with
the same checks as for any timetable (a row for today, at least four prayers, in order, close to the calculated
start times), and says the times were read from a picture.

  python data-pipeline/ocr_timetables.py --queue queue.json --out out/ocr
queue.json: [{"url": "https://..."}], from timetable-reader?ocr=queue (pictures and PDFs its last run couldn't read)
Writes out/ocr/<sha1 of the url>.json:
  {"url", "read": ISO time, "sha256", "engine", "pages": [{"words": [{"s", "x", "y", "w"}]}]}
Coordinates are scaled to a 612-wide page with y going up, like a PDF page, so pdfgrid.readGrid can use them as is.
"""
import argparse, datetime, hashlib, io, json, pathlib, subprocess, sys, tempfile, time, urllib.parse, urllib.request, urllib.robotparser

UA = 'AdhanestBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; reads mosque timetables)'
MAX_BYTES = 8 * 1024 * 1024
PAGE_W = 612.0
robots = {}


def allowed(url):
    p = urllib.parse.urlsplit(url)
    root = f'{p.scheme}://{p.netloc}'
    if root not in robots:
        rp = urllib.robotparser.RobotFileParser()
        try:
            req = urllib.request.Request(root + '/robots.txt', headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=15) as r:
                rp.parse(r.read(200_000).decode('utf-8', 'replace').splitlines())
        except Exception:
            rp.parse([])  # no robots.txt: allowed
        robots[root] = rp
    return robots[root].can_fetch(UA, url)


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        data = r.read(MAX_BYTES + 1)
        kind = r.headers.get('Content-Type', '')
    if len(data) > MAX_BYTES:
        raise ValueError('larger than 8 MB')
    return data, kind


def images_of(data, kind, url, work):
    """PNG files for each page: a PDF's first three pages at 200 dpi, or the picture itself (made larger if small)."""
    from PIL import Image

    if data[:4] == b'%PDF' or 'pdf' in kind or url.lower().split('?')[0].endswith('.pdf'):
        pdf = work / 'in.pdf'
        pdf.write_bytes(data)
        subprocess.run(['pdftoppm', '-r', '200', '-f', '1', '-l', '3', '-png', str(pdf), str(work / 'p')], check=True, timeout=120)
        return sorted(work.glob('p*.png'))
    im = Image.open(io.BytesIO(data))
    im = im.convert('L')
    if im.width < 1600:  # small text reads far better a little larger
        f = 1600 / im.width
        im = im.resize((1600, int(im.height * f)), Image.LANCZOS)
    out = work / 'p-1.png'
    im.save(out)
    return [out]


def words_of(png):
    """Tesseract's words with their boxes, scaled to a 612-wide page with y going up (as in a PDF)."""
    from PIL import Image

    W, H = Image.open(png).size
    tsv = subprocess.run(['tesseract', str(png), 'stdout', '--psm', '6', '-l', 'eng', 'tsv'], capture_output=True, text=True, timeout=180).stdout
    k = PAGE_W / W
    out = []
    for row in tsv.splitlines()[1:]:
        c = row.split('\t')
        if len(c) < 12 or c[0] != '5':
            continue
        s, conf = c[11].strip(), float(c[10] or -1)
        if not s or conf < 40:
            continue
        left, top, w, h = (int(c[i]) for i in (6, 7, 8, 9))
        out.append({'s': s, 'x': round(left * k, 1), 'y': round((H - (top + h / 2)) * k, 1), 'w': round(w * k, 1)})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--queue', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--limit', type=int, default=400)
    a = ap.parse_args()
    queue = json.loads(pathlib.Path(a.queue).read_text())
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    engine = subprocess.run(['tesseract', '--version'], capture_output=True, text=True).stdout.splitlines()[0]
    done = skipped = failed = 0
    seen = set()
    for item in queue[: a.limit]:
        url = item.get('url', '')
        if not url.startswith(('http://', 'https://')) or url in seen:
            continue
        seen.add(url)
        name = hashlib.sha1(url.encode()).hexdigest()
        prev = out / f'{name}.json'
        if prev.exists():  # read in the last 6 days: leave it (a changed picture is read again next week)
            try:
                when = datetime.datetime.strptime(json.loads(prev.read_text())['read'], '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=datetime.timezone.utc)
                if datetime.datetime.now(datetime.timezone.utc) - when < datetime.timedelta(days=6):
                    continue
            except Exception:
                pass
        try:
            if not allowed(url):
                print(f'robots.txt says no: {url[:120]}')
                skipped += 1
                continue
            data, kind = fetch(url)
            with tempfile.TemporaryDirectory() as t:
                pages = [{'words': words_of(p)} for p in images_of(data, kind, url, pathlib.Path(t))]
            (out / f'{name}.json').write_text(json.dumps({
                'url': url, 'read': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
                'sha256': hashlib.sha256(data).hexdigest(), 'engine': engine, 'pages': pages,
            }, ensure_ascii=False))
            done += 1
            print(f'read {sum(len(p["words"]) for p in pages)} words from {url[:120]}')
        except Exception as e:
            failed += 1
            print(f'could not read {url[:120]}: {str(e)[:120]}')
        time.sleep(1)  # gentle on mosque websites
    print(f'{done} read, {skipped} not allowed by robots.txt, {failed} failed')


if __name__ == '__main__':
    main()
