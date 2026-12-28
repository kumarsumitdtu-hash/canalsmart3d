// Physics behind the moving parts of the 3D view. No drawing here, so Node can test it.
// tests/test_physics.py checks each part against theory.
import { interp } from './hydro.js';

export const G = 9.81, KAPPA = 0.41;
const NU = 1.0e-6, SG = 2.65, RHO = 1000, SURFACE_TENSION = 0.073;

// ------------------------------------------------------- unsteady flow ----
// Saint-Venant equations for a prismatic canal, finite volumes with HLL fluxes:
//   dA/dt + dQ/ds = 0
//   dQ/dt + d(Q^2/A + g I1)/ds = g A (S0 - Sf),   Sf from Manning
// A gate at s = 0 sets the inflow; the far end follows the normal-depth rating.
export function makeCanalFlow({ model, S, length, cells = 56, maxDepth }) {
  const ds = length / cells, NT = 500;
  const A = new Float64Array(cells), Q = new Float64Array(cells), level = new Float64Array(cells);
  const FA = new Float64Array(cells + 1), FQ = new Float64Array(cells + 1);
  const tH = new Float64Array(NT + 1), tA = new Float64Array(NT + 1), tR = new Float64Array(NT + 1), tI = new Float64Array(NT + 1), tT = new Float64Array(NT + 1);
  let silt = 0, n = 0.02, qIn = 0, settled = true;

  function tables() {
    const dh = maxDepth / NT;
    let P = 2 * model.half(silt), x0 = P / 2;
    tT[0] = P; tH[0] = tA[0] = tR[0] = tI[0] = 0;
    for (let i = 1; i <= NT; i++) {
      const x1 = model.half(silt + i * dh);
      tH[i] = i * dh; tT[i] = 2 * x1;
      tA[i] = tA[i - 1] + (x0 + x1) * dh;
      P += 2 * Math.hypot(x1 - x0, dh);
      tR[i] = tA[i] / P;
      tI[i] = tI[i - 1] + 0.5 * (tA[i] + tA[i - 1]) * dh;    // first moment of area, dI1/dh = A
      x0 = x1;
    }
  }
  const depth = (a) => interp(a, tA, tH);
  const wave = (a) => Math.sqrt(G * a / Math.max(0.05, interp(a, tA, tT)));
  const normalQ = (a) => a / n * Math.pow(interp(a, tA, tR), 2 / 3) * Math.sqrt(S);
  function steadyArea(q) {
    let lo = 0, hi = tA[NT];
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (normalQ(m) < q) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function settle() {
    A.fill(steadyArea(qIn)); Q.fill(qIn); level.fill(silt + depth(A[0])); settled = true;
  }

  // Silt and roughness change over months, so the water is always settled for them.
  function setBed(s, manningN) {
    if (s === silt && manningN === n && tA[NT] > 0) return;
    silt = s; n = manningN; tables(); settle();
  }
  function setGate(q, instant = false) {
    if (q === qIn && !instant) return;
    qIn = q; settled = false;
    if (instant) settle();
  }

  function substep(dt) {
    for (let i = 1; i < cells; i++) {
      const aL = A[i - 1], aR = A[i], qL = Q[i - 1], qR = Q[i], uL = qL / aL, uR = qR / aR, cL = wave(aL), cR = wave(aR);
      const sL = Math.min(uL - cL, uR - cR, 0), sR = Math.max(uL + cL, uR + cR, 0);
      const mL = qL * uL + G * interp(aL, tA, tI), mR = qR * uR + G * interp(aR, tA, tI);
      FA[i] = (sR * qL - sL * qR + sL * sR * (aR - aL)) / (sR - sL);
      FQ[i] = (sR * mL - sL * mR + sL * sR * (qR - qL)) / (sR - sL);
    }
    FA[0] = qIn; FQ[0] = qIn * qIn / A[0] + G * interp(A[0], tA, tI);
    const aE = A[cells - 1], qE = normalQ(aE);
    FA[cells] = qE; FQ[cells] = qE * qE / aE + G * interp(aE, tA, tI);
    for (let i = 0; i < cells; i++) {
      A[i] = Math.max(1e-3, A[i] - dt / ds * (FA[i + 1] - FA[i]));
      const q = Q[i] - dt / ds * (FQ[i + 1] - FQ[i]) + dt * G * A[i] * S;
      const R = Math.max(1e-3, interp(A[i], tA, tR));
      Q[i] = q / (1 + dt * G * n * n * Math.abs(Q[i]) / (A[i] * Math.pow(R, 4 / 3)));    // friction, implicit
    }
  }
  function step(time) {
    if (settled) return;
    let left = time, guard = 0;
    while (left > 1e-9 && guard++ < 200) {
      let fastest = 0.1;
      for (let i = 0; i < cells; i++) fastest = Math.max(fastest, Math.abs(Q[i] / A[i]) + wave(A[i]));
      const dt = Math.min(left, 0.8 * ds / fastest);
      substep(dt); left -= dt;
    }
    const target = silt + depth(steadyArea(qIn));
    let off = 0;
    for (let i = 0; i < cells; i++) { level[i] = silt + depth(A[i]); off = Math.max(off, Math.abs(level[i] - target)); }
    if (!(off < 1e3) || off < 0.008) settle();
  }
  const at = (arr, s) => {
    const x = Math.max(0, Math.min(cells - 1.001, s / ds - 0.5)), i = Math.floor(x), f = x - i;
    return arr[i] + (arr[i + 1] - arr[i]) * f;
  };
  return {
    setBed, setGate, step, isSettled: () => settled,
    levelAt: (s) => at(level, s), velocityAt: (s) => at(Q, s) / at(A, s),
    volume: () => A.reduce((t, a) => t + a * ds, 0), outflow: () => normalQ(A[cells - 1]),
  };
}

// ---------------------------------------------------- velocity in the section ----
// Log law of the wall, u = (u*/k) ln(d/z0), with d the distance to the nearest wetted
// boundary. z0 is not chosen: it is the value that makes the section mean equal V.
export function velocityField(model, { wl, silt, V, R, S }) {
  const uStar = Math.sqrt(G * R * S), M = 28, wall = [[0, silt]];
  for (let i = 0; i <= M; i++) { const y = silt + (wl - silt) * i / M; wall.push([model.half(y), y]); }
  function distance(lat, z) {
    const x = Math.abs(lat); let best = Infinity;
    for (let i = 1; i < wall.length; i++) {
      const [ax, ay] = wall[i - 1], bx = wall[i][0] - ax, by = wall[i][1] - ay, len = bx * bx + by * by;
      const t = len > 0 ? Math.max(0, Math.min(1, ((x - ax) * bx + (z - ay) * by) / len)) : 0;
      best = Math.min(best, Math.hypot(x - ax - t * bx, z - ay - t * by));
    }
    return best;
  }
  let sum = 0, area = 0;
  for (let j = 0; j < 24; j++) {
    const z = silt + (wl - silt) * (j + 0.5) / 24, half = model.half(z);
    for (let i = 0; i < 24; i++) { sum += half * Math.log(Math.max(1e-6, distance(half * (i + 0.5) / 24, z))); area += half; }
  }
  const lnZ0 = sum / area - KAPPA * V / uStar;
  const u = (lat, z) => Math.max(0, uStar / KAPPA * (Math.log(Math.max(1e-9, distance(lat, z))) - lnZ0));
  return { u, uStar, z0: Math.exp(lnZ0), surface: (lat) => u(lat, wl), max: u(0, wl) };
}

// ------------------------------------------------------- suspended grains ----
export function fallVelocity(dMm) {              // Ferguson and Church (2004), as in hydraulics.py
  const d = dMm / 1000, r = SG - 1;
  return r * G * d * d / (18 * NU + Math.sqrt(0.75 * r * G * d ** 3));
}
let spare = null;
export function gauss() {
  if (spare !== null) { const v = spare; spare = null; return v; }
  const r = Math.sqrt(-2 * Math.log(1 - Math.random())), a = 2 * Math.PI * Math.random();
  spare = r * Math.sin(a); return r * Math.cos(a);
}
// One random-walk step of a grain's height z above the bed in water of depth h. It settles at ws
// and is mixed by eddies, e(z) = k u* z (1 - z/h) (Visser 1997 scheme). In time this gives the Rouse profile.
export function grainStep(z, h, ws, uStar, dt) {
  const floor = 0.03 * h, top = 0.995 * h, e = (y) => KAPPA * uStar * Math.max(0, y * (1 - y / h));
  const slope = KAPPA * uStar * (1 - 2 * z / h);
  let next = z + (slope - ws) * dt + gauss() * Math.sqrt(2 * dt * e(Math.max(floor, Math.min(top, z + 0.5 * slope * dt))));
  if (next < floor) next = 2 * floor - next;
  if (next > top) next = 2 * top - next;
  return Math.max(floor, Math.min(top, next));
}

// ---------------------------------------------------------- surface ripples ----
// Each ripple obeys the gravity-capillary dispersion relation and is carried by the current.
export const waveSpeedRad = (k, depth) => Math.sqrt((G * k + SURFACE_TENSION / RHO * k ** 3) * Math.tanh(k * depth));
// Together their slopes have the variance asked for, half the sum of the squared slopes.
export function makeRipples(count, windAngle = 0.6, variance = 0.0066) {
  const list = Array.from({ length: count }, (_, i) => {
    const wavelength = 0.10 * Math.pow(2.8 / 0.10, i / (count - 1)), k = 2 * Math.PI / wavelength;
    const angle = windAngle + ((i * 0.618034) % 1 - 0.5) * 2.4;       // spread about the wind
    return { k, kx: k * Math.cos(angle), ky: k * Math.sin(angle), slope: Math.pow(Math.cos((angle - windAngle) / 2), 2), phase: i * 2.399, t: 0 };
  });
  const k = Math.sqrt(variance / list.reduce((t, r) => t + r.slope * r.slope / 2, 0));
  for (const r of list) r.slope *= k;
  return list;
}
export function advanceRipples(list, dt, depth, current) {
  for (const r of list) r.phase = (r.phase - dt * (waveSpeedRad(r.k, depth) + r.kx * current)) % (2 * Math.PI);
}
export const rippleHeight = (list, s, lat) => list.reduce((t, r) => t + r.slope / r.k * Math.sin(r.kx * s + r.ky * lat + r.phase), 0);

// ----------------------------------------------------------- floating ball ----
// Newton's second law for a ball half as dense as water: weight, buoyancy of the submerged
// cap, quadratic drag, the added mass of the water it moves, and damping by the waves it makes.
export function makeFloat(radius, density = 0.5) {
  const vol = 4 / 3 * Math.PI * radius ** 3, area = Math.PI * radius ** 2, CD = 1.0;
  const b = { s: 0, z: 0, vs: 0, vz: 0, afloat: false };
  b.release = (s, z) => Object.assign(b, { s, z, vs: 0, vz: 0, afloat: false });
  b.step = (time, surface, current) => {
    for (let left = time; left > 1e-9;) {
      const dt = Math.min(left, 0.004); left -= dt;
      const d = Math.max(0, Math.min(2 * radius, surface - (b.z - radius))), wet = Math.PI * d * d * (3 * radius - d) / 3 / vol;
      const mass = density + 0.5 * wet, drag = 0.5 * CD * area / vol * wet;       // per unit water mass
      const az = (G * (wet - density) - drag * Math.abs(b.vz) * b.vz - 3 * wet * b.vz) / mass;
      const rel = current - b.vs, as = (drag * Math.abs(rel) + wet) * rel / mass;
      b.vz += az * dt; b.z += b.vz * dt; b.vs += as * dt; b.s += b.vs * dt;
      if (wet > 0) b.afloat = true;
    }
  };
  return b;
}

// ------------------------------------------------------------ light in water ----
// Colour and murkiness of water carrying silt, for red, green and blue (650, 550, 450 nm).
// Pure water absorbs as measured by Pope and Fry (1997). Silt scatters 0.51 m2/g (Babin et al. 2003, JGR);
// its absorption, the 2% of light it sends back and the dissolved matter are typical values we assume.
const WAVE = [650, 550, 450], A_WATER = [0.325, 0.0565, 0.00922];                       // nm, 1/m
export function waterOptics(silt) {                 // g/m3 (same as mg/l)
  const albedo = [], kd = [];
  WAVE.forEach((nm, i) => {
    const a = A_WATER[i] + 0.041 * silt * Math.exp(-0.0123 * (nm - 443)) + 0.2 * Math.exp(-0.015 * (nm - 440)), b = 0.51 * silt, back = 0.02 * b;
    albedo.push(0.33 * back / (a + back) * 0.54 * Math.PI / 1.5);                     // Morel and Prieur (1977), then out through the surface
    kd.push(Math.sqrt(a * a + 0.256 * a * b));                                        // Kirk (1984): fading of daylight with depth
  });
  return { albedo, kd };
}
// Total slope variance that wind gives a clean water surface (Cox and Munk 1954), wind in m/s.
export const slopeVariance = (wind) => 0.003 + 0.00512 * wind;
