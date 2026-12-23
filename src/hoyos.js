// Los 54 hoyos. El tiro siempre arranca hacia -z.
import { C, P, R, union, menos, cinta, suave } from './forma.js';
const ondas = (z, z0, a, w) => a * Math.exp(-(((z - z0) / w) ** 2));
const paso = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const RIZO = (() => { const p = []; const r = 1.35; for (let i = 0; i <= 6; i++) p.push([0, .16, -4.7 - i * .15]); for (let i = 1; i <= 40; i++) { const a = i / 40 * Math.PI * 2; p.push([.62 * i / 40, .16 + r - r * Math.cos(a), -5.6 - r * Math.sin(a)]); } for (let i = 1; i <= 5; i++) p.push([.62, .16, -5.6 - i * .15]); return p; })();
const tubo = (...p) => suave(p, 12);

// Montaña rusa: la altura depende de qué tan avanzado va uno en el camino
const MR = suave([[0, 1], [0, -2], [0, -6], [2.4, -9.2], [6, -9.6], [8.6, -7], [8.8, -3.4], [11.4, -.8], [14.6, -2.4], [15, -6.4], [15, -10], [15, -12.5]], 8);
const MRs = [0]; for (let i = 1; i < MR.length; i++) MRs.push(MRs[i - 1] + Math.hypot(MR[i][0] - MR[i - 1][0], MR[i][1] - MR[i - 1][1]));
export const avanceMR = (x, z) => {
  let m = 1e9, s = 0;
  for (let i = 1; i < MR.length; i++) {
    const a = MR[i - 1], ex = MR[i][0] - a[0], ez = MR[i][1] - a[1], L = MRs[i] - MRs[i - 1], u = Math.max(0, Math.min(1, ((x - a[0]) * ex + (z - a[1]) * ez) / (L * L)));
    const d = (x - a[0] - ex * u) ** 2 + (z - a[1] - ez * u) ** 2; if (d < m) { m = d; s = MRs[i - 1] + L * u; }
  }
  return s;
};
const alturaMR = (x, z) => { const s = avanceMR(x, z); return 2.8 - 2.5 * paso(s, 3.5, 12) + 1 * paso(s, 14.5, 20) - 1.3 * paso(s, 22, 29); };

// Altura según lo recorrido en un camino cualquiera
const porCamino = (pts, f) => {
  const S = [0]; for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return (x, z) => { let m = 1e9, s = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], ex = pts[i][0] - a[0], ez = pts[i][1] - a[1], L = S[i] - S[i - 1], u = Math.max(0, Math.min(1, ((x - a[0]) * ex + (z - a[1]) * ez) / (L * L))), d = (x - a[0] - ex * u) ** 2 + (z - a[1] - ez * u) ** 2; if (d < m) { m = d; s = S[i - 1] + L * u; } } return f(s); };
};
const TRINEO = suave([[0, 1.1], [0, -2], [.4, -5], [3.2, -7.4], [3.4, -10.4], [.2, -12.6], [-3, -14.6], [-3, -17.6], [-1, -20], [-1, -22.5]], 8);
const GMR = suave([[0, 1], [0, -5], [0, -10], [3, -14], [8, -14], [11, -10], [11, -5], [14, -1], [19, -2], [21, -7], [21, -14], [18, -19], [12.8, -20]], 8);
const DES = suave([[0, 1.1], [0, -4], [3, -8], [3.4, -13], [0, -17], [-3.4, -20], [-3, -25], [1, -28.6], [3.6, -32], [2.2, -36], [2, -39.4]], 8);
const caracol = Array.from({ length: 60 }, (_, i) => { const u = i / 59, a = Math.PI / 2 + u * Math.PI * 3.15, r = 6.3 - 5.0 * u; return [Math.cos(a) * r, -6.3 + Math.sin(a) * r]; });
const corazon = (cx, cz, s) => P(Array.from({ length: 72 }, (_, i) => { const a = i / 72 * Math.PI * 2; return [cx + s * 16 * Math.sin(a) ** 3, cz + s * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * -1]; }));

export const HOYOS = [
/* ---------- Playa ---------- */
{ n: 'El arranque', par: 2, mundo: 0, tee: [0, 0], copa: [1.7, -10.9], ruta: [[0, 0], [.6, -7.5], [1.7, -10.9]],
  pisos: [{ forma: union(R(-1.5, -10, 1.5, 1.2), C(1.1, -10.6, 2.5)) }],
  zonas: [{ t: 'arena', forma: C(-.6, -11.3, .85) }],
  obst: [{ t: 'poste', x: -.35, z: -5.2, r: .42, v: 'roca' }], regalos: [[.9, -6.5]] },
{ n: 'La ola', par: 2, mundo: 0, tee: [0, 0], copa: [0, -13.6], ruta: [[0, 0], [0, -13.6]],
  pisos: [{ forma: R(-1.6, -15.2, 1.6, 1.2), h: (x, z) => ondas(z, -4.6, .5, 1.15) + ondas(z, -8.8, .72, 1.25) }], regalos: [[.8, -11]] },
{ n: 'El muelle', par: 3, mundo: 0, tee: [0, 0], copa: [5.4, -13.8], ruta: [[0, 0], [0, -6.6], [5, -6.9], [5.2, -13.8]], agua: true,
  pisos: [{ forma: union(cinta([[0, 0], [0, -6.8], [5, -6.8], [5, -13]], 2.1), C(5.2, -13.7, 2.1)), madera: 1, abrir: [R(-2, -5, 2, -1.6, 0), R(1.6, -9, 3.4, -4.6, 0), R(3, -10.9, 7, -8.6, 0)] }], regalos: [[2.5, -6.8]] },
{ n: 'Los cangrejos', par: 2, mundo: 0, tee: [0, 0], copa: [0, -12], ruta: [[0, 0], [0, -12]],
  pisos: [{ forma: R(-2.2, -13.6, 2.2, 1.2) }],
  zonas: [{ t: 'arena', forma: C(-2, -9.8, 1.1) }, { t: 'arena', forma: C(2, -9.8, 1.1) }],
  obst: [{ t: 'cangrejo', x: 0, z: -4, am: 1.4, per: 3.4 }, { t: 'cangrejo', x: 0, z: -7.4, am: 1.4, per: 2.7, f: 2 }], regalos: [[0, -5.7]] },
{ n: 'El caracol', par: 4, mundo: 0, tee: [caracol[2][0], caracol[2][1]], copa: [0, -6.3], ruta: [...caracol.filter((_, i) => i % 5 === 0), [0, -6.3]],
  pisos: [{ forma: union(cinta(caracol, 2.1), C(0, -6.3, 1.45)), h: (x, z) => .13 * Math.hypot(x, z + 6.3) }], regalos: [[caracol[26][0], caracol[26][1]]] },
{ n: 'Salto del delfín', par: 3, mundo: 0, tee: [0, 0], copa: [1.3, -14.4], ruta: [[0, 0], [0, -6], [0, -11], [1.3, -14.4]], agua: true,
  pisos: [{ forma: R(-1.6, -6, 1.6, 1.2, .3), h: (x, z) => z < -3.2 ? .32 * (-3.2 - z) * paso(-z, 3.2, 3.7) : 0, abrir: [R(-1.5, -6.5, 1.5, -5.7, 0)] },
    { forma: C(0, -13, 3.7), alto: .55, abrir: [R(-2.5, -11.2, 2.5, -8.5, 0)] }],
  obst: [{ t: 'poste', x: -1.5, z: -14, r: .38, v: 'roca' }], regalos: [[0, -3]] },
/* ---------- Pueblo ---------- */
{ n: 'El rehilete', par: 2, mundo: 1, tee: [0, 0], copa: [0, -12], ruta: [[0, 0], [0, -12]],
  pisos: [{ forma: menos(R(-1.7, -13.6, 1.7, 1.2), R(-2, -7.4, -.72, -5.6, 0), R(.72, -7.4, 2, -5.6, 0)) }],
  obst: [{ t: 'rehilete', x: 0, z: -5.25, y: 1.75, L: 1.72, w: 1.25, n: 4 }], regalos: [[-.9, -9.5]] },
{ n: 'El callejón', par: 3, mundo: 1, tee: [0, 0], copa: [3, -15.2], ruta: [[0, 0], [0, -4], [3, -6.6], [0, -9.4], [3, -12.2], [3, -15.2]],
  pisos: [{ forma: cinta([[0, .2], [0, -4], [3, -6.6], [0, -9.4], [3, -12.2], [3, -15.4]], 2.3) }], regalos: [[0, -9.4]] },
{ n: 'El kiosco', par: 3, mundo: 1, tee: [0, 0], copa: [0, -8.6], ruta: [[0, 0], [0, -8.6]],
  pisos: [{ forma: union(R(-1.3, -6, 1.3, 1.2), C(0, -8.6, 4.4)), h: (x, z) => .62 * (1 - paso(Math.hypot(x, z + 8.6), 1.25, 3)) }],
  obst: Array.from({ length: 6 }, (_, i) => ({ t: 'poste', x: Math.cos(i * Math.PI / 3) * 1.55, z: -8.6 + Math.sin(i * Math.PI / 3) * 1.55, r: .1, v: 'columna', alto: 2.4, y0: .3 })), regalos: [[3.1, -10]] },
{ n: 'Los topes', par: 3, mundo: 1, tee: [0, 0], copa: [-2.6, -15.6], ruta: [[0, 0], [0, -13.5], [-2.6, -15.6]],
  pisos: [{ forma: union(R(-1.5, -16.8, 1.5, 1.2), R(-4.2, -17, 1.5, -13.8)), h: (x, z) => [3, 6, 9, 11.5].reduce((a, q, i) => a + ondas(z, -q, .15 + i * .035, .36), 0) }],
  zonas: [{ t: 'arena', forma: C(-1, -7.5, .55) }, { t: 'arena', forma: C(.9, -10.3, .55) }], regalos: [[.6, -15.2]] },
{ n: 'El carrusel', par: 3, mundo: 1, tee: [0, 0], copa: [0, -15.4], ruta: [[0, 0], [2, -7], [0, -11], [0, -15.4]],
  pisos: [{ forma: union(R(-1.3, -5, 1.3, 1.2), C(0, -7.2, 3.7), R(-1.3, -16.8, 1.3, -9.8)) }],
  obst: [{ t: 'poste', x: 0, z: -7.2, r: .7, v: 'carrusel' }, { t: 'barra', x: 0, z: -7.2, L: 3.1, r0: .7, n: 3, w: .85 }], regalos: [[-2.6, -8.2]] },
{ n: 'Las tuberías', par: 3, mundo: 1, tee: [0, 0], copa: [1.2, -14.4], ruta: [[0, 0], [-2, -4.4], [2.3, -11.6], [1.2, -14.4]],
  pisos: [{ forma: R(-3, -5.1, 3, 1.2) }, { forma: C(0, -13, 3.6) }],
  zonas: [{ t: 'arena', forma: C(0, -12.6, .95) }],
  rieles: [
    { t: 'tubo', col: 0, en: [-2, -4.65], r: .36, dir: [0, -1], sal: [-.36, -.93], vs: 3.3, pts: tubo([-2, .16, -4.65], [-2, .16, -5.4], [-1.4, .5, -6.6], [.6, 1.1, -8], [2, .8, -9.2], [2.2, .3, -10.4], [2.0, .2, -11.2]) },
    { t: 'tubo', col: 1, en: [0, -4.65], r: .36, dir: [0, -1], sal: [0, -1], vs: 5, pts: tubo([0, .16, -4.65], [0, .16, -5.4], [0, .2, -7.4], [0, .2, -9], [0, .2, -10.2]) },
    { t: 'tubo', col: 2, en: [2, -4.65], r: .36, dir: [0, -1], sal: [-.3, -.95], vs: 5, pts: tubo([2, .16, -4.65], [2, .16, -5.4], [1.4, .25, -6.6], [-.6, .3, -8], [-2, .25, -9.2], [-2.2, .2, -10.4], [-2.1, .2, -11.2]) }], regalos: [[-1.8, -14.2]] },
/* ---------- Feria ---------- */
{ n: 'El pinball', par: 3, mundo: 2, tee: [0, 0], copa: [0, -13.4], ruta: [[0, 0], [0, -13.4]],
  pisos: [{ forma: menos(union(R(-2.9, -11.5, 2.9, 1.2), C(0, -12.4, 2.4)), P([[-2.95, -9.6], [-2.95, -12], [-1.5, -12]]), P([[2.95, -9.6], [1.5, -12], [2.95, -12]])) }],
  obst: [[0, -4], [-1.6, -6], [1.6, -6], [0, -8.1], [-1.9, -9.3], [1.9, -9.3]].map(([x, z], i) => ({ t: 'bumper', x, z, r: .42, k: 4.2, c: i % 3 })), regalos: [[0, -6]] },
{ n: 'El rizo', par: 2, mundo: 2, tee: [0, 0], copa: [.6, -13.6], ruta: [[0, 0], [0, -4.6], [.62, -6.5], [.6, -13.6]],
  pisos: [{ forma: union(R(-1.4, -3.6, 1.4, 1.2), R(-.5, -5, .5, -3.2, .05)) }, { forma: union(R(.12, -7.5, 1.12, -5.9, .05), R(-1.1, -15, 2.3, -7)) }],
  zonas: [{ t: 'turbo', forma: R(-.45, -3.9, .45, -2.9, .1), d: [0, -1], f: 9 }],
  rieles: [{ t: 'rizo', en: [0, -4.7], r: .3, dir: [0, -1], sal: [0, -1], pts: RIZO }], regalos: [[.6, -9]] },
{ n: 'Carros chocones', par: 3, mundo: 2, tee: [0, 0], copa: [0, -13.2], ruta: [[0, 0], [0, -13.2]],
  pisos: [{ forma: R(-2.8, -14.8, 2.8, 1.2, 1.2) }],
  obst: [{ t: 'carro', x: 0, z: -3.6, ax: 1.9, per: 4.2, c: 0 }, { t: 'carro', x: 0, z: -6.3, ax: -1.9, per: 3.5, f: 1, c: 1 }, { t: 'carro', x: 0, z: -9, ax: 1.9, per: 3, f: 2.4, c: 2 }, { t: 'poste', x: -1.4, z: -11.4, r: .3, v: 'poste' }, { t: 'poste', x: 1.4, z: -11.4, r: .3, v: 'poste' }], regalos: [[0, -7.6]] },
{ n: 'El hombre bala', par: 3, mundo: 2, tee: [0, 0], copa: [.9, -17], ruta: [[0, 0], [0, -4.8], [0, -13], [.9, -17]],
  pisos: [{ forma: R(-1.8, -5.6, 1.8, 1.2) }, { forma: C(0, -16, 4.1), alto: .7 }],
  zonas: [{ t: 'arena', forma: C(-1.9, -17.4, 1) }],
  rieles: [{ t: 'canon', en: [0, -4.75], r: .5, dir: [0, -1], boca: [0, 1.2, -6.4], vh: 9.2, vv: 7, am: .3, per: 4 }], regalos: [[0, -14]] },
{ n: 'Montaña rusa', par: 4, mundo: 2, postes: true, tee: [0, .2], copa: [15, -12.2], ruta: [...MR.filter((_, i) => i > 2 && i % 5 === 0), [15, -12.2]],
  pisos: [{ forma: union(cinta(MR, 2.2), C(15, -12.2, 1.8)), h: alturaMR, alto: .42 }],
  zonas: [{ t: 'turbo', forma: C(8.7, -5.2, .8), d: [.05, 1], f: 11 }], regalos: [[14.9, -4.8]] },
{ n: 'El corazón', par: 4, mundo: 2, tee: [0, 0], copa: [0, -14.2], ruta: [[0, 0], [0, -14.2]],
  pisos: [{ forma: union(R(-1.3, -9.6, 1.3, 1.2), corazon(0, -13.6, .31)), h: (x, z) => ondas(z, -4.2, .45, 1) + .32 * paso(Math.hypot(x, z + 14.2), .6, 4.5) * paso(-z, 7, 9.5) }],
  zonas: [{ t: 'turbo', forma: R(-.6, -7.3, .6, -6.2, .1), d: [0, -1], f: 6 }],
  obst: [{ t: 'orbita', x: 0, z: -14.2, R: 1.75, n: 3, r: .3, w: .9, v: 'corazon' }], regalos: [[-3, -15]] },
/* ---------- Selva ---------- */
{ n: 'Puente colgante', par: 2, mundo: 3, tee: [0, 0], copa: [0, -14], ruta: [[0, 0], [0, -14]], agua: true,
  pisos: [{ forma: union(R(-1.5, -2, 1.5, 1.2), R(-.95, -12.5, .95, -1), C(0, -13.4, 2.4)), h: (x, z) => .75 * (1 - paso(-z, 1.8, 6.4) + paso(-z, 6.6, 11.2)), abrir: [R(-1.2, -9.8, 1.2, -3.2, 0)], tablas: [-11.2, -1.8] }], regalos: [[0, -9]] },
{ n: 'Los troncos', par: 3, mundo: 3, tee: [0, 0], copa: [0, -13], ruta: [[0, 0], [0, -13]],
  pisos: [{ forma: R(-1.8, -14.6, 1.8, 1.2) }],
  obst: [{ t: 'pendulo', x: 0, z: -3.8, L: 3, am: .85, per: 3, r: .42 }, { t: 'pendulo', x: 0, z: -6.6, L: 3, am: .85, per: 2.6, f: 1.5, r: .42 }, { t: 'pendulo', x: 0, z: -9.4, L: 3, am: .85, per: 2.2, f: 3, r: .42 }], regalos: [[0, -8]] },
{ n: 'Las terrazas', par: 3, mundo: 3, tee: [0, 0], copa: [2.2, -14.8], ruta: [[0, 0], [0, -4], [2.6, -5.2], [2.4, -9.6], [-.4, -11], [-.4, -14.4], [2.2, -14.8]],
  pisos: [{ forma: R(-1.5, -5, 1.5, 1.2), h: () => 1.8, abrir: [R(.6, -5.6, 1.8, -2.6, 0)], alto: .3 },
    { forma: R(1.35, -10.4, 4.2, -2.6), h: () => 1.1, abrir: [R(1.2, -10.8, 1.7, -8, 0)], alto: .3 },
    { forma: R(-2, -16.2, 1.5, -8), h: () => .45, abrir: [R(1.2, -16, 1.8, -13, 0)], alto: .3 }, { forma: R(1.35, -16.4, 3.6, -12.8), alto: .3 }], regalos: [[3.3, -5]] },
{ n: 'El cenote', par: 3, mundo: 3, tee: [0, 0], copa: [0, -12.6], ruta: [[0, 0], [0, -2.2], [-3.4, -5], [-3.5, -9], [0, -12.6]], agua: true,
  pisos: [{ forma: menos(union(R(-1.2, -3, 1.2, 1.2), C(0, -7.4, 5.2), C(0, -12.4, 1.7)), C(0, -7.3, 2.1)), h: (x, z) => .5 + .05 * Math.max(0, Math.hypot(x, z + 7.3) - 2.1) + .5 * paso(Math.hypot(x, z + 7.3), 3.9, 5.4) * paso(Math.abs(x), 1.6, 3), abrir: [C(0, -7.3, 2.3)] }], regalos: [[4, -7.4]] },
{ n: 'Piedra rodante', par: 3, mundo: 3, tee: [0, 0], copa: [2.9, -14.6], ruta: [[0, 0], [0, -13.6], [2.9, -14.6]],
  pisos: [{ forma: union(R(-2.3, -16, 2.3, 1.2), R(-1.7, -16, 4.6, -13), R(-3.5, -6.4, -1.8, -4.6, .3), R(1.8, -10, 3.5, -8.2, .3)), h: (x, z) => 1.1 * paso(-z, 2, 12.5) }],
  // Lentas, más chicas y con rincones a los lados para refugiarse
  obst: [{ t: 'rueda', de: [-1, -15.2], a: [-1, 2], per: 10, r: .46, k: .1, e: .25, h: (x, z) => 1.1 * paso(-z, 2, 12.5), v: 'piedra' }, { t: 'rueda', de: [1, -12.6], a: [1, 2], per: 10, f: 5, r: .46, k: .1, e: .25, h: (x, z) => 1.1 * paso(-z, 2, 12.5), v: 'piedra' }], regalos: [[-2.7, -5.5]] },
{ n: 'La pirámide', par: 3, mundo: 3, tee: [0, 0], copa: [0, -13.6], ruta: [[0, 0], [0, -13.6]],
  pisos: [{ forma: union(R(-1.7, -4, 1.7, 1.2), R(-.95, -10, .95, -3), R(-2.5, -15.4, 2.5, -9)), h: (x, z) => 2.3 * paso(-z, 3.4, 9.2) }],
  zonas: [{ t: 'turbo', forma: R(-.7, -3.7, .7, -2.6, .1), d: [0, -1], f: 9 }],
  obst: [{ t: 'compuerta', x: 0, z: -10.9, w: 1.6, y: 2.3, per: 4 }, { t: 'poste', x: -1.65, z: -10.9, r: .5, v: 'columnaMaya', alto: 1.6, y0: 2.3 }, { t: 'poste', x: 1.65, z: -10.9, r: .5, v: 'columnaMaya', alto: 1.6, y0: 2.3 }], regalos: [[1.7, -14.6]] },
/* ---------- Nevada ---------- */
{ n: 'Lago congelado', par: 2, mundo: 4, tee: [0, 0], copa: [0, -12.4], ruta: [[0, 0], [0, -12.4]],
  pisos: [{ forma: union(R(-1.4, -4, 1.4, 1.2), C(0, -6.8, 3.9), R(-1.7, -14, 1.7, -9.6)) }],
  zonas: [{ t: 'hielo', forma: C(0, -6.8, 3.4) }],
  obst: [{ t: 'poste', x: -1, z: -5.8, r: .42, v: 'mono' }, { t: 'poste', x: 1.2, z: -8, r: .42, v: 'mono' }], regalos: [[-2.4, -7.4]] },
{ n: 'La avalancha', par: 3, mundo: 4, tee: [0, 0], copa: [0, -14], ruta: [[0, 0], [0, -14]],
  pisos: [{ forma: R(-1.9, -15.6, 1.9, 1.2), abrir: [R(-2.2, -5, 2.2, -3.6, 0), R(-2.2, -8.2, 2.2, -6.8, 0), R(-2.2, -11.4, 2.2, -10, 0)] }],
  obst: [{ t: 'rueda', de: [-4.6, -4.3], a: [4.6, -4.3], per: 4.4, r: .5, v: 'nieve' }, { t: 'rueda', de: [4.6, -7.5], a: [-4.6, -7.5], per: 3.9, f: 1, r: .5, v: 'nieve' }, { t: 'rueda', de: [-4.6, -10.7], a: [4.6, -10.7], per: 3.4, f: 2, r: .5, v: 'nieve' }], regalos: [[0, -9.1]] },
{ n: 'El trineo', par: 3, mundo: 4, postes: true, tee: [0, .2], copa: [-1, -22.2], ruta: [...TRINEO.filter((_, i) => i % 6 === 0 && i > 5), [-1, -22.2]],
  pisos: [{ forma: union(cinta(TRINEO, 2.2), C(-1, -22.2, 1.9)), h: porCamino(TRINEO, s => 3 - 2.4 * paso(s, 3, 22) - .5 * paso(s, 24, 27)), alto: .5 }],
  zonas: [{ t: 'hielo', forma: cinta(TRINEO.slice(12, 34), 1.4) }], regalos: [[3.3, -8.9]] },
{ n: 'Los trampolines', par: 3, mundo: 4, tee: [0, 0], copa: [.8, -17.8], ruta: [[0, 0], [0, -4.4], [0, -10], [0, -14], [.8, -17.8]],
  pisos: [{ forma: R(-1.5, -5, 1.5, 1.2), h: () => .5, abrir: [R(-1.4, -5.4, 1.4, -4.7, 0)] }, { forma: R(-2, -11.4, 2, -7), h: () => .5, abrir: [R(-1.8, -7.3, 1.8, -6.6, 0), R(-1.8, -11.8, 1.8, -11.1, 0)] }, { forma: C(0, -16.6, 3.2), h: () => .5, abrir: [R(-2.2, -14.4, 2.2, -13, 0)] }],
  zonas: [{ t: 'salto', forma: C(0, -4.1, .62), d: [0, -1], v: 5, f: 6.2 }, { t: 'salto', forma: C(0, -10.4, .62), d: [0, -1], v: 5.2, f: 6.2 }], regalos: [[1.3, -9]] },
{ n: 'La ventisca', par: 3, mundo: 4, tee: [0, 0], copa: [0, -15.4], ruta: [[0, 0], [0, -15.4]],
  pisos: [{ forma: union(R(-1.5, -14, 1.5, 1.2), C(0, -15.2, 2.3)), abrir: [R(1.2, -6.2, 2, -3, 0), R(-2, -11.4, -1.2, -8.2, 0)] }],
  zonas: [{ t: 'aire', forma: R(-1.5, -6.6, 1.5, -2.6, 0), d: [1, 0], f: 1.7 }, { t: 'aire', forma: R(-1.5, -11.8, 1.5, -7.8, 0), d: [-1, 0], f: 1.7 }], regalos: [[0, -7.2]] },
{ n: 'Salto de esquí', par: 3, mundo: 4, postes: true, tee: [0, 0], copa: [0, -19], ruta: [[0, 0], [0, -9.8], [0, -14], [0, -19]],
  pisos: [{ forma: R(-1.3, -10, 1.3, 1.2, .3), h: (x, z) => 3.6 - 3.2 * paso(-z, 1.4, 8) + .75 * paso(-z, 8, 10.6), abrir: [R(-1.2, -10.5, 1.2, -9.7, 0)], alto: .4 },
    { forma: C(0, -17.4, 4.6), h: (x, z) => .035 * (x * x + (z + 19) ** 2) * .5, alto: .6, abrir: [R(-3.4, -14.6, 3.4, -12, 0)] }],
  obst: [{ t: 'poste', x: -2, z: -18.4, r: .42, v: 'mono' }, { t: 'poste', x: 2, z: -18.4, r: .42, v: 'mono' }], regalos: [[0, -15.5]] },
/* ---------- Cañón: sólo para valientes ---------- */
{ n: 'El filo', par: 4, mundo: 5, tee: [0, 0], copa: [0, -16.6], ruta: [[0, 0], [0, -4], [3.4, -6.6], [3.4, -10], [0, -12.6], [0, -16.6]],
  pisos: [{ forma: union(cinta([[0, 0], [0, -4], [3.4, -6.6], [3.4, -10], [0, -12.6], [0, -16]], 1.7), C(0, -16.6, 1.7), R(-1.1, -1, 1.1, 1.2)), abrir: [R(-3, -14.6, 6, -1.4, 0)] }], regalos: [[3.4, -8.3]] },
{ n: 'Las agujas', par: 4, mundo: 5, tee: [0, 0], copa: [0, -15], ruta: [[0, 0], [0, -15]],
  pisos: [{ forma: union(R(-1.9, -13.4, 1.9, 1.2), C(0, -14.6, 1.9)), abrir: [R(-2.4, -12, -1.6, -2.4, 0), R(1.6, -12, 2.4, -2.4, 0)] }],
  obst: [[-1.1, -3], [0, -3.4], [1.1, -3], [-.6, -5.4], [.6, -5.4], [-1.3, -7.6], [0, -7.6], [1.3, -7.6], [-.65, -9.8], [.65, -9.8], [0, -11.6]].map(([x, z]) => ({ t: 'poste', x, z, r: .24, v: 'aguja' })), regalos: [[0, -6.5]] },
{ n: 'Puente de los péndulos', par: 4, mundo: 5, tee: [0, 0], copa: [0, -14.6], ruta: [[0, 0], [0, -14.6]],
  pisos: [{ forma: union(R(-1.4, -1.8, 1.4, 1.2), R(-.75, -13, .75, -1), C(0, -14.4, 1.9)), abrir: [R(-1, -12.2, 1, -2.4, 0)], tablas: [-12.8, -1.7] }],
  obst: [[-3.6, 3.2, 0], [-6.2, 2.8, 1.5], [-8.8, 2.5, 3], [-11.2, 2.2, .7]].map(([z, per, f]) => ({ t: 'pendulo', x: 0, z, L: 3, am: .8, per, f, r: .4 })), regalos: [[0, -7.5]] },
{ n: 'La cornisa', par: 4, mundo: 5, tee: [.4, 0], copa: [.5, -16.4], ruta: [[.4, 0], [.9, -8], [.5, -16.4]],
  pisos: [{ forma: R(-1.7, -18, 1.7, 1.2), h: (x, z) => .13 * (x + 1.7) * paso(-z, 1.4, 4) * (1 - paso(-z, 12.6, 15)), abrir: [R(-2.2, -14.2, -1.3, -3, 0)] }],
  obst: [{ t: 'poste', x: .9, z: -6, r: .34, v: 'roca' }, { t: 'poste', x: .1, z: -10, r: .34, v: 'roca' }], regalos: [[1.2, -8]] },
{ n: 'Las mesetas', par: 4, mundo: 5, tee: [0, 0], copa: [-.5, -15.3], ruta: [[0, 0], [0, -2.3], [.5, -7.7], [2.1, -11.4], [-.5, -15.3]],
  pisos: [{ forma: R(-1.3, -3.2, 1.3, 1.2), alto: .4 }, { forma: C(0, -7, 1.7), alto: .4 }, { forma: C(2.6, -10.9, 1.7), alto: .4 }, { forma: C(0, -14.9, 2.2), alto: .4 }],
  zonas: [{ t: 'salto', forma: C(0, -2.3, .5), d: [0, -1], v: 6.6, f: 6.2 }, { t: 'salto', forma: C(.6, -7.9, .48), d: [.57, -.82], v: 5.3, f: 6.2 }, { t: 'salto', forma: C(2, -11.8, .48), d: [-.57, -.82], v: 5.6, f: 6.2 }], regalos: [[-.8, -6.6]] },
{ n: 'El molino', par: 4, mundo: 5, tee: [0, 0], copa: [0, -15], ruta: [[0, 0], [0, -3], [2.4, -7.4], [0, -11.6], [0, -15]],
  pisos: [{ forma: union(R(-1, -4.4, 1, 1.2), C(0, -7.4, 3.9), R(-1, -14, 1, -10.6), C(0, -14.8, 1.7)), abrir: [C(-3, -7.4, 2.6), C(3, -7.4, 2.6)] }],
  obst: [{ t: 'poste', x: 0, z: -7.4, r: .6, v: 'aguja' }, { t: 'barra', x: 0, z: -7.4, L: 3.5, r0: .5, n: 3, w: .8, v: 'tronco' }], regalos: [[2.4, -8.6]] },
{ n: 'La trepadora', par: 4, mundo: 5, tee: [0, 0], copa: [0, -15.2], ruta: [[0, 0], [0, -15.2]],
  pisos: [{ forma: union(R(-1.5, -12.6, 1.5, 1.2), C(0, -14.6, 2.4)), h: (x, z) => 2.7 * paso(-z, 2, 11) }],
  obst: [{ t: 'rueda', de: [.6, -11.4], a: [.6, 1.8], per: 8, r: .42, k: .1, e: .3, h: (x, z) => 2.7 * paso(-z, 2, 11), v: 'piedra' }, { t: 'poste', x: -1.4, z: -12.2, r: .62, v: 'aguja', y0: 2.7 }, { t: 'poste', x: 1.4, z: -12.2, r: .62, v: 'aguja', y0: 2.7 }], regalos: [[-.9, -7]] },
{ n: 'La corona', par: 5, mundo: 5, tee: [0, 0], copa: [0, -11.4], ruta: [[0, 0], [0, -11.4]],
  pisos: [{ forma: union(R(-1.2, -9, 1.2, 1.2), C(0, -11.4, 3.7)), h: (x, z) => .95 * (1 - paso(Math.hypot(x, z + 11.4), .8, 2.7)) }],
  obst: [{ t: 'orbita', x: 0, z: -11.4, R: 2.95, n: 3, r: .32, w: .7, v: 'bola' }], regalos: [[2.4, -13.6]] },
{ n: 'El colador', par: 5, mundo: 5, tee: [0, 0], copa: [0, -15], ruta: [[0, 0], [1.4, -4], [-1.2, -7.4], [1.2, -11], [0, -15]],
  pisos: (() => { const q = [[0, -3.4], [-1.5, -5.4], [1.4, -6], [.1, -7.9], [-1.5, -9.8], [1.5, -9.2], [0, -11.7]]; return [{ forma: menos(union(R(-2.3, -13.4, 2.3, 1.2), C(0, -14.4, 2.3)), ...q.map(([x, z]) => C(x, z, .58))), abrir: q.map(([x, z]) => C(x, z, .72)) }]; })(), regalos: [[0, -5.6]] },
{ n: 'Doble cañón', par: 5, mundo: 5, tee: [0, 0], copa: [.8, -25.6], ruta: [[0, 0], [0, -3.6], [0, -13], [0, -15.3], [.8, -25.6]],
  pisos: [{ forma: R(-1.4, -4.4, 1.4, 1.2) }, { forma: C(0, -14, 2.5), alto: .7 }, { forma: C(0, -25, 2.7), alto: .7 }],
  rieles: [{ t: 'canon', en: [0, -3.6], r: .42, dir: [0, -1], boca: [0, 1.2, -5.2], vh: 8.9, vv: 7, am: .22, per: 3.4 }, { t: 'canon', en: [0, -16.02], r: .42, dir: [0, -1], boca: [0, 1.2, -17.5], vh: 8.4, vv: 7, am: .26, per: 3 }], regalos: [[1.2, -14.6]] },
{ n: 'El espejismo', par: 5, mundo: 5, tee: [0, 0], copa: [0, -16.4], ruta: [[0, 0], [0, -5], [3.2, -8], [3.2, -12], [0, -14.8], [0, -16.4]],
  pisos: [{ forma: union(cinta([[0, 0], [0, -5], [3.2, -8], [3.2, -12], [0, -14.8]], 2.2), C(0, -16, 1.9)), abrir: [C(-1, -6, 1.1), C(4.3, -7.2, 1), C(4.4, -12.6, 1)] }],
  zonas: [{ t: 'hielo', forma: cinta([[0, -2.4], [0, -5], [3.2, -8], [3.2, -12], [1.4, -13.6]], 2.2) }], regalos: [[3.2, -10]] },
{ n: 'La última y nos vamos', par: 6, mundo: 5, tee: [0, 0], copa: [0, -24.4], ruta: [[0, 0], [0, -7], [4, -9.6], [4, -15], [0, -18.4], [0, -24.4]],
  pisos: [{ forma: union(cinta([[0, 0], [0, -7], [4, -9.6], [4, -15], [0, -18.4], [0, -23]], 2.2), C(0, -24, 2.3)), h: (x, z) => ondas(z, -12.4, .35, .8), abrir: [C(-.9, -8.2, 1), C(4.9, -16, 1)] }],
  obst: [{ t: 'pendulo', x: 0, z: -4, L: 3, am: .8, per: 2.8, r: .42 }, { t: 'poste', x: 3.3, z: -10.8, r: .26, v: 'aguja' }, { t: 'poste', x: 4.6, z: -14, r: .26, v: 'aguja' }, { t: 'compuerta', x: 0, z: -20.8, w: 2, y: 0, per: 3.6 }, { t: 'orbita', x: 0, z: -24.4, R: 1.35, n: 2, r: .24, w: 1.1, v: 'bola' }], regalos: [[2, -8.3]] },
/* ---------- Rutas largas: de 35 a 55 metros, con descansos y tramos distintos ---------- */
{ n: 'El gran muelle', larga: 1, par: 5, mundo: 0, tee: [0, 0], copa: [13, -16.6], agua: true, ruta: [[0, 0], [0, -13], [6.5, -13], [6.5, -2], [13, -2], [13, -16.6]],
  pisos: [{ forma: union(cinta([[0, 1], [0, -13], [6.5, -13], [6.5, -2], [13, -2], [13, -15.6]], 2.4), C(13, -16.4, 2.1)), madera: 1, h: (x, z) => x > 11 ? ondas(z, -8, .38, .9) + ondas(z, -11.4, .38, .9) : 0, abrir: [R(-2, -7.8, 2, -5.4, 0), R(2.4, -15, 4.4, -13.4, 0), R(5, -5.8, 5.6, -3.6, 0), R(9, -1.4, 11, 0, 0)] }],
  obst: [{ t: 'cangrejo', x: 0, z: -4.2, am: .75, per: 3.6 }, { t: 'cangrejo', x: 0, z: -9.6, am: .75, per: 3, f: 1.4 }, { t: 'poste', x: 3.2, z: -12.5, r: .3, v: 'roca' }, { t: 'compuerta', x: 6.5, z: -8.4, w: 2.4, y: 0, per: 4 }, { t: 'poste', x: 9.6, z: -2.6, r: .3, v: 'roca' }], regalos: [[6.5, -11]] },
{ n: 'Isla por isla', larga: 1, par: 5, mundo: 0, tee: [0, 0], copa: [12, -1.4], agua: true, ruta: [[0, 0], [0, -8.4], [0, -13.2], [1.4, -13.4], [6.4, -13.4], [12, -13.4], [12, -1.4]],
  pisos: [{ forma: R(-1.6, -9.2, 1.6, 1.2), alto: .4 }, { forma: C(0, -13.6, 2.4), alto: .4 }, { forma: union(R(4.2, -15.2, 13.6, -11.6), R(10.8, -12.6, 13.2, -2), C(12, -7, 2.9), C(12, -1.6, 2)), alto: .4 }],
  zonas: [{ t: 'salto', forma: C(0, -8.4, .55), d: [0, -1], v: 6.6, f: 6.2 }, { t: 'salto', forma: C(1.5, -13.6, .5), d: [1, 0], v: 6.6, f: 6.2 }, { t: 'arena', forma: C(8.6, -14.4, .7) }],
  obst: [{ t: 'poste', x: -.6, z: -3.4, r: .38, v: 'roca' }, { t: 'poste', x: .7, z: -5.6, r: .34, v: 'roca' }, { t: 'poste', x: 9.4, z: -12.6, r: .34, v: 'roca' }, { t: 'poste', x: 12, z: -7, r: .5, v: 'roca' }, { t: 'barra', x: 12, z: -7, L: 2.5, r0: .45, n: 2, w: .8, v: 'tronco' }], regalos: [[5.4, -12.4]] },
{ n: 'Por todo el pueblo', larga: 1, par: 5, mundo: 1, tee: [0, 0], copa: [4, -31], ruta: [[0, 0], [0, -7], [5, -10], [5, -16], [-1, -19], [-1, -27], [4, -31]],
  pisos: [{ forma: menos(union(cinta([[0, 1], [0, -7], [5, -10], [5, -16], [-1, -19], [-1, -27], [4, -30.6]], 2.4), C(-1, -23, 2.6), C(4, -31, 1.8)), R(3.6, -14.4, 4.28, -13, 0), R(5.72, -14.4, 6.4, -13, 0)), h: (x, z) => ondas(z, -3, .2, .4) + ondas(z, -5.4, .24, .4) }],
  obst: [{ t: 'rehilete', x: 5, z: -12.65, y: 1.75, L: 1.72, w: 1.1, n: 4 }, ...[0, 1, 2, 3, 4].map(i => ({ t: 'poste', x: -1 + Math.cos(i * 1.2566) * 1.35, z: -23 + Math.sin(i * 1.2566) * 1.35, r: .12, v: 'columna', alto: 2.2 })), { t: 'poste', x: 1.7, z: -28.7, r: .3, v: 'columna', alto: 1 }], regalos: [[2.2, -8.4]] },
{ n: 'La posada', larga: 1, par: 5, mundo: 1, tee: [0, 0], copa: [2, -14.2], ruta: [[0, 0], [-1.6, -8.2], [-5, -15], [-5, -25], [2, -25], [2, -14.2]],
  pisos: [{ forma: R(-2.6, -9.2, 2.6, 1.2) }, { forma: union(cinta([[-5, -13], [-5, -25], [2, -25], [2, -15]], 2.5), C(2, -14.4, 2)), h: (x, z) => x > .6 ? ondas(z, -20.6, .3, .7) + ondas(z, -18, .3, .7) : 0 }],
  obst: [{ t: 'poste', x: 0, z: -4.4, r: .5, v: 'carrusel' }, { t: 'barra', x: 0, z: -4.4, L: 2.1, r0: .5, n: 2, w: .8 }, { t: 'pendulo', x: -5, z: -18, L: 3, am: .7, per: 3, r: .38 }, { t: 'pendulo', x: -5, z: -21.4, L: 3, am: .7, per: 2.6, f: 1.4, r: .38 }],
  rieles: [{ t: 'tubo', col: 1, en: [-1.6, -8.8], r: .42, dir: [0, -1], sal: [0, -1], vs: 3.4, pts: tubo([-1.6, .16, -8.8], [-1.6, .16, -9.6], [-2.6, .5, -11], [-4.2, .4, -12.4], [-5, .2, -13.6], [-5, .18, -14.4]) },
    { t: 'tubo', col: 0, en: [1.6, -8.8], r: .28, dir: [0, -1], sal: [1, 0], vs: 3.6, pts: tubo([1.6, .16, -8.8], [1.6, .16, -9.6], [.4, .9, -12], [-1.6, 1.3, -16], [-2.7, 1.1, -21], [-2.6, .4, -24.2], [-1.4, .2, -25]) }], regalos: [[-1.4, -25.4]] },
{ n: 'Vuelta a la feria', larga: 1, par: 5, mundo: 2, tee: [0, 0], copa: [9, -11.4], ruta: [[0, 0], [0, -12.2], [0, -21], [0, -23.6], [9, -23.6], [9, -11.4]],
  pisos: [{ forma: R(-2.6, -13, 2.6, 1.2, 1) }, { forma: union(C(0, -23, 3.7), R(0, -24.9, 10.3, -22.3), R(7.7, -23, 10.3, -13), C(9, -12, 2.7)), alto: .7 }],
  zonas: [{ t: 'turbo', forma: R(4, -24.2, 5.4, -23, .1), d: [1, 0], f: 7 }],
  obst: [{ t: 'carro', x: 0, z: -3.8, ax: 1.6, per: 4.2, c: 0 }, { t: 'carro', x: 0, z: -6.6, ax: -1.6, per: 3.6, f: 1, c: 1 }, { t: 'bumper', x: -1.2, z: -9.2, r: .4, k: 4, c: 1 }, { t: 'bumper', x: 1.2, z: -9.2, r: .4, k: 4, c: 2 }, { t: 'bumper', x: 9, z: -19.4, r: .4, k: 3.4, c: 0 }, { t: 'orbita', x: 9, z: -11.4, R: 1.6, n: 2, r: .28, w: .8, v: 'corazon' }],
  rieles: [{ t: 'canon', en: [0, -12.1], r: .55, dir: [0, -1], boca: [0, 1.2, -13.7], vh: 9.2, vv: 7, am: .2, per: 4 }], regalos: [[2.6, -23.6]] },
{ n: 'La gran montaña rusa', larga: 1, par: 6, mundo: 2, postes: true, tee: [0, .2], copa: [12.6, -20], ruta: [...GMR.filter((_, i) => i > 2 && i % 6 === 0), [12.6, -20]],
  pisos: [{ forma: union(cinta(GMR, 2.4), C(12.6, -20, 1.9)), h: porCamino(GMR, s => 3.4 - 2.6 * paso(s, 5, 14) + 1.1 * paso(s, 17, 23) - 1.2 * paso(s, 26, 33) + .9 * paso(s, 36, 42) - 1.3 * paso(s, 46, 53)), alto: .46 }],
  zonas: [{ t: 'turbo', forma: C(9.6, -13, .8), d: [.75, .66], f: 9 }, { t: 'turbo', forma: C(16.8, -.7, .8), d: [1, -.1], f: 9 }], regalos: [[21, -10]] },
{ n: 'La expedición', larga: 1, par: 6, mundo: 3, tee: [0, 0], copa: [0, -34], ruta: [[0, 0], [0, -12], [-6, -15], [-6, -24], [0, -27.4], [0, -34]],
  pisos: [{ forma: union(cinta([[0, 1], [0, -12], [-6, -15], [-6, -24], [0, -27.4], [0, -33]], 2.6), C(0, -34, 2.2)), h: porCamino([[0, 1], [0, -12], [-6, -15], [-6, -24], [0, -27.4], [0, -36]], s => 1.7 - .8 * paso(s, 14, 19) - .7 * paso(s, 30, 35)), abrir: [R(-8, -21, -4, -17, 0)] }],
  obst: [{ t: 'pendulo', x: 0, z: -4, L: 3, am: .75, per: 3.2, r: .4, y: 1.7 }, { t: 'pendulo', x: 0, z: -7.4, L: 3, am: .75, per: 2.7, f: 1.5, r: .4, y: 1.7 }, { t: 'poste', x: -2.6, z: -13.6, r: .36, v: 'roca', y0: 1.2 }, { t: 'poste', x: -6.4, z: -18, r: .3, v: 'roca', y0: .9 }, { t: 'poste', x: -5.5, z: -20, r: .3, v: 'roca', y0: .9 }, { t: 'compuerta', x: 0, z: -30.8, w: 2.6, y: .2, per: 3.8 }], regalos: [[-6, -22.6]] },
{ n: 'El templo perdido', larga: 1, par: 5, mundo: 3, tee: [0, 0], copa: [8, -27], ruta: [[0, 0], [0, -13], [8, -13], [8, -27]],
  pisos: [{ forma: union(R(-1.4, -11, 1.4, 1.2), C(0, -13, 3.4), R(1, -14.2, 9.3, -11.8), R(6.7, -26, 9.3, -11.8), C(8, -27, 2.4)), h: (x, z) => x < 3.6 ? 1.9 * paso(-z, 3, 8.6) : 1.9 - 1.9 * paso(-z, 15.4, 22) }],
  zonas: [{ t: 'turbo', forma: R(-.8, -3.4, .8, -2.2, .1), d: [0, -1], f: 7 }],
  obst: [{ t: 'poste', x: 0, z: -13, r: .5, v: 'columna', alto: 1.8, y0: 1.9 }, { t: 'barra', x: 0, z: -13, L: 2.9, r0: .45, n: 2, w: .75, v: 'tronco', y: 1.9 }, { t: 'poste', x: 7.3, z: -24.4, r: .3, v: 'columna', alto: 1 }, { t: 'poste', x: 8.7, z: -24.4, r: .3, v: 'columna', alto: 1 }], regalos: [[5, -13]] },
{ n: 'Descenso helado', larga: 1, par: 6, mundo: 4, postes: true, tee: [0, 0], copa: [2, -39.6], ruta: [...DES.filter((_, i) => i > 2 && i % 6 === 0), [2, -39.6]],
  pisos: [{ forma: union(cinta(DES, 2.6), C(2, -39.6, 2.1)), h: porCamino(DES, s => 3.6 * (1 - paso(s, 4, 15) * .4 - paso(s, 18, 30) * .35 - paso(s, 33, 44) * .25)), alto: .5 }],
  zonas: [{ t: 'hielo', forma: C(3.4, -10.6, 2) }, { t: 'hielo', forma: C(-3.4, -21.6, 2) }, { t: 'arena', forma: C(3.8, -31.6, .8) }], regalos: [[0, -16]] },
{ n: 'El pueblo nevado', larga: 1, par: 5, mundo: 4, tee: [0, 0], copa: [0, -33], ruta: [[0, 0], [0, -11], [7, -11], [7, -22], [0, -22], [0, -33]],
  pisos: [{ forma: union(cinta([[0, 1], [0, -11], [7, -11], [7, -22], [0, -22], [0, -32]], 2.6), C(0, -33, 2.2)), h: (x, z) => x < 2 ? ondas(z, -27, .34, .9) : 0 }],
  zonas: [{ t: 'hielo', forma: R(2, -12.3, 8.3, -9.7, .3) }],
  obst: [{ t: 'compuerta', x: 0, z: -5.4, w: 2.6, y: 0, per: 4 }, { t: 'poste', x: 4, z: -11.4, r: .3, v: 'roca' }, { t: 'rueda', de: [7.6, -21.4], a: [7.6, -11.6], per: 8, r: .44, k: .1, e: .3, v: 'nieve' }, { t: 'poste', x: 3.4, z: -21.6, r: .3, v: 'roca' }, { t: 'pendulo', x: 0, z: -29.6, L: 3, am: .75, per: 3, r: .4 }], regalos: [[7, -16.5]] },
{ n: 'La travesía', larga: 1, par: 7, mundo: 5, tee: [0, 0], copa: [0, -36.4], ruta: [[0, 0], [0, -9], [6, -12], [6, -22], [0, -25], [0, -36.4]],
  pisos: [{ forma: union(cinta([[0, 1], [0, -9], [6, -12], [6, -22], [0, -25], [0, -35]], 2.3), C(6, -17, 2.7), C(0, -36, 2.1)), abrir: [R(-2, -8, 2, -2.6, 0), R(3.6, -21, 4.9, -19.4, 0), R(-2, -33, 2, -28, 0)] }],
  obst: [{ t: 'pendulo', x: 0, z: -4.6, L: 3, am: .8, per: 3, r: .4 }, { t: 'poste', x: 2.6, z: -10.8, r: .26, v: 'aguja' }, { t: 'poste', x: 6, z: -17, r: .45, v: 'aguja' }, { t: 'barra', x: 6, z: -17, L: 2.3, r0: .4, n: 2, w: .85, v: 'tronco' }, { t: 'poste', x: -.55, z: -29.6, r: .26, v: 'aguja' }, { t: 'poste', x: .55, z: -31.8, r: .26, v: 'aguja' }], regalos: [[3, -23.4]] },
{ n: 'El maratón del cañón', larga: 1, par: 8, mundo: 5, tee: [0, 0], copa: [8.4, -21], ruta: [[0, 0], [0, -12], [8, -12], [8, -1], [16, -1], [16, -17], [8.4, -21]],
  pisos: [{ forma: union(cinta([[0, 1], [0, -12], [8, -12], [8, -1], [16, -1], [16, -17], [9, -20.6]], 2.4), C(8.4, -21, 2)), h: (x, z) => x > 14 ? ondas(z, -6, .4, .9) + ondas(z, -9.4, .4, .9) : 0, abrir: [R(-2, -9.6, 2, -7, 0), R(6, -8, 10, -5.4, 0), R(11, -3, 13.4, 1, 0), R(17, -14.6, 18, -11.6, 0)] }],
  zonas: [{ t: 'hielo', forma: R(2.4, -13.2, 6, -10.8, .3) }],
  obst: [{ t: 'poste', x: -.6, z: -3.6, r: .28, v: 'aguja' }, { t: 'poste', x: .6, z: -5.8, r: .28, v: 'aguja' }, { t: 'pendulo', x: 8, z: -3.6, L: 3, am: .75, per: 3, r: .4 }, { t: 'poste', x: 12.2, z: -1.4, r: .26, v: 'aguja' }, { t: 'compuerta', x: 16, z: -13, w: 2.4, y: 0, per: 3.8 }, { t: 'orbita', x: 8.4, z: -21, R: 1.35, n: 2, r: .24, w: .9, v: 'bola' }], regalos: [[8, -10]] },
];
// El desempate: un tiro cada quien, gana quien quede más cerca.
export const DESEMPATE = { n: 'Hoyo 19', par: 1, mundo: 1, tee: [0, 0], copa: [0, -12.5], ruta: [[0, 0], [0, -12.5]],
  pisos: [{ forma: union(R(-1.7, -10, 1.7, 1.2), C(0, -12.5, 4)), h: (x, z) => ondas(z, -5, .4, 1.2) + .03 * Math.max(0, Math.hypot(x, z + 12.5) - .6) }], regalos: [] };
export const MUNDOS = ['La playa', 'El pueblo', 'La feria', 'La selva', 'La nevada', 'El cañón'];
export const deMundo = m => HOYOS.flatMap((h, i) => h.mundo === m ? [i] : []), EXTREMO = 5, TOPE = i => HOYOS[i]?.mundo === EXTREMO || HOYOS[i]?.larga ? 15 : 10;
