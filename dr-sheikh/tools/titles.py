#!/usr/bin/env python3
"""titles.py 008 ...: publish/text-epNNN.json (title, hook, about, 12 Short titles) + the real voice times -> publish/titles-epNNN.md.
The timeline has one entry per Short, at the second it starts in the full episode."""
import json, pathlib, sys
R = pathlib.Path(__file__).resolve().parents[2]; S = R / 'dr-sheikh/last-heartbeat'
for e in sys.argv[1:]:
    n = int(e); t = json.loads((S / f'publish/text-ep{e}.json').read_text()); q = json.loads((S / f'episodes/ep{e}/film/shorts.json').read_text())
    P = {p['n']: p['start'] for p in json.load(open(R / 'voice' / f"dr-sheikh-{next((S / 'episodes').glob(f'ep{e}-*.md')).stem}" / 'timeline.json'))['parts']}
    at = [0 if i == 0 else int(P[x['a']]) for i, x in enumerate(q)]; assert len(t['shorts']) == len(q) and all(b - a >= 10 for a, b in zip(at, at[1:])), at
    assert all(len(x) + 8 <= 100 for x in t['shorts'])
    tl = '\n'.join(f'{a // 60}:{a % 60:02d} {c}' for a, c in zip(at, t.get('chapters') or [x['hook'] for x in q])); sh = '\n'.join(f'{i + 1}. {x} #shorts' for i, x in enumerate(t['shorts']))
    (S / f'publish/titles-ep{e}.md').write_text(f"""# Episode {n}: titles and descriptions

## Full episode

**Title**
```
{t['title']} | Dr. Sheikh: The Last Heartbeat | Episode {n}
```

**Description**
```
{t['hook']}

{t['about']}

Dr. Sheikh: The Last Heartbeat is an original animated story in 100 episodes. This is Episode {n}.
Subscribe so you don't miss Episode {n + 1}.

TIMELINE
{tl}

#DrSheikh #TheLastHeartbeat #animation
```

## The {len(q)} Shorts

**Titles** (the number is the number in the file name; do not copy it)
```
{sh}
```

**Description for every Short**
```
From Episode {n} of Dr. Sheikh: The Last Heartbeat, an original animated story. Watch the full episode on this channel.

#DrSheikh #animation #story
```
"""); print('titles', e)
