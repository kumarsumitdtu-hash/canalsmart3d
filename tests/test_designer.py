"""User inputs to design: nothing is guessed when a value is missing, and the book examples come out right."""
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import designer as dz  # noqa: E402
import hydraulics as h  # noqa: E402
import iscodes  # noqa: E402

LINING, SOIL = next(iter(iscodes.LININGS)), "Sandy loam"
UNLINED = dict(surface=dz.UNLINED, Q=50.0, z=0.5, n=0.023)
LINED = dict(surface=dz.LINED, Q=50.0, inv=5000, lining=LINING, bank_soil=SOIL, z=1.5, n=0.016, thickness="75 mm")


def test_garg_4_6_4_7_4_9():
    d = dz.solve(dict(UNLINED, method=dz.BY_SLOPE, inv=4000, cvr=dz.CVR_LABEL[1.1])).des
    assert d.D == pytest.approx(2.70, rel=0.03)
    d = dz.solve(dict(UNLINED, method=dz.BY_RATIO, Q=40.0, ratio=2.5, cvr=dz.CVR_LABEL[1.0])).des
    assert (d.D, d.B) == (pytest.approx(3.34, rel=0.01), pytest.approx(8.35, rel=0.01))
    d = dz.solve(dict(UNLINED, method=dz.BY_SOIL, soil=dz.OWN_F, f_own=1.1)).des
    assert d.V == pytest.approx(0.869, rel=0.01)


@pytest.mark.parametrize("i", [
    dict(LINED, shape=dz.TRAPEZOIDAL, ratio=2.0), dict(LINED, shape=dz.TRIANGULAR),
    dict(surface=dz.RCC, Q=50.0, inv=5000, B_rect=8.0, n=0.015)])
def test_section_carries_the_discharge_asked_for(i):
    c = dz.solve(i)
    A, P, _, _ = c.des.section.props(c.des.D)
    assert h.manning_q(A, P, i["n"], 1 / i["inv"]) == pytest.approx(50.0, rel=1e-3)
    assert c.lined and c.freeboard == 0.75 and c.checks()


def test_empty_values_are_named_not_guessed():
    assert dz.missing(dict(LINED, shape=dz.TRAPEZOIDAL, Q=None, lining=None)) == ["Design discharge Q", "Lining material",
                                                                                 "B/D ratio"]
    with pytest.raises(ValueError, match="Design discharge Q, Bed soil"):
        dz.solve(dict(surface=dz.UNLINED, method=dz.BY_SOIL, z=0.5))


@pytest.mark.parametrize("i, say", [
    (dict(surface=dz.RCC, Q=500.0, inv=20000, B_rect=0.5, n=0.015), "too narrow"),
    (dict(UNLINED, method=dz.BY_RATIO, Q=500.0, ratio=0.5, cvr=dz.CVR_LABEL[1.0]), "beyond what this app draws"),
    (dict(surface=dz.UNLINED, method=dz.BY_SOIL, Q=0.5, soil="Very fine silt", z=3.0), "steeper side slope")])
def test_impossible_inputs_are_explained(i, say):
    with pytest.raises(ValueError, match=say):
        dz.solve(i)


@pytest.mark.parametrize("lining", iscodes.LININGS)
def test_usual_n_suits_the_lining(lining):
    i = dict(LINED, shape=dz.TRAPEZOIDAL, ratio=2.0, lining=lining, n=dz.usual_n(dz.LINED, lining),
             thickness=next(iter(iscodes.thickness_options(lining, 50.0)[0])))
    assert {c.item: c.status for c in dz.solve(i).checks()}["Manning's n"] == iscodes.PASS


def test_design_never_asks_for_silt_size():
    for i in (dict(UNLINED, method=dz.BY_SLOPE), dict(UNLINED, method=dz.BY_RATIO), dict(LINED, shape=dz.TRAPEZOIDAL),
              dict(surface=dz.RCC)):
        assert "d_mm" not in dz.needed(i)
    assert dz.solve(dict(LINED, shape=dz.TRIANGULAR)).d_mm == dz.STANDARD_SILT


def test_each_kind_of_canal_gets_its_own_codes():
    codes = {s: dz.codes_used(clause for _, clause in dz.checks_for(s, m)) for s, m in
             ((dz.UNLINED, dz.BY_SOIL), (dz.LINED, ""), (dz.RCC, ""))}
    assert codes[dz.UNLINED] == "IS 7112, IS 4701"
    assert codes[dz.LINED] == "IS 10430, IS 3873, IS 3872, IS 4515"
    assert codes[dz.RCC] == "IS 10430"
    assert dz.checks_for(dz.UNLINED, dz.BY_SLOPE) != dz.checks_for(dz.UNLINED, dz.BY_SOIL)
