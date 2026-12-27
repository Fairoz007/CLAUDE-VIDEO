#!/usr/bin/env python3
"""Dr. Sheikh voices with Google Gemini: script .md -> voice.wav + timeline.json (time of every word) for the
episode AND its Shorts in one go.
  ~/.puppetcast/venv/bin/python dr-sheikh/tools/voice_gemini.py SCRIPT.md [--dry-run] [--tempo 1.12 --gap 0.1 --tail 1.6 --speed 1.0]
All lines of one character are one request (the narrator: two), because the free tier allows few requests a day.
Gemini gives no timings, so pocketsphinx (offline) force-aligns the known text to the audio; that also cuts the lines.
Audio is kept by its text: a re-run only asks for what changed. Key: ~/.config/story-beyond/gemini_key, never in the repo."""
import base64, hashlib, json, pathlib, re, subprocess, sys, time, urllib.request, urllib.error
import numpy as np
from concurrent.futures import ThreadPoolExecutor
from pocketsphinx import Decoder
ROOT = pathlib.Path(__file__).resolve().parents[2]; HERE = pathlib.Path(__file__).parent
V = json.loads((HERE / 'voices.json').read_text()); SR = 48000
MODELS = ['gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts']   # 3.8-flash-tts reads the style note aloud: do not use it
FX = {'stone': 'bass=g=6:f=110,aecho=0.85:0.7:70|160:0.35|0.2,volume=6dB,alimiter=limit=0.9:level=false', 'mask': 'bass=g=3:f=140,aecho=0.9:0.5:16|29:0.24|0.14', 'sky': 'bass=g=4:f=120,aecho=0.85:0.7:90|210|380:0.4|0.28|0.16'}
NAME = 'شيخ'                                                          # how Bill reads "Sheikh": the Arabic word itself
GAP, SCENE_GAP, LEAD, TAIL = 0.26, 0.9, 0.15, 2.7
SAY = {"twentyone": 'T W EH N T IY W AH N', "twentytwo": 'T W EH N T IY T UW', "twentythree": 'T W EH N T IY TH R IY', "twentyfour": 'T W EH N T IY F AO R', "twentysix": 'T W EH N T IY S IH K S', "twentyseven": 'T W EH N T IY S EH V AH N', "twentyeight": 'T W EH N T IY EY T', "twentynine": 'T W EH N T IY N AY N', "thirtyfour": 'TH ER T IY F AO R', "thirtyfive": 'TH ER T IY F AY V', "thirtysix": 'TH ER T IY S IH K S', "thirtyseven": 'TH ER T IY S EH V AH N', "thirtyeight": 'TH ER T IY EY T', "thirtynine": 'TH ER T IY N AY N', "fortyone": 'F AO R T IY W AH N', "fortytwo": 'F AO R T IY T UW', "fortythree": 'F AO R T IY TH R IY', "fortyfour": 'F AO R T IY F AO R', "fortyfive": 'F AO R T IY F AY V', "fortysix": 'F AO R T IY S IH K S', "fortyseven": 'F AO R T IY S EH V AH N', "fortyeight": 'F AO R T IY EY T', "seventyone": 'S EH V AH N T IY W AH N', "seventytwo": 'S EH V AH N T IY T UW', "seventythree": 'S EH V AH N T IY TH R IY', "seventyfour": 'S EH V AH N T IY F AO R', "seventyfive": 'S EH V AH N T IY F AY V', "seventysix": 'S EH V AH N T IY S IH K S', "seventyseven": 'S EH V AH N T IY S EH V AH N', "seventyeight": 'S EH V AH N T IY EY T', "seventynine": 'S EH V AH N T IY N AY N', "sunset's": 'S AH N S EH T S', "cockerel": 'K AA K ER AH L', "noura": 'N UH R AH', "noura's": 'N UH R AH Z', "supper's": 'S AH P ER Z', "dahna": 'D AA N AH', "biscuit's": 'B IH S K AH T S', "greatgrandmother": 'G R EY T G R AE N D M AH DH ER', "gate's": 'G EY T S', "handprints": 'HH AE N D P R IH N T S', "railing's": 'R EY L IH NG Z', "simsim's": 'S IH M S IH M Z', "queueing": 'K Y UW IH NG', "heehawed": 'HH IY HH AO D', "wriggling": 'R IH G AH L IH NG', "flicked": 'F L IH K T', "peanut's": 'P IY N AH T S', "matchstick": 'M AE CH S T IH K', "suhail": 'S UW HH EY L', "foooh": 'F UW', "aah": 'AA', "chins": 'CH IH N Z', "pinhead": 'P IH N HH EH D', "clonk": 'K L AA NG K', "headscarf": 'HH EH D S K AA R F', "burped": 'B ER P T', "hadid's": 'HH AH D IY D Z', "thumbprint": 'TH AH M P R IH N T', "motherinlaw": 'M AH DH ER IH N L AO', "windowsills": 'W IH N D OW S IH L Z', "fiftyfour": 'F IH F T IY F AO R', "fiftythree": 'F IH F T IY TH R IY', "fiftytwo": 'F IH F T IY T UW', "fortynine": 'F AO R T IY N AY N', "fiftyone": 'F IH F T IY W AH N', "fiftysix": 'F IH F T IY S IH K S', "fiftyfive": 'F IH F T IY F AY V', "talia": 'T AA L Y AH', "talia's": 'T AA L Y AH Z', "maysa's": 'M EY S AH Z', "fiftyseven": 'F IH F T IY S EH V AH N', "sews": 'S OW Z', "fiftyeight": 'F IH F T IY EY T', "fiftynine": 'F IH F T IY N AY N', "tailor's": 'T EY L ER Z', "whee": 'W IY', "sixtyeight": 'S IH K S T IY EY T', "sixtyseven": 'S IH K S T IY S EH V AH N', "sixtysix": 'S IH K S T IY S IH K S', "sixtyfive": 'S IH K S T IY F AY V', "sixtyfour": 'S IH K S T IY F AO R', "sixtythree": 'S IH K S T IY TH R IY', "sixtytwo": 'S IH K S T IY T UW', "sixtyone": 'S IH K S T IY W AH N', "sixtynine": 'S IH K S T IY N AY N', "idris": 'IH D R IY S', "maysa": 'M EY S AH', "thirtyone": 'TH ER T IY W AH N', "thirtytwo": 'TH ER T IY T UW', "thirtythree": 'TH ER T IY TH R IY', "twentyfive": 'T W EH N T IY F AY V', "fadil's": 'F AA D IY L Z', "reem": 'R IY M', "reem's": 'R IY M Z', "rami's": 'R AA M IY Z', "simsim": 'S IH M S IH M', "badsmelling": 'B AE D S M EH L IH NG', "benteared": 'B EH N T IH R D', "flatfooted": 'F L AE T F UH T IH D', "tink": 'T IH NG K', "practising": 'P R AE K T IH S IH NG', "shush": 'SH AH SH', "snored": 'S N AO R D', "shins": 'SH IH N Z', "squashes": 'S K W AA SH IH Z', "hummed": 'HH AH M D', "zahra": 'Z AA R AH', "zahra's": 'Z AA R AH Z', "salma": 'S AA L M AH', 'ninetyone': 'N AY N T IY W AH N', 'ninetytwo': 'N AY N T IY T UW', 'ninetythree': 'N AY N T IY TH R IY', 'ninetyfour': 'N AY N T IY F AO R', 'ninetyfive': 'N AY N T IY F AY V', 'ninetysix': 'N AY N T IY S IH K S', 'ninetyseven': 'N AY N T IY S EH V AH N', 'eightyone': 'EY T IY W AH N', 'eightytwo': 'EY T IY T UW', 'eightythree': 'EY T IY TH R IY', 'eightyfour': 'EY T IY F AO R', 'eightyfive': 'EY T IY F AY V', 'eightysix': 'EY T IY S IH K S', 'eightyseven': 'EY T IY S EH V AH N', 'eightyeight': 'EY T IY EY T', 'eightynine': 'EY T IY N AY N', 'headcloth': 'HH EH D K L AO TH', 'fadil': 'F AA D IY L', 'ninetyeight': 'N AY N T IY EY T', 'headcloths': 'HH EH D K L AO TH S', 'heartwell': 'HH AA R T W EH L', 'ninetynine': 'N AY N T IY N AY N', "layan's": 'L EY AA N Z', "salim's": 'S AH L IY M Z', 'salim': 'S AH L IY M', 'nabda': 'N AA B D AH', 'unpicks': 'AH N P IH K S', 'najmara': 'N AH JH M AA R AH', 'layan': 'L EY AA N', 'bilal': 'B IH L AA L', "bilal's": 'B IH L AA L Z', 'sheikh': 'SH EY K', "sheikh's": 'SH EY K S', 'unstrung': 'AH N S T R AH NG', 'dr': 'D AA K T ER', 'harun': 'HH AA R UW N', 'thurayya': 'TH UH R AY AH', 'faris': 'F AA R IH S'}
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()); spoken = lambda w: re.sub(r"[^a-z0-9']", '', w.lower()).strip("'")

def lines(md, short=None):
    out, scene = [], 0
    for tag, body in re.findall(r'```narration(?:[ \t]+([\w-]+))?\n(.*?)```', md, re.S):
        if tag != (f'short-{short}' if short else ''): continue
        scene += 1; first = True
        for l in filter(None, map(str.strip, body.splitlines())):
            pause, who = None, 'NARRATOR'
            if m := re.match(r'\{pause ([\d.]+)\}\s*', l): pause = float(m[1]); l = l[m.end():]
            if m := re.match(r'([A-Z]{3,}):\s*', l): who = m[1]; l = l[m.end():]
            out.append({'who': who, 'text': l, 'scene': scene, 'gap': pause if pause is not None else (SCENE_GAP if first and out else GAP)}); first = False
    return out

WORDS = {}
def times(f, text, ls):
    """ElevenLabs takes: the time of every word, from the recording itself or (older takes) from its forced alignment; kept beside the take."""
    j = f.with_suffix('.words.json'); toks = text.split()
    if text in WORDS and len(WORDS[text]) == len(toks): j.write_text(json.dumps(WORDS[text]))
    if not j.exists():
        mp3 = subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', str(f), '-f', 'mp3', '-'], capture_output=True, check=True).stdout; b = '----drsheikh7'
        body = (f'--{b}\r\nContent-Disposition: form-data; name="text"\r\n\r\n{text}\r\n--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n').encode() + mp3 + f'\r\n--{b}--\r\n'.encode()
        d = json.load(urllib.request.urlopen(urllib.request.Request('https://api.elevenlabs.io/v1/forced-alignment', body, {'xi-api-key': 'proxy', 'Content-Type': f'multipart/form-data; boundary={b}'}), timeout=200)); w = [[x['start'], x['end']] for x in d['words'] if x['text'].strip()]
        print(f"  {f.stem}: timed {len(w)} of {len(toks)} words, loss {d.get('loss', 0):.2f}")
        if len(w) != len(toks): return None
        j.write_text(json.dumps(w))
    it = iter(json.loads(j.read_text())); return [[t for w in l.split() for t in [next(it)] if spoken(w)] for l in ls]

def ask(text, v):
    if v.get('engine') == 'elevenlabs':                                   # the proxy adds the key; counts against the monthly characters
        r = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{v['id']}/with-timestamps?output_format=pcm_24000", json.dumps({'text': re.sub(r'\bSheikh\b', NAME, text), 'model_id': 'eleven_multilingual_v2', 'voice_settings': v['settings']}).encode(), {'xi-api-key': 'proxy', 'Content-Type': 'application/json'})
        for t in range(8):
            try:
                d = json.load(urllib.request.urlopen(r, timeout=200)); al = d['alignment']; ws, cur = [], None
                for c, p, q in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
                    if c.isspace(): cur = None
                    elif cur is None: cur = [p, q]; ws.append(cur)
                    else: cur[1] = q
                WORDS[text] = ws; return base64.b64decode(d['audio_base64']), f'ElevenLabs, {len(text)} characters'
            except urllib.error.HTTPError as e:
                if e.code == 429: time.sleep(8); continue                      # two at a time on the free plan
                sys.exit(f'ElevenLabs HTTP {e.code}: {e.read().decode()[:300]}')
        sys.exit('ElevenLabs stayed busy')
    key = (pathlib.Path.home() / '.config/story-beyond/gemini_key').read_text().strip()
    body = json.dumps({'contents': [{'role': 'user', 'parts': [{'text': f"Say {v['style']}:\n{text}"}]}],
        'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': v['voice']}}}}}).encode()
    for m in MODELS:
        for t in range(3):
            try:
                r = urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', body, {'x-goog-api-key': key, 'Content-Type': 'application/json'}), timeout=400)
                p = json.load(r)['candidates'][0]['content']['parts']; return base64.b64decode(''.join(x['inlineData']['data'] for x in p[:1])), m
            except urllib.error.HTTPError as e:
                msg = e.read().decode()[:260]; print(f'  {m}: HTTP {e.code} {msg if e.code != 429 else "limit"}')
                if e.code in (400, 403, 404) or 'PerDay' in msg: break
                time.sleep(25)
            except (KeyError, IndexError, TimeoutError) as e: print('  ', m, 'empty', e); time.sleep(5)
    sys.exit('no Gemini model answered (daily limit?): run again later, finished audio is kept')

def heard(raw24, text):
    """What a listener hears, against the text: extra or missing words fail the take (a style note read aloud, a lost line)."""
    wav = subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-ar', '16000', '-f', 'wav', '-'], input=raw24, capture_output=True, check=True).stdout
    key = (pathlib.Path.home() / '.config/story-beyond/gemini_key').read_text().strip()
    body = json.dumps({'contents': [{'parts': [{'text': 'Transcribe every spoken word exactly, from the very first second. Words only.'}, {'inlineData': {'mimeType': 'audio/wav', 'data': base64.b64encode(wav).decode()}}]}]}).encode()
    for m in ('gemini-3.1-flash-lite', 'gemini-3.5-flash', 'gemini-3.1-flash-lite'):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', body, {'x-goog-api-key': key, 'Content-Type': 'application/json'}), timeout=60))
            got = r['candidates'][0]['content']['parts'][0]['text'].split(); n = len(text.split()); ok = abs(len(got) - n) <= max(1, 0.06 * n)
            print(f"  heard {len(got)} of {n} words {'ok' if ok else 'WRONG: ' + ' '.join(got)[:160]}"); return ok
        except Exception as e: print('  transcript', m, str(e)[:80]); time.sleep(3)
    sys.exit('could not check the audio by transcript: run again')

def align(raw24, ls):
    """[[(start, end) per word] per line] by forced alignment of the whole request."""
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-ar', '16000', '-f', 's16le', '-'], input=raw24, capture_output=True, check=True).stdout, '<i2')
    d = Decoder(lm=None, beam=1e-80, wbeam=1e-60, pbeam=1e-80, loglevel='FATAL')
    ws = [[x for x in (spoken(w) for w in l.split()) if x] for l in ls]
    for w in {x for l in ws for x in l}:
        if w in SAY: d.add_word(w, SAY[w], True) if d.lookup_word(w) is None else None
        if d.lookup_word(w) is None: sys.exit(f'add a pronunciation for "{w}" to SAY')
    d.set_align_text(' '.join(x for l in ws for x in l)); d.start_utt(); d.process_raw(a.tobytes(), full_utt=True); d.end_utt()
    seg = [(re.sub(r'\(\d+\)$', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in (d.seg() or []) if not s.word.startswith(('<', '[', '+'))]
    flat = [x for l in ws for x in l]
    if [s[0] for s in seg] == flat[:-1] and seg:                             # the aligner can stop before a short last word: take it from the sound
        z = seg[-1][2]; e = [z + i / 100 for i in range(int((len(a) / 16000 - z) * 100)) if np.abs(a[int((z + i / 100) * 16000):][:160].astype('f4')).mean() > 500]
        if e and 0.1 < e[-1] - e[0] < 1.2: seg.append((flat[-1], e[0], e[-1] + 0.01))
    if [s[0] for s in seg] != flat: return by_line(d, a, ws)
    it = iter(seg); return [[next(it)[1:] for _ in l] for l in ws]

def pieces(a, cuts):
    """What is said between two pauses, for every piece (Gemini text model, its own daily limit)."""
    key = (pathlib.Path.home() / '.config/story-beyond/gemini_key').read_text().strip()
    keep = ROOT / 'voice' / 'heard'; keep.mkdir(parents=True, exist_ok=True)      # kept by sound: about 15 requests a minute are free
    def one(c):
        memo = keep / hashlib.sha1(a[c[0] * 160:c[1] * 160].tobytes()).hexdigest()[:16]
        if memo.exists(): return memo.read_text()
        wav = subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '16000', '-ac', '1', '-i', '-', '-f', 'wav', '-'], input=a[c[0] * 160:c[1] * 160].tobytes(), capture_output=True, check=True).stdout
        body = json.dumps({'contents': [{'parts': [{'text': 'Transcribe every spoken word exactly. Words only, numbers as words.'}, {'inlineData': {'mimeType': 'audio/wav', 'data': base64.b64encode(wav).decode()}}]}], 'generationConfig': {'temperature': 0}}).encode()
        for t in range(6):
            try: got = norm(json.load(urllib.request.urlopen(urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent', body, {'x-goog-api-key': key, 'Content-Type': 'application/json'}), timeout=60))['candidates'][0]['content']['parts'][0].get('text', '')); memo.write_text(got); return got
            except KeyError: return ''
            except Exception as x: print('  ', str(x)[:60]) if t > 2 else None; time.sleep(8 + 8 * t)
        sys.exit('could not listen to the pieces of the take: run again')
    return list(ThreadPoolExecutor(2).map(one, cuts))

def by_line(d, a, ws):
    """A long lively take can lose the aligner: listen to it pause by pause, match the pieces to the lines, then time each line alone."""
    from difflib import SequenceMatcher
    n = len(a) // 160; e = np.abs(a[:n * 160].astype('f4')).reshape(-1, 160).mean(1); loud = e > max(60, 0.03 * np.percentile(e, 95))
    P, i = [0], 0
    while i < n:
        if loud[i]: i += 1; continue
        j = i
        while j < n and not loud[j]: j += 1
        if j - i >= 14 and i > 0 and j < n: P.append((i + j) // 2)
        i = j
    P.append(n); txt = pieces(a, list(zip(P, P[1:]))); want = [''.join(map(norm, l)) for l in ws]
    miss = lambda x, y: max(len(x), len(y)) - sum(m.size for m in SequenceMatcher(None, x, y, False).get_matching_blocks())
    best = {0: (0, [])}
    for k in range(len(ws)):
        nxt = {}
        for p, (c, path) in best.items():
            for q in range(p + 1, min(p + 9, len(P))):
                v = c + miss(''.join(txt[p:q]), want[k])
                if q not in nxt or v < nxt[q][0]: nxt[q] = (v, path + [(p, q)])
        best = nxt
    if len(P) - 1 not in best: return None
    out, bad = [], 0
    for l, w0, (p, q) in zip(ws, want, best[len(P) - 1][1]):
        got = ''.join(txt[p:q]); m = miss(got, w0)
        if m > max(4, 0.25 * len(w0)): print('  line not clean:', ' '.join(l), '| heard:', got); bad += 1
        d.set_align_text(' '.join(l)); d.start_utt(); d.process_raw(a[P[p] * 160:P[q] * 160].tobytes(), full_utt=True); d.end_utt()
        w = [(re.sub(r'\(\d+\)$', '', s.word), s.start_frame, s.end_frame + 1) for s in (d.seg() or []) if not s.word.startswith(('<', '[', '+'))]
        on = np.nonzero(loud[P[p]:P[q]])[0]
        if [s[0] for s in w] != l or w[0][1] > on[0] + 40 or w[-1][2] < on[-1] - 40:       # too lively for the aligner: share the sound out by word length
            c = np.cumsum([0] + [len(x) + 1 for x in l]); at = lambda z: int(on[min(len(on) - 1, int(z / c[-1] * len(on)))])
            w = [(x, at(c[i]), at(c[i + 1]) + 1) for i, x in enumerate(l)]
        out.append([((P[p] + s[1]) / 100, (P[p] + s[2]) / 100) for s in w])
    return None if bad else out

def tight(raw, k):
    """--tempo k: shorten the pauses and speak k times faster (trailers and Shorts); pitch stays."""
    return raw if k == 1 else subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', f'silenceremove=stop_periods=-1:stop_duration=0.14:stop_silence=0.14:stop_threshold=-40dB,atempo={k}', '-ar', '24000', '-f', 's16le', '-'], input=raw, capture_output=True, check=True).stdout

def main():
    opt = lambda n, d: float(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
    tempo, gap0 = opt('--tempo', 1), opt('--gap', GAP)
    if '--speed' in sys.argv: V['NARRATOR']['settings']['speed'] = opt('--speed', 1)      # trailers only; episodes keep the chosen slow reading
    md = pathlib.Path(sys.argv[1]); src = md.read_text(); sets = {None: lines(src)}
    for s in re.findall(r'```narration short-(\w)', src): sets[s] = lines(src, s)
    D = ROOT / 'voice' / f'dr-sheikh-{md.stem}'; cache = D / 'gemini'; cache.mkdir(parents=True, exist_ok=True)
    by = {}
    for L in sets.values():
        for x in L: by.setdefault(x['who'], []).append(x)
    req = []
    for who, xs in by.items():
        n = max(1, -(-sum(len(x['text'].split()) for x in xs) // 460)); per = -(-len(xs) // n)
        req += [(who, xs[i:i + per]) for i in range(0, len(xs), per)]
    print(len(req), 'requests:', [(w, sum(len(x['text'].split()) for x in xs)) for w, xs in req])
    if '--dry-run' in sys.argv: return
    def first(r):                                                          # record and check all characters side by side
        v = V[r[0]]; text = '\n\n'.join(x['text'] for x in r[1]); f = cache / (hashlib.sha1(json.dumps([v['voice'], v['style'], text] + ([v['settings'], NAME if 'Sheikh' in text else ''] if 'settings' in v else [])).encode()).hexdigest()[:14] + '.pcm')
        if not f.exists(): b, m = ask(text, v); f.write_bytes(b); print(f'  {r[0]}: {len(b) / 48000:.1f} s from {m}')
        if v.get('engine') == 'elevenlabs' and tempo == 1 and times(f, text, [x['text'] for x in r[1]]): f.with_suffix('.ok').touch(); return
        if not f.with_suffix('.ok').exists() and heard(f.read_bytes(), text): f.with_suffix('.ok').touch()
    draft = '--draft' in sys.argv                                         # draw before all voices exist: a missing take becomes silence with guessed word times
    if '--cast' in sys.argv: list(map(first, [r for r in req if V[r[0]].get('engine') != 'elevenlabs'])); return    # only the Gemini characters, one by one
    if '--narrator' in sys.argv: list(map(first, [r for r in req if r[0] == 'NARRATOR'])); return      # only the approved narrator, before the cast is chosen
    if not draft: list(ThreadPoolExecutor(2).map(first, req))
    for who, xs in req:
        v = V[who]; text = '\n\n'.join(x['text'] for x in xs); f = cache / (hashlib.sha1(json.dumps([v['voice'], v['style'], text] + ([v['settings'], NAME if 'Sheikh' in text else ''] if 'settings' in v else [])).encode()).hexdigest()[:14] + '.pcm')
        if draft and not f.with_suffix('.ok').exists():
            t0, T = 0.1, []
            for x in xs:
                T.append([]);
                for w in x['text'].split():
                    if spoken(w): T[-1].append((t0, t0 + 0.3)); t0 += 0.38
                t0 += 0.5
            raw = b'\0' * (int(t0 * 24000) * 2); print('  DRAFT, no voice yet:', who)
        else: T = None
        if not T and v.get('engine') == 'elevenlabs' and tempo == 1 and f.exists(): raw = f.read_bytes(); T = times(f, text, [x['text'] for x in xs])
        for t in range(0 if T else 2):
            if not f.exists(): b, m = ask(text, v); f.write_bytes(b); print(f'  {who}: {len(b) / 48000:.1f} s from {m}')
            raw = tight(f.read_bytes(), tempo); ok = f.with_suffix('.ok').exists() or heard(raw, text); T = align(raw, [x['text'] for x in xs]) if ok else None
            if T: f.with_suffix('.ok').touch(); break
            print(f'  {who}: audio does not match the text, asking again'); f.with_suffix('.ok').unlink(missing_ok=True); f.rename(f.with_suffix(f'.bad{t}'))
        if not T: sys.exit(f'{who}: could not align')
        pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', ('loudnorm=I=-18:TP=-2,' if any(raw[:200000]) else '') + FX.get(v.get('fx'), 'anull'), '-ar', '48000', '-ac', '1', '-f', 's16le', '-'], input=raw, capture_output=True, check=True).stdout, '<i2').astype('f4')
        total = len(raw) / 48000
        for i, (x, tt) in enumerate(zip(xs, T)):
            lo = (T[i - 1][-1][1] + tt[0][0]) / 2 if i else 0; hi = (tt[-1][1] + T[i + 1][0][0]) / 2 if i + 1 < len(xs) else total
            a, z = max(lo, tt[0][0] - 0.07), min(hi, tt[-1][1] + 0.25); s = pcm[int(a * SR):int(z * SR)].copy(); k = int(0.015 * SR); s[:k] *= np.linspace(0, 1, k); s[-k * 2:] *= np.linspace(1, 0, k * 2)
            x['pcm'], x['t'] = s, [(p - a, q - a) for p, q in tt]
    for s, L in sets.items():
        out = D if s is None else D.with_name(D.name + f'-short-{s}'); out.mkdir(exist_ok=True); t, parts, ch = 0.0, [], []
        for i, x in enumerate(L):
            g = np.zeros(int((LEAD if i == 0 else gap0 if x['gap'] == GAP else x['gap']) * SR), 'f4'); ch += [g, x['pcm']]; t += len(g) / SR
            toks = [w for w in x['text'].split() if norm(w)]
            ws = [{'w': norm(w), 't': w, 's': round(p + t, 3), 'e': round(q + t, 3)} for w, (p, q) in zip(toks, x['t'])]
            parts.append({'n': i + 1, 'who': x['who'], 'scene': x['scene'], 'start': ws[0]['s'], 'dur': round(ws[-1]['e'] - ws[0]['s'], 3), 'words': ws}); t += len(x['pcm']) / SR
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', str(out / 'voice.wav')], input=np.concatenate(ch).clip(-32767, 32767).astype('<i2').tobytes(), check=True)
        tail = opt('--tail', TAIL) if s is None else 0.9
        (out / 'timeline.json').write_text(json.dumps({'fps': 30, 'intro': 0.0, 'end': round(t + tail, 3), 'estimated': False, 'parts': parts}, indent=1)); print(f'{out.name}: {len(parts)} lines, {t + tail:.1f} s')
main()
