"""Presentation-quality 3D view of a canal reach (Plotly).

Builds a canal reach with natural ground, embankments with a service
road, lining joints, a silt layer, a rippled water surface and a cut-away
front face that shows the cross-section. Vertical scale is exaggerated so the
section reads clearly; the caption says so.
"""
import math

import numpy as np
import plotly.graph_objects as go

import hydraulics as h

GRASS = [[0, "#4f7d39"], [0.5, "#6a9a48"], [1, "#86b35a"]]
EARTH = [[0, "#7a5a3a"], [0.5, "#94704b"], [1, "#a9845c"]]
CONCRETE = [[0, "#a7a9ac"], [0.5, "#c2c4c6"], [1, "#d9dadb"]]
ROAD = [[0, "#b8a888"], [1, "#cdbf9f"]]
SILT = [[0, "#5b3f24"], [0.5, "#6e4c2c"], [1, "#835c37"]]
WATER = [[0, "#0d47a1"], [0.5, "#1565c0"], [1, "#1e88e5"]]
FLOOD = [[0, "#b71c1c"], [0.5, "#d32f2f"], [1, "#e57373"]]
WATER_SLOW = [[0, "#8d6e3f"], [0.5, "#a1887f"], [1, "#bcaaa4"]]   # silt-laden, slow
LIGHT = dict(ambient=0.55, diffuse=0.75, specular=0.25, roughness=0.6, fresnel=0.15)
LIGHT_WATER = dict(ambient=0.6, diffuse=0.55, specular=0.12, roughness=0.5, fresnel=0.02)


def _noise(a, b, seed=1.0):
    """Smooth deterministic pseudo-noise for texture (no randomness)."""
    return (np.sin(0.37 * a * seed + 1.3 * b) + 0.6 * np.sin(1.1 * a - 0.7 * b * seed)
            + 0.3 * np.sin(2.3 * a + 2.9 * b)) / 1.9


class _Reach:
    """Centreline, straight when amp is 0; maps (chainage s, lateral offset y) to plan x, y."""

    def __init__(self, length, amp):
        self.L, self.amp = length, amp

    def centre(self, s):
        k = 2 * math.pi / self.L
        yc = self.amp * np.sin(k * s - 0.6)
        dy = self.amp * k * np.cos(k * s - 0.6)
        nrm = np.sqrt(1 + dy * dy)
        return s, yc, -dy / nrm, 1 / nrm

    def xy(self, s, lat):
        x0, y0, nx, ny = self.centre(s)
        return x0 + lat * nx, y0 + lat * ny


def _profile(des, freeboard, ground, levee_top=3.0, levee_slope=1.5, apron=9.0):
    """Lateral profile pieces (each as arrays of lateral y and level z)."""
    bank = des.D + freeboard
    ys = np.linspace(0, bank, 40)
    xs = np.array([des.section.half_width(v) for v in ys])
    inner_y = np.concatenate([-xs[::-1], xs])
    inner_z = np.concatenate([ys[::-1], ys])
    xt = xs[-1]
    toe = xt + levee_top + levee_slope * max(bank - ground, 0.0)
    road_y = np.array([xt, xt + levee_top])
    outer_y = np.array([xt + levee_top, toe, toe + apron * 0.5, toe + apron])
    outer_z = np.array([bank, ground, ground, ground])
    return dict(bank=bank, xt=xt, toe=toe, inner=(inner_y, inner_z), road=road_y,
                outer=(outer_y, outer_z), far=toe + apron)


def _surface(reach, S, lat, z, ve, colorscale, tex_seed, lighting=LIGHT, opacity=1.0, name=""):
    LAT, SS = np.meshgrid(lat, S)
    X, Y = reach.xy(SS, LAT)
    Z = np.broadcast_to(z, LAT.shape) * ve
    color = _noise(SS, LAT, tex_seed)
    return go.Surface(x=X, y=Y, z=Z, surfacecolor=color, colorscale=colorscale, showscale=False,
                      lighting=lighting, lightposition=dict(x=-1e4, y=-1e4, z=2e4), opacity=opacity,
                      hoverinfo="skip", name=name, cmin=-1, cmax=1)


def _face(reach, lat, ztop, zbot, ve, color, opacity=1.0, name=""):
    """Filled cut-away face at chainage 0 between two lateral lines."""
    xa, ya = reach.xy(np.zeros_like(lat), lat)
    n = len(lat)
    X = np.concatenate([xa, xa])
    Y = np.concatenate([ya, ya])
    Z = np.concatenate([np.asarray(ztop) * ve, np.asarray(zbot) * ve])
    i, j, k = [], [], []
    for a in range(n - 1):
        i += [a, a + 1]
        j += [a + 1, n + a + 1]
        k += [n + a, n + a]
    return go.Mesh3d(x=X, y=Y, z=Z, i=i, j=j, k=k, color=color, opacity=opacity, flatshading=True,
                     lighting=dict(ambient=0.9, diffuse=0.3), hoverinfo="skip", name=name)


def canal_3d(des: h.Design, silt=0.0, wl=None, freeboard=0.5, lined=False, curved=False,
             show_axes=False, ve=2.0, length=None, slow=False):
    wl = des.D if wl is None else wl
    width = 2 * des.section.half_width(des.D + freeboard)
    length = length or max(40.0, 3.2 * width)
    reach = _Reach(length, amp=(0.18 * width if curved else 0.0))
    ground = 0.55 * des.D                         # natural ground (partly in cutting)
    base = -0.6
    P = _profile(des, freeboard, ground)
    S = np.linspace(0, length, 90)
    traces = []

    # canal inner surface (lining or earth)
    iy, iz = P["inner"]
    traces.append(_surface(reach, S, iy, iz, ve, CONCRETE if lined else EARTH, 1.7, name="Canal"))
    # service roads on both banks
    for sgn in (-1, 1):
        ry = sgn * P["road"]
        traces.append(_surface(reach, S, np.sort(ry), np.full(2, P["bank"]), ve, ROAD, 3.1, name="Road"))
        oy, oz = P["outer"]
        lat = sgn * oy
        order = np.argsort(lat)
        traces.append(_surface(reach, S, lat[order], oz[order], ve, GRASS, 0.9, name="Ground"))

    # lining joints every 3 m (lined canals)
    if lined:
        for s0 in np.arange(3.0, length, 3.0):
            x, y = reach.xy(np.full_like(iy, s0), iy)
            traces.append(go.Scatter3d(x=x, y=y, z=iz * ve + 0.01, mode="lines",
                                       line=dict(color="#8a8c8f", width=2), hoverinfo="skip", showlegend=False))

    # silt deposit
    if silt > 0:
        sw = des.section.half_width(silt)
        traces.append(_surface(reach, S, np.linspace(-sw, sw, 12), np.full(12, silt), ve, SILT, 5.3, name="Silt"))

    # water surface with ripples
    over = math.isfinite(wl) and wl > P["bank"]
    if math.isfinite(wl):
        ww = P["toe"] if over else des.section.half_width(wl)
        lat = np.linspace(-ww, ww, 30)
        LAT, SS = np.meshgrid(lat, S)
        X, Y = reach.xy(SS, LAT)
        Z = np.full_like(LAT, wl * ve)
        ripple = np.sin(SS * 1.7 + LAT * 0.8) * np.sin(SS * 0.45 - LAT * 1.9)
        traces.append(go.Surface(x=X, y=Y, z=Z, surfacecolor=ripple, cmin=-2.5, cmax=2.5,
                                 colorscale=FLOOD if over else (WATER_SLOW if slow else WATER), showscale=False,
                                 opacity=0.88, lighting=LIGHT_WATER,
                                 lightposition=dict(x=-1e4, y=-1e4, z=2e4), hoverinfo="skip", name="Water"))

    # cut-away front face (chainage 0)
    full_y = np.concatenate([-P["outer"][0][::-1], -P["road"][::-1], iy, P["road"], P["outer"][0]])
    full_z = np.concatenate([P["outer"][1][::-1], [P["bank"]] * 2, iz, [P["bank"]] * 2, P["outer"][1]])
    traces.append(_face(reach, full_y, full_z, np.full_like(full_z, base), ve,
                        "#9c7b55" if not lined else "#9c7b55", name="Earth face"))
    if lined:
        traces.append(go.Scatter3d(x=reach.xy(np.zeros_like(iy), iy)[0], y=reach.xy(np.zeros_like(iy), iy)[1],
                                   z=iz * ve, mode="lines", line=dict(color="#d0d2d4", width=7),
                                   hoverinfo="skip", showlegend=False))
    if silt > 0:
        ys = np.linspace(0, silt, 15)
        xs = np.array([des.section.half_width(v) for v in ys])
        ly = np.concatenate([-xs[::-1], xs])
        lz = np.concatenate([ys[::-1], ys])
        traces.append(_face(reach, ly, np.full_like(lz, silt), lz, ve, "#5b3f24", name="Silt face"))
    if math.isfinite(wl):
        top = min(wl, P["bank"])
        ys = np.linspace(silt, top, 25)
        xs = np.array([des.section.half_width(v) for v in ys])
        ly = np.concatenate([-xs[::-1], xs])
        lz = np.concatenate([ys[::-1], ys])
        traces.append(_face(reach, ly, np.full_like(lz, top), lz, ve, "#1e88e5", opacity=0.55, name="Water face"))

    # labels on the front face
    def lab(lat, z, text, color="#1b1b1b"):
        x, y = reach.xy(np.array([-0.5]), np.array([lat]))
        return go.Scatter3d(x=x, y=y, z=[z * ve], mode="text", text=[text],
                            textfont=dict(size=13, color=color), hoverinfo="skip", showlegend=False)
    if math.isfinite(wl):
        traces.append(lab(0, wl + 0.12 * des.D, ("OVERTOPPING: " if over else "") + f"Water level {wl:.2f} m",
                          "#b71c1c" if over else "#0d47a1"))
    traces.append(lab(-(P["xt"] + 1.5), P["bank"] + 0.3 * des.D, "Service road"))
    if silt > 0:
        traces.append(lab(0, silt * 0.5, f"Silt {silt*100:.0f} cm", "#fff3e0"))
    traces.append(lab(P["toe"] + 3, ground + 0.2 * des.D, "Natural ground", "#1b5e20"))

    fig = go.Figure(traces)
    axis = dict(visible=show_axes, showbackground=False, showgrid=show_axes, title="")
    fig.update_layout(
        showlegend=False, height=560, margin=dict(l=0, r=0, t=0, b=0),
        paper_bgcolor="#eaf4fb",
        scene=dict(xaxis=axis, yaxis=axis, zaxis=axis, aspectmode="data",
                   camera=dict(eye=dict(x=-1.55, y=-1.35, z=0.75), center=dict(x=0.05, y=0, z=-0.2)),
                   bgcolor="#eaf4fb"))
    return fig
