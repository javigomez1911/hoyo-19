// Los tres lugares: playa de día, pueblo al atardecer, feria de noche.
import * as T from 'three';
import { Monton, azar, matPint, matHoja, matFoco, mezcla, verBola } from './monton.js';
import { cuerpos, subida, anguloCanon, RB } from './fisica.js';
export const LUZ = [
  { arriba: '#3aa6dc', abajo: '#c9eef0', niebla: '#bfe9ea', sol: '#fff1d6', ps: 3.1, hc: '#d9f3ff', hs: '#e8c991', ph: 1.55, dir: [7, 13, 6], lejos: [34, 85] },
  { arriba: '#5a78b8', abajo: '#ffc48a', niebla: '#f7bd8c', sol: '#ffd9a8', ps: 2.9, hc: '#dfe4ff', hs: '#dba27c', ph: 1.7, dir: [-10, 9, 5], lejos: [32, 80] },
  { arriba: '#0c1636', abajo: '#3d5583', niebla: '#1a2b52', sol: '#ffe2b0', ps: 2.5, hc: '#b9c8f0', hs: '#b57a5a', ph: 1.6, dir: [5, 13, 7], lejos: [36, 90] },
  { arriba: '#4fa8b8', abajo: '#e6efb0', niebla: '#b9d9a4', sol: '#fff0c2', ps: 3.2, hc: '#e4f7d8', hs: '#7f9a4e', ph: 1.6, dir: [-6, 13, 6], lejos: [26, 74] },
  { arriba: '#4d86c6', abajo: '#f8d9d6', niebla: '#d9e3f0', sol: '#fff0dc', ps: 2.5, hc: '#e6f0ff', hs: '#9db4d8', ph: 1.75, dir: [8, 11, 7], lejos: [32, 84] },
];
export function cielo(m) {
  const L = LUZ[m];
  const g = new T.SphereGeometry(110, 24, 14), M = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color(L.arriba) }, b: { value: new T.Color(L.abajo) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.55,p.y)),1.);\n#include <colorspace_fragment>\n}' });
  const s = new T.Mesh(g, M); s.frustumCulled = false; s.renderOrder = -10; return s;
}

/* ---------- Piezas ---------- */
function hoja(M, x, y, z, ry, L, an, c1, c2, caida) {
  const n = 6, pos = [], col = [], a = new T.Color(c1), b = new T.Color(c2), q = [];
  for (let i = 0; i <= n; i++) { const u = i / n, w = an * Math.sin(Math.PI * Math.min(1, .12 + u * .9)) ; q.push([u * L * (1 - .25 * u * caida), .35 * Math.sin(u * 2.2) * L * .4 - caida * u * u * L * .55, w]); }
  const cs = Math.cos(ry), sn = Math.sin(ry), V = (d, h, w) => pos.push(x + d * cs - w * sn, y + h, z + d * sn + w * cs);
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
    const [d, h, w] = q[i], [d2, h2, w2] = q[i + 1], k = s > 0 ? a : b;
    V(d, h, 0); V(d2, h2, 0); V(d, h - w * .5, w * s); V(d2, h2, 0); V(d2, h2 - w2 * .5, w2 * s); V(d, h - w * .5, w * s);
    for (let j = 0; j < 6; j++) col.push(k.r, k.g, k.b);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); g.applyMatrix4(M.base); M.l.push(g);
}
function palma(M, Hj, x, z, y, az, e = 1) {
  const h = (3.6 + az() * 1.8) * e, inc = .5 + az() * .7, dir = az() * 6.28; let px = x, py = y - .1, pz = z;
  const n = 9; for (let i = 0; i < n; i++) {
    const u = (i + 1) / n, nx = x + Math.cos(dir) * inc * u * u * 1.5, nz = z + Math.sin(dir) * inc * u * u * 1.5, ny = y + h * u, L = Math.hypot(nx - px, ny - py, nz - pz);
    const g = new T.CylinderGeometry(.1 * e * (1.35 - u * .6), .115 * e * (1.5 - u * .6), L * 1.03, 8); g.translate(0, L / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(nx - px, ny - py, nz - pz).normalize())); g.translate(px, py, pz);
    M.geo(g, i % 2 ? '#a87a4c' : '#96693e'); px = nx; py = ny; pz = nz;
  }
  for (let i = 0; i < 3; i++) M.bola('#6b4425', px + Math.cos(i * 2.1) * .16, py - .1, pz + Math.sin(i * 2.1) * .16, .12 * e, 1.1);
  const k = 10; for (let i = 0; i < k; i++) hoja(Hj, px, py, pz, i / k * 6.283 + az() * .3, (1.9 + az() * .5) * e, .33 * e, '#3f9a4f', '#2f8246', .75 + (i % 2) * .5);
}
function roca(M, x, y, z, r, az, c = '#9c9a94') {
  const g = new T.IcosahedronGeometry(r, 1), p = g.attributes.position, m = new Map();
  for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(2)).join(); if (!m.has(k)) m.set(k, .82 + az() * .3); const s = m.get(k); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * .8, p.getZ(i) * s); }
  g.computeVertexNormals(); M.geo(g, c, x, y, z);
}
function sombrilla(M, x, y, z, a, b, ry) {
  M.en(x, y, z, ry, 1, M => { M.cil('#fff8ea', 0, 0, 0, .035, .035, 2.1, 8); const n = 10; for (let i = 0; i < n; i++) { const g = new T.ConeGeometry(1.15, .5, 3, 1, true, i / n * 6.2832, 6.2832 / n); M.geo(g, i % 2 ? a : b, 0, 2.05, 0); const h = new T.ConeGeometry(1.14, .48, 3, 1, true, i / n * 6.2832, 6.2832 / n); h.scale(1, 1, 1); const ix = h.index.array; for (let k = 0; k < ix.length; k += 3) [ix[k], ix[k + 1]] = [ix[k + 1], ix[k]]; h.computeVertexNormals(); M.geo(h, mezcla(i % 2 ? a : b, '#5a3a2a', .35), 0, 2.03, 0); } M.bola('#fff8ea', 0, 2.32, 0, .06); }, .14);
}
const toalla = (M, x, y, z, ry, a, b) => M.en(x, y, z, ry, 1, M => { for (let i = 0; i < 6; i++) M.caja(i % 2 ? a : b, 0, 0, -.75 + i * .3, .85, .035, .3); });
function barco(M, x, y, z, ry, c) {
  M.en(x, y, z, ry, 1, M => {
    const s = new T.Shape(); s.moveTo(-1.5, .55); s.lineTo(1.7, .7); s.quadraticCurveTo(1.2, -.1, .7, -.2); s.lineTo(-1.2, -.2); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: .8, bevelEnabled: true, bevelSize: .12, bevelThickness: .16, bevelSegments: 2 }); g.translate(0, 0, -.4); M.geo(g, c);
    M.caja('#fff8ea', 0, .6, 0, 2.6, .07, 1.02); M.caja('#f7d9a0', -.5, .66, 0, .9, .6, .66); M.caja('#3b7ea1', -.5, .9, 0, .92, .22, .68); M.caja('#d9432f', -.5, 1.26, 0, 1.1, .08, .84); M.cil('#7d5530', .5, .6, 0, .04, .03, 2.2, 6);
  });
}
const FACH = ['#e2467f', '#f0a93a', '#2a9d97', '#e8693a', '#4a78c0', '#f4e2bd', '#8f5bb0', '#d94f3d'];
function casa(M, F, x, y, z, ry, az, noche) {
  const w = 2.4 + az() * 1.4, h = 2.3 + az() * 1.7, d = 2.2, c = FACH[Math.floor(az() * FACH.length)], b = mezcla(c, '#ffffff', .75), osc = mezcla(c, '#4a1a20', .45);
  M.en(x, y, z, ry, 1, M => {
    M.caja(c, 0, 0, 0, w, h, d); M.caja(osc, 0, 0, .02, w + .04, .42, d + .02); M.caja(b, 0, h - .12, 0, w + .16, .16, d + .16);
    const t = Math.floor(az() * 3);
    if (t === 0) for (let i = 0; i < 5; i++) M.caja(c, -w / 2 + .25 + i * (w - .5) / 4, h, d / 2 - .1, .28, .26, .2);
    else if (t === 1) { for (let i = 0; i < Math.floor(w / .22); i++) M.cil('#b9552f', -w / 2 + .1 + i * .22, h - .14, d / 2 + .2, .1, .1, .7, 6, 1.1); }
    else { M.caja(c, 0, h, d / 2 - .1, w * .5, .35, .2); M.bola(b, 0, h + .45, d / 2 - .1, .13); }
    const px = (az() - .5) * (w - 1.6); M.caja(b, px, 0, d / 2, .86, 1.52, .08); M.caja(mezcla('#6b3a1f', c, .2), px, 0, d / 2 + .03, .66, 1.4, .08); M.bola('#f2c14e', px + .22, .7, d / 2 + .09, .04);
    for (const s of [-1, 1]) { const vx = px + s * 1.05; if (Math.abs(vx) > w / 2 - .35) continue; M.caja(b, vx, .8, d / 2, .66, .92, .07); (F || M).caja(F ? '#ffdd8a' : '#27405a', vx, .88, d / 2 + .02, .5, .74, .07); for (let k = -1; k < 2; k++) M.caja('#2a211d', vx + k * .16, .84, d / 2 + .08, .025, .82, .025); M.caja('#b9552f', vx, .68, d / 2 + .1, .66, .12, .2); for (let k = 0; k < 4; k++) M.bola(['#e23d5f', '#ff8fb0', '#4d9148', '#f5c242'][k], vx - .22 + k * .15, .85, d / 2 + .12, .09); }
  });
}
function iglesia(M, x, y, z, ry) {
  M.en(x, y, z, ry, 1, M => {
    const c = '#f3d9a4', b = '#fff7e4', r = '#c4553a'; M.caja(c, 0, 0, -1.6, 4, 4, 5); M.caja(c, 0, 0, 1, 3, 4.6, .6); M.caja(b, 0, 4.5, 1, 3.2, .18, .75);
    const g = new T.CylinderGeometry(1.1, 1.1, .5, 20, 1, false, -Math.PI / 2, Math.PI); M.geo(g, c, 0, 4.6, 1, Math.PI / 2, 0, 0); M.caja(b, 0, 0, 1.3, 1.5, 2.3, .1); M.caja('#6b3a1f', 0, 0, 1.34, 1.15, 2.05, .1); M.cil('#4a78c0', 0, 3.4, 1.28, .5, .5, .1, 18, Math.PI / 2);
    for (const s of [-1, 1]) { M.caja(c, s * 2.2, 0, .8, 1.4, 5, 1.4); M.caja(b, s * 2.2, 5, .8, 1.6, .16, 1.6); M.caja(r, s * 2.2, 5.16, .8, 1.15, 1.25, 1.15); for (const k of [0, 1]) M.caja('#3a2430', s * 2.2, 5.35, .8, k ? .5 : 1.2, .8, k ? 1.2 : .5); M.caja(b, s * 2.2, 6.4, .8, 1.35, .14, 1.35); M.bola('#e9a23b', s * 2.2, 6.52, .8, .58, 1.1); M.cil(b, s * 2.2, 7.1, .8, .03, .03, .55, 6); M.caja(b, s * 2.2, 7.4, .8, .3, .06, .06); }
    M.bola('#2a9d97', 0, 4, -2.4, 1.5, .95); M.cil(b, 0, 5.3, -2.4, .25, .2, .5, 10); M.bola('#e9a23b', 0, 5.9, -2.4, .22);
  });
}
function cactus(M, x, y, z, az, e = 1) { M.en(x, y, z, az() * 6, e, M => { const c = '#4c8a55'; M.cil(c, 0, 0, 0, .2, .19, 1.7, 9); M.bola(c, 0, 1.7, 0, .19); for (const [s, h] of [[1, .7], [-1, 1]]) { M.cil(c, s * .18, h, 0, .12, .12, .42, 8, 0, -s * 1.57); M.bola(c, s * .5, h + .2, 0, .13); M.cil(c, s * .5, h + .2, 0, .125, .12, .6, 8); M.bola(c, s * .5, h + .8, 0, .12); } M.bola('#ff6f91', 0, 1.9, 0, .09); }); }
function maguey(Hj, x, y, z, az, e = 1) { for (let i = 0; i < 13; i++) hoja(Hj, x, y, z, i * 2.4, (.7 + (i % 3) * .18) * e, .13 * e, '#6fae95', '#589a83', -.5 - (i % 4) * .32); }
function arbol(M, x, y, z, az, cs) { M.cil('#6e4a34', x, y, z, .2, .12, 1.8, 8); for (let i = 0; i < 9; i++) { const a = az() * 6.28, r = az() * .95; M.bola(cs[i % cs.length], x + Math.cos(a) * r, y + 1.9 + az() * 1.1, z + Math.sin(a) * r, .55 + az() * .3, .85, 1, 1, 9); } }
function maceta(M, x, y, z, az) { M.cil('#b9552f', x, y, z, .16, .24, .36, 12); M.cil('#d06a40', x, y + .32, z, .27, .27, .08, 12); for (let i = 0; i < 6; i++) M.bola(['#4d9148', '#e23d5f', '#5da354', '#ff9db8', '#f5c242', '#4d9148'][i], x + (az() - .5) * .34, y + .48 + az() * .16, z + (az() - .5) * .34, .11, 1, 1, 1, 7); }
function picado(Hj, M, a, b, y, cols, n = 9) {
  const V = u => [a[0] + (b[0] - a[0]) * u, y - Math.sin(u * Math.PI) * .55, a[1] + (b[1] - a[1]) * u], L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
  for (const p of [a, b]) { M.cil('#6e4a34', p[0], -.5, p[1], .07, .06, y + .6, 8); M.bola('#f2c14e', p[0], y + .15, p[1], .11); }
  for (let i = 0; i < 20; i++) { const p = V(i / 20), q = V((i + 1) / 20), g = new T.CylinderGeometry(.012, .012, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]), 4); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize())); g.translate((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); M.geo(g, '#fff3d9'); }
  for (let i = 0; i < n; i++) {
    const p = V((i + .5) / n), w = L / n * .43, h = .62, s = new T.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, -h); const k = 4; for (let j = 0; j < k; j++) { const x0 = w - j * 2 * w / k; s.quadraticCurveTo(x0 - w / k, -h - .16, x0 - 2 * w / k, -h); } s.lineTo(-w, 0);
    const ag = (x, y, r) => { const q = new T.Path(); q.moveTo(x, y + r * 1.3); q.lineTo(x + r, y); q.lineTo(x, y - r * 1.3); q.lineTo(x - r, y); s.holes.push(q); }; ag(0, -h * .48, w * .3); for (const sx of [-1, 1]) for (const sy of [.24, .74]) ag(sx * w * .58, -h * sy, w * .15);
    const g = new T.ShapeGeometry(s, 3); g.rotateY(-Math.atan2(tz, tx)); Hj.geo(g, cols[i % cols.length], p[0], p[1], p[2]);
  }
}
function carpa(M, F, x, y, z, ry, a, b, e = 1) {
  M.en(x, y, z, ry, e, M => { const n = 12; for (let i = 0; i < n; i++) { const c = i % 2 ? a : b, t0 = i / n * 6.2832, L = 6.2832 / n; M.geo(new T.CylinderGeometry(1.7, 1.7, 1.7, 2, 1, true, t0, L), c, 0, .85, 0); M.geo(new T.ConeGeometry(2, 1.5, 2, 1, true, t0, L), c, 0, 2.45, 0); M.geo(new T.CylinderGeometry(2, 1.98, .24, 2, 1, true, t0, L), i % 2 ? b : a, 0, 1.6, 0); } M.cil('#fbeed3', 0, 3.1, 0, .04, .03, .7, 6); M.geo(new T.ConeGeometry(.16, .5, 4), a, .22, 3.68, 0, 0, 0, -1.57); M.caja('#24172e', 0, 0, 1.62, .9, 1.3, .2); });
}
function puesto(M, F, x, y, z, ry, a, b, az) {
  M.en(x, y, z, ry, 1, M => { M.caja('#8a4a2f', 0, 0, 0, 2.2, .85, .9); for (let i = 0; i < 8; i++) M.caja(i % 2 ? a : b, -.963 + i * .275, .05, .46, .275, .75, .03); M.caja('#fbeed3', 0, .85, 0, 2.35, .08, 1.05); for (const s of [-1, 1]) M.cil('#fbeed3', s * 1.05, .85, .35, .04, .04, 1.35, 6); M.caja('#5d2c3b', 0, .85, -.42, 2.2, 1.4, .08);
    for (let i = 0; i < 8; i++) M.caja(i % 2 ? a : b, -1.05 + i * .3, 2.12, .1, .3, .06, 1.35, 0, .28); for (let i = 0; i < 6; i++) M.bola(['#ffb3c7', '#9adbe0', '#ffd98a'][i % 3], -.85 + i * .34, 1.15 + (i % 2) * .1, -.1, .17, 1.15); });
}

/* Selva y nevada */
function ceiba(M, x, y, z, az, e = 1) {
  M.en(x, y, z, az() * 6, e, M => { M.cil('#8a6f55', 0, 0, 0, .42, .24, 4.2, 9); for (let i = 0; i < 5; i++) { const a = i * 1.257; M.geo(new T.ConeGeometry(.2, 1.6, 4), '#7b6149', Math.cos(a) * .38, .7, Math.sin(a) * .38, Math.sin(a) * -.28, 0, Math.cos(a) * .28); }
    const c = ['#2f7d43', '#3c8f4b', '#27693a', '#4f9f4a']; for (let i = 0; i < 11; i++) { const a = az() * 6.28, r = .3 + az() * 1.5; M.bola(c[i % 4], Math.cos(a) * r, 4 + az() * 1.3, Math.sin(a) * r, .8 + az() * .5, .62, 1, 1, 9); }
    for (let i = 0; i < 6; i++) { const a = az() * 6.28, r = 1 + az(); M.cil('#4d8a3a', Math.cos(a) * r, 2.3 + az() * .8, Math.sin(a) * r, .025, .025, 1.8, 4); } });
}
function helecho(Hj, x, y, z, az, e = 1) { const n = 9; for (let i = 0; i < n; i++) hoja(Hj, x, y, z, i / n * 6.283 + az() * .3, (.85 + az() * .3) * e, .16 * e, '#4aa153', '#368a45', .25 + (i % 2) * .5); }
function platano(Hj, x, y, z, az, e = 1) { for (let i = 0; i < 7; i++) hoja(Hj, x, y + .1, z, i * 2.4, (1.5 + az() * .5) * e, .34 * e, '#6cb84f', '#58a445', -.35 - (i % 3) * .3); }
function heliconia(M, Hj, x, y, z, az) { platano(Hj, x, y, z, az, .5); for (let i = 0; i < 4; i++) M.geo(new T.ConeGeometry(.08, .34, 5), i % 2 ? '#f2a52e' : '#dd3b36', x + (i % 2 ? .1 : -.1), y + .6 + i * .15, z, 0, 0, i % 2 ? -1 : 1); }
function templo(M, x, y, z, ry, e = 1) {
  M.en(x, y, z, ry, e, M => { const c = ['#cbbb92', '#bfae84', '#d3c49d']; for (let i = 0; i < 7; i++) { const w = 9 - i * 1.05; M.caja(c[i % 3], 0, i * .8, 0, w, .8, w); M.caja('#a89a72', 0, i * .8 + .7, 0, w + .12, .1, w + .12); }
    for (let i = 0; i < 19; i++) M.caja(i % 2 ? '#dccfaa' : '#d0c199', 0, i * .295, 4.72 - i * .197, 2, .3, .5); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) M.caja('#b3a379', s * 1.15, i * .8, 4.55 - i * .525, .32, .86, .6);
    M.caja('#d3c49d', 0, 5.6, 0, 2.5, 1.5, 2.1); M.caja('#2f2a22', 0, 5.6, 1.04, .8, 1.05, .06); M.caja('#b8452f', 0, 6.72, 1.04, 2.52, .22, .06); M.caja('#cbbb92', 0, 7.1, 0, 2.8, .2, 2.4); M.caja('#bfae84', 0, 7.3, 0, 1.9, .95, .4); for (let i = 0; i < 4; i++) M.caja('#5c9a49', -3 + i * 1.9, .78 * (1 + i % 3), 4.2 - i * .4, .7, .12, .5); });
}
function cabeza(M, x, y, z, ry) { M.en(x, y, z, ry, 1, M => { M.caja('#a9a08a', 0, 0, 0, 1.3, 1.25, 1.1); M.bola('#a9a08a', 0, 1.2, 0, .68, .75, 1, .85); M.caja('#958c76', 0, 1.12, .08, 1.42, .24, 1.12); M.caja('#b8ae96', 0, .5, .56, .26, .42, .2); M.caja('#8a816b', 0, .26, .56, .62, .14, .12); for (const s of [-1, 1]) { M.caja('#8a816b', s * .34, .78, .55, .32, .16, .08); M.caja('#b8ae96', s * .68, .5, 0, .16, .5, .3); } M.bola('#6aa050', .4, 1.55, -.1, .3, .3); }); }
function pino(M, x, y, z, az, e = 1, luces = null) {
  M.en(x, y, z, az() * 6, e, M => { M.cil('#6e4a34', 0, 0, 0, .17, .14, .7, 7); for (let i = 0; i < 4; i++) { const r = 1.12 - i * .24, h = .5 + i * .62; M.geo(new T.ConeGeometry(r, 1.05, 9), i % 2 ? '#2f7d63' : '#286e58', 0, h + .5, 0); M.geo(new T.ConeGeometry(r * .7, .6, 9), '#f5fbff', 0, h + .76, 0); } });
  if (luces) { for (let i = 0; i < 26; i++) { const u = i / 26, a = i * 1.1, r = (1.05 - u * .85) * e; luces.bola(['#ff5a4e', '#ffd257', '#5fd0ff', '#8dea8a'][i % 4], x + Math.cos(a) * r, y + (.75 + u * 2.3) * e, z + Math.sin(a) * r, .085 * e, 1, 1, 1, 7); } const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? .13 : .3; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r * e, Math.cos(a) * r * e); } const g = new T.ExtrudeGeometry(s, { depth: .08, bevelEnabled: false }); luces.geo(g, '#ffe27a', x, y + 3.6 * e, z); }
}
export function mono(M, x, y, z, ry, c = '#d8403c') { M.en(x, y, z, ry, 1, M => { M.bola('#fbfdff', 0, .36, 0, .42, .92, 1, 1, 16); M.bola('#fbfdff', 0, .92, 0, .28, 1, 1, 1, 14); M.geo(new T.ConeGeometry(.055, .3, 8), '#ef7f2e', 0, .93, .38, 1.5708); for (const s of [-1, 1]) { M.bola('#23222c', s * .1, 1.02, .24, .035); M.cil('#6e4a34', s * .36, .5, 0, .022, .015, .5, 5, 0, -s * 1); } for (let i = 0; i < 3; i++) M.bola('#23222c', 0, .28 + i * .16, .41 - i * .02, .032); M.geo(new T.TorusGeometry(.25, .07, 8, 18), c, 0, .72, 0, 1.5708); M.caja(c, .14, .42, .3, .12, .32, .05); M.cil('#2c2a38', 0, 1.14, 0, .27, .27, .05, 16); M.cil('#2c2a38', 0, 1.18, 0, .19, .18, .3, 16); M.cil(c, 0, 1.2, 0, .195, .195, .08, 16); }); }
function cabana(M, F, x, y, z, ry, az) {
  const c = ['#9b5a34', '#8a4c2d', '#a8653b'][Math.floor(az() * 3)];
  M.en(x, y, z, ry, .95 + az() * .25, M => { for (let i = 0; i < 6; i++) M.geo(new T.CylinderGeometry(.19, .19, 3.1, 8), i % 2 ? c : mezcla(c, '#ffffff', .1), 0, .2 + i * .35, 1.05, 0, 0, 1.5708); M.caja(c, 0, 0, 0, 3, 2.15, 2.1); const s = new T.Shape(); s.moveTo(-1.5, 0); s.lineTo(1.5, 0); s.lineTo(0, 1.5); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: 2.1, bevelEnabled: false }); g.translate(0, 0, -1.05); M.geo(g, mezcla(c, '#ffffff', .1), 0, 2.15, 0);
    for (const k of [-1, 1]) { M.geo(new T.BoxGeometry(2.6, .12, 3), '#6b3b26', k * .93, 2.72, 0, 0, 0, -k * .785); M.geo(new T.BoxGeometry(2.55, .22, 2.95), '#f7fbff', k * 1, 2.86, 0, 0, 0, -k * .785); }
    M.caja('#d8403c', 0, 0, 1.2, .74, 1.4, .1); M.caja('#fff', 0, 1.42, 1.2, .9, .1, .16); M.geo(new T.TorusGeometry(.17, .06, 8, 16), '#2f7d4d', 0, 1, 1.28); M.caja('#8d8a92', .9, 2.6, -.4, .42, 1.6, .42); M.caja('#f7fbff', .9, 4.2, -.4, .5, .12, .5); });
  F.en(x, y, z, ry, 1, F => { for (const s of [-1, 1]) F.caja('#ffd98a', s * 1.0, .8, 1.26, .55, .6, .06); });
}

/* ---------- Mundo completo de un hoyo ---------- */
export function hacerEscena(H, focosCurso) {
  const G = new T.Group(), M = new Monton(), Hj = new Monton(), F = new Monton(), az = azar(H.num * 977 + 5), y0 = -.5, mueve = [], m = H.mundo;
  const rings = []; H.pisos.forEach(p => p.multi.forEach(po => po.forEach(r => r.forEach((a, i) => { const b = r[(i + 1) % r.length]; rings.push([a[0], a[1], b[0], b[1]]); }))));
  const dist = (x, z) => { if (H.pisos.some(p => p.dentro(x, z))) return 0; let d = 1e9; for (const w of rings) { const ex = w[2] - w[0], ez = w[3] - w[1], u = Math.max(0, Math.min(1, ((x - w[0]) * ex + (z - w[1]) * ez) / (ex * ex + ez * ez || 1))); d = Math.min(d, (x - w[0] - ex * u) ** 2 + (z - w[1] - ez * u) ** 2); } for (const r of H.rieles) if (r.pts) for (const p of r.pts) d = Math.min(d, (x - p[0]) ** 2 + (z - p[2]) ** 2); return Math.sqrt(d); };
  const caja = H.pisos.reduce((c, p) => { const q = p.dentro.caja; return [Math.min(c[0], q[0]), Math.min(c[1], q[1]), Math.max(c[2], q[2]), Math.max(c[3], q[3])]; }, [1e9, 1e9, -1e9, -1e9]);
  const cx = (caja[0] + caja[2]) / 2, cz = (caja[1] + caja[3]) / 2, an = (caja[2] - caja[0]) / 2, la = (caja[3] - caja[1]) / 2;
  const usados = []; // reparte cosas sin encimarlas
  const lugar = (dmin, dmax, sep, cond) => { for (let k = 0; k < 90; k++) { const x = cx + (az() - .5) * 2 * (an + dmax), z = cz + (az() - .5) * 2 * (la + dmax), d = dist(x, z); if (d < dmin || d > dmax || (z > H.tee[1] + 1 && Math.abs(x - H.tee[0]) < 2.6 && dmin > 1.2)) continue; if (cond && !cond(x, z)) continue; if (usados.some(u => Math.hypot(u[0] - x, u[1] - z) < sep + u[2])) continue; usados.push([x, z, sep]); return [x, z]; } return null; };
  const animar = f => mueve.push(f);

  if (m === 0) {
    // Isla y mar: el mar lee qué tan cerca está la orilla
    const S = 90, N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), X = x => (x - cx + S / 2) / S * N, Z = z => (z - cz + S / 2) / S * N; g.fillStyle = '#000'; g.fillRect(0, 0, N, N);
    const bl = []; if (H.agua) { bl.push([H.tee[0], H.tee[1] + 1.6, 3.4], [H.copa[0] + .6, H.copa[1] - 2.6, 4]); if (H.num === 6) bl.push([-3.8, -2.5, 2.6]); else bl.push([-4.5, -9.5, 2.6]); }
    else for (let i = 0; i < H.ruta.length * 3; i++) { const u = i / (H.ruta.length * 3 - 1) * (H.ruta.length - 1), k = Math.min(H.ruta.length - 2, Math.floor(u)), t = u - k; bl.push([H.ruta[k][0] * (1 - t) + H.ruta[k + 1][0] * t + (az() - .5) * 1.5, H.ruta[k][1] * (1 - t) + H.ruta[k + 1][1] * t + (az() - .5), 5 + az() * 1.6]); }
    if (!H.agua) { bl.push([cx, cz, Math.min(an, la) + 4.2]); }
    const isla = (dx, w) => { g.beginPath(); for (const [x, z, r] of bl) { g.moveTo(X(x + r + w), Z(z)); for (let i = 1; i <= 40; i++) { const a = i / 40 * 6.2832, q = r + w + Math.sin(a * 3 + x) * .28 + Math.sin(a * 5 + z) * .16; g.lineTo(X(x + Math.cos(a) * q), Z(z + Math.sin(a) * q)); } } g.fill(); };
    for (let i = 30; i >= 0; i--) { const v = Math.round(255 * (1 - i / 31)); g.fillStyle = `rgb(${v},${v},${v})`; isla(0, i * .26); }
    const tx = new T.CanvasTexture(c); tx.flipY = false;
    const mar = new T.Mesh(new T.PlaneGeometry(S * 2.4, S * 2.4, 1, 1).rotateX(-Math.PI / 2), new T.ShaderMaterial({ fog: true, uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, { m: { value: null }, t: { value: 0 }, c: { value: new T.Vector2(cx, cz) } }]),
      vertexShader: 'varying vec2 w;\n#include <fog_pars_vertex>\nvoid main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xz;vec4 mvPosition=viewMatrix*q;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
      fragmentShader: `uniform sampler2D m;uniform float t;uniform vec2 c;varying vec2 w;\n#include <fog_pars_fragment>
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){vec2 u=(w-c)/${S.toFixed(1)}+.5;float o=n(w*.7+t*.25)*.6+n(w*1.9-t*.3)*.4;float d=texture2D(m,clamp(u,.001,.999)+(o-.5)*.006).r;
      vec3 k=mix(vec3(.012,.30,.47),vec3(.03,.52,.60),smoothstep(0.,.5,d));k=mix(k,vec3(.22,.78,.74),smoothstep(.45,.86,d));
      float r=smoothstep(.60,.64,n(vec2(w.x*.9+t*.22,w.y*2.4+o*1.6-t*.1)))*.17;k+=r*vec3(.5,.8,.8);
      float f=d*9.-t*.32+o*1.1;float e=smoothstep(.80,.95,fract(f))*smoothstep(.52,.9,d);k=mix(k,vec3(.93,1.,.97),e*.75);
      k=mix(k,vec3(.95,1.,.98),smoothstep(.93,.975,d+o*.03)*.85);gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` }));
    mar.material.uniforms.m.value = tx; mar.position.y = -.72; G.add(mar); animar(s => mar.material.uniforms.t.value = s);
    for (const [x, z, r] of bl) { // cada islote con playa inclinada
      const g = new T.CylinderGeometry(1, 1.13, .5, 40, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), l = Math.hypot(q.getX(i), q.getZ(i)); if (l > .5) { const rr = (r + Math.sin(a * 3 + x) * .28 + Math.sin(a * 5 + z) * .16) * l; q.setX(i, Math.cos(a) * rr); q.setZ(i, Math.sin(a) * rr); } } g.computeVertexNormals(); M.geo(g, '#f3d9a2', x, -.75 - az() * .004, z);
    }
    const enIsla = (x, z) => bl.some(b => Math.hypot(b[0] - x, b[1] - z) < b[2] - .5), mar0 = (x, z) => !bl.some(b => Math.hypot(b[0] - x, b[1] - z) < b[2] + 1.2);
    for (let i = 0; i < 9; i++) { const p = lugar(2, 6, 1.1, enIsla); if (p) palma(M, Hj, p[0], p[1], y0, az, .85 + az() * .3); }
    const pares = [['#e8493a', '#fff6e4'], ['#f2b632', '#fff6e4'], ['#2a7fb8', '#fff6e4']];
    for (let i = 0; i < 3; i++) { const p = lugar(1.9, 5, 1.2, enIsla); if (p) { sombrilla(M, p[0], y0, p[1], ...pares[i], az() * 6); toalla(M, p[0] + .7, y0 + .02, p[1] + .5, az() * 3, pares[(i + 1) % 3][0], '#fff6e4'); } }
    for (let i = 0; i < 12; i++) { const p = lugar(.6, 6, .5, enIsla); if (p) roca(M, p[0], y0 + .05, p[1], .16 + az() * .3, az, az() < .5 ? '#a9a59b' : '#c0b7a4'); }
    for (let i = 0; i < 10; i++) { const p = lugar(.6, 5, .4, enIsla); if (p) maguey(Hj, p[0], y0, p[1], az, .45 + az() * .4); }
    for (let i = 0; i < 6; i++) { const p = lugar(.5, 4, .4, enIsla); if (p) { const c = ['#f28a6a', '#ffd0b0', '#ef6f7d'][i % 3]; for (let k = 0; k < 5; k++) M.geo(new T.ConeGeometry(.055, .2, 5), c, p[0] + Math.cos(k * 1.257) * .1, y0 + .04, p[1] + Math.sin(k * 1.257) * .1, 1.57, 0, -k * 1.257 + 1.57); M.bola(c, p[0], y0 + .04, p[1], .07, .6); } }
    [['#d9432f', 0], ['#2a7fb8', 2]].forEach(([c, f], i) => { const p = lugar(5, 14, 3, mar0); if (!p) return; const B = new Monton(); barco(B, 0, 0, 0, 0, c); const b = B.malla(); b.position.set(p[0], -.65, p[1]); b.rotation.y = az() * 6; G.add(b); animar(s => { b.position.y = -.62 + Math.sin(s * 1.1 + f) * .06; b.rotation.z = Math.sin(s * .9 + f) * .05; }); });
    for (let i = 0; i < 5; i++) { const a = i * 1.3 + 3.6, d = 48 + az() * 14; M.bola(i % 2 ? '#5f9f86' : '#77af95', cx + Math.cos(a) * d, -2, cz - Math.abs(Math.sin(a)) * d, 8 + az() * 5, .55, 1.5, 1, 14); }
    for (let i = 0; i < 6; i++) nube(cx + (az() - .5) * 90, 16 + az() * 8, cz - 40 - az() * 25, '#ffffff');
    if (H.num === 6) { // delfines que saltan junto a la rampa
      const D = new Monton(); const c = '#4f86a8'; for (let i = 0; i < 9; i++) { const u = i / 8, a = (u - .5) * 1.5; D.bola(c, Math.sin(a) * 1.1, Math.cos(a) * 1.1 - 1.1, 0, .30 * Math.sin(.35 + u * 2.35), 1, 1.3, 1, 12); } D.bola('#dfeef2', .1, -.14, 0, .2, .6, 2.2); D.geo(new T.ConeGeometry(.06, .3, 8), c, .98, -.5, 0, 0, 0, -2.3); D.geo(new T.ConeGeometry(.13, .4, 4), c, -.1, .3, 0, 0, 0, .5, 1, 1, .35); for (const s of [-1, 1]) D.geo(new T.ConeGeometry(.1, .4, 4), c, -.92, -.5, s * .16, s * 1.2, 0, 1); for (const s of [-1, 1]) D.bola('#142530', .72, -.16, s * .2, .035);
      for (const [sx, f] of [[3.4, 0], [-3.4, 1.4]]) { const d = D.l.length ? D.malla() : null; if (!d) break; const q = d.clone(); G.add(q); animar(s => { const u = ((s + f) % 3.4) / 1.5; q.visible = u < 1; q.position.set(sx + .3, -.8 + Math.sin(u * Math.PI) * 2.1, -5.4 - u * 5); q.rotation.set(0, Math.PI / 2, 0); q.rotateZ((.5 - u) * 1.9 + .0); }); }
    }
  }
  if (m === 1) {
    suelo('#d9a066', (g, N, az) => { g.fillStyle = '#d6a877'; g.fillRect(0, 0, N, N); for (let i = 0; i < 26; i++) for (let j = 0; j < 26; j++) { const w = N / 26; g.fillStyle = ['#e2ba8b', '#dfb585', '#e6c094', '#dcb081'][Math.floor(az() * 4)]; g.beginPath(); g.ellipse((i + .5 + (j % 2) * .5) * w % N, (j + .5) * w, w * (.42 + az() * .05), w * (.4 + az() * .05), az() * 3, 0, 7); g.fill(); } }, 7);
    const n = 15; for (let i = 0; i < n; i++) { const a = -Math.PI * .02 - i / (n - 1) * Math.PI * .96, x = cx + Math.cos(a) * (an + 7.6), z = cz + 1 + Math.sin(a) * (la + 6.6); if (Math.abs(i - 7) < .6) continue; casa(M, null, x, y0, z, Math.atan2(cx - x, cz - z) , az); }
    iglesia(M, cx, y0, cz - la - 9.5, 0);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = cx + s * (an + 7.5), z = cz + la - 1 - i * 3.4; casa(M, null, x, y0, z, -s * Math.PI / 2, az); }
    const cols = ['#e23d80', '#f2b632', '#1fa6a0', '#ee7032', '#8f5bb0', '#fff3d9'];
    for (let i = 0; i < 4; i++) { const z = cz + la - 2 - i * (2 * la + 1) / 3.2; for (const s of [-1, 1]) { const x1 = cx + s * (an + 2.1), x2 = cx + s * (an + 5.6); if (dist(x1, z) > 1) picado(Hj, M, [x1, z], [x2, z - 1.6], 3.1, cols, 6); } }
    for (let i = 0; i < 5; i++) { const p = lugar(2.4, 5, 1.3); if (p) arbol(M, p[0], y0, p[1], az, i % 2 ? ['#a884d8', '#9671cc', '#bb9be4'] : ['#5f9448', '#6fa653', '#4f8340']); }
    for (let i = 0; i < 9; i++) { const p = lugar(1, 5, .6); if (p) az() < .5 ? cactus(M, p[0], y0, p[1], az, .55 + az() * .35) : maguey(Hj, p[0], y0, p[1], az, 1); }
    for (let i = 0; i < 14; i++) { const p = lugar(.55, 3, .35); if (p) maceta(M, p[0], y0, p[1], az); }
    for (let i = 0; i < 4; i++) { const p = lugar(1.6, 4, .8); if (p) { M.cil('#3a2a2a', p[0], y0, p[1], .09, .05, 2, 8); M.caja('#3a2a2a', p[0], y0 + 2, p[1], .3, .06, .3); F.caja('#ffe2a0', p[0], y0 + 2.06, p[1], .22, .32, .22); M.geo(new T.ConeGeometry(.25, .22, 4), '#3a2a2a', p[0], y0 + 2.49, p[1], 0, .78, 0); } }
    for (let i = 0; i < 7; i++) { const a = Math.PI + .25 + i * .45, d = 52; M.geo(new T.ConeGeometry(13 + az() * 7, 9 + az() * 8, 7), i % 2 ? '#a7718f' : '#b98096', cx + Math.cos(a) * d, 1, cz + Math.sin(a) * d); }
    for (let i = 0; i < 5; i++) nube(cx + (az() - .5) * 90, 17 + az() * 8, cz - 45 - az() * 20, '#ffe2c4');
  }
  if (m === 2) {
    suelo('#3a3560', (g, N, az) => { g.fillStyle = '#3f5876'; g.fillRect(0, 0, N, N); for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) { const w = N / 12; g.fillStyle = (i + j) % 2 ? '#4a6685' : '#41597a'; g.fillRect(i * w, j * w, w - 2, w - 2); } for (let i = 0; i < 90; i++) { g.save(); g.translate(az() * N, az() * N); g.rotate(az() * 6); g.fillStyle = ['#e8574a', '#f2c14e', '#46b5b0', '#fbeed3', '#ee86a8'][i % 5]; g.globalAlpha = .75; g.fillRect(0, 0, 7, 4); g.restore(); } }, 8);
    // Rueda de la fortuna
    const R = 6.2, Q = new T.Group(), A = new Monton(), B = new Monton(); for (const s of [-.45, .45]) { A.geo(new T.TorusGeometry(R, .09, 6, 48), '#fbeed3', 0, 0, s); A.geo(new T.TorusGeometry(R * .62, .06, 6, 40), '#e8574a', 0, 0, s); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; A.geo(new T.CylinderGeometry(.045, .045, R, 5).translate(0, R / 2, 0), '#fbeed3', 0, 0, s, 0, 0, a); for (let k = 2; k < 8; k++) B.bola(['#ffd77a', '#ff9d8a', '#a8f0ea'][k % 3], -Math.sin(a) * R * k / 8, Math.cos(a) * R * k / 8, s * 1.15, .08, 1, 1, 1, 6); } for (let i = 0; i < 48; i++) B.bola(i % 2 ? '#ffe7a8' : '#ff8f7a', Math.cos(i / 48 * 6.2832) * R, Math.sin(i / 48 * 6.2832) * R, s * 1.2, .1, 1, 1, 1, 6); }
    Q.add(A.malla(), B.malla(matFoco, false)); const rx = cx - an - 5, rz = cz - la - 7; Q.position.set(rx, R + 1.4, rz); Q.rotation.y = .45; G.add(Q);
    const cab = []; for (let i = 0; i < 12; i++) { const K = new Monton(), c = ['#e8574a', '#f2c14e', '#2f9c98', '#ee86a8'][i % 4]; K.cil(c, 0, -.95, 0, .3, .5, .5, 12); K.cil('#fbeed3', 0, -.47, 0, .52, .52, .06, 12); K.geo(new T.ConeGeometry(.62, .35, 12), c, 0, .2, 0); K.cil('#fbeed3', 0, -.5, 0, .03, .03, .6, 5); const k = K.malla(); Q.add(k); cab.push(k); }
    animar(s => { const a = s * .11; Q.children[0].rotation.z = Q.children[1].rotation.z = a; cab.forEach((k, i) => k.position.set(-Math.sin(a + i / 12 * 6.2832) * R, Math.cos(a + i / 12 * 6.2832) * R, 0)); });
    M.en(rx, y0, rz, .45, 1, M => { for (const s of [-1, 1]) for (const k of [-1, 1]) { const g = new T.CylinderGeometry(.12, .16, R + 2.5, 8); M.geo(g, '#e8574a', s * 1.6, (R + 1.9) / 2, k * .9, 0, 0, s * .25); } });
    const tel = [['#d9332f', '#fbeed3'], ['#2f9c98', '#fbeed3'], ['#f0a93a', '#a5304a'], ['#ee86a8', '#fbeed3']];
    for (let i = 0; i < 5; i++) { const a = -.15 - i / 4 * (Math.PI - .3), x = cx + Math.cos(a) * (an + 8.5) + 2.5, z = cz + Math.sin(a) * (la + 8); if (Math.hypot(x - rx, z - rz) > 6.5) carpa(M, F, x, y0, z, Math.atan2(cx - x, cz - z), ...tel[i % 4], 1.1 + az() * .5); }
    for (let i = 0; i < 7; i++) { const s = i % 2 ? 1 : -1, x = cx + s * (an + 4.6), z = cz + la - 1 - Math.floor(i / 2) * 5; if (dist(x, z) > 2.2) { puesto(M, F, x, y0, z, -s * Math.PI / 2, ...tel[i % 4], az); usados.push([x, z, 1.6]); } }
    // Series de focos entre postes
    const ps = []; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const x = cx + s * (an + 2.4), z = cz + la - i * (2 * la) / 3; if (dist(x, z) > .8) { ps.push([x, z, s]); M.cil('#fbeed3', x, y0, z, .07, .05, 4.1, 8); M.bola('#f2c14e', x, 3.65, z, .12); } }
    for (const a of ps) for (const b of ps) if (a[2] === b[2] && a !== b && a[1] > b[1] && a[1] - b[1] < 2 * la / 3 + .1) for (let k = 0; k <= 14; k++) { const u = k / 14, y = 3.6 - Math.sin(u * Math.PI) * .8, x = a[0] + (b[0] - a[0]) * u, z = a[1] + (b[1] - a[1]) * u; F.bola(['#ffe3a0', '#ffb08f', '#ffe3a0', '#b9f2ec'][k % 4], x, y, z, .085, 1.2, 1, 1, 7); M.cil('#241c3c', x, y + .06, z, .03, .03, .08, 5); }
    for (let i = 0; i < 6; i++) { const p = lugar(1.2, 4, .8); if (p) for (let k = 0; k < 5; k++) { const a = k * 1.26, c = ['#e8574a', '#f2c14e', '#46b5b0', '#ee86a8', '#fbeed3'][k], bx = p[0] + Math.cos(a) * .25, bz = p[1] + Math.sin(a) * .25, by = 1.2 + (k % 3) * .28; M.bola(c, bx, by, bz, .22, 1.2, 1, 1, 12); M.cil('#fbeed3', p[0] + Math.cos(a) * .12, y0, p[1] + Math.sin(a) * .12, .008, .008, by + .3, 4); } }
    const e = new Float32Array(500 * 3); for (let i = 0; i < 500; i++) { const a = az() * 6.28, h = .1 + az() * .9, r = Math.sqrt(1 - h * h); e.set([Math.cos(a) * r * 100, h * 100, Math.sin(a) * r * 100], i * 3); } const eg = new T.BufferGeometry(); eg.setAttribute('position', new T.BufferAttribute(e, 3)); G.add(new T.Points(eg, new T.PointsMaterial({ color: '#fff3d6', size: 1.7, sizeAttenuation: false, fog: false, transparent: true, opacity: .8 })));
    M.bola('#fff1cf', 34, 46, -70, 5);
    // Charcos de luz tibia en el piso
    { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,196,120,.75)'); r.addColorStop(.45, 'rgba(255,160,90,.28)'); r.addColorStop(1, 'rgba(255,140,80,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace;
      const pts = [...ps.map(p => [p[0], p[1], 7]), ...usados.map(u => [u[0], u[1], 5.5]), [rx, rz, 20], [cx, cz, Math.max(an, la) * 3.4]], im = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .55, fog: false }), pts.length), o = new T.Object3D(); pts.forEach((p, i) => { o.position.set(p[0], y0 + .01 + i * .0008, p[1]); o.scale.set(p[2], 1, p[2]); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); G.add(im); }
    // Focos en el borde de la cancha
    if (focosCurso.length) { const im = new T.InstancedMesh(new T.SphereGeometry(.055, 8, 6), new T.MeshBasicMaterial({ toneMapped: false }), focosCurso.length), o = new T.Object3D(), a = new T.Color('#ffe7a6'), b = new T.Color('#ff9f7d'), ap = new T.Color('#7d5a3a'); focosCurso.forEach((p, i) => { o.position.set(...p); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, a); }); G.add(im); let u = -1; animar(s => { const k = Math.floor(s * 3); if (k === u) return; u = k; for (let i = 0; i < focosCurso.length; i++) im.setColorAt(i, (i + k) % 3 ? (i % 2 ? a : b) : ap); im.instanceColor.needsUpdate = true; }); }
  }
  function suelo(base, pinta, rep) {
    const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; pinta(c.getContext('2d'), N, azar(77)); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(200 / rep, 200 / rep); t.anisotropy = 8;
    const s = new T.Mesh(new T.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ map: t })); s.position.set(cx, y0, cz); s.receiveShadow = true; G.add(s);
  }
  function nube(x, y, z, c) { const N = new Monton(); for (let i = 0; i < 6; i++) N.bola(c, (i - 2.5) * 1.7, Math.sin(i * 2.1) * .5, (az() - .5) * 1.5, 1.5 + az(), .62, 1.2, 1, 10); const n = N.malla(new T.MeshLambertMaterial({ vertexColors: true, fog: false, emissive: c, emissiveIntensity: .35 }), false); n.position.set(x, y, z); G.add(n); animar(s => n.position.x = x + Math.sin(s * .02 + z) * 6); }

  if (m === 3) {
    suelo('#5c8a3f', (g, N, az) => { g.fillStyle = '#6d9a48'; g.fillRect(0, 0, N, N); for (let i = 0; i < 900; i++) { g.fillStyle = ['#7aa851', '#628e41', '#84b05a', '#739f4b'][i % 4]; g.beginPath(); g.ellipse(az() * N, az() * N, 10 + az() * 26, 7 + az() * 16, az() * 3, 0, 7); g.fill(); } for (let i = 0; i < 700; i++) { g.strokeStyle = ['#8fbd62', '#56813a'][i % 2]; g.lineWidth = 2; const x = az() * N, y = az() * N; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (az() - .5) * 8, y - 9); g.stroke(); } }, 9);
    templo(M, cx + (H.num === 24 ? 0 : 2), y0, cz - la - 10.5, 0, H.num === 24 ? 1.5 : 1.2);
    if (H.agua) { // agua turquesa abajo del puente o en el cenote
      const pozo = H.num === 22, w = new T.Mesh(pozo ? new T.CircleGeometry(2.4, 40).rotateX(-1.5708) : new T.PlaneGeometry(70, 6.4).rotateX(-1.5708), new T.ShaderMaterial({ uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: 'varying vec2 w;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float a=n(w*vec2(.8,2.2)+vec2(t*.9,0.)),b=n(w*2.3-vec2(t*1.1,.4*t));vec3 k=mix(vec3(.01,.30,.36),vec3(.03,.52,.50),a);k=mix(k,vec3(.75,1.,.92),smoothstep(.7,.76,a*.5+b*.5));gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}' }));
      w.position.set(pozo ? 0 : cx, y0 + .03, pozo ? -7.3 : -6.5); G.add(w); animar(s => w.material.uniforms.t.value = s);
      if (!pozo) for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1; roca(M, cx - 26 + i * 2 + az(), y0, -6.5 + s * (3.2 + az() * .4), .3 + az() * .35, az, i % 3 ? '#9a9684' : '#84806f'); }
    }
    const fuera = (x, z) => !(H.num === 19 && Math.abs(z + 6.5) < 4);
    for (let i = 0; i < 16; i++) { const p = lugar(3.2, 9, 1.7, fuera); if (p) ceiba(M, p[0], y0, p[1], az, .8 + az() * .5); }
    for (let i = 0; i < 22; i++) { const p = lugar(.9, 6, .7, fuera); if (p) az() < .5 ? helecho(Hj, p[0], y0, p[1], az, 1) : platano(Hj, p[0], y0, p[1], az, .7); }
    for (let i = 0; i < 9; i++) { const p = lugar(.8, 4, .6, fuera); if (p) heliconia(M, Hj, p[0], y0, p[1], az); }
    for (let i = 0; i < 9; i++) { const p = lugar(.7, 5, .5, fuera); if (p) { roca(M, p[0], y0 + .1, p[1], .25 + az() * .35, az, '#9c9784'); M.bola('#6aa050', p[0], y0 + .32, p[1], .2, .4); } }
    for (let i = 0; i < 3; i++) { const p = lugar(1.8, 4, 1.1, fuera); if (p) cabeza(M, p[0], y0, p[1], Math.atan2(cx - p[0], cz + la - p[1])); }
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, d = 1.7 + az() * .3; ceiba(M, cx + Math.cos(a) * (an + 13) * d * .72, y0, cz + Math.sin(a) * (la + 12) * d * .72 - 2, az, 1.5 + az() * .6); }
    for (let i = 0; i < 3; i++) { // guacamayas
      const B = new Monton(), c = ['#d9332f', '#2a7fb8', '#d9332f'][i]; B.bola(c, 0, 0, 0, .13, .85, 2); B.bola(c, 0, .08, .25, .1); B.geo(new T.ConeGeometry(.045, .13, 6), '#2b2622', 0, .06, .37, 1.9); B.geo(new T.ConeGeometry(.07, .6, 4), '#2a7fb8', 0, 0, -.5, -1.5708); const q = B.malla(), alas = [-1, 1].map(s => { const A = new Monton(); A.geo(new T.BoxGeometry(.5, .02, .26), '#f2b632', s * .28, 0, 0); A.geo(new T.BoxGeometry(.32, .021, .2), '#2a7fb8', s * .5, 0, -.03); const w = A.malla(); q.add(w); return w; }); G.add(q);
      animar(s => { const a = s * (.35 + i * .06) + i * 2.1, R = an + 5 + i; q.position.set(cx + Math.cos(a) * R, 4 + i * .7 + Math.sin(s + i) * .3, cz + Math.sin(a) * R); q.rotation.y = -a; alas.forEach((w, k) => w.rotation.z = Math.sin(s * 11 + i) * .7 * (k ? 1 : -1)); }); }
    if (H.num === 21) { // cascadas entre terrazas
      for (const [x, y, z, w, ry] of [[1.36, 1.75, -3.8, 2.2, 1.5708], [1.36, 1.05, -9.2, 2.2, -1.5708], [1.42, .4, -14.4, 2.4, 1.5708]]) for (const k of [-1, 1]) M.caja('#8f866e', x, y - .1, z + k * (w / 2 + .16), .4, .55, .3);
    }
    if (H.tablas === undefined && H.pisos[0].tablas) { // cuerdas del puente
      const y = z => H.pisos[0].h(0, z), [a, b] = H.pisos[0].tablas; for (const s of [-1, 1]) { for (const z of [a, b]) { M.cil('#7a5233', s * 1.1, y0, z, .1, .08, 2.6, 8); M.bola('#b8452f', s * 1.1, 2.1, z, .13); } const P = []; for (let i = 0; i <= 20; i++) { const z = a + (b - a) * i / 20; P.push(new T.Vector3(s * 1.08, Math.max(y(z) + .55, .55 + Math.abs(i / 10 - 1) ** 2 * 1.35), z)); if (i % 2 && i < 20) M.cil('#c9a56c', s * 1.05, y(z), z, .02, .02, P[i].y - y(z), 5); } M.geo(new T.TubeGeometry(new T.CatmullRomCurve3(P), 40, .035, 6), '#c9a56c'); } }
  }
  if (m === 4) {
    suelo('#eaf2fb', (g, N, az) => { g.fillStyle = '#eef4fb'; g.fillRect(0, 0, N, N); for (let i = 0; i < 260; i++) { g.fillStyle = ['#e2ecf7', '#f7fbff', '#dde9f6'][i % 3]; g.beginPath(); g.ellipse(az() * N, az() * N, 20 + az() * 60, 10 + az() * 24, .3, 0, 7); g.fill(); } }, 14);
    for (let i = 0; i < 9; i++) { const a = -.1 - i / 8 * 2.94, d = 44 + az() * 10, h = 15 + az() * 15, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; const g = new T.ConeGeometry(12 + az() * 5, h, 7, 6), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const s = 1 + Math.sin(k * 7.3 + i) * .09; p.setX(k, p.getX(k) * s); p.setZ(k, p.getZ(k) * s); } g.computeVertexNormals(); M.geo(g, i % 2 ? '#8ba3c4' : '#7f98bc', x, h / 2 - 1.5, z); M.geo(new T.ConeGeometry(6.6, h * .47, 7), '#fbfdff', x, h * .79 - 1.3, z); }
    const n = 7; for (let i = 0; i < n; i++) { const a = -.25 - i / (n - 1) * 2.64, x = cx + Math.cos(a) * (an + 7.5), z = cz + Math.sin(a) * (la + 6.5); if (dist(x, z) > 3.4) { cabana(M, F, x, y0, z, Math.atan2(cx - x, cz - z), az); usados.push([x, z, 2.4]); } }
    { const p = lugar(3, 6, 2); if (p) pino(M, p[0], y0, p[1], az, 1.75, F); }
    for (let i = 0; i < 30; i++) { const p = lugar(2.4, 9, 1.2); if (p) pino(M, p[0], y0, p[1], az, .75 + az() * .75); }
    for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283; pino(M, cx + Math.cos(a) * (an + 13 + az() * 5), y0, cz + Math.sin(a) * (la + 13 + az() * 5), az, 1.3 + az() * .8); }
    for (let i = 0; i < 3; i++) { const p = lugar(1.1, 3.5, .8); if (p) mono(M, p[0], y0, p[1], Math.atan2(H.tee[0] - p[0], H.tee[1] + 3 - p[1]), ['#d8403c', '#2f7d63', '#f2b632'][i]); }
    for (let i = 0; i < 14; i++) { const p = lugar(.6, 5, .5); if (p) M.bola('#f8fbff', p[0], y0, p[1], .45 + az() * .5, .42, 1.2); }
    for (let i = 0; i < 6; i++) { const p = lugar(.6, 3, .5); if (p) { const c = ['#d8403c', '#f2b632', '#2f7d63'][i % 3], h = .34 + az() * .2; M.caja(c, p[0], y0, p[1], .5, h, .5, .4); M.caja('#fff', p[0], y0, p[1], .52, h + .01, .1, .4); M.caja('#fff', p[0], y0, p[1], .1, h + .01, .52, .4); M.geo(new T.TorusGeometry(.1, .03, 6, 12), '#fff', p[0], y0 + h + .08, p[1]); } }
    const N = 700, q = new Float32Array(N * 3), v = []; for (let i = 0; i < N; i++) { q[i * 3] = cx + (az() - .5) * 30; q[i * 3 + 1] = az() * 12; q[i * 3 + 2] = cz + (az() - .5) * 36; v.push(.5 + az() * .7); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(q, 3)); const co = document.createElement('canvas'); co.width = co.height = 32; const x2 = co.getContext('2d'); x2.fillStyle = '#fff'; x2.beginPath(); x2.arc(16, 16, 14, 0, 7); x2.fill(); const P = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', size: .11, map: new T.CanvasTexture(co), transparent: true, alphaTest: .4 })); P.frustumCulled = false; G.add(P);
    const fz = H.n === 'La ventisca' ? 3.4 : .5; let us = 0; animar(s => { const d = Math.min(.05, Math.max(0, s - us)); us = s; for (let i = 0; i < N; i++) { q[i * 3 + 1] -= v[i] * d * 1.5; const zz = q[i * 3 + 2]; q[i * 3] += (fz > 1 ? (zz > -7.2 ? fz : -fz) : Math.sin(s * .5 + i) * fz) * d; if (q[i * 3 + 1] < -.4) q[i * 3 + 1] = 12; const lx = q[i * 3] - cx; if (lx > 15) q[i * 3] -= 30; if (lx < -15) q[i * 3] += 30; } g.attributes.position.needsUpdate = true; });
  }
  // Zonas de viento: flechas que corren en el piso
  for (const z of H.zonas) if (z.t === 'aire' || z.t === 'salto') {
    const q = z.dentro.caja, mx = (q[0] + q[2]) / 2, mz = (q[1] + q[3]) / 2, y = (H.pisos.find(p => p.dentro(mx, mz))?.h(mx, mz) ?? 0);
    if (z.t === 'aire') { const l = []; for (let i = 0; i < 9; i++) { const B = new T.Mesh(new T.PlaneGeometry(.7, .05).rotateX(-1.5708), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8, depthWrite: false })); G.add(B); l.push(B); } animar(s => l.forEach((B, i) => { const u = (s * .9 + i * .37) % 1; B.position.set(z.d[0] > 0 ? q[0] + u * (q[2] - q[0]) : q[2] - u * (q[2] - q[0]), y + .03 + (i % 3) * .12, q[1] + (i + .5) / 9 * (q[3] - q[1])); B.material.opacity = Math.sin(u * Math.PI) * .85; }));
      const sx = z.d[0] > 0 ? q[0] - 1.1 : q[2] + 1.1; const A = new Monton(); for (let i = 0; i < 4; i++) { const g = new T.BoxGeometry(.32, 1.05, .05); g.translate(0, .55, 0); g.rotateY(.5); g.rotateZ(i * 1.5708); A.geo(g, i % 2 ? '#ffffff' : '#d8403c'); } A.bola('#f2b632', 0, 0, 0, .16); const a = A.malla(matHoja); a.position.set(sx, 1.2, mz); const w = new T.Group(); w.rotation.y = 1.5708; w.position.copy(a.position); a.position.set(0, 0, 0); w.add(a); G.add(w); M.cil('#6e4a34', sx - z.d[0] * .15, y0, mz, .11, .08, 1.75, 8); animar(s => a.rotation.z = s * 12); }
    else { const B = new Monton(), r = (q[2] - q[0]) / 2; B.geo(new T.TorusGeometry(r, .09, 10, 30), '#d8403c', 0, .05, 0, 1.5708); B.cil('#f7c84a', 0, 0, 0, r, r, .045, 30); for (const k of [0, .22]) { const s = new T.Shape(); s.moveTo(-.26, k - .1); s.lineTo(0, k + .14); s.lineTo(.26, k - .1); s.lineTo(.26, k - .2); s.lineTo(0, k + .04); s.lineTo(-.26, k - .2); const g = new T.ShapeGeometry(s); g.rotateX(-1.5708); g.rotateY(Math.atan2(-z.d[0], -z.d[1])); B.geo(g, '#d8403c', 0, .052, 0); } const b = B.malla(matHoja); b.position.set(mx, y, mz); G.add(b); animar(s => { const k = s - (z.sg ?? -9); b.scale.y = k < .6 ? 1 + Math.sin(k * 26) * 3 * Math.exp(-k * 7) : 1; }); }
  }
  obstaculos(H, G, M, animar);
  G.add(M.malla(matPint)); if (Hj.l.length) G.add(Hj.malla(matHoja)); if (F.l.length) G.add(F.malla(matFoco, false));
  G.userData = { mover: (s, t) => mueve.forEach(f => f(s, t)), caja, dist }; return G;
}

/* ---------- Obstáculos (coinciden con la física) ---------- */
export const cora = (e, d = .16) => { const s = new T.Shape(); s.moveTo(0, -.9); s.bezierCurveTo(-1.6, .1, -.95, 1.15, 0, .45); s.bezierCurveTo(.95, 1.15, 1.6, .1, 0, -.9); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, -d / 2); g.scale(e, e, e); return g; };
function obstaculos(H, G, M, animar) {
  const COL = ['#d9432f', '#f2b632', '#2a9d97'];
  for (const o of H.obst) {
    const y = o.y0 ?? (o.x !== undefined ? (H.pisos.find(p => p.dentro(o.x, o.z))?.h(o.x, o.z) ?? 0) : 0);
    if (o.t === 'poste') {
      if (o.v === 'roca') { const az = azar(Math.round(o.x * 100 + 900)); roca(M, o.x, y + .12, o.z, o.r * 1.12, az, '#a7a196'); roca(M, o.x + o.r * .5, y + .02, o.z + o.r * .45, o.r * .42, az, '#bdb5a4'); }
      else if (o.v === 'mono') mono(M, o.x, y, o.z, 0);
      else if (o.v === 'columnaMaya') { for (let i = 0; i < 4; i++) M.caja(i % 2 ? '#bfae84' : '#d3c49d', o.x, y + i * .42, o.z, .86 - (i % 2) * .08, .42, .86 - (i % 2) * .08); M.caja('#b8452f', o.x, y + .95, o.z + .4, .4, .3, .06); M.caja('#cbbb92', o.x * .5, y + 1.68, o.z, 2.7, .4, .9); M.caja('#bfae84', o.x, y + 2.08, o.z, .5, .3, .6); }
      else if (o.v === 'columna') { M.cil('#fff7e4', o.x, y - .3, o.z, .1, .085, 2.5, 12); M.cil('#e23d80', o.x, y + .0, o.z, .15, .13, .2, 12); M.cil('#e23d80', o.x, y + 2.1, o.z, .1, .16, .14, 12); }
      else if (o.v === 'carrusel') { M.cil('#fbeed3', o.x, y, o.z, .7, .62, .5, 24); M.cil('#e23d80', o.x, y + .5, o.z, .2, .16, 1.4, 14); for (let i = 0; i < 10; i++) M.geo(new T.ConeGeometry(1.25, .55, 2, 1, true, i / 10 * 6.2832, .6283), i % 2 ? '#f2b632' : '#e23d80', o.x, y + 2.1, o.z); M.bola('#f2b632', o.x, y + 2.42, o.z, .11); }
      else { M.cil('#fbeed3', o.x, y, o.z, o.r, o.r, .5, 18); M.cil('#d9332f', o.x, y + .16, o.z, o.r * 1.02, o.r * 1.02, .16, 18); M.bola('#f2c14e', o.x, y + .5, o.z, o.r * .9, .5); }
      continue;
    }
    const grupo = new T.Group(); grupo.position.y = y; G.add(grupo);
    if (o.t === 'pendulo') {
      for (const s of [-1, 1]) { M.geo(new T.CylinderGeometry(.09, .12, o.L + 1.3, 8), '#7a5233', s * 2.65, (o.L + .3) / 2, o.z, 0, 0, s * .08); } M.geo(new T.CylinderGeometry(.09, .09, 5.6, 8), '#8a6040', 0, o.L + .55, o.z, 0, 0, 1.5708);
      const B = new Monton(); for (const s of [-1, 1]) B.cil('#d8bf8a', 0, -o.L + .2, s * .3, .025, .025, o.L - .2, 5); B.geo(new T.CylinderGeometry(o.r, o.r, 1, 16), '#96693e', 0, -o.L, 0, 1.5708); for (const s of [-1, 1]) { B.geo(new T.CylinderGeometry(o.r * .86, o.r * .86, .03, 16), '#e3bd84', 0, -o.L, s * .5, 1.5708); B.geo(new T.TorusGeometry(o.r * .45, .02, 5, 18), '#b98750', 0, -o.L, s * .52); B.geo(new T.TorusGeometry(o.r + .01, .05, 6, 18), '#b8452f', 0, -o.L, s * .28); }
      const b = B.malla(); grupo.add(b); grupo.position.set(o.x, o.L + .55, o.z); b.position.y = 0; animar((s, t) => { b.rotation.z = Math.sin(t / o.per * Math.PI * 2 + (o.f || 0)) * o.am; });
    }
    if (o.t === 'rueda') {
      const B = new Monton(), az = azar(Math.round(o.per * 90)); if (o.v === 'nieve') { B.bola('#f6faff', 0, 0, 0, o.r, 1, 1, 1, 18); for (let i = 0; i < 12; i++) { const a = az() * 6.28, h = az() * 2 - 1, r = Math.sqrt(1 - h * h); B.bola(i % 3 ? '#dbe8f6' : '#c4d7ec', Math.cos(a) * r * o.r * .82, h * o.r * .82, Math.sin(a) * r * o.r * .82, .16, 1, 1, 1, 7); } } else { roca(B, 0, 0, 0, o.r * 1.06, az, '#a39a84'); for (let i = 0; i < 5; i++) { const a = i * 2.2; B.bola('#7c9a55', Math.cos(a) * o.r * .75, Math.sin(a * 1.7) * o.r * .5, Math.sin(a) * o.r * .75, .16, .8, 1, 1, 7); } }
      const b = B.malla(); G.add(b); const L = Math.hypot(o.a[0] - o.de[0], o.a[1] - o.de[1]), dx = (o.a[0] - o.de[0]) / L, dz = (o.a[1] - o.de[1]) / L, eje = new T.Vector3(dz, 0, -dx); animar((s, t) => { const q = cuerpos(o, t)[0], u = Math.hypot(q.ax - o.de[0], q.az - o.de[1]), k = Math.min(1, u / .5, (L - u) / .5); b.position.set(q.ax, (o.h ? o.h(q.ax, q.az) : 0) + o.r * .8, q.az); b.scale.setScalar(Math.max(.01, k)); b.setRotationFromAxisAngle(eje, u / o.r); });
      if (o.v === 'nieve') for (const p of [o.de, o.a]) { M.bola('#f8fbff', p[0], -.5, p[1], 1, .9, 1.1); }
    }
    if (o.t === 'compuerta') {
      const B = new Monton(); B.caja('#a59468', 0, 0, 0, o.w + .5, 1.15, .3); B.caja('#b8452f', 0, .84, .16, o.w + .3, .16, .02); for (let i = 0; i < 4; i++) { B.geo(new T.TorusGeometry(.15, .035, 6, 4), '#7f7150', -.6 + i * .4, .45, .16); } const b = B.malla(); grupo.add(b); animar((s, t) => grupo.position.set(o.x, o.y - .02 + subida(o, t) * 1.12, o.z));
    }
    if (o.t === 'bumper') {
      const B = new Monton(), c = COL[o.c % 3]; B.cil('#fbeed3', 0, 0, 0, o.r * .8, o.r * .8, .35, 24); B.geo(new T.TorusGeometry(o.r * .86, .08, 10, 28), c, 0, .2, 0, 1.5708); B.cil(c, 0, .33, 0, o.r, o.r * .92, .1, 24); B.geo(new T.CylinderGeometry(o.r * .55, o.r * .55, .02, 5), '#fff3d9', 0, .45, 0); const b = B.malla(); grupo.add(b); grupo.position.set(o.x, y, o.z); o.golpe = 0; animar((s) => { const k = Math.max(0, 1 - (s - (o.sg ?? -9)) * 4); b.scale.set(1 + k * .22, 1 - k * .2, 1 + k * .22); });
    }
    if (o.t === 'cangrejo') {
      const B = new Monton(), c = '#e8553a'; B.bola(c, 0, .28, 0, .34, .62, 1.35, 1, 18); B.bola('#ffb08a', 0, .2, .08, .3, .5, 1.2, .95, 14); for (const s of [-1, 1]) { B.cil(c, s * .14, .4, .14, .025, .025, .2, 6); B.bola('#fff', s * .14, .64, .15, .075); B.bola('#1c1c24', s * .14, .65, .21, .038); B.geo(new T.CapsuleGeometry(.055, .22, 4, 8), c, s * .5, .3, .2, .6, 0, -s * .8); B.bola(c, s * .62, .44, .32, .15, 1.1, .8, 1.1, 12); B.geo(new T.ConeGeometry(.07, .2, 8), c, s * .56, .6, .36, .3, 0, s * .3); B.geo(new T.ConeGeometry(.06, .18, 8), c, s * .7, .58, .36, .3, 0, -s * .3); for (let k = 0; k < 3; k++) B.geo(new T.CapsuleGeometry(.03, .22, 3, 6), '#cf4530', s * (.44 + k * .02), .12, -.14 + k * .14, 0, 0, s * .7); }
      const b = B.malla(); grupo.add(b); animar((s, t) => { const q = cuerpos(o, t)[0]; grupo.position.set((q.ax + q.bx) / 2, y + Math.abs(Math.sin(s * 11)) * .04, o.z); b.rotation.z = Math.sin(s * 11) * .06; });
    }
    if (o.t === 'carro') {
      const B = new Monton(), c = COL[o.c % 3]; B.geo(new T.CapsuleGeometry(.42, .6, 6, 18), '#2a2140', 0, .14, 0, 1.5708, 0, 1.5708, 1, 1, .38); B.geo(new T.CapsuleGeometry(.34, .56, 6, 18), c, 0, .28, 0, 1.5708, 0, 1.5708, 1, 1, .6); B.caja('#fbeed3', -.22, .42, 0, .16, .34, .5); B.bola('#fbeed3', .5, .34, .15, .06); B.bola('#fbeed3', .5, .34, -.15, .06); B.geo(new T.TorusGeometry(.1, .02, 6, 14), '#241c3c', .14, .55, 0, 0, 1.2, 0); B.cil('#fbeed3', -.36, .3, 0, .015, .015, 1.5, 5); B.geo(new T.ConeGeometry(.1, .3, 4), c, -.5, 1.72, 0, 0, 0, 1.57);
      grupo.add(B.malla()); let px = 0; animar((s, t) => { const q = cuerpos(o, t)[0], x = (q.ax + q.bx) / 2; grupo.position.set(x, y, (q.az + q.bz) / 2); const d = x - px; px = x; if (Math.abs(d) > 1e-4) { const m = d > 0 ? 0 : Math.PI; grupo.rotation.y += (m - grupo.rotation.y) * .15; } });
    }
    if (o.t === 'barra') {
      grupo.position.set(o.x, y, o.z); for (let i = 0; i < o.n; i++) {
        const B = new Monton(), c = ['#e8693a', '#2a9d97', '#8f5bb0'][i % 3]; B.geo(new T.CylinderGeometry(.075, .075, o.L, 10), '#fbeed3', o.L / 2, .2, 0, 0, 0, 1.5708); B.geo(new T.CylinderGeometry(.08, .08, .2, 10), '#e23d80', o.L * .55, .2, 0, 0, 0, 1.5708);
        const p = o.L - .45; B.cil('#f2c14e', p, .2, 0, .03, .03, 1.15, 8); B.geo(new T.CapsuleGeometry(.17, .38, 5, 12), c, p, .68, 0, 1.5708); B.geo(new T.CapsuleGeometry(.09, .28, 4, 10), c, p, .92, .3, .5); B.geo(new T.CapsuleGeometry(.075, .18, 4, 10), c, p, 1.08, .46, 1.9); B.geo(new T.BoxGeometry(.05, .34, .12), '#fff3d9', p, .98, .2, .5); for (const s of [-1, 1]) for (const k of [-1, 1]) B.geo(new T.CapsuleGeometry(.045, .26, 3, 8), c, p + s * .09, .42, k * .2, k * .5); B.caja('#f2b632', p, .82, 0, .3, .07, .26);
        const b = B.malla(); b.rotation.y = -i / o.n * Math.PI * 2; b.scale.z = -1; const g = new T.Group(); g.add(b); b.scale.z = 1; grupo.add(g);
      }
      animar((s, t) => grupo.rotation.y = -(t * o.w + (o.f || 0)));
    }
    if (o.t === 'orbita') { const l = Array.from({ length: o.n }, (_, i) => { const B = new Monton(); B.geo(cora(.36, .3), ['#e8455f', '#ffb3c7', '#f2b632'][i % 3], 0, .5, 0); B.cil('#fbeed3', 0, 0, 0, .24, .2, .1, 16); const b = B.malla(); G.add(b); return b; }); animar((s, t) => cuerpos(o, t).forEach((q, i) => { l[i].position.set(q.ax, y + Math.abs(Math.sin(s * 3 + i)) * .08, q.az); l[i].rotation.y = s * 1.4 + i; })); }
    if (o.t === 'rehilete') {
      // Torre con arco y rehilete enfrente
      M.caja('#e2467f', -1.2, -.5, -6.5, .96, 1.75, 1.8); M.caja('#e2467f', 1.2, -.5, -6.5, .96, 1.75, 1.8); M.caja('#e2467f', 0, 1.0, -6.5, 3.36, 1.9, 1.8); M.caja('#fff3d9', 0, 1.0, -5.59, 1.7, .14, .1); for (const s of [-1, 1]) M.caja('#fff3d9', s * .78, 0, -5.59, .14, 1.05, .1);
      M.caja('#fff3d9', 0, 2.85, -6.5, 3.6, .16, 2.04); for (let i = 0; i < 6; i++) M.caja('#e2467f', -1.45 + i * .58, 3, -5.7, .3, .28, .2); for (const s of [-1, 1]) { M.caja('#fff3d9', s * 1.2, .35, -5.58, .5, .62, .06); M.caja('#27405a', s * 1.2, .4, -5.56, .38, .52, .06); }
      const B = new Monton(), cs = ['#f2b632', '#1fa6a0', '#ee7032', '#8f5bb0']; for (let i = 0; i < o.n; i++) { const g = new T.BufferGeometry(), L = o.L; g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 0, L, 0, .78, L * .5, .3, 0, 0, 0, .78, L * .5, .3, 0, L, 0], 3)); g.computeVertexNormals(); g.rotateZ(-i / o.n * Math.PI * 2); B.geo(g, cs[i % 4]); const h = new T.BoxGeometry(.07, L, .05); h.translate(0, L / 2, -.02); h.rotateZ(-i / o.n * Math.PI * 2); B.geo(h, '#fff3d9'); } B.bola('#fff3d9', 0, 0, .1, .17); B.bola('#e23d80', 0, 0, .22, .1);
      const b = B.malla(matHoja); grupo.add(b); grupo.position.set(o.x, o.y, o.z); animar((s, t) => b.rotation.z = -(t * o.w + Math.PI)); 
    }
  }
  if (H.n === 'El kiosco') { const y = 2.7; M.geo(new T.TorusGeometry(1.55, .07, 8, 6), '#fff7e4', 0, y, -8.6, 1.5708, 0, 0); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, L = 1.75, g = new T.CylinderGeometry(.035, .035, L, 6); M.geo(g, '#e23d80', Math.cos(a) * .78, y + .38, -8.6 + Math.sin(a) * .78, Math.sin(a) * -1.1, 0, Math.cos(a) * 1.1); } M.bola('#f2b632', 0, y + .8, -8.6, .15); }
  for (const q of H.rieles) {
    if (q.t === 'tubo') {
      const c = ['#e23d80', '#2a9d97', '#f0a93a'][q.col], cu = new T.CatmullRomCurve3(q.pts.map(p => new T.Vector3(p[0], p[1] + .02, p[2]))), L = q.pts.length; M.geo(new T.TubeGeometry(cu, 60, .25, 14), c); for (let i = 1; i < 8; i++) { const p = cu.getPointAt(i / 8), t = cu.getTangentAt(i / 8), g = new T.TorusGeometry(.27, .045, 8, 18); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), t)); g.translate(p.x, p.y, p.z); M.geo(g, '#fff3d9'); }
      for (const k of [0, 1]) { const p = cu.getPointAt(k), t = cu.getTangentAt(k); for (const [r, w, cc] of [[.31, .07, '#fff3d9']]) { const g = new T.TorusGeometry(r, w, 10, 24); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), t)); g.translate(p.x, p.y + .06, p.z); M.geo(g, cc); } const d = new T.CircleGeometry(.27, 20); d.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), t.clone().multiplyScalar(k ? 1 : -1))); d.translate(p.x + t.x * (k ? .02 : -.02), p.y + .06, p.z + t.z * (k ? .02 : -.02)); M.geo(d, '#1d1420'); }
    }
    if (q.t === 'rizo') {
      const pos = [], col = [], cr = new T.Color('#e8574a'), cw = new T.Color('#fbeed3'), P = q.pts, C = [0, .16 + 1.35, -5.6], N = P.map((p, i) => { if (i <= 6 || i >= P.length - 6) return [0, 1, 0]; const x = 0, y = C[1] - p[1], z = C[2] - p[2], L = Math.hypot(y, z); return [x, y / L, z / L]; }), W = .4;
      for (let i = 1; i < P.length; i++) { const v = [i - 1, i].map(k => [-W, W].map(s => [P[k][0] + s, P[k][1] - N[k][1] * RB, P[k][2] - N[k][2] * RB])); pos.push(...v[0][0], ...v[0][1], ...v[1][0], ...v[0][1], ...v[1][1], ...v[1][0]); const c = Math.floor(i / 2) % 2 ? cr : cw; for (let k = 0; k < 6; k++) col.push(c.r, c.g, c.b); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const r = new T.Mesh(g, matHoja); r.castShadow = r.receiveShadow = true; G.add(r);
      for (const s of [-W, W]) M.geo(new T.TubeGeometry(new T.CatmullRomCurve3(P.map((p, k) => new T.Vector3(p[0] + s, p[1] - N[k][1] * (RB - .06), p[2] - N[k][2] * (RB - .06)))), 120, .055, 8), '#f2c14e');
    }
    if (q.t === 'canon') {
      const B = new Monton(); B.geo(new T.CylinderGeometry(.44, .56, 2, 22).translate(0, .45, 0), '#d9332f'); B.geo(new T.TorusGeometry(.47, .1, 10, 26), '#f2c14e', 0, 1.42, 0, 1.5708); B.geo(new T.TorusGeometry(.54, .07, 10, 26), '#fbeed3', 0, .3, 0, 1.5708); B.geo(new T.CircleGeometry(.4, 22), '#17101f', 0, 1.46, 0, -1.5708); B.bola('#d9332f', 0, -.55, 0, .56);
      const b = B.malla(), g = new T.Group(); b.rotation.x = -.93; b.position.y = -.15; g.add(b); g.position.set(q.boca[0], .85, q.boca[2] + .75); G.add(g); for (const s of [-1, 1]) { M.geo(new T.CylinderGeometry(.55, .55, .14, 20), '#f2c14e', s * .75, .15, -5.75, 0, 0, 1.5708); M.geo(new T.CylinderGeometry(.18, .18, .2, 14), '#d9332f', s * .75, .15, -5.75, 0, 0, 1.5708); }
      M.geo(new T.RingGeometry(.34, .5, 30), '#ffe9b8', q.en[0], .012, q.en[1], -1.5708); animar((s, t) => { g.rotation.y = -anguloCanon(q, t); });
    }
  }
}
