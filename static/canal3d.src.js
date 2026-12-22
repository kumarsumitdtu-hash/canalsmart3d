// CanalSmart 3D - realistic canal renderer (Three.js, PBR, procedural textures).
// Reads geometry from window.CANAL (built in Python from the hydraulic design).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';

const C = window.CANAL;
const VE = C.ve;

// ---------------------------------------------------------------- noise ----
function hash(ix, iy, seed) {
  let h = ix * 374761393 + iy * 668265263 + seed * 1442695041;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967295;
}
function vnoise(x, y, period, seed) {        // tileable value noise
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const fx = x - x0, fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const w = (v) => ((v % period) + period) % period;
  const a = hash(w(x0), w(y0), seed), b = hash(w(x0 + 1), w(y0), seed);
  const c = hash(w(x0), w(y0 + 1), seed), d = hash(w(x0 + 1), w(y0 + 1), seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
function fbm(x, y, period, seed, oct = 5) {
  let s = 0, amp = 0.5, f = 1, norm = 0;
  for (let o = 0; o < oct; o++) {
    s += amp * vnoise(x * f, y * f, period * f, seed + o * 17);
    norm += amp; amp *= 0.5; f *= 2;
  }
  return s / norm;
}

// ------------------------------------------------------------- textures ----
const TEX = 512;
function makeCanvas() { const c = document.createElement('canvas'); c.width = c.height = TEX; return c; }

function paint(fn) {   // fn(u, v) -> [r, g, b, height]  with u, v in 0..1
  const col = makeCanvas(), hgt = makeCanvas();
  const cc = col.getContext('2d'), hc = hgt.getContext('2d');
  const ci = cc.createImageData(TEX, TEX), hi = hc.createImageData(TEX, TEX);
  for (let y = 0; y < TEX; y++) for (let x = 0; x < TEX; x++) {
    const [r, g, b, hh] = fn(x / TEX, y / TEX);
    const i = 4 * (y * TEX + x);
    ci.data[i] = r; ci.data[i + 1] = g; ci.data[i + 2] = b; ci.data[i + 3] = 255;
    const hv = Math.max(0, Math.min(255, hh * 255));
    hi.data[i] = hi.data[i + 1] = hi.data[i + 2] = hv; hi.data[i + 3] = 255;
  }
  cc.putImageData(ci, 0, 0); hc.putImageData(hi, 0, 0);
  return { col, hgt };
}

function normalFromHeight(hcanvas, strength) {
  const src = hcanvas.getContext('2d').getImageData(0, 0, TEX, TEX).data;
  const out = makeCanvas(); const oc = out.getContext('2d'); const od = oc.createImageData(TEX, TEX);
  const H = (x, y) => src[4 * (((y + TEX) % TEX) * TEX + ((x + TEX) % TEX))] / 255;
  for (let y = 0; y < TEX; y++) for (let x = 0; x < TEX; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength;
    const l = Math.hypot(dx, dy, 1);
    const i = 4 * (y * TEX + x);
    od.data[i] = (-dx / l * 0.5 + 0.5) * 255; od.data[i + 1] = (-dy / l * 0.5 + 0.5) * 255;
    od.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; od.data[i + 3] = 255;
  }
  oc.putImageData(od, 0, 0); return out;
}

function material(painter, opts = {}) {
  const { col, hgt } = paint(painter);
  const map = new THREE.CanvasTexture(col);
  map.colorSpace = THREE.SRGBColorSpace;
  const nmap = new THREE.CanvasTexture(normalFromHeight(hgt, opts.bump ?? 4));
  for (const t of [map, nmap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
  return new THREE.MeshStandardMaterial({
    map, normalMap: nmap, roughness: opts.rough ?? 0.95, metalness: 0,
    normalScale: new THREE.Vector2(opts.ns ?? 1, opts.ns ?? 1), side: THREE.DoubleSide,
  });
}
const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// grass: olive-green with dry patches and blade streaks
const grassMat = () => material((u, v) => {
  const n = fbm(u * 6, v * 6, 6, 3), d = fbm(u * 2, v * 2, 2, 9, 5);
  const blades = vnoise(u * 220, v * 60, 220, 5) * 0.6 + vnoise(u * 90, v * 300, 90, 6) * 0.4;
  const dry = clamp01((d - 0.6) * 2.2) * 0.7;
  let r = mix(70, 150, dry) + (n - 0.5) * 40, g = mix(98, 135, dry) + (n - 0.5) * 45, b = mix(42, 78, dry) + (n - 0.5) * 20;
  const k = 0.75 + blades * 0.45; r *= k; g *= k; b *= k;
  return [r, g, b, blades * 0.7 + n * 0.3];
}, { bump: 6, ns: 1.2 });

// bare alluvial soil (unlined canal bed and sides)
const soilMat = () => material((u, v) => {
  const n = fbm(u * 8, v * 8, 8, 21), p = vnoise(u * 90, v * 90, 90, 4);
  const peb = p > 0.82 ? 1 : 0, crack = Math.abs(fbm(u * 5, v * 5, 5, 33, 3) - 0.5) < 0.012 ? 1 : 0;
  let r = 132 + (n - 0.5) * 60, g = 104 + (n - 0.5) * 48, b = 74 + (n - 0.5) * 34;
  if (peb) { r += 30; g += 26; b += 22; }
  if (crack) { r *= 0.6; g *= 0.6; b *= 0.6; }
  return [r, g, b, n * 0.6 + peb * 0.4 - crack * 0.3];
}, { bump: 5 });

// concrete lining: weathered panels, joint at tile edge, algae near bed
const concreteMat = () => material((u, v) => {
  const n = fbm(u * 6, v * 6, 6, 41), f = vnoise(u * 200, v * 200, 200, 7);
  const stain = fbm(u * 2, v * 3, 2, 55, 4);
  let c = 168 + (n - 0.5) * 38 + (f - 0.5) * 18 - clamp01(stain - 0.6) * 70;
  let r = c, g = c * 0.99, b = c * 0.96;
  const joint = (u < 0.012 || u > 0.988) ? 1 : 0;
  if (joint) { r = 70; g = 70; b = 68; }
  return [r, g, b, 0.5 + (f - 0.5) * 0.3 - joint * 0.6];
}, { bump: 3, rough: 0.85 });

// kachha service road: compacted earth with gravel and tyre tracks
const roadMat = () => material((u, v) => {
  const n = fbm(u * 10, v * 10, 10, 61), p = vnoise(u * 150, v * 150, 150, 8);
  const track = (Math.abs(v - 0.3) < 0.07 || Math.abs(v - 0.7) < 0.07) ? 1 : 0;
  let r = 160 + (n - 0.5) * 40 + (p - 0.5) * 40, g = 142 + (n - 0.5) * 34 + (p - 0.5) * 36, b = 112 + (n - 0.5) * 26 + (p - 0.5) * 30;
  if (track) { r *= 0.86; g *= 0.86; b *= 0.86; }
  return [r, g, b, p * 0.7 - track * 0.2];
}, { bump: 5 });

// wet silt deposit
const siltMat = () => { const m = material((u, v) => {
  const n = fbm(u * 5, v * 5, 5, 71), rip = 0.5 + 0.5 * Math.sin((u * 18 + fbm(u * 3, v * 3, 3, 72) * 4) * Math.PI);
  return [104 + (n - 0.5) * 26 + rip * 10, 96 + (n - 0.5) * 22 + rip * 8, 84 + (n - 0.5) * 18 + rip * 6, rip * 0.5 + n * 0.5];
}, { bump: 3, rough: 0.35 }); return m; };

// cut-away face: stratified alluvium
const strataMat = () => material((u, v) => {
  const w = fbm(u * 4, v * 4, 4, 81, 4);
  const band = 0.5 + 0.5 * Math.sin((v * 3 + w * 2.5) * Math.PI * 2);
  const n = fbm(u * 14, v * 14, 14, 82), g = vnoise(u * 120, v * 120, 120, 83);
  const b2 = band * 0.35;
  return [mix(118, 146, b2) + (n - .5) * 44 + (g - .5) * 22, mix(92, 114, b2) + (n - .5) * 36 + (g - .5) * 18, mix(66, 82, b2) + (n - .5) * 26 + (g - .5) * 14, n * 0.7 + g * 0.3];
}, { bump: 4 });

// water normal map (tileable ripples)
function waterNormals() {
  const { hgt } = paint((u, v) => {
    const h = fbm(u * 8, v * 8, 8, 91, 5) * 0.7 + 0.3 * vnoise(u * 32, v * 32, 32, 92);
    return [0, 0, 0, h];
  });
  const t = new THREE.CanvasTexture(normalFromHeight(hgt, 7));
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ------------------------------------------------------------- geometry ----
const L0 = C.length, L = C.length * 5, AMP = C.amp, K = 2 * Math.PI / L0;
function centre(s) {
  const yc = AMP * Math.sin(K * s - 0.6), dy = AMP * K * Math.cos(K * s - 0.6), n = Math.hypot(1, dy);
  return [s, yc, -dy / n, 1 / n];
}
function world(s, lat, z) { const [x0, y0, nx, ny] = centre(s); return [x0 + lat * nx, z * VE, y0 + lat * ny]; }

// strip along the reach from a lateral polyline (lat[], z[]); uv in metres / tile
function strip(lat, z, tileU, tileV, ns = 120) {
  const m = lat.length, pos = [], uv = [], idx = [];
  const arc = [0];
  for (let j = 1; j < m; j++) arc.push(arc[j - 1] + Math.hypot(lat[j] - lat[j - 1], (z[j] - z[j - 1]) * VE));
  for (let i = 0; i <= ns; i++) {
    const s = L * i / ns;
    for (let j = 0; j < m; j++) { pos.push(...world(s, lat[j], z[j])); uv.push(s / tileU, arc[j] / tileV); }
  }
  for (let i = 0; i < ns; i++) for (let j = 0; j < m - 1; j++) {
    const a = i * m + j, b = a + m;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
// vertical face at chainage 0 between top line and bottom line
function face(lat, ztop, zbot, tile) {
  const m = lat.length, pos = [], uv = [], idx = [];
  for (let j = 0; j < m; j++) {
    pos.push(...world(0, lat[j], ztop[j])); uv.push(lat[j] / tile, ztop[j] * VE / tile);
    pos.push(...world(0, lat[j], zbot[j])); uv.push(lat[j] / tile, zbot[j] * VE / tile);
  }
  for (let j = 0; j < m - 1; j++) { const a = 2 * j; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}

// ---------------------------------------------------------------- scene ----
const host = document.getElementById('app');
const W = host.clientWidth || window.innerWidth, Hh = host.clientHeight || window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(W, Hh);
renderer.setClearColor(0xc9d5dd);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.55;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);
const scene = new THREE.Scene();

// sky and sun
const sky = new Sky(); sky.scale.setScalar(10000);
const su = sky.material.uniforms;
su.turbidity.value = 6; su.rayleigh.value = 1.6; su.mieCoefficient.value = 0.006; su.mieDirectionalG.value = 0.8;
const sun = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 32), THREE.MathUtils.degToRad(215));
su.sunPosition.value.copy(sun);
scene.add(sky);
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene(); const sky2 = sky.clone(); envScene.add(sky2);
scene.environment = pmrem.fromScene(envScene).texture;
scene.fog = new THREE.Fog(0xc9d5dd, L0 * 1.2, L0 * 4.5);

const centreX = L0 * 0.4;
const light = new THREE.DirectionalLight(0xfff1dc, 2.6);
light.position.set(centreX + sun.x * 120, sun.y * 120, sun.z * 120);
light.target.position.set(centreX, 0, 0);
light.castShadow = true; light.shadow.mapSize.set(2048, 2048);
const sb = Math.max(L0, C.far * 2) * 0.9;
Object.assign(light.shadow.camera, { left: -sb, right: sb, top: sb, bottom: -sb, near: 1, far: 600 });
light.shadow.bias = -0.0004;
scene.add(light, light.target, new THREE.HemisphereLight(0xdbe9f4, 0x5a4a32, 0.5));

// materials
const M = { grass: grassMat(), soil: soilMat(), concrete: concreteMat(), road: roadMat(), silt: siltMat(), strata: strataMat() };
const add = (g, m, recv = true, cast = true) => { const o = new THREE.Mesh(g, m); o.receiveShadow = recv; o.castShadow = cast; scene.add(o); return o; };

// canal body
add(strip(C.inner.y, C.inner.z, C.lined ? 3.0 : 4.0, C.lined ? 3.0 : 4.0), C.lined ? M.concrete : M.soil);
for (const sg of [-1, 1]) {
  const ry = C.road.map((v) => sg * v).sort((a, b) => a - b);
  add(strip(ry, [C.bank, C.bank], 5, 4), M.road);
  const oy = C.outer.y.map((v) => sg * v), oz = C.outer.z.slice();
  if (sg < 0) { oy.reverse(); oz.reverse(); }
  add(strip(oy, oz, 6, 6), M.grass);
}
// fields on both sides, running with the reach (under the wide aprons)
{
  const fm = M.grass.clone();
  fm.map = M.grass.map.clone(); fm.normalMap = M.grass.normalMap.clone();
  const FW = 400;
  fm.map.repeat.set(L / 9, FW / 9); fm.normalMap.repeat.set(L / 9, FW / 9);
  for (const sg of [-1, 1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(L, FW), fm);
    pl.rotation.x = -Math.PI / 2;
    pl.position.set(L / 2, C.ground * VE - 0.04, sg * (AMP + C.far - 6 + FW / 2));
    pl.receiveShadow = true; scene.add(pl);
  }
}
// silt
if (C.silt > 0) {
  add(strip([-C.siltHalf, C.siltHalf], [C.silt, C.silt], 3, 3), M.silt);
}

// grass blades on banks and near fields (instanced)
{
  const blade = new THREE.PlaneGeometry(0.05, 0.32, 1, 2); blade.translate(0, 0.16, 0);
  const p = blade.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.3) p.setX(i, 0);
  const bm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide });
  const N = 26000, inst = new THREE.InstancedMesh(blade, bm, N);
  const dummy = new THREE.Object3D(), col = new THREE.Color();
  let k = 0, seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const oy = C.outer.y, oz = C.outer.z;
  while (k < N) {
    const sg = rnd() < 0.5 ? -1 : 1, s = rnd() * L0 * 1.3 + 0.2;
    const lat = oy[0] + rnd() * (oy[oy.length - 1] - oy[0]);
    let z = C.ground;
    for (let j = 0; j < oy.length - 1; j++) if (lat >= oy[j] && lat <= oy[j + 1]) z = oz[j] + (oz[j + 1] - oz[j]) * (lat - oy[j]) / (oy[j + 1] - oy[j]);
    const [x, y, zz] = world(s, sg * lat, z);
    dummy.position.set(x, y, zz); dummy.rotation.set((rnd() - 0.5) * 0.5, rnd() * Math.PI, (rnd() - 0.5) * 0.5);
    const sc = 0.6 + rnd() * 0.9; dummy.scale.set(sc, sc * (0.8 + rnd() * 0.6), sc); dummy.updateMatrix();
    inst.setMatrixAt(k, dummy.matrix);
    const dry = rnd() < 0.25;
    col.setRGB(dry ? 0.42 + rnd() * 0.1 : 0.17 + rnd() * 0.08, dry ? 0.38 + rnd() * 0.08 : 0.30 + rnd() * 0.1, dry ? 0.18 : 0.07 + rnd() * 0.05, THREE.SRGBColorSpace);
    inst.setColorAt(k, col); k++;
  }
  inst.castShadow = false; inst.receiveShadow = true; scene.add(inst);
}

// water
let water = null; const wn = waterNormals();
if (C.wl !== null) {
  const ww = C.waterHalf;
  wn.repeat.set(1, 1);
  const wcol = C.slow ? 0x5e4a2e : 0x2c4a43;
  const wm = new THREE.MeshPhysicalMaterial({
    color: wcol, roughness: 0.06, metalness: 0.0, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35),
    transparent: true, opacity: 0.94, envMapIntensity: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.08, side: THREE.DoubleSide,
  });
  water = add(strip([-ww, -ww * 0.5, 0, ww * 0.5, ww], new Array(5).fill(C.wl), 6, 6), wm, true, false);
  if (C.cutaway) {
    const fm = new THREE.MeshPhysicalMaterial({ color: C.slow ? 0x6b5536 : 0x2f5d58, transparent: true, opacity: 0.55, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false });
    add(face(C.waterFace.y, C.waterFace.top, C.waterFace.bot, 1), fm, false, false);
  }
}

// cut-away front face
if (C.cutaway) {
  add(face(C.face.y, C.face.top, C.face.bot, 2.5), M.strata, true, false);
  if (C.silt > 0) add(face(C.siltFace.y, C.siltFace.top, C.siltFace.bot, 1.0), M.silt, false, false);
  {   // boundary line on the cut (lining or bed)
    const lm = new THREE.LineBasicMaterial({ color: C.lined ? 0xdedcd6 : 0x3b2a1a });
    const pts = C.inner.y.map((y, j) => new THREE.Vector3(...world(-0.01, y, C.inner.z[j])));
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm));
  }
}

// ---------------------------------------------------------------- camera ---
const camera = new THREE.PerspectiveCamera(40, W / Hh, 0.1, 5000);
const span = 2 * (C.road[1] + 6);
camera.position.set(-span * 0.55, span * 0.27 + C.bank * VE, -span * 0.72);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(L0 * 0.3, C.D * VE * 0.15, 0);
controls.maxPolarAngle = Math.PI * 0.49; controls.enableDamping = true; controls.update();

// overlay
const ov = document.getElementById('overlay');
if (ov) ov.innerHTML = C.overlay;

window.addEventListener('resize', () => {
  const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
});
let t0 = performance.now();
function loop() {
  const t = (performance.now() - t0) / 1000;
  wn.offset.set(-t * 0.05 * C.flow, Math.sin(t * 0.3) * 0.01);
  controls.update(); renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
loop();
window.CANAL_READY = true;
