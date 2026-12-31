// Turns a cover into halftone dots, as printed in manga. Only the dots are stored (as transparency),
// so CSS decides their colour. A post without a cover gets a drawing made from its file name.
import sharp from 'sharp';
import { rng, rays } from './shapes.js';

const W = 1200, H = 800, CELL = 10, ANGLE = Math.PI / 4;

function drawing(seed) {
  const r = rng(seed);
  const cx = 400 + r() * 400, cy = 300 + r() * 160;
  const kind = Math.floor(r() * 3);
  const rings = Array.from({ length: 7 }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${60 + i * 62}" fill="none" stroke="#fff" stroke-opacity="${1 - i * 0.12}" stroke-width="${26 - i * 2}"/>`).join('');
  const waves = Array.from({ length: 9 }, (_, i) => {
    const y = 90 + i * 85, a = 40 + r() * 60;
    return `<path d="M-50 ${y}C250 ${y - a} 350 ${y + a} 620 ${y}S1000 ${y - a} 1250 ${y}" fill="none" stroke="#fff" stroke-opacity="${0.35 + i * 0.07}" stroke-width="${12 + i * 4}"/>`;
  }).join('');
  const blocks = Array.from({ length: 13 }, (_, i) => {
    const h = 160 + r() * 480;
    return `<rect x="${i * 95 - 10}" y="${H - h}" width="80" height="${h}" fill="#fff" fill-opacity="${0.25 + r() * 0.75}"/>`;
  }).join('');
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g"><stop stop-color="#999"/><stop offset="1" stop-color="#000"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>${[rings, waves, blocks][kind]}<path d="${rays(seed, W, H)}" fill="#fff"/></svg>`);
}

export async function halftone(seed, cover, position = 'center') {
  const { data } = await sharp(cover ?? drawing(seed))
    .flatten({ background: '#000' })
    .resize(W, H, { fit: 'cover', position })
    .greyscale()
    .normalise({ lower: 2, upper: 98 })
    .blur(2.2)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(W * H * 4);
  const cos = Math.cos(ANGLE), sin = Math.sin(ANGLE);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      // nearest dot centre on the rotated grid
      const u = (Math.round((x * cos + y * sin) / CELL)) * CELL;
      const v = (Math.round((-x * sin + y * cos) / CELL)) * CELL;
      const cx = u * cos - v * sin, cy = u * sin + v * cos;
      const sx = Math.min(W - 1, Math.max(0, Math.round(cx))), sy = Math.min(H - 1, Math.max(0, Math.round(cy)));
      const light = Math.max(0, data[sy * W + sx] / 255 - 0.05);
      const radius = CELL * 0.76 * Math.pow(light, 0.42);
      const a = Math.min(1, Math.max(0, radius - Math.hypot(x - cx, y - cy) + 0.5));
      out[(y * W + x) * 4 + 3] = light ? Math.round(a * 5) * 51 : 0;
    }
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ lossless: true, effort: 4 }).toBuffer();
}
