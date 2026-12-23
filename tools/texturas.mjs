// Prepara las texturas escaneadas: color corregido, relieve y rugosidad en webp.
import sharp from 'sharp';
const T = { // nombre: [origen, ajuste]
  arena: ['tex/coast_sand_01', { s: .85, l: 1.0, lin: [1.35, 1.2, .98], add: 38 }], muelle: ['tex/weathered_planks', { lin: [1.75, 1.6, 1.42], add: 14 }], tabla: ['tex/raw_plank_wall', {}], tablaOsc: ['tex/dark_wooden_planks', { lin: [1.25, 1.12, 1], add: 6 }],
  madera: ['tex/wood_shutter', { s: .85 }], adoquin: ['tex/cobblestone_floor_08', { lin: [1.02, .95, .86], add: 0 }], yeso: ['tex/yellow_plaster', { s: .05, lin: [1.45, 1.45, 1.45], add: 24 }], yesoViejo: ['tex/red_plaster_weathered', { s: .05, lin: [1.5, 1.5, 1.5], add: 24 }],
  teja: ['tex/clay_roof_tiles_02', { s: .72, l: .95 }], ladrillo: ['tex/painted_worn_brick', { s: .15, lin: [1.25, 1.25, 1.25], add: 5 }], asfalto: ['tex/asphalt_02', { lin: [1, 1, 1.03], add: 0 }], hojarasca: ['tex/forest_leaves_03', { l: 1.15 }], tierra: ['tex/forest_ground_04', { l: 1.05 }],
  bloque: ['tex/castle_brick_01', { s: .7 }], musgo: ['tex/mossy_stone_wall', { l: 1.2 }], corteza: ['tex/bark_brown_02', {}], pino: ['tex/pine_bark', { s: .8 }], palma: ['tex/palm_tree_bark', { s: .8, l: .9 }],
  nieve: ['tex/snow_02', { s: .5, lin: [1.0, 1.0, 1.02], add: 52 }], techoN: ['tex/roof_slates_02', {}], roca: ['tex/rock_face_03', { s: 1.1, l: 1.0 }], paja: ['tex/thatch_roof_angled', { lin: [1.9, 1.65, 1.2], add: 8 }], tronco: ['tex/wood_trunk_wall', { lin: [1.45, 1.3, 1.15], add: 8 }], placa: ['tex/metal_plate', { s: .1, l: 1.5 }],
  pintada: ['tex/wood_planks_grey', { s: 0, lin: [1.5, 1.5, 1.5], add: 95 }],
  pasto: ['acg/Grass005/Grass005_1K-JPG', {}], pasto2: ['acg/Grass001/Grass001_1K-JPG', { l: 1.35 }], prado: ['tex/leafy_grass', { l: .95, s: 1.1 }],
};
await Promise.all(Object.entries(T).map(async ([n, [o, a]]) => {
  const g = o.startsWith('acg'), p = 'material/' + o, f = k => p + (g ? { c: '_Color.jpg', n: '_NormalGL.jpg', r: '_Roughness.jpg', a: '_AmbientOcclusion.jpg' }[k] : { c: '_diffuse.jpg', n: '_nor_gl.jpg', r: '_arm.jpg', a: '_arm.jpg' }[k]);
  // la sombra propia del material se funde al color para ahorrar una textura
  const ao = await sharp(f('a')).resize(1024, 1024).extractChannel(0).linear(.55, 115).toColourspace('b-w').raw().toBuffer();
  const ao3 = Buffer.alloc(ao.length * 3); for (let i = 0; i < ao.length; i++) ao3[i * 3] = ao3[i * 3 + 1] = ao3[i * 3 + 2] = ao[i];
  let c = sharp(f('c')).resize(1024, 1024).modulate({ saturation: a.s ?? 1, brightness: a.l ?? 1 }); if (a.lin) c = c.linear(a.lin, [a.add, a.add, a.add]);
  c = sharp(await c.removeAlpha().png().toBuffer()).composite([{ input: ao3, raw: { width: 1024, height: 1024, channels: 3 }, blend: 'multiply' }]); await c.webp({ quality: 74 }).toFile(`mat/${n}_c.webp`);
  await sharp(f('n')).resize(1024, 1024).webp({ quality: 72 }).toFile(`mat/${n}_n.webp`);
  await sharp(f('r')).resize(512, 512).extractChannel(g ? 0 : 1).toColourspace('srgb').webp({ quality: 60 }).toFile(`mat/${n}_r.webp`);
}));
