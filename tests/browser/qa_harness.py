"""Shared harness for the quality-freeze regression tests (December 2026). Self-contained: no /tmp helpers.

- Serves a built site folder (SITE, default /tmp/siteJ) the way GitHub Pages does, with 404.html for deep links.
- Opens pages as an iPhone (Safari user agent, 390x844, touch) or a desktop, with saved settings seeded.
- Sound starts only after a tap (Chromium's gesture-required autoplay policy, the closest to iPhone Safari here).
- A stand-in speechSynthesis that behaves like Safari's, logging what was spoken and whether it started inside a tap.
- Every request outside the local site is blocked unless a test routes it (this machine can't reach the internet).

Use: from qa_harness import *  (then `async with browser() as b: pg = await open_page(b, '/sira', phone=True)`).
"""
import asyncio, contextlib, functools, http.server, json, os, re, threading
from playwright.async_api import async_playwright

# Slower engines on CI runners play audio in real time through a stand-in sound card: every fixed wait in the
# tests is stretched by SLOW (run_matrix.sh sets it for WebKit and Firefox; 1 here).
SLOW = float(os.environ.get('SLOW', '1'))
if SLOW != 1:
    from playwright.async_api import Page as _Page
    _wait = _Page.wait_for_timeout

    async def _slow_wait(self, timeout):
        return await _wait(self, timeout * SLOW)
    _Page.wait_for_timeout = _slow_wait

ROOT = os.environ.get('SITE', '/tmp/siteJ')
BASE_PATH = os.environ.get('BASE_PATH', '/adhan-home-app')
PORT = int(os.environ.get('PORT', '8960'))
IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
# First-time tips start dismissed in every test (tips_test checks them).
SETTINGS = {'onboarded': True, 'location': {'lat': 43.2557, 'lng': -79.8711, 'label': 'Hamilton, ON', 'country': 'CA', 'tz': 'America/Toronto'}, 'method': 'NorthAmerica', 'seenTips': ['all']}
ERRORS = []


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def translate_path(self, path):
        # Like GitHub Pages: /books/seerah is books/seerah.html even when a books/seerah/ folder exists (no folder
        # listings), and a folder without index.html falls through to the app.
        p = super().translate_path(path)
        bare = p.rstrip('/')
        if os.path.isdir(p) and not os.path.exists(os.path.join(p, 'index.html')):
            return bare + '.html' if os.path.exists(bare + '.html') else os.path.join(p, '__no_listing__')
        if not os.path.exists(p) and os.path.exists(p + '.html'):
            return p + '.html'
        return p

    def send_error(self, code, msg=None, explain=None):
        if code == 404:
            data = open(os.path.join(ROOT, BASE_PATH.strip('/'), '404.html'), 'rb').read()
            self.send_response(200)
            self.send_header('Content-Type', 'text/html')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        super().send_error(code, msg, explain)


_srv = None


def serve():
    global _srv
    if _srv:
        return
    _srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(Handler, directory=ROOT))
    threading.Thread(target=_srv.serve_forever, daemon=True).start()


BASE = f'http://127.0.0.1:{PORT}{BASE_PATH}'


def seed_script(extra):
    st = dict(SETTINGS, **extra)
    return "try{if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('adhan-home/settings/v1', %s)}}catch(e){};" % json.dumps(json.dumps(st))


# Marks when the page is inside a tap: set on pointer/click events, cleared after the task (as Safari's rule works).
GESTURE = """(() => {
  window.__inTap = false;
  const on = () => { window.__inTap = true; setTimeout(() => { window.__inTap = false; }, 0); };
  for (const t of ['pointerdown', 'pointerup', 'click', 'touchend', 'keydown']) addEventListener(t, on, true);
  const seen = window.__media = []; const plays = window.__plays = [];
  const p = HTMLMediaElement.prototype.play;
  // __starts: each time sound actually starts from the beginning of a file (a repeat counts once, however many
  // times the app called play()). Firefox and Safari fire 'playing' again after a seek back to the start, and a
  // busy machine can fire it late, so a start is a 'playing' near the start of the file or a jump back to the start
  // while playing, and two of those for the same file on one element within 200 ms are the same start.
  const starts = window.__starts = [];
  const watch = (el) => {
    if (el.__w) return; el.__w = 1;
    let last = 0, at = -1e9, was = '';
    const start = () => { const now = performance.now(), src = (el.currentSrc || el.src || '').split('/').slice(-2).join('/'); if (now - at > 200 || src !== was) starts.push(src); at = now; was = src; };
    el.addEventListener('timeupdate', () => { last = el.currentTime; });
    el.addEventListener('playing', () => { if (el.currentTime < 0.3) start(); });
    el.addEventListener('seeked', () => { if (!el.paused && el.currentTime < 0.05 && last > 0.2) start(); last = el.currentTime; });
  };
  HTMLMediaElement.prototype.play = function () { if (!seen.includes(this)) seen.push(this); watch(this); plays.push({ src: (this.src || '').split('/').slice(-2).join('/'), tap: window.__inTap, t: Math.round(performance.now()) }); return p.apply(this, arguments); };
})();"""

# Playwright's WebKit on Linux has no MediaRecorder (Safari itself has had it since 14.3), so the mic tests can't
# record there. This stand-in records the microphone stream to a WAV file the same way from the page's side
# (start(timeslice), dataavailable, stop, onstop). Only added when the browser has none.
MEDIA_RECORDER_STANDIN = r"""
(() => {
  if (typeof window.MediaRecorder !== 'undefined') return;
  class StandInRecorder {
    constructor(stream) { this.stream = stream; this.state = 'inactive'; this.mimeType = 'audio/wav'; this._l = {}; }
    addEventListener(t, f) { (this._l[t] = this._l[t] || []).push(f); }
    removeEventListener(t, f) { this._l[t] = (this._l[t] || []).filter((x) => x !== f); }
    _fire(t, ev) { const h = this['on' + t]; if (h) h(ev); (this._l[t] || []).forEach((f) => f(ev)); }
    start() {
      const ac = this._ac = new (window.AudioContext || window.webkitAudioContext)();
      const src = ac.createMediaStreamSource(this.stream);
      const sp = this._sp = ac.createScriptProcessor(4096, 1, 1);
      const mute = ac.createGain(); mute.gain.value = 0;
      this._buf = []; this._rate = ac.sampleRate;
      sp.onaudioprocess = (e) => { if (this.state === 'recording') this._buf.push(new Float32Array(e.inputBuffer.getChannelData(0))); };
      src.connect(sp); sp.connect(mute); mute.connect(ac.destination);
      this.state = 'recording'; this._fire('start', {});
    }
    requestData() {}
    stop() {
      if (this.state === 'inactive') return;
      this.state = 'inactive';
      try { this._sp.disconnect(); this._ac.close(); } catch (e) {}
      const n = this._buf.reduce((a, b) => a + b.length, 0);
      const dv = new DataView(new ArrayBuffer(44 + n * 2));
      const w = (o, str) => { for (let i = 0; i < str.length; i++) dv.setUint8(o + i, str.charCodeAt(i)); };
      w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true);
      dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, this._rate, true); dv.setUint32(28, this._rate * 2, true);
      dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
      let o = 44;
      for (const b of this._buf) for (let i = 0; i < b.length; i++, o += 2) dv.setInt16(o, Math.max(-1, Math.min(1, b[i])) * 0x7fff, true);
      const data = new Blob([dv], { type: 'audio/wav' });
      setTimeout(() => { this._fire('dataavailable', { data }); this._fire('stop', {}); }, 0);
    }
    static isTypeSupported(t) { return /wav/.test(t || ''); }
  }
  window.MediaRecorder = StandInRecorder;
})();
"""


def fake_mic(build_stream_js):
    """A stand-in microphone: getUserMedia answers with the stream that build_stream_js (a function body taking the
    constraints `c` and returning a MediaStream) makes. Put on the prototype too, as WebKit reads it from there."""
    return r"""
(() => {
  const fake = async (c) => {""" + build_stream_js + r"""};
  if (!navigator.mediaDevices) { try { Object.defineProperty(navigator, 'mediaDevices', { value: {}, configurable: true }); } catch (e) {} }
  try { Object.defineProperty(MediaDevices.prototype, 'getUserMedia', { value: fake, configurable: true, writable: true }); } catch (e) {}
  try { Object.defineProperty(navigator.mediaDevices, 'getUserMedia', { value: fake, configurable: true, writable: true }); } catch (e) {}
  const list = async () => [{ kind: 'audioinput', deviceId: 'default', label: 'Test mic', groupId: 'g' }];
  try { Object.defineProperty(MediaDevices.prototype, 'enumerateDevices', { value: list, configurable: true, writable: true }); } catch (e) {}
  try { Object.defineProperty(navigator.mediaDevices, 'enumerateDevices', { value: list, configurable: true, writable: true }); } catch (e) {}
})();
""" + MEDIA_RECORDER_STANDIN


FAKE_TTS = """(() => {
  const log = window.__tts = { spoken: [], cancels: 0, paused: false, outsideTap: 0, langs: [] };
  let cur = null, timer = null;
  const fire = (u, ev) => { try { u['on' + ev] && u['on' + ev]({}); } catch (e) {} };
  const finish = () => { const u = cur; cur = null; clearTimeout(timer); if (u) fire(u, 'end'); };
  const voices = window.__fakeVoices || [
    { name: 'Samantha', lang: 'en-US', voiceURI: 'Samantha', localService: true, default: true },
    { name: 'Majed', lang: 'ar-001', voiceURI: 'com.apple.voice.compact.ar-001.Maged', localService: true, default: false },
  ];
  let unlocked = false;
  const s = {
    get speaking() { return !!cur; }, get pending() { return false; }, get paused() { return log.paused; },
    getVoices: () => voices, addEventListener() {}, removeEventListener() {}, onvoiceschanged: null,
    speak(u) {
      // Like Safari: the first speech has to start inside a tap, later speech may follow on its own.
      if (!window.__inTap && !unlocked) { log.outsideTap++; return; }
      unlocked = true;
      log.spoken.push(u.text.slice(0, 40)); log.langs.push((u.voice && u.voice.lang) || u.lang || ''); (log.full = log.full || []).push({ text: u.text, voice: u.voice && u.voice.name, lang: (u.voice && u.voice.lang) || u.lang || '', rate: u.rate });
      cur = u; setTimeout(() => fire(u, 'start'), 10); timer = setTimeout(finish, 1500 * (window.__slow || 1));
    },
    cancel() { log.cancels++; if (cur) finish(); },
    pause() { log.paused = true; clearTimeout(timer); },
    resume() { log.paused = false; if (cur) timer = setTimeout(finish, 800 * (window.__slow || 1)); },
  };
  Object.defineProperty(window, 'speechSynthesis', { value: s, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
})();"""


async def supa(route, req):
    h = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*'}
    if req.method == 'OPTIONS':
        return await route.fulfill(status=204, headers={**h, 'access-control-allow-methods': '*'})
    return await route.fulfill(status=200, content_type='application/json', body='[]' if '/rest/v1/' in req.url else '{}', headers=h)


async def block_outside(route, req):
    u = req.url
    if u.startswith('http://127.0.0.1') or u.startswith('data:') or u.startswith('blob:'):
        return await route.continue_()
    return await route.abort()


@contextlib.asynccontextmanager
async def browser():
    serve()
    async with async_playwright() as p:
        # BROWSER=webkit or firefox (GitHub Actions "Browser tests"): Safari's and Firefox's engines. Chromium here.
        kind = os.environ.get('BROWSER', 'chromium')
        b = await getattr(p, kind).launch(**({'args': ['--autoplay-policy=user-gesture-required']} if kind == 'chromium' else {}))
        try:
            yield b
        finally:
            await b.close()


async def open_page(b, path, phone=True, settings=None, tts=True, routes=None, wait=3000, dark=False, voices=None, tz='America/Toronto'):
    ctx = await b.new_context(viewport={'width': 390, 'height': 844} if phone else {'width': 1280, 'height': 900}, timezone_id=tz,
                              user_agent=IPHONE if phone else None, has_touch=phone, color_scheme='dark' if dark else 'light',
                              **({} if os.environ.get('BROWSER') == 'firefox' else {'is_mobile': phone}))
    # The app opens in light whatever the phone says (appearance 'light'), so a dark check has to turn on its dark
    # theme too, or it checks the light one (it did until 12 Dec).
    if dark and 'appearance' not in (settings or {}):
        settings = {**(settings or {}), 'appearance': 'dark'}
    await ctx.add_init_script(seed_script(settings or {}))
    await ctx.add_init_script(GESTURE)
    if voices is not None:
        await ctx.add_init_script('window.__fakeVoices = %s;' % json.dumps(voices))
    if tts:
        # Stand-in speech lasts longer on slow engines too, so checks made "while it speaks" still land in time.
        await ctx.add_init_script('window.__slow = %s;' % SLOW)
        await ctx.add_init_script(FAKE_TTS)
    # Playwright runs the most recently added matching route first: the catch-all goes first, so specific ones win.
    await ctx.route('**/*', block_outside)
    await ctx.route('**/*supabase.co/**', supa)
    for pattern, handler in (routes or []):
        await ctx.route(pattern, handler)
    pg = await ctx.new_page()
    pg.on('pageerror', lambda e: ERRORS.append(f'{path}: {e}'))
    await pg.goto(BASE + path, wait_until='load')
    await pg.wait_for_timeout(wait)
    return pg


async def text(pg):
    return await pg.evaluate('document.body.innerText')


async def media(pg):
    """Every audio element the page played: file name, current time, paused, error code."""
    return await pg.evaluate("(window.__media||[]).map(x=>({src:(x.currentSrc||x.src||'').split('/').slice(-2).join('/'), t:+x.currentTime.toFixed(2), paused:x.paused, err:x.error&&x.error.code}))")


GO = "(to) => { history.pushState({}, '', location.pathname.replace(/\\/(books|hisn|duas|sira|learn|quran|kalimas|course|qaida).*|\\/$/, '') + to); dispatchEvent(new PopStateEvent('popstate')); }"


def report(name, res):
    bad = {k: v for k, v in res.items() if v is not True}
    print(json.dumps(res, indent=1, ensure_ascii=False))
    print(f'{name}: {len(res) - len(bad)}/{len(res)} passed' + (f'; FAILED: {list(bad)}' if bad else ''))
    if ERRORS:
        print('page errors:', ERRORS[:5])
    return 0 if not bad and not ERRORS else 1


# ---- A stand-in Quran service (Quran.com API, recitation files, tafsir) for flow tests. ----
# The ayah text here is placeholder Arabic words, never the Quran's text: these tests check what the app does
# (loading, playing, repeating, switching), and the real text is checked against the real API in the browser check.
COUNTS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fixtures', 'quran-reference.json')))['counts']
TONE = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tone035.wav'), 'rb').read()
QURAN_LOG = []


def _verse(s, n, fields):
    words = ['كَلِمَةٌ'] * (2 + n % 4)
    t = ' '.join(words)
    return {'id': n, 'verse_number': n, 'verse_key': f'{s}:{n}', 'text_uthmani': t, 'text_indopak': t, 'text_qpc_hafs': t, 'page_number': 1, 'juz_number': 1, 'hizb_number': 1,
            'words': [{'char_type_name': 'word', 'text_uthmani': w, 'text_indopak': w, 'text_qpc_hafs': w, 'transliteration': {'text': 'kalima'}, 'translation': {'text': 'word'}, 'audio_url': None, 'position': i + 1} for i, w in enumerate(words)],
            'translations': [{'resource_id': 20, 'text': f'Translation {s}:{n}'}]}


async def quran_api(route, req):
    from urllib.parse import urlparse, parse_qs
    u = urlparse(req.url)
    qs, path = parse_qs(u.query), u.path
    QURAN_LOG.append(path)
    h = {'Access-Control-Allow-Origin': '*'}
    def ok(body):
        return route.fulfill(status=200, content_type='application/json', body=json.dumps(body), headers=h)
    m = re.search(r'/verses/by_chapter/(\d+)', path)
    if m:
        s = int(m.group(1)); page = int(qs.get('page', ['1'])[0]); per = int(qs.get('per_page', ['50'])[0]); n = COUNTS[s - 1]
        vs = [_verse(s, k, None) for k in range((page - 1) * per + 1, min(n, page * per) + 1)]
        return await ok({'verses': vs, 'pagination': {'next_page': page + 1 if page * per < n else None, 'total_records': n}})
    m = re.search(r'/quran/translations/(\d+)', path)
    if m:
        if 'chapter_number' not in qs:
            return await ok({'translations': []})
        s = int(qs['chapter_number'][0])
        return await ok({'translations': [{'resource_id': int(m.group(1)), 'verse_key': f'{s}:{k}', 'text': f'T{m.group(1)} {s}:{k}'} for k in range(1, COUNTS[s - 1] + 1)]})
    m = re.search(r'/recitations/(\d+)/by_chapter/(\d+)', path)
    if m:
        rid, s = m.group(1), int(m.group(2)); page = int(qs.get('page', ['1'])[0]); per = int(qs.get('per_page', ['50'])[0]); n = COUNTS[s - 1]
        files = [{'verse_key': f'{s}:{k}', 'url': f'Stub{rid}/mp3/{s:03d}{k:03d}.mp3'} for k in range((page - 1) * per + 1, min(n, page * per) + 1)]
        return await ok({'audio_files': files, 'pagination': {'next_page': page + 1 if page * per < n else None}})
    m = re.search(r'/tafsirs/(\d+)/by_ayah/(\d+:\d+)', path)
    if m:
        return await ok({'tafsir': {'text': f'<p>Commentary {m.group(1)} on {m.group(2)}</p>', 'verses': {m.group(2): {}}}})
    if path.endswith('/resources/tafsirs'):
        return await ok({'tafsirs': [{'id': 169, 'name': 'Ibn Kathir (Abridged)', 'author_name': 'Hafiz Ibn Kathir', 'language_name': 'english', 'slug': 'en-tafisr-ibn-kathir', 'translated_name': {'name': 'Tafsir Ibn Kathir'}},
                                     {'id': 168, 'name': "Ma'arif al-Qur'an", 'author_name': 'Mufti Muhammad Shafi', 'language_name': 'english', 'slug': 'en-tafsir-maarif-ul-quran', 'translated_name': {'name': "Ma'ariful Quran"}}]})
    if path.endswith('/resources/translations'):
        return await ok({'translations': [{'id': 20, 'name': 'Saheeh International', 'author_name': 'Saheeh International', 'language_name': 'english', 'slug': 'en-sahih', 'translated_name': {'name': 'Saheeh International'}}]})
    return await route.fulfill(status=404, body='{}', headers=h)


async def quran_audio(route, req):
    QURAN_LOG.append(req.url)
    return await route.fulfill(status=200, content_type='audio/wav', body=TONE, headers={'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes'})

QURAN_ROUTES = [('https://api.quran.com/**', quran_api), ('https://verses.quran.com/**', quran_audio), ('https://everyayah.com/**', quran_audio),
                ('https://audio.qurancdn.com/**', quran_audio), ('https://cdn.islamic.network/**', quran_audio)]


# ---- A stand-in for Google Maps (the maps-key function and Google's Maps JavaScript API with Places). ----
# Draws a plain box for the map and a button per pin (named after the pin's title) so tests can count and tap them.
# PLACES maps a word in the text query ('restaurant', 'grocery', 'butcher') to Google-shaped results.
FAKE_GOOGLE_JS = r"""(() => {
  const P = %(places)s, FAIL = %(fail)s;
  const cb = new URL(document.currentScript.src).searchParams.get('callback');
  class LatLng { constructor(a, b) { if (typeof a === 'object') { this.a = a.lat; this.b = a.lng; } else { this.a = a; this.b = b; } } lat() { return this.a; } lng() { return this.b; } }
  class LatLngBounds { constructor() { this.pts = []; } extend(p) { this.pts.push(p); return this; } }
  class Size { constructor(w, h) { this.width = w; this.height = h; } }
  class Point { constructor(x, y) { this.x = x; this.y = y; } }
  class MVC { constructor() { this.l = {}; } addListener(e, f) { (this.l[e] = this.l[e] || []).push(f); return { remove() {} }; } }
  class Map extends MVC {
    constructor(el, o) { super(); this.el = el; this.o = o; this.z = o.zoom; el.setAttribute('data-fake-map', '1'); window.__maps = (window.__maps || 0) + 1; }
    setOptions(o) { Object.assign(this.o, o); } fitBounds() { this.z = 16; } setCenter() {} setZoom(z) { this.z = z; } getZoom() { return this.z; }
    getProjection() { return { fromLatLngToPoint: (ll) => ({ x: ((ll.lng() + 180) / 360) * 256, y: ((90 - ll.lat()) / 180) * 256 }) }; }
  }
  class Marker extends MVC {
    constructor(o) { super(); this.o = o; const d = document.createElement('button'); d.className = 'fake-pin'; d.setAttribute('aria-label', 'pin: ' + (o.title || '')); if (o.icon && o.icon.url) d.dataset.icon = decodeURIComponent(o.icon.url); d.onclick = () => (this.l.click || []).forEach((f) => f()); if (o.map) o.map.el.appendChild(d); this.d = d; }
    setMap(m) { if (!m) this.d.remove(); }
  }
  class Place {
    constructor(o) { this.id = o.id; }
    // A place's details by ID (the app asks for its website, or its reviews when someone taps Read reviews).
    async fetchFields(req) {
      (window.__details = window.__details || []).push({ id: this.id, fields: req.fields });
      const hit = Object.values(P).flat().find((x) => x.id === this.id);
      this.websiteURI = (hit && hit.websiteURI) || null;
      this.reviews = (hit && hit.reviews) || [];
      return { place: this };
    }
    // Text search. Fixtures may carry photoName/photoBy (a Google photo) and open (what isOpen() answers).
    static async searchByText(req) {
      (window.__searches = window.__searches || []).push(req.textQuery);
      (window.__searchFields = window.__searchFields || []).push(req.fields);
      (window.__searchBoxes = window.__searchBoxes || []).push(req.locationRestriction);
      if (FAIL) throw new Error('PERMISSION_DENIED');
      // A specific word ('pakistani') wins over the general ones ('restaurant').
      const keys = Object.keys(P), general = ['restaurant', 'grocery', 'butcher'];
      const k = keys.filter((w) => !general.includes(w)).find((w) => req.textQuery.includes(w)) ?? keys.find((w) => req.textQuery.includes(w));
      // "halal turkish restaurant" with no list of its own: like Google, only places whose types name it.
      const extra = req.textQuery.split(' ').filter((w) => !['halal', 'restaurant', 'grocery', 'store', 'butcher'].includes(w));
      const list = (P[k] || []).filter((x) => general.includes(k) && extra.length ? (x.types || []).some((t) => extra.some((w) => t.includes(w))) : true);
      return { places: list.map((x) => ({ ...x, location: new LatLng(x.lat, x.lng),
        photos: x.photoName ? [{ getURI: (o) => 'https://photos.example/' + x.photoName + '.jpg?w=' + o.maxWidth, authorAttributions: x.photoBy || [] }] : undefined,
        isOpen: async () => x.open })) };
    }
  }
  window.google = { maps: { LatLng, LatLngBounds, Size, Point, Map, Marker, SymbolPath: { CIRCLE: 0 },
    event: { addListenerOnce(o, e, f) { setTimeout(f, 0); return { remove() {} }; } },
    importLibrary: async (n) => (n === 'places' ? { Place } : { Map }) } };
  setTimeout(() => window[cb](), 0);
})();"""


def google_routes(places=None, fail=False, key=True):
    """Routes for Google Maps: the key from our maps-key function, then the fake Maps script."""
    async def maps_key(route, req):
        h = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*'}
        if req.method == 'OPTIONS':
            return await route.fulfill(status=204, headers=h)
        if not key:
            return await route.fulfill(status=404, content_type='application/json', body='{"error":"Google Maps key not set yet"}', headers=h)
        await route.fulfill(status=200, content_type='application/json', body='{"key":"test-key"}', headers=h)

    async def maps_js(route, req):
        await route.fulfill(status=200, content_type='text/javascript', body=FAKE_GOOGLE_JS % {'places': json.dumps(places or {}), 'fail': 'true' if fail else 'false'})
    return [('**/functions/v1/maps-key**', maps_key), ('https://maps.googleapis.com/maps/api/js**', maps_js)]


async def unfold(pg, name):
    """Opens a folded section (Ask's settings, "More on Home") if it's there and closed. Since the Master
    Execution Brief (15 Dec 2026) these are folded to keep the first screen simple."""
    btn = pg.get_by_role('button', name=name)
    if await btn.count():
        el = btn.first
        if (await el.get_attribute('aria-expanded')) != 'true':
            await el.click()
            await pg.wait_for_timeout(500)
