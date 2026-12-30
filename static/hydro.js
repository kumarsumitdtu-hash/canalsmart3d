// Same uniform-flow model as hydraulics.py, so the 3D view can answer without a
// round trip to the server. tests/test_live_model.py checks both against each other.

export function interp(v, xs, ys) {
  if (v <= xs[0]) return ys[0];
  const n = xs.length;
  if (v >= xs[n - 1]) return ys[n - 1];
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= v) lo = m; else hi = m; }
  return ys[lo] + (ys[hi] - ys[lo]) * (v - xs[lo]) / (xs[hi] - xs[lo]);
}

// The range of n shown by the box, clean to dense weeds: only these values, both ends included, are accepted.
export const weedsLimits = (t) => [t.rows[0].n, t.rows[t.rows.length - 1].n];
export const inWeedsRange = (n, t) => { const [lo, hi] = weedsLimits(t); return n >= lo && n <= hi; };

// The condition of IS 7112 Table 3 nearest to n, as iscodes.weeds_for. t: { rows: [{ name, n, row }], range }
export function weedsFor(n, t) {
  if (n < t.range[0]) return 'Smoother than any earth canal in IS 7112 Table 3.';
  if (n > t.range[1]) return 'Rougher than dense weeds as high as the flow in IS 7112 Table 3.';
  const gap = (w) => Math.abs(Math.log(n / w.n)), w = t.rows.reduce((a, b) => (gap(b) < gap(a) ? b : a));
  return `Nearest in IS 7112 Table 3, row ${w.row}: ${w.name[0].toLowerCase()}${w.name.slice(1)} (n = ${w.n.toFixed(3)}).`;
}

// c: { secY, secX, D, S, n, Q, freeboard, V, m }
export function makeModel(c) {
  const half = (h) => interp(h, c.secY, c.secX);

  function props(wl, silt) {
    if (wl <= silt) return { A: 0, P: 0, R: 0 };
    const N = 240, dy = (wl - silt) / N;
    let A = 0, side = 0, x0 = half(silt);
    const bottom = 2 * x0;
    for (let i = 1; i <= N; i++) {
      const x1 = half(silt + i * dy);
      A += (x0 + x1) * dy;
      side += Math.hypot(x1 - x0, dy);
      x0 = x1;
    }
    const P = 2 * side + bottom;
    return { A, P, R: A / P };
  }

  const discharge = (wl, silt, n) => {
    const { A, R } = props(wl, silt);
    return A <= 0 ? 0 : A / n * Math.pow(R, 2 / 3) * Math.sqrt(c.S);
  };

  function normalDepth(Q, silt, n) {
    let lo = silt + 1e-4, hi = c.secY[c.secY.length - 1] - 0.01;
    if (discharge(hi, silt, n) < Q) return Infinity;
    for (let i = 0; i < 40; i++) {
      const mid = 0.5 * (lo + hi);
      if (discharge(mid, silt, n) > Q) hi = mid; else lo = mid;
    }
    return 0.5 * (lo + hi);
  }

  function state(silt, nIncPct, Q, nUser = null) {
    const n = (nUser || c.n) * (1 + nIncPct / 100), bank = c.D + c.freeboard;
    const capacity = discharge(c.D, silt, n), wl = normalDepth(Q, silt, n);
    const flow = Number.isFinite(wl) ? props(wl, silt) : { A: NaN, P: NaN, R: NaN };
    const V = Q / flow.A;
    return {
      silt, n, Q, capacity, capacityPct: 100 * capacity / c.Q, wl, bank, V, R: flow.R,
      freeboardLeft: bank - wl, overtopping: wl > bank,
      v0ratio: c.m ? V / (0.55 * c.m * Math.pow(wl - silt, 0.64)) : null,
    };
  }

  function siltVolumePerKm(silt) {
    return silt > 0 ? props(silt, 0).A * 1000 : 0;
  }

  return { half, props, discharge, normalDepth, state, siltVolumePerKm };
}

// Water released at which the clean canal is full to the bank top, as % of the design discharge.
export const bankFullPct = (model, c) => 100 * model.discharge(c.D + c.freeboard, 0, c.n) / c.Q;

// What the panel says about the water released. It follows the water level first, then the speed and the capacity.
// s: result of state(). Levels: ok (inside the design section), high (in the freeboard), warn, bad (over the bank).
export function flowStatus(s, c, lowCapacity) {
  const cure = s.silt ? 'Remove silt' : s.n > c.n ? 'Clear the weeds' : 'Raise the bank';
  if (s.overtopping) return ['bad', `Water is over the bank. ${cure} or release less water.`];
  const slow = s.v0ratio !== null && s.v0ratio < 0.9, fast = s.v0ratio !== null && s.v0ratio > 1.1;
  const speed = slow ? 'slower than Kennedy’s critical velocity, so more silt will settle.'
    : fast ? 'faster than Kennedy’s critical velocity, so the bed tends to scour.' : '';
  const also = speed && ` It is also ${speed}`;
  if (s.freeboardLeft < 0.5 * c.freeboard) return ['warn', `Water is above the design level. Less than half the freeboard is left.${also}`];
  if (s.wl > c.D + 0.01) return ['high', `Water is above the design level and is using the freeboard.${also}`];     // 1 cm: rounding of the design depth
  if (speed) return ['warn', speed[0].toUpperCase() + speed.slice(1)];
  if (s.capacityPct < lowCapacity) return ['warn', `Capacity is below ${lowCapacity}% of design.`];
  return ['ok', 'The canal carries this flow inside its design section.'];
}
