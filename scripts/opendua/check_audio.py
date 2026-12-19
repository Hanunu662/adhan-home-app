"""Listen to every OpenDua recording the app can play and check it says the dua's words, all of them, to the end.

For each recording in the OpenDua catalogue (first variation, every recorded step): download it, check it's MP3 audio
that answers 200 and how long it really is (ffprobe), transcribe it with Whisper (Arabic), and compare the words heard
with the step's Arabic in the plain-letters form the app matches on (no vowel marks; one form of alef, ya, ta marbuta).
A recording is flagged when it fails to load, when fewer than 80% of the dua's letters are heard in order (letters,
not words: Whisper writes "بعدما" for "بعد ما" and "واليهم نشر" for "واليه النشور", which a word count calls missing),
when the last letters of the dua aren't heard (an early stop), or when its length differs from the catalogue by more
than 2 seconds. Whisper also drops repeats ("رب اغفر لي" said twice is heard once), so a flag means "a person should
listen", not "wrong".

Run in GitHub Actions (opendua-check.yml): this machine's shell can't reach opendua.org.
  python3 check_audio.py docs/research             every recording, Whisper small (or $WHISPER_MODEL)
  python3 check_audio.py --rescore docs/research   score the saved transcripts again, no downloads
  scripts/opendua/recheck.json {"model": "large-v3", "hisn": [48, 138]} makes the workflow listen again to just those,
  with a bigger model, into opendua-audio-recheck.md/.json.
"""
import difflib, json, os, re, subprocess, sys, urllib.request

CAT = 'https://opendua.org/v0.0.5/catalogue.json'
OUT = sys.argv[-1] if len(sys.argv) > 1 and not sys.argv[-1].startswith('--') else 'docs/research'


def plain(s):
    s = re.sub(r'[ً-ٰٟۖ-ۭـ]', '', s or '')
    s = re.sub('[أإآٱ]', 'ا', s).replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    s = re.sub(r'[^ء-ي\s]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def flat(steps, times=None):
    out = []
    for s in steps:
        if s.get('type') == 'repeat' and s.get('steps'):
            out += flat(s['steps'], s.get('times'))
        else:
            out.append(s)
    return out


def near(a, b):
    return a == b or (len(a) >= 4 and difflib.SequenceMatcher(None, a, b).ratio() >= 0.8)


def heard_in_order(expected, heard):
    """How many expected words are heard, in order (a word may be misheard by a letter)."""
    i = 0
    hit = []
    for w in expected:
        for j in range(i, len(heard)):
            if near(w, heard[j]):
                hit.append(w)
                i = j + 1
                break
    return hit


def letters(text, heard):
    """Share of the dua's letters heard in order, and of its last 12 letters near the end of what was heard."""
    t, h = text.replace(' ', ''), heard.replace(' ', '')
    if not t:
        return 0.0, False
    cover = sum(b.size for b in difflib.SequenceMatcher(None, t, h, autojunk=False).get_matching_blocks()) / len(t)
    tail = t[-12:]
    end = sum(b.size for b in difflib.SequenceMatcher(None, tail, h[-40:], autojunk=False).get_matching_blocks()) / len(tail)
    return round(cover, 2), end >= 0.6


def score(res):
    exp, heard = res['text'].split(), (res.get('heard') or '').split()
    res['words'] = len(exp)
    res['heard_in_order'] = len(heard_in_order(exp, heard))
    res['letters_heard'], res['end_heard'] = letters(res['text'], res.get('heard') or '')
    flags = []
    if res.get('status') != 200 or 'audio' not in (res.get('type') or ''):
        flags.append('not audio')
    if res['letters_heard'] < 0.8:
        flags.append('letters not heard')
    if not res['end_heard']:
        flags.append('end not heard')
    if res.get('real_secs') and res.get('secs') and abs(res['real_secs'] - res['secs']) > 2:
        flags.append('length differs')
    res['flags'] = flags
    return res


def write(results, out, name, model):
    os.makedirs(out, exist_ok=True)
    json.dump(results, open(f'{out}/{name}.json', 'w'), ensure_ascii=False, indent=1)
    flagged = [x for x in results if x.get('flags')]
    lines = ['# OpenDua recordings, listened to', '',
             f'Checked {len(results)} recordings from the OpenDua catalogue v0.0.5 (audio v0.0.3) with Whisper ({model}).',
             f'All load: {sum(1 for x in results if x.get("status") == 200)} of {len(results)}. Flagged for a person to listen: {len(flagged)}.',
             'Scored by letters heard in order (Whisper joins and splits words differently from the text), and by the last letters being heard.',
             'Whisper drops repeated phrases and mishears melodic recitation, so a flag means a person should listen, not that the recording is wrong.', '',
             '| File | Hisn | Letters heard | End heard | Length (catalogue / real) | Flags | Heard |', '|---|---|---|---|---|---|---|']
    for x in results:
        lines.append(f"| {x['url'].rsplit('/', 1)[-1]} | {x['hisn']} | {x.get('letters_heard', '-')} | {x.get('end_heard', '-')} | {x.get('secs')} / {x.get('real_secs')} | {', '.join(x.get('flags') or []) or 'ok'} | {x.get('heard', '') if x.get('flags') else ''} |")
    open(f'{out}/{name}.md', 'w').write('\n'.join(lines) + '\n')
    print(f'done: {len(results)} checked, {len(flagged)} flagged')


def main():
    if sys.argv[1:2] == ['--rescore']:
        out = sys.argv[2] if len(sys.argv) > 2 else 'docs/research'
        results = [score(r) for r in json.load(open(f'{out}/opendua-audio-check.json'))]
        return write(results, out, 'opendua-audio-check', 'small')
    only = None
    name = 'opendua-audio-check'
    model_name = os.environ.get('WHISPER_MODEL', 'small')
    if os.path.exists('scripts/opendua/recheck.json') and os.environ.get('RECHECK') == '1':
        rc = json.load(open('scripts/opendua/recheck.json'))
        only, model_name, name = {str(h) for h in rc['hisn']}, rc.get('model', 'large-v3'), 'opendua-audio-recheck'
    req = urllib.request.Request(CAT, headers={'User-Agent': 'adhanest-check'})
    cat = json.load(urllib.request.urlopen(req, timeout=60))
    rows = []
    for e in cat['entries']:
        v = (e.get('variations') or [None])[0]
        if not v:
            continue
        for s in flat(v.get('steps') or []):
            recs = s.get('recordings') or []
            if not recs:
                continue
            ar = ' '.join((i.get('dua') or {}).get('arabic', '') for i in s.get('items') or [])
            if only is None or str(e.get('sourceReference')) in only:
                rows.append({'entry': e['id'], 'hisn': e.get('sourceReference'), 'url': recs[0]['url'], 'secs': recs[0].get('durationSeconds'), 'text': plain(ar)})
    from faster_whisper import WhisperModel
    model = WhisperModel(model_name, device='cpu', compute_type='int8')
    os.makedirs('/tmp/od', exist_ok=True)
    results = []
    for r in rows:
        f = '/tmp/od/' + r['url'].rsplit('/', 1)[-1]
        res = dict(r)
        try:
            with urllib.request.urlopen(urllib.request.Request(r['url'], headers={'User-Agent': 'adhanest-check'}), timeout=60) as resp:
                res['status'] = resp.status
                res['type'] = resp.headers.get('Content-Type')
                open(f, 'wb').write(resp.read())
        except Exception as ex:  # noqa: BLE001
            res['status'] = str(ex)[:80]
            res['flags'] = ['does not load']
            results.append(res)
            continue
        try:
            res['real_secs'] = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).strip()), 1)
        except Exception:  # noqa: BLE001
            res['real_secs'] = None
        segs, _ = model.transcribe(f, language='ar', beam_size=5, vad_filter=False)
        res['heard'] = ' '.join(plain(' '.join(s.text for s in segs)).split())
        results.append(score(res))
        print(f"{r['url'].rsplit('/', 1)[-1]} letters {res['letters_heard']} end {res['end_heard']} {res['flags']}", flush=True)
    write(results, OUT, name, model_name)


if __name__ == '__main__':
    main()
