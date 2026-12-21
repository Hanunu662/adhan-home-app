"""Reads the words off mosques' timetables that are posted as a picture or a scanned PDF, so Adhanest's timetable
reader can find today's iqamah times in them the same way it reads a PDF with text in it.

Runs weekly in GitHub Actions (.github/workflows/timetable-ocr.yml). Never guesses a time: it only writes down the
words and where they sit on the page. The timetable reader (Supabase function timetable-reader) does the rest, with
the same checks as for any timetable (a row for today, at least four prayers, in order, close to the calculated
start times), and says the times were read from a picture.

  python data-pipeline/ocr_timetables.py --queue queue.json --out out/ocr
queue.json: [{"url": "https://...", "kind": "render"?}], from the ocr-queue function (pictures and PDFs the reader
couldn't read, and timetable widgets whose times only appear inside a browser: "render")
A "render" page is opened once a day in a headless Chromium, the way a visitor's browser would, with Adhanest's own
user agent and only where robots.txt allows; the words on the page and where they sit are written down, nothing else
(no cookies, no logins, no forms). Those pages show today's times, so they're read again each day.
Writes out/ocr/<sha1 of the url>.json:
  {"url", "read": ISO time, "sha256", "engine", "pages": [{"words": [{"s", "x", "y", "w"}]}]}
Coordinates are scaled to a 612-wide page with y going up, like a PDF page, so pdfgrid.readGrid can use them as is.
"""
import argparse, datetime, hashlib, io, json, pathlib, re, subprocess, sys, tempfile, time, urllib.parse, urllib.request, urllib.robotparser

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


RENDER_JS = '''() => {
  const out = [];
  const W = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0, 1);
  const H = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0, 1);
  // Widgets that draw into a shadow root (web components) are walked too.
  const roots = [document.body || document.documentElement];
  for (let i = 0; i < roots.length && i < 200; i++) {
    const walk = document.createTreeWalker(roots[i], NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let node;
    while ((node = walk.nextNode())) {
      if (node.nodeType === 1) {
        if (node.shadowRoot) roots.push(node.shadowRoot);
        continue;
      }
      const el = node.parentElement;
      if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) continue;
      const st = getComputedStyle(el);
      if (st.visibility === 'hidden' || st.display === 'none' || Number(st.opacity) === 0) continue;
      const re = /\\S+/g;
      let m;
      while ((m = re.exec(node.textContent))) {
        const r = document.createRange();
        r.setStart(node, m.index);
        r.setEnd(node, m.index + m[0].length);
        const b = r.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        out.push({ s: m[0], x: b.left + window.scrollX, y: b.top + window.scrollY + b.height / 2, w: b.width });
      }
    }
  }
  return { W, H, words: out.slice(0, 6000) };
}'''


TIMES_JS = "() => { let t = (document.body && document.body.innerText) || ''; for (const e of document.querySelectorAll('*')) if (e.shadowRoot) t += ' ' + e.shadowRoot.textContent; return (t.match(/\\b\\d{1,2}[:.]\\d{2}\\b/g) || []).length; }"


def render_words(browser, url):
    """The words a browser shows on the page, scaled to a 612-wide page with y going up (as in a PDF).

    Timetable widgets often sit in an iframe from the timetable service (Masjidal, Masjid Now...): their words are
    read too, placed where the frame sits on the page, the way a visitor sees them."""
    page = browser.new_page(user_agent=UA, viewport={'width': 1280, 'height': 1600})
    try:
        resp = page.goto(url, wait_until='domcontentloaded', timeout=45000)
        if resp is not None and resp.status >= 400:
            raise ValueError(f'answered {resp.status}')
        # Quiet network if it comes; a page with something that never finishes loading is read anyway.
        try:
            page.wait_for_load_state('networkidle', timeout=20000)
        except Exception:
            pass

        # Frames worth reading: real pages that finished loading (ads and trackers are skipped, and a frame that never
        # loads is never waited on, since a script run in it would wait with no time limit).
        SKIP = re.compile(r'doubleclick|googlesyndication|google-analytics|googletagmanager|facebook|twitter|youtube|vimeo|recaptcha|stripe|paypal|donorbox|hotjar|maps\.google', re.I)
        ready, bad = set(), set()

        def frames():
            out_f = []
            for f in page.frames[:12]:
                if f == page.main_frame:
                    out_f.append(f)
                    continue
                if f in bad or f.is_detached() or not f.url.startswith(('http://', 'https://')) or SKIP.search(f.url):
                    continue
                if f not in ready:
                    try:
                        f.wait_for_load_state('domcontentloaded', timeout=4000)
                        ready.add(f)
                    except Exception:
                        bad.add(f)  # never waited on twice
                        continue
                out_f.append(f)
            return out_f

        def times_shown():
            n = 0
            for f in frames():
                try:
                    n += f.evaluate(TIMES_JS)
                except Exception:
                    pass
            return n

        # Widgets often fill in their times a moment after the page settles: wait (up to 12 s) until a few times show.
        for _ in range(24):
            if times_shown() >= 3:
                break
            page.wait_for_timeout(500)
        page.wait_for_timeout(1500)
        got = page.evaluate(RENDER_JS)
        words = list(got['words'])
        for f in frames():
            if f == page.main_frame:
                continue
            try:
                box = f.frame_element().bounding_box()
                if not box or box['width'] < 60 or box['height'] < 40:
                    continue
                inner = f.evaluate(RENDER_JS)
            except Exception:
                continue
            for w in inner['words']:
                if w['x'] < 0 or w['x'] > box['width'] + 4 or w['y'] < 0 or w['y'] > box['height'] + 4:
                    continue  # scrolled out of the frame's window: not on screen
                words.append({'s': w['s'], 'x': w['x'] + box['x'], 'y': w['y'] + box['y'], 'w': w['w']})
            if len(words) > 8000:
                break
    finally:
        page.close()
    k = PAGE_W / got['W']
    out = [{'s': w['s'], 'x': round(w['x'] * k, 1), 'y': round((got['H'] - w['y']) * k, 1), 'w': round(w['w'] * k, 1)} for w in words]
    return out, hashlib.sha256(json.dumps(words, ensure_ascii=False).encode()).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--queue', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--limit', type=int, default=400)
    ap.add_argument('--rerender', action='store_true', help='read browser-shown pages again even if read today (after a reader fix)')
    a = ap.parse_args()
    queue = json.loads(pathlib.Path(a.queue).read_text())
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    engine = subprocess.run(['tesseract', '--version'], capture_output=True, text=True).stdout.splitlines()[0]
    done = skipped = failed = 0
    browser = pw = None
    seen = set()
    now = datetime.datetime.now(datetime.timezone.utc)
    stamp = lambda d: datetime.datetime.strptime(d, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=datetime.timezone.utc)
    asked_now = {x.get('url') for x in queue if x.get('kind') == 'render'}
    # A page read through a browser shows today's times, so it's read again every day while the reader still asks
    # for it (asked in the last 14 days), even on a day its note no longer says "render wanted".
    for f in sorted(out.glob('*.json')):
        try:
            j = json.loads(f.read_text())
            if str(j.get('engine', '')).startswith('chromium') and j.get('url') not in asked_now and now - stamp(j.get('asked') or j['read']) < datetime.timedelta(days=14):
                queue.append({'url': j['url'], 'kind': 'render', 'refresh': True})
        except Exception:
            pass
    for item in queue[: a.limit]:
        url = item.get('url', '')
        if not url.startswith(('http://', 'https://')) or url in seen:
            continue
        seen.add(url)
        name = hashlib.sha1(url.encode()).hexdigest()
        prev = out / f'{name}.json'
        render = item.get('kind') == 'render'
        if prev.exists():  # a picture read in the last 6 days is left (a changed one is read again next week); a page shown by a browser, daily
            try:
                when = datetime.datetime.strptime(json.loads(prev.read_text())['read'], '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=datetime.timezone.utc)
                if not (render and a.rerender) and datetime.datetime.now(datetime.timezone.utc) - when < (datetime.timedelta(hours=20) if render else datetime.timedelta(days=6)):
                    continue
            except Exception:
                pass
        try:
            if not allowed(url):
                print(f'robots.txt says no: {url[:120]}')
                skipped += 1
                continue
            if render:
                if browser is None:
                    from playwright.sync_api import sync_playwright
                    pw = sync_playwright().start()
                    browser = pw.chromium.launch()
                words, digest = render_words(browser, url)
                pages, used = [{'words': words}], 'chromium (page as a browser shows it)'
            else:
                data, kind = fetch(url)
                with tempfile.TemporaryDirectory() as t:
                    pages = [{'words': words_of(p)} for p in images_of(data, kind, url, pathlib.Path(t))]
                digest, used = hashlib.sha256(data).hexdigest(), engine
            asked = None
            if item.get('refresh') and prev.exists():
                try:
                    old = json.loads(prev.read_text())
                    asked = old.get('asked') or old.get('read')  # a refresh never moves the date the reader last asked
                except Exception:
                    asked = None
            stamp_now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
            (out / f'{name}.json').write_text(json.dumps({
                'url': url, 'read': stamp_now, 'asked': asked or stamp_now,
                'sha256': digest, 'engine': used, 'pages': pages,
            }, ensure_ascii=False))
            done += 1
            print(f'read {sum(len(p["words"]) for p in pages)} words from {url[:120]}')
        except Exception as e:
            failed += 1
            print(f'could not read {url[:120]}: {str(e)[:120]}')
        time.sleep(1)  # gentle on mosque websites
    if browser is not None:
        browser.close()
        pw.stop()
    print(f'{done} read, {skipped} not allowed by robots.txt, {failed} failed')
    # index.json beside the files: when this run finished, and when each file was read (by the SHA-1 of its address),
    # so the reader can read again, the same day, the mosques whose pictures and pages were just read.
    files = {}
    for f in out.glob('*.json'):
        try:
            files[f.stem] = json.loads(f.read_text())['read']
        except Exception:
            pass
    (out.parent / 'index.json').write_text(json.dumps({'published': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'files': files}))


if __name__ == '__main__':
    main()
