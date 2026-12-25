"""Seepage along the canal, against Garg Ex 4.16 and Ex 5.1 and against exact cases."""
import math
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import hydraulics as h  # noqa: E402


def test_example_4_16_loss_per_km():
    # Loss at 2 cumecs per million m2 with P = 6.92, 8.42 and 8.68 m
    for P, book in [(6.92, 0.014), (8.42, 0.017), (8.68, 0.01736)]:
        assert h.loss_per_km(2, P) == pytest.approx(book, abs=5e-4)


def test_example_5_1_unlined_loss():
    assert h.loss_per_km(3.3, 18.8) == pytest.approx(0.06204)


def test_short_reach_loses_rate_times_wetted_area():
    d = h.lacey(10, 1.0)
    r = h.seepage_along(d, 2.5, 1)
    assert r.lost == pytest.approx(h.loss_per_km(2.5, d.section.props(d.D)[1]), rel=0.01)


@pytest.mark.parametrize("des", [h.lacey(10, 1.0), h.lined_design(10, 1 / 5000, 0.016, "triangular"),
                                 h.lined_design(10, 1 / 5000, 0.016, "trapezoidal"), h.rect_design(10, 1 / 5000, 0.015, 6.0)])
def test_matches_step_by_step_march(des):
    # Independent check: march 0.1 km at a time, solving normal depth at every step.
    q, dx = des.Q, 0.1
    for _ in range(400):
        y = h.normal_depth(des.section, q, des.n, des.S)
        q -= h.loss_per_km(5.5, des.section.props(y)[1]) * dx
    r = h.seepage_along(des, 5.5, 40)
    assert r.q_tail == pytest.approx(q, rel=0.005)
    assert r.tail_depth == pytest.approx(h.normal_depth(des.section, q, des.n, des.S), rel=0.01)


def test_runs_dry_and_no_loss():
    d = h.lacey(1, 1.0)
    r = h.seepage_along(d, 5.5, 200)
    assert r.q_tail == 0 and r.lost_pct == 100 and r.dry_km < 200
    assert h.seepage_along(d, 0, 200).q_tail == d.Q and math.isinf(h.seepage_along(d, 0, 200).dry_km)


def test_more_porous_soil_loses_more():
    d = h.lacey(10, 1.0)
    lost = [h.seepage_along(d, rate, 20).lost for _, rate in h.CHANNEL_LOSS_TABLE]
    assert lost == sorted(lost)
    assert h.seepage_along(d, h.LINING_LOSS_TABLE[0][1], 20).lost < lost[0] / 50
