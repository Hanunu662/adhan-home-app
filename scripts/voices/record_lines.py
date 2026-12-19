"""Records every lesson line (app/scripts/lesson-lines.json) as a small MP3, so the language pages play real audio.

Runs in GitHub Actions (.github/workflows/lesson-voices.yml), never on a phone. Lines that already have a
recording are skipped, so a re-run only records new or changed lines. Writes:
  app/public/audio/lines/<voice tag>/<hash>.mp3   (the hash is lib/sayHash.ts's, worked out the same way here)
  app/src/content/lineAudio.ts                    (which lines have a recording, so a tap can play it at once)

Voices (see docs/research/voices.md for why these):
  - Piper, free, run here: only voices whose training recordings allow any use (CC0, CC-BY, MIT, or used with the
    speaker's approval). Never a non-commercial one.
  - Kokoro-82M (Apache-2.0 weights, trained only on permissive or public-domain audio, per its model card) for
    Japanese and Hindi, which have no Piper voice that allows commercial use. Run here on the CPU, $0.
  - Supertonic 3 (Supertone, BigScience OpenRAIL-M weights: commercial use and sharing allowed, Supertone claims no
    rights in what it says; its terms require saying the speech is machine-made, which the lesson voice card does)
    for Korean, Turkish and Indonesian, which have no Piper or Kokoro voice that allows commercial use. CPU, $0.
  - Google Cloud Text-to-Speech, inside its free monthly amount, only when the GOOGLE_TTS_KEY secret is set.
  - Microsoft Azure Speech (neural voices), only when the AZURE_SPEECH_KEY and AZURE_SPEECH_REGION secrets are set:
    for tags nothing above covers, or for tags listed in AZURE_PREFER (e.g. "ur-PK") once native speakers have
    listened and preferred it. Free tier 0.5 million characters a month; the run stops at AZURE_MAX_CHARS.
A line no voice here can say is left out; the app then uses the phone's voice or says on screen there's none.
"""
import json
import os
import subprocess
import sys
import tempfile
import urllib.request
import base64

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "app")
LINES = os.path.join(ROOT, "scripts", "lesson-lines.json")
OUT = os.path.join(ROOT, "public", "audio", "lines")
INDEX = os.path.join(ROOT, "src", "content", "lineAudio.ts")
VOICES = os.environ.get("PIPER_DIR", os.path.join(tempfile.gettempdir(), "piper-voices"))
HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main"

# Voice tag in the app -> Piper voice. Licences checked 9 Dec 2026 (docs/research/voices.md).
PIPER = {
    "ur-PK": "ur/ur_PK/fasih/medium/ur_PK-fasih-medium",  # MIT; speaker's approval
    "fa-IR": "fa/fa_IR/amir/medium/fa_IR-amir-medium",  # CC0
    "zh-CN": "zh/zh_CN/chaowen/medium/zh_CN-chaowen-medium",  # CC0
    "fr-FR": "fr/fr_FR/siwis/medium/fr_FR-siwis-medium",  # CC-BY 4.0 (SIWIS database)
    "es-ES": "es/es_ES/davefx/medium/es_ES-davefx-medium",  # CC0
    "de-DE": "de/de_DE/thorsten/medium/de_DE-thorsten-medium",  # CC0
    "bn-BD": "bn/bn_BD/google/medium/bn_BD-google-medium",  # CC-BY-SA 4.0 (OpenSLR 37)
}
# Voice tag -> Kokoro language code and voice (hexgrad/Kokoro-82M VOICES.md, read 14 Dec 2026). jf_alpha is the
# best-graded Japanese voice (C+); hf_alpha one of four Hindi voices (C). Grades are Kokoro's own.
KOKORO = {"ja-JP": ("j", "jf_alpha"), "hi-IN": ("h", "hf_alpha")}
try:
    import kokoro  # noqa: F401

    KOKORO_ON = True
except Exception:
    KOKORO_ON = False

# Voice tag -> Supertonic 3 language code (supertone-inc/supertonic, read 14 Dec 2026). F1 is one of its ten preset
# voices (M1 to M5, F1 to F5); the same voice for every language keeps the courses consistent.
SUPERTONIC = {"ko-KR": "ko", "tr-TR": "tr", "id-ID": "id"}
SUPERTONIC_VOICE = "F1"
try:
    import supertonic  # noqa: F401

    SUPERTONIC_ON = True
except Exception:
    SUPERTONIC_ON = False

# Voice tag -> Google Cloud language code, used only with a key and only for tags Piper can't do.
GOOGLE = {"ja-JP": "ja-JP", "ko-KR": "ko-KR", "tr-TR": "tr-TR", "hi-IN": "hi-IN", "id-ID": "id-ID", "ms-MY": "ms-MY", "zh-HK": "yue-HK"}
GOOGLE_KEY = os.environ.get("GOOGLE_TTS_KEY", "").strip()

# Voice tag -> Azure neural voice (Microsoft's voice list, read 18 Dec 2026). Only with a key; never live in the app.
AZURE = {"ur-PK": "ur-PK-AsadNeural", "ur-IN": "ur-IN-SalmanNeural", "pa-IN": "pa-IN-OjasNeural", "ps-AF": "ps-AF-GulNawazNeural",
         "hi-IN": "hi-IN-MadhurNeural", "bn-BD": "bn-BD-PradeepNeural", "fa-IR": "fa-IR-FaridNeural", "ar-SA": "ar-SA-HamedNeural",
         "id-ID": "id-ID-ArdiNeural", "ms-MY": "ms-MY-OsmanNeural", "tr-TR": "tr-TR-AhmetNeural", "ja-JP": "ja-JP-KeitaNeural", "ko-KR": "ko-KR-InJoonNeural"}
AZURE_KEY = os.environ.get("AZURE_SPEECH_KEY", "").strip()
AZURE_REGION = os.environ.get("AZURE_SPEECH_REGION", "").strip()
AZURE_PREFER = {t.strip() for t in os.environ.get("AZURE_PREFER", "").split(",") if t.strip()}
AZURE_MAX_CHARS = int(os.environ.get("AZURE_MAX_CHARS", "400000"))
azure_used = 0


def say_key(text):
    return text.replace("...", "،").strip()


def say_hash(text):
    """lib/sayHash.ts: FNV-1a over UTF-16 code units, base 36, plus the length in UTF-16 code units."""
    s = say_key(text)
    units = [int.from_bytes(s.encode("utf-16-le")[i : i + 2], "little") for i in range(0, len(s.encode("utf-16-le")), 2)]
    h = 2166136261
    for u in units:
        h ^= u
        h = (h * 16777619) & 0xFFFFFFFF
    return base36(h) + base36(len(units))


def base36(n):
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    if n == 0:
        return "0"
    out = ""
    while n:
        n, r = divmod(n, 36)
        out = digits[r] + out
    return out


def to_mp3(wav, mp3):
    # Mono, 32 kbps: a word is a few kilobytes and still clear. A little silence before and after, so a phone that
    # takes a moment to start the sound never clips the first syllable of a short word, and the end isn't cut.
    pad = "adelay=150|150,apad=pad_dur=0.2"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", pad, "-ac", "1", "-ar", "22050", "-b:a", "32k", mp3], check=True)


def piper_voice(path):
    os.makedirs(VOICES, exist_ok=True)
    onnx = os.path.join(VOICES, os.path.basename(path) + ".onnx")
    for ext in (".onnx", ".onnx.json"):
        dst = onnx if ext == ".onnx" else onnx + ".json"
        if not os.path.exists(dst):
            urllib.request.urlretrieve(f"{HF}/{path}{ext}", dst)
    try:  # imported here so the hash check runs without Piper installed
        from piper_tts import PiperVoice
    except ImportError:
        from piper import PiperVoice
    return PiperVoice.load(onnx)


def piper_say(voice, text, mp3):
    import wave

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        wav = f.name
    try:
        from piper_tts.config import SynthesisConfig

        slower = SynthesisConfig(length_scale=1.15)  # a touch slower than normal speech, for learners
    except Exception:
        slower = None
    with wave.open(wav, "wb") as w:
        voice.synthesize_wav(text, w, syn_config=slower)
    to_mp3(wav, mp3)
    os.remove(wav)


def kokoro_pipe(code):
    from kokoro import KPipeline

    return KPipeline(lang_code=code, repo_id="hexgrad/Kokoro-82M")


def kokoro_say(pipe, voice, text, mp3):
    import numpy as np
    import soundfile as sf

    parts = [a for _, _, a in pipe(text, voice=voice, speed=0.9)]  # a touch slower, for learners
    if not parts:
        raise RuntimeError("no audio")
    audio = np.concatenate([p.numpy() if hasattr(p, "numpy") else np.asarray(p) for p in parts])
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        wav = f.name
    sf.write(wav, audio, 24000)
    to_mp3(wav, mp3)
    os.remove(wav)


def supertonic_voice():
    from supertonic import TTS

    tts = TTS(auto_download=True)
    return tts, tts.get_voice_style(voice_name=SUPERTONIC_VOICE)


def supertonic_say(pair, lang, text, mp3):
    tts, style = pair
    try:
        wav, _ = tts.synthesize(text, voice_style=style, lang=lang, speed=0.9)  # a touch slower, for learners
    except TypeError:
        wav, _ = tts.synthesize(text, voice_style=style, lang=lang)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        raw = f.name
    tts.save_audio(wav, raw)
    to_mp3(raw, mp3)
    os.remove(raw)


def google_say(lang, text, mp3):
    body = json.dumps({"input": {"text": text}, "voice": {"languageCode": lang}, "audioConfig": {"audioEncoding": "MP3", "speakingRate": 0.9}}).encode()
    req = urllib.request.Request(f"https://texttospeech.googleapis.com/v1/text:synthesize?key={GOOGLE_KEY}", data=body, method="POST")
    req.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(req, timeout=60) as r:
        audio = base64.b64decode(json.loads(r.read())["audioContent"])
    with open(mp3, "wb") as f:
        f.write(audio)


def azure_say(voice, text, mp3):
    global azure_used
    if azure_used + len(text) > AZURE_MAX_CHARS:
        raise RuntimeError("Azure character limit for this run reached")
    from xml.sax.saxutils import escape
    lang = "-".join(voice.split("-")[:2])
    ssml = f"<speak version='1.0' xml:lang='{lang}'><voice name='{voice}'><prosody rate='-10%'>{escape(text)}</prosody></voice></speak>"
    req = urllib.request.Request(f"https://{AZURE_REGION}.tts.speech.microsoft.com/cognitiveservices/v1", data=ssml.encode("utf-8"), method="POST")
    req.add_header("Ocp-Apim-Subscription-Key", AZURE_KEY)
    req.add_header("Content-Type", "application/ssml+xml")
    req.add_header("X-Microsoft-OutputFormat", "audio-24khz-48kbitrate-mono-mp3")
    req.add_header("User-Agent", "adhanest-lesson-voices")
    with urllib.request.urlopen(req, timeout=60) as r:
        audio = r.read()
    if len(audio) < 1000:
        raise RuntimeError("Azure sent back almost nothing")
    azure_used += len(text)
    with open(mp3, "wb") as f:
        f.write(audio)


def write_index():
    have = {}
    if os.path.isdir(OUT):
        for tag in sorted(os.listdir(OUT)):
            d = os.path.join(OUT, tag)
            if os.path.isdir(d):
                have[tag] = sorted(f[:-4] for f in os.listdir(d) if f.endswith(".mp3"))
    lines = ["// Generated by scripts/voices/record_lines.py. Lesson lines that have a real recording in",
             "// public/audio/lines/<voice tag>/<hash>.mp3 (hash: lib/sayHash.ts). Don't edit by hand.",
             "export const LINE_AUDIO: Readonly<Record<string, ReadonlySet<string>>> = {"]
    for tag, hashes in have.items():
        lines.append(f"  '{tag}': new Set({json.dumps(hashes)}),")
    lines.append("};")
    with open(INDEX, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    return sum(len(v) for v in have.values())


def main():
    if "--hash" in sys.argv:  # for the parity test: prints the hash of each argument
        for t in sys.argv[sys.argv.index("--hash") + 1 :]:
            print(say_hash(t))
        return
    by_tag = json.load(open(LINES, encoding="utf-8"))
    made = failed = 0
    for tag, lines in by_tag.items():
        azure_on = bool(AZURE_KEY and AZURE_REGION and tag in AZURE)
        engine = (
            "azure" if azure_on and tag in AZURE_PREFER
            else "piper" if tag in PIPER
            else "kokoro" if tag in KOKORO and KOKORO_ON
            else "supertonic" if tag in SUPERTONIC and SUPERTONIC_ON
            else "google" if tag in GOOGLE and GOOGLE_KEY
            else "azure" if azure_on
            else None
        )
        if not engine:
            print(f"{tag}: no voice here yet ({len(lines)} lines)")
            continue
        d = os.path.join(OUT, tag)
        os.makedirs(d, exist_ok=True)
        todo = [t for t in lines if not os.path.exists(os.path.join(d, say_hash(t) + ".mp3"))]
        print(f"{tag}: {len(todo)} to record of {len(lines)} ({engine})")
        if not todo:
            continue
        voice = piper_voice(PIPER[tag]) if engine == "piper" else kokoro_pipe(KOKORO[tag][0]) if engine == "kokoro" else supertonic_voice() if engine == "supertonic" else None
        for t in todo:
            mp3 = os.path.join(d, say_hash(t) + ".mp3")
            try:
                if engine == "piper":
                    piper_say(voice, t, mp3)
                elif engine == "kokoro":
                    kokoro_say(voice, KOKORO[tag][1], t, mp3)
                elif engine == "supertonic":
                    supertonic_say(voice, SUPERTONIC[tag], t, mp3)
                elif engine == "azure":
                    azure_say(AZURE[tag], t, mp3)
                else:
                    google_say(GOOGLE[tag], t, mp3)
                made += 1
            except Exception as e:  # one bad line never stops the rest
                failed += 1
                print(f"  failed: {t[:40]!r}: {e}")
                if os.path.exists(mp3):
                    os.remove(mp3)
    total = write_index()
    print(f"recorded {made}, failed {failed}, {total} recordings in the index")


if __name__ == "__main__":
    main()
