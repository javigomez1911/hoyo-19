// Arma ramas, copas, palmas y matas de pasto con recortes de hojas fotografiadas.
import sharp from 'sharp';
let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647, D = 'material/mod/';
async function hoja(m, a, d) { const al = await sharp(D + a).resize(1024, 1024).extractChannel(0).raw().toBuffer(); return sharp(await sharp(D + d).resize(1024, 1024).removeAlpha().png().toBuffer()).joinChannel(al, { raw: { width: 1024, height: 1024, channels: 1 } }).png().toBuffer(); }
const at = async n => hoja(n, `${n}_alpha_1k.png`, `${n}_diff_1k.jpg`);
const K = 1024 / 420, rec = async (b, [x, y, w, h], mod) => { let q = sharp(b).extract({ left: Math.round(x * K), top: Math.round(y * K), width: Math.round(w * K), height: Math.round(h * K) }); if (mod) q = q.modulate(mod); return q.png().toBuffer(); };
// pega un recorte con su base en (x,y), largo L y giro a (0 = hacia arriba)
async function pega(b, x, y, L, a, W, H, ancho = 1, luz = 1) {
  const m = await sharp(b).metadata(), h = Math.max(4, Math.round(L)), w = Math.max(3, Math.round(m.width * L / m.height * ancho)), S = Math.ceil(Math.hypot(w, h) * 2) + 4;
  let i = sharp(b).resize(w, h, { fit: 'fill' }); if (luz !== 1) i = i.modulate({ brightness: luz }); const q = await i.png().toBuffer();
  const lien = await sharp({ create: { width: S, height: S, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: q, left: Math.round(S / 2 - w / 2), top: Math.round(S / 2 - h) }]).png().toBuffer();
  const ro = await sharp(lien).rotate(a * 180 / Math.PI, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer(), rm = await sharp(ro).metadata(); let l = Math.round(x - rm.width / 2), t = Math.round(y - rm.height / 2);
  const x0 = Math.max(0, -l), y0 = Math.max(0, -t), x1 = Math.min(rm.width, W - l), y1 = Math.min(rm.height, H - t); if (x1 - x0 < 1 || y1 - y0 < 1) return null;
  return { input: await sharp(ro).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).png().toBuffer(), left: l + x0, top: t + y0 };
}
async function guarda(n, W, H, l, q = 78) { // rellena el color bajo lo transparente para que no salga orilla negra
  const im = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(l.filter(Boolean)).raw().toBuffer(); let r = 0, g = 0, b = 0, c = 0; for (let i = 0; i < im.length; i += 4) if (im[i + 3] > 200) { r += im[i]; g += im[i + 1]; b += im[i + 2]; c++; }
  const med = [r / c, g / c, b / c]; for (let i = 0; i < im.length; i += 4) { const a = im[i + 3] / 255; if (a < .98) for (let k = 0; k < 3; k++) im[i + k] = im[i + k] * a + med[k] * (1 - a); }
  await sharp(im, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: q, alphaQuality: 80 }).toFile(`mat/${n}.webp`); console.log(n, med.map(Math.round));
}
const isla = await at('island_tree_02/textures/island_tree_02_leaves'), abeto = await at('fir_sapling_medium/textures/fir_sapling_medium_twigs'), arb = await at('shrub_02/textures/shrub_02'), ber = await at('grass_bermuda_01/textures/grass_bermuda_01'), jac = await at('jacaranda_tree/textures/jacaranda_tree_leaves');
{ const H = await Promise.all([[5, 8, 57, 164], [68, 8, 74, 158], [216, 20, 57, 132], [290, 8, 53, 164], [90, 243, 60, 177], [176, 255, 60, 165]].map(r => rec(isla, r, { brightness: 1.25, saturation: .95 }))), l = []; // copa: racimo redondo
  for (let i = 0; i < 420; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * 238 - 26, x = 256 + Math.cos(a) * d, y = 256 + Math.sin(a) * d; l.push(await pega(H[i % 6], x, y, 46 + R() * 30, a + 1.57 + (R() - .5) * 1.6, 512, 512, 1, .55 + .55 * i / 420)); } await guarda('copa', 512, 512, l); }
{ const g = await rec(abeto, [130, 170, 139, 156], { brightness: 1.35, saturation: 1.15 }), h = await rec(abeto, [267, 190, 134, 160], { brightness: 1.35, saturation: 1.15 }), l = []; // rama de abeto: crece hacia +x
  for (let c = 0; c < 2; c++) for (let i = 0; i < 17; i++) { const u = i / 16, x = 8 + u * 390, W = (1 - u) ** .7; for (const k of [-1, 1]) l.push(await pega(i % 2 ? g : h, x, 128, 50 + 90 * W + R() * 16, 1.5708 + k * (.72 - u * .3 + c * .2), 512, 256, 1, .7 + c * .35)); } for (let i = 0; i < 6; i++) l.push(await pega(g, 60 + i * 62, 128, 110, 1.5708, 512, 256)); await guarda('rama', 512, 256, l); }
{ const g = await rec(arb, [219, 134, 41, 222], { brightness: 1.15, saturation: 1.5, hue: 28 }), l = []; // hoja de palma
  for (let i = 0; i < 72; i++) { const u = i / 71, x = 14 + u * 960, L = 118 * Math.sin(Math.PI * Math.min(1, .16 + u * .86)) ** .6; for (const k of [-1, 1]) l.push(await pega(g, x, 128, L * (1.12 + R() * .16), 1.5708 + k * (1.12 - u * .75 + (R() - .5) * .12), 1024, 256, .8, .75 + R() * .5)); } l.push(...await Promise.all(Array.from({ length: 30 }, (_, i) => pega(g, 10 + i * 31, 128, 60, 1.5708, 1024, 256, .22, .9)))); await guarda('palmera', 1024, 256, l); }
{ const T = await Promise.all([[145, 10, 54, 122], [118, 266, 60, 150], [184, 288, 72, 126], [296, 280, 60, 135], [225, 148, 78, 84], [18, 172, 62, 60], [118, 168, 70, 60]].map(r => rec(ber, r, { brightness: 1.5, saturation: 1.25 }))), l = []; // mata de pasto
  for (let i = 0; i < 46; i++) { const u = R(), c = 1 - Math.abs(u - .5) * 1.1; l.push(await pega(T[i % 7], 40 + u * 432, 254, (60 + R() * 150) * c + 20, (u - .5) * 1.1 + (R() - .5) * .4, 512, 256, 1.1, .7 + R() * .5)); } await guarda('mata', 512, 256, l); }
