import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { POND } from '../data';
import { mulberry32, smoothstep } from '../noise';
import {
  SSS_UNIFORMS,
  WIND_UNIFORMS,
  addSubsurface,
  addWindSway,
  displaceGeometryNoise,
  fbm3,
  weatherMaterial,
  weatherSceneMaterials,
} from './materials';
import { PondSystem } from './water';
import type { NightTheme, World } from '../world';

interface FractalVariant {
  branchGeo: THREE.BufferGeometry;
  leafGeo: THREE.BufferGeometry;
  tips: THREE.Vector3[];
}

interface TreeSpot {
  x: number;
  z: number;
  rot: number;
  scale: number;
  variant: number;
}

interface BounceLight {
  light: THREE.PointLight;
}

const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ */
/* FRACTAL BRANCHING TREE GENERATOR                                    */
/* ------------------------------------------------------------------ */

function generateFractalTree(seed: number): FractalVariant {
  const rng = mulberry32(seed);
  const segments: THREE.BufferGeometry[] = [];
  const leaves: THREE.BufferGeometry[] = [];
  const tips: THREE.Vector3[] = [];
  const maxDepth = 4;

  const addLeafCluster = (pos: THREE.Vector3, size: number, extra = 1): void => {
    const cluster = new THREE.IcosahedronGeometry(1, 0);
    const euler = new THREE.Euler(rng() * Math.PI, rng() * Math.PI * 2, rng() * Math.PI);
    const scale = new THREE.Vector3(
      size * (0.85 + rng() * 0.5),
      size * (0.55 + rng() * 0.32) * extra,
      size * (0.85 + rng() * 0.5),
    );
    cluster.applyMatrix4(new THREE.Matrix4().compose(pos.clone(), new THREE.Quaternion().setFromEuler(euler), scale));
    leaves.push(cluster);
  };

  const grow = (start: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, depth: number): void => {
    const end = start.clone().addScaledVector(dir, len);
    const topRad = rad * 0.64;
    const seg = new THREE.CylinderGeometry(topRad, rad, len, depth > 2 ? 6 : 4, 1, true);
    seg.translate(0, len / 2, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
    seg.applyQuaternion(q);
    seg.translate(start.x, start.y, start.z);
    segments.push(seg);

    if (depth <= 0 || rad < 0.03) {
      tips.push(end.clone());
      addLeafCluster(end, 0.62 + rng() * 0.55);
      return;
    }

    // A couple of leafy tufts along the upper boughs breaks up the silhouette.
    if (depth <= 2 && rng() < 0.72) {
      addLeafCluster(start.clone().addScaledVector(dir, len * 0.62), 0.48 + rng() * 0.42, 0.9);
    }

    const children = depth >= 3 ? 3 : rng() < 0.42 ? 3 : 2;
    const axisBase = new THREE.Vector3().crossVectors(dir, Math.abs(dir.y) > 0.82 ? new THREE.Vector3(1, 0, 0.2) : UP);
    if (axisBase.lengthSq() < 1e-4) axisBase.set(1, 0, 0);
    axisBase.normalize();
    const yawOffset = rng() * Math.PI * 2;
    for (let c = 0; c < children; c++) {
      const yaw = yawOffset + (c / children) * Math.PI * 2 + (rng() - 0.5) * 0.7;
      const spread = 0.42 + rng() * 0.38;
      const axis = axisBase.clone().applyAxisAngle(dir, yaw);
      const childDir = dir.clone().applyAxisAngle(axis, spread);
      childDir.y += 0.13;
      childDir.normalize();
      const childStart = depth >= 3 ? start.clone().addScaledVector(dir, len * (0.72 + rng() * 0.28)) : end;
      grow(childStart, childDir, len * (0.65 + rng() * 0.09), topRad * (0.76 + rng() * 0.08), depth - 1);
    }
  };

  const trunkDir = new THREE.Vector3((rng() - 0.5) * 0.14, 1, (rng() - 0.5) * 0.14).normalize();
  grow(new THREE.Vector3(0, 0, 0), trunkDir, 2.9, 0.4, maxDepth);

  const branchGeo = mergeGeometries(segments, false);
  const leafGeo = mergeGeometries(leaves, false);
  if (!branchGeo || !leafGeo) throw new Error('Fractal tree geometry merge failed');
  branchGeo.computeBoundingSphere();
  leafGeo.computeBoundingSphere();
  return { branchGeo, leafGeo, tips };
}

/* ------------------------------------------------------------------ */
/* PROCEDURAL BOULDER + VERTEX-COLOUR MOSS                             */
/* ------------------------------------------------------------------ */

function makeBoulderGeometry(seed: number): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1, 2);
  displaceGeometryNoise(geo, 0.32, 1.3, seed, true);
  geo.scale(1.08, 0.72, 0.95);
  geo.computeVertexNormals();
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const nrm = geo.attributes.normal as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const up = smoothstep(0.08, 0.85, nrm.getY(i));
    const patch = fbm3(x * 1.7 + seed * 0.31, y * 1.7 + 3.2, z * 1.7 - 1.4, seed + 17, 3);
    const moss = smoothstep(0.46, 0.78, up * 0.72 + patch * 0.5) * 0.58;
    const damp = smoothstep(-0.15, -0.85, y) * 0.24;
    const gray = 0.62 + patch * 0.22 - damp;
    colors[i * 3] = gray * (1 - moss) + 0.46 * moss;
    colors[i * 3 + 1] = gray * (1 - moss) + 0.62 * moss;
    colors[i * 3 + 2] = gray * 0.97 * (1 - moss) + 0.42 * moss;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

/* ------------------------------------------------------------------ */
/* GRAPHICS FX ORCHESTRATOR                                            */
/* ------------------------------------------------------------------ */

export interface GraphicsDebugInfo {
  noiseDisplacement: string;
  fractalBranching: { variants: number; instancedTrees: number; heroTree: boolean; segments: number };
  instancing: { instancedMeshes: number };
  pbrMaterials: { weatheredMaterials: number; textureSets: number };
  weathering: string;
  ambientOcclusion: string;
  waterRefraction: { enabled: boolean; target: string };
  caustics: { enabled: boolean; mode: string };
  subsurfaceScattering: { enabled: boolean; materials: number };
  windSimulation: { direction: [number, number]; strength: number; leaves: number; dust: number };
  volumetricLight: { shafts: number; flashlightBeam: boolean };
  globalIllumination: { envMap: boolean; environmentIntensity: number; bounceLights: number };
  depthOfField: boolean;
  colorGrading: boolean;
  heroTreePos: [number, number];
}

export class GraphicsFx {
  readonly pond: PondSystem;
  readonly group = new THREE.Group();

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private world: World;

  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private fractalMeshes: THREE.InstancedMesh[] = [];
  private shaftMat: THREE.ShaderMaterial | null = null;
  private shaftGroup = new THREE.Group();
  private flashBeam: THREE.Mesh | null = null;
  private flashBeamMat: THREE.ShaderMaterial | null = null;
  private heroGroup: THREE.Group | null = null;
  private heroLight: THREE.PointLight | null = null;
  private heroPodsMat: THREE.MeshStandardMaterial | null = null;
  private ruinLight: THREE.PointLight | null = null;
  private pondsLightSeen = false;
  private bounceLights: BounceLight[] = [];
  private leafMesh: THREE.InstancedMesh | null = null;
  private leafState: Array<{ x: number; z: number; y: number; phase: number; spin: number; size: number }> = [];
  private heroMushrooms: THREE.Group[] = [];
  private dust: THREE.Points | null = null;
  private dustBase: Float32Array | null = null;
  private dustPhase: Float32Array | null = null;
  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();
  private tmpColorB = new THREE.Color();

  readonly stats = {
    fractalVariants: 3,
    instancedTrees: 0,
    fractalSegments: 0,
    heroTree: false,
    weathered: 0,
    sssMaterials: 6,
    instancedMeshes: 0,
    boulders: 0,
    shafts: 0,
    leaves: 0,
    dust: 0,
    bounceLights: 0,
    heroX: 0,
    heroZ: 0,
  };

  constructor(scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, world: World) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.world = world;
    this.group.name = 'graphics-fx';

    // Global illumination support: image-based light probe baked from a tiny
    // procedural night environment (cool sky, moon card, ember bounce, water glow).
    this.buildEnvironmentMap();

    // Screen-space refraction + caustics pond.
    this.pond = new PondSystem(scene, world);

    // Weather every opaque existing structure material with procedural PBR maps.
    this.stats.weathered += weatherSceneMaterials(scene);

    this.buildFractalTrees();
    this.buildBouldersAndRuins();
    this.buildVolumetricShafts();
    this.buildFlashlightBeam();
    this.buildBounceLights();
    this.buildWindParticles();

    scene.add(this.group);

    // Count instancing already present in the forest plus the new meshes.
    let instanced = 0;
    scene.traverse((o) => {
      if ((o as THREE.InstancedMesh).isInstancedMesh) instanced++;
    });
    this.stats.instancedMeshes = instanced;
  }

  /* ---------------------------- GI ENV MAP ---------------------------- */

  private buildEnvironmentMap(): void {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    const disposables: Array<{ dispose: () => void }> = [];

    const domeMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 top = vec3(0.11, 0.23, 0.34);
          vec3 horizon = vec3(0.09, 0.2, 0.23);
          vec3 ground = vec3(0.025, 0.05, 0.04);
          vec3 col = mix(horizon, top, smoothstep(0.5, 0.95, h));
          col = mix(ground, col, smoothstep(0.38, 0.56, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(40, 24, 16), domeMat);
    envScene.add(dome);
    disposables.push(dome.geometry, domeMat);

    const addCard = (color: [number, number, number], size: number, pos: [number, number, number]): void => {
      const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
      mat.color.setRGB(color[0], color[1], color[2]);
      const geo = new THREE.PlaneGeometry(size, size);
      const card = new THREE.Mesh(geo, mat);
      card.position.set(pos[0], pos[1], pos[2]);
      card.lookAt(0, 0, 0);
      envScene.add(card);
      disposables.push(geo, mat);
    };
    // Moon, cool water glow, and a warm campfire bounce card near the horizon.
    addCard([2.8, 3.6, 4.8], 6, [-11, 15, 10]);
    addCard([0.7, 2.4, 2.7], 9, [-14, 3, -8]);
    addCard([3.2, 1.7, 0.7], 7, [15, 2, -6]);

    const rt = pmrem.fromScene(envScene, 0.045, 0.1, 100);
    this.envRenderTarget = rt;
    this.scene.environment = rt.texture;
    this.scene.environmentIntensity = 0.36;
    pmrem.dispose();
    for (const d of disposables) d.dispose();
  }

  /* --------------------------- FRACTAL TREES -------------------------- */

  private buildFractalTrees(): void {
    const variants: FractalVariant[] = [
      generateFractalTree(1701),
      generateFractalTree(2718),
      generateFractalTree(3141),
    ];
    const rng = mulberry32(55021);
    const spots: TreeSpot[] = [];
    const placed: Array<{ x: number; z: number }> = [];

    const tryPlace = (x: number, z: number, minDist: number, checkWorld: boolean, radius = 1.1): boolean => {
      if (Math.hypot(x, z) > 92) return false;
      if (dist2(x, z, POND.x, POND.z) < POND.clearR + 1.0) return false;
      if (checkWorld && !this.world.isEnvSpotFree(x, z, radius)) return false;
      for (const p of placed) if (dist2(x, z, p.x, p.z) < minDist) return false;
      const scale = 0.82 + rng() * 0.5;
      spots.push({ x, z, rot: rng() * Math.PI * 2, scale, variant: spots.length % 3 });
      placed.push({ x, z });
      this.world.addEnvObstacle(x, z, 0.5 * scale + 0.18);
      return true;
    };

    // Ring of branching pines and rowans framing the moonwell clearing.
    for (let i = 0; i < 26; i++) {
      const a = rng() * Math.PI * 2;
      const r = POND.clearR + 1.4 + rng() * 11.5;
      tryPlace(POND.x + Math.cos(a) * r, POND.z + Math.sin(a) * r, 3.4, true, 1.2);
    }
    // Glade corridor between camp and the pond.
    for (let i = 0; i < 14; i++) {
      const t = 0.15 + rng() * 0.75;
      const bx = -8 + (POND.x + 7 - -8) * t;
      const bz = 3 + (POND.z + 2 - 3) * t;
      const side = rng() < 0.5 ? -1 : 1;
      const off = 4.2 + rng() * 4.2;
      tryPlace(bx + side * off * 0.55, bz + side * off * 0.84, 3.2, true, 1.1);
    }
    // Scattered across the wider forest to add fractal silhouettes in every direction.
    let attempts = 0;
    while (spots.length < 48 && attempts < 400) {
      attempts++;
      const a = rng() * Math.PI * 2;
      const r = 20 + Math.sqrt(rng()) * 62;
      tryPlace(Math.cos(a) * r, Math.sin(a) * r, 4.2, true, 1.4);
    }

    const branchMat = new THREE.MeshStandardMaterial({ color: 0x766857, roughness: 0.95, metalness: 0.02 });
    weatherMaterial(branchMat, 'bark');
    addWindSway(branchMat, { amount: 0.018, heightMin: 0.8, heightMax: 8.5, frequency: 1.2 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true });
    weatherMaterial(canopyMat, 'leaf');
    addWindSway(canopyMat, { amount: 0.055, heightMin: 1.6, heightMax: 8.8, frequency: 1.42 });
    addSubsurface(canopyMat, { color: 0x4fae90, strength: 0.36, power: 2.3 });
    this.stats.sssMaterials++;

    for (let v = 0; v < variants.length; v++) {
      const variant = variants[v];
      const list = spots.filter((s) => s.variant === v);
      if (!list.length) continue;
      this.stats.fractalSegments += variant.branchGeo.attributes.position.count / 3;
      const branches = new THREE.InstancedMesh(variant.branchGeo, branchMat, list.length);
      branches.castShadow = true;
      branches.receiveShadow = true;
      branches.name = `fractal-branches-${v}`;
      const canopy = new THREE.InstancedMesh(variant.leafGeo, canopyMat, list.length);
      canopy.castShadow = true;
      canopy.name = `fractal-canopy-${v}`;
      for (let i = 0; i < list.length; i++) {
        const s = list[i];
        const y = this.world.terrainHeight(s.x, s.z);
        this.dummy.position.set(s.x, y - 0.08, s.z);
        this.dummy.rotation.set(0, s.rot, 0);
        this.dummy.scale.setScalar(s.scale);
        this.dummy.updateMatrix();
        branches.setMatrixAt(i, this.dummy.matrix);
        canopy.setMatrixAt(i, this.dummy.matrix);

        const bark = 0.68 + rng() * 0.25;
        this.tmpColor.setRGB(0.56 * bark, 0.5 * bark, 0.43 * bark);
        branches.setColorAt(i, this.tmpColor);
        this.tmpColor.setHSL(0.36 + rng() * 0.06, 0.26 + rng() * 0.14, 0.14 + rng() * 0.07);
        canopy.setColorAt(i, this.tmpColor);
      }
      branches.instanceMatrix.needsUpdate = true;
      canopy.instanceMatrix.needsUpdate = true;
      if (branches.instanceColor) branches.instanceColor.needsUpdate = true;
      if (canopy.instanceColor) canopy.instanceColor.needsUpdate = true;
      this.fractalMeshes.push(branches, canopy);
      this.group.add(branches, canopy);
    }
    this.stats.instancedTrees = spots.length;

    // Hero elder tree on the far bank: larger, deeper recursion, luminous pods.
    const heroVariant = variants[0];
    const heroRng = mulberry32(8802);
    let heroX = POND.x - 9.4;
    let heroZ = POND.z + 9.6;
    for (let i = 0; i < 14; i++) {
      const a = Math.PI * 0.62 + i * 0.19;
      const r = POND.clearR + 2.7 + (i % 3) * 0.9;
      const cx = POND.x + Math.cos(a) * r;
      const cz = POND.z + Math.sin(a) * r;
      if (this.world.isEnvSpotFree(cx, cz, 1.9)) {
        heroX = cx;
        heroZ = cz;
        break;
      }
    }
    const heroY = this.world.terrainHeight(heroX, heroZ);
    const hero = new THREE.Group();
    hero.name = 'elder-tree';
    hero.position.set(heroX, heroY - 0.15, heroZ);
    hero.rotation.y = 0.7;
    hero.scale.setScalar(1.75);
    // The hero tree is a single mesh (not instanced), so it needs its own
    // canopy material with a real dark-leaf base colour instead of white.
    const heroCanopyMat = new THREE.MeshStandardMaterial({ color: 0x3d7263, roughness: 0.9, flatShading: true });
    weatherMaterial(heroCanopyMat, 'leaf');
    addWindSway(heroCanopyMat, { amount: 0.05, heightMin: 1.8, heightMax: 8.6, frequency: 1.28 });
    addSubsurface(heroCanopyMat, { color: 0x4fae90, strength: 0.32, power: 2.3 });
    this.stats.sssMaterials++;
    const heroBranches = new THREE.Mesh(heroVariant.branchGeo, branchMat);
    heroBranches.castShadow = true;
    heroBranches.receiveShadow = true;
    const heroCanopy = new THREE.Mesh(heroVariant.leafGeo, heroCanopyMat);
    heroCanopy.castShadow = true;
    hero.add(heroBranches, heroCanopy);

    // Memory pods hanging in the canopy.
    const podGeo = new THREE.IcosahedronGeometry(0.11, 1);
    const podMat = new THREE.MeshStandardMaterial({
      color: 0x9fe4ec,
      emissive: 0x2eb6c6,
      emissiveIntensity: 1.15,
      roughness: 0.25,
      metalness: 0.15,
    });
    addSubsurface(podMat, { color: 0x9fe4ff, strength: 0.55, power: 1.6 });
    this.stats.sssMaterials++;
    this.heroPodsMat = podMat;
    const podCount = Math.min(9, heroVariant.tips.length);
    for (let i = 0; i < podCount; i++) {
      const tip = heroVariant.tips[Math.floor((i + 0.5) * (heroVariant.tips.length / podCount)) % heroVariant.tips.length];
      const pod = new THREE.Mesh(podGeo, podMat);
      pod.position.set(tip.x + (heroRng() - 0.5) * 0.4, tip.y - 0.35 - heroRng() * 0.5, tip.z + (heroRng() - 0.5) * 0.4);
      pod.scale.setScalar(0.75 + heroRng() * 0.7);
      hero.add(pod);
    }
    // Glowing mushrooms clustered around the roots.
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x8bd2c8,
      emissive: 0x227d84,
      emissiveIntensity: 0.6,
      roughness: 0.55,
    });
    addSubsurface(capMat, { color: 0xa4eee2, strength: 0.55, power: 1.7 });
    this.stats.sssMaterials++;
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x8ca8a4, roughness: 0.85 });
    weatherMaterial(stemMat, 'leaf');
    const mushroomCap = new THREE.SphereGeometry(0.17, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2);
    const mushroomStem = new THREE.CylinderGeometry(0.035, 0.055, 0.24, 6);
    for (let i = 0; i < 11; i++) {
      const a = heroRng() * Math.PI * 2;
      const r = 2.1 + heroRng() * 2.1;
      const mx = heroX + Math.cos(a) * r;
      const mz = heroZ + Math.sin(a) * r;
      const my = this.world.terrainHeight(mx, mz);
      const m = new THREE.Group();
      const cap = new THREE.Mesh(mushroomCap, capMat);
      cap.scale.setScalar(0.8 + heroRng() * 0.9);
      cap.position.y = 0.18 + cap.scale.x * 0.1;
      m.add(cap);
      const stem = new THREE.Mesh(mushroomStem, stemMat);
      stem.position.y = 0.11;
      stem.scale.set(cap.scale.x, cap.scale.x, cap.scale.x);
      m.add(stem);
      m.position.set(mx, my, mz);
      this.scene.add(m);
      this.heroMushrooms.push(m);
    }

    const heroLight = new THREE.PointLight(0x49c4d2, 5.5, 15, 2);
    heroLight.position.set(0.2, 4.6, 0.2);
    hero.add(heroLight);
    this.heroLight = heroLight;
    this.heroGroup = hero;
    this.scene.add(hero);
    this.world.addEnvObstacle(heroX, heroZ, 1.45);
    this.stats.heroTree = true;
    this.stats.heroX = heroX;
    this.stats.heroZ = heroZ;
  }

  /* ------------------------- BOULDERS + RUINS ------------------------- */

  private buildBouldersAndRuins(): void {
    const rng = mulberry32(40217);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0xb7c0ba,
      roughness: 0.9,
      metalness: 0.04,
      vertexColors: true,
      flatShading: true,
    });
    weatherMaterial(rockMat, 'rock');
    rockMat.color.setHex(0x7c8782);

    const geos = [makeBoulderGeometry(101), makeBoulderGeometry(202), makeBoulderGeometry(303)];
    const perVariant: Array<Array<{ x: number; z: number; s: number; sy: number; rot: number }>> = [[], [], []];
    const placedRocks: Array<{ x: number; z: number; r: number }> = [];

    const addBoulder = (x: number, z: number, s: number, variant: number, ignoreClearings: boolean): boolean => {
      if (Math.hypot(x, z) > 92) return false;
      if (!this.world.isEnvSpotFree(x, z, 0.35, ignoreClearings)) return false;
      for (const p of placedRocks) if (dist2(x, z, p.x, p.z) < p.r + s * 0.65 + 0.4) return false;
      perVariant[variant].push({
        x,
        z,
        s,
        sy: 0.78 + rng() * 0.42,
        rot: rng() * Math.PI * 2,
      });
      placedRocks.push({ x, z, r: s * 0.65 });
      this.world.addEnvObstacle(x, z, s * 0.58);
      return true;
    };

    // Shoreline boulders: half-submerged, moss-capped.
    let tries = 0;
    while (perVariant.flat().length < 20 && tries < 500) {
      tries++;
      const a = rng() * Math.PI * 2;
      const r = 7.0 + rng() * 3.8;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const ty = this.world.terrainHeight(x, z);
      if (ty > this.pond.waterY + 1.0) continue;
      addBoulder(x, z, 0.42 + rng() * 0.85, Math.floor(rng() * 3), true);
    }
    // Forest floor erratics.
    tries = 0;
    let total = perVariant.flat().length;
    while (total < 38 && tries < 600) {
      tries++;
      const a = rng() * Math.PI * 2;
      const r = 18 + Math.sqrt(rng()) * 66;
      if (addBoulder(Math.cos(a) * r, Math.sin(a) * r, 0.5 + rng() * 1.25, Math.floor(rng() * 3), false)) total++;
    }

    for (let v = 0; v < 3; v++) {
      const list = perVariant[v];
      if (!list.length) continue;
      const mesh = new THREE.InstancedMesh(geos[v], rockMat, list.length);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `noise-boulders-${v}`;
      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        const y = this.world.terrainHeight(b.x, b.z);
        this.dummy.position.set(b.x, y + b.s * 0.2, b.z);
        this.dummy.rotation.set((rng() - 0.5) * 0.25, b.rot, (rng() - 0.5) * 0.25);
        this.dummy.scale.set(b.s, b.s * b.sy, b.s * (0.85 + rng() * 0.35));
        this.dummy.updateMatrix();
        mesh.setMatrixAt(i, this.dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      this.stats.boulders += list.length;
      this.stats.instancedMeshes++;
      this.group.add(mesh);
    }

    // Procedural ruined stone circle on the eastern shore, with memory glyphs.
    const ruinMat = new THREE.MeshStandardMaterial({ color: 0x4d5659, roughness: 0.93, flatShading: true });
    weatherMaterial(ruinMat, 'stone');
    const runeMat = new THREE.MeshStandardMaterial({
      color: 0x8fe4ee,
      emissive: 0x2fb9ca,
      emissiveIntensity: 1.45,
      roughness: 0.35,
    });
    // Set on the north-east bank so the ruin frames the pond without blocking
    // the natural approach from camp (south-east).
    const ruinAngles = [0.36, 0.6, 0.84, 1.08, 1.32];
    const ruinArcX = POND.x + Math.cos(0.84) * 12.4;
    const ruinArcZ = POND.z + Math.sin(0.84) * 12.4;
    for (let i = 0; i < ruinAngles.length; i++) {
      const a = ruinAngles[i];
      const r = 12.0 + (i % 2) * 0.45;
      let x = POND.x + Math.cos(a) * r;
      let z = POND.z + Math.sin(a) * r;
      if (!this.world.isEnvSpotFree(x, z, 0.55)) {
        // Nudge toward the shore a little if a forest tree occupies the exact spot.
        x = POND.x + Math.cos(a) * (r - 0.6);
        z = POND.z + Math.sin(a) * (r - 0.6);
      }
      const h = 1.95 + (i % 3) * 0.38 + (i === 2 ? 0.5 : 0);
      const geo = new THREE.BoxGeometry(0.82, h, 0.48, 2, 5, 1);
      displaceGeometryNoise(geo, 0.09, 2.3, 500 + i * 17, true);
      const stone = new THREE.Mesh(geo, ruinMat);
      const y = this.world.terrainHeight(x, z);
      stone.position.set(x, y + h / 2 - 0.22, z);
      stone.rotation.y = Math.atan2(POND.x - x, POND.z - z) + (i % 2 ? 0.06 : -0.08);
      stone.rotation.z = (i % 2 ? 1 : -1) * (0.035 + i * 0.008);
      stone.castShadow = true;
      stone.receiveShadow = true;
      stone.name = `memory-stone-${i}`;
      // Rune glyphs raised slightly on the pond-facing face.
      const glyphY = h * 0.1;
      const bars: Array<[number, number, number, number]> = [
        [-0.16, glyphY, 0.05, 0.44],
        [0.16, glyphY + 0.04, 0.05, 0.34],
        [0.0, glyphY + 0.22, 0.36, 0.05],
        [0.0, glyphY - 0.08, 0.24, 0.045],
      ];
      for (const [bx, by, bw, bh] of bars) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.035), runeMat);
        bar.position.set(bx, by, 0.275);
        bar.castShadow = false;
        stone.add(bar);
      }
      this.scene.add(stone);
      this.world.addEnvObstacle(x, z, 0.62);
    }
    const ruinRunes = new THREE.PointLight(0x42c6d8, 3.0, 11, 2);
    ruinRunes.position.set(ruinArcX, this.world.terrainHeight(ruinArcX, ruinArcZ) + 2.0, ruinArcZ);
    this.scene.add(ruinRunes);
    this.ruinLight = ruinRunes;
  }

  /* -------------------------- VOLUMETRIC LIGHT ------------------------ */

  private buildVolumetricShafts(): void {
    const shaftMat = new THREE.ShaderMaterial({
      name: 'MoonShaft',
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0x9bc9e8) },
        uIntensity: { value: 0.12 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          float edge = pow(sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265), 1.7);
          float fadeV = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.52, 1.0, vUv.y));
          float streaks = 0.68 + 0.32 * sin(vUv.x * 19.0 + vUv.y * 5.0 + uTime * 0.3) * cos(vUv.x * 9.0 - uTime * 0.21);
          float breathe = 0.76 + 0.24 * sin(uTime * 0.42 + vWorld.x * 0.11 + vWorld.z * 0.08);
          float alpha = edge * fadeV * streaks * breathe * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    this.shaftMat = shaftMat;

    const spots: Array<[number, number, number, number, number]> = [
      // x, z, width, height, lean
      [POND.x - 4.5, POND.z - 3.5, 4.6, 16, -0.2],
      [POND.x + 4.2, POND.z + 1.5, 5.2, 17, -0.26],
      [POND.x - 1.5, POND.z + 6.8, 4.0, 15, -0.17],
      [POND.x + 7.0, POND.z - 5.0, 3.6, 14, -0.24],
      [POND.x - 8.5, POND.z + 0.8, 4.2, 16, -0.18],
      [-14, -3, 4.3, 15, -0.22],
      [-7, -15, 5.0, 17, -0.25],
      [3, -19, 4.4, 16, -0.19],
      [13, -9, 4.0, 15, -0.23],
      [18, 4, 4.5, 16, -0.21],
      [-34, -6, 4.4, 16, -0.2],
      [30, -21, 4.2, 15, -0.24],
    ];
    for (let i = 0; i < spots.length; i++) {
      const [x, z, width, height, lean] = spots[i];
      const y = this.world.terrainHeight(x, z) - 0.25;
      const holder = new THREE.Group();
      holder.position.set(x, y, z);
      holder.rotation.z = lean;
      holder.rotation.y = i * 1.07;
      for (const rot of [0, Math.PI / 2]) {
        const geo = new THREE.PlaneGeometry(width, height, 1, 1);
        geo.translate(0, height / 2, 0);
        const mesh = new THREE.Mesh(geo, shaftMat);
        mesh.rotation.y = rot;
        mesh.renderOrder = 3;
        mesh.frustumCulled = true;
        holder.add(mesh);
      }
      this.shaftGroup.add(holder);
    }
    this.group.add(this.shaftGroup);
    this.stats.shafts = spots.length;
  }

  private buildFlashlightBeam(): void {
    const len = 13;
    const geo = new THREE.CylinderGeometry(0.09, 2.85, len, 28, 1, true);
    geo.translate(0, -len / 2, 0);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE.ShaderMaterial({
      name: 'FlashlightVolume',
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0xbcd7ff) },
        uIntensity: { value: 0.032 },
      },
      vertexShader: /* glsl */ `
        varying float vAlong;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vAlong = clamp(-position.z / ${len.toFixed(1)}, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uIntensity;
        varying float vAlong;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float facing = abs(dot(normalize(vNormal), normalize(vViewDir)));
          float softEdge = smoothstep(0.02, 0.52, facing);
          float along = smoothstep(0.0, 0.07, vAlong) * (1.0 - smoothstep(0.4, 1.0, vAlong));
          float grain = 0.74 + 0.26 * sin(vAlong * 23.0 - uTime * 2.1 + vViewDir.x * 17.0) * cos(vAlong * 13.0 + uTime * 1.4);
          float alpha = softEdge * along * grain * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const beam = new THREE.Mesh(geo, mat);
    beam.name = 'flashlight-volume';
    beam.position.set(0.15, -0.11, -0.14);
    beam.renderOrder = 5;
    beam.visible = false;
    beam.frustumCulled = false;
    this.camera.add(beam);
    this.flashBeam = beam;
    this.flashBeamMat = mat;
  }

  /* ------------------------------ GI LIGHTS --------------------------- */

  private buildBounceLights(): void {
    for (let i = 0; i < 4; i++) {
      const light = new THREE.PointLight(0xff8d48, 0, 11, 2);
      light.name = `fire-bounce-${i}`;
      this.scene.add(light);
      this.bounceLights.push({ light });
    }
    this.stats.bounceLights = this.bounceLights.length;
  }

  /* ---------------------------- WIND SYSTEM --------------------------- */

  private buildWindParticles(): void {
    // Drifting leaves carried by the wind (instanced quads, CPU transform).
    const leafGeo = new THREE.PlaneGeometry(0.1, 0.17);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    weatherMaterial(leafMat, 'leaf');
    const leafCount = 64;
    const leaves = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
    leaves.name = 'wind-leaves';
    leaves.frustumCulled = false;
    const lrng = mulberry32(18027);
    for (let i = 0; i < leafCount; i++) {
      this.leafState.push({
        x: lrng() * 30,
        z: lrng() * 30,
        y: lrng() * 4.6,
        phase: lrng() * Math.PI * 2,
        spin: 1 + lrng() * 2.6,
        size: 0.6 + lrng() * 0.9,
      });
      this.tmpColor.setHSL(0.18 + lrng() * 0.2, 0.3 + lrng() * 0.16, 0.2 + lrng() * 0.12);
      leaves.setColorAt(i, this.tmpColor);
    }
    if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
    this.scene.add(leaves);
    this.leafMesh = leaves;
    this.stats.leaves = leafCount;

    // Fine dust / pollen motes catching the volumetric shafts and beam.
    const dustCount = 190;
    const base = new Float32Array(dustCount * 3);
    const phase = new Float32Array(dustCount);
    const pos = new Float32Array(dustCount * 3);
    const drng = mulberry32(99013);
    for (let i = 0; i < dustCount; i++) {
      base[i * 3] = drng() * 26;
      base[i * 3 + 1] = drng() * 4.4;
      base[i * 3 + 2] = drng() * 26;
      phase[i] = drng() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const glow = makeSoftDotTexture();
    const mat = new THREE.PointsMaterial({
      map: glow,
      color: 0xb9dff0,
      size: 0.065,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    const points = new THREE.Points(geo, mat);
    points.name = 'wind-dust';
    points.frustumCulled = false;
    this.scene.add(points);
    this.dust = points;
    this.dustBase = base;
    this.dustPhase = phase;
    this.stats.dust = dustCount;
  }

  /* ------------------------------ UPDATE ------------------------------ */

  update(
    dt: number,
    time: number,
    cameraPos: THREE.Vector3,
    inRelay: boolean,
    titleMode: boolean,
    flashlightOn: boolean,
  ): void {
    const theme = this.world.getNightTheme();

    // Wind simulation: slowly veering direction with layered gusts.
    WIND_UNIFORMS.uWindTime.value = time;
    const windAngle = 0.55 + Math.sin(time * 0.043) * 0.58 + Math.sin(time * 0.117 + 1.3) * 0.16;
    WIND_UNIFORMS.uWindDir.value.set(Math.cos(windAngle), Math.sin(windAngle));
    const gust =
      0.55 +
      0.25 * Math.sin(time * 0.29) +
      0.2 * Math.sin(time * 0.71 + 2.1) +
      0.28 * Math.pow(Math.max(0, Math.sin(time * 0.16 + 0.8)), 4);
    const windStrength = 0.42 + gust * 0.62;
    WIND_UNIFORMS.uWindStrength.value = windStrength;
    SSS_UNIFORMS.uSssLight.value = inRelay ? 0.32 : flashlightOn ? 1.0 : 0.62;

    // Pond refraction + caustics.
    this.pond.update(
      time,
      { skyTop: theme.skyTop, skyHorizon: theme.skyHorizon, sunColor: theme.sunColor, ambient: theme.ambient },
      flashlightOn,
      inRelay,
    );

    // Volumetric shafts tinted by the current night theme.
    this.shaftGroup.visible = !inRelay;
    if (this.shaftMat) {
      const u = this.shaftMat.uniforms;
      u.uTime.value = time;
      this.tmpColor.setHex(theme.sunColor).lerp(this.tmpColorB.setHex(theme.skyHorizon), 0.35);
      (u.uColor.value as THREE.Color).copy(this.tmpColor);
      u.uIntensity.value = (titleMode ? 0.13 : 0.105) + Math.sin(time * 0.33) * 0.018;
    }

    // Volumetric flashlight cone attached to the camera.
    if (this.flashBeam && this.flashBeamMat) {
      this.flashBeam.visible = flashlightOn && !inRelay;
      this.flashBeamMat.uniforms.uTime.value = time;
      this.flashBeamMat.uniforms.uIntensity.value = 0.03 + 0.005 * Math.sin(time * 7.3);
    }

    // Radiosity bounce light from active campfires.
    const fires = inRelay ? [] : this.world.getFires();
    const campfires = fires
      .filter((f) => f.kind === 'campfire' && f.baseIntensity > 0)
      .sort((a, b) => dist2(a.x, a.z, cameraPos.x, cameraPos.z) - dist2(b.x, b.z, cameraPos.x, cameraPos.z))
      .slice(0, this.bounceLights.length);
    for (let i = 0; i < this.bounceLights.length; i++) {
      const b = this.bounceLights[i];
      const f = campfires[i];
      if (!f) {
        b.light.intensity = 0;
        continue;
      }
      const ang = i * 2.4 + 0.6;
      const off = 1.1;
      const bx = f.x + Math.cos(ang) * off;
      const bz = f.z + Math.sin(ang) * off;
      b.light.position.set(bx, this.world.terrainHeight(bx, bz) + 0.32, bz);
      b.light.intensity = (3.2 + Math.sin(time * 9.3 + i * 1.7) * 0.4) * (titleMode ? 0 : 1);
      b.light.distance = 10.5;
    }

    // Hero tree, ruin and pond lights.
    if (this.heroLight) {
      this.heroLight.intensity = inRelay ? 0 : 4.6 + Math.sin(time * 1.25) * 1.0;
      this.heroLight.visible = !inRelay;
    }
    if (this.heroPodsMat) {
      this.heroPodsMat.emissiveIntensity = 0.95 + 0.3 * Math.sin(time * 1.7);
    }
    if (this.ruinLight) {
      this.ruinLight.intensity = inRelay ? 0 : 2.5 + Math.sin(time * 1.05 + 0.7) * 0.7;
      this.ruinLight.visible = !inRelay;
    }
    if (this.heroGroup) this.heroGroup.visible = !inRelay;
    for (const m of this.heroMushrooms) m.visible = !inRelay;

    // Leaves + dust stream along the wind field around the camera.
    const windDir = WIND_UNIFORMS.uWindDir.value;
    const windSpeed = 1.6 + windStrength * 3.4;
    if (this.leafMesh) {
      this.leafMesh.visible = !inRelay;
      if (!inRelay) {
        const range = 30;
        const half = range / 2;
        for (let i = 0; i < this.leafState.length; i++) {
          const s = this.leafState[i];
          const ox = (((s.x + time * windSpeed * windDir.x + Math.sin(time * 0.9 + s.phase) * 0.8) % range) + range) % range;
          const oz = (((s.z + time * windSpeed * windDir.y + Math.cos(time * 0.7 + s.phase) * 0.8) % range) + range) % range;
          const x = cameraPos.x + ox - half;
          const z = cameraPos.z + oz - half;
          const y = cameraPos.y + 0.9 + s.y + Math.sin(time * 1.8 + s.phase) * 0.55;
          this.dummy.position.set(x, y, z);
          this.dummy.rotation.set(
            Math.sin(time * s.spin + s.phase) * 1.1,
            time * s.spin * 0.6 + s.phase,
            Math.cos(time * s.spin * 0.8 + s.phase) * 0.9,
          );
          this.dummy.scale.setScalar(s.size);
          this.dummy.updateMatrix();
          this.leafMesh.setMatrixAt(i, this.dummy.matrix);
        }
        this.leafMesh.instanceMatrix.needsUpdate = true;
      }
    }
    if (this.dust && this.dustBase && this.dustPhase) {
      this.dust.visible = !inRelay;
      if (!inRelay) {
        const attr = this.dust.geometry.attributes.position as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const range = 26;
        const half = range / 2;
        const speed = 0.35 + windStrength * 0.65;
        for (let i = 0; i < this.dustPhase.length; i++) {
          const p = this.dustPhase[i];
          const ox = (((this.dustBase[i * 3] + time * speed * windDir.x) % range) + range) % range;
          const oz = (((this.dustBase[i * 3 + 2] + time * speed * windDir.y) % range) + range) % range;
          arr[i * 3] = cameraPos.x + ox - half + Math.sin(time * 0.5 + p) * 0.35;
          arr[i * 3 + 1] = cameraPos.y - 0.4 + this.dustBase[i * 3 + 1] + Math.sin(time * 0.62 + p * 2.3) * 0.35;
          arr[i * 3 + 2] = cameraPos.z + oz - half + Math.cos(time * 0.43 + p) * 0.35;
        }
        attr.needsUpdate = true;
        (this.dust.material as THREE.PointsMaterial).opacity = 0.45 + 0.14 * Math.sin(time * 0.8);
      }
    }
    void dt;
  }

  prepareRefraction(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, enabled: boolean): void {
    this.pond.prepareRefraction(renderer, camera, enabled);
  }

  getDebugInfo(): GraphicsDebugInfo {
    return {
      noiseDisplacement: '3D fBm vertex displacement on boulders, pebbles, ruin stones; multi-wave GPU water displacement',
      fractalBranching: {
        variants: this.stats.fractalVariants,
        instancedTrees: this.stats.instancedTrees,
        heroTree: this.stats.heroTree,
        segments: this.stats.fractalSegments,
      },
      instancing: { instancedMeshes: this.stats.instancedMeshes },
      pbrMaterials: { weatheredMaterials: this.stats.weathered, textureSets: this.stats.weathered > 0 ? 10 : 0 },
      weathering: 'Procedural moss, rust, cracks, grain, roof seams, damp pits baked into PBR map sets',
      ambientOcclusion: 'SSAO post-process pass + AO texture maps on weathered materials',
      waterRefraction: { enabled: true, target: 'half-res HDR scene capture sampled through animated ripple normals' },
      caustics: { enabled: true, mode: 'projected additive caustic shader on pond bed + submerged stones' },
      subsurfaceScattering: { enabled: true, materials: this.stats.sssMaterials },
      windSimulation: {
        direction: [Number(WIND_UNIFORMS.uWindDir.value.x.toFixed(2)), Number(WIND_UNIFORMS.uWindDir.value.y.toFixed(2))],
        strength: Number(WIND_UNIFORMS.uWindStrength.value.toFixed(2)),
        leaves: this.stats.leaves,
        dust: this.stats.dust,
      },
      volumetricLight: { shafts: this.stats.shafts, flashlightBeam: !!this.flashBeam },
      globalIllumination: {
        envMap: !!this.scene.environment,
        environmentIntensity: Number(this.scene.environmentIntensity.toFixed(2)),
        bounceLights: this.stats.bounceLights,
      },
      depthOfField: true,
      colorGrading: true,
      heroTreePos: [Number(this.stats.heroX.toFixed(1)), Number(this.stats.heroZ.toFixed(1))],
    };
  }
}

/* ------------------------------------------------------------------ */
/* SMALL HELPERS                                                       */
/* ------------------------------------------------------------------ */

function dist2(x1: number, z1: number, x2: number, z2: number): number {
  return Math.hypot(x1 - x2, z1 - z2);
}

function makeSoftDotTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 48;
  c.height = 48;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.3, 'rgba(190,230,255,0.7)');
  g.addColorStop(1, 'rgba(120,180,220,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 48, 48);
  return new THREE.CanvasTexture(c);
}

export type { NightTheme };
