// De cada foto 360: fondo ligero en webp, luz ambiente en RGBE chico y posición del sol.
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'; import * as T from 'three'; import sharp from 'sharp'; import fs from 'fs';
const L = process.argv.slice(2), inf = {}; const h = T.DataUtils.fromHalfFloat, tabla = new Float32Array(65536).map((_, i) => h(i));
for (const n of L) {
  const b = fs.readFileSync(`material/hdr/${n}.hdr`), d = new HDRLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), W = d.width, H = d.height, f = new Float32Array(W * H * 3);
  let s = 0, mx = 0, mi = 0; for (let i = 0; i < W * H; i++) { for (let k = 0; k < 3; k++) f[i * 3 + k] = tabla[d.data[i * 4 + k]]; const l = f[i * 3] * .3 + f[i * 3 + 1] * .6 + f[i * 3 + 2] * .1; s += Math.log(l + 1e-3); if (l > mx) { mx = l; mi = i; } }
  const av = Math.exp(s / (W * H)), ex = .2 / av, o = Buffer.alloc(W * H * 3), ac = x => { x *= ex; x = x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14); return 255 * Math.min(1, Math.max(0, x)) ** (1 / 2.2); };
  for (let i = 0; i < f.length; i++) o[i] = ac(f[i]); await sharp(o, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 74 }).toFile(`cielo/${n}.webp`); await sharp(o, { raw: { width: W, height: H, channels: 3 } }).resize(700).jpeg().toFile(`material/cielo_${n}_v.jpg`);
  const w = 256, a = 128, e = Buffer.alloc(w * a * 4), q = W / w; for (let y = 0; y < a; y++) for (let x = 0; x < w; x++) { const c = [0, 0, 0]; for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) { const p = ((y * q + j) * W + x * q + i) * 3; for (let k = 0; k < 3; k++) c[k] += Math.min(f[p + k] * ex, 6); } for (let k = 0; k < 3; k++) c[k] /= q * q; const m = Math.max(...c), E = m < 1e-9 ? 0 : Math.ceil(Math.log2(m) + 1e-9), z = m < 1e-9 ? 0 : 256 / 2 ** E; e.set([Math.min(255, c[0] * z), Math.min(255, c[1] * z), Math.min(255, c[2] * z), E + 128], (y * w + x) * 4); }
  fs.writeFileSync(`cielo/${n}.bin`, e); console.log(n, 'sol u,v', (mi % W / W).toFixed(3), (Math.floor(mi / W) / H).toFixed(3), 'max', mx.toFixed(0), 'media', av.toFixed(3));
}
