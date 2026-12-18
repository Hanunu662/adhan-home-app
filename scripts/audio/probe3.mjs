// Word timings for the seven sheikhs without them (18 Dec 2026): mp3quran v4 recitations by these reciters, with
// their style, riwayah and whether word timings cover whole surahs. Writes docs/audio/probe3.json.
import { writeFileSync, mkdirSync } from 'node:fs';
const UA = 'AdhanHomeBot/1.0 (+https://github.com/Hanunu662/adhan-home-app)';
const get = async (u) => { try { const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(25000) }); return r.ok ? await r.json() : { __status: r.status }; } catch (e) { return { __error: String(e).slice(0, 100) }; } };
const out = { recitations: [], matches: {} };
for (let page = 1; page < 30; page++) {
  const d = await get(`https://api.mp3quran.net/v4/recitations?locale=en&page=${page}`);
  const items = d?.data ?? [];
  out.recitations.push(...items.map((r) => ({ code: r.code, reciter: r.reciter?.name, riwayah: (r.riwayahs ?? []).map((x) => x.code).join('+'), style: r.style, ayah: r.has_ayah_timings, words: r.has_word_timings, keys: Object.keys(r).join(','), coverage: r.coverage })));
  if (!items.length || !d.links?.next && !(d.meta && page < (d.meta.last_page ?? 0))) { if (!items.length) break; }
  if (items.length < 10 && !d.links?.next) break;
}
const want = { 'in-ar.aymanswoaid': /ayman|swaid|suwayd/i, 'in-ar.parhizgar': /parhiz/i, 'ea-alili': /alili/i, 'ea-mansoori': /mansoor/i, 'ea-w-dosary': /ibrahim.*dos/i, 'ea-w-jazaery': /jaza|yass?[ei]n\b/i, 'ea-w-basit': /basit/i };
for (const [id, re] of Object.entries(want)) {
  const hits = out.recitations.filter((r) => re.test(`${r.reciter} ${r.code}`));
  out.matches[id] = [];
  for (const h of hits) {
    const res = { ...h };
    for (const s of [1, 2, 112]) {
      const w = await get(`https://api.mp3quran.net/v4/recitations/${h.code}/surahs/${s}/word-timings`);
      const a = await get(`https://api.mp3quran.net/v4/recitations/${h.code}/surahs/${s}/ayah-timings`);
      res[`s${s}`] = { words: w?.data?.words?.length ?? w?.__status ?? 0, wordAyahs: new Set((w?.data?.words ?? []).map((x) => x[0])).size, ayahs: (a?.data?.ayahs ?? []).filter((x) => x[0] >= 1).length, sample: JSON.stringify(w?.data?.words?.slice?.(0, 3) ?? null) };
    }
    out.matches[id].push(res);
  }
}
out.total = out.recitations.length;
mkdirSync('docs/audio', { recursive: true });
writeFileSync('docs/audio/probe3.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({ total: out.total, matches: Object.fromEntries(Object.entries(out.matches).map(([k, v]) => [k, v.map((x) => `${x.code}:${x.riwayah}:${x.style}:w${x.s1?.words}`)])) }, null, 1));
