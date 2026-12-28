"""Validation against solved examples in S.K. Garg, Irrigation Engineering
and Hydraulic Structures. Tolerances allow for the book's rounding."""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import hydraulics as h  # noqa: E402


def close(a, b, rel):
    return abs(a - b) <= rel * abs(b)


def test_example_4_6_kennedy_slope_known():
    # Q = 50, S = 1/4000, m = 1.1, n = 0.023 -> book: D = 2.7 m, B = 14.14 m.
    # Book's last step writes (b + 2.8/2) instead of (b + 2.7/2); with
    # D = 2.7 the correct bed width is 14.86 m. We check D, and B against the
    # corrected value.
    d = h.kennedy_given_slope(50, 1 / 4000, 1.1, 0.023, z=0.5)
    assert close(d.D, 2.7, 0.03)
    V0 = h.kennedy_v0(2.7, 1.1)
    assert close(V0, 1.147, 0.01)          # book: 1.147 m/s at D = 2.7
    assert close(d.B, 14.86, 0.05)


def test_example_4_7_kennedy_ratio_known():
    # Q = 40, B/D = 2.5, m = 1.0, n = 0.023 -> D = 3.34, B = 8.35, S = 1 in 3700
    d = h.kennedy_given_ratio(40, 2.5, 1.0, 0.023, z=0.5)
    assert close(d.D, 3.34, 0.01)
    assert close(d.B, 8.35, 0.01)
    assert close(1 / d.S, 3700, 0.06)


def test_example_4_9_lacey():
    # Q = 50, f = 1.1. Book: V = 0.869 m/s, P = 33.56 m, S = 1 in 5420.
    # Two arithmetic slips in the book's printed solution:
    #   (a) A = 50 / 0.869 is printed as 56.3 m2; it is 57.5 m2.
    #   (b) it reaches y^2 - 19.3y + 32.4 = 0 and shows (19.3 - 15.6)/2,
    #       which is 1.85 m, but prints y = 1.65 m.
    # So we check V, P, S against the book, check that our solver gives
    # y = 1.85 m from the book's own A = 56.3 m2, and check the exact answer.
    d = h.lacey(50, 1.1, z=0.5)
    assert close(d.V, 0.869, 0.005)
    assert close(4.75 * math.sqrt(50), 33.56, 0.005)
    assert close(1 / d.S, 5420, 0.01)
    P, A, z = 33.56, 56.3, 0.5
    k = 2 * math.sqrt(1 + z * z) - z
    y = (P - math.sqrt(P * P - 4 * k * A)) / (2 * k)
    assert close(y, 1.85, 0.01)
    assert close(d.D, 1.90, 0.01)      # exact, with A = 57.5 m2
    assert close(d.B, 29.34, 0.01)


def test_example_5_2_unlined_capacity():
    # B = 1.52, side 1.5:1, y = 0.91, S = 0.0006, n = 0.025 -> Q = 1.715
    sec = h.trapezoid(1.52, 1.5)
    A, P, R, _ = sec.props(0.91)
    assert close(A, 2.62, 0.01)
    assert close(h.manning_q(A, P, 0.025, 0.0006), 1.715, 0.01)


def test_example_5_2_lined_depth():
    # same section lined, n = 0.014 -> y = 0.67 m
    sec = h.trapezoid(1.52, 1.5)
    y = h.normal_depth(sec, 1.715, 0.014, 0.0006)
    assert close(y, 0.67, 0.02)


def test_example_5_1_lining_bc_ratio():
    r = h.lining_bc_ratio(
        seepage_unlined=3.3, seepage_lined=0.01, wetted_perimeter=18.8,
        lining_perimeter=18.5, revenue_per_cumec=3.5e5, maint_unlined_per_m2=0.1,
        maint_saving_fraction=0.4, lining_cost_per_m2=18.0, life_years=40, interest_pct=5)
    assert close(r["benefits"], 22400, 0.01)
    assert close(r["costs"], 16650, 0.01)
    assert close(r["bc"], 1.35, 0.01)


def test_lined_triangular_area_formula():
    # IS 10430 / Garg: A = D^2 (theta + cot theta), P = 2D (theta + cot theta)
    D, c = 1.8, 1.25
    th = math.atan(1 / c)
    A, P, _, _ = h.lined_triangular(D, c).props(D)
    assert close(A, D * D * (th + c), 0.005)
    assert close(P, 2 * D * (th + c), 0.005)


def test_lined_trapezoidal_area_formula():
    # A = B D + D^2 (theta + cot theta), P = B + 2D (theta + cot theta)
    B, D, c = 4.0, 1.5, 1.25
    th = math.atan(1 / c)
    A, P, _, _ = h.lined_trapezoidal(B, D, c).props(D)
    assert close(A, B * D + D * D * (th + c), 0.005)
    assert close(P, B + 2 * D * (th + c), 0.005)


def test_silting_reduces_capacity_and_raises_level():
    d = h.lacey(10, 1.0)
    r0 = h.silt_effect(d, 0.0)
    r = h.silt_effect(d, 0.3)
    assert abs(r0.capacity_loss_pct) < 0.5
    assert r.capacity < d.Q
    assert r.wl_same_q > d.D
    r2 = h.silt_effect(d, 0.3, n_increase_pct=20)
    assert r2.capacity < r.capacity


def test_silt_factor_standard():
    assert close(h.silt_factor(0.32), 1.0, 0.01)


def test_rect_design_ratio():
    for Q in (0.5, 10, 500):
        d = h.rect_design_ratio(Q, 1 / 5000, 0.015, 2.0)
        assert close(d.B, 2 * d.D, 0.02)


def test_what_if_silt_by_hand():
    # Rectangular, B = 6 m: with s of silt, A = B (D - s) and P = B + 2 (D - s)
    d = h.rect_design(20, 1 / 5000, 0.015, 6.0)
    y = d.D - 0.3
    A, P = 6 * y, 6 + 2 * y
    r = h.silt_effect(d, 0.3, freeboard=0.75)
    assert close(r.capacity, A / 0.015 * (A / P) ** (2 / 3) * (1 / 5000) ** 0.5, 0.001)
    assert close(h.silt_volume_per_km(d, 0.3), 6 * 0.3 * 1000, 0.001)
    # Constant width: the same water depth carries Q over the silt only if P does not change, which it does not here
    assert close(r.wl_rise, 0.3, 0.001)


def test_silt_at_capacity():
    designs = [h.lacey(10, 1.0), h.rect_design(20, 1 / 5000, 0.015, 6.0),
               h.lined_design(20, 1 / 5000, 0.016, "triangular"), h.lined_design(20, 1 / 5000, 0.016, "trapezoidal")]
    for d in designs:
        for pct in (50, 80, 95):
            s = h.silt_at_capacity(d, pct)
            assert 0 < s < d.D
            assert close(h.silt_effect(d, s).capacity, d.Q * pct / 100, 0.001)


def test_silt_steps_agree_with_the_result():
    d = h.lacey(10, 1.0)
    r = h.silt_effect(d, 0.2, freeboard=0.75)
    text = " ".join(h.silt_steps(d, r, 0.75))
    for value in (f"{r.capacity:.2f} cumecs", f"rise of {r.wl_rise:.2f} m", f"{h.silt_volume_per_km(d, 0.2):,.0f} m³"):
        assert value in text
