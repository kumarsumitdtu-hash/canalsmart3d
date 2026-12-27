"""IS code limits, checked at the edges of each band and on whole designs."""
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import hydraulics as h  # noqa: E402
import iscodes as c  # noqa: E402

CONCRETE = "Cement concrete, trowel or float finish"


def status(checks, item):
    return next(k.status for k in checks if k.item.startswith(item))


@pytest.mark.parametrize("Q, lined, need", [
    (9.9, False, 0.50), (10.1, False, 0.75),
    (0.05, True, 0.15), (0.5, True, 0.30), (2, True, 0.50), (5, True, 0.60), (10, True, 0.60), (10.1, True, 0.75)])
def test_freeboard_bands(Q, lined, need):
    assert c.min_freeboard(Q, lined)[0] == need


def test_short_freeboard_fails():
    d = h.lacey(50, 1.1, 1.0)
    assert status(c.check_unlined(d, 0.75), "Freeboard") == c.PASS
    assert status(c.check_unlined(d, 0.70), "Freeboard") == c.FAIL


def test_unlined_side_slope_depends_on_position():
    assert status(c.check_unlined(h.lacey(50, 1.1, 0.5), 0.75), "Side slope") == c.CHECK   # regime slope, A-1.3
    assert status(c.check_unlined(h.lacey(50, 1.1, 0.75), 0.75), "Side slope") == c.FAIL
    d = h.lacey(50, 1.1, 1.0)
    assert status(c.check_unlined(d, 0.75, c.CUTTING), "Side slope") == c.PASS
    assert status(c.check_unlined(d, 0.75, c.FILLING), "Side slope") == c.FAIL


@pytest.mark.parametrize("Q", [5, 50, 300])
@pytest.mark.parametrize("d_mm", [0.12, 0.32, 0.73])
def test_garg_lacey_agrees_with_annex_a(Q, d_mm):
    try:
        d = h.lacey(Q, h.silt_factor(d_mm), 1.0)
    except ValueError:
        pytest.skip("no Lacey section")
    checks = c.check_unlined(d, 0.75)
    for item in ("Wetted perimeter", "Hydraulic mean depth", "Bed slope"):
        assert status(checks, item) == c.PASS


@pytest.mark.parametrize("lining, limit", [(CONCRETE, 2.7), ("Burnt clay tile or brick", 1.8), ("Stone pitched", 1.5)])
def test_velocity_limit_by_lining(lining, limit):
    for inv in (300, 1000, 9000):
        d = h.lined_design(50, 1 / inv, 0.018, "trapezoidal", 1.5)
        got = status(c.check_lined(d, 0.75, lining, "Sandy loam"), "Velocity")
        assert got == (c.PASS if d.V <= limit else c.FAIL)


def test_lined_n_slope_and_shape():
    d = h.lined_design(15, 1 / 5000, 0.016, "triangular", 1.25)
    checks = c.check_lined(d, 0.75, "Burnt clay tile or brick", "Sandy loam")
    assert status(checks, "Manning") == c.FAIL            # smoother than brick can be
    assert status(checks, "Side slope") == c.CHECK
    assert status(checks, "Section shape") == c.CHECK     # above 3 cumecs
    assert status(c.check_lined(d, 0.75, CONCRETE, "Rock"), "Side slope") == c.PASS


def test_rectangular_is_flagged_as_not_covered():
    d = h.rect_design(10, 1 / 5000, 0.015, 6)
    assert status(c.check_lined(d, 0.6, CONCRETE), "Section shape") == c.CHECK


@pytest.mark.parametrize("Q, lined, widths", [
    (12, False, (6.0, 2.5)), (10, False, (6.0, 2.5)), (50, False, None),
    (1, True, (4.0, 1.5)), (12, True, (5.0, 4.0)), (100, True, (6.0, 5.0))])
def test_bank_width(Q, lined, widths):
    assert c.bank_width(Q, lined) == widths


@pytest.mark.parametrize("region", list(c.REGIME_FIT))
@pytest.mark.parametrize("Q", [5, 50, 200])
def test_regime_fitted_sections_are_consistent(region, Q):
    g = c.regime_fitted(Q, region, 0.5)
    assert 0.2 < g["V"] < 1.5
    if g["D"]:
        A, P, R, _ = h.trapezoid(g["B"], 0.5).props(g["D"])
        assert P == pytest.approx(g["P"], rel=0.01) and R == pytest.approx(g["R"], rel=0.01)


def test_every_check_names_its_clause():
    for k in c.check_unlined(h.kennedy_given_slope(50, 1 / 4000, 1.1, 0.023, 1.0), 0.75, n_kutter=0.023):
        assert k.clause.startswith("IS 7112 ")


@pytest.mark.parametrize("soil, position, want", [
    ("Sandy loam", c.CUTTING, [1.0, 1.25, 1.5, 1.75, 2.0]), ("Black cotton soil", c.FILLING, [2.5, 2.75, 3.0, 3.25, 3.5]),
    (c.ALLUVIAL, c.FILLING, [1.5])])
def test_unlined_slope_options_follow_soil_and_position(soil, position, want):
    assert c.slope_options(soil, position, False)[0] == want


@pytest.mark.parametrize("table, lined", [(c.UNLINED_SLOPES, False), (c.LINED_SLOPES, True)])
def test_every_slope_offered_passes_its_own_check(table, lined):
    for soil in table:
        for pos in (c.CUTTING, c.FILLING):
            for z in c.slope_options(soil, pos, lined)[0]:
                d = (h.lined_design(25, 1 / 5000, 0.016, "trapezoidal", z) if lined
                     else h.kennedy_given_ratio(25, 6, 1.0, 0.0225, z))
                checks = (c.check_lined(d, 0.75, CONCRETE, soil, pos) if lined
                          else c.check_unlined(d, 0.75, pos, 0.020, soil))
                assert {k.status for k in checks if k.item.startswith("Side slope")} == {c.PASS}


@pytest.mark.parametrize("lining, Q, want", [
    (CONCRETE, 4.9, [50, 55, 60]), (CONCRETE, 5, [60, 65, 70, 75]), (CONCRETE, 200, [90, 95, 100]),
    (CONCRETE, 500, [120, 125, 130, 135, 140, 145, 150]),
    ("Stone pitched", 9.9, [150]), ("Stone pitched", 10, [225]), ("Stone pitched", 100, [300]),
    ("Burnt clay tile or brick", 25, [130, 80])])
def test_lining_thickness_by_discharge(lining, Q, want):
    assert [bed for bed, _ in c.thickness_options(lining, Q)[0].values()] == want


def test_deep_canal_asks_for_thicker_concrete():
    assert c.check_thickness(CONCRETE, 25, 2.4, "60 mm").status == c.PASS
    assert c.check_thickness(CONCRETE, 25, 3.0, "60 mm").status == c.CHECK
