"""Realistic 3D view (Three.js, PBR materials, sky, shadows, reflective water).

Python builds the canal geometry from the hydraulic design and passes it as
JSON to a pre-built Three.js bundle (static/canal3d.bundle.js, source in
static/canal3d.src.js). Everything is inline, so it works offline and needs
no Node.js on the user's machine.
"""
import json
import math
import os

import numpy as np

import hydraulics as h
from viz3d import _profile

_BUNDLE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static", "canal3d.bundle.js")


def _half(des, v):
    return float(des.section.half_width(v))


def scene_data(des: h.Design, silt=0.0, wl=None, freeboard=0.5, lined=False, curved=True,
               ve=1.5, slow=False, cutaway=True, overlay=""):
    wl = des.D if wl is None else wl
    ground = 0.55 * des.D
    P = _profile(des, freeboard, ground, levee_top=3.5, levee_slope=1.5, apron=40.0)
    width = 2 * _half(des, des.D + freeboard)
    length = max(45.0, 3.4 * width)
    iy, iz = P["inner"]
    oy, oz = P["outer"]
    base = -2.0
    # full cut profile (left to right)
    fy = np.concatenate([-oy[::-1], -P["road"][::-1], iy, P["road"], oy])
    fz = np.concatenate([oz[::-1], [P["bank"]] * 2, iz, [P["bank"]] * 2, oz])
    data = dict(
        ve=ve, length=length, amp=(0.16 * width if curved else 0.0), lined=bool(lined), D=des.D,
        inner=dict(y=iy.tolist(), z=iz.tolist()), road=P["road"].tolist(),
        outer=dict(y=oy.tolist(), z=oz.tolist()), bank=P["bank"], ground=ground, far=P["far"],
        silt=silt, siltHalf=_half(des, silt) if silt > 0 else 0.0, slow=bool(slow), cutaway=bool(cutaway),
        face=dict(y=fy.tolist(), top=fz.tolist(), bot=[base] * len(fz)),
        flow=max(0.3, min(2.0, des.V)), overlay=overlay, wl=None,
    )
    if silt > 0:
        ys = np.linspace(0, silt, 16)
        xs = np.array([_half(des, v) for v in ys])
        data["siltFace"] = dict(y=np.concatenate([-xs[::-1], xs]).tolist(), top=[silt] * 32,
                                bot=np.concatenate([ys[::-1], ys]).tolist())
    if wl is not None and math.isfinite(wl):
        over = wl > P["bank"]
        top = min(wl, P["bank"])
        ys = np.linspace(silt, top, 24)
        xs = np.array([_half(des, v) for v in ys])
        shown = (P["bank"] + 0.06) if over else wl      # spilling over banks, not a floating sheet
        data.update(wl=shown, waterHalf=(P["far"] if over else _half(des, wl)),
                    waterFace=dict(y=np.concatenate([-xs[::-1], xs]).tolist(), top=[top] * 48,
                                   bot=np.concatenate([ys[::-1], ys]).tolist()))
    return data


def overlay_html(rows, warn=None):
    items = "".join(f"<div><span style='opacity:.75'>{k}</span> <b>{v}</b></div>" for k, v in rows)
    w = f"<div style='color:#ffcdd2;font-weight:700;margin-top:4px'>{warn}</div>" if warn else ""
    return items + w


def html(data, height=620):
    with open(_BUNDLE, encoding="utf-8") as f:
        js = f.read()
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8">
<style>html,body{{margin:0;height:100%;background:#cfd8dc;overflow:hidden;font-family:Segoe UI,Arial,sans-serif}}
#app{{position:relative;width:100%;height:{height}px}}
#overlay{{position:absolute;top:12px;left:12px;background:rgba(20,28,32,.62);color:#fff;padding:10px 12px;
border-radius:6px;font-size:12.5px;line-height:1.55;backdrop-filter:blur(3px);pointer-events:none}}
#hint{{position:absolute;bottom:10px;right:12px;color:#fff;font-size:11.5px;opacity:.8;text-shadow:0 1px 2px #000}}</style>
</head><body><div id="app"><div id="overlay"></div><div id="hint">Drag to rotate, scroll to zoom, right-drag to pan</div></div>
<script>window.CANAL = {json.dumps(data)};</script>
<script>{js}</script></body></html>"""
