"""checkscript.py SCRIPT...: narrator characters (what ElevenLabs counts), words, speakers without a voice, words the aligner does not know."""
import re, sys, json, pathlib
from pocketsphinx import Decoder
H = pathlib.Path(__file__).parent; V = json.loads((H / 'voices.json').read_text()); src = (H / 'voice_gemini.py').read_text(); d = Decoder(lm=None, loglevel='FATAL')
for f in sys.argv[1:]:
    L = [l for b in re.findall(r'```narration\n(.*?)```', open(f).read(), re.S) for l in b.splitlines() if l]; n = [l for l in L if not re.match(r'[A-Z]{3,}: ', l)]
    W = {re.sub(r"[^a-z0-9']", '', w.lower()).strip("'") for l in L for w in re.sub(r'^[A-Z]{3,}: ', '', l).split()}
    print(pathlib.Path(f).stem, len(L), 'lines, words', sum(len(l.split()) for l in L), 'narrator characters', sum(map(len, n)) + 2 * len(n), 'no voice:', {m[1] for l in L if (m := re.match(r'([A-Z]{3,}): ', l)) and m[1] not in V}, 'unknown:', sorted(w for w in W if w and d.lookup_word(w) is None and f"'{w}'" not in src and f'"{w}"' not in src))
