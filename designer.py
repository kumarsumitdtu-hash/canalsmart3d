"""From the values the user types in to a designed canal. No Streamlit here, so it can be tested alone.

`solve` takes one flat dict of inputs. `missing` lists what still has to be filled in for that kind of canal.
"""
from __future__ import annotations

import math
import re
from dataclasses import dataclass

import hydraulics as h
import iscodes

UNLINED, LINED, RCC = "Unlined (earth)", "Lined", "Rectangular (RCC)"
SURFACES = [UNLINED, LINED, RCC]
BY_SOIL, BY_SLOPE, BY_RATIO = "Silt size (Lacey)", "Bed slope (Kennedy)", "B/D ratio (Kennedy)"
METHODS = [BY_SOIL, BY_SLOPE, BY_RATIO]
TRAPEZOIDAL, TRIANGULAR = "Trapezoidal", "Triangular"
SHAPES = [TRAPEZOIDAL, TRIANGULAR]

SOILS = dict(h.SOIL_TABLE)

# What the user has to give, by kind of canal: key -> name shown on the page.
NAMES = {"Q": "Design discharge Q", "d_mm": "Silt size", "m": "Critical velocity ratio m", "inv": "Bed slope",
         "ratio": "B/D ratio", "lining": "Lining material", "bank_soil": "Soil behind the lining", "B_rect": "Width B",
         "z": "Side slope", "n": "Roughness n", "freeboard": "Freeboard",
         "thickness": "Lining thickness"}


def usual_n(surface: str, lining: str | None = None, Q: float | None = None) -> float:
    """Roughness n to start from. For a lining it is the middle of its range in IS 10430 Table 1.
    For an earth canal it is the value of IS 7112 Annex D, Table 3 note 1, for this discharge."""
    if surface == UNLINED:
        return 0.020 if (Q or 0) > 15 else 0.0225
    if surface == LINED and lining:
        lo, hi, _ = iscodes.LININGS[lining]
        return round((lo + hi) / 2, 4)
    return {LINED: 0.0165, RCC: 0.015}[surface]


# Silt carried by the water, when the design does not fix it. It only matters after the design, in the 3D design tab.
STANDARD_SILT = SOILS["Standard silt"]

SAMPLE = dict(surface=UNLINED, method=BY_SOIL, Q=10.0, d_mm=STANDARD_SILT, z=0.5, freeboard=None,
              position=iscodes.CUTTING, bank_soil=iscodes.ALLUVIAL)


# A canal of each kind, for its list of checks and its What if scenarios before the user has designed one.
_EXAMPLE = {
    UNLINED: dict(surface=UNLINED, Q=20.0, d_mm=STANDARD_SILT, inv=4000, ratio=6.0, m=1.0, n=0.020,
                  z=1.5, bank_soil="Sandy loam"),
    LINED: dict(surface=LINED, Q=20.0, inv=5000, ratio=2.0, lining=next(iter(iscodes.LININGS)), thickness=60.0, n=0.0165,
                z=1.5, bank_soil="Sandy loam"),
    RCC: dict(surface=RCC, Q=20.0, inv=5000, B_rect=6.0, n=0.015),
}


def sample(surface: str) -> dict:
    """Inputs of a sample canal of this kind."""
    return SAMPLE if surface == SAMPLE["surface"] else dict(_EXAMPLE[surface], shape=TRAPEZOIDAL)


def checks_for(surface: str, method: str = "", shape: str = "") -> list[tuple[str, str]]:
    """(what is checked, clause) for this kind of canal."""
    case = solve(dict(_EXAMPLE[surface], method=method or BY_SOIL, shape=shape or TRAPEZOIDAL))
    by_choice = {"Lining thickness": "IS 3873, IS 3872 or IS 4515, by lining"}
    if surface == UNLINED:
        by_choice["Side slope (H:V)"] = "IS 7112 cl 4.2.1 or IS 4701 cl 5.1.3.1, by soil"
    return [(c.item, by_choice.get(c.item, c.clause)) for c in case.checks()]


def codes_used(clauses) -> str:
    """The IS codes named in these clauses, in the order they appear."""
    return ", ".join(dict.fromkeys(code for c in clauses for code in re.findall(r"IS \d+", c)))


def needed(i: dict) -> list[str]:
    surface = i["surface"]
    if surface == UNLINED:
        by = {BY_SOIL: ["d_mm"],
              BY_SLOPE: ["inv", "m", "n"], BY_RATIO: ["ratio", "m", "n"]}
        return ["Q", *by[i["method"]], "z"]
    if surface == LINED:
        return ["Q", "inv", "lining", "thickness", "bank_soil",
                *(["ratio"] if i["shape"] == TRAPEZOIDAL else []), "z", "n"]
    return ["Q", "inv", "B_rect", "n"]


def missing(i: dict) -> list[str]:
    """Names of the values that are still empty. Freeboard is empty only when it is to come from the code."""
    return [NAMES[k] for k in needed(i) if i.get(k) is None]


@dataclass
class Case:
    des: h.Design
    lined: bool
    freeboard: float
    position: str
    d_mm: float
    lining: str | None = None
    bank_soil: str | None = None
    n_kutter: float | None = None
    thickness: float | None = None

    def checks(self):
        if self.lined:
            return iscodes.check_lined(self.des, self.freeboard, self.lining, self.bank_soil, self.position,
                                       self.thickness)
        return iscodes.check_unlined(self.des, self.freeboard, self.position, self.n_kutter,
                                     self.bank_soil or iscodes.ALLUVIAL,
                                     self.d_mm if self.des.method == "Lacey" else None)


SLOPES = (500, 20000)       # bed slopes the form takes, 1 in
NARROWEST = 0.5             # least B/D the form takes. A narrower bed is close to a triangle


def kennedy_by_slope(Q, inv, m, n, z) -> h.Design:
    """Kennedy design for a known bed slope. When no trapezoidal canal fits, says which slopes do."""
    try:
        des = h.kennedy_given_slope(Q, 1 / inv, m, n, z)
        if des.B >= NARROWEST * des.D:
            return des
        why = f"The bed would be only {des.B:.2f} m wide for {des.D:.2f} m of water, which is almost a triangle."
    except h.SlopeTooSteep:
        why = "The slope is too steep: the water is faster than Kennedy's critical velocity at every depth."
    except h.SlopeTooFlat:
        why = "The slope is too flat: the water is slower than Kennedy's critical velocity at every depth."
    a, b = h.kennedy_slope_range(Q, m, n, z, NARROWEST)
    a, b = max(math.ceil(a / 10) * 10, SLOPES[0]), min(math.floor(b / 10) * 10, SLOPES[1])
    advice = (f"With your other values, use a bed slope from 1 in {a} (steepest) to 1 in {b} (flattest)." if a <= b else
              "No bed slope from 1 in 500 to 1 in 20000 suits your other values. Try a larger discharge or another value of m.")
    raise ValueError(f"No trapezoidal canal fits a bed slope of 1 in {inv}. {why} {advice}")


def solve(i: dict) -> Case:
    """Design the canal. Raises ValueError, in words for the user, when no section fits the inputs."""
    empty = missing(i)
    if empty:
        raise ValueError("Please fill in: " + ", ".join(empty))
    Q, surface = i["Q"], i["surface"]
    lined = surface != UNLINED
    d_mm, n_k = STANDARD_SILT, None
    if surface == UNLINED:
        z = i["z"]
        if i["method"] == BY_SOIL:
            d_mm = i["d_mm"]
            f = h.silt_factor(d_mm)
            try:
                des = h.lacey(Q, f, z)
            except ValueError:
                raise ValueError("Lacey's equations give no trapezoidal section for these values. "
                                 "Try a steeper side slope such as 0.5, or a larger discharge.") from None
        else:
            m, n_k = i["m"], i["n"]
            des = (kennedy_by_slope(Q, i["inv"], m, n_k, z) if i["method"] == BY_SLOPE
                   else h.kennedy_given_ratio(Q, i["ratio"], m, n_k, z))
    elif surface == LINED:
        shape = i["shape"].lower()
        des = h.lined_design(Q, 1 / i["inv"], i["n"], shape, i["z"], B_over_D=i.get("ratio") or 2.0)
    else:
        sec = h.rectangle(i["B_rect"])
        if not math.isfinite(h.normal_depth(sec, Q, i["n"], 1 / i["inv"])):
            raise ValueError(f"A width of {i['B_rect']:g} m is too narrow: the water would be more than 10 m deep. "
                             "Try a wider canal or a steeper bed slope.")
        des = h.rect_design(Q, 1 / i["inv"], i["n"], i["B_rect"])
    fb = i.get("freeboard")
    freeboard = iscodes.min_freeboard(Q, lined)[0] if fb is None else fb
    if des.D + freeboard > des.section.y[-1]:
        raise ValueError(f"These values need a canal {des.D:.1f} m deep, which is beyond what this app draws (10 m). "
                         "Try a wider section.")
    return Case(des, lined, freeboard, i.get("position") or iscodes.CUTTING, d_mm,
                i.get("lining") or next(iter(iscodes.LININGS)), i.get("bank_soil"), n_k, i.get("thickness"))
