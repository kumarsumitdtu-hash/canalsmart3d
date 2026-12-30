"""The What if scenarios, checked by hand on a rectangular canal and against each other on the others."""
import math
import os
import re
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import hydraulics as h
import whatif as wi

RECT = h.rect_design(20, 1 / 5000, 0.015, 6.0)
KENNEDY = h.kennedy_given_ratio(20, 6.0, 1.0, 0.02, 1.5)
LINED = h.lined_design(20, 1 / 5000, 0.0165, "trapezoidal", 1.5)
ALL = [RECT, KENNEDY, LINED, h.lacey(10, 1.0)]


def test_every_scenario_has_its_text():
    for lined, names in wi.SCENARIOS.items():
        for name in names:
            what, reasons = wi.ABOUT[name, lined]
            assert what and reasons
            for reason in reasons:
                assert re.search(r"(IS \d+.*cl \d|IS 7112, A-1\.1|\bp\. \d+)", reason), f"no source: {reason}"


def test_rougher_canal_by_hand():
    # Capacity goes with 1/n, for any section
    for d in ALL:
        r = h.silt_effect(d, 0.0, n=1.25 * d.n)
        assert r.capacity == pytest.approx(0.8 * d.Q, rel=1e-3)
        assert r.wl_rise > 0 and r.velocity < d.V


@pytest.mark.parametrize("d", ALL)
@pytest.mark.parametrize("share", [0.3, 0.7, 1.2])
def test_discharge_goes_back_through_manning(d, share):
    r = h.silt_effect(d, 0.0, freeboard=0.75, Q=share * d.Q)
    A, P, R, _ = d.section.props(r.wl_same_q)
    assert A / d.n * R ** (2 / 3) * math.sqrt(d.S) == pytest.approx(share * d.Q, rel=1e-3)
    assert r.velocity == pytest.approx(share * d.Q / A, rel=1e-3)
    assert (r.wl_rise > 0) == (share > 1)


def test_too_much_water_levels():
    full = wi.bank_full(KENNEDY, 0.75)
    level = lambda q: wi.level_verdict(KENNEDY, h.silt_effect(KENNEDY, 0.0, 0, 0.75, Q=q), 0.75)[0]
    half = h.manning_q(*KENNEDY.section.props(KENNEDY.D + 0.375)[:2], KENNEDY.n, KENNEDY.S)
    assert [level(q) for q in (20.0, 0.99 * half, 1.01 * half, 0.999 * full, 1.001 * full)] == \
        [wi.GOOD, wi.INFO, wi.WARN, wi.WARN, wi.BAD]


def test_low_discharge_follows_kennedy():
    for d, lined in ((KENNEDY, False), (LINED, True)):
        for q in (2.0, 10.0, 18.0):
            r = h.silt_effect(d, 0.0, 0, 0.75, Q=q)
            slow = r.velocity / (0.55 * r.wl_same_q ** 0.64) < (1.0 if lined else 0.9)
            assert (wi.low_verdict(d, r, lined)[0] == wi.WARN) == slow


def test_steps_agree_with_the_result():
    for d in ALL:
        silted = h.silt_effect(d, 0.2, freeboard=0.75)
        text = " ".join(wi.steps(d, silted, 0.75))
        for value in (f"{silted.capacity:.2f} cumecs", f"rise of {silted.wl_rise:.2f} m", f"{h.silt_volume_per_km(d, 0.2):,.0f} m³"):
            assert value in text
        low = h.silt_effect(d, 0.0, freeboard=0.75, Q=0.5 * d.Q)
        text = " ".join(wi.steps(d, low, 0.75))
        assert f"fall of {-low.wl_rise:.2f} m" in text and f"V/V0 = {wi.critical_ratio(d, low):.2f}" in text
        assert "Silt" not in text and "Freeboard" not in text


def test_desilting_by_hand():
    # Rectangular, B = 6 m, 30 cm of silt, 25 cm taken out over 2 km
    before = h.silt_effect(RECT, 0.3, 0, 0.75)
    d = wi.desilt(RECT, before, 0.25, 2.0, 0.75, 80, price=100.0, rate=0.05)
    y = RECT.D - 0.05
    A, P = 6 * y, 6 + 2 * y
    assert d.after.capacity == pytest.approx(A / 0.015 * (A / P) ** (2 / 3) * (1 / 5000) ** 0.5, rel=1e-3)
    assert d.volume == pytest.approx(6 * 0.25 * 2000, rel=1e-3)
    assert d.cost == pytest.approx(300_000, rel=1e-3)
    # After that many years the silt is at the depth where the capacity is 80%
    assert h.silt_effect(RECT, 0.05 + 0.05 * d.years).capacity == pytest.approx(0.8 * RECT.Q, rel=1e-3)


@pytest.mark.parametrize("d", ALL)
def test_removing_all_the_silt_gives_the_design_back(d):
    before = h.silt_effect(d, 0.3, 0, 0.75)
    all_out = wi.desilt(d, before, 0.3, 1.0, 0.75, 80)
    assert all_out.after.capacity == pytest.approx(d.Q, rel=1e-3)
    assert all_out.volume == pytest.approx(h.silt_volume_per_km(d, 0.3))
    assert all_out.cost is None and all_out.years is None


def test_least_depth_to_remove_is_enough():
    before = h.silt_effect(KENNEDY, 0.6, 0, 0.75)
    level, text = wi.desilt_verdict(KENNEDY, wi.desilt(KENNEDY, before, 0.1, 1.0, 0.75, 80, rate=0.05), 80)
    assert level == wi.WARN
    cm = int(re.search(r"at least (\d+) cm", text)[1])
    assert wi.desilt_verdict(KENNEDY, wi.desilt(KENNEDY, before, cm / 100, 1.0, 0.75, 80), 80)[0] == wi.GOOD
    assert wi.desilt_verdict(KENNEDY, wi.desilt(KENNEDY, before, (cm - 1) / 100, 1.0, 0.75, 80), 80)[0] == wi.WARN


def test_silt_that_differs_every_year():
    before = h.silt_effect(RECT, 0.3, 0, 0.75)
    limit = h.silt_at_capacity(RECT, 80)
    run = lambda *yearly: wi.desilt(RECT, before, 0.25, 1.0, 0.75, 80, rate=0.05, yearly=yearly)
    room = limit - 0.05
    # By hand: the third year brings twice the room that is left, so the limit comes halfway through it
    d = run(0.4 * room, 0.2 * room, 0.8 * room, 0.1)
    assert d.years == pytest.approx(2.5) and not d.beyond
    assert d.beds == pytest.approx([0.05 + 0.4 * room, 0.05 + 0.6 * room, 0.05 + 1.4 * room])
    assert "2.5 years" in wi.desilt_steps(RECT, d)[-1]
    # The years given end at 60% of the room, so their average, 30% a year, fills the rest
    d = run(0.4 * room, 0.2 * room)
    assert d.beyond and d.years == pytest.approx(2 + 0.4 / 0.3)
    # The same silt every year is the one-rate case, and a year without silt adds a year
    assert run(0.05, 0.05).years == pytest.approx(run().years)
    assert run(0.0, 2 * room).years == pytest.approx(1.5)
    # Still past the limit after cleaning: no years
    assert wi.desilt(RECT, h.silt_effect(RECT, 1.5, 0, 0.75), 0.01, 1.0, 0.75, 80, yearly=(0.05,)).years is None


def test_reading_the_yearly_silt():
    assert wi.parse_years(" 8, 3.5 6;0, ") == pytest.approx((0.08, 0.035, 0.06, 0.0))
    for bad in ("8, x", ",", "0, 0", "-1, 5", "nan", "inf", "1001", "1 " * 51):
        with pytest.raises(ValueError):
            wi.parse_years(bad)
