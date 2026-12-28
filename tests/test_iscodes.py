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
    assert status(checks, "Side slope") == c.FAIL         # sandy loam needs 1.5:1
    assert status(checks, "Section shape") == c.CHECK     # above 3 cumecs
    assert status(c.check_lined(d, 0.75, CONCRETE, "Rock"), "Side slope") == c.CHECK      # flatter than rock needs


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
        assert k.clause.startswith("IS 7112 ") or (k.item, k.clause) == ("Silt type", "Garg Table 4.2")


@pytest.mark.parametrize("table, lined", [(c.UNLINED_SLOPES, False), (c.LINED_SLOPES, True)])
def test_side_slope_is_flagged_outside_the_code_range(table, lined):
    for soil in table:
        for pos, (lo, hi) in table[soil].items():
            got = [c.check_slope(z, soil, pos, lined).status for z in (lo - 0.1, lo, hi, hi + 0.1)]
            assert got == [c.FAIL, c.PASS, c.PASS, c.CHECK]


def test_side_slope_uses_the_code_of_its_soil():
    d = h.kennedy_given_ratio(25, 6, 1.0, 0.0225, 2.0)
    slope = lambda soil: next(k for k in c.check_unlined(d, 0.75, soil=soil) if k.item.startswith("Side slope"))
    assert (slope("Black cotton soil").status, slope("Black cotton soil").clause) == (c.PASS, "IS 4701 cl 5.1.3.1")
    assert (slope(c.ALLUVIAL).status, slope(c.ALLUVIAL).clause) == (c.CHECK, "IS 7112 cl 4.2.1")


TILE = "Burnt clay tile or brick"


@pytest.mark.parametrize("lining, Q, D, t, want", [
    (CONCRETE, 4.9, 0.9, 45, c.FAIL), (CONCRETE, 4.9, 0.9, 50, c.PASS), (CONCRETE, 4.9, 0.9, 65, c.CHECK),
    (CONCRETE, 5, 2.0, 55, c.FAIL), (CONCRETE, 5, 2.0, 75, c.PASS), (CONCRETE, 500, 8.0, 119, c.FAIL),
    ("Stone pitched", 9.9, 1.5, 150, c.PASS), ("Stone pitched", 10, 1.5, 150, c.FAIL),
    ("Stone pitched", 10, 1.5, 203, c.PASS), ("Stone pitched", 100, 3.0, 340, c.CHECK),
    (TILE, 25, 2.0, 70, c.FAIL), (TILE, 25, 2.0, 100, c.CHECK), (TILE, 25, 2.0, 130, c.PASS)])
def test_lining_thickness_is_flagged_outside_the_code_range(lining, Q, D, t, want):
    assert c.check_thickness(lining, Q, D, t).status == want


def test_deep_canal_shows_the_limit_for_its_depth():
    k = c.check_thickness(CONCRETE, 2.5, 1.34, 50)
    assert (k.status, k.limit) == (c.CHECK, "60 to 75 mm, for 1.34 m depth")
    assert c.check_thickness(CONCRETE, 2.5, 1.34, 60).status == c.PASS
    assert c.check_thickness(CONCRETE, 2.5, 1.34, 45).status == c.FAIL


@pytest.mark.parametrize("n, want", [(0.012, c.FAIL), (0.016, c.PASS), (0.025, c.CHECK)])
@pytest.mark.parametrize("thickness", [None, 75.0])
def test_roughness_is_checked_once_with_or_without_a_thickness(n, want, thickness):
    checks = c.check_lined(h.lined_design(50, 1 / 5000, n, "trapezoidal", 1.5), 0.75, CONCRETE, "Sandy loam", thickness=thickness)
    assert [k.status for k in checks if k.item == "Manning's n"] == [want]

@pytest.mark.parametrize("d, name, want", [
    (0.03, "Finer than silt", c.CHECK), (0.05, "Very fine silt", c.PASS), (0.08, "Very fine silt", c.PASS),
    (0.16, "Medium silt", c.PASS), (0.32, "Standard silt", c.PASS), (0.5, "Medium sand", c.PASS),
    (2.42, "Coarse bajri and sand", c.PASS), (3.5, "Coarse bajri and sand", c.CHECK), (7.0, "Medium gravel", c.CHECK), (60, "Small boulders", c.FAIL)])
def test_silt_size_is_named_and_judged(d, name, want):
    k = c.check_silt(d)
    assert (k.value.split(",")[0], k.status) == (name, want)


def test_only_a_lacey_design_is_judged_by_silt_size():
    d = h.lacey(25, h.silt_factor(0.16), 1.0)
    assert "Silt type" in [k.item for k in c.check_unlined(d, 0.75, d_mm=0.16)]
    assert "Silt type" not in [k.item for k in c.check_unlined(d, 0.75)]


@pytest.mark.parametrize("m, says, want", [
    (0.5, "Finer than the table", c.CHECK), (0.7, "Silt of river Indus", c.PASS), (0.95, "Nearest: light sandy silt (North", c.PASS),
    (1.1, "Light sandy silt, a little coarser", c.PASS), (1.3, "Debris of hard soil", c.PASS), (1.5, "Coarser than the table", c.CHECK)])
def test_critical_velocity_ratio_names_the_silt(m, says, want):
    k = c.check_cvr(m)
    assert k.value.startswith(says) and k.status == want


@pytest.mark.parametrize("Q, D, t, want", [
    (700, 9.0, 125, c.PASS), (701, 8.0, 125, c.CHECK), (1133, 7.33, 125, c.CHECK), (1133, 7.33, 200, c.CHECK),
    (600, 9.5, 125, c.CHECK), (1133, 7.33, 100, c.FAIL)])
def test_concrete_thickness_past_the_end_of_the_table_is_never_a_pass(Q, D, t, want):
    k = c.check_thickness(CONCRETE, Q, D, t)
    assert k.status == want
    if Q > 700 and want == c.CHECK:
        assert "stops at 700 cumecs" in k.note


def test_lined_side_slope_above_six_metres_needs_a_special_study():
    small, narmada = h.lined_design(50, 1 / 5000, 0.0165, "trapezoidal", 2.0), \
        h.lined_design(1133, 1 / 12000, 0.018, "trapezoidal", 2.0, B_over_D=9.97)
    assert status(c.check_lined(small, 0.75, CONCRETE, "Sandy loam"), "Side slope") == c.PASS
    slope = next(k for k in c.check_lined(narmada, 0.75, CONCRETE, "Sandy loam") if k.item.startswith("Side slope"))
    assert slope.status == c.CHECK and "special study" in slope.note
