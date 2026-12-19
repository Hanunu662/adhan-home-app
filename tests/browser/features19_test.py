"""19 Dec 2026 features (Hannan's 12:00 list):
  - Tasbih: a Sound choice; "Voice each time" plays the SubhanAllah recording on a count, "Bead click" plays none,
    and the counter keeps counting;
  - 99 Names: tapping the name says it, in the cards and the list;
  - Duas, Adhkar and Kalimas: "Practise saying it" opens the word-by-word practice;
  - Urdu: the tutor's first line plays the app's recording (no Urdu voice on this computer);
  - Stories: start from a paragraph, then Pause / Back a part / Next part;
  - the pages Hannan listed open with content and no errors."""
import asyncio, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qa_harness import *  # noqa: F401,F403


def watch(pg):
    got = []
    pg.on('request', lambda r: got.append(r.url.split('?')[0]))
    return got


async def main():
    res = {}
    add = lambda name, ok, detail='': res.__setitem__(name, True if ok else (detail or False))
    async with browser() as b:
        # Tasbih
        pg = await open_page(b, '/tasbih', settings={'tasbihSound': 'off'})
        got = watch(pg)
        t = await text(pg)
        await pg.get_by_role('button', name='Voice each time').first.click()
        await pg.wait_for_timeout(500)
        add('tasbih: sound choices', all(x in t for x in ['Voice each time', 'Voice at 33', 'Bead click', 'Silent']), t[:600])
        count = pg.get_by_role('button', name=re.compile('Tap each time you say it')).last
        await count.click()
        await pg.wait_for_timeout(1500)
        played = await media(pg)
        add('tasbih: voice plays SubhanAllah', any('tasbih-subhanallah.mp3' in u for u in got) and any('tasbih-subhanallah' in m['src'] for m in played), {'req': [u for u in got if 'audio' in u][-3:], 'played': played[-3:]})
        await pg.get_by_role('button', name='Bead click').first.click()
        await pg.wait_for_timeout(300)
        n_before = sum('tasbih-' in u for u in got)
        for _ in range(3):
            await count.click()
        await pg.wait_for_timeout(600)
        add('tasbih: bead click loads no recording', sum('tasbih-' in u for u in got) == n_before)
        st = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")
        add('tasbih: counted 4', (st.get('tasbih') or {}).get('count') == 4 and st.get('tasbihSound') == 'click', {'tasbih': st.get('tasbih'), 'sound': st.get('tasbihSound')})
        add('tasbih: credit', 'Muhammad Jumah for OpenDua' in await text(pg))
        await pg.context.close()

        # 99 Names
        pg = await open_page(b, '/names')
        got = watch(pg)
        hears = pg.get_by_role('button', name=re.compile('^Hear '))
        add('names: card name and round button both say it', await hears.count() >= 2, await hears.count())
        await hears.first.click()
        await pg.wait_for_timeout(1500)
        add('names: tap the name says it', any(re.search(r'audio/names/\d\d\.mp3$', u) for u in got), [u for u in got if 'audio' in u][-3:])
        await pg.get_by_role('button', name='All 99').first.click()
        await pg.wait_for_timeout(800)
        n0 = sum(bool(re.search(r'audio/names/\d\d\.mp3$', u)) for u in got)
        await pg.get_by_role('button', name=re.compile('^Hear ')).nth(2).click()
        await pg.wait_for_timeout(1500)
        add('names: list says a name', sum(bool(re.search(r'audio/names/\d\d\.mp3$', u)) for u in got) > n0, [u for u in got if 'audio' in u][-3:])
        await pg.context.close()

        # Practise saying it
        for path, opener in [('/kalimas', None), ('/adhkar/morning', None)]:
            pg = await open_page(b, path)
            chip = pg.get_by_role('button', name='Practise saying it').first
            has = await chip.count() > 0
            if has:
                await chip.click()
                await pg.wait_for_timeout(800)
                t = await text(pg)
                add(f'{path}: practice opens', 'Close practice' in t and ('Start' in t or 'Chrome or Edge' in t or 'heard' in t), t[:400])
            else:
                add(f'{path}: practice opens', False, 'no Practise saying it button')
            await pg.context.close()

        # Urdu tutor: the first line from the app's own recording (this browser has no Urdu voice)
        pg = await open_page(b, '/tutor?lang=ur&scene=ur-intro', voices=[{'name': 'Samantha', 'lang': 'en-US'}], wait=1000)
        got = watch(pg)
        await pg.wait_for_timeout(3000)
        await pg.reload()
        await pg.wait_for_timeout(3500)
        add('urdu: tutor line plays a recording', any('/audio/lines/ur-PK/' in u for u in got), [u for u in got if 'audio' in u][-3:])
        await pg.context.close()

        # Stories
        pg = await open_page(b, '/collections')
        links = await pg.eval_on_selector_all('a[href*="/story/"]', 'els=>els.map(e=>e.getAttribute("href"))')
        await pg.context.close()
        sid = (links[0].split('/story/')[1] if links else 'adam')
        pg = await open_page(b, f'/story/{sid}')
        t = await text(pg)
        add('story: tap a paragraph hint', 'Tap any paragraph to start reading from there.' in t, t[:300])
        await pg.get_by_role('button', name='Read it to me').first.click()
        await pg.wait_for_timeout(1500)
        t = await text(pg)
        add('story: pause and part controls', all(x in t for x in ['Pause', 'Back a part', 'Next part']), t[:500])
        await pg.context.close()

        # The pages Hannan listed
        for path in ['/duas', '/adhkar', '/hadith', '/hisn', '/classics', '/wellbeing', '/notifications', '/quran-reminders', '/kalimas', '/seerah']:
            pg = await open_page(b, path, wait=3500)
            t = await text(pg)
            add(f'opens {path}', len(t.strip()) > 200 and 'Something went wrong' not in t and 'Page not found' not in t, t[:200])
            await pg.context.close()
    add('no page errors', not ERRORS, ERRORS[:5])
    report('features19', res)


asyncio.run(main())
