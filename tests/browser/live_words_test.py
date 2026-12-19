"""Practise an ayah out loud with live marks (19 Dec 2026): a stand-in speech engine "hears" the words, and each word
is marked as it's heard (green heard, gold sounded different, rose missed). Desktop Chromium (live following is for
Chrome and Edge); an iPhone user agent gets the record-then-check practice instead. A simulation, not a real mic."""
import asyncio, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qa_harness import *  # noqa: F401,F403

FAKE = r"""(said) => {
  class FakeSR {
    constructor() { this.onresult = null; this.onend = null; this.onerror = null; }
    start() { this.live = true; const parts = said.split(' ');
      // Interim guesses first, then the final words, as Chrome does.
      this.t1 = setTimeout(() => { const r = Object.assign([{ transcript: parts.slice(0, 1).join(' ') }], { isFinal: false }); this.onresult && this.onresult({ resultIndex: 0, results: [r] }); }, 200);
      this.t2 = setTimeout(() => { const r = Object.assign([{ transcript: said }], { isFinal: true }); this.onresult && this.onresult({ resultIndex: 0, results: [r] }); }, 600); }
    stop() { clearTimeout(this.t1); clearTimeout(this.t2); if (this.live) { this.live = false; setTimeout(() => this.onend && this.onend(), 20); } }
    abort() { this.stop(); }
  }
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
}"""


async def practise(b, said, phone=False):
    pg = await open_page(b, '/read/1', routes=QURAN_ROUTES, phone=phone, wait=4500)
    await pg.evaluate(FAKE, said)
    await pg.get_by_role('button', name='More for verse 1').first.click()
    await pg.wait_for_timeout(500)
    await pg.get_by_text('Practise it out loud').first.click()
    await pg.wait_for_timeout(800)
    return pg


async def main():
    res = {}
    add = lambda name, ok, detail='': res.__setitem__(name, True if ok else (detail or False))
    async with browser() as b:
        # Verse 1 in the stand-in text is three words, كَلِمَةٌ كَلِمَةٌ كَلِمَةٌ.
        pg = await practise(b, 'كلمة كلمة كلمة')
        if os.environ.get('BROWSER') == 'webkit':
            # Safari's engine: live following isn't offered (its recogniser doesn't keep up); record-then-check is.
            t = await text(pg)
            add('WebKit: record-then-check instead of live', await pg.get_by_role('button', name='Recite it now').count() == 0 and 'Now you recite it' in t, t[-300:])
            for k, v in res.items():
                print(('PASS ' if v is True else 'FAIL ') + k + ('' if v is True else f'  -> {v}'))
            print(f"live_words: {sum(v is True for v in res.values())}/{len(res)} passed")
            return
        add('live: Recite it now button', await pg.get_by_role('button', name='Recite it now').count() == 1)
        await pg.get_by_role('button', name='Recite it now').click()
        await pg.wait_for_timeout(1500)
        t = await text(pg)
        add('live: every word heard', 'Every word heard in order' in t, t[-500:])
        heard = await pg.locator('[aria-label$=", heard"]').count()
        add('live: words marked heard', heard == 3, heard)
        await pg.screenshot(path='/tmp/shots19/live-clean.png')

        pg = await practise(b, 'كلمة قلم كلمة')
        await pg.get_by_role('button', name='Recite it now').click()
        await pg.wait_for_timeout(1500)
        t = await text(pg)
        marks = await pg.evaluate("[...document.querySelectorAll('[aria-label]')].map(e => e.getAttribute('aria-label')).filter(x => /, (heard|sounded different|missed)$/.test(x))")
        add('live: a wrong word is marked', any(m.endswith('sounded different') or m.endswith('missed') for m in marks), marks)
        add('live: summary counts', re.search(r'\d+ heard · \d+ sounded different · \d+ missed', t) is not None, t[-400:])
        await pg.screenshot(path='/tmp/shots19/live-mistake.png')

        pg = await practise(b, 'كلمة كلمة كلمة', phone=True)
        t = await text(pg)
        add('iPhone: record-then-check instead', await pg.get_by_role('button', name='Recite it now').count() == 0, t[-300:])
    for k, v in res.items():
        print(('PASS ' if v is True else 'FAIL ') + k + ('' if v is True else f'  -> {v}'))
    print(f"live_words: {sum(v is True for v in res.values())}/{len(res)} passed")
    print('errors:', ERRORS[:5])


asyncio.run(main())
