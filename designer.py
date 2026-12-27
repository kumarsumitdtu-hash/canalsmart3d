"""From the values the user types in to a designed canal. No Streamlit here, so it can be tested alone.

`solve` takes one flat dict of inputs. `missing` lists what still has to be filled in for that kind of canal.
"""
from __future__ import annotations

import math
from dataclasses import dataclass

import hydraulics as h
import iscodes

UNLINED, LINED, RCC = "Unlined (earth)", "Lined", "Rectangular (RCC)"
SURFACES = [UNLINED, LINED, RCC]
BY_SOIL, BY_SLOPE, BY_RATIO = "Soil type (Lacey)", "Bed slope (Kennedy)", "B/D ratio (Kennedy)"
METHODS = [BY_SOIL, BY_SLOPE, BY_RATIO]
TRAPEZOIDAL, TRIANGULAR = "Trapezoidal", "Triangular"
SHAPES = [TRAPEZOIDAL, TRIANGULAR]

SOILS = dict(h.SOIL_TABLE)
OWN_F = "Enter silt factor f"
CVR = {f"{name} (m = {m})": m for name, m in h.CVR_TABLE}
CVR_LABEL = {m: label for label, m in CVR.items()}

# What the user has to give, by kind of canal: key -> name shown on the page.
NAMES = {"Q": "Design discharge Q", "soil": "Bed soil", "f_own": "Silt factor f", "cvr": "Silt type", "inv": "Bed slope",
         "ratio": "B/D ratio", "lining": "Lining material", "bank_soil": "Soil behind the lining", "B_rect": "Width B",
         "z": "Side slope", "n": "Roughness n", "d_mm": "Silt size", "freeboard": "Freeboard",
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


SAMPLE = dict(surface=UNLINED, method=BY_SOIL, Q=10.0, soil="Standard silt", z=0.5, freeboard=None,
              position=iscodes.CUTTING, bank_soil=iscodes.ALLUVIAL)


def needed(i: dict) -> list[str]:
    surface = i["surface"]
    if surface == UNLINED:
        by = {BY_SOIL: ["soil"] + (["f_own"] if i.get("soil") == OWN_F else []),
              BY_SLOPE: ["inv", "cvr", "n", "d_mm"], BY_RATIO: ["ratio", "cvr", "n", "d_mm"]}
        return ["Q", *by[i["method"]], "z"]
    if surface == LINED:
        return ["Q", "inv", "lining", "bank_soil", *(["thickness"] if i.get("Q") and i.get("lining") else []),
                *(["ratio"] if i["shape"] == TRAPEZOIDAL else []), "z", "n", "d_mm"]
    return ["Q", "inv", "B_rect", "n", "d_mm"]


def missing(i: dict) -> list[str]:
    """Names of the values that are still empty. Freeboard is empty only when it is to come from the code."""
    hidden = {"z"} if i["surface"] == LINED and i.get("bank_soil") is None else set()      # its options come with the soil
    return [NAMES[k] for k in needed(i) if i.get(k) is None and k not in hidden]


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
    thickness: str | None = None

    def checks(self):
        if self.lined:
            return iscodes.check_lined(self.des, self.freeboard, self.lining, self.bank_soil, self.position,
                                       self.thickness)
        return iscodes.check_unlined(self.des, self.freeboard, self.position, self.n_kutter,
                                     self.bank_soil or iscodes.ALLUVIAL)


def solve(i: dict) -> Case:
    """Design the canal. Raises ValueError, in words for the user, when no section fits the inputs."""
    empty = missing(i)
    if empty:
        raise ValueError("Please fill in: " + ", ".join(empty))
    Q, surface = i["Q"], i["surface"]
    lined = surface != UNLINED
    d_mm, n_k = i.get("d_mm"), None
    if surface == UNLINED:
        z = i["z"]
        if i["method"] == BY_SOIL:
            if i["soil"] == OWN_F:
                f = i["f_own"]
                d_mm = (f / 1.76) ** 2
            else:
                d_mm = SOILS[i["soil"]]
                f = h.silt_factor(d_mm)
            try:
                des = h.lacey(Q, f, z)
            except ValueError:
                raise ValueError("Lacey's equations give no trapezoidal section for these values. "
                                 "Try a steeper side slope such as 0.5, or a larger discharge.") from None
        else:
            m, n_k = CVR[i["cvr"]], i["n"]
            des = (h.kennedy_given_slope(Q, 1 / i["inv"], m, n_k, z) if i["method"] == BY_SLOPE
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
