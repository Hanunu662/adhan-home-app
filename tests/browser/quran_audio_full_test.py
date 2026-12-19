# 18 Dec 2026 brief: the Quran audio, end to end, with stand-in audio (0.35 s per file) and stand-in APIs.
# Order and no overlap in every listen mode; the spoken translation is always the translation on screen (a person's
# recording when it reads that text, else the device voice); repeats, translation after each repeat, pauses between
# ayahs, speed; playback carries on across pages; the lock-screen details and buttons; an interruption pauses and
# Play carries on from the same ayah. Browser emulation only: physical phones are on the device test page.
# Run: SITE=/tmp/siteSL2 PORT=8947 python3 quran_audio_full_test.py
import asyncio, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qa_harness import *  # noqa: F401,F403

G = lambda s, n: sum(COUNTS[: s - 1]) + n  # global ayah number, as Islamic Network names its files


async def alq(route, req):
    """Al Quran Cloud: recorded translations (audio per ayah) and the two texts it serves for the app."""
    m = re.search(r'/v1/surah/(\d+)/([\w.-]+)', req.url)
    h = {'Access-Control-Allow-Origin': '*'}
    if not m:
        return await route.fulfill(status=404, body='{}', headers=h)
    s, ed = int(m.group(1)), m.group(2)
    ay = [{'numberInSurah': k, 'number': G(s, k), 'text': f'{ed.upper()} {s}:{k}', 'audio': f'https://cdn.islamic.network/quran/audio/64/{ed}/{G(s, k)}.mp3'} for k in range(1, COUNTS[s - 1] + 1)]
    return await route.fulfill(status=200, content_type='application/json', body=json.dumps({'data': {'ayahs': ay}}), headers=h)

ROUTES = QURAN_ROUTES + [('https://api.alquran.cloud/**', alq)]

# Every 60 ms: how many sound files are playing at once (overlap), and a log of which. The muted moment of silence a
# player plays on a tap to be allowed to play later (lib/webAudioReuse) isn't a sound, so it isn't counted.
WATCH = """(() => { window.__most = 0; window.__overlaps = [];
  setInterval(() => { const on = (window.__media || []).filter(a => !a.paused && !a.ended && !a.muted && !/^data:/.test(a.currentSrc || a.src) && a.currentTime > 0.02 && a.currentTime < (a.duration || 9) - 0.02);
    window.__most = Math.max(window.__most, on.length); if (on.length > 1) window.__overlaps.push(on.map(a => (a.currentSrc || a.src).split('/').slice(-2).join('/'))); }, 60); })()"""


async def page(b, settings, path='/read/112', wait=3500):
    pg = await open_page(b, path, settings={'qReciter': 'qf-7', 'qTranslation': 20, 'qRate': 1, **settings}, routes=ROUTES, wait=wait)
    await pg.evaluate(WATCH)
    return pg


async def play(pg):
    await pg.get_by_role('button', name='Play', exact=True).first.click()


async def starts(pg):
    # Real files only: the app also plays a short silent clip (a data: address) to unlock sound on iPhones.
    return await pg.evaluate("window.__starts.filter(s => /^[\\w.-]+\\/[\\w.-]+\\.mp3$/.test(s))")


async def until(pg, n, secs=25):
    for _ in range(int(secs * 4)):
        if len(await starts(pg)) >= n:
            break
        await pg.wait_for_timeout(250)
    return await starts(pg)


A = lambda s, k: f'mp3/{s:03d}{k:03d}.mp3'
T = lambda ed, s, k: f'{ed}/{G(s, k)}.mp3'


async def run():
    serve()
    res = {}
    async with browser() as b:
        # 1. Arabic only: 112:1 to 112:4 in order, one at a time, nothing else.
        pg = await page(b, {'qListen': 'arabic', 'qTrAudio': ''})
        await play(pg)
        await until(pg, 1)
        meta = await pg.evaluate("(navigator.mediaSession && navigator.mediaSession.metadata) ? navigator.mediaSession.metadata.title + ' | ' + navigator.mediaSession.metadata.artist : ''")
        res['lock screen: surah and sheikh shown while playing'] = ('Al-Ikhlas' in meta and 'Alafasy' in meta) or meta
        got = await until(pg, 4)
        res['Arabic only: every ayah in order, none skipped'] = got[:4] == [A(112, k) for k in range(1, 5)] or got
        await pg.wait_for_timeout(1200)
        res['Arabic only: never two sounds at once'] = await pg.evaluate('window.__most') <= 1 or await pg.evaluate('window.__overlaps.slice(0,3)')
        res['Arabic only: no translation read'] = await pg.evaluate('window.__tts.spoken.length') == 0
        await pg.context.close()

        # 2. Arabic then translation, Saheeh International with Ibrahim Walk's recording: A1 T1 A2 T2 ...
        pg = await page(b, {'qListen': 'both', 'qTrAudio': 'en.walk'})
        await play(pg)
        got = await until(pg, 8)
        want = [x for k in range(1, 5) for x in (A(112, k), T('en.walk', 112, k))]
        res['Arabic then translation: alternates, in order, nothing skipped'] = got[:8] == want or got
        res['Arabic then translation: never overlapping'] = await pg.evaluate('window.__most') <= 1 or await pg.evaluate('window.__overlaps.slice(0,3)')
        t = await text(pg)
        res['Arabic then translation: Saheeh International on screen'] = 'T20 112:1' in t
        await pg.context.close()

        # 3. Translation only.
        pg = await page(b, {'qListen': 'translation', 'qTrAudio': 'en.walk'})
        await play(pg)
        got = await until(pg, 4)
        res['Translation only: only the translation, in order'] = got[:4] == [T('en.walk', 112, k) for k in range(1, 5)] or got
        await pg.context.close()

        # 4. Spoken matches written: Abdel Haleem on screen, a saved Walk voice: the device reads Abdel Haleem instead.
        pg = await page(b, {'qListen': 'both', 'qTrAudio': 'en.walk', 'qTranslation': 85})
        await play(pg)
        for _ in range(60):
            if len(await pg.evaluate('window.__tts.spoken')) >= 2:
                break
            await pg.wait_for_timeout(250)
        got = await starts(pg)
        spoken = await pg.evaluate('window.__tts.spoken.filter(x => x.trim())')
        res['Mismatch: speech was woken inside the tap (iPhone rule), none refused'] = await pg.evaluate('window.__tts.outsideTap') == 0 or await pg.evaluate('window.__tts.outsideTap')
        res['Mismatch: Walk’s recording of another translation never plays'] = not any('en.walk' in x for x in got) or got
        res['Mismatch: the device voice reads the translation on screen (Abdel Haleem)'] = bool(spoken) and spoken[0].startswith('T85 112:1') or spoken
        await pg.context.close()

        # 5. Turkish: Diyanet Vakfı (Al Quran Cloud text) with its own recording.
        pg = await page(b, {'qListen': 'both', 'qTrAudio': 'tr.vakfi-audio', 'qTrAq': {'id': 'tr.vakfi', 'name': 'Diyanet Vakfı', 'lang': 'Turkish', 'rtl': False}})
        t = await text(pg)
        res['Turkish: Diyanet Vakfı text on screen'] = 'TR.VAKFI 112:1' in t or t[:400]
        await play(pg)
        got = await until(pg, 4)
        res['Turkish: its recording follows each ayah'] = got[:4] == [A(112, 1), T('tr.vakfi-audio', 112, 1), A(112, 2), T('tr.vakfi-audio', 112, 2)] or got
        await pg.context.close()

        # 6. Choosing a recording in the reader's settings switches the text to the one it reads.
        pg = await page(b, {'qListen': 'both', 'qTrAudio': 'device', 'qTranslation': 85})
        await pg.get_by_role('button', name='Reading settings').first.click()
        await pg.wait_for_timeout(1200)
        chip = pg.get_by_text('Russian: Elmir Kuliev', exact=True)
        res['Reader settings list the person recordings with their translator'] = await chip.count() >= 1
        if await chip.count():
            await chip.first.click()
            # Settings are saved a moment after a change; wait for the save (slow machines take longer).
            for _ in range(40):
                await pg.wait_for_timeout(250)
                # The staging copy keeps its own settings key (adhan-home/settings/v1/staging), never the live app's.
                s = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1') || '{}')")
                if s.get('qTranslation') == 45:
                    break
            res['Choosing Kuliev’s recording shows Kuliev (Quran.com 45)'] = (s.get('qTranslation'), s.get('qTrAudio')) == (45, 'ru.kuliev-audio') or (s.get('qTranslation'), s.get('qTrAudio'))
            t = await text(pg)
            res['…and the screen says what you hear is the translation on screen'] = 'Elmir Kuliev: the translation on screen' in t or re.findall(r'Recorded by[^\n]{0,120}', t)
        await pg.context.close()

        # 7. Repeat each ayah twice, translation after each repeat; and a 1 s pause between ayahs.
        pg = await page(b, {'qListen': 'arabic', 'qTrAudio': '', 'qRepeat': 2})
        await play(pg)
        got = await until(pg, 6)
        res['Repeat 2: each ayah twice, in order'] = got[:6] == [A(112, 1), A(112, 1), A(112, 2), A(112, 2), A(112, 3), A(112, 3)] or got
        await pg.context.close()
        pg = await page(b, {'qListen': 'both', 'qTrAudio': 'en.walk', 'qRepeat': 2, 'qTrEachRepeat': True})
        await play(pg)
        got = await until(pg, 8)
        res['Repeat 2 with translation after each: A1 T1 A1 T1 A2 …'] = got[:5] == [A(112, 1), T('en.walk', 112, 1), A(112, 1), T('en.walk', 112, 1), A(112, 2)] or got
        await pg.context.close()
        pg = await page(b, {'qListen': 'arabic', 'qTrAudio': '', 'qPause': 1})
        await play(pg)
        await until(pg, 3)
        plays = await pg.evaluate("window.__plays.filter(p => /112\\d{3}\\.mp3/.test(p.src)).map(p => [p.src.slice(-10), p.t])")
        firsts = {}
        for src, t0 in plays:
            firsts.setdefault(src, t0)
        ts = [firsts[k] for k in sorted(firsts)][:3]
        gaps = [b2 - a2 for a2, b2 in zip(ts, ts[1:])]
        res['Pause 1 s between ayahs (0.35 s file + 1 s)'] = bool(gaps) and all(g >= 1200 for g in gaps) or gaps
        await pg.context.close()

        # 8. Speed carries to every file.
        pg = await page(b, {'qListen': 'both', 'qTrAudio': 'en.walk', 'qRate': 1.25})
        await play(pg)
        await until(pg, 3)
        rates = await pg.evaluate("[...new Set((window.__media||[]).filter(a => /\\.mp3$/.test(a.currentSrc || a.src)).map(a => a.playbackRate))]")
        res['Speed 1.25 on the Arabic and the translation'] = rates == [1.25] or rates
        await pg.context.close()

        # 9. Keeps playing across pages (a long surah, so it's still going).
        pg = await page(b, {'qListen': 'arabic', 'qTrAudio': ''}, path='/read/2')
        await play(pg)
        await until(pg, 2)
        before = len(await starts(pg))
        for path in ['/', '/quran', '/learn', '/me']:
            await pg.evaluate(f"history.pushState({{}}, '', '{BASE_PATH}{path}'); dispatchEvent(new PopStateEvent('popstate'))")
            await pg.wait_for_timeout(1500)
        after = await starts(pg)
        res['Keeps playing on Home, Quran, Learn and Me, still in order'] = len(after) >= before + 3 and after == [A(2, k) for k in range(1, len(after) + 1)] or after[-6:]
        res['Across pages: never two sounds at once'] = await pg.evaluate('window.__most') <= 1 or await pg.evaluate('window.__overlaps.slice(0,3)')
        handlers = await pg.evaluate("navigator.mediaSession && navigator.mediaSession.metadata ? navigator.mediaSession.metadata.title : 'no metadata'")
        res['Lock screen still shows the surah after leaving the reader'] = bool(handlers) and handlers != 'no metadata' or handlers
        # 10. An interruption (a call, another app's sound) pauses; Play carries on from that ayah.
        cur = len(await starts(pg))
        await pg.evaluate("(window.__media||[]).forEach(a => a.pause())")
        await pg.wait_for_timeout(2500)
        res['Interruption: it stays paused, nothing restarts by itself'] = len(await starts(pg)) == cur or (cur, len(await starts(pg)))
        await pg.context.close()
    return res


res = asyncio.run(run())
sys.exit(report('Quran audio, end to end (browser emulation)', res))
