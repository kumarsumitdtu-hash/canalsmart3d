// The last step to the screen, and the mirror image that the water reflects. Both work in linear light.
import * as THREE from 'three';

const quad = (uniforms, fragmentShader) => {
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mat = new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, fragmentShader,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }' });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)); scene.children[0].frustumCulled = false;
  return { scene, cam };
};
const EXPOSURE = 0.72, [A, B, CC, D, E] = [2.51, 0.03, 2.43, 0.59, 0.14];    // film curve (Narkowicz's fit of ACES)

export function makeFilm(renderer) {
  const size = new THREE.Vector2(), half = { type: THREE.HalfFloatType, depthBuffer: false };
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  const glowA = new THREE.WebGLRenderTarget(4, 4, half), glowB = new THREE.WebGLRenderTarget(4, 4, half);
  const u = { tex: { value: target.texture }, glow: { value: glowB.texture } }, b = { tex: { value: null }, dir: { value: new THREE.Vector2() }, floorAt: { value: 0 } };
  const blur = quad(b, `varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir; uniform float floorAt;
    void main() { vec3 c = vec3(0.0); float t = 0.0;
      for (int i = -5; i <= 5; i++) { float w = exp(-float(i * i) / 10.0); c += w * max(min(texture2D(tex, vUv + float(i) * dir).rgb, 12.0) - floorAt, 0.0); t += w; }
      gl_FragColor = vec4(c / t, 1.0); }`);
  const out = quad(u, `varying vec2 vUv; uniform sampler2D tex, glow;
    void main() {
      vec3 c = (texture2D(tex, vUv).rgb + 0.10 * texture2D(glow, vUv).rgb) * ${EXPOSURE};       // a little light spreads in any lens
      c = clamp(c * (${A} * c + ${B}) / (c * (${CC} * c + ${D}) + ${E}), 0.0, 1.0);
      c = mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
      gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0, 1.0);
    }`);
  const draw = (q, to) => { renderer.setRenderTarget(to); renderer.render(q.scene, q.cam); };
  const film = {
    resize() {
      renderer.getDrawingBufferSize(size); target.setSize(size.x, size.y);
      const w = Math.max(4, size.x >> 3), h = Math.max(4, size.y >> 3); glowA.setSize(w, h); glowB.setSize(w, h);
    },
    render(scene, camera) {
      renderer.setRenderTarget(target); renderer.render(scene, camera);
      const redraw = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = false;
      b.tex.value = target.texture; b.floorAt.value = 1.6; b.dir.value.set(1.5 / glowA.width, 0); draw(blur, glowA);
      b.tex.value = glowA.texture; b.floorAt.value = 0; b.dir.value.set(0, 1.5 / glowA.height); draw(blur, glowB);
      draw(out, null); renderer.shadowMap.needsUpdate = redraw;
    },
    undo(c) {                                          // the light that comes out of the film as this colour
      const back = (y) => { const a = CC * y - A, k = D * y - B; return Math.max(0, (-k - Math.sqrt(Math.max(0, k * k - 4 * a * E * y))) / (2 * a)) / EXPOSURE; };
      return c.setRGB(back(c.r), back(c.g), back(c.b));
    },
  };
  film.resize(); return film;
}

// The scene seen from the mirrored eye, cut off at the water level.
export function makeMirror() {
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const eye = new THREE.PerspectiveCamera(), size = new THREE.Vector2(), at = new THREE.Vector3(), aim = new THREE.Vector3();
  const plane = new THREE.Plane(), clip = new THREE.Vector4(), q = new THREE.Vector4();
  const mirror = {
    texture: target.texture, matrix: new THREE.Matrix4(), size: new THREE.Vector2(4, 4),
    resize(renderer) { renderer.getDrawingBufferSize(size); mirror.size.set(Math.max(4, size.x >> 1), Math.max(4, size.y >> 1)); target.setSize(mirror.size.x, mirror.size.y); },
    render(renderer, scene, camera, level) {
      if (target.width < 5) mirror.resize(renderer);
      camera.getWorldDirection(aim); at.copy(camera.position); at.y = 2 * level - at.y; aim.y = -aim.y;
      eye.position.copy(at); eye.up.set(0, 1, 0); eye.lookAt(aim.add(at)); eye.updateMatrixWorld();
      eye.projectionMatrix.copy(camera.projectionMatrix);
      mirror.matrix.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
      // Oblique near plane (Lengyel), so that nothing under the water shows in it.
      plane.set(at.clone().set(0, 1, 0), -(level + 0.01)).applyMatrix4(eye.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
      const e = eye.projectionMatrix.elements;
      q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
      clip.multiplyScalar(2 / clip.dot(q)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w;
      eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
      renderer.setRenderTarget(target); renderer.render(scene, eye); renderer.setRenderTarget(null);
    },
  };
  return mirror;
}
