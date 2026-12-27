"""
Automatic checks against the Indian Standards. Every limit carries its clause number.

  IS 7112:2002   Unlined canals in alluvial soil, cross-section (first revision, reaffirmed 2012)
  IS 10430:2000  Lined canals, design and type of lining (first revision, Amendment 1 of 2005)
  IS 4701:1982   Earthwork on canals: side slopes by soil
  IS 3873:1993   Cement concrete lining: thickness
  IS 3872:2002   Burnt clay tile lining: thickness
  IS 4515:2002   Stone pitched lining: thickness
  IS 456:2000    Reinforced concrete: grade and cover, for the rectangular section
  IS 4839:1992   Maintenance of canals (Part 1 unlined, Part 2 lined)
  IS 9447:1980   Seepage losses from canals by analytical method (replaced in 2023; the new edition was not read)

All limits below were read from the printed pages of the standards.

Status of a check:
  PASS   meets the clause
  FAIL   outside the value that the clause gives
  CHECK  the clause only recommends, or it leaves the decision to the engineer
"""
from __future__ import annotations

import math
from dataclasses import dataclass

import hydraulics as h

PASS, FAIL, CHECK = "PASS", "FAIL", "CHECK"
CUTTING, FILLING = "In cutting", "In filling (embankment)"


@dataclass
class Check:
    item: str
    value: str
    limit: str
    clause: str
    status: str
    note: str = ""


# IS 10430 Table 1 (cl 4.1.2.1): Manning's n, straight alignment. Cl 8.8.5: limiting velocity (m/s).
LININGS = {
    "Cement concrete, trowel or float finish": (0.015, 0.018, 2.7),
    "Cement concrete, formed, or precast tiles": (0.018, 0.020, 2.7),
    "Burnt clay tile or brick": (0.018, 0.020, 1.8),
    "Stone pitched": (0.020, 0.030, 1.5),
}

# IS 10430 Table 2 (cl 8.1.1): recommended side slopes H:V as (min, max), for depth or height up to 6 m.
LINED_SLOPES = {
    "Sand, very light to average": {CUTTING: (2.0, 3.0), FILLING: (2.0, 3.0)},
    "Sandy loam": {CUTTING: (1.5, 2.0), FILLING: (2.0, 2.0)},
    "Sandy gravel or murum": {CUTTING: (1.5, 1.5), FILLING: (1.5, 2.0)},
    "Black cotton soil": {CUTTING: (1.5, 2.5), FILLING: (2.0, 3.5)},
    "Clayey soil": {CUTTING: (1.5, 2.0), FILLING: (1.5, 2.5)},
    "Rock": {CUTTING: (0.25, 0.5), FILLING: (0.25, 0.5)},
}

# IS 7112 cl 4.2.1 for alluvial soil, and IS 4701 cl 5.1.3.1 (p. 7) for each soil: side slopes H:V as (min, max).
# Rock is left out: Lacey and Kennedy are for canals in alluvial soil.
ALLUVIAL = "Normal alluvial soil"
UNLINED_SLOPES = {
    ALLUVIAL: {CUTTING: (1.0, 1.5), FILLING: (1.5, 1.5)},
    "Very light loose sand to average sandy soil": {CUTTING: (1.5, 2.0), FILLING: (2.0, 3.0)},
    "Sandy loam": {CUTTING: (1.0, 2.0), FILLING: (1.5, 2.0)},
    "Sandy soil, gravel or murum": {CUTTING: (1.0, 1.5), FILLING: (1.5, 2.0)},
    "Black cotton soil": {CUTTING: (1.5, 2.5), FILLING: (2.5, 3.5)},
    "Clayey soil": {CUTTING: (1.0, 2.5), FILLING: (1.5, 3.0)},
}
REGIME_SLOPE = 0.5       # IS 7112 Annex A, A-1.3: the section is designed at 0.5:1

# IS 3873 Table 1 (cl 5.2, p. 3), in-situ concrete: from Q, to Q, depth up to (m), thickness from, to (mm)
CONCRETE_THICKNESS = [(0, 5, 1.0, 50, 60), (5, 50, 2.5, 60, 75), (50, 200, 4.5, 75, 100), (200, 300, 6.5, 90, 100),
                      (300, 700, 9.0, 120, 150)]
# IS 3872 cl 7.1.1.1 (p. 3) and 7.1.2 (p. 4). A single layer is given for the bed only; the sides are always double.
TILE_THICKNESS = {"Double tile, at least 130 mm": (130, 130), "Single tile in bed 80 mm, double on sides 130 mm": (80, 130)}

# IS 7112 Table 1 (cl 4.4): from Q, to Q, inspection bank (m), other bank (m)
UNLINED_BANK_WIDTH = [(0.15, 7.5, 5.0, 1.5), (7.5, 10.0, 5.0, 2.5), (10.0, 15.0, 6.0, 2.5), (15.0, 30.0, 7.0, 3.5)]

# IS 10430 cl 8.4: from Q, to Q, inspection bank (m), other bank (m). A dowel is added from 3 cumecs up.
LINED_BANK_WIDTH = [(0.15, 1.5, 4.0, 1.5), (1.5, 3.0, 4.0, 2.0), (3.0, 10.0, 4.0, 2.5),
                    (10.0, 30.0, 5.0, 4.0), (30.0, math.inf, 6.0, 5.0)]

# IS 7112 Annex B, Table 2: S = a / Q^b, P = c Q^d, R = e Q^g
REGIME_FIT = {
    "All India": (0.000315, 0.1651, 4.30, 0.5231, 0.515, 0.3406),
    "Punjab": (0.000251, 0.0961, 7.00, 0.6019, 0.466, 0.3389),
    "U.P.": (0.00036, 0.1450, 3.98, 0.5020, 0.448, 0.3649),
    "Bengal": (0.0001346, 0.0375, 5.52, 0.4190, 0.438, 0.4454),
}

# IS 9447 cl 0.3: usual seepage from unlined canals in India, cumecs per million m2 of wetted area
UNLINED_SEEPAGE_RANGE = (0.3, 7.0)


def min_freeboard(Q: float, lined: bool) -> tuple[float, str]:
    """Minimum freeboard (m) and its clause. Where two bands share a discharge, the larger value is used."""
    if not lined:
        return (0.75 if Q >= 10 else 0.50), "IS 7112 cl 4.3"
    for above, fb in ((Q > 10, 0.75), (Q >= 3, 0.60), (Q >= 1, 0.50), (Q >= 0.1, 0.30)):
        if above:
            return fb, "IS 10430 cl 8.2"
    return 0.15, "IS 10430 cl 8.2"


def bank_width(Q: float, lined: bool):
    """(inspection bank, other bank) in m, or None outside the table. At a shared discharge the wider row is used."""
    rows = [(insp, other) for lo, hi, insp, other in (LINED_BANK_WIDTH if lined else UNLINED_BANK_WIDTH) if lo <= Q <= hi]
    return rows[-1] if rows else None


def regime_fitted(Q: float, region: str, z: float):
    """Section from the type-fitted regime equations: dict of S, P, R, V, D, B (D and B are None if none fits)."""
    a, b, c, d, e, g = REGIME_FIT[region]
    S, P, R = a / Q ** b, c * Q ** d, e * Q ** g
    A = P * R
    k = 2 * math.sqrt(1 + z * z) - z
    disc = P * P - 4 * k * A
    D = (P - math.sqrt(disc)) / (2 * k) if disc >= 0 else None
    B = P - 2 * D * math.sqrt(1 + z * z) if D else None
    return dict(S=S, P=P, R=R, V=Q / A, D=D, B=B)


def slope_options(soil: str, position: str, lined: bool) -> tuple[list[float], str]:
    """Side slopes (H:V) the code gives for this soil, in steps of 0.25, steepest first, and the clause."""
    lo, hi = (LINED_SLOPES if lined else UNLINED_SLOPES)[soil][position]
    clause = ("IS 10430 cl 8.1.1, Table 2" if lined else
              "IS 7112 cl 4.2.1" if soil == ALLUVIAL else "IS 4701 cl 5.1.3.1")
    return [lo + 0.25 * k for k in range(round((hi - lo) / 0.25) + 1)], clause


def _concrete_row(value: float, column: int):
    """Row of IS 3873 Table 1 for a discharge (column 1) or a depth (column 2). A shared limit takes the thicker row."""
    if column == 1:
        return next((r for r in CONCRETE_THICKNESS if value < r[1]), CONCRETE_THICKNESS[-1])
    return next((r for r in CONCRETE_THICKNESS if value <= r[2]), CONCRETE_THICKNESS[-1])


def thickness_options(lining: str, Q: float) -> tuple[dict[str, tuple[int, int]], str]:
    """Lining thicknesses the code gives: label -> (bed, sides) in mm, thinnest first, and the clause."""
    if lining == "Stone pitched":
        t = 150 if Q < 10 else 225 if Q < 100 else 300
        return {f"{t} mm": (t, t)}, "IS 4515 cl 5.2, Table 1"
    if lining == "Burnt clay tile or brick":
        return dict(TILE_THICKNESS), "IS 3872 cl 7.1.1.1 and 7.1.2"
    *_, lo, hi = _concrete_row(Q, 1)
    return {f"{t} mm": (t, t) for t in range(lo, hi + 1, 5)}, "IS 3873 cl 5.2, Table 1"


def check_thickness(lining: str, Q: float, D: float, label: str) -> Check:
    options, clause = thickness_options(lining, Q)
    status, note, limit = PASS, "", " or ".join(options)
    if clause.startswith("IS 3873"):
        *_, lo, hi = _concrete_row(Q, 1)
        limit = f"{lo} to {hi} mm for {Q:g} cumecs"
        if "precast" in lining:
            note = "The table is for concrete cast in place. For precast tiles, use the thickness of the tile."
        deep = _concrete_row(D, 2)
        if options[label][0] < deep[3]:
            status = CHECK
            note = f"By depth the same table gives {deep[3]} to {deep[4]} mm for {D:.2f} m of water. Deeper canals need more."
    elif clause.startswith("IS 3872"):
        note = "Total of tiles and mortar."
    else:
        note = "The code allows a tolerance of 10%."
    return Check("Lining thickness", label, limit, clause, status, note)


def _ratio(lo, hi):
    return f"{lo:g}:1" if lo == hi else f"{lo:g}:1 to {hi:g}:1"


def _freeboard(Q, freeboard, lined):
    need, clause = min_freeboard(Q, lined)
    top = "top of lining" if lined else "top of bank"
    return Check("Freeboard", f"{freeboard:.2f} m", f"at least {need:.2f} m", clause,
                 PASS if freeboard >= need - 1e-9 else FAIL, f"Measured from full supply level to {top}.")


def check_unlined(des: h.Design, freeboard: float, position: str = CUTTING, n_kutter: float | None = None,
                  soil: str = ALLUVIAL):
    z = des.section.params["z"]
    lo, hi = (1.0, 1.5) if position == CUTTING else (1.5, 1.5)
    status, note = PASS, ""
    if z == 0.5:
        status = CHECK
        note = (f"Annex A (A-1.3) designs the section at 0.5:1, because silt brings the sides to that slope in regime. "
                f"Excavate the canal at {lo:g}:1 or flatter.")
    elif z < lo:
        status, note = FAIL, f"Too steep. Use {lo:g}:1 or flatter."
    elif z > hi:
        note = "Flatter than the clause asks for. Stable, but needs more land."
    out = [_freeboard(des.Q, freeboard, False),
           Check("Side slope (H:V)", f"{z:g}:1", _ratio(lo, hi), "IS 7112 cl 4.2.1", status, note)]
    if soil != ALLUVIAL:
        s_lo, s_hi = UNLINED_SLOPES[soil][position]
        out.append(Check("Side slope for this soil (H:V)", f"{z:g}:1", _ratio(s_lo, s_hi), "IS 4701 cl 5.1.3.1",
                         PASS if z >= s_lo else CHECK,
                         f"General guidance for {soil.lower()}, up to 6 m high." if z >= s_lo else
                         f"Steeper than the code gives for {soil.lower()}. Excavate at {s_lo:g}:1."))

    if des.method == "Lacey":
        A, P, R, _ = des.section.props(des.D)
        f = des.extra["f"]
        for item, ours, code, unit, eq in (
                ("Wetted perimeter", P, 4.75 * math.sqrt(des.Q), " m", "eq 4"),
                ("Hydraulic mean depth", R, 0.47 * (des.Q / f) ** (1 / 3), " m", "eq 5"),
                ("Bed slope", 1 / des.S, des.Q ** (1 / 6) / (0.0003 * f ** (5 / 3)), "", "eq 3")):
            show = (lambda v: f"1 in {v:,.0f}") if item == "Bed slope" else (lambda v: f"{v:.2f}{unit}")
            out.append(Check(item, show(ours), show(code), f"IS 7112 Annex A {eq}",
                             PASS if abs(ours / code - 1) <= 0.05 else CHECK,
                             "The code states no tolerance. This app allows 5%."))
    elif n_kutter is not None:
        n_code = 0.020 if des.Q > 15 else 0.0225
        same = abs(n_kutter - n_code) < 5e-4 + 1e-9
        out.append(Check("Roughness n", f"{n_kutter:.4f}", f"{n_code:.4f}", "IS 7112 Annex D, Table 3 note 1",
                         PASS if same else CHECK,
                         "Usual Indian value for normal alluvial soil. Another n needs a reason."))
    return out


def check_lined(des: h.Design, freeboard: float, lining: str, soil: str | None = None, position: str = CUTTING,
                thickness: str | None = None):
    n_lo, n_hi, v_max = LININGS[lining]
    out = [_freeboard(des.Q, freeboard, True),
           Check("Velocity", f"{des.V:.2f} m/s", f"at most {v_max:g} m/s", "IS 10430 cl 8.8.5",
                 PASS if des.V <= v_max else FAIL, f"Limit for this lining: {lining.lower()}.")]

    cvr = des.V / h.kennedy_v0(des.D, 1.0)
    out.append(Check("Critical velocity ratio V/V0", f"{cvr:.2f}", "above 1", "IS 10430 cl 8.8.4",
                     PASS if cvr > 1 else CHECK,
                     "V0 is Kennedy's, 0.55 D^0.64." if cvr > 1 else
                     "The clause then wants another method to show that silt will not settle. "
                     "Use a steeper slope, or show it by the Rouse number."))
    if n_lo <= des.n <= n_hi:
        out.append(Check("Manning's n", f"{des.n:.4f}", f"{n_lo:.3f} to {n_hi:.3f}",
                         "IS 10430 cl 4.1.2.1, Table 1", PASS,
                         "The table gives this for a concrete bed with stone pitched sides. This app uses it for the whole section."
                         if lining == "Stone pitched" else ""))
    if thickness:
        out.append(check_thickness(lining, des.Q, des.D, thickness))
    else:
        out.append(Check("Manning's n", f"{des.n:.4f}", f"{n_lo:.3f} to {n_hi:.3f}", "IS 10430 cl 4.1.2.1, Table 1",
                         FAIL if des.n < n_lo else CHECK,
                         "Too smooth for this lining, so the real canal would carry less." if des.n < n_lo else
                         "Rougher than the table. Safe for capacity, but the section is larger than needed."))

    if "cot_theta" in des.section.params:
        c = des.section.params["cot_theta"]
        lo, hi = LINED_SLOPES[soil][position]
        out.append(Check("Side slope (H:V)", f"{c:g}:1", _ratio(lo, hi), "IS 10430 cl 8.1.1, Table 2",
                         PASS if c >= lo else CHECK,
                         f"Recommended for {soil.lower()}, up to 6 m deep or high." if c >= lo else
                         f"Steeper than recommended for {soil.lower()}. Prove it by a slip circle analysis (IS 7894), "
                         f"or use {lo:g}:1."))
        if des.section.kind == "Lined triangular":
            out.append(Check("Section shape", "Rounded bottom", "cup shape, up to 3 cumecs as far as possible", "IS 10430 cl 8.8.1",
                             PASS if des.Q <= 3 else CHECK,
                             "" if des.Q <= 3 else "For a larger discharge the clause gives the trapezoidal section."))
        else:
            out.append(Check("Section shape", "Trapezoidal, rounded corners", "any discharge", "IS 10430 cl 8.8.1", PASS))
    else:
        out.append(Check("Section shape", "Rectangular", "trapezoidal or cup-shaped", "IS 10430 cl 8.8.1", CHECK,
                         "IS 10430 does not cover a rectangular section. Its walls need a separate structural design."))
    return out


def provisions(des: h.Design, lined: bool):
    """Dimensions the code asks for that this app does not design: (item, size, clause)."""
    Q, D = des.Q, des.D
    widths, clause = bank_width(Q, lined), "IS 10430 cl 8.4" if lined else "IS 7112 cl 4.4, Table 1"
    if widths:
        dowel = " plus a dowel" if lined and Q >= 3 else ""
        rows = [("Bank top width, inspection bank", f"at least {widths[0]:g} m{dowel}", clause),
                ("Bank top width, other bank", f"at least {widths[1]:g} m", clause)]
    else:
        rows = [("Bank top width", "outside the table; decide for the site", clause)]
    if lined:
        coping = 550 if Q > 10 else 350 if Q > 3 else 225
        rows.append(("Concrete coping at the top of the lining", f"at least {coping} mm wide, 100 to 150 mm thick",
                     "IS 10430 cl 8.5"))
        if "cot_theta" not in des.section.params:
            rows += [("Concrete grade, RCC in severe exposure", "at least M30", "IS 456 cl 8.2.4.1, Table 5"),
                     ("Cover to steel, severe exposure", "45 mm nominal", "IS 456 cl 26.4.2, Table 16")]
        if Q > 10:
            rows.append(("Berm on each side, in deep cutting", "3 to 5 m wide", "IS 10430 cl 8.3"))
        return rows
    return rows + [
        ("Berm, canal in cutting deeper than 3 m", f"2D = {2 * D:.2f} m wide, at full supply level", "IS 7112 cl 4.6 (c)"),
        ("Berm, canal wholly in filling", f"3D = {3 * D:.2f} m wide, at full supply level", "IS 7112 cl 4.6 (b)"),
        ("Dowel beside the service road", "0.5 m wide at top, 0.5 m high, sides 1.5:1", "IS 7112 cl 4.7"),
        ("Soil cover over the seepage line in the bank", "at least 0.3 m", "IS 7112 cl 4.10.1"),
    ]


def silt_rule(lined: bool) -> str:
    if lined:
        return ("IS 4839 (Part 2):1992 cl 3.1.1: normally no silt should be allowed to settle in a lined canal. "
                "The desilting limit above is your own choice, not a limit from the code.")
    return ("IS 4839 (Part 1):1992 cl 2.3: an unlined canal that is in regime and takes its full supply need not be "
            "cleared to the theoretical section. The note to cl 2.2.3.2 says to survey a problem channel once a year and others once in 5 years. "
            "The desilting limit above is your own choice, not a limit from the code.")
