// Junta muchas piezas en una malla por material. El color se escribe "material#tinte" o "#tinte".
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { material, losa, modelo } from './materiales.js';
export { uBola } from './materiales.js';
const c0 = new T.Color(), v0 = new T.Vector3(), e0 = new T.Euler(), q0 = new T.Quaternion(), s0 = new T.Vector3(), NUL = new T.Matrix4();
const TAU = Math.PI * 2;
export function ponUV(g, mat) { // g sin índice; medidas reales en metros
  const [L, veta] = losa(mat), t = g.type, a = g.parameters || {}, u = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal, N = p.count, o = new Float32Array(N * 2); let k = null;
  if (u && /^(Cylinder|Cone)/.test(t)) k = [Math.max(1, Math.round((a.radiusTop ?? 0 + a.radiusBottom ?? a.radius) * (a.thetaLength || TAU) / L * 2) / 2) || 1, a.height / L]; else if (u && /^Sphere/.test(t)) k = [Math.max(1, Math.round(TAU * a.radius / L)), Math.PI * a.radius / L]; else if (u && /^Torus/.test(t)) k = [Math.max(1, Math.round(a.radius * TAU / L)), TAU * a.tube / L]; else if (u && /^Tube/.test(t)) k = [6 / L, 1.5 / L];
  if (k) { const tapa = /^(Cylinder|Cone)/.test(t); for (let i = 0; i < N; i++) { if (tapa && Math.abs(n.getY(i)) > .99) { o[i * 2] = p.getX(i) / L; o[i * 2 + 1] = p.getZ(i) / L; } else { let x = u.getX(i) * k[0], y = u.getY(i) * k[1]; if (veta === 'u' || /^(Torus|Tube)/.test(t) && veta === 'v') [x, y] = [y, x]; o[i * 2] = x; o[i * 2 + 1] = y; } } }
  else {
    g.computeBoundingBox(); const b = g.boundingBox, d = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z], lar = d.indexOf(Math.max(...d)), of = (g.id * .377) % 1;
    for (let i = 0; i < N; i++) { const P = [p.getX(i), p.getY(i), p.getZ(i)], A = [n.getX(i), n.getY(i), n.getZ(i)].map(Math.abs), e = A[1] > .6 ? 1 : A[0] > A[2] ? 0 : 2; let x = e === 0 ? 2 : 0, y = e === 1 ? 2 : 1; if (veta) { const q = veta === 'v' ? y : x; if (q !== lar && e !== lar) [x, y] = [y, x]; } o[i * 2] = P[x] / L + of; o[i * 2 + 1] = P[y] / L + of; }
  }
  g.setAttribute('uv', new T.BufferAttribute(o, 2));
}
export class Monton {
  constructor() { this.l = []; this.base = new T.Matrix4(); this.pila = []; this.nieve = false; }
  en(x, y, z, ry = 0, s = 1, fn, rx = 0, rz = 0) {
    this.pila.push(this.base.clone()); this.base.multiply(new T.Matrix4().compose(v0.set(x, y, z).clone(), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(s, s, s)));
    fn(this); this.base = this.pila.pop(); return this;
  }
  geo(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    const [mat, tin] = color.includes('#') ? color.split('#') : [color, 'fff'], par = g.parameters, ty = g.type; g = g.index ? g.toNonIndexed() : g.clone(); g.parameters = par; g.type = ty;
    const bm = mat.split('*')[0]; if (!bm.startsWith('h_')) ponUV(g, bm); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.color) { c0.set('#' + tin); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c0.r; a[i * 3 + 1] = c0.g; a[i * 3 + 2] = c0.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); }
    g.applyMatrix4(new T.Matrix4().compose(v0.set(x, y, z), q0.setFromEuler(e0.set(rx, ry, rz)), s0.set(sx, sy, sz))); g.applyMatrix4(this.base); g.userData.m = this.nieve && !mat.includes('*') && mat !== 'foco' && mat !== 'nieve' ? mat + '*n' : mat; this.l.push(g); return this;
  }
  caja(c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) { return this.geo(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, rx, ry, rz); }
  cil(c, x, y, z, r1, r2, h, n = 18, rx = 0, rz = 0) { return this.geo(new T.CylinderGeometry(r2, r1, h, n), c, x, y + h / 2, z, rx, 0, rz); }
  bola(c, x, y, z, r, sy = 1, sx = 1, sz = 1, n = 20) { return this.geo(new T.SphereGeometry(r, n, Math.ceil(n * .7)), c, x, y, z, 0, 0, 0, sx, sy, sz); }
  malla(sombra = true) {
    const G = new T.Group(), por = new Map(); for (const g of this.l) { const k = g.userData.m || ''; (por.get(k) || por.set(k, []).get(k)).push(g); }
    for (const [k, l] of por) { l.forEach(g => { g.userData = {}; }); const m = new T.Mesh(mergeGeometries(l), material(k)); m.castShadow = sombra && !k.startsWith('foco'); m.receiveShadow = m.castShadow; G.add(m); } this.l.forEach(g => g.dispose()); this.l = []; return G;
  }
}
// Copias de modelos escaneados: una malla instanciada por pieza
export class Bosque {
  constructor() { this.m = new Map(); this.o = new T.Object3D(); }
  // v elige variante; h es la altura final en metros (o escala si es negativa)
  pon(k, v, x, y, z, h = -1, ry = 0, rx = 0, rz = 0, col) {
    const S = modelo(k); if (!S) return; const n = S.children, e = v < 0 ? null : n[v % n.length], c = v < 0 ? 'todo' : v % n.length, id = k + c; let q = this.m.get(id);
    if (!q) { const ps = []; (e || S).traverse(o => { if (o.isMesh) ps.push(o); }); const b = new T.Box3().setFromObject(e || S); q = { ps, alto: b.max.y - b.min.y, min: b.min.y, l: [] }; this.m.set(id, q); }
    const s = h < 0 ? -h : h / q.alto; this.o.position.set(x, y, z); this.o.rotation.set(rx, ry, rz); this.o.scale.setScalar(s); this.o.updateMatrix(); q.l.push([this.o.matrix.clone(), col]);
  }
  malla(sombra = true) {
    const G = new T.Group(), M = new T.Matrix4(); for (const q of this.m.values()) for (const p of q.ps) { const im = new T.InstancedMesh(p.geometry, p.material, q.l.length); q.l.forEach(([m, c], i) => { im.setMatrixAt(i, M.multiplyMatrices(m, p.matrixWorld)); if (c) im.setColorAt(i, c0.set(c)); }); im.castShadow = sombra && !p.material.isMeshBasicMaterial; im.receiveShadow = true; im.userData.fija = 1; im.computeBoundingSphere(); G.add(im); }
    return G;
  }
}
export const azar = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
export const mezcla = (a, b, t) => '#' + new T.Color(a).lerp(new T.Color(b), t).getHexString();
