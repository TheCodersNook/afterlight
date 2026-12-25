import * as THREE from 'three';
import { BUILD_BY_ID, LANDMARKS, NODE_LABEL, POND, RESOURCE_YIELD, WORLD_RADIUS } from './data';
import type { BuildType, CoreId, GameState, PlacedBuild, ResourceKey } from './types';
import { clamp, dist2D, distToSegment, lerp, mulberry32, rawTerrain, smoothstep } from './noise';
import { buildFootprint, createBuildMesh, ECHO_EDGE_MAT, setGhostValid as applyGhostValidity, SHARED } from './builders';
import {
  buildEchoCabin,
  buildRadioTower,
  buildRangerStation,
  buildRelayBunker,
  buildRelayRoom,
  RELAY_FLOOR_Y,
  RELAY_ROOM,
  type BunkerBuild,
  type BoxCollider,
  type EchoBuild,
  type RangerBuild,
  type RelayBuild,
  type TowerBuild,
} from './structures';
import { makeGlowTexture } from './textures';
import {
  addGroundDetailMaterial,
  addSubsurface,
  addWindSway,
  displaceGeometryNoise,
  weatherMaterial,
} from './gfx/materials';
import {
  makeBushClumpGeometry,
  makeGrassClumpGeometry,
  makePineTierGeometry,
} from './gfx/understory';

export type NodeType = ResourceKey;
export type LandmarkKey = keyof typeof LANDMARKS;

export interface ResourceNode {
  id: number;
  type: NodeType;
  x: number;
  z: number;
  amount: number;
  group: THREE.Group;
  beam: THREE.Mesh;
  beamMat: THREE.MeshBasicMaterial;
  focus: THREE.Sprite;
  glow?: THREE.Sprite;
  active: boolean;
  pulseUntil: number;
  phase: number;
  procedural: boolean;
  movable: boolean;
}

export interface FireInfo {
  kind: 'campfire' | 'lantern' | 'ward' | 'beacon';
  group: THREE.Group;
  light: THREE.PointLight;
  baseIntensity: number;
  safeRadius: number;
  warmRadius: number;
  strength: number;
  phase: number;
  x: number;
  z: number;
}

export interface PlacedBuildObject {
  data: PlacedBuild;
  group: THREE.Group;
  light?: THREE.PointLight;
  fire?: FireInfo;
  collider?: BoxCollider;
}

export interface CoreObject {
  id: CoreId;
  group: THREE.Group;
  base: THREE.Vector3;
  crystal: THREE.Mesh;
  rings: THREE.Mesh[];
  light: THREE.PointLight;
  halo: THREE.Sprite;
}

export interface SafeStatus {
  safe: boolean;
  safeRadius: number;
  fireLevel: number;
  nearFire: boolean;
}

export interface NightSummary {
  lines: string[];
  echoCount: number;
  movedTrees: number;
  pathStones: number;
}

export interface HollowUpdateResult {
  danger: number;
  damage: number;
  repelled: number;
  nearest: number;
}

interface TreeData {
  x: number;
  z: number;
  ox: number;
  oz: number;
  radius: number;
  height: number;
  width: number;
  rot: number;
  kind: number;
  phase: number;
}

interface HollowParts {
  armL?: THREE.Group;
  armR?: THREE.Group;
  head?: THREE.Group;
  hems: THREE.Object3D[];
  coreMat?: THREE.MeshBasicMaterial;
  coreLight?: THREE.PointLight;
  eyeMats: THREE.SpriteMaterial[];
}

interface Hollow {
  group: THREE.Group;
  phase: number;
  stun: number;
  exposure: number;
  cooldown: number;
  orbitDir: number;
  speed: number;
  walk: number;
  parts: HollowParts;
}

interface Feature {
  key: LandmarkKey | 'pond';
  x: number;
  z: number;
  flatR: number;
  blend: number;
  clearR: number;
  h: number;
}

export interface NightTheme {
  fog: number;
  fogDensity: number;
  skyTop: number;
  skyHorizon: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  sunColor: number;
  sunIntensity: number;
  ambient: number;
  moonColor: number;
  starOpacity: number;
}

const NIGHT_THEMES: NightTheme[] = [
  {
    fog: 0x041016,
    fogDensity: 0.021,
    skyTop: 0x02080f,
    skyHorizon: 0x0a2028,
    hemiSky: 0x6aa5c4,
    hemiGround: 0x15211a,
    hemiIntensity: 0.45,
    sunColor: 0xa7ccef,
    sunIntensity: 0.78,
    ambient: 0.13,
    moonColor: 0xdfeeff,
    starOpacity: 0.72,
  },
  {
    fog: 0x070c18,
    fogDensity: 0.0225,
    skyTop: 0x03040f,
    skyHorizon: 0x151a35,
    hemiSky: 0x7d86c7,
    hemiGround: 0x181b28,
    hemiIntensity: 0.45,
    sunColor: 0xa8b8ef,
    sunIntensity: 0.74,
    ambient: 0.14,
    moonColor: 0xe2e6ff,
    starOpacity: 0.78,
  },
  {
    fog: 0x0f0912,
    fogDensity: 0.0235,
    skyTop: 0x08030c,
    skyHorizon: 0x2a1629,
    hemiSky: 0xa47aa8,
    hemiGround: 0x201820,
    hemiIntensity: 0.47,
    sunColor: 0xd4a9d8,
    sunIntensity: 0.78,
    ambient: 0.14,
    moonColor: 0xffe4e0,
    starOpacity: 0.74,
  },
  {
    fog: 0x060916,
    fogDensity: 0.024,
    skyTop: 0x020411,
    skyHorizon: 0x161b42,
    hemiSky: 0x7a8bdc,
    hemiGround: 0x111626,
    hemiIntensity: 0.45,
    sunColor: 0x9fb6ff,
    sunIntensity: 0.74,
    ambient: 0.14,
    moonColor: 0xdfe8ff,
    starOpacity: 0.8,
  },
  {
    fog: 0x0e0b13,
    fogDensity: 0.025,
    skyTop: 0x07040a,
    skyHorizon: 0x292033,
    hemiSky: 0xb594b9,
    hemiGround: 0x1e171c,
    hemiIntensity: 0.45,
    sunColor: 0xdbb4c9,
    sunIntensity: 0.74,
    ambient: 0.14,
    moonColor: 0xffe9dc,
    starOpacity: 0.76,
  },
];

const FOG_FREE_MOTE_COUNTS = { camp: 74, wild: 74 };

function makeThemeSprite(color: number, opacity: number, scale: number): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({
    map: makeGlowTexture(),
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(scale, scale, 1);
  return s;
}

/** Equirectangular painted moon: cool grey regolith, dark maria, soft craters. */
function makeMoonTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#c9d2da';
  ctx.fillRect(0, 0, w, h);
  const rng = mulberry32(7741);
  // Broad dark maria blotches
  for (let i = 0; i < 26; i++) {
    const x = rng() * w;
    const y = h * (0.18 + rng() * 0.64);
    const rx = 22 + rng() * 58;
    const ry = rx * (0.45 + rng() * 0.45);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    const dark = rng() > 0.35;
    g.addColorStop(0, dark ? 'rgba(104,120,138,0.55)' : 'rgba(226,234,240,0.38)');
    g.addColorStop(0.6, dark ? 'rgba(116,132,148,0.3)' : 'rgba(218,226,234,0.16)');
    g.addColorStop(1, 'rgba(120,130,140,0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.translate(-x, -y);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Fine speckle and ray craters
  for (let i = 0; i < 420; i++) {
    const x = rng() * w;
    const y = h * (0.08 + rng() * 0.84);
    const r = 1 + rng() * 4.5;
    ctx.fillStyle = rng() > 0.5 ? `rgba(88,104,122,${0.12 + rng() * 0.2})` : `rgba(236,242,248,${0.1 + rng() * 0.22})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.55 + rng() * 0.35), rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 18; i++) {
    const x = 40 + rng() * (w - 80);
    const y = h * (0.22 + rng() * 0.56);
    const r = 4 + rng() * 9;
    ctx.strokeStyle = 'rgba(232,240,246,0.3)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(96,110,126,0.28)';
    ctx.beginPath();
    ctx.arc(x, y, r * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/** Soft, tattered mist bank texture with transparent edges. */
let cachedMist: THREE.CanvasTexture | null = null;
function makeMistTexture(): THREE.CanvasTexture {
  if (cachedMist) return cachedMist;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const rng = mulberry32(3107);
  for (let i = 0; i < 34; i++) {
    const x = size * (0.16 + rng() * 0.68);
    const y = size * (0.3 + rng() * 0.4);
    const rx = size * (0.1 + rng() * 0.24);
    const ry = rx * (0.28 + rng() * 0.28);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(255,255,255,${0.11 + rng() * 0.12})`);
    g.addColorStop(0.55, `rgba(245,250,255,${0.05 + rng() * 0.06})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cachedMist = tex;
  return tex;
}

/** Thin glowing streak for occasional shooting stars. */
function makeMeteorTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.55, 'rgba(190,220,255,0.22)');
  g.addColorStop(0.9, 'rgba(240,248,255,0.95)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = g;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(4, 16);
  ctx.lineTo(252, 16);
  ctx.stroke();
  const halo = ctx.createRadialGradient(232, 16, 0, 232, 16, 16);
  halo.addColorStop(0, 'rgba(255,255,255,0.95)');
  halo.addColorStop(0.35, 'rgba(200,225,255,0.45)');
  halo.addColorStop(1, 'rgba(200,225,255,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(214, 0, 40, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class World {
  scene: THREE.Scene;

  // Sky and atmosphere
  private skyGroup = new THREE.Group();
  private skyMat!: THREE.ShaderMaterial;
  private stars!: THREE.Points;
  private starsMat!: THREE.PointsMaterial;
  private brightStars!: THREE.Points;
  private moon!: THREE.Mesh;
  private moonHalo!: THREE.Sprite;
  private moonHaloWide!: THREE.Sprite;
  private meteor!: THREE.Sprite;
  private meteorMat!: THREE.SpriteMaterial;
  private meteorNext = 5;
  private meteorAge = -1;
  private meteorDur = 0.95;
  private meteorFrom = new THREE.Vector3();
  private meteorTo = new THREE.Vector3();
  private meteorRng = mulberry32(6127);
  private hemi!: THREE.HemisphereLight;
  private sun!: THREE.DirectionalLight;
  private ambient!: THREE.AmbientLight;
  private theme = NIGHT_THEMES[0];
  private time = 0;

  // Terrain and forest
  private features: Feature[] = [];
  private featureByKey = new Map<LandmarkKey | 'pond', Feature>();
  private envObstacles: Array<{ x: number; z: number; r: number }> = [];
  private pondFloorY = 0;
  private terrain!: THREE.Mesh;
  private trees: TreeData[] = [];
  private trunkMesh!: THREE.InstancedMesh;
  private foliageMeshes: THREE.InstancedMesh[] = [];
  private dummy = new THREE.Object3D();
  private treeColor = new THREE.Color();

  // Landmarks
  ranger!: RangerBuild;
  tower!: TowerBuild;
  echo!: EchoBuild;
  bunker!: BunkerBuild;
  relay!: RelayBuild;
  relayActive = false;
  private staticColliders: Array<{ box: BoxCollider; active: () => boolean }> = [];
  private notePositions: Partial<Record<'ranger_note' | 'tower_tape' | 'echo_note', THREE.Vector3>> = {};
  private cores!: Record<CoreId, CoreObject>;
  private echoGroup = new THREE.Group();
  private trailGroup = new THREE.Group();

  // Resources & building
  nodes: ResourceNode[] = [];
  placedBuilds: PlacedBuildObject[] = [];
  fires: FireInfo[] = [];
  private ghost: THREE.Group | null = null;
  ghostType: BuildType | null = null;
  private focusedNode: ResourceNode | null = null;
  private pulseWave: THREE.Mesh;
  private pulseWaveMat: THREE.MeshBasicMaterial;
  private pulseStarted = -10;
  private pulseRadius = 36;

  // Hollows
  private hollows: Hollow[] = [];
  private hollowMat = new THREE.MeshStandardMaterial({ color: 0x020506, roughness: 1, metalness: 0 });
  private hollowBarkMat = new THREE.MeshStandardMaterial({
    color: 0x030708,
    roughness: 0.96,
    metalness: 0.02,
    flatShading: true,
  });
  private hollowRibMat = new THREE.MeshStandardMaterial({
    color: 0x0a1214,
    roughness: 0.84,
    metalness: 0.06,
    flatShading: true,
  });
  private hollowEyeMat = new THREE.MeshBasicMaterial({ color: 0xffbd72, toneMapped: false });

  // Motes, wisps and fog
  private motes: Array<{ points: THREE.Points; base: Float32Array; phase: Float32Array; speed: Float32Array; amp: Float32Array }> = [];
  private fogWisps: Array<{ sprite: THREE.Sprite; x: number; z: number; baseY: number; phase: number; speed: number; baseOpacity: number }> = [];

  // Fire sparks and smoke
  private emberPoints: THREE.Points | null = null;
  private emberPos!: Float32Array;
  private emberCol!: Float32Array;
  private emberVel!: Float32Array;
  private emberLife!: Float32Array;
  private emberMax!: Float32Array;
  private smokePoints: THREE.Points | null = null;
  private smokePos!: Float32Array;
  private smokeVel!: Float32Array;
  private smokeLife!: Float32Array;
  private smokeMax!: Float32Array;
  private smokeSize!: Float32Array;
  private smokeMat: THREE.ShaderMaterial | null = null;
  private fireFxRng = mulberry32(8842);
  private readonly emberCount = 150;
  private readonly smokeCount = 64;

  // Flashlight
  private flashlightRig: THREE.Group | null = null;
  private flashlightLight: THREE.SpotLight | null = null;
  private flashlightOn = false;
  private flashlightActive = false;

  // Night
  currentNight = 1;
  private bunkerUnlocked = false;
  private coreSocketsOn = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.setupFeatures();

    this.scene.add(this.echoGroup);
    this.scene.add(this.trailGroup);
    this.echoGroup.name = 'echo-camp';
    this.trailGroup.name = 'echo-trail';

    this.buildSky();
    this.buildTerrain();
    this.buildForest();
    this.buildLandmarks();
    this.buildCores();
    this.buildResources();
    this.buildMotes();
    this.buildFireFx();
    this.addStartDecor();

    // Pulse wave ring
    this.pulseWaveMat = new THREE.MeshBasicMaterial({
      color: 0x8be9f5,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    this.pulseWave = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.0, 80), this.pulseWaveMat);
    this.pulseWave.rotation.x = -Math.PI / 2;
    this.pulseWave.visible = false;
    this.scene.add(this.pulseWave);

    this.setNightEnvironment(1);
  }

  /* ------------------------------------------------------------------ */
  /* FEATURES AND TERRAIN                                                */
  /* ------------------------------------------------------------------ */

  private setupFeatures(): void {
    const defs: Array<{ key: LandmarkKey; flatR: number; clearR: number }> = [
      { key: 'camp', flatR: 15, clearR: 15.5 },
      { key: 'ranger', flatR: 13, clearR: 15 },
      { key: 'tower', flatR: 11, clearR: 12.5 },
      { key: 'echo', flatR: 13, clearR: 15 },
      { key: 'bunker', flatR: 11.5, clearR: 12.5 },
    ];
    for (const d of defs) {
      const lm = LANDMARKS[d.key];
      const f: Feature = {
        key: d.key,
        x: lm.x,
        z: lm.z,
        flatR: d.flatR,
        blend: 8,
        clearR: d.clearR,
        h: rawTerrain(lm.x, lm.z),
      };
      this.features.push(f);
      this.featureByKey.set(d.key, f);
    }
    // Carved pond basin: a flat floor ringed by a sloped bank, treated like a
    // clearing so trees, grass, rocks and resource nodes stay out of the water.
    const pondH = rawTerrain(POND.x, POND.z) - POND.depth;
    const pond: Feature = {
      key: 'pond',
      x: POND.x,
      z: POND.z,
      flatR: POND.floorR,
      blend: POND.blend,
      clearR: POND.clearR,
      h: pondH,
    };
    this.features.push(pond);
    this.featureByKey.set('pond', pond);
    this.pondFloorY = pondH;
  }

  terrainHeight(x: number, z: number): number {
    let h = rawTerrain(x, z);
    for (const f of this.features) {
      const d = Math.hypot(x - f.x, z - f.z);
      if (d < f.flatR + f.blend) {
        const t = smoothstep(f.flatR, f.flatR + f.blend, d);
        h = lerp(f.h, h, t);
      }
    }
    return h;
  }

  private featureHeight(key: LandmarkKey): number {
    return this.featureByKey.get(key)!.h;
  }

  private pathPolylines(): Array<Array<[number, number]>> {
    const c = LANDMARKS.camp;
    const r = LANDMARKS.ranger;
    const t = LANDMARKS.tower;
    const e = LANDMARKS.echo;
    const b = LANDMARKS.bunker;
    return [
      [
        [c.x, c.z],
        [3, -12],
        [0, -28],
        [r.x, r.z],
      ],
      [
        [c.x, c.z],
        [16, 2],
        [37, -2],
        [t.x, t.z],
      ],
      [
        [c.x, c.z],
        [-17, -3],
        [-37, -10],
        [e.x, e.z],
      ],
      [
        [c.x, c.z],
        [14, -12],
        [27, -28],
        [b.x, b.z],
      ],
      [
        [r.x, r.z],
        [20, -35],
        [29, -38],
        [b.x, b.z],
      ],
    ];
  }

  distanceToPaths(x: number, z: number): number {
    let best = Infinity;
    for (const poly of this.pathPolylines()) {
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i];
        const b = poly[i + 1];
        best = Math.min(best, distToSegment(x, z, a[0], a[1], b[0], b[1]));
      }
    }
    return best;
  }

  private insideClearing(x: number, z: number, extra = 0): boolean {
    for (const f of this.features) {
      if (dist2D(x, z, f.x, f.z) < f.clearR + extra) return true;
    }
    return false;
  }

  private makeGroundTexture(): THREE.CanvasTexture {
    const size = 1024;
    const span = 240;
    const ppm = size / span;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const px = (v: number) => (v / span + 0.5) * size;

    ctx.fillStyle = '#1b2a20';
    ctx.fillRect(0, 0, size, size);

    const rng = mulberry32(90210);
    // Large soft moss and damp-earth patches
    const palette = ['#112019', '#1b2e23', '#1e3528', '#243a2c', '#19271d', '#283223', '#1a2a25', '#332a1e', '#2b261c'];
    for (let i = 0; i < 360; i++) {
      const x = rng() * size;
      const y = rng() * size;
      const r = 35 + rng() * 120;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const col = palette[Math.floor(rng() * palette.length)];
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.34;
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;

    // Forest paths
    const drawPaths = (widthMeters: number, color: string, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = widthMeters * ppm;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const poly of this.pathPolylines()) {
        ctx.beginPath();
        poly.forEach(([x, z], i) => {
          const cx = px(x) + (i > 0 && i < poly.length - 1 ? Math.sin(x * 0.3) * 7 : 0);
          const cy = px(z) + (i > 0 && i < poly.length - 1 ? Math.cos(z * 0.2) * 7 : 0);
          if (i === 0) ctx.moveTo(cx, cy);
          else ctx.lineTo(cx, cy);
        });
        ctx.stroke();
      }
    };
    drawPaths(6.2, '#242e25', 0.65);
    drawPaths(4.5, '#3f3d31', 0.9);
    drawPaths(2.5, '#5a503f', 0.72);

    // Clearings: beaten earth around each landmark and the camp
    const clearings: Array<[LandmarkKey, number, number]> = [
      ['camp', 14.5, 0.82],
      ['ranger', 11.5, 0.9],
      ['tower', 10.2, 0.88],
      ['echo', 11.5, 0.88],
      ['bunker', 10.4, 0.92],
    ];
    for (const [key, radius, strength] of clearings) {
      const f = this.featureByKey.get(key)!;
      const cx = px(f.x);
      const cy = px(f.z);
      const rp = radius * ppm;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rp);
      g.addColorStop(0, `rgba(86,76,59,${strength})`);
      g.addColorStop(0.62, `rgba(70,63,49,${strength * 0.82})`);
      g.addColorStop(0.86, `rgba(51,52,41,${strength * 0.45})`);
      g.addColorStop(1, 'rgba(35,44,34,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rp, 0, Math.PI * 2);
      ctx.fill();
      // scuffs in the dirt
      for (let i = 0; i < 90; i++) {
        const a = rng() * Math.PI * 2;
        const d = Math.pow(rng(), 0.7) * rp * 0.85;
        ctx.fillStyle = rng() > 0.5 ? 'rgba(116,103,80,0.22)' : 'rgba(31,37,30,0.24)';
        ctx.beginPath();
        ctx.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + rng() * 9, 1 + rng() * 4, rng() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Fine mottling over everything so paths do not look painted
    for (let i = 0; i < 7000; i++) {
      const x = rng() * size;
      const y = rng() * size;
      const r = 1 + rng() * 7;
      const light = rng();
      ctx.fillStyle =
        light > 0.62
          ? `rgba(112,128,88,${0.035 + rng() * 0.05})`
          : `rgba(5,12,9,${0.05 + rng() * 0.08})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Grass flecks
    for (let i = 0; i < 2400; i++) {
      const x = rng() * size;
      const y = rng() * size;
      ctx.strokeStyle = rng() > 0.5 ? 'rgba(88,112,76,0.22)' : 'rgba(35,58,45,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rng() - 0.5) * 5, y - 2 - rng() * 5);
      ctx.stroke();
    }

    // Upscale to 2048 and paint crisp close-range detail: leaf litter, pebbles,
    // twigs, moss speckle and the wet muddy rim around the moonwell.
    const hi = document.createElement('canvas');
    hi.width = 2048;
    hi.height = 2048;
    const hctx = hi.getContext('2d')!;
    hctx.imageSmoothingEnabled = true;
    hctx.drawImage(c, 0, 0, 2048, 2048);
    const hppm = 2048 / span;
    const hx = (v: number) => (v / span + 0.5) * 2048;
    const hrng = mulberry32(4411);

    // Wet, dark bank ring around the pond (with a damp moss halo).
    const pondCx = hx(POND.x);
    const pondCy = hx(POND.z);
    const bank = hctx.createRadialGradient(
      pondCx,
      pondCy,
      Math.max(0, POND.waterRadius - 1.0) * hppm,
      pondCx,
      pondCy,
      (POND.clearR + 3.2) * hppm,
    );
    bank.addColorStop(0, 'rgba(6,14,13,0.8)');
    bank.addColorStop(0.45, 'rgba(15,26,21,0.62)');
    bank.addColorStop(0.78, 'rgba(26,38,29,0.28)');
    bank.addColorStop(1, 'rgba(30,42,32,0)');
    hctx.fillStyle = bank;
    hctx.beginPath();
    hctx.arc(pondCx, pondCy, (POND.clearR + 3.4) * hppm, 0, Math.PI * 2);
    hctx.fill();

    // Fine grain over the whole floor.
    for (let i = 0; i < 16000; i++) {
      const x = hrng() * 2048;
      const y = hrng() * 2048;
      const r = 0.6 + hrng() * 2.6;
      const light = hrng();
      hctx.fillStyle =
        light > 0.58
          ? `rgba(126,142,96,${0.035 + hrng() * 0.05})`
          : `rgba(4,10,8,${0.05 + hrng() * 0.075})`;
      hctx.beginPath();
      hctx.arc(x, y, r, 0, Math.PI * 2);
      hctx.fill();
    }
    // Fallen leaf litter: small tilted ochre, rust and olive leaves.
    const leafPalette = ['#8a6636', '#74502b', '#9a7a45', '#5d4a2d', '#7d6a3a', '#4f5230', '#6f4226', '#a38752'];
    for (let i = 0; i < 4800; i++) {
      const x = hrng() * 2048;
      const y = hrng() * 2048;
      const w = 1.4 + hrng() * 4.2;
      const h = w * (0.35 + hrng() * 0.35);
      hctx.save();
      hctx.translate(x, y);
      hctx.rotate(hrng() * Math.PI);
      hctx.globalAlpha = 0.16 + hrng() * 0.34;
      hctx.fillStyle = leafPalette[Math.floor(hrng() * leafPalette.length)];
      hctx.beginPath();
      hctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
      hctx.fill();
      // pale midrib on larger leaves
      if (w > 3) {
        hctx.strokeStyle = 'rgba(190,168,110,0.35)';
        hctx.lineWidth = 0.6;
        hctx.beginPath();
        hctx.moveTo(-w * 0.85, 0);
        hctx.lineTo(w * 0.85, 0);
        hctx.stroke();
      }
      hctx.restore();
    }
    // Scattered pebbles and grit.
    for (let i = 0; i < 2000; i++) {
      const x = hrng() * 2048;
      const y = hrng() * 2048;
      const r = 0.8 + Math.pow(hrng(), 1.8) * 4.5;
      hctx.globalAlpha = 0.35 + hrng() * 0.4;
      hctx.fillStyle = hrng() > 0.45 ? '#7c8582' : '#4c5654';
      hctx.beginPath();
      hctx.ellipse(x, y, r, r * (0.55 + hrng() * 0.35), hrng() * Math.PI, 0, Math.PI * 2);
      hctx.fill();
      hctx.globalAlpha = 0.3;
      hctx.fillStyle = '#c4cfc8';
      hctx.beginPath();
      hctx.ellipse(x - r * 0.25, y - r * 0.2, r * 0.38, r * 0.22, 0, 0, Math.PI * 2);
      hctx.fill();
    }
    hctx.globalAlpha = 1;
    // Twigs and thin roots.
    for (let i = 0; i < 420; i++) {
      const x = hrng() * 2048;
      const y = hrng() * 2048;
      const len = 8 + hrng() * 34;
      const a = hrng() * Math.PI * 2;
      hctx.strokeStyle = hrng() > 0.3 ? 'rgba(32,24,16,0.5)' : 'rgba(92,74,50,0.48)';
      hctx.lineWidth = 0.7 + hrng() * 1.8;
      hctx.lineCap = 'round';
      hctx.beginPath();
      hctx.moveTo(x, y);
      const mx = x + Math.cos(a) * len * 0.55 + (hrng() - 0.5) * 6;
      const my = y + Math.sin(a) * len * 0.55 + (hrng() - 0.5) * 6;
      hctx.quadraticCurveTo(mx, my, x + Math.cos(a) * len, y + Math.sin(a) * len);
      hctx.stroke();
    }
    // Fine grass blades / moss tufts for close-up texture.
    for (let i = 0; i < 6000; i++) {
      const x = hrng() * 2048;
      const y = hrng() * 2048;
      const len = 2 + hrng() * 6;
      const lean = (hrng() - 0.5) * 4;
      hctx.strokeStyle = hrng() > 0.5 ? 'rgba(104,132,82,0.32)' : 'rgba(38,64,44,0.42)';
      hctx.lineWidth = 0.7 + hrng() * 0.5;
      hctx.beginPath();
      hctx.moveTo(x, y);
      hctx.lineTo(x + lean, y - len);
      hctx.stroke();
    }

    const tex = new THREE.CanvasTexture(hi);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  private buildTerrain(): void {
    const size = 240;
    const seg = 150;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, this.terrainHeight(x, z));
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      map: this.makeGroundTexture(),
      roughness: 1.0,
      metalness: 0.02,
    });
    addGroundDetailMaterial(mat, 52);
    this.terrain = new THREE.Mesh(geo, mat);
    this.terrain.receiveShadow = true;
    this.terrain.name = 'terrain';
    this.scene.add(this.terrain);
  }

  /* ------------------------------------------------------------------ */
  /* SKY AND NIGHT THEMES                                                */
  /* ------------------------------------------------------------------ */

  private buildSky(): void {
    this.scene.add(this.skyGroup);

    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x02080f) },
        horizonColor: { value: new THREE.Color(0x0e2a31) },
        uAccent: { value: new THREE.Color(0x9fc6ff) },
        uMoonDir: { value: new THREE.Vector3(40, 65, -126).normalize() },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 uAccent;
        uniform vec3 uMoonDir;
        uniform float uTime;
        varying vec3 vWorld;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float s = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            s += a * vnoise(p);
            p = p * 2.03 + vec2(17.1, 9.2);
            a *= 0.5;
          }
          return s;
        }

        void main() {
          vec3 dir = normalize(vWorld);
          float h = dir.y;
          float t = smoothstep(-0.07, 0.62, h);
          vec3 col = mix(horizonColor, topColor, t);
          // soft band near the horizon
          float glowBand = exp(-pow(max(h + 0.02, 0.0) * 7.0, 2.0));
          col += horizonColor * glowBand * 0.32;

          if (h > -0.02) {
            vec3 moonDir = normalize(uMoonDir);
            float md = max(dot(dir, moonDir), 0.0);
            vec2 pp = dir.xz / max(dir.y + 0.24, 0.09);
            // Slow drifting cloud deck lit from behind by the moon.
            float n = fbm(pp * 0.62 + vec2(uTime * 0.007, uTime * 0.0025));
            float n2 = fbm(pp * 1.75 - vec2(uTime * 0.011, 0.0) + 4.7);
            float cloud = smoothstep(0.42, 0.8, n * 0.74 + n2 * 0.36);
            cloud *= smoothstep(-0.02, 0.22, h) * (1.0 - 0.55 * smoothstep(0.62, 1.0, h));
            vec3 cloudCol = mix(horizonColor * 1.35, uAccent, 0.32) + vec3(0.04, 0.052, 0.07) * n;
            cloudCol += vec3(0.34, 0.41, 0.5) * pow(md, 7.0) * (0.3 + n * 0.95);
            col = mix(col, cloudCol, cloud * 0.5);

            // Faint tilted galactic band with dust lanes.
            vec3 bandN = normalize(vec3(0.44, 0.3, 0.85));
            float bd = abs(dot(dir, bandN));
            float milky = exp(-bd * 5.6) * smoothstep(0.0, 0.32, h);
            milky *= 0.4 + 0.6 * fbm(dir.xz * 4.2 + 3.0 + vec2(uTime * 0.002, 0.0));
            col += vec3(0.075, 0.09, 0.13) * milky * (1.0 - cloud * 0.7);

            // Atmospheric moon glow.
            col += uAccent * pow(md, 24.0) * 0.05;
            col += vec3(0.16, 0.22, 0.3) * pow(md, 180.0) * 0.22 * (1.0 - cloud * 0.5);
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(190, 32, 18), this.skyMat);
    sky.renderOrder = -20;
    this.skyGroup.add(sky);

    // Stars
    const starCount = 560;
    const rng = mulberry32(5519);
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = rng() * Math.PI * 2;
      const y = 0.08 + Math.pow(rng(), 0.7) * 0.92;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const radius = 168 + rng() * 12;
      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.starsMat = new THREE.PointsMaterial({
      color: 0xd2e7ff,
      size: 1.35,
      map: makeGlowTexture(),
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    this.stars = new THREE.Points(starGeo, this.starsMat);
    this.skyGroup.add(this.stars);

    // A second field of brighter, tinted stars adds depth to the sky.
    const brightCount = 76;
    const bPos = new Float32Array(brightCount * 3);
    const bCol = new Float32Array(brightCount * 3);
    const brng = mulberry32(9917);
    const tints = [
      [0.82, 0.9, 1.0],
      [0.95, 0.97, 1.0],
      [1.0, 0.9, 0.76],
      [0.74, 0.84, 1.0],
      [0.9, 0.86, 1.0],
    ];
    for (let i = 0; i < brightCount; i++) {
      const theta = brng() * Math.PI * 2;
      const y = 0.12 + Math.pow(brng(), 0.62) * 0.88;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const radius = 156 + brng() * 16;
      bPos[i * 3] = Math.cos(theta) * r * radius;
      bPos[i * 3 + 1] = y * radius;
      bPos[i * 3 + 2] = Math.sin(theta) * r * radius;
      const tint = tints[Math.floor(brng() * tints.length)];
      const b = 0.6 + brng() * 0.4;
      bCol[i * 3] = tint[0] * b;
      bCol[i * 3 + 1] = tint[1] * b;
      bCol[i * 3 + 2] = tint[2] * b;
    }
    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
    bGeo.setAttribute('color', new THREE.BufferAttribute(bCol, 3));
    this.brightStars = new THREE.Points(
      bGeo,
      new THREE.PointsMaterial({
        map: makeGlowTexture(),
        size: 2.35,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
        sizeAttenuation: true,
        toneMapped: false,
        vertexColors: true,
      }),
    );
    this.skyGroup.add(this.brightStars);

    // Moon: painted, cratered sphere with a tight rim halo and a wide bloom.
    this.moon = new THREE.Mesh(
      new THREE.SphereGeometry(5.1, 40, 28),
      new THREE.MeshBasicMaterial({ map: makeMoonTexture(), color: 0xdfeeff, fog: false, toneMapped: false }),
    );
    this.moon.position.set(40, 65, -126);
    this.moon.rotation.y = 1.1;
    this.moon.rotation.z = 0.22;
    this.skyGroup.add(this.moon);

    this.moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        color: 0x9fc6ff,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
        toneMapped: false,
      }),
    );
    this.moonHalo.scale.set(26, 26, 1);
    this.moonHalo.position.copy(this.moon.position);
    this.skyGroup.add(this.moonHalo);

    this.moonHaloWide = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        color: 0x7fa8da,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
        toneMapped: false,
      }),
    );
    this.moonHaloWide.scale.set(76, 76, 1);
    this.moonHaloWide.position.copy(this.moon.position);
    this.skyGroup.add(this.moonHaloWide);

    // Occasional shooting star across the upper sky.
    this.meteorMat = new THREE.SpriteMaterial({
      map: makeMeteorTexture(),
      color: 0xdcecff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      fog: false,
      toneMapped: false,
    });
    this.meteor = new THREE.Sprite(this.meteorMat);
    this.meteor.scale.set(26, 2.4, 1);
    this.meteor.visible = false;
    this.meteor.renderOrder = -6;
    this.skyGroup.add(this.meteor);

    // Lights
    this.hemi = new THREE.HemisphereLight(0x6aa5c4, 0x15211a, 0.4);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xa7ccef, 0.62);
    this.sun.position.set(-32, 48, -52);
    this.sun.target.position.set(0, 0, 0);
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);
    this.ambient = new THREE.AmbientLight(0x2a3a4c, 0.13);
    this.scene.add(this.ambient);

    this.scene.fog = new THREE.FogExp2(0x041016, 0.028);
    this.scene.background = new THREE.Color(0x041016);
  }

  private setNightEnvironment(night: number): void {
    const theme = NIGHT_THEMES[Math.min(night - 1, NIGHT_THEMES.length - 1)];
    this.theme = theme;
    this.skyMat.uniforms.topColor.value.setHex(theme.skyTop);
    this.skyMat.uniforms.horizonColor.value.setHex(theme.skyHorizon);
    const fog = this.scene.fog as THREE.FogExp2;
    fog.color.setHex(theme.fog);
    fog.density = this.relayActive ? 0.012 : theme.fogDensity;
    (this.scene.background as THREE.Color).setHex(theme.fog);
    this.hemi.color.setHex(theme.hemiSky);
    this.hemi.groundColor.setHex(theme.hemiGround);
    this.hemi.intensity = theme.hemiIntensity;
    this.sun.color.setHex(theme.sunColor);
    this.sun.intensity = theme.sunIntensity;
    this.ambient.intensity = theme.ambient;
    this.ambient.color.setHex(0x283a4c);
    (this.moon.material as THREE.MeshBasicMaterial).color.setHex(theme.moonColor);
    this.starsMat.opacity = theme.starOpacity;
    (this.brightStars.material as THREE.PointsMaterial).opacity = Math.min(1, theme.starOpacity + 0.16);
    (this.moonHalo.material as THREE.SpriteMaterial).color.setHex(theme.moonColor);
    const accent = this.skyMat.uniforms.uAccent.value as THREE.Color;
    accent.setHex(theme.moonColor).lerp(new THREE.Color(theme.skyHorizon), 0.3);
    const mistTint = new THREE.Color(theme.skyHorizon).lerp(new THREE.Color(0x54707c), 0.4);
    for (const w of this.fogWisps) {
      (w.sprite.material as THREE.SpriteMaterial).color.copy(mistTint);
    }
  }

  /* ------------------------------------------------------------------ */
  /* FOREST                                                              */
  /* ------------------------------------------------------------------ */

  private treeSpotAllowed(x: number, z: number, ignoreIndex = -1): boolean {
    const r = Math.hypot(x, z);
    if (r < 17 || r > 91) return false;
    for (const f of this.features) {
      if (dist2D(x, z, f.x, f.z) < f.clearR + 3.5) return false;
    }
    if (this.distanceToPaths(x, z) < 5.0) return false;
    for (let i = 0; i < this.trees.length; i++) {
      if (i === ignoreIndex) continue;
      const t = this.trees[i];
      if (dist2D(x, z, t.x, t.z) < 2.7) return false;
    }
    for (const o of this.envObstacles) {
      if (dist2D(x, z, o.x, o.z) < o.r + 2.2) return false;
    }
    return true;
  }

  private buildForest(): void {
    const rng = mulberry32(7731);
    const target = 520;
    let attempts = 0;
    while (this.trees.length < target && attempts < 12000) {
      attempts++;
      let r: number;
      if (rng() < 0.36) r = 92 + rng() * 24;
      else r = 9 + Math.sqrt(rng()) * 102;
      const a = rng() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.abs(x) > 132 || Math.abs(z) > 132) continue;
      let ok = true;
      for (const f of this.features) {
        if (dist2D(x, z, f.x, f.z) < f.clearR + (r > 92 ? -3 : 1.2)) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      if (r < 92 && this.distanceToPaths(x, z) < 4.4) continue;
      if (r >= 92 && this.distanceToPaths(x, z) < 2.2) continue;
      const dead = rng() < 0.06 && r < 88;
      const width = 0.8 + rng() * 0.65;
      const height = (dead ? 4.6 : 5.6) + rng() * (dead ? 2.2 : 4.8);
      this.trees.push({
        x,
        z,
        ox: x,
        oz: z,
        radius: 0.34 * width + 0.12,
        height,
        width,
        rot: rng() * Math.PI * 2,
        kind: dead ? 1 : 0,
        phase: rng() * Math.PI * 2,
      });
    }

    const count = this.trees.length;
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.46, 1, 10, 3);
    displaceGeometryNoise(trunkGeo, 0.035, 2.4, 71, true);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96 });
    weatherMaterial(trunkMat, 'bark');
    addWindSway(trunkMat, { amount: 0.022, heightMin: 0.0, heightMax: 0.5, frequency: 1.15 });
    this.trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
    this.trunkMesh.castShadow = true;
    this.trunkMesh.receiveShadow = false;
    this.trunkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.trunkMesh);

    const foliageMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      side: THREE.DoubleSide,
      vertexColors: true,
    });
    weatherMaterial(foliageMat, 'leaf');
    addWindSway(foliageMat, { amount: 0.055, heightMin: -0.5, heightMax: 0.5, frequency: 1.5 });
    addSubsurface(foliageMat, { color: 0x55b892, strength: 0.58, power: 2.2 });
    const coneGeo = makePineTierGeometry(17);
    for (let l = 0; l < 5; l++) {
      const mesh = new THREE.InstancedMesh(coneGeo, foliageMat, count);
      mesh.castShadow = true;
      mesh.receiveShadow = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.foliageMeshes.push(mesh);
      this.scene.add(mesh);
    }

    const crng = mulberry32(991);
    for (let i = 0; i < count; i++) {
      const t = this.trees[i];
      const cold = crng();
      this.treeColor.setHSL(0.075 + cold * 0.04, 0.22 + crng() * 0.12, 0.115 + crng() * 0.055);
      this.trunkMesh.setColorAt(i, this.treeColor);
      for (let l = 0; l < 5; l++) {
        const hue = 0.335 + crng() * 0.075;
        const sat = 0.28 + crng() * 0.18;
        const light = 0.08 + l * 0.018 + crng() * 0.05;
        this.treeColor.setHSL(hue, sat, light);
        this.foliageMeshes[l].setColorAt(i, this.treeColor);
      }
      this.setTreeInstance(i);
    }
    this.trunkMesh.instanceMatrix.needsUpdate = true;
    if (this.trunkMesh.instanceColor) this.trunkMesh.instanceColor.needsUpdate = true;
    this.foliageMeshes.forEach((m) => {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    });

    // Low shrubs: clusters of several noisy leaf masses, instanced.
    const bushGeo = makeBushClumpGeometry(303);
    const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
    weatherMaterial(bushMat, 'leaf');
    addWindSway(bushMat, { amount: 0.05, heightMin: 0.05, heightMax: 0.95, frequency: 1.7 });
    addSubsurface(bushMat, { color: 0x58bf92, strength: 0.42, power: 2.3 });
    const bushCount = 380;
    const bushes = new THREE.InstancedMesh(bushGeo, bushMat, bushCount);
    bushes.receiveShadow = true;
    let bi = 0;
    let tries = 0;
    const brng = mulberry32(312);
    while (bi < bushCount && tries < 6500) {
      tries++;
      const r = 12 + Math.sqrt(brng()) * 88;
      const a = brng() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (this.insideClearing(x, z, -0.5)) continue;
      if (this.distanceToPaths(x, z) < 2.8) continue;
      const y = this.terrainHeight(x, z);
      const s = 0.5 + brng() * 0.85;
      this.dummy.position.set(x, y - 0.05 * s, z);
      this.dummy.rotation.set(0, brng() * 6.28, 0);
      this.dummy.scale.set(s * (0.95 + brng() * 0.5), s * (0.8 + brng() * 0.35), s * (0.95 + brng() * 0.5));
      this.dummy.updateMatrix();
      bushes.setMatrixAt(bi, this.dummy.matrix);
      this.treeColor.setHSL(0.32 + brng() * 0.08, 0.3 + brng() * 0.15, 0.09 + brng() * 0.055);
      bushes.setColorAt(bi, this.treeColor);
      bi++;
    }
    bushes.count = bi;
    if (bushes.instanceColor) bushes.instanceColor.needsUpdate = true;
    this.scene.add(bushes);

    // Grass tufts: multi-blade clumps, dense near the playable centre.
    const grassGeo = makeGrassClumpGeometry(404, 11, 0.58);
    const grassMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, side: THREE.DoubleSide });
    weatherMaterial(grassMat, 'leaf');
    addWindSway(grassMat, { amount: 0.12, heightMin: 0.02, heightMax: 0.6, frequency: 2.0 });
    addSubsurface(grassMat, { color: 0x4aa878, strength: 0.3, power: 2.2 });
    const grassCount = 4600;
    const grass = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
    grass.receiveShadow = true;
    let gi = 0;
    tries = 0;
    const grng = mulberry32(818);
    while (gi < grassCount && tries < 24000) {
      tries++;
      const r = grng() < 0.76 ? 3 + Math.sqrt(grng()) * 54 : 54 + Math.sqrt(grng()) * 40;
      const a = grng() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (this.insideClearing(x, z, -4.5) && grng() < 0.52) continue;
      if (this.distanceToPaths(x, z) < 1.5 && grng() < 0.82) continue;
      const y = this.terrainHeight(x, z);
      const s = 0.58 + grng() * 0.6;
      this.dummy.position.set(x, y - 0.01, z);
      this.dummy.rotation.set(0, grng() * 6.28, 0);
      this.dummy.scale.set(s * (0.95 + grng() * 0.3), s * (0.8 + grng() * 0.5), s * (0.95 + grng() * 0.3));
      this.dummy.updateMatrix();
      grass.setMatrixAt(gi, this.dummy.matrix);
      this.treeColor.setHSL(0.285 + grng() * 0.09, 0.32 + grng() * 0.17, 0.11 + grng() * 0.075);
      grass.setColorAt(gi, this.treeColor);
      gi++;
    }
    grass.count = gi;
    if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
    this.scene.add(grass);

    // Scatter rocks
    const rockGeo = new THREE.DodecahedronGeometry(0.6, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
    weatherMaterial(rockMat, 'rock');
    const rockCount = 48;
    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    let ri = 0;
    tries = 0;
    const rrng = mulberry32(2323);
    while (ri < rockCount && tries < 1300) {
      tries++;
      const r = 14 + Math.sqrt(rrng()) * 74;
      const a = rrng() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (this.insideClearing(x, z, 0)) continue;
      if (this.distanceToPaths(x, z) < 3.0) continue;
      const s = 0.5 + rrng() * 1.6;
      this.dummy.position.set(x, this.terrainHeight(x, z) + s * 0.18, z);
      this.dummy.rotation.set(rrng() * 2, rrng() * 6.28, rrng() * 2);
      this.dummy.scale.set(s, s * (0.45 + rrng() * 0.4), s * (0.7 + rrng() * 0.5));
      this.dummy.updateMatrix();
      rocks.setMatrixAt(ri, this.dummy.matrix);
      const v = 0.17 + rrng() * 0.1;
      this.treeColor.setRGB(v * 0.92, v * 1.02, v * 1.05);
      rocks.setColorAt(ri, this.treeColor);
      ri++;
    }
    rocks.count = ri;
    this.scene.add(rocks);
  }

  private setTreeInstance(i: number): void {
    const t = this.trees[i];
    const y = this.terrainHeight(t.x, t.z);
    this.dummy.rotation.set(0, t.rot, 0);
    this.dummy.position.set(t.x, y + t.height / 2, t.z);
    this.dummy.scale.set(t.width, t.height, t.width);
    this.dummy.updateMatrix();
    this.trunkMesh.setMatrixAt(i, this.dummy.matrix);

    const layerData = [
      { cy: 0.43, h: 0.35, r: 2.38 },
      { cy: 0.57, h: 0.33, r: 2.08 },
      { cy: 0.7, h: 0.31, r: 1.7 },
      { cy: 0.815, h: 0.28, r: 1.3 },
      { cy: 0.915, h: 0.26, r: 0.9 },
    ];
    for (let l = 0; l < 5; l++) {
      const f = layerData[l];
      if (t.kind === 1) {
        this.dummy.position.set(t.x, -100, t.z);
        this.dummy.scale.set(0.0001, 0.0001, 0.0001);
      } else {
        this.dummy.position.set(t.x, y + t.height * f.cy, t.z);
        this.dummy.rotation.set(0, t.rot + l * 0.5, 0);
        this.dummy.scale.set(f.r * t.width, t.height * f.h, f.r * t.width);
      }
      this.dummy.updateMatrix();
      this.foliageMeshes[l].setMatrixAt(i, this.dummy.matrix);
    }
    this.trunkMesh.instanceMatrix.needsUpdate = true;
    this.foliageMeshes.forEach((m) => (m.instanceMatrix.needsUpdate = true));
  }

  private shiftTrees(night: number): number {
    if (night < 2) return 0;
    const rng = mulberry32(night * 811 + 53);
    const candidates: number[] = [];
    for (let i = 0; i < this.trees.length; i++) {
      const t = this.trees[i];
      const r = Math.hypot(t.x, t.z);
      if (r > 20 && r < 88) candidates.push(i);
    }
    // shuffle
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    const want = Math.min(26, 8 + night * 4);
    let moved = 0;
    for (const idx of candidates) {
      if (moved >= want) break;
      const t = this.trees[idx];
      const ang = rng() * Math.PI * 2;
      const dist = 2.4 + rng() * 4.2;
      const nx = t.x + Math.cos(ang) * dist;
      const nz = t.z + Math.sin(ang) * dist;
      if (!this.treeSpotAllowed(nx, nz, idx)) continue;
      // Keep a little separation from resource nodes too.
      let blocked = false;
      for (const n of this.nodes) {
        if (n.active && dist2D(nx, nz, n.x, n.z) < 2.4) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      t.x = nx;
      t.z = nz;
      this.setTreeInstance(idx);
      moved++;
    }
    return moved;
  }

  /* ------------------------------------------------------------------ */
  /* LANDMARKS, CORES, RELAY                                             */
  /* ------------------------------------------------------------------ */

  private buildLandmarks(): void {
    const yr = this.featureHeight('ranger');
    const yt = this.featureHeight('tower');
    const ye = this.featureHeight('echo');
    const yb = this.featureHeight('bunker');
    const L = LANDMARKS;
    this.ranger = buildRangerStation(this.scene, L.ranger.x, yr, L.ranger.z);
    this.tower = buildRadioTower(this.scene, L.tower.x, yt, L.tower.z);
    this.echo = buildEchoCabin(this.scene, L.echo.x, ye, L.echo.z);
    this.bunker = buildRelayBunker(this.scene, L.bunker.x, yb, L.bunker.z);
    this.relay = buildRelayRoom(this.scene);

    this.notePositions.ranger_note = this.ranger.notePos.clone();
    this.notePositions.tower_tape = this.tower.notePos.clone();
    this.notePositions.echo_note = this.echo.notePos.clone();

    for (const box of this.ranger.colliders) {
      this.staticColliders.push({ box, active: () => this.ranger.group.visible });
    }
    for (const box of this.tower.colliders) {
      this.staticColliders.push({ box, active: () => this.tower.group.visible });
    }
    for (const box of this.echo.colliders) {
      this.staticColliders.push({ box, active: () => this.echo.group.visible });
    }
    for (const box of this.bunker.colliders) {
      this.staticColliders.push({ box, active: () => this.bunker.group.visible });
    }
    for (const box of this.relay.colliders) {
      this.staticColliders.push({ box, active: () => this.relayActive });
    }
  }

  private buildCores(): void {
    const defs: CoreId[] = ['alpha', 'beta', 'gamma'];
    const positions: Record<CoreId, THREE.Vector3> = {
      alpha: this.ranger.corePos.clone(),
      beta: this.tower.corePos.clone(),
      gamma: this.echo.corePos.clone(),
    };
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffd69b,
      emissive: 0xff8a34,
      emissiveIntensity: 2.9,
      roughness: 0.16,
      metalness: 0.22,
      transparent: true,
      opacity: 0.96,
    });
    const coreInnerMat = new THREE.MeshBasicMaterial({ color: 0xfff3d6, toneMapped: false });
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xbfd8d9,
      emissive: 0x52c7d8,
      emissiveIntensity: 1.8,
      roughness: 0.3,
      metalness: 0.6,
    });
    const map = {} as Record<CoreId, CoreObject>;
    for (const id of defs) {
      const base = positions[id];
      const group = new THREE.Group();
      group.position.copy(base);
      group.visible = false;
      this.scene.add(group);

      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.29, 0), coreMat);
      crystal.scale.y = 1.55;
      group.add(crystal);
      const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), coreInnerMat);
      inner.scale.y = 1.5;
      group.add(inner);
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.026, 6, 30), ringMat);
      ringA.rotation.x = 1.1;
      group.add(ringA);
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.018, 6, 32), ringMat);
      ringB.rotation.x = -0.6;
      ringB.rotation.y = 0.8;
      group.add(ringB);
      const halo = makeThemeSprite(0xffad5e, 0.55, 3.4);
      group.add(halo);
      const light = new THREE.PointLight(0xffa04b, 46, 12, 1.75);
      group.add(light);
      map[id] = { id, group, base, crystal, rings: [ringA, ringB], light, halo };
    }
    this.cores = map;
  }

  setCoreVisible(id: CoreId, visible: boolean): void {
    this.cores[id].group.visible = visible;
  }

  getNotePosition(id: 'ranger_note' | 'tower_tape' | 'echo_note'): THREE.Vector3 {
    return this.notePositions[id]!;
  }

  setRelayActive(active: boolean): void {
    this.relayActive = active;
    this.relay.group.visible = active;
    this.bunker.group.visible = !active && this.currentNight >= 3;
    const fog = this.scene.fog as THREE.FogExp2;
    fog.density = active ? 0.011 : this.theme.fogDensity;
    // The Relay is an interior: dim the outdoor moon and sky lights.
    this.hemi.intensity = active ? 0.06 : this.theme.hemiIntensity;
    this.sun.intensity = active ? 0.08 : this.theme.sunIntensity;
    this.ambient.intensity = active ? 0.04 : this.theme.ambient;
    this.moon.visible = !active;
    this.moonHalo.visible = !active;
    this.moonHaloWide.visible = !active;
    this.stars.visible = !active;
    this.brightStars.visible = !active;
    if (active) this.meteor.visible = false;
    for (const w of this.fogWisps) w.sprite.visible = !active;
    this.coreSocketsOn = active ? 3 : 0;
    this.refreshRelaySockets();
  }

  private refreshRelaySockets(): void {
    this.relay.sockets.forEach((socket, i) => {
      const mesh = socket as THREE.Mesh;
      mesh.material = i < this.coreSocketsOn ? this.relay.socketOnMat : SHARED.glowSoft;
    });
  }

  /* ------------------------------------------------------------------ */
  /* START DECOR                                                         */
  /* ------------------------------------------------------------------ */

  private addStartDecor(): void {
    const g = new THREE.Group();
    this.scene.add(g);
    // A cold fire ring the player woke beside
    const cx = 0;
    const cz = -2.4;
    const cy = this.terrainHeight(cx, cz);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + (i % 2) * 0.05, 0), SHARED.stone);
      rock.position.set(cx + Math.cos(a) * 0.64, cy + 0.12, cz + Math.sin(a) * 0.64);
      rock.rotation.set(i, i * 1.7, i * 0.3);
      rock.castShadow = true;
      g.add(rock);
    }
    const ash = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.05, 12), SHARED.stoneDark);
    ash.position.set(cx, cy + 0.04, cz);
    g.add(ash);

    // Old crate and tarp near the spawn point
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.7), SHARED.woodDark);
    const crateY = this.terrainHeight(2.5, 3.1);
    crate.position.set(2.5, crateY + 0.35, 3.1);
    crate.rotation.y = 0.4;
    crate.castShadow = true;
    crate.receiveShadow = true;
    g.add(crate);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.08, 0.78), SHARED.wood);
    lid.position.set(2.5, crateY + 0.72, 3.1);
    lid.rotation.y = 0.4;
    g.add(lid);
    const tarp = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), new THREE.MeshStandardMaterial({
      color: 0x3e4f45,
      roughness: 1,
      side: THREE.DoubleSide,
    }));
    tarp.rotation.x = -Math.PI / 2;
    tarp.rotation.z = 0.5;
    tarp.position.set(-2.0, this.terrainHeight(-2.0, 3.7) + 0.04, 3.7);
    g.add(tarp);

    // Fallen wreckage: a broken signpost pointing nowhere
    const postY = this.terrainHeight(-4.0, -6.2);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.8, 6), SHARED.woodDark);
    post.position.set(-4.0, postY + 0.85, -6.2);
    post.rotation.z = 0.14;
    post.castShadow = true;
    g.add(post);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.34, 0.07), SHARED.wood);
    board.position.set(-3.65, postY + 1.5, -6.2);
    board.rotation.z = -0.16;
    board.rotation.y = 0.3;
    g.add(board);

    // --- Canvas A-frame tent, woodpile, camp stools and field pack --------
    const canvasMat = new THREE.MeshStandardMaterial({ color: 0x5c634d, roughness: 0.96, side: THREE.DoubleSide });
    weatherMaterial(canvasMat, 'fabric', 2);
    const canvasDarkMat = new THREE.MeshStandardMaterial({ color: 0x363c2d, roughness: 0.97, side: THREE.DoubleSide });
    weatherMaterial(canvasDarkMat, 'fabric', 2);
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 0.72 });
    weatherMaterial(leatherMat, 'fabric', 2);
    const packMat = new THREE.MeshStandardMaterial({ color: 0x3d4c3a, roughness: 0.95 });
    weatherMaterial(packMat, 'fabric', 2);
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0x8b8068, roughness: 0.92 });

    const propBeam = (parent: THREE.Object3D, a: [number, number, number], b: [number, number, number], radius: number, mat: THREE.Material, seg = 6): THREE.Mesh => {
      const va = new THREE.Vector3(...a);
      const vb = new THREE.Vector3(...b);
      const dir = vb.clone().sub(va);
      const len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, seg), mat);
      m.position.copy(va).add(vb).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      m.castShadow = true;
      parent.add(m);
      return m;
    };
    const propMesh = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.Mesh => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    // Tent (local +Z is the open entrance, facing the fire ring)
    const tx = -5.6;
    const tz = 3.2;
    const tent = new THREE.Group();
    tent.position.set(tx, this.terrainHeight(tx, tz) + 0.02, tz);
    tent.rotation.y = 2.36;
    g.add(tent);
    const slope = 0.951;
    propMesh(tent, new THREE.BoxGeometry(1.86, 0.045, 2.5), canvasMat, 0.525, 0.785, 0, 0, 0, -slope);
    propMesh(tent, new THREE.BoxGeometry(1.86, 0.045, 2.5), canvasMat, -0.525, 0.785, 0, 0, 0, slope);
    // Reinforced hem strips and a sagging ridge cap
    propMesh(tent, new THREE.BoxGeometry(0.16, 0.07, 2.56), canvasDarkMat, 0, 1.545, 0, 0, 0, 0);
    propMesh(tent, new THREE.BoxGeometry(0.09, 0.02, 2.46), canvasDarkMat, 0.99, 0.085, 0, 0, 0, -slope);
    propMesh(tent, new THREE.BoxGeometry(0.09, 0.02, 2.46), canvasDarkMat, -0.99, 0.085, 0, 0, 0, slope);
    // Ridge pole and crossed A-frame poles
    propMesh(tent, new THREE.CylinderGeometry(0.038, 0.044, 2.9, 7), SHARED.woodDark, 0, 1.55, 0, Math.PI / 2, 0, 0);
    for (const ez of [-1.18, 1.18]) {
      propBeam(tent, [-0.66, 0.02, ez], [0.03, 1.72, ez], 0.032, SHARED.woodDark, 6);
      propBeam(tent, [0.66, 0.02, ez], [-0.03, 1.72, ez], 0.032, SHARED.woodDark, 6);
      propBeam(tent, [0, 1.5, ez * 1.07], [0, 1.5, ez * 1.62], 0.034, SHARED.woodDark, 6);
    }
    // Guy lines to ground pegs
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        propBeam(tent, [0, 1.5, sz * 1.3], [sx * 1.55, 0.03, sz * 2.0], 0.009, ropeMat, 4);
        propMesh(tent, new THREE.ConeGeometry(0.035, 0.22, 5), SHARED.woodDark, sx * 1.55, 0.08, sz * 2.0, sx * 0.25, 0, -0.25 * sx);
      }
    }
    // Back wall, rolled entrance flap, bedroll and a warm glow inside
    propMesh(tent, new THREE.PlaneGeometry(1.8, 2.15), canvasDarkMat, 0, 0.74, -1.17, 0, 0, 0);
    propMesh(tent, new THREE.CylinderGeometry(0.075, 0.075, 1.55, 8), canvasMat, 0, 1.34, 1.3, 0, 0, Math.PI / 2);
    propMesh(tent, new THREE.CylinderGeometry(0.16, 0.16, 1.2, 12), new THREE.MeshStandardMaterial({ color: 0x6f5d43, roughness: 0.95 }), 0.3, 0.19, -0.3, 0, 0, Math.PI / 2);
    propMesh(tent, new THREE.TorusGeometry(0.166, 0.018, 6, 14), leatherMat, 0.02, 0.19, -0.3, 0, Math.PI / 2, 0);
    propMesh(tent, new THREE.TorusGeometry(0.166, 0.018, 6, 14), leatherMat, 0.58, 0.19, -0.3, 0, Math.PI / 2, 0);
    propMesh(tent, new THREE.BoxGeometry(0.95, 0.09, 1.05), canvasDarkMat, -0.12, 0.09, -0.18, 0, 0.12, 0);
    const tentGlow = makeThemeSprite(0xffb86a, 0.26, 1.5);
    tentGlow.position.set(0, 0.82, -0.35);
    tent.add(tentGlow);

    // Stacked firewood: 4 + 3 + 2 logs, plus loose pieces
    const woodX = -2.95;
    const woodZ = 4.95;
    const pile = new THREE.Group();
    pile.position.set(woodX, this.terrainHeight(woodX, woodZ), woodZ);
    pile.rotation.y = 0.32;
    g.add(pile);
    const logGeoProp = new THREE.CylinderGeometry(0.085, 0.092, 0.76, 10);
    const rows: Array<[number, number]> = [
      [4, 0.1],
      [3, 0.255],
      [2, 0.41],
    ];
    for (const [cnt, y] of rows) {
      for (let i = 0; i < cnt; i++) {
        const z = (i - (cnt - 1) / 2) * 0.19;
        propMesh(pile, logGeoProp, (i + Math.round(y * 10)) % 2 === 0 ? SHARED.wood : SHARED.woodDark, 0, y, z, 0, (i % 2 ? 0.06 : -0.05), Math.PI / 2);
      }
    }
    propMesh(pile, logGeoProp, SHARED.woodDark, 0.45, 0.09, 0.38, 0.1, 0.55, Math.PI / 2);
    propMesh(pile, logGeoProp, SHARED.wood, -0.35, 0.09, 0.42, -0.05, 0.8, Math.PI / 2);
    // Chopping block with a hatchet
    propMesh(pile, new THREE.CylinderGeometry(0.24, 0.27, 0.36, 14), SHARED.woodDark, 0.72, 0.18, -0.12);
    propBeam(pile, [0.72, 0.34, -0.12], [0.9, 0.72, 0.06], 0.022, SHARED.wood);
    propMesh(pile, new THREE.BoxGeometry(0.2, 0.13, 0.035), SHARED.metal ?? SHARED.woodDark, 0.72, 0.36, -0.08, 0, 0.4, 0.5);

    // Log stools around the cold fire ring
    for (const [sx, sz, cr] of [
      [1.35, -0.8, 0.9],
      [-1.4, -0.72, -0.7],
    ] as Array<[number, number, number]>) {
      const sy = this.terrainHeight(sx, sz);
      propMesh(g, new THREE.CylinderGeometry(0.27, 0.3, 0.42, 14), SHARED.wood, sx, sy + 0.21, sz, 0, cr, 0);
      propMesh(g, new THREE.CylinderGeometry(0.255, 0.255, 0.025, 14), canvasDarkMat, sx, sy + 0.432, sz, 0, cr, 0);
    }

    // Field pack leaning by the tent
    const packX = -3.85;
    const packZ = 2.35;
    const pack = new THREE.Group();
    pack.position.set(packX, this.terrainHeight(packX, packZ) + 0.28, packZ);
    pack.rotation.set(-0.13, 0.62, 0.05);
    g.add(pack);
    propMesh(pack, new THREE.BoxGeometry(0.44, 0.52, 0.26), packMat, 0, 0, 0);
    propMesh(pack, new THREE.BoxGeometry(0.46, 0.2, 0.29), packMat, 0, 0.19, 0.005);
    propMesh(pack, new THREE.BoxGeometry(0.34, 0.2, 0.1), canvasDarkMat, 0, -0.1, 0.15);
    for (const s of [-1, 1]) {
      propMesh(pack, new THREE.BoxGeometry(0.055, 0.5, 0.02), leatherMat, s * 0.12, -0.02, 0.145);
      propMesh(pack, new THREE.BoxGeometry(0.05, 0.02, 0.26), leatherMat, s * 0.13, 0.27, 0);
    }
    propMesh(pack, new THREE.TorusGeometry(0.09, 0.018, 6, 12, Math.PI), leatherMat, 0, 0.34, 0.0, 0, 0, 0);
    propMesh(pack, new THREE.CylinderGeometry(0.055, 0.055, 0.3, 10), SHARED.metal ?? SHARED.woodDark, 0.27, 0.05, 0.02, 0, 0, 0.2);

    // Tent and woodpile block movement; small props are walk-around dressing.
    this.staticColliders.push({ box: { minX: tx - 1.55, maxX: tx + 1.55, minZ: tz - 1.6, maxZ: tz + 1.6 }, active: () => true });
    this.staticColliders.push({ box: { minX: woodX - 0.62, maxX: woodX + 1.1, minZ: woodZ - 0.58, maxZ: woodZ + 0.62 }, active: () => true });
  }

  /* ------------------------------------------------------------------ */
  /* RESOURCE NODES                                                      */
  /* ------------------------------------------------------------------ */

  private resourceColors: Record<NodeType, number> = {
    wood: 0xe0b780,
    stone: 0xc0e2f0,
    fiber: 0xa7edaa,
    ember: 0xffb056,
    ration: 0xffe18a,
  };

  private nodeVisual(type: NodeType): THREE.Group {
    const g = new THREE.Group();
    const W = SHARED;
    if (type === 'wood') {
      const logGeo = new THREE.CylinderGeometry(0.08, 0.09, 0.95, 6);
      const logMat = new THREE.MeshStandardMaterial({ color: 0x5c4331, roughness: 0.95 });
      const logMat2 = new THREE.MeshStandardMaterial({ color: 0x463225, roughness: 0.95 });
      const a = new THREE.Mesh(logGeo, logMat);
      a.rotation.set(Math.PI / 2, 0, 0.5);
      a.position.set(0, 0.1, 0);
      const b = new THREE.Mesh(logGeo, logMat2);
      b.rotation.set(0, 0.6, Math.PI / 2);
      b.position.set(0.05, 0.2, 0.05);
      const c = new THREE.Mesh(logGeo, logMat);
      c.scale.set(0.85, 0.85, 0.85);
      c.rotation.set(1.2, 0.2, Math.PI / 2);
      c.position.set(-0.03, 0.28, -0.02);
      [a, b, c].forEach((m) => {
        m.castShadow = true;
        m.receiveShadow = true;
        g.add(m);
      });
      // A couple of pale leaves so wood reads in the dark
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x83956d, roughness: 1, side: THREE.DoubleSide });
      for (let i = 0; i < 2; i++) {
        const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.16, 5), leafMat);
        leaf.rotation.x = -Math.PI / 2 + 0.4;
        leaf.position.set(0.35 - i * 0.5, 0.18, 0.25 + i * 0.1);
        g.add(leaf);
      }
    } else if (type === 'stone') {
      const rockMat = new THREE.MeshStandardMaterial({ color: 0x7a8488, roughness: 0.95, flatShading: true });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x555e63, roughness: 0.95, flatShading: true });
      const specs: Array<[number, number, number, number]> = [
        [0.28, 0.22, 0.24, 0.2],
        [-0.22, 0.16, 0.2, -0.03],
        [0.02, 0.46, 0.16, 0.18],
        [0.3, 0.1, -0.25, 0.1],
      ];
      specs.forEach(([x, y, z, sc], i) => {
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(sc + 0.08, 0), i % 2 ? darkMat : rockMat);
        m.position.set(x, y, z);
        m.rotation.set(i * 0.9, i * 1.4, i * 0.6);
        m.castShadow = true;
        g.add(m);
      });
    } else if (type === 'fiber') {
      const reedMat = new THREE.MeshStandardMaterial({
        color: 0xa9cf99,
        emissive: 0x3d6250,
        emissiveIntensity: 0.55,
        roughness: 0.85,
      });
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + 0.3;
        const tilt = 0.22 + (i % 3) * 0.12;
        const reed = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.62 + (i % 2) * 0.2, 4), reedMat);
        reed.position.set(Math.cos(a) * 0.2, 0.28, Math.sin(a) * 0.2);
        reed.rotation.set(Math.sin(a) * tilt, a, -Math.cos(a) * tilt);
        reed.castShadow = true;
        g.add(reed);
      }
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), SHARED.paper);
      bulb.position.set(0.04, 0.58, 0.02);
      g.add(bulb);
    } else if (type === 'ember') {
      const stemMat = new THREE.MeshStandardMaterial({
        color: 0xd6c5a5,
        emissive: 0x6e5c40,
        emissiveIntensity: 0.35,
        roughness: 0.85,
      });
      const capMat = new THREE.MeshStandardMaterial({
        color: 0xffc36d,
        emissive: 0xff8c36,
        emissiveIntensity: 2.3,
        roughness: 0.5,
      });
      const shrooms: Array<[number, number, number, number, number]> = [
        [0, 0.3, 0, 0.2, 0.5],
        [0.24, 0.2, 0.1, 0.14, 0.34],
        [-0.2, 0.2, -0.1, 0.15, 0.36],
        [0.04, 0.16, -0.24, 0.11, 0.28],
      ];
      shrooms.forEach(([x, y, z, r, h], i) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, h, 6), stemMat);
        stem.position.set(x, y, z);
        stem.rotation.z = (i - 1.5) * 0.08;
        g.add(stem);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
        cap.position.set(x + (i - 1.5) * 0.02, y + h / 2 - 0.02, z);
        cap.scale.y = 0.72;
        g.add(cap);
      });
      const glow = makeThemeSprite(0xff9f48, 0.34, 1.7);
      glow.position.set(0, 0.42, 0);
      g.add(glow);
    } else if (type === 'ration') {
      const crateMat = new THREE.MeshStandardMaterial({ color: 0x3a473d, roughness: 0.8, metalness: 0.2 });
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.48, 0.58), crateMat);
      box.position.y = 0.25;
      box.castShadow = true;
      g.add(box);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, 0.64), new THREE.MeshStandardMaterial({ color: 0x5b6a58, roughness: 0.8 }));
      lid.position.y = 0.52;
      g.add(lid);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.04), SHARED.cyan);
      strip.position.set(0, 0.4, 0.31);
      g.add(strip);
      const strip2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.04), SHARED.glow);
      strip2.position.set(0, 0.26, 0.31);
      g.add(strip2);
      const glow = makeThemeSprite(0xffd88c, 0.26, 1.5);
      glow.position.y = 0.45;
      g.add(glow);
    }
    return g;
  }

  private addNode(type: NodeType, x: number, z: number, amount: number, procedural: boolean, movable: boolean): ResourceNode | null {
    if (Math.hypot(x, z) > WORLD_RADIUS - 4) return null;
    if (this.nodes.some((n) => dist2D(n.x, n.z, x, z) < 1.75)) return null;
    for (const t of this.trees) {
      if (dist2D(t.x, t.z, x, z) < t.radius + 1.25) return null;
    }
    // Don't place inside building footprints (generous clearing margin around landmarks)
    for (const f of this.features) {
      if (f.key === 'camp') continue;
      if (dist2D(x, z, f.x, f.z) < f.clearR - 3.2) return null;
    }
    const y = this.terrainHeight(x, z);
    const group = this.nodeVisual(type);
    group.position.set(x, y, z);
    const id = this.nodes.length;
    group.rotation.y = (id * 1.37) % (Math.PI * 2);
    const color = this.resourceColors[type];
    const beamMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.02, 5.5, 6, 1, true), beamMat);
    beam.position.y = 2.75;
    beam.visible = false;
    group.add(beam);
    const focus = makeThemeSprite(0xcff7ff, 0, 2.3);
    focus.material.depthTest = false;
    focus.position.set(0, 0.45, 0);
    group.add(focus);
    this.scene.add(group);
    const node: ResourceNode = {
      id,
      type,
      x,
      z,
      amount,
      group,
      beam,
      beamMat,
      focus,
      active: true,
      pulseUntil: -1,
      phase: (id * 1.71) % 6.28,
      procedural,
      movable,
    };
    this.nodes.push(node);
    return node;
  }

  private buildResources(): void {
    // Hand-placed starter nodes around the clearing
    const fixed: Array<[NodeType, number, number, number]> = [
      ['wood', 2.9, -4.4, 3],
      ['wood', -4.2, -3.6, 3],
      ['wood', 3.4, 1.1, 3],
      ['stone', -4.6, 2.4, 2],
      ['stone', 4.8, 4.0, 2],
      ['fiber', 2.3, 5.1, 2],
      ['fiber', -3.3, 5.4, 2],
      ['ember', -5.7, -1.4, 1],
      ['ember', 5.6, -2.2, 1],
    ];
    for (const [type, x, z, amount] of fixed) {
      const n = this.addNode(type, x, z, amount, false, false);
      if (n) n.movable = false;
    }

    const rng = mulberry32(60417);
    const plan: Array<{ type: Exclude<NodeType, 'ration'>; count: number; minR: number; maxR: number }> = [
      { type: 'wood', count: 20, minR: 8, maxR: 58 },
      { type: 'stone', count: 15, minR: 9, maxR: 62 },
      { type: 'fiber', count: 15, minR: 8, maxR: 58 },
      { type: 'ember', count: 17, minR: 10, maxR: 68 },
    ];
    for (const p of plan) {
      let placed = 0;
      let tries = 0;
      while (placed < p.count && tries < 500) {
        tries++;
        const r = p.minR + Math.sqrt(rng()) * (p.maxR - p.minR);
        const a = rng() * Math.PI * 2;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        const before = this.nodes.length;
        const n = this.addNode(p.type, x, z, RESOURCE_YIELD[p.type], true, true);
        if (n && this.nodes.length > before) placed++;
      }
    }
    // Extra clusters near the landmarks so each location rewards searching
    const near: Array<[NodeType, number, number, number]> = [
      ['fiber', 11.5, -39.5, 2],
      ['ember', 4.2, -37.6, 1],
      ['wood', 15.6, -38.2, 3],
      ['stone', 49.5, -14.0, 2],
      ['fiber', 50.5, -4.0, 2],
      ['ember', 49.0, -5.0, 1],
      ['wood', -48.0, -12.0, 3],
      ['ember', -47.0, -22.8, 1],
      ['fiber', -49.2, -24.0, 2],
      ['wood', 30.5, -34.0, 3],
      ['stone', 42.0, -33.5, 2],
    ];
    for (const [type, x, z, amount] of near) {
      const n = this.addNode(type, x, z, amount, false, false);
      if (n) n.movable = false;
    }

    // Supply crates: one on the porch of each point of interest
    this.addNode('ration', 11.7, -42.2, 2, false, false);
    this.addNode('ration', 50.2, -12.0, 2, false, false);
    this.addNode('ration', -52.9, -14.8, 2, false, false);
  }

  private scatterNodes(night: number): void {
    if (night < 2) return;
    const rng = mulberry32(night * 313 + 7);
    for (const n of this.nodes) {
      if (!n.movable || (n.type !== 'ember' && n.type !== 'fiber') || n.id % 3 !== 0) continue;
      for (let tries = 0; tries < 8; tries++) {
        const r = 9 + Math.sqrt(rng()) * 56;
        const a = rng() * Math.PI * 2;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        if (this.insideClearing(x, z, -1)) continue;
        if (this.trees.some((t) => dist2D(t.x, t.z, x, z) < t.radius + 1.8)) continue;
        if (this.nodes.some((o) => o !== n && dist2D(o.x, o.z, x, z) < 2.0)) continue;
        n.x = x;
        n.z = z;
        n.group.position.set(x, this.terrainHeight(x, z), z);
        break;
      }
    }
  }

  collectNode(node: ResourceNode): void {
    node.active = false;
    node.pulseUntil = -1;
    node.group.visible = false;
    if (this.focusedNode === node) {
      this.focusedNode = null;
      node.focus.material.opacity = 0;
    }
  }

  resetResources(): void {
    this.setFocusedNode(null);
    for (const n of this.nodes) {
      n.active = true;
      n.group.visible = true;
      n.pulseUntil = -1;
      n.beam.visible = false;
      n.beamMat.opacity = 0;
      n.focus.material.opacity = 0;
    }
  }

  setFocusedNode(node: ResourceNode | null): void {
    if (this.focusedNode === node) return;
    if (this.focusedNode) this.focusedNode.focus.material.opacity = 0;
    this.focusedNode = node;
    if (node && node.active) node.focus.material.opacity = 0.55;
  }

  triggerPulse(origin: THREE.Vector3, extraRadius: number, time: number): { revealed: number; repelled: number; radius: number } {
    const radius = 36 + extraRadius;
    this.pulseStarted = time;
    this.pulseRadius = radius;
    this.pulseWave.visible = true;
    this.pulseWave.position.set(origin.x, this.terrainHeight(origin.x, origin.z) + 0.16, origin.z);
    let revealed = 0;
    for (const n of this.nodes) {
      if (!n.active) continue;
      const d = dist2D(origin.x, origin.z, n.x, n.z);
      if (d <= radius) {
        n.pulseUntil = time + 9;
        n.beam.visible = true;
        revealed++;
      }
    }
    const repelled = this.repelHollows(origin, Math.min(radius, 26), time);
    return { revealed, repelled, radius };
  }

  /* ------------------------------------------------------------------ */
  /* BUILDING                                                            */
  /* ------------------------------------------------------------------ */

  private footprintHalf(type: BuildType, ry: number): { hw: number; hd: number } {
    const fp = buildFootprint(type);
    const swap = Math.abs(Math.sin(ry)) > 0.7;
    return swap ? { hw: fp.d / 2, hd: fp.w / 2 } : { hw: fp.w / 2, hd: fp.d / 2 };
  }

  placementY(type: BuildType, x: number, z: number): number {
    const base = this.terrainHeight(x, z);
    if (type === 'wall' || type === 'door') {
      const onFloor = this.placedBuilds.some(
        (b) => b.data.type === 'floor' && Math.abs(b.data.x - x) <= 2.1 && Math.abs(b.data.z - z) <= 2.1,
      );
      return base + (onFloor ? 0.16 : 0);
    }
    if (type === 'roof') {
      const onFloor = this.placedBuilds.some(
        (b) => b.data.type === 'floor' && Math.abs(b.data.x - x) <= 2.1 && Math.abs(b.data.z - z) <= 2.1,
      );
      return base + (onFloor ? 2.88 : 2.72);
    }
    return base;
  }

  canPlaceAt(type: BuildType, x: number, z: number, ry: number, playerX: number, playerZ: number): string | null {
    if (this.relayActive) return 'Cannot build down here.';
    if (Math.hypot(x, z) > WORLD_RADIUS - 5) return 'The forest will not hold it.';
    if (dist2D(x, z, playerX, playerZ) < 1.5) return 'Step back to place it.';
    const { hw, hd } = this.footprintHalf(type, ry);
    const fp = buildFootprint(type);
    const margin = type === 'roof' || type === 'floor' ? 0 : 0.18;

    // Landmark precincts
    for (const f of this.features) {
      if (f.key === 'camp') continue;
      const d = dist2D(x, z, f.x, f.z);
      if (d < 9.2) return 'The landmark memory is too strong here.';
    }

    // Old campsite clutter: crate, cold fire ring and broken signpost
    const campProps = [
      { x: 2.5, z: 3.1, r: 0.95 },
      { x: 0, z: -2.4, r: 1.05 },
      { x: -4.0, z: -6.2, r: 0.65 },
    ];
    for (const p of campProps) {
      if (dist2D(x, z, p.x, p.z) < p.r + Math.max(hw, hd) * 0.85) return 'The old campsite clutter is in the way.';
    }

    // Trees
    for (const t of this.trees) {
      const dx = Math.abs(x - t.x);
      const dz = Math.abs(z - t.z);
      if (dx < hw + t.radius + 0.15 && dz < hd + t.radius + 0.15) return 'A tree is in the way.';
    }

    // Procedural boulders, elder tree roots and ruin stones
    for (const o of this.envObstacles) {
      const rr = o.r + Math.max(hw, hd) * 0.85 + margin;
      if (Math.hypot(x - o.x, z - o.z) < rr) return 'A rock or ancient root is in the way.';
    }

    // Landmark and relay colliders
    for (const c of this.staticColliders) {
      if (!c.active()) continue;
      const b = c.box;
      if (x + hw + margin > b.minX && x - hw - margin < b.maxX && z + hd + margin > b.minZ && z - hd - margin < b.maxZ) {
        return 'Something is already here.';
      }
    }

    // Existing builds
    for (const b of this.placedBuilds) {
      const d = dist2D(x, z, b.data.x, b.data.z);
      if (d < (type === 'wall' || type === 'door' || type === 'roof' ? 1.15 : 1.2)) return 'Too close to another structure.';
    }
    void fp;
    return null;
  }

  setGhost(type: BuildType | null): void {
    if (this.ghost) {
      this.scene.remove(this.ghost);
      this.ghost = null;
    }
    this.ghostType = type;
    if (!type) return;
    this.ghost = createBuildMesh(type, 'ghost');
    this.ghost.visible = true;
    this.scene.add(this.ghost);
  }

  positionGhost(x: number, y: number, z: number, ry: number): void {
    if (!this.ghost) return;
    this.ghost.position.set(x, y, z);
    this.ghost.rotation.y = ry;
  }

  setGhostValid(valid: boolean): void {
    if (this.ghost) applyGhostValidity(this.ghost, valid);
  }

  /** Remove every player-built structure (fresh session / new game). */
  clearBuilds(): void {
    for (const b of this.placedBuilds) {
      this.scene.remove(b.group);
    }
    this.placedBuilds.length = 0;
    this.fires.length = 0;
    this.ghost = null;
    this.focusedNode = null;
  }

  addBuild(data: PlacedBuild): PlacedBuildObject {
    const group = createBuildMesh(data.type, 'real');
    group.position.set(data.x, data.y, data.z);
    group.rotation.y = data.ry;
    this.scene.add(group);
    const obj: PlacedBuildObject = { data, group };
    this.placedBuilds.push(obj);

    const phase = (data.x * 0.37 + data.z * 0.21 + this.placedBuilds.length) % 6.28;

    if (data.type === 'campfire') {
      const light = new THREE.PointLight(0xff9a45, 22, 15, 1.8);
      light.position.set(0, 0.95, 0);
      group.add(light);
      obj.light = light;
      obj.fire = {
        kind: 'campfire',
        group,
        light,
        baseIntensity: 22,
        safeRadius: 9.2,
        warmRadius: 8.6,
        strength: 1,
        phase,
        x: data.x,
        z: data.z,
      };
      this.fires.push(obj.fire);
    } else if (data.type === 'lantern') {
      const light = new THREE.PointLight(0xffa857, 14, 9, 1.85);
      light.position.set(0.66, 1.77, 0);
      group.add(light);
      const glow = makeThemeSprite(0xffab5e, 0.38, 1.6);
      glow.position.set(0.66, 1.77, 0);
      group.add(glow);
      obj.light = light;
      obj.fire = {
        kind: 'lantern',
        group,
        light,
        baseIntensity: 14,
        safeRadius: 0,
        warmRadius: 5.0,
        strength: 0.4,
        phase,
        x: data.x,
        z: data.z,
      };
      this.fires.push(obj.fire);
    } else if (data.type === 'ward') {
      const light = new THREE.PointLight(0x56dcf2, 24, 14, 1.75);
      light.position.set(0, 2.0, 0);
      group.add(light);
      const glow = makeThemeSprite(0x5fe3f5, 0.26, 3.2);
      glow.position.set(0, 2.0, 0);
      group.add(glow);
      obj.light = light;
      obj.fire = {
        kind: 'ward',
        group,
        light,
        baseIntensity: 24,
        safeRadius: 14,
        warmRadius: 0,
        strength: 0.55,
        phase,
        x: data.x,
        z: data.z,
      };
      this.fires.push(obj.fire);
    } else if (data.type === 'beacon') {
      const light = new THREE.PointLight(0x56dcf2, 18, 11, 1.8);
      light.position.set(0, 3.2, 0);
      group.add(light);
      const glow = makeThemeSprite(0x63e5f5, 0.32, 2.0);
      glow.position.set(0, 3.25, 0);
      group.add(glow);
      obj.light = light;
      obj.fire = {
        kind: 'beacon',
        group,
        light,
        baseIntensity: 18,
        safeRadius: 0,
        warmRadius: 0,
        strength: 0.2,
        phase,
        x: data.x,
        z: data.z,
      };
      this.fires.push(obj.fire);
    }

    if (buildFootprint(data.type).blocking) {
      const { hw, hd } = this.footprintHalf(data.type, data.ry);
      obj.collider = {
        minX: data.x - hw,
        maxX: data.x + hw,
        minZ: data.z - hd,
        maxZ: data.z + hd,
      };
    }
    return obj;
  }

  /* ------------------------------------------------------------------ */
  /* ENVIRONMENT / GRAPHICS HOOKS                                        */
  /* ------------------------------------------------------------------ */

  addEnvObstacle(x: number, z: number, r: number): void {
    this.envObstacles.push({ x, z, r });
  }

  /**
   * Placement query for procedural set dressing (fractal trees, boulders, ruins).
   * The pond clearing can be ignored for shoreline rocks and reeds.
   */
  isEnvSpotFree(x: number, z: number, r: number, ignorePondClearing = false): boolean {
    if (Math.hypot(x, z) > WORLD_RADIUS - 6) return false;
    if (this.distanceToPaths(x, z) < r + (ignorePondClearing ? 1.5 : 2.2)) return false;
    for (const f of this.features) {
      if (ignorePondClearing && f.key === 'pond') continue;
      if (dist2D(x, z, f.x, f.z) < f.clearR + r * 0.6 + 0.4) return false;
    }
    for (const t of this.trees) {
      if (dist2D(x, z, t.x, t.z) < t.radius + r + 1.0) return false;
    }
    for (const o of this.envObstacles) {
      if (dist2D(x, z, o.x, o.z) < o.r + r + 0.55) return false;
    }
    for (const c of this.staticColliders) {
      if (!c.active()) continue;
      const b = c.box;
      if (x > b.minX - r - 1 && x < b.maxX + r + 1 && z > b.minZ - r - 1 && z < b.maxZ + r + 1) return false;
    }
    for (const b of this.placedBuilds) {
      if (dist2D(x, z, b.data.x, b.data.z) < r + 2.0) return false;
    }
    for (const n of this.nodes) {
      if (n.active && dist2D(x, z, n.x, n.z) < r + 1.6) return false;
    }
    return true;
  }

  getPondFloorY(): number {
    return this.pondFloorY;
  }

  getFires(): FireInfo[] {
    return this.fires;
  }

  isFlashlightOn(): boolean {
    return this.flashlightOn;
  }

  getSafeStatus(px: number, pz: number, inRelay: boolean): SafeStatus {
    if (inRelay) return { safe: true, safeRadius: 99, fireLevel: 0.5, nearFire: true };
    let safe = false;
    let safeRadius = 0;
    let fireLevel = 0;
    let nearFire = false;
    for (const f of this.fires) {
      const d = dist2D(px, pz, f.x, f.z);
      if (f.safeRadius > 0 && d <= f.safeRadius) {
        safe = true;
        safeRadius = Math.max(safeRadius, f.safeRadius);
      }
      if (f.warmRadius > 0 && d < f.warmRadius) {
        if (f.kind === 'campfire') nearFire = true;
        const lvl = clamp((1 - d / f.warmRadius) * f.strength, 0, 1);
        fireLevel = Math.max(fireLevel, lvl);
      }
    }
    return { safe, safeRadius, fireLevel, nearFire };
  }

  /* ------------------------------------------------------------------ */
  /* COLLISION                                                           */
  /* ------------------------------------------------------------------ */

  private pushOutBox(x: number, z: number, r: number, box: BoxCollider): { x: number; z: number; hit: boolean } {
    if (x > box.minX - r && x < box.maxX + r && z > box.minZ - r && z < box.maxZ + r) {
      const dl = x - (box.minX - r);
      const dr = box.maxX + r - x;
      const dt = z - (box.minZ - r);
      const db = box.maxZ + r - z;
      const m = Math.min(dl, dr, dt, db);
      if (m === dl) x = box.minX - r;
      else if (m === dr) x = box.maxX + r;
      else if (m === dt) z = box.minZ - r;
      else z = box.maxZ + r;
      return { x, z, hit: true };
    }
    return { x, z, hit: false };
  }

  resolveMovement(px: number, pz: number, nx: number, nz: number, radius: number, inRelay: boolean): { x: number; z: number } {
    let x = nx;
    let z = nz;
    if (inRelay) {
      x = clamp(x, RELAY_ROOM.minX, RELAY_ROOM.maxX);
      z = clamp(z, RELAY_ROOM.minZ, RELAY_ROOM.maxZ);
      for (let iter = 0; iter < 2; iter++) {
        for (const c of this.staticColliders) {
          if (!c.active()) continue;
          const res = this.pushOutBox(x, z, radius, c.box);
          x = res.x;
          z = res.z;
        }
        x = clamp(x, RELAY_ROOM.minX, RELAY_ROOM.maxX);
        z = clamp(z, RELAY_ROOM.minZ, RELAY_ROOM.maxZ);
      }
      return { x, z };
    }

    const limit = WORLD_RADIUS - 0.65;
    let d = Math.hypot(x, z);
    if (d > limit) {
      x = (x / d) * limit;
      z = (z / d) * limit;
    }
    void px;
    void pz;
    for (let iter = 0; iter < 2; iter++) {
      // Trees
      for (const t of this.trees) {
        const dx = x - t.x;
        const dz = z - t.z;
        const rr = t.radius + radius;
        const dsq = dx * dx + dz * dz;
        if (dsq < rr * rr) {
          const dist = Math.sqrt(dsq) || 0.001;
          x = t.x + (dx / dist) * rr;
          z = t.z + (dz / dist) * rr;
        }
      }
      // Procedural environmental obstacles (boulders, fractal trunks, ruin stones)
      for (const o of this.envObstacles) {
        const dx = x - o.x;
        const dz = z - o.z;
        const rr = o.r + radius;
        const dsq = dx * dx + dz * dz;
        if (dsq < rr * rr) {
          const dist = Math.sqrt(dsq) || 0.001;
          x = o.x + (dx / dist) * rr;
          z = o.z + (dz / dist) * rr;
        }
      }
      // Static active colliders
      for (const c of this.staticColliders) {
        if (!c.active()) continue;
        const res = this.pushOutBox(x, z, radius, c.box);
        x = res.x;
        z = res.z;
      }
      // Builds
      for (const b of this.placedBuilds) {
        if (!b.collider) continue;
        const res = this.pushOutBox(x, z, radius, b.collider);
        x = res.x;
        z = res.z;
      }
      d = Math.hypot(x, z);
      if (d > limit) {
        x = (x / d) * limit;
        z = (z / d) * limit;
      }
    }
    return { x, z };
  }

  /* ------------------------------------------------------------------ */
  /* FLASHLIGHT                                                          */
  /* ------------------------------------------------------------------ */

  attachFlashlight(camera: THREE.PerspectiveCamera): void {
    if (!camera.parent) this.scene.add(camera);
    const rig = new THREE.Group();
    camera.add(rig);
    this.flashlightRig = rig;

    // Linear decay keeps the beam bright at mid range without blowing out
    // close plants and reeds to white.
    // The light sits 0.95 m ahead of the eye so the first-person hand and
    // torch body (0.2-0.7 m from the camera) are not blown out by it.
    const spot = new THREE.SpotLight(0xd4e8ff, 26, 44, 0.58, 0.78, 1.0);
    spot.position.set(0.16, -0.14, -0.95);
    spot.target.position.set(0.04, -0.04, -13);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.camera.near = 0.4;
    spot.shadow.camera.far = 48;
    spot.shadow.bias = -0.0008;
    spot.shadow.normalBias = 0.035;
    spot.shadow.camera.updateProjectionMatrix();
    rig.add(spot);
    rig.add(spot.target);
    this.flashlightLight = spot;

    rig.traverse((o) => {
      o.visible = false;
    });
  }

  setFlashlight(active: boolean, on: boolean, inRelay: boolean): void {
    this.flashlightActive = active;
    this.flashlightOn = on;
    if (!this.flashlightRig) return;
    this.flashlightRig.visible = active;
    if (this.flashlightLight) this.flashlightLight.visible = active && on;
  }

  /* ------------------------------------------------------------------ */
  /* HOLLOWS                                                             */
  /* ------------------------------------------------------------------ */

  /**
   * Hollow: a tall, antlered forest revenant. Tattered lathe cloak, exposed
   * rib hoops around a glowing cyan core, jointed arms with long claws,
   * elongated skull with fangs and glowing eyes. Limbs are stored on
   * userData so updateHollows() can animate stalking, reaching and cowering.
   */
  private makeHollowMesh(): THREE.Group {
    const g = new THREE.Group();
    const parts: HollowParts = { hems: [], eyeMats: [] };
    g.userData.parts = parts;

    const UP = new THREE.Vector3(0, 1, 0);
    const limb = (
      parent: THREE.Object3D,
      a: [number, number, number],
      b: [number, number, number],
      r1: number,
      r2: number,
      mat: THREE.Material,
      seg = 6,
    ): THREE.Mesh => {
      const va = new THREE.Vector3(...a);
      const vb = new THREE.Vector3(...b);
      const dir = vb.clone().sub(va);
      const len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, seg), mat);
      m.position.copy(va).add(vb).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(UP, dir.normalize());
      m.castShadow = true;
      parent.add(m);
      return m;
    };

    // --- Tattered cloak body: lathe profile with a ragged, torn hem --------
    const profile: Array<[number, number]> = [
      [0.66, 0.02],
      [0.54, 0.26],
      [0.42, 0.58],
      [0.31, 1.0],
      [0.25, 1.42],
      [0.26, 1.86],
      [0.42, 2.18],
      [0.35, 2.38],
      [0.2, 2.5],
      [0.12, 2.6],
    ];
    const bodyGeo = new THREE.LatheGeometry(
      profile.map(([r, y]) => new THREE.Vector2(r, y)),
      16,
    );
    const bp = bodyGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < bp.count; i++) {
      const x = bp.getX(i);
      const y = bp.getY(i);
      const z = bp.getZ(i);
      const theta = Math.atan2(z, x);
      const low = clamp(1 - y / 0.9, 0, 1);
      const jag = 1 + low * (0.13 * Math.sin(theta * 5 + 0.7) + 0.07 * Math.sin(theta * 9 - 1.1));
      const staX = x * jag;
      const staZ = z * jag;
      const staY = y - low * low * (0.1 + 0.12 * Math.max(0, Math.sin(theta * 5 + 1.3)));
      bp.setXYZ(i, staX, staY, staZ);
    }
    bp.needsUpdate = true;
    bodyGeo.computeVertexNormals();
    const body = new THREE.Mesh(bodyGeo, this.hollowBarkMat);
    body.castShadow = true;
    g.add(body);

    // Torn cloak strips hanging from the waist, pivoted at the top so they sway.
    const hemCount = 7;
    for (let i = 0; i < hemCount; i++) {
      const a = (i / hemCount) * Math.PI * 2 + 0.35;
      const len = 0.72 + (i % 3) * 0.16;
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(a) * 0.36, 1.26 - (i % 2) * 0.1, Math.sin(a) * 0.36);
      const strip = new THREE.Mesh(new THREE.ConeGeometry(0.075, len, 5), i % 2 === 0 ? this.hollowMat : this.hollowBarkMat);
      strip.position.y = -len * 0.42;
      strip.rotation.x = Math.PI;
      strip.rotation.z = Math.cos(a) * 0.22;
      strip.rotation.x += Math.sin(a) * 0.22;
      pivot.add(strip);
      g.add(pivot);
      parts.hems.push(pivot);
    }

    // --- Exposed rib hoops and a glowing heart-core ------------------------
    for (let i = 0; i < 5; i++) {
      const y = 1.42 + i * 0.15;
      const rr = 0.3 + Math.sin((i / 4) * Math.PI) * 0.11;
      const rib = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.03, 6, 22), this.hollowRibMat);
      rib.position.set(0, y, 0.09);
      rib.rotation.x = Math.PI / 2 + (i - 2) * 0.06;
      rib.scale.z = 0.86;
      rib.castShadow = true;
      g.add(rib);
      // Broken rib ends jutting forward around the open chest cavity.
      for (const s of [-1, 1]) {
        limb(g, [s * 0.17, y, 0.2], [s * 0.07, y - 0.05 - (i % 2) * 0.03, 0.4], 0.023, 0.008, this.hollowRibMat, 5);
      }
    }
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x9df4ff, toneMapped: false });
    parts.coreMat = coreMat;
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 10), coreMat);
    core.position.set(0, 1.8, 0.2);
    core.scale.set(0.9, 1.3, 0.75);
    g.add(core);
    const coreGlow = makeThemeSprite(0x74e6f4, 0.36, 1.3);
    coreGlow.position.set(0, 1.8, 0.27);
    g.add(coreGlow);
    // Weak cyan spill from the open chest onto ribs, claws and the ground.
    const coreLight = new THREE.PointLight(0x52e2f2, 1.6, 4.8, 2);
    coreLight.position.set(0, 1.8, 0.34);
    g.add(coreLight);
    parts.coreLight = coreLight;

    // --- Shoulders, collar thorns and spine twigs --------------------------
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), this.hollowBarkMat);
      shoulder.position.set(side * 0.4, 2.26, 0);
      shoulder.scale.set(1.25, 0.72, 1.0);
      shoulder.rotation.set(side * 0.3, side * 0.5, side * 0.35);
      shoulder.castShadow = true;
      g.add(shoulder);
      // Thorn branches sprouting from the shoulder
      limb(g, [side * 0.5, 2.34, -0.02], [side * 0.82, 2.62, -0.12], 0.046, 0.014, this.hollowRibMat, 5);
      limb(g, [side * 0.66, 2.46, -0.06], [side * 0.96, 2.42, 0.08], 0.026, 0.008, this.hollowRibMat, 5);
      limb(g, [side * 0.58, 2.3, 0.12], [side * 0.78, 2.2, 0.34], 0.028, 0.008, this.hollowRibMat, 5);
      limb(g, [side * 0.24, 2.42, -0.14], [side * 0.36, 2.95, -0.36], 0.04, 0.01, this.hollowRibMat, 5);
    }
    // Hanging spine fronds down the back
    for (let i = 0; i < 3; i++) {
      const pivot = new THREE.Group();
      pivot.position.set(0, 2.12 - i * 0.26, -0.3 - i * 0.03);
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.85 + i * 0.1, 5), this.hollowMat);
      frond.position.y = -0.42;
      frond.rotation.x = Math.PI - 0.25;
      pivot.add(frond);
      g.add(pivot);
      parts.hems.push(pivot);
    }

    // --- Skull -------------------------------------------------------------
    const head = new THREE.Group();
    head.position.set(0, 2.58, 0.04);
    g.add(head);
    parts.head = head;
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), this.hollowBarkMat);
    skull.scale.set(0.8, 1.16, 0.98);
    skull.castShadow = true;
    head.add(skull);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), this.hollowBarkMat);
    crown.scale.set(1.05, 0.6, 1.0);
    crown.position.set(0, 0.15, -0.04);
    head.add(crown);
    // Brow ridge and elongated muzzle
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.055, 0.13), this.hollowBarkMat);
    brow.position.set(0, 0.1, 0.17);
    brow.rotation.x = 0.2;
    head.add(brow);
    const muzzle = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.3, 7), this.hollowBarkMat);
    muzzle.position.set(0, -0.12, 0.15);
    muzzle.rotation.x = Math.PI - 0.25;
    muzzle.scale.z = 0.8;
    head.add(muzzle);
    // Fangs
    for (const s of [-1, 1]) {
      limb(head, [s * 0.065, -0.16, 0.23], [s * 0.075, -0.32, 0.27], 0.022, 0.004, this.hollowRibMat, 5);
      limb(head, [s * 0.14, -0.02, 0.14], [s * 0.21, -0.1, 0.2], 0.028, 0.006, this.hollowBarkMat, 5);
    }
    // Recessed sockets, bright eyes and per-hollow glow sprites
    for (const side of [-1, 1]) {
      const socket = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), this.hollowMat);
      socket.position.set(side * 0.1, 0.025, 0.17);
      socket.scale.set(1, 0.82, 0.5);
      head.add(socket);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), this.hollowEyeMat);
      eye.position.set(side * 0.098, 0.025, 0.215);
      eye.scale.set(1.15, 0.8, 0.7);
      head.add(eye);
      const glow = makeThemeSprite(0xffad5e, 0.72, 0.72);
      glow.position.set(side * 0.098, 0.03, 0.26);
      head.add(glow);
      parts.eyeMats.push(glow.material as THREE.SpriteMaterial);
    }
    // Crown of branching antlers, two levels of tines each side
    const antlers: Array<[number, number, number, number, number, number, number]> = [
      [0.08, 0.2, 0, 0.4, 0.88, -0.02, 0.046],
      [0.4, 0.88, -0.02, 0.68, 1.16, 0.06, 0.03],
      [0.22, 0.48, -0.01, 0.58, 0.62, 0.16, 0.03],
      [0.52, 1.02, 0.0, 0.44, 1.36, -0.08, 0.025],
      [0.34, 0.72, -0.01, 0.2, 1.08, 0.12, 0.023],
      [0.56, 0.58, 0.1, 0.74, 0.8, 0.22, 0.02],
    ];
    for (const side of [-1, 1]) {
      for (const [ax, ay, az, bx, by, bz, rad] of antlers) {
        limb(head, [ax * side, ay, az], [bx * side, by, bz], rad, rad * 0.5, this.hollowRibMat, 6);
      }
    }

    // --- Jointed arms with long splayed claws ------------------------------
    for (const side of [-1, 1]) {
      const arm = new THREE.Group();
      arm.position.set(side * 0.46, 2.2, 0.02);
      g.add(arm);
      if (side < 0) parts.armL = arm;
      else parts.armR = arm;
      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), this.hollowBarkMat);
      joint.castShadow = true;
      arm.add(joint);
      // Upper arm and longer forearm, bent slightly forward at the elbow
      limb(arm, [0, 0, 0], [side * 0.2, -0.66, 0.16], 0.085, 0.062, this.hollowBarkMat, 7);
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.078, 8, 6), this.hollowRibMat);
      elbow.position.set(side * 0.2, -0.66, 0.16);
      arm.add(elbow);
      limb(arm, [side * 0.2, -0.66, 0.16], [side * 0.12, -1.48, 0.52], 0.066, 0.045, this.hollowBarkMat, 7);
      // Elbow thorn
      limb(arm, [side * 0.2, -0.66, 0.16], [side * 0.42, -0.58, -0.08], 0.04, 0.01, this.hollowRibMat, 5);
      // Tattered sleeve ribbons hanging from the forearm
      for (let k = 0; k < 2; k++) {
        const t = 0.55 + k * 0.28;
        const pivot = new THREE.Group();
        pivot.position.set(side * (0.2 - 0.08 * t), -0.66 - 0.82 * t, 0.16 + 0.36 * t);
        const ribbon = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.5 + k * 0.16, 4), this.hollowMat);
        ribbon.position.y = -(0.25 + k * 0.08);
        ribbon.rotation.x = Math.PI - 0.2;
        pivot.add(ribbon);
        arm.add(pivot);
        parts.hems.push(pivot);
      }
      // Palm and four long finger claws
      const wrist: [number, number, number] = [side * 0.12, -1.48, 0.52];
      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), this.hollowBarkMat);
      palm.position.set(...wrist);
      palm.scale.set(1, 0.8, 1.25);
      arm.add(palm);
      const fingerTips: Array<[number, number, number]> = [
        [side * 0.02, -2.08, 0.76],
        [side * 0.11, -2.16, 0.7],
        [side * 0.2, -2.1, 0.66],
        [side * 0.27, -1.96, 0.64],
      ];
      for (let k = 0; k < fingerTips.length; k++) {
        const [fx, fy, fz] = fingerTips[k];
        limb(
          arm,
          [side * 0.12 + side * (k - 1.5) * 0.028, -1.48, 0.52],
          [fx, fy, fz],
          0.027,
          0.004,
          this.hollowRibMat,
          5,
        );
      }
      // Thumb claw
      limb(arm, [side * 0.12, -1.48, 0.52], [side * -0.04, -1.82, 0.74], 0.026, 0.005, this.hollowRibMat, 5);
    }

    return g;
  }

  spawnHollows(night: number): void {
    for (const h of this.hollows) this.scene.remove(h.group);
    this.hollows = [];
    const count = Math.min(5, night + 1);
    const rng = mulberry32(night * 919 + 11);
    for (let i = 0; i < count; i++) {
      const g = this.makeHollowMesh();
      const a = rng() * Math.PI * 2;
      const r = 34 + rng() * 16;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      g.position.set(x, this.terrainHeight(x, z), z);
      g.visible = false;
      this.scene.add(g);
      g.scale.setScalar(0.94 + rng() * 0.2);
      this.hollows.push({
        group: g,
        phase: rng() * 6.28,
        stun: 0,
        exposure: 0,
        cooldown: 0,
        orbitDir: i % 2 === 0 ? 1 : -1,
        speed: 1.65 + night * 0.12 + rng() * 0.2,
        walk: rng() * 6.28,
        parts: g.userData.parts as HollowParts,
      });
    }
  }

  private repelHollows(origin: THREE.Vector3, radius: number, time: number): number {
    void time;
    let count = 0;
    for (const h of this.hollows) {
      const dx = h.group.position.x - origin.x;
      const dz = h.group.position.z - origin.z;
      const d = Math.hypot(dx, dz);
      if (d < radius) {
        const nx = d > 0.001 ? dx / d : 1;
        const nz = d > 0.001 ? dz / d : 0;
        const pushTo = 28;
        h.group.position.x = clamp(origin.x + nx * pushTo, -88, 88);
        h.group.position.z = clamp(origin.z + nz * pushTo, -88, 88);
        h.stun = Math.max(h.stun, 7.5);
        h.exposure = 0;
        count++;
      }
    }
    return count;
  }

  updateHollows(
    dt: number,
    time: number,
    playerPos: THREE.Vector3,
    lookDir: THREE.Vector3,
    flashOn: boolean,
    safe: SafeStatus,
    inRelay: boolean,
    night: number,
  ): HollowUpdateResult {
    if (inRelay) {
      for (const h of this.hollows) h.group.visible = false;
      return { danger: 0, damage: 0, repelled: 0, nearest: 999 };
    }
    let danger = 0;
    let damage = 0;
    let repelled = 0;
    let nearest = 999;
    const chaseRange = 27 + night * 2.2;
    for (const h of this.hollows) {
      h.group.visible = true;
      const g = h.group;
      let x = g.position.x;
      let z = g.position.z;
      const dx = playerPos.x - x;
      const dz = playerPos.z - z;
      const dist = Math.hypot(dx, dz) || 0.001;
      nearest = Math.min(nearest, dist);
      if (h.cooldown > 0) h.cooldown -= dt;
      if (h.stun > 0) h.stun -= dt;
      const ux = dx / dist;
      const uz = dz / dist;

      // Face the player (eyes are on +Z)
      const targetRot = Math.atan2(ux, uz);
      let rotDiff = targetRot - g.rotation.y;
      while (rotDiff > Math.PI) rotDiff -= Math.PI * 2;
      while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;
      g.rotation.y += rotDiff * Math.min(1, dt * 3.2);

      // Flashlight exposure builds when the beam is on them
      if (flashOn && h.stun <= 0 && dist < 25) {
        const chest = new THREE.Vector3(x, g.position.y + 1.9, z);
        const to = chest.sub(playerPos.clone()).normalize();
        const dot = to.dot(lookDir);
        if (dot > 0.955) {
          h.exposure += dt * (1.15 - dist / 50);
          if (h.exposure > 1.25) {
            h.exposure = 0;
            h.stun = 11;
            g.position.x = clamp(x - ux * 18, -88, 88);
            g.position.z = clamp(z - uz * 18, -88, 88);
            repelled++;
          }
        } else {
          h.exposure = Math.max(0, h.exposure - dt * 0.9);
        }
      } else {
        h.exposure = Math.max(0, h.exposure - dt);
      }

      const slowed = h.exposure > 0.05 ? 0.28 : 1;

      if (h.stun > 0) {
        // Retreat from the light
        const awaySpeed = 3.3;
        x -= ux * awaySpeed * dt;
        z -= uz * awaySpeed * dt;
        danger = Math.max(danger, 0);
      } else if (safe.safe) {
        // Circle outside the safe ring, never closing in
        const ring = Math.max(safe.safeRadius + 10, 22);
        if (dist < ring) {
          const push = Math.min(ring - dist, 4.5 * dt + 0.4 * dt * (ring - dist));
          x -= ux * push * 2.4;
          z -= uz * push * 2.4;
        } else {
          // slow orbit
          const perp = h.orbitDir;
          x += -uz * perp * 0.55 * dt;
          z += ux * perp * 0.55 * dt;
        }
      } else if (dist < chaseRange) {
        const speed = h.speed * (dist < 8 ? 1.22 : 1) * slowed * dt;
        x += ux * speed;
        z += uz * speed;
        const d = clamp(1 - (dist - 2.8) / 15, 0, 1);
        danger = Math.max(danger, d);
        if (dist < 1.5 && h.cooldown <= 0) {
          damage += 17;
          h.cooldown = 7.5;
          danger = 1;
          const ang = Math.random() * Math.PI * 2;
          x = clamp(playerPos.x + Math.cos(ang) * 27, -88, 88);
          z = clamp(playerPos.z + Math.sin(ang) * 27, -88, 88);
          h.stun = 2.5;
        }
      } else {
        // Drift around at a distance
        const perp = h.orbitDir;
        x += -uz * perp * 0.5 * dt;
        z += ux * perp * 0.5 * dt;
        x += ux * 0.35 * dt;
        z += uz * 0.35 * dt;
      }

      // Never let a Hollow sit inside the safe ring or outside the map
      if (safe.safe) {
        const ddx = x - playerPos.x;
        const ddz = z - playerPos.z;
        const dd = Math.hypot(ddx, ddz) || 0.001;
        const minD = safe.safeRadius + 6;
        if (dd < minD) {
          x = playerPos.x + (ddx / dd) * minD;
          z = playerPos.z + (ddz / dd) * minD;
        }
      }
      const rr = Math.hypot(x, z);
      if (rr > 90) {
        x = (x / rr) * 90;
        z = (z / rr) * 90;
      }
      g.position.x = x;
      g.position.z = z;
      g.position.y = this.terrainHeight(x, z) + 0.07 + Math.sin(time * 1.7 + h.phase) * 0.07;

      // --- Creature animation: stalk, reach, cower from the beam ------------
      const chasing = h.stun <= 0 && !safe.safe && dist < chaseRange;
      const close = dist < 7.5 && h.stun <= 0;
      h.walk += dt * (h.stun > 0 ? 7.5 : chasing ? (slowed < 1 ? 2.4 : 6.0) : 1.15);
      const stride = Math.sin(h.walk + h.phase);
      g.rotation.z = Math.sin(time * 0.8 + h.phase) * 0.035 + stride * 0.022 * (chasing ? 1 : 0.3);
      g.rotation.x = (chasing ? 0.1 + (close ? 0.07 : 0) : 0.025) + (h.stun > 0 ? -0.22 : 0);
      const parts = h.parts;
      if (parts.armL && parts.armR) {
        const lift = h.stun > 0 ? 2.02 + Math.sin(time * 22 + h.phase) * 0.05 : chasing ? 0.62 + (close ? 0.6 : 0) : 0.16;
        const swing = stride * 0.22 * (chasing ? 1 : 0.28);
        parts.armL.rotation.x = -lift + swing;
        parts.armR.rotation.x = -lift - swing;
        parts.armL.rotation.z = 0.06 + Math.sin(h.walk * 0.5 + h.phase) * 0.07 + (h.stun > 0 ? -0.34 : 0);
        parts.armR.rotation.z = -0.06 - Math.sin(h.walk * 0.5 + h.phase) * 0.07 + (h.stun > 0 ? 0.34 : 0);
      }
      if (parts.head) {
        parts.head.rotation.x =
          h.stun > 0
            ? -0.52 + Math.sin(time * 19 + h.phase) * 0.07
            : close
              ? 0.18 + Math.sin(time * 4.2 + h.phase) * 0.04
              : Math.sin(time * 0.9 + h.phase) * 0.08;
        parts.head.rotation.z = Math.sin(time * 0.7 + h.phase * 1.3) * (h.stun > 0 ? 0.24 : 0.06);
        parts.head.rotation.y = Math.sin(time * 0.5 + h.phase) * 0.13;
      }
      for (let j = 0; j < parts.hems.length; j++) {
        const hp = parts.hems[j];
        hp.rotation.x = Math.sin(time * 1.65 + j * 1.3 + h.phase) * 0.13 + (chasing ? 0.16 : 0) + stride * 0.06;
        hp.rotation.z = Math.cos(time * 1.25 + j * 0.9 + h.phase) * 0.1;
      }
      const burn = 1 + Math.max(0, h.exposure) * 1.3;
      const pulse = 0.8 + 0.2 * Math.sin(time * (2.3 + burn * 2.2) + h.phase);
      if (parts.coreMat) {
        const k = pulse * burn;
        parts.coreMat.color.setRGB(0.4 * k, 0.88 * k, 1.0 * k);
      }
      if (parts.coreLight) {
        parts.coreLight.intensity = (h.stun > 0 ? 0.6 : 1.6) * pulse * Math.min(2.2, burn);
      }
      for (const em of parts.eyeMats) {
        em.opacity = clamp((0.52 + 0.4 * pulse) * (h.stun > 0 ? 0.72 : 1), 0.15, 1);
      }
    }
    return { danger, damage, repelled, nearest };
  }

  /* ------------------------------------------------------------------ */
  /* NIGHT ADAPTATION                                                    */
  /* ------------------------------------------------------------------ */

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      const child = group.children.pop()!;
      child.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && m.geometry) m.geometry.dispose();
      });
    }
  }

  private rebuildEchoCamp(night: number, state: GameState): number {
    this.clearGroup(this.echoGroup);
    const builds = state.builds;
    if (builds.length === 0 || night < 2) return 0;
    const rng = mulberry32(night * 431 + 71);
    const centroid = builds.reduce(
      (acc, b) => {
        acc.x += b.x;
        acc.z += b.z;
        return acc;
      },
      { x: 0, z: 0 },
    );
    centroid.x /= builds.length;
    centroid.z /= builds.length;
    // Keep echo copies close to the player's home, not off the map.
    const cr = Math.hypot(centroid.x, centroid.z);
    if (cr > 66) {
      centroid.x *= 66 / cr;
      centroid.z *= 66 / cr;
    }
    const count = Math.min(12, builds.length * (night - 1));
    let placed = 0;
    for (let i = 0; i < count; i++) {
      const def = builds[(i * 5 + night) % builds.length];
      const type = def.type;
      let choice: { x: number; z: number } | null = null;
      for (let attempt = 0; attempt < 6; attempt++) {
        const ang = (i / count) * Math.PI * 2 + night * 0.83 + attempt * 0.61 + (rng() - 0.5) * 0.22;
        const rad = 13.5 + (i % 3) * 3.1 + rng() * 1.2;
        const x = centroid.x + Math.cos(ang) * rad;
        const z = centroid.z + Math.sin(ang) * rad;
        if (Math.hypot(x, z) > 86) continue;
        if (this.insideClearing(x, z, -0.5)) continue;
        // Avoid dropping an echo on top of a real structure or a tree
        if (builds.some((b) => dist2D(b.x, b.z, x, z) < 4.2)) continue;
        if (this.trees.some((t) => dist2D(t.x, t.z, x, z) < 2.0)) continue;
        choice = { x, z };
        break;
      }
      if (!choice) continue;
      const mesh = createBuildMesh(type, 'echo');
      mesh.position.set(choice.x, this.placementY(type, choice.x, choice.z) + (type === 'roof' ? 0.5 : 0), choice.z);
      mesh.rotation.y = (Math.floor(rng() * 4) * Math.PI) / 2 + (rng() - 0.5) * 0.24;
      mesh.rotation.z = (rng() - 0.5) * 0.045;
      mesh.scale.setScalar(1.0);
      this.echoGroup.add(mesh);
      placed++;
    }
    return placed;
  }

  private rebuildTrailStones(night: number, state: GameState): number {
    this.clearGroup(this.trailGroup);
    if (night < 2) return 0;
    const entries = Object.entries(state.pathMemory)
      .filter(([, v]) => v >= 4)
      .sort((a, b) => b[1] - a[1]);
    if (entries.length === 0) return 0;
    const limit = Math.min(8, 1 + night * 2);
    const rng = mulberry32(night * 733 + 19);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x252e35,
      emissive: 0x0d3d52,
      emissiveIntensity: 0.55,
      roughness: 0.8,
      flatShading: true,
    });
    let placed = 0;
    const used = new Set<string>();
    for (const [key] of entries) {
      if (placed >= limit) break;
      const parts = key.split(',');
      const gx = Number(parts[0]);
      const gz = Number(parts[1]);
      if (!Number.isFinite(gx) || !Number.isFinite(gz)) continue;
      const x = gx * 4 + 2 + (rng() - 0.5) * 1.2;
      const z = gz * 4 + 2 + (rng() - 0.5) * 1.2;
      const dCamp = dist2D(x, z, 0, 0);
      if (dCamp < 7 || dCamp > 84) continue;
      if (this.insideClearing(x, z, 1.0)) continue;
      if (this.distanceToPaths(x, z) > 5.5) continue;
      if (used.has(`${gx},${gz}`)) continue;
      used.add(`${gx},${gz}`);
      const g = new THREE.Group();
      const baseY = this.terrainHeight(x, z);
      g.position.set(x, baseY, z);
      g.rotation.y = rng() * Math.PI * 2;
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), stoneMat);
      stone.scale.set(0.85, 3.0, 0.7);
      stone.position.y = 1.16;
      stone.rotation.set((rng() - 0.5) * 0.3, 0, (rng() - 0.5) * 0.32);
      stone.castShadow = true;
      g.add(stone);
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.35, 0.05), ECHO_EDGE_MAT);
      seam.position.set(0, 1.3, 0.3);
      seam.rotation.set(0, 0, (rng() - 0.5) * 0.2);
      g.add(seam);
      const glyph = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.024, 6, 18), ECHO_EDGE_MAT);
      glyph.position.set(0, 1.72, 0.33);
      g.add(glyph);
      const glow = makeThemeSprite(0x5fe1f2, 0.26, 1.9);
      glow.position.set(0, 1.5, 0.2);
      g.add(glow);
      this.trailGroup.add(g);
      placed++;
    }
    return placed;
  }

  applyNight(night: number, state: GameState): NightSummary {
    this.currentNight = night;
    this.setNightEnvironment(night);
    this.tower.group.visible = night >= 2;
    this.echo.group.visible = night >= 3;
    this.bunker.group.visible = night >= 3 && !this.relayActive;
    this.setCoreVisible('alpha', !state.cores.alpha);
    this.setCoreVisible('beta', night >= 2 && !state.cores.beta);
    this.setCoreVisible('gamma', night >= 3 && !state.cores.gamma);

    this.scatterNodes(night);
    const movedTrees = this.shiftTrees(night);
    const echoCount = this.rebuildEchoCamp(night, state);
    const pathStones = this.rebuildTrailStones(night, state);

    const unlocked = state.cores.alpha && state.cores.beta && state.cores.gamma;
    this.setBunkerUnlocked(unlocked);

    const lines: string[] = [];
    if (night === 2) lines.push('Relay Tower 07 has risen in the east.');
    if (night === 3) {
      lines.push('The Echo Cabin now stands in the west.');
      lines.push('The Relay bunker has surfaced in the north-east.');
    }
    if (night >= 2) {
      if (movedTrees > 0) lines.push(`${movedTrees} trees pulled up their roots and moved.`);
      if (echoCount > 0) {
        lines.push(`${echoCount} structure${echoCount === 1 ? '' : 's'} copied from your camp.`);
      } else if (state.builds.length === 0) {
        lines.push('It had nothing of yours to copy. Yet.');
      }
      if (pathStones > 0) {
        lines.push(`${pathStones} standing stones grew along the trail you use most.`);
      } else {
        lines.push('It watched where you walked, and remembered.');
      }
    } else {
      lines.push('Resources have returned to the clearing.');
    }
    return { lines, echoCount, movedTrees, pathStones };
  }

  setBunkerUnlocked(unlocked: boolean): void {
    this.bunkerUnlocked = unlocked;
    const b = this.bunker;
    if (unlocked) {
      b.keypadMat.color.setHex(0xb6f9ff);
      b.keypadMat.emissive.setHex(0x47d9f0);
      b.keypadMat.emissiveIntensity = 2.6;
      b.seamMat.color.setHex(0x9ceff8);
      b.seamMat.emissive.setHex(0x42d7ee);
      b.seamMat.emissiveIntensity = 2.2;
      b.unlockLight.intensity = 55;
    } else {
      b.keypadMat.color.setHex(0x3a1e1c);
      b.keypadMat.emissive.setHex(0xff4638);
      b.keypadMat.emissiveIntensity = 1.8;
      b.seamMat.color.setHex(0x2b1d1d);
      b.seamMat.emissive.setHex(0x3a1210);
      b.seamMat.emissiveIntensity = 0.35;
      b.unlockLight.intensity = 0;
    }
  }

  isBunkerUnlocked(): boolean {
    return this.bunkerUnlocked;
  }

  getBunkerDoorPos(): THREE.Vector3 {
    return this.bunker.doorPos;
  }

  getTerminalPos(): THREE.Vector3 {
    return this.relay.terminalPos;
  }

  getRelayEntry(): THREE.Vector3 {
    return this.relay.entry;
  }

  /* ------------------------------------------------------------------ */
  /* MOTES, FOG WISPS                                                    */
  /* ------------------------------------------------------------------ */

  private makeMoteCloud(
    count: number,
    cx: number,
    cz: number,
    rMin: number,
    rMax: number,
    size: number,
    seed: number,
    colors: number[],
    opacity: number,
  ): void {
    const rng = mulberry32(seed);
    const positions = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const phase = new Float32Array(count);
    const speed = new Float32Array(count);
    const amp = new Float32Array(count);
    const colorArr = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const r = rMin + Math.sqrt(rng()) * (rMax - rMin);
      const a = rng() * Math.PI * 2;
      const x = cx + Math.cos(a) * r;
      const z = cz + Math.sin(a) * r;
      const y = this.terrainHeight(x, z) + 0.35 + rng() * 4.2;
      positions[i * 3] = x;
      positions[i * 3 + 2] = z;
      positions[i * 3 + 1] = y;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      phase[i] = rng() * Math.PI * 2;
      speed[i] = 0.25 + rng() * 0.6;
      amp[i] = 0.4 + rng() * 1.3;
      c.setHex(colors[Math.floor(rng() * colors.length)]);
      colorArr[i * 3] = c.r;
      colorArr[i * 3 + 1] = c.g;
      colorArr[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colorArr, 3));
    const mat = new THREE.PointsMaterial({
      size,
      map: makeGlowTexture(),
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      toneMapped: false,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    this.motes.push({ points, base, phase, speed, amp });
  }

  private buildMotes(): void {
    this.makeMoteCloud(
      FOG_FREE_MOTE_COUNTS.camp,
      0,
      0,
      3,
      26,
      0.28,
      512,
      [0xffb45c, 0xffd27c, 0x7fe6ff],
      0.74,
    );
    this.makeMoteCloud(
      FOG_FREE_MOTE_COUNTS.wild,
      0,
      0,
      18,
      82,
      0.36,
      620,
      [0x7fe0ef, 0xffbd70, 0x9ae8cf, 0x6ecbe0],
      0.56,
    );

    // Low drifting mist banks: tattered cloud textures hugging the ground,
    // breathing slowly and gathering along the moonwell bank.
    const mistMap = makeMistTexture();
    const rng = mulberry32(1701);
    const addMist = (x: number, z: number, w: number, baseY: number, baseOpacity: number, speed: number, phase: number) => {
      const mat = new THREE.SpriteMaterial({
        map: mistMap,
        color: 0x4e7078,
        transparent: true,
        opacity: baseOpacity,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      });
      const sprite = new THREE.Sprite(mat);
      const h = w * (0.15 + rng() * 0.07);
      sprite.scale.set(w, h, 1);
      sprite.position.set(x, baseY, z);
      sprite.renderOrder = 1;
      this.scene.add(sprite);
      this.fogWisps.push({ sprite, x, z, baseY, phase, speed, baseOpacity });
    };
    // Keep fog in the treeline, not on the camp floor where overlap reads as
    // pale sheets. Banks float just above the grass and pond as thin haze.
    for (let i = 0; i < 28; i++) {
      const a = rng() * Math.PI * 2;
      const r = 17 + Math.pow(rng(), 0.7) * 63;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const w = 12 + rng() * 20;
      const y = this.terrainHeight(x, z) + 1.0 + rng() * 1.7;
      addMist(x, z, w, y, 0.035 + rng() * 0.045, 0.03 + rng() * 0.07, rng() * 6.28);
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      const r = 8.5 + rng() * 4.5;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const w = 13 + rng() * 12;
      const y = Math.max(this.terrainHeight(x, z), this.pondFloorY) + 1.0 + rng() * 0.8;
      addMist(x, z, w, y, 0.05 + rng() * 0.045, 0.025 + rng() * 0.04, rng() * 6.28);
    }
  }

  /* ------------------------------------------------------------------ */
  /* FIRE SPARKS AND SMOKE                                               */
  /* ------------------------------------------------------------------ */

  private buildFireFx(): void {
    // --- Glowing embers rising from every campfire and lantern -----------
    this.emberPos = new Float32Array(this.emberCount * 3);
    this.emberCol = new Float32Array(this.emberCount * 3);
    this.emberVel = new Float32Array(this.emberCount * 3);
    this.emberLife = new Float32Array(this.emberCount);
    this.emberMax = new Float32Array(this.emberCount).fill(1);
    for (let i = 0; i < this.emberCount; i++) this.emberPos[i * 3 + 1] = -999;
    const eGeo = new THREE.BufferGeometry();
    eGeo.setAttribute('position', new THREE.BufferAttribute(this.emberPos, 3));
    eGeo.setAttribute('color', new THREE.BufferAttribute(this.emberCol, 3));
    const eMat = new THREE.PointsMaterial({
      map: makeGlowTexture(),
      size: 0.085,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      toneMapped: false,
      fog: false,
      sizeAttenuation: true,
    });
    this.emberPoints = new THREE.Points(eGeo, eMat);
    this.emberPoints.frustumCulled = false;
    this.emberPoints.renderOrder = 4;
    this.scene.add(this.emberPoints);

    // --- Soft smoke puffs using a world-sized point shader ---------------
    this.smokePos = new Float32Array(this.smokeCount * 3);
    this.smokeVel = new Float32Array(this.smokeCount * 3);
    this.smokeLife = new Float32Array(this.smokeCount);
    this.smokeMax = new Float32Array(this.smokeCount).fill(1);
    this.smokeSize = new Float32Array(this.smokeCount);
    const sGeo = new THREE.BufferGeometry();
    const lifeArr = new Float32Array(this.smokeCount);
    for (let i = 0; i < this.smokeCount; i++) {
      this.smokePos[i * 3 + 1] = -999;
      this.smokeSize[i] = 0.45 + this.fireFxRng() * 0.4;
    }
    sGeo.setAttribute('position', new THREE.BufferAttribute(this.smokePos, 3));
    sGeo.setAttribute('aLife', new THREE.BufferAttribute(lifeArr, 1));
    sGeo.setAttribute('aSize', new THREE.BufferAttribute(this.smokeSize, 1));
    this.smokeMat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: makeMistTexture() },
        uColor: { value: new THREE.Color(0x8c949b) },
        uPixelScale: { value: 420 },
      },
      vertexShader: /* glsl */ `
        attribute float aLife;
        attribute float aSize;
        varying float vLife;
        uniform float uPixelScale;
        void main() {
          vLife = aLife;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float grow = 1.0 + (1.0 - aLife) * 1.9;
          gl_PointSize = aSize * grow * uPixelScale / max(0.6, -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform vec3 uColor;
        varying float vLife;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float fade = smoothstep(0.0, 0.2, vLife) * smoothstep(1.0, 0.62, vLife);
          gl_FragColor = vec4(uColor, tex.a * fade * 1.45);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      fog: false,
      toneMapped: false,
    });
    this.smokePoints = new THREE.Points(sGeo, this.smokeMat);
    this.smokePoints.frustumCulled = false;
    this.smokePoints.renderOrder = 2;
    this.scene.add(this.smokePoints);
  }

  private respawnEmber(i: number, fires: FireInfo[]): void {
    const r = this.fireFxRng;
    const f = fires[Math.floor(r() * fires.length)];
    const camp = f.kind === 'campfire';
    const gy = f.group.position.y;
    this.emberPos[i * 3] = f.x + (r() - 0.5) * 0.36;
    this.emberPos[i * 3 + 1] = gy + (camp ? 0.48 + r() * 0.38 : 1.68 + r() * 0.08);
    this.emberPos[i * 3 + 2] = f.z + (r() - 0.5) * 0.36;
    this.emberVel[i * 3] = (r() - 0.5) * 0.34;
    this.emberVel[i * 3 + 1] = (camp ? 0.75 : 0.35) + r() * (camp ? 1.3 : 0.35);
    this.emberVel[i * 3 + 2] = (r() - 0.5) * 0.34;
    const life = 0.55 + r() * 1.05;
    this.emberLife[i] = life;
    this.emberMax[i] = life;
  }

  private respawnSmoke(i: number, f: FireInfo): void {
    const r = this.fireFxRng;
    this.smokePos[i * 3] = f.x + (r() - 0.5) * 0.3;
    this.smokePos[i * 3 + 1] = f.group.position.y + 0.95 + r() * 0.25;
    this.smokePos[i * 3 + 2] = f.z + (r() - 0.5) * 0.3;
    this.smokeVel[i * 3] = (r() - 0.5) * 0.22 + 0.12;
    this.smokeVel[i * 3 + 1] = 0.5 + r() * 0.38;
    this.smokeVel[i * 3 + 2] = (r() - 0.5) * 0.22 - 0.05;
    const life = 1.7 + r() * 1.5;
    this.smokeLife[i] = life;
    this.smokeMax[i] = life;
    this.smokeSize[i] = 0.36 + r() * 0.36;
  }

  private updateFireFx(dt: number, time: number, inRelay: boolean): void {
    const fires = inRelay
      ? []
      : this.fires.filter((f) => f.baseIntensity > 0 && (f.kind === 'campfire' || f.kind === 'lantern'));
    const campfires = fires.filter((f) => f.kind === 'campfire');
    const r = this.fireFxRng;

    if (this.emberPoints) {
      this.emberPoints.visible = !inRelay;
      if (!inRelay) {
        const pos = this.emberPoints.geometry.attributes.position as THREE.BufferAttribute;
        const col = this.emberPoints.geometry.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < this.emberCount; i++) {
          let life = this.emberLife[i] - dt;
          if (life <= 0) {
            if (fires.length > 0) {
              this.respawnEmber(i, fires);
              life = this.emberLife[i];
            } else {
              this.emberLife[i] = 0;
              col.setXYZ(i, 0, 0, 0);
              pos.setXYZ(i, 0, -999, 0);
              continue;
            }
          }
          this.emberLife[i] = life;
          const k = i * 3;
          this.emberVel[k] += Math.sin(time * 3.1 + i * 1.7) * 0.28 * dt;
          this.emberVel[k + 2] += Math.cos(time * 2.7 + i * 2.3) * 0.28 * dt;
          this.emberPos[k] += this.emberVel[k] * dt;
          this.emberPos[k + 1] += this.emberVel[k + 1] * dt;
          this.emberPos[k + 2] += this.emberVel[k + 2] * dt;
          pos.setXYZ(i, this.emberPos[k], this.emberPos[k + 1], this.emberPos[k + 2]);
          const f = Math.max(0, life / this.emberMax[i]);
          const twinkle = 0.75 + 0.25 * Math.sin(time * 17 + i * 4.1);
          const glow = (0.08 + f * f) * twinkle;
          col.setXYZ(i, 1.35 * glow, (0.48 + 0.3 * f) * glow, (0.17 + 0.12 * f) * glow);
        }
        pos.needsUpdate = true;
        col.needsUpdate = true;
      }
    }

    if (this.smokePoints && this.smokeMat) {
      this.smokePoints.visible = !inRelay && campfires.length > 0;
      if (!inRelay) {
        this.smokeMat.uniforms.uPixelScale.value = window.innerHeight * 0.64 * Math.min(window.devicePixelRatio || 1, 1.6);
        const pos = this.smokePoints.geometry.attributes.position as THREE.BufferAttribute;
        const lifeAttr = this.smokePoints.geometry.attributes.aLife as THREE.BufferAttribute;
        const sizeAttr = this.smokePoints.geometry.attributes.aSize as THREE.BufferAttribute;
        for (let i = 0; i < this.smokeCount; i++) {
          let life = this.smokeLife[i] - dt;
          if (life <= 0) {
            if (campfires.length > 0 && r() < dt * 3.4) {
              this.respawnSmoke(i, campfires[Math.floor(r() * campfires.length)]);
              life = this.smokeLife[i];
              sizeAttr.setX(i, this.smokeSize[i]);
            } else {
              this.smokeLife[i] = 0;
              lifeAttr.setX(i, 0);
              pos.setXYZ(i, 0, -999, 0);
              continue;
            }
          }
          this.smokeLife[i] = life;
          const k = i * 3;
          this.smokeVel[k] += Math.sin(time * 0.8 + i) * 0.04 * dt;
          this.smokePos[k] += this.smokeVel[k] * dt;
          this.smokePos[k + 1] += this.smokeVel[k + 1] * dt;
          this.smokePos[k + 2] += this.smokeVel[k + 2] * dt;
          pos.setXYZ(i, this.smokePos[k], this.smokePos[k + 1], this.smokePos[k + 2]);
          lifeAttr.setX(i, Math.max(0, life / this.smokeMax[i]));
        }
        pos.needsUpdate = true;
        lifeAttr.needsUpdate = true;
        sizeAttr.needsUpdate = true;
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* PER-FRAME VISUALS                                                   */
  /* ------------------------------------------------------------------ */

  updateVisuals(dt: number, time: number, cameraPos: THREE.Vector3, inRelay: boolean): void {
    this.time = time;
    // Keep the sky dome and moon anchored around the player.
    this.skyGroup.position.set(cameraPos.x, 0, cameraPos.z);

    // Drifting clouds, galactic band, slow star rotation and meteor showers.
    this.skyMat.uniforms.uTime.value = time;
    this.stars.rotation.y = time * 0.0022;
    this.brightStars.rotation.y = time * 0.0022;
    this.brightStars.visible = this.stars.visible;
    const haloPulse = 1 + Math.sin(time * 0.6) * 0.035;
    this.moonHalo.scale.set(26 * haloPulse, 26 * haloPulse, 1);
    this.moonHaloWide.scale.set(76 * haloPulse, 76 * haloPulse, 1);
    if (inRelay) {
      this.meteor.visible = false;
      this.meteorAge = -1;
    } else if (this.meteorAge < 0) {
      if (time >= this.meteorNext) {
        const paths: Array<[[number, number, number], [number, number, number]]> = [
          [[-118, 108, -128], [-38, 62, -134]],
          [[-72, 112, -142], [12, 72, -124]],
          [[92, 104, -124], [26, 58, -136]],
          [[-128, 86, -108], [-62, 48, -142]],
        ];
        const p = paths[Math.floor(this.meteorRng() * paths.length)];
        this.meteorFrom.set(...p[0]);
        this.meteorTo.set(...p[1]);
        this.meteorDur = 0.75 + this.meteorRng() * 0.4;
        this.meteorAge = 0;
        this.meteorMat.rotation =
          Math.atan2(this.meteorTo.y - this.meteorFrom.y, this.meteorTo.x - this.meteorFrom.x);
        this.meteor.visible = true;
      }
    } else {
      this.meteorAge += dt;
      const t = this.meteorAge / this.meteorDur;
      if (t >= 1) {
        this.meteor.visible = false;
        this.meteorAge = -1;
        this.meteorNext = time + 6 + this.meteorRng() * 11;
      } else {
        this.meteor.position.lerpVectors(this.meteorFrom, this.meteorTo, t);
        const fade = Math.pow(Math.sin(Math.PI * t), 0.7);
        this.meteorMat.opacity = fade * 0.9;
        this.meteor.scale.set(24 * (0.55 + 0.45 * fade), 2.2, 1);
      }
    }

    // Flames, crystals, rings and lantern glow
    this.spinObjects(dt, time);
    for (const f of this.fires) {
      const flicker =
        f.kind === 'campfire'
          ? 0.86 + 0.1 * Math.sin(time * 11 + f.phase) + 0.05 * Math.sin(time * 23 + f.phase * 2)
          : f.kind === 'lantern'
            ? 0.92 + 0.06 * Math.sin(time * 5 + f.phase) + 0.03 * Math.sin(time * 13 + f.phase)
            : 0.88 + 0.12 * Math.sin(time * 2.3 + f.phase);
      f.light.intensity = f.baseIntensity * flicker;
    }

    // Cores bob and rotate
    (Object.keys(this.cores) as CoreId[]).forEach((id, i) => {
      const core = this.cores[id];
      if (!core.group.visible) return;
      core.group.position.y = core.base.y + Math.sin(time * 1.7 + i * 2.1) * 0.13;
      core.crystal.rotation.y = time * 0.8 + i;
      core.rings[0].rotation.z = time * 0.7 + i;
      core.rings[1].rotation.z = -time * 0.55 + i;
      core.light.intensity = 26 + Math.sin(time * 2.4 + i) * 5;
      const pulse = 1 + Math.sin(time * 2.2 + i) * 0.08;
      core.halo.scale.set(3.4 * pulse, 3.4 * pulse, 1);
    });

    // Radio tower beacon
    if (this.tower.group.visible) {
      const blink = Math.pow(Math.max(0, Math.sin(time * 2.1)), 8);
      this.tower.beaconLight.intensity = 10 + blink * 170;
      const sc = 4.2 + blink * 3.2;
      this.tower.beaconSprite.scale.set(sc, sc, 1);
      (this.tower.beaconSprite.material as THREE.SpriteMaterial).opacity = 0.2 + blink * 0.6;
    }
    if (this.bunker.group.visible) {
      const blink = Math.pow(Math.max(0, Math.sin(time * 2.6 + 1.2)), 8);
      this.bunker.beaconMat.emissiveIntensity = 0.8 + blink * 4.5;
    }

    // Echo copies' crystals
    this.echoGroup.traverse((o) => {
      const spins = o.userData.spin as THREE.Object3D[] | undefined;
      if (spins) {
        spins.forEach((s, i) => {
          s.rotation.y = time * (0.5 + i * 0.17) + i;
          s.position.y = (s.userData.baseY ??= s.position.y) + Math.sin(time * 1.5 + i) * 0.04;
        });
      }
    });

    // Relay engine
    if (this.relayActive) {
      this.relay.orb.position.y = 3.2 + Math.sin(time * 1.4) * 0.09;
      this.relay.orb.scale.setScalar(1 + Math.sin(time * 2.2) * 0.05);
      this.relay.rings[0].rotation.set(time * 0.65, time * 0.4, 0.4);
      this.relay.rings[1].rotation.set(time * 0.5, -time * 0.55, 0.2);
      this.relay.rings[2].rotation.set(0.6, time * 0.8, time * 0.3);
      this.relay.coreLight.intensity = 20 + Math.sin(time * 2.6) * 4;
    }

    // Resource pulse beams and pulse wave
    for (const n of this.nodes) {
      if (!n.active) continue;
      if (time < n.pulseUntil) {
        n.beam.visible = true;
        n.beamMat.opacity = 0.4 + 0.2 * Math.sin(time * 5 + n.phase);
        n.group.position.y = this.terrainHeight(n.x, n.z);
      } else if (n.beam.visible) {
        n.beam.visible = false;
        n.beamMat.opacity = 0;
      }
    }
    if (this.pulseWave.visible) {
      const age = time - this.pulseStarted;
      const dur = 1.35;
      if (age > dur) {
        this.pulseWave.visible = false;
        this.pulseWaveMat.opacity = 0;
      } else {
        const t = clamp(age / dur, 0, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        const r = Math.max(0.1, ease * this.pulseRadius);
        this.pulseWave.scale.set(r, r, 1);
        this.pulseWaveMat.opacity = (1 - t) * 0.65;
      }
    }

    // Motes drift
    for (const cloud of this.motes) {
      const pos = cloud.points.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < cloud.phase.length; i++) {
        const p = cloud.phase[i];
        const s = cloud.speed[i];
        const a = cloud.amp[i];
        arr[i * 3] = cloud.base[i * 3] + Math.sin(time * s + p) * a;
        arr[i * 3 + 1] = cloud.base[i * 3 + 1] + Math.sin(time * s * 1.7 + p * 2.1) * 0.45;
        arr[i * 3 + 2] = cloud.base[i * 3 + 2] + Math.cos(time * s * 0.8 + p) * a;
      }
      pos.needsUpdate = true;
    }

    // Low mist banks drift, swell and breathe around the forest floor.
    for (const w of this.fogWisps) {
      const dx = Math.sin(time * w.speed + w.phase) * 4.2;
      const dz = Math.cos(time * w.speed * 0.7 + w.phase) * 3.0;
      w.sprite.position.x = w.x + dx;
      w.sprite.position.z = w.z + dz;
      w.sprite.position.y = w.baseY + Math.sin(time * 0.21 + w.phase * 1.7) * 0.16;
      const breathe = 0.82 + 0.18 * Math.sin(time * 0.23 + w.phase);
      w.sprite.material.opacity = w.baseOpacity * breathe;
    }

    this.updateFireFx(dt, time, inRelay);
  }

  private spinObjects(dt: number, time: number): void {
    for (const b of this.placedBuilds) {
      const g = b.group;
      const flames = g.userData.flames as THREE.Mesh[] | undefined;
      if (flames) {
        flames.forEach((flame, i) => {
          const k = i + 1;
          flame.scale.x = 1 + 0.1 * Math.sin(time * 13 * k + i * 1.7);
          flame.scale.y = 1 + 0.16 * Math.sin(time * 17 * k + i * 2.3);
          flame.scale.z = 1 + 0.1 * Math.cos(time * 11 * k + i);
          flame.rotation.y = time * (1.2 + i * 0.3);
          flame.position.x = Math.sin(time * 6 * k + i) * (0.015 + i * 0.02);
        });
      }
      const spins = g.userData.spin as THREE.Object3D[] | undefined;
      if (spins) {
        spins.forEach((s, i) => {
          if (s.userData.baseY === undefined) s.userData.baseY = s.position.y;
          s.rotation.y = time * (0.7 + i * 0.25) + i;
          if (g.userData.kind === 'ward') s.rotation.z = time * 0.45 * (i % 2 ? -1 : 1);
          if (g.userData.kind === 'ward' || g.userData.kind === 'beacon') {
            s.position.y = (s.userData.baseY as number) + Math.sin(time * 1.6 + i) * 0.08;
          }
        });
      }
    }
    const echoSpins = this.echoGroup.children;
    echoSpins.forEach((g, gi) => {
      const spins = g.userData.spin as THREE.Object3D[] | undefined;
      if (spins) {
        spins.forEach((s, i) => {
          if (s.userData.baseY === undefined) s.userData.baseY = s.position.y;
          s.rotation.y = time * (0.6 + i * 0.2) + gi;
          s.position.y = (s.userData.baseY as number) + Math.sin(time * 1.5 + i + gi) * 0.06;
        });
      }
    });
    void dt;
  }

  /** Lightweight animated state for the title screen camera. */
  getTime(): number {
    return this.time;
  }

  getNightTheme(): NightTheme {
    return this.theme;
  }

  getAtmosphereStats(): Record<string, unknown> {
    return {
      cloudSky: true,
      moonTexture: (this.moon.material as THREE.MeshBasicMaterial).map !== null,
      brightStars: 76,
      slowStarDrift: true,
      shootingStars: true,
      mistBanks: this.fogWisps.length,
      embers: this.emberCount,
      smokePuffs: this.smokeCount,
      hollowsDetailed: this.hollows.length,
    };
  }
}
