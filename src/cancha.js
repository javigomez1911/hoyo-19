// Convierte un hoyo en fieltro pintado, bordes de madera y copa.
import * as T from 'three';
import earcut from 'earcut';
import { menos, C, anillos, prueba } from './forma.js';
import { grad, RC } from './fisica.js';
import { Monton, azar, matCancha } from './monton.js';

export const PALETA = [
  { fieltro: '#4ea56c', claro: '#5bb479', borde: ['#fbf4e4'], falda: '#d9b98a', arena: '#f0d49a', marca: '#fffaf0' },
  { fieltro: '#6a9a3e', claro: '#79a94b', borde: ['#e23d80', '#f2b632', '#1fa6a0', '#ee7032'], falda: '#b5673f', arena: '#e2b877', marca: '#fff6e0' },
  { fieltro: '#1f7f7c', claro: '#2a918c', borde: ['#d9332f', '#fbeed3'], falda: '#6d2a35', arena: '#d9b27a', marca: '#ffeec9' },
  { fieltro: '#3f9150', claro: '#4b9f5b', borde: ['#d8c9a3', '#c9b88f', '#dfd2b0'], falda: '#a08c67', arena: '#dcb878', marca: '#fff6e0' },
  { fieltro: '#3b8fa8', claro: '#489cb4', borde: ['#d8403c', '#ffffff'], falda: '#8d5638', arena: '#ffffff', marca: '#ffffff' },
];

function lienzo(p, H, idx, pal) {
  const [x0, z0, x1, z1] = p.dentro.caja, m = .1, w = x1 - x0 + m * 2, d = z1 - z0 + m * 2, e = Math.min(110, 2048 / Math.max(w, d));
  const c = document.createElement('canvas'); c.width = Math.ceil(w * e); c.height = Math.ceil(d * e);
  const g = c.getContext('2d'), az = azar(91 + idx * 7), X = x => (x - x0 + m) * e, Z = z => (z - z0 + m) * e;
  const trazo = multi => { g.beginPath(); for (const po of multi) for (const r of po) { r.forEach((q, i) => i ? g.lineTo(X(q[0]), Z(q[1])) : g.moveTo(X(q[0]), Z(q[1]))); g.closePath(); } };
  if (p.madera) {
    g.fillStyle = '#c98f55'; g.fillRect(0, 0, c.width, c.height);
    for (let z = Math.floor(z0) - 1; z < z1 + 1; z += .34) {
      g.fillStyle = ['#c58a50', '#d19a62', '#bb8049', '#cc9359'][Math.floor(az() * 4)]; g.fillRect(0, Z(z), c.width, .34 * e);
      g.fillStyle = 'rgba(70,38,16,.55)'; g.fillRect(0, Z(z), c.width, .028 * e);
      g.strokeStyle = 'rgba(90,50,20,.16)'; g.lineWidth = 1;
      for (let i = 0; i < 5; i++) { const y = Z(z + .05 + az() * .27); g.beginPath(); g.moveTo(0, y); for (let x = 0; x < c.width; x += 40) g.lineTo(x, y + (az() - .5) * 3); g.stroke(); }
    }
  } else {
    g.fillStyle = pal.fieltro; g.fillRect(0, 0, c.width, c.height);
    // Franjas de pasada, en diagonal
    g.save(); g.fillStyle = pal.claro; const an = .8 * e; g.translate(c.width / 2, c.height / 2); g.rotate(-.5); const L = c.width + c.height;
    for (let i = -L; i < L; i += an * 2) g.fillRect(i, -L, an, L * 2); g.restore();
    // Pelusa del fieltro
    const n = Math.min(42000, c.width * c.height / 45);
    for (let i = 0; i < n; i++) { g.fillStyle = az() < .5 ? 'rgba(255,255,230,.07)' : 'rgba(0,30,20,.08)'; const s = 1 + az() * 2; g.fillRect(az() * c.width, az() * c.height, s, 3 - s * .6); }
  }
  if (p.tablas) { const [a, b] = p.tablas; for (let z = a; z < b; z += .3) { g.fillStyle = ['#c08a52', '#cf9d64', '#b57f49', '#c79259'][Math.floor(az() * 4)]; g.fillRect(0, Z(z), c.width, .3 * e); g.fillStyle = 'rgba(50,28,12,.75)'; g.fillRect(0, Z(z), c.width, .045 * e); } }
  for (const z of H.zonas) {
    if (z.t === 'hielo') {
      trazo(z.multi); g.save(); g.clip(); g.fillStyle = '#c9ecf7'; g.fillRect(0, 0, c.width, c.height); const [a, b, a2, b2] = z.dentro.caja;
      g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 12; i++) { const x = X(a + az() * (a2 - a)), y = Z(b + az() * (b2 - b)), l = (.5 + az() * 1.6) * e; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y - l * .55); g.lineTo(x + l + .14 * e, y - l * .5); g.lineTo(x + .1 * e, y + .1 * e); g.fill(); }
      g.strokeStyle = 'rgba(70,140,175,.55)'; for (let i = 0; i < 9; i++) { let x = X(a + az() * (a2 - a)), y = Z(b + az() * (b2 - b)), d = az() * 6.28; g.lineWidth = (.012 + az() * .02) * e; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { d += (az() - .5) * 1.2; x += Math.cos(d) * .4 * e; y += Math.sin(d) * .4 * e; g.lineTo(x, y); } g.stroke(); }
      trazo(z.multi); g.strokeStyle = '#ffffff'; g.lineWidth = .18 * e; g.stroke(); g.restore();
    } else if (z.t === 'arena') {
      trazo(z.multi); g.save(); g.clip(); g.fillStyle = pal.arena; g.fillRect(0, 0, c.width, c.height);
      const [a, b, a2, b2] = z.dentro.caja;
      for (let i = 0; i < 1800; i++) { g.fillStyle = ['rgba(150,100,40,.25)', 'rgba(255,255,240,.4)', 'rgba(190,140,70,.25)'][i % 3]; g.fillRect(X(a + az() * (a2 - a)), Z(b + az() * (b2 - b)), 2, 2); }
      g.strokeStyle = 'rgba(160,110,50,.3)'; g.lineWidth = .05 * e;
      for (let i = 0; i < 6; i++) { g.beginPath(); const zz = b + (b2 - b) * (i + .5) / 6; for (let x = a; x < a2; x += .1) g.lineTo(X(x), Z(zz + Math.sin(x * 5) * .05)); g.stroke(); }
      trazo(z.multi); g.strokeStyle = 'rgba(110,70,25,.55)'; g.lineWidth = .16 * e; g.stroke(); g.restore();
    } else if (z.t === 'turbo') {
      const [a, b, a2, b2] = z.dentro.caja; g.save(); trazo(z.multi); g.clip(); g.fillStyle = '#e8452c'; g.fillRect(0, 0, c.width, c.height);
      g.translate(X((a + a2) / 2), Z((b + b2) / 2)); g.rotate(Math.atan2(z.d[0], -z.d[1])); g.strokeStyle = '#ffe9b8'; g.lineWidth = .13 * e; g.lineJoin = 'miter';
      for (let i = -4; i < 5; i++) { g.beginPath(); g.moveTo(-.55 * e, (i * .34 + .28) * e); g.lineTo(0, i * .34 * e); g.lineTo(.55 * e, (i * .34 + .28) * e); g.stroke(); } g.restore();
    }
  }
  // Marcas pintadas: salida y copa
  g.strokeStyle = g.fillStyle = pal.marca; g.globalAlpha = .85;
  if (p.dentro(...H.tee)) { g.lineWidth = .05 * e; const x = X(H.tee[0]), z = Z(H.tee[1]); g.strokeRect(x - .5 * e, z - .34 * e, e, .68 * e); g.beginPath(); g.arc(x, z, .05 * e, 0, 7); g.fill(); }
  if (p.dentro(...H.copa)) { g.globalAlpha = .5; g.lineWidth = .045 * e; g.setLineDash([.16 * e, .12 * e]); g.beginPath(); g.arc(X(H.copa[0]), Z(H.copa[1]), .78 * e, 0, 7); g.stroke(); g.setLineDash([]); }
  g.globalAlpha = 1;
  // Sombra de contacto junto al borde
  g.lineJoin = 'round'; trazo(p.multi);
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(8,24,30,.05)'; g.lineWidth = (.08 + i * .085) * e; g.stroke(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.flipY = false;
  return { t, uv: (x, z) => [X(x) / c.width, Z(z) / c.height] };
}

function pisoMalla(p, H, idx, pal) {
  const conCopa = p.dentro(...H.copa) && Math.abs(p.h(...H.copa) - H.copaY) < .01;
  const multi = conCopa ? anillos(menos(p.multi.map(q => q.map(r => [...r, r[0]])), C(H.copa[0], H.copa[1], RC, 30))) : p.multi;
  let tri = [];
  for (const po of multi) {
    const pl = [], hu = []; po.forEach((r, i) => { if (i) hu.push(pl.length / 2); r.forEach(q => pl.push(q[0], q[1])); });
    const ix = earcut(pl, hu); for (let i = 0; i < ix.length; i += 3) tri.push([0, 1, 2].map(k => [pl[ix[i + k] * 2], pl[ix[i + k] * 2 + 1]]));
  }
  if (p.h.length) { // sólo si tiene relieve
    const M = .3, D = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, me = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const cola = tri; tri = [];
    while (cola.length) { const [a, b, c] = cola.pop(), l = [D(a, b), D(b, c), D(c, a)], m = Math.max(...l); if (m < M * M) tri.push([a, b, c]); else if (m === l[0]) { const q = me(a, b); cola.push([a, q, c], [q, b, c]); } else if (m === l[1]) { const q = me(b, c); cola.push([a, b, q], [a, q, c]); } else { const q = me(c, a); cola.push([a, b, q], [q, b, c]); } }
  }
  const { t, uv } = lienzo(p, H, idx, pal), pos = [], nor = [], uvs = [];
  for (const q of tri) { const [a, b, c] = q, cr = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); for (const v of cr > 0 ? [a, c, b] : q) { const [gx, gz] = grad(p, v[0], v[1]), n = Math.hypot(gx, 1, gz); pos.push(v[0], p.h(v[0], v[1]), v[1]); nor.push(-gx / n, 1 / n, -gz / n); uvs.push(...uv(v[0], v[1])); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ map: t })); m.receiveShadow = true; m.castShadow = true; return m;
}

// Barre un perfil por una fila de puntos {x,z,nx,nz,y}
function barrer(M, fila, perfil, color, cerrado) {
  const pos = [], col = [], cc = new T.Color(); let s = 0;
  for (let i = 0; i < fila.length - (cerrado ? 0 : 1); i++) {
    const a = fila[i], b = fila[(i + 1) % fila.length], c = color(s); s += Math.hypot(b.x - a.x, b.z - a.z);
    for (let k = 0; k < perfil.length - 1; k++) {
      const V = (q, [o, y]) => [q.x + q.nx * o, y === null ? q.base : q.y + y, q.z + q.nz * o], A = V(a, perfil[k]), B = V(b, perfil[k]), D = V(a, perfil[k + 1]), E = V(b, perfil[k + 1]);
      pos.push(...A, ...B, ...D, ...B, ...E, ...D); cc.set(typeof c === 'string' ? c : c[k]); for (let j = 0; j < 6; j++) col.push(cc.r, cc.g, cc.b);
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); M.l.push(g);
}
export function cadenas(p) { // une los pedazos de borde en tiras continuas
  const s = p.paredes, o = []; let c = null;
  const ig = (a, b, c2, d) => Math.abs(a - c2) + Math.abs(b - d) < 1e-6;
  for (const w of s) { if (c && ig(c[c.length - 1][0], c[c.length - 1][1], w[0], w[1])) c.push([w[2], w[3]]); else { c = [[w[0], w[1]], [w[2], w[3]]]; o.push(c); } }
  return o.map(l => { const q = l[l.length - 1], cer = l.length > 3 && ig(q[0], q[1], l[0][0], l[0][1]); if (cer) l.pop(); return { l, cer }; });
}
export function filaDe(p, l, cer, paso, base) {
  let f = [];
  for (let i = 0; i < l.length - (cer ? 0 : 1); i++) { const a = l[i], b = l[(i + 1) % l.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / paso)); for (let k = 0; k < n; k++) f.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
  if (!cer) f.push(l[l.length - 1]);
  const N = f.length, nor = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]; };
  const k = Math.floor(N / 3), m = nor(f[k], f[k + 1]), mx = (f[k][0] + f[k + 1][0]) / 2, mz = (f[k][1] + f[k + 1][1]) / 2, sg = p.dentro(mx + m[0] * .02, mz + m[1] * .02) ? -1 : 1;
  const r = f.map((q, i) => {
    const A = i || cer ? nor(f[(i - 1 + N) % N], q) : null, B = i < N - 1 || cer ? nor(q, f[(i + 1) % N]) : null, a = A || B, b = B || A;
    let x = a[0] + b[0], z = a[1] + b[1]; const L = Math.hypot(x, z) || 1; x /= L; z /= L; const co = Math.max(.55, x * a[0] + z * a[1]);
    return { x: q[0], z: q[1], nx: x / co * sg, nz: z / co * sg, y: p.h(q[0], q[1]), base };
  });
  return sg > 0 ? r : r.reverse();
}

export function hacerCancha(H, sueloY) {
  const G = new T.Group(), pal = PALETA[H.mundo], M = new Monton(), focos = [];
  H.pisos.forEach((p, i) => {
    G.add(pisoMalla(p, H, i, pal));
    const col = pal.borde, a = p.alto, base = H.postes || H.agua ? null : sueloY;
    for (const { l, cer } of cadenas(p)) {
      const f = filaDe(p, l, cer, p.h.length ? .3 : 1.0, sueloY); let per = [[0, -.12], [0, a - .05], [.05, a], [.2, a], [.25, a - .05], [.25, H.postes || H.agua ? -.24 : null]];
      const N = col.length; barrer(M, f, per, s => N === 1 ? col[0] : col[Math.floor(s / 1.01) % N], cer);
      if (H.mundo === 2) for (let k = 0; k < f.length; k += p.h.length ? 2 : 1) focos.push([f[k].x + f[k].nx * .125, f[k].y + a + .05, f[k].z + f[k].nz * .125]);
    }
    // Canto del piso
    for (const po of p.multi) for (const r of po) { const f = filaDe(p, r, true, p.h.length ? .3 : 2, sueloY); barrer(M, f, [[0, -.005], [0, H.postes || H.agua ? -.24 : null]].reverse().map(q => q).reverse(), () => p.madera ? '#8a5a30' : pal.falda, true); }
    // Postes que sostienen lo elevado
    if (H.postes || H.agua) {
      const q = H.ruta; for (let k = 1; k < q.length; k++) { const L = Math.hypot(q[k][0] - q[k - 1][0], q[k][1] - q[k - 1][1]), n = Math.ceil(L / 1.5); for (let j = 0; j < n; j++) { const u = j / n, x = q[k - 1][0] + (q[k][0] - q[k - 1][0]) * u, z = q[k - 1][1] + (q[k][1] - q[k - 1][1]) * u, nx = -(q[k][1] - q[k - 1][1]) / L, nz = (q[k][0] - q[k - 1][0]) / L; for (const s of [-.85, .85]) { const px = x + nx * s, pz = z + nz * s; if (p.dentro(px, pz)) { const y = p.h(px, pz); M.cil(H.mundo === 2 ? '#fbeed3' : '#7d5530', px, sueloY - 1, pz, .09, .08, y - sueloY + .9, 8); } } } }
    }
  });
  // Copa
  const y = H.copaY, ho = new T.Mesh(new T.CylinderGeometry(RC, RC, .5, 30, 1, true), new T.MeshBasicMaterial({ color: '#0c1a18', side: T.BackSide })); ho.position.set(H.copa[0], y - .25, H.copa[1]); G.add(ho);
  M.geo(new T.RingGeometry(0, RC, 30), '#050d0c', H.copa[0], y - .45, H.copa[1], -Math.PI / 2);
  M.geo(new T.TorusGeometry(RC + .012, .022, 8, 36), '#ffffff', H.copa[0], y, H.copa[1], Math.PI / 2);
  const m = M.malla(matCancha); G.add(m);
  G.userData.focos = focos; return G;
}

export function hacerBandera(num, col, espejo) {
  const g = new T.Group(), M = new Monton(); M.cil('#fffdf5', 0, -.4, 0, .028, .022, 2.6, 8); M.bola(col, 0, 2.24, 0, .06); g.add(M.malla(matCancha));
  const c = document.createElement('canvas'); c.width = 256; c.height = 160; const x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 256, 160); x.fillStyle = '#fff8e8'; x.font = '112px Shrikhand'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(num, 112, 86);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (espejo) { t.wrapS = T.RepeatWrapping; t.repeat.x = -1; } const ge = new T.PlaneGeometry(.95, .56, 12, 4); ge.translate(.475, 0, 0);
  const q = ge.attributes.position; for (let i = 0; i < q.count; i++) { const u = q.getX(i) / .95; q.setY(i, q.getY(i) * (1 - u * .35)); } const o = q.array.slice();
  const tela = new T.Mesh(ge, new T.MeshLambertMaterial({ map: t, side: T.DoubleSide })); tela.position.y = 1.9; tela.castShadow = true; g.add(tela);
  g.userData.mover = s => { for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(o[i * 3] * 6 - s * 6) * .09 * o[i * 3]); q.needsUpdate = true; };
  return g;
}
export { prueba };
