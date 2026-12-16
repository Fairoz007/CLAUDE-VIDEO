#!/usr/bin/env python3
"""Word/char/time counts per narration block. Usage: python3 tools/count.py FILE..."""
import re, sys
for f in sys.argv[1:]:
    t = open(f, encoding="utf-8").read()
    print(f)
    for tag, body in re.findall(r"```narration(?:[ \t]+([\w-]+))?\n(.*?)```", t, re.S):
        clean = re.sub(r"\[CHECK[^\]]*\]", "", body)
        w = len(clean.split())
        print(f"  {tag or 'main':8} {w:5} words {len(clean):6} chars  ~{w/2.2:5.0f}s")
    bodies = [re.sub(r"\[CHECK[^\]]*\]", "", b) for tg, b in re.findall(r"```narration(?:[ \t]+([\w-]+))?\n(.*?)```", t, re.S) if not tg]
    if bodies:
        w = sum(len(b.split()) for b in bodies); print(f"  MAIN TOTAL {w} words ~{w/2.2/60:.1f} min, {sum(len(b) for b in bodies)} chars")
