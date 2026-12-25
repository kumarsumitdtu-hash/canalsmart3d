"""Animated drawings for the page: SVG images that carry their own CSS, no scripts.

st.html removes inline SVG, so each drawing is passed as an image.

Both stop moving when the reader's system asks for reduced motion.
"""
import base64
import math

import numpy as np

import hydraulics as h
from palette import BANK, DEEP, FOAM, INK, LINING, SILT, WATER, WATER_LIGHT

# Chart lines draw themselves when a tab opens; numbers settle in with them.
PAGE_CSS = """
@keyframes cs-draw{from{stroke-dashoffset:2400}to{stroke-dashoffset:0}}
@keyframes cs-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes cs-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@media (prefers-reduced-motion:no-preference){
.stPlotlyChart .scatterlayer .js-line:not([style*="dasharray"]){stroke-dasharray:2400;animation:cs-draw 1.4s ease-out both}
.stPlotlyChart .barlayer .point path{transform-box:fill-box;transform-origin:bottom;animation:cs-grow .7s cubic-bezier(.2,.7,.2,1) both}
.stPlotlyChart .fills path,.stPlotlyChart .js-fill{transition:d .4s ease-out}
[data-testid="stMetric"]{animation:cs-rise .45s ease-out both}
.stButton button{transition:background-color .2s,border-color .2s,color .2s,transform .1s}
.stButton button:active{transform:translateY(1px)}
}
"""


def _img(svg, alt, cls):
    return f'<img class="{cls}" alt="{alt}" src="data:image/svg+xml;base64,{base64.b64encode(svg.encode()).decode()}">'


def _ripple(x0, x1, y, depth, wave, amp):
    """Closed water shape whose top is a sine, one wavelength longer than needed so it can slide."""
    xs = np.arange(x0 - wave, x1 + wave + 1, wave / 12)
    top = " ".join(f"{x:.1f},{y + amp * math.sin(2 * math.pi * (x - x0) / wave):.2f}" for x in xs)
    return f"M{top} L{xs[-1]:.1f},{y + depth:.1f} {xs[0]:.1f},{y + depth:.1f}Z"


def header():
    """Page title over a long section of a canal: water runs, silt builds up at the head and is cleared."""
    streaks = "".join(
        f'<rect class="st" x="{x}" y="{y}" width="{w}" height="2" rx="1" style="animation-delay:-{d}s;animation-duration:{t}s"/>'
        for x, y, w, d, t in [(150, 108, 46, 0, 15), (150, 118, 30, 4, 18), (150, 126, 38, 9, 21),
                              (150, 111, 26, 7, 14), (150, 121, 52, 12, 19), (150, 115, 34, 10.5, 16)])
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 172" preserveAspectRatio="xMinYMax slice">
<style>
.st{{fill:{FOAM};opacity:.55}}
@media (prefers-reduced-motion:no-preference){{
.w{{animation:slide 4s linear infinite}}
.w2{{animation:slide 6.5s linear infinite}}
.st{{animation:flow 16s linear infinite}}
.silt{{transform-origin:0 146px;animation:silt 18s ease-in-out infinite}}}}
@keyframes slide{{from{{transform:translateX(-80px)}}to{{transform:none}}}}
@keyframes flow{{from{{transform:translateX(-220px)}}to{{transform:translateX(1060px)}}}}
@keyframes silt{{0%,6%{{transform:scaleY(.12)}}80%{{transform:scaleY(1)}}90%,100%{{transform:scaleY(.12)}}}}
</style>
<path class="w2" d="{_ripple(0, 1200, 101, 60, 80, 2.2)}" fill="{WATER}"/>
<path class="w" d="{_ripple(0, 1200, 104, 60, 80, 1.6)}" fill="{WATER_LIGHT}" opacity=".55"/>
{streaks}
<path class="silt" d="M0,146 L0,128 C160,122 300,132 520,138 S900,145 1200,146Z" fill="{SILT}"/>
<path d="M0,144 L1200,150 1200,172 0,172Z" fill="{BANK}"/>
<path d="M0,144 L1200,150" stroke="{LINING}" stroke-width="3" fill="none"/></svg>"""
    return f"""<style>{PAGE_CSS}
.cs-head{{position:relative;height:172px;border-radius:6px;overflow:hidden;background:{DEEP}}}
.cs-head img{{position:absolute;inset:0;width:100%;height:100%;max-width:none}}
.cs-head h1{{position:relative;margin:0;padding:18px 24px 0;color:#fff;font-size:2.1rem;line-height:1.2;font-weight:700}}
.cs-head p{{position:relative;margin:2px 0 0;padding:0 24px;color:#d5e8ea;font-size:1rem;line-height:1.35}}
@media (max-width:600px){{.cs-head h1{{font-size:1.7rem;padding-top:14px}}.cs-head p{{font-size:.92rem}}}}
</style><div class="cs-head">{_img(svg, "", "")}
<h1>CanalSmart 3D</h1><p>Design a canal section, then run it and watch silt cut its capacity.</p></div>"""


def section(des: h.Design, freeboard: float):
    """Designed cross-section, heights drawn twice as large as widths. The water rises to the design level."""
    bank, W = des.D + freeboard, 640
    half_top = des.section.half_width(bank)
    k = min((W - 300) / (2 * half_top), 150 / bank)        # px per metre of width
    kv, x0, y0 = 2 * k, W / 2, 44 + 2 * k * bank
    X = lambda x: x0 + k * x                                # noqa: E731
    Y = lambda y: y0 - kv * y                               # noqa: E731
    ys = np.linspace(0, bank, 40)
    xs = [des.section.half_width(v) for v in ys]
    ring = [(-x, y) for x, y in zip(xs[::-1], ys[::-1])] + list(zip(xs, ys))
    cut = " ".join(f"{X(x):.1f},{Y(y):.1f}" for x, y in ring)
    xt, wl, half_w = X(half_top), Y(des.D), des.section.half_width(des.D)
    lined = des.section.kind != "Unlined trapezoidal"
    H = y0 + 62
    ground = f"M0,{Y(bank):.1f} L{cut} L{W},{Y(bank):.1f} {W},{H:.0f} 0,{H:.0f}Z"

    def dim_v(x, a, b, text):
        ya, yb = Y(a), Y(b)
        return (f'<path d="M{x},{ya:.1f}V{yb:.1f}M{x-5},{ya:.1f}h10M{x-5},{yb:.1f}h10"/>'
                f'<text x="{x+9}" y="{(ya+yb)/2+4:.1f}">{text}</text>')

    def dim_h(y, a, b, text, dy):
        return (f'<path d="M{X(a):.1f},{y:.1f}H{X(b):.1f}M{X(a):.1f},{y-5:.1f}v10M{X(b):.1f},{y-5:.1f}v10"/>'
                f'<text x="{x0}" y="{y+dy:.1f}" text-anchor="middle">{text}</text>')

    xd = min(xt + 14, W - 92)
    dims = dim_v(xd, 0, des.D, f"D = {des.D:.2f} m") + dim_v(xd, des.D, bank, f"Freeboard {freeboard:.2f} m")
    dims = f'<g class="bed">{dims}</g>'                     # on the bank, so drawn in white
    dims += dim_h(24, -half_w, half_w, f"Water surface {2*half_w:.2f} m", -8)
    bed = f'<g class="bed">{dim_h(y0 + 20, -des.B/2, des.B/2, f"B = {des.B:.2f} m", 20)}</g>' if des.B else ""
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H:.0f}" width="{W}" height="{H:.0f}">
<style>
text{{font:600 13px 'Source Sans 3','Segoe UI',system-ui,sans-serif;fill:{INK}}}
.d path{{stroke:{INK};fill:none;stroke-width:1.2}}
.bed path{{stroke:#fff}}.bed text{{fill:#fff}}
@media (prefers-reduced-motion:no-preference){{
.fill{{animation:fill 1.8s cubic-bezier(.2,.7,.2,1) both}}
.rip{{animation:rip 3.5s linear infinite}}
.d{{animation:show .5s 1.2s ease-out both}}}}
@keyframes fill{{from{{transform:translateY({kv*des.D+6:.0f}px)}}to{{transform:none}}}}
@keyframes rip{{from{{transform:translateX(-60px)}}to{{transform:none}}}}
@keyframes show{{from{{opacity:0}}to{{opacity:1}}}}
</style>
<rect width="{W}" height="{H:.0f}" fill="#eaf3f4"/>
<defs><clipPath id="cut"><polygon points="{cut}"/></clipPath></defs>
<g clip-path="url(#cut)"><g class="fill"><path class="rip" d="{_ripple(0, W, wl, kv*des.D+8, 60, 1.5)}" fill="{WATER}" opacity=".78"/></g></g>
<path d="{ground}" fill="{BANK}"/>
<polyline points="{cut}" fill="none" stroke="{LINING if lined else INK}" stroke-width="{5 if lined else 2}"/>
<g class="d">{dims}{bed}</g></svg>"""
    alt = f"Cross-section: depth {des.D:.2f} m, bed width {des.B:.2f} m, water surface {2*half_w:.2f} m wide"
    return ("<style>.cs-sec{width:100%;height:auto;display:block;border-radius:6px}</style>"
            + _img(svg, alt, "cs-sec"))
