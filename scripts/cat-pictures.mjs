// Pictures of ឆ្មាកក្រិច from the drawing in src/meow/cat.js: the tab icon, and profile pictures in pictures/ (not part of the site).
// node scripts/cat-pictures.mjs
import sharp from 'sharp';
import { mkdirSync, readFileSync } from 'node:fs';
import { draw } from '../src/meow/cat.js';
import { mud } from '../src/meow/mud.js';

mkdirSync('pictures', { recursive: true });
const svg = (box, size, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${size}" height="${size}">${body}</svg>`);
const png = (buf) => sharp(buf).png({ compressionLevel: 9 });

// Square, and safe to crop to a circle
const FACE = '2 -52 596 596', face = (dirty) => draw({ tail: false }) + (dirty ? mud(false) : '');
const shadow = '<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-opacity=".5"/></filter></defs>';
const mat = `<image href="data:image/png;base64,${(await sharp(readFileSync(new URL('../src/assets/meow/mat.webp', import.meta.url))).png().toBuffer()).toString('base64')}" x="2" y="-52" width="596" height="596"/>`;
await sharp(svg(FACE, 1024, `${shadow}${mat}<g filter="url(#sh)">${face(true)}</g>`)).flatten().jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile('pictures/chmakorkrich-pfp-mat.jpg');
await png(svg(FACE, 1024, `<rect x="2" y="-52" width="596" height="596" fill="#a4dded"/>${face(true)}`)).toFile('pictures/chmakorkrich-pfp-blue.png');
await png(svg('0 0 660 660', 1024, `<g transform="translate(0 6)">${draw()}${mud(true)}</g>`)).toFile('pictures/chmakorkrich-sticker.png');

// The tab icon: only his head and the krama, no whiskers, so it still reads at 16 pixels
const icon = draw({ tail: false, whiskers: false, edge: 34 });
await png(svg('72 14 456 456', 96, icon)).toFile('public/favicon.png');
await png(svg('40 -20 520 520', 180, `<rect x="40" y="-20" width="520" height="520" fill="#a4dded"/>${icon}`)).toFile('public/apple-touch-icon.png');
