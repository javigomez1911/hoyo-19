// Física propia: esfera sobre superficies de altura, bordes, obstáculos en movimiento y rieles.
import { anillos, aMulti, prueba, union } from './forma.js';
export const RB = .16, RC = .3, DT = 1 / 240, G = 18, VMAX = 15, BORDE = .3;
// Agarre del piso (patinar -> rodar) y de las bardas
const AGARRE = .85, AGHIELO = .05;
const FRENO = 1.9, AIRE = .28, KRIEL = .5;

export function compilar(def) {
  const H = { ...def, pisos: def.pisos.map(p => {
    const multi = anillos(aMulti(p.forma)), h = p.h || (() => 0), abrir = (p.abrir || []).map(f => prueba(aMulti(f)));
    const paredes = [];
    if (p.borde !== false) for (const poly of multi) for (const r of poly) for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .45));
      if (!abrir.length) { paredes.push([a[0], a[1], b[0], b[1]]); continue; }
      let ini = null;
      for (let k = 0; k <= n; k++) {
        const u = k / n, m = (k + .5) / n;
        const libre = k === n || abrir.some(f => f(a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m));
        if (!libre && ini === null) ini = u;
        if (libre && ini !== null) { paredes.push([a[0] + (b[0] - a[0]) * ini, a[1] + (b[1] - a[1]) * ini, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); ini = null; }
      }
    }
    return { ...p, multi, h, dentro: prueba(multi), paredes, abrirF: abrir, alto: p.alto || BORDE };
  }) };
  H.zonas = (def.zonas || []).map(z => ({ ...z, multi: anillos(aMulti(z.forma)), dentro: prueba(anillos(aMulti(z.forma))) }));
  H.obst = def.obst || [];
  H.rieles = (def.rieles || []).map(r => {
    if (!r.pts) return r;
    const s = [0]; for (let i = 1; i < r.pts.length; i++) s.push(s[i - 1] + Math.hypot(...r.pts[i].map((v, k) => v - r.pts[i - 1][k])));
    return { ...r, s, L: s[s.length - 1] };
  });
  H.fondo = def.fondo ?? -.55;
  H.copaY = sueloEn(H, def.copa[0], def.copa[1], 99)?.y ?? 0;
  H.teeY = sueloEn(H, def.tee[0], def.tee[1], 99)?.y ?? 0;
  H.rs = [0]; const q = def.ruta; for (let i = 1; i < q.length; i++) H.rs.push(H.rs[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  return H;
}

export function sueloEn(H, x, z, y) {
  let m = null;
  for (const p of H.pisos) if (p.dentro(x, z)) { const h = p.h(x, z); if (h <= y + .22 && (!m || h > m.y)) m = { y: h, p }; }
  return m;
}
const E = .02;
export const grad = (p, x, z) => [(p.h(x + E, z) - p.h(x - E, z)) / (2 * E), (p.h(x, z + E) - p.h(x, z - E)) / (2 * E)];

export const bola = (x, y, z) => ({ x, y, z, vx: 0, vy: 0, vz: 0, suelo: true, quieta: true, q: 0, r: RB, riel: null, hielo: false, viento: null, iman: false, dentro: false, ux: 0, uz: 0 });

// El golpe del palo: sale patinando, con casi la mitad del giro que tendría al rodar
export function golpea(b, a, v) { b.quieta = false; b.q = 0; b.vx = Math.sin(a) * v; b.vz = -Math.cos(a) * v; b.vy = 0; b.ux = b.vx * .45; b.uz = b.vz * .45; return b; }

/* Figuras de choque de cada obstáculo en el instante t (segundos) */
const TAU = Math.PI * 2;
export const subida = (o, t) => Math.max(0, Math.min(1, .5 + Math.sin(t / o.per * TAU + (o.f || 0)) * 2.2));
export function cuerpos(o, t) {
  switch (o.t) {
    case 'poste': return [{ ax: o.x, az: o.z, bx: o.x, bz: o.z, r: o.r, e: .75, y1: o.alto ?? 1.5 }];
    case 'bumper': return [{ ax: o.x, az: o.z, bx: o.x, bz: o.z, r: o.r, e: .8, k: o.k ?? 6, y1: .8 }];
    case 'cangrejo': { const x = o.x + Math.sin(t / o.per * TAU + (o.f || 0)) * o.am; return [{ ax: x - .28, az: o.z, bx: x + .28, bz: o.z, r: .32, e: .8, y1: .7 }]; }
    case 'carro': {
      const s = Math.sin(t / o.per * TAU + (o.f || 0)), x = o.x + (o.ax || 0) * s, z = o.z + (o.az || 0) * s;
      return [{ ax: x - (o.az ? 0 : .3), az: z - (o.az ? .3 : 0), bx: x + (o.az ? 0 : .3), bz: z + (o.az ? .3 : 0), r: .42, e: .9, k: 2.5, y1: .8 }];
    }
    case 'barra': {
      const a = t * o.w + (o.f || 0), l = [];
      for (let i = 0; i < o.n; i++) { const b = a + i / o.n * TAU; l.push({ ax: o.x + Math.cos(b) * (o.r0 || 0), az: o.z + Math.sin(b) * (o.r0 || 0), bx: o.x + Math.cos(b) * o.L, bz: o.z + Math.sin(b) * o.L, r: .1, e: .6, y1: .6 }); }
      return l;
    }
    case 'orbita': {
      const a = t * o.w + (o.f || 0);
      return Array.from({ length: o.n }, (_, i) => { const b = a + i / o.n * TAU, x = o.x + Math.cos(b) * o.R, z = o.z + Math.sin(b) * o.R; return { ax: x, az: z, bx: x, bz: z, r: o.r, e: .8, y1: .9 }; });
    }
    case 'pendulo': { // cuelga de un marco y barre de lado a lado
      const a = Math.sin(t / o.per * TAU + (o.f || 0)) * o.am, x = o.x + Math.sin(a) * o.L;
      return [{ ax: x, az: o.z, bx: x, bz: o.z, r: o.r, e: .8, k: 1.5, y0: o.L * (1 - Math.cos(a)) - .1, y1: o.r * 2 }];
    }
    case 'rueda': { // roca o bola de nieve que recorre una línea y vuelve a salir
      const u = (((t + (o.f || 0)) / o.per) % 1 + 1) % 1, x = o.de[0] + (o.a[0] - o.de[0]) * u, z = o.de[1] + (o.a[1] - o.de[1]) * u;
      return [{ ax: x, az: z, bx: x, bz: z, r: o.r, e: o.e ?? .5, k: o.k ?? .6, y0: o.h ? o.h(x, z) - .1 : -.1, y1: o.r * 2 }];
    }
    case 'compuerta': { // piedra que sube y baja
      const s = subida(o, t); return [{ ax: s > .3 ? 999 : o.x - o.w / 2, az: o.z, bx: s > .3 ? 999 : o.x + o.w / 2, bz: o.z, r: .16, e: .5, y0: o.y || 0, y1: 1.2 }];
    }
    case 'rehilete': {
      const l = [], a0 = t * o.w;
      for (let i = 0; i < o.n; i++) {
        let a = (a0 + i / o.n * TAU) % TAU; const c = Math.cos(a), hy = o.y - .22;
        const x = c > .05 && o.L * c >= hy ? o.x + hy * Math.tan(a) : 999;
        l.push({ ax: x, az: o.z, bx: x, bz: o.z, r: .13, e: .5, y1: 3 });
      }
      return l;
    }
  }
  return [];
}

function rebota(b, nx, nz, e, k, wx, wz) {
  const vn = (b.vx - wx) * nx + (b.vz - wz) * nz;
  if (vn >= 0) return 0;
  // Entre más fuerte pega, más energía se queda en la barda; el roce le quita un poco de lado
  const j = -(1 + Math.max(.4, e - Math.max(0, -vn - 3) * .022)) * vn + (k || 0), tx = -nz, tz = nx, vt = (b.vx - wx) * tx + (b.vz - wz) * tz, ro = Math.sign(vt) * Math.min(Math.abs(vt) * .28, j * .07);
  b.vx += j * nx - ro * tx; b.vz += j * nz - ro * tz;
  const n2 = b.vx * nx + b.vz * nz, un = b.ux * nx + b.uz * nz; b.ux += (n2 * .25 - un) * nx; b.uz += (n2 * .25 - un) * nz; // la barda frena el giro que traía
  const v = Math.hypot(b.vx, b.vz); if (v > 16.5) { b.vx *= 16.5 / v; b.vz *= 16.5 / v; }
  b.quieta = false; b.q = 0;
  return -vn;
}

/* Un paso de física. ev(nombre, dato) avisa lo que pasó. */
export function paso(b, H, t, ev, otras) {
  if (b.dentro) return;
  if (b.riel) { enRiel(b, H, t, ev); return; }
  const r = b.r; let piso = null;
  if (r <= RB && enCopa(b, H, ev)) return;
  if (b.suelo) {
    piso = sueloEn(H, b.x, b.z, b.y - r);
    if (!piso) b.suelo = false;
  }
  if (b.suelo) {
    const [gx, gz] = grad(piso.p, b.x, b.z), n2 = 1 + gx * gx + gz * gz, s0x = b.vx - b.ux, s0z = b.vz - b.uz, sd = Math.hypot(s0x, s0z), patina = sd > .02 && !b.quieta, sl = G * (patina ? 1 : 5 / 7) / n2;
    let fr = FRENO, ar = AIRE, ag = b.hielo ? AGHIELO : AGARRE, ax = -gx * sl, az = -gz * sl;
    if (b.hielo) { fr *= .3; ar *= .45; }
    for (const z of H.zonas) if ((!z.p || H.pisos[z.p] === piso.p) && z.dentro(b.x, b.z)) {
      if (z.t === 'arena') { fr = 7.5; ar = 1.3; ag = 1.5; }
      else if (z.t === 'hielo') { fr = .35; ar = .1; ag = AGHIELO; }
      else if (z.t === 'turbo') { ax += z.d[0] * z.f; az += z.d[1] * z.f; if (!b.tb) { b.tb = 1; ev('turbo'); } }
    }
    if (!b.quieta) for (const z of H.zonas) if ((z.t === 'aire' || z.t === 'salto') && (z.p === undefined || H.pisos[z.p] === piso.p) && z.dentro(b.x, b.z)) {
      if (z.t === 'aire') { ax += z.d[0] * z.f; az += z.d[1] * z.f; }
      else { const v = Math.max(z.v, Math.hypot(b.vx, b.vz) * .55), l = Math.hypot(b.vx, b.vz) || 1, qx = b.vx / l * .35 + z.d[0], qz = b.vz / l * .35 + z.d[1], q = Math.hypot(qx, qz); b.vx = qx / q * v; b.vz = qz / q * v; b.vy = z.f; b.y += .03; b.suelo = false; ev('salto', z); return; }
    }
    if (b.viento && !b.quieta) { ax += b.viento[0]; az += b.viento[1]; }
    if (b.iman && !b.quieta) {
      const dx = H.copa[0] - b.x, dz = H.copa[1] - b.z, d = Math.hypot(dx, dz);
      if (d < 3.2 && d > .05) { const f = 5.5 * (1 - d / 3.6), s = Math.hypot(b.vx, b.vz); ax += dx / d * f - b.vx * .5; az += dz / d * f - b.vz * .5; if (s < .5) fr *= .4; }
    }
    const am = Math.hypot(ax, az);
    if (b.quieta && am > fr * 1.05) { b.quieta = false; b.q = 0; }
    if (!b.quieta) {
      b.vx += ax * DT; b.vz += az * DT;
      if (patina) { // el piso convierte patinaje en giro
        const m = Math.min(ag * G * DT, sd * 2 / 7); b.vx -= s0x / sd * m; b.vz -= s0z / sd * m; b.ux += s0x / sd * m * 2.5; b.uz += s0z / sd * m * 2.5;
      }
      const v = Math.hypot(b.vx, b.vz), nv = Math.max(0, v - (fr + ar * v) * DT);
      if (v > 0) { b.vx *= nv / v; b.vz *= nv / v; }
      if (patina) { const k = v > 0 ? nv / v : 0; b.ux *= k; b.uz *= k; } else { b.ux = b.vx; b.uz = b.vz; }
      if (nv < .09 && am < fr) { b.q += DT; if (b.q > .12) { b.vx = b.vz = b.vy = b.ux = b.uz = 0; b.quieta = true; b.tb = 0; ev('quieta'); } } else b.q = 0;
      const vyg = gx * b.vx + gz * b.vz;
      const x = b.x + b.vx * DT, z = b.z + b.vz * DT;
      const by = b.y + vyg * DT - .5 * G * DT * DT;
      b.x = x; b.z = z;
      const s2 = sueloEn(H, x, z, b.y - r);
      if (!s2 || s2.y + r < by - .0012) { b.suelo = false; b.vy = vyg; b.y = by; }
      else { b.y = s2.y + r; b.vy = vyg; }
    } else b.y = piso.y + r;
  } else {
    b.quieta = false;
    if (b.viento) { b.vx += b.viento[0] * DT; b.vz += b.viento[1] * DT; }
    b.vy -= G * DT; const y0 = b.y;
    b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
    const s = sueloEn(H, b.x, b.z, y0 - r);
    if (s && b.y - r <= s.y) {
      const [gx, gz] = grad(s.p, b.x, b.z), n = Math.sqrt(1 + gx * gx + gz * gz), nx = -gx / n, ny = 1 / n, nz = -gz / n;
      const vn = b.vx * nx + b.vy * ny + b.vz * nz;
      b.y = s.y + r;
      if (vn < -1.1) { // bote: pierde altura y el giro jala hacia adelante o frena
          const j = -(1 + Math.min(.42, .25 + .02 * -vn)) * vn, sx = b.vx - b.ux, sz = b.vz - b.uz, sd = Math.hypot(sx, sz), m = sd > 0 ? Math.min(.3 * j, sd * 2 / 7) / sd : 0;
          b.vx += j * nx - sx * m; b.vy += j * ny; b.vz += j * nz - sz * m; b.ux += sx * m * 2.5; b.uz += sz * m * 2.5; ev('bote', -vn); }
      else { b.vx -= vn * nx; b.vz -= vn * nz; b.vy = 0; b.suelo = true; }
    }
  }
  // Bordes
  for (const p of H.pisos) {
    const c = p.dentro.caja; if (b.x < c[0] - .6 || b.x > c[2] + .6 || b.z < c[1] - .6 || b.z > c[3] + .6) continue;
    for (const w of p.paredes) {
      const ex = w[2] - w[0], ez = w[3] - w[1], u = Math.max(0, Math.min(1, ((b.x - w[0]) * ex + (b.z - w[1]) * ez) / (ex * ex + ez * ez)));
      const px = w[0] + ex * u, pz = w[1] + ez * u, dx = b.x - px, dz = b.z - pz, d = Math.hypot(dx, dz);
      if (d >= r || d < 1e-6) continue;
      const hy = p.h(px, pz); if (b.y - r > hy + p.alto || b.y + r < hy - .15) continue;
      b.x = px + dx / d * r; b.z = pz + dz / d * r;
      const f = rebota(b, dx / d, dz / d, .72, 0, 0, 0); if (f > .35) ev('pared', f);
    }
  }
  // Obstáculos
  for (const o of H.obst) {
    const A = cuerpos(o, t), Bq = cuerpos(o, t - DT);
    for (let i = 0; i < A.length; i++) {
      const w = A[i], v = Bq[i], ex = w.bx - w.ax, ez = w.bz - w.az, L = ex * ex + ez * ez;
      const u = L ? Math.max(0, Math.min(1, ((b.x - w.ax) * ex + (b.z - w.az) * ez) / L)) : 0;
      const px = w.ax + ex * u, pz = w.az + ez * u, dx = b.x - px, dz = b.z - pz, d = Math.hypot(dx, dz), m = r + w.r;
      if (d >= m || d < 1e-6) continue;
      const base = w.y0 ?? o.y0 ?? 0; if (b.y - r > base + w.y1 || b.y + r < base) continue;
      const qx = v.ax + (v.bx - v.ax) * u, qz = v.az + (v.bz - v.az) * u;
      let wx = (px - qx) / DT, wz = (pz - qz) / DT; if (Math.abs(wx) + Math.abs(wz) > 40) wx = wz = 0;
      b.x = px + dx / d * m; b.z = pz + dz / d * m;
      const f = rebota(b, dx / d, dz / d, w.e, w.k, wx, wz); if (f > .1) ev(w.k > 3 ? 'bumper' : 'golpeado', o);
    }
  }
  // La bola del otro, cuando está quieta
  if (otras && !b.quieta) for (const rival of otras) {
    const dx = b.x - rival.x, dz = b.z - rival.z, d = Math.hypot(dx, dz), m = r + rival.r;
    if (d < m && d > 1e-5 && Math.abs(b.y - rival.y) < m) {
      const nx = dx / d, nz = dz / d, vn = b.vx * nx + b.vz * nz;
      if (vn < -.05) { b.x = rival.x + nx * m; b.z = rival.z + nz * m; b.vx -= .94 * vn * nx; b.vz -= .94 * vn * nz; ev('choque', { a: rival.id, vx: .94 * vn * nx, vz: .94 * vn * nz }); }
    }
  }
  // Entradas de tubos, rizo y cañón
  if (b.suelo && !b.quieta) for (const q of H.rieles) {
    const dx = b.x - q.en[0], dz = b.z - q.en[1];
    if (dx * dx + dz * dz > q.r * q.r) continue;
    const v = Math.hypot(b.vx, b.vz), hacia = b.vx * q.dir[0] + b.vz * q.dir[1];
    if (hacia <= .1 || (q.t === 'rizo' && hacia < v * .5) || b.r > RB) continue;
    b.riel = q; b.rs = 0; b.rv = q.t === 'rizo' ? v : q.v || 7; b.rt = 0; ev(q.t);
    return;
  }
  // Imán: la copa jala más
  if (b.iman && b.r <= RB && Math.hypot(H.copa[0] - b.x, H.copa[1] - b.z) < RC && Math.abs(b.y - r - H.copaY) < .16 && Math.hypot(b.vx, b.vz) < 9) { mete(b, ev); return; }
  if (b.y < H.fondo) { ev('fuera'); }
}

function mete(b, ev) { b.dentro = true; b.vx = b.vz = b.vy = b.ux = b.uz = 0; ev('copa'); }
/* La copa es un hoyo de verdad: la bola cae por gravedad, topa con la orilla y puede asomarse y salir */
function enCopa(b, H, ev) {
  const dx = b.x - H.copa[0], dz = b.z - H.copa[1], d = Math.hypot(dx, dz), r = b.r;
  if (d >= RC - .004 || b.y - r > H.copaY + .03 || b.y < H.copaY - .6) { if (d > RC + .1) b.lab = 0; return false; }
  if (b.iman && Math.hypot(b.vx, b.vz) < 9) { mete(b, ev); return true; }
  b.quieta = false; b.q = 0; b.suelo = false; b.vy -= 34 * DT; b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
  const ex = b.x - H.copa[0], ez = b.z - H.copa[1], e = Math.hypot(ex, ez) || 1e-6, ux = ex / e, uz = ez / e, ho = e - RC, ve = b.y - H.copaY;
  if (ve > 0) { // canto de la orilla
    const l = Math.hypot(ho, ve); if (l < r && ho < 0) { const nh = ho / l, nv = ve / l; b.x += ux * nh * (r - l); b.z += uz * nh * (r - l); b.y += nv * (r - l); const vn = (b.vx * ux + b.vz * uz) * nh + b.vy * nv; if (vn < 0) { const j = -(vn < -1 ? 1.22 : 1) * vn; b.vx += j * nh * ux; b.vz += j * nh * uz; b.vy += j * nv; if (vn < -.7 && !b.lab) { b.lab = 1; ev('labio'); } } }
  } else if (e > RC - r) { b.x = H.copa[0] + ux * (RC - r); b.z = H.copa[1] + uz * (RC - r); const vn = b.vx * ux + b.vz * uz; if (vn > 0) { b.vx -= 1.35 * vn * ux; b.vz -= 1.35 * vn * uz; } }
  if (b.y < H.copaY - .07) mete(b, ev);
  return true;
}

function enRiel(b, H, t, ev) {
  const q = b.riel; b.rt += DT; b.quieta = false;
  if (q.t === 'canon') {
    const k = Math.min(1, b.rt / .25); b.x += (q.boca[0] - b.x) * k * .1; b.z += (q.boca[2] - b.z) * k * .1; b.y += (q.boca[1] - b.y) * k * .1;
    if (b.rt > .9) { const a = anguloCanon(q, t); b.x = q.boca[0]; b.y = q.boca[1]; b.z = q.boca[2]; b.vx = Math.sin(a) * q.vh; b.vz = -Math.cos(a) * q.vh; b.vy = q.vv; b.ux = b.vx; b.uz = b.vz; b.suelo = false; b.riel = null; ev('disparo'); }
    return;
  }
  b.rs += b.rv * DT;
  if (b.rs < 0) { b.riel = null; b.x = q.en[0] - q.dir[0] * (q.r + .05); b.z = q.en[1] - q.dir[1] * (q.r + .05); b.y = q.pts[0][1]; b.vx = -q.dir[0] * Math.abs(b.rv); b.vz = -q.dir[1] * Math.abs(b.rv); b.vy = 0; b.suelo = true; b.y = (sueloEn(H, b.x, b.z, b.y)?.y ?? 0) + b.r; return; }
  let i = 1; while (i < q.s.length - 1 && q.s[i] < b.rs) i++;
  const a = q.pts[i - 1], c = q.pts[i], L = q.s[i] - q.s[i - 1], u = Math.min(1, (b.rs - q.s[i - 1]) / L);
  b.x = a[0] + (c[0] - a[0]) * u; b.y = a[1] + (c[1] - a[1]) * u; b.z = a[2] + (c[2] - a[2]) * u;
  if (q.t === 'rizo') b.rv -= G * KRIEL * (c[1] - a[1]) / L * DT + .4 * DT;
  if (b.rs >= q.L) {
    const v = q.t === 'rizo' ? b.rv : q.vs || 4.5, s = q.sal; b.riel = null; b.vx = s[0] * v; b.vz = s[1] * v; b.vy = 0; b.ux = b.vx; b.uz = b.vz; b.suelo = false; ev('sale');
  }
}
export const anguloCanon = (q, t) => Math.sin(t / q.per * TAU) * q.am;

/* Cuánto falta para la copa, siguiendo la ruta dibujada del hoyo */
export function falta(H, x, z) {
  const q = H.ruta; let m = 1e9, dir = null;
  for (let i = 1; i < q.length; i++) {
    const ex = q[i][0] - q[i - 1][0], ez = q[i][1] - q[i - 1][1], L = H.rs[i] - H.rs[i - 1];
    const u = Math.max(0, Math.min(1, ((x - q[i - 1][0]) * ex + (z - q[i - 1][1]) * ez) / (L * L)));
    const d = Math.hypot(x - q[i - 1][0] - ex * u, z - q[i - 1][1] - ez * u), f = d * 1.2 + H.rs[H.rs.length - 1] - H.rs[i - 1] - L * u;
    if (d < 4 ? f + d * 2 < m : f + d * 6 < m) { m = d < 4 ? f + d * 2 : f + d * 6; dir = q[i]; const r = L * (1 - u); if (r < 1.2 && i < q.length - 1) dir = q[i + 1]; }
  }
  return { d: m, hacia: dir };
}
