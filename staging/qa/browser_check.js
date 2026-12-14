// Audio inventory, part 2: every audio stream the app plays from other sites, checked in a real browser (this
// machine can't reach those sites). Load it on a page of hanunu662.github.io and call run(); progress and results go
// to window.__qa. It never plays sound out loud: it asks each server for the file's headers (HEAD) and, where a
// server doesn't allow that, reads only the file's length from the start of it (preload "metadata").
//
// What it checks, for every reciter and every one of the 114 surahs:
//   verse by verse sources (Quran.com, Islamic Network, EveryAyah): the list has one file per ayah, and the first,
//   middle and last ayah files answer with audio; whole-surah sources (Quran.com with timings, mp3quran.net): the
//   timings cover every ayah, the file answers with audio, and the file is long enough for the last ayah's timing
//   (a file cut short fails). Then the recorded tafsir parts, the adhan streams and the Hisn al-Muslim recordings.
// A file that answers with a web page (an error page) instead of audio fails.
const QF = 'https://api.quran.com/api/v4';
const QDC = 'https://api.quran.com/api/qdc';
const ALQ = 'https://api.alquran.cloud/v1';
const pad = (n) => String(n).padStart(3, '0');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function json(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return await r.json();
      if (r.status === 404) throw new Error('404');
    } catch (e) {
      if (String(e).includes('404') || i === tries - 1) throw e;
    }
    await sleep(800 * (i + 1));
  }
}

/** Headers of a file: status, type, size. null when the server doesn't let a page ask (no CORS). */
async function head(url) {
  try {
    const r = await fetch(url, { method: 'HEAD' });
    return { status: r.status, type: r.headers.get('content-type') || '', size: Number(r.headers.get('content-length') || 0) };
  } catch {
    return null;
  }
}

/** The length of a recording, read the way a player reads it (only the start of the file is fetched). */
function meta(url, timeout = 25000) {
  return new Promise((res) => {
    const a = new Audio();
    a.preload = 'metadata';
    a.muted = true;
    const t = setTimeout(() => done({ ok: false, error: 'timed out' }), timeout);
    const done = (x) => {
      clearTimeout(t);
      a.removeAttribute('src');
      a.load();
      res(x);
    };
    a.onloadedmetadata = () => done({ ok: Number.isFinite(a.duration) && a.duration > 0.2, duration: a.duration });
    a.onerror = () => done({ ok: false, error: `media error ${a.error && a.error.code}` });
    a.src = url;
  });
}

/** Does this file answer with audio? HEAD first; metadata when the server doesn't allow HEAD from a page. */
async function audioOk(url) {
  const h = await head(url);
  if (h) {
    if (h.status >= 400) return { ok: false, how: 'head', error: `HTTP ${h.status}` };
    if (/text\/html/i.test(h.type)) return { ok: false, how: 'head', error: 'answers with a web page' };
    if (h.size && h.size < 1000) return { ok: false, how: 'head', error: `only ${h.size} bytes` };
    return { ok: true, how: 'head', type: h.type, size: h.size };
  }
  const m = await meta(url);
  return { ...m, how: 'metadata' };
}

async function pool(items, n, fn, progress) {
  let i = 0;
  const workers = Array.from({ length: n }, async () => {
    while (i < items.length) {
      const k = i++;
      try {
        await fn(items[k], k);
      } catch (e) {
        progress.errors.push(String(e).slice(0, 120));
      }
      progress.done++;
    }
  });
  await Promise.all(workers);
}

async function surahCheck(r, s, verses) {
  const src = r.src;
  const pick = (n) => [...new Set([1, Math.ceil(n / 2), n])];
  if (src.kind === 'ea') {
    const urls = pick(verses).map((v) => `https://everyayah.com/data/${src.folder}/${pad(s)}${pad(v)}.mp3`);
    const res = await Promise.all(urls.map(audioOk));
    const bad = res.map((x, k) => (x.ok ? null : `ayah ${pick(verses)[k]}: ${x.error}`)).filter(Boolean);
    return { ok: !bad.length, count: verses, error: bad.join('; '), how: res[0].how };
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
    if (byN.size !== verses) return { ok: false, count: byN.size, error: `${byN.size} of ${verses} ayahs listed` };
    const res = await Promise.all(pick(verses).map((v) => audioOk(byN.get(v))));
    const bad = res.map((x, k) => (x.ok ? null : `ayah ${pick(verses)[k]}: ${x.error}`)).filter(Boolean);
    return { ok: !bad.length, count: byN.size, error: bad.join('; '), how: res[0].how };
  }
  if (src.kind === 'in') {
    const d = await json(`${ALQ}/surah/${s}/${src.edition}`);
    const ayahs = d.data.ayahs;
    if (ayahs.length !== verses) return { ok: false, count: ayahs.length, error: `${ayahs.length} of ${verses} ayahs listed` };
    const res = await Promise.all(pick(verses).map((v) => audioOk(ayahs[v - 1].audio)));
    const bad = res.map((x, k) => (x.ok ? null : `ayah ${pick(verses)[k]}: ${x.error}`)).filter(Boolean);
    return { ok: !bad.length, count: ayahs.length, error: bad.join('; '), how: res[0].how };
  }
  if (src.kind === 'mq' || src.kind === 'qfch') {
    let url, lastEnd, count;
    if (src.kind === 'mq') {
      url = `https://cdn.mp3quran.net/audio/${src.folder}/${pad(s)}.mp3`;
      const t = (await json(`https://mp3quran.net/api/v3/ayat_timing?surah=${s}&read=${src.read}`)).filter((x) => x.ayah >= 1);
      count = t.length;
      lastEnd = Math.max(...t.map((x) => x.end_time)) / 1000;
    } else {
      const d = await json(`${QDC}/audio/reciters/${src.id}/audio_files?chapter=${s}&segments=true`);
      const f = d.audio_files[0];
      url = f.audio_url;
      count = (f.verse_timings || []).length;
      lastEnd = Math.max(...(f.verse_timings || []).map((x) => x.timestamp_to)) / 1000;
    }
    if (count !== verses) return { ok: false, count, error: `timings cover ${count} of ${verses} ayahs (the app hides this surah for this reciter)`, hidden: src.kind === 'mq' };
    const h = await audioOk(url);
    if (!h.ok) return { ok: false, count, error: h.error, how: h.how };
    return { ok: true, count, how: h.how, size: h.size, lastEnd, url };
  }
  return { ok: false, error: `unknown source ${src.kind}` };
}

// Tafsir: every edition the app lists (Quran.com's library and QuranEnc's), checked on ayahs from the start, the
// middle and the end of the Quran. Each must give real text for that same ayah (not another ayah, not empty).
const QE = 'https://quranenc.com/api/v1';
const QE_KEYS = ['arabic_mokhtasar', 'french_mokhtasar', 'spanish_mokhtasar', 'italian_mokhtasar', 'bosnian_mokhtasar', 'serbian_mokhtasar',
  'russian_mokhtasar', 'turkish_mokhtasar', 'azeri_mokhtasar', 'uzbek_mokhtasar', 'kyrgyz_mokhtasar', 'uyghur_mokhtasar', 'persian_mokhtasar',
  'pashto_mokhtasar', 'kurdish_mokhtasar', 'bengali_mokhtasar', 'assamese_mokhtasar', 'hindi_mokhtasar', 'tamil_mokhtasar', 'telugu_mokhtasar',
  'malayalam_mokhtasar', 'sinhalese_mokhtasar', 'indonesian_mokhtasar', 'tagalog_mokhtasar', 'thai_mokhtasar', 'vietnamese_mokhtasar',
  'khmer_mokhtasar', 'chinese_mokhtasar', 'japanese_mokhtasar', 'fulani_mokhtasar', 'persian_saadi'];
const KEYS = ['1:1', '2:255', '18:10', '36:1', '67:2', '112:1', '114:6'];
export async function tafsirs() {
  const q = (window.__qaTafsir = { done: 0, total: 0, editions: [] });
  const qc = (await json('https://api.quran.com/api/v4/resources/tafsirs')).tafsirs;
  const eds = qc.map((t) => ({ id: `qc:${t.id}`, name: t.translated_name?.name || t.name, author: t.author_name, lang: t.language_name, ref: t.id, src: 'qc' }))
    .concat(QE_KEYS.map((k) => ({ id: `qe:${k}`, name: k, lang: k.split('_')[0], ref: k, src: 'qe' })));
  q.total = eds.length * KEYS.length;
  await pool(eds, 6, async (ed) => {
    const row = { ...ed, ok: 0, empty: [], wrong: [], failed: [], chars: 0 };
    for (const key of KEYS) {
      const [s, a] = key.split(':');
      try {
        if (ed.src === 'qe') {
          const d = await json(`${QE}/translation/aya/${ed.ref}/${s}/${a}`);
          if (d.result.sura !== s || d.result.aya !== a) row.wrong.push(key);
          else if (!(d.result.translation || '').trim()) row.empty.push(key);
          else (row.ok++, (row.chars += d.result.translation.length));
        } else {
          const d = await json(`https://api.quran.com/api/v4/tafsirs/${ed.ref}/by_ayah/${key}`);
          const covers = Object.keys((d.tafsir && d.tafsir.verses) || {});
          const text = ((d.tafsir && d.tafsir.text) || '').replace(/<[^>]+>/g, '').trim();
          if (covers.length && !covers.includes(key)) row.wrong.push(key);
          else if (!text) row.empty.push(key);
          else (row.ok++, (row.chars += text.length));
        }
      } catch (e) {
        row.failed.push(`${key}: ${String(e).slice(0, 40)}`);
      }
      q.done++;
    }
    q.editions.push(row);
  }, { done: 0, errors: [] });
  q.finished = true;
  return q.editions.map((r) => ({ id: r.id, name: r.name, lang: r.lang, ok: `${r.ok}/${KEYS.length}`, empty: r.empty, wrong: r.wrong, failed: r.failed.length }));
}

// Reading: every surah's text, in both scripts the app offers (Madani/Uthmani and IndoPak), from the same API the
// reader uses: one entry per ayah, numbered 1 to n in order, none empty.
export async function reading(base) {
  const data = await (await fetch(`${base}/qa/refs.json`, { cache: 'no-store' })).json();
  const out = (window.__qaReading = { done: 0, bad: [] });
  await pool(data.surahs, 6, async (s) => {
    const vs = [];
    for (let page = 1; ; ) {
      const d = await json(`https://api.quran.com/api/v4/verses/by_chapter/${s.n}?fields=text_uthmani,text_indopak&per_page=50&page=${page}`);
      vs.push(...d.verses);
      if (!d.pagination || !d.pagination.next_page) break;
      page = d.pagination.next_page;
    }
    const nums = vs.map((v) => v.verse_number);
    const inOrder = nums.every((n, i) => n === i + 1);
    const emptyU = vs.filter((v) => !(v.text_uthmani || '').trim()).length;
    const emptyI = vs.filter((v) => !(v.text_indopak || '').trim()).length;
    if (vs.length !== s.verses || !inOrder || emptyU || emptyI) out.bad.push({ surah: s.n, got: vs.length, want: s.verses, inOrder, emptyU, emptyI });
  }, out);
  out.finished = true;
  return { surahs: data.surahs.length, bad: out.bad };
}

export async function run(base, opts = {}) {
  const data = await (await fetch(`${base}/qa/refs.json`, { cache: 'no-store' })).json();
  const q = (window.__qa = { started: Date.now(), done: 0, total: 0, errors: [], reciters: {}, streams: [], hisn: [], phase: 'reciters' });
  const reciters = opts.only ? data.reciters.filter((r) => opts.only.includes(r.id)) : data.reciters;
  const jobs = [];
  for (const r of reciters) for (const s of data.surahs) jobs.push([r, s]);
  q.total = jobs.length;
  await pool(jobs, opts.parallel || 10, async ([r, s]) => {
    const out = (q.reciters[r.id] ??= { name: r.name, kind: r.src.kind, ok: 0, bad: [], hidden: 0, notOffered: [], hiddenFilesAnswer: [], sizes: [] });
    let res;
    try {
      res = await surahCheck(r, s.n, s.verses);
    } catch (e) {
      res = { ok: false, error: String(e).slice(0, 100) };
    }
    // Surahs the app doesn't offer for this reciter (reciters.ts "missing"): still checked, to confirm they should be hidden.
    if ((r.missing || []).includes(s.n)) {
      if (res.ok && !(res.size && res.lastEnd)) out.hiddenFilesAnswer.push(s.n);  // files answer: hidden for another reason, or could come back
      else if (res.ok) out.sizes.push([s.n, res.size, res.lastEnd, res.url, true]);
      else out.notOffered.push(s.n);
      return;
    }
    if (res.ok) {
      out.ok++;
      if (res.size && res.lastEnd) out.sizes.push([s.n, res.size, res.lastEnd, res.url, false]);
    } else if (res.hidden) out.hidden++;
    else out.bad.push(`${s.n}: ${res.error}`);
  }, q);
  // Whole-surah files that may be cut short: bytes per second well below that reciter's usual rate. Each one is then
  // opened like a player opens it, and is cut short only if the file is shorter than the last ayah's timing.
  q.phase = 'short files';
  const suspects = [];
  for (const r of Object.values(q.reciters)) {
    if (!r.sizes.length) continue;
    const rates = r.sizes.map(([, b, t]) => b / t).sort((a, b) => a - b);
    const median = rates[Math.floor(rates.length / 2)];
    for (const x of r.sizes) if (x[4] || x[1] / x[2] < 0.8 * median) suspects.push([r, ...x]);
    r.short = [];
    r.lowBitrate = 0;
  }
  q.total += suspects.length;
  await pool(suspects, 6, async ([r, n, , lastEnd, url, missing]) => {
    const m = await meta(url, 40000);
    if (m.ok && m.duration + 1 < lastEnd) (missing ? r.notOffered : r.short).push(`${n} (${Math.round(m.duration)} s of ${Math.round(lastEnd)} s)`);
    else if (missing) r.hiddenFilesAnswer.push(n);
    else r.lowBitrate++;
  }, q);
  for (const r of Object.values(q.reciters)) delete r.sizes;
  q.phase = 'streams';
  const streams = data.refs.filter((x) => /^https?:/.test(x.url) && !x.url.includes('hanunu662.github.io'));
  q.total += streams.length;
  await pool(streams, 6, async (x) => {
    const m = await meta(x.url);
    q.streams.push({ id: x.id, ok: m.ok, duration: m.duration && Math.round(m.duration), error: m.error });
  }, q);
  q.phase = 'hisn';
  try {
    const cat = await json('https://opendua.hdfund.org/v0.0.4/catalogue.json');
    const recs = [];
    for (const e of cat.entries) for (const v of e.variations || []) for (const st of v.steps || []) for (const rc of st.recordings || []) recs.push({ id: e.id, url: rc.url });
    q.total += recs.length;
    await pool(recs, 8, async (x) => {
      const h = await audioOk(x.url);
      q.hisn.push({ id: x.id, ok: h.ok, error: h.error, how: h.how });
    }, q);
  } catch (e) {
    q.errors.push('hisn catalogue: ' + String(e));
  }
  q.phase = 'done';
  q.finished = Date.now();
  return q;
}

/** Recorded translations (read aloud ayah by ayah): Islamic Network's three and every QuranEnc translation with
 * recordings. For every surah: the list (or the known file names) covers every ayah, and the first, middle and last
 * ayah files answer with audio. Results go to window.__qaTr. */
export async function translationAudio(base) {
  const data = await (await fetch(`${base}/qa/refs.json`, { cache: 'no-store' })).json();
  const q = (window.__qaTr = { done: 0, total: 0, errors: [], editions: {} });
  const eds = data.translationAudio.map((t) => ({ id: t.id, name: `${t.name}: ${t.reader}`, kind: 'islamic-network' }));
  try {
    const cat = await json('https://quranenc.com/api/v1/translations/list/');
    for (const t of cat.translations || []) {
      if (t.audio_path && /^https:\/\/d\.quranenc\.com\/data\/audio\/[\w-]+\/$/.test(t.audio_path)) eds.push({ id: `qe:${t.key}`, name: t.title, kind: 'quranenc', folder: t.audio_path });
    }
  } catch (e) {
    q.errors.push('QuranEnc catalogue: ' + String(e));
  }
  const jobs = [];
  for (const e of eds) for (const s of data.surahs) jobs.push([e, s]);
  q.total = jobs.length;
  await pool(jobs, 8, async ([e, s]) => {
    const out = (q.editions[e.id] ??= { name: e.name, kind: e.kind, ok: 0, bad: [] });
    let urls;
    if (e.kind === 'quranenc') {
      const p3 = (n) => String(n).padStart(3, '0');
      urls = Array.from({ length: s.verses }, (_, i) => `${e.folder}${p3(s.n)}${p3(i + 1)}.mp3`);
    } else {
      const d = await json(`${ALQ}/surah/${s.n}/${e.id}`);
      urls = (d.data.ayahs || []).map((a) => a.audio);
      if (urls.length !== s.verses) return out.bad.push(`${s.n}: ${urls.length} of ${s.verses} ayahs listed`);
    }
    const pick = [...new Set([0, Math.floor(urls.length / 2), urls.length - 1])].map((i) => urls[i]);
    for (const u of pick) {
      const r = await audioOk(u);
      if (!r.ok) return out.bad.push(`${s.n}: ${u.split('/').pop()} ${r.error}`);
    }
    out.ok++;
  }, q);
  q.finished = true;
  return Object.entries(q.editions).map(([id, e]) => ({ id, name: e.name, ok: e.ok, bad: e.bad.length, firstBad: e.bad.slice(0, 4) }));
}

/** A short summary to read back. */
export function summary() {
  const q = window.__qa;
  if (!q) return null;
  const rec = Object.entries(q.reciters).map(([id, r]) => ({ id, name: r.name, kind: r.kind, ok: r.ok, hidden: r.hidden, bad: r.bad.length, firstBad: r.bad.slice(0, 3), short: r.short || [],
    notOffered: r.notOffered.length, hiddenFilesAnswer: r.hiddenFilesAnswer, lowBitrateButComplete: r.lowBitrate || 0 }));
  return {
    phase: q.phase, done: q.done, total: q.total, minutes: Math.round(((q.finished || Date.now()) - q.started) / 6000) / 10,
    recitersChecked: rec.length, surahChecks: rec.reduce((n, r) => n + r.ok + r.bad + r.hidden + r.notOffered + r.hiddenFilesAnswer.length, 0),
    surahOk: rec.reduce((n, r) => n + r.ok, 0), notOfferedConfirmed: rec.reduce((n, r) => n + r.notOffered, 0),
    hiddenFilesAnswer: rec.filter((r) => r.hiddenFilesAnswer.length).map((r) => `${r.id}: ${r.hiddenFilesAnswer.join(',')}`),
    lowBitrateButComplete: rec.reduce((n, r) => n + r.lowBitrateButComplete, 0),
    recitersWithProblems: rec.filter((r) => r.bad || r.short.length),
    hiddenSurahs: rec.filter((r) => r.hidden).map((r) => `${r.id}: ${r.hidden}`),
    streams: { n: q.streams.length, ok: q.streams.filter((x) => x.ok).length, bad: q.streams.filter((x) => !x.ok).slice(0, 10) },
    hisn: { n: q.hisn.length, ok: q.hisn.filter((x) => x.ok).length, bad: q.hisn.filter((x) => !x.ok).slice(0, 10) },
    errors: q.errors.slice(0, 10),
  };
}
