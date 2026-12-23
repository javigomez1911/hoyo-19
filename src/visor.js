import * as T from 'three';
import { HOYOS } from './hoyos.js'; import { compilar, RB } from './fisica.js'; import { hacerCancha, hacerBandera } from './cancha.js'; import { hacerEscena, cielo, LUZ } from './escena.js'; import { uBola } from './monton.js';
const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); document.body.append(r.domElement); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NeutralToneMapping;
window.ver = (n, modo = 0, t = 1, w = 390, h = 700) => {
  const s = new T.Scene(), H = { ...compilar(HOYOS[n - 1]), num: n }, L = LUZ[H.mundo]; s.add(cielo(H.mundo)); s.fog = new T.Fog(L.niebla, ...L.lejos); s.add(new T.HemisphereLight(L.hc, L.hs, L.ph));
  const c = hacerCancha(H, -.5), e = hacerEscena(H, c.userData.focos); s.add(c, e); const b = hacerBandera(n, '#d9432f'); b.position.set(H.copa[0], H.copaY, H.copa[1]); s.add(b);
  const q = e.userData.caja, cx = (q[0] + q[2]) / 2, cz = (q[1] + q[3]) / 2, R = Math.max(q[2] - q[0], q[3] - q[1]) / 2 + 3, d = new T.DirectionalLight(L.sol, L.ps); d.position.set(cx + L.dir[0], L.dir[1], cz + L.dir[2]); d.target.position.set(cx, 0, cz); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .5, far: 45 }); d.shadow.normalBias = .03; d.shadow.bias = -.0005; s.add(d, d.target);
  const bo = new T.Mesh(new T.SphereGeometry(RB, 24, 16), new T.MeshPhongMaterial({ color: '#fff' })); bo.castShadow = true; bo.position.set(H.tee[0], H.teeY + RB, H.tee[1]); s.add(bo);
  const k = new T.PerspectiveCamera(52, w / h, .1, 250); if (modo === 0) { const a = H.ruta[1], v = new T.Vector2(a[0] - H.tee[0], a[1] - H.tee[1]).normalize(); k.position.set(H.tee[0] - v.x * 5, H.teeY + 4.6, H.tee[1] - v.y * 5); k.lookAt(H.tee[0] + v.x * 2.4, H.teeY, H.tee[1] + v.y * 2.4); } else { k.position.set(cx + R * .5, R * 1.7, cz + R * 1.5); k.lookAt(cx, 0, cz); }
  k.updateMatrixWorld(); uBola.value.copy(bo.position).applyMatrix4(k.matrixWorldInverse); e.userData.mover(t, t); r.setPixelRatio(1.5); r.setSize(w, h); r.render(s, k); return r.info.render;
};
window.listo = 1;
