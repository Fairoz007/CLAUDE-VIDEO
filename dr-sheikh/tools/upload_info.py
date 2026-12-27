#!/usr/bin/env python3
"""One plain text file per episode with everything for the upload: hook-first title, description with timeline,
tags, pinned comment, thumbnail prompt, and the same for each of the 12 Shorts (based on the YouTube Studio advice of
2026-12-25: hook first, strong first seconds, every Short points to its episode).
  python3 dr-sheikh/tools/upload_info.py 1 2 3 ...   -> dr-sheikh/last-heartbeat/publish/upload-info-epNNN.txt"""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parents[1]; PUB = R / 'last-heartbeat/publish'; EPS = R / 'last-heartbeat/episodes'
LOOK = {'Dr. Sheikh': 'a tall thin masked doctor-king: pale palm-leaf mask with blue shell chevrons, indigo robes, sand-coloured headcloth, leather bag, white shell horn',
        'Layan': 'a 12-year-old girl with short curly hair, orange dress, teal sash, barefoot, a shell on a cord',
        'Captain Salim': 'a wide old captain with a huge white moustache, red cap, brown coat and red sash',
        'Queen Maysa': 'a proud queen in white and rose-pink robes with a silver crown-veil and a silver staff',
        'Noura': 'a gentle woman with a yellow shawl, silver in her hair, soft golden light in her hands',
        'the Echo': 'a faceless figure of flowing grey sand',
        'Simsim': 'a proud camel with long eyelashes, one bent ear and a fine red saddle',
        'Fadil': 'a round young baker in white with glowing warm hands', 'Zahra': 'a sharp-eyed archer in a green scarf with a long bow',
        'Reem and Rami': 'grown-up twins in matching blue and red', 'the Hammer': 'a giant of cracked grey stone with red eyes',
        'the Whisper': 'a thin bent figure in a soundless grey robe and a white mask', 'the Glass Twin': 'a shining mirror-copy of Dr. Sheikh',
        'the Tax Collector': 'a tidy polite man in a long purple coat, tall black hat and big black book', 'the Crown': 'a very tall figure with an empty throne on its back'}
FIND = {'Dr. Sheikh': r'\bSHEIKH:|Dr\. Sheikh', 'Layan': r'Layan|LAYAN:', 'Captain Salim': r'Salim|SALIM:', 'Queen Maysa': r'Maysa|MAYSA:', 'Noura': r'Noura|NOURA:',
        'the Echo': r'ECHO:|the Echo', 'Simsim': r'Simsim|camel', 'Fadil': r'Fadil|FADIL:', 'Zahra': r'Zahra|ZAHRA:', 'Reem and Rami': r'Reem|Rami',
        'the Hammer': r'Hammer', 'the Whisper': r'Whisper', 'the Glass Twin': r'Glass Twin', 'the Tax Collector': r'TAX:|Tax Collector', 'the Crown': r'CROWN:|the Crown'}
BASE = ['Dr. Sheikh', 'The Last Heartbeat', 'The Masked Sheikh', 'animated series', 'animation story', 'cartoon for families', 'Arabian adventure', 'desert story', 'bedtime story', '2D animation']
def block(md, head):
    m = re.search(re.escape(head) + r'\*\*[^\n]*\n```\n(.*?)```', md, re.S); return m[1].strip() if m else ''
SMALL = {'a', 'an', 'the', 'of', 'in', 'on', 'at', 'to', 'and', 'or', 'but', 'for', 'by', 'with', 'from', 'as'}
def tc(s): return ' '.join(w if (i and w.lower().strip(',') in SMALL) else w[:1].upper() + w[1:] for i, w in enumerate(s.split()))
for a in sys.argv[1:]:
    n = int(a); N = f'{n:03d}'; md = (PUB / f'titles-ep{N}.md').read_text() if (PUB / f'titles-ep{N}.md').exists() else ''
    tj = json.loads((PUB / f'text-ep{N}.json').read_text()) if (PUB / f'text-ep{N}.json').exists() else {}
    script = next(EPS.glob(f'ep{N}-*.md')).read_text(); name = tj.get('title') or script.split('\n')[0].split(': ')[-1]
    desc = block(md, '**Description') if md else ''
    if not desc and n == 1:
        c = (PUB / 'claude-chrome-prompt-ep001.md').read_text(); desc = c.split('Description for Episode 1:\n')[1].split('\n\nDescription for every Short')[0].strip()
    hook = tj.get('hook') or desc.split('\n')[0]
    first = re.split(r'(?<=[.!?])\s', hook)[0].rstrip('.')
    long_title = f"{tc(first)} | Dr. Sheikh Ep {n}" if len(first) <= 58 else f"{name} | Dr. Sheikh Ep {n}"
    shorts = tj.get('shorts') or [re.sub(r'^\d+\.\s*|\s*#shorts$', '', l) for l in block(md, '**Titles').split('\n') if l.strip()]
    who = sorted(FIND, key=lambda k: -len(re.findall(FIND[k], script))); who = [w for w in who if re.search(FIND[w], script)][:4]
    tags = BASE + [w.replace('the ', '').replace('Captain ', '').replace('Queen ', '') for w in who] + [name]
    if 'Simsim' in who: tags.append('Simsim the camel')
    about = tj.get('about') or (desc.split('\n\n')[1] if '\n\n' in desc else '')
    big = ' '.join(name.split()[:4]).upper()
    thumb = (f"Create a YouTube thumbnail, 16:9, 1280x720, flat 2D cartoon style with bold dark outlines, warm desert colours, "
             f"strong contrast and one clear light source, like a modern animated series for families. Use the attached character sheet so the characters look exactly the same.\n"
             f"Scene: {about}\n"
             f"Show, big and close: {'; '.join(f'{w} ({LOOK[w]})' for w in who[:3])}. Faces show strong emotion (surprise, worry or determination). "
             f"Big bold title text in 2 to 4 words, white with a thick dark outline, top or side: \"{big}\". Small text bottom corner: \"EP {n}\".\n"
             f"No other text, no logos, no real people, no blood, no puppet strings. Leave the bottom-right corner clear (YouTube puts the time there).")
    out = [f"DR. SHEIKH: THE LAST HEARTBEAT, EPISODE {n}: {name.upper()}", "=" * 60, "",
           "FULL EPISODE (long video)", "-" * 25, "", "TITLE (hook first):", long_title, "", f"Other title: {name} | Dr. Sheikh: The Last Heartbeat | Episode {n}", "",
           "DESCRIPTION:", desc.replace('#DrSheikh #TheLastHeartbeat #animation', '').rstrip() + f"\n\nNew episode every day. Playlist: Season 1, The Last Heartbeat.\n\n#DrSheikh #TheLastHeartbeat #animation", "",
           "TAGS (paste into the tags box):", ', '.join(dict.fromkeys(tags)), "",
           "PINNED COMMENT:", f"If you had a Gift like the people in Nabda, which one would you want, and what would it cost you? Episode {n + 1} comes tomorrow." if n < 100 else "That was the end of Season 1. What was your favourite moment? Season 2 is coming.", "",
           "THUMBNAIL PROMPT (Gemini; attach characters-for-gemini.jpg):", thumb, "", "",
           "THE 12 SHORTS", "-" * 13, "", f"Description for every Short (put the full episode link in the pinned comment):",
           f"Full episode: Dr. Sheikh Episode {n}, \"{name}\". Link in the pinned comment.\nDr. Sheikh: The Last Heartbeat is an original animated story in 100 episodes.\n#DrSheikh #animation #story #shorts", "",
           f"Tags for every Short: Dr. Sheikh, The Last Heartbeat, animated shorts, cartoon story, {', '.join(w.replace('the ', '') for w in who[:3])}", "",
           f"Pinned comment for every Short: Watch the full story: Dr. Sheikh Episode {n}, \"{name}\" (link)", ""]
    for i, s in enumerate(shorts, 1): out.append(f"Short {i:02d} (file short-{i:02d}-...): {s} #shorts")
    out += ["", "Tip: the first 1 to 3 seconds of a Short decide everything. These Shorts already open on the hook line shown in the title."]
    (PUB / f'upload-info-ep{N}.txt').write_text('\n'.join(out) + '\n'); print('upload info', n, long_title)
