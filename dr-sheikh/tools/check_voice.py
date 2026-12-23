#!/usr/bin/env python3
"""check_voice.py 005 ...: listens to the finished voice.wav in ~25 s pieces and prints every place where the words differ from the timeline."""
import sys,json,glob,re,base64,subprocess,time,difflib,pathlib,urllib.request
from concurrent.futures import ThreadPoolExecutor
R=pathlib.Path(__file__).resolve().parents[2]; key=(pathlib.Path.home()/'.config/story-beyond/gemini_key').read_text().strip()
n=lambda s:re.sub(r"[^a-z0-9 ]",'',s.lower().replace('-',' ').replace('dr.','doctor').replace('dr ','doctor ')).split()
def hear(d,a,b):
    w=subprocess.run(['ffmpeg','-v','error','-ss',str(max(0,a-.1)),'-t',str(b-a+.3),'-i',str(d/'voice.wav'),'-ar','16000','-ac','1','-f','wav','-'],capture_output=True).stdout
    body=json.dumps({'contents':[{'parts':[{'text':'Transcribe every spoken word exactly. Words only, numbers as words.'},{'inlineData':{'mimeType':'audio/wav','data':base64.b64encode(w).decode()}}]}]}).encode()
    for _ in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent',body,{'x-goog-api-key':key,'Content-Type':'application/json'}),timeout=40))['candidates'][0]['content']['parts'][0]['text']
        except Exception: time.sleep(13)
    return '??'
for e in sys.argv[1:]:
    d=pathlib.Path(glob.glob(str(R/f'voice/dr-sheikh-ep{e}-*[!A-Z]'))[0]); P=json.load(open(d/'timeline.json'))['parts']; G=[[]]
    for p in P:
        if G[-1] and p['start']+p['dur']-G[-1][0]['start']>25: G.append([])
        G[-1].append(p)
    def one(g):
        A=n(' '.join(w['t'] for p in g for w in p['words'])); B=n(hear(d,g[0]['start'],g[-1]['start']+g[-1]['dur'])); s=difflib.SequenceMatcher(None,A,B,False)
        return [f"{e} lines {g[0]['n']}-{g[-1]['n']}: {' '.join(A[i:j])!r} heard {' '.join(B[k:l])!r}" for o,i,j,k,l in s.get_opcodes() if o!='equal' and ''.join(A[i:j])!=''.join(B[k:l])]
    bad=0
    with ThreadPoolExecutor(3) as x:
        for r in x.map(one,G):
            for l in r: print(l,flush=True); bad+=1
    print(e,len(G),'pieces,',bad,'differences',flush=True)
