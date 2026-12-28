"""The 3D animation (static/physics.js) against theory."""
import json
import math
import os
import shutil
import subprocess
import sys

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import hydraulics as h  # noqa: E402
import viz_three  # noqa: E402

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
HEAD = """
import { makeModel } from './static/hydro.js';
import * as P from './static/physics.js';
const c = JSON.parse(process.argv[1]), m = makeModel(c), st = m.state(0, 0, c.Q);
const say = (o) => console.log(JSON.stringify(o));
"""


def node(script, des):
    out = subprocess.run(["node", "--input-type=module", "-e", HEAD + script, json.dumps(viz_three.scene_data(des))],
                         cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return json.loads(out)


FLOW = """
const f = P.makeCanalFlow({ model: m, S: c.S, length: 225, maxDepth: 3 * (c.D + c.freeboard) });
f.setBed(0, c.n); f.setGate(c.Q * 0.5, true);
"""


@pytest.mark.parametrize("des", [h.lacey(10, 1.0), h.lined_design(10, 1 / 5000, 0.016, "triangular"),
                                 h.rect_design(10, 1 / 5000, 0.015, 6.0)], ids=["lacey", "triangular", "rect"])
def test_gate_wave_settles_at_normal_depth_and_conserves_water(des):
    r = node(FLOW + """
let inflow = 0, out = 0; const v0 = f.volume(), half = f.levelAt(100); f.setGate(c.Q);
let t = 0; while (!f.isSettled() && t < 7200) { const o = f.outflow(); f.step(0.05); inflow += c.Q * 0.05; out += o * 0.05; t += 0.05; if (t > 60 && t < 60.05) globalThis.mid = [f.volume() - v0, inflow - out]; }
say({ half, wl: f.levelAt(100), t, mid });""", des)
    assert r["wl"] == pytest.approx(des.D, rel=0.005)
    assert r["half"] == pytest.approx(h.normal_depth(des.section, des.Q / 2, des.n, des.S), rel=0.005)
    assert r["mid"][0] == pytest.approx(r["mid"][1], rel=0.02)
    assert r["t"] < 7000


def test_gate_wave_travels_at_v_plus_c():
    des = h.rect_design(10, 1 / 5000, 0.015, 6.0)
    r = node("""
const f = P.makeCanalFlow({ model: m, S: c.S, length: 400, cells: 400, maxDepth: 5 });
f.setBed(0, c.n); f.setGate(c.Q, true); const y0 = f.levelAt(0); f.setGate(c.Q * 1.05);
const hit = {}; const peak = {};
for (let t = 0; t < 60; t += 0.05) { f.step(0.05); for (const s of [40, 140]) if (!hit[s] && f.levelAt(s) - y0 > 0.004) hit[s] = t; }
say({ speed: 100 / (hit[140] - hit[40]) });""", des)
    assert r["speed"] == pytest.approx(des.V + math.sqrt(9.81 * des.D), rel=0.06)


def test_velocity_field_mean_is_v_and_surface_is_faster():
    r = node("""
const v = P.velocityField(m, { wl: st.wl, silt: 0, V: st.V, R: st.R, S: c.S });
let q = 0, a = 0; for (let j = 0; j < 60; j++) { const z = st.wl * (j + .5) / 60, w = m.half(z);
  for (let i = 0; i < 60; i++) { q += w * v.u(w * (i + .5) / 60, z); a += w; } }
say({ mean: q / a, V: st.V, ratio: st.V / v.max, bank: v.surface(m.half(st.wl) * 0.98), max: v.max, z0: v.z0 });""", h.lacey(10, 1.0))
    assert r["mean"] == pytest.approx(r["V"], rel=0.02)
    assert 0.75 < r["ratio"] < 0.92              # the usual float coefficient is 0.85
    assert r["bank"] < 0.75 * r["max"]
    assert 1e-5 < r["z0"] < 0.02


def test_grains_follow_the_rouse_profile():
    r = node("""
const H = 1.2, us = 0.05, ws = 0.8 * P.KAPPA * us; const z = Array.from({ length: 3000 }, () => H * (0.05 + 0.9 * Math.random()));
let lo = 0, hi = 0;
for (let t = 0; t < 1600; t++) for (let i = 0; i < z.length; i++) { z[i] = P.grainStep(z[i], H, ws, us, 0.1);
  if (t > 600) { if (z[i] > 0.2 * H && z[i] < 0.3 * H) lo++; else if (z[i] > 0.6 * H && z[i] < 0.7 * H) hi++; } }
say({ ratio: hi / lo, ws: P.fallVelocity(0.32) });""", h.lacey(10, 1.0))
    rouse = lambda y: ((1 - y) / y) ** 0.8  # noqa: E731
    mean = lambda a: sum(rouse(a + 0.1 * (i + 0.5) / 20) for i in range(20))  # noqa: E731
    assert r["ratio"] == pytest.approx(mean(0.6) / mean(0.2), rel=0.1)
    assert r["ws"] == pytest.approx(h.settling_velocity(0.32), rel=1e-6)


def test_float_rides_half_submerged_at_the_surface_speed():
    r = node("""
const b = P.makeFloat(0.16); b.release(0, 2.5); let low = 9;
for (let t = 0; t < 40; t += 0.02) { b.step(0.02, 1.2, 0.7); low = Math.min(low, b.z); }
say({ z: b.z, vs: b.vs, low });""", h.lacey(10, 1.0))
    assert r["z"] == pytest.approx(1.2, abs=0.003)
    assert r["vs"] == pytest.approx(0.7, rel=0.05)
    assert r["low"] < 1.1                         # it plunges before it settles


def test_water_optics_match_the_sources_and_darken_with_silt():
    """Pure water keeps Pope and Fry's order (red fades first); silt cuts visibility and turns the water brown."""
    clean, light, heavy = node("""
      const one = (c) => { const o = P.waterOptics(c); return [...o.kd, ...o.albedo]; };
      console.log(JSON.stringify([one(0), one(28), one(500)]));""", h.lacey(10, 1.0))
    assert clean[0] == pytest.approx(0.325, abs=0.02) and clean[0] > clean[1]            # 1/m at 650 nm
    assert clean[3:] == [0, 0, 0]                                                        # nothing in it, nothing sent back
    assert all(h > l > c for h, l, c in zip(heavy[:3], light[:3], clean[:3]))
    assert heavy[3] > heavy[4] > heavy[5] > 0                                            # red > green > blue: brown
    assert max(heavy[3:]) < 1


@pytest.mark.parametrize("wind", [0, 2, 8])
def test_ripples_have_the_slope_variance_of_cox_and_munk(wind):
    out = node(f"""
      const want = P.slopeVariance({wind}), r = P.makeRipples(26, 0.6, want); let got = 0;
      for (let i = 0; i < 200000; i++) {{ const s = Math.random() * 4000, y = Math.random() * 4000; let sx = 0, sy = 0;
        for (const w of r) {{ const c = w.slope * Math.cos(w.kx * s + w.ky * y + w.phase); sx += c * w.kx / w.k; sy += c * w.ky / w.k; }}
        got += sx * sx + sy * sy; }}
      console.log(JSON.stringify([want, got / 200000]));""", h.lacey(10, 1.0))
    assert out[0] == pytest.approx(0.003 + 0.00512 * wind)
    assert out[1] == pytest.approx(out[0], rel=0.03)
