"""The browser model (static/hydro.js) must agree with hydraulics.py."""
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
import iscodes  # noqa: E402
import viz_three  # noqa: E402

SCRIPT = """
import { makeModel } from './static/hydro.js';
let raw = ''; for await (const c of process.stdin) raw += c;
console.log(JSON.stringify(JSON.parse(raw).map(({ c, silt, nInc, nUser }) => {
  const m = makeModel(c), s = m.state(silt, nInc, c.Q, nUser);
  return { capacity: s.capacity, wl: Number.isFinite(s.wl) ? s.wl : null, V: s.V, vol: m.siltVolumePerKm(silt) };
})));
"""


@pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
def test_browser_model_matches_python():
    designs = [h.lacey(10, 1.0), h.kennedy_given_slope(50, 1 / 4000, 1.1, 0.023),
               h.lined_design(10, 1 / 5000, 0.016, "triangular"), h.lined_design(10, 1 / 5000, 0.016, "trapezoidal"),
               h.rect_design(10, 1 / 5000, 0.015, 6.0)]
    cases = [(d, frac * d.D, n_inc, n_w) for d in designs for frac in (0, 0.2, 0.6) for n_inc, n_w in ((0, None), (40, None), (0, 0.027), (10, 0.08))]
    payload = [dict(c=viz_three.scene_data(d), silt=s, nInc=n, nUser=w) for d, s, n, w in cases]
    out = subprocess.run(["node", "--input-type=module", "-e", SCRIPT], input=json.dumps(payload), cwd=ROOT,
                         capture_output=True, text=True, check=True).stdout
    for (d, s, n, w), js in zip(cases, json.loads(out)):
        py = h.silt_effect(d, s, n, n=w)
        assert js["capacity"] == pytest.approx(py.capacity, rel=2e-3)
        assert js["vol"] == pytest.approx(h.silt_volume_per_km(d, s), rel=2e-3, abs=1e-6)
        if math.isfinite(py.wl_same_q):
            assert js["wl"] == pytest.approx(py.wl_same_q, rel=2e-3)
            assert js["V"] == pytest.approx(py.velocity, rel=3e-3)
        else:
            assert js["wl"] is None


def test_page_has_no_unfilled_slots():
    page = viz_three.html(viz_three.scene_data(h.lacey(10, 1.0)))
    assert "/*DATA*/" not in page and "/*BUNDLE*/" not in page


@pytest.mark.parametrize("des", [h.lacey(10, 1.0), h.lined_design(10, 1 / 5000, 0.016, "triangular")])
def test_section_page_has_no_unfilled_slots(des):
    page = viz_three.section_html(des, 0.5)
    assert not any(slot in page for slot in ("/*DATA*/", "/*BUNDLE*/", "/*EDGE*/"))


def test_textures_are_served():
    """The 3D view asks for these by name, through Streamlit's static folder."""
    for name in ("grass", "soil", "earth", "road", "concrete", "brick", "stone"):
        for suffix in ("", "_n"):
            assert os.path.exists(os.path.join(ROOT, "static", "textures", f"{name}{suffix}.webp"))
    for name in ("sky", "trees", "tufts"):
        assert os.path.exists(os.path.join(ROOT, "static", "textures", f"{name}.webp"))
    with open(os.path.join(ROOT, ".streamlit", "config.toml"), encoding="utf-8") as f:
        assert "enableStaticServing = true" in f.read()


def test_scene_follows_the_chosen_canal():
    """Every lining the form offers has a look, and the ground sits where the chosen position puts it."""
    d = h.lined_design(25, 1 / 5000, 0.018, "trapezoidal", 1.5)
    looks = {name: viz_three.scene_data(d, 0.75, True, lining=name)["lining"] for name in iscodes.LININGS}
    assert set(looks.values()) == {"concrete", "brick", "stone"} and set(viz_three.LOOK) <= set(looks)
    cut, fill = (viz_three.scene_data(d, 0.75, True, position=p) for p in (iscodes.CUTTING, iscodes.FILLING))
    assert cut["ground"] == cut["bank"] == d.D + 0.75 and fill["ground"] == 0
    assert (cut["D"], cut["Q"], cut["S"]) == (d.D, d.Q, d.S)


def test_weeds_are_named_only_where_the_code_covers_the_canal():
    assert viz_three.scene_data(h.lacey(10, 1.0))["weeds"]["rows"]
    assert viz_three.scene_data(h.rect_design(10, 1 / 5000, 0.015, 6.0), lined=True)["weeds"] is None


@pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
def test_n_is_named_by_the_nearest_condition_in_python_and_browser():
    want = {0.012: "Smoother", 0.018: "clean, recently", 0.022: "clean, after", 0.026: "short grass", 0.027: "short grass",
            0.030: "grass, some", 0.035: "dense weeds (winding", 0.05: "brush", 0.08: "as high as the flow (n = 0.080)", 0.13: "Rougher"}
    code = "import { weedsFor } from './static/hydro.js'; const [t, ns] = JSON.parse(process.argv[1]); console.log(JSON.stringify(ns.map((n) => weedsFor(n, t))));"
    arg = json.dumps([viz_three.scene_data(h.lacey(10, 1.0))["weeds"], list(want)])
    out = json.loads(subprocess.run(["node", "--input-type=module", "-e", code, arg], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert out == [iscodes.weeds_for(n) for n in want]
    assert all(say in text for say, text in zip(want.values(), out))


@pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
def test_only_n_in_the_shown_range_is_accepted():
    want = {0.01: False, 0.0179: False, 0.018: True, 0.035: True, 0.08: True, 0.0801: False, 0.15: False, -1: False}
    code = "import { inWeedsRange } from './static/hydro.js'; const [t, ns] = JSON.parse(process.argv[1]); console.log(JSON.stringify(ns.map((n) => inWeedsRange(n, t))));"
    arg = json.dumps([viz_three.scene_data(h.lacey(10, 1.0))["weeds"], list(want)])
    out = json.loads(subprocess.run(["node", "--input-type=module", "-e", code, arg], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert out == list(want.values())


STATUS = """
import { bankFullPct, flowStatus, makeModel } from './static/hydro.js';
let raw = ''; for await (const c of process.stdin) raw += c;
console.log(JSON.stringify(JSON.parse(raw).map((c) => {
  const m = makeModel(c), full = bankFullPct(m, c) / 100, half = m.discharge(c.D + 0.5 * c.freeboard, 0, c.n) / c.Q;
  return [0.5, 1, (1 + half) / 2, (half + full) / 2, full * 1.03].map((q) => flowStatus(m.state(0, 0, c.Q * q), c, 80));
})));
"""


@pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
def test_message_follows_the_water_released():
    """At or below design, in the freeboard, less than half of it left, over the bank."""
    lined = [h.lined_design(19, 1 / 5000, 0.016, "trapezoidal"), h.lined_design(10, 1 / 5000, 0.016, "triangular"),
             h.rect_design(10, 1 / 5000, 0.015, 6.0)]
    payload = [viz_three.scene_data(d, 0.75, lined=True) for d in lined] + [viz_three.scene_data(h.lacey(10, 1.0), 0.75)]
    out = json.loads(subprocess.run(["node", "--input-type=module", "-e", STATUS], input=json.dumps(payload), cwd=ROOT,
                                    capture_output=True, text=True, check=True).stdout)
    for case in out[:3]:
        assert [level for level, _ in case] == ["ok", "ok", "high", "warn", "bad"]
    for case in out:                     # an unlined canal can also have a word on its speed
        assert "inside its design" not in "".join(text for _, text in case[2:])
        assert [level for level, _ in case[2:]] == ["high", "warn", "bad"]
        assert "above the design level" in case[2][1] and "Less than half" in case[3][1] and "over the bank" in case[4][1]
