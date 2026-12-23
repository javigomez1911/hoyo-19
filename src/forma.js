// Figuras planas (x,z) para armar los pisos de cada hoyo.
import pcm from 'polygon-clipping';
const pc = pcm.default || pcm;

export const C = (x, z, r, n = Math.max(28, Math.round(r * 14))) =>
  [Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * Math.PI * 2), z + r * Math.sin(i / n * Math.PI * 2)])];
export const P = pts => [pts];
export const R = (x1, z1, x2, z2, r = 0.55) => {
  if (x1 > x2) [x1, x2] = [x2, x1];
  if (z1 > z2) [z1, z2] = [z2, z1];
  r = Math.min(r, (x2 - x1) / 2 - .01, (z2 - z1) / 2 - .01);
  if (r <= 0) return [[[x1, z1], [x2, z1], [x2, z2], [x1, z2]]];
  const p = [], esq = [[x2 - r, z2 - r, 0], [x1 + r, z2 - r, 1], [x1 + r, z1 + r, 2], [x2 - r, z1 + r, 3]];
  for (const [cx, cz, k] of esq) for (let i = 0; i <= 6; i++) {
    const a = (k + i / 6) * Math.PI / 2; p.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  return [p];
};
const fino = f => (typeof f[0][0][0] === 'number' ? [f] : f).map(p => p.map(r => r.map(([x, z]) => [Math.round(x * 1e4) / 1e4, Math.round(z * 1e4) / 1e4])));
export const union = (...f) => pc.union(...f.map(fino));
export const cruce = (a, ...f) => pc.intersection(fino(a), ...f.map(fino));
export const menos = (a, ...f) => pc.difference(fino(a), ...f.map(fino));

// Camino ancho con vueltas redondas
export const cinta = (pts, w) => {
  const f = [];
  pts.forEach(([x, z], i) => {
    f.push([Array.from({ length: 32 }, (_, k) => [x + (w / 2 + .0013) * Math.cos((k + .37) / 16 * Math.PI), z + (w / 2 + .0013) * Math.sin((k + .37) / 16 * Math.PI)])]);
    if (!i) return;
    const [a, b] = pts[i - 1], L = Math.hypot(x - a, z - b), nx = -(z - b) / L * w / 2, nz = (x - a) / L * w / 2;
    f.push([[[a + nx, b + nz], [x + nx, z + nz], [x - nx, z - nz], [a - nx, b - nz]]]);
  });
  return union(...f);
};
export const suave = (pts, n = 10) => {
  const o = [], g = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) {
    const t = k / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
    o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  o.push(pts[pts.length - 1]);
  return o;
};

// Anillos abiertos (sin repetir el primer punto), sin puntos encimados
export const anillos = multi => multi.map(poly => poly.map(r => {
  const o = [];
  for (const p of r) if (!o.length || Math.hypot(p[0] - o[o.length - 1][0], p[1] - o[o.length - 1][1]) > .004) o.push(p);
  while (o.length > 1 && Math.hypot(o[0][0] - o[o.length - 1][0], o[0][1] - o[o.length - 1][1]) < .004) o.pop();
  return o;
}).filter(r => r.length > 2));

export const aMulti = f => typeof f[0][0][0] === 'number' ? [f] : f;

export function prueba(multi) {
  const e = []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const poly of multi) for (const r of poly) for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length];
    e.push(a[0], a[1], b[0], b[1]);
    x0 = Math.min(x0, a[0]); x1 = Math.max(x1, a[0]); z0 = Math.min(z0, a[1]); z1 = Math.max(z1, a[1]);
  }
  const f = (x, z) => {
    if (x < x0 || x > x1 || z < z0 || z > z1) return false;
    let d = false;
    for (let i = 0; i < e.length; i += 4) {
      const az = e[i + 1], bz = e[i + 3];
      if ((az > z) !== (bz > z) && x < (e[i + 2] - e[i]) * (z - az) / (bz - az) + e[i]) d = !d;
    }
    return d;
  };
  f.caja = [x0, z0, x1, z1];
  return f;
}
