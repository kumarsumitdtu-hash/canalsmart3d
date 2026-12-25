// Controls and readouts beside the 3D view: sliders, the year clock, desilting and the float test.
const $ = (id) => document.getElementById(id);
const KEY = 'canalsmart-live';
const YEARS_PER_SECOND = 1.2, MAX_YEARS = 40;

export function initPanel({ C, model, goTo, dropFloat, setCutaway, setHour, setField }) {
  const maxSilt = Math.floor(C.D * 70);              // cm, 70 % of design depth
  const s = { silt: C.silt0 || 0, nInc: 0, q: 100, rate: 5, nRate: 2, limit: 80, price: 250, auto: false, year: 0, playing: false, removed: 0, cost: 0, cleanings: 0 };
  // keep the operator's settings when a new design is loaded
  try { const old = JSON.parse(sessionStorage.getItem(KEY)); for (const k of ['q', 'rate', 'nRate', 'limit', 'price', 'auto']) if (old && old[k] !== undefined) s[k] = old[k]; } catch { /* storage blocked */ }
  let history = [[0, 100]], st = null, dirty = true;

  $('silt').max = maxSilt;
  const bind = (id, key, fn) => $(id).addEventListener('input', (e) => { s[key] = +e.target.value; if (fn) fn(); dirty = true; });
  const manual = () => { pause(); };
  bind('silt', 'silt', manual); bind('nInc', 'nInc', manual); bind('q', 'q');
  bind('rate', 'rate'); bind('nRate', 'nRate'); bind('limit', 'limit'); bind('price', 'price');
  $('auto').addEventListener('change', (e) => { s.auto = e.target.checked; dirty = true; });

  const clock = (h) => { const m = Math.round(h * 60 / 5) * 5; return `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'am' : 'pm'}`; };
  function showHour(h) { $('hour').value = h; $('hour-v').textContent = clock(h); }
  $('hour').addEventListener('input', (e) => { showHour(+e.target.value); setHour(+e.target.value); });

  // Capacity bar: field green at design, silt ochre at the desilting limit, brick red well below it.
  const HUES = [[181, 56, 42], [184, 116, 46], [92, 138, 58]];
  let barAt = 100;
  function drawBar(dt) {
    barAt += (st.capacityPct - barAt) * (1 - Math.exp(-dt * 8));
    const p = Math.max(0, Math.min(1, barAt / 100)), lim = s.limit / 100;
    const [a, b, t] = p >= lim ? [HUES[1], HUES[2], (p - lim) / (1 - lim)] : [HUES[0], HUES[1], Math.max(0, 1 - (lim - p) / 0.4)];
    const fill = $('bar').firstElementChild;
    fill.style.transform = `scaleX(${p.toFixed(4)})`;
    fill.style.background = `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
    $('bar').lastElementChild.style.left = `${s.limit}%`;
  }

  function pause() { s.playing = false; $('play').textContent = 'Play years'; }
  function desilt() {
    const vol = model.siltVolumePerKm(s.silt / 100);
    if (vol > 0) { s.removed += vol; s.cost += vol * s.price; s.cleanings++; }
    record(); s.silt = 0; s.nInc = 0; dirty = true; refresh(); record();
  }
  function reset() {
    pause(); Object.assign(s, { silt: 0, nInc: 0, q: 100, year: 0, removed: 0, cost: 0, cleanings: 0 });
    history = [[0, 100]]; dirty = true;
  }
  $('play').addEventListener('click', () => {
    if (s.playing) return pause();
    if (s.year >= MAX_YEARS) reset();
    s.playing = true; $('play').textContent = 'Pause';
  });
  $('desilt').addEventListener('click', desilt);
  $('reset').addEventListener('click', reset);
  $('float').addEventListener('click', dropFloat);
  $('field').addEventListener('change', (e) => setField(e.target.checked));
  $('cut').addEventListener('change', (e) => setCutaway(e.target.checked));
  for (const b of document.querySelectorAll('[data-view]')) b.addEventListener('click', () => {
    goTo(b.dataset.view);
    for (const o of document.querySelectorAll('[data-view]')) o.setAttribute('aria-pressed', o === b);
  });

  const record = () => { history.push([s.year, st.capacityPct]); if (history.length > 1500) history = history.filter((_, i) => i % 2 === 0); };

  function refresh() {
    st = model.state(s.silt / 100, s.nInc, C.Q * s.q / 100);
    dirty = false;
    for (const k of ['silt', 'nInc', 'q', 'rate', 'nRate', 'limit', 'price']) if (+$(k).value !== s[k]) $(k).value = s[k];
    $('auto').checked = s.auto;
    $('silt-v').textContent = `${s.silt.toFixed(0)} cm`;
    $('nInc-v').textContent = `n = ${st.n.toFixed(4)}`;
    $('q-v').textContent = `${st.Q.toFixed(st.Q < 10 ? 2 : 1)} cumecs`;
    $('rate-v').textContent = `${s.rate} cm a year`; $('nRate-v').textContent = `${s.nRate}% a year`;
    $('limit-v').textContent = `${s.limit}% of design`;
    const open = Number.isFinite(st.wl);
    $('r-cap').textContent = `${st.capacity.toFixed(2)} cumecs`;
    $('r-cap2').textContent = `${st.capacityPct.toFixed(0)}% of design`;
    $('r-v').textContent = open ? `${st.V.toFixed(2)} m/s` : 'n/a';
    $('r-v2').textContent = st.v0ratio === null || !open ? `design ${C.V.toFixed(2)} m/s` : `V/V0 = ${st.v0ratio.toFixed(2)}`;
    $('r-fb').textContent = st.overtopping ? 'None' : `${st.freeboardLeft.toFixed(2)} m`;
    $('r-fb2').textContent = `design ${C.freeboard.toFixed(2)} m`;
    const vol = model.siltVolumePerKm(s.silt / 100);
    $('r-vol').textContent = `${Math.round(vol).toLocaleString('en-IN')} m³/km`;
    $('r-vol2').textContent = `₹${(vol * s.price / 1e5).toFixed(2)} lakh per km`;

    let level = 'ok', text = 'The canal carries this flow inside its design section.';
    if (st.overtopping) { level = 'bad'; text = 'Water is over the bank. Remove silt or release less water.'; }
    else if (st.freeboardLeft < 0.5 * C.freeboard) { level = 'warn'; text = 'Less than half the design freeboard is left.'; }
    else if (st.v0ratio !== null && st.v0ratio < 0.9) { level = 'warn'; text = 'Slower than Kennedy’s critical velocity, so more silt will settle.'; }
    else if (st.v0ratio !== null && st.v0ratio > 1.1) { level = 'warn'; text = 'Faster than Kennedy’s critical velocity, so the bed tends to scour.'; }
    else if (st.capacityPct < s.limit) { level = 'warn'; text = `Capacity is below ${s.limit}% of design. Time to desilt.`; }
    if ($('status').textContent !== text) $('status').textContent = text;
    $('status').dataset.level = level;
    $('year').textContent = `Year ${s.year.toFixed(1)}`;
    $('tally').textContent = s.cleanings
      ? `Desilted ${s.cleanings} time${s.cleanings > 1 ? 's' : ''}: ${Math.round(s.removed).toLocaleString('en-IN')} m³, ₹${(s.cost / 1e5).toFixed(2)} lakh per km`
      : 'Not desilted yet';
    drawHistory();
    try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
  }

  function drawHistory() {
    const W = 300, H = 92, L = 34, B = 16, T = 6, tMax = Math.max(10, Math.ceil(s.year / 5) * 5);
    const X = (t) => L + (W - L - 6) * t / tMax, Y = (p) => T + (H - T - B) * (1 - Math.max(0, Math.min(110, p)) / 110);
    const pts = [...history, [s.year, st.capacityPct]].map(([t, p]) => `${X(t).toFixed(1)},${Y(p).toFixed(1)}`).join(' ');
    const ticks = [0, tMax / 2, tMax].map((t) => `<text x="${X(t)}" y="${H - 3}" text-anchor="${t === tMax ? 'end' : t ? 'middle' : 'start'}">${t} yr</text>`).join('');
    const grid = [0, 50, 100].map((p) => `<line x1="${L}" x2="${W - 6}" y1="${Y(p)}" y2="${Y(p)}" class="g"/><text x="${L - 4}" y="${Y(p) + 3.5}" text-anchor="end">${p}%</text>`).join('');
    $('history').innerHTML = `${grid}${ticks}<line x1="${L}" x2="${W - 6}" y1="${Y(s.limit)}" y2="${Y(s.limit)}" class="lim"/>`
      + `<polyline points="${pts}" class="cap"/><circle cx="${X(s.year)}" cy="${Y(st.capacityPct)}" r="3.5" class="dot"/>`;
  }

  refresh();
  return {
    current: () => st,
    isPlaying: () => s.playing,
    showHour,
    tick(dt) {
      if (s.playing) {
        const dy = Math.min(dt * YEARS_PER_SECOND, MAX_YEARS - s.year);
        s.year += dy;
        s.silt = Math.min(maxSilt, s.silt + s.rate * dy); s.nInc = Math.min(60, s.nInc + s.nRate * dy);
        refresh(); record();
        if (s.auto && st.capacityPct < s.limit) desilt();
        if (s.year >= MAX_YEARS) pause();
      }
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
