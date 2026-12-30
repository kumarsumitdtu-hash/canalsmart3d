// Controls and readouts beside the 3D view: sliders, roughness and the float test.
import { animate, hover, press, springValue, stagger } from 'framer-motion/dom';
import { along, makeAcross, runScour, scourSetup } from './scour.js';
import { bankFullPct, flowStatus, inWeedsRange, weedsFor, weedsLimits } from './hydro.js';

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
  const s = { silt: C.silt0 || 0, n: null, q: 100, bring: 0, months: 0 };
  // keep the water released when a new design is loaded
  try { const old = JSON.parse(sessionStorage.getItem(KEY)); if (old && old.q !== undefined) s.q = old.q; } catch { /* storage blocked */ }
  let st = null, dirty = true;

  $('silt').max = maxSilt;
  // The slider runs a little past the bank top, so that an overflow can be seen.
  const maxQ = Math.max(150, 5 * Math.ceil(1.08 * bankFullPct(model, C) / 5));
  $('q').max = maxQ; s.q = Math.min(s.q, maxQ);
  const bind = (id) => $(id).addEventListener('input', (e) => { s[id] = +e.target.value; dirty = true; });
  bind('silt'); bind('q');
  const scour = C.scour ? initScour() : null;
  // Unlined canals: the user's own n, and IS 7112 says what it means. IS 10430 gives no n for weeds in a lined canal, so there is no field.
  const nDesign = +C.n.toFixed(4);
  $('n-row').hidden = !C.weeds;
  let refused = '';                                   // why the last typed n was not taken
  if (C.weeds) { $('n-range').textContent = C.weeds.hint; [$('n').min, $('n').max] = weedsLimits(C.weeds); }
  $('n').addEventListener('change', (e) => {          // when the value is finished, not at every key
    const typed = e.target.value, n = +typed;
    refused = '';
    if (!typed || n === nDesign) s.n = null;          // the design's own n is always allowed
    else if (inWeedsRange(n, C.weeds)) s.n = n;
    else {                                            // outside the range: keep the value in use
      const [lo, hi] = weedsLimits(C.weeds).map((v) => v.toFixed(3));
      refused = `n = ${n} is not accepted. Enter a value from ${lo} to ${hi}. Still using n = ${s.n || nDesign}.`;
    }
    e.target.value = s.n || nDesign; dirty = true;
  });

  // Water level bar: bed at the left end, bank top at the right end, mark at the design level. Coloured like the message.
  const HUES = { ok: [92, 138, 58], high: [214, 170, 40], warn: [184, 116, 46], bad: [181, 56, 42] };
  const bank = C.D + C.freeboard;
  let barAt = null, hue = HUES.ok;
  $('bar').lastElementChild.style.left = `${100 * C.D / bank}%`;
  function drawBar(dt) {
    const k = still || barAt === null ? 1 : 1 - Math.exp(-dt * 8), to = Math.min(1, (st.wl - (st.scour ? st.scour.drop : 0)) / bank), want = HUES[$('status').dataset.level];
    barAt = barAt === null ? to : barAt + (to - barAt) * k;
    hue = hue.map((v, i) => v + (want[i] - v) * k);
    const fill = $('bar').firstElementChild;
    fill.style.transform = `scaleX(${barAt.toFixed(4)})`;
    fill.style.background = `rgb(${hue.map(Math.round).join()})`;
  }

  const show = {
    cap: rolling($('r-cap'), (v) => `${v.toFixed(2)} cumecs`), cap2: rolling($('r-cap2'), (v) => `${v.toFixed(0)}% of design`),
    v: rolling($('r-v'), (v) => `${v.toFixed(2)} m/s`), fb: rolling($('r-fb'), (v) => (v < 0 ? 'None' : `${v.toFixed(2)} m`)),
    vol: rolling($('r-vol'), (v) => `${Math.round(v).toLocaleString('en-IN')} m³/km`), cost: rolling($('r-vol2'), (v) => `₹${(v / 1e5).toFixed(2)} lakh per km`),
  };

  $('reset').addEventListener('click', () => { refused = ''; scour?.stop(); Object.assign(s, { silt: 0, n: null, q: 100, bring: 0, months: 0 }); dirty = true; });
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
    st = { ...model.state(s.silt / 100, 0, C.Q * s.q / 100, s.n), share: s.q / 100 };
    dirty = false;
    st.scour = scour ? scour.now(st) : null;
    const deep = st.scour ? st.scour.depth / st.scour.h : 1, V = st.V / deep;          // at the head, over the scoured bed
    for (const k of ['silt', 'q']) if (+$(k).value !== s[k]) $(k).value = s[k];
    $('silt-v').textContent = `${s.silt.toFixed(0)} cm`;
    $('n-v').textContent = `n = ${st.n.toFixed(4)}`;
    if (document.activeElement !== $('n')) $('n').value = s.n || nDesign;
    $('n-is').classList.toggle('bad', !!refused);
    $('n-is').textContent = refused || (s.n ? weedsFor(s.n, C.weeds) : '');
    $('q-v').textContent = `${st.Q.toFixed(st.Q < 10 ? 2 : 1)} cumecs`;
    const open = !st.overtopping;                        // over the bank, the section no longer gives the velocity
    show.cap(st.capacity); show.cap2(st.capacityPct);
    if (open) show.v(V);
    $('r-v').hidden = !open; $('r-v-none').hidden = open;
    $('r-v2').textContent = st.v0ratio === null || !open ? `design ${C.V.toFixed(2)} m/s` : `V/V0 = ${(st.v0ratio / Math.pow(deep, 1.64)).toFixed(2)}`;
    show.fb(st.overtopping ? -0.01 : st.freeboardLeft + (st.scour ? st.scour.drop : 0));
    $('r-fb2').textContent = `design ${C.freeboard.toFixed(2)} m`;
    const vol = model.siltVolumePerKm(s.silt / 100);
    show.vol(vol); show.cost(vol * SILT_PRICE);

    let [level, text] = flowStatus(st, C, LOW_CAPACITY);
    if (st.scour) {
      const cm = 100 * along(st.scour.run, st.scour.shot, 0);
      if (cm >= 1 && level === 'ok') [level, text] = ['warn', 'The bed is scouring. The water level falls, so outlets get less water, and the banks can lose their footing.'];
    }
    if ($('status-text').textContent !== text) {
      $('status-text').textContent = text;
      if (!still) animate($('status-text'), { opacity: [0, 1], y: [8, 0] }, SPRING);
    }
    $('status').dataset.level = level; $('cap-name').textContent = st.scour ? 'Design capacity' : 'Capacity';
    try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
  }

  // Bed scour of an unlined canal: static/scour.js runs five years once, the slider picks the month.
  function initScour() {
    $('scour').hidden = false; bind('bring');
    $('sc-note').textContent = `Assumed: this flow all the time, loose bed grains of ${C.dmm.toFixed(2)} mm, no clay, no bank slips, a straight canal without bends or structures. `
      + 'Bed load only, by Garg eq 4.51 (p. 134), with a sediment balance. Tried on the Ganges Canal (report of 1864, grain size assumed), it gave about 1.5 times the scour reported there.';
    let key = '', set = null, run = null, across = null, playing = null;
    const stop = () => { playing?.stop(); playing = null; $('sc-play').textContent = 'Play 5 years'; };
    const play = () => {
      if (playing) { stop(); return; }
      const from = s.months >= 60 ? 0 : s.months;
      $('sc-play').textContent = 'Pause';
      playing = animate(from, 60, { duration: (still ? 0.1 : 12) * (60 - from) / 60, ease: 'linear', onUpdate: (v) => { if (Math.round(v) !== s.months) { s.months = Math.round(v); dirty = true; } }, onComplete: stop });
    };
    $('sc-play').addEventListener('click', play);
    $('months').addEventListener('input', (e) => { stop(); s.months = +e.target.value; dirty = true; });
    const y = (v, top, deep) => 16 + 62 * (top - v) / (top + deep);
    function graph(shot) {
      const KM = 5000, x = (m) => 4 + 276 * m / KM, D = set.h, far = along(run, 60, 0), pts = Array.from({ length: 80 }, (_, i) => KM * i / 79);
      const line = (f) => pts.map((m) => `${x(m).toFixed(1)},${y(f(m), D, far).toFixed(1)}`).join(' ');
      const bedline = line((m) => -along(run, shot, m)), top = line((m) => along(run, shot, m, 'depth') - along(run, shot, m));
      $('sc-graph').innerHTML = `<polygon points="${top} ${bedline.split(' ').reverse().join(' ')}" fill="#177e8f" opacity=".22"/><polyline points="${top}" fill="none" stroke="#177e8f" stroke-width="1.5"/>`
        + `<polygon points="${bedline} 280,82 4,82" fill="#b8742e" opacity=".55"/><polyline points="${bedline}" fill="none" stroke="#7a4a18" stroke-width="2"/>`
        + `<line x1="4" x2="280" y1="${y(0, D, far)}" y2="${y(0, D, far)}" stroke="#16323a" stroke-dasharray="4 3"/>`
        + `<text x="4" y="11">Bed along the canal, dashed is the design bed</text><text x="4" y="97">Head</text><text x="142" y="97" text-anchor="middle">2.5 km</text><text x="280" y="97" text-anchor="end">5 km</text>`;
    }
    return {
      stop,
      // What the 3D view needs, or null while the bed is at its design level.
      now(st) {
        const flow = { h: st.wl, V: st.V, R: st.R, n: st.n, S: C.S, dMm: C.dmm, bring: s.bring }, can = !st.overtopping && Number.isFinite(st.wl);
        for (const k of ['bring', 'months']) if (+$(k).value !== s[k]) $(k).value = s[k];
        $('bring-v').textContent = `${s.bring}%`;
        $('months-v').textContent = s.months < 12 ? `${s.months} months` : `${(s.months / 12).toFixed(1)} years`;
        const say = (text) => { $('sc-text').textContent = text; };
        $('sc-graph').style.display = can ? 'block' : 'none';
        if (!can) { say('Water is over the bank, so scour is not worked out.'); return null; }
        const id = JSON.stringify(flow);
        if (id !== key) { set = scourSetup(flow); run = runScour(set, 5); across = makeAcross(set, model.half(0)); key = id; }
        graph(s.months);
        if (!set.full) { say('This flow cannot move the bed grains, so the bed does not scour.'); return null; }
        if (!(set.deepest > 1e-4)) { say('The water brings all the silt it can carry, so the bed does not scour.'); return null; }
        if (!s.months) { say('The water can pick up silt from the bed. Move the time or press Play.'); return null; }
        const e = along(run, s.months, 0), depth = along(run, s.months, 0, 'depth'), drop = e - depth + set.h;
        const mid = across.at(e)[0], far = across.at(along(run, s.months, 1000))[0], cm = (v) => `${(100 * v).toFixed(0)} cm`;
        say(`At the head the bed is ${cm(mid)} lower in the middle, ${cm(e)} on average, and the water level is ${cm(drop)} lower. At 1 km the middle is ${cm(far)} lower.`);
        return { run, across, shot: s.months, h: set.h, drop, depth };
      },
    };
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
