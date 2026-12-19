"""Screenshots and checks for the 19 Dec 2026 work (redesign A, player, live words, tasbih, counters, sheikh picker).
Writes PNGs to /tmp/shots19 and prints PASS/FAIL per check."""
import asyncio, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qa_harness import *  # noqa: F401,F403

OUT = '/tmp/shots19'
os.makedirs(OUT, exist_ok=True)
HOME = {'location': {'lat': 43.2557, 'lng': -79.8711, 'label': 'Hamilton, ON, Canada'}, 'onboarded': True}


async def main():
    res = {}
    add = lambda name, ok, detail='': res.__setitem__(name, True if ok else (detail or False))
    async with browser() as b:
        # Home: shapes and big tiles
        pg = await open_page(b, '/', settings=HOME, wait=4000)
        await pg.screenshot(path=f'{OUT}/home-arches.png', full_page=False)
        t = await text(pg)
        add('home: big tiles', all(x in t for x in ['Quran', 'Tasbih', 'Mosques', 'Ask Adhanest']), t[:400])
        add('home: shape chips', await pg.get_by_role('radio', name='Stars').count() >= 1)
        for shape in ['Stars', 'Girih tiles', 'Dunes']:
            await pg.get_by_role('radio', name=shape).first.click()
            await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'{OUT}/home-{shape.split()[0].lower()}.png')
        st = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")
        add('home: shape saved', st.get('heroShape') == 'dunes', st.get('heroShape'))
        pgd = await open_page(b, '/', settings={**HOME, 'heroShape': 'girih'}, dark=True, wait=4000)
        await pgd.screenshot(path=f'{OUT}/home-girih-dark.png')

        # Reader player bar
        pg = await open_page(b, '/read/1', settings=HOME, routes=QURAN_ROUTES, wait=5000)
        await pg.screenshot(path=f'{OUT}/reader-bar.png')
        t = await text(pg)
        add('reader: sheikh named with Change', 'Mishary Rashid Alafasy' in t and 'Change' in t, t[-600:])
        add('reader: listen modes on the bar', await pg.get_by_role('radio', name='Arabic', exact=True).count() >= 1)
        await pg.get_by_role('radio', name=re.compile('^Arabic \\+')).first.click()
        await pg.wait_for_timeout(400)
        st = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")
        add('reader: mode saved', st.get('qListen') == 'both', st.get('qListen'))
        await pg.get_by_role('button', name=re.compile('Speed normal')).first.click()
        await pg.wait_for_timeout(300)
        st = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")
        add('reader: speed chip cycles', st.get('qRate') == 2 or st.get('qRate') == 1.25, st.get('qRate'))
        # Sheikh picker with search
        await pg.get_by_role('button', name=re.compile('Change sheikh')).first.click()
        await pg.wait_for_timeout(800)
        await pg.screenshot(path=f'{OUT}/sheikh-picker.png')
        await pg.get_by_label('Search sheikhs').fill('sudais')
        await pg.wait_for_timeout(400)
        t = await text(pg)
        add('picker: search finds Sudais', 'As-Sudais' in t and 'Ghamdi' not in t, t[:300])
        await pg.screenshot(path=f'{OUT}/sheikh-search.png')
        await pg.get_by_role('button', name=re.compile('^Star Abdur-Rahman As-Sudais')).first.click()
        await pg.wait_for_timeout(300)
        st = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")
        add('picker: star saved', 'qf-3' in (st.get('qFavSheikhs') or []), st.get('qFavSheikhs'))
        await pg.get_by_role('radio', name=re.compile('^Choose Abdur-Rahman As-Sudais')).first.click()
        await pg.wait_for_timeout(500)
        st = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")
        add('picker: choose saves sheikh and recent', st.get('qReciter') == 'qf-3' and (st.get('qRecentSheikhs') or [None])[0] == 'qf-3', [st.get('qReciter'), st.get('qRecentSheikhs')])
        # Small bar
        await pg.get_by_role('button', name='Make the player smaller').first.click()
        await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{OUT}/reader-bar-small.png')

        # Tasbih
        pg = await open_page(b, '/tasbih', settings=HOME, wait=3000)
        btn = pg.get_by_role('button', name=re.compile('^\\d+ of 33\\. Tap each time')).last
        for _ in range(12):
            await btn.click()
        await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{OUT}/tasbih.png')
        st = await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")
        add('tasbih: counts', (st.get('tasbih') or {}).get('count') == 12, st.get('tasbih'))

        # 99 Names: the card's Arabic and the Hear button
        pg = await open_page(b, '/names', settings=HOME, wait=3500)
        await pg.screenshot(path=f'{OUT}/names.png')
        await pg.get_by_role('button', name=re.compile('^Hear Ar-Ra')).first.click()
        await pg.wait_for_timeout(1500)
        m = await media(pg)
        add('names: plays the recording', any('names/01.mp3' in x['src'] for x in m), m)
        ff = await pg.evaluate("(() => { const e=[...document.querySelectorAll('div')].find(d=>d.getAttribute('lang')==='ar' && /الرَّحْمَٰنُ/.test(d.textContent)); return e ? getComputedStyle(e).fontFamily : 'none'; })()")
        add('names: vowelled Arabic in Scheherazade New', 'Scheherazade' in ff, ff)

        # A moment counter
        pg = await open_page(b, '/counter?id=moment:family', settings=HOME, wait=3000)
        btn = pg.get_by_role('button', name=re.compile('Tap each time')).last
        for _ in range(2):
            await btn.click()
        await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{OUT}/counter-family.png')
        t = await text(pg)
        add('counter: title over the scene', 'Protecting your family' in t, t[:300])
    for k, v in res.items():
        print(('PASS ' if v is True else 'FAIL ') + k + ('' if v is True else f'  -> {v}'))
    print('errors:', ERRORS[:5])


asyncio.run(main())
