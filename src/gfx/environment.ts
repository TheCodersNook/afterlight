import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { POND } from '../data';
import { mulberry32, smoothstep } from '../noise';
import {
  PBR_BUILD_TIMINGS,
  SSS_UNIFORMS,
  WEATHER_KINDS,
  WIND_UNIFORMS,
  addSubsurface,
  addWindSway,
  displaceGeometryNoise,
  fbm3,
  weatherMaterial,
  weatherSceneMaterials,
} from './materials';
import {
  makeFallenLeafGeometry,
  makeFernGeometry,
  makeGrassClumpGeometry,
  makeFlowerBloomGeometry,
  makeFlowerStemGeometry,
  makeLogGeometry,
  makeMushroomClusterGeometry,
  makeRubbleGeometry,
  makeShoreStoneGeometry,
  makeWindLeafGeometry,
} from './understory';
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

function generateFractalTree(seed: number, maxDepth = 4, hero = false): FractalVariant {
  const rng = mulberry32(seed);
  const segments: THREE.BufferGeometry[] = [];
  const leaves: THREE.BufferGeometry[] = [];
  const tips: THREE.Vector3[] = [];
  const leafBase = new THREE.IcosahedronGeometry(1, 1);

  const addLeafCluster = (pos: THREE.Vector3, size: number, extra = 1): void => {
    const cluster = leafBase.clone();
    // Jitter each clump so neighbouring leaf masses never share a silhouette.
    const cp = cluster.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < cp.count; i++) {
      const k = 0.85 + rng() * 0.3;
      cp.setXYZ(i, cp.getX(i) * k, cp.getY(i) * k, cp.getZ(i) * k);
    }
    cp.needsUpdate = true;
    cluster.computeVertexNormals();
    const euler = new THREE.Euler(rng() * Math.PI, rng() * Math.PI * 2, rng() * Math.PI);
    const scale = new THREE.Vector3(
      size * (0.9 + rng() * 0.45),
      size * (0.5 + rng() * 0.28) * extra,
      size * (0.9 + rng() * 0.45),
    );
    cluster.applyMatrix4(new THREE.Matrix4().compose(pos.clone(), new THREE.Quaternion().setFromEuler(euler), scale));
    leaves.push(cluster);
  };

  // A main clump plus smaller satellite sprays makes the canopy read as
  // clusters of leaves rather than single balls.
  const addLeafSpray = (at: THREE.Vector3, dir: THREE.Vector3, size: number): void => {
    addLeafCluster(at, size);
    const count = hero ? 2 : 1;
    for (let s = 0; s < count; s++) {
      const ang = rng() * Math.PI * 2;
      const off = new THREE.Vector3(Math.cos(ang), (rng() - 0.5) * 0.8, Math.sin(ang))
        .multiplyScalar(0.24 + rng() * 0.3)
        .addScaledVector(dir, 0.16 + rng() * 0.24);
      addLeafCluster(at.clone().add(off), size * (0.56 + rng() * 0.26), 0.9);
    }
  };

  const grow = (start: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, depth: number): void => {
    const end = start.clone().addScaledVector(dir, len);
    const topRad = rad * 0.66;
    const seg = new THREE.CylinderGeometry(topRad, rad, len, depth > 2 ? 8 : depth > 0 ? 6 : 4, 2, true);
    seg.translate(0, len / 2, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
    seg.applyQuaternion(q);
    seg.translate(start.x, start.y, start.z);
    segments.push(seg);

    if (depth <= 0 || rad < 0.028) {
      tips.push(end.clone());
      addLeafSpray(end, dir, 0.48 + rng() * 0.34);
      return;
    }

    // Leafy tufts along the upper boughs break up the silhouette.
    if (depth <= 2 && rng() < (hero ? 0.82 : 0.66)) {
      addLeafCluster(start.clone().addScaledVector(dir, len * (0.55 + rng() * 0.3)), 0.34 + rng() * 0.3, 0.88);
    }

    const children = depth >= 3 ? 3 : rng() < 0.5 ? 3 : 2;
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
      grow(childStart, childDir, len * (0.64 + rng() * 0.09), topRad * (0.72 + rng() * 0.1), depth - 1);
    }
  };

  const trunkDir = new THREE.Vector3((rng() - 0.5) * 0.14, 1, (rng() - 0.5) * 0.14).normalize();
  grow(new THREE.Vector3(0, 0, 0), trunkDir, 2.9, 0.44, maxDepth);

  // Buttress roots flare out from the base so instanced trees sit in the soil.
  const rootCount = 6;
  for (let r = 0; r < rootCount; r++) {
    const a = (r / rootCount) * Math.PI * 2 + (rng() - 0.5) * 0.36;
    const len = 0.78 + rng() * 0.34;
    const root = new THREE.CylinderGeometry(0.05, 0.16, len, 5, 1, true);
    root.translate(0, len / 2, 0);
    const rootDir = new THREE.Vector3(Math.cos(a), -0.42 - rng() * 0.12, Math.sin(a)).normalize();
    root.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, rootDir));
    root.translate(Math.cos(a) * 0.16, 0.36, Math.sin(a) * 0.16);
    segments.push(root);
  }

  const branchGeo = mergeGeometries(segments, false);
  const leafGeo = mergeGeometries(leaves, false);
  leafBase.dispose();
  for (const s of segments) s.dispose();
  for (const l of leaves) l.dispose();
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
  instancing: {
    instancedMeshes: number;
    totalInstances: number;
    fractalTrees: number;
    saplings: number;
    ferns: number;
    flowers: number;
    mushrooms: number;
    logs: number;
    rubble: number;
    wetStones: number;
    pondGrass: number;
    pebbles: number;
    leafLitter: number;
    campFringe: number;
  };
  pbrMaterials: { weatheredMaterials: number; textureSets: number; physicalMaterials: number; textureBuildMs: number };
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
  private heroMushrooms: THREE.Object3D[] = [];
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
    totalInstances: 0,
    physicalMaterials: 0,
    textureSets: 0,
    boulders: 0,
    shafts: 0,
    leaves: 0,
    dust: 0,
    bounceLights: 0,
    heroX: 0,
    heroZ: 0,
    saplings: 0,
    ferns: 0,
    flowers: 0,
    mushrooms: 0,
    logs: 0,
    rubble: 0,
    wetStones: 0,
    pondGrass: 0,
    pebbles: 0,
    leafLitter: 0,
    campFringe: 0,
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
    this.buildUnderstory();
    this.buildVolumetricShafts();
    this.buildFlashlightBeam();
    this.buildBounceLights();
    this.buildWindParticles();

    scene.add(this.group);

    // Count instancing already present in the forest plus the new meshes.
    let instanced = 0;
    let instances = 0;
    const physical = new Set<THREE.Material>();
    scene.traverse((o) => {
      const im = o as THREE.InstancedMesh;
      if (im.isInstancedMesh) {
        instanced++;
        instances += im.count;
      }
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if ((m as THREE.MeshPhysicalMaterial).isMeshPhysicalMaterial) physical.add(m);
        }
      }
    });
    this.stats.instancedMeshes = instanced;
    this.stats.totalInstances = instances;
    this.stats.physicalMaterials = physical.size;
    this.stats.textureSets = WEATHER_KINDS.length;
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

    const tryPlace = (
      x: number,
      z: number,
      minDist: number,
      checkWorld: boolean,
      radius = 1.1,
      scaleMin = 0.82,
      scaleMax = 1.32,
    ): boolean => {
      if (Math.hypot(x, z) > 92) return false;
      if (dist2(x, z, POND.x, POND.z) < POND.clearR + 1.0) return false;
      if (checkWorld && !this.world.isEnvSpotFree(x, z, radius)) return false;
      for (const p of placed) if (dist2(x, z, p.x, p.z) < minDist) return false;
      const scale = scaleMin + rng() * (scaleMax - scaleMin);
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
    // Young saplings fill the understorey around the moonwell clearing.
    let sapTries = 0;
    while (this.stats.saplings < 18 && sapTries < 400) {
      sapTries++;
      const a = rng() * Math.PI * 2;
      const r = POND.clearR + 1.4 + rng() * 9.5;
      if (tryPlace(POND.x + Math.cos(a) * r, POND.z + Math.sin(a) * r, 2.2, true, 0.55, 0.34, 0.58)) {
        this.stats.saplings++;
      }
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
        this.tmpColor.setHSL(0.35 + rng() * 0.07, 0.3 + rng() * 0.16, 0.17 + rng() * 0.085);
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

    // Hero elder tree on the far bank: larger, one extra level of recursion,
    // more leaf sprays and luminous pods.
    const heroVariant = generateFractalTree(8851, 5, true);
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
    hero.scale.setScalar(1.62);
    // The hero tree is a single mesh (not instanced), so it needs its own
    // canopy material with a real dark-leaf base colour instead of white.
    const heroCanopyMat = new THREE.MeshStandardMaterial({ color: 0x4a8474, roughness: 0.88, flatShading: true });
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
    const podCount = Math.min(14, heroVariant.tips.length);
    const podMesh = new THREE.InstancedMesh(podGeo, podMat, podCount);
    podMesh.name = 'elder-memory-pods';
    for (let i = 0; i < podCount; i++) {
      const tip = heroVariant.tips[Math.floor((i + 0.5) * (heroVariant.tips.length / podCount)) % heroVariant.tips.length];
      this.dummy.position.set(
        tip.x + (heroRng() - 0.5) * 0.45,
        tip.y - 0.35 - heroRng() * 0.55,
        tip.z + (heroRng() - 0.5) * 0.45,
      );
      this.dummy.rotation.set(heroRng() * 0.6, heroRng() * 6.28, heroRng() * 0.6);
      this.dummy.scale.setScalar(0.7 + heroRng() * 0.75);
      this.dummy.updateMatrix();
      podMesh.setMatrixAt(i, this.dummy.matrix);
    }
    podMesh.instanceMatrix.needsUpdate = true;
    hero.add(podMesh);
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
    const mushroomCap = new THREE.SphereGeometry(0.17, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2);
    const mushroomStem = new THREE.CylinderGeometry(0.035, 0.055, 0.24, 7);
    const heroCapMesh = new THREE.InstancedMesh(mushroomCap, capMat, 11);
    const heroStemMesh = new THREE.InstancedMesh(mushroomStem, stemMat, 11);
    heroCapMesh.name = 'elder-mushroom-caps';
    heroStemMesh.name = 'elder-mushroom-stems';
    for (let i = 0; i < 11; i++) {
      const a = heroRng() * Math.PI * 2;
      const r = 2.1 + heroRng() * 2.1;
      const mx = heroX + Math.cos(a) * r;
      const mz = heroZ + Math.sin(a) * r;
      const my = this.world.terrainHeight(mx, mz);
      const s = 0.8 + heroRng() * 0.9;
      this.dummy.rotation.set(0, heroRng() * 6.28, 0);
      this.dummy.position.set(mx, my + 0.18 + s * 0.1, mz);
      this.dummy.scale.setScalar(s);
      this.dummy.updateMatrix();
      heroCapMesh.setMatrixAt(i, this.dummy.matrix);
      this.dummy.position.set(mx, my + 0.11 * s, mz);
      this.dummy.scale.setScalar(s);
      this.dummy.updateMatrix();
      heroStemMesh.setMatrixAt(i, this.dummy.matrix);
    }
    heroCapMesh.instanceMatrix.needsUpdate = true;
    heroStemMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(heroCapMesh, heroStemMesh);
    this.heroMushrooms.push(heroCapMesh, heroStemMesh);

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
    const rockMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.72,
      metalness: 0.03,
      vertexColors: true,
      flatShading: true,
      clearcoat: 0.32,
      clearcoatRoughness: 0.42,
    });
    weatherMaterial(rockMat, 'rock');
    rockMat.color.setHex(0x7c8883);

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
    while (perVariant.flat().length < 28 && tries < 700) {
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
    while (total < 58 && tries < 900) {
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

  /* ---------------------- INSTANCED UNDERSTORY ----------------------- */

  private buildUnderstory(): void {
    const rng = mulberry32(73193);
    const dummy = this.dummy;
    const addMesh = (
      name: string,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      count: number,
      castShadow: boolean,
      receiveShadow: boolean,
    ): THREE.InstancedMesh => {
      const mesh = new THREE.InstancedMesh(geo, mat, count);
      mesh.name = name;
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      this.group.add(mesh);
      return mesh;
    };
    const finish = (mesh: THREE.InstancedMesh, count: number): void => {
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    };
    let tries = 0;

    // --- Fallen mossy logs: first, so smaller plants grow around them ------
    const logGeo = makeLogGeometry(91);
    const logMat = new THREE.MeshStandardMaterial({ color: 0x9a8167, roughness: 0.92, metalness: 0.02 });
    weatherMaterial(logMat, 'bark');
    const logTarget = 16;
    const logMesh = addMesh('fallen-logs', logGeo, logMat, logTarget, true, true);
    let li = 0;
    tries = 0;
    while (li < logTarget && tries < 1100) {
      tries++;
      const a = rng() * Math.PI * 2;
      const r = 16 + Math.sqrt(rng()) * 72;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (!this.world.isEnvSpotFree(x, z, 1.45)) continue;
      const s = 0.72 + rng() * 0.65;
      dummy.position.set(x, this.world.terrainHeight(x, z) + 0.2 * s, z);
      dummy.rotation.set((rng() - 0.5) * 0.18, rng() * Math.PI * 2, (rng() - 0.5) * 0.14);
      dummy.scale.set(s, s * (0.85 + rng() * 0.3), s);
      dummy.updateMatrix();
      logMesh.setMatrixAt(li, dummy.matrix);
      const v = 0.72 + rng() * 0.28;
      this.tmpColor.setRGB(v, v * 0.98, v * 0.94);
      logMesh.setColorAt(li, this.tmpColor);
      this.world.addEnvObstacle(x, z, 0.78 * s);
      li++;
    }
    finish(logMesh, li);
    this.stats.logs = li;

    // --- Wet shoreline stones: physical clearcoat gives the moonwell a wet rim
    const stoneGeo = makeShoreStoneGeometry(71);
    const wetMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.35,
    });
    weatherMaterial(wetMat, 'rock');
    wetMat.color.setHex(0xffffff);
    wetMat.envMapIntensity = 1.35;
    const wetTarget = 88;
    const wetMesh = addMesh('shore-wet-stones', stoneGeo, wetMat, wetTarget, false, true);
    let wi = 0;
    tries = 0;
    while (wi < wetTarget && tries < 3200) {
      tries++;
      const a = rng() * Math.PI * 2;
      const r = 7.5 + rng() * 3.8;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const y = this.world.terrainHeight(x, z);
      if (y < this.pond.waterY - 0.46 || y > this.pond.waterY + 0.32) continue;
      if (!this.world.isEnvSpotFree(x, z, 0.06, true)) continue;
      const s = 0.1 + Math.pow(rng(), 1.7) * 0.4;
      dummy.position.set(x, Math.min(y, this.pond.waterY - 0.03) + s * 0.12, z);
      dummy.rotation.set((rng() - 0.5) * 0.5, rng() * 6.28, (rng() - 0.5) * 0.5);
      dummy.scale.set(s * (0.9 + rng() * 0.5), s * (0.6 + rng() * 0.35), s * (0.85 + rng() * 0.45));
      dummy.updateMatrix();
      wetMesh.setMatrixAt(wi, dummy.matrix);
      const v = 0.4 + rng() * 0.32;
      this.tmpColor.setRGB(v * 0.9, v * 0.99, v * 0.95);
      wetMesh.setColorAt(wi, this.tmpColor);
      wi++;
    }
    finish(wetMesh, wi);
    this.stats.wetStones = wi;

    // --- Small mossy pebbles across the forest floor ----------------------
    const pebbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.58,
      metalness: 0.02,
      clearcoat: 0.35,
      clearcoatRoughness: 0.42,
    });
    weatherMaterial(pebbleMat, 'stone');
    pebbleMat.color.setHex(0xffffff);
    const pebbleTarget = 150;
    const pebbleMesh = addMesh('floor-pebbles', stoneGeo, pebbleMat, pebbleTarget, false, true);
    let pi = 0;
    tries = 0;
    while (pi < pebbleTarget && tries < 4200) {
      tries++;
      const a = rng() * Math.PI * 2;
      const r = 12 + Math.sqrt(rng()) * 68;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (!this.world.isEnvSpotFree(x, z, 0.08)) continue;
      const s = 0.055 + Math.pow(rng(), 1.6) * 0.24;
      dummy.position.set(x, this.world.terrainHeight(x, z) + s * 0.16, z);
      dummy.rotation.set((rng() - 0.5) * 0.7, rng() * 6.28, (rng() - 0.5) * 0.7);
      dummy.scale.set(s * (0.9 + rng() * 0.6), s * (0.5 + rng() * 0.4), s * (0.8 + rng() * 0.5));
      dummy.updateMatrix();
      pebbleMesh.setMatrixAt(pi, dummy.matrix);
      const v = 0.34 + rng() * 0.3;
      this.tmpColor.setRGB(v * 0.94, v * 0.98, v * 1.0);
      pebbleMesh.setColorAt(pi, this.tmpColor);
      pi++;
    }
    finish(pebbleMesh, pi);
    this.stats.pebbles = pi;

    // --- Fallen ruin blocks scattered around the standing stones ----------
    const rubbleGeo = makeRubbleGeometry(881);
    const rubbleMat = new THREE.MeshStandardMaterial({ color: 0x8a9798, roughness: 0.92, flatShading: true });
    weatherMaterial(rubbleMat, 'stone');
    const rubbleTarget = 18;
    const rubbleMesh = addMesh('ruin-rubble', rubbleGeo, rubbleMat, rubbleTarget, true, true);
    let rubi = 0;
    tries = 0;
    while (rubi < rubbleTarget && tries < 1400) {
      tries++;
      const a = 0.2 + rng() * 1.28;
      const r = 10.7 + rng() * 2.9;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      if (!this.world.isEnvSpotFree(x, z, 0.12, true)) continue;
      const s = 0.42 + rng() * 0.85;
      dummy.position.set(x, this.world.terrainHeight(x, z) + s * 0.13, z);
      dummy.rotation.set((rng() - 0.5) * 0.5, rng() * 6.28, (rng() - 0.5) * 0.55);
      dummy.scale.set(s * (0.8 + rng() * 0.6), s * (0.65 + rng() * 0.45), s * (0.8 + rng() * 0.6));
      dummy.updateMatrix();
      rubbleMesh.setMatrixAt(rubi, dummy.matrix);
      const v = 0.62 + rng() * 0.34;
      this.tmpColor.setRGB(v * 0.92, v * 0.98, v);
      rubbleMesh.setColorAt(rubi, this.tmpColor);
      rubi++;
    }
    finish(rubbleMesh, rubi);
    this.stats.rubble = rubi;

    // --- Ferns: a lush bank around the pond and scattered forest fronds ----
    const fernGeo = makeFernGeometry(501);
    const fernMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.84, side: THREE.DoubleSide });
    weatherMaterial(fernMat, 'leaf');
    addWindSway(fernMat, { amount: 0.12, heightMin: 0.03, heightMax: 0.85, frequency: 1.9 });
    addSubsurface(fernMat, { color: 0x3f9a70, strength: 0.22, power: 2.1 });
    this.stats.sssMaterials++;
    const fernTarget = 660;
    const ferns = addMesh('ferns', fernGeo, fernMat, fernTarget, false, true);
    let fi = 0;
    tries = 0;
    while (fi < fernTarget && tries < 11000) {
      tries++;
      let x = 0;
      let z = 0;
      let y = 0;
      if (fi < 290) {
        const a = rng() * Math.PI * 2;
        const r = 8.0 + rng() * 3.2;
        x = POND.x + Math.cos(a) * r;
        z = POND.z + Math.sin(a) * r;
        y = this.world.terrainHeight(x, z);
        if (y < this.pond.waterY - 0.04 || y > this.pond.waterY + 1.0) continue;
        if (!this.world.isEnvSpotFree(x, z, 0.14, true)) continue;
      } else if (fi < 400) {
        // Lush fern fringe around the camp clearing.
        const a = rng() * Math.PI * 2;
        const r = 13.2 + rng() * 6.6;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (!this.world.isEnvSpotFree(x, z, 0.22, true)) continue;
        if (this.world.distanceToPaths(x, z) < 1.5) continue;
        y = this.world.terrainHeight(x, z);
      } else {
        const a = rng() * Math.PI * 2;
        const r = 13 + Math.sqrt(rng()) * 74;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (!this.world.isEnvSpotFree(x, z, 0.24)) continue;
        y = this.world.terrainHeight(x, z);
      }
      const s = 0.52 + rng() * 0.6;
      dummy.position.set(x, y - 0.02, z);
      dummy.rotation.set((rng() - 0.5) * 0.14, rng() * 6.28, (rng() - 0.5) * 0.14);
      dummy.scale.set(s * (0.85 + rng() * 0.35), s * (0.8 + rng() * 0.35), s * (0.85 + rng() * 0.35));
      dummy.updateMatrix();
      ferns.setMatrixAt(fi, dummy.matrix);
      this.tmpColor.setHSL(0.3 + rng() * 0.075, 0.32 + rng() * 0.15, 0.11 + rng() * 0.075);
      ferns.setColorAt(fi, this.tmpColor);
      fi++;
    }
    finish(ferns, fi);
    this.stats.ferns = fi;

    // --- Dense grass clumps along the moonwell bank ------------------------
    const bankGrassGeo = makeGrassClumpGeometry(909, 12, 0.62);
    const bankGrassMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, side: THREE.DoubleSide });
    weatherMaterial(bankGrassMat, 'leaf');
    addWindSway(bankGrassMat, { amount: 0.11, heightMin: 0.02, heightMax: 0.64, frequency: 2.05 });
    addSubsurface(bankGrassMat, { color: 0x4aa878, strength: 0.28, power: 2.2 });
    this.stats.sssMaterials++;
    const bankGrassTarget = 460;
    const bankGrass = addMesh('moonwell-bank-grass', bankGrassGeo, bankGrassMat, bankGrassTarget, false, true);
    let bgi = 0;
    tries = 0;
    while (bgi < bankGrassTarget && tries < 8000) {
      tries++;
      const a = rng() * Math.PI * 2;
      const r = 8.0 + rng() * 3.15;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const y = this.world.terrainHeight(x, z);
      if (y < this.pond.waterY + 0.02 || y > this.pond.waterY + 1.12) continue;
      if (!this.world.isEnvSpotFree(x, z, 0.06, true)) continue;
      const s = 0.6 + rng() * 0.42;
      dummy.position.set(x, y - 0.01, z);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(s, s * (0.8 + rng() * 0.4), s);
      dummy.updateMatrix();
      bankGrass.setMatrixAt(bgi, dummy.matrix);
      this.tmpColor.setHSL(0.28 + rng() * 0.08, 0.32 + rng() * 0.15, 0.1 + rng() * 0.065);
      bankGrass.setColorAt(bgi, this.tmpColor);
      bgi++;
    }
    finish(bankGrass, bgi);
    this.stats.pondGrass = bgi;

    // --- Wildflowers: pale moonpetals dotted around the shore and clearings --
    const stemGeo = makeFlowerStemGeometry(21);
    const bloomGeo = makeFlowerBloomGeometry(22);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, side: THREE.DoubleSide });
    weatherMaterial(stemMat, 'leaf');
    addWindSway(stemMat, { amount: 0.1, heightMin: 0.02, heightMax: 0.46, frequency: 2.2 });
    const bloomMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.5,
      emissive: 0x2b6c78,
      emissiveIntensity: 0.5,
      side: THREE.DoubleSide,
    });
    weatherMaterial(bloomMat, 'leaf');
    addSubsurface(bloomMat, { color: 0xbfe9ff, strength: 0.4, power: 1.8 });
    this.stats.sssMaterials++;
    const flowerTarget = 190;
    const stems = addMesh('flower-stems', stemGeo, stemMat, flowerTarget, false, false);
    const blooms = addMesh('flower-blooms', bloomGeo, bloomMat, flowerTarget, false, false);
    let fli = 0;
    tries = 0;
    while (fli < flowerTarget && tries < 9000) {
      tries++;
      let x = 0;
      let z = 0;
      let y = 0;
      if (fli < 104) {
        const a = rng() * Math.PI * 2;
        const r = 9.7 + rng() * 1.8;
        x = POND.x + Math.cos(a) * r;
        z = POND.z + Math.sin(a) * r;
        y = this.world.terrainHeight(x, z);
        if (y < this.pond.waterY - 0.02 || y > this.pond.waterY + 1.15) continue;
        if (!this.world.isEnvSpotFree(x, z, 0.06, true)) continue;
      } else if (fli < 156) {
        // Moonpetals along the camp clearing edge.
        const a = rng() * Math.PI * 2;
        const r = 13.0 + rng() * 6.2;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (!this.world.isEnvSpotFree(x, z, 0.14, true)) continue;
        y = this.world.terrainHeight(x, z);
      } else {
        const a = rng() * Math.PI * 2;
        const r = 13 + Math.sqrt(rng()) * 58;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (!this.world.isEnvSpotFree(x, z, 0.16)) continue;
        y = this.world.terrainHeight(x, z);
      }
      const s = 0.82 + rng() * 0.58;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rng() * 6.28, (rng() - 0.5) * 0.16);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      stems.setMatrixAt(fli, dummy.matrix);
      blooms.setMatrixAt(fli, dummy.matrix);
      this.tmpColor.setHSL(0.3 + rng() * 0.06, 0.3 + rng() * 0.16, 0.16 + rng() * 0.08);
      stems.setColorAt(fli, this.tmpColor);
      const pick = rng();
      if (pick < 0.62) this.tmpColor.setHSL(0.52 + rng() * 0.07, 0.26 + rng() * 0.26, 0.64 + rng() * 0.16);
      else if (pick < 0.82) this.tmpColor.setHSL(0.72 + rng() * 0.05, 0.3 + rng() * 0.2, 0.66 + rng() * 0.14);
      else this.tmpColor.setHSL(0.9 + rng() * 0.04, 0.26 + rng() * 0.18, 0.68 + rng() * 0.14);
      blooms.setColorAt(fli, this.tmpColor);
      fli++;
    }
    finish(stems, fli);
    finish(blooms, fli);
    this.stats.flowers = fli;

    // --- Glowing mushroom clusters around roots and the pond bank ----------
    const shroomGeo = makeMushroomClusterGeometry(61, 4);
    const shroomMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.55,
      vertexColors: true,
      emissive: 0x1d5560,
      emissiveIntensity: 0.72,
    });
    weatherMaterial(shroomMat, 'leaf');
    addSubsurface(shroomMat, { color: 0x8fe6d8, strength: 0.46, power: 1.9 });
    this.stats.sssMaterials++;
    const shroomTarget = 120;
    const shrooms = addMesh('moon-mushrooms', shroomGeo, shroomMat, shroomTarget, false, true);
    let si = 0;
    tries = 0;
    while (si < shroomTarget && tries < 8000) {
      tries++;
      let x = 0;
      let z = 0;
      let y = 0;
      if (si < 56) {
        const a = rng() * Math.PI * 2;
        const r = 8.2 + rng() * 3.0;
        x = POND.x + Math.cos(a) * r;
        z = POND.z + Math.sin(a) * r;
        y = this.world.terrainHeight(x, z);
        if (y < this.pond.waterY - 0.02 || y > this.pond.waterY + 0.95) continue;
        if (!this.world.isEnvSpotFree(x, z, 0.08, true)) continue;
      } else if (si < 90) {
        // Glowing clusters tucked into the camp woodland fringe.
        const a = rng() * Math.PI * 2;
        const r = 13.2 + rng() * 6.4;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (!this.world.isEnvSpotFree(x, z, 0.1, true)) continue;
        if (this.world.distanceToPaths(x, z) < 1.2) continue;
        y = this.world.terrainHeight(x, z);
      } else {
        const a = rng() * Math.PI * 2;
        const r = 13 + Math.sqrt(rng()) * 66;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (!this.world.isEnvSpotFree(x, z, 0.12)) continue;
        y = this.world.terrainHeight(x, z);
      }
      const s = 0.55 + rng() * 0.62;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.scale.set(s, s * (0.85 + rng() * 0.35), s);
      dummy.updateMatrix();
      shrooms.setMatrixAt(si, dummy.matrix);
      const v = 0.82 + rng() * 0.18;
      this.tmpColor.setRGB(v * 0.92, v, v * 0.98);
      shrooms.setColorAt(si, this.tmpColor);
      si++;
    }
    finish(shrooms, si);
    this.stats.mushrooms = si;

    // --- Autumn leaf litter: curled fallen leaves over camp, trails, forest --
    const litterGeo = makeFallenLeafGeometry();
    const litterMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      side: THREE.DoubleSide,
      vertexColors: true,
    });
    weatherMaterial(litterMat, 'leaf');
    const litterTarget = 950;
    const litter = addMesh('leaf-litter', litterGeo, litterMat, litterTarget, false, true);
    let lti = 0;
    tries = 0;
    const lrng = mulberry32(4507);
    while (lti < litterTarget && tries < 11000) {
      tries++;
      let x = 0;
      let z = 0;
      if (lrng() < 0.5) {
        const a = lrng() * Math.PI * 2;
        const r = 3.5 + Math.sqrt(lrng()) * 17;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (Math.hypot(x + 5.6, z - 3.2) < 2.0) continue;
        if (Math.hypot(x, z + 2.4) < 1.1) continue;
      } else {
        const a = lrng() * Math.PI * 2;
        const r = 20 + Math.sqrt(lrng()) * 48;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
      }
      if (Math.hypot(x - POND.x, z - POND.z) < 9.2) continue;
      const y = this.world.terrainHeight(x, z);
      const s = 0.12 + lrng() * 0.15;
      dummy.position.set(x, y + 0.022 + lrng() * 0.012, z);
      dummy.rotation.set((lrng() - 0.5) * 0.34, lrng() * 6.28, (lrng() - 0.5) * 0.34);
      dummy.scale.set(s * (0.7 + lrng() * 0.4), s, s);
      dummy.updateMatrix();
      litter.setMatrixAt(lti, dummy.matrix);
      const pick = lrng();
      if (pick < 0.42) this.tmpColor.setHSL(0.075 + lrng() * 0.05, 0.5 + lrng() * 0.22, 0.3 + lrng() * 0.14);
      else if (pick < 0.72) this.tmpColor.setHSL(0.018 + lrng() * 0.035, 0.42 + lrng() * 0.2, 0.25 + lrng() * 0.1);
      else this.tmpColor.setHSL(0.17 + lrng() * 0.07, 0.36 + lrng() * 0.18, 0.22 + lrng() * 0.1);
      litter.setColorAt(lti, this.tmpColor);
      lti++;
    }
    finish(litter, lti);
    this.stats.leafLitter = lti;

    // --- Mossy fringe rocks half-hidden around the camp clearing edge ------
    const fringeGeo = makeShoreStoneGeometry(311);
    const fringeMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.52,
      metalness: 0.02,
      clearcoat: 0.3,
      clearcoatRoughness: 0.45,
    });
    weatherMaterial(fringeMat, 'rock');
    fringeMat.color.setHex(0xffffff);
    const fringeTarget = 12;
    const fringe = addMesh('camp-fringe-rocks', fringeGeo, fringeMat, fringeTarget, true, true);
    let cri = 0;
    tries = 0;
    const frng = mulberry32(913);
    while (cri < fringeTarget && tries < 800) {
      tries++;
      const a = frng() * Math.PI * 2;
      const r = 16.5 + frng() * 5.5;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (!this.world.isEnvSpotFree(x, z, 0.75, true)) continue;
      if (this.world.distanceToPaths(x, z) < 2.2) continue;
      const s = 0.42 + frng() * 0.66;
      dummy.position.set(x, this.world.terrainHeight(x, z) + s * 0.16, z);
      dummy.rotation.set((frng() - 0.5) * 0.4, frng() * 6.28, (frng() - 0.5) * 0.4);
      dummy.scale.set(s * (0.95 + frng() * 0.4), s * (0.6 + frng() * 0.3), s * (0.9 + frng() * 0.4));
      dummy.updateMatrix();
      fringe.setMatrixAt(cri, dummy.matrix);
      const v = 0.38 + frng() * 0.24;
      this.tmpColor.setRGB(v * 0.92, v, v * 0.94);
      fringe.setColorAt(cri, this.tmpColor);
      this.world.addEnvObstacle(x, z, s * 0.6);
      cri++;
    }
    finish(fringe, cri);
    this.stats.campFringe = cri;
  }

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
    const len = 12;
    const start = 1.35;
    // Truncated cone: starts well ahead of the near plane so it never slices
    // through the camera into view-locked wedges when the player looks around.
    const geo = new THREE.CylinderGeometry(0.12, 2.45, len, 32, 1, true);
    geo.translate(0, -len / 2 - start, 0);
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
        uIntensity: { value: 0.022 },
      },
      vertexShader: /* glsl */ `
        varying float vAlong;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vAlong = clamp((-position.z - ${start.toFixed(2)}) / ${len.toFixed(1)}, 0.0, 1.0);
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
          float softEdge = smoothstep(0.03, 0.64, facing);
          float along = smoothstep(0.0, 0.14, vAlong) * (1.0 - smoothstep(0.36, 1.0, vAlong));
          float grain = 0.74 + 0.26 * sin(vAlong * 23.0 - uTime * 2.1 + vViewDir.x * 17.0) * cos(vAlong * 13.0 + uTime * 1.4);
          float alpha = softEdge * along * grain * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const beam = new THREE.Mesh(geo, mat);
    beam.name = 'flashlight-volume';
    beam.position.set(0.12, -0.1, 0);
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
    const leafGeo = makeWindLeafGeometry();
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    weatherMaterial(leafMat, 'leaf');
    const leafCount = 110;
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
    const dustCount = 260;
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
      this.flashBeamMat.uniforms.uIntensity.value = 0.017 + 0.003 * Math.sin(time * 7.3);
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
      instancing: {
        instancedMeshes: this.stats.instancedMeshes,
        totalInstances: this.stats.totalInstances,
        fractalTrees: this.stats.instancedTrees,
        saplings: this.stats.saplings,
        ferns: this.stats.ferns,
        flowers: this.stats.flowers,
        mushrooms: this.stats.mushrooms,
        logs: this.stats.logs,
        rubble: this.stats.rubble,
        wetStones: this.stats.wetStones,
        pondGrass: this.stats.pondGrass,
        pebbles: this.stats.pebbles,
        leafLitter: this.stats.leafLitter,
        campFringe: this.stats.campFringe,
      },
      pbrMaterials: {
        weatheredMaterials: this.stats.weathered,
        textureSets: this.stats.textureSets,
        physicalMaterials: this.stats.physicalMaterials,
        textureBuildMs: Object.values(PBR_BUILD_TIMINGS).reduce((a, b) => a + b, 0),
      },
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
