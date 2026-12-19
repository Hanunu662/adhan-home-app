"""Human recordings for the duas that have none: Muhammad Jumah's OpenDua recordings, cut to exactly the dua's words.

Many of the app's duas are part of a longer Hisn al-Muslim entry (the morning "Asbahna..." stops where Hisn goes on;
the dua after the adhan is Hisn 25 without its last line; the toilet dua is Hisn 10 without "Bismillah"). OpenDua's
recordings are CC BY 4.0, which allows adapting them with credit and a note of the change. So for each dua in
scripts/opendua/missing.json:

  1. find OpenDua steps whose Arabic contains the dua's Arabic word for word (plain letters, no vowel marks);
  2. transcribe that recording with Whisper (large-v3, word timestamps) and find where the dua's first word starts
     and its last word ends;
  3. cut there (ffmpeg, a short fade at each end) and transcribe the cut clip again: it's kept only if at least 90% of
     the dua's letters are heard in order, its last letters are heard at the end, and almost nothing else is heard.

Kept clips go to app/public/audio/opendua-trim/<dua id>.mp3; every attempt, kept or not, is in
docs/research/opendua-trim.md/.json with the times and scores, so a person can listen to what was kept.
Runs in GitHub Actions (opendua-trim.yml): this machine's shell can't reach opendua.org.
"""
import json, os, re, subprocess, sys, urllib.request

sys.path.insert(0, os.path.dirname(__file__))
from check_audio import flat, letters, near, plain  # noqa: E402

CAT = 'https://opendua.org/v0.0.5/catalogue.json'
MISSING = json.load(open(os.environ.get('MISSING', 'scripts/opendua/missing.json')))
OUT_AUDIO = os.environ.get('OUT_AUDIO', 'app/public/audio/opendua-trim')
REPORT = os.environ.get('REPORT', 'docs/research/opendua-trim')
os.makedirs(os.path.dirname(REPORT), exist_ok=True)
os.makedirs(OUT_AUDIO, exist_ok=True)
os.makedirs('/tmp/odt', exist_ok=True)


def get(url, path=None):
    req = urllib.request.Request(url, headers={'User-Agent': 'Adhanest audio check'})
    data = urllib.request.urlopen(req, timeout=120).read()
    if path:
        open(path, 'wb').write(data)
    return data


cat = json.loads(get(CAT))
steps = []  # (hisn number, step arabic, recording url)
for e in cat['entries']:
    v = (e.get('variations') or [{}])[0]
    n = str(e.get('sourceReference') or e.get('id'))
    m = re.search(r'(\d+)', n)
    for s in flat(v.get('steps', [])):
        recs = s.get('recordings') or []
        ar = ' '.join((it.get('dua') or {}).get('arabic', '') for it in (s.get('items') or []))
        if recs and ar.strip():
            steps.append((m.group(1) if m else n, ar, recs[0]['url']))
print(len(steps), 'recorded steps')

from faster_whisper import WhisperModel  # noqa: E402

model = WhisperModel(os.environ.get('WHISPER_MODEL', 'large-v3'), device='cpu', compute_type='int8')


def words_of(path):
    segs, _ = model.transcribe(path, language='ar', beam_size=5, word_timestamps=True, vad_filter=False)
    out = []
    for sg in segs:
        for w in sg.words or []:
            t = plain(w.word)
            if t:
                out.append((t, w.start, w.end))
    return out


def span(target, heard):
    """Start and end time of the target's words in what was heard: the first and last few target words, found in order."""
    tw = target.split()
    hw = [h[0] for h in heard]
    head, tail = tw[:3], tw[-3:]
    start = end = None
    for i in range(len(hw)):
        if near(head[0], hw[i]) and sum(1 for k, w in enumerate(head) if i + k < len(hw) and near(w, hw[i + k])) >= min(2, len(head)):
            start = i
            break
    if start is None:
        return None
    for j in range(len(hw) - 1, start - 1, -1):
        if near(tail[-1], hw[j]) and sum(1 for k, w in enumerate(reversed(tail)) if j - k >= start and near(w, hw[j - k])) >= min(2, len(tail)):
            end = j
            break
    if end is None:
        return None
    return heard[start][1], heard[end][2], start, end


results = []
for d in MISSING:
    target = plain(d['arabic'])
    cands = [(h, ar, url) for h, ar, url in steps if target and target in plain(ar) and plain(ar) != target]
    row = {'id': d['id'], 'title': d['title'], 'source': d.get('source', ''), 'arabic': d['arabic'], 'candidates': [f'Hisn {h}' for h, _, _ in cands], 'kept': None, 'tries': []}
    # Shortest recordings first: a short phrase is cut most cleanly from a short dua.
    cands.sort(key=lambda c: len(plain(c[1])))
    for h, ar, url in cands[:int(os.environ.get('TRIES', '3'))]:
        src = f'/tmp/odt/{d["id"]}-{h}.mp3'
        try:
            get(url, src)
        except Exception as ex:  # noqa: BLE001
            row['tries'].append({'hisn': h, 'error': str(ex)})
            continue
        heard = words_of(src)
        sp = span(target, heard)
        if not sp:
            row['tries'].append({'hisn': h, 'error': 'could not find where the words start and end'})
            continue
        a, b, i, j = sp
        a, b = max(0.0, a - 0.15), b + 0.35
        out = f'/tmp/odt/{d["id"]}-{h}-cut.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ss', f'{a:.2f}', '-to', f'{b:.2f}', '-af', 'afade=t=in:d=0.04,areverse,afade=t=in:d=0.08,areverse', '-ac', '1', '-b:a', '96k', out], check=True)
        again = words_of(out)
        heard_text = ' '.join(w for w, _, _ in again)
        share, end_ok = letters(target, heard_text)
        extra = max(0, len(heard_text.replace(' ', '')) - len(target.replace(' ', ''))) / max(1, len(target.replace(' ', '')))
        ok = share >= 0.9 and end_ok and extra <= 0.15
        row['tries'].append({'hisn': h, 'from': round(a, 2), 'to': round(b, 2), 'letters': round(share, 3), 'end': end_ok, 'extra': round(extra, 3), 'heard': heard_text, 'ok': ok})
        if ok:
            os.replace(out, f'{OUT_AUDIO}/{d["id"]}.mp3')
            row['kept'] = {'hisn': h, 'url': f'audio/opendua-trim/{d["id"]}.mp3', 'secs': round(b - a, 1), 'from': round(a, 2), 'to': round(b, 2), 'original': url}
            break
    results.append(row)
    print(d['id'], 'kept' if row['kept'] else 'no', row['candidates'][:3])

json.dump(results, open(REPORT + '.json', 'w'), ensure_ascii=False, indent=1)
kept = [r for r in results if r['kept']]
md = ['# Duas with no exact human recording: what was checked', '',
      f'{len(results)} duas and Kalimas had no OpenDua recording of exactly their words (15 Dec 2026). For each, every OpenDua step whose Arabic contains the dua word for word was a candidate: the recording was cut to the dua\'s words with Whisper (large-v3) word times, then heard again. Kept only when 90% or more of the letters are heard in order, the end is heard, and almost nothing else. {len(kept)} kept.', '',
      'Licence: OpenDua recordings by Muhammad Jumah, CC BY 4.0 (opendua.org/licence/audio). Change: cut to the dua\'s words; a short fade at each end.', '',
      '| Dua | Source | Candidates | Result |', '|---|---|---|---|']
for r in results:
    if r['kept']:
        k = r['kept']
        res = f'kept: Hisn {k["hisn"]}, {k["from"]}s to {k["to"]}s ({k["secs"]}s)'
    elif r['tries']:
        res = 'not kept: ' + '; '.join(f'Hisn {t["hisn"]}: ' + (t.get('error') or f'letters {t["letters"]}, end {t["end"]}, extra {t["extra"]}') for t in r['tries'])
    else:
        res = 'no OpenDua recording contains these words'
    md.append(f'| {r["title"]} | {r["source"]} | {", ".join(r["candidates"][:4]) or "none"} | {res} |')
open(REPORT + '.md', 'w').write('\n'.join(md) + '\n')
