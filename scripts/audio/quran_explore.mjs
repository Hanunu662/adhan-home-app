// Looks up what the Quran audio sources offer, for the 18 Dec audio brief. Runs in GitHub Actions (the cloud
// workspace can't reach these sites). Writes docs/audio/quran-explore.json:
//  - spoken translations: every Al Quran Cloud audio translation edition (and whether it carries its own text),
//    every QuranEnc translation with recordings, EveryAyah's translation folders
//  - word timings: which of the seven sheikhs without word highlighting have word timings anywhere
//    (mp3quran v4, Quran.com QDC), for the same recording
import { writeFileSync, mkdirSync } from 'node:fs';

const UA = 'AdhanHomeBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; checks the Quran audio the app links to)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, as = 'json') {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: as === 'json' ? 'application/json' : '*/*' }, signal: AbortSignal.timeout(30000) });
      if (r.status === 404) return null;
      if (!r.ok) { await sleep(2000 * (i + 1)); continue; }
      return as === 'json' ? await r.json() : await r.text();
    } catch { await sleep(2000 * (i + 1)); }
  }
  return null;
}
async function head(url) {
  try {
    const r = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
    return { status: r.status, type: r.headers.get('content-type'), size: Number(r.headers.get('content-length') || 0) };
  } catch (e) { return { error: String(e).slice(0, 80) }; }
}
const out = { ran: new Date().toISOString() };

// ---------- Al Quran Cloud audio translations ----------
const aqc = (await get('https://api.alquran.cloud/v1/edition?format=audio&type=translation'))?.data ?? [];
out.aqcAudio = [];
for (const e of aqc) {
  const s1 = (await get(`https://api.alquran.cloud/v1/surah/1/${e.identifier}`))?.data;
  const s114 = (await get(`https://api.alquran.cloud/v1/surah/114/${e.identifier}`))?.data;
  const a = s1?.ayahs?.[0];
  out.aqcAudio.push({
    id: e.identifier, language: e.language, name: e.name, englishName: e.englishName,
    ayahs1: s1?.ayahs?.length ?? 0, ayahs114: s114?.ayahs?.length ?? 0,
    sampleText: a?.text?.slice(0, 140) ?? null, audio: a?.audio ?? null,
    audioHead: a?.audio ? await head(a.audio) : null,
    lastAudioHead: s114?.ayahs?.at(-1)?.audio ? await head(s114.ayahs.at(-1).audio) : null,
  });
}
// Text editions in the same languages, to pair a recording with the text it reads.
const aqcText = (await get('https://api.alquran.cloud/v1/edition?format=text&type=translation'))?.data ?? [];
out.aqcTextSameLanguage = aqcText.filter((t) => aqc.some((e) => e.language === t.language)).map((t) => ({ id: t.identifier, language: t.language, englishName: t.englishName }));

// ---------- QuranEnc ----------
const qe = await get('https://quranenc.com/api/v1/translations/list');
const list = qe?.translations ?? qe ?? [];
out.quranEnc = { total: Array.isArray(list) ? list.length : 0, withAudio: [] };
for (const t of Array.isArray(list) ? list : []) {
  const audioKeys = Object.keys(t).filter((k) => /audio/i.test(k));
  const audio = audioKeys.map((k) => t[k]).find((v) => typeof v === 'string' && v.length > 0);
  if (!audio) continue;
  out.quranEnc.withAudio.push({ key: t.key, language: t.language_iso_code, title: t.title, version: t.version, audio, first: await head(`https://d.quranenc.com/data/audio/${t.key}/001001.mp3`), last: await head(`https://d.quranenc.com/data/audio/${t.key}/114006.mp3`) });
}
out.quranEncFields = Array.isArray(list) && list[0] ? Object.keys(list[0]) : [];

// ---------- EveryAyah translation folders ----------
const js = await get('https://everyayah.com/data/recitations.js', 'text');
if (js) {
  const folders = [...js.matchAll(/"subfolder"\s*:\s*"([^"]+)"[^}]*?"name"\s*:\s*"([^"]+)"/g)].map((m) => ({ folder: m[1], name: m[2] }));
  const alt = [...js.matchAll(/"name"\s*:\s*"([^"]+)"[^}]*?"subfolder"\s*:\s*"([^"]+)"/g)].map((m) => ({ folder: m[2], name: m[1] }));
  const all = folders.length ? folders : alt;
  out.everyAyahTranslations = all.filter((f) => /translat|english|urdu|persian|farsi|bosn|azer|turk|indo|malay|german|french|spanish|russian/i.test(`${f.folder} ${f.name}`));
  out.everyAyahCount = all.length;
} else out.everyAyahTranslations = null;

// ---------- Word timings for the seven ----------
const seven = [
  { id: 'in-ar.aymanswoaid', match: /swoaid|suwaid|swaid|swed|suwayd|سويد/i },
  { id: 'in-ar.parhizgar', match: /parhizgar|پرهيزگار|برهيزجار/i },
  { id: 'ea-alili', match: /alili|عليلي/i },
  { id: 'ea-mansoori', match: /mansoor|منصوري/i },
  { id: 'ea-w-dosary', match: /ibrahim.*dos[sa]ry|ابراهيم الدوسري|إبراهيم الدوسري/i },
  { id: 'ea-w-jazaery', match: /jaza[ei]?ry|جزائري/i },
  { id: 'ea-w-basit', match: /abd[ua]l?\s*-?basit|عبد الباسط/i },
];
out.wordTimings = {};
// mp3quran v4: every recitation, with its reciter name and riwayah
const mq = [];
for (let page = 1; page < 40; page++) {
  const d = await get(`https://api.mp3quran.net/v4/recitations?page=${page}&per_page=100&locale=en`);
  const items = d?.data ?? [];
  mq.push(...items);
  if (!items.length || (d?.meta && page >= (d.meta.last_page ?? page))) break;
}
out.mp3quranV4Count = mq.length;
out.mp3quranV4Sample = mq[0] ? Object.keys(mq[0]) : [];
const qdc = (await get('https://api.quran.com/api/qdc/audio/reciters?locale=en'))?.reciters ?? [];
out.qdcCount = qdc.length;
for (const s of seven) {
  const hits = { mp3quran: [], qdc: [] };
  for (const r of mq) {
    const name = JSON.stringify([r.reciter, r.name, r.title, r.reciter_name, r.slug, r.code]);
    if (!s.match.test(name)) continue;
    const code = r.code ?? r.slug;
    const w1 = code ? await get(`https://api.mp3quran.net/v4/recitations/${code}/surahs/1/word-timings`) : null;
    const a1 = code ? await get(`https://api.mp3quran.net/v4/recitations/${code}/surahs/1/ayah-timings`) : null;
    const w2 = code ? await get(`https://api.mp3quran.net/v4/recitations/${code}/surahs/2/word-timings`) : null;
    hits.mp3quran.push({ code, name: name.slice(0, 200), riwayah: JSON.stringify(r.riwayahs ?? r.riwayah ?? null).slice(0, 120), words1: w1?.data?.words?.length ?? 0, words2: w2?.data?.words?.length ?? 0, ayahs1: a1?.data?.ayahs?.length ?? 0 });
  }
  for (const r of qdc) {
    if (!s.match.test(JSON.stringify(r))) continue;
    const f = (await get(`https://api.quran.com/api/qdc/audio/reciters/${r.id}/audio_files?chapter=1&segments=true`))?.audio_files?.[0];
    hits.qdc.push({ id: r.id, name: r.reciter_name ?? r.name, style: r.style?.name ?? r.style, segments1: (f?.verse_timings ?? []).filter((t) => t.segments?.length).length, verses1: f?.verse_timings?.length ?? 0 });
  }
  out.wordTimings[s.id] = hits;
}
mkdirSync('docs/audio', { recursive: true });
writeFileSync('docs/audio/quran-explore.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({ aqcAudio: out.aqcAudio.length, quranEncWithAudio: out.quranEnc.withAudio.length, everyAyah: out.everyAyahTranslations?.length, mp3quranV4: out.mp3quranV4Count, qdc: out.qdcCount, wordTimings: Object.fromEntries(Object.entries(out.wordTimings).map(([k, v]) => [k, { mq: v.mp3quran.map((x) => `${x.code}:${x.words1}`), qdc: v.qdc.map((x) => `${x.id}:${x.segments1}`) }])) }, null, 1));
