"""Counters with a picture (11 Dec 2026, from the reels Hannan sent): salawat, tasbih after salah and any dua.
  - the list: salawat and tasbih after salah with their pictures, and duas to count;
  - tasbih after salah: 33 / 33 / 34 in three parts, the words change with the part, it stops at 100, Start again;
  - salawat: no fixed number, so the goal can be changed; the source and the Sahih Muslim 408 line show;
  - a dua: "Count it" on the Duas page opens its counter; a dua with no number says to pick a goal;
  - Home's card opens today's counter; Tasbih links to them;
  - "Make a video" makes a short clip, then "Share the video" saves it (no share sheet in this browser)."""
import asyncio, os, re, sys
from datetime import datetime
from zoneinfo import ZoneInfo
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qa_harness import *  # noqa: F401,F403

DAY = datetime.now(ZoneInfo('America/Toronto')).date().isoformat()


async def saved(pg):
    return await pg.evaluate("JSON.parse(localStorage.getItem(location.pathname.includes('/staging/') ? 'adhan-home/settings/v1/staging' : 'adhan-home/settings/v1'))")


async def main():
    res = {}
    add = lambda name, ok, detail='': res.__setitem__(name, True if ok else (detail or False))
    async with browser() as b:
        pg = await open_page(b, '/counter')
        t = await text(pg)
        add('list: salawat and tasbih after salah', 'Salawat on the Prophet' in t and 'Tasbih after salah' in t, t[:500])
        add('list: pictures', await pg.get_by_role('img', name=re.compile('Tasbih after salah|Salawat')).count() >= 2)
        add('list: duas to count', 'Count a dua' in t)
        await pg.get_by_role('button', name=re.compile('^Tasbih after salah')).first.click()
        await pg.wait_for_timeout(1200)
        add('opens tasbih after salah', 'id=after-salah' in pg.url, pg.url)

        count = pg.get_by_role('button', name=re.compile('^\\d+ of \\d+\\. Tap each time')).last
        for _ in range(34):
            await count.click()
        await pg.wait_for_timeout(300)
        t = await text(pg)
        add('after 34: SubhanAllah done, now Alhamdulillah 1/33', '33/33' in t and '1/33' in t and 'Alhamdulillah' in t, t[:700])
        st = (await saved(pg)).get('counters', {}).get('after-salah', {})
        add('saved for today', st.get('n') == 34 and st.get('day') == DAY, st)
        add('picture says how far', await pg.get_by_role('img', name=re.compile('Tasbih after salah: 34 of 100')).count() == 1)
        for _ in range(66):
            await count.click()
        await pg.wait_for_timeout(300)
        # One more tap does nothing once it's done.
        await pg.get_by_role('button', name=re.compile('Done today, alhamdulillah$')).last.click()
        await pg.wait_for_timeout(300)
        t = await text(pg)
        st = (await saved(pg)).get('counters', {}).get('after-salah', {})
        add('stops at 100 (33 + 33 + 34)', st.get('n') == 100 and 'Done today, alhamdulillah' in t and '34/34' in t, st)
        add('source shown', 'Sahih Muslim 596' in t and 'Sahih Muslim 597' in t)
        await pg.get_by_role('button', name='Start again').click()
        await pg.wait_for_timeout(300)
        add('start again', (await saved(pg)).get('counters', {}).get('after-salah', {}).get('n') == 0)

        # The video: made, then shared (saved here).
        for _ in range(12):
            await count.click()
        can = await pg.evaluate("typeof MediaRecorder !== 'undefined' && typeof document.createElement('canvas').captureStream === 'function'")
        make = pg.get_by_role('button', name='Make a video')
        ready = pg.get_by_role('button', name='Share the video')
        if not can:
            # This browser can't record a canvas (Playwright's WebKit on Linux): the button isn't offered.
            add('video: not offered where the browser can\'t record', await make.count() == 0)
        else:
            await make.click()
            for _ in range(40):
                await pg.wait_for_timeout(500)
                if await ready.count():
                    break
            add('video: made', await ready.count() == 1)
        if can and await ready.count():
            try:
                async with pg.expect_download(timeout=15000) as dl:
                    await ready.click()
                d = await dl.value
                size = os.path.getsize(await d.path())
                add('video: saved as a clip', re.fullmatch(r'adhanest-after-salah\.(mp4|webm)', d.suggested_filename) is not None and size > 20000, f'{d.suggested_filename} {size}')
            except Exception as e:  # noqa: BLE001
                add('video: saved as a clip', False, str(e)[:200])
        await pg.context.close()

        # Salawat: a goal of your own; the source and the Muslim 408 line.
        pg = await open_page(b, '/counter?id=salawat')
        t = await text(pg)
        add('salawat: source and virtue', 'Sunan Abi Dawud 1047' in t and 'Sahih Muslim 408' in t and 'no fixed number' in t, t[-700:])
        await pg.get_by_role('button', name='33', exact=True).click()
        await pg.wait_for_timeout(300)
        t = await text(pg)
        add('salawat: goal changes', '/ 33' in t and (await saved(pg)).get('counters', {}).get('salawat', {}).get('goal') == 33)
        await pg.context.close()

        # A dua from the Duas page.
        pg = await open_page(b, '/duas')
        await pg.get_by_placeholder(re.compile('Search', re.I)).first.fill('sleep')
        await pg.wait_for_timeout(800)
        await pg.get_by_role('button', name=re.compile('sleep', re.I)).first.click()
        await pg.wait_for_timeout(500)
        await pg.get_by_role('button', name=re.compile('^Count it with a picture')).first.click()
        await pg.wait_for_timeout(1500)
        t = await text(pg)
        add('dua: Count it opens its counter', 'id=dua%3A' in pg.url or 'id=dua:' in pg.url, pg.url)
        add('dua: its words and source', 'Your goal' in t or 'times' in t, t[:600])
        await pg.context.close()

        # Home and Tasbih.
        pg = await open_page(b, '/', wait=4500)
        await unfold(pg, re.compile('More on Home'))
        card = pg.get_by_role('button', name=re.compile('^(Salawat on the Prophet|Tasbih after salah)'))
        add('Home: the counter card', await card.count() >= 1)
        if await card.count():
            await card.first.click()
            await pg.wait_for_timeout(1200)
            add('Home: opens the counter', '/counter' in pg.url, pg.url)
        await pg.context.close()
        pg = await open_page(b, '/tasbih')
        await pg.get_by_role('button', name=re.compile('^Tasbih after salah, with a picture')).click()
        await pg.wait_for_timeout(1200)
        add('Tasbih: links to the counter', 'id=after-salah' in pg.url, pg.url)
        await pg.context.close()
        # One place for counting (15 Dec audit): the counter list is the hub, with the quick Tasbih first.
        pg = await open_page(b, '/counter')
        t = await text(pg)
        add('hub: one page for Tasbih and counters', 'Every way to count dhikr, in one place' in t and t.find('Quick tasbih') < t.find('With a picture'), t[:300])
        await pg.get_by_role('link', name=re.compile('^Quick tasbih')).click()
        await pg.wait_for_timeout(1200)
        add('hub: Quick tasbih opens the free counter', '/tasbih' in pg.url, pg.url)
        await pg.context.close()
        pg = await open_page(b, '/features')
        t = await text(pg)
        add('Explore: one entry, not two', 'Tasbih and counters' in t and 'Counters with a picture' not in t, t[:200])
        await pg.context.close()
    res['no page errors'] = True if not ERRORS else ERRORS[:3]
    return report('Counters with a picture', res)

sys.exit(asyncio.run(main()))
