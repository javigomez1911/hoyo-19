// Todo el sonido se sintetiza aquí: golpes de madera, copa, agua y música de marimba.
let A = null, efe, mus, ruido;
export const ajustes = { efectos: true, musica: true };
try { Object.assign(ajustes, JSON.parse(localStorage.getItem('h19-sonido') || '{}')); } catch {}
export const guardarSonido = () => { try { localStorage.setItem('h19-sonido', JSON.stringify(ajustes)); } catch {} if (A) { efe.gain.value = ajustes.efectos ? .9 : 0; mus.gain.setTargetAtTime(ajustes.musica ? .3 : 0, A.currentTime, .15); } };
export function despertar() {
  if (!A) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; A = new AC(); const c = A.createDynamicsCompressor(); c.connect(A.destination); efe = A.createGain(); mus = A.createGain(); efe.connect(c);
    // Un eco corto para que la marimba respire
    const d = A.createDelay(.6), fb = A.createGain(), w = A.createGain(); d.delayTime.value = .27; fb.gain.value = .26; w.gain.value = .22; mus.connect(c); mus.connect(d); d.connect(fb); fb.connect(d); d.connect(w); w.connect(c);
    ruido = A.createBuffer(1, A.sampleRate, A.sampleRate); const q = ruido.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1; guardarSonido(); setInterval(secuencia, 60);
  }
  if (A.state !== 'running') A.resume().catch(() => {});
}
document.addEventListener('visibilitychange', () => { if (A) document.hidden ? A.suspend() : A.resume().catch(() => {}); });
function tono(f, f2, d, v, tipo = 'sine', t = 0, sal = efe) { const o = A.createOscillator(), g = A.createGain(), s = A.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, s); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), s + d); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .004); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(sal); o.start(s); o.stop(s + d + .02); }
function soplo(f, f2, d, v, Q = 1, t = 0, tipo = 'bandpass') { const b = A.createBufferSource(), q = A.createBiquadFilter(), g = A.createGain(), s = A.currentTime + t; b.buffer = ruido; b.loop = true; q.type = tipo; q.Q.value = Q; q.frequency.setValueAtTime(f, s); q.frequency.exponentialRampToValueAtTime(f2, s + d); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + Math.min(.03, d * .2)); g.gain.exponentialRampToValueAtTime(.0001, s + d); b.connect(q).connect(g).connect(efe); b.start(s, Math.random() * .5); b.stop(s + d + .02); }
const marimba = (n, v, t = 0, sal = efe) => { const f = 440 * 2 ** ((n - 69) / 12); tono(f, f, .55, v, 'sine', t, sal); tono(f * 3.93, f * 3.93, .09, v * .32, 'sine', t, sal); };
const F = {
  golpe: v => { soplo(2600, 1400, .05, .25 + v * .5, 1.5); tono(520, 260, .08, .2 + v * .35, 'triangle'); },
  pared: v => { const k = Math.min(1, v / 8); soplo(900, 500, .06, .12 + k * .5, 2); tono(230 + Math.random() * 40, 140, .09, .12 + k * .4, 'triangle'); },
  bote: v => { tono(150, 80, .1, Math.min(.5, v * .07), 'sine'); soplo(500, 300, .06, Math.min(.3, v * .04)); },
  choque: () => { soplo(3400, 2500, .04, .6, 2); tono(900, 700, .07, .4, 'triangle'); },
  golpeado: () => { tono(200, 110, .14, .4, 'triangle'); soplo(700, 400, .08, .3); },
  bumper: () => { marimba(84, .35); marimba(91, .25, .05); tono(300, 600, .1, .15, 'triangle'); },
  turbo: () => soplo(500, 3800, .5, .35, 2.5),
  tubo: () => { soplo(300, 900, .7, .35, 5); tono(130, 260, .6, .12); },
  sale: () => { tono(260, 520, .12, .3); soplo(900, 1500, .12, .25); },
  rizo: () => soplo(400, 2400, .8, .28, 3),
  canon: () => { for (let i = 0; i < 6; i++) soplo(5000, 4000, .05, .12, 3, i * .13); },
  disparo: () => { tono(140, 34, .5, .9); soplo(900, 90, .5, .8, .7, 0, 'lowpass'); },
  salto: () => { tono(180, 620, .25, .4, 'triangle'); marimba(79, .25, .05); },
  cuenta: () => marimba(72, .4), ya: () => { marimba(84, .45); marimba(88, .35); },
  labio: () => { tono(620, 480, .05, .2, 'triangle'); tono(600, 460, .05, .14, 'triangle', .06); },
  agua: () => { soplo(1400, 350, .55, .6, .8); for (let i = 0; i < 4; i++) tono(300 + i * 120, 700 + i * 150, .08, .13, 'sine', .15 + i * .07); },
  fuera: () => { tono(300, 110, .4, .3, 'triangle'); },
  copa: () => { tono(260, 130, .1, .5, 'triangle'); tono(220, 120, .08, .35, 'triangle', .1); tono(200, 110, .07, .22, 'triangle', .17);[72, 76, 79, 84].forEach((n, i) => marimba(n, .32, .22 + i * .075)); },
  uno: () => [72, 76, 79, 84, 88, 91, 96].forEach((n, i) => marimba(n, .34, .2 + i * .07)),
  regalo: () => [79, 83, 86, 91].forEach((n, i) => marimba(n, .28, i * .055)),
  trampa: () => { tono(500, 160, .35, .25, 'triangle'); marimba(63, .3, .08); marimba(62, .3, .2); },
  poder: () => [67, 74, 79].forEach((n, i) => marimba(n, .28, i * .06)),
  tic: v => soplo(3200, 2600, .012, .05 + v * .09, 3),
  toque: () => soplo(1800, 1300, .035, .2, 2),
  reaccion: () => { marimba(83, .25); marimba(88, .22, .07); },
  gana: () => [60, 64, 67, 72, 67, 72, 76, 79, 84].forEach((n, i) => marimba(n, .36, i * .11)),
  cohete: () => { tono(400, 1500, .5, .05); soplo(300, 90, .7, .35, .7, .5, 'lowpass'); },
};
export const suena = (n, v = .5) => { if (A && A.state === 'running' && ajustes.efectos) F[n]?.(v); };
/* Música: [bpm, tiempos por compás, acordes, melodía] en notas MIDI. Cada paso es un octavo. */
const TEMAS = [
  { v: 104, n: 8, ac: [[48, 64, 67, 72], [53, 65, 69, 72], [55, 62, 67, 71], [48, 64, 67, 72], [45, 64, 69, 72], [53, 65, 69, 72], [55, 65, 67, 71], [48, 64, 67, 72]], bajo: [1, 0, 0, 1, 0, 0, 1, 0], ritmo: [0, 0, 1, 0, 1, 0, 0, 1], mel: '76 . 79 . . 76 74 .|72 . . 77 . 76 74 .|74 . 71 . . 74 79 .|76 . . . . . 79 81|84 . 83 81 . 79 76 .|77 . 81 . . 79 77 .|79 . 77 74 . 71 74 .|72 . . . . . . .' },
  { v: 138, n: 6, ac: [[43, 62, 67, 71], [43, 62, 67, 71], [50, 62, 66, 69], [50, 62, 66, 72], [50, 60, 66, 69], [50, 62, 66, 72], [43, 62, 67, 71], [48, 64, 67, 72]], bajo: [1, 0, 0, 0, 0, 0], ritmo: [0, 0, 1, 0, 1, 0], mel: '79 . 78 . 79 .|83 . . . 79 .|81 . 78 . 74 .|72 . . . . .|78 . 76 . 78 .|81 . . . 78 .|79 . 74 . 71 .|72 . 76 . 79 .' },
  { v: 150, n: 6, ac: [[45, 60, 64, 69], [40, 59, 64, 68], [45, 60, 64, 69], [50, 62, 65, 69], [45, 60, 64, 69], [40, 59, 62, 68], [45, 60, 64, 69], [40, 59, 64, 68]], bajo: [1, 0, 0, 0, 0, 0], ritmo: [0, 0, 1, 0, 1, 0], mel: '88 . 84 . 81 .|83 . . 84 83 .|81 . 84 . 88 .|89 . . . 86 .|88 . 84 . 81 .|80 . 83 . 86 .|84 . 81 . . .|80 . 83 . 88 .' },
  { v: 112, n: 8, ac: [[45, 60, 64, 67], [45, 60, 64, 67], [50, 62, 65, 69], [45, 60, 64, 67], [43, 59, 62, 67], [41, 60, 65, 69], [40, 59, 64, 67], [45, 60, 64, 69]], bajo: [1, 0, 0, 1, 0, 1, 0, 0], ritmo: [0, 1, 0, 0, 1, 0, 1, 0], mel: '69 . 72 . 76 . . 74|72 . 69 . . 67 69 .|74 . 77 . 81 . 77 .|76 . . . 72 . 69 .|79 . 76 . 74 . . 71|72 . 69 . 65 . 69 .|71 . 74 . 76 . 79 .|81 . . . . . . .' },
  { v: 126, n: 6, ac: [[48, 64, 67, 72], [45, 64, 69, 72], [53, 65, 69, 72], [55, 62, 67, 71], [52, 64, 67, 71], [45, 64, 69, 72], [50, 62, 65, 69], [55, 65, 67, 71]], bajo: [1, 0, 0, 0, 0, 0], ritmo: [0, 0, 1, 0, 1, 0], mel: '91 . . 88 . 84|88 . . 84 . .|89 . 88 86 . 84|86 . . . . .|88 . . 91 . 95|93 . . 88 . .|86 . 89 93 . 91|95 . . . . .' },
  { v: 116, n: 8, ac: [[45, 60, 64, 69], [45, 60, 64, 69], [43, 59, 62, 67], [41, 60, 65, 69], [45, 60, 64, 69], [48, 60, 64, 67], [40, 59, 64, 68], [45, 60, 64, 69]], bajo: [1, 0, 0, 1, 1, 0, 0, 0], ritmo: [0, 0, 1, 0, 0, 0, 1, 1], mel: '69 . 76 . . 74 72 .|69 . . . . 72 74 .|74 . 71 . 67 . . .|69 . 72 . . 77 76 .|81 . . 79 76 . 74 .|76 . 72 . . 67 . .|68 . 71 . 76 . 74 71|69 . . . . . . .' },
];
TEMAS.forEach(t => t.mel = t.mel.split('|').flatMap(c => c.trim().split(' ').map(n => n === '.' ? 0 : +n)));
let tema = null, ps = 0, sig = 0;
export const musica = n => { if (tema === TEMAS[n]) return; tema = n === null ? null : TEMAS[n]; ps = 0; if (A) sig = A.currentTime + .1; };
function secuencia() {
  if (!A || A.state !== 'running' || !tema) return; if (sig < A.currentTime - .3) sig = A.currentTime + .05; const L = 30 / tema.v;
  while (sig < A.currentTime + .16) { const c = Math.floor(ps / tema.n) % tema.ac.length, i = ps % tema.n, ac = tema.ac[c], d = sig - A.currentTime, vu = Math.floor(ps / tema.mel.length) % 4;
    if (ajustes.musica) { if (tema.bajo[i]) { const f = 440 * 2 ** ((ac[0] - 69) / 12); tono(f, f, .4, .34, 'triangle', d, mus); } if (tema.ritmo[i]) ac.slice(1).forEach(n => marimba(n, .1, d, mus)); const m = tema.mel[ps % tema.mel.length]; if (m && vu !== 3) marimba(m, .24, d + Math.random() * .008, mus); if (vu === 3 && i % 2 === 0) marimba(ac[1 + (i / 2) % 3] + 12, .12, d, mus); }
    ps++; sig += L; }
}

// Sonido continuo de la bola rodando; cambia con la velocidad y el piso
let rG = null, rF = null; export function rueda(v, duro) { if (!A || A.state !== 'running') return; if (!rG) { const b = A.createBufferSource(); b.buffer = ruido; b.loop = true; rF = A.createBiquadFilter(); rF.type = 'bandpass'; rF.Q.value = .8; rG = A.createGain(); rG.gain.value = 0; b.connect(rF); rF.connect(rG); rG.connect(efe); b.start(); } const t = A.currentTime; rG.gain.setTargetAtTime(Math.min(.16, v * .014) * (duro ? 1.7 : .7), t, .05); rF.frequency.setTargetAtTime((duro ? 260 : 480) + v * 60, t, .05); }
