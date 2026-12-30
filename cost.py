"""What it takes to build one canal section: earthwork, lining, and their cost at the user's rates. No Streamlit here.

Quantities are per metre of canal, from the designed section (IS 1200 Part 1 measures earthwork in m³). Heights are in m above
the bed. The app gives no rates: they come from the Schedule of Rates of the state.
"""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np

import designer as dz
import hydraulics as h
import iscodes

CUT, FILL, LINING, CONCRETE = "Excavation", "Filling for the banks", "Lining", "Reinforced concrete"
LAYER, OTHER = "Layers under the lining", "Other lining items"
UNITS = {OTHER: "m²"}          # everything else is in m³


def rupees(x: float) -> str:
    """Rs in lakh and crore."""
    for unit, name in ((1e7, " crore"), (1e5, " lakh")):
        if x >= unit:
            return f"Rs {x / unit:,.2f}{name}"
    return f"Rs {x:,.0f}"


@dataclass
class Quantities:
    """m³ per metre of canal. Heights in m above the bed."""
    top: float                      # top of bank
    ground: float
    banks: tuple[float, float]      # top widths: inspection bank, other bank
    outside: float                  # outside slope of the banks, H:1V
    shell: float                    # thickness of lining, or of RCC walls and bed. 0 for an unlined canal
    items: dict[str, float]
    steps: list[str]
    lined_area: float = 0.0         # m² of lining per metre of canal

    @property
    def spare_earth(self):
        """Excavated earth left after the banks are made. Negative: earth has to be brought."""
        return self.items[CUT] - self.items.get(FILL, 0.0)


def quantities(case: dz.Case, ground: float | None, outside: float, shell: float,
               layer: float = 0.0) -> Quantities:
    """`layer` is the thickness of sand, soil or gravel put under the lining.
    `ground` None, or above the banks: the whole canal is cut, with the banks level with the ground."""
    des, sec = case.des, case.des.section
    top = des.D + case.freeboard
    rows = iscodes.LINED_BANK_WIDTH if case.lined else iscodes.UNLINED_BANK_WIDTH
    banks = iscodes.bank_width(des.Q, case.lined) or (rows[0] if des.Q < rows[0][0] else rows[-1])[2:]
    g = top if ground is None else min(ground, top)
    rcc = case.lined and "cot_theta" not in sec.params
    wall = shell if rcc else 0.0            # the banks stand behind the walls of an RCC section
    at = max(g, 0.0)
    water_way = sec.props(at)[0] if at > 0 else 0.0
    around = lambda y: sec.props(y)[1] if y > 0 else 0.0

    steps = [f"Top of bank above the bed = D + freeboard = {des.D:.2f} + {case.freeboard:.2f} = {top:.2f} m. "
             f"Ground above the bed = {g:.2f} m"]
    items = {}
    if rcc:
        dug = (des.B + 2 * wall) * max(g + shell, 0.0)
        body = (des.B + 2 * wall) * shell + 2 * wall * top
        steps.append(f"Excavation = (B + 2t) x (ground + t) = ({des.B:.2f} + 2 x {wall:.2f}) x ({g:.2f} + {shell:.2f}) = {dug:.2f} m²")
        steps.append(f"Reinforced concrete = bed + two walls = ({des.B:.2f} + 2 x {wall:.2f}) x {shell:.2f} + 2 x {wall:.2f} x {top:.2f} "
                     f"= {body:.3f} m²")
        displaced = 0.0
    else:
        body = around(top) * shell
        under = shell + layer
        dug = water_way + around(at) * under
        displaced = (around(top) - around(at)) * under
        steps.append(f"Excavation = area of the section below the ground = {water_way:.2f} m²" if not shell else
                     f"Excavation = area below the ground + room for the lining{' and its layers' if layer else ''} = {water_way:.2f} + "
                     f"{around(at):.2f} x {under:.3f} "
                     f"= {dug:.2f} m²")
        if shell:
            steps.append(f"Lining = perimeter up to the top of bank x thickness = {around(top):.2f} x {shell:.3f} = {body:.3f} m²")
            if layer:
                steps.append(f"Layers under the lining = {around(top):.2f} x {layer:.3f} = {around(top) * layer:.3f} m²")
    items[CUT] = dug
    height = top - g
    if height > 1e-6:
        # From the canal side out to the outside slope, for both banks. Below the bed the filling runs right across.
        edge, fill = sec.half_width(top) + wall, 0.0
        y = np.linspace(at, top, 2001)
        for width in banks:
            outer = lambda v: edge + width + outside * (top - v)
            fill += float(np.trapezoid(outer(y) - np.interp(y, sec.y, sec.x) - wall, y))
            if g < 0:
                fill += -g * outer(g / 2)
        if g < 0:                       # the bed slab of an RCC section stands in that filling
            fill -= (des.B + 2 * wall) * min(wall, -g)
        items[FILL] = max(0.0, fill - displaced)
        steps.append(f"Filling = two banks, {banks[0]:g} m and {banks[1]:g} m wide at the top, {height:.2f} m above the ground, outside slope "
                     f"{outside:g}:1 = {items[FILL]:.2f} m²")
    if shell:
        items[CONCRETE if rcc else LINING] = body
    if layer and shell and not rcc:
        items[LAYER] = around(top) * layer
    return Quantities(top, g, tuple(banks), outside, shell, items, steps, around(top) if shell and not rcc else 0.0)


@dataclass
class Estimate:
    km: float
    volumes: dict[str, float]       # over the whole length, m³ (UNITS names the others)
    costs: dict[str, float]         # Rs, only the items with a rate
    extra: float                    # %

    @property
    def missing(self):
        return [name for name, v in self.volumes.items() if v and name not in self.costs]

    @property
    def works(self):
        return sum(self.costs.values())

    @property
    def total(self):
        """None until every item of this canal has its rate."""
        return None if self.missing else self.works * (1 + self.extra / 100)


def estimate(q: Quantities, km: float, rates: dict[str, float | None], extra: float = 0.0) -> Estimate:
    volumes = {name: area * km * 1000 for name, area in q.items.items()}
    if q.lined_area and rates.get(OTHER):       # joints, film, drains: at a rate per m² of lining, when the user has one
        volumes[OTHER] = q.lined_area * km * 1000
    return Estimate(km, volumes, {name: v * rates[name] for name, v in volumes.items() if rates.get(name)}, extra)


def estimate_steps(e: Estimate, rates: dict) -> list[str]:
    out = [f"{name} = {v / e.km / 1000:.3f} {'m' if name in UNITS else 'm²'} x {e.km * 1000:,.0f} m = {v:,.0f} {UNITS.get(name, 'm³')}"
           + (f", x Rs {rates[name]:,g} = {rupees(e.costs[name])}" if name in e.costs else "") for name, v in e.volumes.items()]
    if e.total is not None:
        out.append(f"Total = {rupees(e.works)}" + (f" + {e.extra:g}% = {rupees(e.total)}" if e.extra else ""))
    return out


def lining_thickness(Q: float, D: float) -> int:
    """Upper value (mm) of IS 3873 Table 1 for concrete. The thicker of the rows for the discharge and for the depth."""
    return max(iscodes._concrete_row(Q, 1)[4], iscodes._concrete_row(D, 2)[4])


def alternatives(case: dz.Case) -> dict[str, dz.Case]:
    """Quick designs of the other kinds for the same discharge, to compare the cost with."""
    des, out = case.des, {}
    unlined = not case.lined
    lined = case.lined and "cot_theta" in des.section.params
    if not unlined:
        for z in (1.5, 1.0, 0.5):       # Lacey gives no trapezoid for a flat side slope in a small canal
            try:
                out["Unlined"] = dz.solve(dict(dz.sample(dz.UNLINED), method=dz.BY_SOIL, Q=des.Q, d_mm=dz.STANDARD_SILT, z=z))
                break
            except ValueError:
                pass
    if not lined:
        try:
            other = dz.solve(dict(dz.sample(dz.LINED), Q=des.Q, inv=1 / des.S))
            other.thickness = lining_thickness(des.Q, other.des.D)
            out["Lined"] = other
        except ValueError:
            pass
    return out
