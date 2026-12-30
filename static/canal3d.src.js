// CanalSmart 3D - realistic canal renderer with live controls (Three.js, PBR, procedural textures).
// Reads the design from window.CANAL (built in viz_three.py). Silt, water and
// readouts are recomputed here with hydro.js, so nothing reloads while you drag.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { makeModel } from './hydro.js';
import { initPanel } from './panel.js';
import * as P from './physics.js';
import { along, NODES } from './scour.js';
import { animate } from 'framer-motion/dom';
import { initHandles } from './handles.js';
import { SUN, HAZE, EXTINCTION, SKY_GLSL, makeSky, makeTrees, makeTufts } from './nature.js';
import { makeMirror, makeFilm } from './film.js';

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
const L0 = C.length, L = C.length * 5, FAR = Math.max(L, 1600), AMP = C.amp, K = 2 * Math.PI / L0;
function centre(s) {
  const yc = AMP * Math.sin(K * s - 0.6), dy = AMP * K * Math.cos(K * s - 0.6), n = Math.hypot(1, dy);
  return [s, yc, -dy / n, 1 / n];
}
function world(s, lat, z) { const [x0, y0, nx, ny] = centre(s); return [x0 + lat * nx, z * VE, y0 + lat * ny]; }

// strip along the reach, into the haze, from a lateral polyline (lat[], z[]); uv in metres / tile
function strip(lat, z, tileU, tileV, ns = 120) {
  const m = lat.length, pos = [], uv = [], idx = [];
  const arc = [0];
  for (let j = 1; j < m; j++) arc.push(arc[j - 1] + Math.hypot(lat[j] - lat[j - 1], (z[j] - z[j - 1]) * VE));
  for (let i = 0; i <= ns; i++) {
    const s = FAR * i / ns;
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
const host = document.getElementById('stage');
const W = host.clientWidth || 800, Hh = host.clientHeight || 480;
const renderer = new THREE.WebGLRenderer({ antialias: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(W, Hh);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;                 // nothing that casts a shadow moves, except as asked below
host.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const film = makeFilm(renderer), mirror = makeMirror();

// A photographed sky lights the land; the sun is a lamp in the place where the photograph has it.
scene.fog = new THREE.FogExp2(HAZE.clone(), EXTINCTION);
const nature = makeSky(), sky = nature.sky; scene.add(sky);
const pmrem = new THREE.PMREMGenerator(renderer);
let envMap = null;
function lightFromSky() {
  const next = pmrem.fromScene(nature.around, 0, 1, 6000); scene.environment = next.texture;
  envMap?.dispose(); envMap = next;
}
const centreX = L0 * 0.4;
const light = new THREE.DirectionalLight(0xfff0dc, 6.6);
light.target.position.set(centreX, 0, 0);
light.castShadow = true; light.shadow.mapSize.set(2048, 2048);
const sb = Math.max(L0, C.road[1] * 2.6) * 0.85;
Object.assign(light.shadow.camera, { left: -sb, right: sb, top: sb, bottom: -sb, near: 1, far: 900 });
light.position.copy(SUN).multiplyScalar(400).add(light.target.position);
light.shadow.bias = -0.0004; light.shadow.normalBias = 0.05;
scene.add(light, light.target);
let shadowsFor = 4;                                    // frames for which the shadows are drawn again
const redrawShadows = () => { shadowsFor = 2; };
lightFromSky(); nature.ready.then(lightFromSky);

// materials
const M = { grass: grassMat(), soil: soilMat(), concrete: concreteMat(), road: roadMat(), silt: siltMat(), strata: strataMat() };
// The drawn textures above show at once; photographs (Poly Haven, CC0) replace them when they arrive.
// If they cannot be loaded, the drawn ones stay.
const loader = new THREE.TextureLoader();
function photo(name, mats, repeat, ns = 1) {
  const load = (file) => loader.loadAsync(new URL(`app/static/textures/${file}.webp`, document.baseURI).href);
  Promise.all([load(name), load(`${name}_n`)]).then(([map, normalMap]) => {
    map.colorSpace = THREE.SRGBColorSpace;
    for (const m of mats) {
      for (const [slot, tex] of [['map', map], ['normalMap', normalMap]]) {
        const t = tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
        t.repeat.copy(m[slot].repeat).multiplyScalar(repeat); t.needsUpdate = true;
        m[slot].dispose(); m[slot] = t;
      }
      m.normalScale.setScalar(ns); m.color.set(0xffffff);
    }
  }).catch(() => { /* drawn textures stay */ });
}
// Land seen at any distance: the photo is laid twice at different sizes and angles so that it does not read
// as tiles, broad patches vary it, and the canal sides are dark and shiny where the water has wetted them.
const wet = { value: 0 };                              // height of the water surface
function ground(m, { sides = false, plots = false, turf = false, road = false } = {}) {
  m.customProgramCacheKey = () => `ground${sides}${plots}${turf}${road}`;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWet = wet;
    sh.vertexShader = 'varying vec3 vLand;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vLand = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = `varying vec3 vLand; uniform float uWet; float damp = 0.0;
      float ph(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
      float pn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(ph(i), ph(i + vec2(1, 0)), f.x), mix(ph(i + vec2(0, 1)), ph(i + vec2(1, 1)), f.x), f.y); }
      ` + sh.fragmentShader.replace('#include <map_fragment>', `
      vec2 at = vLand.xz + vLand.y * vec2(5.0, 9.0);
      vec4 one = texture2D(map, vMapUv), two = texture2D(map, mat2(0.80, 0.60, -0.60, 0.80) * vMapUv * 0.43 + 0.37);
      diffuseColor *= mix(one, two, ${sides ? '0.0' : 'smoothstep(0.35, 0.65, pn(at * 0.35))'});
      float broad = 0.6 * pn(at * 0.045) + 0.4 * pn(at * 0.19);
      diffuseColor.rgb *= mix(vec3(0.72, 0.74, 0.74), vec3(1.16, 1.04, 1.0), broad);
      ${turf ? `{                                                                                  // worn, dusty and dry patches, none alike
        float worn = smoothstep(0.60, 0.78, 0.65 * pn(at * 0.13 + 17.0) + 0.35 * pn(at * 0.9)), dry = smoothstep(0.45, 0.8, 0.6 * pn(at * 0.07 + 40.0) + 0.4 * pn(at * 0.33));
        float tone = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = mix(diffuseColor.rgb, tone * vec3(1.55, 1.28, 0.62), 0.55 * dry);
        diffuseColor.rgb = mix(diffuseColor.rgb, (0.6 + 1.6 * tone) * vec3(0.36, 0.27, 0.17), 0.75 * worn);
      }` : ''}
      ${road ? `{                                                                                  // wheel tracks that wander, damp patches, grass creeping in from outside
        float wander = 0.35 * (pn(vec2(vLand.x * 0.11, sign(vLand.z) * 5.0)) - 0.5), across = abs(vLand.z) - ${((C.road[0] + C.road[1]) / 2).toFixed(2)} + wander;
        float track = exp(-pow((abs(across) - 0.75) / 0.24, 2.0)) * (0.5 + 0.6 * pn(vLand.xz * vec2(0.25, 0.8)));
        diffuseColor.rgb *= 1.0 - 0.26 * track; diffuseColor.rgb *= mix(vec3(1.0), vec3(0.66, 0.62, 0.58), smoothstep(0.62, 0.80, pn(vLand.xz * vec2(0.16, 0.45) + 3.0)));
        float edge = abs(vLand.z) - ${C.road[1].toFixed(2)} + 1.1 * pn(vec2(vLand.x * 0.30, 8.0 + sign(vLand.z))) + 0.45 * pn(vLand.xz * 2.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.19, 0.05) * (0.7 + 0.7 * pn(vLand.xz * 6.0)), 0.85 * smoothstep(0.35, 0.75, edge));
      }` : ''}
      ${plots ? `{                                                                                 // farmed plots with earth bunds
        vec2 g = vLand.xz / vec2(62.0, 41.0); g.x += 0.5 * mod(floor(g.y), 2.0); vec2 id = floor(g), e = abs(fract(g) - 0.5) * vec2(62.0, 41.0);
        float kind = ph(id + 3.7), tone = ph(id * 1.7 + 9.1), grey = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        vec3 crop = kind < 0.52 ? vec3(0.52, 0.98, 0.30) : kind < 0.70 ? vec3(1.15, 1.10, 0.22) : kind < 0.86 ? vec3(1.25, 0.92, 0.60) : vec3(1.45, 1.25, 0.72);
        crop *= (0.8 + 0.4 * tone) * grey * 1.25;
        float seen = 1.0 - smoothstep(0.4, 1.6, fwidth(vLand.z));
        crop *= 1.0 + 0.16 * seen * sin(vLand.z * 8.0);                                            // drill rows
        float inside = 1.0 - smoothstep(-1.6, -0.9, max(e.x - 31.0, e.y - 20.5));
        diffuseColor.rgb = mix(diffuseColor.rgb, crop, inside * smoothstep(0.0, 6.0, abs(vLand.z) - ${(AMP + C.far - 4).toFixed(1)}));
      }` : ''}
      ${sides ? `{                                                                                 // capillary fringe
        float wander = 0.10 * pn(vLand.xz * 1.3) + 0.04 * pn(vLand.xz * 7.0);
        damp = 1.0 - smoothstep(uWet + 0.02, uWet + 0.10 + wander, vLand.y);
        diffuseColor.rgb *= mix(1.0, 0.62, damp);
      }` : ''}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, 0.28, damp);')
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
  ${sides ? 'reflectedLight.indirectDiffuse *= 2.4;          // light that comes back from the water and the other bank' : ''}`);
  };
}
ground(M.grass, { turf: true }); ground(M.road, { road: true }); ground(M.soil, { sides: true }); ground(M.concrete, { sides: true }); ground(M.strata);
const add = (g, m, recv = true, cast = true) => { const o = new THREE.Mesh(g, m); o.receiveShadow = recv; o.castShadow = cast; scene.add(o); return o; };

const model = makeModel(C);
const BANK = C.bank, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// What the canal is lined with: photo, its repeat and bump, tint of the drawn fallback, colour of the cut edge, name when tapped.
const LINING = {
  concrete: { repeat: 1, ns: 0.9, tint: 0xffffff, edge: 0xdedcd6, name: 'Concrete lining' },
  brick: { repeat: 2, ns: 1, tint: 0xc4694a, edge: 0xc4694a, name: 'Brick lining' },
  stone: { repeat: 1.2, ns: 1.3, tint: 0xd8cdb0, edge: 0xd8cdb0, name: 'Stone pitching' },
}[C.lined ? C.lining : ''];
// canal body
if (LINING) M.concrete.color.set(LINING.tint);
const EARTH = !!C.scour, TOE = model.half(0);           // an earth bed can scour; it is drawn apart from the sides
if (EARTH) {
  const half = C.inner.y.length / 2;
  for (const [from, to] of [[0, half], [half, 2 * half]]) add(strip(C.inner.y.slice(from, to), C.inner.z.slice(from, to), 4, 4), M.soil).userData.part = 'canal';
} else add(strip(C.inner.y, C.inner.z, C.lined ? 3.0 : 4.0, C.lined ? 3.0 : 4.0), C.lined ? M.concrete : M.soil).userData.part = 'canal';
for (const sg of [-1, 1]) {
  const ry = C.road.map((v) => sg * v).sort((a, b) => a - b);
  add(strip(ry, [C.bank, C.bank], 5, 4), M.road).userData.part = 'road';
  const oy = C.outer.y.map((v) => sg * v), oz = C.outer.z.slice();
  if (sg < 0) { oy.reverse(); oz.reverse(); }
  add(strip(oy, oz, 6, 6), M.grass).userData.part = 'ground';
}
// fields on both sides, running with the reach (under the wide aprons)
{
  const fm = M.grass.clone();
  fm.map = M.grass.map.clone(); fm.normalMap = M.grass.normalMap.clone();
  ground(fm, { plots: true, turf: true });
  const FW = 4000, FL = 4000;
  fm.map.repeat.set(FL / 6, FW / 6); fm.normalMap.repeat.set(FL / 6, FW / 6);
  photo('grass', [M.grass, fm], 1.6, 1.2);
  for (const sg of [-1, 1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(FL, FW), fm);
    pl.rotation.x = -Math.PI / 2;
    pl.position.set(FL / 2, C.ground * VE - 0.04, sg * (AMP + C.far - 6 + FW / 2));
    pl.receiveShadow = true; pl.userData.part = 'ground'; scene.add(pl);
  }
  // Past the end of the reach, deep in the haze, one more field closes the gap.
  const end = new THREE.Mesh(new THREE.PlaneGeometry(FL - FAR, FW), fm);
  end.rotation.x = -Math.PI / 2; end.position.set((FL + FAR) / 2, C.ground * VE - 0.05, 0); scene.add(end);
  const close = new THREE.Mesh(new THREE.PlaneGeometry(FW, 40), new THREE.MeshBasicMaterial({ color: HAZE }));
  close.rotation.y = -Math.PI / 2; close.position.set(FAR - 1, C.ground * VE - 20.05, 0); scene.add(close);
}
photo('soil', [M.soil], 1.3, 1.1); photo('earth', [M.strata], 0.7, 1.2);
photo('road', [M.road], 1.5, 1.2);
if (LINING) photo(C.lining, [M.concrete], LINING.repeat, LINING.ns);
const wind = { value: 0 };
// Trees along the canal and on the field bunds, grass and weeds on the banks. 
// They stand differently on every visit, and stay put while the visit lasts.
const plants = new THREE.Group(); scene.add(plants);
{
  let seed = 1 + Math.floor(Math.random() * 1e6);
  try { seed = +(sessionStorage.getItem('canalsmart-land') || seed); sessionStorage.setItem('canalsmart-land', seed); } catch { /* storage blocked */ }
  const patch = seed % 89, spots = (s, lat, size) => fbm(s / size + patch, (lat + 500) / size, 997, 5, 3);       // 0 to 1, in patches of this size (m)
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const oy = C.outer.y, oz = C.outer.z, toe = oy[oz.findIndex((z, j) => oz.slice(j).every((v) => Math.abs(v - C.ground) < 0.01))] ?? oy[0];
  const landAt = (lat) => {                            // land level outside the road
    for (let j = 0; j < oy.length - 1; j++) if (lat >= oy[j] && lat <= oy[j + 1]) return oz[j] + (oz[j + 1] - oz[j]) * (lat - oy[j]) / Math.max(1e-6, oy[j + 1] - oy[j]);
    return C.ground;
  };
  const trees = [], tree = (s, lat, size) => {
    const [x, y, z] = world(s, lat, landAt(Math.abs(lat))), k = 0.85 + 0.35 * rnd();
    trees.push({ x, y, z, size, wide: 0.8 + 0.5 * rnd(), lean: 0.22 * (rnd() - 0.5), kind: rnd() < 0.45 ? 0 : rnd() < 0.72 ? 1 : 2, tint: [k * (1.2 + 0.2 * rnd()), k * 1.22, k] });
  };
  // Clumps, lone trees, saplings and gaps. The near side stays open where the opening view looks across it.
  const first = Math.max(toe, C.road[1] + 2.5) + 1.2, age = () => 3.2 + 10.5 * Math.pow(rnd(), 1.25);
  for (const sg of [-1, 1]) for (let s = (sg > 0 ? 5 : L0 * 1.5) + 6 * rnd(); s < 1300;) {
    const crowd = rnd() < 0.36 ? 2 + (rnd() * 3 | 0) : 1;
    for (let i = 0; i < crowd; i++) tree(s + (i ? 7 * rnd() - 2 : 0), sg * (first + 9 * Math.pow(rnd(), 1.5) + (i ? 3 * rnd() : 0)), age());
    s += 5 + 12 * rnd() + s * 0.012 + (rnd() < 0.2 ? 14 + 26 * rnd() : 0);
  }
  for (let i = 0; i < 320; i++) {
    const side = rnd() < 0.5 ? -1 : 1, away = C.far + 25 + 900 * Math.pow(rnd(), 1.6), s = side < 0 && away < 260 ? 260 + 900 * rnd() : -120 + 1500 * rnd();
    const lat = rnd() < 0.6 ? Math.round(away / 41) * 41 + 3 * rnd() : away;      // on a bund, or alone in a field
    tree(s, side * lat, age() + 1.5);
  }
  plants.add(makeTrees(trees, redrawShadows));
  const tufts = [], tuft = (s, lat, z, size, kind) => {
    const p = world(s, lat, z), dry = rnd() < 0.5 * clamp01((spots(s + 300, lat, 11) - 0.42) * 4), k = 0.75 + 0.5 * rnd();
    tufts.push({ x: p[0], y: p[1], z: p[2], size, kind, tall: 0.8 + 0.6 * rnd(), turn: rnd() * Math.PI, tint: dry ? [2.0 * k, 1.75 * k, 0.95 * k] : [1.45 * k, 1.62 * k, 0.74 * k] });
  };
  const outside = Math.min(oy[oy.length - 1], toe + 16);
  for (let i = 0, tries = 0; i < 11000 && tries < 60000; tries++) {
    const lat = oy[0] + rnd() * (outside - oy[0]), sg = rnd() < 0.5 ? -1 : 1, s = 0.25 + 150 * Math.pow(rnd(), 1.8), thick = spots(s, sg * lat, 5), r = rnd();
    if (rnd() > Math.pow(clamp01((thick - 0.28) * 2.4), 1.4)) continue;          // thick here, thin there
    tuft(s, sg * lat, landAt(lat), (0.16 + 0.22 * rnd()) * (0.7 + 0.9 * thick), r < 0.30 ? 0 : r < 0.55 ? 1 : r < 0.76 ? 2 : r < 0.84 ? 3 : r < 0.92 ? 4 : 5); i++;
  }
  for (let i = 0; i < 260; i++) {                      // weeds at the foot of the bank
    const lat = toe - 1.5 + 9 * Math.pow(rnd(), 2); tuft(0.6 + 170 * rnd(), (rnd() < 0.5 ? -1 : 1) * lat, landAt(lat), 0.3 + 0.9 * rnd(), rnd() < 0.5 ? 6 : 7);
  }
  for (let i = 0; i < 1200; i++) {                     // outer verge of the service road; the canal's own sides stay bare
    tuft(0.2 + 150 * Math.pow(rnd(), 1.8), (rnd() < 0.5 ? -1 : 1) * (C.road[1] - 0.9 * Math.pow(rnd(), 2)), BANK, 0.08 + 0.26 * Math.pow(rnd(), 1.5), [0, 1, 2, 5][rnd() * 4 | 0]);
  }
  plants.add(makeTufts(tufts, wind));
}

// ------------------------------------------------- water and silt (live) ----
const wn = waterNormals();
// Ripple slopes are summed in the shader from the same list that heaves the float.
const WIND = 0;                                        // m/s: a still morning between the banks (assumed)
const ripples = P.makeRipples(26, 0.6, P.slopeVariance(WIND));
// Rings from a stone: the deep-water solution of Cauchy and Poisson. At distance r and time t the
// waves there have wavenumber g t^2 / 4r^2, so long waves lead and short ones follow.
const STONE = 0.16, RINGS = Array.from({ length: 5 }, () => new THREE.Vector3(0, 0, -1));   // chainage, offset, age (s)
let nextRing = 0;
const dropStone = (s, lat) => { RINGS[nextRing++ % RINGS.length].set(s, lat, 0.01); };

// Water. What reaches the eye is the mirror image times Fresnel's share, plus the light that comes back out of
// the water: silt sends it back and daylight fades as exp(-Kd x path), along the bent ray down to the real bed.
const SILT_LOAD = [28, 500];                           // g/m3 drawn when silt stays in the water, and when it is settling out (assumed)
const optics = P.waterOptics(SILT_LOAD[0]), murk = new THREE.Color(), BEDS = 32, LANES = 16;
const water3d = {
  uTime: { value: 0 }, uRipple: { value: ripples.map(() => new THREE.Vector4()) }, uRing: { value: RINGS },
  uKd: { value: new THREE.Vector3() }, uMurk: { value: murk }, uHalf: { value: model.half(BANK) }, uLevel: { value: 0 }, uBankTop: { value: 0 },
  uBed: { value: new Float32Array(BEDS) }, uCarry: { value: new Float32Array(LANES) }, uStir: { value: 0 },
  uMirror: { value: mirror.texture }, uMirrorAt: { value: mirror.matrix }, uMirrorSize: { value: mirror.size }, uWaves: { value: wn },
  ...nature.uniforms,
};
function traceBed(siltLevel) { for (let i = 0; i < BEDS; i++) {
  const lat = water3d.uHalf.value * i / (BEDS - 1);
  water3d.uBed.value[i] = lat <= TOE ? (siltLevel > 0.002 ? siltLevel : -digLat(12, lat)) : Math.max(siltLevel, bedAt(lat));
} }
// Surface speed in lanes from the middle to the edge, at the speed the gate wave has the water moving.
function carry() {
  const half = model.half(Math.min(levelHere(8), BANK));
  for (let i = 0; i < LANES; i++) water3d.uCarry.value[i] = surfaceSpeed(8, half * i / (LANES - 1));
  water3d.uStir.value = Math.min(0.5, 2.2 * field.uStar);
}
let loadFor = -1;
function setWater(level) {
  wet.value = surfaceAt(level) * VE; water3d.uLevel.value = surfaceAt(level); water3d.uBankTop.value = Math.max(0, BANK - level) * VE;
  if (Math.abs(shown.muddy - loadFor) < 0.004) return;
  loadFor = shown.muddy; Object.assign(optics, P.waterOptics(SILT_LOAD[0] * Math.pow(SILT_LOAD[1] / SILT_LOAD[0], loadFor)));
  waterMat.color.setRGB(...optics.albedo); waterFaceMat.color.setRGB(...optics.albedo).multiplyScalar(0.9);
  murk.setRGB(...optics.albedo).multiplyScalar(1.1);
  water3d.uKd.value.set(...optics.kd);
}
const waterMat = new THREE.MeshStandardMaterial({ color: 0x4a4a30, roughness: 0.1, transparent: true, side: THREE.DoubleSide, normalMap: wn });
waterMat.onBeforeCompile = (sh) => {
  Object.assign(sh.uniforms, water3d);
  sh.vertexShader = 'varying vec2 vChannel; varying float vAcross; varying vec3 vAt;\n' + sh.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>
  vChannel = uv * 6.0; vAcross = float(gl_VertexID % ${ACROSS.length}) / ${(ACROSS.length - 1) / 2}.0 - 1.0; vAt = position;`);
  sh.fragmentShader = `varying vec2 vChannel; varying float vAcross; varying vec3 vAt;
    uniform float uTime, uHalf, uLevel, uStir, uBankTop, uBed[${BEDS}], uCarry[${LANES}];
    uniform vec4 uRipple[${ripples.length}]; uniform vec3 uRing[${RINGS.length}], uKd, uMurk;
    uniform sampler2D uMirror, uWaves; uniform mat4 uMirrorAt; uniform vec2 uMirrorSize;
    ${SKY_GLSL}
    float wn2(vec2 p) { return texture2D(uWaves, p).z; }
    vec2 tilt(vec2 p) { vec3 n = texture2D(uWaves, p).xyz * 2.0 - 1.0; return n.xy / max(n.z, 0.2); }
    float bedUnder(float lat) {
      if (abs(lat) > uHalf + 0.1) return mix(${BANK.toFixed(3)}, ${C.ground.toFixed(3)}, smoothstep(${C.outer.y[0].toFixed(2)}, ${(C.outer.y[0] + Math.max(0.5, 1.5 * (BANK - C.ground))).toFixed(2)}, abs(lat)));   // flood water on the land
      float x = clamp(abs(lat) / uHalf, 0.0, 1.0) * ${(BEDS - 1).toFixed(1)}; int i = min(int(x), ${BEDS - 2}); return mix(uBed[i], uBed[i + 1], x - float(i)); }
    float speedOver(float f) { float x = clamp(abs(f), 0.0, 1.0) * ${(LANES - 1).toFixed(1)}; int i = min(int(x), ${LANES - 2}); return mix(uCarry[i], uCarry[i + 1], x - float(i)); }
    float fresnel(float c, float n) {                   // unpolarised light, exact
      float g = n * n - 1.0 + c * c; if (g < 0.0) return 1.0; g = sqrt(g);
      float a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b);
    }
    vec2 slope = vec2(0.0); float rough2 = 0.0004;
    ` + sh.fragmentShader.replace('#include <normal_fragment_maps>', `
      float away = length(cameraPosition - vAt);
      float gust = 0.55 + 0.9 * smoothstep(0.35, 0.65, wn2(vChannel * 0.021 - vec2(uTime * 0.012, 0.0)) * 3.0 - 2.05 + 0.0);
      for (int i = 0; i < ${ripples.length}; i++) {
        float ph = dot(uRipple[i].xy, vChannel) + uRipple[i].w;
        float seen = 1.0 - smoothstep(0.7, 2.4, length(fwidth(uRipple[i].xy * vChannel)));   // finer than a pixel: it becomes roughness
        slope += gust * seen * uRipple[i].z * cos(ph) * normalize(uRipple[i].xy);
        rough2 += (1.0 - seen * seen) * 0.5 * uRipple[i].z * uRipple[i].z * gust * gust;
      }
      // Marks of the turbulence below, carried at the speed of their own lane: fast in the middle, slow at the banks.
      float u = speedOver(vAcross), grain = uTime / 5.0 + wn2(vChannel * 0.05);
      for (int i = 0; i < 2; i++) {
        float age = fract(grain + 0.5 * float(i)), w = 1.0 - abs(2.0 * age - 1.0);
        vec2 p = vChannel - vec2(u * (age - 0.5) * 5.0, 0.0) + 7.3 * float(i) + 3.1 * floor(grain + 0.5 * float(i));
        float near = 1.0 - smoothstep(18.0, 90.0, away);
        slope += w * uStir * (0.12 * tilt(mat2(0.8, 0.6, -0.6, 0.8) * p / 7.0) + 0.45 * near * tilt(mat2(0.6, 0.8, -0.8, 0.6) * p / 2.3));
        rough2 += w * (1.0 - near) * 0.02 * uStir * uStir;
      }
      for (int i = 0; i < ${RINGS.length}; i++) {
        float age = uRing[i].z;
        if (age < 0.0) continue;
        vec2 off = vChannel - uRing[i].xy; float r = length(off) + 0.02;
        float ka = 9.81 * age * age / (4.0 * r * r) * ${STONE.toFixed(2)}, ph = 9.81 * age * age / (4.0 * r);
        float seen = 1.0 - smoothstep(0.8, 2.6, fwidth(ph));
        slope -= seen * 1.1 * ka * exp(1.0 - ka) * cos(ph) * exp(-age * 0.45) / (1.0 + 0.5 * r) * off / r;
      }
      vec3 wNormal = normalize(vec3(-slope.x, 1.0, -slope.y)), wView = normalize(cameraPosition - vAt);
      normal = normalize((viewMatrix * vec4(wNormal, 0.0)).xyz);`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = 0.1;')
    .replace('#include <lights_physical_fragment>', 'roughnessFactor = pow(rough2, 0.25);\n#include <lights_physical_fragment>\n  material.specularColor = vec3(0.02);')
    .replace('#include <opaque_fragment>', `
      if (cameraPosition.y > vAt.y) {
        // The slope that faces away from the eye is hidden behind its own ripple.
        float cosV = max(dot(wNormal, wView), 0.02), F = 0.0; vec3 seen = vec3(0.0);
        float spread = sqrt(rough2), tot = 0.0; vec2 toEye = normalize(wView.xz + 1e-5);
        for (int i = -2; i <= 2; i++) {                // facets too small to draw smear the image towards the eye
          float k = 0.75 * float(i), w = exp(-0.5 * k * k); vec3 n = normalize(wNormal + vec3(toEye.x, 0.0, toEye.y) * k * spread);
          float c = dot(n, wView); w *= max(c, 0.0); if (w <= 0.0) continue;
          vec3 R = reflect(-wView, n); R.y = max(abs(R.y), 0.004);
          
          float side = (uHalf - sign(R.z) * vChannel.y) / max(abs(R.z), 1e-3);         // the ray meets the bank, or passes over it
          float reach = side > 0.0 && R.y * side < uBankTop ? side : max(side, 25.0);
          vec4 q = uMirrorAt * vec4(vAt + R * reach, 1.0); vec2 at = q.xy / q.w * 0.5 + 0.5;
          float f = fresnel(c, 1.333), edge = q.w > 0.0 ? smoothstep(0.0, 0.03, min(at.y, 1.0 - at.y)) : 0.0; at.x = clamp(at.x, 0.004, 0.996);
          vec3 image = mix(skyLight(R), textureLod(uMirror, at, log2(1.0 + spread * uMirrorSize.y * 0.45)).rgb, edge);
          seen += w * f * image; F += w * f; tot += w;
        }
        if (tot > 0.0) { seen /= tot; F /= tot; }
        // Bent ray down to the bed (Snell).
        vec3 T = refract(-wView, wNormal, 1.0 / 1.333); float lat = vChannel.y, deep = max(uLevel - bedUnder(lat), 0.0), run = -T.z / T.y;
        for (int i = 0; i < 4; i++) deep = 0.5 * deep + 0.5 * max(uLevel - bedUnder(lat + run * deep), 0.0);
        vec3 through = exp(-uKd * deep * (1.0 + 1.0 / max(-T.y, 0.3))); float clear = (1.0 - F) * dot(through, vec3(0.3, 0.6, 0.1));
        vec3 body = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) * (1.0 - through) * (1.0 - F);
        diffuseColor.a = max(1.0 - clear, 0.02);
        outgoingLight = (body + seen + reflectedLight.directSpecular) / diffuseColor.a;
      } else {                                         // from below: the sky within Snell's window, a mirror outside it
        vec3 d = -wView, n = -wNormal; float c = dot(wView, n), k = 1.0 - 1.777 * (1.0 - c * c); vec3 up = uMurk * 0.8;
        if (k > 0.0) { float ct = sqrt(k), f = fresnel(ct, 1.333); up = mix(skyLight(normalize(1.333 * d + (1.333 * c - ct) * n)), up, f); }
        outgoingLight = up; diffuseColor.a = 1.0;
      }
      #include <opaque_fragment>`);
};
const waterFaceMat = new THREE.MeshPhysicalMaterial({
  color: 0xffffff, transparent: true, opacity: 0.86, roughness: 0.12, side: THREE.DoubleSide, depthWrite: false,
});
const water = add(new THREE.BufferGeometry(), waterMat, true, false); water.userData.part = 'water';
const silt = add(new THREE.BufferGeometry(), M.silt); silt.userData.part = 'silt';
const cut = new THREE.Group(); scene.add(cut);
const cutMesh = (g, m, part) => { const o = new THREE.Mesh(g, m); o.userData.part = part; cut.add(o); return o; };
const waterFace = cutMesh(new THREE.BufferGeometry(), waterFaceMat, 'water');
const siltFace = cutMesh(new THREE.BufferGeometry(), M.silt, 'silt');
const earthFace = cutMesh(face(C.face.y, C.face.top, C.face.bot, 2.5), M.strata, 'earth'); earthFace.receiveShadow = true;
const cutLine = (lat, z, color, dashed) => {
  const g = new THREE.BufferGeometry().setFromPoints(lat.map((y, j) => new THREE.Vector3(...world(-0.02, y, z[j]))));
  const l = new THREE.Line(g, dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.3, gapSize: 0.18 })
    : new THREE.LineBasicMaterial({ color }));
  if (dashed) l.computeLineDistances();
  cut.add(l); return l;
};
const bedLine = cutLine(C.inner.y, C.inner.z, LINING ? LINING.edge : 0x3b2a1a, false);
{ const x = model.half(C.D); cutLine([-x, x], [C.D, C.D], 0xffffff, true); }   // design water level

function swap(mesh, geometry) { mesh.geometry.dispose(); mesh.geometry = geometry; }
function cutArea(lo, hi, k) {     // filled part of the section between two levels
  const ys = Array.from({ length: k }, (_, i) => lo + (hi - lo) * i / (k - 1));
  if (lo < 0 && hi > 0) ys.push(0, 1e-4);              // the foot of the side slope, where a scoured bed drops
  ys.sort((a, b) => a - b); k = ys.length;
  const xs = ys.map(model.half);
  return face([...xs.map((v) => -v).reverse(), ...xs], new Array(2 * k).fill(hi), [...ys.slice().reverse(), ...ys], 1);
}
// Water surface as one row of vertices per chainage, so a gate wave can run along it.
const flow = P.makeCanalFlow({ model, S: C.S, length: L, maxDepth: 3 * BANK });
const ROWS = 160, ACROSS = [-1, -0.5, 0, 0.5, 1], WAVE_SPEEDUP = 30, GROW = 2.3;
const rowS = Array.from({ length: ROWS + 1 }, (_, i) => FAR * Math.pow(i / ROWS, GROW));   // finer near the cut
const rowZ = new Float64Array(rowS.length).fill(-1);
{
  const idx = [], m = ACROSS.length, n = rowS.length * m, up = new Float32Array(n * 3);
  for (let i = 0; i < ROWS; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  for (let i = 0; i < n; i++) up[3 * i + 1] = 1;
  const g = water.geometry; g.setIndex(idx);
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(up, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  water.frustumCulled = false;
}

// Bed scour. dug is the run of static/scour.js in use; digs is the depth drawn now, one value per chainage row.
let dug = null;
const digs = new Float64Array(rowS.length), falls = new Float64Array(rowS.length);
const rowOf = (arr, s) => { const x = ROWS * Math.pow(Math.max(0, Math.min(1, s / FAR)), 1 / GROW), i = Math.min(ROWS - 1, Math.floor(x)); return arr[i] + (arr[i + 1] - arr[i]) * (x - i); };
const digAt = (s) => (EARTH ? rowOf(digs, s) : 0), fallAt = (s) => (EARTH ? rowOf(falls, s) : 0);
// Depth across the bed, middle to foot, one row per chainage (scour.js makes the shape); the bed mesh mirrors it.
const FOOT = Array.from({ length: NODES + 1 }, (_, i) => TOE * Math.sin(Math.PI / 2 * i / NODES)), SPAN = 2 * NODES + 1;
const pit = rowS.map(() => new Float64Array(NODES + 1));
const acrossAt = (s, j) => { const x = ROWS * Math.pow(Math.max(0, Math.min(1, s / FAR)), 1 / GROW), i = Math.min(ROWS - 1, Math.floor(x)); return pit[i][j] + (pit[i + 1][j] - pit[i][j]) * (x - i); };
const digLat = (s, lat) => {                            // depth of scour at a point of the bed
  const a = Math.abs(lat); if (!EARTH || a >= TOE) return 0;
  const x = NODES * Math.asin(a / TOE) * 2 / Math.PI, j = Math.min(NODES - 1, Math.floor(x)); return acrossAt(s, j) + (acrossAt(s, j + 1) - acrossAt(s, j)) * (x - j);
};
const bed = EARTH ? add(new THREE.BufferGeometry(), M.soil) : null, bars = new THREE.Group(); scene.add(bars);
let dugLine = null;
if (EARTH) {
  bed.userData.part = 'bed'; bed.frustumCulled = false; bed.castShadow = false;
  const m = SPAN, n = rowS.length * m, idx = [];
  for (let i = 0; i < ROWS; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  bed.geometry.setIndex(idx);
  for (const [name, size] of [['position', 3], ['uv', 2]]) bed.geometry.setAttribute(name, new THREE.BufferAttribute(new Float32Array(n * size), size));
  drawBed();
  // Bed bars, Garg Art. 13.16 (p. 717): blocks 1.0 x 1.2 m and 1.5 m deep, top flush with the design bed, about 200 m apart.
  const stuff = new THREE.MeshStandardMaterial({ color: 0xe6e2d6, roughness: 0.85 });
  for (const s of [0.57, 200, 400, 600]) {
    const block = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5 * VE, 1.0), stuff), at = world(s, 0, -0.75);
    block.position.set(...at); block.receiveShadow = block.castShadow = true; block.userData.part = 'bar'; bars.add(block);
  }
  for (const b of bars.children) b.visible = false;
  dugLine = cutLine([-TOE, TOE], [0, 0], 0xffd27a, true); dugLine.visible = false;
}
function drawBed() {
  const { position, uv } = bed.geometry.attributes, m = SPAN;
  rowS.forEach((s, i) => {
    pit[i].set(dug ? dug.across.at(digs[i]) : pit[i].map((v) => (digs[i] > 5e-4 ? v : 0)));
    for (let j = 0; j < m; j++) { const c = Math.abs(j - NODES), lat = Math.sign(j - NODES) * FOOT[c]; position.setXYZ(i * m + j, ...world(s, lat, -pit[i][c])); uv.setXY(i * m + j, s / 4, lat / 4); }
  });
  position.needsUpdate = uv.needsUpdate = true; bed.geometry.computeVertexNormals();
}
function dig(k) {                                       // towards the month asked for
  if (!EARTH) return false;
  let moved = false;
  rowS.forEach((s, i) => {
    const to = dug ? along(dug.run, dug.shot, s) : 0, drop = dug ? to - along(dug.run, dug.shot, s, 'depth') + dug.h : 0;
    if (Math.abs(to - digs[i]) > 5e-4) { digs[i] += (to - digs[i]) * k; moved = true; }
    if (Math.abs(drop - falls[i]) > 5e-4) falls[i] += (drop - falls[i]) * k;
  });
  dugLine.visible = !!dug && digs[0] > 0.004; for (const b of bars.children) b.visible = dugLine.visible;
  if (!moved) return false;
  drawBed(); redrawShadows();
  // The cut face follows the bed.
  const lats = Array.from({ length: SPAN }, (_, j) => Math.sign(j - NODES) * FOOT[Math.abs(j - NODES)]), deep = lats.map((_, j) => -pit[0][Math.abs(j - NODES)]);
  const y = C.face.y.slice(), top = C.face.top.slice(), bot = C.face.bot.slice(), at = y.findIndex((v, j) => Math.abs(v + TOE) < 1e-6 && Math.abs(top[j]) < 1e-6) + 1;
  y.splice(at, 0, ...lats); top.splice(at, 0, ...deep); bot.splice(at, 0, ...lats.map(() => bot[0]));
  swap(earthFace, face(y, top, bot, 2.5));
  const h = C.inner.y.length / 2, ly = C.inner.y.slice(), lz = C.inner.z.slice(); ly.splice(h, 0, ...lats); lz.splice(h, 0, ...deep);
  bedLine.geometry.dispose(); bedLine.geometry = new THREE.BufferGeometry().setFromPoints(ly.map((v, j) => new THREE.Vector3(...world(-0.02, v, lz[j]))));
  return true;
}
const surfaceAt = (wl) => (wl > BANK ? BANK + 0.06 : wl);          // flood water spreads over the bank top
function drawSurface(k) {
  let moved = false;
  rowS.forEach((s, i) => {
    const target = flow.levelAt(s) - falls[i], next = rowZ[i] < 0 ? target : rowZ[i] + (target - rowZ[i]) * k;
    if (Math.abs(next - rowZ[i]) > 1e-5) { rowZ[i] = next; moved = true; }
  });
  if (!moved) return;
  const { position, uv } = water.geometry.attributes, m = ACROSS.length;
  rowS.forEach((s, i) => {
    const z = surfaceAt(rowZ[i]), half = rowZ[i] > BANK ? C.far : model.half(z);
    ACROSS.forEach((f, j) => { position.setXYZ(i * m + j, ...world(s, f * half, z)); uv.setXY(i * m + j, s / 6, f * half / 6); });
  });
  position.needsUpdate = uv.needsUpdate = true;
}
const levelHere = (s) => {                                          // level as drawn
  const x = ROWS * Math.pow(Math.max(0, Math.min(1, s / FAR)), 1 / GROW), i = Math.min(ROWS - 1, Math.floor(x));
  return rowZ[i] + (rowZ[i + 1] - rowZ[i]) * (x - i);
};

// Velocity over the section (log law), and its colours on the cut face.
let field = null, fieldFor = null;
const fieldMesh = cutMesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }), 'water');
fieldMesh.visible = false; fieldMesh.position.x = -0.015;
const RAMP = [0x0e3b47, 0x177e8f, 0x5fb3bd, 0xf2ead2].map((c) => new THREE.Color(c));
function paintField(st, wl) {
  const pos = [], col = [], idx = [], nx = 40, nz = 16, c = new THREE.Color(), top = Math.min(wl, BANK);
  const pitted = EARTH && digAt(0) > 5e-4, wide = model.half(top);          // over a scoured bed: columns down to the bed
  for (let j = 0; j <= nz; j++) {
    const level = st.silt + (top - st.silt) * j / nz, half = model.half(level);
    for (let i = 0; i <= nx; i++) {
      const lat = (pitted ? wide : half) * (2 * i / nx - 1), low = pitted ? bedAt(lat) - digLat(0, lat) : 0, z = pitted ? low + (top - low) * j / nz : level, t = 3 * clamp01(field.u(lat, z) / field.max), a = Math.min(2, Math.floor(t));
      pos.push(...world(0, lat, z)); film.undo(c.lerpColors(RAMP[a], RAMP[a + 1], t - a)); col.push(c.r, c.g, c.b);
      if (j < nz && i < nx) { const q = j * (nx + 1) + i; idx.push(q, q + 1, q + nx + 1, q + 1, q + nx + 2, q + nx + 1); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setIndex(idx);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  swap(fieldMesh, g);
}
let showField = false;
const legend = document.getElementById('legend');
function updateField(st) {
  if ((!fieldFor || st !== fieldFor.of) && Number.isFinite(st.wl)) {
    // Over a scoured bed: the same discharge in deeper water at the head, by continuity and Manning.
    const e = dug ? along(dug.run, dug.shot, 0) : 0, wl = st.wl - (dug ? e - along(dug.run, dug.shot, 0, 'depth') + dug.h : 0), deeper = dug ? along(dug.run, dug.shot, 0, 'depth') / dug.h : 1;
    const d = dug ? dug.across.at(e) : null, dugModel = !d || d[0] < 5e-4 ? model : { half: (y) => {      // the section with its scoured bed
      if (y >= 0) return model.half(y);
      let j = 0; while (j < NODES && d[j + 1] > -y) j++;
      return j >= NODES ? TOE : FOOT[j] + (FOOT[j + 1] - FOOT[j]) * clamp01((d[j] + y) / Math.max(1e-9, d[j] - d[j + 1]));
    } };
    fieldFor = { ...st, wl, silt: st.silt - (d ? d[0] : 0), V: st.V / deeper, deeper, of: st };
    field = P.velocityField(dugModel, { wl, silt: fieldFor.silt, V: fieldFor.V, R: st.R * deeper, S: C.S * Math.pow(deeper, -10 / 3) });
    if (showField) paintField(fieldFor, wl);
    document.getElementById('legend-max').textContent = `${field.max.toFixed(2)} m/s`;
  }
  fieldMesh.visible = showField && !!field; legend.style.display = showField && cut.visible ? 'block' : 'none';
}
// Local velocity: the section's log law, scaled by how fast the gate wave has the water moving there.
const currentAt = (s, lat, z) => (field ? field.u(lat, z) * Math.max(0, flow.velocityAt(s)) / fieldFor.of.V * fieldFor.deeper / (dug ? along(dug.run, dug.shot, s, 'depth') / dug.h : 1) : 0);
const surfaceSpeed = (s, lat) => currentAt(s, lat, Math.min(levelHere(s), fieldFor ? fieldFor.wl : 0));

const shown = { silt: -1, wl: -1, muddy: 0 };
const floorAt = (s) => (shown.silt > 0.002 ? shown.silt : -digLat(s, 0));             // level of the bed in the middle
function drawLevels(s, wl, dugNow) {
  if (Math.abs(s - shown.silt) > 5e-4) {
    silt.visible = siltFace.visible = s > 0.002;
    if (silt.visible) {
      const x = model.half(s);
      redrawShadows(); swap(silt, strip([-x, x], [s, s], 3, 3)); swap(siltFace, cutArea(0, s, 16));
    }
  }
  if (dugNow || Math.abs(wl - shown.wl) > 5e-4 || Math.abs(s - shown.silt) > 5e-4) {
    const top = Math.max(s + 0.001, Math.min(wl, BANK));
    if (s > 0.002 || digAt(0) < 5e-4) swap(waterFace, cutArea(s, top, 24));
    else {
      const side = Array.from({ length: 12 }, (_, i) => top * i / 11), lat = [...FOOT.slice(0, -1), ...side.map(model.half)], low = [...pit[0].slice(0, -1)].map((v) => -v).concat(side);
      const both = [...lat.slice(1).map((v) => -v).reverse(), ...lat], under = [...low.slice(1).reverse(), ...low];
      swap(waterFace, face(both, both.map(() => top), under, 1));
    }
  }
  const was = shown.silt; shown.silt = s;
  if (dugNow || Math.abs(s - was) > 5e-4) traceBed(s);
  shown.wl = wl;
}

// Leaves and foam carried on the surface: fastest in mid-channel, slow along the banks.
function leafShape() {
  const o = new THREE.Shape(); o.moveTo(-0.05, 0); o.quadraticCurveTo(0, 0.034, 0.05, 0); o.quadraticCurveTo(0, -0.034, -0.05, 0);
  return new THREE.ShapeGeometry(o, 8).rotateX(-Math.PI / 2);
}
const DRIFT = 220, driftMesh = new THREE.InstancedMesh(leafShape(),
  new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide }), DRIFT);
const drift = Array.from({ length: DRIFT }, (_, i) => {
  const leaf = i % 3 === 0;
  driftMesh.setColorAt(i, new THREE.Color(leaf ? [0x7a5a2a, 0x5c6b2c, 0x8a6a35][i % 9 / 3 | 0] : 0xd9e2dc));
  return { s: Math.random() * L0 * 1.6, f: 1.8 * Math.random() - 0.9, a: Math.random() * 6.3, k: leaf ? 1 + Math.random() : 0.4 + Math.random() * 0.5 };
});
driftMesh.frustumCulled = false; scene.add(driftMesh);
const driftObj = new THREE.Object3D();
function moveDrift(dt) {
  drift.forEach((d, i) => {
    const wl = levelHere(d.s), half = wl > BANK ? C.road[0] : model.half(wl);
    d.s = (d.s + dt * surfaceSpeed(d.s, d.f * half)) % (L0 * 1.6);
    driftObj.position.set(...world(d.s, d.f * half, surfaceAt(wl))); driftObj.position.y += 0.012;
    driftObj.rotation.y = d.a; driftObj.scale.set(d.k * 1.5, 1, d.k); driftObj.updateMatrix();
    driftMesh.setMatrixAt(i, driftObj.matrix);
  });
  driftMesh.instanceMatrix.needsUpdate = true;
}

// Silt grains in the first stretch behind the cut: they settle at their fall velocity while
// eddies lift them, and travel at the water speed of their own height. Drawn larger than life.
const GRAINS = 3600, REACH = 26, fall = C.dmm ? P.fallVelocity(C.dmm) : 0;      // no size, no grains: a lined canal
const grains = Array.from({ length: GRAINS }, () => ({ s: Math.random() * REACH, f: 1.9 * Math.random() - 0.95, z: Math.random() }));
const dot = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 14, 0, 7); x.fill();
  return new THREE.CanvasTexture(c);
})();
const grainGeo = new THREE.BufferGeometry(); grainGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(GRAINS * 3), 3));
const grainMesh = new THREE.Points(grainGeo, new THREE.PointsMaterial({ color: 0xd9a566, size: 0.03, sizeAttenuation: true, map: dot, alphaTest: 0.5 }));
grainMesh.frustumCulled = false; grainMesh.visible = !!C.dmm; scene.add(grainMesh);
let grainsReady = false;
function moveGrains(dt) {
  if (!field) return;
  if (!C.dmm) return;
  const rounds = grainsReady ? 1 : 150, h = grainsReady ? dt : 0.15; grainsReady = true;     // start from a settled cloud
  const p = grainGeo.attributes.position, flat = model.half(Math.max(0, shown.silt));
  grains.forEach((g, i) => {
    const wl = Math.min(levelHere(g.s), BANK), lat = g.f * model.half(wl), bed = Math.abs(lat) <= flat ? (shown.silt > 0.002 ? shown.silt : -digLat(g.s, lat)) : Math.max(shown.silt, bedAt(lat)), depth = Math.max(0.02, wl - bed);
    let z = g.z * depth;
    if (h > 0) for (let r = 0; r < rounds; r++) z = P.grainStep(z, depth, fall, field.uStar, h);
    g.z = z / depth;
    if (dt > 0) {
      g.s = (g.s + dt * currentAt(g.s, lat, bed + z)) % REACH;
      g.f = Math.max(-0.97, Math.min(0.97, g.f + P.gauss() * Math.sqrt(0.3 * depth * field.uStar * dt) / model.half(wl)));
    }
    p.setXYZ(i, ...world(g.s, lat, bed + z));
  });
  p.needsUpdate = true;
}

// -------------------------------------------------------------- camera ----
const camera = new THREE.PerspectiveCamera(40, W / Hh, 0.2, 5200);
const span = 2 * (C.road[1] + 6);
const controls = new OrbitControls(camera, renderer.domElement);
controls.maxPolarAngle = Math.PI * 0.49; controls.enableDamping = true;
controls.minDistance = 1.5; controls.maxDistance = span * 4;
// The page scrolls past the canal until it has been clicked.
controls.enableZoom = false;
renderer.domElement.addEventListener('pointerdown', () => { controls.enableZoom = true; });
renderer.domElement.addEventListener('pointerleave', () => { controls.enableZoom = false; });

const wide = () => Math.max(1, 1.5 / camera.aspect);       // step back on narrow screens
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const VIEWS = {
  overview: () => [V3(-span * 0.55 * wide(), span * 0.27 * wide() + BANK * VE, -span * 0.72 * wide()), V3(L0 * 0.3, C.D * VE * 0.15, 0)],
  section: () => {
    const [, y0] = centre(0);
    return [V3(-(C.road[0] * 2 + 3) * 1.15 * wide(), BANK * VE * 1.6, y0), V3(0, BANK * VE * 0.35, y0)];
  },
  bank: () => {
    const lat = (C.road[0] + C.road[1]) / 2, a = world(4, -lat, BANK), b = world(24, 0, C.D * 0.6);
    return [V3(a[0], a[1] + 1.7, a[2]), V3(...b)];
  },
  top: () => [V3(L0 * 0.35 - 0.1, span * 1.5 * wide(), centre(L0 * 0.35)[1]), V3(L0 * 0.35, 0, centre(L0 * 0.35)[1])],
};
VIEWS.under = () => {
  const wl = Math.min(levelHere(2), BANK), low = floorAt(6), z = low + 0.5 * (wl - low), a = dug ? world(9, 0.28 * TOE, z) : world(1.5, 0, z), b = dug ? world(0.6, 0, low + 0.35 * (wl - low)) : world(12, 0, z - 0.12 * (wl - low));
  return [V3(...a), V3(...b)];
};
let tween = null, glide = null, riding = false, rideS = 6;
function goTo(name) {
  riding = name === 'ride'; controls.enabled = !riding; glide?.stop();
  if (riding) { tween = null; rideS = 6; return; }
  const [p, t] = VIEWS[name]();
  if (reduced) { camera.position.copy(p); controls.target.copy(t); return; }
  tween = null;
  // Move round the canal rather than through it: distance, bearing and height each ease on the same spring.
  const t0 = controls.target.clone(), a = new THREE.Spherical().setFromVector3(camera.position.clone().sub(t0)), b = new THREE.Spherical().setFromVector3(p.clone().sub(t));
  const turn = Math.atan2(Math.sin(b.theta - a.theta), Math.cos(b.theta - a.theta)), at = new THREE.Spherical();
  glide = animate(0, 1, { type: 'spring', bounce: 0, visualDuration: 0.9, onUpdate: (k) => {
    at.set(a.radius * Math.pow(b.radius / a.radius, k), mix(a.phi, b.phi, k), a.theta + turn * k);
    controls.target.lerpVectors(t0, t, k); camera.position.setFromSpherical(at).add(controls.target);
  } });
}
{ const [p, t] = VIEWS.overview(); camera.position.copy(p); controls.target.copy(t); controls.update(); }
// Opening: the camera settles over the canal, once per visit.
let seen = false;
try { seen = !!sessionStorage.getItem('canalsmart-opened'); sessionStorage.setItem('canalsmart-opened', 1); } catch { /* storage blocked */ }
if (!reduced && !seen) {
  const [p, t] = VIEWS.overview();
  camera.position.set(p.x * 1.5, p.y * 2.1, p.z * 1.5);
  tween = { p0: camera.position.clone(), t0: t.clone(), p, t, k: 0, time: 3 };
}
controls.addEventListener('start', () => { tween = null; glide?.stop(); });

// ------------------------------------------- float test (surface velocity) ----
const RUN = { from: 6, to: 16, coef: 0.85 };       // 10 m between the poles; mean V = 0.85 x surface V
const floatGroup = new THREE.Group(); floatGroup.visible = false; scene.add(floatGroup);
const BALL = Math.max(0.16, span * 0.009);
const ball = new THREE.Mesh(new THREE.SphereGeometry(BALL, 24, 16), new THREE.MeshStandardMaterial({ color: 0xe0651a, roughness: 0.5 }));
ball.castShadow = true; floatGroup.add(ball);
const buoy = P.makeFloat(BALL);
const poles = new THREE.Group(); poles.visible = false; scene.add(poles);
for (const s of [RUN.from, RUN.to]) for (const sg of [-1, 1]) for (let i = 0; i < 6; i++) {
  const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.35, 10),
    new THREE.MeshStandardMaterial({ color: i % 2 ? 0xf4f4f0 : 0xc0271d }));
  const p = world(s, sg * (C.road[0] + 0.3), BANK); seg.position.set(p[0], p[1] + 0.175 + i * 0.35, p[2]);
  seg.castShadow = true; poles.add(seg);
}
let run = null;
// Released upstream of the first pole, so it is up to speed when the timing starts.
function dropFloat() { buoy.release(1.5, levelHere(1.5) + 1.6); run = { time: 0, done: false }; floatGroup.visible = poles.visible = true; }
function moveFloat(dt) {
  if (!run) return;
  const before = buoy.s, wl = surfaceAt(levelHere(buoy.s)), surface = wl + P.rippleHeight(ripples, buoy.s, 0);
  buoy.step(dt, surface, surfaceSpeed(buoy.s, 0));
  const [x, y, z] = world(buoy.s, 0, wl);
  floatGroup.position.set(x, y + buoy.z - wl, z);
  ball.rotation.z = -(buoy.s - 1.5) * 0.4;
  if (!run.done && buoy.s > RUN.from) {
    const enter = Math.max(before, RUN.from), leave = Math.min(buoy.s, RUN.to);
    run.time += dt * (leave - enter) / Math.max(1e-9, buoy.s - before);
    run.done = buoy.s >= RUN.to;
    panel.floatReading(run.time, leave - RUN.from, run.done, RUN, flow.velocityAt(10));
  }
  if (buoy.s > L0 * 1.5) { run = null; floatGroup.visible = false; }
}

// ------------------------------------------------------- tap to inspect ----
const ray = new THREE.Raycaster(), pin = document.getElementById('pin');
let pinAt = null, down = null;
const m2 = (v) => v.toFixed(2) + ' m';
function locate(p) {              // world point -> chainage and offset from the centreline
  let s = p.x;
  for (let i = 0; i < 6; i++) { const [, y0, nx, ny] = centre(s); s = p.x - ((p.z - y0) / ny) * nx; }
  const [, y0, , ny] = centre(s);
  return { s, lat: (p.z - y0) / ny, z: p.y / VE };
}
function bedAt(lat) {            // canal boundary level at an offset
  const a = Math.abs(lat); let lo = 0, hi = BANK;
  if (model.half(0) >= a) return 0;
  for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (model.half(mid) < a) lo = mid; else hi = mid; }
  return hi;
}
function describe(part, lat, z) {
  const st = panel.current(), off = `${m2(Math.abs(lat))} from centre`, bed = bedAt(lat) - digLat(0, lat), top = Math.max(bed, st.silt || -1e3);
  switch (part) {
    case 'water':
      if (st.overtopping && Math.abs(lat) > C.road[0]) return ['Flood water', 'Canal has spilled over its bank'];
      return [`${currentAt(0, lat, Math.min(z, fieldFor ? fieldFor.wl : z)).toFixed(2)} m/s here`, `Water depth ${m2(Math.max(0, levelHere(0) - top))}, ${off}`];
    case 'silt': return [`Silt ${(100 * Math.max(0, st.silt - bed)).toFixed(0)} cm thick`, off];
    case 'canal': return [LINING ? LINING.name : 'Earth side slope', `${m2(z)} above bed, ${off}`];
    case 'bed': return digLat(pinAt ? pinAt.s : 0, lat) > 0.004 ? [`Bed scoured ${(100 * digLat(pinAt ? pinAt.s : 0, lat)).toFixed(0)} cm here`, `Below the design bed level, ${off}`] : ['Canal bed', `At the design bed level, ${off}`];
    case 'bar': return ['Bed bar', 'Its top marks the design bed level'];
    case 'road': return ['Service road', `Bank top ${m2(BANK)} above bed`];
    case 'earth': return ['Soil below the canal', z >= 0 ? `${m2(z)} above bed level` : `${m2(-z)} below bed level`];
    default: return ['Natural ground', `${m2(C.ground)} above canal bed`];
  }
}
renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
  const r = renderer.domElement.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(2 * (e.clientX - r.left) / r.width - 1, 1 - 2 * (e.clientY - r.top) / r.height), camera);
  const hit = ray.intersectObjects(scene.children, true)
    .find((h) => h.object.userData.part && h.object.visible && (cut.visible || h.object.parent !== cut));
  if (!hit) { pinAt = null; return; }
  const { s, lat, z } = locate(hit.point);
  if (hit.object === water && !reduced) dropStone(s, lat);
  pinAt = { point: hit.point.clone(), part: hit.object.userData.part, s, lat, z };
  if (!reduced) animate(pin.children, { opacity: [0, 1], scale: [0.8, 1] }, { type: 'spring', bounce: 0.35, visualDuration: 0.25 });
});
const project = (v) => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * host.clientWidth, y: (1 - p.y) / 2 * host.clientHeight, ok: p.z < 1 }; };
function place(el, v, show) {
  const p = show ? project(v) : null;
  const ok = p && p.ok && p.x > 0 && p.x < host.clientWidth && p.y > 0 && p.y < host.clientHeight;
  el.style.display = ok ? 'block' : 'none';
  if (ok) el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
}
const tagWl = document.getElementById('tag-wl'), tagFsl = document.getElementById('tag-fsl'), tagSilt = document.getElementById('tag-silt'), tagBar = document.getElementById('tag-bar'), tagDug = document.getElementById('tag-dug');

// ---------------------------------------------------------------- loop ----
const panel = initPanel({
  C, model, goTo, dropFloat,
  setField: (on) => { showField = on; if (on && field) paintField(fieldFor, fieldFor.wl); },
  setCutaway: (on) => { cut.visible = on; },
});

// Grips on the cut face: pull the water or the silt to a level and the canal answers.
const handles = initHandles({
  host, reduced, model, top: BANK * 1.12, maxSilt: C.D * 0.7,
  screen: (lat, z) => project(new THREE.Vector3(...world(-0.05, lat, z))),
  set: panel.set, state: () => panel.current(),
});

const waveNote = document.getElementById('wave');
let waveTime = 0;

function step(dt) {
  if (!reduced) wind.value += dt;
  const st = panel.tick(dt);
  // Silt and roughness settle the water at once; a change at the gate runs down the canal as a wave.
  const k = reduced ? 1 : 1 - Math.exp(-dt * 9), first = shown.wl < 0;
  flow.setBed(st.silt, st.n);
  flow.setGate(st.Q, first || reduced);
  if (flow.isSettled()) { waveTime = 0; waveNote.style.display = 'none'; } else {
    flow.step(dt * WAVE_SPEEDUP); waveTime += dt * WAVE_SPEEDUP;
    waveNote.style.display = 'block';
    waveNote.textContent = `Gate wave: ${Math.floor(waveTime / 60)} min ${Math.floor(waveTime % 60)} s, shown ${WAVE_SPEEDUP}× faster`;
  }
  dug = st.scour || null; const dugNow = dig(k);
  drawSurface(k); updateField(st);
  const here = levelHere(0);
  drawLevels(first ? st.silt : shown.silt + (st.silt - shown.silt) * k, here, dugNow);
  const muddy = st.v0ratio === null ? 0 : clamp01((1 - st.v0ratio) / 0.25);
  shown.muddy += (muddy - shown.muddy) * k;
  setWater(here);

  const live = reduced ? 0 : dt, mid = field ? surfaceSpeed(8, 0) : 0;
  water3d.uTime.value += live; if (field) carry();
  P.advanceRipples(ripples, live, Math.max(0.05, here - floorAt(0)), mid);
  ripples.forEach((r, i) => water3d.uRipple.value[i].set(r.kx, r.ky, r.slope, r.phase));
  if (field) { moveDrift(live); moveGrains(live); moveFloat(dt); }
  for (const g of RINGS) if (g.z >= 0) { g.x += live * surfaceSpeed(Math.max(0, g.x), g.y); g.z = g.z > 9 ? -1 : g.z + dt; }
  if (riding) {
    rideS += dt * surfaceSpeed(rideS, 0);              // carried at the real surface speed
    if (rideS > L0 * 2.5) rideS = 6;
    const a = world(rideS, 0, surfaceAt(levelHere(rideS))), b = world(rideS + 14, 0, surfaceAt(levelHere(rideS + 14)));
    camera.position.set(a[0], a[1] + 1.3, a[2]); controls.target.set(b[0], b[1] + 0.6, b[2]); camera.lookAt(controls.target);
  } else {
    if (tween) {
      tween.k = Math.min(1, tween.k + dt / (tween.time || 0.9));
      const e = 1 - Math.pow(1 - tween.k, 3);
      camera.position.lerpVectors(tween.p0, tween.p, e); controls.target.lerpVectors(tween.t0, tween.t, e);
      if (tween.k >= 1) tween = null;
    }
    controls.update();
  }
  camera.updateMatrixWorld();
  if (floatGroup.visible) redrawShadows();
  {   // below the surface, light fades within a few metres
    const c = camera.position, spot = locate(c), under = c.x > 0 && spot.z < levelHere(c.x) && spot.z > bedAt(spot.lat) - 0.01 - digLat(c.x, spot.lat) && Math.abs(spot.lat) < model.half(BANK);
if (under) { scene.fog.color.copy(murk); scene.fog.density = 0.055 * optics.kd[1]; }     // shown clearer than life, or the canal could not be seen
    else { scene.fog.color.copy(HAZE); scene.fog.density = EXTINCTION; }
    sky.visible = !under; submerged = under;
  }
  if (pinAt) {
    const [a, b] = describe(pinAt.part, pinAt.lat, pinAt.z);
    pin.firstElementChild.textContent = a; pin.lastElementChild.textContent = b;
  }
  place(pin, pinAt ? pinAt.point : null, !!pinAt);
  const front = cut.visible && camera.position.x < 0 && !riding;
  const at = (lat, z) => new THREE.Vector3(...world(-0.05, lat, z));
  tagWl.firstElementChild.textContent = here > BANK ? 'Over the bank' : dug && digAt(0) > 0.004 ? `Water ${m2(here + digLat(0, 0))} deep` : `Water ${m2(here)}`;
  tagSilt.textContent = `Silt ${(st.silt * 100).toFixed(0)} cm`;
  handles.update(front, Math.min(here, BANK), shown.silt);
  place(tagWl, at(0, Math.min(shown.wl, BANK)), front);
  const pa = project(at(0, Math.min(here, BANK))), pb = project(at(model.half(C.D), C.D)), roomy = Math.abs(pa.x - pb.x) > 100 || Math.abs(pa.y - pb.y) > 18;   // tags must not overlap
  place(tagFsl, at(model.half(C.D), C.D), front && Math.abs(here - C.D) > 0.04 * C.D && roomy);
  if (EARTH) { tagBar.textContent = 'Design bed level'; tagDug.textContent = `Scour ${(100 * digLat(0, 0.18 * TOE)).toFixed(0)} cm`; }
  const seeDug = front && EARTH && !!dug && digAt(0) > 0.05 * C.D;
  place(tagBar, at(-TOE, 0), seeDug); place(tagDug, at(0.18 * TOE, -digLat(0, 0.18 * TOE)), seeDug);
  place(tagSilt, at(0, shown.silt / 2), front && st.silt >= 0.04 * C.D);
}

let submerged = false;
function draw3d() {
  if (shadowsFor > 0) { renderer.shadowMap.needsUpdate = true; shadowsFor--; }
  if (!submerged) {                                    // the canal as the water mirrors it; grass is too small to matter there
    const hidden = [water, cut, driftMesh, grainMesh, plants.children[1]], was = hidden.map((o) => o.visible);
    hidden.forEach((o) => { o.visible = false; });
    mirror.render(renderer, scene, camera, wet.value);
    hidden.forEach((o, i) => { o.visible = was[i]; });
  }
  film.render(scene, camera);
}
// Slow graphics get fewer pixels rather than fewer frames.
let slow = 0, frames = -60;                          // the first second is loading, not drawing
function pace(dt) {
  if (++frames <= 0) return;
  slow += dt; if (frames < 45) return;
  const mean = slow / frames; slow = 0; frames = 0;
  if (mean > 0.042 && renderer.getPixelRatio() > 0.75) { renderer.setPixelRatio(Math.max(0.75, renderer.getPixelRatio() * 0.75)); film.resize(); mirror.resize(renderer); }
}

new ResizeObserver(() => {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h); film.resize(); mirror.resize(renderer); camera.aspect = w / h; camera.updateProjectionMatrix();
}).observe(host);

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now;
  if (!window.CANAL_HOLD && host.clientWidth) { step(dt); draw3d(); pace(dt); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
window.CANAL_STEP = (dt, draw = true) => { step(dt); if (draw) draw3d(); };   // lets tests advance the clock
