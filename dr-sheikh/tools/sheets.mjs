// run by sheets.sh inside a project's remotion/ folder
import { createRequire } from 'module'; import path from 'path'; import { existsSync } from 'fs';
const req = createRequire(path.resolve('package.json')); const { bundle } = req('@remotion/bundler'); const { renderStill, getCompositions } = req('@remotion/renderer');
const B = process.env.BROWSER || '/opt/pw-browsers/chromium', bx = existsSync(B) ? { browserExecutable: B } : {};
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const cs = (await getCompositions(serveUrl, bx)).filter((c) => c.id.startsWith('Sheet-'));
await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < cs.length; i += 3) { await renderStill({ composition: cs[i], serveUrl, frame: 20, output: `${process.argv[2]}/${cs[i].id.slice(6)}.png`, ...bx }); console.log(cs[i].id); } }));
