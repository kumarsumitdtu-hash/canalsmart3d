"""Plotly figures for CanalSmart 3D."""
import math

import numpy as np
import plotly.graph_objects as go
from plotly.subplots import make_subplots

import hydraulics as h
from palette import ALERT, BANK, INK, SILT, WATER, WATER_FILL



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
                                 fill="toself", mode="lines", line=dict(color=WATER, width=1),
                                 fillcolor=WATER_FILL, name=f"Water level {wl:.2f} m"))
    if silt > 0:
        sw = des.section.half_width(silt)
        ys = np.linspace(0, silt, 20)
        xs = np.array([des.section.half_width(v) for v in ys])
        fig.add_trace(go.Scatter(x=np.concatenate([-xs[::-1], xs]), y=np.concatenate([ys[::-1], ys]),
                                 fill="toself", mode="lines", line=dict(color=SILT),
                                 fillcolor=SILT, name=f"Silt {silt*100:.0f} cm"))
    fig.add_trace(go.Scatter(x=Y, y=Z, mode="lines", line=dict(color=BANK, width=3), name="Canal boundary"))
    fig.update_layout(title=title, xaxis_title="Width (m)", yaxis_title="Height above bed (m)",
                      yaxis=dict(scaleanchor="x", scaleratio=2), height=380, margin=dict(l=10, r=10, t=40, b=10),
                      legend=dict(orientation="h", y=1.0, yanchor="bottom", x=1, xanchor="right"))
    return fig


def earthwork(des: h.Design, q):
    """Section with the earth that is dug, the banks that are filled, and the lining. `q` is cost.Quantities."""
    sec, top, g = des.section, q.top, q.ground
    fig = go.Figure()
    rect = "cot_theta" not in sec.params and "z" not in sec.params
    wall = q.shell if rect else 0.0
    line = lambda lo, hi: (ys := np.linspace(lo, hi, 80), np.array([sec.half_width(v) for v in ys]) + wall)
    edge = sec.half_width(top) + wall
    if g > -wall:
        ys, xs = line(0.0, max(g, 0.0))
        if rect:
            ys, xs = np.concatenate([[-wall], ys]), np.concatenate([[xs[0]], xs])
        fig.add_trace(go.Scatter(x=np.concatenate([-xs[::-1], xs]), y=np.concatenate([ys[::-1], ys]), fill="toself", mode="lines",
                                 line=dict(width=0), fillcolor="rgba(125,90,60,0.25)", name="Dug out"))
    left, right = q.banks[1], q.banks[0]
    foot = q.outside * (top - g)
    if top - g > 0.005:
        ys, xs = line(max(g, 0.0), top)
        for i, (side, width) in enumerate(((-1, left), (1, right))):
            under = [0.0, 0.0] if g < 0 else []
            x = np.concatenate([under, xs, [edge + width, edge + width + foot]])
            y = np.concatenate([[g, 0.0] if g < 0 else [], ys, [top, g]])
            fig.add_trace(go.Scatter(x=side * x, y=y, fill="toself", mode="lines", line=dict(width=0), fillcolor=SILT,
                                     name="Filled", showlegend=i == 0))
    far = max(left, right) + foot + edge + 1.5
    fig.add_trace(go.Scatter(x=[-far, far], y=[g, g], mode="lines", line=dict(color="#5c8a3a", width=2, dash="dash"), name="Ground level"))
    ys, xs = line(0.0, top)
    if q.shell:
        fig.add_trace(go.Scatter(x=np.concatenate([-xs[::-1], xs]), y=np.concatenate([ys[::-1], ys]), mode="lines",
                                 line=dict(color="#7d8583", width=5), name=f"{'RCC' if rect else 'Lining'}, {q.shell * 1000:g} mm"))
    half = sec.half_width(des.D) + wall
    fig.add_trace(go.Scatter(x=[-half, half], y=[des.D, des.D], mode="lines", line=dict(color=WATER, width=2), name="Water level"))
    fig.update_layout(title="What is dug and what is filled", xaxis_title="Width (m)", yaxis_title="Height above bed (m)",
                      yaxis=dict(scaleanchor="x", scaleratio=2), height=380, margin=dict(l=10, r=10, t=40, b=10),
                      legend=dict(orientation="h", y=1.0, yanchor="bottom", x=1, xanchor="right"))
    return fig


def sections_grid(designs: dict, silt: float, freeboard=0.5):
    """All sections to one common scale, each with the same silt and its own water level."""
    names = list(designs)
    fig = make_subplots(rows=2, cols=2, subplot_titles=names, vertical_spacing=0.16, horizontal_spacing=0.05)
    half = max(d.section.half_width(d.D + freeboard) for d in designs.values()) + 2.0
    top = max(d.D + freeboard for d in designs.values()) * 1.12
    for i, d in enumerate(designs.values()):
        at = dict(row=i // 2 + 1, col=i % 2 + 1)
        s = min(silt, 0.95 * d.D)
        wl = h.silt_effect(d, s, 0.0, freeboard).wl_same_q
        bank = d.D + freeboard

        def band(lo, hi, color, label):
            ys = np.linspace(lo, hi, 30)
            xs = np.array([d.section.half_width(v) for v in ys])
            fig.add_trace(go.Scatter(x=np.concatenate([-xs[::-1], xs]), y=np.concatenate([ys[::-1], ys]),
                                     fill="toself", fillcolor=color, mode="lines", line=dict(width=0, simplify=False),
                                     name=label, hoveron="fills", text=label, hoverinfo="text"), **at)
        if s > 0:
            band(0, s, SILT, f"Silt {s*100:.0f} cm")
        band(s, min(wl, bank), WATER_FILL,
             f"Water level {wl:.2f} m" if wl <= bank else "Over the bank")
        Y, Z = lateral_profile(d, freeboard, 1.5)
        fig.add_trace(go.Scatter(x=Y, y=Z, mode="lines", hoverinfo="skip",
                                 line=dict(color=ALERT if wl > bank else INK, width=2)), **at)
    fig.update_xaxes(range=[-half, half], zeroline=False, ticksuffix=" m")
    fig.update_yaxes(range=[-0.1, top], zeroline=False, ticksuffix=" m")
    fig.update_layout(showlegend=False, height=430, margin=dict(l=10, r=10, t=30, b=10))
    return fig
