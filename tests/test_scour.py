"""Bed scour in the 3D view (static/scour.js) against Garg's formulas and a sediment balance."""
import json
import os
import shutil
import subprocess
import sys

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import hydraulics as h  # noqa: E402

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
SCRIPT = """
import { scourSetup, runScour } from './static/scour.js';
let raw = ''; for await (const c of process.stdin) raw += c;
const { flow, years, cells } = JSON.parse(raw), set = scourSetup(flow), run = runScour(set, years, cells);
console.log(JSON.stringify({ shear: set.shear, full: set.full, deepest: set.deepest, inflow: set.inflow, dx: run.dx, out: set.at(set.h),
  shots: run.shots.map((s) => [...s.down]), last: [...run.shots.at(-1).depth] }));
"""


def run(des=None, d_mm=0.32, bring=0, years=2, cells=400):
    des = des or h.lacey(10, 1.0)
    R = des.section.props(des.D)[2]
    flow = dict(h=des.D, V=des.V, R=R, n=des.n, S=des.S, dMm=d_mm, bring=bring)
    out = subprocess.run(["node", "--input-type=module", "-e", SCRIPT], input=json.dumps(dict(flow=flow, years=years, cells=cells)),
                         cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return des, R, json.loads(out)


def at(r, s):
    v, x = r["shots"][-1], s / r["dx"] - 0.5
    i = int(x)
    return v[i] + (v[i + 1] - v[i]) * (x - i)


def test_bed_load_is_garg_eq_4_51():
    des, R, r = run()
    shear = 9810 * R * des.S
    grain_n = (0.32e-3) ** (1 / 6) / 24
    assert r["full"] == pytest.approx(0.417 * (shear * (grain_n / des.n) ** 1.5 - 0.687 * 0.32) ** 1.5, rel=1e-6)
    assert r["full"] == pytest.approx(0.133, abs=0.002)


def test_no_scour_when_the_water_brings_its_full_load_or_the_grains_are_heavy():
    assert max(run(bring=100)[2]["shots"][-1]) < 1e-6
    assert max(run(d_mm=30)[2]["shots"][-1]) == 0


@pytest.mark.parametrize("bring", [0, 50])
def test_what_leaves_the_bed_leaves_the_canal(bring):
    r = run(bring=bring, years=2)[2]
    lost = sum(r["shots"][-1]) * r["dx"]
    assert lost == pytest.approx((r["out"] - r["inflow"]) * 2 * 365.25 * 86400, rel=0.02)


def test_scour_ends_at_the_depth_that_carries_only_what_comes_in():
    r = run(bring=50, years=10)[2]
    assert r["last"][0] - 1.2 == pytest.approx(r["deepest"], rel=0.05)
    clear = run(bring=0)[2]
    assert clear["deepest"] > r["deepest"] > 0


def test_scour_grows_with_time_and_fades_downstream():
    r = run(years=3)[2]
    head = [s[0] for s in r["shots"]]
    assert all(b >= a - 1e-9 for a, b in zip(head, head[1:]))
    last = r["shots"][-1]
    assert all(b <= a + 1e-6 for a, b in zip(last, last[1:])) and last[-1] < 0.01


def test_grid_is_fine_enough():
    a, b = run(years=2)[2], run(years=2, cells=1200)[2]
    for s in (100, 500, 1500, 3000):
        assert at(a, s) == pytest.approx(at(b, s), abs=0.03)


ACROSS = """
import { scourSetup, makeAcross } from './static/scour.js';
let raw = ''; for await (const c of process.stdin) raw += c;
const { flow, half, average } = JSON.parse(raw), a = makeAcross(scourSetup(flow), half);
console.log(JSON.stringify({ lat: a.lat, depth: a.at(average) }));
"""


@pytest.mark.parametrize("half, average", [(6.17, 0.05), (6.17, 0.8), (1.0, 0.05), (30.0, 1.0)])
def test_scour_across_the_bed(half, average):
    des = h.lacey(10, 1.0)
    flow = dict(h=des.D, V=des.V, R=des.section.props(des.D)[2], n=des.n, S=des.S, dMm=0.32, bring=0)
    r = json.loads(subprocess.run(["node", "--input-type=module", "-e", ACROSS], input=json.dumps(dict(flow=flow, half=half, average=average)),
                                  cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    y, d = r["lat"], r["depth"]
    steps = list(zip(y, y[1:], d, d[1:]))
    assert sum((a + b) / 2 * (q - p) for p, q, a, b in steps) / half == pytest.approx(average, rel=1e-3)    # same volume as the balance
    assert all(b <= a + 1e-9 for _, _, a, b in steps) and d[0] > average and d[-1] == pytest.approx(0, abs=1e-6)
    assert max((a - b) / (q - p) for p, q, a, b in steps) < 0.5774 * 1.06                                   # sand does not stand steeper


def test_bed_load_against_newtons_flume():
    # Newton (1951), 0.69 mm sand, clear water: transport before the feed stopped, 1e-5 m3/s per m (Sarda et al. 2010, Table 2)
    for depth, V, S, measured in [(0.041, 0.45, 0.00416, 0.62), (0.040, 0.47, 0.0061, 1.283)]:
        n = depth ** (2 / 3) * S ** 0.5 / V
        flow = dict(h=depth, V=V, R=depth, n=n, S=S, dMm=0.69, bring=0)
        out = subprocess.run(["node", "--input-type=module", "-e", SCRIPT], input=json.dumps(dict(flow=flow, years=0, cells=10)),
                             cwd=ROOT, capture_output=True, text=True, check=True).stdout
        assert json.loads(out)["full"] / 9.81 / 2650 * 1e5 == pytest.approx(measured, rel=0.25)
