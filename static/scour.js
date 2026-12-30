// How far the bed of an unlined canal goes down when the water brings less silt than it can carry.
// No drawing here, so Node can test it: tests/test_scour.py.
//   transport   Garg eq 4.51 (Meyer-Peter), critical shear Garg eq 4.45, grain roughness n' = d^(1/6)/24 (Garg p. 133)
//   bed         sediment balance: bed lowered = (silt out - silt in) / (length x solid share)
//   water       backwater curve over the changed bed, held far downstream at the normal depth
// Per metre of width of a wide canal. One grain size, no clay, no bank slips. An estimate, not a forecast.
export const POROSITY = 0.4, YEAR = 365.25 * 86400, BRING_FULL = 100;
const G = 9.81, GRAIN = 2650, CELLS = 400, SHOTS_PER_YEAR = 12;

export const criticalShear = (dMm) => 0.687 * dMm;                                      // N/m2
export const bedLoad = (grip, dMm) => 0.417 * Math.pow(Math.max(0, grip - criticalShear(dMm)), 1.5);   // N/s per m

// flow: { h, V, R, n } on the clean design bed; S bed slope; bring: % of the load it can carry that the water brings
export function scourSetup({ h, V, R, n, S, dMm, bring }) {
  const shear = 1000 * G * R * S, grip = shear * Math.pow(Math.pow(dMm / 1000, 1 / 6) / 24 / n, 1.5);
  const full = bedLoad(grip, dMm), solid = 1 / (G * GRAIN * (1 - POROSITY));            // N/s to m3/s of bed
  const inflow = full * bring / 100;
  // Same discharge in deeper water: friction slope ~ h^(-10/3), so shear ~ h^(-7/3).
  const at = (depth) => solid * bedLoad(grip * Math.pow(depth / h, -7 / 3), dMm);
  // Depth at which the water can carry only what it brings: scour stops there.
  const need = criticalShear(dMm) + Math.pow(inflow / 0.417, 2 / 3);
  const deepest = full > 0 ? Math.max(0, h * (Math.pow(grip / need, 3 / 7) - 1)) : 0;
  return { h, S, q: V * h, shear, grip, full, inflow: solid * inflow, at, deepest, dMm };
}

export function runScour(set, years, cells = CELLS) {
  const { h, S, q, at, inflow } = set, shots = Math.round(years * SHOTS_PER_YEAR);
  const speed = (at(h * 0.999) - at(h * 1.001)) / (0.002 * h) / Math.max(0.2, 1 - q * q / (G * h ** 3));     // of a small bed change (m/s)
  const length = Math.max(5000, 1.6 * speed * years * YEAR), dx = length / cells;
  const down = new Float64Array(cells), depth = new Float64Array(cells).fill(h), out = [];
  const keep = () => out.push({ down: Float64Array.from(down), depth: Float64Array.from(depth) });
  keep();
  if (!(set.deepest > 1e-4)) { for (let i = 0; i < shots; i++) keep(); return { dx, length, shots: out }; }
  function water() {
    let y = h;
    for (let i = cells - 1; i >= 0; i--) {                                               // upstream from the undisturbed end
      const next = i === cells - 1 ? 0 : down[i + 1], slope = S + (next - down[i]) / dx;
      const change = (d) => (slope - S * Math.pow(d / h, -10 / 3)) / (1 - q * q / (G * d ** 3));
      const guess = y - dx * change(y);
      y = Math.max(0.5 * h, y - 0.5 * dx * (change(y) + change(Math.max(0.5 * h, guess))));
      depth[i] = y;
    }
  }
  const month = YEAR / SHOTS_PER_YEAR, parts = Math.max(1, Math.ceil(month * speed / (0.6 * dx))), dt = month / parts;
  for (let m = 0; m < shots; m++) {
    for (let p = 0; p < parts; p++) {
      water();
      let before = inflow;
      for (let i = 0; i < cells; i++) { const load = at(depth[i]); down[i] += dt / dx * (load - before); before = load; }
    }
    water(); keep();
  }
  return { dx, length, shots: out };
}

// Values at a distance (m) from the head.
export function along(run, shot, s, key = 'down') {
  const v = run.shots[Math.min(shot, run.shots.length - 1)][key], x = Math.max(0, Math.min(v.length - 1.001, s / run.dx - 0.5)), i = Math.floor(x);
  return v[i] + (v[i + 1] - v[i]) * (x - i);
}

// ---- across the bed: most in the middle, least at the foot of the banks ----
// Shear across a flat bed with the banks holding the water back, Shiono and Knight (1991) with their usual
// eddy viscosity 0.07: share = 1 - cosh(k y)/cosh(k b). Sand also slides back if the pit is steeper than its
// angle of repose. The average over the width stays the value of the sediment balance.
export const NODES = 24, REPOSE = Math.tan(30 * Math.PI / 180);                         // 30 degrees: assumed
export function makeAcross({ h, q, shear, grip, dMm }, half) {
  const k = Math.sqrt(2 / 0.07) * Math.pow(shear / 1000 / (q / h) ** 2, 0.25) / h;
  const lat = Array.from({ length: NODES + 1 }, (_, i) => half * Math.sin(Math.PI / 2 * i / NODES));      // middle to foot, closer near the foot
  const share = (y) => 1 - (Math.exp(k * (y - half)) + Math.exp(-k * (y + half))) / (1 + Math.exp(-2 * k * half));
  const load = lat.map((y) => bedLoad(grip * share(y), dMm) / (bedLoad(grip * share(0), dMm) || 1));
  const mean = (d) => { let a = 0; for (let i = 0; i < NODES; i++) a += (d[i] + d[i + 1]) / 2 * (lat[i + 1] - lat[i]); return a / half; };
  const cut = (c) => {
    const d = load.map((v) => c * v);
    for (let i = NODES - 1; i >= 0; i--) d[i] = Math.min(d[i], d[i + 1] + REPOSE * (lat[i + 1] - lat[i]));   // from the foot inwards
    return d;
  };
  const steepest = mean(cut(1e9));
  return { lat, share, at(average) {                                                     // depths at lat for this average
    if (!(average > 0)) return lat.map(() => 0);
    if (average >= 0.98 * steepest) return cut(1e9).map((d) => d * average / steepest);  // a narrow, deep pit: the banks would slip in
    let lo = 0, hi = average;
    while (mean(cut(hi)) < average) hi *= 2;
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (mean(cut(m)) < average) lo = m; else hi = m; }
    return cut(hi);
  } };
}
