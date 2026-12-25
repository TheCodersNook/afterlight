import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { POND } from '../data';
import { mulberry32 } from '../noise';
import {
  WIND_UNIFORMS,
  addSubsurface,
  addWindSway,
  displaceGeometryNoise,
  weatherMaterial,
} from './materials';
import { makeReedClumpGeometry } from './understory';
import type { World } from '../world';

export interface PondTheme {
  skyTop: number;
  skyHorizon: number;
  sunColor: number;
  ambient: number;
}

const WATER_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uWindStrength;
  varying vec3 vWorld;
  varying vec2 vLocalXZ;

  void main() {
    vec3 p = position;
    float wave =
      sin(p.x * 1.55 + uTime * 1.25) * 0.034 +
      sin(p.x * 0.62 - p.z * 0.74 + uTime * 0.8) * 0.026 +
      sin(p.z * 2.15 - uTime * 1.05) * 0.025 +
      sin((p.x + p.z) * 3.1 + uTime * 1.85) * 0.011;
    p.y += wave * (0.55 + 0.45 * uWindStrength);
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vLocalXZ = position.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const WATER_FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D tRefraction;
  uniform vec2 uResolution;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform float uTime;
  uniform float uWindStrength;
  uniform float uRefract;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  varying vec3 vWorld;
  varying vec2 vLocalXZ;

  vec3 waveNormal(vec2 p, float t, float wind) {
    // Analytic derivatives of the vertex waves plus finer wind ripples.
    float nx =
      cos(p.x * 1.55 + t * 1.25) * 1.55 * 0.034 +
      cos(p.x * 0.62 - p.y * 0.74 + t * 0.8) * 0.62 * 0.026 +
      cos((p.x + p.y) * 3.1 + t * 1.85) * 3.1 * 0.011;
    float nz =
      sin(p.x * 0.62 - p.y * 0.74 + t * 0.8) * 0.74 * 0.026 +
      cos(p.y * 2.15 - t * 1.05) * 2.15 * 0.025 +
      cos((p.x + p.y) * 3.1 + t * 1.85) * 3.1 * 0.011;
    float fineX =
      (sin(p.x * 5.6 + p.y * 1.8 + t * 2.6) + sin(p.x * 3.3 - p.y * 4.1 - t * 1.9) * 0.7) *
      0.012 * (0.6 + 0.4 * wind);
    float fineZ =
      (cos(p.y * 6.2 - p.x * 2.2 + t * 2.3) + sin(p.x * 4.4 + p.y * 2.7 + t * 1.6) * 0.6) *
      0.012 * (0.6 + 0.4 * wind);
    return normalize(vec3(-(nx + fineX) * 2.4, 1.0, -(nz + fineZ) * 2.4));
  }

  void main() {
    float r = length(vWorld.xz - uCenter);
    if (r > uRadius) discard;

    float t = uTime;
    vec3 N = waveNormal(vWorld.xz, t, uWindStrength);
    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = 0.035 + 0.965 * pow(1.0 - ndv, 5.0);

    // Screen-space refraction: sample the scene rendered without the water plane.
    vec2 screenUv = gl_FragCoord.xy / uResolution;
    float dist = length(cameraPosition - vWorld);
    float refractK = uRefract * 0.052 / (1.0 + dist * 0.035);
    vec2 offset = N.xz * refractK;
    vec2 rUv = clamp(screenUv + offset * 1.06, 0.002, 0.998);
    vec2 gUv = clamp(screenUv + offset, 0.002, 0.998);
    vec2 bUv = clamp(screenUv + offset * 0.94, 0.002, 0.998);
    vec3 refracted = vec3(
      texture2D(tRefraction, rUv).r,
      texture2D(tRefraction, gUv).g,
      texture2D(tRefraction, bUv).b
    );

    // Blue-green absorption scaled by water depth (deeper centre reads richer).
    float depthK = smoothstep(uRadius * 0.15, uRadius * 0.95, r);
    // Clear moonwell water: colour absorption acts as a tint on the refracted
    // bed so caustics, pebbles and submerged stones stay readable.
    vec3 absorption = mix(uShallowColor, uDeepColor, 0.3 + 0.7 * depthK);
    refracted *= absorption;

    // Sky reflection + sharp moon/sun glitter.
    vec3 R = reflect(-V, N);
    float up = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 skyReflect = mix(uSkyHorizon, uSkyTop, smoothstep(0.35, 0.95, up));
    // Specular glints: compare the reflected ray to the moon direction so the
    // highlight only appears in a narrow glade of sparkles, never as a sheet.
    vec3 moonDir = normalize(vec3(-0.32, 0.52, -0.79));
    float moonAlign = clamp(dot(R, moonDir), 0.0, 1.0);
    float spec = pow(moonAlign, 56.0) * 1.15;
    float sparkle = pow(moonAlign, 12.0) * 0.06;

    vec3 color = mix(refracted, skyReflect, clamp(fresnel * 0.58, 0.0, 0.64));
    color += uSunColor * (spec + sparkle);
    // Faint moonlit sheen reveals the ripple field even at low viewing angles.
    color += mix(uSkyHorizon, uSunColor, 0.35) * (0.08 + 0.22 * fresnel);

    // Thin moonlit foam where water laps the shore.
    float shore = smoothstep(uRadius - 0.85, uRadius - 0.08, r);
    float lap = 0.5 + 0.5 * sin(atan(vWorld.z - uCenter.y, vWorld.x - uCenter.x) * 14.0 + t * 1.7);
    float foam = shore * shore * (0.18 + 0.42 * lap);
    color += mix(uSunColor, vec3(0.6, 0.8, 0.86), 0.55) * foam * 0.28;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const CAUSTIC_FRAG = /* glsl */ `
  precision highp float;
  uniform vec2 uCenter;
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying vec3 vWorld;

  float causticPattern(vec2 uv, float time) {
    vec2 p = mod(uv * 6.28318530718, 6.28318530718) - 250.0;
    vec2 i = p;
    float c = 1.0;
    float inten = 0.005;
    for (int n = 0; n < 5; n++) {
      float t = time * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + t) / inten), p.y / (cos(i.y + t) / inten)));
    }
    c /= 5.0;
    c = 1.17 - pow(c, 1.4);
    return clamp(pow(abs(c), 7.5) * 1.15, 0.0, 1.0);
  }

  void main() {
    vec2 rel = vWorld.xz - uCenter;
    float r = length(rel);
    if (r > 7.5) discard;
    float pattern = causticPattern(vWorld.xz * 0.13 + vec2(0.13, 0.37), uTime * 0.55);
    float ripple = 0.84 + 0.16 * sin(rel.x * 1.4 + uTime * 0.9) * cos(rel.y * 1.2 - uTime * 0.7);
    float fade = 1.0 - smoothstep(2.8, 7.2, r);
    float alpha = pattern * ripple * fade * uIntensity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export class PondSystem {
  readonly group = new THREE.Group();
  readonly water: THREE.Mesh;
  readonly waterY: number;
  readonly floorY: number;

  private scene: THREE.Scene;
  private world: World;
  private surfaceGroup = new THREE.Group();
  private waterMat: THREE.ShaderMaterial;
  private causticMat: THREE.ShaderMaterial;
  private refractionRT: THREE.WebGLRenderTarget;
  private rtSize = new THREE.Vector2(0, 0);
  private resolution = new THREE.Vector2(1, 1);
  private lilyPads: THREE.InstancedMesh | null = null;
  private lilyBase: Array<{ x: number; z: number; s: number; rot: number; phase: number }> = [];
  private lotusPetals: THREE.InstancedMesh | null = null;
  private lotusHearts: THREE.InstancedMesh | null = null;
  private lotusBase: Array<{ x: number; z: number; s: number; phase: number; rot: number }> = [];
  private fireflies: THREE.Points | null = null;
  private fireflyBase: Float32Array | null = null;
  private fireflyPhase: Float32Array | null = null;
  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();
  private tmpSize = new THREE.Vector2();
  private glowLight: THREE.PointLight;

  constructor(scene: THREE.Scene, world: World) {
    this.scene = scene;
    this.world = world;
    this.floorY = world.getPondFloorY();
    this.waterY = this.floorY + POND.waterDepth;
    this.group.name = 'moonwell-pond';

    this.refractionRT = new THREE.WebGLRenderTarget(512, 512, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
    });

    // --- Water surface: custom refraction + fresnel + waves -------------
    this.waterMat = new THREE.ShaderMaterial({
      name: 'MoonwellWater',
      vertexShader: WATER_VERT,
      fragmentShader: WATER_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      uniforms: {
        tRefraction: { value: this.refractionRT.texture },
        uResolution: { value: this.resolution },
        uCenter: { value: new THREE.Vector2(POND.x, POND.z) },
        uRadius: { value: POND.waterRadius },
        uTime: { value: 0 },
        uWindStrength: WIND_UNIFORMS.uWindStrength,
        uRefract: { value: 1.0 },
        uSkyTop: { value: new THREE.Color(0x02080f) },
        uSkyHorizon: { value: new THREE.Color(0x0a2028) },
        uSunColor: { value: new THREE.Color(0xa7ccef) },
        uDeepColor: { value: new THREE.Color(0x5fa6b4) },
        uShallowColor: { value: new THREE.Color(0xb4e4e2) },
      },
    });
    const waterGeo = new THREE.PlaneGeometry(22, 22, 80, 80);
    waterGeo.rotateX(-Math.PI / 2);
    this.water = new THREE.Mesh(waterGeo, this.waterMat);
    this.water.position.set(POND.x, this.waterY, POND.z);
    this.water.renderOrder = 6;
    this.water.name = 'pond-water';
    this.group.add(this.water);

    // --- Caustics projected across the pond bed and submerged stones ----
    this.causticMat = new THREE.ShaderMaterial({
      name: 'PondCaustics',
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uCenter: { value: new THREE.Vector2(POND.x, POND.z) },
        uTime: { value: 0 },
        uIntensity: { value: 0.55 },
        uColor: { value: new THREE.Color(0x93edf5) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorld;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,
      fragmentShader: CAUSTIC_FRAG,
    });
    const causticGeo = new THREE.PlaneGeometry(16, 16, 1, 1);
    causticGeo.rotateX(-Math.PI / 2);
    const caustics = new THREE.Mesh(causticGeo, this.causticMat);
    caustics.position.set(POND.x, this.floorY + 0.3, POND.z);
    caustics.renderOrder = 2;
    caustics.name = 'pond-caustics';
    this.group.add(caustics);

    // --- Submerged procedural pebbles -----------------------------------
    const pebbleGeo = displaceGeometryNoise(new THREE.IcosahedronGeometry(1, 2), 0.2, 1.8, 37, true);
    const pebbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.03,
      flatShading: true,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
    });
    weatherMaterial(pebbleMat, 'rock');
    pebbleMat.color.setHex(0xffffff);
    const pebbleCount = 58;
    const pebbles = new THREE.InstancedMesh(pebbleGeo, pebbleMat, pebbleCount);
    pebbles.receiveShadow = true;
    pebbles.name = 'pond-pebbles';
    const prng = mulberry32(6011);
    for (let i = 0; i < pebbleCount; i++) {
      const a = prng() * Math.PI * 2;
      const rr = 1.0 + Math.sqrt(prng()) * 4.9;
      const x = POND.x + Math.cos(a) * rr;
      const z = POND.z + Math.sin(a) * rr;
      const s = 0.085 + Math.pow(prng(), 1.4) * 0.3;
      this.dummy.position.set(x, this.floorY + s * 0.22, z);
      this.dummy.rotation.set(prng() * 0.5, prng() * 6.28, prng() * 0.5);
      this.dummy.scale.set(s * (0.9 + prng() * 0.8), s * 0.46, s * (0.8 + prng() * 0.6));
      this.dummy.updateMatrix();
      pebbles.setMatrixAt(i, this.dummy.matrix);
      const v = 0.42 + prng() * 0.3;
      this.tmpColor.setRGB(v * 0.86, v * 1.0, v * 0.95);
      pebbles.setColorAt(i, this.tmpColor);
    }
    pebbles.instanceMatrix.needsUpdate = true;
    if (pebbles.instanceColor) pebbles.instanceColor.needsUpdate = true;
    this.group.add(pebbles);

    // --- Shoreline reeds: multi-stem clumps with cattail heads, instanced ---
    const reedGeo = makeReedClumpGeometry(77, 7);
    const reedMat = new THREE.MeshStandardMaterial({ color: 0x506e5e, roughness: 0.97, side: THREE.DoubleSide });
    weatherMaterial(reedMat, 'leaf');
    reedMat.envMapIntensity = 0.45;
    addWindSway(reedMat, { amount: 0.12, heightMin: 0.06, heightMax: 1.25, frequency: 2.0 });
    addSubsurface(reedMat, { color: 0x4a936e, strength: 0.07, power: 2.2 });
    const reedCount = 380;
    const reeds = new THREE.InstancedMesh(reedGeo, reedMat, reedCount);
    reeds.name = 'pond-reeds';
    let reedI = 0;
    const rrng = mulberry32(8821);
    let guard = 0;
    while (reedI < reedCount && guard < 9000) {
      guard++;
      const a = rrng() * Math.PI * 2;
      const r = 6.4 + rrng() * 2.9;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const y = world.terrainHeight(x, z);
      // Reeds cluster along the wet margin, not in deep water or dry bank.
      if (y < this.waterY - 0.36 || y > this.waterY + 0.38) continue;
      const s = 0.74 + rrng() * 0.42;
      this.dummy.position.set(x, Math.min(y, this.waterY + 0.02) - 0.04, z);
      this.dummy.rotation.set((rrng() - 0.5) * 0.18, rrng() * 6.28, (rrng() - 0.5) * 0.18);
      this.dummy.scale.set(s, s * (0.8 + rrng() * 0.4), s);
      this.dummy.updateMatrix();
      reeds.setMatrixAt(reedI, this.dummy.matrix);
      this.tmpColor.setHSL(0.26 + rrng() * 0.07, 0.34 + rrng() * 0.15, 0.07 + rrng() * 0.04);
      reeds.setColorAt(reedI, this.tmpColor);
      reedI++;
    }
    reeds.count = reedI;
    reeds.instanceMatrix.needsUpdate = true;
    if (reeds.instanceColor) reeds.instanceColor.needsUpdate = true;
    this.group.add(reeds);

    // --- Floating lily pads + luminous lotus blooms -----------------------
    const lilyGeo = new THREE.CircleGeometry(0.34, 18, 0.32, Math.PI * 2 - 0.64);
    lilyGeo.rotateX(-Math.PI / 2);
    const lilyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.52,
      metalness: 0.02,
      side: THREE.DoubleSide,
      clearcoat: 0.3,
      clearcoatRoughness: 0.3,
      envMapIntensity: 0.5,
    });
    weatherMaterial(lilyMat, 'leaf');
    lilyMat.envMapIntensity = 0.5;
    addSubsurface(lilyMat, { color: 0x4eae86, strength: 0.16, power: 2.0 });
    const lilyCount = 34;
    this.lilyPads = new THREE.InstancedMesh(lilyGeo, lilyMat, lilyCount);
    this.lilyPads.receiveShadow = true;
    const lrng = mulberry32(3107);
    for (let i = 0; i < lilyCount; i++) {
      const a = lrng() * Math.PI * 2;
      const r = 1.8 + Math.sqrt(lrng()) * 4.6;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const s = 0.65 + lrng() * 0.9;
      const rot = lrng() * Math.PI * 2;
      const phase = lrng() * Math.PI * 2;
      this.lilyBase.push({ x, z, s, rot, phase });
      this.tmpColor.setHSL(0.32 + lrng() * 0.06, 0.38 + lrng() * 0.14, 0.065 + lrng() * 0.04);
      this.lilyPads.setColorAt(i, this.tmpColor);
    }
    if (this.lilyPads.instanceColor) this.lilyPads.instanceColor.needsUpdate = true;
    this.surfaceGroup.add(this.lilyPads);

    // Luminous lotus blossoms: two instanced rings of petals plus glowing hearts.
    const lotusMat = new THREE.MeshStandardMaterial({
      color: 0x5c8f99,
      emissive: 0x1a5360,
      emissiveIntensity: 0.4,
      roughness: 0.42,
      side: THREE.DoubleSide,
    });
    addSubsurface(lotusMat, { color: 0x8fd4e0, strength: 0.24, power: 1.8 });
    const heartMat = new THREE.MeshStandardMaterial({
      color: 0x86b6bd,
      emissive: 0x2a6f7a,
      emissiveIntensity: 0.5,
      roughness: 0.48,
    });
    const petalParts: THREE.BufferGeometry[] = [];
    const addPetalRing = (n: number, radius: number, len: number, width: number, tilt: number, y: number): void => {
      for (let p = 0; p < n; p++) {
        const g = new THREE.ConeGeometry(width, len, 5);
        g.translate(0, len / 2, 0);
        g.rotateX(tilt);
        g.translate(0, y, radius);
        g.rotateY((p / n) * Math.PI * 2 + radius * 9);
        petalParts.push(g);
      }
    };
    addPetalRing(8, 0.06, 0.31, 0.078, 0.95, 0.0);
    addPetalRing(6, 0.035, 0.23, 0.06, 0.58, 0.02);
    const petalGeo = mergeParts(petalParts, 'Lotus petals');
    const bloomCount = 7;
    const petals = new THREE.InstancedMesh(petalGeo, lotusMat, bloomCount);
    const hearts = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.056, 1), heartMat, bloomCount);
    petals.name = 'lotus-petals';
    hearts.name = 'lotus-hearts';
    for (let b = 0; b < bloomCount; b++) {
      const base = this.lilyBase[(4 + b * 5) % this.lilyBase.length];
      this.lotusBase.push({ x: base.x, z: base.z, s: 0.95 + base.s * 0.4, phase: base.phase, rot: base.phase * 0.7 });
    }
    this.surfaceGroup.add(petals, hearts);
    this.lotusPetals = petals;
    this.lotusHearts = hearts;

    // --- Fireflies / memory dust above the water --------------------------
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 64;
    glowCanvas.height = 64;
    const gctx = glowCanvas.getContext('2d')!;
    const grad = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.28, 'rgba(190,240,255,0.85)');
    grad.addColorStop(1, 'rgba(80,180,220,0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 64, 64);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const fCount = 64;
    const fPos = new Float32Array(fCount * 3);
    this.fireflyBase = new Float32Array(fCount * 3);
    this.fireflyPhase = new Float32Array(fCount);
    const frng = mulberry32(9301);
    for (let i = 0; i < fCount; i++) {
      const a = frng() * Math.PI * 2;
      const r = 1.5 + Math.sqrt(frng()) * 7.8;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const y = this.waterY + 0.25 + frng() * 2.4;
      this.fireflyBase[i * 3] = x;
      this.fireflyBase[i * 3 + 1] = y;
      this.fireflyBase[i * 3 + 2] = z;
      this.fireflyPhase[i] = frng() * Math.PI * 2;
      fPos[i * 3] = x;
      fPos[i * 3 + 1] = y;
      fPos[i * 3 + 2] = z;
    }
    const fGeo = new THREE.BufferGeometry();
    fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
    const fMat = new THREE.PointsMaterial({
      map: glowTex,
      color: 0x9fe8f4,
      size: 0.19,
      transparent: true,
      opacity: 0.66,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    this.fireflies = new THREE.Points(fGeo, fMat);
    this.fireflies.renderOrder = 7;
    this.group.add(this.fireflies);

    // Soft teal bounce light from the glowing water and lotus blooms.
    this.glowLight = new THREE.PointLight(0x4cc4d4, 3.4, 12, 2);
    this.glowLight.position.set(POND.x, this.waterY + 1.3, POND.z);
    this.group.add(this.glowLight);

    this.group.add(this.surfaceGroup);
    scene.add(this.group);
  }

  /** Render the scene without the water surface for screen-space refraction. */
  prepareRefraction(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, enabled: boolean): void {
    this.group.visible = enabled;
    if (!enabled) return;
    renderer.getDrawingBufferSize(this.tmpSize);
    const w = Math.max(2, Math.floor(this.tmpSize.x * 0.75));
    const h = Math.max(2, Math.floor(this.tmpSize.y * 0.75));
    if (this.rtSize.x !== w || this.rtSize.y !== h) {
      this.rtSize.set(w, h);
      this.refractionRT.setSize(w, h);
    }
    // gl_FragCoord is in main-buffer pixels, so the screen-space UVs must be
    // normalized by the full drawing-buffer size, not the lower-res capture.
    this.resolution.set(this.tmpSize.x, this.tmpSize.y);

    // Hide everything that sits on/above the surface so only the bed, caustics,
    // rocks, reeds and shoreline structures are captured behind the water.
    this.water.visible = false;
    this.surfaceGroup.visible = false;
    const prevTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(this.refractionRT);
    renderer.clear();
    renderer.render(this.scene, camera);
    renderer.setRenderTarget(prevTarget);
    this.water.visible = true;
    this.surfaceGroup.visible = true;
  }

  update(time: number, theme: PondTheme, flashlightOn: boolean, inRelay: boolean): void {
    this.waterMat.uniforms.uTime.value = time;
    this.causticMat.uniforms.uTime.value = time;
    (this.waterMat.uniforms.uSkyTop.value as THREE.Color).setHex(theme.skyTop);
    (this.waterMat.uniforms.uSkyHorizon.value as THREE.Color).setHex(theme.skyHorizon);
    (this.waterMat.uniforms.uSunColor.value as THREE.Color).setHex(theme.sunColor);
    const causticColor = this.tmpColor.setHex(theme.skyHorizon).lerp(new THREE.Color(0x9ff2ff), 0.62);
    (this.causticMat.uniforms.uColor.value as THREE.Color).copy(causticColor);
    this.causticMat.uniforms.uIntensity.value = inRelay ? 0 : 0.72 + 0.1 * Math.sin(time * 0.7);
    this.glowLight.intensity = inRelay ? 0 : 2.0 + Math.sin(time * 1.3) * 0.45;
    vssSet(this.lilyPads, this.lilyBase, this.waterY, time, inRelay);
    if (this.lotusPetals && this.lotusHearts) {
      for (let i = 0; i < this.lotusBase.length; i++) {
        const b = this.lotusBase[i];
        const bob = Math.sin(time * 1.1 + b.phase) * 0.022;
        const drift = inRelay ? 0.0001 : 1;
        this.dummy.position.set(
          b.x + Math.sin(time * 0.4 + b.phase) * 0.04,
          this.waterY + 0.06 + bob,
          b.z + Math.cos(time * 0.36 + b.phase) * 0.04,
        );
        this.dummy.rotation.set(
          Math.sin(time * 0.9 + b.phase) * 0.03,
          b.rot + Math.sin(time * 0.25 + b.phase) * 0.3,
          Math.cos(time * 0.7 + b.phase) * 0.03,
        );
        this.dummy.scale.setScalar(b.s * drift);
        this.dummy.updateMatrix();
        this.lotusPetals.setMatrixAt(i, this.dummy.matrix);
        this.dummy.position.y += 0.03 * b.s;
        this.dummy.scale.setScalar(b.s * drift * (0.9 + Math.sin(time * 1.7 + b.phase) * 0.08));
        this.dummy.updateMatrix();
        this.lotusHearts.setMatrixAt(i, this.dummy.matrix);
      }
      this.lotusPetals.instanceMatrix.needsUpdate = true;
      this.lotusHearts.instanceMatrix.needsUpdate = true;
    }
    if (this.fireflies && this.fireflyBase && this.fireflyPhase) {
      const attr = this.fireflies.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const n = this.fireflyPhase.length;
      const dir = WIND_UNIFORMS.uWindDir.value;
      const wind = WIND_UNIFORMS.uWindStrength.value;
      for (let i = 0; i < n; i++) {
        const p = this.fireflyPhase[i];
        arr[i * 3] =
          this.fireflyBase[i * 3] + Math.sin(time * 0.42 + p) * 1.1 + Math.sin(time * 0.13 + p * 2.0) * wind * 2.0 * dir.x;
        arr[i * 3 + 1] = this.fireflyBase[i * 3 + 1] + Math.sin(time * 0.9 + p * 1.7) * 0.35;
        arr[i * 3 + 2] =
          this.fireflyBase[i * 3 + 2] + Math.cos(time * 0.37 + p) * 1.1 + Math.sin(time * 0.11 + p * 1.3) * wind * 2.0 * dir.y;
      }
      attr.needsUpdate = true;
      (this.fireflies.material as THREE.PointsMaterial).opacity = inRelay ? 0 : 0.46 + 0.18 * Math.sin(time * 2.1) + (flashlightOn ? 0.08 : 0);
    }
  }
}

function mergeParts(parts: THREE.BufferGeometry[], label: string): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error(`${label} geometry merge failed`);
  merged.computeBoundingSphere();
  return merged;
}

function vssSet(
  mesh: THREE.InstancedMesh | null,
  base: Array<{ x: number; z: number; s: number; rot: number; phase: number }>,
  waterY: number,
  time: number,
  inRelay: boolean,
): void {
  if (!mesh) return;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < base.length; i++) {
    const b = base[i];
    dummy.position.set(b.x + Math.sin(time * 0.31 + b.phase) * 0.05, waterY + 0.03 + Math.sin(time * 1.15 + b.phase) * 0.018, b.z);
    dummy.rotation.set(Math.sin(time * 0.8 + b.phase) * 0.025, b.rot + Math.sin(time * 0.2 + b.phase) * 0.08, Math.cos(time * 0.7 + b.phase) * 0.025);
    dummy.scale.setScalar(b.s * (inRelay ? 0.0001 : 1));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}
