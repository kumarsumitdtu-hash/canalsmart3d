"""
CanalSmart 3D: canal section design and silting impact simulator.
Run:  streamlit run app.py
Theory: S.K. Garg (Ch 3, 4, 5). Codes: IS 7112, IS 10430.
"""
import math

import numpy as np
import pandas as pd
import plotly.graph_objects as go
import streamlit as st

import anim
import hydraulics as h
import palette
import viz
import viz3d
import viz_three

st.set_page_config(page_title="CanalSmart 3D", layout="wide")
st.html(anim.header())

TYPES = ["Unlined: Lacey regime", "Unlined: Kennedy (slope known)", "Unlined: Kennedy (B/D known)",
         "Lined triangular", "Lined trapezoidal", "Rectangular (RCC)"]
OWN_F = "Enter silt factor f"
OWN_RATE = "Enter my own rate"
CVR = {f"{name} (m = {m})": m for name, m in h.CVR_TABLE}
CVR_LABEL = {m: label for label, m in CVR.items()}

# Garg's solved examples: the inputs to load, and the printed answers to compare with.
EXAMPLES = {
    "Ex 4.6": dict(
        inputs=dict(ctype=TYPES[1], Q=50.0, cvr=CVR_LABEL[1.1], n_kutter=0.023, z=0.5, inv_k=4000),
        book={"Depth D (m)": 2.70, "Bed width B (m)": 14.14},
        note="The book's last step uses D = 2.8 m in place of 2.7 m. With 2.7 m its bed width is 14.86 m. "
             "The app iterates further, to D = 2.66 m, which needs 15.30 m."),
    "Ex 4.7": dict(
        inputs=dict(ctype=TYPES[2], Q=40.0, cvr=CVR_LABEL[1.0], n_kutter=0.023, z=0.5, ratio=2.5),
        book={"Depth D (m)": 3.34, "Bed width B (m)": 8.35, "Bed slope, 1 in": 3700}, note=""),
    "Ex 4.9": dict(
        inputs=dict(ctype=TYPES[0], Q=50.0, soil=OWN_F, f_own=1.1, z=0.5),
        book={"Velocity V (m/s)": 0.869, "Depth D (m)": 1.65, "Bed slope, 1 in": 5420},
        note="The book prints (19.3 - 15.6)/2 as 1.65 m. It is 1.85 m. The rest of the gap is its area, "
             "printed as 56.3 m² where 50/0.869 is 57.5 m²."),
}


def load_example(name):
    st.session_state.update(EXAMPLES[name]["inputs"])


def number(label, key, lo, hi, default, step, **kw):
    st.session_state.setdefault(key, default)
    return st.number_input(label, lo, hi, step=step, key=key, **kw)


# ---------------------------------------------------------------------------
# Sidebar: design inputs
# ---------------------------------------------------------------------------
with st.sidebar:
    st.caption("Load a solved example from Garg")
    with st.container(horizontal=True, gap="small"):
        for name in EXAMPLES:
            st.button(name, on_click=load_example, args=(name,))
    st.header("Design inputs")
    ctype = st.selectbox("Canal type", TYPES, key="ctype")
    Q = number("Design discharge Q (cumecs)", "Q", 0.5, 500.0, 10.0, 0.5)
    freeboard = number("Freeboard (m)", "freeboard", 0.1, 2.0, 0.5, 0.05,
                       help="Take the value for your discharge from the freeboard table of IS 7112 "
                            "(unlined) or IS 10430 (lined).")
    d_mm = 0.32
    try:
        if ctype == "Unlined: Lacey regime":
            st.session_state.setdefault("soil", "Standard silt")
            soil = st.selectbox("Soil (Garg Table 4.6)", [s for s, _ in h.SOIL_TABLE] + [OWN_F], key="soil")
            if soil == OWN_F:
                f = number("Silt factor f", "f_own", 0.3, 3.0, 1.0, 0.05)
                d_mm = (f / 1.76) ** 2
            else:
                d_mm = dict(h.SOIL_TABLE)[soil]
                f = h.silt_factor(d_mm)
            st.caption(f"Mean particle size {d_mm:.2f} mm, silt factor f = {f:.2f}")
            z = number("Side slope z (H:1V)", "z", 0.0, 3.0, 0.5, 0.25)
            des = h.lacey(Q, f, z)
        elif ctype.startswith("Unlined: Kennedy"):
            st.session_state.setdefault("cvr", CVR_LABEL[1.1])
            m = CVR[st.selectbox("Silt type, CVR m (Garg Table 4.2)", list(CVR), key="cvr")]
            n_k = number("Kutter's n", "n_kutter", 0.015, 0.035, 0.0225, 0.0005, format="%.4f")
            z = number("Side slope z (H:1V)", "z", 0.0, 3.0, 0.5, 0.25)
            d_mm = number("Silt size for transport check d (mm)", "d_k", 0.05, 2.0, 0.32, 0.01)
            if "slope" in ctype:
                inv = number("Bed slope: 1 in", "inv_k", 500, 20000, 4000, 100)
                des = h.kennedy_given_slope(Q, 1 / inv, m, n_k, z)
            else:
                ratio = number("B/D ratio", "ratio", 1.0, 15.0, 2.5, 0.5)
                des = h.kennedy_given_ratio(Q, ratio, m, n_k, z)
        else:
            inv = number("Bed slope: 1 in", "inv_l", 500, 20000, 5000, 100)
            if ctype.startswith("Lined"):
                n = number("Manning's n", "n_lined", 0.010, 0.030, 0.016, 0.001, format="%.3f")
            else:
                n = number("Manning's n", "n_rect", 0.010, 0.030, 0.015, 0.001, format="%.3f")
            d_mm = number("Silt size in water d (mm)", "d_l", 0.05, 2.0, 0.32, 0.01)
            if ctype == "Lined triangular":
                cot = number("Side slope cot(theta) (H:1V)", "cot", 1.0, 2.0, 1.25, 0.05)
                des = h.lined_design(Q, 1 / inv, n, "triangular", cot)
            elif ctype == "Lined trapezoidal":
                cot = number("Side slope cot(theta) (H:1V)", "cot", 1.0, 2.0, 1.25, 0.05)
                bd = number("B/D ratio", "bd", 0.5, 10.0, 2.0, 0.5)
                des = h.lined_design(Q, 1 / inv, n, "trapezoidal", cot, B_over_D=bd)
            else:
                B = number("Width B (m)", "B_rect", 0.5, 30.0, 6.0, 0.5)
                des = h.rect_design(Q, 1 / inv, n, B)
    except ValueError as e:
        st.error(str(e))
        st.stop()

lined = not ctype.startswith("Unlined")


def section_metrics(des):
    A, _, _, T = des.section.props(des.D)
    values = [("Depth D", f"{des.D:.2f} m"), ("Bed width B", f"{des.B:.2f} m" if des.B else "n/a"),
              ("Bed slope", f"1 in {1/des.S:,.0f}"), ("Velocity V", f"{des.V:.2f} m/s"),
              ("Area A", f"{A:.2f} m²"), ("Top width", f"{T:.2f} m")]
    with st.container(horizontal=True, gap="large"):
        for label, value in values:
            st.metric(label, value, width="content")


# Each tab body is a fragment, so moving a control reruns that tab only.
@st.fragment
def live_tab(des, freeboard, lined, d_mm):
    with st.popover("View settings"):
        curved = st.toggle("Curved canal reach", True)
        ve = st.select_slider("Vertical exaggeration", [1.0, 1.5, 2.0, 3.0], 1.5)
    st.iframe(viz_three.html(viz_three.scene_data(des, freeboard, lined, curved, ve, d_mm)), height="content",
              alt="Live 3D canal with silt, flow and roughness controls")
    rn = h.rouse_number(d_mm, des.section.props(des.D)[2], des.S)
    st.caption(f"Heights are drawn {ve:g} times larger than widths. Rouse number at design flow is {rn:.2f}. "
               f"{h.transport_mode(rn)}.")
    if st.toggle("Show figures with axes, for the report"):
        c1, c2 = st.columns(2)
        silt = c1.slider("Silt deposit thickness (cm)", 0, int(des.D * 70), 0) / 100
        n_inc = c2.slider("Increase in roughness n (%)", 0, 60, 0)
        r = h.silt_effect(des, silt, n_inc, freeboard)
        slow = not lined and math.isfinite(r.wl_same_q) and \
            r.velocity / h.kennedy_v0(r.wl_same_q - silt, des.extra.get("m", 1.0)) < 0.9
        st.plotly_chart(viz.section_2d(des, silt, r.wl_same_q, freeboard, "Cross-section with silt"), width="stretch")
        st.plotly_chart(viz3d.canal_3d(des, silt, r.wl_same_q, freeboard, lined=lined, curved=curved,
                                       show_axes=True, ve=ve, slow=slow), width="stretch")


def example_check(des):
    """Book answer beside ours, while the inputs still match a loaded example."""
    for name, ex in EXAMPLES.items():
        if all(st.session_state.get(k) == v for k, v in ex["inputs"].items()):
            ours = {"Depth D (m)": des.D, "Bed width B (m)": des.B, "Velocity V (m/s)": des.V,
                    "Bed slope, 1 in": 1 / des.S}
            st.subheader(f"Garg {name}: book and this app")
            st.table(pd.DataFrame([(k, f"{v:,.0f}" if v > 100 else f"{v:.3g}", f"{ours[k]:,.0f}" if v > 100 else f"{ours[k]:.4g}")
                                   for k, v in ex["book"].items()], columns=["Quantity", "Book", "This app"]))
            if ex["note"]:
                st.caption(ex["note"])
            return


tabs = st.tabs(["Live canal", "Design", "Compare canal types", "Soil type effect",
                "Silting over time", "Seepage", "Lining economics", "About"])

with tabs[0]:
    live_tab(des, freeboard, lined, d_mm)

# ---------------------------------------------------------------------------
# Design
# ---------------------------------------------------------------------------
with tabs[1]:
    A, P, R, T = des.section.props(des.D)
    section_metrics(des)
    example_check(des)
    left, right = st.columns([3, 2])
    with left:
        st.html(anim.section(des, freeboard))
        st.caption(f"{des.section.kind}. Heights are drawn twice as large as widths.")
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
# Compare canal types
# ---------------------------------------------------------------------------
@st.cache_data
def comparison_designs(Q, inv):
    S, out = 1 / inv, {}
    try:
        out["Unlined, Lacey"] = h.lacey(Q, 1.0, 0.5)
    except ValueError:
        pass
    out["Lined trapezoidal"] = h.lined_design(Q, S, 0.016, "trapezoidal", 1.25, B_over_D=2.0)
    out["Lined triangular"] = h.lined_design(Q, S, 0.016, "triangular", 1.25)
    out["Rectangular RCC"] = h.rect_design_ratio(Q, S, 0.015, 2.0)
    return out


@st.cache_data
def loss_curve(_des, key, silts):
    """Capacity loss (%) at each silt thickness; `key` identifies the design for the cache."""
    return [h.silt_effect(_des, s).capacity_loss_pct if s < _des.D else 100.0 for s in silts]


@st.fragment
def compare_tab():
    st.write("Every type is designed for the same discharge. Move the silt slider to load them all equally.")
    c1, c2, c3 = st.columns([1, 1, 2])
    Q = c1.number_input("Q (cumecs)", 0.5, 500.0, 10.0, 0.5, key="qc")
    inv = c2.number_input("Bed slope 1 in", 500, 20000, 5000, 100, key="sc")
    silt = c3.slider("Silt on every bed (cm)", 0, 80, 30, key="silt_compare")
    designs = comparison_designs(Q, inv)
    st.plotly_chart(viz.sections_grid(designs, silt / 100), width="stretch", key="grid")
    silts = tuple(np.linspace(0, 0.8, 41).tolist())
    fig, rows = go.Figure(), []
    for (name, d), color in zip(designs.items(), palette.SERIES):
        fig.add_trace(go.Scatter(x=np.array(silts) * 100, y=loss_curve(d, (name, Q, inv), silts), mode="lines",
                                 name=name, line=dict(color=color, width=2.5), hovertemplate="%{y:.0f}%"))
        loss = h.silt_effect(d, silt / 100).capacity_loss_pct if silt / 100 < d.D else 100.0
        rows.append((name, f"{d.D:.2f}", f"{d.B:.2f}", f"{d.V:.2f}", f"{loss:.0f}"))
    fig.add_vline(x=silt, line_color=palette.SILT, line_dash="dash")
    fig.update_layout(xaxis_title="Silt thickness (cm)", yaxis_title="Capacity loss (%)", height=380,
                      hovermode="x unified", legend=dict(orientation="h", y=1.12), margin=dict(t=30))
    st.plotly_chart(fig, width="stretch", key="loss")
    st.table(pd.DataFrame(rows, columns=["Canal type", "Depth (m)", "Bed width (m)", "Velocity (m/s)",
                                         f"Capacity loss at {silt} cm silt (%)"]))
    st.caption("Lined sections use n = 0.016, the rectangular one n = 0.015 with B = 2D. The unlined canal is for "
               "standard silt and takes Lacey's slope, because a regime canal fixes its own slope.")


with tabs[2]:
    compare_tab()


# ---------------------------------------------------------------------------
# Soil type effect (unlined)
# ---------------------------------------------------------------------------
@st.fragment
def soil_tab():
    st.write("Lacey canals for each soil of Garg Table 4.6, at the same discharge. Pick a soil to bring it forward.")
    names = [s for s, _ in h.SOIL_TABLE]
    pick = st.pills("Soil", names, default="Standard silt", key="soil_pick") or "Standard silt"
    c1, c2 = st.columns(2)
    Q = c1.number_input("Q (cumecs)", 0.5, 500.0, 10.0, 0.5, key="qs")
    s_test = c2.slider("Silt thickness for comparison (cm)", 5, 60, 15, key="st") / 100
    silts = tuple(np.linspace(0, 0.6, 25).tolist())
    rows, fig1, fig2 = [], go.Figure(), go.Figure()
    for name, dmm in sorted(h.SOIL_TABLE, key=lambda s: s[0] == pick):   # picked soil drawn last, on top
        try:
            d = h.lacey(Q, h.silt_factor(dmm), 0.5)
        except ValueError:
            continue
        line = dict(color=palette.SILT, width=3.5) if name == pick else dict(color=palette.MUTED, width=1.5)
        fig1.add_trace(go.Scatter(x=np.array(silts) * 100, y=loss_curve(d, (name, Q), silts), mode="lines",
                                  name=name, line=line, hovertemplate=f"{name}: %{{y:.0f}}%<extra></extra>"))
        Y, Z = viz.lateral_profile(d, 0.0, 0.0)
        fig2.add_trace(go.Scatter(x=Y, y=Z, mode="lines", name=name, line=line,
                                  hovertemplate=f"{name}<extra></extra>"))
        rn = h.rouse_number(dmm, d.section.props(d.D)[2], d.S)
        loss = h.silt_effect(d, s_test).capacity_loss_pct if s_test < d.D else 100.0
        rows.append((name, dmm, round(h.silt_factor(dmm), 2), round(d.D, 2), round(d.B, 2), f"1 in {1/d.S:,.0f}",
                     round(loss, 1), round(rn, 2), h.transport_mode(rn).split(":")[0]))
    if not rows:
        st.warning("Lacey's equations give no trapezoidal section at this discharge. Try a larger Q.")
        return
    loss_col = f"Loss at {s_test*100:.0f} cm silt (%)"
    df = pd.DataFrame(rows, columns=["Soil", "d (mm)", "f", "D (m)", "B (m)", "Slope", loss_col,
                                     "Rouse no.", "Transport"]).sort_values("d (mm)")
    if pick in set(df["Soil"]):
        p = df[df["Soil"] == pick].iloc[0]
        with st.container(horizontal=True, gap="large"):
            for label, value in [("Depth", f"{p['D (m)']:.2f} m"), ("Bed width", f"{p['B (m)']:.2f} m"),
                                 ("Bed slope", p["Slope"]), ("Capacity loss", f"{p[loss_col]:.0f}%"),
                                 ("Sediment moves as", p["Transport"])]:
                st.metric(label, value, width="content")
    fig1.add_vline(x=s_test * 100, line_color=palette.SILT, line_dash="dash")
    fig1.update_layout(title="Capacity loss", xaxis_title="Silt (cm)", yaxis_title="Capacity loss (%)",
                       height=380, showlegend=False)
    fig2.update_layout(title="Designed cross-section", xaxis_title="Width (m)", yaxis_title="Depth (m)",
                       height=380, showlegend=False)
    a, b = st.columns(2)
    a.plotly_chart(fig1, width="stretch", key="soil_loss")
    b.plotly_chart(fig2, width="stretch", key="soil_section")
    fig3 = go.Figure(go.Bar(x=df["Soil"], y=df["Rouse no."],
                            marker_color=[palette.SILT if s == pick else palette.MUTED for s in df["Soil"]]))
    fig3.add_hline(y=0.8, line_dash="dot", annotation_text="wash load below")
    fig3.add_hline(y=2.5, line_dash="dot", annotation_text="bed load above")
    fig3.update_layout(title="How the sediment moves (Rouse number)", height=330)
    st.plotly_chart(fig3, width="stretch", key="soil_rouse")
    st.dataframe(df, hide_index=True, width="stretch")
    st.caption("Coarser soil gives a shallower regime section, so the same silt takes a bigger share of the depth.")


with tabs[3]:
    soil_tab()


# ---------------------------------------------------------------------------
# Silting over time
# ---------------------------------------------------------------------------
@st.fragment
def time_tab(des):
    c1, c2, c3 = st.columns(3)
    r_cm = c1.number_input("Silting rate (cm per year)", 0.5, 30.0, 5.0, 0.5)
    n_yr = c2.number_input("Roughness increase (% per year)", 0.0, 10.0, 2.0, 0.5)
    thr = c3.slider("Desilt when capacity falls below (%)", 50, 95, 80)
    data = h.capacity_over_time(des, r_cm, 15, n_yr)
    df = pd.DataFrame(data, columns=["Year", "Silt (m)", "Capacity (cumecs)", "Loss (%)"])
    fig = go.Figure(go.Scatter(x=df["Year"], y=df["Capacity (cumecs)"], mode="lines", name="Capacity",
                               line=dict(color=palette.WATER, width=3), fill="tozeroy", fillcolor="rgba(23,126,143,0.12)"))
    fig.add_hline(y=des.Q * thr / 100, line_dash="dash", line_color=palette.ALERT, annotation_text=f"{thr}% of design")
    fig.update_layout(xaxis_title="Years since last desilting", yaxis_title="Capacity (cumecs)", height=400)
    st.plotly_chart(fig, width="stretch", key="time")
    below = df[df["Capacity (cumecs)"] < des.Q * thr / 100]
    if len(below):
        yr = int(below["Year"].iloc[0])
        s_at = float(below["Silt (m)"].iloc[0])
        st.success(f"Desilting needed after about {yr} years (silt about {s_at*100:.0f} cm, "
                   f"{h.silt_volume_per_km(des, s_at):,.0f} m3 per km).")
    else:
        st.success("Capacity stays above the limit for 15 years.")


with tabs[4]:
    time_tab(des)


# ---------------------------------------------------------------------------
# Seepage
# ---------------------------------------------------------------------------
@st.fragment
def seepage_tab(des):
    st.write("Water lost on the way from the head to the tail of the canal in the sidebar "
             f"({des.Q:g} cumecs at the head), with the bare soil and with a lining on the same section.")
    c1, c2, c3 = st.columns(3)
    soils, linings = dict(h.CHANNEL_LOSS_TABLE), dict(h.LINING_LOSS_TABLE)
    soil = c1.selectbox("Soil the canal is cut through (Garg Table 3.9)", [*soils, OWN_RATE], index=2, key="sp_soil")
    lining = c2.selectbox("Lining (Garg Table 5.1)", [*linings, OWN_RATE], key="sp_lining")
    length = c3.slider("Canal length (km)", 1, 200, 20, key="sp_len")
    ru = soils[soil] if soil in soils else c1.number_input(
        "Loss, unlined (cumecs per million m²)", 0.0, 20.0, 2.0, 0.1, key="sp_ru")
    rl = linings[lining] if lining in linings else c2.number_input(
        "Loss, lined (cumecs per million m²)", 0.0, 5.0, 0.1, 0.01, format="%.3f", key="sp_rl")
    un, li = h.seepage_along(des, ru, length), h.seepage_along(des, rl, length)

    with st.container(horizontal=True, gap="large"):
        for label, value in [("Reaches tail, unlined", f"{un.q_tail:.2f} cumecs"),
                             ("Lost, unlined", f"{un.lost_pct:.1f}%"),
                             ("Reaches tail, lined", f"{li.q_tail:.2f} cumecs"),
                             ("Saved by lining", f"{(li.q_tail - un.q_tail) * 86400:,.0f} m³ per day")]:
            st.metric(label, value, width="content")
    if un.dry_km <= length:
        st.error(f"Without a lining the canal runs dry {un.dry_km:.0f} km from the head. No water reaches the tail.")

    fig = go.Figure()
    for name, r, color in [("Lined", li, palette.WATER), ("Unlined", un, palette.SILT)]:
        fig.add_trace(go.Scatter(x=r.x, y=r.q, mode="lines", name=name, line=dict(color=color, width=2.5),
                                 hovertemplate="%{y:.2f} cumecs"))
    fig.update_layout(title="Discharge along the canal", xaxis_title="Distance from head (km)",
                      yaxis_title="Discharge (cumecs)", height=380, hovermode="x unified",
                      legend=dict(orientation="h", y=1.12, x=1, xanchor="right"))
    fig.update_xaxes(unifiedhovertitle_text="%{x:.1f} km from head")
    fig.update_yaxes(range=[0, des.Q * 1.08])

    loss = {name: h.seepage_along(des, rate, length).lost_pct for name, rate in h.CHANNEL_LOSS_TABLE}
    bars = go.Figure(go.Bar(x=list(loss.values()), y=list(loss), orientation="h", width=0.55,
                            marker_color=[palette.SILT if s == soil else palette.MUTED for s in loss],
                            text=[f"{v:.1f}%" for v in loss.values()], textposition="outside", cliponaxis=False,
                            hovertemplate="%{y}: %{x:.1f}% lost<extra></extra>"))
    bars.update_layout(title=f"Water lost in {length} km, by soil", xaxis_title="Lost (% of head discharge)",
                       height=380, margin=dict(r=50))
    bars.update_yaxes(autorange="reversed")
    a, b = st.columns([3, 2])
    a.plotly_chart(fig, width="stretch", key="seep_q")
    b.plotly_chart(bars, width="stretch", key="seep_soil")

    P = des.section.props(des.D)[1]
    a, b = st.columns(2)
    with a:
        st.subheader("Step-by-step solution")
        st.markdown(
            f"1. Wetted perimeter at the head: P = {P:.2f} m\n"
            f"2. Wetted area of the first km: {P:.2f} x 1000 = {P * 1000:,.0f} m²\n"
            f"3. Loss in the first km: {ru:g} x {P * 1000:,.0f} / 10⁶ = {h.loss_per_km(ru, P):.4f} cumecs\n"
            f"4. Further down, less water flows, so the depth and P are smaller. The app finds P again from "
            f"Manning's formula and adds up the loss over {length} km: {un.lost:.3f} cumecs\n"
            f"5. Discharge at the tail: {des.Q:g} - {un.lost:.3f} = {un.q_tail:.3f} cumecs, "
            f"at a depth of {un.tail_depth:.2f} m")
    with b:
        st.subheader("Loss in the first km, three ways")
        rows = [(f"Table 3.9, {soil}" if soil in soils else "Your own rate", f"{h.loss_per_km(ru, P):.4f}")]
        if des.B:
            rows.append(("U.P. formula (eq 3.4): (B + D)^(2/3) / 200", f"{h.loss_up_formula(des.B, des.D):.4f}"))
        rows.append(("Punjab formula (eq 3.5): 1.9 Q^(1/6) per million m²",
                     f"{h.loss_per_km(h.loss_rate_punjab(des.Q), P):.4f}"))
        st.table(pd.DataFrame(rows, columns=["Method", "Cumecs per km"]))
        st.caption("The U.P. and Punjab formulas do not ask for the soil, so they need not match the table.")
    st.caption("Table 3.9 gives seepage and evaporation together. The canal has no offtakes and keeps one section "
               "throughout. The lining changes the loss only, not the roughness. Table 5.1 is for a lining in good "
               "condition; a cracked one loses more, so enter a measured value if you have one. "
               "IS 9452 covers measuring the loss on a real canal (Part 1 ponding, Part 2 inflow and outflow).")


with tabs[5]:
    seepage_tab(des)


# ---------------------------------------------------------------------------
# Lining economics
# ---------------------------------------------------------------------------
@st.fragment
def economics_tab():
    st.write("Garg art 5.3, eqs 5.1 to 5.4. Defaults are Garg Example 5.1 (answer: B/C = 1.35).")
    c1, c2, c3 = st.columns(3)
    su = c1.number_input("Seepage, unlined (cumecs per million m2)", 0.0, 20.0, 3.3)
    sl = c1.number_input("Seepage, lined (cumecs per million m2)", 0.0, 5.0, 0.01)
    wp = c1.number_input("Wetted perimeter, unlined (m)", 0.5, 200.0, 18.8)
    lp = c2.number_input("Lining perimeter (m)", 0.5, 200.0, 18.5)
    rev = c2.number_input("Revenue per cumec of water (Rs)", 0.0, 1e7, 3.5e5, 1e4)
    mu = c2.number_input("Maintenance of unlined canal (Rs per m2 per year)", 0.0, 100.0, 0.1)
    p = c3.number_input("Fraction of maintenance saved", 0.0, 1.0, 0.4)
    cost = c3.number_input("Lining cost (Rs per m2)", 1.0, 10000.0, 18.0)
    life = c3.number_input("Life of lining (years)", 1, 100, 40)
    rint = c3.number_input("Interest rate (%)", 0.0, 20.0, 5.0)
    e = h.lining_bc_ratio(su, sl, wp, lp, rev, mu, p, cost, life, rint)
    with st.container(horizontal=True, gap="large"):
        for label, value in [("Annual benefits per km", f"Rs {e['benefits']:,.0f}"),
                             ("Annual costs per km", f"Rs {e['costs']:,.0f}"),
                             ("B/C ratio", f"{e['bc']:.2f}"),
                             ("Water saved per km", f"{e['saved_cumec']:.4f} cumecs")]:
            st.metric(label, value, width="content")
    even = cost * e["bc"]  # costs are proportional to the lining rate
    st.write(f"Lining pays for itself up to Rs {even:,.1f} per m2. At Rs {cost:,.1f} it is "
             f"{'justified' if e['bc'] > 1 else 'not justified'}.")
    rates = np.linspace(0.3, 2.5, 60) * max(even, cost) / 1.5
    fig = go.Figure(go.Scatter(x=rates, y=even / rates, mode="lines", line=dict(color=palette.WATER, width=2.5),
                               hovertemplate="Rs %{x:,.1f} per m2: B/C %{y:.2f}<extra></extra>"))
    fig.add_trace(go.Scatter(x=[cost], y=[e["bc"]], mode="markers", marker=dict(size=12, color=palette.SILT),
                             hovertemplate="Your inputs: B/C %{y:.2f}<extra></extra>"))
    fig.add_hline(y=1, line_dash="dash", annotation_text="break-even")
    fig.update_layout(xaxis_title="Lining cost (Rs per m2)", yaxis_title="B/C ratio", height=330,
                      showlegend=False, margin=dict(t=20))
    st.plotly_chart(fig, width="stretch", key="bc")


with tabs[6]:
    economics_tab()


# ---------------------------------------------------------------------------
# About
# ---------------------------------------------------------------------------
with tabs[7]:
    st.markdown("""
**Methods used**
- Kennedy: V0 = 0.55 m y^0.64 with Kutter's formula (Garg eqs 4.19, 4.20)
- Lacey: V, R, A, P, S (Garg eqs 4.23 to 4.28), silt factor f = 1.76 sqrt(d) (eq 4.24, Table 4.6)
- Lined sections with rounded corners (Garg art 5.5, IS 10430), Manning's formula
- Silting: flat deposit of thickness s inside the designed section; capacity by Manning with the
  design-calibrated n, optionally increased for bed forms and weeds
- Sediment transport mode: Rouse number w / (0.4 u*), fall velocity by Ferguson and Church (2004)
- Live canal: the same Manning model runs in the browser and is tested against the Python one
- Gate wave: Saint-Venant equations, finite volumes with HLL fluxes, shown 30 times faster than real
- Velocity in the section: log law of the wall, with its mean set to the Manning velocity
- Silt grains: fall velocity against turbulent mixing (random walk), which gives the Rouse profile
- Surface ripples: gravity-capillary dispersion relation, carried by the current
- Float: weight, buoyancy, drag and added mass; mean velocity taken as 0.85 of the surface velocity
- Seepage: loss rates from Garg Tables 3.9 and 5.1, added up along the canal with the wetted perimeter
  of the discharge still flowing; U.P. and Punjab formulas (eqs 3.4, 3.5) for comparison
- Economics of lining: Garg eqs 5.1 to 5.4

**Validated against Garg's solved examples**: 4.6, 4.7, 4.9 (Kennedy, Lacey), 4.16 (channel loss per km), 5.1 (B/C ratio), 5.2 (unlined and lined
section). See `tests/test_hydraulics.py`.

**Limits of this model**: 1D uniform flow, uniform silt layer, no CFD. Unsteady flow appears only in the 3D
gate wave. Seepage does not change the design discharge in the other tabs. Seepage under structures (Bligh,
Khosla) is not included. Limit values for code checks
must be taken from IS 7112 and IS 10430.
""")
