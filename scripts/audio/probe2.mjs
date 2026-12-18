// Second look (18 Dec 2026): (1) every Al Quran Cloud audio edition that isn't Arabic recitation, with the text its
// ayahs carry and audio checks; (2) mp3quran API shapes and the seven sheikhs without word timing; (3) EveryAyah
// translation folders, first and last file. Writes docs/audio/probe2.json.
import { writeFileSync, mkdirSync } from 'node:fs';
const UA = 'AdhanHomeBot/1.0 (+https://github.com/Hanunu662/adhan-home-app)';
const out = {};
async function get(url, asText = false) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(25000) });
      const t = await r.text();
      if (asText) return { status: r.status, body: t.slice(0, 600) };
      if (!r.ok) return { __status: r.status, __body: t.slice(0, 300) };
      try { return JSON.parse(t); } catch { return { __status: r.status, __body: t.slice(0, 300) }; }
    } catch (e) { if (i === 2) return { __error: String(e).slice(0, 120) }; await new Promise((r) => setTimeout(r, 2000)); }
  }
}
async function head(url) {
  try {
    let r = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
    if (r.status === 405 || r.status === 403) { r = await fetch(url, { headers: { 'User-Agent': UA, Range: 'bytes=0-1023' }, signal: AbortSignal.timeout(20000) }); await r.body?.cancel(); }
    return { status: r.status, type: r.headers.get('content-type'), size: Number(r.headers.get('content-length') || 0) };
  } catch (e) { return { error: String(e).slice(0, 80) }; }
}
// 1. Al Quran Cloud audio editions
const all = (await get('https://api.alquran.cloud/v1/edition?format=audio'))?.data ?? [];
out.aqcAudioAll = all.length;
out.aqcAudioNonArabic = [];
for (const e of all.filter((e) => e.language !== 'ar' || e.type !== 'versebyverse')) {
  const s1 = (await get(`https://api.alquran.cloud/v1/surah/1/${e.identifier}`))?.data?.ayahs ?? [];
  const s2 = (await get(`https://api.alquran.cloud/v1/surah/2/${e.identifier}`))?.data?.ayahs ?? [];
  out.aqcAudioNonArabic.push({ id: e.identifier, language: e.language, type: e.type, name: e.englishName, s1: s1.length, s2: s2.length, text1: (s1[1]?.text ?? '').slice(0, 80), a1: s1[0] ? await head(s1[0].audio) : null, a2last: s2.length ? await head(s2[s2.length - 1].audio) : null, secondary: (s1[0]?.audioSecondary ?? []).slice(0, 2) });
}
out.aqcTextByLanguage = {};
for (const l of ['en', 'ur', 'fr', 'fa', 'tr', 'ru', 'zh', 'bs', 'az', 'ms', 'id', 'de', 'es', 'bn', 'hi', 'sw', 'ha']) {
  out.aqcTextByLanguage[l] = ((await get(`https://api.alquran.cloud/v1/edition?format=text&type=translation&language=${l}`))?.data ?? []).map((e) => `${e.identifier}|${e.englishName}`);
}
// 2. mp3quran
out.mq = {};
for (const u of ['https://api.mp3quran.net/v4/recitations?locale=en', 'https://api.mp3quran.net/v4/recitations', 'https://api.mp3quran.net/v4/reciters?locale=en', 'https://api.mp3quran.net/v4/reciters', 'https://api.mp3quran.net/v4/recitations/maher-muaiqly/r1', 'https://mp3quran.net/api/v3/ayat_timing/reads']) out.mq[u] = await get(u, true);
const v3 = (await get('https://mp3quran.net/api/v3/reciters?language=eng'))?.reciters ?? [];
const reads = await get('https://mp3quran.net/api/v3/ayat_timing/reads');
out.mqV3Count = v3.length;
const seven = { 'in-ar.aymanswoaid': /ayman|سويد/i, 'in-ar.parhizgar': /parhiz|پرهيزگار|برهيزجار/i, 'ea-alili': /alili|عليلي/i, 'ea-mansoori': /mansoor|منصوري/i, 'ea-w-dosary': /ibrahim.*dos|الدوسري/i, 'ea-w-jazaery': /jaza|جزائري/i, 'ea-w-basit': /basit|عبدالباسط|عبد الباسط/i };
out.seven = {};
for (const [id, re] of Object.entries(seven)) {
  const hits = v3.filter((r) => re.test(r.name) || re.test(r.letter ?? '')).map((r) => ({ id: r.id, name: r.name, moshaf: (r.moshaf ?? []).map((m) => ({ id: m.id, name: m.name, server: m.server, total: m.surah_total, type: m.moshaf_type })) }));
  const timed = Array.isArray(reads) ? reads.filter((x) => re.test(JSON.stringify(x))) : reads;
  out.seven[id] = { v3: hits, timingReads: timed };
}
// 3. EveryAyah translation folders
const rec = await get('https://everyayah.com/data/recitations.js', true);
out.everyAyahJsStatus = rec.status;
const ea = ['English/Sahih_Intnl_Ibrahim_Walk_192kbps', 'translations/Makarem_Kabiri_16Kbps', 'translations/Fooladvand_Hedayatfar_40Kbps', 'translations/azerbaijani/balayev', 'translations/urdu_shamshad_ali_khan_46kbps', 'translations/besim_korkut_ajet_po_ajet', 'translations/urdu_farhat_hashmi'];
out.everyAyah = {};
for (const f of ea) out.everyAyah[f] = { first: await head(`https://everyayah.com/data/${f}/001001.mp3`), last: await head(`https://everyayah.com/data/${f}/114006.mp3`), mid: await head(`https://everyayah.com/data/${f}/002255.mp3`) };
mkdirSync('docs/audio', { recursive: true });
writeFileSync('docs/audio/probe2.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({ aqc: out.aqcAudioNonArabic.map((x) => x.id), mqV3: out.mqV3Count }, null, 1));
