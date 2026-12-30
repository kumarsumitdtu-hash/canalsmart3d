"""What if conditions change after the canal is built? Texts, results and working of the What if tab. No Streamlit here.

A scenario changes one thing: the silt on the bed, the roughness n, or the discharge. `hydraulics.silt_effect` does the
calculation. Clause numbers were checked on the printed pages of the codes.
"""
from __future__ import annotations

import math
import re
from dataclasses import dataclass

import hydraulics as h
import iscodes

SILT, WEEDS, EXCESS, LOW, OLD = "Silt settles", "Weeds grow", "Too much water", "Low discharge", "Lining gets old"
SCENARIOS = {False: [SILT, WEEDS, EXCESS, LOW], True: [SILT, EXCESS, LOW, OLD]}      # by lined

QUESTION = {SILT: "silt settles on the bed", WEEDS: "weeds grow in the canal", EXCESS: "too much water comes in",
            LOW: "the discharge is low", OLD: "the lining gets old"}

# Why any of this is asked of a canal that was designed to be stable.
BASIS = {
    False: "IS 7112:2002, Annex A, A-1.1 (p. 4): \"In practice true regime conditions do not develop because of variations in "
           "discharge and sediment rates.\"",
    True: "IS 4839 (Part 2):1992, cl 3.1 (p. 1): the discharge of a lined canal may fall because of silt, cracked lining, "
          "failed drainage, weeds, algae and moss, seepage and evaporation.",
}

# (scenario, lined) -> what happens, reasons. Every reason names its source, read on the printed page.
ABOUT = {
    (SILT, False): (
        "The canal is designed so that its water carries the silt along. If silt still settles, it takes up part of the section. "
        "The canal then carries less, and the same discharge stands higher.",
        ["The discharge falls below the design, so the water slows and drops its silt (Garg p. 167)",
         "Rivers carry a tremendous amount of silt in floods, and some of it always enters the canal (Garg p. 496 and 167)",
         "Run-of-river canals are likely to drop silt in their distributaries and minors (IS 4839 Part 1, cl 2.3)",
         "The section is too large or the slope too flat for the discharge (IS 7112, A-1.1)",
         "Weeds cause silt to deposit (IS 4839 Part 1, cl 2.2.3)"]),
    (SILT, True): (
        "Normally no silt should settle in a lined canal. If it does, it takes up part of the section. The canal then carries less, "
        "and the same discharge stands higher.",
        ["The canal runs below its design discharge, so the water is slow (IS 4839 Part 2, cl 3.1.1)",
         "Regulator gates are kept lowered and pond the water, which the code allows only in two cases (IS 4839 Part 2, cl 3.1.1)",
         "Rivers carry a tremendous amount of silt in floods, and some of it always enters the canal (Garg p. 496 and 167)"]),
    (WEEDS, False): (
        "Weeds make the canal rougher, so n goes up. The water slows down, the canal carries less and the same discharge stands higher.",
        ["Silt-free water from a reservoir generally leads to weed growth (IS 4839 Part 1, cl 2.2.3.3)",
         "A silted bed gives weeds a base, and sunlight helps them grow (Garg p. 168)",
         "The water is slow. Higher velocities keep weeds down (Garg p. 168)",
         "Weeds are not removed early, so they spread (IS 4839 Part 1, cl 2.2.3.3)"]),
    (EXCESS, False): (
        "More water than the design discharge enters the canal. The level rises into the freeboard, and at some discharge it goes over "
        "the banks and damages them (Garg p. 169).",
        ["Rain water flows in, or a regulator changes the level. The freeboard is there for this (IS 7112, cl 4.3)",
         "Mistake or difficulty in regulation at the head, or heavy rain in the upper reaches (Garg p. 697)",
         "Cultivators close their outlets suddenly when they need no more water (Garg p. 697)"]),
    (EXCESS, True): (
        "More water than the design discharge enters the canal. The level rises into the freeboard, and at some discharge it goes over "
        "the top of the lining.",
        ["Mistake or difficulty in regulation at the head (Garg p. 697)",
         "Heavy rain in the upper reaches (Garg p. 697)",
         "Cultivators close their outlets suddenly when they need no more water (Garg p. 697)"]),
    (LOW, False): (
        "The canal gets less water than it was designed for. The level falls and the water slows down. If it is too slow for its silt, "
        "silt starts to settle (Garg p. 167).",
        ["Discharge varies in practice (IS 7112, A-1.1)",
         "Crops need less water in some seasons: 1.11 cumecs in the hot season and 3.5 in Rabi in Garg's Example 3.6 (p. 81)",
         "Rivers of Central and South India get most of their water only in the rainy season (Garg p. 495)"]),
    (LOW, True): (
        "The canal gets less water than it was designed for. The level falls and the water slows down. The code warns that silt settles "
        "on the bed at such low discharges.",
        ["Crop demand changes from month to month (IS 4839 Part 2, cl 3.1.1)",
         "Rivers of Central and South India get most of their water only in the rainy season (Garg p. 495)"]),
    (OLD, True): (
        "As a lining deteriorates it gets rougher, so n goes up and the canal carries less (IS 10430, cl 4.1.2).",
        ["Sediment wears the surface (IS 10430, cl 4.1.3)",
         "Joints lose their filler and weeds grow in them (IS 4839 Part 2, cl 3.3)",
         "Algae and moss grow on the lining (IS 4839 Part 2, cl 3.1)"]),
}

GARG = "Garg: S.K. Garg, Irrigation Engineering and Hydraulic Structures, printed page numbers."

RECTANGULAR = "IS 10430 does not cover a rectangular section. The clauses for lined canals are used here as a guide."


def aged_n_hint(lining: str | None) -> str:
    where = "IS 10430:2000, Table 1"
    if lining:
        lo, hi, _ = iscodes.LININGS[lining]
        given = f"{where} gives n = {lo:.3f} to {hi:.3f} for this lining"
    else:
        given = f"{where} gives n = 0.015 to 0.020 for concrete"
    return f"{given}, and says to consider its age. It gives no separate n for an old lining, so this is your own value."


def critical_ratio(des: h.Design, r: h.SiltResult) -> float:
    """Kennedy's V/V0 of the changed canal. For a lined canal m = 1, as in the IS code check."""
    return r.velocity / h.kennedy_v0(r.wl_same_q - r.silt, des.extra.get("m", 1.0))


def slowest_ratio(lined: bool) -> float:
    """V/V0 below which silt is taken to settle: IS 10430 cl 8.8.4 for lined canals, the app's own 0.9 for unlined."""
    return 1.0 if lined else 0.9


def bank_full(des: h.Design, freeboard: float) -> float:
    """Discharge (cumecs) of the clean canal when it is full to the top of the bank."""
    return h.manning_q(*des.section.props(des.D + freeboard)[:2], des.n, des.S)


GOOD, INFO, WARN, BAD = "success", "info", "warning", "error"


def level_verdict(des: h.Design, r: h.SiltResult, freeboard: float) -> tuple[str, str]:
    """For too much water. Same limits as flowStatus in static/hydro.js."""
    if r.overtopping:
        return BAD, f"{r.Q:g} cumecs goes over the bank. The canal can carry at most {bank_full(des, freeboard):.1f} cumecs."
    left = f"{r.freeboard_left:.2f} m of the {freeboard:.2f} m freeboard is left."
    if r.freeboard_left < 0.5 * freeboard:
        return WARN, f"{r.Q:g} cumecs stays inside the banks, but less than half the freeboard is left: {left[:-9]}."
    if r.wl_same_q > des.D + 0.01:
        return INFO, f"{r.Q:g} cumecs stays inside the banks by using the freeboard. {left}"
    return GOOD, f"{r.Q:g} cumecs stays inside the design section."


def low_verdict(des: h.Design, r: h.SiltResult, lined: bool) -> tuple[str, str]:
    """Whether the slower water can still carry its silt, by Kennedy's critical velocity."""
    ratio, need = critical_ratio(des, r), slowest_ratio(lined)
    slower = f"The water slows from {des.V:.2f} to {r.velocity:.2f} m/s and stands {-r.wl_rise:.2f} m lower."
    source = "IS 10430, cl 8.8.4" if lined else "this app's own limit"
    if ratio < need:
        return WARN, f"{slower} V/V0 is {ratio:.2f}, below {need:g} ({source}), so silt is likely to settle."
    warns = "IS 4839 (Part 2), cl 3.1.1 warns of silt at low discharge" if lined else \
        "Garg (p. 167) says silting may take place when the discharge is below the design"
    return INFO, (f"{slower} V/V0 is {ratio:.2f}, not below {need:g} ({source}). This does not prove the canal stays clean: "
                  f"Kennedy's V0 falls with the depth too, so the ratio changes little, and {warns}. Inspect the bed.")


def capacity_verdict(des: h.Design, r: h.SiltResult, least: float, cause: str, cure: str, wait: str) -> tuple[str, str]:
    """For silt, weeds and old lining: against the user's own limit of capacity (% of design)."""
    if r.capacity_loss_pct < 0.05:
        return GOOD, "The canal still carries its design discharge."
    found = f"{cause} cuts the capacity by {r.capacity_loss_pct:.0f}%, from {des.Q:g} to {r.capacity:.1f} cumecs."
    if r.overtopping:
        return BAD, f"{found} The design discharge no longer fits: the water would go over the banks. {cure}"
    if 100 - r.capacity_loss_pct < least:
        return WARN, f"{found} That is below your limit of {least:g}%. {cure}"
    return GOOD, f"{found} That is within your limit of {least:g}%{wait}"


def steps(des: h.Design, r: h.SiltResult, freeboard: float) -> list[str]:
    """Working of `hydraulics.silt_effect`, in words. Only the lines that this scenario needs."""
    A0, P0, R0, _ = des.section.props(des.D)
    A, P, R, _ = des.section.props(des.D, r.silt)
    changed_q = abs(r.Q - des.Q) > 1e-9
    out = [f"As designed: A = {A0:.2f} m², P = {P0:.2f} m, R = A/P = {R0:.3f} m, n = {des.n:.4f}, S = 1 in {1 / des.S:,.0f}, "
           f"Q = {des.Q:g} cumecs"]
    if r.silt:
        out += [f"Silt on the bed: s = {r.silt:.2f} m, so {des.D - r.silt:.2f} m of the {des.D:.2f} m depth is left for water",
                f"With silt, water at the design level: A = {A:.2f} m², P = {P:.2f} m, R = {R:.3f} m"]
    if not changed_q:
        out.append(f"Manning at the design level: Q = (1/n) A R^(2/3) S^(1/2) with n = {r.n:.4f}: Q = {r.capacity:.2f} cumecs, "
                   f"which is {100 * r.capacity / des.Q:.1f}% of the design")
    if math.isfinite(r.wl_same_q):
        A2, P2, R2, _ = des.section.props(r.wl_same_q, r.silt)
        out.append(f"To carry {r.Q:g} cumecs, Manning solved for the depth puts the water {r.wl_same_q:.2f} m above the design bed, "
                   f"a {'rise' if r.wl_rise >= 0 else 'fall'} of {abs(r.wl_rise):.2f} m")
        out.append(f"At that level A = {A2:.2f} m², R = {R2:.3f} m, V = Q/A = {r.velocity:.2f} m/s (design {des.V:.2f} m/s)")
        if r.wl_rise > 0:
            out.append(f"Freeboard left = {freeboard:.2f} - {r.wl_rise:.2f} = {r.freeboard_left:.2f} m"
                       + (". It is negative, so the water goes over the banks" if r.overtopping else ""))
        if r.Q < des.Q:
            m = des.extra.get("m", 1.0)
            v0 = h.kennedy_v0(r.wl_same_q, m)
            out.append(f"Kennedy: V0 = 0.55 m y^0.64 = 0.55 x {m:.3g} x {r.wl_same_q:.2f}^0.64 = {v0:.2f} m/s, so "
                       f"V/V0 = {r.velocity / v0:.2f} (at design discharge {des.V / h.kennedy_v0(des.D, m):.2f})")
    else:
        out.append(f"{r.Q:g} cumecs does not fit in this section at any water level")
    if r.silt:
        volume = h.silt_volume_per_km(des, r.silt)
        out.append(f"Silt to remove = silted area x 1000 m = {volume / 1000:.3f} x 1000 = {volume:,.0f} m³ per km")
    return out


def rupees(x: float) -> str:
    """Rs in lakh and crore."""
    for unit, name in ((1e7, " crore"), (1e5, " lakh")):
        if x >= unit:
            return f"Rs {x / unit:,.2f}{name}"
    return f"Rs {x:,.0f}"


@dataclass
class Desilting:
    """The canal after some of its silt is taken out. Lengths in m, `rate` in m of silt per year."""
    before: h.SiltResult
    after: h.SiltResult
    limit: float                # silt depth at which the capacity is down to the user's limit
    per_km: float               # silt taken out, m³ per km
    km: float
    price: float | None         # Rs per m³
    rate: float | None
    yearly: tuple[float, ...] = ()      # silt of each year after the cleaning, m. Used in place of `rate`

    @property
    def removed(self):
        return self.before.silt - self.after.silt

    @property
    def volume(self):
        return self.per_km * self.km

    @property
    def cost(self):
        return self.volume * self.price if self.price else None

    @property
    def years(self):
        """Years until the silt is back at the limit. None without a rate, or when the canal is still past the limit."""
        room = self.limit - self.after.silt
        if room <= 0:
            return None
        if not self.yearly:
            return room / self.rate if self.rate else None
        for year, silt in enumerate(self.yearly):
            if silt >= room:
                return year + room / silt
            room -= silt
        return len(self.yearly) + room / self.average       # past the years given: their average goes on

    @property
    def average(self):
        return sum(self.yearly) / len(self.yearly)

    @property
    def beyond(self):
        """The years given end before the limit is reached."""
        return self.after.silt + sum(self.yearly) < self.limit

    @property
    def beds(self):
        """Silt on the bed at the end of each year, up to the year in which it reaches the limit."""
        out, bed = [], self.after.silt
        for silt in self.yearly:
            if bed >= self.limit:
                break
            bed += silt
            out.append(bed)
        return out


def parse_years(text: str) -> tuple[float, ...]:
    """'8, 3, 6' in cm -> metres. ValueError says what is wrong, in words for the user."""
    try:
        values = [float(v) for v in re.split(r"[\s,;]+", text.strip(" \t,;"))]
    except ValueError:
        raise ValueError("Write only numbers with commas between them, e.g. 8, 3, 6, 9.") from None
    if not all(0 <= v <= 1000 for v in values):       # also refuses nan and inf
        raise ValueError("Each year's silt must be from 0 to 1000 cm.")
    if len(values) > 50:
        raise ValueError("Enter 50 years or fewer.")
    if not any(values):
        raise ValueError("At least one year must have some silt.")
    return tuple(v / 100 for v in values)


def desilt(des: h.Design, before: h.SiltResult, removed: float, km: float, freeboard: float, least: float,
           price: float | None = None, rate: float | None = None, yearly: tuple[float, ...] = ()) -> Desilting:
    """Take `removed` metres off the top of the silt, over `km` of canal."""
    left = max(0.0, round(before.silt - removed, 6))
    return Desilting(before, h.silt_effect(des, left, 0, freeboard), h.silt_at_capacity(des, least),
                     h.silt_volume_per_km(des, before.silt) - h.silt_volume_per_km(des, left), km, price, rate, yearly)


def desilt_verdict(des: h.Design, d: Desilting, least: float) -> tuple[str, str]:
    share = 100 * d.after.capacity / des.Q
    found = (f"Removing {d.removed * 100:.0f} cm of silt brings the capacity back from {d.before.capacity:.1f} to "
             f"{d.after.capacity:.1f} cumecs, {share:.0f}% of the design.")
    if d.after.silt > d.limit:
        # rounded up, so that the depth shown is enough
        return WARN, (f"{found} That is still below your limit of {least:g}%. Remove at least "
                      f"{math.ceil((d.before.silt - d.limit) * 100 - 1e-6)} cm.")
    return GOOD, found


def desilt_steps(des: h.Design, d: Desilting) -> list[str]:
    a = d.after
    out = [f"Desilting: silt left = {d.before.silt:.2f} - {d.removed:.2f} = {a.silt:.2f} m",
           f"Manning again with the silt left: Q = {a.capacity:.2f} cumecs, which is {100 * a.capacity / des.Q:.1f}% of the design. "
           f"{des.Q:g} cumecs now stands {a.wl_same_q:.2f} m above the design bed",
           f"Silt taken out = area between {a.silt:.2f} and {d.before.silt:.2f} m x length = {d.per_km / 1000:.3f} m² x "
           f"{d.km * 1000:,.0f} m = {d.volume:,.0f} m³"]
    if d.cost:
        out.append(f"Cost = {d.volume:,.0f} m³ x Rs {d.price:,g} = {rupees(d.cost)}")
    if d.years is not None and d.yearly:
        room, n = (d.limit - a.silt) * 100, len(d.yearly)
        out.append(f"Room for silt after cleaning = silt at your limit - silt left = {d.limit * 100:.1f} - {a.silt * 100:.1f} = {room:.1f} cm")
        if d.beyond:
            total = sum(d.yearly) * 100
            out.append(f"Silt in the {n} years given = {total:.1f} cm, so {room - total:.1f} cm of room is left. "
                       f"Average = {total:.1f} / {n} = {d.average * 100:.2f} cm per year")
            out.append(f"Next cleaning = {n} + {room - total:.1f} / {d.average * 100:.2f} = {d.years:.1f} years")
        else:
            year = len(d.beds)
            done, last = sum(d.yearly[:year - 1]) * 100, d.yearly[year - 1] * 100
            out.append(f"After {year - 1} years {done:.1f} cm has settled, so {room - done:.1f} cm of room is left. "
                       f"Year {year} brings {last:g} cm")
            out.append(f"Next cleaning = {year - 1} + {room - done:.1f} / {last:g} = {d.years:.1f} years")
    elif d.years is not None:
        out.append(f"Next cleaning = (silt at your limit - silt left) / rate = ({d.limit:.3f} - {a.silt:.2f}) / {d.rate:.3f} "
                   f"= {d.years:.1f} years")
    return out
