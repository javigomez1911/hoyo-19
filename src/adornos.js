// Sombreros, estelas y partículas.
import * as T from 'three';
import { Monton } from './monton.js';
import { cora } from './obstaculos.js';
export const SOMBREROS = [['Sin nada', 0], ['Gorra', 0], ['Moño', 0], ['Charro', 15], ['Gato', 30], ['Navideño', 45], ['Chef', 70], ['Vaquero', 100], ['Corona', 150]];
export const ESTELAS = [['Sencilla', 0], ['Confeti', 20], ['Corazones', 40], ['Burbujas', 60], ['Fuego', 90], ['Arcoíris', 130]];
export const NIVEL_DIS = [0, 0, 0, 0, 10, 0, 20, 35, 15, 80, 110, 160];
export function hacerSombrero(k, col) {
  if (!k) return null; const M = new Monton(), G = new T.Group();
  if (k === 1) { M.geo(new T.SphereGeometry(.125, 16, 8, 0, 6.3, 0, 1.57), 'tela' + col, 0, 0, 0); M.geo(new T.CylinderGeometry(.115, .115, .018, 16, 1, false, -1.3, 2.6), 'tela#fff6e2', 0, .012, .07, 0, 0, 0, 1, 1, 1.5); M.bola('tela#fff6e2', 0, .125, 0, .016); }
  if (k === 2) { for (const s of [-1, 1]) { M.geo(new T.ConeGeometry(.075, .13, 12), 'tela#ee5f96', s * .075, .04, 0, 0, 0, s * 1.57, 1, 1, .55); M.geo(new T.ConeGeometry(.03, .1, 8), 'tela#c93f77', s * .03, -.005, .02, 0, 0, s * .5, 1, 1, .5); } M.bola('tela#c93f77', 0, .04, 0, .034); }
  if (k === 3) { M.cil('tela#d8a95c', 0, .0, 0, .29, .2, .03, 28); M.geo(new T.TorusGeometry(.285, .026, 8, 30), 'tela#a8332e', 0, .035, 0, 1.5708); M.geo(new T.ConeGeometry(.12, .25, 16), 'tela#d8a95c', 0, .145, 0); M.geo(new T.TorusGeometry(.115, .02, 8, 20), 'tela#a8332e', 0, .045, 0, 1.5708); for (let i = 0; i < 10; i++) M.bola('laca#fff3d9', Math.cos(i * .628) * .235, .036, Math.sin(i * .628) * .235, .014); }
  if (k === 4) { for (const s of [-1, 1]) { M.geo(new T.ConeGeometry(.062, .13, 4), 'tela#3b2f3a', s * .085, .035, 0, 0, .78, -s * .3); M.geo(new T.ConeGeometry(.036, .085, 4), 'tela#ff9db8', s * .086, .03, .02, 0, .78, -s * .3); } M.geo(new T.TorusGeometry(.13, .012, 6, 20, 3.14), 'tela#3b2f3a', 0, -.05, 0); }
  if (k === 5) { M.geo(new T.TorusGeometry(.12, .034, 8, 22), 'tela#ffffff', 0, .0, 0, 1.5708); M.geo(new T.ConeGeometry(.115, .2, 14), 'tela#d5302e', 0, .1, 0); M.geo(new T.ConeGeometry(.06, .16, 10), 'tela#d5302e', .06, .19, 0, 0, 0, -1.0); M.bola('tela#ffffff', .135, .22, 0, .04); }
  if (k === 6) { M.cil('tela#ffffff', 0, 0, 0, .1, .11, .12, 16); for (let i = 0; i < 6; i++) M.bola('tela#ffffff', Math.cos(i * 1.047) * .075, .16, Math.sin(i * 1.047) * .075, .07); M.bola('tela#ffffff', 0, .2, 0, .08); }
  if (k === 7) { M.geo(new T.CylinderGeometry(.24, .24, .02, 24), 'tela#7a4a2a', 0, .01, 0, 0, 0, 0, 1, 1, .8); for (const s of [-1, 1]) M.geo(new T.CylinderGeometry(.05, .05, .02, 12), 'tela#7a4a2a', s * .21, .03, 0, 0, 0, s * .8, 1, 1, 3); M.cil('tela#7a4a2a', 0, .015, 0, .125, .1, .13, 16); M.cil('laca#2a1a1e', 0, .02, 0, .128, .124, .03, 16); }
  if (k === 8) { M.cil('metal#f2b632', 0, -.01, 0, .115, .12, .06, 16); for (let i = 0; i < 6; i++) { const a = i * 1.047; M.geo(new T.ConeGeometry(.036, .1, 6), 'metal#f2b632', Math.cos(a) * .105, .09, Math.sin(a) * .105); M.bola(['tela#d5302e', 'laca#2f7fd6'][i % 2], Math.cos(a) * .118, .02, Math.sin(a) * .118, .018); } }
  const m = M.malla(); G.add(m); return G;
}
const CONF = ['#cf2f2a', '#f2b632', '#1fa6a0', '#ee5f96', '#fff3db', '#2f7fd6'].map(c => new T.Color(c));
const F = ['#ffdf6b', '#ff9a35', '#e8452c'].map(c => new T.Color(c));
class Pila { // partículas instanciadas
  constructor(esc, geo, n, mat) { this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ v: 0 })); this.m = new T.InstancedMesh(geo, mat, n); this.m.frustumCulled = false; this.m.setColorAt(0, new T.Color('#fff')); this.m.instanceMatrix.setUsage(T.DynamicDrawUsage); esc.add(this.m); this.o = new T.Object3D(); }
  pon(x, y, z, vx, vy, vz, e, vida, col, g = 9, giro = 0, roce = 0) { const p = this.p[this.i]; Object.assign(p, { x, y, z, vx, vy, vz, e, v: vida, v0: vida, g, giro, roce, a: Math.random() * 6 }); this.m.setColorAt(this.i, col); this.m.instanceColor.needsUpdate = true; this.i = (this.i + 1) % this.n; }
  paso(dt, cam) { const o = this.o; let vivo = false; for (let i = 0; i < this.n; i++) { const p = this.p[i]; if (p.v <= 0) { if (p.v !== -9) { p.v = -9; o.scale.setScalar(0); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); vivo = true; } continue; } vivo = true; p.v -= dt; p.vy -= p.g * dt; const k = 1 - p.roce * dt; p.vx *= k; p.vy *= k; p.vz *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; o.position.set(p.x, p.y, p.z); const u = Math.max(0, p.v / p.v0); o.scale.setScalar(p.e * Math.min(1, u * 2.2)); if (p.giro) { p.a += dt * p.giro; o.rotation.set(p.a, p.a * .7, p.a * 1.3); } else if (cam) o.quaternion.copy(cam.quaternion); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); } if (vivo) this.m.instanceMatrix.needsUpdate = true; }
}
export function hacerEfectos(esc) {
  const a = new Pila(esc, new T.SphereGeometry(1, 8, 6), 260, new T.MeshBasicMaterial({ fog: false })), b = new Pila(esc, new T.PlaneGeometry(1, .6), 320, new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false })), c = new Pila(esc, cora(1, .1), 60, new T.MeshBasicMaterial({ fog: false }));
  const R = (v = 1) => (Math.random() - .5) * 2 * v, col = new T.Color(); let anillos = [];
  const E = {
    polvo(x, y, z, n, color, f = 1) { col.set(color); for (let i = 0; i < n; i++) a.pon(x, y, z, R(1.2 * f), Math.random() * 1.6 * f, R(1.2 * f), .035 + Math.random() * .045, .35 + Math.random() * .3, col, 3, 0, 2); },
    agua(x, y, z) { for (let i = 0; i < 34; i++) { const q = Math.random() * 6.28, r = .5 + Math.random() * 1.3; col.set(i % 3 ? '#dff8f6' : '#7fd6d6'); a.pon(x, y, z, Math.cos(q) * r, 2.5 + Math.random() * 3.2, Math.sin(q) * r, .04 + Math.random() * .07, .7 + Math.random() * .3, col, 11); } E.anillo(x, y + .03, z, '#ffffff', 1.6); E.anillo(x, y + .04, z, '#ffffff', .9); },
    confeti(x, y, z, n = 70, f = 1) { for (let i = 0; i < n; i++) b.pon(x, y, z, R(2.2 * f), 3 + Math.random() * 4.2 * f, R(2.2 * f), .1 + Math.random() * .07, 1.5 + Math.random() * 1.2, CONF[i % 6], 5.5, 6 + Math.random() * 6, .9); },
    corazones(x, y, z, n = 10) { for (let i = 0; i < n; i++) c.pon(x + R(.3), y, z + R(.3), R(.7), 1.2 + Math.random() * 1.6, R(.7), .09 + Math.random() * .08, 1.1 + Math.random() * .6, CONF[i % 2 ? 3 : 0], .4, 0, 1); },
    cohete(x, y, z) { const k = CONF[Math.floor(Math.random() * 6)]; for (let i = 0; i < 46; i++) { const q = Math.random() * 6.28, h = R(1), r = Math.sqrt(1 - h * h) * 3.6; a.pon(x, y, z, Math.cos(q) * r, h * 3.6, Math.sin(q) * r, .1, 1 + Math.random() * .5, i % 5 ? k : CONF[4], 2.2, 0, 1.4); } },
    chispa(x, y, z, color, n = 10) { col.set(color); for (let i = 0; i < n; i++) a.pon(x, y, z, R(2.6), Math.random() * 2.6, R(2.6), .045, .35 + Math.random() * .2, col, 6); },
    anillo(x, y, z, color, r = 1) { const m = new T.Mesh(new T.RingGeometry(.86, 1, 40).rotateX(-1.5708), new T.MeshBasicMaterial({ color, transparent: true, depthWrite: false, side: T.DoubleSide, fog: false })); m.position.set(x, y, z); m.scale.setScalar(.01); esc.add(m); anillos.push({ m, t: 0, r }); },
    estela(k, x, y, z, color, v, s) {
      if (k === 0) { col.set(color).lerp(CONF[4], .45); a.pon(x, y, z, 0, 0, 0, .085, .32, col, 0); }
      else if (k === 1) b.pon(x, y, z, R(.5), .8 + Math.random(), R(.5), .1, .8, CONF[Math.floor(Math.random() * 6)], 3, 8);
      else if (k === 2) { if (Math.random() < .5) c.pon(x, y, z, R(.2), .5, R(.2), .075, .8, CONF[Math.random() < .5 ? 0 : 3], 0); }
      else if (k === 3) { col.set(Math.random() < .5 ? '#c8f3f4' : '#ffffff'); a.pon(x + R(.08), y, z + R(.08), R(.2), .7 + Math.random() * .5, R(.2), .03 + Math.random() * .06, .9, col, -.4); }
      else if (k === 4) { a.pon(x + R(.05), y, z + R(.05), R(.2), .6 + Math.random() * .6, R(.2), .07 + Math.random() * .06, .36, F[Math.floor(Math.random() * 3)], -1); }
      else { col.setHSL((s * .7) % 1, .75, .58); a.pon(x, y, z, 0, 0, 0, .1, .6, col, 0); }
    },
    paso(dt, cam) { dt = Math.min(dt, .05); a.paso(dt, cam); b.paso(dt); c.paso(dt, cam); anillos = anillos.filter(q => { q.t += dt * 1.9; if (q.t >= 1) { esc.remove(q.m); q.m.geometry.dispose(); q.m.material.dispose(); return false; } q.m.scale.setScalar(q.r * (1 - (1 - q.t) ** 3)); q.m.material.opacity = 1 - q.t; return true; }); },
  }; return E;
}
