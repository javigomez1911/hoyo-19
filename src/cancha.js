// Convierte un hoyo en pasto, arena, madera, bardas y copa con materiales reales.
import * as T from 'three';
import earcut from 'earcut';
import { menos, cruce, C, R, anillos, prueba } from './forma.js';
import { grad, RC } from './fisica.js';
import { Monton, azar } from './monton.js';
import { texturas, losa, parche, uBolas, uTiempo, RUIDO } from './materiales.js';

// lados de la barda, tapa, orilla inferior y pasto de cada mundo
export const PALETA = [
  { borde: ['muelle#e9dcc8'], tapa: ['muelle#fff4e2'], falda: 'muelle#a89a88', arena: 'arena#fff0d2', pasto: 'pasto', tono: '#ffffff' },
  { borde: ['yesoViejo#d98a6a', 'yesoViejo#e9d3a6', 'yesoViejo#6fa8a4', 'yesoViejo#e0a94a'], tapa: ['ladrillo#b8643f'], falda: 'yesoViejo#a8785a', arena: 'arena#ffe4bc', pasto: 'pasto', tono: '#f4f3e0' },
  { borde: ['pintada#b8322c', 'pintada#efe4cf'], tapa: ['pintada#c23a32', 'pintada#fff4de'], falda: 'pintada#5a2630', arena: 'arena#ffe4bc', pasto: 'pasto', tono: '#d6f0d8' },
  { borde: ['musgo#e6e0cc'], tapa: ['bloque#ece4c8'], falda: 'musgo#a8a28c', arena: 'arena#ffe9c4', pasto: 'pasto', tono: '#dcecc8' },
  { borde: ['tronco#e8d2bc'], tapa: ['tronco#f4e0cc'], falda: 'tronco#a08874', arena: 'nieve#ffffff', pasto: 'pasto2', tono: '#e6f2ea' },
  { borde: ['roca#e0b08a'], tapa: ['roca#ffd2a6'], falda: 'roca#e2a27a', arena: 'arena#ffcf9a', pasto: 'pasto', tono: '#eeeebb' },
];

/* Mapa de la pista: rojo = sombra junto a la barda, verde = pasada de la podadora, azul = pintura blanca */
function mapa(p, H) {
  const [x0, z0, x1, z1] = p.dentro.caja, m = .15, w = x1 - x0 + m * 2, d = z1 - z0 + m * 2, e = Math.min(64, 1024 / Math.max(w, d)), c = document.createElement('canvas'); c.width = Math.ceil(w * e); c.height = Math.ceil(d * e);
  const g = c.getContext('2d'), X = x => (x - x0 + m) * e, Z = z => (z - z0 + m) * e, trazo = mu => { g.beginPath(); for (const po of mu) for (const r of po) { r.forEach((q, i) => i ? g.lineTo(X(q[0]), Z(q[1])) : g.moveTo(X(q[0]), Z(q[1]))); g.closePath(); } };
  g.fillStyle = 'rgb(255,70,0)'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'lighter'; g.save(); g.fillStyle = 'rgb(0,110,0)'; const an = .75 * e, L = c.width + c.height; g.translate(c.width / 2, c.height / 2); g.rotate(-.5); for (let i = -L; i < L; i += an * 2) g.fillRect(i, -L, an, L * 2); g.restore();
  g.strokeStyle = g.fillStyle = 'rgb(0,0,235)'; g.lineWidth = .05 * e;
  if (p.dentro(...H.tee)) { const x = X(H.tee[0]), z = Z(H.tee[1]); g.strokeRect(x - .72 * e, z - .4 * e, 1.44 * e, .8 * e); }
  if (p.dentro(...H.copa)) { g.lineWidth = .04 * e; g.beginPath(); g.arc(X(H.copa[0]), Z(H.copa[1]), .8 * e, 0, 7); g.stroke(); }
  g.globalCompositeOperation = 'multiply'; g.lineJoin = 'round'; g.strokeStyle = 'rgb(222,255,255)'; if (p.borde !== false) { trazo(p.multi); for (let i = 0; i < 8; i++) { g.lineWidth = (.06 + i * .075) * e; g.stroke(); } }
  const t = new T.CanvasTexture(c); t.flipY = false; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return { uMapa: { value: t }, uCaja: { value: new T.Vector4(x0 - m, z0 - m, c.width / e, c.height / e) } };
}
function malla2(p, multi, L, y = 0) { // triángulos que siguen el relieve, con la foto pegada al mundo
  let tri = []; for (const po of multi) { const pl = [], hu = []; po.forEach((r, i) => { if (i) hu.push(pl.length / 2); r.forEach(q => pl.push(q[0], q[1])); }); const ix = earcut(pl, hu); for (let i = 0; i < ix.length; i += 3) tri.push([0, 1, 2].map(k => [pl[ix[i + k] * 2], pl[ix[i + k] * 2 + 1]])); }
  if (p.h.length) {
    const M = .3, D = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, me = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cola = tri; tri = [];
    while (cola.length) { const [a, b, c] = cola.pop(), l = [D(a, b), D(b, c), D(c, a)], m = Math.max(...l); if (m < M * M) tri.push([a, b, c]); else if (m === l[0]) { const q = me(a, b); cola.push([a, q, c], [q, b, c]); } else if (m === l[1]) { const q = me(b, c); cola.push([a, b, q], [a, q, c]); } else { const q = me(c, a); cola.push([a, b, q], [q, b, c]); } }
  }
  const pos = [], nor = [], uvs = []; for (const q of tri) { const [a, b, c] = q, cr = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); for (const v of cr > 0 ? [a, c, b] : q) { const [gx, gz] = grad(p, v[0], v[1]), n = Math.hypot(gx, 1, gz); pos.push(v[0], p.h(v[0], v[1]) + y, v[1]); nor.push(-gx / n, 1 / n, -gz / n); uvs.push(v[0] / L, -v[1] / L); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2)); return g;
}
const DECL = 'uniform sampler2D uMapa;uniform vec4 uCaja;', LEE = 'vec3 mp=texture2D(uMapa,(vMun.xz-uCaja.xy)/uCaja.zw).rgb;';
function suelo(n, tono, uni, extra, rugo) { const [c, no, r] = texturas(n), m = new T.MeshStandardMaterial({ map: c, normalMap: no, roughnessMap: r, color: tono, roughness: 1 }); m.normalScale.setScalar(losa(n)[2]); m.userData.uni = uni; return parche(m, { piso: 1, k: n + (rugo ? 'r' : ''), decl: DECL, extra: LEE + (extra || 'diffuseColor.rgb*=mix(.34,1.,mp.r);'), rugo }); }
const PINTA = 'diffuseColor.rgb*=mix(.34,1.,mp.r)*(.86+mp.g*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.87,.82),mp.b*.8);';

/* Pasto de verdad: capas delgadas donde cada hebra tiene su altura; se aplasta bajo las bolas */
const ALTO = .036;
function cesped(g, n, tono, uni, capas) {
  const [c] = texturas(n), m = new T.MeshStandardMaterial({ map: c, color: tono, roughness: .9, transparent: true, depthWrite: false }); m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni, { uBolas, uT: uTiempo });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMun;varying float vCapa;uniform float uT;').replace('#include <project_vertex>', `vCapa=instanceMatrix[3].y/${ALTO.toFixed(3)}; { float a=position.x*2.+position.z*1.3; transformed.x+=.012*vCapa*vCapa*(.6+sin(uT*1.6+a)*.5); transformed.z+=.008*vCapa*vCapa*sin(uT*1.1+a*1.7); } vMun=vec3(position.x,position.y,position.z);\n#include <project_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vMun;varying float vCapa;uniform vec4 uBolas[8];${DECL}\n${RUIDO}`).replace('#include <map_fragment>', `
      { ${LEE} vec2 q=vMun.xz*vec2(74.,74.); vec2 id=floor(q),f=fract(q)-.5; float r=h21(id),r2=h21(id+17.3); f+=(vec2(r,r2)-.5)*.45; float al=.42+.58*r2; float d=length(vViewPosition);
      for(int i=0;i<8;i++){ vec4 b=uBolas[i]; float e=length(vMun.xz-b.xz); if(abs(b.y-vMun.y)<.5) al*=smoothstep(b.w*.25,b.w*1.25,e+.02); }
      float a=smoothstep(0.,.16,al-vCapa)*smoothstep(.56,.26,length(f)*(1.+vCapa*.7)); a*=1.-smoothstep(8.,14.,d);
      vec4 c1=texture2D(map,vMapUv); c1.rgb*=(.5+.85*vCapa)*(.8+.42*r); c1.rgb=mix(c1.rgb,c1.rgb*vec3(1.35,1.18,.7),step(.93,r2)*.7); diffuseColor*=c1; ${PINTA} diffuseColor.a=a; }`);
  }; m.customProgramCacheKey = () => 'cesped';
  const im = new T.InstancedMesh(g, m, capas), M = new T.Matrix4(); for (let i = 0; i < capas; i++) im.setMatrixAt(i, M.makeTranslation(0, ALTO * (i + 1) / capas, 0)); im.receiveShadow = true; im.renderOrder = 1; im.frustumCulled = false; im.userData.cesped = 1; return im;
}
const hielo = (uni, roca) => { const [c, no] = texturas(roca ? 'roca' : 'nieve'), m = new T.MeshStandardMaterial({ map: c, normalMap: no, color: roca ? '#e8b48c' : '#a9d3e6', roughness: roca ? .16 : .07, metalness: .05 }); m.normalScale.setScalar(.12); m.userData.uni = uni;
  return parche(m, { piso: 1, k: roca ? 'pulida' : 'hielo', decl: DECL, extra: LEE + (roca ? 'diffuseColor.rgb*=mix(.4,1.,mp.r);' : `{ vec2 p=vMun.xz*1.7; float a=abs(ruido(p+ruido(p*2.)*.7)-.5),b=abs(ruido(p*2.3+9.)-.5); float g=smoothstep(.022,.0,a)+smoothstep(.014,.0,b)*.6; diffuseColor.rgb=mix(vec3(.20,.44,.56),vec3(.55,.76,.85),ruido(p*.8)*.8)+g*vec3(.4,.42,.42); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,.96),smoothstep(.62,.8,ruido(p*1.6+3.))*.6)*mix(.5,1.,mp.r); }`) }); };
function flechas(z) { // tramo veloz: tablones rojos con flechas pintadas
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); g.fillStyle = '#b3261f'; g.fillRect(0, 0, N, N); g.strokeStyle = '#f3dfb4'; g.lineWidth = 34; g.lineJoin = 'miter'; for (let i = -1; i < 3; i++) { g.beginPath(); g.moveTo(-10, i * 128 + 118); g.lineTo(128, i * 128 + 20); g.lineTo(266, i * 128 + 118); g.stroke(); } const az = azar(5); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(60,20,14,${az() * .3})`; g.fillRect(az() * N, az() * N, 1 + az() * 2, 4 + az() * 20); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; const m = new T.MeshStandardMaterial({ map: t, roughness: .5 }); t.center.set(.5, .5); return m;
}
// Barre un perfil por una fila de puntos {x,z,nx,nz,y}; cada cara del perfil lleva su material
function barrer(M, fila, perfil, color, cerrado) {
  const por = new Map(); let s = 0;
  for (let i = 0; i < fila.length - (cerrado ? 0 : 1); i++) {
    const a = fila[i], b = fila[(i + 1) % fila.length], c = color(s), l = Math.hypot(b.x - a.x, b.z - a.z); let v = 0;
    for (let k = 0; k < perfil.length - 1; k++) {
      const V = (q, [o, y]) => [q.x + q.nx * o, y === null ? q.base : q.y + y, q.z + q.nz * o], A = V(a, perfil[k]), B = V(b, perfil[k]), D = V(a, perfil[k + 1]), E = V(b, perfil[k + 1]), mt = Array.isArray(c) ? c[k] : c, g = por.get(mt) || por.set(mt, { p: [], u: [] }).get(mt), dv = Math.hypot(D[0] - A[0], D[1] - A[1], D[2] - A[2]), dw = Math.hypot(E[0] - B[0], E[1] - B[1], E[2] - B[2]), [L, ve] = losa(mt.split('#')[0]);
      g.p.push(...A, ...B, ...D, ...B, ...E, ...D); const U = (x, y) => ve === 'v' ? [y / L, x / L] : [x / L, y / L]; g.u.push(...U(s, v), ...U(s + l, v), ...U(s, v + dv), ...U(s + l, v), ...U(s + l, v + dw), ...U(s, v + dv)); v += dv;
    } s += l;
  }
  for (const [mt, g] of por) { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(g.p, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(g.u, 2)); q.computeVertexNormals(); const [mat, tin] = mt.split('#'), c = new T.Color('#' + (tin || 'fff')), a = new Float32Array(g.p.length); for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } q.setAttribute('color', new T.BufferAttribute(a, 3)); q.userData.m = M.nieve ? mat + '*n' : mat; M.l.push(q); }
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

export function hacerCancha(H, sueloY, capas = 7) {
  const G = new T.Group(), pal = PALETA[H.mundo], M = new Monton(), focos = [], alAire = H.postes || H.agua, cierra = m => m.map(q => q.map(r => [...r, r[0]])); M.nieve = H.mundo === 4;
  H.pisos.forEach((p, i) => {
    const uni = mapa(p, H), conCopa = p.dentro(...H.copa) && Math.abs(p.h(...H.copa) - H.copaY) < .01, pon = (g, m) => { const x = new T.Mesh(g, m); x.receiveShadow = x.castShadow = true; G.add(x); return x; };
    G.userData.tex = [...(G.userData.tex || []), uni.uMapa.value]; let base = conCopa ? menos(cierra(p.multi), C(H.copa[0], H.copa[1], RC, 40)) : cierra(p.multi);
    const zs = H.zonas.filter(z => ['hielo', 'arena', 'turbo'].includes(z.t) && (z.p === undefined || z.p === i)).map(z => ({ ...z, f: cierra(z.multi) })); if (p.tablas) zs.unshift({ t: 'tablas', f: R(-9, p.tablas[0], 9, p.tablas[1], 0) });
    if (!p.madera) for (const z of zs.reverse()) {
      const q = cruce(base, z.f); if (!q.length) continue; base = menos(base, z.f); const an = anillos(q);
      if (z.t === 'tablas') { pon(malla2(p, an, losa('muelle')[0]), suelo('muelle', '#fff', uni)); continue; }
      if (z.t === 'hielo') { pon(malla2(p, an, 3), hielo(uni, H.mundo === 5)); continue; }
      if (z.t === 'arena') { const [t, c] = pal.arena.split('#'); pon(malla2(p, an, losa(t)[0]), suelo(t, '#' + c, uni, 'diffuseColor.rgb*=mix(.34,1.,mp.r)*(.93+.1*sin((vMun.z+ruido(vMun.xz*2.)*.25)*34.));')); continue; }
      const g = malla2(p, an, 1), m = flechas(z), [a, b, a2, b2] = z.dentro.caja, u = g.attributes.uv, po = g.attributes.position, l = Math.hypot(...z.d), s = z.d[0] / l, c = z.d[1] / l; for (let k = 0; k < u.count; k++) { const x = po.getX(k) - (a + a2) / 2, y = po.getZ(k) - (b + b2) / 2; u.setXY(k, .5 + (x * -c + y * s) / 1.1, (x * s + y * c) / 1.1); } pon(g, m);
    }
    const tex = p.madera ? 'muelle' : pal.pasto, g = malla2(p, anillos(base), losa(tex)[0]); pon(g, suelo(tex, p.madera ? '#ffffff' : pal.tono, uni, PINTA)); if (!p.madera && capas) G.add(cesped(g, tex, pal.tono, uni, capas));
    const a = p.alto, col = pal.borde, tap = pal.tapa, red = H.mundo === 4 || H.mundo === 0, W = .26;
    for (const { l, cer } of cadenas(p)) {
      const f = filaDe(p, l, cer, p.h.length ? .3 : 1.0, sueloY), ab = alAire ? -.24 : null;
      const per = red ? [[0, -.12], [0, a - .1], [.03, a - .03], [.09, a + .01], [.17, a + .01], [.23, a - .03], [W, a - .1], [W, ab]] : [[0, -.12], [0, a - .07], [-.025, a - .06], [-.02, a - .01], [.005, a], [W - .005, a], [W + .02, a - .01], [W + .025, a - .06], [W, a - .07], [W, ab]], n = per.length - 1;
      barrer(M, f, per, s => { const k = Math.floor(s / 1.01), b = col[k % col.length], t = tap[k % tap.length]; return Array.from({ length: n }, (_, j) => red ? (j && j < n - 1 ? t : b) : (j > 1 && j < n - 1 ? t : b)); }, cer);
      if (H.mundo === 2) for (let k = 0; k < f.length; k += p.h.length ? 2 : 1) focos.push([f[k].x + f[k].nx * .125, f[k].y + a + .05, f[k].z + f[k].nz * .125]);
    }
    for (const po of p.multi) for (const r of po) { const f = filaDe(p, r, true, p.h.length ? .3 : H.mundo === 5 ? .7 : 2, sueloY); barrer(M, f, H.mundo === 5 ? [[0, 0], [.03, -.25], [.12, -1.4], [.35, -2.6], [.8, null]] : [[0, -.005], [0, alAire ? -.24 : null]], () => p.madera ? 'muelle#8a7a68' : pal.falda, true); }
    if (alAire) { const q = H.ruta; for (let k = 1; k < q.length; k++) { const L = Math.hypot(q[k][0] - q[k - 1][0], q[k][1] - q[k - 1][1]), n = Math.ceil(L / 1.5); for (let j = 0; j < n; j++) { const u = j / n, x = q[k - 1][0] + (q[k][0] - q[k - 1][0]) * u, z = q[k - 1][1] + (q[k][1] - q[k - 1][1]) * u, nx = -(q[k][1] - q[k - 1][1]) / L, nz = (q[k][0] - q[k - 1][0]) / L; for (const s of [-.85, .85]) { const px = x + nx * s, pz = z + nz * s; if (p.dentro(px, pz)) { const y = p.h(px, pz); M.cil(H.mundo === 2 ? 'pintada#efe4cf' : H.mundo === 4 ? 'tronco#c8b29c' : 'muelle#9a8a76', px, sueloY - 1, pz, .1, .085, y - sueloY + .9, 10); } } } } }
  });
  // Copa: vaso blanco con fondo
  const y = H.copaY, [cx, , cz] = [H.copa[0], 0, H.copa[1]], va = new T.Mesh(new T.CylinderGeometry(RC, RC, .55, 40, 1, true), new T.MeshStandardMaterial({ color: '#e8e6de', side: T.BackSide, roughness: .5 })); va.position.set(cx, y - .29, cz); va.receiveShadow = true; G.add(va);
  const fo = new T.Mesh(new T.CircleGeometry(RC, 36).rotateX(-1.5708), new T.MeshStandardMaterial({ color: '#77756c', roughness: .8 })); fo.position.set(cx, y - .5, cz); fo.receiveShadow = true; G.add(fo);
  M.geo(new T.TorusGeometry(RC + .008, .014, 8, 44), '#f6f4ec', cx, y + .004, cz, Math.PI / 2);
  G.add(M.malla()); G.userData.focos = focos; return G;
}

export function hacerBandera(num, col, espejo) {
  const g = new T.Group(), M = new Monton(); M.cil('laca#f4f0e4', 0, -.45, 0, .022, .015, 2.7, 10); M.bola('metal#d8a94a', 0, 2.28, 0, .04); g.add(M.malla());
  const c = document.createElement('canvas'); c.width = 256; c.height = 160; const x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 256, 160); x.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 160; i += 3) x.fillRect(0, i, 256, 1); x.fillStyle = '#fff8e8'; x.font = '112px Shrikhand'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(num, 112, 86);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (espejo) { t.wrapS = T.RepeatWrapping; t.repeat.x = -1; } const ge = new T.PlaneGeometry(.95, .56, 14, 5); ge.translate(.475, 0, 0);
  const q = ge.attributes.position, o = q.array.slice(), tela = new T.Mesh(ge, new T.MeshStandardMaterial({ map: t, side: T.DoubleSide, roughness: .9 })); tela.position.y = 1.92; tela.castShadow = true; g.add(tela);
  g.userData.mover = s => { for (let i = 0; i < q.count; i++) { const X = o[i * 3]; q.setZ(i, (Math.sin(X * 6 - s * 6) * .09 + Math.sin(X * 11 - s * 9 + o[i * 3 + 1] * 3) * .025) * X); q.setY(i, o[i * 3 + 1] - X * X * .12); } q.needsUpdate = true; ge.computeVertexNormals(); };
  return g;
}
export { prueba };
