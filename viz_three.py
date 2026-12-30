"""Realistic 3D view (Three.js, PBR materials, sky, shadows, reflective water).

Python builds the canal geometry from the hydraulic design and passes it as
JSON to a pre-built Three.js bundle (static/canal3d.bundle.js, sources in
static/canal3d.src.js, panel.js and hydro.js). Silt, flow and roughness are
then changed in the browser, without a server round trip. Everything is
inline, so it works offline and needs no Node.js on the user's machine.
"""
import json
import os

import numpy as np

import hydraulics as h
import iscodes
from palette import INK, LINING
from viz3d import _profile

_STATIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")


# Lining material in iscodes.LININGS -> how it looks in 3D. The others are concrete.
LOOK = {"Burnt clay tile or brick": "brick", "Stone pitched": "stone"}


def _half(des, v):
    return float(des.section.half_width(v))


def scene_data(des: h.Design, freeboard=0.5, lined=False, curved=False, ve=1.5, d_mm=0.32, lining=None, position=None):
    # Natural ground: at bank top in cutting, at bed level in filling, part way when the position is not known.
    ground = {iscodes.CUTTING: des.D + freeboard, iscodes.FILLING: 0.0}.get(position, 0.55 * des.D)
    P = _profile(des, freeboard, ground, levee_top=3.5, levee_slope=1.5, apron=40.0)
    width = 2 * _half(des, des.D + freeboard)
    iy, iz = P["inner"]
    oy, oz = P["outer"]
    base = -20.0                # deep enough that the block fills the view below the canal
    # full cut profile (left to right)
    fy = np.concatenate([-oy[::-1], -P["road"][::-1], iy, P["road"], oy])
    fz = np.concatenate([oz[::-1], [P["bank"]] * 2, iz, [P["bank"]] * 2, oz])
    return dict(
        ve=ve, length=max(45.0, 3.4 * width), amp=(0.16 * width if curved else 0.0), lined=bool(lined),
        inner=dict(y=iy.tolist(), z=iz.tolist()), road=P["road"].tolist(),
        outer=dict(y=oy.tolist(), z=oz.tolist()), bank=P["bank"], lining=LOOK.get(lining, "concrete"), ground=ground, far=P["far"],
        face=dict(y=fy.tolist(), top=fz.tolist(), bot=[base] * len(fz)),
        # hydraulics, for static/hydro.js
        D=des.D, S=des.S, n=des.n, Q=des.Q, V=des.V, freeboard=freeboard, dmm=d_mm,
        m=None if lined else des.extra.get("m", 1.0),
        scour=bool(not lined and d_mm and des.B),              # an earth bed: static/scour.js
        secY=np.asarray(des.section.y).tolist(), secX=np.asarray(des.section.x).tolist(),
        weeds=None if lined else dict(range=iscodes.WEEDS_RANGE, hint=iscodes.WEEDS_HINT,      # the table is for unlined canals
                                      rows=[dict(name=name, n=n, row=row) for name, n, row in iscodes.WEEDS]),
    )


def section_html(des: h.Design, freeboard):
    """Cross-section with water that can be pulled to any depth (static/section.src.js)."""
    lined = des.section.kind != "Unlined trapezoidal"
    data = dict(D=des.D, B=des.B or 0.0, S=des.S, n=des.n, Q=des.Q, V=des.V, freeboard=freeboard,
                secY=np.asarray(des.section.y).tolist(), secX=np.asarray(des.section.x).tolist())
    edge = f'{LINING}" stroke-width="5' if lined else f'{INK}" stroke-width="2'
    return (_read("section.html").replace("/*EDGE*/", edge).replace("/*DATA*/", json.dumps(data))
            .replace("/*BUNDLE*/", _read("section.bundle.js")))


def _read(name):
    with open(os.path.join(_STATIC, name), encoding="utf-8") as f:
        return f.read()


def html(data):
    return (_read("live.html").replace("/*DATA*/", json.dumps(data))
            .replace("/*BUNDLE*/", _read("canal3d.bundle.js")))
