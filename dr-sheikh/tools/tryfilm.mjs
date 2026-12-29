// node ../../../../dr-sheikh/tools/tryfilm.mjs [every=15]  (run in <render project>/remotion): draws every 15th frame very small and
// throws the pictures away, to find scenes that crash before the real render starts. Prints "film draws clean" or "DRAW ERROR <second>: ...".
import { createRequire } from 'module';
import { mkdtempSync, rmSync, existsSync } from 'fs';
import path from 'path';
const req = createRequire(path.resolve('package.json'));
const { bundle } = req('@remotion/bundler'), { renderStill, selectComposition, openBrowser } = req('@remotion/renderer');
// own temp folder: finish_ep.sh clears Remotion's usual ones in /tmp between its steps
const dir = mkdtempSync('/tmp/tryfilm-'); process.env.TMPDIR = dir;
const every = +(process.argv[2] || 15), W = 3;
const BR = existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : null, bx = BR ? { browserExecutable: BR } : {};
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), outDir: dir + '/bundle' }), composition = await selectComposition({ serveUrl, id: 'Long', ...bx });
const frames = []; for (let f = 0; f < composition.durationInFrames; f += every) frames.push(f);
let bad = 0, i = 0;
await Promise.all(Array.from({ length: W }, async (_, w) => {
  const b = await openBrowser('chrome', bx);
  while (i < frames.length) { const frame = frames[i++];
    try { await renderStill({ composition, serveUrl, frame, output: `${dir}/${w}.jpg`, overwrite: true, imageFormat: 'jpeg', jpegQuality: 10, scale: 0.1, puppeteerInstance: b, logLevel: 'error', ...bx }); }
    catch (e) { bad++; console.log(`DRAW ERROR ${(frame / 30).toFixed(1)}: ${String(e.message).split('\n')[0].slice(0, 160)}`); } }
  await b.close({ silent: true });
}));
rmSync(dir, { recursive: true, force: true }); rmSync(serveUrl, { recursive: true, force: true });
console.log(bad ? `${bad} of ${frames.length} pictures failed` : `film draws clean (${frames.length} pictures)`); process.exit(bad ? 1 : 0);
