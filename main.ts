// Sum up Friday 27 November 2026's world news in one image (Node 22, standard library only, no network).
// The image is entry.png beside this file, rendered from render/layout-a.html (render/render.mjs);
// this program copies it unchanged to /output/entry.png, so both runs write identical bytes.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const png = readFileSync(new URL('./entry.png', import.meta.url));
// Sanity checks the gate also applies: PNG signature, at most 1 MiB, 1024 x 1024.
if (png.readUInt32BE(0) !== 0x89504e47 || png.length > 1048576) throw new Error('entry.png is not a PNG of at most 1 MiB');
if (png.readUInt32BE(16) > 1024 || png.readUInt32BE(20) > 1024) throw new Error('entry.png is larger than 1024 x 1024');
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'), png);
