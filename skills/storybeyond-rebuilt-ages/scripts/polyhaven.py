import json,os,sys,requests
H={"User-Agent":"story-video-builder/1.0"}
def J(u): r=requests.get(u,headers=H,timeout=60); r.raise_for_status(); return r.json()
def get(u,dst):
    os.makedirs(os.path.dirname(dst),exist_ok=True); r=requests.get(u,headers=H,timeout=300); r.raise_for_status(); open(dst,'wb').write(r.content); return len(r.content)
cmd=sys.argv[1]
if cmd=="list":
    d=J(f"https://api.polyhaven.com/assets?t={sys.argv[2]}"); print([k for k in d if any(w in k for w in sys.argv[3].split(','))])
elif cmd=="hdri":
    f=J(f"https://api.polyhaven.com/files/{sys.argv[2]}"); print(get(f['hdri']['1k']['hdr']['url'],f"assets/hdri/{sys.argv[2]}.hdr"))
elif cmd=="tex":
    i=sys.argv[2]; f=J(f"https://api.polyhaven.com/files/{i}")
    for m in ["Diffuse","nor_gl","Rough"]:
        if m in f: print(i,m,get(f[m]['1k']['jpg']['url'],f"assets/tex/{i}_{m}.jpg"))
elif cmd=="model":
    i=sys.argv[2]; f=J(f"https://api.polyhaven.com/files/{i}"); g=f['gltf']['1k']['gltf']
    print(i,get(g['url'],f"assets/models/{i}/{i}.gltf"))
    for p,v in g.get('include',{}).items(): get(v['url'],f"assets/models/{i}/{p}")
elif cmd=="info":
    d=J(f"https://api.polyhaven.com/info/{sys.argv[2]}"); print(sys.argv[2], list(d.get('authors',{}).keys()))
