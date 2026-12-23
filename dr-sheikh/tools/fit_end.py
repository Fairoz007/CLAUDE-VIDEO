#!/usr/bin/env python3
"""fit_end.py 005 ...: the last sound bed and score part end with the real voice, not with the draft's length (run after the voice, before music.py and mix.py)."""
import glob,json,pathlib,sys
R=pathlib.Path(__file__).resolve().parents[2]
for e in sys.argv[1:]:
    end=round(json.load(open(glob.glob(str(R/f'voice/dr-sheikh-ep{e}-*/timeline.json'))[0]))['end']-0.8,1); f=R/f'dr-sheikh/last-heartbeat/episodes/ep{e}/project.json'; p=json.loads(f.read_text()); n=0
    def fix(x):
        global n
        if isinstance(x,float) and x>300: n+=1; return end
        return x
    for b in p['beds']: b['to']=fix(b['to'])
    for k in ('calm','quiet'): p['score'][k]=[[fix(y) for y in r] for r in p['score'].get(k,[])]
    f.write_text(json.dumps(p,indent=1)); print(e,n,'ends set to',end)
