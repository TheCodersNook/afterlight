import * as THREE from 'three';
import { clamp, lerp, mulberry32, smoothstep } from '../noise';

/**
 * Shared renderer modules for AFTERLIGHT's rendering layer.
 *
 * This file owns:
 *  - high-detail procedural PBR texture sets (albedo / normal / roughness / AO)
 *    with layered weathering: bark fissures, slate shingles, rust, moss, lichen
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
  | 'concrete'
  | 'ground';

export const WEATHER_KINDS: WeatherKind[] = [
  'wood',
  'woodDark',
  'stone',
  'rock',
  'metal',
  'roof',
  'fabric',
  'bark',
  'leaf',
  'moss',
  'concrete',
  'ground',
];

/** Per-kind texture resolution. Hero surfaces get 512px maps. */
const KIND_SIZE: Record<WeatherKind, number> = {
  wood: 512,
  woodDark: 512,
  stone: 512,
  rock: 512,
  metal: 512,
  roof: 512,
  bark: 512,
  leaf: 512,
  concrete: 512,
  ground: 512,
  fabric: 256,
  moss: 256,
};

/** Height-field to normal-map strength. */
const KIND_NORMAL_STRENGTH: Record<WeatherKind, number> = {
  wood: 3.8,
  woodDark: 3.8,
  stone: 4.0,
  rock: 4.2,
  metal: 3.0,
  roof: 4.4,
  bark: 4.6,
  leaf: 2.1,
  concrete: 2.8,
  ground: 3.9,
  fabric: 3.2,
  moss: 2.6,
};

/** Material-space normal scale so each surface reads with a natural relief. */
const KIND_NORMAL_SCALE: Record<WeatherKind, number> = {
  wood: 0.85,
  woodDark: 0.85,
  stone: 1.0,
  rock: 1.05,
  metal: 0.7,
  roof: 1.05,
  bark: 1.2,
  leaf: 0.62,
  concrete: 0.85,
  ground: 1.0,
  fabric: 0.75,
  moss: 0.72,
};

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
/** Wall-clock cost of building each procedural PBR set (milliseconds). */
export const PBR_BUILD_TIMINGS: Record<string, number> = {};

interface Texel {
  r: number;
  g: number;
  b: number;
  rough: number;
  height: number;
}

function sampleKind(kind: WeatherKind, u: number, v: number): Texel {
  // Base multiscale noise shared by every surface. Colours stay mostly bright
  // so materials tint the maps instead of being replaced by them.
  const fine = pFbm(u, v, 14, 3, 911);
  const broad = pFbm(u, v, 4, 2, 131);
  let r = 0.9;
  let g = 0.9;
  let b = 0.9;
  let rough = 0.86;
  let height = 0.5 + (fine - 0.5) * 0.34 + (broad - 0.5) * 0.4;

  switch (kind) {
    case 'wood':
    case 'woodDark': {
      const grain = pFbm(u * 6.4, v * 0.4, 8, 3, 51);
      const fineGrain = pFbm(u * 14, v * 0.8, 12, 2, 57);
      const knotField = pFbm(u * 3.1, v * 1.3, 5, 2, 87);
      const knot = smoothstep(0.66, 0.82, knotField) * smoothstep(0.45, 0.75, broad);
      const groove = smoothstep(0.54, 0.66, grain) * (1 - smoothstep(0.7, 0.82, grain));
      const split = smoothstep(0.04, 0.0, Math.abs(pFbm(u * 5.2, v * 0.45, 7, 2, 301) - 0.5));
      const warm = broad * 0.05;
      r = lerp(0.8, 0.97, broad) + (fineGrain - 0.5) * 0.2 - groove * 0.24 - split * 0.32 - knot * 0.24 + warm;
      g = lerp(0.76, 0.92, broad) + (fineGrain - 0.5) * 0.18 - groove * 0.26 - split * 0.34 - knot * 0.26 + warm * 0.5;
      b = lerp(0.69, 0.85, broad) + (fineGrain - 0.5) * 0.16 - groove * 0.27 - split * 0.34 - knot * 0.24;
      rough = lerp(0.7, 0.95, fineGrain) + groove * 0.06 + split * 0.07;
      height = 0.48 + (grain - 0.5) * 0.72 + (fineGrain - 0.5) * 0.28 - groove * 0.2 - split * 0.5 - knot * 0.12;
      if (kind === 'woodDark') {
        r *= 0.8;
        g *= 0.82;
        b *= 0.85;
      }
      break;
    }
    case 'stone':
    case 'rock':
    case 'concrete': {
      const crackField = Math.abs(pFbm(u, v, 6, 3, 419) * 2 - 1);
      const microCrack = Math.abs(pFbm(u, v, 13, 2, 371) * 2 - 1);
      const veins = smoothstep(0.075, 0.005, crackField);
      const hair = smoothstep(0.035, 0.0, microCrack) * 0.7;
      const pits = smoothstep(0.68, 0.86, pFbm(u, v, 24, 2, 303));
      const strata = pFbm(u * 1.1 + v * 0.4, v * 5.2, 7, 2, 55);
      const lichen = smoothstep(0.68, 0.84, pFbm(u * 2.2, v * 2.2, 9, 2, 717));
      const mossMask = smoothstep(
        0.56,
        0.82,
        broad * 0.55 + pFbm(u, v, 5, 2, 277) * 0.52 + (1 - crackField) * 0.08,
      );
      let base: number;
      if (kind === 'rock') base = lerp(0.62, 0.86, broad) + (strata - 0.5) * 0.22 + (fine - 0.5) * 0.16;
      else if (kind === 'concrete') base = lerp(0.72, 0.92, broad) + (fine - 0.5) * 0.12;
      else base = lerp(0.68, 0.9, broad) + (strata - 0.5) * 0.1 + (fine - 0.5) * 0.14;
      const dark = veins * 0.3 + hair * 0.2 + pits * 0.16;
      r = base - dark;
      g = base + 0.025 - dark * 1.02;
      b = base + 0.035 - dark * 1.05;
      if (kind === 'rock') {
        r += 0.02;
        g += 0.005;
        b -= 0.01;
      }
      if (kind === 'concrete') {
        // Formwork board seams and tie holes.
        const seam = smoothstep(0.045, 0.0, Math.abs(((v * 4) % 1) - 0.5));
        const tie = smoothstep(0.055, 0.02, Math.hypot(((u * 3) % 1) - 0.5, ((v * 4) % 1) - 0.25));
        r -= seam * 0.09 + tie * 0.1;
        g -= seam * 0.09 + tie * 0.1;
        b -= seam * 0.08 + tie * 0.1;
      }
      const lichenAmt = lichen * (kind === 'rock' ? 0.34 : 0.24);
      r = lerp(r, 0.74, lichenAmt);
      g = lerp(g, 0.8, lichenAmt);
      b = lerp(b, 0.68, lichenAmt);
      const mossAmt = mossMask * (kind === 'concrete' ? 0.42 : 0.62);
      r = lerp(r, 0.34, mossAmt);
      g = lerp(g, 0.56, mossAmt);
      b = lerp(b, 0.28, mossAmt);
      rough = clamp(lerp(0.7, 0.95, fine) + mossAmt * 0.08 + veins * 0.04 - lichenAmt * 0.05, 0, 1);
      height =
        0.46 +
        (broad - 0.5) * 0.46 +
        (fine - 0.5) * 0.24 +
        (strata - 0.5) * (kind === 'rock' ? 0.3 : 0.1) -
        veins * 0.3 -
        hair * 0.16 -
        pits * 0.16 -
        lichenAmt * 0.05 +
        mossAmt * 0.05;
      break;
    }
    case 'roof': {
      // Overlapping slate courses: staggered shingles, chipped tone, mossy lips.
      const rows = 7;
      const cols = 6;
      const rowF = v * rows;
      const row = Math.floor(rowF);
      const vy = rowF - row;
      const offset = row % 2 === 0 ? 0 : 0.5;
      const colF = u * cols + offset;
      const col = Math.floor(colF);
      const ux = colF - col;
      const chip = hash2i(col, row, 44) - 0.5;
      const warmSlate = hash2i(col, row, 97) > 0.74;
      const edge = smoothstep(0.0, 0.07, ux) * (1 - smoothstep(0.93, 1.0, ux));
      const seamU = 1 - edge;
      const courseShadow = smoothstep(0.86, 1.0, vy) * 0.55 + (1 - smoothstep(0.0, 0.1, vy)) * 0.3;
      const tone = 0.76 + chip * 0.2 + (fine - 0.5) * 0.22 + (broad - 0.5) * 0.1;
      r = tone * (warmSlate ? 0.96 : 0.78);
      g = tone * (warmSlate ? 0.88 : 0.86);
      b = tone * (warmSlate ? 0.78 : 0.9);
      r -= seamU * 0.3 + courseShadow * 0.34;
      g -= seamU * 0.3 + courseShadow * 0.34;
      b -= seamU * 0.28 + courseShadow * 0.34;
      const roofMoss = smoothstep(0.62, 0.82, pFbm(u, v, 5, 2, 277) * 0.5 + broad * 0.4 + vy * 0.2);
      r = lerp(r, 0.33, roofMoss * 0.55);
      g = lerp(g, 0.52, roofMoss * 0.6);
      b = lerp(b, 0.28, roofMoss * 0.5);
      rough = clamp(lerp(0.58, 0.86, fine) + roofMoss * 0.1 + courseShadow * 0.06, 0, 1);
      height =
        0.5 +
        vy * 0.26 +
        chip * 0.14 +
        (fine - 0.5) * 0.16 -
        seamU * 0.34 -
        (1 - smoothstep(0.0, 0.12, vy)) * 0.25 +
        roofMoss * 0.04;
      break;
    }
    case 'metal': {
      const brushed = pFbm(u * 12, v * 0.22, 16, 2, 611);
      const scratch = smoothstep(0.76, 0.9, pFbm(u * 16, v * 0.3, 22, 2, 655));
      const rustField = pFbm(u, v, 6, 3, 149) * 0.62 + fine * 0.28 + broad * 0.1;
      const rust = smoothstep(0.52, 0.7, rustField);
      const pit = smoothstep(0.72, 0.88, pFbm(u, v, 20, 2, 183));
      const base = lerp(0.68, 0.94, broad) + (brushed - 0.5) * 0.26 + scratch * 0.12;
      r = base + 0.02;
      g = base + 0.03;
      b = base + 0.05;
      const rr = 0.82 + (fine - 0.5) * 0.2;
      r = lerp(r, rr, rust * 0.86);
      g = lerp(g, rr * 0.56, rust * 0.84);
      b = lerp(b, rr * 0.3, rust * 0.86);
      rough = clamp(lerp(0.24, 0.52, fine) + rust * 0.42 + pit * 0.1 + scratch * 0.06, 0, 1);
      height =
        0.54 +
        (brushed - 0.5) * 0.26 +
        (fine - 0.5) * 0.1 -
        rust * 0.12 * (0.5 + pit) +
        pit * 0.1 -
        scratch * 0.2;
      break;
    }
    case 'fabric': {
      const twill = Math.sin((u + v) * 160 * Math.PI) * 0.5 + 0.5;
      const weaveU = Math.sin(u * 220 * Math.PI) * 0.5 + 0.5;
      const weaveV = Math.sin(v * 220 * Math.PI) * 0.5 + 0.5;
      const weave = weaveU * weaveV;
      const mix = twill * 0.55 + weave * 0.45;
      const fold = pFbm(u * 2.2, v * 2.2, 5, 2, 811);
      const stain = smoothstep(0.56, 0.8, broad);
      r = lerp(0.84, 1.0, fold) - stain * 0.16 - (1 - mix) * 0.08;
      g = lerp(0.82, 0.97, fold) - stain * 0.18 - (1 - mix) * 0.08;
      b = lerp(0.78, 0.94, fold) - stain * 0.2 - (1 - mix) * 0.08;
      rough = 0.88 + (1 - mix) * 0.08;
      height = 0.5 + (mix - 0.5) * 0.2 + (fold - 0.5) * 0.3 + (fine - 0.5) * 0.16 - stain * 0.12;
      break;
    }
    case 'bark': {
      const ridge = pFbm(u * 5.4, v * 0.36, 8, 3, 211);
      const ridge2 = pFbm(u * 12, v * 0.5, 10, 2, 293);
      const plate = 1 - Math.abs(ridge * 2 - 1);
      const fissure = smoothstep(0.4, 0.08, plate);
      const hCrack = smoothstep(0.055, 0.0, Math.abs(pFbm(u * 3.4, v * 2.4, 8, 2, 617) - 0.5));
      const lichen = smoothstep(0.7, 0.86, pFbm(u * 3.5, v * 3.5, 8, 2, 401));
      const moss = smoothstep(0.56, 0.8, broad * 0.52 + pFbm(u, v, 5, 2, 631) * 0.5);
      const tone = 0.68 + plate * 0.28 + (ridge2 - 0.5) * 0.22 + (fine - 0.5) * 0.14;
      r = tone;
      g = tone * 0.9;
      b = tone * 0.8;
      r -= fissure * 0.24 + hCrack * 0.24;
      g -= fissure * 0.24 + hCrack * 0.24;
      b -= fissure * 0.22 + hCrack * 0.22;
      r = lerp(r, 0.72, lichen * 0.34);
      g = lerp(g, 0.78, lichen * 0.34);
      b = lerp(b, 0.64, lichen * 0.3);
      r = lerp(r, 0.38, moss * 0.5);
      g = lerp(g, 0.58, moss * 0.55);
      b = lerp(b, 0.3, moss * 0.48);
      rough = lerp(0.8, 0.98, fine) + moss * 0.03;
      height = 0.26 + plate * 0.58 + (ridge2 - 0.5) * 0.2 - hCrack * 0.32 + (fine - 0.5) * 0.1;
      break;
    }
    case 'moss':
    case 'leaf': {
      const cells = pFbm(u, v, 16, 3, 97);
      const fineCells = pFbm(u, v, 34, 2, 171);
      const speck = smoothstep(0.66, 0.84, fineCells);
      const vein = smoothstep(0.055, 0.0, Math.abs(pFbm(u * 5.5, v * 2.8, 8, 2, 53) - 0.5));
      const mottled = smoothstep(0.45, 0.8, broad);
      r = lerp(0.82, 1.0, cells) + (mottled - 0.5) * 0.12 - speck * 0.12 - vein * 0.08;
      g = lerp(0.87, 1.0, cells) + (mottled - 0.5) * 0.12 - speck * 0.07 - vein * 0.05;
      b = lerp(0.8, 0.98, cells) + (mottled - 0.5) * 0.1 - speck * 0.12 - vein * 0.08;
      rough = 0.82 + fine * 0.14 - vein * 0.1;
      height = 0.44 + (cells - 0.5) * 0.4 + (fineCells - 0.5) * 0.24 + vein * 0.16 + mottled * 0.08;
      break;
    }
    case 'ground': {
      const clump = pFbm(u, v, 6, 3, 331);
      const grassMask = smoothstep(0.46, 0.72, clump * 0.68 + fine * 0.32);
      const stone = smoothstep(0.72, 0.86, pFbm(u, v, 16, 2, 477));
      const leafFleck = smoothstep(0.76, 0.88, pFbm(u * 2.2, v * 2.2, 10, 2, 591));
      const rootField = Math.abs(pFbm(u * 2.4, v * 1.0, 6, 2, 661) - 0.5);
      const root = smoothstep(0.032, 0.0, rootField) * smoothstep(0.45, 0.72, broad);
      const damp = smoothstep(0.56, 0.4, clump);
      const soil = 0.64 + (broad - 0.5) * 0.24 + (fine - 0.5) * 0.2;
      r = soil;
      g = soil * 0.96;
      b = soil * 0.86;
      r = lerp(r, 0.46, grassMask * 0.5);
      g = lerp(g, 0.64, grassMask * 0.55);
      b = lerp(b, 0.4, grassMask * 0.46);
      r = lerp(r, 0.72, stone * 0.5);
      g = lerp(g, 0.76, stone * 0.5);
      b = lerp(b, 0.72, stone * 0.48);
      r = lerp(r, 0.7, leafFleck * 0.45);
      g = lerp(g, 0.55, leafFleck * 0.42);
      b = lerp(b, 0.34, leafFleck * 0.4);
      r -= root * 0.28;
      g -= root * 0.28;
      b -= root * 0.24;
      rough = clamp(lerp(0.8, 0.97, fine) - damp * 0.34 + stone * 0.05, 0, 1);
      height =
        0.46 +
        (clump - 0.5) * 0.46 +
        (fine - 0.5) * 0.24 +
        grassMask * 0.1 +
        stone * 0.24 +
        leafFleck * 0.1 -
        root * 0.38;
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

  const buildStart = performance.now();
  const size = KIND_SIZE[kind];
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
  const normalStrength = KIND_NORMAL_STRENGTH[kind];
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
      const cavity = 0.46 + 0.54 * smoothstep(0.16, 0.84, heights[i]);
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
    tex.anisotropy = 8;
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
  PBR_BUILD_TIMINGS[kind] = Math.round(performance.now() - buildStart);
  return set;
}

function cloneRepeated(tex: THREE.CanvasTexture, repeat: number): THREE.CanvasTexture {
  const clone = tex.clone() as THREE.CanvasTexture;
  clone.wrapS = THREE.RepeatWrapping;
  clone.wrapT = THREE.RepeatWrapping;
  clone.repeat.set(repeat, repeat);
  clone.anisotropy = 8;
  clone.needsUpdate = true;
  return clone;
}

/** Attach a procedural weathered PBR texture set to a standard material. */
export function weatherMaterial(mat: THREE.MeshStandardMaterial, kind: WeatherKind, repeat = 1): boolean {
  if (mat.userData.weatherKind) return false;
  if (!(mat instanceof THREE.MeshStandardMaterial)) return false;
  const maps = getMaps(kind);
  const isLeaf = kind === 'leaf' || kind === 'moss';
  const tiled = repeat !== 1;
  mat.map = tiled ? cloneRepeated(maps.map, repeat) : maps.map;
  mat.roughnessMap = tiled ? cloneRepeated(maps.roughnessMap, repeat) : maps.roughnessMap;
  mat.normalMap = tiled ? cloneRepeated(maps.normalMap, repeat) : maps.normalMap;
  mat.aoMap = tiled ? cloneRepeated(maps.aoMap, repeat) : maps.aoMap;
  const ns = KIND_NORMAL_SCALE[kind];
  mat.normalScale.set(ns, ns);
  mat.aoMapIntensity = isLeaf ? 0.38 : 0.88;
  mat.envMapIntensity = 0.9;
  mat.userData.weatherKind = kind;
  mat.userData.weatherRepeat = repeat;
  mat.needsUpdate = true;
  return true;
}

/**
 * Add tiled micro-relief (normal, roughness, AO) to the terrain. The terrain
 * keeps its authored colour map; these maps supply close-up surface detail.
 */
export function addGroundDetailMaterial(mat: THREE.MeshStandardMaterial, repeat = 46): void {
  const maps = getMaps('ground');
  mat.normalMap = cloneRepeated(maps.normalMap, repeat);
  mat.normalScale.set(1.05, 1.05);
  mat.roughnessMap = cloneRepeated(maps.roughnessMap, repeat);
  mat.aoMap = cloneRepeated(maps.aoMap, repeat);
  mat.aoMapIntensity = 0.55;
  mat.userData.weatherKind = 'ground';
  mat.needsUpdate = true;
}

/**
 * Traverse a scene graph and add weathering to every opaque, untextured
 * standard material (structures, props, landmarks) that is not already done.
 */
export function weatherSceneMaterials(root: THREE.Object3D): number {
  let count = 0;
  const seen = new Set<THREE.Material>();
  const hsl = { h: 0, s: 0, l: 0 };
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
      c.getHSL(hsl);
      if (mat.metalness > 0.35) kind = 'metal';
      else if (c.g > c.r * 1.12 && c.g > c.b * 1.03 && mat.flatShading) kind = 'leaf';
      else if (c.r > c.b * 1.2) kind = 'wood';
      else if (mat.flatShading && hsl.l < 0.22) kind = 'roof';
      else if (hsl.l > 0.36 && hsl.s < 0.16) kind = 'concrete';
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
