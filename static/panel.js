// Controls and readouts beside the 3D view: sliders, roughness and the float test.
import { animate, hover, press, springValue, stagger } from 'framer-motion/dom';
import { weedsFor } from './hydro.js';

const $ = (id) => document.getElementById(id);
const KEY = 'canalsmart-live';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPRING = { type: 'spring', bounce: 0.18, visualDuration: 0.35 };
const LOW_CAPACITY = 80;               // % of design below which the panel warns
const SILT_PRICE = 250;                // rupees per m3, for the volume of silt on the bed

// A number that runs to its new value instead of jumping. It never overshoots, so it never shows a value past the answer.
function rolling(el, write) {
  if (still) return (v) => { el.textContent = write(v); };
  let value = null;
  return (v) => {
    if (value) { value.set(v); return; }
    value = springValue(v, { bounce: 0, visualDuration: 0.3 });
    value.on('change', (x) => { el.textContent = write(x); });
    el.textContent = write(v);
  };
}

export function initPanel({ C, model, goTo, dropFloat, setCutaway, setField }) {
  const maxSilt = Math.floor(C.D * 70);              // cm, 70 % of design depth
  const s = { silt: C.silt0 || 0, nInc: 0, n: null, q: 100 };
  // keep the water released when a new design is loaded
  try { const old = JSON.parse(sessionStorage.getItem(KEY)); if (old && old.q !== undefined) s.q = old.q; } catch { /* storage blocked */ }
  let st = null, dirty = true;

  $('silt').max = maxSilt;
  const bind = (id) => $(id).addEventListener('input', (e) => { s[id] = +e.target.value; dirty = true; });
  bind('silt'); bind('nInc'); bind('q');
  // Unlined canals: the user's own n, and IS 7112 says what it means. Lined canals keep a plain percentage.
  const nDesign = +C.n.toFixed(4);
  $('n-row').hidden = !C.weeds; $('nInc-row').hidden = !!C.weeds;
  if (C.weeds) $('n-range').textContent = C.weeds.hint;
  $('n').addEventListener('change', (e) => {          // when the value is finished, not at every key
    const n = Math.min(0.15, Math.max(0.01, +e.target.value));
    s.n = !e.target.value || n === nDesign ? null : n; e.target.value = s.n || nDesign; dirty = true;
  });

  // Capacity bar: field green at design, silt ochre at the warning limit, brick red well below it.
  const HUES = [[181, 56, 42], [184, 116, 46], [92, 138, 58]];
  let barAt = 100;
  function drawBar(dt) {
    barAt += (st.capacityPct - barAt) * (1 - Math.exp(-dt * 8));
    const p = Math.max(0, Math.min(1, barAt / 100)), lim = LOW_CAPACITY / 100;
    const [a, b, t] = p >= lim ? [HUES[1], HUES[2], (p - lim) / (1 - lim)] : [HUES[0], HUES[1], Math.max(0, 1 - (lim - p) / 0.4)];
    const fill = $('bar').firstElementChild;
    fill.style.transform = `scaleX(${p.toFixed(4)})`;
    fill.style.background = `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
    $('bar').lastElementChild.style.left = `${LOW_CAPACITY}%`;
  }

  const show = {
    cap: rolling($('r-cap'), (v) => `${v.toFixed(2)} cumecs`), cap2: rolling($('r-cap2'), (v) => `${v.toFixed(0)}% of design`),
    v: rolling($('r-v'), (v) => `${v.toFixed(2)} m/s`), fb: rolling($('r-fb'), (v) => (v < 0 ? 'None' : `${v.toFixed(2)} m`)),
    vol: rolling($('r-vol'), (v) => `${Math.round(v).toLocaleString('en-IN')} m³/km`), cost: rolling($('r-vol2'), (v) => `₹${(v / 1e5).toFixed(2)} lakh per km`),
  };

  $('reset').addEventListener('click', () => { Object.assign(s, { silt: 0, nInc: 0, n: null, q: 100 }); dirty = true; });
  $('float').addEventListener('click', dropFloat);
  $('field').addEventListener('change', (e) => setField(e.target.checked));
  $('cut').addEventListener('change', (e) => setCutaway(e.target.checked));
  for (const b of document.querySelectorAll('[data-view]')) b.addEventListener('click', () => {
    goTo(b.dataset.view);
    for (const o of document.querySelectorAll('[data-view]')) o.setAttribute('aria-pressed', o === b);
    slidePill(b);
  });
  // One dark pill slides between the view buttons.
  const pill = $('pill');
  let pillAnim = null;
  function slidePill(b, jump = still) {
    const to = { x: b.offsetLeft, y: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight };
    pillAnim?.stop(); pillAnim = animate(pill, to, jump ? { duration: 0 } : SPRING);
  }
  new ResizeObserver(() => slidePill(document.querySelector('[data-view][aria-pressed=true]'), true)).observe($('views'));
  if (!still) {
    press('button', (el) => { animate(el, { scale: 0.95 }, { duration: 0.08 }); return () => animate(el, { scale: 1 }, { type: 'spring', stiffness: 500, damping: 18 }); });
    hover('.row button', (el) => { animate(el, { y: -1.5 }, SPRING); return () => animate(el, { y: 0 }, SPRING); });
    let opened = false;
    try { opened = !!sessionStorage.getItem(KEY); } catch { /* storage blocked */ }
    if (!opened) animate('#panel > *', { opacity: [0, 1], y: [14, 0] }, { ...SPRING, bounce: 0, delay: stagger(0.045) });
  }

  function refresh() {
    st = { ...model.state(s.silt / 100, s.nInc, C.Q * s.q / 100, s.n), share: s.q / 100 };
    dirty = false;
    for (const k of ['silt', 'nInc', 'q']) if (+$(k).value !== s[k]) $(k).value = s[k];
    $('silt-v').textContent = `${s.silt.toFixed(0)} cm`;
    $('nInc-v').textContent = $('n-v').textContent = `n = ${st.n.toFixed(4)}`;
    if (document.activeElement !== $('n')) $('n').value = s.n || nDesign;
    $('n-is').textContent = s.n ? weedsFor(s.n, C.weeds) : '';
    $('q-v').textContent = `${st.Q.toFixed(st.Q < 10 ? 2 : 1)} cumecs`;
    const open = Number.isFinite(st.wl);
    show.cap(st.capacity); show.cap2(st.capacityPct);
    if (open) show.v(st.V);
    $('r-v').hidden = !open; $('r-v-none').hidden = open;
    $('r-v2').textContent = st.v0ratio === null || !open ? `design ${C.V.toFixed(2)} m/s` : `V/V0 = ${st.v0ratio.toFixed(2)}`;
    show.fb(st.overtopping ? -0.01 : st.freeboardLeft);
    $('r-fb2').textContent = `design ${C.freeboard.toFixed(2)} m`;
    const vol = model.siltVolumePerKm(s.silt / 100);
    show.vol(vol); show.cost(vol * SILT_PRICE);

    let level = 'ok', text = 'The canal carries this flow inside its design section.';
    if (st.overtopping) { level = 'bad'; text = `Water is over the bank. ${s.silt ? 'Remove silt' : s.n > C.n || s.nInc ? 'Clear the weeds' : 'Raise the bank'} or release less water.`; }
    else if (st.freeboardLeft < 0.5 * C.freeboard) { level = 'warn'; text = 'Less than half the design freeboard is left.'; }
    else if (st.v0ratio !== null && st.v0ratio < 0.9) { level = 'warn'; text = 'Slower than Kennedy’s critical velocity, so more silt will settle.'; }
    else if (st.v0ratio !== null && st.v0ratio > 1.1) { level = 'warn'; text = 'Faster than Kennedy’s critical velocity, so the bed tends to scour.'; }
    else if (st.capacityPct < LOW_CAPACITY) { level = 'warn'; text = `Capacity is below ${LOW_CAPACITY}% of design.`; }
    if ($('status-text').textContent !== text) {
      $('status-text').textContent = text;
      if (!still) animate($('status-text'), { opacity: [0, 1], y: [8, 0] }, SPRING);
    }
    $('status').dataset.level = level;
    try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
  }

  refresh();
  return {
    current: () => st,
    set(key, value) { s[key] = value; dirty = true; },     // from the grips in the 3D view
    tick(dt) {
      if (dirty) refresh();
      drawBar(dt);
      return st;
    },
    floatReading(time, dist, done, run, mean) {
      const el = $('float-out');
      if (!done) { el.textContent = `${dist.toFixed(1)} m in ${time.toFixed(1)} s`; return; }
      const surf = (run.to - run.from) / time;
      el.textContent = `${run.to - run.from} m in ${time.toFixed(1)} s: surface ${surf.toFixed(2)} m/s × ${run.coef} = ${(surf * run.coef).toFixed(2)} m/s. Manning gives ${mean.toFixed(2)} m/s.`;
    },
  };
}
