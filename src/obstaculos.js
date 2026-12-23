// Obstáculos: su figura coincide con la que usa la física.
import * as T from 'three';
import { Monton, Bosque, azar } from './monton.js';
import { cuerpos, subida, anguloCanon, RB } from './fisica.js';
import { material, modelo } from './materiales.js';
/* Piedra redondeada con relieve; sirve para rodar y para estorbar */
export function piedra(M, mat, x, y, z, r, az, sy = .85, sx = 1) {
  const g = new T.IcosahedronGeometry(r, 5), p = g.attributes.position, a = az() * 50, v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const k = 1 + .10 * Math.sin(v.x * 3.1 + a) * Math.cos(v.z * 2.7 + a) + .06 * Math.sin(v.y * 6.3 + v.x * 4 + a) + .03 * Math.sin(v.z * 13 + v.y * 9 + a) + .015 * Math.sin(v.x * 27 + v.z * 21); p.setXYZ(i, v.x * r * k * sx, v.y * r * k * sy, v.z * r * k * sx); }
  const n = g.attributes.normal, m = new Map(); g.computeVertexNormals(); const K = i => [p.getX(i), p.getY(i), p.getZ(i)].map(q => q.toFixed(4)).join(); for (let i = 0; i < p.count; i++) { const k = K(i), q = m.get(k) || m.set(k, new T.Vector3()).get(k); q.x += n.getX(i); q.y += n.getY(i); q.z += n.getZ(i); } for (let i = 0; i < p.count; i++) { const q = m.get(K(i)); v.copy(q).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  const u = g.attributes.uv; for (let i = 0; i < p.count; i += 3) { const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), nz = Math.abs(n.getZ(i)); for (let j = i; j < i + 3; j++) { const [q, w] = ny > nx && ny > nz ? [p.getX(j), p.getZ(j)] : nx > nz ? [p.getZ(j), p.getY(j)] : [p.getX(j), p.getY(j)]; u.setXY(j, q * .7 + a, w * .7); } }
  M.geo(g, mat, x, y, z);
}
function aguja(M, x, y, z, r, h, az) { // columna de roca gastada por el viento
  const g = new T.CylinderGeometry(r * .3, r * 1.02, h, 18, 16), p = g.attributes.position, a0 = az() * 40; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), a = Math.atan2(Z, X), v = Y / h + .5; if (Math.hypot(X, Z) < .001) continue; const k = 1 + .1 * Math.sin(a * 3 + a0 + v * 2) + .05 * Math.sin(a * 7 + a0) + (.09 * Math.sin(v * 19 + a0) + .05 * Math.sin(v * 41)) * Math.min(1, v * 5); p.setXYZ(i, X * k + v * v * r * .25 * Math.sin(a0), Y + (v > .98 ? Math.sin(a * 2 + a0) * r * .12 : 0), Z * k); } g.computeVertexNormals(); const q = g.toNonIndexed(); q.parameters = g.parameters; q.type = g.type; M.geo(q, 'roca#ffc49c', x, y + h / 2, z);
}
export function mono(M, x, y, z, ry, c = 'tela#b83028') { M.en(x, y, z, ry, 1, M => { M.bola('nieve#ffffff', 0, .36, 0, .42, .92, 1, 1, 16); M.bola('nieve#ffffff', 0, .92, 0, .28, 1, 1, 1, 14); M.geo(new T.ConeGeometry(.055, .3, 8), '#ef7f2e', 0, .93, .38, 1.5708); for (const s of [-1, 1]) { M.bola('#23222c', s * .1, 1.02, .24, .035); M.cil('madera#a08068', s * .36, .5, 0, .022, .015, .5, 5, 0, -s * 1); } for (let i = 0; i < 3; i++) M.bola('#23222c', 0, .28 + i * .16, .41 - i * .02, .032); M.geo(new T.TorusGeometry(.25, .07, 8, 18), c, 0, .72, 0, 1.5708); M.caja(c, .14, .42, .3, .12, .32, .05); M.cil('#2c2a38', 0, 1.14, 0, .27, .27, .05, 16); M.cil('#2c2a38', 0, 1.18, 0, .19, .18, .3, 16); M.cil(c, 0, 1.2, 0, .195, .195, .08, 16); }); }
/* ---------- Obstáculos (coinciden con la física) ---------- */
export const cora = (e, d = .16) => { const s = new T.Shape(); s.moveTo(0, -.9); s.bezierCurveTo(-1.6, .1, -.95, 1.15, 0, .45); s.bezierCurveTo(.95, 1.15, 1.6, .1, 0, -.9); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, -d / 2); g.scale(e, e, e); return g; };
export function obstaculos(H, G, M, animar) {
  const PIE = H.mundo === 3 ? 'musgo#f0ead8' : 'roca#e8dccc', LOS = H.mundo === 5 ? 'roca' : 'bloque', COL = ['laca#c03428', 'laca#e0a02c', 'laca#22857f'];
  for (const o of H.obst) {
    const y = o.y0 ?? (o.x !== undefined ? (H.pisos.find(p => p.dentro(o.x, o.z))?.h(o.x, o.z) ?? 0) : 0);
    if (o.t === 'poste') {
      if (o.v === 'roca') { const az = azar(Math.round(o.x * 100 + 900)); piedra(M, PIE, o.x, y + .1, o.z, o.r * 1.06, az); piedra(M, PIE, o.x + o.r * .7, y + .01, o.z + o.r * .6, o.r * .3, az); }
      else if (o.v === 'aguja') { const az = azar(Math.round(o.x * 170 + o.z * 90 + 9000)); aguja(M, o.x, y - .06, o.z, o.r, o.r > .5 ? 2.3 : 1.15 + az() * .35, az); }
      else if (o.v === 'mono') mono(M, o.x, y, o.z, 0);
      else if (o.v === 'columnaMaya') { for (let i = 0; i < 4; i++) M.caja(i % 2 ? LOS + '#d8cca4' : LOS + '#efe4c0', o.x, y + i * .42, o.z, .86 - (i % 2) * .08, .42, .86 - (i % 2) * .08); M.caja('#b8452f', o.x, y + .95, o.z + .4, .4, .3, .06); M.caja(LOS + '#e4d8b2', o.x * .5, y + 1.68, o.z, 2.7, .4, .9); M.caja(LOS + '#d8cca4', o.x, y + 2.08, o.z, .5, .3, .6); }
      else if (o.v === 'columna') { M.cil('#fff7e4', o.x, y - .3, o.z, .1, .085, 2.5, 12); M.cil('#e23d80', o.x, y + .0, o.z, .15, .13, .2, 12); M.cil('#e23d80', o.x, y + 2.1, o.z, .1, .16, .14, 12); }
      else if (o.v === 'carrusel') { M.cil('#fbeed3', o.x, y, o.z, .7, .62, .5, 24); M.cil('#e23d80', o.x, y + .5, o.z, .2, .16, 1.4, 14); for (let i = 0; i < 10; i++) M.geo(new T.ConeGeometry(1.25, .55, 2, 1, true, i / 10 * 6.2832, .6283), i % 2 ? '#f2b632' : '#e23d80', o.x, y + 2.1, o.z); M.bola('#f2b632', o.x, y + 2.42, o.z, .11); }
      else { M.cil('pintada#fbeed3', o.x, y, o.z, o.r, o.r, .5, 18); M.cil('#d9332f', o.x, y + .16, o.z, o.r * 1.02, o.r * 1.02, .16, 18); M.bola('metal#e0aa48', o.x, y + .5, o.z, o.r * .9, .5); }
      continue;
    }
    const grupo = new T.Group(); grupo.position.y = y; G.add(grupo);
    if (o.t === 'pendulo') {
      for (const s of [-1, 1]) { M.geo(new T.CylinderGeometry(.09, .12, o.L + 1.3, 8), 'muelle#c0a88c', s * 2.65, (o.L + .3) / 2, o.z, 0, 0, s * .08); } M.geo(new T.CylinderGeometry(.09, .09, 5.6, 8), 'muelle#d0b89c', 0, o.L + .55, o.z, 0, 0, 1.5708);
      const B = new Monton(); for (const s of [-1, 1]) B.cil('tela#c9ac74', 0, -o.L + .2, s * .3, .025, .025, o.L - .2, 5); B.geo(new T.CylinderGeometry(o.r, o.r, 1, 16), 'corteza#ffffff', 0, -o.L, 0, 1.5708); for (const s of [-1, 1]) { B.geo(new T.CylinderGeometry(o.r * .86, o.r * .86, .03, 16), 'tabla#ffe6c4', 0, -o.L, s * .5, 1.5708); B.geo(new T.TorusGeometry(o.r * .45, .02, 5, 18), '#b98750', 0, -o.L, s * .52); B.geo(new T.TorusGeometry(o.r + .01, .05, 6, 18), '#b8452f', 0, -o.L, s * .28); }
      const b = B.malla(); grupo.add(b); grupo.position.set(o.x, o.L + .55, o.z); b.position.y = 0; animar((s, t) => { b.rotation.z = Math.sin(t / o.per * Math.PI * 2 + (o.f || 0)) * o.am; });
    }
    if (o.t === 'rueda') {
      const B = new Monton(), az = azar(Math.round(o.per * 90)); if (o.v === 'nieve') { B.bola('nieve#ffffff', 0, 0, 0, o.r, 1, 1, 1, 18); for (let i = 0; i < 12; i++) { const a = az() * 6.28, h = az() * 2 - 1, r = Math.sqrt(1 - h * h); B.bola(i % 3 ? 'nieve#f0f6ff' : 'nieve#dfeaf8', Math.cos(a) * r * o.r * .82, h * o.r * .82, Math.sin(a) * r * o.r * .82, .16, 1, 1, 1, 7); } } else { piedra(B, PIE, 0, 0, 0, o.r * 1.0, az, .97); }
      const b = B.malla(); G.add(b); const L = Math.hypot(o.a[0] - o.de[0], o.a[1] - o.de[1]), dx = (o.a[0] - o.de[0]) / L, dz = (o.a[1] - o.de[1]) / L, eje = new T.Vector3(dz, 0, -dx); animar((s, t) => { const q = cuerpos(o, t)[0], u = Math.hypot(q.ax - o.de[0], q.az - o.de[1]), k = Math.min(1, u / .5, (L - u) / .5); b.position.set(q.ax, (o.h ? o.h(q.ax, q.az) : 0) + o.r * .8, q.az); b.scale.setScalar(Math.max(.01, k)); b.setRotationFromAxisAngle(eje, u / o.r); });
      if (o.v === 'nieve') for (const p of [o.de, o.a]) { M.bola('nieve#ffffff', p[0], -.5, p[1], 1, .9, 1.1); }
    }
    if (o.t === 'compuerta') {
      const B = new Monton(); B.caja(LOS + '#e8dcb8', 0, 0, 0, o.w + .5, 1.15, .3); B.caja('#b8452f', 0, .84, .16, o.w + .3, .16, .02); for (let i = 0; i < 4; i++) { B.geo(new T.TorusGeometry(.15, .035, 6, 4), LOS + '#a89c78', -.6 + i * .4, .45, .16); } const b = B.malla(); grupo.add(b); animar((s, t) => grupo.position.set(o.x, o.y - .02 + subida(o, t) * 1.12, o.z));
    }
    if (o.t === 'bumper') {
      const B = new Monton(), c = COL[o.c % 3]; B.cil('#fbeed3', 0, 0, 0, o.r * .8, o.r * .8, .35, 24); B.geo(new T.TorusGeometry(o.r * .86, .08, 10, 28), c, 0, .2, 0, 1.5708); B.cil(c, 0, .33, 0, o.r, o.r * .92, .1, 24); B.geo(new T.CylinderGeometry(o.r * .55, o.r * .55, .02, 5), '#f4ead4', 0, .45, 0); const b = B.malla(); grupo.add(b); grupo.position.set(o.x, y, o.z); o.golpe = 0; animar((s) => { const k = Math.max(0, 1 - (s - (o.sg ?? -9)) * 4); b.scale.set(1 + k * .22, 1 - k * .2, 1 + k * .22); });
    }
    if (o.t === 'cangrejo') {
      const B = new Monton(), c = 'laca#c84a30'; B.bola(c, 0, .28, 0, .34, .62, 1.35, 1, 18); B.bola('laca#e8a07c', 0, .2, .08, .3, .5, 1.2, .95, 14); for (const s of [-1, 1]) { B.cil(c, s * .14, .4, .14, .025, .025, .2, 6); B.bola('#fff', s * .14, .64, .15, .075); B.bola('#1c1c24', s * .14, .65, .21, .038); B.geo(new T.CapsuleGeometry(.055, .22, 4, 8), c, s * .5, .3, .2, .6, 0, -s * .8); B.bola(c, s * .62, .44, .32, .15, 1.1, .8, 1.1, 12); B.geo(new T.ConeGeometry(.07, .2, 8), c, s * .56, .6, .36, .3, 0, s * .3); B.geo(new T.ConeGeometry(.06, .18, 8), c, s * .7, .58, .36, .3, 0, -s * .3); for (let k = 0; k < 3; k++) B.geo(new T.CapsuleGeometry(.03, .22, 3, 6), 'laca#a83c28', s * (.44 + k * .02), .12, -.14 + k * .14, 0, 0, s * .7); }
      const b = B.malla(); grupo.add(b); animar((s, t) => { const q = cuerpos(o, t)[0]; grupo.position.set((q.ax + q.bx) / 2, y + Math.abs(Math.sin(s * 11)) * .04, o.z); b.rotation.z = Math.sin(s * 11) * .06; });
    }
    if (o.t === 'carro') {
      const B = new Monton(), c = COL[o.c % 3]; B.geo(new T.CapsuleGeometry(.42, .6, 6, 18), '#2a2140', 0, .14, 0, 1.5708, 0, 1.5708, 1, 1, .38); B.geo(new T.CapsuleGeometry(.34, .56, 6, 18), c, 0, .28, 0, 1.5708, 0, 1.5708, 1, 1, .6); B.caja('#fbeed3', -.22, .42, 0, .16, .34, .5); B.bola('#fbeed3', .5, .34, .15, .06); B.bola('#fbeed3', .5, .34, -.15, .06); B.geo(new T.TorusGeometry(.1, .02, 6, 14), '#241c3c', .14, .55, 0, 0, 1.2, 0); B.cil('#fbeed3', -.36, .3, 0, .015, .015, 1.5, 5); B.geo(new T.ConeGeometry(.1, .3, 4), c, -.5, 1.72, 0, 0, 0, 1.57);
      grupo.add(B.malla()); let px = 0; animar((s, t) => { const q = cuerpos(o, t)[0], x = (q.ax + q.bx) / 2; grupo.position.set(x, y, (q.az + q.bz) / 2); const d = x - px; px = x; if (Math.abs(d) > 1e-4) { const m = d > 0 ? 0 : Math.PI; grupo.rotation.y += (m - grupo.rotation.y) * .15; } });
    }
    if (o.t === 'barra') {
      grupo.position.set(o.x, y, o.z); for (let i = 0; i < o.n; i++) {
        const B = new Monton(), c = ['laca#d8602c', 'laca#22857f', 'laca#7a4a9c'][i % 3]; if (o.v === 'tronco') { B.geo(new T.CylinderGeometry(.1, .11, o.L, 14), 'corteza#f0e0cc', o.L / 2, .2, 0, 0, 0, 1.5708); B.geo(new T.CircleGeometry(.1, 14), 'madera#f0cc98', o.L + .002, .2, 0, 0, 1.5708); B.geo(new T.TorusGeometry(.115, .02, 8, 18), 'metal#6a625a', o.L * .5, .2, 0, 0, 1.5708); const b = B.malla(); b.rotation.y = -i / o.n * Math.PI * 2; const g = new T.Group(); g.add(b); grupo.add(g); continue; } B.geo(new T.CylinderGeometry(.075, .075, o.L, 10), '#fbeed3', o.L / 2, .2, 0, 0, 0, 1.5708); B.geo(new T.CylinderGeometry(.08, .08, .2, 10), '#e23d80', o.L * .55, .2, 0, 0, 0, 1.5708);
        const p = o.L - .45; B.cil('metal#e0aa48', p, .2, 0, .03, .03, 1.15, 8); B.geo(new T.CapsuleGeometry(.17, .38, 5, 12), c, p, .68, 0, 1.5708); B.geo(new T.CapsuleGeometry(.09, .28, 4, 10), c, p, .92, .3, .5); B.geo(new T.CapsuleGeometry(.075, .18, 4, 10), c, p, 1.08, .46, 1.9); B.geo(new T.BoxGeometry(.05, .34, .12), '#f4ead4', p, .98, .2, .5); for (const s of [-1, 1]) for (const k of [-1, 1]) B.geo(new T.CapsuleGeometry(.045, .26, 3, 8), c, p + s * .09, .42, k * .2, k * .5); B.caja('#f2b632', p, .82, 0, .3, .07, .26);
        const b = B.malla(); b.rotation.y = -i / o.n * Math.PI * 2; b.scale.z = -1; const g = new T.Group(); g.add(b); b.scale.z = 1; grupo.add(g);
      }
      animar((s, t) => grupo.rotation.y = -(t * o.w + (o.f || 0)));
    }
    if (o.t === 'orbita') { const l = Array.from({ length: o.n }, (_, i) => { const B = new Monton(); if (o.v === 'bola') { B.bola('metal#8a8480', 0, .34, 0, o.r, 1, 1, 1, 26); for (let k = 0; k < 10; k++) { const a = k * 2.4, h = 1 - k / 4.5, r = Math.sqrt(Math.max(0, 1 - h * h)); B.bola('metal#c8b8a0', Math.cos(a) * r * o.r, .34 + h * o.r, Math.sin(a) * r * o.r, .045, 1, 1, 1, 8); } const b = B.malla(); G.add(b); return b; } B.geo(cora(.36, .3), ['laca#d03048', 'laca#f0a0b4', 'metal#e0aa48'][i % 3], 0, .5, 0); B.cil('#fbeed3', 0, 0, 0, .24, .2, .1, 16); const b = B.malla(); G.add(b); return b; }); animar((s, t) => cuerpos(o, t).forEach((q, i) => { l[i].position.set(q.ax, y + Math.abs(Math.sin(s * 3 + i)) * .08, q.az); l[i].rotation.y = s * 1.4 + i; })); }
    if (o.t === 'rehilete') {
      // Torre con arco y rehilete enfrente
      M.caja('yesoViejo#d98a6a', -1.2, -.5, -6.5, .96, 1.75, 1.8); M.caja('yesoViejo#d98a6a', 1.2, -.5, -6.5, .96, 1.75, 1.8); M.caja('yesoViejo#d98a6a', 0, 1.0, -6.5, 3.36, 1.9, 1.8); M.caja('yeso#fff3d9', 0, 1.0, -5.59, 1.7, .14, .1); for (const s of [-1, 1]) M.caja('yeso#fff3d9', s * .78, 0, -5.59, .14, 1.05, .1);
      M.caja('yeso#fff3d9', 0, 2.85, -6.5, 3.6, .16, 2.04); for (let i = 0; i < 6; i++) M.caja('yesoViejo#d98a6a', -1.45 + i * .58, 3, -5.7, .3, .28, .2); for (const s of [-1, 1]) { M.caja('yeso#fff3d9', s * 1.2, .35, -5.58, .5, .62, .06); M.caja('vidrio#27405a', s * 1.2, .4, -5.56, .38, .52, .06); }
      const B = new Monton(), cs = ['#f2b632', '#1fa6a0', '#ee7032', '#8f5bb0']; for (let i = 0; i < o.n; i++) { const g = new T.BufferGeometry(), L = o.L; g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 0, L, 0, .78, L * .5, .3, 0, 0, 0, .78, L * .5, .3, 0, L, 0], 3)); g.computeVertexNormals(); g.rotateZ(-i / o.n * Math.PI * 2); B.geo(g, cs[i % 4]); const h = new T.BoxGeometry(.07, L, .05); h.translate(0, L / 2, -.02); h.rotateZ(-i / o.n * Math.PI * 2); B.geo(h, '#f4ead4'); } B.bola('#f4ead4', 0, 0, .1, .17); B.bola('#e23d80', 0, 0, .22, .1);
      const b = B.malla(); grupo.add(b); grupo.position.set(o.x, o.y, o.z); animar((s, t) => b.rotation.z = -(t * o.w + Math.PI)); 
    }
  }
  if (H.n === 'El kiosco') { const y = 2.7; M.geo(new T.TorusGeometry(1.55, .07, 8, 6), '#fff7e4', 0, y, -8.6, 1.5708, 0, 0); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, L = 1.75, g = new T.CylinderGeometry(.035, .035, L, 6); M.geo(g, '#e23d80', Math.cos(a) * .78, y + .38, -8.6 + Math.sin(a) * .78, Math.sin(a) * -1.1, 0, Math.cos(a) * 1.1); } M.bola('metal#e0aa48', 0, y + .8, -8.6, .15); }
  for (const q of H.rieles) {
    if (q.t === 'tubo') {
      const c = ['laca#c02c68', 'laca#22857f', 'laca#d88c28'][q.col], cu = new T.CatmullRomCurve3(q.pts.map(p => new T.Vector3(p[0], p[1] + .02, p[2]))), L = q.pts.length; M.geo(new T.TubeGeometry(cu, 60, .25, 14), c); for (let i = 1; i < 8; i++) { const p = cu.getPointAt(i / 8), t = cu.getTangentAt(i / 8), g = new T.TorusGeometry(.27, .045, 8, 18); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), t)); g.translate(p.x, p.y, p.z); M.geo(g, '#f4ead4'); }
      for (const k of [0, 1]) { const p = cu.getPointAt(k), t = cu.getTangentAt(k); for (const [r, w, cc] of [[.31, .07, '#f4ead4']]) { const g = new T.TorusGeometry(r, w, 10, 24); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), t)); g.translate(p.x, p.y + .06, p.z); M.geo(g, cc); } const d = new T.CircleGeometry(.27, 20); d.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), t.clone().multiplyScalar(k ? 1 : -1))); d.translate(p.x + t.x * (k ? .02 : -.02), p.y + .06, p.z + t.z * (k ? .02 : -.02)); M.geo(d, '#1d1420'); }
    }
    if (q.t === 'rizo') {
      const pos = [], col = [], cr = new T.Color('#e8574a'), cw = new T.Color('#fbeed3'), P = q.pts, C = [0, .16 + 1.35, -5.6], N = P.map((p, i) => { if (i <= 6 || i >= P.length - 6) return [0, 1, 0]; const x = 0, y = C[1] - p[1], z = C[2] - p[2], L = Math.hypot(y, z); return [x, y / L, z / L]; }), W = .4;
      for (let i = 1; i < P.length; i++) { const v = [i - 1, i].map(k => [-W, W].map(s => [P[k][0] + s, P[k][1] - N[k][1] * RB, P[k][2] - N[k][2] * RB])); pos.push(...v[0][0], ...v[0][1], ...v[1][0], ...v[0][1], ...v[1][1], ...v[1][0]); const c = Math.floor(i / 2) % 2 ? cr : cw; for (let k = 0; k < 6; k++) col.push(c.r, c.g, c.b); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const r = new T.Mesh(g, material('tela*2')); r.castShadow = r.receiveShadow = true; G.add(r);
      for (const s of [-W, W]) M.geo(new T.TubeGeometry(new T.CatmullRomCurve3(P.map((p, k) => new T.Vector3(p[0] + s, p[1] - N[k][1] * (RB - .06), p[2] - N[k][2] * (RB - .06)))), 120, .055, 8), 'metal#e0aa48');
    }
    if (q.t === 'canon') {
      const B = new Monton(); B.geo(new T.CylinderGeometry(.44, .56, 2, 22).translate(0, .45, 0), '#d9332f'); B.geo(new T.TorusGeometry(.47, .1, 10, 26), 'metal#e0aa48', 0, 1.42, 0, 1.5708); B.geo(new T.TorusGeometry(.54, .07, 10, 26), '#fbeed3', 0, .3, 0, 1.5708); B.geo(new T.CircleGeometry(.4, 22), '#17101f', 0, 1.46, 0, -1.5708); B.bola('#d9332f', 0, -.55, 0, .56);
      const b = B.malla(), g = new T.Group(); b.rotation.x = -.93; b.position.y = -.15; g.add(b); g.position.set(q.boca[0], .85, q.boca[2] + .75); G.add(g); for (const s of [-1, 1]) { M.geo(new T.CylinderGeometry(.55, .55, .14, 20), 'metal#e0aa48', s * .75, .15, -5.75, 0, 0, 1.5708); M.geo(new T.CylinderGeometry(.18, .18, .2, 14), '#d9332f', s * .75, .15, -5.75, 0, 0, 1.5708); }
      M.geo(new T.RingGeometry(.34, .5, 30), '#ffe9b8', q.en[0], .012, q.en[1], -1.5708); animar((s, t) => { g.rotation.y = -anguloCanon(q, t); });
    }
  }
}
