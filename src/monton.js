// Junta muchas piezas pintadas en una sola malla.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const uBola = { value: new T.Vector3(0, 0, -9) };
// Lo que tapa la bola se vuelve punteado para no estorbar
export const verBola = m => {
  m.onBeforeCompile = s => {
    s.uniforms.uBola = uBola;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uBola;')
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      { vec3 q=-vViewPosition; float k=q.z/uBola.z; if(vViewPosition.z<3. && uBola.z<-1. && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>smoothstep(1.4,3.,vViewPosition.z)*4.) discard;
      if(k<.82){ float d=length(q.xy-uBola.xy*k)/(.3+.45*k); if(d<1.){ vec2 g=mod(gl_FragCoord.xy,4.); float u=mod(g.x*2.+g.y*3.+floor(g.x*.5)+floor(g.y*.5)*2.,8.)/8.; if(u>d*d-.1) discard; } } }`);
  };
  return m;
};
export const matPint = verBola(new T.MeshLambertMaterial({ vertexColors: true }));
export const matCancha = new T.MeshLambertMaterial({ vertexColors: true });
export const matHoja = verBola(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));
export const matFoco = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
const c0 = new T.Color(), v0 = new T.Vector3(), e0 = new T.Euler(), q0 = new T.Quaternion(), s0 = new T.Vector3();
export class Monton {
  constructor() { this.l = []; this.base = new T.Matrix4(); this.pila = []; }
  en(x, y, z, ry = 0, s = 1, fn, rx = 0, rz = 0) {
    this.pila.push(this.base.clone()); this.base.multiply(new T.Matrix4().compose(v0.set(x, y, z).clone(), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(s, s, s)));
    fn(this); this.base = this.pila.pop(); return this;
  }
  geo(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    g = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
    if (!g.attributes.color) {
      c0.set(color); const n = g.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { a[i * 3] = c0.r; a[i * 3 + 1] = c0.g; a[i * 3 + 2] = c0.b; }
      g.setAttribute('color', new T.BufferAttribute(a, 3));
    }
    g.applyMatrix4(new T.Matrix4().compose(v0.set(x, y, z), q0.setFromEuler(e0.set(rx, ry, rz)), s0.set(sx, sy, sz)));
    g.applyMatrix4(this.base); this.l.push(g); return this;
  }
  caja(c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) { return this.geo(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, rx, ry, rz); }
  cil(c, x, y, z, r1, r2, h, n = 14, rx = 0, rz = 0) { return this.geo(new T.CylinderGeometry(r2, r1, h, n), c, x, y + h / 2, z, rx, 0, rz); }
  bola(c, x, y, z, r, sy = 1, sx = 1, sz = 1, n = 14) { return this.geo(new T.SphereGeometry(r, n, Math.ceil(n * .7)), c, x, y, z, 0, 0, 0, sx, sy, sz); }
  malla(mat = matPint, sombra = true) {
    if (!this.l.length) return new T.Group();
    const m = new T.Mesh(mergeGeometries(this.l), mat); this.l.forEach(g => g.dispose()); m.castShadow = m.receiveShadow = sombra; return m;
  }
}
export const azar = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
export const mezcla = (a, b, t) => '#' + new T.Color(a).lerp(new T.Color(b), t).getHexString();
