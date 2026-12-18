#!/usr/bin/env python3
"""Shot plan for one long video.

  python3 tools/plan.py SCRIPT.md            # uses voice/<stem>/timeline.json

1. shots/<stem>.json  (cached) : shots anchored to sentences, written ONCE by a Gemini text model from the
   script's visual notes and a fixed menu. 1 Gemini request per video. Re-timing after a new voice is free.
   Edit this file by hand if a shot is wrong, then re-run: it is never overwritten unless --replan.
2. studio/public/<stem>/plan.json : the same shots in seconds, ready for Remotion.
"""
import argparse, json, pathlib, re, sys, random
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from gemini_tts import call, scenes_of  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
TEXT_MODELS = ["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.6-flash", "gemini-3-flash-preview", "gemini-3.5-flash", "gemini-flash-latest", "gemini-3.5-flash-lite"]

MENU = {
    "set": ["map", "city", "desert", "room", "council", "sea", "palace", "title"],
    "light": ["day", "golden", "dawn", "night", "smoke"],
    "cam": ["push", "pull", "orbit", "pan", "crane", "track", "aerial"],
    "fx": ["tanks", "convoy", "helis", "jets", "fires", "smoke", "flags", "ships", "oilslick", "firefighters", "wells", "flashes", "barbed", "shutters"],
    "props": ["towers", "mosque", "palms", "sign_border", "documents", "radio", "map_wall", "noroad"],
    "role": ["man", "man_red", "woman", "kid", "elder", "soldier", "officer", "diplomat", "worker", "nurse"],
    "act": ["stand", "talk", "walk", "run", "cheer", "point", "worried", "wave", "sit"],
    "face": ["neutral", "happy", "worried", "surprised", "stern", "sad"],
    "flag": ["kuwait", "oman", "saudi", "uae", "qatar", "bahrain", "plain"],
}

GUIDE = """You are the shot planner for a cartoon 3D history video (2D bean-head characters in a colourful low-poly 3D world).
Plan shots for the narration below. Output JSON only: {"shots":[...]}. Each shot:
{"scene":int,"start":int (sentence number in that scene where the shot starts),"set":..,"light":..,"cam":..,
 "cast":[{"role":..,"act":..,"face":..,"x":-4..4,"z":-1..5,"flag":..}], "crowd":0-20, "fx":[..], "props":[..],
 "map":{"focus":[lon,lat],"span":degrees 9-40,"highlight":[ISO3],"red":[ISO3],"dim":[ISO3],
        "arrows":[{"from":[lon,lat],"to":[lon,lat],"color":"#c0392b"}],"pins":[{"at":[lon,lat],"label":"Arabic"}]},
 "card":{"date":"Arabic date text","title":"2-5 Arabic words","sub":"optional short Arabic line","pos":"top|center|bottom"}}
Rules:
- Every scene starts with a shot at start=1. Add a new shot every 1-2 sentences (about every 5-9 seconds); never leave >2 sentences without a new shot.
- Only use values from MENU. "map" shots need "map" with accurate real coordinates; others need no "map".
- Use maps for geography, borders, routes, numbers on territory; use sets with characters for people and events.
- Faces must match the moment: worried/sad/stern/surprised during war, crisis, siege, death or loss; happy only for celebrations, liberation, achievements.
- Characters: ordinary Gulf people (man, man_red, woman, kid, elder), soldiers/officers as generic uniforms, diplomats in suits.
  NEVER depict real leaders' faces: show them as a 'diplomat'/'officer'/'man' seen briefly, or use a map/room without them.
- Holy places (the Kaaba, the Grand Mosque, the Prophet's Mosque, Al-Aqsa): never depict their interior or people inside; use maps, date cards, a generic city skyline at dawn/night, or a council/room set for official reactions.
- No gore, no weapons firing at people, no bodies. War = tanks driving, smoke, maps, worried faces.
- Cards NEVER quote anyone and never show text marked uncertain; use neutral labels (names, places, numbers).
- Cards: date chips when a date is spoken; short Arabic titles for key numbers or names. At most one card every 2-3 shots. No subtitles.
- Respect each scene's visual notes. Vary sets and camera moves; avoid the same set+cam twice in a row.
- x/z: characters near camera have z 2-5; keep 1-4 main characters; use crowd for groups.
- The first shot of the video is a hook: dramatic light (dawn/night), a date card.
"""


def scene_notes(md):
    notes = []
    for m in re.finditer(r"```narration\n.*?```\s*\n(- \*\*Visuals:\*\*.*?)(?:\n- \*\*Length|\n###|\Z)", md, re.S):
        notes.append(re.sub(r"\s+", " ", m.group(1)).replace("- **Visuals:** ", ""))
    return notes


def clean(shot, scenes):
    s = {k: v for k, v in shot.items() if v not in (None, [], {}, "")}
    s["scene"] = max(1, min(len(scenes), int(s.get("scene", 1))))
    s["start"] = max(1, min(len(scenes[s["scene"] - 1]), int(s.get("start", 1))))
    for k in ("set", "light", "cam"):
        if k in s and s[k] not in MENU[k]:
            s.pop(k)
    s.setdefault("set", "city")
    for k in ("fx", "props"):
        if k in s:
            s[k] = [x for x in s[k] if x in MENU[k]]
    if "cast" in s:
        cast = []
        for c in s["cast"][:5]:
            if c.get("role") not in MENU["role"]:
                continue
            c = {k: v for k, v in c.items() if k in ("role", "act", "face", "x", "z", "flag")}
            for k in ("act", "face", "flag"):
                if k in c and c[k] not in MENU[k]:
                    c.pop(k)
            cast.append(c)
        s["cast"] = cast
    if s["set"] == "map" and not s.get("map", {}).get("focus"):
        s["map"] = {"focus": [47.5, 29.3], "span": 14}
    if s["set"] != "map":
        s.pop("map", None)
    return s


def make_shots(md, scenes):
    notes = scene_notes(md)
    lines = []
    for i, sents in enumerate(scenes, 1):
        lines.append(f"\n## Scene {i}\nVisual notes: {notes[i-1] if i-1 < len(notes) else ''}")
        lines += [f"{i}.{k} {s}" for k, s in enumerate(sents, 1)]
    n_sent = sum(len(s) for s in scenes)
    need = f"\nYou MUST output at least {int(n_sent / 1.5)} shots in total (about {n_sent} sentences). Count them.\n"
    if "Content sheet #:** fiction" in md:  # fictional family drama: people and places, not maps
        need += ("\nTHIS IS A FICTIONAL MODERN FAMILY DRAMA (invented characters): use mostly 'room' (home, office) and 'city' (streets, cafes, "
                 "night) sets, sometimes 'council' (family majlis) or 'palace' (a wedding hall); at most 3 'map' shots in the whole video and only "
                 "when a city is named; no 'desert', 'sea' or 'title' unless the story goes there. Cast: the couple as 'man'/'woman' with "
                 "faces matching the emotion (worried, sad, stern, surprised; happy only in good moments), parents as 'elder', children as 'kid'. "
                 "Never show intimacy: two people may stand or sit apart and talk. Cards: short neutral Arabic titles (place, time like 'بعد شهرين').\n")
    prompt = GUIDE + need + "\nMENU = " + json.dumps(MENU) + "\n\nNARRATION (scene.sentence):" + "\n".join(lines)
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.6, "maxOutputTokens": 60000}}
    _, parts = call(TEXT_MODELS, body, "plan")
    raw = "".join(p.get("text", "") for p in parts)
    shots = json.loads(raw)["shots"]
    return [clean(s, scenes) for s in shots]


def fallback(scenes):
    out, r = [], random.Random(7)
    sets = ["map", "city", "desert", "room", "city", "map"]
    for i, sents in enumerate(scenes, 1):
        for k in range(1, len(sents) + 1, 2):
            st = sets[(i + k) % len(sets)]
            sh = {"scene": i, "start": k, "set": st, "light": "day"}
            if st == "map":
                sh["map"] = {"focus": [47.5, 29.3], "span": 14}
            else:
                sh["cast"] = [{"role": r.choice(["man", "man_red", "woman"]), "act": "talk"}]
            out.append(sh)
    return out


def timed(shots, tl, scenes):
    sent = {(s["scene"], s["i"]): s for s in tl["sentences"]}
    sp = {s["scene"]: s for s in tl["scenes"]}
    shots = sorted({(s["scene"], s["start"]): s for s in shots}.values(), key=lambda s: (s["scene"], s["start"]))
    # make sure every scene has a shot at sentence 1
    for i in range(1, len(scenes) + 1):
        if not any(s["scene"] == i and s["start"] == 1 for s in shots):
            first = next((s for s in shots if s["scene"] == i), None)
            if first:
                first["start"] = 1
            else:
                shots.append({"scene": i, "start": 1, "set": "city"})
    shots.sort(key=lambda s: (s["scene"], s["start"]))
    out = []
    for n, s in enumerate(shots):
        a = sp[s["scene"]]["s"] if s["start"] == 1 else sent[(s["scene"], s["start"])]["s"] - 0.15
        if n + 1 < len(shots):
            nx = shots[n + 1]
            b = sp[nx["scene"]]["s"] if nx["start"] == 1 else sent[(nx["scene"], nx["start"])]["s"] - 0.15
        else:
            b = tl["duration"] + 1.5
        if s["scene"] == 1 and s["start"] == 1:
            a = 0.0
        base = {k: v for k, v in s.items() if k not in ("scene", "start")}
        if base.get("card") and out and any("card" in o for o in out[-2:]) and not base["card"].get("date"):
            base.pop("card")  # at most one card every ~3 shots unless a date is spoken
        base["seed"] = n * 7 + 3
        # split long shots so nothing holds longer than ~9 s
        parts = max(1, round((b - a) / 8.5))
        for j in range(parts):
            x = dict(base, **{"from": round(a + (b - a) * j / parts, 3), "to": round(a + (b - a) * (j + 1) / parts, 3)})
            if j:
                x["seed"] = base["seed"] + j * 101
                x["cam"] = ["orbit", "push", "pan", "crane"][(n + j) % 4] if x["set"] != "map" else "push"
                x.pop("card", None)
                if x["set"] == "map" and x.get("map"):
                    m = dict(x["map"]); m["span"] = max(4, m.get("span", 14) * 0.8); m["arrows"] = []; x["map"] = m
            out.append(x)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script"); ap.add_argument("--replan", action="store_true"); ap.add_argument("--audio", default="mix.wav")
    a = ap.parse_args()
    sp = pathlib.Path(a.script); stem = sp.stem
    md = sp.read_text(encoding="utf-8"); scenes = scenes_of(md)
    tl = json.loads((ROOT / "voice" / stem / "timeline.json").read_text(encoding="utf-8"))
    shots_p = ROOT / "shots" / f"{stem}.json"; shots_p.parent.mkdir(exist_ok=True)
    if shots_p.exists() and not a.replan:
        shots = json.loads(shots_p.read_text(encoding="utf-8"))
    else:
        try:
            shots = make_shots(md, scenes)
        except (SystemExit, Exception) as e:  # keep going with a plain plan
            print(f"planner failed ({e}); using fallback plan", file=sys.stderr); shots = fallback(scenes)
        shots_p.write_text(json.dumps(shots, ensure_ascii=False, indent=1), encoding="utf-8")
    title = re.search(r"^# (.+)$", md, re.M).group(1).strip()
    plan = {"id": stem, "title": title, "fps": 30, "duration": round(tl["duration"] + 1.5, 2), "audio": f"{stem}/{a.audio}",
            "scenes": [{"from": s["s"], "to": s["e"], "title": str(s["scene"])} for s in tl["scenes"]],
            "shots": timed(shots, tl, scenes)}
    out = ROOT / "studio" / "public" / stem; out.mkdir(parents=True, exist_ok=True)
    (out / "plan.json").write_text(json.dumps({"plan": plan}, ensure_ascii=False), encoding="utf-8")
    sets = {}
    for s in plan["shots"]:
        sets[s["set"]] = sets.get(s["set"], 0) + 1
    print(f"{len(plan['shots'])} shots, {plan['duration']/60:.1f} min, sets {sets} -> {out/'plan.json'}")


if __name__ == "__main__":
    main()
