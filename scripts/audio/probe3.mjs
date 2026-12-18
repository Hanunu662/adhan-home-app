// Word timings for the seven sheikhs without them (18 Dec 2026): mp3quran v4 recitations by these reciters, with
// their style, riwayah and whether word timings cover whole surahs. Writes docs/audio/probe3.json.
import { writeFileSync, mkdirSync } from 'node:fs';
const UA = 'AdhanHomeBot/1.0 (+https://github.com/Hanunu662/adhan-home-app)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = [];
const get = async (u) => {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
      if (r.ok) return await r.json();
      log.push(`${r.status} ${u}`);
      if (r.status === 404) return { __status: 404 };
    } catch (e) { log.push(`${String(e).slice(0, 60)} ${u}`); }
    await sleep(3000 * (i + 1));
  }
  return { __status: 'failed' };
};
const out = { reciters: [], matches: {}, log };
// No page parameter (the API answers 400 to one): follow its own next link, if it gives one.
for (let url = 'https://api.mp3quran.net/v4/reciters?locale=en', i = 0; url && i < 40; i++) {
  const d = await get(url);
  const items = d?.data ?? [];
  out.reciters.push(...items.map((r) => ({ code: r.code, name: r.name_latin || r.name, n: r.recitation_count })));
  out.pageInfo = JSON.stringify({ links: d?.links, meta: d?.meta }).slice(0, 400);
  const next = d?.links?.next ?? d?.meta?.next ?? null;
  url = next ? (next.startsWith('http') ? next : `https://api.mp3quran.net${next}`) : null;
  await sleep(300);
}
const want = { 'in-ar.aymanswoaid': /ayman|swaid|suwayd|swed/i, 'in-ar.parhizgar': /parhiz/i, 'ea-alili': /alili/i, 'ea-mansoori': /mansoor|mansuri/i, 'ea-w-dosary': /ibrahim.*dos/i, 'ea-w-jazaery': /jaza|yass?e?i?n.*jaz/i, 'ea-w-basit': /basit/i };
for (const [id, re] of Object.entries(want)) {
  out.matches[id] = [];
  for (const rc of out.reciters.filter((r) => re.test(`${r.name} ${r.code}`))) {
    const list = (await get(`https://api.mp3quran.net/v4/recitations?reciter=${rc.code}&locale=en`))?.data ?? [];
    for (const h of list) {
      const res = { code: h.code, reciter: rc.name, riwayah: (h.riwayahs ?? []).map((x) => x.code).join('+'), style: h.style, ayahT: h.has_ayah_timings, wordT: h.has_word_timings, keys: Object.keys(h).join(','), coverage: JSON.stringify(h.coverage ?? null).slice(0, 200) };
      for (const s of [1, 2, 112]) {
        const w = await get(`https://api.mp3quran.net/v4/recitations/${h.code}/surahs/${s}/word-timings`);
        const a = await get(`https://api.mp3quran.net/v4/recitations/${h.code}/surahs/${s}/ayah-timings`);
        res[`s${s}`] = { words: w?.data?.words?.length ?? w?.__status ?? 0, wordAyahs: new Set((w?.data?.words ?? []).map((x) => x[0])).size, ayahs: (a?.data?.ayahs ?? []).filter((x) => x[0] >= 1).length };
        await sleep(200);
      }
      out.matches[id].push(res);
    }
  }
}
mkdirSync('docs/audio', { recursive: true });
writeFileSync('docs/audio/probe3.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({ reciters: out.reciters.length, matches: Object.fromEntries(Object.entries(out.matches).map(([k, v]) => [k, v.map((x) => `${x.code}:${x.riwayah}:${x.style}:w${x.s1?.words}`)])), log: log.slice(0, 10) }, null, 1));
