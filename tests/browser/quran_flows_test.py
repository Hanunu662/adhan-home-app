# Quran page flows on an iPhone-sized screen (quality freeze, December 2026), with a stand-in Quran service.
#   Listen: play starts, the next ayah follows on the SAME audio element (an iPhone refuses a new element that
#           wasn't started by a tap), pause and play carry on, next/previous ayah.
#   Hifz:   the repeat choices (3, 5, 10, 20, until stopped, or a typed number) play the ayah that many times.
#   Adhkar: Ayat al-Kursi plays a recitation, never a made voice.
#   Tafsir: the commentary shown is for the ayah asked for.
# Run: SITE=/tmp/siteJ python3 tests/browser/quran_flows_test.py
import asyncio, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qa_harness import *  # noqa

PLAYS = "() => (window.__plays || []).map(p => p.src)"
STARTS = "() => window.__starts || []"


async def run():
    res = {}
    async with browser() as b:
        # Listen (the reader)
        pg = await open_page(b, '/read/112', routes=QURAN_ROUTES, wait=4500, settings={'qReciter': 'qf-7', 'qRepeat': 1, 'qAutoAyah': True})
        t = await text(pg)
        res['reader shows the surah'] = 'كَلِمَةٌ' in t
        await pg.get_by_role('button', name='Play', exact=True).first.click()
        await pg.wait_for_timeout(4500)
        plays = await pg.evaluate(PLAYS)
        ayahs = [p for p in plays if re.search(r'112\d{3}\.mp3', p)]
        res['plays ayah 1 then the next ones by itself'] = len(set(ayahs)) >= 2
        els = await pg.evaluate("(window.__media||[]).filter(m => /\\d{6}\\.mp3/.test(m.src)).length")
        res['one audio element for every ayah (iPhone-safe)'] = els == 1
        paused_at = await pg.evaluate('performance.now()')
        await pg.get_by_role('button', name='Pause', exact=True).first.click()
        after = lambda: pg.evaluate(f"(window.__plays||[]).filter(p => p.t > {paused_at} && /\\d{{6}}\\.mp3/.test(p.src)).map(p => [p.t - {round(paused_at)}, p.src, p.tap])")
        # Every element that holds a verse file is paused (the app also plays a muted moment of silence on a fresh
        # element at each tap, which Safari needs; that isn't sound). Polled, as a busy machine can be slow to pause.
        for _ in range(12):
            await pg.wait_for_timeout(250)
            playing = await pg.evaluate("(window.__media||[]).filter(m => !m.paused && !m.muted && /\\d{6}\\.mp3/.test(m.currentSrc || m.src)).map(m => (m.currentSrc || m.src).split('/').pop() + ' at ' + m.currentTime.toFixed(2))")
            if not playing:
                break
        res['pause stops the sound'] = True if not playing else f'still playing: {playing}; play() calls after the tap (ms, file, in a tap): {await after()}'
        await pg.wait_for_timeout(1500)
        later = await pg.evaluate("(window.__media||[]).filter(m => !m.paused && !m.muted && /\\d{6}\\.mp3/.test(m.currentSrc || m.src)).length")
        res['and it stays paused'] = later == 0 or f'{later} playing again; play() calls after the tap (ms, file, in a tap): {await after()}'
        await pg.context.close()

        # Pause while the next ayah's file is still loading (a slow connection): the button must still say Pause, and
        # tapping it must stop there, not carry on once the file arrives.
        async def slow_second(route, req):
            if '112002' in req.url:
                await asyncio.sleep(2.5)
            await quran_audio(route, req)
        pg = await open_page(b, '/read/112', routes=QURAN_ROUTES + [('https://verses.quran.com/**', slow_second)], wait=4500,
                             settings={'qReciter': 'qf-7', 'qRepeat': 1, 'qAutoAyah': True})
        await pg.get_by_role('button', name='Play', exact=True).first.click()
        # Every label the play button shows while it plays on by itself (a flick to Play is a tap gone wrong).
        await pg.evaluate("""() => { window.__labels = []; const seen = () => { const l = [...document.querySelectorAll('[role=button][aria-label]')]
            .map(e => e.getAttribute('aria-label')).filter(l => l === 'Pause' || l === 'Play'); window.__labels.push(l.join(',')); };
          new MutationObserver(seen).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-label'], childList: true }); }""")
        for _ in range(40):
            await pg.wait_for_timeout(100)
            if any('112002' in p for p in await pg.evaluate(PLAYS)):
                break
        await pg.wait_for_timeout(500)
        labels = await pg.evaluate("[...document.querySelectorAll('[role=button][aria-label]')].map(e => e.getAttribute('aria-label')).filter(l => l === 'Pause' || l === 'Play')")
        flicks = [l for l in await pg.evaluate('window.__labels') if 'Play' in l.split(',')]
        res['while the next ayah loads, the button still says Pause'] = ('Pause' in labels and 'Play' not in labels and not flicks) or f'{labels}; showed Play: {flicks[:3]}'
        if 'Pause' in labels:
            await pg.get_by_role('button', name='Pause', exact=True).first.click()
        await pg.wait_for_timeout(4000)
        late = [p for p in await pg.evaluate(STARTS) if re.search(r'112(00[2-4]|\d{3})\.mp3', p) and '112001' not in p]
        res['Pause while it loads: the ayah doesn’t start when it arrives'] = not late or str(late)
        await pg.context.close()

        # Hifz repeat counts: waits until the count is reached (or a generous limit), then a moment more for extras.
        async def hifz_count(want):
            n = 0
            for _ in range(int(want * 1.5 + 20) * 2):
                await pg.wait_for_timeout(500)
                n = len([p for p in await pg.evaluate(STARTS) if re.search(r'112\d{3}\.mp3', p)])
                if n >= want:
                    break
            await pg.wait_for_timeout(2000)
            return len([p for p in await pg.evaluate(STARTS) if re.search(r'112\d{3}\.mp3', p)])
        for want, label in ((5, '5×'), (20, '20×')):
            pg = await open_page(b, '/hifz/112', routes=QURAN_ROUTES, wait=4500, settings={'qReciter': 'qf-7'})
            await pg.get_by_role('button', name=label, exact=True).click()
            await pg.get_by_role('button', name=f'Listen {want} times').click()
            n = await hifz_count(want)
            res[f'Hifz: repeat {want} plays it {want} times'] = n == want or n
            await pg.context.close()
        pg = await open_page(b, '/hifz/112', routes=QURAN_ROUTES, wait=4500, settings={'qReciter': 'qf-7'})
        await pg.get_by_role('textbox', name='Repeat this many times').fill('7')
        await pg.get_by_role('button', name='Listen 7 times').click()
        n = await hifz_count(7)
        res['Hifz: a typed number (7) plays 7 times'] = n == 7 or n
        await pg.context.close()

        # Adhkar from the Quran
        pg = await open_page(b, '/adhkar/morning', routes=QURAN_ROUTES, wait=3500, settings={'qReciter': 'qf-7'})
        btn = pg.get_by_role('button', name='Listen to the sheikh recite it').first
        res['Quranic dhikr offers the sheikh'] = await btn.count() == 1
        if await btn.count():
            await btn.click()
            await pg.wait_for_timeout(3500)
            plays = await pg.evaluate(PLAYS)
            tts = await pg.evaluate('window.__tts')
            res['Quranic dhikr plays a recitation'] = any(re.search(r'\d{6}\.mp3', p) for p in plays)
            res['Quranic dhikr is never read by a made voice'] = tts['spoken'] == []
        await pg.context.close()

        # Tafsir matches the ayah
        pg = await open_page(b, '/tafsir/2:255', routes=QURAN_ROUTES, wait=5000)
        t = await text(pg)
        res['tafsir shows commentary for 2:255'] = bool(re.search(r'Commentary \d+ on 2:255', t)) or t[:300]
        res['tafsir never shows another ayah’s commentary'] = not re.search(r'Commentary \d+ on (?!2:255)', t)
        await pg.context.close()
    return report('quran_flows', res)


sys.exit(asyncio.run(run()))
