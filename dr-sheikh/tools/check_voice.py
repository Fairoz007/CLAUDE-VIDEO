#!/usr/bin/env python3
"""check_voice.py 005 ...: listens to the finished voice.wav and prints every place where the words differ from the timeline."""
import sys,json,glob,re,base64,subprocess,time,difflib,pathlib,urllib.request
from concurrent.futures import ThreadPoolExecutor
R=pathlib.Path(__file__).resolve().parents[2]
n=lambda s:re.sub(r"[^a-z0-9 ]",'',s.lower().replace('-',' ').replace('dr.','doctor').replace('dr ','doctor ')).split()
def scribe(d):
    """the whole finished track, heard once by ElevenLabs (about 200 credits an episode); kept in heard.json until the voice changes"""
    j=d/'heard.json'
    if not j.exists() or j.stat().st_mtime<(d/'voice.wav').stat().st_mtime:
        m=subprocess.run(['ffmpeg','-v','error','-i',str(d/'voice.wav'),'-ac','1','-b:a','96k','-f','mp3','-'],capture_output=True,check=True).stdout; b='----drsheikh7'
        f=lambda k,v:f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'
        body=(f('model_id','scribe_v1')+f('language_code','en')+f('tag_audio_events','false')+f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n').encode()+m+f'\r\n--{b}--\r\n'.encode()
        j.write_bytes(urllib.request.urlopen(urllib.request.Request('https://api.elevenlabs.io/v1/speech-to-text',body,{'xi-api-key':'proxy','Content-Type':f'multipart/form-data; boundary={b}'}),timeout=600).read())
    return [w for w in json.loads(j.read_text())['words'] if w['type']=='word']
for e in sys.argv[1:]:
    d=pathlib.Path(glob.glob(str(R/f'voice/dr-sheikh-ep{e}-*[!A-Z]'))[0]); P=json.load(open(d/'timeline.json'))['parts']; H=scribe(d); G=[[]]
    for p in P:
        if G[-1] and p['start']+p['dur']-G[-1][0]['start']>25: G.append([])
        G[-1].append(p)
    def one(g):
        A=n(' '.join(w['t'] for p in g for w in p['words'])); B=n(' '.join(w['text'] for w in H if g[0]['start']-.25<=(w['start']+w['end'])/2<g[-1]['start']+g[-1]['dur']+.25)); s=difflib.SequenceMatcher(None,A,B,False)
        return [f"{e} lines {g[0]['n']}-{g[-1]['n']}: {' '.join(A[i:j])!r} heard {' '.join(B[k:l])!r}" for o,i,j,k,l in s.get_opcodes() if o!='equal' and ''.join(A[i:j])!=''.join(B[k:l])]
    bad=0
    with ThreadPoolExecutor(3) as x:
        for r in x.map(one,G):
            for l in r: print(l,flush=True); bad+=1
    print(e,len(G),'pieces,',bad,'differences',flush=True)
