// Doce pelotas con relieve de verdad: hoyuelos, costuras, vetas, pelusa, espejos.
import * as T from 'three';
import { RB } from './fisica.js';
export const COLORES = ['#2f7fd6', '#ee5f96', '#e0442f', '#f2b632', '#3fa65a', '#25a6a0', '#f07f2e', '#8d5fc4'];
export const DISENOS = ['Golf', 'Futbol', 'Sandía', 'Corazones', 'Caramelo', 'Lunares', 'Mármol', 'Madera', 'Tenis', 'Metal', 'Galaxia', 'Disco'];
const f = (1 + Math.sqrt(5)) / 2, ICO = [[0, 1, f], [0, 1, -f], [0, -1, f], [0, -1, -f], [1, f, 0], [1, -f, 0], [-1, f, 0], [-1, -f, 0], [f, 0, 1], [-f, 0, 1], [f, 0, -1], [-f, 0, -1]].map(v => { const l = Math.hypot(...v); return v.map(q => q / l); });
const CARAS = []; for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) { const d = (i, j) => ICO[i].reduce((s, v, k) => s + v * ICO[j][k], 0); if (d(a, b) > .4 && d(b, c) > .4 && d(a, c) > .4) { const m = [0, 1, 2].map(k => ICO[a][k] + ICO[b][k] + ICO[c][k]), l = Math.hypot(...m); CARAS.push(m.map(q => q / l)); } }
const NF = 300, FIB = Array.from({ length: NF }, (_, i) => { const y = 1 - 2 * (i + .5) / NF, r = Math.sqrt(1 - y * y), a = i * 2.399963; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
const h3 = (x, y, z) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); n = Math.imul(n ^ n >>> 13, 1103515245); return ((n ^ n >>> 16) >>> 0) / 4294967295; }, mz = (a, b, t) => a + (b - a) * t, S = t => t * t * (3 - 2 * t), lim = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => S(lim((x - a) / (b - a), 0, 1));
function rd(x, y, z) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = S(x - i), v = S(y - j), w = S(z - k); return mz(mz(mz(h3(i, j, k), h3(i + 1, j, k), u), mz(h3(i, j + 1, k), h3(i + 1, j + 1, k), u), v), mz(mz(h3(i, j, k + 1), h3(i + 1, j, k + 1), u), mz(h3(i, j + 1, k + 1), h3(i + 1, j + 1, k + 1), u), v), w); }
const fb = (x, y, z) => rd(x, y, z) * .55 + rd(x * 2.1, y * 2.1, z * 2.1) * .28 + rd(x * 4.3, y * 4.3, z * 4.3) * .17;
const mk = (a, b, t) => [mz(a[0], b[0], t), mz(a[1], b[1], t), mz(a[2], b[2], t)];
function pinta(dis, col) { // color, relieve y rugosidad punto por punto
  const W = 512, N = 256, h = new Float32Array(W * N), cc = new Uint8ClampedArray(W * N * 4), rg = new Uint8ClampedArray(W * N * 4), C = new T.Color(col), rgb = q => { const x = new T.Color(q).convertLinearToSRGB(); return [x.r * 255, x.g * 255, x.b * 255]; }, base = rgb(col), osc = rgb('#' + C.clone().multiplyScalar(.28).getHexString()), bl = [246, 243, 234], ne = [28, 25, 30], hs = new Float32Array(W * N); let em = null; if (dis === 10) em = new Uint8ClampedArray(W * N * 4);
  for (let j = 0; j < N; j++) for (let i = 0; i < W; i++) {
    const th = (j + .5) / N * Math.PI, ph = (i + .5) / W * Math.PI * 2, x = -Math.cos(ph) * Math.sin(th), y = Math.cos(th), z = Math.sin(ph) * Math.sin(th), o = j * W + i; let k = base, H = 0, r = .3, m = 0;
    if (dis === 0) { let d = -1; const c0 = Math.round((1 - y) / 2 * NF - .5); for (let q = Math.max(0, c0 - 24); q < Math.min(NF, c0 + 25); q++) { const v = FIB[q]; d = Math.max(d, v[0] * x + v[1] * y + v[2] * z); } const a = Math.acos(Math.min(1, d)); H = -Math.sqrt(Math.max(0, 1 - (a / .088) ** 2)) * 1.0; k = Math.abs(y) < .13 ? base : bl; r = .26; }
    else if (dis === 1) { let d1 = -1; for (const v of ICO) d1 = Math.max(d1, v[0] * x + v[1] * y + v[2] * z); let a = -1, b = -1; for (const v of CARAS) { const d = v[0] * x + v[1] * y + v[2] * z; if (d > a) { b = a; a = d; } else if (d > b) b = d; } const pen = d1 > .925, e = Math.min(Math.abs(d1 - .925) * 2.2, pen ? 9 : (a - b) * .8); k = pen ? base : bl; const c = sm(.0, .03, e); H = c * 1.4 + rd(x * 60, y * 60, z * 60) * .1; k = mk(ne, k, sm(0, .014, e)); r = .46; }
    else if (dis === 2) { const n = fb(x * 5, y * 5, z * 5), q = Math.sin(ph * 9 + Math.sin(y * 13 + n * 3) * .6 + (n - .5) * 2.4), v = sm(.05, .4, q) * sm(1, .93, Math.abs(y)); k = mk(base, osc, v * .85); k = mk(k, bl, n * .12); r = .24; }
    else if (dis === 3) { let q0 = 1; for (const [a, b, d] of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0]]) { const q = a * x + b * y + d * z; if (q < .6) continue; let u = Math.abs(a) ? z : x, v = Math.abs(b) ? z : y; u /= .42; v = v / .42 + .12; q0 = Math.min(q0, (u * u + v * v - .62) ** 3 - u * u * v ** 3 * 2.2); } const w = sm(.03, -.01, q0); k = mk(base, bl, w); H = w * .8; r = .2; }
    else if (dis === 4) { const q = Math.sin(ph * 4 + y * 4.5), w = sm(-.06, .06, q); k = mk(bl, base, w); r = .1; H = Math.abs(q) * .5; }
    else if (dis === 5) { let d = -1; for (const v of ICO) d = Math.max(d, v[0] * x + v[1] * y + v[2] * z); const w = sm(.945, .953, d); k = mk(base, bl, w); H = w * .4; r = .22; }
    else if (dis === 6) { const n = fb(x * 2.2 + 3, y * 2.2, z * 2.2), v = Math.abs(Math.sin((x * 1.2 + y * 1.7 + z + n * 4.2) * 3)), g = sm(.16, 0, v), g2 = sm(.09, 0, Math.abs(Math.sin((x - y * 1.4 + n * 5) * 4.4))); k = mk(mk(bl, [205, 200, 196], n), base, g * .9 + (1 - g) * n * .15); k = mk(k, [178, 140, 74], g2 * .6); r = .12; }
    else if (dis === 7) { const n = fb(x * 1.4, y * 1.4, z * 1.4), a = Math.hypot(x * .9 + n * .55, z + n * .4) * 13, v = (a % 1), g = sm(0, .75, v) * sm(1, .86, v), p = rd(x * 40, y * 5, z * 40); k = mk([196, 142, 88], [118, 68, 36], g * .75 + p * .2); if (Math.abs(y) < .16) k = mk(k, base, .82); H = -g * .25 - (p > .72 ? .3 : 0) - sm(.02, 0, Math.abs(Math.abs(y) - .16)) * 1; r = .34; }
    else if (dis === 8) { const a = ph * 2, cy = .62 * Math.sin(a), w = sm(.11, .07, Math.abs(y - cy * (1 - .0 * y)) / (1 + .9 * Math.abs(Math.cos(a)))); const n = rd(x * 48, y * 48, z * 48), n2 = rd(x * 90, y * 90, z * 90); k = mk(mk(base, bl, .12 + n * .16), bl, w); H = w ? -w * .8 : (n + n2) * 1.1; if (w < 1) H = (1 - w) * (n + n2) * 1.1 - w * .8; r = .97; }
    else if (dis === 9) { const n = rd(x * 6, y * 160, z * 6); k = mk(base, [255, 238, 208], .32); H = n * .12 - sm(.03, 0, Math.abs(Math.abs(y) - .3)) * 1.2; r = .2 + n * .14; m = 1; }
    else if (dis === 10) { const n = fb(x * 2.4 + 7, y * 2.4, z * 2.4), n2 = fb(x * 4 - 3, y * 4 + 5, z * 4), q = sm(.42, .75, n), s = h3(Math.floor(ph / 6.283 * 190 * Math.max(.1, Math.sin(th))), Math.floor(th / 3.1416 * 95), 5) > .985 ? 1 : 0; k = mk([9, 8, 24], base, q); k = mk(k, [255, 226, 240], sm(.6, .85, n2) * q * .8); if (s) k = [255, 255, 255]; r = .08; const e = q * .55 + s; em[o * 4] = k[0] * e; em[o * 4 + 1] = k[1] * e; em[o * 4 + 2] = k[2] * e; em[o * 4 + 3] = 255; }
    else { const R = 15, ja = Math.floor(th / Math.PI * R), n = Math.max(3, Math.round(Math.sin((ja + .5) / R * Math.PI) * R * 2)), u = ph / 6.2832 * n % 1, v = th / Math.PI * R % 1, e = Math.min(u, 1 - u, v, 1 - v), t = h3(ja, Math.floor(ph / 6.2832 * n), 3); k = mk(mk(base, [255, 255, 255], .35 + t * .5), ne, sm(.09, .04, e)); H = sm(.03, .1, e) * .9 + (u * (t - .5) + v * (h3(ja, Math.floor(ph / 6.2832 * n), 9) - .5)) * 5; r = e < .07 ? .7 : .05; m = e < .07 ? 0 : 1; }
    cc[o * 4] = k[0]; cc[o * 4 + 1] = k[1]; cc[o * 4 + 2] = k[2]; cc[o * 4 + 3] = 255; rg[o * 4 + 1] = r * 255; rg[o * 4 + 2] = m * 255; rg[o * 4 + 3] = 255; h[o] = H;
  }
  const nm = new Uint8ClampedArray(W * N * 4), E = [1.5, 1.1, 0, .8, .5, .5, 0, 1.2, 1.3, .7, 0, 1][dis]; for (let j = 0; j < N; j++) for (let i = 0; i < W; i++) { const o = j * W + i, a = h[j * W + (i + 1) % W], b = h[j * W + (i + W - 1) % W], c = h[Math.min(N - 1, j + 1) * W + i], d = h[Math.max(0, j - 1) * W + i], q = Math.max(.2, Math.sin((j + .5) / N * Math.PI)), nx = (b - a) * E / q, ny = (c - d) * E, l = Math.hypot(nx, ny, 1); nm[o * 4] = (nx / l * .5 + .5) * 255; nm[o * 4 + 1] = (ny / l * .5 + .5) * 255; nm[o * 4 + 2] = (1 / l * .5 + .5) * 255; nm[o * 4 + 3] = 255; }
  const t = (d, s) => { const c = document.createElement('canvas'); c.width = W; c.height = N; c.getContext('2d').putImageData(new ImageData(d, W, N), 0, 0); const x = new T.CanvasTexture(c); if (s) x.colorSpace = T.SRGBColorSpace; x.anisotropy = 4; x.wrapS = T.RepeatWrapping; return x; };
  return { map: t(cc, 1), normalMap: t(nm), rough: t(rg), em: em && t(em, 1) };
}
const MB = new Map(), geo = new T.SphereGeometry(RB, 48, 32); geo.userData.fijo = 1;
function materialBola(dis, col) {
  const k = dis + col; if (MB.has(k)) return MB.get(k); const t = pinta(dis, col), brillo = [.7, .25, .5, .8, 1, .8, 1, .5, 0, 0, 1, 0][dis];
  const m = new T.MeshPhysicalMaterial({ map: t.map, normalMap: t.normalMap, roughnessMap: t.rough, metalnessMap: t.rough, roughness: 1, metalness: 1, clearcoat: brillo, clearcoatRoughness: .06 }); if (dis === 8) { m.sheen = .5; m.sheenRoughness = .6; m.sheenColor = new T.Color(col); } if (t.em) { m.emissive = new T.Color('#ffffff'); m.emissiveMap = t.em; m.emissiveIntensity = .7; } m.userData.fijo = 1; MB.set(k, m); return m;
}
export function hacerBola(dis, col) {
  const G = new T.Group(), m = new T.Mesh(geo, materialBola(dis, col)); m.castShadow = m.receiveShadow = true; G.add(m);
  const a = new T.Mesh(new T.RingGeometry(RB * 1.75, RB * 2.0, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .8, depthWrite: false })); a.position.y = -RB + .05; a.renderOrder = 3; G.add(a);
  G.userData = { m, a }; return G;
}
const ej = new T.Vector3(), dq = new T.Quaternion();
export function rodar(G, x, y, z, r, b, dt) { // gira con el giro real: patina al salir y luego rueda
  const u = G.userData, dx = x - G.position.x, dz = z - G.position.z; G.position.set(x, y, z); let gx = dx, gz = dz; if (b && !b.riel) { gx = b.quieta ? 0 : b.ux * dt; gz = b.quieta ? 0 : b.uz * dt; }
  const d = Math.hypot(gx, gz); if (d > 1e-5 && d < 1.5) { ej.set(gz / d, 0, -gx / d); dq.setFromAxisAngle(ej, d / r); u.m.quaternion.premultiply(dq); }
  const e = r / RB; u.m.scale.setScalar(u.m.scale.x + (e - u.m.scale.x) * .2); u.a.position.y = -r + .05; u.a.scale.setScalar(e);
}
