"""
CanalSmart 3D - hydraulics engine.

Theory: S.K. Garg, "Irrigation Engineering and Hydraulic Structures",
Ch 3 (channel losses), Ch 4 (Kennedy, Lacey, sediment), Ch 5 (lined canals, economics of lining).
Codes: IS 7112 (unlined alluvial canals), IS 10430 (lined canals).
All units SI: metres, seconds, cumecs.
"""
from __future__ import annotations

import math
from dataclasses import dataclass, field

import numpy as np

G = 9.81
NU = 1.0e-6          # kinematic viscosity of water at ~20 C (m2/s)
RHO_W = 1000.0
SG_SED = 2.65        # specific gravity of sediment (quartz)

# Garg Table 4.6 - average particle size for alluvial materials (mm)
SOIL_TABLE = [
    ("Very fine silt", 0.065),   # book gives 0.05 to 0.08
    ("Fine silt", 0.12),
    ("Medium silt", 0.16),
    ("Standard silt", 0.32),     # f = 1.0
    ("Medium sand", 0.51),
    ("Coarse sand", 0.73),
    ("Fine bajri and sand", 0.89),
    ("Medium bajri and sand", 1.29),
]

# Garg Table 4.2 - critical velocity ratio m (Kennedy)
CVR_TABLE = [
    ("Silt of river Indus", 0.7),
    ("Light sandy silt (North Indian rivers)", 1.0),
    ("Light sandy silt, a little coarser", 1.1),
    ("Sandy, loamy silt", 1.2),
    ("Debris of hard soil", 1.3),
]

# Garg Table 3.9 - channel losses (seepage and evaporation together) by the soil the
# channel is cut through, cumecs per million m2 of wetted area
CHANNEL_LOSS_TABLE = [
    ("Rocks", 0.9),
    ("Black cotton soil", 1.6),
    ("Alluvial red soil", 2.5),
    ("Decayed rock, gravel", 3.0),
    ("Loose sandy soil", 5.5),
]

# Garg Table 5.1 - stabilised seepage after lining, cumecs per million m2 of wetted area
LINING_LOSS_TABLE = [
    ("Cement concrete 1:3:6, 10 cm", 0.007),
    ("Tiles in 1:3 cement mortar, two layers", 0.009),
    ("Cement lime concrete, 10 cm", 0.13),
]


# ---------------------------------------------------------------------------
# Basic formulas
# ---------------------------------------------------------------------------
def silt_factor(d_mm: float) -> float:
    """Lacey silt factor f = 1.76 sqrt(d), Garg eq 4.24."""
    return 1.76 * math.sqrt(d_mm)


def kennedy_v0(depth: float, m: float) -> float:
    """Kennedy critical velocity V0 = 0.55 m y^0.64, Garg eq 4.19."""
    return 0.55 * m * depth ** 0.64


def kutter_v(R: float, S: float, n: float) -> float:
    """Kutter's formula (SI), Garg eq 4.20."""
    a = 23.0 + 0.00155 / S
    return (1.0 / n + a) / (1.0 + a * n / math.sqrt(R)) * math.sqrt(R * S)


def manning_q(A: float, P: float, n: float, S: float) -> float:
    if A <= 0 or P <= 0:
        return 0.0
    return A / n * (A / P) ** (2.0 / 3.0) * math.sqrt(S)


def _bisect(f, lo, hi, iters=200):
    flo = f(lo)
    for _ in range(iters):
        mid = 0.5 * (lo + hi)
        fm = f(mid)
        if (fm > 0) == (flo > 0):
            lo, flo = mid, fm
        else:
            hi = mid
    return 0.5 * (lo + hi)


# ---------------------------------------------------------------------------
# Cross-section geometry (generic, symmetric).
# A section is a half-profile: arrays y (height above lowest bed point)
# and x (half-width at that height), y increasing from 0.
# This lets the same code handle trapezoidal, rectangular and the rounded
# lined sections of IS 10430, and a flat silt deposit inside any of them.
# ---------------------------------------------------------------------------
@dataclass
class Section:
    kind: str
    y: np.ndarray            # heights (m) from lowest bed point, increasing
    x: np.ndarray            # half-width (m) at each height
    params: dict = field(default_factory=dict)

    def half_width(self, h: float) -> float:
        return float(np.interp(h, self.y, self.x))

    def _profile(self, lo: float, hi: float, npts: int = 400):
        ys = np.linspace(lo, hi, npts)
        xs = np.interp(ys, self.y, self.x)
        return ys, xs

    def props(self, wl: float, silt: float = 0.0):
        """Area, wetted perimeter, hydraulic radius, top width for water level
        `wl` (m above lowest bed) with a flat silt deposit up to `silt`."""
        if wl <= silt:
            return 0.0, 0.0, 0.0, 0.0
        ys, xs = self._profile(silt, wl)
        A = 2.0 * float(np.trapezoid(xs, ys))
        side = float(np.sum(np.hypot(np.diff(xs), np.diff(ys))))
        bottom = 2.0 * self.half_width(silt)
        P = 2.0 * side + bottom
        T = 2.0 * self.half_width(wl)
        return A, P, A / P, T


def _extend_top(y, x, top_extra=3.0, z_last=None):
    """Extend the last side line upwards (for freeboard / overtopping)."""
    if z_last is None:
        z_last = (x[-1] - x[-2]) / (y[-1] - y[-2]) if y[-1] != y[-2] else 0.0
    y2 = np.append(y, y[-1] + top_extra)
    x2 = np.append(x, x[-1] + z_last * top_extra)
    return y2, x2


def trapezoid(B: float, z: float, height: float = 10.0) -> Section:
    y = np.array([0.0, height])
    x = np.array([B / 2.0, B / 2.0 + z * height])
    return Section("Unlined trapezoidal", y, x, {"B": B, "z": z})


def rectangle(B: float, height: float = 10.0) -> Section:
    y = np.array([0.0, height])
    x = np.array([B / 2.0, B / 2.0])
    return Section("Rectangular (RCC)", y, x, {"B": B})


def _rounded_corner(radius: float, theta: float, npts: int = 40):
    """Circular arc tangent to the bed (slope 0) and to a side of angle theta
    (theta measured from horizontal). Returns dx, dy offsets from tangent
    point on bed."""
    phi = np.linspace(0.0, theta, npts)
    return radius * np.sin(phi), radius * (1.0 - np.cos(phi))


def lined_triangular(D: float, cot_theta: float = 1.25, height_extra=10.0) -> Section:
    """IS 10430 / Garg Fig 5.3: triangular section with rounded bottom,
    radius = full supply depth D."""
    th = math.atan(1.0 / cot_theta)
    dx, dy = _rounded_corner(D, th)
    y, x = _extend_top(dy, dx, height_extra, z_last=cot_theta)
    return Section("Lined triangular", y, x, {"D": D, "cot_theta": cot_theta})


def lined_trapezoidal(B: float, D: float, cot_theta: float = 1.25, height_extra=10.0) -> Section:
    """IS 10430 / Garg Fig 5.4: trapezoidal section with rounded corners,
    corner radius = full supply depth D."""
    th = math.atan(1.0 / cot_theta)
    dx, dy = _rounded_corner(D, th)
    y, x = _extend_top(dy, B / 2.0 + dx, height_extra, z_last=cot_theta)
    return Section("Lined trapezoidal", y, x, {"B": B, "D": D, "cot_theta": cot_theta})


# ---------------------------------------------------------------------------
# Design methods
# ---------------------------------------------------------------------------
@dataclass
class Design:
    method: str
    section: Section
    Q: float
    D: float
    S: float
    n: float               # Manning n used for silting analysis
    V: float
    steps: list = field(default_factory=list)
    extra: dict = field(default_factory=dict)

    @property
    def B(self):
        return self.section.params.get("B", 0.0)


def kennedy_given_slope(Q, S, m, n_kutter, z=0.5):
    """Garg Ex 4.6 procedure: slope known, find depth where Kutter V = V0."""
    def b_of(D):
        V0 = kennedy_v0(D, m)
        A = Q / V0
        return A / D - z * D, V0, A

    def f(D):
        B, V0, A = b_of(D)
        if B <= 0:
            return -1.0
        P = B + 2 * D * math.sqrt(1 + z * z)
        return kutter_v(A / P, S, n_kutter) - V0

    # Scan for the realistic (largest) root: f > 0 below it, f < 0 above it.
    grid = np.linspace(0.1, 30.0, 3000)
    vals = [f(D) for D in grid]
    idx = None
    for i in range(len(grid) - 1):
        if vals[i] > 0 and vals[i + 1] <= 0:
            idx = i
    if idx is None:
        raise ValueError("No Kennedy section exists for this bed slope, because V never reaches V0. Try a steeper slope, such as 1 in 4000 or 1 in 3000, or a lower m.")
    D = _bisect(f, grid[idx], grid[idx + 1])
    B, V0, A = b_of(D)
    P = B + 2 * D * math.sqrt(1 + z * z)
    sec = trapezoid(B, z)
    n_man = _calibrate_n(sec, D, Q, S)
    steps = [
        f"Critical velocity: V0 = 0.55 x m x D^0.64 = 0.55 x {m} x {D:.3f}^0.64 = {V0:.3f} m/s",
        f"Area: A = Q / V0 = {Q} / {V0:.3f} = {A:.2f} m2",
        f"Bed width from A = (B + {z}D) D: B = {B:.2f} m",
        f"Wetted perimeter P = B + 2D sqrt(1+z^2) = {P:.2f} m, R = A/P = {A/P:.3f} m",
        f"Kutter velocity with n = {n_kutter}, S = 1 in {1/S:.0f}: V = {kutter_v(A/P, S, n_kutter):.3f} m/s",
        f"Depth was iterated until V = V0. Result: D = {D:.2f} m, B = {B:.2f} m",
    ]
    return Design("Kennedy", sec, Q, D, S, n_man, Q / A, steps, {"V0": V0, "m": m})


def kennedy_given_ratio(Q, ratio, m, n_kutter, z=0.5):
    """Garg Ex 4.7 procedure: B/D known, find D from continuity, then slope."""
    def g(D):
        return (ratio * D + z * D) * D * kennedy_v0(D, m) - Q
    D = _bisect(g, 0.01, 50)
    B = ratio * D
    A = (B + z * D) * D
    P = B + 2 * D * math.sqrt(1 + z * z)
    V0 = kennedy_v0(D, m)
    # find S such that Kutter V = V0 (V increases with S)
    lnS = _bisect(lambda ls: kutter_v(A / P, math.exp(ls), n_kutter) - V0,
                  math.log(1e-6), math.log(1e-1))
    S = math.exp(lnS)
    sec = trapezoid(B, z)
    n_man = _calibrate_n(sec, D, Q, S)
    steps = [
        f"With B = {ratio}D: Q = (B + {z}D) D x 0.55 m D^0.64, solved D = {D:.2f} m",
        f"B = {ratio} x {D:.2f} = {B:.2f} m, A = {A:.2f} m2, P = {P:.2f} m, R = {A/P:.3f} m",
        f"V0 = {V0:.3f} m/s",
        f"Slope found from Kutter's formula (n = {n_kutter}) so that V = V0: S = 1 in {1/S:.0f}",
    ]
    return Design("Kennedy", sec, Q, D, S, n_man, V0, steps, {"V0": V0, "m": m})


def lacey(Q, f, z=0.5):
    """Garg art 4.7.4, eqs 4.23 to 4.28; section solved as in Ex 4.9."""
    V = (Q * f * f / 140.0) ** (1.0 / 6.0)
    R = 2.5 * V * V / f
    A = Q / V
    P = 4.75 * math.sqrt(Q)
    S = f ** (5.0 / 3.0) / (3340.0 * Q ** (1.0 / 6.0))
    k = 2 * math.sqrt(1 + z * z) - z
    disc = P * P - 4 * k * A
    if disc < 0:
        raise ValueError("No trapezoidal section fits Lacey A and P for these inputs")
    D = (P - math.sqrt(disc)) / (2 * k)
    B = P - 2 * D * math.sqrt(1 + z * z)
    sec = trapezoid(B, z)
    n_man = _calibrate_n(sec, D, Q, S)
    steps = [
        f"Velocity: V = (Q f^2 / 140)^(1/6) = ({Q} x {f:.3f}^2 / 140)^(1/6) = {V:.3f} m/s",
        f"Hydraulic radius: R = (5/2) V^2 / f = {R:.3f} m",
        f"Area: A = Q / V = {A:.2f} m2",
        f"Wetted perimeter: P = 4.75 sqrt(Q) = {P:.2f} m",
        f"Section from P = B + 2D sqrt(1+z^2) and A = (B + zD) D: D = {D:.2f} m, B = {B:.2f} m",
        f"Bed slope: S = f^(5/3) / (3340 Q^(1/6)) = 1 in {1/S:.0f}",
    ]
    return Design("Lacey", sec, Q, D, S, n_man, V, steps, {"f": f, "R_lacey": R})


def _calibrate_n(sec: Section, D, Q, S):
    """Manning n that reproduces the design discharge at the design depth.
    Used so that silting is judged against the same design."""
    A, P, R, _ = sec.props(D)
    return A * R ** (2 / 3) * math.sqrt(S) / Q


def normal_depth(sec: Section, Q, n, S, silt=0.0, hmax=None):
    hmax = hmax or (sec.y[-1] - 0.01)
    f = lambda h: manning_q(*sec.props(h, silt)[:2], n, S) - Q
    if f(hmax) < 0:
        return float("inf")
    return _bisect(f, silt + 1e-4, hmax)


def lined_design(Q, S, n, shape="triangular", cot_theta=1.25, B_over_D=2.0, B=None):
    """Manning design of IS 10430 lined sections (Garg art 5.5)."""
    def make(D):
        if shape == "triangular":
            return lined_triangular(D, cot_theta)
        bw = B if B is not None else B_over_D * D
        return lined_trapezoidal(bw, D, cot_theta)

    def f(D):
        sec = make(D)
        A, P, _, _ = sec.props(D)
        return manning_q(A, P, n, S) - Q

    D = _bisect(f, 0.05, 30)
    sec = make(D)
    A, P, R, T = sec.props(D)
    th = math.atan(1 / cot_theta)
    name = "Lined triangular" if shape == "triangular" else "Lined trapezoidal"
    steps = [
        f"{name} section, side slope {cot_theta}:1 (theta = {math.degrees(th):.1f} deg), corner radius = D",
        f"Manning: Q = (1/n) A R^(2/3) S^(1/2) with n = {n}, S = 1 in {1/S:.0f}",
        f"Depth solved: D = {D:.2f} m" + ("" if shape == "triangular" else f", B = {sec.params['B']:.2f} m"),
        f"A = {A:.2f} m2, P = {P:.2f} m, R = {R:.3f} m, V = {Q/A:.2f} m/s",
    ]
    return Design(name, sec, Q, D, S, n, Q / A, steps)


def rect_design(Q, S, n, B):
    sec = rectangle(B)
    D = normal_depth(sec, Q, n, S)
    A, P, R, _ = sec.props(D)
    steps = [f"Rectangular section, B = {B} m, Manning n = {n}",
             f"Normal depth solved: D = {D:.2f} m, V = {Q/A:.2f} m/s"]
    return Design("Rectangular (RCC)", sec, Q, D, S, n, Q / A, steps)


def rect_design_ratio(Q, S, n, ratio=2.0):
    """Rectangular section with a chosen B/D."""
    B = _bisect(lambda b: b - ratio * normal_depth(rectangle(b), Q, n, S), 0.5, 100.0, iters=40)
    return rect_design(Q, S, n, round(B, 2))


# ---------------------------------------------------------------------------
# Silting analysis
# ---------------------------------------------------------------------------
def settling_velocity(d_mm: float) -> float:
    """Ferguson and Church (2004) fall velocity for natural grains (m/s)."""
    d = d_mm / 1000.0
    Rr = SG_SED - 1
    return Rr * G * d * d / (18 * NU + math.sqrt(0.75 * 1.0 * Rr * G * d ** 3))


def rouse_number(d_mm: float, R: float, S: float) -> float:
    """Rouse number w / (kappa u*). <0.8 wash load, 0.8-2.5 suspended,
    >2.5 bed load. (Rouse equation: Garg eq 4.40)."""
    u_star = math.sqrt(G * R * S)
    return settling_velocity(d_mm) / (0.4 * u_star)


def transport_mode(rouse: float) -> str:
    if rouse < 0.8:
        return "Wash load: stays suspended, travels to tail"
    if rouse < 2.5:
        return "Suspended load: partly settles in slow reaches"
    return "Bed load: rolls on bed, deposits near head and above falls"


@dataclass
class SiltResult:
    silt: float
    n: float
    capacity: float          # Q possible at design FSL
    capacity_loss_pct: float
    wl_same_q: float         # water level (above original bed) for design Q
    wl_rise: float
    freeboard_left: float
    velocity: float
    area: float
    overtopping: bool


def silt_effect(des: Design, silt: float, n_increase_pct: float = 0.0, freeboard: float = 0.5):
    n2 = des.n * (1 + n_increase_pct / 100.0)
    A, P, _, _ = des.section.props(des.D, silt)
    cap = manning_q(A, P, n2, des.S)
    bank = des.D + freeboard
    wl = normal_depth(des.section, des.Q, n2, des.S, silt, hmax=des.section.y[-1] - 0.01)
    A2 = des.section.props(wl, silt)[0] if math.isfinite(wl) else float("nan")
    return SiltResult(
        silt=silt, n=n2, capacity=cap,
        capacity_loss_pct=100 * (1 - cap / des.Q),
        wl_same_q=wl, wl_rise=wl - des.D, freeboard_left=bank - wl,
        velocity=des.Q / A2 if A2 and A2 > 0 else float("nan"), area=A2,
        overtopping=wl > bank,
    )


def silt_volume_per_km(des: Design, silt: float) -> float:
    """Deposited silt volume (m3 per km of canal)."""
    if silt <= 0:
        return 0.0
    ys, xs = des.section._profile(0.0, silt)
    return 2.0 * float(np.trapezoid(xs, ys)) * 1000.0


def capacity_over_time(des: Design, rate_cm_per_year: float, years: int = 15,
                       n_increase_pct_per_year: float = 0.0):
    out = []
    for t in range(0, years + 1):
        s = rate_cm_per_year / 100.0 * t
        s = min(s, des.D * 0.95)
        r = silt_effect(des, s, n_increase_pct_per_year * t)
        out.append((t, s, r.capacity, r.capacity_loss_pct))
    return out


# ---------------------------------------------------------------------------
# Seepage along the canal (Garg art 3.8, Table 3.9, eqs 3.4 and 3.5)
# ---------------------------------------------------------------------------
def loss_per_km(rate: float, wetted_perimeter: float) -> float:
    """Loss (cumecs per km) for a rate in cumecs per million m2 of wetted area."""
    return rate * wetted_perimeter * 1000.0 / 1e6


def loss_up_formula(B: float, D: float) -> float:
    """U.P. formula, Garg eq 3.4: loss in cumecs per km."""
    return (B + D) ** (2.0 / 3.0) / 200.0


def loss_rate_punjab(Q: float) -> float:
    """Punjab formula, Garg eq 3.5: loss in cumecs per million m2 of wetted area."""
    return 1.9 * Q ** (1.0 / 6.0)


@dataclass
class SeepageResult:
    x: np.ndarray            # distance from head (km)
    q: np.ndarray            # discharge there (cumecs)
    q_tail: float
    lost: float
    lost_pct: float
    tail_depth: float
    dry_km: float            # distance at which the canal runs dry (inf if rate is 0)


def seepage_along(des: Design, rate: float, length_km: float, npts: int = 101) -> SeepageResult:
    """Discharge along a canal with no offtakes, entering at the design discharge.

    dQ/dx = -rate x P(Q), where P belongs to the normal depth of the discharge still
    flowing, so the loss per km falls as the canal empties. P and Q are both known
    functions of depth, so x is integrated over depth and then inverted."""
    x = np.linspace(0.0, length_km, npts)
    if rate <= 0:
        return SeepageResult(x, np.full(npts, des.Q), des.Q, 0.0, 0.0, des.D, float("inf"))
    depth = np.linspace(des.D, des.D * 1e-3, 300)
    A, P = np.array([des.section.props(d)[:2] for d in depth]).T
    q = np.array([manning_q(a, p, des.n, des.S) for a, p in zip(A, P)])
    q *= des.Q / q[0]
    km_per_cumec = 1.0 / loss_per_km(rate, P)
    dist = np.concatenate([[0.0], np.cumsum(-np.diff(q) * (km_per_cumec[1:] + km_per_cumec[:-1]) / 2)])
    qx = np.interp(x, dist, q, right=0.0)
    tail = float(qx[-1])
    return SeepageResult(x, qx, tail, des.Q - tail, 100 * (1 - tail / des.Q),
                         float(np.interp(length_km, dist, depth, right=0.0)), float(dist[-1]))


# ---------------------------------------------------------------------------
# Economics of lining (Garg art 5.3, eqs 5.1 to 5.4)
# ---------------------------------------------------------------------------
def lining_bc_ratio(seepage_unlined, seepage_lined, wetted_perimeter, lining_perimeter,
                    revenue_per_cumec, maint_unlined_per_m2, maint_saving_fraction,
                    lining_cost_per_m2, life_years, interest_pct, length_m=1000.0):
    """Returns dict for 1 km reach. Seepage in cumecs per million m2 of wetted area."""
    wetted_area = wetted_perimeter * length_m
    saved_cumec = (seepage_unlined - seepage_lined) * wetted_area / 1e6
    benefit_water = saved_cumec * revenue_per_cumec
    benefit_maint = maint_saving_fraction * maint_unlined_per_m2 * wetted_area
    C = lining_perimeter * length_m * lining_cost_per_m2
    dep = C / life_years
    interest = C / 2.0 * interest_pct / 100.0
    benefits = benefit_water + benefit_maint
    costs = dep + interest
    return {"saved_cumec": saved_cumec, "benefit_water": benefit_water,
            "benefit_maint": benefit_maint, "benefits": benefits,
            "capital": C, "depreciation": dep, "interest": interest,
            "costs": costs, "bc": benefits / costs}
