// Un robot busca cómo meter la bola en cada hoyo, con error humano incluido.
import { HOYOS } from '../src/hoyos.js';
import { compilar, bola, paso, falta, DT, RB, VMAX, sueloEn } from '../src/fisica.js';
const solo = process.argv[2] ? [+process.argv[2]] : HOYOS.map((_, i) => i + 1);
let s = 7; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
export function tiro(H, b, a, v, t) {
  b = { ...b, quieta: false, vx: Math.sin(a) * v, vz: -Math.cos(a) * v }; const e = {}; let fin = 0; const x0 = b.x, y0 = b.y, z0 = b.z;
  for (let i = 0; i < 240 * 22 && !fin; i++) paso(b, H, t += DT, n => { e[n] = (e[n] || 0) + 1; if (n === 'quieta' || n === 'copa') fin = 1; if (n === 'fuera') { fin = 2; } });
  if (!fin) e.eterno = 1; if (fin === 2) Object.assign(b, { x: x0, y: y0, z: z0, vx: 0, vy: 0, vz: 0, suelo: true, quieta: true });
  if (!isFinite(b.x)) throw Error('NaN');
  return { b, e, t, golpes: fin === 2 ? 2 : 1 };
}
let mal = 0;
for (const n of solo) {
  const d = HOYOS[n - 1], H = compilar(d), t0 = performance.now(), res = [], cuenta = {}; let ej = '';
  for (let k = 0; k < 5; k++) {
    let b = bola(d.tee[0], H.teeY + RB, d.tee[1]), g = 0, t = k * 1.7, ruta = [];
    while (g < 12 && !b.dentro) {
      let m = null; const h = falta(H, b.x, b.z).hacia, a0 = Math.atan2(h[0] - b.x, -(h[1] - b.z));
      for (let i = 0; i < 90; i++) { const a = a0 + (az() - .5) * (i < 60 ? .9 : 6), v = 1 + az() * (VMAX - 1), r = tiro(H, b, a, v, t); const p = r.b.dentro ? -5 : falta(H, r.b.x, r.b.z).d + (r.golpes - 1) * 6 + (r.e.eterno ? 9 : 0); if (!m || p < m.p) m = { p, a, v }; }
      const r = tiro(H, b, m.a + (az() - .5) * .03, m.v * (1 + (az() - .5) * .05), t + .15); g += r.golpes; b = r.b; t = r.t + 1;
      for (const q in r.e) cuenta[q] = (cuenta[q] || 0) + r.e[q]; ruta.push(`${b.x.toFixed(1)},${b.z.toFixed(1)}`);
      if (!b.dentro && !sueloEn(H, b.x, b.z, b.y)) { ruta.push('SIN PISO'); break; }
    }
    res.push(b.dentro ? g : 'X'); if (!k) ej = ruta.join(' > ');
  }
  const ok = res.filter(x => x !== 'X').length >= 4; if (!ok) mal++;
  console.log(`${ok ? 'ok ' : 'MAL'} ${n} ${d.n} par ${d.par} golpes ${res} | ${JSON.stringify(cuenta)} | ${ej} | ${Math.round(performance.now() - t0)}ms`);
}
console.log(mal ? mal + ' con problemas' : 'Todos se pueden ganar'); process.exitCode = mal ? 1 : 0;
