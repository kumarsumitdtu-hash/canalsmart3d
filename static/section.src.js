// Designed cross-section you can pull the water in. The drawing springs from the last design to the new one.
import { animate, hover } from 'framer-motion/dom';
import { makeModel } from './hydro.js';

const C = window.SECTION, model = makeModel(C), $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = 640, G = 9.81, N = 40, KEY = 'canalsmart-section';
const BANK = C.D + C.freeboard;
const mix = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------ shape, and the one before it ----
function shapeOf() {
  const half = Array.from({ length: N + 1 }, (_, i) => model.half(BANK * i / N));
  const k = Math.min((W - 300) / (2 * half[N]), 75 / BANK);        // px per metre of width; heights are drawn twice as large
  return { half, k, bank: BANK, D: C.D, B: C.B };
}
const goal = shapeOf(), Y0 = 48 + 2 * goal.k * BANK, H = Y0 + 56;
$('sec').setAttribute('viewBox', `0 0 ${W} ${H.toFixed(0)}`);
let shape = goal, level = C.D;
let last = null;
try { last = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.setItem(KEY, JSON.stringify(goal)); } catch { /* storage blocked */ }

const X = (x) => W / 2 + shape.k * x, Y = (y) => Y0 - 2 * shape.k * y;
function halfAt(y) {
  const t = Math.max(0, Math.min(N, N * y / shape.bank)), i = Math.min(N - 1, Math.floor(t));
  return mix(shape.half[i], shape.half[i + 1], t - i);
}

// ------------------------------------------------ surface waves across the canal ----
// Shallow-water wave equation between the two banks: speed sqrt(g A / T), full reflection at the sides.
const M = 80, eta = new Float64Array(M + 1), vel = new Float64Array(M + 1);
function kick(x, size) {                                // x in metres from the centre; volume is kept
  const T = 2 * halfAt(level), at = (x / T + 0.5) * M, w = 3.5;
  let sum = 0;
  for (let i = 0; i <= M; i++) { const e = Math.exp(-(((i - at) / w) ** 2)); vel[i] += size * e; sum += size * e; }
  for (let i = 0; i <= M; i++) vel[i] -= sum / (M + 1);
}
function runWaves(dt) {
  const T = 2 * halfAt(level), A = model.props(level, 0).A, c = Math.sqrt(G * A / T), dx = T / M;
  const n = Math.max(1, Math.ceil(dt * c / (0.6 * dx))), h = dt / n, r = (c / dx) ** 2;
  let busy = 0;
  for (let s = 0; s < n; s++) {
    for (let i = 0; i <= M; i++) vel[i] += h * r * (eta[Math.max(0, i - 1)] - 2 * eta[i] + eta[Math.min(M, i + 1)]);
    const keep = Math.exp(-1.1 * h);
    for (let i = 0; i <= M; i++) { vel[i] *= keep; eta[i] += h * vel[i]; }
  }
  for (const e of eta) busy = Math.max(busy, Math.abs(e));
  return busy > 0.0008;
}

// ------------------------------------------------ drawing ----
const f1 = (v) => v.toFixed(1);
const dimV = (x, a, b, text) => `<path d="M${x},${f1(Y(a))}V${f1(Y(b))}M${x - 5},${f1(Y(a))}h10M${x - 5},${f1(Y(b))}h10"/><text x="${x + 9}" y="${f1((Y(a) + Y(b)) / 2 + 4)}">${text}</text>`;
const dimH = (y, a, b, text, dy) => `<path d="M${f1(X(a))},${y}H${f1(X(b))}M${f1(X(a))},${y - 5}v10M${f1(X(b))},${y - 5}v10"/><text x="${W / 2}" y="${y + dy}" text-anchor="middle">${text}</text>`;
function draw() {
  const pts = [];
  for (let i = N; i >= 0; i--) pts.push(`${f1(X(-shape.half[i]))},${f1(Y(shape.bank * i / N))}`);
  for (let i = 0; i <= N; i++) pts.push(`${f1(X(shape.half[i]))},${f1(Y(shape.bank * i / N))}`);
  const cut = pts.join(' '), top = f1(Y(shape.bank)), hw = halfAt(level);
  $('ground').setAttribute('d', `M0,${top} L${cut} L${W},${top} ${W},${H} 0,${H}Z`);
  $('lining').setAttribute('points', cut); $('cut').firstElementChild.setAttribute('points', `${cut}`);
  const surf = Array.from(eta, (e, i) => `${f1(X((hw * 1.02) * (2 * i / M - 1)))},${(Y(level + Math.max(-0.1, Math.min(0.1, e)))).toFixed(2)}`).join(' ');
  $('water').setAttribute('d', `M${surf} L${f1(X(hw * 1.02))},${Y0 + 4} ${f1(X(-hw * 1.02))},${Y0 + 4}Z`);
  $('surface').setAttribute('points', surf);
  $('fsl').setAttribute('d', `M${f1(X(-halfAt(shape.D)))},${f1(Y(shape.D))}H${f1(X(halfAt(shape.D)))}`);
  $('grip').style.transform = `translate(${W / 2}px, ${f1(Y(level + eta[M / 2]))}px)`;
  const xd = Math.min(X(shape.half[N]) + 14, W - 118), left = shape.bank - level;
  $('dims').innerHTML = `<g class="bed">${dimV(xd, 0, level, `Depth ${level.toFixed(2)} m`)}${left * shape.k * 2 > 14 ? dimV(xd, level, shape.bank, `Freeboard ${left.toFixed(2)} m`) : ''}`
    + `${shape.B > 0.01 ? dimH(Y0 + 20, -shape.B / 2, shape.B / 2, `B = ${shape.B.toFixed(2)} m`, 20) : ''}</g>`
    + dimH(24, -hw, hw, `Water surface ${(2 * hw).toFixed(2)} m`, -8);
}

// Depth against discharge for this section, with the present level marked.
const P = { l: 44, r: 628, t: 10, b: 122 }, qTop = model.discharge(BANK, 0, C.n);
const px = (q) => P.l + (P.r - P.l) * q / (qTop * 1.04), py = (d) => P.b - (P.b - P.t) * d / BANK;
{
  const curve = Array.from({ length: 61 }, (_, i) => { const d = BANK * i / 60; return `${f1(px(d ? model.discharge(d, 0, C.n) : 0))},${f1(py(d))}`; }).join(' ');
  const step = 10 ** Math.floor(Math.log10(qTop / 3)), by = [1, 2, 5, 10].map((m) => m * step).find((s) => qTop / s <= 6);
  let ticks = '';
  for (let q = 0; q <= qTop; q += by) ticks += `<text x="${f1(px(q))}" y="${P.b + 15}" text-anchor="middle">${+q.toPrecision(3)}</text>`;
  $('rating').innerHTML = `<line class="g" x1="${P.l}" x2="${P.r}" y1="${P.b}" y2="${P.b}"/><line class="g" x1="${P.l}" x2="${P.r}" y1="${f1(py(C.D))}" y2="${f1(py(C.D))}"/>
    <text x="${P.l - 5}" y="${P.b + 4}" text-anchor="end">0 m</text><text x="${P.l - 5}" y="${f1(py(C.D) + 4)}" text-anchor="end">${C.D.toFixed(2)}</text>${ticks}
    <text x="${P.r}" y="${P.b + 31}" text-anchor="end">Discharge (cumecs)</text>
    <path id="drop" class="drop"/><polyline class="curve" points="${curve}"/><circle id="dot" r="5"/>`;
}
function read() {
  const { A, R } = model.props(level, 0), Q = model.discharge(level, 0, C.n), T = 2 * model.half(level);
  $('o-q').textContent = `${Q.toFixed(2)} cumecs`; $('o-q2').textContent = `${(100 * Q / C.Q).toFixed(0)}% of design`;
  $('o-v').textContent = `${(Q / A).toFixed(2)} m/s`; $('o-a').textContent = `${A.toFixed(2)} m²`; $('o-r').textContent = `R = ${R.toFixed(2)} m`;
  $('o-f').textContent = (Q / A / Math.sqrt(G * A / T)).toFixed(2);
  $('dot').setAttribute('cx', f1(px(Q))); $('dot').setAttribute('cy', f1(py(level)));
  $('drop').setAttribute('d', `M${P.l},${f1(py(level))}H${f1(px(Q))}V${P.b}`);
  const g = $('grip'); g.setAttribute('aria-valuenow', level.toFixed(2)); g.setAttribute('aria-valuetext', `${level.toFixed(2)} m deep, ${Q.toFixed(2)} cumecs`);
  $('back').disabled = Math.abs(level - C.D) < 0.005;
}

let frame = 0, before = 0;
function tick(now) {
  const busy = !still && runWaves(Math.min(0.04, (now - before) / 1000)); before = now; draw();
  if (busy) frame = requestAnimationFrame(tick); else { eta.fill(0); vel.fill(0); frame = 0; draw(); }
}
const wake = () => { if (!frame) { before = performance.now(); frame = requestAnimationFrame(tick); } };

// ------------------------------------------------ pulling the water ----
const LOW = 0.08 * C.D, svg = $('sec');
let glide = null;
function setLevel(v) { level = Math.max(LOW, Math.min(BANK, v)); read(); wake(); }
function glideTo(v) {
  glide?.stop();
  if (still) setLevel(v); else glide = animate(level, v, { type: 'spring', bounce: 0.25, visualDuration: 0.45, onUpdate: setLevel });
}
const local = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return { x: (p.x - W / 2) / shape.k, y: (Y0 - p.y) / (2 * shape.k) }; };
const grip = $('grip'), knob = grip.firstElementChild;
let held = null;
grip.setAttribute('aria-valuemin', LOW.toFixed(2)); grip.setAttribute('aria-valuemax', BANK.toFixed(2));
grip.addEventListener('pointerdown', (e) => {
  settle(); glide?.stop(); grip.setPointerCapture(e.pointerId); held = local(e).y - level;
  animate(knob, { scale: 1.2 }, { type: 'spring', bounce: 0.4, visualDuration: 0.2 });
});
grip.addEventListener('pointermove', (e) => {
  if (held === null) return;
  const was = level; setLevel(local(e).y - held); if (!still) kick(0, (level - was) * 2.5);
});
const drop = () => { if (held === null) return; held = null; animate(knob, { scale: 1 }, { type: 'spring', bounce: 0.4, visualDuration: 0.25 }); };
grip.addEventListener('pointerup', drop); grip.addEventListener('pointercancel', drop);
grip.addEventListener('keydown', (e) => {
  const d = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05, PageUp: 0.25, PageDown: -0.25 }[e.key];
  const to = e.key === 'Home' ? LOW : e.key === 'End' ? BANK : d ? Math.max(LOW, Math.min(BANK, level + d)) : null;
  if (to === null) return;
  e.preventDefault(); settle(); glide?.stop(); setLevel(to);
});
$('back').addEventListener('click', () => glideTo(C.D));
if (!still) {
  hover(grip, () => { animate(knob, { scale: 1.1 }, { duration: 0.12 }); return () => { if (held === null) animate(knob, { scale: 1 }, { duration: 0.12 }); }; });
  // Passing the pointer through the surface pushes the water.
  let prev = null;
  svg.addEventListener('pointermove', (e) => {
    const p = local(e);
    if (held === null && prev && (prev.y - level) * (p.y - level) < 0 && Math.abs(p.x) < halfAt(level)) { kick(p.x, Math.max(-0.35, Math.min(0.35, (p.y - prev.y) * 1.2))); wake(); }
    prev = p;
  });
}

// ------------------------------------------------ opening: from the last design to this one ----
let morph = null;
function settle() { morph?.stop(); morph = null; shape = goal; }
if (!still) {
  const from = last && last.half?.length === N + 1 ? last : { ...goal, D: LOW };
  const go = (k) => {
    shape = { half: goal.half.map((v, i) => Math.max(0, mix(from.half[i], v, k))), k: mix(from.k, goal.k, k), bank: mix(from.bank, goal.bank, k), D: goal.D, B: Math.max(0, mix(from.B, goal.B, k)) };
    level = mix(from.D, goal.D, k); draw();
  };
  read(); go(0);
  morph = animate(0, 1, { type: 'spring', bounce: 0.15, visualDuration: 0.7, onUpdate: go, onComplete: () => { settle(); level = C.D; read(); kick(-goal.half[N] * 0.5, 0.12); wake(); } });
} else { read(); draw(); }
