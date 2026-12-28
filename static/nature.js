// Sky, haze, trees and grass around the canal. Photographs and plant scans are from Poly Haven (CC0).
// The trees are pictures of scanned trees taken from 8 sides and from above under this scene's sun; they turn with the camera.
import * as THREE from 'three';

export const SUN = new THREE.Vector3(-0.8 * Math.cos(0.83), Math.sin(0.83), 0.6 * Math.cos(0.83));   // where the photographed sun stands
export const HAZE = new THREE.Color().setRGB(0.62, 0.70, 0.82);
const VISIBILITY = 6000;                             // m, a clear but hazy day
export const EXTINCTION = 3.912 / VISIBILITY;        // Koschmieder

// Distance fades as exp(-extinction x distance), in light and not in screen colour.
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  gl_FragColor.rgb = mix(fogColor, gl_FragColor.rgb, exp(-fogDensity * vFogDepth));
#endif`;

export const SKY_GLSL = `
  uniform sampler2D uSky; uniform vec3 uHaze;
  vec3 skyLight(vec3 d) {
    float up = asin(clamp(d.y, -1.0, 1.0));
    vec2 at = vec2(atan(d.z, d.x) / 6.2831853 + ${(0.59509 - Math.atan2(SUN.z, SUN.x) / (2 * Math.PI)).toFixed(5)}, 1.0 - (1.5707963 - max(up, -0.08)) / 1.67552);
    vec3 c = textureLod(uSky, at, 0.0).rgb;
    return mix(4.0 * c * c, uHaze, exp(-max(up, 0.0) * 22.0));
  }`;

const load = (name) => new THREE.TextureLoader().loadAsync(new URL(`app/static/textures/${name}.webp`, document.baseURI).href);
const quiet = () => { /* taps pass through plants */ };

export function makeSky() {
  const plain = new THREE.DataTexture(new Uint8Array([84, 90, 102, 255, 78, 96, 122, 255]), 1, 2);       // until the photograph arrives
  plain.magFilter = THREE.LinearFilter; plain.needsUpdate = true;
  const uniforms = { uSky: { value: plain }, uHaze: { value: HAZE } };
  const dome = (ground) => new THREE.Mesh(new THREE.SphereGeometry(4500, 48, 32), new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vDir; ${SKY_GLSL}
      void main() { vec3 d = normalize(vDir), c = skyLight(d);
        ${ground ? 'c = mix(c, vec3(0.13, 0.13, 0.07), smoothstep(0.0, -0.08, d.y));' : ''}
        gl_FragColor = vec4(c, 1.0); }`,
  }));
  const sky = dome(false); sky.renderOrder = -2; sky.raycast = quiet;
  const around = new THREE.Scene(); around.add(dome(true));       // what lights the land: sky above, fields below
  const ready = load('sky').then((t) => {
    t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
    uniforms.uSky.value = t;
  }).catch(() => { /* plain sky stays */ });
  return { sky, around, uniforms, ready };
}

function quads(planes) {                              // unit quads standing on the ground, crossing at the root
  const pos = [], uv = [], up = [], idx = [];
  for (let p = 0; p < planes; p++) {
    const a = p * Math.PI / planes, c = Math.cos(a), s = Math.sin(a);
    for (const [x, y] of [[-1, 0], [1, 0], [1, 2], [-1, 2]]) { pos.push(x * c, y, x * s); uv.push((x + 1) / 2, y / 2); up.push(0, 1, 0); }
    const o = 4 * p; idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new THREE.BufferGeometry(); g.setIndex(idx);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(up, 3));
  return g;
}

// list: { x, y, z, size (height in m), wide (against the scan), lean, kind (0 to 2), tint }
const KIND = [{ half: 2.647, high: 4.53 }, { half: 3.634, high: 4.53 }, { half: 4.798, high: 5.0 }];
export function makeTrees(list, done) {
  const group = new THREE.Group();
  load('trees').then((map) => {
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const tile = new Float32Array(list.length), geo = quads(1), n = list.length;
    const mat = new THREE.MeshBasicMaterial({ map, alphaTest: 0.4, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = 'attribute float kind; varying vec2 vTile; varying float vView; flat varying float vKind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
        vec3 root = instanceMatrix[3].xyz; vec2 to = cameraPosition.xz - root.xz; float far0 = max(length(to), 1e-3); to /= far0;
        vec3 transformed = vec3(to.y * position.x, position.y, -to.x * position.x);     // turned to face the camera
        if (cameraPosition.y - root.y > 1.6 * far0) transformed *= 0.0;                  // from high up the crowns are shown instead
        vTile = uv; vKind = kind; vView = atan(to.y, to.x) / 0.78539816;`);
      sh.fragmentShader = 'varying vec2 vTile; varying float vView; flat varying float vKind;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
        vec2 cell = clamp(vTile, 0.01, 0.99) / vec2(8.0, 4.0); float v0 = floor(vView), f = smoothstep(0.35, 0.65, vView - v0);
        vec2 row = vec2(0.0, (3.0 - vKind) / 4.0), dx = dFdx(vTile) / vec2(8.0, 4.0), dy = dFdy(vTile) / vec2(8.0, 4.0);
        vec4 seen = mix(textureGrad(map, cell + row + vec2(mod(v0, 8.0) / 8.0, 0.0), dx, dy), textureGrad(map, cell + row + vec2(mod(v0 + 1.0, 8.0) / 8.0, 0.0), dx, dy), f);
        seen.a *= 1.0 + 0.35 * log2(1.0 + 512.0 * length(dx));                          // keep far crowns full
        diffuseColor *= seen;`);
    };
    // Seen from high above: the picture taken from there, lying at crown height.
    const flat = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ map, alphaTest: 0.4 }), n);
    flat.material.onBeforeCompile = (sh) => {
      sh.vertexShader = 'attribute float kind;\n' + sh.vertexShader.replace('#include <uv_vertex>', 'vMapUv = (clamp(uv, 0.01, 0.99) + vec2(kind, 0.0)) / vec2(8.0, 4.0);')
        .replace('#include <begin_vertex>', `vec3 transformed = position + vec3(0.0, 1.2, 0.0); vec3 root = instanceMatrix[3].xyz;
        if (cameraPosition.y - root.y <= 1.6 * length(cameraPosition.xz - root.xz)) transformed *= 0.0;`);
    };
    // Shadows come from the picture taken from the sun's side, so they do not turn with the camera.
    const shade = new THREE.InstancedMesh(quads(1), new THREE.MeshBasicMaterial({ map, alphaTest: 0.4, side: THREE.DoubleSide, colorWrite: false, depthWrite: false }), n);
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.4, side: THREE.DoubleSide });
    depth.onBeforeCompile = (sh) => {
      sh.vertexShader = 'attribute float kind;\n' + sh.vertexShader.replace('#include <uv_vertex>', 'vMapUv = (clamp(uv, 0.01, 0.99) + vec2(3.0, 3.0 - kind)) / vec2(8.0, 4.0);');
    };
    shade.customDepthMaterial = depth; shade.castShadow = true;
    const trees = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(), c = new THREE.Color(), face = Math.atan2(SUN.x, SUN.z);
    list.forEach((t, i) => {
      const k = KIND[t.kind], s = t.size / k.high * k.half;
      o.position.set(t.x, t.y - 0.05, t.z); o.scale.set(s * t.wide, s, s * t.wide); tile[i] = t.kind;
      const bend = (m) => { m.elements[4] += t.lean * s; m.elements[6] += t.lean * 0.6 * s; return m; };      // no trunk is quite upright
      o.rotation.y = 0; o.updateMatrix(); bend(o.matrix); c.setRGB(...t.tint); for (const m of [trees, flat]) { m.setMatrixAt(i, o.matrix); m.setColorAt(i, c); }
      o.rotation.y = face; o.updateMatrix(); bend(o.matrix); shade.setMatrixAt(i, o.matrix);
    });
    for (const m of [trees, flat, shade]) {
      m.geometry.setAttribute('kind', new THREE.InstancedBufferAttribute(tile, 1)); m.frustumCulled = false; m.raycast = quiet; group.add(m);
    }
    done?.();
  }).catch(() => { /* no trees */ });
  return group;
}

// Grass and weeds: crossed pictures of scanned clumps, lit like the ground they stand on.
export function makeTufts(list, wind) {
  const group = new THREE.Group();
  load('tufts').then((map) => {
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const mat = new THREE.MeshStandardMaterial({ map, alphaTest: 0.32, side: THREE.DoubleSide, roughness: 1 });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = wind;
      sh.vertexShader = 'attribute float kind; uniform float uTime;\n' + sh.vertexShader
        .replace('#include <uv_vertex>', 'vMapUv = (clamp(uv, 0.01, 0.99) + vec2(mod(kind, 4.0), 1.0 - floor(kind / 4.0))) / vec2(4.0, 2.0);')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 root = instanceMatrix[3].xyz; float tip = position.y * position.y * 0.03;     // wind: tips lean, roots stay put
        transformed.x += tip * (sin(uTime * 1.7 + root.x * 0.35 + root.z * 0.2) + 0.4 * sin(uTime * 4.3 + root.x * 2.0));`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;');   // both faces lit from above
    };
    const mesh = new THREE.InstancedMesh(quads(2), mat, list.length), kind = new Float32Array(list.length), o = new THREE.Object3D(), c = new THREE.Color();
    list.forEach((t, i) => {
      o.position.set(t.x, t.y - 0.02, t.z); o.rotation.y = t.turn; o.scale.set(t.size, t.size * t.tall, t.size); o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix); mesh.setColorAt(i, c.setRGB(...t.tint)); kind[i] = t.kind;
    });
    mesh.geometry.setAttribute('kind', new THREE.InstancedBufferAttribute(kind, 1));
    mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.raycast = quiet; group.add(mesh);
  }).catch(() => { /* bare ground */ });
  return group;
}
