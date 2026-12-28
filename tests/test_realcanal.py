"""The Upper Chenab Canal: the published figures agree with each other, and the app's results are what the tab says."""
import math
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import hydraulics as h
import realcanal as rc


def test_published_design_agrees_with_itself():
    # Q = V x A, for any side slope up to 0.5
    assert rc.design().V == pytest.approx(rc.V_DESIGN, rel=0.02)


def test_depths_go_back_through_manning():
    for Q, B, S in ((rc.Q_FULL, rc.B_DESIGN, 1 / rc.INV_DESIGN), (rc.LARGEST[0], rc.B_RECORDS, rc.S_RECORDS),
                    (rc.SMALLEST[0], rc.B_RECORDS, rc.S_RECORDS)):
        y = rc.depth(Q, B, S)
        A, P = (B + rc.SIDE_SLOPE * y) * y, B + 2 * y * math.hypot(1, rc.SIDE_SLOPE)
        assert A ** (5 / 3) / P ** (2 / 3) * math.sqrt(S) / rc.N_EARTH == pytest.approx(Q, rel=1e-3)


def test_differences_shown():
    full, largest, smallest = (row[4] for row in rc.comparison())
    assert full == pytest.approx(3, abs=1)
    assert largest == pytest.approx(-10, abs=1)
    assert smallest == pytest.approx(69, abs=1)


def test_silt_result_hardly_depends_on_the_assumed_side_slope(monkeypatch):
    losses = []
    for z in (0.0, 0.5, 1.5):
        monkeypatch.setattr(rc, "SIDE_SLOPE", z)
        losses.append(h.silt_effect(rc.design(), rc.SILT).capacity_loss_pct)
    assert max(losses) - min(losses) < 1
    assert losses[1] == pytest.approx(21, abs=0.5)
