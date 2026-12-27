"""Animated page header: an SVG image that carries its own CSS, no scripts.

st.html removes inline SVG, so the drawing is passed as an image.

It stops moving when the reader's system asks for reduced motion.
"""
import base64
import math

import numpy as np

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


def symbols():
    """Canal section with the letters the design uses, shown until the user has entered values."""
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" font-family="Segoe UI,Arial,sans-serif" font-size="15" font-weight="600" fill="{INK}">
<rect width="640" height="270" rx="6" fill="#eaf3f4"/>
<path d="M0,60 H130 L250,210 H390 L510,60 H640 V270 H0Z" fill="{BANK}"/>
<path d="M162,100 L250,210 H390 L478,100Z" fill="{WATER}"/>
<g fill="none" stroke="#fff" stroke-width="1.5"><path d="M270,100V210M264,100h12M264,210h12M250,230H390M250,224v12M390,224v12"/></g>
<g fill="none" stroke="{INK}" stroke-width="1.5"><path d="M320,60V100M314,60h12M162,84H300M340,84H478M162,78v12M478,78v12"/><path d="M130,60H510" stroke-dasharray="5 4" opacity=".5"/></g>
<text x="282" y="160" fill="#fff">Water depth D</text><text x="320" y="254" fill="#fff" text-anchor="middle">Bed width B</text>
<text x="320" y="46" text-anchor="middle">Freeboard</text><text x="168" y="76">Water surface</text>
<text x="104" y="160" fill="#fff" text-anchor="middle">Side slope</text></svg>"""
    return f'<div style="max-width:640px">{_img(svg, "Canal section showing water depth, bed width, side slope and freeboard", "")}</div>'
