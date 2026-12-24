import * as THREE from 'three';
import { clamp, lerp, mulberry32, smoothstep } from '../noise';

/**
 * Shared renderer modules for AFTERLIGHT's upgraded look.
 *
 * This file owns:
 *  - procedural PBR texture sets (albedo / normal / roughness / AO) with weathering
 *  - GPU wind displacement injected into foliage, grass and bark materials
 *  - subsurface / back-light translucency injection for leaves, moss and mushroom caps
 *  - CPU noise displacement for procedural rocks and ruin blocks
 */

export type WeatherKind =
  | 'wood'
  | 'woodDark'
  | 'stone'
  | 'rock'
  | 'metal'
  | 'roof'
  | 'fabric'
  | 'bark'
  | 'leaf'
  | 'moss'
  | 'concrete';

export const WIND_UNIFORMS = {
  uWindTime: { value: 0 },
  uWindDir: { value: new THREE.Vector2(0.82, 0.57) },
  uWindStrength: { value: 0.65 },
};

export const SSS_UNIFORMS = {
  uSssLight: { value: 0.6 },
};

interface ShaderLike {
  uniforms: Record<string, { value: unknown }>;
  vertexShader: string;
  fragmentShader: string;
}

type ChainedMaterial = THREE.Material & {
  onBeforeCompile: (shader: ShaderLike, renderer: unknown) => void;
  customProgramCacheKey: () => string;
};

function chainOnBeforeCompile(mat: THREE.Material, key: string, fn: (shader: ShaderLike) => void): void {
  const m = mat as ChainedMaterial;
  const prev = m.onBeforeCompile.bind(m);
  const prevKey = m.customProgramCacheKey.bind(m);
  m.onBeforeCompile = (shader: ShaderLike, renderer: unknown) => {
    prev(shader, renderer);
    fn(shader);
  };
  m.customProgramCacheKey = () => `${prevKey()}|${key}`;
}

/* ------------------------------------------------------------------ */
/* GPU WIND + SUBSURFACE SHADER INJECTION                              */
/* ------------------------------------------------------------------ */

export interface WindSwayOptions {
  /** Local-space sway amplitude in metres (scaled by the instance matrix). */
  amount: number;
  /** Local Y where sway starts and where it reaches full strength. */
  heightMin: number;
  heightMax: number;
  /** Oscillation speed. */
  frequency?: number;
}

export function addWindSway(mat: THREE.Material, opts: WindSwayOptions): void {
  const amount = opts.amount.toFixed(4);
  const hMin = opts.heightMin.toFixed(4);
  const hMax = opts.heightMax.toFixed(4);
  const freq = (opts.frequency ?? 1.7).toFixed(4);
  const key = `wind:${amount}:${hMin}:${hMax}:${freq}`;
  chainOnBeforeCompile(mat, key, (shader) => {
    shader.uniforms.uWindTime = WIND_UNIFORMS.uWindTime;
    shader.uniforms.uWindDir = WIND_UNIFORMS.uWindDir;
    shader.uniforms.uWindStrength = WIND_UNIFORMS.uWindStrength;
    shader.vertexShader =
      'uniform float uWindTime;\nuniform vec2 uWindDir;\nuniform float uWindStrength;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      {
        vec3 windOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          windOrigin = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif
        float windPhase = windOrigin.x * 0.37 + windOrigin.z * 0.29;
        float windH = smoothstep(${hMin}, ${hMax}, position.y);
        float windGust = 0.72 + 0.28 * sin(uWindTime * 0.43 + windPhase * 0.25);
        float windWave =
          sin(uWindTime * ${freq} + windPhase) * 0.62 +
          sin(uWindTime * ${(Number(freq) * 2.27).toFixed(4)} + windPhase * 1.73) * 0.26 +
          sin(uWindTime * ${(Number(freq) * 4.1).toFixed(4)} + windPhase * 2.9 + position.y * 0.8) * 0.12;
        float windK = windH * windH * ${amount} * uWindStrength * windGust;
        transformed.x += uWindDir.x * windWave * windK;
        transformed.z += uWindDir.y * windWave * windK;
        transformed.y += sin(uWindTime * ${(Number(freq) * 1.9).toFixed(4)} + windPhase * 0.6) * windK * 0.22;
      }`,
    );
  });
}

export interface SubsurfaceOptions {
  color: THREE.ColorRepresentation;
  strength?: number;
  /** Higher = thinner, sharper rim translucency. */
  power?: number;
}

export function addSubsurface(mat: THREE.Material, opts: SubsurfaceOptions): void {
  const color = new THREE.Color(opts.color);
  const strength = (opts.strength ?? 0.5).toFixed(3);
  const power = (opts.power ?? 2.4).toFixed(3);
  const key = `sss:${color.getHexString()}:${strength}:${power}`;
  chainOnBeforeCompile(mat, key, (shader) => {
    shader.uniforms.uSssColor = { value: color };
    shader.uniforms.uSssStrength = { value: Number(strength) };
    shader.uniforms.uSssPower = { value: Number(power) };
    shader.uniforms.uSssLight = SSS_UNIFORMS.uSssLight;
    shader.fragmentShader =
      'uniform vec3 uSssColor;\nuniform float uSssStrength;\nuniform float uSssPower;\nuniform float uSssLight;\n' +
      shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      {
        vec3 sssView = normalize(vViewPosition);
        vec3 sssN = normalize(normal);
        float sssRim = pow(clamp(1.0 - abs(dot(sssN, sssView)), 0.0, 1.0), uSssPower);
        float sssBack = pow(clamp(dot(-sssView, sssN), 0.0, 1.0), 1.2);
        totalEmissiveRadiance += uSssColor * (0.18 + 0.58 * sssRim + 0.55 * sssBack) * uSssStrength * uSssLight;
      }`,
    );
  });
}

/* ------------------------------------------------------------------ */
/* PERIODIC NOISE + PROCEDURAL PBR TEXTURE SETS                        */
/* ------------------------------------------------------------------ */

function hash2i(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1274126177);
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967295;
}

/** Value noise that wraps every `period` cells so generated textures tile cleanly. */
function pNoise(x: number, y: number, period: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const wx = (n: number) => ((n % period) + period) % period;
  const a = hash2i(wx(ix), wx(iy), seed);
  const b = hash2i(wx(ix + 1), wx(iy), seed);
  const c = hash2i(wx(ix), wx(iy + 1), seed);
  const d = hash2i(wx(ix + 1), wx(iy + 1), seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

function pFbm(u: number, v: number, freq: number, octaves: number, seed: number): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let f = freq;
  for (let o = 0; o < octaves; o++) {
    sum += pNoise(u * f, v * f, f, seed + o * 37) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2;
  }
  return sum / norm;
}

export interface PbrMapSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  aoMap: THREE.CanvasTexture;
}

const textureCache = new Map<WeatherKind, PbrMapSet>();

interface Texel {
  r: number;
  g: number;
  b: number;
  rough: number;
  height: number;
}

function sampleKind(kind: WeatherKind, u: number, v: number): Texel {
  // Base multiscale stone/wood noise. Map colours stay mostly bright so they
  // tint the material colour instead of replacing it.
  const fine = pFbm(u, v, 14, 3, 911);
  const broad = pFbm(u, v, 4, 3, 131);
  const streak = pFbm(u * 3.0, v * 0.45, 10, 2, 733);
  const crackField = Math.abs(pFbm(u, v, 7, 3, 419) * 2 - 1);
  const mossMask = smoothstep(0.56, 0.8, pFbm(u, v, 5, 3, 277));
  let r = 0.9;
  let g = 0.9;
  let b = 0.9;
  let rough = 0.85;
  let height = 0.5 + (fine - 0.5) * 0.45 + (broad - 0.5) * 0.35;

  switch (kind) {
    case 'wood':
    case 'woodDark': {
      const grain = pFbm(u * 4.2, v * 0.55, 12, 3, 51);
      const knot = pFbm(u, v, 9, 2, 87);
      const groove = smoothstep(0.54, 0.68, grain) * (1 - smoothstep(0.68, 0.8, grain));
      r = lerp(0.8, 0.97, broad) - groove * 0.26;
      g = lerp(0.77, 0.93, broad) - groove * 0.29;
      b = lerp(0.7, 0.87, broad) - groove * 0.3;
      const wear = smoothstep(0.62, 0.85, knot) * 0.14;
      r += wear;
      g += wear;
      b += wear * 0.8;
      rough = lerp(0.78, 0.97, fine) + groove * 0.1;
      height = 0.42 + (grain - 0.5) * 0.6 + (broad - 0.5) * 0.3 - groove * 0.25;
      if (kind === 'woodDark') {
        r *= 0.78;
        g *= 0.8;
        b *= 0.82;
      }
      break;
    }
    case 'stone':
    case 'rock':
    case 'concrete': {
      const pits = smoothstep(0.7, 0.88, pFbm(u, v, 22, 2, 303));
      const veins = smoothstep(0.09, 0.0, crackField) * 0.17;
      r = lerp(0.7, 0.88, broad) - veins - pits * 0.12;
      g = lerp(0.73, 0.9, broad) - veins * 1.02 - pits * 0.12;
      b = lerp(0.74, 0.905, broad) - veins * 1.05 - pits * 0.1;
      if (kind === 'concrete') {
        r = lerp(0.76, 0.92, broad) - veins * 0.45;
        g = lerp(0.79, 0.94, broad) - veins * 0.45;
        b = lerp(0.8, 0.94, broad) - veins * 0.4;
      }
      // Damp moss / lichen gathering in the weathered patches.
      const moss = smoothstep(0.56, 0.82, broad * 0.55 + mossMask * 0.65);
      r = lerp(r, 0.42, moss * 0.62);
      g = lerp(g, 0.62, moss * 0.66);
      b = lerp(b, 0.36, moss * 0.58);
      rough = lerp(0.8, 0.98, fine) + moss * 0.04;
      height = 0.47 + (broad - 0.5) * 0.55 + (fine - 0.5) * 0.3 - veins * 0.9 - pits * 0.32;
      break;
    }
    case 'roof': {
      // Slate courses with chipped, mossy edges.
      const row = Math.floor(v * 6);
      const offset = row % 2 === 0 ? 0 : 0.5;
      const col = Math.floor(u * 5 + offset);
      const seamU = Math.abs(((u * 5 + offset) % 1) - 0.5) * 2;
      const seamV = Math.abs(((v * 6) % 1) - 0.5) * 2;
      const seam = Math.max(smoothstep(0.78, 0.98, seamU), smoothstep(0.8, 0.98, seamV));
      r = lerp(0.72, 0.92, fine) - seam * 0.36 + mossMask * 0.05;
      g = lerp(0.76, 0.94, fine) - seam * 0.34 + mossMask * 0.24;
      b = lerp(0.76, 0.94, fine) - seam * 0.32 + mossMask * 0.04;
      rough = lerp(0.7, 0.95, fine) + mossMask * 0.05;
      height = 0.52 + (fine - 0.5) * 0.4 - seam * 0.55 + (hash2i(col, row, 44) - 0.5) * 0.15;
      break;
    }
    case 'metal': {
      const scratches = smoothstep(0.72, 0.9, pFbm(u * 9, v * 0.16, 24, 2, 611));
      const rust = smoothstep(0.52, 0.74, pFbm(u, v, 6, 4, 149)) * (0.55 + 0.45 * broad);
      const dent = smoothstep(0.7, 0.9, pFbm(u, v, 15, 2, 183));
      r = lerp(0.72, 0.94, broad) + scratches * 0.07;
      g = lerp(0.74, 0.95, broad) + scratches * 0.07;
      b = lerp(0.78, 0.97, broad) + scratches * 0.07;
      // Rust blooms tinted warm orange.
      r = lerp(r, 0.94, rust * 0.82);
      g = lerp(g, 0.6, rust * 0.8);
      b = lerp(b, 0.34, rust * 0.82);
      rough = clamp(lerp(0.32, 0.6, fine) + rust * 0.45 + dent * 0.15, 0, 1);
      height = 0.56 + (fine - 0.5) * 0.25 - rust * 0.12 + dent * 0.2 - scratches * 0.16;
      break;
    }
    case 'fabric': {
      const weave = (Math.sin(u * Math.PI * 64) * 0.5 + 0.5) * (Math.sin(v * Math.PI * 64) * 0.5 + 0.5);
      const stain = smoothstep(0.55, 0.8, broad);
      r = lerp(0.86, 1.0, broad) - stain * 0.16 - (1 - weave) * 0.06;
      g = lerp(0.85, 0.98, broad) - stain * 0.18 - (1 - weave) * 0.06;
      b = lerp(0.82, 0.95, broad) - stain * 0.2 - (1 - weave) * 0.06;
      rough = 0.92 + (1 - weave) * 0.06;
      height = 0.5 + (weave - 0.5) * 0.25 + (fine - 0.5) * 0.2 - stain * 0.14;
      break;
    }
    case 'bark': {
      const groove = pFbm(u * 5.5, v * 0.5, 10, 3, 211);
      const ridged = 1 - Math.abs(groove * 2 - 1);
      const moss = smoothstep(0.62, 0.86, broad * 0.6 + pFbm(u, v, 6, 2, 631) * 0.5);
      r = lerp(0.72, 0.98, ridged) - moss * 0.14;
      g = lerp(0.7, 0.94, ridged) - moss * 0.02;
      b = lerp(0.64, 0.88, ridged) - moss * 0.16;
      rough = lerp(0.82, 0.99, fine);
      height = 0.28 + ridged * 0.62 + (fine - 0.5) * 0.22;
      break;
    }
    case 'moss':
    case 'leaf': {
      const cells = pFbm(u, v, 18, 3, 97);
      const speck = smoothstep(0.64, 0.82, pFbm(u, v, 30, 2, 171));
      r = lerp(0.86, 1.0, cells) - speck * 0.1;
      g = lerp(0.9, 1.0, cells) - speck * 0.06;
      b = lerp(0.84, 0.98, cells) - speck * 0.1;
      rough = 0.86 + fine * 0.1;
      height = 0.45 + (cells - 0.5) * 0.45 + (speck - 0.5) * 0.22;
      break;
    }
  }

  return {
    r: clamp(r, 0, 1),
    g: clamp(g, 0, 1),
    b: clamp(b, 0, 1),
    rough: clamp(rough, 0, 1),
    height: clamp(height, 0, 1),
  };
}

function getMaps(kind: WeatherKind): PbrMapSet {
  const cached = textureCache.get(kind);
  if (cached) return cached;

  const size = 256;
  const bytes = size * size * 4;
  const albedo = new Uint8ClampedArray(new ArrayBuffer(bytes));
  const normal = new Uint8ClampedArray(new ArrayBuffer(bytes));
  const rough = new Uint8ClampedArray(new ArrayBuffer(bytes));
  const ao = new Uint8ClampedArray(new ArrayBuffer(bytes));
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const t = sampleKind(kind, x / size, y / size);
      const i = y * size + x;
      heights[i] = t.height;
      const p = i * 4;
      albedo[p] = Math.round(t.r * 255);
      albedo[p + 1] = Math.round(t.g * 255);
      albedo[p + 2] = Math.round(t.b * 255);
      albedo[p + 3] = 255;
      const rv = Math.round(t.rough * 255);
      rough[p] = rv;
      rough[p + 1] = rv;
      rough[p + 2] = rv;
      rough[p + 3] = 255;
    }
  }

  // Derive a normal map and ambient-occlusion map from the same height field.
  const normalStrength = kind === 'leaf' ? 1.1 : kind === 'concrete' ? 2.2 : 3.0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const ym = (y - 1 + size) % size;
      const yp = (y + 1) % size;
      const dx = (heights[y * size + xp] - heights[y * size + xm]) * normalStrength;
      const dy = (heights[yp * size + x] - heights[ym * size + x]) * normalStrength;
      let nx = -dx;
      let ny = dy;
      let nz = 1;
      const inv = 1 / Math.hypot(nx, ny, nz);
      nx *= inv;
      ny *= inv;
      nz *= inv;
      const p = i * 4;
      normal[p] = Math.round((nx * 0.5 + 0.5) * 255);
      normal[p + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normal[p + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normal[p + 3] = 255;
      const cavity = 0.58 + 0.42 * smoothstep(0.2, 0.82, heights[i]);
      const av = Math.round(cavity * 255);
      ao[p] = av;
      ao[p + 1] = av;
      ao[p + 2] = av;
      ao[p + 3] = 255;
    }
  }

  const makeTex = (data: Uint8ClampedArray<ArrayBuffer>, srgb: boolean): THREE.CanvasTexture => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.putImageData(new ImageData(data, size, size), 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  const set: PbrMapSet = {
    map: makeTex(albedo, true),
    normalMap: makeTex(normal, false),
    roughnessMap: makeTex(rough, false),
    aoMap: makeTex(ao, false),
  };
  textureCache.set(kind, set);
  return set;
}

/** Attach a procedural weathered PBR texture set to a standard material. */
export function weatherMaterial(mat: THREE.MeshStandardMaterial, kind: WeatherKind, repeat = 1): boolean {
  if (mat.userData.weatherKind) return false;
  if (!(mat instanceof THREE.MeshStandardMaterial)) return false;
  const maps = getMaps(kind);
  const isLeaf = kind === 'leaf' || kind === 'moss';
  mat.map = maps.map;
  mat.roughnessMap = maps.roughnessMap;
  mat.normalMap = maps.normalMap;
  mat.normalScale.set(isLeaf ? 0.22 : 0.5, isLeaf ? 0.22 : 0.5);
  mat.aoMap = maps.aoMap;
  mat.aoMapIntensity = isLeaf ? 0.35 : 0.75;
  mat.envMapIntensity = 0.8;
  mat.userData.weatherKind = kind;
  mat.userData.weatherRepeat = repeat;
  mat.needsUpdate = true;
  return true;
}

/**
 * Traverse a scene graph and add weathering to every opaque, untextured
 * standard material (structures, props, landmarks) that is not already done.
 */
export function weatherSceneMaterials(root: THREE.Object3D): number {
  let count = 0;
  const seen = new Set<THREE.Material>();
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      if (!(mat instanceof THREE.MeshStandardMaterial)) continue;
      if (seen.has(mat)) continue;
      seen.add(mat);
      if (mat.userData.weatherKind || mat.map || mat.transparent || mat.userData.noWeather) continue;
      const emissiveSum = mat.emissive.r + mat.emissive.g + mat.emissive.b;
      if (emissiveSum > 0.6 && mat.emissiveIntensity > 0.45) continue;
      if (mat.opacity < 0.95) continue;
      let kind: WeatherKind;
      const c = mat.color;
      if (mat.metalness > 0.4) kind = 'metal';
      else if (c.r > c.b * 1.22) kind = 'wood';
      else if (mat.flatShading && c.getHSL({ h: 0, s: 0, l: 0 }).l < 0.2) kind = 'roof';
      else kind = 'stone';
      if (weatherMaterial(mat, kind)) count++;
    }
  });
  return count;
}

/* ------------------------------------------------------------------ */
/* CPU NOISE DISPLACEMENT                                              */
/* ------------------------------------------------------------------ */

function hash3i(ix: number, iy: number, iz: number, seed: number): number {
  let h =
    Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2246822519) + Math.imul(seed, 1274126177);
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967295;
}

export function noise3(x: number, y: number, z: number, seed = 1): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const w = fz * fz * (3 - 2 * fz);
  const c000 = hash3i(ix, iy, iz, seed);
  const c100 = hash3i(ix + 1, iy, iz, seed);
  const c010 = hash3i(ix, iy + 1, iz, seed);
  const c110 = hash3i(ix + 1, iy + 1, iz, seed);
  const c001 = hash3i(ix, iy, iz + 1, seed);
  const c101 = hash3i(ix + 1, iy, iz + 1, seed);
  const c011 = hash3i(ix, iy + 1, iz + 1, seed);
  const c111 = hash3i(ix + 1, iy + 1, iz + 1, seed);
  return lerp(
    lerp(lerp(c000, c100, u), lerp(c010, c110, u), v),
    lerp(lerp(c001, c101, u), lerp(c011, c111, u), v),
    w,
  );
}

export function fbm3(x: number, y: number, z: number, seed = 1, octaves = 3): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let f = 1;
  for (let o = 0; o < octaves; o++) {
    sum += noise3(x * f, y * f, z * f, seed + o * 53) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
}

/**
 * Push vertices along a multi-octave 3D noise field. Radial displacement is
 * seam-safe on geometry with duplicated edge vertices (boxes, capsules).
 */
export function displaceGeometryNoise(
  geo: THREE.BufferGeometry,
  amplitude: number,
  frequency: number,
  seed = 1,
  radial = true,
): THREE.BufferGeometry {
  geo.computeBoundingBox();
  const center = new THREE.Vector3();
  geo.boundingBox!.getCenter(center);
  geo.computeVertexNormals();
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const nrm = geo.attributes.normal as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (radial) {
      n.copy(v).sub(center);
      if (n.lengthSq() < 1e-6) n.set(0, 1, 0);
      n.normalize();
    } else {
      n.fromBufferAttribute(nrm, i);
    }
    const d =
      (fbm3(v.x * frequency + 3.1, v.y * frequency + 7.7, v.z * frequency - 1.9, seed, 3) - 0.5) * 2 * amplitude;
    v.addScaledVector(n, d);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/** Small deterministic RNG helper re-exported for the new graphics modules. */
export { mulberry32 };
