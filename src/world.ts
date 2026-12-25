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

interface Hollow {
  group: THREE.Group;
  phase: number;
  stun: number;
  exposure: number;
  cooldown: number;
  orbitDir: number;
  speed: number;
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
    fogDensity: 0.028,
    skyTop: 0x02080f,
    skyHorizon: 0x0a2028,
    hemiSky: 0x6aa5c4,
    hemiGround: 0x15211a,
    hemiIntensity: 0.4,
    sunColor: 0xa7ccef,
    sunIntensity: 0.62,
    ambient: 0.13,
    moonColor: 0xdfeeff,
    starOpacity: 0.72,
  },
  {
    fog: 0x070c18,
    fogDensity: 0.03,
    skyTop: 0x03040f,
    skyHorizon: 0x151a35,
    hemiSky: 0x7d86c7,
    hemiGround: 0x181b28,
    hemiIntensity: 0.4,
    sunColor: 0xa8b8ef,
    sunIntensity: 0.6,
    ambient: 0.14,
    moonColor: 0xe2e6ff,
    starOpacity: 0.78,
  },
  {
    fog: 0x0f0912,
    fogDensity: 0.031,
    skyTop: 0x08030c,
    skyHorizon: 0x2a1629,
    hemiSky: 0xa47aa8,
    hemiGround: 0x201820,
    hemiIntensity: 0.44,
    sunColor: 0xd4a9d8,
    sunIntensity: 0.62,
    ambient: 0.14,
    moonColor: 0xffe4e0,
    starOpacity: 0.74,
  },
  {
    fog: 0x060916,
    fogDensity: 0.032,
    skyTop: 0x020411,
    skyHorizon: 0x161b42,
    hemiSky: 0x7a8bdc,
    hemiGround: 0x111626,
    hemiIntensity: 0.4,
    sunColor: 0x9fb6ff,
    sunIntensity: 0.6,
    ambient: 0.14,
    moonColor: 0xdfe8ff,
    starOpacity: 0.8,
  },
  {
    fog: 0x0e0b13,
    fogDensity: 0.033,
    skyTop: 0x07040a,
    skyHorizon: 0x292033,
    hemiSky: 0xb594b9,
    hemiGround: 0x1e171c,
    hemiIntensity: 0.4,
    sunColor: 0xdbb4c9,
    sunIntensity: 0.6,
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

export class World {
  scene: THREE.Scene;

  // Sky and atmosphere
  private skyGroup = new THREE.Group();
  private skyMat!: THREE.ShaderMaterial;
  private stars!: THREE.Points;
  private starsMat!: THREE.PointsMaterial;
  private moon!: THREE.Mesh;
  private moonHalo!: THREE.Sprite;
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
  private hollowMat = new THREE.MeshStandardMaterial({ color: 0x05090c, roughness: 1, metalness: 0 });
  private hollowEyeMat = new THREE.MeshBasicMaterial({ color: 0xffbd72, toneMapped: false });

  // Motes, wisps and fog
  private motes: Array<{ points: THREE.Points; base: Float32Array; phase: Float32Array; speed: Float32Array; amp: Float32Array }> = [];
  private fogWisps: Array<{ sprite: THREE.Sprite; x: number; z: number; phase: number; speed: number }> = [];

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

  private distanceToPaths(x: number, z: number): number {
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

    ctx.fillStyle = '#16251d';
    ctx.fillRect(0, 0, size, size);

    const rng = mulberry32(90210);
    // Large soft moss patches
    const palette = ['#112019', '#1b2e23', '#1e3528', '#243a2c', '#19271d', '#283223', '#1a2a25'];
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
    for (let i = 0; i < 3200; i++) {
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
    for (let i = 0; i < 1500; i++) {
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
        varying vec3 vWorld;
        void main() {
          float h = normalize(vWorld).y;
          float t = smoothstep(-0.07, 0.62, h);
          vec3 col = mix(horizonColor, topColor, t);
          // soft band near the horizon
          float glowBand = exp(-pow(max(h + 0.02, 0.0) * 7.0, 2.0));
          col += horizonColor * glowBand * 0.32;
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

    // Moon
    this.moon = new THREE.Mesh(
      new THREE.SphereGeometry(3.9, 24, 18),
      new THREE.MeshBasicMaterial({ color: 0xdfeeff, fog: false, toneMapped: false }),
    );
    this.moon.position.set(38, 62, -128);
    this.skyGroup.add(this.moon);

    this.moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        color: 0x9fc6ff,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
        toneMapped: false,
      }),
    );
    this.moonHalo.scale.set(30, 30, 1);
    this.moonHalo.position.copy(this.moon.position);
    this.skyGroup.add(this.moonHalo);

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
    (this.moonHalo.material as THREE.SpriteMaterial).color.setHex(theme.moonColor);
    for (const w of this.fogWisps) {
      (w.sprite.material as THREE.SpriteMaterial).color.setHex(theme.skyHorizon).lerp(new THREE.Color(0x9fb6b6), 0.4);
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
    const target = 470;
    let attempts = 0;
    while (this.trees.length < target && attempts < 9000) {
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
      roughness: 0.96,
    });
    weatherMaterial(foliageMat, 'leaf');
    addWindSway(foliageMat, { amount: 0.05, heightMin: -0.5, heightMax: 0.5, frequency: 1.55 });
    addSubsurface(foliageMat, { color: 0x3f9f82, strength: 0.42, power: 2.35 });
    const coneGeo = makePineTierGeometry();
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
        const hue = 0.355 + crng() * 0.06;
        const sat = 0.25 + crng() * 0.15;
        const light = 0.068 + l * 0.016 + crng() * 0.032;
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
    const grassCount = 3600;
    const grass = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
    grass.receiveShadow = true;
    let gi = 0;
    tries = 0;
    const grng = mulberry32(818);
    while (gi < grassCount && tries < 18000) {
      tries++;
      const r = grng() < 0.74 ? 4 + Math.sqrt(grng()) * 52 : 52 + Math.sqrt(grng()) * 42;
      const a = grng() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (this.insideClearing(x, z, -4.5) && grng() < 0.78) continue;
      if (this.distanceToPaths(x, z) < 1.7 && grng() < 0.85) continue;
      const y = this.terrainHeight(x, z);
      const s = 0.56 + grng() * 0.56;
      this.dummy.position.set(x, y - 0.01, z);
      this.dummy.rotation.set(0, grng() * 6.28, 0);
      this.dummy.scale.set(s * (0.95 + grng() * 0.3), s * (0.8 + grng() * 0.5), s * (0.95 + grng() * 0.3));
      this.dummy.updateMatrix();
      grass.setMatrixAt(gi, this.dummy.matrix);
      this.treeColor.setHSL(0.29 + grng() * 0.085, 0.3 + grng() * 0.15, 0.1 + grng() * 0.065);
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
      { cy: 0.46, h: 0.36, r: 2.36 },
      { cy: 0.58, h: 0.33, r: 2.02 },
      { cy: 0.7, h: 0.3, r: 1.65 },
      { cy: 0.81, h: 0.27, r: 1.28 },
      { cy: 0.91, h: 0.23, r: 0.9 },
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
    this.stars.visible = !active;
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
    const spot = new THREE.SpotLight(0xd4e8ff, 26, 44, 0.58, 0.78, 1.0);
    spot.position.set(0.18, -0.16, 0.02);
    spot.target.position.set(0.02, -0.03, -12);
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

  private makeHollowMesh(): THREE.Group {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.5, 2.35, 7), this.hollowMat);
    body.position.y = 1.18;
    body.castShadow = true;
    g.add(body);
    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 7), this.hollowMat);
    shoulders.scale.set(1.2, 0.62, 0.8);
    shoulders.position.y = 2.25;
    g.add(shoulders);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), this.hollowMat);
    head.scale.set(0.85, 1.22, 0.92);
    head.position.set(0, 2.62, 0.03);
    g.add(head);
    // Long arms
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.075, 1.7, 5), this.hollowMat);
      arm.position.set(side * 0.52, 1.55, 0.05);
      arm.rotation.z = side * 0.16;
      arm.rotation.x = 0.1;
      g.add(arm);
      const hand = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.35, 4), this.hollowMat);
      hand.position.set(side * 0.66, 0.68, 0.14);
      hand.rotation.x = Math.PI;
      g.add(hand);
    }
    // Branch-like antlers
    const antlerMat = this.hollowMat;
    const branches: Array<[number, number, number, number, number, number, number, number, number]> = [
      [-0.12, 2.82, 0, -0.42, 3.55, 0, 0.018, 0, -0.35],
      [0.12, 2.82, 0, 0.42, 3.55, 0, 0.018, 0, 0.35],
      [-0.3, 3.32, 0, -0.62, 3.72, 0.05, 0.014, 0.1, -0.5],
      [0.3, 3.32, 0, 0.62, 3.72, 0.05, 0.014, 0.1, 0.5],
      [-0.38, 3.5, 0, -0.3, 3.9, -0.05, 0.012, -0.2, 0.12],
      [0.38, 3.5, 0, 0.3, 3.9, -0.05, 0.012, -0.2, -0.12],
    ];
    for (const b of branches) {
      const len = Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(b[6], b[6] * 1.5, len, 4), antlerMat);
      m.position.set((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2);
      m.rotation.z = b[8];
      m.rotation.x = b[7];
      g.add(m);
    }
    // Eyes
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), this.hollowEyeMat);
      eye.position.set(side * 0.095, 2.66, 0.24);
      g.add(eye);
      const glow = makeThemeSprite(0xffad5e, 0.65, 0.62);
      glow.position.set(side * 0.095, 2.66, 0.27);
      g.add(glow);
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
      this.hollows.push({
        group: g,
        phase: rng() * 6.28,
        stun: 0,
        exposure: 0,
        cooldown: 0,
        orbitDir: i % 2 === 0 ? 1 : -1,
        speed: 1.65 + night * 0.12 + rng() * 0.2,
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
      g.rotation.z = Math.sin(time * 0.8 + h.phase) * 0.035;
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

    // Low drifting mist billboards
    const rng = mulberry32(1701);
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        color: 0x4e7078,
        transparent: true,
        opacity: 0.05 + rng() * 0.035,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      });
      const sprite = new THREE.Sprite(mat);
      const a = rng() * Math.PI * 2;
      const r = 10 + rng() * 55;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const w = 16 + rng() * 18;
      sprite.scale.set(w, w * 0.36, 1);
      sprite.position.set(x, this.terrainHeight(x, z) + 1.2 + rng() * 1.2, z);
      this.scene.add(sprite);
      this.fogWisps.push({ sprite, x, z, phase: rng() * 6.28, speed: 0.05 + rng() * 0.08 });
    }
  }

  /* ------------------------------------------------------------------ */
  /* PER-FRAME VISUALS                                                   */
  /* ------------------------------------------------------------------ */

  updateVisuals(dt: number, time: number, cameraPos: THREE.Vector3, inRelay: boolean): void {
    this.time = time;
    // Keep the sky dome and moon anchored around the player.
    this.skyGroup.position.set(cameraPos.x, 0, cameraPos.z);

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

    // Low mist
    for (const w of this.fogWisps) {
      const dx = Math.sin(time * w.speed + w.phase) * 3.8;
      const dz = Math.cos(time * w.speed * 0.7 + w.phase) * 2.6;
      w.sprite.position.x = w.x + dx;
      w.sprite.position.z = w.z + dz;
    }
    void dt;
    void inRelay;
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
}
