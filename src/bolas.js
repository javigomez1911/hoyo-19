import * as T from 'three';
import { RB } from './fisica.js';
export const COLORES = ['#2f7fd6', '#ee5f96', '#e0442f', '#f2b632', '#3fa65a', '#25a6a0', '#f07f2e', '#8d5fc4'];
export const DISENOS = ['Franja', 'Futbol', 'Sandía', 'Corazones', 'Caramelo', 'Lunares'];
const f = (1 + Math.sqrt(5)) / 2, ICO = [[0, 1, f], [0, 1, -f], [0, -1, f], [0, -1, -f], [1, f, 0], [1, -f, 0], [-1, f, 0], [-1, -f, 0], [f, 0, 1], [-f, 0, 1], [f, 0, -1], [-f, 0, -1]].map(v => { const l = Math.hypot(...v); return v.map(q => q / l); });
const CARAS = []; for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) { const d = (i, j) => ICO[i].reduce((s, v, k) => s + v * ICO[j][k], 0); if (d(a, b) > .4 && d(b, c) > .4 && d(a, c) > .4) { const m = [0, 1, 2].map(k => ICO[a][k] + ICO[b][k] + ICO[c][k]), l = Math.hypot(...m); CARAS.push(m.map(q => q / l)); } }
export function pintarBola(dis, col, W = 256) {
  const c = document.createElement('canvas'), N = W / 2; c.width = W; c.height = N; const g = c.getContext('2d'), im = g.createImageData(W, N), C = new T.Color(col), rgb = h => { const q = new T.Color(h).convertLinearToSRGB(); return [q.r * 255, q.g * 255, q.b * 255]; }, base = rgb(col), osc = rgb('#' + C.clone().multiplyScalar(.45).getHexString()), bl = [255, 250, 238], ne = [40, 32, 38];
  for (let j = 0; j < N; j++) for (let i = 0; i < W; i++) {
    const th = (j + .5) / N * Math.PI, ph = (i + .5) / W * Math.PI * 2, x = -Math.cos(ph) * Math.sin(th), y = Math.cos(th), z = Math.sin(ph) * Math.sin(th); let k = base;
    if (dis === 0) k = Math.abs(y) < .34 ? bl : base;
    else if (dis === 1) { let d1 = -1; for (const v of ICO) d1 = Math.max(d1, v[0] * x + v[1] * y + v[2] * z); let a = -1, b = -1; for (const v of CARAS) { const d = v[0] * x + v[1] * y + v[2] * z; if (d > a) { b = a; a = d; } else if (d > b) b = d; } k = d1 > .925 ? base : a - b < .018 ? ne : bl; }
    else if (dis === 2) k = Math.sin(ph * 8 + Math.sin(y * 14) * .55) > .25 ? osc : Math.abs(y) > .97 ? osc : base;
    else if (dis === 3) { k = base; for (const [a, b, d] of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0]]) { const q = a * x + b * y + d * z; if (q < .6) continue; let u = Math.abs(a) ? z : x, v = Math.abs(b) ? z : y; u /= .42; v = v / .42 + .12; if ((u * u + v * v - .62) ** 3 - u * u * v ** 3 * 2.2 < 0) k = bl; } }
    else if (dis === 4) k = Math.sin(ph * 4 + y * 4.5) > 0 ? base : bl;
    else { k = base; for (const v of ICO) if (v[0] * x + v[1] * y + v[2] * z > .95) k = bl; }
    const p = (j * W + i) * 4; im.data[p] = k[0]; im.data[p + 1] = k[1]; im.data[p + 2] = k[2]; im.data[p + 3] = 255;
  }
  g.putImageData(im, 0, 0); return c;
}
export function hacerBola(dis, col) {
  const t = new T.CanvasTexture(pintarBola(dis, col)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  const G = new T.Group(), m = new T.Mesh(new T.SphereGeometry(RB, 28, 20), new T.MeshPhongMaterial({ map: t, shininess: 70, specular: '#555555' })); m.castShadow = true; G.add(m);
  const a = new T.Mesh(new T.RingGeometry(RB * 1.55, RB * 1.95, 32).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .8, depthWrite: false })); a.position.y = -RB + .012; a.renderOrder = 2; G.add(a);
  G.userData = { m, a, q: new T.Quaternion(), px: 0, pz: 0 }; return G;
}
const ej = new T.Vector3(), dq = new T.Quaternion();
export function rodar(G, x, y, z, r) { // gira según lo que avanzó
  const u = G.userData, dx = x - G.position.x, dz = z - G.position.z, d = Math.hypot(dx, dz); G.position.set(x, y, z);
  if (d > 1e-5 && d < 1.5) { ej.set(dz / d, 0, -dx / d); dq.setFromAxisAngle(ej, d / r); u.m.quaternion.premultiply(dq); }
  const e = r / RB; u.m.scale.setScalar(u.m.scale.x + (e - u.m.scale.x) * .2); u.a.position.y = -r + .012; u.a.scale.setScalar(e);
}
