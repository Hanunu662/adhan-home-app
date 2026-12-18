// Every reciter the app offers, every surah: does the audio answer? Runs in GitHub Actions ("Check reciters"),
// which can reach the audio sites (the cloud workspace can't). The same checks as tests/audio/browser_check.js,
// without a browser: verse-by-verse sources list one file per ayah and the first, middle and last ayah files answer
// with audio; whole-surah sources have timings for every ayah and the file answers. Plus the QuranicAudio library
// (every reciter in quranicaudio.com/api/qaris, one file per surah). A file that answers with a web page fails.
// Polite: a few requests at a time, robots.txt checked per site, names itself.
// Output: docs/audio/reciters-check.json, and a summary on stdout.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const UA = 'AdhanHomeBot/1.0 (+https://hanunu662.github.io/adhan-home-app/; checks the reciter files the app links to)';
const { counts, sheikhs } = JSON.parse(readFileSync(new URL('./sheikhs.json', import.meta.url), 'utf8'));
const ONLY = process.env.ONLY; // 'sheikhs' | 'library' | 'translations' | unset (sheikhs and library)
// GROUP: only the sheikhs of one source kind (ea, in, qf, qfch, mq, mq4), so a run can be split across jobs.
const GROUP = process.env.GROUP || '';
// FULL=1: every ayah's file for verse-by-verse sources (not just the first, middle and last).
const FULL = process.env.FULL === '1';
const OUT = process.env.OUT || 'docs/audio/reciters-check.json';
const LIMIT = Number(process.env.LIMIT || 0); // reciters per group, for a quick trial
const QF = 'https://api.quran.com/api/v4', QDC = 'https://api.quran.com/api/qdc', ALQ = 'https://api.alquran.cloud/v1';
const pad = (n) => String(n).padStart(3, '0');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PER_SURAH = Number(process.env.PER_SURAH || 6);
const SURAHS_AT_ONCE = Number(process.env.SURAHS_AT_ONCE || 0);

// ---------- robots.txt ----------
const robotsCache = new Map();
async function allowed(url) {
  const u = new URL(url);
  if (!robotsCache.has(u.origin)) {
    robotsCache.set(u.origin, (async () => {
      try {
        const r = await fetch(`${u.origin}/robots.txt`, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
        if (!r.ok) return [];
        const rules = [];
        let mine = false;
        for (const raw of (await r.text()).split(/\r?\n/)) {
          const line = raw.replace(/#.*/, '').trim();
          const m = line.match(/^([a-z-]+)\s*:\s*(.*)$/i);
          if (!m) continue;
          const k = m[1].toLowerCase(), v = m[2].trim();
          if (k === 'user-agent') mine = v === '*' || /adhanhomebot/i.test(v);
          else if (k === 'disallow' && mine && v) rules.push(v);
        }
        return rules;
      } catch {
        return [];
      }
    })());
  }
  const rules = await robotsCache.get(u.origin);
  return !rules.some((p) => u.pathname.startsWith(p.replace(/\*.*$/, '')));
}

// ---------- fetching ----------
async function json(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.ok) return await r.json();
      if (r.status === 404) throw new Error('HTTP 404');
      if (r.status === 429) await sleep(5000);
    } catch (e) {
      if (String(e).includes('404') || i === tries - 1) throw e;
    }
    await sleep(1000 * (i + 1));
  }
  throw new Error('no answer');
}

/** Does this file answer with audio? HEAD; when a server won't answer HEAD, the first 2 KB with a range request. */
async function audioOk(url) {
  if (!url) return { ok: false, error: 'no address' };
  if (!(await allowed(url))) return { ok: true, skipped: 'robots.txt' };
  for (let i = 0; i < 3; i++) {
    try {
      let r = await fetch(url, { method: 'HEAD', redirect: 'follow', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.status === 405 || r.status === 403 || r.status === 501) {
        r = await fetch(url, { headers: { 'User-Agent': UA, Range: 'bytes=0-2047' }, signal: AbortSignal.timeout(20000) });
        await r.body?.cancel();
      }
      const type = r.headers.get('content-type') || '';
      const size = Number(r.headers.get('content-length') || 0);
      if (r.status === 429 || r.status >= 500) { await sleep(3000 * (i + 1)); continue; }
      if (r.status >= 400) return { ok: false, error: `HTTP ${r.status}` };
      if (/text\/html/i.test(type)) return { ok: false, error: 'answers with a web page' };
      if (r.status === 200 && size && size < 1000) return { ok: false, error: `only ${size} bytes` };
      return { ok: true, size };
    } catch (e) {
      if (i === 2) return { ok: false, error: String(e).slice(0, 80) };
      await sleep(2000);
    }
  }
  return { ok: false, error: 'busy (429/5xx) three times' };
}

async function pool(items, n, fn) {
  let i = 0, done = 0;
  const t0 = Date.now();
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) {
      const k = i++;
      await fn(items[k], k);
      if (++done % 500 === 0) console.log(`  ${done}/${items.length} (${Math.round((Date.now() - t0) / 1000)} s)`);
    }
  }));
}

// ---------- the app's own sheikhs (content/reciters.ts) ----------
/** The mp3quran v4 recording, as the app reads it: whole-surah file, ayah timings for every ayah, word timings. */
async function v4Check(code, s, verses) {
  const API = 'https://api.mp3quran.net/v4/recitations';
  const [rec, ay, words] = await Promise.all([json(`${API}/${code}`), json(`${API}/${code}/surahs/${s}/ayah-timings`), json(`${API}/${code}/surahs/${s}/word-timings`).catch(() => null)]);
  const file = rec.data.audio.files.original.replace(/\{surah:03d\}/, pad(s)).replace(/\{surah\}/, String(s));
  const count = ay.data.ayahs.filter(([n]) => n >= 1).length;
  if (count !== verses) return { ok: false, error: `v4 timings cover ${count} of ${verses} ayahs` };
  const res = await audioOk(rec.data.audio.base + file);
  const w = new Set((words?.data?.words ?? []).map((x) => x[0]));
  return { ...res, words: w.size };
}

async function surahCheck(src, s, verses) {
  const pick = (n) => (FULL ? Array.from({ length: n }, (_, i) => i + 1) : [...new Set([1, Math.ceil(n / 2), n])]);
  // A few files at a time per surah (a whole surah at once opened hundreds of connections and the CDNs dropped
  // them: "fetch failed"). Anything that still fails on a network error gets a slow second look, one at a time.
  const several = async (urls, nums) => {
    const res = new Array(urls.length);
    await pool(urls.map((u, k) => [u, k]), PER_SURAH, async ([u, k]) => { res[k] = await audioOk(u); });
    for (let k = 0; k < urls.length; k++) {
      if (res[k].ok || /HTTP 4\d\d|web page|bytes|no address/.test(res[k].error)) continue;
      for (let t = 0; t < 3 && !res[k].ok; t++) { await sleep(1500 * (t + 1)); res[k] = await audioOk(urls[k]); }
    }
    const bad = res.map((x, k) => (x.ok ? null : `ayah ${nums[k]}: ${x.error}`)).filter(Boolean);
    return { ok: !bad.length, error: bad.join('; ') };
  };
  if (src.kind === 'ea') {
    const n = pick(verses);
    return several(n.map((v) => `https://everyayah.com/data/${src.folder}/${pad(s)}${pad(v)}.mp3`), n);
  }
  if (src.kind === 'qf') {
    const files = [];
    for (let page = 1; ; ) {
      const d = await json(`${QF}/recitations/${src.id}/by_chapter/${s}?per_page=50&page=${page}`);
      files.push(...d.audio_files);
      if (!d.pagination || !d.pagination.next_page) break;
      page = d.pagination.next_page;
    }
    const full = (u) => (u.startsWith('http') ? u : u.startsWith('//') ? `https:${u}` : `https://verses.quran.com/${u}`);
    const byN = new Map(files.map((f) => [Number(f.verse_key.split(':')[1]), full(f.url)]));
    if (byN.size !== verses) return { ok: false, error: `${byN.size} of ${verses} ayahs listed` };
    const n = pick(verses);
    return several(n.map((v) => byN.get(v)), n);
  }
  if (src.kind === 'in') {
    const ayahs = (await json(`${ALQ}/surah/${s}/${src.edition}`)).data.ayahs;
    if (ayahs.length !== verses) return { ok: false, error: `${ayahs.length} of ${verses} ayahs listed` };
    const n = pick(verses);
    return several(n.map((v) => ayahs[v - 1].audio), n);
  }
  if (src.kind === 'mq4') {
    try {
      const r = await v4Check(src.code, s, verses);
      if (r.ok || !src.alt) return r;
      const alt = await surahCheck(src.alt, s, verses);
      return alt.ok ? { ...alt, viaAlt: true } : r;
    } catch (e) {
      if (!src.alt) throw e;
      const alt = await surahCheck(src.alt, s, verses);
      return alt.ok ? { ...alt, viaAlt: true } : { ok: false, error: `v4: ${String(e).slice(0, 40)}; alt: ${alt.error}` };
    }
  }
  if (src.kind === 'mq') {
    // The app reads mp3quran v4 first (folder = v4 code), then the v3 ayah timings.
    const r = await v4Check(src.folder, s, verses).catch(() => null);
    if (r && r.ok) return r;
  }
  if (src.kind === 'mq' || src.kind === 'qfch') {
    let url, count;
    if (src.kind === 'mq') {
      url = `https://cdn.mp3quran.net/audio/${src.folder}/${pad(s)}.mp3`;
      count = (await json(`https://mp3quran.net/api/v3/ayat_timing?surah=${s}&read=${src.read}`)).filter((x) => x.ayah >= 1).length;
    } else {
      const f = (await json(`${QDC}/audio/reciters/${src.id}/audio_files?chapter=${s}&segments=true`)).audio_files[0];
      url = f.audio_url;
      count = (f.verse_timings || []).length;
    }
    if (count !== verses) return { ok: false, error: `timings cover ${count} of ${verses} ayahs` };
    return audioOk(url);
  }
  return { ok: false, error: `unknown source ${src.kind}` };
}

const out = { ran: new Date().toISOString(), sheikhs: {}, library: {}, problems: [] };

if (ONLY !== 'library' && ONLY !== 'translations' && ONLY !== 'aqtext') {
  const IDS = (process.env.IDS || '').split(',').filter(Boolean);
  const mine = (GROUP ? sheikhs.filter((r) => r.src.kind === GROUP) : sheikhs).filter((r) => !IDS.length || IDS.includes(r.id));
  const list = LIMIT ? mine.slice(0, LIMIT) : mine;
  const jobs = list.flatMap((r) => counts.map((v, i) => [r, i + 1, v]));
  console.log(`Sheikhs: ${list.length} reciters, ${jobs.length} surah checks`);
  // EveryAyah is one small server: gentle. The big CDNs can take more at once.
  await pool(jobs, SURAHS_AT_ONCE || (GROUP === 'ea' ? 2 : GROUP === 'in' ? 2 : FULL ? 6 : 4), async ([r, s, v]) => {
    const rec = (out.sheikhs[r.id] ??= { name: r.name, kind: r.src.kind, ok: 0, bad: [], hiddenAndBad: 0, hiddenButAnswers: [], viaAlt: [], noWords: [] });
    let res;
    try { res = await surahCheck(r.src, s, v); } catch (e) { res = { ok: false, error: String(e).slice(0, 80) }; }
    if (res.viaAlt) rec.viaAlt.push(s);
    if (res.ok && res.words === 0) rec.noWords.push(s);
    const hidden = r.missing.includes(s);
    if (res.ok && !hidden) rec.ok++;
    else if (!res.ok && hidden) rec.hiddenAndBad++;
    else if (res.ok && hidden) rec.hiddenButAnswers.push(s);
    else rec.bad.push(`${s}: ${res.error}`);
  });
}

// ---------- spoken translations, every ayah (QuranEnc and Al Quran Cloud recordings) ----------
if (ONLY === 'translations') {
  out.translations = {};
  const qe = await json('https://quranenc.com/api/v1/translations/list').catch(() => null);
  const qeList = (qe?.translations ?? []).filter((t) => Object.keys(t).some((k) => /audio/i.test(k) && t[k]));
  const TR = process.env.TR || ''; // 'qe', 'aq' (type translation) or 'aqall' (every non-Arabic ayah-by-ayah recording)
  const aq = TR === 'aqall'
    ? ((await json('https://api.alquran.cloud/v1/edition?format=audio').catch(() => null))?.data ?? []).filter((e) => e.language !== 'ar' && e.type !== 'surahbysurah').map((e) => e.identifier)
    : ((await json('https://api.alquran.cloud/v1/edition?format=audio&type=translation').catch(() => null))?.data ?? []).map((e) => e.identifier);
  const editions = [...(TR === 'aq' || TR === 'aqall' ? [] : qeList.map((t) => ({ id: `qe:${t.key}`, lang: t.language_iso_code }))), ...(TR === 'qe' ? [] : aq.map((id) => ({ id, lang: id.split('.')[0] })))];
  const jobs = [];
  for (const e of editions) {
    out.translations[e.id] = { lang: e.lang, ok: 0, bad: [] };
    for (let su = 1; su <= 114; su++) jobs.push([e, su]);
  }
  console.log(`Spoken translations: ${editions.length} editions, ${jobs.length} surahs, every ayah`);
  await pool(jobs, 3, async ([e, su]) => {
    const rec = out.translations[e.id];
    let urls = [];
    try {
      if (e.id.startsWith('qe:')) urls = Array.from({ length: counts[su - 1] }, (_, i) => `https://d.quranenc.com/data/audio/${e.id.slice(3)}/${pad(su)}${pad(i + 1)}.mp3`);
      else {
        const ay = (await json(`https://api.alquran.cloud/v1/surah/${su}/${e.id}`)).data.ayahs;
        if (ay.length !== counts[su - 1]) { rec.bad.push(`${su}: ${ay.length} of ${counts[su - 1]} ayahs listed`); return; }
        urls = ay.map((a) => a.audio);
      }
    } catch (err) { rec.bad.push(`${su}: ${String(err).slice(0, 60)}`); return; }
    const res = new Array(urls.length);
    let k = 0;
    await Promise.all(Array.from({ length: 4 }, async () => { while (k < urls.length) { const i = k++; res[i] = await audioOk(urls[i]); } }));
    const bad = res.map((x, k) => (x.ok ? null : `${su}:${k + 1} ${x.error}`)).filter(Boolean);
    if (bad.length) rec.bad.push(...bad.slice(0, 5));
    else rec.ok++;
  });
}

// ---------- Al Quran Cloud texts the app shows with a recording: every surah complete ----------
if (ONLY === 'aqtext') {
  out.aqText = {};
  for (const id of (process.env.AQ_TEXTS || 'tr.vakfi,fa.fooladvand').split(',')) {
    const rec = (out.aqText[id] = { ok: 0, bad: [] });
    for (let su = 1; su <= 114; su++) {
      try {
        const ay = (await json(`https://api.alquran.cloud/v1/surah/${su}/${id}`)).data.ayahs;
        const empty = ay.filter((a) => !String(a.text || '').trim()).length;
        if (ay.length !== counts[su - 1] || empty) rec.bad.push(`${su}: ${ay.length} of ${counts[su - 1]}, ${empty} empty`);
        else rec.ok++;
      } catch (e) { rec.bad.push(`${su}: ${String(e).slice(0, 60)}`); }
      await sleep(150);
    }
  }
}

if (ONLY !== 'sheikhs' && ONLY !== 'translations' && ONLY !== 'aqtext' && !GROUP) {
  const qaris = (await json('https://quranicaudio.com/api/qaris')).filter((q) => q.relative_path);
  const list = LIMIT ? qaris.slice(0, LIMIT) : qaris;
  const jobs = list.flatMap((q) => counts.map((_, i) => [q, i + 1]));
  console.log(`QuranicAudio library: ${list.length} reciters, ${jobs.length} files`);
  await pool(jobs, 6, async ([q, s]) => {
    const rec = (out.library[`qa-${q.id}`] ??= { name: q.name, path: q.relative_path, ok: 0, bad: [] });
    const res = await audioOk(`https://download.quranicaudio.com/quran/${q.relative_path}${pad(s)}.mp3`);
    if (res.ok) rec.ok++;
    else rec.bad.push(`${s}: ${res.error}`);
  });
}

for (const [id, r] of [...Object.entries(out.sheikhs), ...Object.entries(out.library), ...Object.entries(out.translations ?? {}), ...Object.entries(out.aqText ?? {})]) {
  if (r.bad.length) out.problems.push({ id, name: r.name, bad: r.bad.length, first: r.bad.slice(0, 6) });
}
const sum = (o) => Object.values(o).reduce((n, r) => n + r.ok, 0);
out.summary = {
  sheikhs: Object.keys(out.sheikhs).length, sheikhSurahsOk: sum(out.sheikhs),
  library: Object.keys(out.library).length, libraryFilesOk: sum(out.library),
  recitersWithProblems: out.problems.length, failedChecks: out.problems.reduce((n, p) => n + p.bad, 0),
  ...(out.translations ? { translationEditions: Object.keys(out.translations).length, translationSurahsOk: sum(out.translations) } : {}),
  group: GROUP || ONLY || 'all', full: FULL,
};
mkdirSync('docs/audio', { recursive: true });
writeFileSync(OUT, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out.summary, null, 1));
for (const p of out.problems.slice(0, 60)) console.log(`${p.id} ${p.name}: ${p.bad} bad, e.g. ${p.first.slice(0, 3).join(' | ')}`);
