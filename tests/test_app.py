"""The whole page, run without a browser."""
import os
import sys

import pytest
from streamlit.testing.v1 import AppTest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import designer as dz  # noqa: E402
import whatif as wi  # noqa: E402


@pytest.mark.parametrize("picked", dz.SURFACES)
@pytest.mark.parametrize("designed", [None, *dz.SURFACES])
def test_what_if_follows_the_kind_chosen_in_the_design_tab(designed, picked):
    at = AppTest.from_file(os.path.join(ROOT, "app.py"), default_timeout=60)
    if designed:
        at.session_state["inputs"] = dict(dz.sample(designed), position="In cutting")
    at.session_state["in_surface"] = picked
    at.run()
    assert not at.exception
    tab = next(t for t in at.tabs if t.label == "What if scenario")
    options = next(g for g in tab.button_group if g.key == "wi_scenario").options
    assert [getattr(o, "content", o) for o in options] == wi.SCENARIOS[picked != dz.UNLINED]
    assert tab.caption[0].value.startswith("Your canal" if designed == picked else "Sample canal")
