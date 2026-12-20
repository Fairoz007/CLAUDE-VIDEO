#!/bin/bash
# One-time setup per machine: Remotion 4.0.542 + React 19 in ~/.puppetcast/kit (shared by every video) and a
# Python venv with numpy. Browser: /opt/pw-browsers/chromium in Claude cloud sessions, else Remotion's own, else
# the @sparticuz/chromium build from npm (works where Remotion's download host is blocked).
#   bash skills/storybeyond-puppetcast/scripts/setup.sh          (prints BROWSER=... to export if one was needed)
set -e
SKILL="$(cd "$(dirname "$0")/.." && pwd)"; SHARED="${PUPPETCAST_SHARED:-$HOME/.puppetcast}"; KIT="$SHARED/kit"; VENV="$SHARED/venv"
mkdir -p "$KIT"
if [ ! -d "$KIT/node_modules/remotion" ]; then
  cp "$SKILL/templates/remotion/package.json" "$KIT/package.json"
  (cd "$KIT" && npm install --no-fund --no-audit --loglevel=error)
fi
[ -x "$VENV/bin/python" ] || python3 -m venv "$VENV"
"$VENV/bin/python" -c "import numpy" 2>/dev/null || "$VENV/bin/python" -m pip install -q numpy
if [ -n "${BROWSER:-}" ] || [ -x /opt/pw-browsers/chromium ]; then echo "browser: ${BROWSER:-/opt/pw-browsers/chromium}"; exit 0; fi
if (cd "$KIT" && npx --yes remotion browser ensure >/dev/null 2>&1); then echo "browser: Remotion's own"; exit 0; fi
mkdir -p "$SHARED/sparticuz"; (cd "$SHARED/sparticuz" && [ -d node_modules/@sparticuz/chromium ] || { npm init -y >/dev/null; npm install --no-fund --no-audit --loglevel=error @sparticuz/chromium; })
B=$(cd "$SHARED/sparticuz" && node -e "const c=require('@sparticuz/chromium');(c.default||c).executablePath().then(p=>console.log(p))")
echo "browser: $B"; echo "export BROWSER=$B"
