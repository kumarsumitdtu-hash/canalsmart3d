"""Plotly figures for CanalSmart 3D."""
import math

import numpy as np
import plotly.graph_objects as go

import hydraulics as h

EARTH = [[0, "#8d6e4a"], [1, "#a88763"]]
CONCRETE = [[0, "#9e9e9e"], [1, "#c8c8c8"]]
SILT = [[0, "#6d4c2f"], [1, "#7b5636"]]
WATER = [[0, "#1e88e5"], [1, "#42a5f5"]]
FLOOD = [[0, "#e53935"], [1, "#ef5350"]]


def lateral_profile(des: h.Design, freeboard: float, bank_width: float = 3.0):
    """Full cross-section boundary (lateral y, elevation z) incl. bank tops."""
    top = des.D + freeboard
    ys = np.linspace(0, top, 60)
    xs = np.array([des.section.half_width(v) for v in ys])
    xt = xs[-1]
    left_y = np.concatenate([[-(xt + bank_width)], -xs[::-1]])
    left_z = np.concatenate([[top], ys[::-1]])
    right_y = np.concatenate([xs, [xt + bank_width]])
    right_z = np.concatenate([ys, [top]])
    return np.concatenate([left_y, right_y]), np.concatenate([left_z, right_z])


def section_2d(des: h.Design, silt=0.0, wl=None, freeboard=0.5, title="Cross-section"):
    wl = des.D if wl is None else wl
    Y, Z = lateral_profile(des, freeboard)
    fig = go.Figure()
    if math.isfinite(wl):
        # water polygon = canal boundary clipped at the water level
        wz = np.minimum(Z, wl)
        fig.add_trace(go.Scatter(x=np.concatenate([Y, Y[::-1]]), y=np.concatenate([wz, np.full_like(Y, wl)]),
                                 fill="toself", mode="lines", line=dict(color="#1e88e5", width=1),
                                 fillcolor="rgba(30,136,229,0.35)", name=f"Water level {wl:.2f} m"))
    if silt > 0:
        sw = des.section.half_width(silt)
        ys = np.linspace(0, silt, 20)
        xs = np.array([des.section.half_width(v) for v in ys])
        fig.add_trace(go.Scatter(x=np.concatenate([-xs[::-1], xs]), y=np.concatenate([ys[::-1], ys]),
                                 fill="toself", mode="lines", line=dict(color="#6d4c2f"),
                                 fillcolor="rgba(109,76,47,0.85)", name=f"Silt {silt*100:.0f} cm"))
    fig.add_trace(go.Scatter(x=Y, y=Z, mode="lines", line=dict(color="#5d4037", width=3), name="Canal boundary"))
    fig.update_layout(title=title, xaxis_title="Width (m)", yaxis_title="Height above bed (m)",
                      yaxis=dict(scaleanchor="x", scaleratio=2), height=380, margin=dict(l=10, r=10, t=40, b=10),
                      legend=dict(orientation="h"))
    return fig


def canal_3d(des: h.Design, silt=0.0, wl=None, freeboard=0.5, length=60.0, lined=False):
    wl = des.D if wl is None else wl
    Y, Z = lateral_profile(des, freeboard)
    X = np.linspace(0, length, 25)
    drop = 0 * X  # bed slope is too small to see at this scale
    XX, YY = np.meshgrid(X, Y, indexing="ij")
    ZZ = np.tile(Z, (len(X), 1)) - drop[:, None]
    fig = go.Figure()
    fig.add_trace(go.Surface(x=XX, y=YY, z=ZZ, colorscale=CONCRETE if lined else EARTH,
                             showscale=False, name="Canal", opacity=1.0))
    bank_top = des.D + freeboard
    if silt > 0:
        sw = des.section.half_width(silt)
        sy = np.linspace(-sw, sw, 10)
        SX, SY = np.meshgrid(X, sy, indexing="ij")
        SZ = silt - drop[:, None] + 0 * SY
        fig.add_trace(go.Surface(x=SX, y=SY, z=SZ, colorscale=SILT, showscale=False, name="Silt"))
    if math.isfinite(wl):
        over = wl > bank_top
        ww = des.section.half_width(bank_top) + 3.0 if over else des.section.half_width(wl)
        wy = np.linspace(-ww, ww, 10)
        WX, WY = np.meshgrid(X, wy, indexing="ij")
        WZ = wl - drop[:, None] + 0 * WY
        fig.add_trace(go.Surface(x=WX, y=WY, z=WZ, colorscale=FLOOD if over else WATER,
                                 showscale=False, opacity=0.6, name="Water"))
    span = float(Y.max() - Y.min())
    fig.update_layout(
        scene=dict(xaxis_title="Chainage (m)", yaxis_title="Width (m)", zaxis_title="Level (m)",
                   aspectmode="manual", aspectratio=dict(x=1.8, y=1.0, z=max(0.45, 4 * bank_top / span))),
        height=520, margin=dict(l=0, r=0, t=10, b=0),
        scene_camera=dict(eye=dict(x=-1.5, y=-1.3, z=0.8)))
    return fig
