// Materiales escaneados, modelos y luz de cada mundo. Sólo se baja lo que usa el mundo en turno.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export const uBola = { value: new T.Vector3(0, 0, -9) }, uTiempo = { value: 0 }, uBolas = { value: Array.from({ length: 8 }, () => new T.Vector4(0, -99, 0, .16)) };
// metros que cubre cada foto, hacia dónde corre la veta y relieve
const INFO = {
  arena: [3, 0, .8], muelle: [2.2, 'v', 1.1], tabla: [2.4, 'u', 1], tablaOsc: [2, 'u', 1], madera: [2, 'v', 1.1], pintada: [1.5, 'v', .8], adoquin: [2.6, 0, 1.3], yeso: [2.4, 0, .9], yesoViejo: [3, 0, 1], teja: [2.2, 'v', 1.4], ladrillo: [1.8, 0, 1.2], asfalto: [4, 0, .8], hojarasca: [2.4, 0, 1.2], tierra: [3, 0, 1],
  bloque: [1.9, 0, 1.4], musgo: [2.4, 0, 1.4], corteza: [1.6, 'v', 1.5], pino: [1.2, 'v', 1.4], palma: [1, 'v', 1.3], nieve: [3.4, 0, .9], techoN: [2.4, 0, 1.2], roca: [3.6, 0, 1.3], paja: [1.6, 'v', 1.2], tronco: [1.8, 'v', 1.2], placa: [1.2, 0, .8], pasto: [1.5, 0, 1], pasto2: [1.5, 0, 1], prado: [3.4, 0, 1],
};
export const MUND = [
  { cielo: 'secluded_beach', sol: .642, tex: ['arena', 'muelle', 'madera', 'pintada', 'palma', 'pasto', 'roca'], mod: ['namaqualand_boulder_02', 'shrub_02', 'lambis_shell', 'barrel_03', 'dead_tree_trunk'] },
  { cielo: 'palermo_square', sol: .574, tex: ['adoquin', 'yeso', 'yesoViejo', 'teja', 'madera', 'ladrillo', 'pasto', 'corteza', 'arena'], mod: ['potted_plant_01', 'potted_plant_02', 'potted_plant_04', 'street_lamp_01', 'large_castle_door', 'cheiridopsis_succulent', 'wine_barrel_01'] },
  { cielo: 'cobblestone_street_night', sol: .41, tex: ['asfalto', 'pintada', 'tablaOsc', 'madera', 'pasto', 'arena'], mod: ['street_lamp_01', 'wine_barrel_01', 'potted_plant_02', 'barrel_03'] },
  { cielo: 'rainforest_trail', sol: .601, tex: ['hojarasca', 'bloque', 'musgo', 'corteza', 'muelle', 'madera', 'palma', 'tierra', 'pasto', 'arena'], mod: ['fern_02', 'calathea_orbifolia_01', 'anthurium_botany_01', 'rock_moss_set_01', 'tree_stump_02', 'dead_tree_trunk_02'] },
  { cielo: 'snowy_forest_path_01', sol: .589, tex: ['nieve', 'tronco', 'techoN', 'pino', 'musgo', 'madera', 'pasto2'], mod: ['namaqualand_boulder_02', 'tree_stump_01', 'dead_tree_trunk', 'wooden_lantern_01'] },
  { cielo: 'kloofendal_48d_partly_cloudy_puresky', sol: .595, tex: ['roca', 'arena', 'muelle', 'madera', 'pasto', 'corteza'], mod: ['namaqualand_boulder_02', 'quiver_tree_02', 'cheiridopsis_succulent', 'dead_tree_trunk', 'shrub_04'] },
];

const HOJ = [['palmera', 'mata'], ['copa', 'mata'], ['copa', 'mata'], ['copa', 'palmera', 'mata'], ['rama'], ['mata']];
const tl = new T.TextureLoader(), gl_ = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), texs = {}, mods = {}, mats = new Map(); let gl = null, pm = null, actual = -1, actual_ = -1, luz = null;
export const usar = g => { gl = g; };
const una = async (n, k) => { const t = await tl.loadAsync(`mat/${n}_${k}.webp`); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = k === 'c' ? 8 : 4; if (k === 'c') t.colorSpace = T.SRGBColorSpace; return t; };
const conReintento = async f => { for (let i = 0; ; i++) try { return await f(); } catch (e) { if (i > 3) throw e; await new Promise(r => setTimeout(r, 700 * (i + 1))); } };

async function ambiente(m) {
  const n = MUND[m].cielo, [b, f] = await Promise.all([conReintento(async () => { const r = await fetch(`cielo/${n}.bin`); if (!r.ok) throw Error(r.status); return new Uint8Array(await r.arrayBuffer()); }), conReintento(() => tl.loadAsync(`cielo/${n}.webp`))]);
  const W = 256, H = 128, d = new Uint16Array(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, j = ((H - 1 - y) * W + x) * 4, e = 2 ** (b[i + 3] - 128) / 256; for (let k = 0; k < 3; k++) d[j + k] = T.DataUtils.toHalfFloat(b[i + k] * e); d[j + 3] = 15360; }
  const t = new T.DataTexture(d, W, H, T.RGBAFormat, T.HalfFloatType); t.mapping = T.EquirectangularReflectionMapping; t.magFilter = t.minFilter = T.LinearFilter; t.colorSpace = T.LinearSRGBColorSpace; t.needsUpdate = true;
  pm ||= new T.PMREMGenerator(gl); const rt = pm.fromEquirectangular(t); t.dispose(); f.mapping = T.EquirectangularReflectionMapping; f.colorSpace = T.SRGBColorSpace; return { rt, fondo: f, env: rt.texture };
}
let enCurso = Promise.resolve();
// Deja listo un mundo; avisa el avance de 0 a 1
export function cargar(m, avance = () => {}) {
  return enCurso = enCurso.catch(() => {}).then(async () => {
    if (m === actual) return avance(1); const D = MUND[m], tareas = [], de4 = actual === 4 || m === 4; let n = 0; actual_ = m; actual = -1;
    const cuenta = p => { tareas.push(p.then(x => { avance(++n / tareas.length); return x; })); };
    const quedan = new Set([...D.tex, ...HOJ[m].map(k => 'h_' + k)]); for (const k in texs) if (!quedan.has(k)) { for (const t of texs[k]) t.dispose(); delete texs[k]; }
    for (const [k, x] of mats) if (k !== 'liso' ) { x.dispose(); mats.delete(k); }
    for (const k in mods) if (!D.mod.includes(k) || de4) { mods[k].traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.normalMap?.dispose(); o.material.dispose(); } }); delete mods[k]; }
    for (const k of D.tex) if (!texs[k]) cuenta(conReintento(() => Promise.all(['c', 'n', 'r'].map(q => una(k, q)))).then(t => { texs[k] = t; }));
    for (const k of D.mod) if (!mods[k]) cuenta(conReintento(() => gl_.loadAsync(`mod/${k}.glb`)).then(g => { mods[k] = g.scene; g.scene.updateMatrixWorld(true); g.scene.traverse(o => { if (o.isMesh) vestirModelo(o, k); }); }));
    for (const k of HOJ[m]) if (!texs['h_' + k]) cuenta(conReintento(() => tl.loadAsync(`mat/${k}.webp`)).then(t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; texs['h_' + k] = [t]; }));
    let L; cuenta(ambiente(m).then(x => { L = x; })); await Promise.all(tareas); if (luz) { luz.rt.dispose(); luz.fondo.dispose(); } luz = L; actual = m;
  });
}
export const luzDe = () => luz, cual = () => actual;

const RUIDO = `float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);} float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}`;
export { RUIDO };
/* Parche común: despeja lo que tapa la bola, oscurece el pie de las cosas y, según el caso, nieve, viento o suelo sin repetición */
export function parche(m, o = {}) {
  m.onBeforeCompile = s => {
    s.uniforms.uBola = uBola; s.uniforms.uT = uTiempo; Object.assign(s.uniforms, m.userData.uni || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMun;varying vec3 vArr;uniform float uT;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      ${o.viento ? `{ vec3 ip=vec3(0.);
        #ifdef USE_INSTANCING
        ip=instanceMatrix[3].xyz;
        #endif
        float hh=max(0.,(transformed.y)); float fz=sin(uT*1.7+ip.x*1.3+ip.z+hh*1.4)*.5+sin(uT*3.1+ip.z*2.+position.x*3.)*.22; transformed.x+=fz*${o.viento.toFixed(3)}*hh; transformed.z+=fz*${(o.viento * .6).toFixed(3)}*hh; }` : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 mu=vec4(transformed,1.); vec3 na=objectNormal;
        #ifdef USE_INSTANCING
        mu=instanceMatrix*mu; na=mat3(instanceMatrix)*na;
        #endif
        vMun=(modelMatrix*mu).xyz; vArr=normalize(mat3(modelMatrix)*na); }`);
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 uBola;uniform float uT;varying vec3 vMun;varying vec3 vArr;\n${RUIDO}\n${o.decl || ''}`);
    if (!o.piso) f = f.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      { vec3 q=-vViewPosition; float k=q.z/uBola.z; if(uBola.z<-1.){ vec2 g=mod(gl_FragCoord.xy,4.); float u=mod(g.x*2.+g.y*3.+floor(g.x*.5)+floor(g.y*.5)*2.,8.)/8.; if(vViewPosition.z<3. && u>smoothstep(1.3,3.,vViewPosition.z)) discard;
      if(k<.86){ float al=dot(q-uBola,(viewMatrix*vec4(0.,1.,0.,0.)).xyz); float d=length(q.xy-uBola.xy*k)/(.16+.32*k+smoothstep(.45,.9,al)*(.8+1.1*k)); if(d<1. && u>d*d*d-.02) discard; } } }`);
    if (o.piso) f = f.replace('#include <map_fragment>', `
      { vec2 u=vMapUv; float a=ruido(vMun.xz*.55),b=ruido(vMun.xz*.13+7.); vec4 c1=texture2D(map,u),c2=texture2D(map,mat2(.8,.6,-.6,.8)*u*.61+.37); vec4 c=mix(c1,c2,smoothstep(.35,.65,a)); c.rgb*=.86+.28*b; diffuseColor*=c;
      ${o.borra ? `float r=length(vMun.xz-vec2(${o.borra[0].toFixed(1)},${o.borra[1].toFixed(1)}));diffuseColor.a*=1.-smoothstep(${o.borra[2].toFixed(1)},${o.borra[3].toFixed(1)},r+a*4.);` : ''} ${o.extra || ''} }`); if (o.rugo) f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + o.rugo);
    if (o.nieve) f = f.replace('#include <color_fragment>', `#include <color_fragment>\n{ float n=smoothstep(.28,.62,vArr.y*(gl_FrontFacing?1.:-1.)*${o.hoja ? '.75+.12' : '1.'}+(ruido(vMun.xz*5.+vMun.y*3.)-.5)*.55); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.96),n); }`);
    if (!o.piso) f = f.replace('#include <aomap_fragment>', `#include <aomap_fragment>\n{ float pie=mix(.5,1.,smoothstep(-.55,.1,vMun.y)); reflectedLight.indirectDiffuse*=pie; reflectedLight.directDiffuse*=mix(.82,1.,pie); }`);
    if (o.hoja) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n reflectedLight.indirectDiffuse+=diffuseColor.rgb*.10;`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => JSON.stringify(o); return m;
}
function vestirModelo(o, k) {
  const v = o.material, hoja = v.alphaTest > 0 || /leaves|twigs/.test(v.name), vid = v.transparent; if (v.map) v.map.anisotropy = 4;
  if (vid) { o.material = new T.MeshBasicMaterial({ color: '#ffd9a0', toneMapped: false }); return; }
  if (/bulb/.test(v.name)) { o.material = new T.MeshBasicMaterial({ color: '#fff0c8', toneMapped: false }); return; }
  v.envMapIntensity = 1; if (hoja) { v.side = T.DoubleSide; v.shadowSide = T.DoubleSide; v.roughness = .75; }
  parche(v, { hoja, viento: hoja ? (/jaca|fir|island/.test(k) ? .012 : .05) : 0, nieve: actual_ === 4 });
  v.userData.fijo = 1;
}
export const modelo = k => mods[k];
// Material por nombre: "yeso", "metal", "tela", "foco", "vidrio" o vacío para pintura lisa
export function material(n) {
  if (mats.has(n)) return mats.get(n); let m; const [b, x] = n.split('*');
  if (b === 'foco') m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  else {
    m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, side: x === '2' ? T.DoubleSide : T.FrontSide });
    if (b === 'metal') { m.metalness = 1; m.roughness = .34; } else if (b === 'tela') m.roughness = .95; else if (b === 'vidrio') { m.roughness = .06; m.metalness = .4; } else if (b === 'laca') { m.roughness = .2; } else if (b === 'nube') m.roughness = 1; else if (b === 'hoja') { m.roughness = .6; m.side = T.DoubleSide; }
    else if (b.startsWith('h_')) { m.map = texs[b]?.[0]; m.alphaTest = .42; m.side = T.DoubleSide; m.shadowSide = T.DoubleSide; m.roughness = .72; }
    else if (texs[b]) { const [c, no, r] = texs[b]; m.map = c; m.normalMap = no; m.roughnessMap = r; m.roughness = 1; m.normalScale.setScalar(INFO[b][2]); }
    parche(m, { nieve: x === 'n', hoja: b === 'hoja' || b.startsWith('h_'), viento: b === 'hoja' || b.startsWith('h_') ? .012 : 0 });
  }
  mats.set(n, m); m.userData.fijo = 1; return m;
}
export const losa = n => INFO[n] || [1, 0, 1], texturas = n => texs[n];
export const textFija = t => Object.values(texs).some(l => l.includes(t));
