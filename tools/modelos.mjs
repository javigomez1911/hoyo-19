// Aligera los modelos escaneados para celular: menos triángulos, hojas con transparencia y texturas webp.
import { NodeIO, Document } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTTextureWebP, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { MeshoptSimplifier as S, MeshoptEncoder } from 'meshoptimizer'; import sharp from 'sharp'; import fs from 'fs';
await S.ready; await MeshoptEncoder.ready;
// modelo: [nodos (o todos), triángulos por material, tamaño de textura, escala]
const M = {
  boulder_01: [null, 1500, 512], namaqualand_boulder_02: [null, 1800, 512], tree_stump_01: [null, 2200, 512], tree_stump_02: [null, 2400, 512], dead_tree_trunk: [null, 1800, 512], dead_tree_trunk_02: [null, 2600, 512], rock_moss_set_01: [['rock03', 'rock04', 'rock01'], 1100, 512],
  fern_02: [['_b', '_a'], 2400, 512], shrub_02: [['_b', '_d'], 5300, 512], shrub_03: [null, 1500, 512], shrub_04: [null, 5000, 512], calathea_orbifolia_01: [['_a', '_b'], 2600, 512], anthurium_botany_01: [['01_a', '01_b'], 4200, 512],
  jacaranda_tree: [null, { trunk: 2500, branches: 4500, leaves: 15000 }, 512], fir_sapling_medium: [['_a_', '_c_'], { twigs: 11000, dead: 300, branches: 900 }, 1024], island_tree_02: [null, { island_tree_02_leaves: 13000, branches: 3500, x: 1500 }, 512], quiver_tree_02: [null, 5500, 1024],
  potted_plant_01: [null, { leaves: 5500, x: 2200 }, 512], potted_plant_02: [null, { leaves: 5000, x: 1500 }, 512], potted_plant_04: [null, 2500, 512], street_lamp_01: [null, 3500, 512], wooden_lantern_01: [null, 2500, 512], wine_barrel_01: [null, 1800, 512], barrel_03: [null, 1000, 512], cheiridopsis_succulent: [['_c_', '_g_'], 2500, 512], lambis_shell: [null, 900, 256], large_castle_door: [null, 1800, 512], modular_wooden_pier: [['pier_poles'], 1200, 512],
};
const HOJAS = /leaves|twigs|calathea|anthurium|fern|shrub|cheirid.*flower/;
const n = process.argv[2], [nod, obj, tam] = M[n], io = new NodeIO().registerExtensions(ALL_EXTENSIONS), D = await io.read(`material/mod/${n}/${n}.gltf`), dir = `material/mod/${n}/textures/`;
let az = 11; const R = () => (az = az * 16807 % 2147483647) / 2147483647;
const O = new Document(), buf = O.createBuffer(), esc = O.createScene(), mats = new Map(); O.createExtension(EXTTextureWebP).setRequired(true);
async function material(m) {
  if (mats.has(m)) return mats.get(m); const x = O.createMaterial(m.getName()), bt = m.getBaseColorTexture(), nt = m.getNormalTexture(), hoja = HOJAS.test(m.getName());
  if (bt) {
    const u = bt.getURI().split('/').pop(), al = dir + u.replace('_diff', '_alpha').replace(/\.jpg$/, '.png'); let s = sharp(Buffer.from(bt.getImage())).resize(tam, tam).removeAlpha();
    const arm = dir + u.replace('_diff', '_arm'); if (fs.existsSync(arm) && !hoja) { const a = await sharp(arm).resize(tam, tam).extractChannel(0).linear(.7, 76).raw().toBuffer(), a3 = Buffer.alloc(a.length * 3); a.forEach((v, i) => a3[i * 3] = a3[i * 3 + 1] = a3[i * 3 + 2] = v); s = sharp(await s.png().toBuffer()).composite([{ input: a3, raw: { width: tam, height: tam, channels: 3 }, blend: 'multiply' }]); }
    if (fs.existsSync(al) && hoja) { const a = await sharp(al).resize(tam, tam).extractChannel(0).raw().toBuffer(); s = sharp(await s.removeAlpha().png().toBuffer()).joinChannel(a, { raw: { width: tam, height: tam, channels: 1 } }); x.setAlphaMode('MASK').setAlphaCutoff(.4); }
    x.setBaseColorTexture(O.createTexture().setMimeType('image/webp').setImage(await s.webp({ quality: 76, alphaQuality: 70 }).toBuffer()));
  } else x.setBaseColorFactor(m.getBaseColorFactor());
  if (nt && !hoja) x.setNormalTexture(O.createTexture().setMimeType('image/webp').setImage(await sharp(Buffer.from(nt.getImage())).resize(tam / 2, tam / 2).webp({ quality: 70 }).toBuffer()));
  x.setMetallicFactor(0).setRoughnessFactor(hoja ? .7 : .85).setDoubleSided(hoja || m.getDoubleSided()); if (/glass/.test(m.getName())) x.setAlphaMode('BLEND').setBaseColorFactor([1, 1, 1, .25]); mats.set(m, x); return x;
}
const T = (e, p, w = 1) => [e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12] * w, e[1] * p[0] + e[5] * p[1] + e[9] * p[2] + e[13] * w, e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14] * w];
let total = 0;
for (const nd of D.getRoot().listNodes()) {
  const ms = nd.getMesh(); if (!ms || (nod && !nod.some(q => (nd.getName() + '_').includes(q)))) continue; const mo = O.createMesh(nd.getName()), W = nd.getWorldMatrix(), partes = [];
  for (const p of ms.listPrimitives()) {
    const mn = p.getMaterial().getName(), hoja = HOJAS.test(mn), P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), U = p.getAttribute('TEXCOORD_0'), c = P.getCount(); let pos = new Float32Array(c * 3), nor = new Float32Array(c * 3), uv = new Float32Array(c * 2); const q = [], r = [];
    for (let i = 0; i < c; i++) { P.getElement(i, q); pos.set(T(W, q), i * 3); N.getElement(i, q); const v = T(W, q, 0), l = Math.hypot(...v) || 1; nor.set(v.map(a => a / l), i * 3); U.getElement(i, r); uv.set(r, i * 2); }
    let ix = Uint32Array.from(p.getIndices().getArray()); const meta = 3 * (typeof obj === 'number' ? obj : obj[Object.keys(obj).find(k => mn.includes(k)) || 'x'] ?? 1500);
    if (ix.length > meta) {
      if (hoja) { // quita hojas completas y agranda las que quedan
        const re = S.generatePositionRemap ? S.generatePositionRemap(pos, 3) : Uint32Array.from({ length: c }, (_, i) => i), f = Uint32Array.from({ length: c }, (_, i) => i), B = a => { while (f[a] !== a) a = f[a] = f[f[a]]; return a; };
        for (let i = 0; i < c; i++) f[B(i)] = B(re[i]); for (let i = 0; i < ix.length; i += 3) { f[B(ix[i])] = B(ix[i + 1]); f[B(ix[i + 1])] = B(ix[i + 2]); }
        const G = new Map(); for (let i = 0; i < ix.length; i += 3) { const k = B(ix[i]); (G.get(k) || G.set(k, []).get(k)).push(ix[i], ix[i + 1], ix[i + 2]); }
        const l = [...G.values()].sort(() => R() - .5); let sum = 0; const el = []; console.log('  ', mn, 'piezas', l.length, 'tri por pieza', Math.round(ix.length / 3 / l.length));
        const por = ix.length / 3 / l.length, reduce = por > 24 ? Math.max(.12, 10 / por) : 1; // primero cada hoja más sencilla
        for (let g of l) { if (sum >= meta) break; if (reduce < 1) { const [a] = S.simplify(Uint32Array.from(g), pos, 3, Math.max(6, Math.floor(g.length * reduce / 3) * 3), .4, []); if (a.length >= 6) g = a; } el.push(g); sum += g.length; }
        const e = Math.min(2.6, Math.sqrt(l.length / el.length) ** .8), vis = new Uint8Array(c);
        for (const g of el) { let x = 0, y = 0, z = 0; for (const i of g) { x += pos[i * 3]; y += pos[i * 3 + 1]; z += pos[i * 3 + 2]; } x /= g.length; y /= g.length; z /= g.length; for (const i of g) if (!vis[i]) { vis[i] = 1; pos[i * 3] = x + (pos[i * 3] - x) * e; pos[i * 3 + 1] = y + (pos[i * 3 + 1] - y) * e; pos[i * 3 + 2] = z + (pos[i * 3 + 2] - z) * e; } }
        ix = Uint32Array.from(el.flatMap(g => [...g])); console.log('  quedan', el.length, 'escala', e.toFixed(2));
      } else { const at = new Float32Array(c * 5); for (let i = 0; i < c; i++) at.set([nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], uv[i * 2], uv[i * 2 + 1]], i * 5); let [a] = S.simplifyWithAttributes(ix, pos, 3, at, 5, [.4, .4, .4, .6, .6], null, meta, 1, []); if (a.length > meta * 1.5) [a] = S.simplifySloppy(ix, pos, 3, null, meta, 1); ix = a; }
    }
    const mp = new Map(), a = [], b = [], d = [], ni = Array.from(ix, i => { if (!mp.has(i)) { mp.set(i, mp.size); a.push(...pos.subarray(i * 3, i * 3 + 3)); b.push(...nor.subarray(i * 3, i * 3 + 3)); d.push(uv[i * 2], uv[i * 2 + 1]); } return mp.get(i); }); total += ni.length / 3;
    partes.push({ a, b, d, ni, m: await material(p.getMaterial()) });
  }
  // origen al centro de la base
  let mi = [1e9, 1e9, 1e9], ma = [-1e9, -1e9, -1e9]; for (const p of partes) for (let i = 0; i < p.a.length; i++) { const k = i % 3; mi[k] = Math.min(mi[k], p.a[i]); ma[k] = Math.max(ma[k], p.a[i]); } const o = [(mi[0] + ma[0]) / 2, mi[1], (mi[2] + ma[2]) / 2];
  const junto = ['potted', 'large_', 'street', 'wine', 'wooden_lan'].some(k => n.startsWith(k)); for (const p of partes) { if (!junto) for (let i = 0; i < p.a.length; i++) p.a[i] -= o[i % 3]; const A = (t, v) => O.createAccessor().setType(t).setArray(v).setBuffer(buf); mo.addPrimitive(O.createPrimitive().setAttribute('POSITION', A('VEC3', new Float32Array(p.a))).setAttribute('NORMAL', A('VEC3', new Float32Array(p.b))).setAttribute('TEXCOORD_0', A('VEC2', new Float32Array(p.d))).setIndices(A('SCALAR', p.a.length / 3 > 65535 ? new Uint32Array(p.ni) : new Uint16Array(p.ni))).setMaterial(p.m)); }
  esc.addChild(O.createNode(nd.getName()).setMesh(mo));
}
O.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE }); io.registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const g = await io.writeBinary(O); fs.writeFileSync(`mod/${n}.glb`, g); console.log(n, Math.round(total), 'tri', Math.round(g.length / 1024), 'KB');
