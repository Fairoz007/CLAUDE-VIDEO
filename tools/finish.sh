#!/usr/bin/env bash
# After a long video passes the render step: deliver to Drive "Pending upload", add it to PROGRESS.md, commit and push.
# Retries earlier undelivered videos (output/UNDELIVERED.txt) first. Usage: tools/finish.sh scripts/<date>/<stem>.md
cd "$(dirname "$0")/.."; S=$1; touch output/UNDELIVERED.txt
grep -qxF "$S" output/UNDELIVERED.txt || echo "$S" >> output/UNDELIVERED.txt
for s in $(cat output/UNDELIVERED.txt); do
  stem=$(basename "$s" .md)
  name=$(python3 - "$s" "$stem" <<'PY' 2>/dev/null || echo "$stem"
import json, re, sys, pathlib
s, stem = sys.argv[1], sys.argv[2]
try: e = json.load(open(f"output/{stem}/enrich.json"))
except Exception: e = {}
n = (e.get("topic_en") or e.get("title_en") or "").strip()
if not n:  # English half of the script title: "# عربي | English: subtitle"
    t = next((l[2:] for l in pathlib.Path(s).read_text(encoding="utf-8").splitlines() if l.startswith("# ")), "")
    n = t.split("|", 1)[1].split(":")[0].strip() if "|" in t else ""
n = re.sub(r'[\\/:*?"<>]', "", n)[:60].strip()
print(n or stem)
PY
)
  echo "[finish] $(date -u +%FT%TZ) delivering $stem as '$name'"
  python3 tools/drive_auth.py token >/dev/null 2>&1 || { echo "[finish] no Drive sign-in yet; kept for later"; exit 1; }
  python3 tools/deliver.py "$s" "$name" > "output/$stem.deliver.log" 2>&1 || { echo "[finish] upload failed:"; tail -3 "output/$stem.deliver.log"; exit 1; }
  dn=$(grep -o 'delivered as .*' "output/$stem.deliver.log" | sed 's/delivered as //')
  n=$(($(grep -c '^| [0-9]*/100' PROGRESS.md) + 1))
  title=$(python3 -c "import json;print(json.load(open('output/$stem/$stem.metadata.json'))['title'])")
  python3 - "$n" "$stem" "$dn" "$title" <<'PY'
import sys; n,stem,dn,title=sys.argv[1:]
p='PROGRESS.md'; L=open(p,encoding='utf-8').read().split('\n')
i=max(k for k,l in enumerate(L) if l.startswith('| ') and '/100 |' in l)
L.insert(i+1,f"| {n}/100 | {stem} | {dn} — {title} |"); open(p,'w',encoding='utf-8').write('\n'.join(L))
PY
  r=$(python3 tools/reconcile.py 2>/dev/null | tail -1) && [ -n "$r" ] && n=${r%%/100}  # add other sessions' deliveries, renumber
  sed -i "\|^$s\$|d" output/UNDELIVERED.txt
  git add PROGRESS.md "shots/$stem.json" "studio/public/$stem/plan.json" "$s" scripts/INDEX.md CLAIMS.md 2>/dev/null
  git commit -qm "Progress: $n/100 ($stem)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_0157dnCummKbAY6cz97vnD92"
  for i in 1 2 3 4; do git push -q origin HEAD:claude/sharp-fermi-6tuiiv && break; sleep $((2**i)); done
  rm -rf "output/ra/videos/$stem"; echo "[finish] $n/100 $stem delivered as $dn"
done
