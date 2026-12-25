"""Plotly figures for CanalSmart 3D."""
import math

import numpy as np
import plotly.graph_objects as go
from plotly.subplots import make_subplots

import hydraulics as h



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
                                 fill="toself", mode="lines", line=dict(color="#17697a", width=1),
                                 fillcolor="rgba(23,105,122,0.35)", name=f"Water level {wl:.2f} m"))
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
                      legend=dict(orientation="h", y=1.0, yanchor="bottom", x=1, xanchor="right"))
    return fig


SERIES = ["#17697a", "#d0701c", "#6b7a2f", "#7a4b8c"]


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
                                     fill="toself", fillcolor=color, mode="lines", line=dict(width=0),
                                     name=label, hoveron="fills", text=label, hoverinfo="text"), **at)
        if s > 0:
            band(0, s, "#8a5a2b", f"Silt {s*100:.0f} cm")
        band(s, min(wl, bank), "rgba(23,105,122,0.45)",
             f"Water level {wl:.2f} m" if wl <= bank else "Over the bank")
        Y, Z = lateral_profile(d, freeboard, 1.5)
        fig.add_trace(go.Scatter(x=Y, y=Z, mode="lines", hoverinfo="skip",
                                 line=dict(color="#ad2a1c" if wl > bank else "#1c2a2e", width=2)), **at)
    fig.update_xaxes(range=[-half, half], zeroline=False, ticksuffix=" m")
    fig.update_yaxes(range=[-0.1, top], zeroline=False, ticksuffix=" m")
    fig.update_layout(showlegend=False, height=430, margin=dict(l=10, r=10, t=30, b=10))
    return fig
