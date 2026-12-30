"""
CanalSmart 3D: canal section design and silting impact simulator.
Run:  streamlit run app.py
Theory: S.K. Garg (Ch 4, 5). Code checks: iscodes.py (IS 7112, IS 10430, IS 4839).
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
import cost
import designer as dz
import hydraulics as h
import iscodes
import palette
import viz
import viz3d
import viz_three
import whatif as wi

st.set_page_config(page_title="CanalSmart 3D", layout="wide")
st.html(anim.header())

# Garg's solved examples: the inputs to load, and the printed answers to compare with.
EXAMPLES = {
    "Ex 4.6": dict(
        inputs=dict(surface=dz.UNLINED, method=dz.BY_SLOPE, Q=50.0, m=1.1, n=0.023, z=0.5, inv=4000),
        book={"Depth D (m)": 2.70, "Bed width B (m)": 14.14},
        note="The book's last step uses D = 2.8 m in place of 2.7 m. With 2.7 m its bed width is 14.86 m. "
             "The app iterates further, to D = 2.66 m, which needs 15.30 m."),
    "Ex 4.7": dict(
        inputs=dict(surface=dz.UNLINED, method=dz.BY_RATIO, Q=40.0, m=1.0, n=0.023, z=0.5, ratio=2.5),
        book={"Depth D (m)": 3.34, "Bed width B (m)": 8.35, "Bed slope, 1 in": 3700}, note=""),
    "Ex 4.9": dict(
        inputs=dict(surface=dz.UNLINED, method=dz.BY_SOIL, Q=50.0, d_mm=(1.1 / 1.76) ** 2, z=0.5),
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
    state[f"in_z_{ex['surface']}"] = ex["z"]
    if "n" in ex:
        state["in_" + n_key(ex["surface"], None, ex["Q"])] = ex["n"]
    state["inputs"] = dict(ex, freeboard=None)


# The code gives another n when these change, so each combination has a field of its own.
def n_key(surface, lining, Q):
    return f"n_{surface}_{lining}_{dz.usual_n(surface, lining, Q)}"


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
            v["Q"] = number("Design discharge Q (cumecs)", "Q", 0.5, 1500.0, 0.5, placeholder="e.g. 50")
        with b:
            if v.get("method") == dz.BY_SOIL:
                v["d_mm"] = number("Silt size (mm)", "d_mm", 0.01, 200.0, 0.01, format="%g", placeholder="Enter value",
                                   help="Average particle size of the bed. If you know the silt factor f instead, "
                                        "the size is (f / 1.76)².")
            elif v.get("method") == dz.BY_RATIO:
                v["ratio"] = number("B/D ratio", "ratio", 0.5, 15.0, 0.5, placeholder="e.g. 2.5",
                                    help="Bed width divided by water depth")
            else:
                v["inv"] = number("Bed slope: 1 in", "inv", *dz.SLOPES, 100, placeholder="e.g. 4000",
                                  help="4000 means the bed falls 1 m in 4000 m")
        if v.get("d_mm"):
            st.caption(f"Silt factor f = 1.76 √d = {h.silt_factor(v['d_mm']):.2f}")
        if v.get("method") in (dz.BY_SLOPE, dz.BY_RATIO):
            v["m"] = number("Critical velocity ratio m", "m", 0.3, 2.0, 0.05, format="%g", placeholder="Enter value",
                            help="Depends on the silt: m is 1 for Kennedy's standard silt, less for finer silt and more for "
                                 "coarser. The IS code check names the silt type.")
        if surface == dz.LINED:
            v["lining"] = choose("Lining material", list(iscodes.LININGS), "lining")
            v["thickness"] = number("Lining thickness (mm)", "thickness", 10.0, 500.0, 5.0, format="%g",
                                    placeholder="Enter value", help="For tile or brick, the tiles and mortar together")
            v["bank_soil"] = choose("Soil behind the lining", list(iscodes.LINED_SLOPES), "bank_soil_lined")
        elif surface == dz.UNLINED:
            state.setdefault("in_bank_soil", iscodes.ALLUVIAL)
            v["bank_soil"] = st.selectbox("Soil of the banks", list(iscodes.UNLINED_SLOPES), key="in_bank_soil",
                                          help="The side slope is checked for this soil. Rock is not here, because "
                                               "Lacey and Kennedy are for alluvial soil.")
        if surface != dz.RCC:
            # The user's own value, with no hint of the code's range: the IS code check says if it is outside.
            v["z"] = number("Side slope (H:1V)", f"z_{surface}", 0.0 if surface == dz.UNLINED else 0.1, 5.0, 0.25,
                            placeholder="Enter value", help="Horizontal distance for each 1 m of height")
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
    show_silt = not des.method.startswith("Lined")      # a lined canal is designed to run fast enough to carry its silt
    if show_silt and des.method != "Lacey":             # a Lacey design already fixes the silt by its bed soil
        d_mm = st.number_input("Silt size in the water (mm)", 0.05, 2.0, d_mm, 0.01, width=220,
                               help="Only for the silt in this view. It does not change the design.")
    st.iframe(viz_three.html(viz_three.scene_data(
        des, freeboard, lined, d_mm=d_mm if show_silt else None, lining=case.lining,
        position=inputs.get("position") if surface_has_position else None)), height="content",
              alt="3D canal with flow and roughness controls")
    note = "Heights are drawn 1.5 times larger than widths."
    if show_silt:
        rn = h.rouse_number(d_mm, des.section.props(des.D)[2], des.S)
        note += f" Rouse number at design flow is {rn:.2f}. {h.transport_mode(rn)}."
    st.caption(note)
    if st.toggle("Show figures with axes, for the report"):
        silt, n = 0.0, None
        c1, c2 = st.columns(2)
        if show_silt:
            silt = c1.slider("Silt deposit thickness (cm)", 0, int(des.D * 70), 0) / 100
        if not lined:                # IS 10430 gives no n for weeds
            n_design = round(des.n, 4)
            n = c2.number_input("Roughness n, with grass and weeds", 0.01, 0.15, n_design, 0.001, format="%.4f")
            c2.caption(iscodes.WEEDS_HINT if n == n_design else iscodes.weeds_for(n))
            n = None if n == n_design else n
        r = h.silt_effect(des, silt, 0, freeboard, n)
        slow = not lined and math.isfinite(r.wl_same_q) and \
            r.velocity / h.kennedy_v0(r.wl_same_q - silt, des.extra["m"]) < 0.9
        st.plotly_chart(viz.section_2d(des, silt, r.wl_same_q, freeboard, "Cross-section with silt" if show_silt else "Cross-section"), width="stretch")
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


tabs = st.tabs(["Design", "3D design", "Compare canal types", "What if scenario", "Cost estimate", "About"])

def which_canal(case=case, inputs=inputs, yours=designed):
    """On the tabs that use the design: say which canal this is."""
    des, kind = case.des, case.des.section.kind
    st.caption(f"{'Your canal' if yours else 'Sample canal. Enter your own values in the Design tab'}: "
               f"{kind[0].lower()}{kind[1:]}, {des.Q:g} cumecs, depth {des.D:.2f} m, " + (f"bed width {des.B:.2f} m, " if des.B else "")
               + f"slope 1 in {1 / des.S:,.0f}"
               + (f", {inputs['lining'].lower()} lining, {inputs['thickness']:g} mm" if inputs.get("lining") else "")
               + (f", {inputs['position'].lower()}" if yours and inputs["surface"] != dz.RCC else "") + ".")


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
        if des.method != "Lacey" and not lined:      # Kennedy's velocity is no test of a Lacey design
            ratio = des.V / h.kennedy_v0(des.D, des.extra["m"])
            rows.append(("Velocity / Kennedy's critical velocity, 1 for no silting or scour (this app allows 0.9 to 1.1)", f"{ratio:.2f}",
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
# What if conditions change after the canal is built?
# ---------------------------------------------------------------------------
MEASURED, BY_YEARS = "Measured bed levels", "Years and silting rate"


def silt_inputs(lined):
    """Depth of silt (m) from the user's own values, and the rate (m per year) when that is how they gave it.
    The depth is None until the values are in."""
    how = st.radio("How do you know the silt?", [MEASURED, BY_YEARS], key="wi_how", horizontal=True)
    a, b = st.columns(2)
    if how == MEASURED:
        with a:
            old = st.number_input("Design bed level (m)", -500.0, 9000.0, None, 0.05, key="wi_old", placeholder="e.g. 100.00")
        with b:
            new = st.number_input("Bed level today (m)", -500.0, 9000.0, None, 0.05, key="wi_new", placeholder="e.g. 100.30")
        if not lined:
            st.caption(iscodes.SILT_SURVEY)
        return (None if old is None or new is None else round(new - old, 4)), None
    with a:
        years = st.number_input("Years since the last cleaning", 0.0, 100.0, None, 1.0, key="wi_years", format="%g",
                                placeholder="e.g. 6")
    with b:
        rate = st.number_input("Silting rate (cm per year)", 0.1, 100.0, None, 0.5, key="wi_rate", format="%g",
                               placeholder="e.g. 5")
    st.caption("The rate is your value, from past cleaning records of the canal. The app does not predict it.")
    return (None if years is None or rate is None else years * rate / 100), rate and rate / 100


def least_capacity(label):
    return st.number_input(label, 10, 99, 80, 5, key="wi_least", help="Your own choice. No IS code gives this limit.")


def show_metrics(values):
    with st.container(horizontal=True, gap="medium"):
        for label, value in values:
            st.metric(label, value, width="content")


def before_and_after(des, r, freeboard):
    a, b = st.columns(2)
    a.plotly_chart(viz.section_2d(des, 0.0, des.D, freeboard, f"Before: {des.Q:g} cumecs, as designed"), width="stretch",
                   key="wi_before")
    b.plotly_chart(viz.section_2d(des, r.silt, min(r.wl_same_q, des.D + freeboard), freeboard, f"After: {r.Q:g} cumecs"),
                   width="stretch", key="wi_after")
    st.caption("Heights are drawn twice as large as widths."
               + (" The water does not fit between the banks, so it is drawn up to the top." if r.overtopping else ""))


def curve(x, y, now, title, x_title, y_title, hover, limits, x_range=None):
    """Line with the present state marked. limits: (height, colour, text)."""
    fig = go.Figure(go.Scatter(x=x, y=y, mode="lines", line=dict(color=palette.WATER, width=3), fill="tozeroy",
                               fillcolor="rgba(23,126,143,0.12)", hovertemplate=hover))
    fig.add_trace(go.Scatter(x=[now[0]], y=[now[1]], mode="markers+text", text=["Now"], textposition="top center",
                             marker=dict(size=13, color=palette.SILT), hovertemplate="Now: " + hover))
    for at, color, text in limits:
        fig.add_hline(y=at, line_dash="dash", line_color=color, annotation_text=text, annotation_position="bottom left")
    fig.update_layout(title=title, height=360, showlegend=False, xaxis_title=x_title, yaxis_title=y_title,
                      yaxis_rangemode="tozero", xaxis_range=x_range)
    st.plotly_chart(fig, width="stretch", key="wi_curve")


def rise_metrics(r, freeboard):
    return [("Water rises by", f"{max(0.0, r.wl_rise):.2f} m" if math.isfinite(r.wl_rise) else "Over the bank"),
            ("Freeboard left", f"{max(0.0, r.freeboard_left):.2f} of {freeboard:.2f} m")]


def silt_scenario(des, freeboard, lined):
    with st.container(border=True):
        silt, rate = silt_inputs(lined)
        a, b = st.columns(2)
        with a:
            least = least_capacity("Clean the canal when capacity falls below (% of design)")
        with b:
            price = st.number_input("Cost of removing silt (Rs per m³), if you know it", 0.0, 1e5, None, 10.0, key="wi_price",
                                    format="%g", placeholder="Optional")
    if silt is None:
        return st.info("Fill in both values to see what the silt does to this canal.")
    if silt < 0:
        return st.warning(f"The bed today is {-silt * 100:.0f} cm below the design level, so the bed has scoured. "
                          "This scenario is only for silt above the design bed.")
    if silt > 0.95 * des.D:
        return st.error(f"{silt * 100:.0f} cm of silt fills this canal, which is {des.D * 100:.0f} cm deep. Check the values.")
    r = h.silt_effect(des, silt, 0, freeboard)
    volume = h.silt_volume_per_km(des, silt)
    st.subheader("What happens")
    level, text = wi.capacity_verdict(
        des, r, least, f"{silt * 100:.0f} cm of silt",
        f"Remove the silt: {volume:,.0f} m³ per km" + (f", about Rs {volume * price:,.0f} per km." if price else "."),
        ", but a lined canal should normally be kept free of silt." if lined else ", so cleaning can wait.")
    getattr(st, level)(text)
    show_metrics([("Silt on the bed", f"{silt * 100:.0f} cm"), ("Capacity now", f"{r.capacity:.1f} cumecs"),
                  ("Capacity lost", f"{max(0.0, r.capacity_loss_pct):.0f}%"), *rise_metrics(r, freeboard),
                  ("Silt to remove", f"{volume:,.0f} m³/km"),
                  *([("Cost of cleaning", f"Rs {volume * price:,.0f}/km")] if price else [])])
    before_and_after(des, r, freeboard)
    limit = h.silt_at_capacity(des, least)
    per_x = rate or 0.01                # metres of silt for one unit of the x axis: a year, or a centimetre
    depths = np.linspace(0, min(0.95 * des.D, 1.4 * max(silt, limit)), 60)
    curve(depths / per_x, [h.silt_effect(des, s).capacity for s in depths], (silt / per_x, r.capacity),
          "Capacity as the silt builds up", "Years since the last cleaning" if rate else "Silt on the bed (cm)",
          "Capacity (cumecs)", f"%{{x:.1f}} {'years' if rate else 'cm'}, %{{y:.1f}} cumecs<extra></extra>",
          [(des.Q * least / 100, palette.ALERT, f"Your limit, {least}% of design")])
    st.write(f"This canal reaches your limit at about {limit * 100:.0f} cm of silt"
             + (f", {limit / rate:.1f} years after a cleaning at {rate * 100:g} cm per year." if rate else "."))
    return r, ("Assumed: the silt lies level over the whole bed, along the whole reach, and n and the bed slope stay as designed. "
               + iscodes.silt_rule(lined))


def rough_scenario(des, freeboard, weeds, lining):
    """Weeds or an old lining: the user gives the n of today."""
    with st.container(border=True):
        a, b = st.columns(2)
        with a:
            n = st.number_input("Roughness n with the weeds" if weeds else "Roughness n of the old lining", 0.010, 0.150, None, 0.001,
                                format="%.4f", key="wi_n_weeds" if weeds else "wi_n_old", placeholder="e.g. 0.035" if weeds else "Enter value")
            st.caption((iscodes.WEEDS_HINT if n is None else iscodes.weeds_for(n)) if weeds else
                       wi.aged_n_hint(lining))
        with b:
            least = least_capacity("Clear the weeds when capacity falls below (% of design)" if weeds else
                                   "Repair the lining when capacity falls below (% of design)")
    st.caption(f"This canal is designed with n = {des.n:.4f}.")
    if n is None:
        return st.info("Fill in n to see what it does to this canal.")
    if n <= des.n:
        return st.warning(f"n = {n:.4f} is not rougher than the design, n = {des.n:.4f}. Enter a larger n.")
    r = h.silt_effect(des, 0.0, 0, freeboard, n)
    st.subheader("What happens")
    level, text = wi.capacity_verdict(des, r, least, "The weeds" if weeds else "The old lining",
                                      "Clear the weeds." if weeds else "Repair the lining.",
                                      ", so clearing can wait." if weeds else ", so repair can wait.")
    getattr(st, level)(text.replace("The weeds cuts", "The weeds cut"))
    show_metrics([("Roughness n", f"{n:.4f}"), ("Capacity now", f"{r.capacity:.1f} cumecs"),
                  ("Capacity lost", f"{r.capacity_loss_pct:.0f}%"), *rise_metrics(r, freeboard),
                  *([("Velocity", f"{r.velocity:.2f} m/s")] if math.isfinite(r.velocity) else [])])
    if math.isfinite(r.velocity):
        ratio, need = wi.critical_ratio(des, r), wi.slowest_ratio(not weeds)
        if ratio < need:
            st.write(f"The water also slows from {des.V:.2f} to {r.velocity:.2f} m/s. V/V0 is {ratio:.2f}, below {need:g} "
                     f"({'this app' + chr(39) + 's own limit' if weeds else 'IS 10430, cl 8.8.4'}), so silt is likely to settle too.")
    before_and_after(des, r, freeboard)
    n_limit = des.n * 100 / least
    ns = np.linspace(des.n, 1.2 * max(n, n_limit), 60)
    curve(ns, des.Q * des.n / ns, (n, r.capacity), "Capacity as the canal gets rougher", "Roughness n", "Capacity (cumecs)",
          "n = %{x:.4f}, %{y:.1f} cumecs<extra></extra>",
          [(des.Q * least / 100, palette.ALERT, f"Your limit, {least}% of design")], [des.n, ns[-1]])
    st.write(f"This canal reaches your limit at n = {n_limit:.4f}.")
    return r, ("Assumed: the same n over the whole section, and no silt on the bed. The limit is your own choice, "
               "not a limit from the code.")


def discharge_scenario(des, freeboard, lined, excess, lining):
    """Too much or too little water: the user gives the discharge."""
    full = wi.bank_full(des, freeboard)
    with st.container(border=True):
        q = st.number_input("Discharge that enters the canal (cumecs)" if excess else "Discharge the canal gets (cumecs)", 0.01, 2000.0,
                            None, 0.5, key="wi_q_high" if excess else "wi_q_low", format="%g", width=360,
                            placeholder=f"e.g. {des.Q * (1.2 if excess else 0.5):.3g}")
        st.caption(f"The design discharge is {des.Q:g} cumecs.")
    if q is None:
        return st.info("Fill in the discharge to see what it does to this canal.")
    if (q <= des.Q) if excess else (q >= des.Q):
        return st.warning(f"{q:g} cumecs is not {'more' if excess else 'less'} than the design discharge. "
                          f"For that, choose {wi.LOW if excess else wi.EXCESS} above.")
    r = h.silt_effect(des, 0.0, 0, freeboard, Q=q)
    st.subheader("What happens")
    level, text = wi.level_verdict(des, r, freeboard) if excess else wi.low_verdict(des, r, lined)
    getattr(st, level)(text)
    values = [("Discharge", f"{q:g} cumecs"), ("Share of design", f"{100 * q / des.Q:.0f}%")]
    if excess:
        values += rise_metrics(r, freeboard) + [("Full to the bank top at", f"{full:.1f} cumecs")]
    else:
        values += [("Water falls by", f"{-r.wl_rise:.2f} m"), ("Depth now", f"{r.wl_same_q:.2f} m"),
                   ("V/V0", f"{wi.critical_ratio(des, r):.2f}")]
    if not r.overtopping:
        values.append(("Velocity", f"{r.velocity:.2f} m/s"))
    show_metrics(values)
    if excess and not r.overtopping:
        v_max = iscodes.LININGS[lining][2] if lining else None
        ratio = wi.critical_ratio(des, r)
        if v_max and r.velocity > v_max:
            st.write(f"The water is also faster than the {v_max:g} m/s that IS 10430, cl 8.8.5 allows for this lining.")
        elif not lined and ratio > 1.1:
            st.write(f"V/V0 is {ratio:.2f}, above 1.1 (this app's own limit), so the bed also tends to scour.")
    before_and_after(des, r, freeboard)
    bank = des.D + freeboard
    levels = np.linspace(0.02 * des.D, bank, 60)
    flows = [h.manning_q(*des.section.props(y)[:2], des.n, des.S) for y in levels]
    curve(flows, levels, (min(q, full), min(r.wl_same_q, bank)), "Water level at each discharge", "Discharge (cumecs)",
          "Height above bed (m)", "%{x:.1f} cumecs, %{y:.2f} m<extra></extra>",
          [(des.D, palette.WATER, "Design level"), (bank, palette.ALERT, "Top of bank")])
    return r, "Assumed: steady, uniform flow, with n as designed and a clean bed. A sudden wave can rise higher."


@st.fragment
def what_if_tab(case, surface):
    des, freeboard, lined = case.des, case.freeboard, case.lined
    for key in [k for k in state if k.startswith("wi_")]:
        state[key] = state[key]         # keep the fields that are not on show
    st.subheader("What if conditions change after the canal is built?")
    st.write("A canal is designed for one discharge, a clean bed and one roughness. In use, these change. "
             f"Choose what changes in {AN[surface]} canal, enter your value, and see what happens to it.")
    st.caption(wi.BASIS[lined])
    options = wi.SCENARIOS[lined]
    if state.get("wi_scenario") not in options:
        state["wi_scenario"] = options[0]
    pick = st.segmented_control("What changes?", options, key="wi_scenario", required=True)

    what, reasons = wi.ABOUT[pick, lined]
    st.markdown(f"**What if {wi.QUESTION[pick]}?** {what}")
    st.markdown("Why it happens:\n" + "\n".join(f"- {reason}" for reason in reasons))
    if "Garg" in what + " ".join(reasons):
        st.caption(wi.GARG)
    if surface == dz.RCC:
        st.caption(wi.RECTANGULAR)

    if pick == wi.SILT:
        result = silt_scenario(des, freeboard, lined)
    elif pick in (wi.WEEDS, wi.OLD):
        result = rough_scenario(des, freeboard, pick == wi.WEEDS, case.lining)
    else:
        result = discharge_scenario(des, freeboard, lined, pick == wi.EXCESS, case.lining)
    if isinstance(result, tuple):
        r, assumed = result
        code_fb, clause = iscodes.min_freeboard(des.Q, lined)
        if pick != wi.EXCESS and 0 <= r.freeboard_left < code_fb - 0.005:
            st.caption(f"The freeboard left is less than the {code_fb:.2f} m of {clause}.")
        st.subheader("Step-by-step solution")
        st.markdown("\n".join(f"{i}. {step}" for i, step in enumerate(wi.steps(des, r, freeboard), 1)))
        st.caption(assumed)


def for_chosen_kind(show):
    """These tabs belong to the kind of canal chosen in the Design tab, also before that canal is designed."""
    if inputs["surface"] == picked:
        which_canal()
        show(case, picked)
    else:
        sample = dz.sample(picked)
        which_canal(dz.solve(sample), sample, yours=False)
        if designed:
            st.warning(f"You chose {AN[picked]} canal in the Design tab but have not designed it yet, so this is a sample. "
                       "Fill in its values there and press **Design this canal** to use your own.")
        show(dz.solve(sample), picked)


with tabs[3]:
    for_chosen_kind(what_if_tab)


# ---------------------------------------------------------------------------
# Cost of building the canal
# ---------------------------------------------------------------------------
NEEDS = {cost.CUT: "excavation", cost.FILL: "filling", cost.LINING: "lining", cost.CONCRETE: "reinforced concrete",
         cost.LAYER: "the layers under the lining", cost.OTHER: "other lining items"}


@st.fragment
def cost_tab(case, surface):
    des, rcc = case.des, surface == dz.RCC
    for key in [k for k in state if k.startswith("ce_")]:
        state[key] = state[key]         # keep the fields that are not on show
    top = des.D + case.freeboard
    st.subheader("What does it cost to build this canal?")
    st.write("The app works out the quantities from the designed section. You give the rates. Cost = quantity x rate.")
    with st.container(border=True):
        a, b = st.columns(2)
        with a:
            km = st.number_input("Length of canal (km)", 0.01, 5000.0, 1.0, 1.0, key="ce_km", format="%g")
        with b:
            ground = st.number_input("Ground level above the canal bed (m)", -5.0, round(top, 2), None, 0.5, key=f"ce_ground_{surface}",
                                     format="%g", placeholder=f"Level with the bank top, {top:.2f}",
                                     help="Lower ground means less digging, and banks made of filled earth. Below the bed: minus.")
        slope, shell = 2.0, (case.thickness or 0.0) / 1000
        with a:
            if ground is not None and ground < top - 0.005:
                slope = st.number_input("Outside slope of the filled banks (H:1V)", 1.0, 5.0, 2.0, 0.5, key="ce_slope", format="%g",
                                        help="Your own choice for the soil. The inside slope is the one you designed with.")
        with b:
            if rcc:
                cm = st.number_input("Thickness of the walls and bed (cm)", 5.0, 200.0, None, 5.0, key="ce_wall", format="%g",
                                     placeholder="From the structural design, e.g. 30")
                shell = None if cm is None else cm / 100
        cases = {"Your canal" if designed and inputs["surface"] == surface else "Sample canal": case, **cost.alternatives(case)}
        any_lined = any(c.thickness for c in cases.values())
        layer = 0.0
        if any_lined:
            with a:
                layer = (st.number_input("Layers under the lining (cm)", 0.0, 200.0, None, 5.0, key="ce_layer", format="%g",
                                         placeholder="Optional, e.g. 75", help="Sand, gravel or non-swelling soil between the ground "
                                         "and the lining. It adds to the excavation too.") or 0.0) / 100
        if case.position == iscodes.FILLING and ground is None:
            st.caption("This canal is designed in filling. Enter the ground level to get the filling too.")
        if rcc and shell is None:
            return st.info("Fill in the thickness of the walls and bed. This app does not design the RCC structure.")

        # The other kinds carry the water at the same level, so the ground is as far below or above it as here
        found = {name: cost.quantities(c, None if ground is None else c.des.D - des.D + ground, slope,
                                       shell if c is case else (c.thickness or 0.0) / 1000 if c.lined else 0.0,
                                       layer if c.thickness else 0.0)
                 for name, c in cases.items()}
        names = [n for n in NEEDS if any(n in q.items for q in found.values())]
        st.markdown("**Your rates (Rs per m³)**")
        if any_lined:
            names.append(cost.OTHER)
        rates, cols = {}, [col for _ in range(0, len(names) + 1, 3) for col in st.columns(3)]
        for col, name in zip(cols, names):
            rates[name] = col.number_input({cost.CONCRETE: f"{name} (with steel)", cost.OTHER: f"{name} (Rs per m² of lining)"}.get(name, name), 0.0, 1e6, None, 10.0,
                                           key=f"ce_rate_{name}", format="%g", placeholder="Optional" if name == cost.OTHER else "Enter rate")
        extra = cols[len(names)].number_input("Add for contingency, GST (%)", 0.0, 100.0, None, 1.0, key="ce_extra", format="%g",
                                      placeholder="Optional") or 0.0
        st.caption("Take the rates from the Schedule of Rates of your state's water resources department. The app does not give any."
                   + (" Other lining items are the film, joints, drains, coping and carriage of materials. With the layers under the lining they "
                      "can cost more than the concrete itself." if any_lined else ""))

    mine, *others = found
    q = found[mine]
    done = {name: cost.estimate(q_, km, rates, extra) for name, q_ in found.items()}
    e = done[mine]
    if e.total is not None:
        st.success(f"{mine}: {cost.rupees(e.total)} for {km:g} km, {cost.rupees(e.total / km)} per km.")
    else:
        st.info(f"The quantities are ready. Enter the rate of {' and '.join(NEEDS[n] for n in e.missing)} to get the cost.")
    show_metrics([(name, f"{v:,.0f} {cost.UNITS.get(name, 'm³')}") for name, v in e.volumes.items()])
    st.plotly_chart(viz.earthwork(des, q), width="stretch", key="ce_section")
    if cost.FILL in q.items:
        spare = q.spare_earth * km * 1000
        st.write(f"The banks need {e.volumes[cost.FILL]:,.0f} m³. " + (
            f"The excavation gives enough earth for that, and {spare:,.0f} m³ is left over." if spare >= 0 else
            f"The excavation gives only {e.volumes[cost.CUT]:,.0f} m³, so {-spare:,.0f} m³ has to be brought from outside."))
        st.caption("Compared by volume. Earth swells when dug and shrinks when compacted, which this does not include.")

    st.subheader("Compared with other kinds of canal")
    line = lambda c: f"D = {c.des.D:.2f} m, " + (f"B = {c.des.B:.2f} m" if c.des.B else "triangular")
    amount = lambda est, name: "none" if name not in est.volumes else cost.rupees(est.costs[name]) if name in est.costs else "rate missing" if est.volumes[name] else cost.rupees(0)
    rows = [("Section", *(line(c) for c in cases.values()))]
    names = [n for n in names if any(n in x.volumes for x in done.values())]
    rows += [(f"{n}, {cost.UNITS.get(n, 'm³')}", *(f"{x.volumes[n]:,.0f}" if n in x.volumes else "none" for x in done.values())) for n in names]
    rows += [(f"{n}, cost", *(amount(x, n) for x in done.values())) for n in names]
    total = lambda x, per: "rate missing" if x.total is None else cost.rupees(x.total / per)
    rows += [("Total" + (f" with {extra:g}% added" if extra else ""), *(total(x, 1) for x in done.values())),
             ("Per km", *(total(x, km) for x in done.values()))]
    st.table(pd.DataFrame(rows, columns=["", *cases]).set_index(""))
    priced = {name: x for name, x in done.items() if x.total is not None}
    if len(priced) > 1:
        fig = go.Figure([go.Bar(name=n, y=list(priced), x=[x.costs.get(n, 0) / 1e5 for x in priced.values()], orientation="h",
                                marker_color=color, hovertemplate="%{x:,.1f} lakh")
                         for n, color in zip(NEEDS, (palette.BANK, palette.SILT, palette.WATER, palette.WATER, palette.FIELD, palette.WATER_LIGHT)) if n in names])
        fig.update_layout(barmode="stack", height=130 + 60 * len(priced), xaxis_title="Cost of the works (Rs lakh)" + (
            f", before the {extra:g}%" if extra else ""), yaxis=dict(autorange="reversed"),
            legend=dict(orientation="h", y=1.0, yanchor="bottom", x=0, traceorder="normal"), margin=dict(t=30))
        st.plotly_chart(fig, width="stretch", key="ce_bars")
    for name in others:
        c = cases[name]
        st.caption(f"{name}: a quick design for the same {des.Q:g} cumecs, "
                   + (f"at the same bed slope, side slope 1.5:1, B = 2D, {c.thickness:g} mm of concrete (upper value of IS 3873, Table 1)."
                      if c.lined else f"by Lacey for standard silt, side slope {c.des.section.params['z']:g}:1, at Lacey's own slope.")
                   + " Design it in the Design tab for a proper section.")
    st.caption("This is only the cost of building. A lined canal also loses less water by seepage and needs less upkeep, "
               "which is not counted here.")

    st.subheader("Step-by-step solution")
    st.markdown("\n".join(f"{i}. {step}" for i, step in enumerate(q.steps + cost.estimate_steps(e, rates), 1)))
    st.caption(f"Assumed: level ground and the same section over the whole length. Bank top widths: "
               f"{'IS 10430, cl 8.4' if case.lined else 'IS 7112, cl 4.4, Table 1'}, at least."
               + (" The lining goes up to the top of the bank." if case.lined and not rcc else "")
               + f" Not included: land, berms, dowels{'' if cost.OTHER in e.volumes else ', coping'}, lead and lift (IS 1200 Part 1, cl 5), falls, bridges, regulators and drainage "
                 "works. So this is an estimate for the canal section, not for the whole project.")


with tabs[4]:
    for_chosen_kind(cost_tab)


# ---------------------------------------------------------------------------
# About
# ---------------------------------------------------------------------------
with tabs[5]:
    st.markdown("""
**Methods used**
- Kennedy: V0 = 0.55 m y^0.64 with Kutter's formula (Garg eqs 4.19, 4.20)
- Lacey: V, R, A, P, S (Garg eqs 4.23 to 4.28), silt factor f = 1.76 sqrt(d) (eq 4.24, Table 4.6)
- Lined sections with rounded corners (Garg art 5.5, IS 10430), Manning's formula
- Silting: flat deposit of thickness s inside the designed section; capacity by Manning with the
  design-calibrated n
- What if scenario: Manning with one thing changed, the silt, n or discharge. The user gives the change, the app does not
  predict it. Silting at low discharge is judged by Kennedy's V/V0
- Cost estimate: earthwork and lining from the area and perimeter of the section, times the user's rates (`cost.py`)
- Sediment transport mode: Rouse number w / (0.4 u*), fall velocity by Ferguson and Church (2004)
- 3D design: the same Manning model runs in the browser and is tested against the Python one
- Gate wave: Saint-Venant equations, finite volumes with HLL fluxes, shown 30 times faster than real
- Velocity in the section: log law of the wall, with its mean set to the Manning velocity
- Silt grains: fall velocity against turbulent mixing (random walk), which gives the Rouse profile
- Surface ripples: gravity-capillary dispersion relation, carried by the current
- Ripple slopes: variance of Cox and Munk (1954) for still air
- Water colour and clarity: absorption by water (Pope and Fry 1997), scattering by silt (Babin et al. 2003), fading of
  daylight with depth (Kirk 1984). The silt load behind the colour, 28 to 500 g/m3, is assumed, not measured
- Reflection and view into the water: Fresnel and Snell, refractive index 1.333
- Trees, fields and sky in the 3D view are scenery and not part of the design
- Rings where the water is tapped: Cauchy-Poisson deep-water waves, drawn higher than real
- Water in the Design section: wave equation across the canal, speed sqrt(gA/T)
- Float: weight, buoyancy, drag and added mass; mean velocity taken as 0.85 of the surface velocity

**Indian Standards used** (limits and clause numbers are in `iscodes.py`)
- IS 7112:2002, unlined canals: freeboard, side slopes, Lacey equations of Annex A,
  regional regime equations of Annex B, roughness, bank width, berms, dowel
- IS 10430:2000, lined canals: freeboard, limiting velocity, critical velocity ratio, Manning's n, side slopes, bank width,
  coping
- IS 4839:1992, maintenance: when silt has to be cleared
- IS 4701:1982: side slopes of unlined canals by soil
- IS 3873:1993, IS 3872:2002, IS 4515:2002: thickness of concrete, tile and stone lining
- IS 456:2000: concrete grade and cover for the rectangular section

**Validated against Garg's solved examples**: 4.6, 4.7, 4.9 (Kennedy, Lacey), 5.2 (unlined and lined
section). See `tests/test_hydraulics.py`.

**Limits of this model**: 1D uniform flow, uniform silt layer, no CFD. Unsteady flow appears only in the 3D
gate wave. The code checks cover the cross-section only. They do not cover structures, bank stability, or under-drainage. IS 10430 does not cover rectangular sections.

**One velocity for the whole canal**: the app uses the same section and bed slope all along. It does not show dips or
falls in the bed, or water held back by gates. Near a dip the real water can be much faster. In a published HEC-RAS
study of the Left Karmanasa Canal, Uttar Pradesh, the velocity rises from about 0.7 m/s to about 1.85 m/s at a dip in
the bed ([Kumari and others, 2025](https://doi.org/10.47884/jweam.v6i3pp01-13), Fig. 9, p. 9, read from the graph).
""")
