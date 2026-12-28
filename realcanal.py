"""A real canal, the Upper Chenab Canal in Punjab (Pakistan): published data beside the app's results. No Streamlit here.

Two papers describe it. Each run takes all its inputs from one paper, because their bed widths differ (85 m and 107 m).
Nothing is fitted to improve the match, except n in `design()`, which is fitted to the design discharge as everywhere in the app.
"""
from __future__ import annotations

import hydraulics as h

PAPER_2009 = ("Shakir and Khan (2009), Water Resources Management, on sediment management at Marala Barrage",
              "https://www.academia.edu/51093225/Impact_of_Structural_Interventions_on_Sediment_Management_of_Large_Canals_"
              "A_Case_Study_of_Marala_Barrage_Pakistan")
PAPER_2024 = ("Hydrology 2024, 11(5), 63, Section 2.1", "https://www.mdpi.com/2306-5338/11/5/63")

DESIGN, MEASURED, ASSUMED = "Design", "Measured", "Assumed"

SIDE_SLOPE = 0.5        # H:V. Neither paper gives it
N_EARTH = 0.020         # IS 7112 Annex D, Table 3 note 1, for more than 15 cumecs: what the Design tab uses

# 2009 paper, table of Section 3.1
Q_FULL, B_DESIGN, D_DESIGN, INV_DESIGN, V_DESIGN, D50 = 467.0, 85.0, 3.66, 6520, 1.49, 0.20
SILT = 0.50             # m, upper reach by 2006, 2009 paper, Section 5

# 2024 paper, ten years of records: only the largest and the smallest values are printed
B_RECORDS, S_RECORDS = 107.0, 0.00015
LARGEST, SMALLEST = (424.84, 3.44), (84.125, 0.69)      # discharge (cumecs), depth (m)

DATA = [
    ("Full discharge", "467 cumecs", DESIGN, "2009"), ("Bed width", "85 m", DESIGN, "2009"),
    ("Full depth", "3.66 m", DESIGN, "2009"), ("Bed slope", "1 in 6,520", DESIGN, "2009"),
    ("Mean velocity", "1.49 m/s", DESIGN, "2009"), ("Silt size d50", "0.20 mm", "Not stated", "2009"),
    ("Silt on the bed, upper reach, by 2006", "about 50 cm", MEASURED, "2009"),
    ("Largest discharge and depth, 2012 to 2022", "424.84 cumecs, 3.44 m", MEASURED, "2024"),
    ("Smallest discharge and depth, 2012 to 2022", "84.125 cumecs, 0.69 m", MEASURED, "2024"),
    ("Bed width and slope used with these records", "107 m, 0.00015", "Not stated", "2024"),
    ("Side slope", "0.5 : 1", ASSUMED, "not published"),
    ("Roughness n", "0.020", ASSUMED, "IS 7112 Annex D, Table 3 note 1"),
]


def depth(Q: float, B: float, S: float, n: float = N_EARTH) -> float:
    """Depth (m) the app works out for this discharge."""
    return h.normal_depth(h.trapezoid(B, SIDE_SLOPE), Q, n, S)


def comparison() -> list[tuple[str, str, float, float, float]]:
    """(case, kind of published value, published depth, the app's depth, difference in %)"""
    runs = [("Full discharge, 467 cumecs", DESIGN, D_DESIGN, depth(Q_FULL, B_DESIGN, 1 / INV_DESIGN)),
            ("Largest flow, 424.84 cumecs", MEASURED, LARGEST[1], depth(LARGEST[0], B_RECORDS, S_RECORDS)),
            ("Smallest flow, 84.125 cumecs", MEASURED, SMALLEST[1], depth(SMALLEST[0], B_RECORDS, S_RECORDS))]
    return [(case, kind, theirs, ours, 100 * (ours / theirs - 1)) for case, kind, theirs, ours in runs]


def design() -> h.Design:
    """The canal as designed, with n fitted to its design discharge."""
    sec, S = h.trapezoid(B_DESIGN, SIDE_SLOPE), 1 / INV_DESIGN
    return h.Design("Published design", sec, Q_FULL, D_DESIGN, S, h._calibrate_n(sec, D_DESIGN, Q_FULL, S),
                    Q_FULL / sec.props(D_DESIGN)[0], [], {"m": 1.0})
