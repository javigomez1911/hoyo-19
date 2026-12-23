import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { HOYOS, DESEMPATE, MUNDOS, deMundo, TOPE } from './hoyos.js';
import { compilar, bola, golpea, paso, falta, sueloEn, DT, RB, VMAX } from './fisica.js';
import { hacerCancha, hacerBandera } from './cancha.js';
import { hacerEscena, vestirCielo, LUZ, BASE } from './escena.js';
import { uBola, uBolas, usar, cargar, luzDe } from './materiales.js';
import { Monton } from './monton.js';
import { COLORES, DISENOS, hacerBola, rodar } from './bolas.js';
import { SOMBREROS, ESTELAS, NIVEL_DIS, hacerSombrero, hacerEfectos } from './adornos.js';
import { CARAS, ICO } from './dibujos.js';
import { entrar, codigo, LETRAS } from './red.js';
import { suena, musica, despertar, ajustes, guardarSonido, rueda } from './sonido.js';

const $ = i => document.getElementById(i), LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname), Q = new URLSearchParams(location.search);
const PRE = 'h19-' + (LOCAL && Q.get('p') ? Q.get('p') + '-' : '');
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(PRE + k)) ?? d; } catch { return d; } }, pon = (k, v) => { try { v === null ? localStorage.removeItem(PRE + k) : localStorage.setItem(PRE + k, JSON.stringify(v)); } catch {} };
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, seg = () => performance.now() / 1000, lim = (x, a, b) => Math.max(a, Math.min(b, x)), suma = a => a.reduce((s, x) => s + (x || 0), 0);
const el$ = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h); return e; };

/* ---------- Perfil ---------- */
const perfil = { id: Math.random().toString(36).slice(2, 10), nombre: '', col: 0, dis: 0, som: 0, est: 0, estrellas: 0, mejor: {}, hist: {}, ...lee('perfil', {}) };
const guarda = () => pon('perfil', perfil); guarda();
let colS = null; // color prestado si alguien ya trae el tuyo
const traje = () => ({ id: perfil.id, n: perfil.nombre, c: colS ?? perfil.col, d: perfil.dis, s: perfil.som, e: perfil.est });
const limpia = p => ({ id: String(p.id || '').slice(0, 12), n: String(p.n || 'Rival').slice(0, 12), c: lim(p.c | 0, 0, 7), d: lim(p.d | 0, 0, 11), s: lim(p.s | 0, 0, 8), e: lim(p.e | 0, 0, 5) });

/* ---------- Partida ---------- */
const MODOS = { carrera: ['Carrera', 'Todos tiran a la vez. Gana puntos quien la mete primero.'], clasico: ['Clásico', 'Gana quien haga menos golpes. Sin prisa.'] };
const APUESTAS = ['invita los tacos', 'escoge la película', 'da un masaje de diez minutos', 'prepara el desayuno', 'manda un audio cantando', 'invita el helado', 'cumple un antojo', 'cuenta un secreto', 'escoge el próximo plan', 'lava los trastes una semana', 'escribe una carta a mano', 'baila una canción completa'];
const barajea = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), orden = l => l.sort((a, b) => HOYOS[a].mundo - HOYOS[b].mundo || a - b);
const LARGAS = HOYOS.flatMap((h, i) => h.larga ? [i] : []), FACIL = [0, 1, 2, 3, 4];
// nombre, hoyos, descripción
const RECS = [['Mezcla de 9', () => orden([...FACIL.flatMap(m => barajea(deMundo(m).filter(i => !HOYOS[i].larga)).slice(0, 1)), ...barajea(LARGAS.filter(i => HOYOS[i].mundo < 5)).slice(0, 3), barajea(deMundo(5))[0]]), 'Un poco de todos los mundos, con tres rutas largas.'],
  ['Rutas largas', () => orden([...LARGAS]), '12 hoyos de 35 a 64 metros con muchas cosas en el camino.'],
  ['Extremo', () => deMundo(5), '14 hoyos del cañón. Aquí sí van a batallar.'],
  ...FACIL.map(m => [MUNDOS[m], () => deMundo(m), `${deMundo(m).length} hoyos, dos de ellos largos.`]), [`Gran tour de ${HOYOS.length}`, () => orden(HOYOS.map((_, i) => i)), 'Todos los hoyos. Aparten la tarde.']];
const TRAMPAS = { hielo: ['Hielo', 'Su próximo tiro resbala', 1], viento: ['Viento', 'Su próximo tiro se desvía', 1], gigante: ['Bola gigante', 'No cabe en la copa', 1], espejo: ['Espejo', 'Apunta al revés', 1], iman: ['Imán', 'La copa jala tu bola', 0], repetir: ['Repetir', 'Borra tu último tiro', 0] };
let cfg = { rec: 0, modo: 'carrera', trampas: false, espejo: false, ciego: false, apuesta: APUESTAS[Math.floor(Math.random() * APUESTAS.length)], ...lee('cfg2', {}), l: [], pid: 0 };
let modo = 'inicio', host = false, solo = false, sala = null, red = null, desfase = 0, mejorRtt = 9e9, enSala = false;
const nuevoYo = () => ({ g: [], tc: [], hecho: false, trampa: null, prox: {}, s: { agua: 0, tr: 0, ch: 0 }, caja: false });
let yo = nuevoYo(), idx = 0, H = null, b = null, ult = null, bola1 = null, acum = 0, golpeando = false, tFuera = 0, tTiro = 0, empujada = false, listoAt = 0, saltoHoyo = 0;
const ahora = () => Date.now() / 1000 + desfase, total = () => cfg.l.length, enDesempate = () => idx >= total();

/* ---------- Los demás ---------- */
const riv = new Map(), MAX = 8, NUMD = 99; let jefe = null, entroAt = 0;
const otros = () => [...riv.values()], fue = r => r.ido || seg() - r.visto > (riv.size > 1 ? 20 : 90), juega = r => !!(cfg.pid && r.e && r.e.pid === cfg.pid), activos = () => otros().filter(r => juega(r) && !fue(r)), carrera = () => cfg.modo === 'carrera' && !solo;
const plantel = () => [{ yo: true, id: perfil.id, p: traje(), e: { i: idx, g: yo.g, tc: yo.tc, ok: yo.hecho, s: yo.s } }, ...(solo ? [] : otros().filter(juega))].sort((a, b) => a.id < b.id ? -1 : 1);
const cerrado = i => i < Math.min(idx + (modo === 'final' ? 1 : 0), total());
const gol = (r, i) => r.e.g[i] && !(r.ido && i === r.e.i && !r.e.ok) ? r.e.g[i] : cerrado(i) ? HOYOS[cfg.l[i]].par + 2 : 0; // hoyo que no jugó: par más dos
function puntosDe(i) { const l = plantel(), m = Math.min(3, l.length - 1); return new Map(l.filter(r => r.e.tc[i] > 0).sort((a, b) => a.e.tc[i] - b.e.tc[i]).map((r, k) => [r.id, Math.max(0, m - k)])); }
function marcador() { // de mejor a peor
  const n = total(), car = carrera(), P = car ? cfg.l.map((_, i) => puntosDe(i)) : null;
  return plantel().map(r => ({ ...r, tot: car ? suma(P.map(q => q.get(r.id) || 0)) : suma(cfg.l.map((_, i) => gol(r, i))) })).sort((a, b) => (car ? b.tot - a.tot : a.tot - b.tot) || (idx >= n ? (a.e.tc[n] ?? 99) - (b.e.tc[n] ?? 99) : 0) || (a.id < b.id ? -1 : 1));
}
const empatados = () => { const m = marcador(); return m.filter(x => x.tot === m[0].tot); };
const EXT = { hielo: 'hielo', iman: 'iman' }, red3 = v => Math.round(v * 1e3) / 1e3;
const empaca = () => ({ i: idx, T: red3(ahora()), b: [b.x, b.y, b.z, b.r, +b.quieta, +b.dentro, b.vx, b.vy, b.vz, b.ux, b.uz, +b.suelo, b.riel ? 1 : 0].map(red3), f: [+b.hielo, +b.iman], w: b.viento });
function recibe(r, m) { // estado de una bola ajena; desde ahí cada celular la sigue con la misma física
  const a = m.b; if (!Array.isArray(a) || a.length < 13 || !a.every(Number.isFinite)) return; if (a[12] && r.b?.riel) return; const v = bola(a[0], a[1], a[2]), t = ahora(), L = x => lim(x, -20, 20);
  Object.assign(v, { r: lim(a[3], .1, .5), quieta: !!a[4] || !!a[12], dentro: !!a[5], vx: L(a[6]), vy: L(a[7]), vz: L(a[8]), ux: L(a[9]), uz: L(a[10]), suelo: !!a[11], hielo: !!m.f?.[0], iman: !!m.f?.[1], viento: Array.isArray(m.w) && m.w.every(Number.isFinite) ? [lim(m.w[0], -3, 3), lim(m.w[1], -3, 3)] : null });
  r.b = v; r.T = lim(+m.T || t, t - .9, t); r.oculta = false;
}
const quietas = (menos, x, z) => { const l = []; if (menos !== perfil.id && b && b.quieta && !b.dentro && !yo.hecho && yo.g[idx] && !tFuera) l.push({ id: perfil.id, x: b.x, y: b.y, z: b.z, r: b.r }); for (const r of otros()) if (r.id !== menos && r.b && r.b.quieta && !r.b.dentro && !r.oculta && juega(r) && !fue(r) && r.e.i === idx && !r.e.ok && r.e.g[idx]) l.push({ id: r.id, x: r.b.x, y: r.b.y, z: r.b.z, r: r.b.r }); return l.filter(q => Math.hypot(q.x - x, q.z - z) < 5); };
function etiquetas(r) { if (!r.et) { r.et = el$('div', { className: 'etiqueta' }); r.gl = el$('div', { className: 'globo', hidden: true }); $('hud').append(r.et, r.gl); } r.et.textContent = r.p.n; r.et.style.setProperty('--c', COLORES[r.p.c]); }
function quitar(r) { r.et?.remove(); r.gl?.remove(); if (r.B && esc) esc.remove(r.B); r.B = r.et = r.gl = null; }
function vestirRival(r) { if (r.B) esc.remove(r.B); r.B = vestir(r.p); r.B.visible = false; esc.add(r.B); etiquetas(r); }

/* ---------- Escena 3D ---------- */
const lz = $('lienzo'), gl = new T.WebGLRenderer({ canvas: lz, antialias: true, powerPreference: 'high-performance' });
gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.ACESFilmicToneMapping; usar(gl);
let esc = null; const cam = new T.PerspectiveCamera(52, 1, .1, 250), c = { x: 0, y: 0, z: 0, yaw: 0, pitch: .74, dist: 6.6, ty: 0, mapa: 0, intro: 0, temblor: 0 };
let mundo = null, bandera = null, efe = null, regalos = [], puntos = null, flecha = null, calidad = lim(lee('cal', (navigator.deviceMemory || 8) < 4 ? 1 : 0) | 0, 0, 3), luzD = null, tapado = 0, W = 1, HH = 1;
const medir = () => { W = innerWidth; HH = innerHeight; gl.setPixelRatio(Math.min(devicePixelRatio || 1, [2, 1.5, 1.15, .85][calidad])); gl.setSize(W, HH, false); cam.aspect = W / HH; cam.fov = W > HH ? 44 : 52; cam.updateProjectionMatrix(); podar(); };
const podar = () => esc?.traverse(o => { if (o.userData.cesped) o.count = [7, 4, 0, 0][calidad]; });
addEventListener('resize', medir); medir();
function tirarEscena() { if (!esc) return; esc.traverse(o => { if (o.geometry && !o.geometry.userData.fijo) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.isLight && o.shadow?.map) o.shadow.map.dispose(); for (const t of o.userData.tex || []) t.dispose?.(); for (const m of [].concat(o.material || [])) if (!m.userData.fijo) { if (m.map?.isCanvasTexture) m.map.dispose(); m.dispose(); } }); esc = null; }
function vestir(p) { const B = hacerBola(p.d, COLORES[p.c]), s = hacerSombrero(p.s, COLORES[p.c]); if (s) { s.position.y = RB * .82; B.add(s); } B.userData.som = s; B.userData.p = JSON.stringify(p); return B; }
function montar(def, num) {
  tirarEscena(); esc = new T.Scene(); H = { ...compilar(def), num }; const m = H.mundo, L = LUZ[m], so = vestirCielo(esc, m); gl.toneMappingExposure = L.exp; tCal = 0; nCua = -50;
  const ca = hacerCancha(H, BASE(m)); mundo = hacerEscena(H, ca.userData.focos, so); esc.add(ca, mundo);
  bandera = hacerBandera(num === NUMD ? 19 : (modo === 'juego' && !solo ? idx + 1 : num), '#cf2f2a', cfg.espejo && modo === 'juego'); bandera.position.set(H.copa[0], H.copaY, H.copa[1]); esc.add(bandera);
  const q = mundo.userData.caja, cx = (q[0] + q[2]) / 2, cz = (q[1] + q[3]) / 2, R = Math.min(14, Math.max(q[2] - q[0], q[3] - q[1]) / 2 + 3), d = luzD = new T.DirectionalLight(L.sol, L.ps); d.userData = { so, lejos: R >= 14 }; ilumina(...(modo === 'juego' ? H.tee : [cx, cz])); d.castShadow = true; d.shadow.mapSize.setScalar(calidad > 1 ? 1024 : 2048); Object.assign(d.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .5, far: 60 }); d.shadow.normalBias = .03; d.shadow.bias = -.0005; esc.add(d, d.target);
  efe = hacerEfectos(esc); regalos = [];
  if (modo === 'juego' && !solo && cfg.trampas && num !== NUMD && idx % 3 === 2) for (const [x, z] of (H.regalos || []).slice(0, 1)) { const M = new Monton(); M.caja('laca#cf2f2a', 0, -.17, 0, .34, .34, .34); M.caja('laca#fff3db', 0, -.175, 0, .36, .35, .09); M.caja('laca#fff3db', 0, -.175, 0, .09, .35, .36); for (const s of [-1, 1]) M.geo(new T.TorusGeometry(.075, .025, 6, 14), 'laca#fff3db', s * .07, .22, 0, 0, 0, s * .5); const g = M.malla(), y = sueloEn(H, x, z, 99)?.y ?? 0; g.position.set(x, y + .4, z); esc.add(g); regalos.push({ g, x, y, z }); }
  puntos = new T.InstancedMesh(new T.CircleGeometry(.05, 14).rotateX(-1.5708), new T.MeshBasicMaterial({ color: '#ffffff', fog: false, depthWrite: false, transparent: true, opacity: .95 }), 18); puntos.frustumCulled = false; puntos.visible = false; esc.add(puntos);
  const s = new T.Shape(); s.moveTo(0, .24); s.lineTo(.19, -.1); s.lineTo(0, 0); s.lineTo(-.19, -.1); flecha = new T.Mesh(new T.ShapeGeometry(s).rotateX(-1.5708), new T.MeshBasicMaterial({ color: '#fff', side: T.DoubleSide, fog: false })); flecha.visible = false; esc.add(flecha);
  lz.classList.toggle('espejo', modo === 'juego' && cfg.espejo); musica(m); podar();
}
function ilumina(x, z) { const d = luzD, [a, h, e] = d.userData.so; d.userData.c = [x, z]; d.position.set(x + a, h, z + e); d.target.position.set(x, 0, z); d.target.updateMatrixWorld(); }
const defDe = i => i >= cfg.l.length ? [DESEMPATE, NUMD] : [HOYOS[cfg.l[i]], cfg.l[i] + 1];

/* ---------- Hoyo ---------- */
function salida() { const l = [perfil.id, ...(solo ? [] : otros().filter(r => !fue(r) && (juega(r) || idx === 0)).map(r => r.id))].sort(), k = l.indexOf(perfil.id), f = Math.floor(k / 4), n = Math.min(4, l.length - f * 4), sep = n > 3 ? .42 : .5, x = H.tee[0] + (k % 4 - (n - 1) / 2) * sep, z = H.tee[1] + f * .42; return sueloEn(H, x, z, 99) ? [x, z] : H.tee; }
function abrirHoyo(i, reanuda) {
  idx = i; const [d, n] = defDe(i); montar(d, n); yo.hecho = false; yo.caja = false; golpeando = false; tFuera = 0; empujada = false; saltoHoyo = 0; yo.g[i] = yo.g[i] || 0; avisoEspera = 0;
  entroAt = seg(); cierra15 = 0; const [x, z] = salida(), p0 = [x, (sueloEn(H, x, z, 99)?.y ?? H.teeY) + RB, z], p = reanuda?.pos || p0; b = bola(...p); ult = { x: p[0], y: p[1], z: p[2] };
  bola1 = vestir(traje()); bola1.position.set(...p); esc.add(bola1); for (const r of otros()) { r.b = null; if (juega(r) && !r.ido) vestirRival(r); }
  if (reanuda?.hecho) { yo.hecho = true; b.dentro = true; }
  if (enDesempate() && !empatados().some(r => r.yo)) { yo.hecho = true; yo.tc[i] = 98; }
  c.x = p[0]; c.y = p[1]; c.z = p[2]; mirarCopa(true); c.mapa = 0; c.dist = 6.6; c.pitch = .74; c.intro = reanuda || quieto ? 0 : 1; c.introT = seg();
  const par = H.par; $('h-num').textContent = enDesempate() ? '19' : i + 1; $('h-nom').textContent = H.n; $('h-par').textContent = enDesempate() ? 'Un tiro cada quien' : `Par ${par} · ${i + 1} de ${total()}`;
  letrero(H.n, enDesempate() ? yo.hecho ? 'Empataron: ' + empatados().map(r => r.p.n).join(' y ') : 'Un tiro cada quien: gana quien quede más cerca' : (i === 0 || HOYOS[cfg.l[i - 1]]?.mundo !== H.mundo ? MUNDOS[H.mundo] + ' · ' : '') + 'Par ' + par, 2400); $('mini').hidden = true;
  $('ayuda').hidden = !(perfil.tiros === undefined) || !!reanuda; pintaMarc(); pintaTrampa(); guardaPartida(); estado(); llegoAl = 0;
}
let llegoAl = 0, avisoEspera = 0, cierra15 = 0;
function mirarCopa(ya) { const h = falta(H, b.x, b.z).hacia, t = Math.atan2(h[0] - b.x, -(h[1] - b.z)); c.ty = t; if (ya) c.yaw = t; else { while (c.ty - c.yaw > Math.PI) c.ty -= 2 * Math.PI; while (c.ty - c.yaw < -Math.PI) c.ty += 2 * Math.PI; } }
const limite = () => carrera() ? 99 : TOPE(cfg.l[idx]);
const goAt = () => carrera() && !enDesempate() ? (salidas[idx] ?? Infinity) : 0;
let salidas = {}, cuentaV = 0;
const puedo = () => modo === 'juego' && b && b.quieta && !b.dentro && !yo.hecho && !tFuera && !c.intro && ahora() >= goAt() && !saltoHoyo;
function tirar(a, v) {
  if (!puedo()) return; const p = yo.prox; yo.prox = {}; ult = { x: b.x, y: b.y, z: b.z }; empujada = false;
  b.hielo = !!p.hielo; b.iman = !!p.iman; b.viento = p.viento ? (() => { const q = Math.random() * 6.28; return [Math.cos(q) * 2.4, Math.sin(q) * 2.4]; })() : null; if (p.gigante) { b.r = RB * 2.1; b.y += b.r - RB; }
  golpea(b, a, v); golpeando = true; tTiro = seg(); yo.g[idx]++; perfil.tiros = (perfil.tiros || 0) + 1; $('ayuda').hidden = true;
  suena('golpe', v / VMAX); efe.polvo(b.x, b.y - b.r * .6, b.z, 5 + v, '#fff3db', .5 + v / VMAX); if (v > 9) c.temblor = .08; navigator.vibrate?.(8 + v); manda({ t: 'g', ...empaca() }); tPos = seg(); pintaMarc(); estado(); guardaPartida(); guarda();
}
function reposar() {
  if (b.r > RB) { b.y -= b.r - RB; b.r = RB; } b.hielo = false; b.viento = null; b.iman = false; const era = golpeando; golpeando = false; if (!empujada) ult = { x: b.x, y: b.y, z: b.z }; empujada = false;
  if (enDesempate() && era) { yo.tc[idx] = Math.hypot(b.x - H.copa[0], b.z - H.copa[1]); return acabar(); }
  if (era && yo.g[idx] >= limite()) { aviso(`${limite()} golpes: seguimos al que sigue`, 'malo'); return acabar(); }
  if (era) mirarCopa(); estado(); guardaPartida();
}
function acabar() { yo.hecho = true; if (!enDesempate() && yo.tc[idx] === undefined) yo.tc[idx] = b.dentro ? ahora() : 0; estado(); guardaPartida(); pintaMarc(); pintaTrampa(); }
const NOMBRE = (g, par) => g === 1 ? '¡Hoyo en uno!' : ({ [-3]: 'Albatros', [-2]: '¡Eagle!', [-1]: '¡Birdie!', 0: 'Par', 1: 'Bogey', 2: 'Doble bogey' })[g - par] || `${g} golpes`;
function emboco() {
  golpeando = false; const g = yo.g[idx], [x, z] = H.copa, y = H.copaY; if (b.r > RB) b.r = RB; b.iman = false; b.hielo = false; b.viento = null;
  if (enDesempate()) { yo.tc[idx] = 0; letrero('¡Adentro!', 'Imposible quedar más cerca', 2200); }
  else {
    letrero(NOMBRE(g, H.par), g === 1 ? 'De esos que se presumen toda la semana' : `${g} golpe${g > 1 ? 's' : ''}`, 2300); const e = g === 1 ? 5 : g < H.par ? 3 : g === H.par ? 2 : 1; perfil.estrellas += e; yo.est = (yo.est || 0) + e;
    const k = cfg.l[idx] + (cfg.espejo ? 'e' : ''); if (!perfil.mejor[k] || g < perfil.mejor[k]) perfil.mejor[k] = g; guarda();
  }
  suena(g === 1 ? 'uno' : 'copa'); efe.confeti(x, y + .2, z, g === 1 ? 160 : g < H.par ? 90 : 45, g === 1 ? 1.4 : 1); efe.anillo(x, y + .03, z, '#fff3db', 1.7); if (g === 1) fiesta(6); navigator.vibrate?.([20, 40, 30]); manda({ t: 'c', g }); acabar();
}
function fiesta(n) { for (let i = 0; i < n; i++) setTimeout(() => { if (!esc) return; suena('cohete'); setTimeout(() => esc && efe.cohete(H.copa[0] + (Math.random() - .5) * 9, 4 + Math.random() * 3, H.copa[1] - 2 - Math.random() * 5), 500); }, i * 420); }
function salio() {
  const agua = H.mundo === 0 || H.num === 19 || H.num === 22; tFuera = seg(); suena(agua ? 'agua' : 'fuera'); if (agua) efe.agua(b.x, -.4, b.z); else efe.polvo(b.x, -.3, b.z, 16, H.mundo === 4 ? '#ffffff' : '#e8c79a'); b.vx = b.vy = b.vz = 0; b.quieta = true; bola1.visible = false; const cuesta = golpeando && !enDesempate();
  if (cuesta) { yo.s.agua++; yo.g[idx]++; if (carrera()) yo.g[idx]--; }
  aviso(!cuesta ? 'Te sacaron: regresas sin castigo' : carrera() ? (agua ? '¡Al agua! De regreso' : 'Se salió. De regreso') : (agua ? '¡Al agua! Un golpe más' : 'Se salió. Un golpe más'), 'malo'); pintaMarc(); estado();
}
function volver() { tFuera = 0; bola1.visible = true; const era = golpeando; const r = bola(ult.x, ult.y, ult.z); Object.assign(b, r); golpeando = false; bola1.position.set(b.x, b.y, b.z); if (enDesempate() && era) { yo.tc[idx] = 99; return acabar(); } if (yo.g[idx] >= limite()) { yo.g[idx] = limite(); aviso(`${limite()} golpes: seguimos al que sigue`, 'malo'); return acabar(); } estado(); guardaPartida(); }
const ev = (n, d) => {
  if (n === 'quieta') return void (pend = 'quieta'); if (n === 'copa') return void (pend = 'copa'); if (n === 'fuera') return void (pend = 'fuera');
  if (n === 'choque') { manda({ t: 'ch', ...d }); const g = riv.get(d.a); if (g?.b) { Object.assign(g.b, { vx: d.vx, vz: d.vz, quieta: false, q: 0 }); g.T = ahora(); } yo.s.ch++; suena('choque'); efe.chispa(b.x, b.y, b.z, '#fff3db', 14); c.temblor = .16; navigator.vibrate?.(25); return; }
  if (n === 'pared') { suena('pared', d); if (d > 3) { efe.chispa(b.x, b.y, b.z, '#fff3db', Math.min(10, d)); if (d > 7) c.temblor = .1; } return; }
  if (n === 'bumper' || n === 'golpeado') { if (d && typeof d === 'object') d.sg = seg(); suena(n); efe.chispa(b.x, b.y, b.z, n === 'bumper' ? '#f2b632' : '#fff3db', 12); return; }
  if (n === 'salto') { d.sg = seg(); suena('salto'); efe.anillo(b.x, b.y - RB + .05, b.z, '#fff3db', 1.1); return; }
  if (n === 'labio') navigator.vibrate?.(12); if (n === 'turbo') efe.polvo(b.x, b.y, b.z, 10, '#f2b632'); if (n === 'disparo') { efe.polvo(b.x, b.y, b.z, 30, '#fff3db', 2.2); c.temblor = .35; } if (n === 'bote' && d > 2) efe.polvo(b.x, b.y - RB, b.z, 6, '#fff3db', .7);
  suena(n, d);
};
let pend = null;

/* ---------- Trampas ---------- */
function darTrampa(callado) { const k = Object.keys(TRAMPAS); yo.trampa = k[Math.floor(Math.random() * k.length)]; if (!callado) { suena('regalo'); aviso('Te tocó: ' + TRAMPAS[yo.trampa][0], 'bueno'); } pintaTrampa(); }
function pintaTrampa() { const t = yo.trampa, v = t && !solo && modo === 'juego' && !enDesempate(); $('b-trampa').hidden = !v; if (v) { $('t-ico').innerHTML = ICO[t]; $('t-nom').textContent = TRAMPAS[t][0]; $('t-des').textContent = TRAMPAS[t][1]; } }
$('b-trampa').onclick = () => {
  const t = yo.trampa; if (!t) return;
  if (t === 'repetir') { if (!b.quieta || yo.hecho || !yo.g[idx] || tFuera || !yo.antes) return aviso('Úsala después de tirar, con la bola quieta'); yo.g[idx] = Math.max(0, yo.g[idx] - 1); Object.assign(b, bola(yo.antes.x, yo.antes.y, yo.antes.z)); ult = { ...yo.antes }; yo.antes = null; mirarCopa(); aviso('Ese tiro nunca pasó', 'bueno'); }
  else if (t === 'iman') { if (yo.hecho) return aviso('Guárdala para el siguiente hoyo'); yo.prox.iman = 1; aviso('Tu próximo tiro lleva imán', 'bueno'); }
  else { const l = activos(); if (!l.length) return; if (l.length > 1) return blancos(l, t); lanza(l[0], t); }
  yo.s.tr++; yo.trampa = null; suena('poder'); pintaTrampa(); pintaMarc(); estado(); guardaPartida();
};

function lanza(r, t) { manda({ t: 'tr', a: r.id, k: t }); aviso(`Le mandaste ${TRAMPAS[t][0].toLowerCase()} a ${r.p.n}`, 'bueno'); }
function blancos(l, t) { const B = $('blancos'); if (!B.hidden) return void (B.hidden = true); B.replaceChildren(el$('strong', { textContent: '¿A quién?' }), ...l.map(r => { const x = el$('button', { type: 'button', onclick: () => { B.hidden = true; if (yo.trampa !== t) return; lanza(r, t); yo.s.tr++; yo.trampa = null; suena('poder'); pintaTrampa(); estado(); guardaPartida(); } }, el$('i'), r.p.n); x.style.setProperty('--c', COLORES[r.p.c]); return x; })); B.hidden = false; }

/* ---------- Red ---------- */
const manda = m => red && red.manda({ ...m, de: perfil.id });
let ultEst = 0, ultPi = 0, pis = 0; const latido = () => Math.max(1.4, riv.size * .45);
function estado() { if (!red) return; ultEst = seg(); manda({ t: 'e', p: traje(), h: host, fin: modo === 'final', pid: modo === 'sala' ? 0 : cfg.pid, i: idx, g: yo.g, tc: yo.tc, ok: yo.hecho, s: yo.s, listo: modo === 'juego' && !c.intro && !tapado, ...(b && (b.quieta || b.dentro) && !tFuera && modo === 'juego' && !tapado ? empaca() : {}), ...(host ? { cfg: { ...cfg, pid: modo === 'sala' ? 0 : cfg.pid }, sal: salidas } : {}) }); }
setInterval(() => { if (red && seg() - ultEst > latido()) estado(); if (red && !host && jefe && seg() - ultPi > (pis < 6 ? 1 : 9)) { ultPi = seg(); pis++; manda({ t: 'pi', a: Date.now() / 1000 }); } if (modo === 'sala') { for (const r of otros()) if (r.ido || seg() - r.visto > 25) { quitar(r); riv.delete(r.id); pintaSala(); } } mando(); revisa(); }, 700);
function cfgSegura(x) { if (!x || typeof x !== 'object') return cfg; return { rec: lim(x.rec | 0, 0, RECS.length - 1), modo: MODOS[x.modo] ? x.modo : 'carrera', trampas: !!x.trampas, espejo: !!x.espejo, ciego: !!x.ciego, apuesta: String(x.apuesta || '').slice(0, 60), pid: +x.pid || 0, l: Array.isArray(x.l) ? x.l.slice(0, HOYOS.length).filter(n => Number.isInteger(n) && n >= 0 && n < HOYOS.length) : [] }; }
// Si quien llevaba la partida se va, la toma alguien más sin que se corte el juego
function mando() {
  if (!red || solo || host || !jefe) return; const j = riv.get(jefe); if (j && !j.ido && seg() - j.visto < 20) return;
  const q = [perfil.id, ...otros().filter(r => !r.ido && seg() - r.visto < 12 && (modo === 'sala' || juega(r))).map(r => r.id)].sort()[0]; if (q !== perfil.id) return;
  host = true; jefe = perfil.id; pon('sala', { cod: sala, h: true }); if (riv.size > 1) aviso('Ahora tú llevas la partida', 'bueno'); pintaSala(); estado(); guardaPartida();
}
function manda2(m) { // alguien más dice que lleva la partida
  if (host) { if (m.i > idx || (m.i === idx && m.de < perfil.id)) { host = false; pon('sala', { cod: sala, h: false }); pintaSala(); } else return false; }
  else if (jefe && jefe !== m.de) { const j = riv.get(jefe); if (j && !j.ido && seg() - j.visto < 12 && j.h && jefe < m.de) return false; }
  if (jefe !== m.de) { jefe = m.de; mejorRtt = 9e9; pis = 0; } return true;
}
function llega(m) {
  if (!m.de || typeof m.de !== 'string' || m.de === perfil.id) return;
  if (m.t === 'llena') { if (m.a === perfil.id) { salirSala(); fallo('Esa partida ya está llena. Pide otro código.'); } return; }
  let r = riv.get(m.de);
  if (!r) { if (m.t !== 'e' || !m.p) return; if (riv.size >= MAX - 1) { if (host) manda({ t: 'llena', a: m.de }); return; } r = { id: m.de, p: { ...limpia(m.p), id: m.de }, e: null, b: null, T: 0, visto: seg() }; riv.set(r.id, r); suena('regalo'); if (modo === 'juego') aviso(`${r.p.n} se unió`, 'bueno'); estado(); pintaSala(); }
  const volvio = r.perdido || r.ido; r.visto = seg(); if (m.t === 'adios') { r.ido = true; r.e && (r.e.ok = r.e.ok); if (r.B) r.B.visible = false; if (modo === 'juego') aviso(`${r.p.n} se fue`); if (modo === 'sala') { quitar(r); riv.delete(r.id); } mando(); pintaSala(); pintaMarc(); return revisa(); }
  if (volvio) { r.perdido = r.ido = false; if (modo === 'juego') aviso(`${r.p.n} regresó`, 'bueno'); }
  if (m.t === 'e') {
    const p = { ...limpia(m.p), id: m.de }, cambio = JSON.stringify(p) !== JSON.stringify(r.p); r.p = p; r.h = !!m.h; r.e = { i: m.i | 0, g: Array.isArray(m.g) ? m.g.slice(0, 60).map(Number) : [], tc: Array.isArray(m.tc) ? m.tc.slice(0, 60) : [], ok: !!m.ok, s: m.s || {}, pid: +m.pid || 0, listo: !!m.listo, fin: !!m.fin };
    if (p.c === traje().c && perfil.id > r.id) { const usados = new Set(otros().map(q => q.p.c)); const l = COLORES.map((_, i) => i).find(i => !usados.has(i)); if (l !== undefined) { colS = l; if (modo === 'juego' && esc && bola1) { esc.remove(bola1); bola1 = vestir(traje()); bola1.position.set(b.x, b.y, b.z); esc.add(bola1); } estado(); pintaSala(); } }
    if (m.h && manda2(m)) { const n = cfgSegura(m.cfg); if (m.sal && typeof m.sal === 'object') salidas = m.sal;
      if (n.pid && n.pid !== cfg.pid && n.l.length) { if (!m.fin && m.i < n.l.length && modo !== 'inicio') { cfg = n; const i = m.i | 0; arrancar(i ? { idx: i, yo: { g: n.l.slice(0, i).map(k => HOYOS[k].par + 1) } } : null); } else if (modo === 'sala') { cfg = { ...n, pid: 0, l: [] }; espera = true; pintaSala(); } }
      else if (modo === 'sala') { espera = false; cfg = { ...n, l: [] }; pintaSala(); }
      else if (modo === 'juego' && n.pid === cfg.pid && !tapado && (m.i > idx + 1 || (m.i > idx && !yo.hecho && !saltoHoyo)) && m.i < total()) { for (let k = idx; k < m.i; k++) if (!yo.hecho || k > idx) yo.g[k] = HOYOS[cfg.l[k]].par + 2; saltoHoyo = 1e9; const i = m.i; aviso('Ya van en otro hoyo. Te alcanzo.'); telon(() => abrirHoyo(i), HOYOS[cfg.l[i]].mundo); } }
    if (modo === 'juego' && juega(r) && r.e.i === idx && m.b) recibe(r, m);
    if (cambio && modo === 'sala') pintaSala(); if (modo === 'juego' && esc && !tapado && juega(r)) { if (!r.B || cambio) vestirRival(r); } if (modo === 'juego') { pintaMarc(); revisa(); } return;
  }
  if (m.t === 'pi' && host) manda({ t: 'po', x: m.de, a: m.a, n: ahora() });
  if (m.t === 'po' && !host && m.x === perfil.id && Number.isFinite(m.n)) { const n = Date.now() / 1000, rtt = n - m.a; if (rtt < mejorRtt) { mejorRtt = rtt; desfase = m.n - (m.a + n) / 2; } else mejorRtt += .002; }
  if (modo !== 'juego' || tapado) return; const aqui = r.e?.i === idx && m.i === idx;
  if ((m.t === 'g' || m.t === 'p') && aqui) { recibe(r, m); if (m.t === 'g') { r.e.g[idx] = (r.e.g[idx] || 0) + 1; pintaMarc(); } }
  if (m.t === 'ch' && m.a === perfil.id && b && b.quieta && !b.dentro && !yo.hecho && !tFuera && Number.isFinite(m.vx) && Number.isFinite(m.vz)) { b.vx = lim(m.vx, -14, 14); b.vz = lim(m.vz, -14, 14); b.ux = b.uz = 0; b.quieta = false; b.q = 0; empujada = true; apunta = null; tPos = 0; suena('choque'); efe.chispa(b.x, b.y, b.z, '#fff3db', 14); c.temblor = .2; aviso(`${r.p.n} te empujó`, 'malo'); navigator.vibrate?.(40); }
  if (m.t === 'tr' && m.a === perfil.id && cfg.trampas && TRAMPAS[m.k]?.[2]) { yo.prox[m.k] = 1; suena('trampa'); aviso(`${r.p.n} te mandó ${TRAMPAS[m.k][0].toLowerCase()}: ${{ hielo: 'tu próximo tiro resbala', viento: 'tu próximo tiro se desvía', gigante: 'tu próximo tiro no cabe en la copa', espejo: 'apuntas al revés en tu próximo tiro' }[m.k]}`, 'malo'); efe.anillo(b.x, b.y, b.z, '#cf2f2a', 1.6); pintaMarc(); }
  if (m.t === 'c' && aqui) { suena('labio'); if (!yo.hecho) aviso(carrera() ? (activos().length > 1 ? `${r.p.n} la metió` : `${r.p.n} la metió primero`) : `${r.p.n} terminó con ${m.g | 0}`); efe.confeti(H.copa[0], H.copaY + .2, H.copa[1], 40); }
  if (m.t === 'r') reaccion(r, m);
}
let espera = false, esperaSal = 0;
// Decide cuándo se pasa al siguiente hoyo
function revisa() {
  if (modo !== 'juego' || !esc || tapado) return; const l = activos();
  for (const r of otros()) if (juega(r) && !r.perdido && !r.ido && seg() - r.visto > 10) { r.perdido = true; aviso(`${r.p.n} perdió la conexión${riv.size > 1 ? '' : '. Aquí esperamos'}.`); pintaMarc(); }
  if (host && carrera() && !salidas[idx] && !c.intro && !enDesempate()) { esperaSal ||= seg(); if ((l.length || !otros().length) && l.every(r => r.e.i === idx && r.e.listo) || seg() - esperaSal > 25) { salidas[idx] = ahora() + 3.4; esperaSal = 0; estado(); } }
  if (saltoHoyo) return; let fin = false;
  if (solo) fin = yo.hecho; else if (l.length || seg() - entroAt > 7) {
    if (carrera() && !enDesempate() && !yo.hecho) {
      const tc = l.map(r => r.e.i === idx ? r.e.tc[idx] : 0).filter(x => x > 0), hechos = l.filter(r => r.e.i > idx || r.e.ok && r.e.i === idx).length, limT = tc.length ? Math.min(...tc) + 15 : 0;
      if (limT && l.length > 1 && hechos < l.length && !cierra15) { cierra15 = limT; aviso('Quedan 15 segundos para meterla', 'malo'); }
      if (hechos && (hechos === l.length || l.some(r => r.e.i > idx) || (limT && ahora() > limT))) { yo.hecho = true; yo.tc[idx] = yo.tc[idx] ?? 0; b.quieta = true; b.vx = b.vz = b.vy = 0; golpeando = false; apunta = null; estado(); guardaPartida(); pintaMarc(); }
    }
    fin = yo.hecho && l.every(r => r.e.i > idx || r.e.fin || (r.e.i === idx && r.e.ok));
  }
  if (!fin) { if (yo.hecho && !solo && !avisoEspera) avisoEspera = seg(); return; }
  saltoHoyo = seg() + (solo ? 2.6 : 3.6); const hoyo = idx; setTimeout(() => { if (idx === hoyo && saltoHoyo) mini(); }, 900);
}
function mini() { if (modo !== 'juego' || solo || !riv.size || enDesempate()) return; const m = $('mini'), l = marcador(), P = carrera() && puntosDe(idx); m.replaceChildren(...l.slice(0, 4).map(r => el$('span', {}, r.p.n + ' ', el$('b', { textContent: r.tot }), P && P.get(r.id) ? el$('em', { textContent: '+' + P.get(r.id) }) : ''))); m.hidden = false; }
function siguiente() {
  saltoHoyo = 1e9; const n = idx + 1;
  if (n < total()) return telon(() => abrirHoyo(n), HOYOS[cfg.l[n]].mundo);
  if (!solo && n === total() && empatados().length > 1) return telon(() => abrirHoyo(n), DESEMPATE.mundo);
  telon(final);
}
// Baja la cortina, deja listo el mundo que sigue y la levanta
let turno = 0; const duerme = ms => new Promise(k => setTimeout(k, ms));
async function telon(f, m = null) {
  const y = ++turno, t = $('cortina'), B = $('carga'); t.classList.add('cierra'); tapado = 1; await duerme(quieto ? 60 : 460); if (y !== turno) return;
  if (m !== null) for (;;) { const av = setTimeout(() => { if (y === turno) { B.hidden = false; $('c-txt').textContent = 'Preparando ' + MUNDOS[m].toLowerCase(); } }, 250); try { await cargar(m, u => { B.style.setProperty('--u', u); }); clearTimeout(av); break; } catch { clearTimeout(av); if (y !== turno) return; B.hidden = false; $('c-txt').textContent = 'Falló la descarga. Toca para reintentar.'; t.style.pointerEvents = 'auto'; await new Promise(k => t.onclick = k); t.style.pointerEvents = ''; if (y !== turno) return; } }
  if (y !== turno) return; tapado = 0; f(); if (esc) try { gl.render(esc, cam); } catch (e) { console.error(e); } setTimeout(() => { if (y === turno) { B.hidden = true; t.classList.remove('cierra'); } }, 90);
}
const guardaPartida = () => { if (modo !== 'juego' || solo) return; pon('partida', { sala, host, cfg, idx, yo: { ...yo, antes: null }, hecho: yo.hecho, pos: b && b.quieta && !b.dentro ? [b.x, b.y, b.z] : [ult.x, ult.y, ult.z], salidas, riv: otros().filter(juega).map(r => r.p), cuando: Date.now() }); };

/* ---------- Final ---------- */
function final() {
  modo = 'final'; $('hud').hidden = true; $('mini').hidden = true; const n = total(), t = $('c-tabla'); t.replaceChildren(); $('b-fin').hidden = false; for (const r of otros()) { r.et && (r.et.hidden = true); }
  if (solo) { const g = suma(yo.g), p = suma(cfg.l.map(i => HOYOS[i].par)); $('c-tit').textContent = g < p ? 'Tarjeta de lujo' : g === p ? 'Justo en el par' : 'Recorrido completo'; $('c-sub').textContent = `${g} golpes, par ${p}. Ganaste ${yo.est || 0} estrellas.`; $('b-sig').textContent = 'Otra vez'; }
  else {
    const M = marcador(), k = M.findIndex(r => r.yo), G = M[0], U = M[M.length - 1], u = carrera() ? ['punto', 'puntos'] : ['golpe', 'golpes'];
    if (perfil.ultPid !== cfg.pid && M.length > 1) { perfil.ultPid = cfg.pid; M.forEach((r, i) => { if (r.yo) return; const h = perfil.hist[r.id] || { yo: 0, el: 0 }; h[k < i ? 'yo' : 'el']++; h.n = r.p.n; perfil.hist[r.id] = h; }); const e = k === 0 ? 8 : k === 1 && M.length > 2 ? 6 : 4; perfil.estrellas += e; yo.est = (yo.est || 0) + e; guarda(); }
    $('c-tit').textContent = M.length > 1 ? `Ganó ${G.p.n}` : 'Se quedaron sin rival'; $('c-sub').textContent = [idx >= n ? 'Se definió en el Hoyo 19.' : '', cfg.apuesta && M.length > 1 ? `${U.p.n} ${cfg.apuesta}.` : ''].filter(Boolean).join(' ');
    const f = el$('div', { className: 'gana podio' }); [1, 0, 2].forEach(i => { const r = M[i]; if (!r) return; const cv = el$('canvas', { width: 240, height: 240 }); f.append(el$('div', { className: 'l' + (i + 1) }, cv, el$('strong', { textContent: r.p.n }), el$('span', { textContent: `${r.tot} ${r.tot === 1 ? u[0] : u[1]}` }), el$('i', { textContent: i + 1 }))); retrato(cv, r.p); }); t.append(f);
    const L = el$('ul', { id: 'premios' }), pr = (txt, v) => { const m = Math.max(...M.map(v)); if (!(m > 0)) return; const q = M.filter(r => v(r) === m); L.append(el$('li', {}, txt, el$('b', { textContent: `${q.length > 2 ? 'Empate' : q.map(r => r.p.n).join(' y ')}, ${m}` }))); };
    M.slice(3).forEach((r, i) => L.append(el$('li', {}, `${i + 4}. ${r.p.n}`, el$('b', { textContent: `${r.tot} ${r.tot === 1 ? u[0] : u[1]}` }))));
    pr('Más hoyos en uno', r => r.e.g.slice(0, n).filter(x => x === 1).length); pr('Más caídas', r => r.e.s.agua | 0); pr('Más choques', r => r.e.s.ch | 0); if (cfg.trampas) pr('Más trampas', r => r.e.s.tr | 0);
    if (M.length === 2) { const o = M.find(r => !r.yo), h = perfil.hist[o.id]; if (h) L.append(el$('li', {}, 'Historial', el$('b', { textContent: `${perfil.nombre} ${h.yo}, ${o.p.n} ${h.el}` }))); }
    L.append(el$('li', {}, 'Tus estrellas', el$('b', { textContent: `+${yo.est || 0}, llevas ${perfil.estrellas}` }))); t.append(L); $('b-sig').textContent = 'Revancha'; pon('partida', null); suena('gana');
  }
  t.append(tabla()); $('tarjeta').hidden = false; $('tarjeta').scrollTop = 0; ver($('tarjeta')); fiesta(solo ? 3 : 8); estado();
}
function tabla() {
  const D = el$('div', { className: 'tabla' }), n = total(), car = carrera(), M = marcador(), P = car ? cfg.l.map((_, i) => puntosDe(i)) : null;
  for (let k = 0; k < n; k += 9) { const T = el$('table'), l = cfg.l.slice(k, k + 9), h = el$('tr', {}, el$('th', { textContent: 'Hoyo' }), ...l.map((_, i) => el$('th', { textContent: k + i + 1 })), el$('th', { textContent: 'Total' })), B = el$('tbody');
    const fila = (nom, val, tot, par) => B.append(el$('tr', {}, el$('th', { textContent: nom }), ...l.map((q, i) => { const v = val(k + i); return el$('td', {}, el$('span', { textContent: v || '–', className: par || !v || car ? '' : v < HOYOS[q].par ? 'bajo' : v > HOYOS[q].par ? 'alto' : '' })); }), el$('td', { className: 'tot', textContent: tot })));
    if (!car) fila('Par', i => HOYOS[cfg.l[i]].par, suma(cfg.l.map(i => HOYOS[i].par)), 1); for (const r of M) fila(r.p.n || 'Tú', i => car ? P[i].get(r.id) || 0 : gol(r, i), r.tot);
    T.append(el$('thead', {}, h), B); D.append(T); }
  return D;
}
$('b-sig').onclick = () => { $('tarjeta').hidden = true; if (modo === 'juego') { $('hud').hidden = false; return; } telon(() => { if (solo) irSala(true); else { cfg = { ...cfg, pid: host ? 0 : cfg.pid }; irSala(); } }); };
$('b-fin').onclick = () => { salirSala(); };

/* ---------- Pantallas ---------- */
const ver = s => { for (const x of ['inicio', 'sala', 'tarjeta']) $(x).hidden = $(x) !== s; };
let tAviso = 0, tLet = 0;
function aviso(t, k = '') { const a = $('aviso'); a.hidden = true; void a.offsetWidth; a.className = k; a.textContent = t; a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => a.hidden = true, 3200); }
function letrero(t, s, ms) { const a = $('titulo'); a.replaceChildren(t, el$('small', { textContent: s || '' })); a.hidden = false; a.classList.remove('sale'); void a.offsetWidth; a.classList.add('sale'); clearTimeout(tLet); tLet = setTimeout(() => a.hidden = true, ms); }
const fallo = t => { $('error').textContent = t; $('error').hidden = false; };
let marcV = ''; function pintaMarc() {
  if (modo !== 'juego') return; const par = suma(cfg.l.slice(0, idx).map(i => HOYOS[i].par)), car = carrera(), M = marcador(), malas = Object.keys(yo.prox).map(k => TRAMPAS[k][0].toLowerCase()).join(', ');
  const l = M.map(r => { const prev = car ? r.tot : suma(cfg.l.slice(0, idx).map((_, i) => gol(r, i))), rel = prev - par, s = car ? `${r.tot} ${r.tot === 1 ? 'punto' : 'puntos'}` : idx === 0 || enDesempate() ? '' : rel === 0 ? 'par' : rel > 0 ? '+' + rel : '−' + -rel, g = r.e.i >= idx ? r.e.g[idx] || 0 : 0, ok = r.e.i > idx || (r.e.i === idx && r.e.ok), x = r.ido ? 'se fue' : r.perdido ? 'sin conexión' : ok ? 'listo' : r.yo ? malas : '';
    const d = el$('div', { className: (r.ido || r.perdido ? 'lejos ' : '') + (r.yo ? 'yo' : '') }, el$('i'), solo ? 'Golpes' : r.p.n, el$('b', { textContent: g }), el$('small', { textContent: [s, x].filter(Boolean).join(' · ') })); d.style.setProperty('--c', COLORES[r.p.c]); return d; });
  const mj = perfil.mejor[cfg.l[idx] + (cfg.espejo ? 'e' : '')]; if (solo && mj) { const q = l[0].querySelector('small'); q.textContent += (q.textContent ? ' · ' : '') + 'mejor ' + mj; }
  $('h-marc').classList.toggle('muchos', l.length > 4); const v = l.map(x => x.outerHTML).join(''); if (v !== marcV) { marcV = v; $('h-marc').replaceChildren(...l); }
}
let pest = 0; const PEST = ['Diseño', 'Sombrero', 'Estela'], LIST = [DISENOS.map((n, i) => [n, NIVEL_DIS[i]]), SOMBREROS, ESTELAS], CAMPO = ['dis', 'som', 'est'];
function pintaTaller() {
  $('colores').replaceChildren(...COLORES.map((q, i) => { const x = el$('button', { type: 'button', onclick: () => { perfil.col = i; colS = null; guarda(); suena('toque'); pintaTaller(); } }, el$('i')); x.style.setProperty('--c', q); x.setAttribute('aria-pressed', perfil.col === i); x.setAttribute('aria-label', 'Color ' + ['azul', 'rosa', 'rojo', 'mostaza', 'verde', 'turquesa', 'naranja', 'morado'][i]); return x; }));
  $('taller').replaceChildren(...PEST.map((n, i) => { const x = el$('button', { type: 'button', textContent: n, onclick: () => { pest = i; suena('toque'); pintaTaller(); $('opciones').scrollLeft = 0; } }); x.setAttribute('aria-pressed', pest === i); return x; }));
  const sl = $('opciones').scrollLeft; $('opciones').replaceChildren(...LIST[pest].map(([n, k], i) => { const ok = perfil.estrellas >= k, x = el$('button', { type: 'button', textContent: ok ? n : `${n}, ${k}`, className: ok ? '' : 'falta', onclick: () => { if (!ok) { $('nota').textContent = `${n} se desbloquea con ${k} estrellas. Llevas ${perfil.estrellas}.`; return; } perfil[CAMPO[pest]] = i; guarda(); suena('toque'); pintaTaller(); } }); x.setAttribute('aria-pressed', perfil[CAMPO[pest]] === i); return x; })); $('opciones').scrollLeft = sl;
  $('nota').textContent = perfil.estrellas ? `Llevas ${perfil.estrellas} estrellas. Juega para desbloquear más.` : 'Cada hoyo te da estrellas para desbloquear más.'; muestraV = '';
}
function irInicio() { modo = 'inicio'; solo = false; colS = null; jefe = null; for (const r of otros()) quitar(r); riv.clear(); $('hud').hidden = true; ver($('inicio')); $('nombre').value = perfil.nombre; pintaTaller(); fondo(); }
let nF = 0; async function fondo() { cfg.l = []; const y = ++nF; if (!luzDe()) { try { await cargar(0); } catch { return; } if (y !== nF || (modo !== 'inicio' && modo !== 'sala')) return; } const m = H && esc ? H.mundo : 0, l = deMundo(m), n = l[Math.floor(Math.random() * 3)]; montar(HOYOS[n], n + 1); }
const conNombre = () => { const n = $('nombre').value.trim(); $('error').hidden = true; if (!n) { fallo('Escribe tu nombre para que sepan contra quién juegan.'); $('nombre').focus(); return false; } perfil.nombre = n; guarda(); despertar(); return true; };
const fichas = (id, l, act, f) => $(id).replaceChildren(...l.map(([t, v]) => { const x = el$('button', { type: 'button', textContent: t, onclick: () => { suena('toque'); f(v); pon('cfg2', { rec: cfg.rec, modo: cfg.modo, trampas: cfg.trampas, espejo: cfg.espejo, ciego: cfg.ciego, apuesta: cfg.apuesta }); pintaSala(); estado(); } }); x.setAttribute('aria-pressed', act(v)); return x; }));
function pintaSala() {
  if (modo !== 'sala') return; const l = otros(), hay = l.length > 0; $('s-codigo').textContent = sala || ''; $('s-codigo').hidden = $('s-invita').hidden = solo || l.length >= MAX - 1; $('s-jug').hidden = solo;
  $('s-titulo').textContent = solo ? 'Práctica' : hay ? `Van ${l.length + 1} en la partida` : host ? 'Invita a tu gente' : 'Buscando la partida';
  const j = $('s-jug'); j.replaceChildren(); for (const p of [traje(), ...l.map(r => r.p)]) { const cv = el$('canvas', { width: 160, height: 160 }); j.append(el$('div', {}, cv, p.n)); retrato(cv, p); } if (!hay) j.append(el$('div', { className: 'nadie', textContent: host ? 'Falta que entre alguien. Caben hasta 8.' : 'Conectando…' }));
  const h = l.length === 1 && perfil.hist[l[0].id]; $('s-hist').hidden = !h; if (h) $('s-hist').textContent = `Partidas ganadas: ${perfil.nombre} ${h.yo}, ${l[0].p.n} ${h.el}`;
  const lleva = host || solo; $('s-host').hidden = !lleva; $('s-guest').hidden = lleva; $('b-empezar').hidden = !lleva; $('b-empezar').disabled = !solo && !hay; $('b-empezar').textContent = solo || hay ? 'Empezar' : 'Esperando rivales';
  if (lleva) { fichas('s-rec', RECS.map((r, i) => [r[0], i]), v => cfg.rec === v, v => cfg.rec = v); $('s-nrec').textContent = RECS[cfg.rec][2]; $('s-fmodo').hidden = $('s-fap').hidden = solo; fichas('s-modo', Object.keys(MODOS).map(k => [MODOS[k][0], k]), v => cfg.modo === v, v => { cfg.modo = v; }); $('s-nmodo').textContent = MODOS[cfg.modo][1];
    fichas('s-extra', [['Sin guía de tiro', 'ciego'], ['Espejo', 'espejo'], ...(solo ? [] : [['Trampas', 'trampas']])], v => cfg[v], v => cfg[v] = !cfg[v]); $('s-nextra').textContent = !solo && cfg.trampas ? 'Trampas: sale una sola caja, en uno de cada tres hoyos.' : cfg.ciego ? 'Sin guía sólo ves hacia dónde apuntas.' : 'Pura habilidad: sin trampas.'; if (document.activeElement !== $('s-apuesta')) $('s-apuesta').value = cfg.apuesta; }
  else { const q = riv.get(jefe)?.p.n; $('s-guest').textContent = espera ? 'Están terminando una partida. Entras en la que sigue.' : q ? `${q} escoge: ${RECS[cfg.rec][0]}, modo ${MODOS[cfg.modo][0].toLowerCase()}${cfg.trampas ? ', con trampas' : ''}${cfg.espejo ? ', en espejo' : ''}${cfg.ciego ? ', sin guía' : ''}.${cfg.apuesta ? ` Quien pierda ${cfg.apuesta}.` : ''}` : 'Si tarda, revisa que sigan en la sala.'; }
}
$('s-apuesta').oninput = e => { cfg.apuesta = e.target.value; estado(); }; $('b-otra').onclick = () => { const l = APUESTAS.filter(x => x !== cfg.apuesta); cfg.apuesta = l[Math.floor(Math.random() * l.length)]; $('s-apuesta').value = cfg.apuesta; suena('toque'); estado(); };
function irSala(sol) { modo = 'sala'; solo = !!sol; idx = 0; $('hud').hidden = true; ver($('sala')); $('sala').scrollTop = 0; for (const r of otros()) { r.et && (r.et.hidden = true); if (r.ido) { quitar(r); riv.delete(r.id); } } fondo(); pintaSala(); estado(); }
function conectar(cod, h) { sala = cod; host = h; mejorRtt = 9e9; desfase = 0; pis = 0; espera = false; jefe = h ? perfil.id : null; red?.salir(); red = entrar(cod, llega, ok => { $('error').hidden = true; if (ok) estado(); else if (modo === 'juego') aviso('Se fue la señal. Reconectando…'); }); history.replaceState(null, '', location.pathname + location.search + '#sala=' + cod); pon('sala', { cod, h }); despierta(); }
function salirSala() { manda({ t: 'adios' }); const r = red; setTimeout(() => r?.salir(), 300); red = null; sala = null; host = false; pon('partida', null); pon('sala', null); history.replaceState(null, '', location.pathname + location.search); $('invitado').hidden = true; telon(irInicio); }
$('f-inicio').onsubmit = e => { e.preventDefault(); if (!conNombre()) return; const m = invitacion(); if (m) conectar(m, false); else conectar(codigo(), true); cfg.pid = 0; irSala(); };
$('b-solo').onclick = () => { if (!$('nombre').value.trim()) $('nombre').value = perfil.nombre || 'Yo'; if (conNombre()) irSala(true); };
$('b-codigo').onclick = () => { $('caja-codigo').hidden = !$('caja-codigo').hidden; if (!$('caja-codigo').hidden) $('codigo').focus(); };
$('codigo').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('b-entrar').click(); } };
$('b-entrar').onclick = () => { const k = $('codigo').value.toUpperCase().trim(); if (!conNombre()) return; if (k.length !== 5 || [...k].some(x => !LETRAS.includes(x))) return fallo('El código tiene 5 letras o números. Revísalo.'); conectar(k, false); cfg.pid = 0; irSala(); };
$('b-salir').onclick = () => { if (solo) telon(irInicio); else salirSala(); };
const enlace = () => location.origin + location.pathname + '#sala=' + sala;
$('b-mandar').onclick = async () => { const x = { title: 'Hoyo 19', text: `${perfil.nombre} te reta en Hoyo 19. Entra desde tu celular:`, url: enlace() }; if (navigator.share) { try { await navigator.share(x); } catch {} } else open('https://wa.me/?text=' + encodeURIComponent(x.text + ' ' + x.url), '_blank', 'noopener'); };
$('b-copiar').onclick = async () => { try { await navigator.clipboard.writeText(enlace()); $('b-copiar').textContent = 'Copiado'; } catch { $('b-copiar').textContent = 'Usa el código'; } setTimeout(() => $('b-copiar').textContent = 'Copiar enlace', 1800); };
$('b-empezar').onclick = () => { if (!solo && !riv.size) return; despertar(); cfg.l = RECS[cfg.rec][1](); cfg.pid = Date.now(); arrancar(); };
function arrancar(r) {
  const n = r ? { ...nuevoYo(), ...r.yo } : nuevoYo(); yo = n; idx = r ? r.idx : 0; b = null; esperaSal = 0; if (!r) salidas = host ? {} : salidas; tapado = 1; $('tarjeta').hidden = true; if ($('menu').open) $('menu').close(); estado();
  telon(() => { modo = 'juego'; marcV = ''; ver(null); $('hud').hidden = false; $('b-reac').hidden = solo; document.activeElement?.blur?.(); abrirHoyo(idx, r && r.pos ? r : null); }, defDe(idx)[0].mundo);
}
const invitacion = () => { const m = /sala=([A-Z0-9]{5})/i.exec(location.hash); return m && m[1].toUpperCase(); };

/* Reacciones */
const FRASES = ['Casi, casi', 'Eso fue suerte', 'Te voy ganando', 'Qué tiro', 'Fue sin querer', 'Te quiero'];
$('r-caras').replaceChildren(...CARAS.map((s, i) => { const x = el$('button', { type: 'button', innerHTML: s, onclick: () => mandaR({ k: i }) }); x.setAttribute('aria-label', ['Corazón', 'Beso', 'Risa', 'Llanto', 'Enojo', 'Incrédulo'][i]); return x; })); $('r-frases').replaceChildren(...FRASES.map(f => el$('button', { type: 'button', textContent: f, onclick: () => mandaR({ x: f }) })));
$('b-reac').onclick = () => $('reac').hidden = !$('reac').hidden; $('f-msj').onsubmit = e => { e.preventDefault(); const v = $('msj').value.trim(); if (v) mandaR({ x: v }); $('msj').value = ''; $('msj').blur(); };
const mandaR = m => { manda({ t: 'r', ...m }); reaccion(null, m); $('reac').hidden = true; }, tG = {};
function reaccion(q, m) { if (modo !== 'juego') return; const g = q ? q.gl : $('globo-yo'), id = q ? q.id : 'yo'; if (!g) return; if (m.x) { g.className = 'globo'; g.textContent = String(m.x).slice(0, 40); } else if (CARAS[m.k]) { g.className = 'globo cara'; g.innerHTML = CARAS[m.k]; } else return; g.hidden = false; suena('reaccion'); if (m.k < 2) { const B = q ? q.B : bola1; if (B) efe.corazones(B.position.x, B.position.y + .4, B.position.z, 12); } clearTimeout(tG[id]); tG[id] = setTimeout(() => g.hidden = true, 3600); }

/* Menú */
const pintaMenu = () => { $('m-musica').textContent = 'Música: ' + (ajustes.musica ? 'sí' : 'no'); $('m-efectos').textContent = 'Efectos: ' + (ajustes.efectos ? 'sí' : 'no'); };
$('b-menu').onclick = () => { pintaMenu(); $('menu').showModal(); }; $('m-cerrar').onclick = () => $('menu').close(); $('m-musica').onclick = () => { ajustes.musica = !ajustes.musica; guardarSonido(); pintaMenu(); }; $('m-efectos').onclick = () => { ajustes.efectos = !ajustes.efectos; guardarSonido(); pintaMenu(); };
$('m-tarjeta').onclick = () => { $('menu').close(); $('c-tit').textContent = 'Tarjeta'; $('c-sub').textContent = cfg.apuesta && !solo ? `Quien pierda ${cfg.apuesta}.` : ''; $('c-tabla').replaceChildren(tabla()); $('b-sig').textContent = 'Seguir jugando'; $('b-fin').hidden = true; $('tarjeta').hidden = false; };
let seguro = 0; $('m-salir').onclick = e => { if (seg() - seguro > 4) { seguro = seg(); e.target.textContent = 'Toca otra vez para abandonar'; setTimeout(() => $('m-salir').textContent = 'Abandonar partida', 4000); return; } seguro = 0; $('menu').close(); if (solo) telon(irInicio); else salirSala(); };

/* ---------- Dedo ---------- */
const dedos = new Map(); let apunta = null, pellizco = 0; const EX = x => lz.classList.contains('espejo') ? W - x : x, v3 = new T.Vector3();
const enPantalla = (x, y, z) => { v3.set(x, y, z).project(cam); return [EX((v3.x + 1) / 2 * W), (1 - v3.y) / 2 * HH, v3.z < 1]; };
lz.addEventListener('pointerdown', e => {
  despertar(); $('reac').hidden = $('blancos').hidden = true; if (modo !== 'juego' || tapado) return; try { lz.setPointerCapture(e.pointerId); } catch {} if (c.intro) { c.intro = 0; $('titulo').hidden = true; estado(); return; }
  dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (dedos.size > 1) { apunta = null; pellizco = 0; return; }
  if (puedo() && c.mapa < .5) { const [x, y] = enPantalla(b.x, b.y, b.z); if (Math.hypot(x - e.clientX, y - e.clientY) < 95) apunta = { id: e.pointerId, x: e.clientX, y: e.clientY, p: 0, a: 0 }; }
});
lz.addEventListener('pointermove', e => {
  const d = dedos.get(e.pointerId); if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY;
  if (dedos.size === 2) { const [p, q] = [...dedos.values()], l = Math.hypot(p.x - q.x, p.y - q.y); if (pellizco) c.dist = lim(c.dist * pellizco / l, 4, 13); pellizco = l; return; }
  const s = lz.classList.contains('espejo') ? -1 : 1;
  if (apunta) { let X = (e.clientX - apunta.x) * s, Y = e.clientY - apunta.y; if (yo.prox.espejo) X = -X; const l = Math.hypot(X, Y); apunta.p = lim((l - 14) / (Math.min(W, HH, 520) * .6), 0, 1); const dz = Math.floor(apunta.p * 10); if (dz !== apunta.dz) { if (apunta.dz !== undefined) { navigator.vibrate?.(4); suena('tic', apunta.p); } apunta.dz = dz; } if (apunta.p > .06) { apunta.jalo = 1; $('ayuda').hidden = true; } if (l > 2) { const fx = Math.sin(c.yaw), fz = -Math.cos(c.yaw), rx = Math.cos(c.yaw), rz = Math.sin(c.yaw); apunta.a = Math.atan2(-rx * X + fx * Y, -(-rz * X + fz * Y)); } }
  else { c.yaw -= dx * .0062 * s; c.ty = c.yaw; c.pitch = lim(c.pitch + dy * .004, .3, 1.35); }
});
const sueltas = e => { if (!dedos.delete(e.pointerId)) return; pellizco = 0; if (apunta && apunta.id === e.pointerId) { const a = apunta; apunta = null; if (e.type === 'pointerup' && a.p > .015) { yo.antes = { x: b.x, y: b.y, z: b.z }; tirar(a.a, fuerza(a.p)); } } };
lz.addEventListener('pointerup', sueltas); lz.addEventListener('pointercancel', sueltas); lz.addEventListener('wheel', e => { c.dist = lim(c.dist * (1 + e.deltaY * .001), 4, 13); }, { passive: true });
const fuerza = p => .5 + (VMAX - .5) * p ** 1.65; // la mitad del jalón son tiros cortos: más control al patear $('b-mapa').onclick = () => { c.mapaQ = !c.mapaQ; };
for (const t of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(t, e => e.preventDefault()); document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
document.addEventListener('pointerdown', despertar);

/* ---------- Retratos ---------- */
const eM = new T.Scene(); { const pg = new T.PMREMGenerator(gl); eM.environment = pg.fromScene(new RoomEnvironment(), .03).texture; pg.dispose(); eM.environmentIntensity = .75; } const cM = new T.PerspectiveCamera(30, 1, .1, 10); eM.background = new T.Color('#fff3db');  { const d = new T.DirectionalLight('#fff2dc', 1.9); d.position.set(-2, 4, 3); eM.add(d); } cM.position.set(0, .26, 1.0); cM.lookAt(0, .085, 0);
let cola = [], muestraV = '', mB = null; const rT = new T.WebGLRenderTarget(240, 240, { samples: 4 }), px = new Uint8Array(240 * 240 * 4), cT = el$('canvas', { width: 240, height: 240 });
function foto(cv, B, giro) { B.position.set(0, 0, 0); B.rotation.y = giro; B.userData.a.visible = false; eM.add(B); uBola.value.set(0, 0, -.01); const tm = gl.toneMapping; gl.toneMapping = T.NoToneMapping; gl.setRenderTarget(rT); gl.render(eM, cM); gl.readRenderTargetPixels(rT, 0, 0, 240, 240, px); gl.setRenderTarget(null); gl.toneMapping = tm; eM.remove(B); const g = cT.getContext('2d'), im = g.createImageData(240, 240); for (let y = 0; y < 240; y++) for (let x = 0; x < 240; x++) { const a = ((239 - y) * 240 + x) * 4, d = (y * 240 + x) * 4; for (let k = 0; k < 3; k++) im.data[d + k] = SR[px[a + k]]; im.data[d + 3] = 255; } g.putImageData(im, 0, 0); cv.getContext('2d').drawImage(cT, 0, 0, cv.width, cv.height); }
const SR = Array.from({ length: 256 }, (_, i) => { const v = i / 255; return Math.round(255 * (v < .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055)); });
const retrato = (cv, p) => cola.push([cv, p]);

/* ---------- Cuadro ---------- */
let antes = seg(), tPos = 0, cuadros = 0, tCal = 0, nCua = 0; const mira = new T.Vector3(), pos = new T.Vector3();
let sigId = null; function sigo() { const l = activos().filter(r => r.B?.visible && r.e.i === idx && !r.e.ok); if (!l.length) return null; let r = l.find(q => q.id === sigId); if (!r) { r = l.find(q => q.b && !q.b.quieta) || l[0]; sigId = r.id; } return r; }
function camara(dt, s) {
  if (modo !== 'juego') { const q = mundo.userData.caja, cx = (q[0] + q[2]) / 2, cz = (q[1] + q[3]) / 2, R = Math.max(q[2] - q[0], q[3] - q[1]) / 2 + 3, a = modo === 'final' ? s * .12 : Math.sin(s * .07) * .55; cam.position.set(cx + Math.sin(a) * R * 1.35, R * .85, cz + Math.cos(a) * R * 1.35); cam.lookAt(cx, .5, cz); return; }
  const k = 1 - Math.exp(-dt * 7), mira1 = yo.hecho && !solo && seg() - (avisoEspera || 1e9) > 1.2 ? sigo() : null, f = mira1 ? mira1.B.position : bola1.position;
  c.x += (f.x - c.x) * k; c.y += (f.y - c.y) * k * .8; c.z += (f.z - c.z) * k; if (!dedos.size) c.yaw += (c.ty - c.yaw) * (1 - Math.exp(-dt * 3.2)); c.mapa += ((c.mapaQ ? 1 : 0) - c.mapa) * (1 - Math.exp(-dt * 6));
  const sx = Math.sin(c.yaw), sz = -Math.cos(c.yaw), D = c.dist * (W > HH ? .95 : 1.05), ch = Math.cos(c.pitch), sh = Math.sin(c.pitch);
  pos.set(c.x - sx * D * ch, c.y + D * sh, c.z - sz * D * ch); mira.set(c.x + sx * 1.5, c.y, c.z + sz * 1.5);
  const q = mundo.userData.caja;
  if (c.mapa > .002) { const cx = (q[0] + q[2]) / 2, cz = (q[1] + q[3]) / 2, r = Math.hypot(q[2] - q[0], q[3] - q[1]) / 2 + 1, L = r / Math.tan(cam.fov * Math.PI / 360) / Math.min(1, cam.aspect * 1.5), e = c.mapa * c.mapa * (3 - 2 * c.mapa); pos.lerp(v3.set(cx - sx * L * .42, L * .9, cz - sz * L * .42), e); mira.lerp(v3.set(cx, 0, cz), e); }
  if (c.intro) { const u = lim((s - c.introT) / 2.7, 0, 1), e = u * u * (3 - 2 * u), h = H.ruta[H.ruta.length - 2], dx = H.copa[0] - h[0], dz = H.copa[1] - h[1], l = Math.hypot(dx, dz) || 1; pos.lerp(v3.set(H.copa[0] - dx / l * 1 + Math.cos(u * 2) * 5.5, H.copaY + 3.4 + Math.sin(u * 3.14) * 3.5, H.copa[1] + 4.4 - u * 2), 1 - e); mira.lerp(v3.set(H.copa[0], H.copaY + .5, H.copa[1]), 1 - e); if (u >= 1) { c.intro = 0; estado(); } }
  if (c.temblor > .004 && !quieto) { pos.x += (Math.random() - .5) * c.temblor; pos.y += (Math.random() - .5) * c.temblor; c.temblor *= Math.exp(-dt * 9); }
  cam.position.copy(pos); cam.lookAt(mira);
}
function guia() {
  const v = !!(apunta && apunta.p > .015 && puedo()); if (!v && apunta?.jalo && puedo()) { puntos.visible = flecha.visible = false; const [x, y] = enPantalla(b.x, b.y, b.z); $('fuerza').hidden = false; $('fuerza').style.transform = `translate(${x - 32}px,${y + 26}px)`; $('fuerza').lastElementChild.textContent = 'Sin tiro'; return; } puntos.visible = flecha.visible = v; $('fuerza').hidden = !v; if (!v) return;
  const f = fuerza(apunta.p), q = golpea({ ...bola(b.x, b.y, b.z), hielo: !!yo.prox.hielo }, apunta.a, f), t = ahora(), o = new T.Object3D(), L = cfg.ciego ? .9 : 1.2 + apunta.p * 5, sep = L / 17; let d = 0, n = 0, prox = sep, ux = b.x, uz = b.z, corta = false, fin = 1e9;
  for (let i = 0; i < 900 && n < 17 && !corta && d < fin; i++) { paso(q, H, t + i * DT, e => { if (['fuera', 'copa', 'quieta', 'tubo', 'canon', 'rizo'].includes(e)) corta = true; if ((e === 'pared' || e === 'golpeado' || e === 'bumper') && fin > 1e8) fin = d + 1.1; }); d += Math.hypot(q.x - ux, q.z - uz); ux = q.x; uz = q.z; if (d >= prox) { o.position.set(q.x, q.y - RB + .06, q.z); o.scale.setScalar(1.2 - n * .04); o.updateMatrix(); puntos.setMatrixAt(n++, o.matrix); prox += sep; } }
  puntos.count = n; puntos.instanceMatrix.needsUpdate = true; const k = new T.Color('#fff8ea').lerp(new T.Color('#ff5a3c'), Math.max(0, apunta.p - .35) / .65); puntos.material.color.copy(k); flecha.material.color.copy(k); flecha.position.set(q.x, q.y - RB + .04, q.z); flecha.rotation.y = -Math.atan2(q.vx, -q.vz); flecha.scale.setScalar(.8 + apunta.p * .7);
  const [x, y] = enPantalla(b.x, b.y, b.z); $('fuerza').style.transform = `translate(${x - 32}px,${y + 26}px)`; $('fuerza').lastElementChild.textContent = Math.max(1, Math.round(apunta.p * 100));
}
const pide = LOCAL && Q.get('p') ? f => setTimeout(f, 16) : f => requestAnimationFrame(f);
function muestra(s) {
  if (modo === 'inicio' && (cuadros % 2 === 0 || !muestraV)) { const k = JSON.stringify(traje()); if (muestraV !== k) { muestraV = k; mB = vestir(traje()); } foto($('muestra'), mB, Math.sin(s * .9) * .7 + .3); }
  let k = 0; while (cola.length && k++ < 2) { const [cv, p] = cola.shift(); if (cv.isConnected) foto(cv, vestir(p), .4); }
}
function mueve(r, t, s, dt) { // sigue la bola de otra persona
  const B = r.B, v = r.b; if (!B) return; B.visible = !!v && juega(r) && !r.ido && r.e.i === idx && !r.oculta; if (!B.visible) return;
  if (!v.quieta && !v.dentro) { let n = Math.min(260, Math.floor((t - r.T) / DT)), sale = 0; const q = quietas(r.id, v.x, v.z); while (n-- > 0 && !v.quieta && !v.dentro && !sale) { r.T += DT; paso(v, H, r.T, (k, d) => { if (k === 'fuera') sale = 1; if ((k === 'salto' || k === 'bumper' || k === 'golpeado') && d && typeof d === 'object') d.sg = s; }, q); } if (sale) { v.quieta = true; r.oculta = true; if (H.mundo === 0) efe.agua(v.x, -.6, v.z); return; } }
  if (v.dentro) { B.position.lerp(v3.set(H.copa[0] + .05, H.copaY - .32, H.copa[1]), 1 - Math.exp(-dt * 11)); B.userData.a.visible = false; return; }
  B.userData.a.visible = v.suelo; const P = B.position, k = P.distanceTo(v) > 3.5 || !r.puesta ? 1 : 1 - Math.exp(-dt * 22); r.puesta = 1; rodar(B, P.x + (v.x - P.x) * k, P.y + (v.y - P.y) * k, P.z + (v.z - P.z) * k, v.r, v, dt); B.userData.a.material.opacity = .45; if (!v.quieta && Math.hypot(v.vx, v.vz) > .8) efe.estela(r.p.e, v.x, v.y, v.z, COLORES[r.p.c], 2, s);
}
function cuadro() {
  pide(cuadro); const s = seg(), antes0 = antes, dt = Math.min(.1, s - antes); antes = s; cuadros++; if (tapado) return; if (!esc) return muestra(s); const t = ahora();
  if (modo === 'juego') {
    if (goAt() && !c.intro && idx < total()) { const r = goAt() - t; if (r > 0 && r < 3.2) { const n = Math.ceil(r); if (n !== cuentaV && n <= 3) { cuentaV = n; letrero(String(n), 'Gana quien la meta primero', 900); suena('cuenta'); } } else if (r <= 0 && cuentaV) { cuentaV = 0; letrero('¡Ya!', '', 700); suena('ya'); } }
    if (tFuera) { if (s - tFuera > 1.1) volver(); }
    else if (!b.dentro) {
      acum = Math.min(acum + dt, .1); const rq = quietas(perfil.id, b.x, b.z); let n = Math.floor(acum / DT), t0 = t - n * DT; acum -= n * DT; pend = null; const movia = !b.quieta;
      if (!yo.hecho || movia) while (n-- > 0 && !pend) { const r0 = b.r, golp = b.quieta; paso(b, H, t0 += DT, ev, rq); if (golp && !b.quieta) empujada = true; }
      if (pend === 'quieta') reposar(); else if (pend === 'copa') emboco(); else if (pend === 'fuera') salio();
      else if (!b.quieta && golpeando && s - tTiro > 22) { b.vx = b.vz = b.vy = 0; b.riel = null; const p = sueloEn(H, b.x, b.z, b.y + 1); if (!p) Object.assign(b, bola(ult.x, ult.y, ult.z)); b.quieta = true; reposar(); }
      if (!b.quieta) { const v = Math.hypot(b.vx, b.vz); if (v > .8 || b.riel) efe.estela(perfil.est, b.x, b.y, b.z, COLORES[perfil.col], v, s); if (v > 1.4 && b.suelo && H.zonas.some(z => z.t === 'arena' && z.dentro(b.x, b.z))) efe.polvo(b.x, b.y - RB, b.z, 2, '#f0d49a', .7); }
      for (const r of regalos) if (r.g.visible && Math.hypot(b.x - r.x, b.z - r.z) < .52 && Math.abs(b.y - r.y) < 1) { r.g.visible = false; efe.confeti(r.x, r.y + .4, r.z, 26, .6); darTrampa(); }
      if (red && !b.quieta && s - tPos > Math.max(.25, (riv.size + 1) ** 2 / 90)) { tPos = s; manda({ t: 'p', ...empaca() }); }
      rueda(!b.quieta && b.suelo && !b.riel ? Math.hypot(b.vx, b.vz) : 0, H.pisos.some(p => p.madera));
    }
    if (b.dentro) { bola1.position.lerp(v3.set(H.copa[0], H.copaY - .3, H.copa[1]), 1 - Math.exp(-dt * 11)); bola1.userData.a.visible = false; } else { rodar(bola1, b.x, b.y, b.z, b.r, b, dt); bola1.userData.a.visible = b.suelo; const p = puedo(); bola1.userData.a.material.opacity = p ? .6 + Math.sin(s * 3) * .15 : .25; }
    for (const r of otros()) mueve(r, t, s, dt);
    uBolas.value.forEach((v, i) => { const B = i ? otros()[i - 1]?.B : bola1; B?.visible ? v.set(B.position.x, B.position.y - RB * B.userData.m.scale.x, B.position.z, RB * B.userData.m.scale.x) : v.set(0, -99, 0, .1); });
    if (luzD.userData.lejos) { const [x, z] = luzD.userData.c; if (Math.hypot(x - c.x, z - c.z) > 3.5) ilumina(c.x + Math.sin(c.yaw) * 2, c.z - Math.cos(c.yaw) * 2); }
    for (const [B, V] of [[bola1, b], ...otros().map(r => [r.B, r.b])]) if (B?.userData.som) { const S = B.userData.som, e = B.userData.m.scale.x; S.position.y = RB * .82 * e; S.scale.setScalar(e); if (V) { S.rotation.z += (lim(-V.vx * .05, -.5, .5) - S.rotation.z) * .15; S.rotation.x += (lim(V.vz * .05, -.5, .5) - S.rotation.x) * .15; } }
    regalos.forEach(r => { r.g.rotation.y = s * 1.3; r.g.position.y = r.y + .42 + Math.sin(s * 2.4) * .06; }); const cerca = [bola1, ...otros().map(r => r.B)].some(B => B && B.visible && Math.hypot(B.position.x - H.copa[0], B.position.z - H.copa[1]) < 1.3), by = H.copaY + (cerca ? .75 : 0); bandera.position.y += (by - bandera.position.y) * (1 - Math.exp(-dt * 7));
    if (saltoHoyo && s > saltoHoyo) { saltoHoyo = 1e9; siguiente(); } $('b-trampa').disabled = false;
  }
  bandera.userData.mover(s); mundo.userData.mover(s, t); camara(dt, s); cam.updateMatrixWorld(); if (modo === 'juego') { uBola.value.set(c.x, c.y, c.z).applyMatrix4(cam.matrixWorldInverse); guia(); } else uBola.value.set(0, 0, -9); efe.paso(dt, cam);
  if (modo === 'juego') { const p = (g, B, dy) => { const ok = B && B.visible, [x, y, z] = ok ? enPantalla(B.position.x, B.position.y + .3, B.position.z) : [0, 0, false]; if (!z) return void (g.style.visibility = 'hidden'); g.style.visibility = ''; g.style.transform = `translate(${lim(x - g.offsetWidth / 2, 6, W - g.offsetWidth - 6)}px,${lim(y - dy - g.offsetHeight, 70, HH - 120)}px)`; }; if (!$('globo-yo').hidden) p($('globo-yo'), bola1, 14); for (const r of otros()) if (r.et) { r.et.hidden = !juega(r) || !r.B?.visible || r.b?.dentro; if (!r.et.hidden) p(r.et, r.B, 4); if (!r.gl.hidden) p(r.gl, r.B, 32); } }
  muestra(s);
  gl.shadowMap.autoUpdate = calidad < 1 || cuadros % 2 === 0; gl.render(esc, cam);
  if (!document.hidden && s - antes0 < .6) { tCal += s - antes0; if (++nCua <= 0) tCal = 0; else if (nCua >= 90) { const m = tCal / nCua; if (m > .027 && calidad < 3) { calidad++; pon('cal', calidad); medir(); nCua = -30; } tCal = nCua = 0; } }
}
let candado = null; async function despierta() { try { if (!document.hidden) candado = await navigator.wakeLock?.request('screen'); } catch {} } document.addEventListener('visibilitychange', () => { if (!document.hidden) { antes = seg(); if (modo === 'juego' || modo === 'sala') despierta(); estado(); } });
addEventListener('pagehide', guardaPartida);

/* ---------- Arranque ---------- */
// Robot para las pruebas en la computadora
function robot() { if (!puedo()) return 0; let m = null; const h = falta(H, b.x, b.z).hacia, a0 = Math.atan2(h[0] - b.x, -(h[1] - b.z)); for (let i = 0; i < 40; i++) { const a = a0 + (Math.random() - .5) * (i < 28 ? .9 : 6), v = 1.5 + Math.random() * 11, q = golpea(bola(b.x, b.y, b.z), a, v); let fin = 0, t = ahora(); for (let k = 0; k < 240 * 12 && !fin; k++) paso(q, H, t += DT, n => { if (n === 'quieta') fin = 1; if (n === 'copa') fin = 2; if (n === 'fuera') fin = 3; }); const p = fin === 2 ? -5 : fin === 1 ? falta(H, q.x, q.z).d : 40; if (!m || p < m.p) m = { p, a, v }; } yo.antes = { x: b.x, y: b.y, z: b.z }; tirar(m.a, m.v); return 1; }
if (LOCAL) window.__h = { mide: (q, n = 12) => { if (q !== undefined) { calidad = q; medir(); } const g = gl.getContext(), px = new Uint8Array(4), f = () => { gl.render(esc, cam); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); }; f(); f(); const t = performance.now(); for (let i = 0; i < n; i++) f(); return [calidad, gl.domElement.width, +((performance.now() - t) / n).toFixed(1), gl.info.render.triangles, gl.info.render.calls]; }, robot, llega, get: () => ({ modo, idx, yo, b, cfg, riv: otros(), host, jefe, tapado, colS, solo, H, sala, salidas, c, calidad, saltoHoyo, perfil }), tirar, puedo, salta: () => { c.intro = 0; }, darTrampa, marcador, recs: RECS, estado, abrir: (i, m) => telon(() => abrirHoyo(i), m ?? HOYOS[cfg.l[i]].mundo), ahora, capta: async (i, f) => { await cargar(HOYOS[i].mundo); montar(HOYOS[i], i + 1); camara(.01, f); mundo.userData.mover(3, 3); bandera.userData.mover(1); efe.paso(.01, cam); uBola.value.set(0, 0, -9); cam.updateMatrixWorld(); gl.render(esc, cam); return new Promise(k => lz.toBlob(k, 'image/jpeg', .86)); }, info: () => gl.info };
document.fonts.load('40px Shrikhand').catch(() => {}).then(() => {
  const inv = invitacion(), P = lee('partida', null), S = lee('sala', null);
  if (inv && P && P.sala === inv && Date.now() - P.cuando < 3 * 36e5 && Array.isArray(P.riv)) { cfg = cfgSegura(P.cfg); for (const p of P.riv) riv.set(p.id, { id: p.id, p: { ...limpia(p), id: p.id }, e: null, b: null, T: 0, visto: seg() }); conectar(inv, P.host); solo = false; salidas = P.salidas || {}; arrancar({ ...P, pos: P.pos || [0, 0, 0] }); }
  else if (inv && S && S.cod === inv && S.h && perfil.nombre) { conectar(inv, true); irSala(); }
  else { irInicio(); if (inv) { $('invitado').hidden = false; $('invitado').textContent = 'Te invitaron a una partida. Escoge tu bola y entra.'; $('b-crear').textContent = 'Entrar a la partida'; $('b-codigo').hidden = true; } }
  cuadro();
});
addEventListener('hashchange', () => location.reload());
