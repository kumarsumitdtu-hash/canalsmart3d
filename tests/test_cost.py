"""Quantities and cost of building the canal, checked by hand."""
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import cost
import designer as dz

UN = dz.solve(dict(dz.sample(dz.UNLINED), method=dz.BY_RATIO, Q=20.0, ratio=6.0, m=1.0, n=0.02, z=1.5))
LI = dz.solve(dz.sample(dz.LINED))
RC = dz.solve(dz.sample(dz.RCC))


def test_whole_canal_in_cutting():
    q = cost.quantities(UN, None, 2.0, 0.0)
    B, H = UN.des.B, UN.des.D + 0.75
    assert q.items == {cost.CUT: pytest.approx((B + 1.5 * H) * H, rel=1e-4)}
    # Lined: the area plus the lining, which goes round the whole section
    q = cost.quantities(LI, None, 2.0, 0.08)
    A, P = LI.des.section.props(LI.des.D + 0.75)[:2]
    assert q.items[cost.LINING] == pytest.approx(0.08 * P)
    assert q.items[cost.CUT] == pytest.approx(A + 0.08 * P)


@pytest.mark.parametrize("ground", [0.0, 1.0, -0.5])
def test_banks_above_the_ground_by_hand(ground):
    q = cost.quantities(UN, ground, 2.0, 0.0)
    B, H, z = UN.des.B, UN.des.D + 0.75, 1.5
    a, b = q.banks
    assert (a, b) == (7.0, 3.5)             # IS 7112 Table 1, 15 to 30 cumecs
    t = H - max(ground, 0)
    banks = (a + b) * t + 2 * (2.0 + z) * t * t / 2
    if ground < 0:                          # a platform under everything, sloping out at 2:1
        wide = B + 2 * z * H + a + b + 2 * 2.0 * H
        banks += -ground * (wide + 2.0 * -ground)
    assert q.items[cost.FILL] == pytest.approx(banks, rel=1e-4)
    g = max(ground, 0)
    assert q.items[cost.CUT] == pytest.approx((B + z * g) * g, abs=1e-3)


def test_rcc_by_hand():
    q = cost.quantities(RC, None, 2.0, 0.3)
    H = RC.des.D + 0.75
    assert q.items[cost.CONCRETE] == pytest.approx(6.6 * 0.3 + 2 * 0.3 * H)
    assert q.items[cost.CUT] == pytest.approx(6.6 * (H + 0.3))
    # Bank behind a vertical wall
    q = cost.quantities(RC, 1.0, 2.0, 0.3)
    a, b = q.banks
    assert q.items[cost.FILL] == pytest.approx((a + b) * (H - 1) + 2 * (H - 1) ** 2, rel=1e-4)


@pytest.mark.parametrize("case,shell", [(UN, 0.0), (LI, 0.08), (RC, 0.3)])
def test_lower_ground_means_less_digging_and_more_filling(case, shell):
    qs = [cost.quantities(case, g, 2.0, shell) for g in (3.0, 2.0, 1.0, 0.5, 0.05, -0.05, -1.0)]
    cuts, fills = [q.items[cost.CUT] for q in qs], [q.items.get(cost.FILL, 0.0) for q in qs]
    assert cuts == sorted(cuts, reverse=True) and fills == sorted(fills)
    assert abs(fills[4] - fills[5]) < 0.1 * fills[4]        # no jump where the ground passes the bed


def test_cost_adds_up():
    q = cost.quantities(LI, None, 2.0, 0.08)
    rates = {cost.CUT: 100.0, cost.LINING: 6000.0}
    e = cost.estimate(q, 2.0, rates, 5.0)
    assert e.total == pytest.approx(1.05 * 2000 * (100 * q.items[cost.CUT] + 6000 * q.items[cost.LINING]))
    assert cost.rupees(e.total) in cost.estimate_steps(e, rates)[-1]
    part = cost.estimate(q, 2.0, {cost.CUT: 100.0, cost.LINING: None})
    assert part.total is None and part.missing == [cost.LINING]


@pytest.mark.parametrize("Q", [0.5, 5.0, 20.0, 100.0])
def test_other_kinds_carry_the_same_discharge(Q):
    for kind in dz.SURFACES:
        case = dz.solve(dict(dz.sample(kind), Q=Q, B_rect=20.0 if Q > 50 else 6.0))
        others = cost.alternatives(case)
        assert set(others) == {"Unlined", "Lined"} - ({"Unlined"} if kind == dz.UNLINED else {"Lined"} if kind == dz.LINED else set())
        for other in others.values():
            assert other.des.Q == Q
            assert cost.quantities(other, None, 2.0, (other.thickness or 0) / 1000).items[cost.CUT] > 0
    assert cost.lining_thickness(20, 1.8) == 75 and cost.lining_thickness(20, 3.0) == 100


def test_published_estimate_of_a_canal():
    # Yadav and others, IJNRD 9(5), 2024, p. 480: B = 57 m, d = 4.1 m, 0.5:1, ground at the water level, 1000 m
    import hydraulics as h
    des = h.Design("", h.trapezoid(57, 0.5), 195, 4.1, 1 / 37038, 0.02, 0.8)
    case = dz.Case(des, False, 0.75, "", 0.3)
    assert cost.quantities(case, 4.1, 2.0, 0.0).items[cost.CUT] * 1000 == pytest.approx(242105, rel=1e-5)
    assert des.section.props(4.1)[1] * 1000 == pytest.approx(66160, rel=2e-4)


def test_solved_example_of_a_distributary_in_banking(monkeypatch):
    # IGNOU, eGyanKosh 29687, Unit 1, Example 1.4: B = 4.5 m, 1.25 m of water, 0.5 m freeboard, 1.5:1, banks 2.25 m wide
    import hydraulics as h
    import iscodes
    monkeypatch.setattr(iscodes, "bank_width", lambda Q, lined: (2.25, 2.25))
    case = dz.Case(h.Design("", h.trapezoid(4.5, 1.5), 4, 1.25, 1 / 5000, 0.0225, 0.5), False, 0.5, "", 0.3)
    bed_above_ground = [1.50, 1.14, 1.78, 1.62, 1.36, 1.30, 1.54]
    areas = [cost.quantities(case, -y, 1.5, 0.0).items[cost.FILL] for y in bed_above_ground]
    assert areas == pytest.approx([49.686, 41.241, 56.524, 52.588, 46.356, 44.946, 50.649], rel=1e-4)
    assert sum((a + b) / 2 * 300 for a, b in zip(areas, areas[1:])) == pytest.approx(57321 + 28041 + 2187, rel=1e-4)


def test_left_main_canal_of_the_north_koel_project():
    # WAPCOS tender WAP/NK/JHK/BALANCE/LMC/2026: 11.89 km, 1.64 cumecs, n = 0.018, 1.5:1, 60 mm of M15 over 75 cm of layers.
    # Freeboard 0.50 m to km 9.64, then 0.30 m. Bed slope 1 in 5000 and the shape are read as near its water levels.
    # Quantities of the whole work: lining 4,648 m3, layers 50,521 + 11,850 m3.
    lining = layers = 0.0
    for freeboard, km in ((0.5, 9.64), (0.3, 2.25)):
        case = dz.solve(dict(dz.sample(dz.LINED), Q=1.64, inv=5000, n=0.018, ratio=1.0, freeboard=freeboard, thickness=60.0))
        q = cost.quantities(case, None, 1.5, 0.06, 0.75)
        lining, layers = lining + q.items[cost.LINING] * km * 1000, layers + q.items[cost.LAYER] * km * 1000
    assert lining == pytest.approx(4648, rel=0.05)
    assert layers == pytest.approx(62371, rel=0.05)


def test_layers_and_other_items():
    plain, q = (cost.quantities(LI, None, 2.0, 0.08, layer) for layer in (0.0, 0.5))
    assert q.items[cost.CUT] - plain.items[cost.CUT] == pytest.approx(q.items[cost.LAYER]) == pytest.approx(0.5 * q.lined_area)
    rates = {cost.CUT: 100.0, cost.LINING: 6000.0, cost.LAYER: 500.0, cost.OTHER: 700.0}
    e = cost.estimate(q, 1.0, rates)
    assert e.total == pytest.approx(1000 * (sum(q.items[n] * rates[n] for n in q.items) + 700 * q.lined_area))
    # Above the ground the layers take the place of filling
    plain, q = (cost.quantities(LI, 1.0, 2.0, 0.08, layer) for layer in (0.0, 0.5))
    dug, filled = (abs(q.items[n] - plain.items[n]) for n in (cost.CUT, cost.FILL))
    assert dug + filled == pytest.approx(q.items[cost.LAYER])
