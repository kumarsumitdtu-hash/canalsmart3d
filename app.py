"""
CanalSmart 3D: canal section design and silting impact simulator.
Run:  streamlit run app.py
Theory: S.K. Garg (Ch 4, 5). Codes: IS 7112, IS 10430.
"""
import math

import numpy as np
import pandas as pd
import plotly.graph_objects as go
import streamlit as st

import hydraulics as h
import viz
import viz3d
import viz_three
import streamlit.components.v1 as components

st.set_page_config(page_title="CanalSmart 3D", layout="wide")
st.title("CanalSmart 3D")
st.caption("Canal section design and silting impact simulator. Theory: S.K. Garg, Irrigation Engineering "
           "and Hydraulic Structures (Ch 4, 5). Code checks: IS 7112, IS 10430.")

# ---------------------------------------------------------------------------
# Sidebar: design inputs
# ---------------------------------------------------------------------------
TYPES = ["Unlined: Lacey regime", "Unlined: Kennedy (slope known)", "Unlined: Kennedy (B/D known)",
         "Lined triangular", "Lined trapezoidal", "Rectangular (RCC)"]

with st.sidebar:
    st.header("1. Design inputs")
    ctype = st.selectbox("Canal type", TYPES)
    Q = st.number_input("Design discharge Q (cumecs)", 0.5, 500.0, 10.0, 0.5)
    freeboard = st.number_input("Freeboard (m)", 0.1, 2.0, 0.5, 0.05,
                                help="Take the value for your discharge from the freeboard table of IS 7112 "
                                     "(unlined) or IS 10430 (lined).")
    d_mm = 0.32
    try:
        if ctype == "Unlined: Lacey regime":
            soil = st.selectbox("Soil (Garg Table 4.6)", [s for s, _ in h.SOIL_TABLE], index=3)
            d_mm = dict(h.SOIL_TABLE)[soil]
            st.write(f"Mean particle size d = {d_mm} mm, silt factor f = {h.silt_factor(d_mm):.2f}")
            z = st.number_input("Side slope z (H:1V)", 0.0, 3.0, 0.5, 0.25)
            des = h.lacey(Q, h.silt_factor(d_mm), z)
        elif ctype.startswith("Unlined: Kennedy"):
            soil_m = st.selectbox("Silt type, CVR m (Garg Table 4.2)", [f"{s} (m = {m})" for s, m in h.CVR_TABLE], index=2)
            m = h.CVR_TABLE[[f"{s} (m = {mm})" for s, mm in h.CVR_TABLE].index(soil_m)][1]
            n_k = st.number_input("Kutter's n", 0.015, 0.035, 0.0225, 0.0005, format="%.4f")
            z = st.number_input("Side slope z (H:1V)", 0.0, 3.0, 0.5, 0.25)
            d_mm = st.number_input("Silt size for transport check d (mm)", 0.05, 2.0, 0.32, 0.01)
            if "slope" in ctype:
                inv = st.number_input("Bed slope: 1 in", 500, 20000, 4000, 100)
                des = h.kennedy_given_slope(Q, 1 / inv, m, n_k, z)
            else:
                ratio = st.number_input("B/D ratio", 1.0, 15.0, 2.5, 0.5)
                des = h.kennedy_given_ratio(Q, ratio, m, n_k, z)
        else:
            inv = st.number_input("Bed slope: 1 in", 500, 20000, 5000, 100)
            n = st.number_input("Manning's n", 0.010, 0.030, 0.016 if "Lined" in ctype else 0.015, 0.001, format="%.3f")
            d_mm = st.number_input("Silt size in water d (mm)", 0.05, 2.0, 0.32, 0.01)
            if ctype == "Lined triangular":
                cot = st.number_input("Side slope cot(theta) (H:1V)", 1.0, 2.0, 1.25, 0.05)
                des = h.lined_design(Q, 1 / inv, n, "triangular", cot)
            elif ctype == "Lined trapezoidal":
                cot = st.number_input("Side slope cot(theta) (H:1V)", 1.0, 2.0, 1.25, 0.05)
                bd = st.number_input("B/D ratio", 0.5, 10.0, 2.0, 0.5)
                des = h.lined_design(Q, 1 / inv, n, "trapezoidal", cot, B_over_D=bd)
            else:
                B = st.number_input("Width B (m)", 0.5, 30.0, 6.0, 0.5)
                des = h.rect_design(Q, 1 / inv, n, B)
    except ValueError as e:
        st.error(str(e))
        st.stop()

lined = not ctype.startswith("Unlined")
st.session_state["des"] = des

tabs = st.tabs(["Design", "3D + silting simulator", "Compare canal types", "Soil type effect",
                "Silting over time", "Lining economics", "About"])

# ---------------------------------------------------------------------------
# Tab 1: design
# ---------------------------------------------------------------------------
with tabs[0]:
    A, P, R, T = des.section.props(des.D)
    c = st.columns(6)
    c[0].metric("Depth D", f"{des.D:.2f} m")
    c[1].metric("Bed width B", f"{des.B:.2f} m" if des.B else "n/a")
    c[2].metric("Bed slope", f"1 in {1/des.S:,.0f}")
    c[3].metric("Velocity V", f"{des.V:.2f} m/s")
    c[4].metric("Area A", f"{A:.2f} m2")
    c[5].metric("Top width", f"{T:.2f} m")
    left, right = st.columns([3, 2])
    with left:
        st.plotly_chart(viz.section_2d(des, freeboard=freeboard, title=f"{des.section.kind}: designed section"),
                        width="stretch")
    with right:
        st.subheader("Step-by-step solution")
        for i, s in enumerate(des.steps, 1):
            st.markdown(f"{i}. {s}")
        st.subheader("Code check")
        Fr = des.V / math.sqrt(9.81 * A / T)
        rows = [("Flow regime (Froude number < 1)", f"{Fr:.2f}", "PASS" if Fr < 1 else "FAIL")]
        if not lined:
            V0 = h.kennedy_v0(des.D, des.extra.get("m", 1.0))
            ratio = des.V / V0
            rows.append(("Kennedy V/V0 (about 1 = no silting, no scouring)", f"{ratio:.2f}",
                         "PASS" if 0.9 <= ratio <= 1.1 else "CHECK"))
        rows.append(("Freeboard provided (compare with IS table)", f"{freeboard:.2f} m", "ENTER FROM CODE"))
        st.table(pd.DataFrame(rows, columns=["Check", "Value", "Status"]))
        st.caption("Limit values must be confirmed from IS 7112 (unlined) and IS 10430 (lined) before submission.")
    st.download_button("Download design (CSV)",
                       pd.DataFrame({"item": ["type", "Q", "D", "B", "S", "V", "A", "P"],
                                     "value": [des.section.kind, Q, des.D, des.B, des.S, des.V, A, P]}).to_csv(index=False),
                       "canal_design.csv")

# ---------------------------------------------------------------------------
# Tab 2: 3D + silting simulator
# ---------------------------------------------------------------------------
with tabs[1]:
    c1, c2, c3 = st.columns(3)
    silt_cm = c1.slider("Silt deposit thickness (cm)", 0, int(des.D * 70), 0)
    n_inc = c2.slider("Increase in roughness n due to silt and weeds (%)", 0, 60, 0)
    rate = c3.number_input("Desilting rate (Rs per m3, take from CPWD DSR)", 0.0, 5000.0, 250.0, 10.0)
    silt = silt_cm / 100.0
    r = h.silt_effect(des, silt, n_inc, freeboard)
    wl = r.wl_same_q
    o1, o2, o3, o4 = st.columns(4)
    mode = o1.radio("3D view", ["Realistic", "Engineering (axes)"], horizontal=True)
    curved = o2.toggle("Curved canal reach", True)
    cut = o3.toggle("Cut-away section", True)
    ve = o4.select_slider("Vertical exaggeration", [1.0, 1.5, 2.0, 3.0], 1.5)
    slow = False
    if not lined and math.isfinite(wl) and wl > silt:
        slow = r.velocity / h.kennedy_v0(wl - silt, des.extra.get("m", 1.0)) < 0.9
    if mode == "Realistic":
        ov = viz_three.overlay_html(
            [("Canal", des.section.kind), ("Q", f"{des.Q:g} cumecs"), ("Silt", f"{silt*100:.0f} cm"),
             ("Water level", f"{wl:.2f} m" if math.isfinite(wl) else "above banks"),
             ("Capacity at FSL", f"{r.capacity:.2f} cumecs ({-r.capacity_loss_pct:+.0f}%)"),
             ("Freeboard left", f"{r.freeboard_left:.2f} m" if math.isfinite(wl) else "none")],
            "Overtopping: banks flooded" if r.overtopping else ("Silt-laden slow flow" if slow else None))
        page = viz_three.html(viz_three.scene_data(des, silt, wl, freeboard, lined, curved, ve, slow, cut, ov))
        if hasattr(st, "iframe"):
            st.iframe(page, height=630)
        else:  # older Streamlit
            components.html(page, height=630)
    else:
        st.plotly_chart(viz3d.canal_3d(des, silt, wl, freeboard, lined=lined, curved=curved, show_axes=True,
                                       ve=ve, slow=slow), width="stretch")
    st.caption(f"Vertical scale x{ve:g}. Drag to rotate, scroll to zoom. Brownish water = velocity below Kennedy V0 "
               f"(silting tendency).")
    if r.overtopping:
        st.error("Overtopping: at the design discharge the water level is above the bank top.")
    elif r.freeboard_left < 0.5 * freeboard:
        st.warning("Freeboard is less than half of the design value.")

    m = st.columns(4)
    m[0].metric("1. Capacity at design FSL", f"{r.capacity:.2f} cumecs", f"-{r.capacity_loss_pct:.1f}%", delta_color="inverse")
    m[1].metric("2. Water level rise (same Q)", f"{r.wl_rise*100:.0f} cm" if math.isfinite(wl) else "overflow")
    m[2].metric("3. Freeboard left", f"{r.freeboard_left:.2f} m" if math.isfinite(wl) else "none")
    m[3].metric("4. Roughness n", f"{r.n:.4f}")
    m = st.columns(4)
    m[0].metric("5. Velocity", f"{r.velocity:.2f} m/s", f"{r.velocity - des.V:+.2f}")
    if not lined and math.isfinite(wl):
        V0 = h.kennedy_v0(wl - silt, des.extra.get("m", 1.0))
        m[1].metric("6. Kennedy V/V0", f"{r.velocity / V0:.2f}",
                    help=">1 means the canal now tends to scour the new deposit (self-cleaning), <1 means more silting")
    Rnow = des.section.props(min(wl, des.D + freeboard), silt)[2] if math.isfinite(wl) else des.section.props(des.D)[2]
    rn = h.rouse_number(d_mm, Rnow, des.S)
    m[2].metric("7. Rouse number", f"{rn:.2f}", help=h.transport_mode(rn))
    vol = h.silt_volume_per_km(des, silt)
    m[3].metric("8. Desilting per km", f"{vol:,.0f} m3", f"Rs {vol*rate/1e5:.2f} lakh", delta_color="off")
    st.info(f"Sediment transport: {h.transport_mode(rn)}. Tail end: when the water level rises, head-reach outlets "
            f"draw more water and tail outlets get less (Garg Ch 13, outlet flexibility).")
    st.plotly_chart(viz.section_2d(des, silt, wl, freeboard, "Cross-section with silt"), width="stretch")

# ---------------------------------------------------------------------------
# Tab 3: compare canal types
# ---------------------------------------------------------------------------
with tabs[2]:
    st.write("Every canal type is designed for the same discharge and slope, then the same silt thickness is applied.")
    c1, c2, c3 = st.columns(3)
    Qc = c1.number_input("Q (cumecs)", 0.5, 500.0, 10.0, 0.5, key="qc")
    invc = c2.number_input("Bed slope 1 in", 500, 20000, 5000, 100, key="sc")
    smax = c3.slider("Max silt thickness (cm)", 10, 80, 50, key="smax")
    Sc = 1 / invc
    designs = {}
    try:
        designs["Unlined trapezoidal (Lacey, standard silt)"] = h.lacey(Qc, 1.0, 0.5)
    except ValueError:
        pass
    designs["Lined trapezoidal (n 0.016)"] = h.lined_design(Qc, Sc, 0.016, "trapezoidal", 1.25, B_over_D=2.0)
    designs["Lined triangular (n 0.016)"] = h.lined_design(Qc, Sc, 0.016, "triangular", 1.25)
    Bq = 2.0
    for _ in range(30):  # make B = 2D for the rectangular section
        Bq = 2 * h.rect_design(Qc, Sc, 0.015, Bq).D
    designs["Rectangular RCC (n 0.015, B = 2D)"] = h.rect_design(Qc, Sc, 0.015, round(Bq, 2))
    ss = np.linspace(0, smax / 100, 26)
    fig = go.Figure()
    rows = []
    for name, d in designs.items():
        losses = [h.silt_effect(d, s).capacity_loss_pct if s < d.D else 100 for s in ss]
        fig.add_trace(go.Scatter(x=ss * 100, y=losses, mode="lines", name=name))
        r30 = h.silt_effect(d, min(0.3, d.D * 0.9))
        rows.append((name, round(d.D, 2), round(d.B, 2), round(d.V, 2), round(r30.capacity_loss_pct, 1)))
    fig.update_layout(xaxis_title="Silt thickness (cm)", yaxis_title="Capacity loss (%)", height=420,
                      title="Capacity loss vs silt thickness")
    st.plotly_chart(fig, width="stretch")
    st.table(pd.DataFrame(rows, columns=["Canal type", "Depth (m)", "Bed width (m)", "Velocity (m/s)",
                                         "Capacity loss at 30 cm silt (%)"]))
    st.caption("Note: unlined canal here uses Lacey's slope (not the common slope), because a regime canal fixes its own slope.")

# ---------------------------------------------------------------------------
# Tab 4: soil type effect (unlined)
# ---------------------------------------------------------------------------
with tabs[3]:
    st.write("Unlined canals designed by Lacey for each soil of Garg Table 4.6, for the same discharge.")
    c1, c2 = st.columns(2)
    Qs = c1.number_input("Q (cumecs)", 0.5, 500.0, 10.0, 0.5, key="qs")
    s_test = c2.slider("Silt thickness for comparison (cm)", 5, 60, 15, key="st") / 100
    rows, fig1, fig2 = [], go.Figure(), go.Figure()
    ss = np.linspace(0, 0.6, 25)
    for name, dmm in h.SOIL_TABLE:
        d = h.lacey(Qs, h.silt_factor(dmm), 0.5)
        losses = [h.silt_effect(d, s).capacity_loss_pct if s < d.D else 100 for s in ss]
        fig1.add_trace(go.Scatter(x=ss * 100, y=losses, mode="lines", name=name))
        Y, Z = viz.lateral_profile(d, 0.0, 0.0)
        fig2.add_trace(go.Scatter(x=Y, y=Z, mode="lines", name=name))
        rn = h.rouse_number(dmm, d.section.props(d.D)[2], d.S)
        rows.append((name, dmm, round(h.silt_factor(dmm), 2), round(d.D, 2), round(d.B, 2),
                     f"1 in {1/d.S:,.0f}", round(h.silt_effect(d, s_test).capacity_loss_pct, 1), round(rn, 2),
                     h.transport_mode(rn).split(":")[0]))
    fig1.update_layout(title="Capacity loss vs silt thickness, by soil", xaxis_title="Silt (cm)",
                       yaxis_title="Capacity loss (%)", height=400)
    fig2.update_layout(title="Designed cross-sections, by soil", xaxis_title="Width (m)",
                       yaxis_title="Depth (m)", height=400)
    a, b = st.columns(2)
    a.plotly_chart(fig1, width="stretch")
    b.plotly_chart(fig2, width="stretch")
    df = pd.DataFrame(rows, columns=["Soil", "d (mm)", "f", "D (m)", "B (m)", "Slope",
                                     f"Loss at {s_test*100:.0f} cm silt (%)", "Rouse no.", "Transport"])
    st.table(df)
    fig3 = go.Figure(go.Bar(x=df["Soil"], y=df["Rouse no."],
                            marker_color=["#1e88e5" if v < 0.8 else "#fb8c00" if v < 2.5 else "#6d4c2f" for v in df["Rouse no."]]))
    fig3.add_hline(y=0.8, line_dash="dot", annotation_text="wash load below")
    fig3.add_hline(y=2.5, line_dash="dot", annotation_text="bed load above")
    fig3.update_layout(title="How the sediment moves (Rouse number)", height=350)
    st.plotly_chart(fig3, width="stretch")
    st.caption("Coarser soil gives a shallower regime section, so the same silt thickness takes a bigger share of the depth.")

# ---------------------------------------------------------------------------
# Tab 5: silting over time
# ---------------------------------------------------------------------------
with tabs[4]:
    c1, c2, c3 = st.columns(3)
    r_cm = c1.number_input("Silting rate (cm per year)", 0.5, 30.0, 5.0, 0.5)
    n_yr = c2.number_input("Roughness increase (% per year)", 0.0, 10.0, 2.0, 0.5)
    thr = c3.slider("Desilt when capacity falls below (%)", 50, 95, 80)
    data = h.capacity_over_time(des, r_cm, 15, n_yr)
    df = pd.DataFrame(data, columns=["Year", "Silt (m)", "Capacity (cumecs)", "Loss (%)"])
    fig = go.Figure(go.Scatter(x=df["Year"], y=df["Capacity (cumecs)"], mode="lines+markers", name="Capacity"))
    fig.add_hline(y=des.Q * thr / 100, line_dash="dash", annotation_text=f"{thr}% of design")
    fig.update_layout(xaxis_title="Years since last desilting", yaxis_title="Capacity (cumecs)", height=400)
    st.plotly_chart(fig, width="stretch")
    below = df[df["Capacity (cumecs)"] < des.Q * thr / 100]
    if len(below):
        yr = int(below["Year"].iloc[0])
        s_at = float(below["Silt (m)"].iloc[0])
        st.success(f"Desilting needed after about {yr} years (silt about {s_at*100:.0f} cm, "
                   f"{h.silt_volume_per_km(des, s_at):,.0f} m3 per km).")
    else:
        st.success("Capacity stays above the limit for 15 years.")

# ---------------------------------------------------------------------------
# Tab 6: lining economics
# ---------------------------------------------------------------------------
with tabs[5]:
    st.write("Garg art 5.3, eqs 5.1 to 5.4. Defaults are Garg Example 5.1 (answer: B/C = 1.35).")
    c1, c2, c3 = st.columns(3)
    su = c1.number_input("Seepage, unlined (cumecs per million m2)", 0.0, 20.0, 3.3)
    sl = c1.number_input("Seepage, lined (cumecs per million m2)", 0.0, 5.0, 0.01)
    wp = c1.number_input("Wetted perimeter, unlined (m)", 0.5, 200.0, 18.8)
    lp = c2.number_input("Lining perimeter (m)", 0.5, 200.0, 18.5)
    rev = c2.number_input("Revenue per cumec of water (Rs)", 0.0, 1e7, 3.5e5, 1e4)
    mu = c2.number_input("Maintenance of unlined canal (Rs per m2 per year)", 0.0, 100.0, 0.1)
    p = c3.number_input("Fraction of maintenance saved", 0.0, 1.0, 0.4)
    cost = c3.number_input("Lining cost (Rs per m2)", 0.0, 10000.0, 18.0)
    life = c3.number_input("Life of lining (years)", 1, 100, 40)
    rint = c3.number_input("Interest rate (%)", 0.0, 20.0, 5.0)
    e = h.lining_bc_ratio(su, sl, wp, lp, rev, mu, p, cost, life, rint)
    k = st.columns(4)
    k[0].metric("Annual benefits per km", f"Rs {e['benefits']:,.0f}")
    k[1].metric("Annual costs per km", f"Rs {e['costs']:,.0f}")
    k[2].metric("B/C ratio", f"{e['bc']:.2f}")
    k[3].metric("Water saved", f"{e['saved_cumec']:.4f} cumecs per km")
    st.write("Lining is justified." if e["bc"] > 1 else "Lining is not justified (B/C below 1).")

# ---------------------------------------------------------------------------
# Tab 7: about
# ---------------------------------------------------------------------------
with tabs[6]:
    st.markdown("""
**Methods used**
- Kennedy: V0 = 0.55 m y^0.64 with Kutter's formula (Garg eqs 4.19, 4.20)
- Lacey: V, R, A, P, S (Garg eqs 4.23 to 4.28), silt factor f = 1.76 sqrt(d) (eq 4.24, Table 4.6)
- Lined sections with rounded corners (Garg art 5.5, IS 10430), Manning's formula
- Silting: flat deposit of thickness s inside the designed section; capacity by Manning with the
  design-calibrated n, optionally increased for bed forms and weeds
- Sediment transport mode: Rouse number w / (0.4 u*), fall velocity by Ferguson and Church (2004)
- Economics of lining: Garg eqs 5.1 to 5.4

**Validated against Garg's solved examples**: 4.6, 4.7, 4.9 (Kennedy, Lacey), 5.1 (B/C ratio), 5.2 (unlined and lined
section). See `tests/test_hydraulics.py`.

**Limits of this model**: 1D uniform flow, uniform silt layer, no unsteady flow or CFD. Limit values for code checks
must be taken from IS 7112 and IS 10430.
""")
