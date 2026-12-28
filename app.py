"""
CanalSmart 3D: canal section design and silting impact simulator.
Run:  streamlit run app.py
Theory: S.K. Garg (Ch 4, 5). Code checks: iscodes.py (IS 7112, IS 10430, IS 4839, IS 9447).
"""
import math
import pathlib
import sys

import numpy as np
import pandas as pd
import plotly.graph_objects as go
import streamlit as st

# Streamlit Cloud puts new code under a running server, which keeps the old version of our own modules in memory.
# When a file has changed since they were loaded, forget them, so that all of them are loaded again together.
_files = sorted(pathlib.Path(__file__).parent.glob("*.py"))
_stamp = [(f.name, f.stat().st_mtime_ns) for f in _files]
if getattr(sys, "canalsmart_stamp", None) != _stamp:
    for f in _files:
        if f.stem != "app":
            sys.modules.pop(f.stem, None)
    sys.canalsmart_stamp = _stamp

import anim
import designer as dz
import hydraulics as h
import iscodes
import palette
import viz
import viz3d
import viz_three

st.set_page_config(page_title="CanalSmart 3D", layout="wide")
st.html(anim.header())

# Garg's solved examples: the inputs to load, and the printed answers to compare with.
EXAMPLES = {
    "Ex 4.6": dict(
        inputs=dict(surface=dz.UNLINED, method=dz.BY_SLOPE, Q=50.0, cvr=dz.CVR_LABEL[1.1], n=0.023, z=0.5, inv=4000),
        book={"Depth D (m)": 2.70, "Bed width B (m)": 14.14},
        note="The book's last step uses D = 2.8 m in place of 2.7 m. With 2.7 m its bed width is 14.86 m. "
             "The app iterates further, to D = 2.66 m, which needs 15.30 m."),
    "Ex 4.7": dict(
        inputs=dict(surface=dz.UNLINED, method=dz.BY_RATIO, Q=40.0, cvr=dz.CVR_LABEL[1.0], n=0.023, z=0.5, ratio=2.5),
        book={"Depth D (m)": 3.34, "Bed width B (m)": 8.35, "Bed slope, 1 in": 3700}, note=""),
    "Ex 4.9": dict(
        inputs=dict(surface=dz.UNLINED, method=dz.BY_SOIL, Q=50.0, soil=dz.OWN_F, f_own=1.1, z=0.5),
        book={"Velocity V (m/s)": 0.869, "Depth D (m)": 1.65, "Bed slope, 1 in": 5420},
        note="The book prints (19.3 - 15.6)/2 as 1.65 m. It is 1.85 m. The rest of the gap is its area, "
             "printed as 56.3 m² where 50/0.869 is 57.5 m²."),
}

# ---------------------------------------------------------------------------
# Design inputs. Every canal in the app comes from `inputs`, the last set the user designed with.
# Until then it is a sample canal, and the page says so.
# ---------------------------------------------------------------------------
state = st.session_state
designed = "inputs" in state
picked = state.get("in_surface", dz.UNLINED)      # kind of canal now chosen in the form
picked_method = state.get("in_method", dz.BY_SOIL)
inputs = state.get("inputs", dz.SAMPLE)
case = dz.solve(inputs)
des, lined, freeboard, d_mm, Q = case.des, case.lined, case.freeboard, case.d_mm, case.des.Q
checks = case.checks()
surface_has_position = designed and inputs["surface"] != dz.RCC      # the form does not ask it for RCC
KIND = des.section.kind[0].lower() + des.section.kind[1:]


def load_example(name):
    """Fill the form with a book example and design it at once."""
    for key in [k for k in state if k.startswith("in_")]:
        del state[key]
    ex = dict(EXAMPLES[name]["inputs"], bank_soil=iscodes.ALLUVIAL, position=iscodes.CUTTING)
    state.update({f"in_{k}": v for k, v in ex.items() if k not in ("z", "n")})
    state["in_" + slope_key(ex["surface"], ex["bank_soil"], ex["position"])] = ex["z"]
    if "n" in ex:
        state["in_" + n_key(ex["surface"], None, ex["Q"])] = ex["n"]
    state["inputs"] = dict(ex, freeboard=None)


# The code gives other values when these change, so each combination has a field of its own.
def slope_key(surface, soil, position):
    return f"z_{surface}_{soil}_{position}"


def n_key(surface, lining, Q):
    return f"n_{surface}_{lining}_{dz.usual_n(surface, lining, Q)}"


OTHER = "Other value"


def side_slope(surface, soil, position):
    """Side slope: the ones the code gives for this soil, the regime slope for an earth canal, or another value."""
    lined = surface == dz.LINED
    slopes, clause = iscodes.slope_options(soil, position, lined)
    names = {s: f"{s:g}:1 ({clause})" for s in slopes}
    if not lined:
        names[iscodes.REGIME_SLOPE] = f"{iscodes.REGIME_SLOPE:g}:1, regime section (IS 7112 Annex A)"
    key = slope_key(surface, soil, position)
    # In normal alluvial soil IS 7112 itself designs at the regime slope. Elsewhere start from the steepest the code allows.
    state.setdefault(f"in_{key}", iscodes.REGIME_SLOPE if soil == iscodes.ALLUVIAL and not lined else slopes[0])
    pick = st.selectbox("Side slope (H:V)", [*names, OTHER], format_func=lambda s: names.get(s, s), key=f"in_{key}")
    if pick != OTHER:
        return pick
    return number("Your side slope (H:1V)", f"own_{key}", 0.0 if not lined else 0.25, 4.0, 0.25)


def number(label, key, lo, hi, step, usual=None, **kw):
    """Number field. Without a usual value it starts empty, for the user to fill."""
    if usual is not None:
        state.setdefault(f"in_{key}", usual)
    return st.number_input(label, lo, hi, value=None, step=step, key=f"in_{key}", **kw)


def choose(label, options, key, **kw):
    return st.selectbox(label, options, index=None, placeholder="Choose", key=f"in_{key}", **kw)


AN = {dz.UNLINED: "an unlined", dz.LINED: "a lined", dz.RCC: "a rectangular RCC"}


@st.fragment
def input_form():
    """Asks only for what this kind of canal needs. The page is redesigned when the button is pressed."""
    for key in [k for k in state if k.startswith("in_")]:
        state[key] = state[key]         # Streamlit forgets fields that are not on show; keep them for when the user comes back
    v = {}
    with st.container(border=True):
        st.subheader("1. What kind of canal?")
        state.setdefault("in_surface", dz.UNLINED)
        v["surface"] = surface = st.segmented_control("Canal surface", dz.SURFACES, key="in_surface", required=True)
        if surface != picked:
            st.rerun()          # the result and the IS code check beside the form belong to the kind of canal chosen
        if surface == dz.UNLINED:
            state.setdefault("in_method", dz.BY_SOIL)
            v["method"] = st.radio("What do you know about the site?", dz.METHODS, key="in_method")
            if v["method"] != picked_method:
                st.rerun()
        elif surface == dz.LINED:
            state.setdefault("in_shape", dz.TRAPEZOIDAL)
            v["shape"] = st.radio("Shape", dz.SHAPES, key="in_shape", horizontal=True)

        v["position"] = iscodes.CUTTING
        if surface != dz.RCC:
            state.setdefault("in_position", iscodes.CUTTING)
            v["position"] = st.segmented_control("Canal position", [iscodes.CUTTING, iscodes.FILLING], key="in_position",
                                                 required=True, help="Cutting: dug into the ground. Filling: carried "
                                                 "between banks above the ground.")

        st.subheader(f"2. Inputs for {AN[surface]} canal")
        a, b = st.columns(2)
        with a:
            v["Q"] = number("Design discharge Q (cumecs)", "Q", 0.5, 500.0, 0.5, placeholder="e.g. 50")
        with b:
            if v.get("method") == dz.BY_SOIL:
                v["soil"] = choose("Bed soil", list(dz.SOILS) + [dz.OWN_F], "soil", help="Garg Table 4.6")
            elif v.get("method") == dz.BY_RATIO:
                v["ratio"] = number("B/D ratio", "ratio", 0.5, 15.0, 0.5, placeholder="e.g. 2.5",
                                    help="Bed width divided by water depth")
            else:
                v["inv"] = number("Bed slope: 1 in", "inv", 500, 20000, 100, placeholder="e.g. 4000",
                                  help="4000 means the bed falls 1 m in 4000 m")
        if v.get("soil") == dz.OWN_F:
            v["f_own"] = number("Silt factor f", "f_own", 0.3, 3.0, 0.05, placeholder="e.g. 1.1")
        elif v.get("soil"):
            d = dz.SOILS[v["soil"]]
            st.caption(f"Mean particle size {d:.2f} mm, so silt factor f = 1.76 √d = {h.silt_factor(d):.2f}")
        if v.get("method") in (dz.BY_SLOPE, dz.BY_RATIO):
            v["cvr"] = choose("Silt type", list(dz.CVR), "cvr", help="Sets the critical velocity ratio m, Garg Table 4.2")
        if surface == dz.LINED:
            v["lining"] = choose("Lining material", list(iscodes.LININGS), "lining")
            if v["lining"] and v["Q"]:
                sizes, clause = iscodes.thickness_options(v["lining"], v["Q"])
                v["thickness"] = st.selectbox(f"Lining thickness ({clause})", list(sizes),
                                              key=f"in_t_{v['lining']}_{'_'.join(sizes)}")
            v["bank_soil"] = choose("Soil behind the lining", list(iscodes.LINED_SLOPES), "bank_soil_lined")
        elif surface == dz.UNLINED:
            state.setdefault("in_bank_soil", iscodes.ALLUVIAL)
            v["bank_soil"] = st.selectbox("Soil of the banks", list(iscodes.UNLINED_SLOPES), key="in_bank_soil",
                                          help="Sets the side slopes below: IS 7112 for normal alluvial soil, IS 4701 for "
                                               "the others. Rock is not here, because Lacey and Kennedy are for alluvial soil.")
        if v.get("bank_soil"):
            v["z"] = side_slope(surface, v["bank_soil"], v["position"])
        if surface == dz.RCC:
            v["B_rect"] = number("Width B (m)", "B_rect", 0.5, 30.0, 0.5, placeholder="e.g. 6")

        with st.expander("Usual values, already filled in. Change them if yours differ.", expanded=True):
            a, b = st.columns(2)
            if v.get("method") != dz.BY_SOIL:
                with a:
                    v["n"] = number("Kutter's n" if surface == dz.UNLINED else "Manning's n",
                                    n_key(surface, v.get("lining"), v["Q"]), 0.010, 0.035, 0.0005,
                                    dz.usual_n(surface, v.get("lining"), v["Q"]), format="%.4f")
                    if v.get("lining"):
                        lo, hi, _ = iscodes.LININGS[v["lining"]]
                        st.caption(f"IS 10430 gives {lo:.3f} to {hi:.3f} for this lining.")
            if v.get("shape") == dz.TRAPEZOIDAL:
                with b:
                    v["ratio"] = number("B/D ratio", "ratio", 0.5, 15.0, 0.5, 2.0, help="Bed width divided by water depth")
            state.setdefault("in_fb_auto", True)
            v["freeboard"] = None
            if not st.toggle("Freeboard from the IS code", key="in_fb_auto"):
                v["freeboard"] = number("Freeboard (m)", "freeboard", 0.1, 2.0, 0.05, 0.5)
            elif v["Q"]:
                fb, clause = iscodes.min_freeboard(v["Q"], surface != dz.UNLINED)
                st.caption(f"{fb:.2f} m ({clause})")

        if st.button("Design this canal", type="primary", width="stretch"):
            try:
                dz.solve(v)
            except ValueError as e:
                st.error(str(e))
            else:
                state["inputs"] = v
                st.rerun()
        elif designed and any(inputs.get(k) != x for k, x in v.items()):
            st.caption(":orange[You changed a value. Press the button to design again.]")
    st.caption("Or try a solved example from Garg")
    with st.container(horizontal=True, gap="small"):
        if any([st.button(name, on_click=load_example, args=(name,)) for name in EXAMPLES]):
            st.rerun()


STATUS_ICON = {"PASS": ":green[✓ PASS]", "FAIL": ":red[✕ FAIL]", "CHECK": ":orange[! CHECK]"}


def section_metrics(des):
    A = des.section.props(des.D)[0]
    values = [("Depth D", f"{des.D:.2f} m"), ("Bed width B", f"{des.B:.2f} m" if des.B else "n/a"),
              ("Bed slope", f"1 in {1/des.S:,.0f}"), ("Velocity V", f"{des.V:.2f} m/s"),
              ("Area A", f"{A:.2f} m²")]
    with st.container(horizontal=True, gap="medium"):
        for label, value in values:
            st.metric(label, value, width="content")


# Each tab body is a fragment, so moving a control reruns that tab only.
@st.fragment
def live_tab(des, freeboard, lined, d_mm):
    if des.method != "Lacey":        # a Lacey design already fixes the silt by its bed soil
        d_mm = st.number_input("Silt size in the water (mm)", 0.05, 2.0, d_mm, 0.01, width=220,
                               help="Only for the silt in this view. It does not change the design.")
    st.iframe(viz_three.html(viz_three.scene_data(
        des, freeboard, lined, d_mm=d_mm, lining=case.lining, position=inputs.get("position") if surface_has_position else None)), height="content",
              alt="Live 3D canal with silt, flow and roughness controls")
    rn = h.rouse_number(d_mm, des.section.props(des.D)[2], des.S)
    st.caption(f"Heights are drawn 1.5 times larger than widths. Rouse number at design flow is {rn:.2f}. "
               f"{h.transport_mode(rn)}.")
    if st.toggle("Show figures with axes, for the report"):
        c1, c2 = st.columns(2)
        silt = c1.slider("Silt deposit thickness (cm)", 0, int(des.D * 70), 0) / 100
        n_inc = c2.slider("Increase in roughness n (%)", 0, 60, 0)
        r = h.silt_effect(des, silt, n_inc, freeboard)
        slow = not lined and math.isfinite(r.wl_same_q) and \
            r.velocity / h.kennedy_v0(r.wl_same_q - silt, des.extra.get("m", 1.0)) < 0.9
        st.plotly_chart(viz.section_2d(des, silt, r.wl_same_q, freeboard, "Cross-section with silt"), width="stretch")
        st.plotly_chart(viz3d.canal_3d(des, silt, r.wl_same_q, freeboard, lined=lined,
                                       show_axes=True, ve=1.5, slow=slow), width="stretch")


def example_check(des):
    """Book answer beside ours, when the inputs are those of an example."""
    for name, ex in EXAMPLES.items():
        if all(inputs.get(k) == v for k, v in ex["inputs"].items()):
            ours = {"Depth D (m)": des.D, "Bed width B (m)": des.B, "Velocity V (m/s)": des.V,
                    "Bed slope, 1 in": 1 / des.S}
            st.subheader(f"Garg {name}: book and this app")
            st.table(pd.DataFrame([(k, f"{v:,.0f}" if v > 100 else f"{v:.3g}", f"{ours[k]:,.0f}" if v > 100 else f"{ours[k]:.4g}")
                                   for k, v in ex["book"].items()], columns=["Quantity", "Book", "This app"]))
            if ex["note"]:
                st.caption(ex["note"])
            return


tabs = st.tabs(["Design", "Live canal", "Compare canal types", "Soil type effect",
                "Silting over time", "Lining economics", "About"])

def which_canal():
    """On the tabs that use the design: say which canal this is."""
    st.caption(f"{'Your canal' if designed else 'Sample canal. Enter your own values in the Design tab'}: "
               f"{KIND}, {Q:g} cumecs, depth {des.D:.2f} m, " + (f"bed width {des.B:.2f} m, " if des.B else "")
               + f"slope 1 in {1 / des.S:,.0f}"
               + (f", {inputs['lining'].lower()} lining, {inputs['thickness']}" if inputs.get("lining") else "")
               + (f", {inputs['position'].lower()}" if surface_has_position else "") + ".")


with tabs[1]:
    which_canal()
    live_tab(des, freeboard, lined, d_mm)

# ---------------------------------------------------------------------------
# Design
# ---------------------------------------------------------------------------
def code_check():
    """The IS code check of this kind of canal, beside its inputs."""
    st.subheader(f"IS code check for {AN[inputs['surface']]} canal")
    n_status = {k: sum(c.status == k for c in checks) for k in STATUS_ICON}
    st.write(f"Codes used: {dz.codes_used(c.clause for c in checks)}. "
             f"{n_status['PASS']} pass, {n_status['FAIL']} fail, {n_status['CHECK']} need your judgement.")
    st.table(pd.DataFrame([(c.item, c.value, c.limit, c.clause, STATUS_ICON[c.status]) for c in checks],
                          columns=["Check", "This design", "Code", "Clause", "Status"]).set_index("Check"))
    for c in checks:
        if c.status != "PASS" and c.note:
            st.markdown(f"{STATUS_ICON[c.status]} **{c.item}**: {c.note}")
    with st.expander("Notes on these checks"):
        st.write("PASS meets the clause. FAIL is outside the value the clause gives. CHECK means the clause only "
                 "recommends, or leaves the decision to the engineer.")
        st.markdown("\n".join(f"- {c.item}: {c.note}" for c in checks if c.status == "PASS" and c.note))


def report():
    """Everything below the form and the result: working, other checks, downloads."""
    A, P, R, T = des.section.props(des.D)
    st.subheader("Step-by-step solution")
    for i, s in enumerate(des.steps, 1):
        st.markdown(f"{i}. {s}")
    if not lined:
        st.subheader("Same discharge by the regime equations of IS 7112")
        side = des.section.params["z"]
        fits = [("This design", dict(S=des.S, P=P, R=R, V=des.V, D=des.D, B=des.B))]
        fits += [(f"{name} canals", iscodes.regime_fitted(Q, name, side)) for name in iscodes.REGIME_FIT]
        size = lambda v: f"{v:.2f}" if v else "none fits"
        st.table(pd.DataFrame([(name, f"{g['P']:.2f}", f"{g['R']:.2f}", f"1 in {1 / g['S']:,.0f}", f"{g['V']:.2f}",
                                size(g["D"]), size(g["B"])) for name, g in fits],
                              columns=["Equations", "P (m)", "R (m)", "Bed slope", "V (m/s)", "Depth D (m)",
                                       "Bed width B (m)"]).set_index("Equations"))
        st.caption("Annex B, Table 2. Clause 4.8 note 3 expects these to be more accurate than Lacey's equations, within "
                   "the range of data they were fitted to. Use the row for your region as a second opinion on the design. "
                   f"D and B are worked out from P and R at a side slope of {side:g}:1.")
    example_check(des)
    a, b = st.columns(2)
    with a:
        st.subheader("Also provide, as the code asks")
        st.table(pd.DataFrame(iscodes.provisions(des, lined), columns=["Item", "Size", "Clause"]).set_index("Item"))
        st.caption("The app does not design these. Show them on the drawing.")
    with b:
        st.subheader("Hydraulic check, not from an IS code")
        Fr = des.V / math.sqrt(9.81 * A / T)
        rows = [("Froude number, below 1 for calm flow", f"{Fr:.2f}", STATUS_ICON["PASS" if Fr < 1 else "FAIL"])]
        if not lined:
            ratio = des.V / h.kennedy_v0(des.D, des.extra.get("m", 1.0))
            rows.append(("Kennedy V/V0, 0.9 to 1.1 for no silting or scour (Garg)", f"{ratio:.2f}",
                         STATUS_ICON["PASS" if 0.9 <= ratio <= 1.1 else "CHECK"]))
        st.table(pd.DataFrame(rows, columns=["Check", "This design", "Status"]).set_index("Check"))
    st.download_button("Download design (CSV)",
                       pd.DataFrame({"item": ["type", "Q", "D", "B", "S", "V", "A", "P"],
                                     "value": [des.section.kind, Q, des.D, des.B, des.S, des.V, A, P]}).to_csv(index=False),
                       "canal_design.csv")
    st.download_button("Download IS code check (CSV)",
                       pd.DataFrame([vars(c) for c in checks]).to_csv(index=False), "is_code_check.csv")


with tabs[0]:
    form, result = st.columns([2, 3], gap="large")
    with form:
        input_form()
    with result:
        if designed and inputs["surface"] == picked:
            st.subheader(f"Your canal: {KIND}, {Q:g} cumecs")
            section_metrics(des)
            st.iframe(viz_three.section_html(des, freeboard), height="content",
                      alt="Cross-section with a water level that can be moved")
            st.caption("Heights are drawn twice as large as widths. "
                       "Discharge at each depth is from Manning's formula with this design's n.")
            code_check()
        else:
            st.subheader("What you will get")
            st.html(anim.symbols())
            st.write("Fill in your values and press **Design this canal**. The app works out the water depth D, "
                     "bed width B, bed slope S and velocity V, draws the section to size and shows every step.")
            rows = dz.checks_for(picked, picked_method, state.get("in_shape", ""))
            st.subheader(f"IS code checks for {AN[picked]} canal")
            st.table(pd.DataFrame(rows, columns=["What is checked", "Clause"]).set_index("What is checked"))
    if designed and inputs["surface"] == picked:
        report()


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
    st.caption(iscodes.silt_rule(lined))


with tabs[4]:
    which_canal()
    time_tab(des)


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
    lo, hi = iscodes.UNLINED_SEEPAGE_RANGE
    if not lo <= su <= hi:
        st.warning(f"IS 9447:1980 cl 0.3 (replaced by a 2023 edition, not checked here) puts the usual seepage from unlined canals in India at {lo:g} to {hi:g} "
                   f"cumecs per million m². {su:g} is outside that.")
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


with tabs[5]:
    economics_tab()


# ---------------------------------------------------------------------------
# About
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
- Live canal: the same Manning model runs in the browser and is tested against the Python one
- Gate wave: Saint-Venant equations, finite volumes with HLL fluxes, shown 30 times faster than real
- Velocity in the section: log law of the wall, with its mean set to the Manning velocity
- Silt grains: fall velocity against turbulent mixing (random walk), which gives the Rouse profile
- Surface ripples: gravity-capillary dispersion relation, carried by the current
- Rings where the water is tapped: Cauchy-Poisson deep-water waves, drawn higher than real
- Water in the Design section: wave equation across the canal, speed sqrt(gA/T)
- Float: weight, buoyancy, drag and added mass; mean velocity taken as 0.85 of the surface velocity
- Economics of lining: Garg eqs 5.1 to 5.4

**Indian Standards used** (limits and clause numbers are in `iscodes.py`)
- IS 7112:2002, unlined canals: freeboard, side slopes, Lacey equations of Annex A,
  regional regime equations of Annex B, roughness, bank width, berms, dowel
- IS 10430:2000, lined canals: freeboard, limiting velocity, critical velocity ratio, Manning's n, side slopes, bank width,
  coping
- IS 4839:1992, maintenance: when silt has to be cleared
- IS 9447:1980: usual range of seepage from unlined canals. A 2023 edition has replaced it and was not checked
- IS 4701:1982: side slopes of unlined canals by soil
- IS 3873:1993, IS 3872:2002, IS 4515:2002: thickness of concrete, tile and stone lining
- IS 456:2000: concrete grade and cover for the rectangular section

**Validated against Garg's solved examples**: 4.6, 4.7, 4.9 (Kennedy, Lacey), 5.1 (B/C ratio), 5.2 (unlined and lined
section). See `tests/test_hydraulics.py`.

**Limits of this model**: 1D uniform flow, uniform silt layer, no CFD. Unsteady flow appears only in the 3D
gate wave. The code checks cover the cross-section only. They do not cover structures, bank stability, or under-drainage. IS 10430 does not cover rectangular sections.
""")
