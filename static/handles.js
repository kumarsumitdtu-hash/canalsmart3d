// Two grips on the cut face of the 3D canal. Pulling one sets the water release or the silt.
import { animate, hover } from 'framer-motion/dom';

export function initHandles({ host, reduced, model, top, maxSilt, screen, set, state }) {
  const LAT = { wl: -0.45, silt: 0.45 };               // share of the half width, so the two never sit on each other
  const grips = ['wl', 'silt'].map((key) => {
    const el = document.getElementById(`grip-${key}`), knob = el.firstElementChild, tip = el.lastElementChild;
    const g = { key, el, tip, held: false, level: 0, gap: 0, settle: null, half: 0 };
    const where = (z) => screen(LAT[key] * g.half, z);

    // Screen height to level in the section: the projection has no simple inverse, so bisect it.
    function levelAt(y) {
      let lo = 0, hi = key === 'wl' ? top : maxSilt;
      for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (where(mid).y > y) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    function pull(e) {
      const st = state(), y = e.clientY - host.getBoundingClientRect().top - g.grab;
      g.level = levelAt(y);
      if (key === 'silt') {
        g.level = Math.min(g.level, maxSilt); set('silt', g.level * 100);
        tip.textContent = `Silt ${(g.level * 100).toFixed(0)} cm`;
      } else {
        // The release that runs at this level, within the range of the slider.
        const drop = st.scour ? st.scour.drop : 0, design = st.Q / st.share, share = Math.max(0.1, Math.min(+document.getElementById('q').max / 100, model.discharge(g.level + drop, st.silt, st.n) / design));
        g.level = Math.min(top, model.normalDepth(share * design, st.silt, st.n) - drop);
        set('q', share * 100);
        tip.textContent = `Release ${(share * design).toFixed(1)} cumecs`;
      }
    }
    knob.addEventListener('pointerdown', (e) => {
      e.preventDefault(); knob.setPointerCapture(e.pointerId);
      g.settle?.stop(); g.held = true; g.grab = e.clientY - host.getBoundingClientRect().top - where(g.level + g.gap).y; g.gap = 0;
      pull(e);
      animate(knob, { scale: 1.2 }, { type: 'spring', bounce: 0.4, visualDuration: 0.2 });
      animate(tip, { opacity: 1, x: [6, 0] }, { duration: 0.15 });
    });
    knob.addEventListener('pointermove', (e) => { if (g.held) pull(e); });
    const drop = () => {
      if (!g.held) return;
      g.held = false; g.dropped = true;
      animate(knob, { scale: 1 }, { type: 'spring', bounce: 0.4, visualDuration: 0.25 });
      animate(tip, { opacity: 0 }, { duration: 0.2, delay: 0.5 });
    };
    knob.addEventListener('pointerup', drop); knob.addEventListener('pointercancel', drop);
    if (!reduced) hover(knob, () => {
      if (!g.held) animate(knob, { scale: 1.1 }, { duration: 0.12 });
      return () => { if (!g.held) animate(knob, { scale: 1 }, { duration: 0.12 }); };
    });
    return g;
  });

  return {
    update(show, wl, silt) {
      for (const g of grips) {
        const actual = g.key === 'wl' ? wl : silt;
        if (g.held) g.half = model.half(g.level);
        else {
          if (g.dropped) {                              // let go: the grip rides back onto the real surface
            g.dropped = false; g.gap = g.level - actual;
            if (reduced) g.gap = 0;
            else g.settle = animate(g.gap, 0, { type: 'spring', bounce: 0.2, visualDuration: 0.5, onUpdate: (v) => { g.gap = v; } });
          }
          g.level = actual; g.half = model.half(Math.max(0, actual));
        }
        const p = screen(LAT[g.key] * g.half, g.level + g.gap);
        const on = show && p.ok && p.x > 0 && p.x < host.clientWidth && p.y > 0 && p.y < host.clientHeight;
        g.el.style.display = on || g.held ? 'block' : 'none';
        if (on || g.held) g.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
      }
    },
  };
}
