#!/usr/bin/env bash
# Render a contact sheet of stills from a plan: tools/stills.sh <stem> [n=12]
set -e
STEM=$1; N=${2:-12}; ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT/studio"; OUT=out/$STEM/stills; rm -rf $OUT; mkdir -p $OUT
FR=$(python3 -c "
import json;p=json.load(open('public/$STEM/plan.json'))['plan'];s=p['shots'];n=$N
idx=[round(i*(len(s)-1)/(n-1)) for i in range(n)]
print(','.join(str(int((s[i]['from']+s[i]['to'])/2*p['fps'])) for i in idx))")
npx remotion bundle src/index.ts --out-dir=/tmp/sb-bundle --log=error >/dev/null 2>&1 || true
for f in ${FR//,/ }; do
  npx remotion still /tmp/sb-bundle Story $OUT/f$f.png --frame=$f --props=public/$STEM/plan.json --gl=swangle --browser-executable=/opt/pw-browsers/chromium --log=error --scale=0.5
done
python3 - "$OUT" <<'PY'
import sys,glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/f*.png'),key=lambda x:int(x.split('/f')[-1][:-4]))
ims=[Image.open(f) for f in fs]; w,h=640,360; c=3; r=(len(ims)+c-1)//c
s=Image.new('RGB',(w*c,h*r))
for i,im in enumerate(ims): s.paste(im.resize((w,h)),((i%c)*w,(i//c)*h))
s.save(sys.argv[1]+'/sheet.jpg',quality=85); print(sys.argv[1]+'/sheet.jpg')
PY
