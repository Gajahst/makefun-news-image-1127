// Render a layout HTML to a 1024x1024 PNG with headless Chromium, plus a 300 px preview.
// Usage: node render.mjs layout-a.html out.png
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const require = createRequire(resolve(process.env.HOME, 'workspace/tools/pw/package.json'));
const { chromium } = require('playwright');
const [src, out] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(resolve(src)).href);
await p.waitForTimeout(300);
const over = await p.evaluate(() => [document.documentElement.scrollHeight, document.documentElement.scrollWidth]);
await p.screenshot({ path: out, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
const q = await b.newPage({ viewport: { width: 300, height: 300 } });
await q.setContent(`<body style="margin:0"><img src="data:image/png;base64,${(await import('node:fs')).readFileSync(out).toString('base64')}" style="width:300px;height:300px;display:block"></body>`);
await q.waitForTimeout(200);
await q.screenshot({ path: out.replace(/\.png$/, '-300.png') });
await b.close();
console.log('scroll', over.join('x'));
