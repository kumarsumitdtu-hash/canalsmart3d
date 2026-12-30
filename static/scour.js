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
  const speed = (at(h * 0.999) - at(h * 1.001)) / (0.002 * h);                          // of a small bed change (m/s)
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
