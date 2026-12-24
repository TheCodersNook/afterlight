import * as THREE from 'three';
import { ECHO_CRYSTAL_MAT, ECHO_EDGE_MAT, ECHO_SHARED, SHARED } from './builders';
import { makeGlowTexture, makeHazardTexture, makeScreenTexture, makeSignTexture } from './textures';

export interface BoxCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface StructureBuild {
  group: THREE.Group;
  colliders: BoxCollider[];
}

export interface RangerBuild extends StructureBuild {
  corePos: THREE.Vector3;
  notePos: THREE.Vector3;
}

export interface TowerBuild extends StructureBuild {
  corePos: THREE.Vector3;
  notePos: THREE.Vector3;
  beaconLight: THREE.PointLight;
  beaconSprite: THREE.Sprite;
}

export interface EchoBuild extends StructureBuild {
  corePos: THREE.Vector3;
  notePos: THREE.Vector3;
  spins: THREE.Object3D[];
}

export interface BunkerBuild extends StructureBuild {
  doorPos: THREE.Vector3;
  unlockLight: THREE.PointLight;
  keypadMat: THREE.MeshStandardMaterial;
  seamMat: THREE.MeshStandardMaterial;
  beaconMat: THREE.MeshStandardMaterial;
}

export interface RelayBuild extends StructureBuild {
  terminalPos: THREE.Vector3;
  orb: THREE.Mesh;
  rings: THREE.Object3D[];
  sockets: THREE.Mesh[];
  socketOnMat: THREE.MeshStandardMaterial;
  coreLight: THREE.PointLight;
  entry: THREE.Vector3;
}

export const RELAY_FLOOR_Y = -42;
export const RELAY_ORIGIN = new THREE.Vector3(0, RELAY_FLOOR_Y, 320);
export const RELAY_ROOM = {
  minX: -6.35,
  maxX: 6.35,
  minZ: 316.25,
  maxZ: 323.95,
};

const concrete = new THREE.MeshStandardMaterial({ color: 0x50595c, roughness: 0.93 });
const concreteDark = new THREE.MeshStandardMaterial({ color: 0x21292d, roughness: 0.95 });
const concreteLight = new THREE.MeshStandardMaterial({ color: 0x687275, roughness: 0.9 });
const redGlow = new THREE.MeshStandardMaterial({
  color: 0xff776b,
  emissive: 0xff3324,
  emissiveIntensity: 2.8,
  roughness: 0.4,
});
const windowWarm = new THREE.MeshStandardMaterial({
  color: 0xffce8a,
  emissive: 0xff9b45,
  emissiveIntensity: 1.5,
  roughness: 0.5,
});
const windowCyan = new THREE.MeshStandardMaterial({
  color: 0x98f1f5,
  emissive: 0x3fd5e7,
  emissiveIntensity: 1.8,
  roughness: 0.4,
});
const paperMat = new THREE.MeshStandardMaterial({
  color: 0xe2d8bd,
  emissive: 0x6f5d3c,
  emissiveIntensity: 0.5,
  roughness: 1,
  side: THREE.DoubleSide,
});
const rangerWallMat = new THREE.MeshStandardMaterial({ color: 0x4f3e31, roughness: 0.93 });
const rangerWallLightMat = new THREE.MeshStandardMaterial({ color: 0x63503d, roughness: 0.92 });
const gableMat = new THREE.MeshStandardMaterial({ color: 0x352a22, roughness: 0.95, side: THREE.DoubleSide });
const echoWallMat = new THREE.MeshStandardMaterial({
  color: 0x071b25,
  emissive: 0x11506a,
  emissiveIntensity: 0.85,
  roughness: 0.2,
  metalness: 0.78,
  transparent: true,
  opacity: 0.9,
});
const echoWallDark = new THREE.MeshStandardMaterial({
  color: 0x040d13,
  emissive: 0x0e3547,
  emissiveIntensity: 0.75,
  roughness: 0.24,
  metalness: 0.8,
});
const echoGableMat = new THREE.MeshStandardMaterial({
  color: 0x05141d,
  emissive: 0x0d3d52,
  emissiveIntensity: 0.8,
  roughness: 0.25,
  metalness: 0.7,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.92,
});
const hazardMat = new THREE.MeshStandardMaterial({
  map: makeHazardTexture(),
  roughness: 0.75,
  metalness: 0.2,
});

function bx(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
  shadow = true,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cy(
  parent: THREE.Object3D,
  rTop: number,
  rBot: number,
  h: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
  seg = 8,
  shadow = true,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function beam(
  parent: THREE.Object3D,
  a: [number, number, number],
  b: [number, number, number],
  radius: number,
  mat: THREE.Material,
  seg = 6,
): THREE.Mesh {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const len = start.distanceTo(end);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, seg), mat);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().sub(start).normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function gable(parent: THREE.Object3D, width: number, height: number, mat: THREE.Material, x: number, y: number, z: number): void {
  const geo = new THREE.BufferGeometry();
  const hw = width / 2;
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-hw, 0, 0, hw, 0, 0, 0, height, 0], 3));
  geo.setIndex([0, 1, 2]);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
}

function glowSprite(
  parent: THREE.Object3D,
  color: number,
  opacity: number,
  scale: number,
  x: number,
  y: number,
  z: number,
  depthTest = true,
): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({
    map: makeGlowTexture(),
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest,
    toneMapped: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(scale, scale, 1);
  s.position.set(x, y, z);
  parent.add(s);
  return s;
}

function signPlane(
  parent: THREE.Object3D,
  lines: string[],
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  opts: Parameters<typeof makeSignTexture>[1] = {},
  ry = 0,
): THREE.Mesh {
  const tex = makeSignTexture(lines, opts);
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: 0xffffff,
    emissiveMap: tex,
    emissiveIntensity: 0.55,
    roughness: 0.75,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  parent.add(mesh);
  return mesh;
}

function noteSheet(
  parent: THREE.Object3D,
  lx: number,
  ly: number,
  lz: number,
  rz = 0.2,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.5), paperMat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.rotation.z = rz;
  mesh.position.set(lx, ly, lz);
  parent.add(mesh);
  glowSprite(parent, 0xffc36d, 0.26, 1.25, lx, ly + 0.22, lz);
  return mesh;
}

function localBox(ox: number, oz: number, lx: number, lz: number, w: number, d: number): BoxCollider {
  return {
    minX: ox + lx - w / 2,
    maxX: ox + lx + w / 2,
    minZ: oz + lz - d / 2,
    maxZ: oz + lz + d / 2,
  };
}

function addPaperLamp(): void {
  // reserved for future prop variations
}

/* ------------------------------------------------------------------ */
/* RANGER STATION                                                      */
/* ------------------------------------------------------------------ */

export function buildRangerStation(scene: THREE.Scene, ox: number, oy: number, oz: number): RangerBuild {
  const g = new THREE.Group();
  g.position.set(ox, oy, oz);
  scene.add(g);

  const W = SHARED;

  // Deck and floor
  bx(g, 8.2, 0.22, 6.6, W.woodDark, 0, 0.09, 0);
  for (let i = 0; i < 8; i++) {
    bx(g, 0.94, 0.12, 6.3, i % 2 ? W.wood : W.woodLight, -3.5 + i, 0.24, 0);
  }

  // Walls
  bx(g, 8.2, 3.35, 0.26, rangerWallMat, 0, 1.82, -3.13);
  bx(g, 0.26, 3.35, 6.4, rangerWallMat, -3.97, 1.82, 0);
  bx(g, 0.26, 3.35, 6.4, rangerWallLightMat, 3.97, 1.82, 0);
  bx(g, 2.43, 3.35, 0.26, rangerWallMat, -2.66, 1.82, 3.13);
  bx(g, 2.43, 3.35, 0.26, rangerWallLightMat, 2.66, 1.82, 3.13);
  bx(g, 2.95, 0.52, 0.28, W.woodDark, 0, 3.24, 3.13);
  // Horizontal plank trim
  [0.75, 1.72, 2.7].forEach((y) => {
    bx(g, 8.12, 0.07, 0.3, W.woodDark, 0, y, 3.14, 0, 0, 0, false);
    bx(g, 0.3, 0.07, 6.3, W.woodDark, 3.98, y, 0, 0, 0, 0, false);
    bx(g, 0.3, 0.07, 6.3, W.woodDark, -3.98, y, 0, 0, 0, 0, false);
  });

  // Gables
  gable(g, 8.1, 1.9, gableMat, 0, 3.48, -3.12);
  gable(g, 8.1, 1.9, gableMat, 0, 3.48, 3.12);

  // Gabled roof panels
  bx(g, 9.0, 0.2, 4.25, W.roof, 0, 4.42, 1.72, 0.55, 0, 0);
  bx(g, 9.0, 0.2, 4.25, W.roof, 0, 4.42, -1.72, -0.55, 0, 0);
  bx(g, 9.1, 0.18, 0.24, W.metalDark, 0, 5.47, 0, 0, 0, 0, false);
  // Chimney
  bx(g, 0.72, 2.2, 0.72, concrete, 2.55, 5.15, -1.15);

  // Windows, front
  [2.66, -2.66].forEach((x) => {
    bx(g, 1.1, 0.9, 0.05, windowWarm, x, 2.12, 3.28, 0, 0, 0, false);
    bx(g, 1.2, 0.09, 0.11, W.woodDark, x, 2.62, 3.3, 0, 0, 0, false);
    bx(g, 1.2, 0.09, 0.11, W.woodDark, x, 1.62, 3.3, 0, 0, 0, false);
    bx(g, 0.08, 0.9, 0.11, W.woodDark, x, 2.12, 3.3, 0, 0, 0, false);
  });
  // Window, right side
  bx(g, 0.05, 0.95, 1.55, windowWarm, 4.12, 2.1, 0.9, 0, 0, 0, false);
  bx(g, 0.09, 0.09, 1.65, W.woodDark, 4.14, 2.6, 0.9, 0, 0, 0, false);
  bx(g, 0.09, 0.09, 1.65, W.woodDark, 4.14, 1.6, 0.9, 0, 0, 0, false);
  bx(g, 0.09, 0.95, 0.08, W.woodDark, 4.14, 2.1, 0.9, 0, 0, 0, false);

  // Porch deck, posts, roof and steps
  bx(g, 7.5, 0.16, 2.15, W.wood, 0, 0.12, 4.32);
  bx(g, 2.6, 0.13, 0.62, W.woodLight, 0, 0.08, 5.68);
  [-3.25, 3.25].forEach((x) => {
    bx(g, 0.2, 3.0, 0.2, W.woodDark, x, 1.58, 5.1);
    bx(g, 0.13, 0.85, 0.13, W.wood, x, 2.2, 4.2, 0.65, 0, 0);
  });
  bx(g, 7.9, 0.15, 2.5, W.roof, 0, 3.12, 4.25, 0.12, 0, 0);
  bx(g, 7.9, 0.13, 0.16, W.woodDark, 0, 3.02, 5.48, 0, 0, 0, false);

  // Station sign
  signPlane(g, ['RANGER STATION', '07  ·  BLACKPINE'], 2.65, 1.02, 0, 3.33, 3.3);

  // Porch lantern
  bx(g, 0.05, 0.45, 0.05, W.metalDark, -1.7, 2.86, 3.55, 0, 0, 0, false);
  bx(g, 0.24, 0.3, 0.24, W.glow, -1.7, 2.54, 3.55, 0, 0, 0, false);
  bx(g, 0.3, 0.06, 0.3, W.metalDark, -1.7, 2.72, 3.55, 0, 0, 0, false);
  bx(g, 0.3, 0.06, 0.3, W.metalDark, -1.7, 2.37, 3.55, 0, 0, 0, false);

  // Interior desk
  bx(g, 2.45, 0.1, 1.0, W.woodLight, 1.2, 1.02, -1.95);
  bx(g, 0.12, 0.78, 0.9, W.woodDark, 0.05, 0.62, -1.95);
  bx(g, 0.12, 0.78, 0.9, W.woodDark, 2.35, 0.62, -1.95);
  bx(g, 0.72, 0.74, 0.82, W.wood, 1.92, 0.6, -1.95);
  bx(g, 0.68, 0.24, 0.06, W.woodDark, 1.92, 0.76, -1.52);
  bx(g, 0.68, 0.24, 0.06, W.woodDark, 1.92, 0.42, -1.52);
  // Radio set on desk
  bx(g, 0.58, 0.32, 0.3, W.metalDark, 0.9, 1.24, -1.98);
  bx(g, 0.4, 0.12, 0.03, W.cyan, 0.9, 1.28, -1.82, 0, 0, 0, false);
  cy(g, 0.02, 0.02, 0.55, W.metal, 0.7, 1.5, -2.05, 0, 0, 0.25, 5, false);
  // Desk lamp
  cy(g, 0.13, 0.16, 0.05, W.metalDark, 2.0, 1.1, -2.1, 0, 0, 0, 10, false);
  cy(g, 0.025, 0.025, 0.42, W.metal, 2.0, 1.32, -2.1, 0, 0, 0, 5, false);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.24, 10, 1, true), W.glowSoft);
  shade.position.set(2.0, 1.53, -2.1);
  shade.rotation.x = Math.PI;
  g.add(shade);
  // Paper + pencil
  noteSheet(g, 1.28, 1.1, -1.72, 0.22);
  bx(g, 0.02, 0.02, 0.25, W.metal, 1.62, 1.09, -1.68, 0, 0.5, 0, false);

  // Chair
  bx(g, 0.55, 0.08, 0.55, W.woodDark, 1.25, 0.62, -0.7);
  bx(g, 0.55, 0.7, 0.08, W.wood, 1.25, 1.0, -0.44);
  [
    [1.0, -0.45],
    [1.5, -0.45],
    [1.0, -0.95],
    [1.5, -0.95],
  ].forEach(([x, z]) => bx(g, 0.07, 0.44, 0.07, W.woodDark, x, 0.42, z));

  // Shelf on left wall
  [1.05, 1.72, 2.38].forEach((y) => {
    bx(g, 0.32, 0.07, 2.3, W.woodDark, -3.72, y, -1.1);
  });
  bx(g, 0.26, 0.42, 1.2, W.fabricDark, -3.68, 1.32, -1.5);
  bx(g, 0.28, 0.36, 0.4, W.paper, -3.66, 1.96, -1.75);
  bx(g, 0.3, 0.34, 0.34, W.metalDark, -3.66, 1.96, -1.2);
  bx(g, 0.26, 0.3, 0.5, W.fabric, -3.7, 2.6, -0.7);

  // Cot on right side
  bx(g, 0.96, 0.22, 2.1, W.woodDark, 3.12, 0.48, 0.82);
  bx(g, 0.86, 0.16, 1.95, W.fabric, 3.12, 0.64, 0.82);
  bx(g, 0.74, 0.1, 0.9, W.fabricDark, 3.12, 0.76, 1.25);
  bx(g, 0.6, 0.14, 0.42, W.paper, 3.12, 0.8, -0.02);

  // Echo Core pedestal
  cy(g, 0.5, 0.6, 0.76, W.woodDark, -1.35, 0.7, -0.75, 0, 0, 0, 10);
  bx(g, 1.1, 0.12, 1.1, W.woodLight, -1.35, 1.12, -0.75);
  cy(g, 0.34, 0.4, 0.16, W.metalDark, -1.35, 1.25, -0.75, 0, 0, 0, 12);

  // Lights
  const porch = new THREE.PointLight(0xffa756, 42, 15, 1.7);
  porch.position.set(-1.7, 2.6, 3.7);
  g.add(porch);
  const inside = new THREE.PointLight(0xffb066, 58, 13, 1.7);
  inside.position.set(0.8, 2.35, -1.0);
  g.add(inside);
  const deskLamp = new THREE.PointLight(0xffbf7a, 18, 6, 1.8);
  deskLamp.position.set(2.0, 1.45, -2.05);
  g.add(deskLamp);

  const colliders: BoxCollider[] = [
    localBox(ox, oz, 0, -3.13, 8.2, 0.36),
    localBox(ox, oz, -3.97, 0, 0.36, 6.4),
    localBox(ox, oz, 3.97, 0, 0.36, 6.4),
    localBox(ox, oz, -2.66, 3.13, 2.45, 0.36),
    localBox(ox, oz, 2.66, 3.13, 2.45, 0.36),
    localBox(ox, oz, 1.2, -1.95, 2.5, 1.05),
    localBox(ox, oz, 3.12, 0.82, 1.02, 2.15),
    localBox(ox, oz, -1.35, -0.75, 1.15, 1.15),
  ];

  addPaperLamp();

  return {
    group: g,
    colliders,
    corePos: new THREE.Vector3(ox - 1.35, oy + 1.82, oz - 0.75),
    notePos: new THREE.Vector3(ox + 1.28, oy + 1.2, oz - 1.72),
  };
}

/* ------------------------------------------------------------------ */
/* RADIO TOWER                                                         */
/* ------------------------------------------------------------------ */

export function buildRadioTower(scene: THREE.Scene, ox: number, oy: number, oz: number): TowerBuild {
  const g = new THREE.Group();
  g.position.set(ox, oy, oz);
  g.visible = false;
  scene.add(g);
  const W = SHARED;

  // Concrete pad
  bx(g, 5.4, 0.2, 5.4, concreteDark, 0, 0.05, 0);
  bx(g, 4.7, 0.12, 4.7, concrete, 0, 0.16, 0);

  // Lattice tower
  const levels = [0.2, 4.1, 8.0, 11.9, 15.8, 19.7];
  const halfAt = (t: number) => 1.58 - (1.58 - 0.34) * t;
  const corner = (ix: number, iz: number, level: number): [number, number, number] => {
    const hw = halfAt(level / 5);
    return [ix * hw, levels[level], iz * hw];
  };
  for (let lv = 0; lv < 5; lv++) {
    const t0 = lv / 5;
    const t1 = (lv + 1) / 5;
    for (const ix of [-1, 1]) {
      for (const iz of [-1, 1]) {
        beam(g, corner(ix, iz, lv), corner(ix, iz, lv + 1), 0.085, W.metal);
      }
    }
    // horizontal braces at the top of this level
    const topHalf = halfAt(t1);
    const yTop = levels[lv + 1];
    beam(g, [-topHalf, yTop, -topHalf], [topHalf, yTop, -topHalf], 0.045, W.metal);
    beam(g, [-topHalf, yTop, topHalf], [topHalf, yTop, topHalf], 0.045, W.metal);
    beam(g, [-topHalf, yTop, -topHalf], [-topHalf, yTop, topHalf], 0.045, W.metal);
    beam(g, [topHalf, yTop, -topHalf], [topHalf, yTop, topHalf], 0.045, W.metal);
    // diagonal braces alternate faces
    const a0 = corner(-1, 1, lv);
    const a1 = corner(1, 1, lv + 1);
    beam(g, a0, a1, 0.04, W.metal);
    const b0 = corner(1, -1, lv);
    const b1 = corner(-1, -1, lv + 1);
    beam(g, b0, b1, 0.04, W.metal);
    if (lv < 2) {
      const c0: [number, number, number] = [topHalf * (lv === 0 ? 1 : -1), levels[lv], topHalf];
      void c0;
    }
    void t0;
  }

  // Mast and dishes
  cy(g, 0.05, 0.09, 3.1, W.metalDark, 0, 21.25, 0, 0, 0, 0, 6);
  cy(g, 0.025, 0.035, 1.4, W.metal, 0, 23.2, 0, 0, 0, 0, 5);
  for (const [y, side] of [
    [9.0, 1],
    [14.2, -1],
  ] as Array<[number, number]>) {
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), W.metal);
    dish.position.set(side * 1.15, y, 0.25);
    dish.rotation.set(Math.PI / 2, 0, side * 0.9);
    dish.castShadow = true;
    g.add(dish);
    beam(g, [side * halfAt(y / 20), y, 0], [side * 1.1, y, 0.2], 0.05, W.metalDark);
  }
  cy(g, 0.03, 0.03, 2.5, W.metal, 0.9, 18.6, 0, 0, 0, 0, 5, false);
  cy(g, 0.03, 0.03, 2.0, W.metal, -0.9, 18.0, 0, 0, 0, 0, 5, false);

  // Beacon light at the summit
  const beaconMesh = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), redGlow);
  beaconMesh.position.set(0, 24.0, 0);
  g.add(beaconMesh);
  const beaconLight = new THREE.PointLight(0xff4136, 95, 46, 1.6);
  beaconLight.position.set(0, 24.0, 0);
  g.add(beaconLight);
  const beaconSprite = glowSprite(g, 0xff4a3c, 0.6, 5.5, 0, 24.0, 0);

  // Equipment canopy west of the tower base
  const cx = -3.85;
  const cz = 1.95;
  const corners: Array<[number, number]> = [
    [cx - 1.65, cz - 1.45],
    [cx + 1.65, cz - 1.45],
    [cx - 1.65, cz + 1.45],
    [cx + 1.65, cz + 1.45],
  ];
  corners.forEach(([x, z]) => bx(g, 0.1, 2.7, 0.1, W.metalDark, x, 1.42, z));
  bx(g, 3.7, 0.13, 3.25, W.roof, cx, 2.85, cz, 0, 0, 0.035);
  bx(g, 3.7, 0.1, 0.1, W.metalDark, cx, 2.68, cz - 1.5);
  // Corrugated ridges
  for (let i = -2; i <= 2; i++) {
    bx(g, 0.05, 0.05, 3.2, W.metalDark, cx + i * 0.7, 2.93 - i * 0.025, cz, 0, 0, 0, false);
  }
  // Work light under canopy
  bx(g, 0.5, 0.06, 0.14, W.glow, cx - 0.4, 2.62, cz);
  const canopyLight = new THREE.PointLight(0x6fe4f2, 52, 12, 1.7);
  canopyLight.position.set(cx - 0.2, 2.35, cz + 0.4);
  g.add(canopyLight);

  // Console
  bx(g, 1.75, 0.95, 0.68, W.metalDark, -4.55, 0.66, 1.15);
  bx(g, 1.82, 0.1, 0.78, W.metal, -4.55, 1.16, 1.15);
  const screenTex = makeScreenTexture('tower');
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.62), screenMat);
  screen.position.set(-4.5, 1.46, 1.38);
  screen.rotation.set(-0.48, -0.12, 0);
  g.add(screen);
  bx(g, 1.0, 0.4, 0.08, W.metalDark, -4.55, 0.86, 1.51);
  for (let i = 0; i < 5; i++) {
    bx(g, 0.07, 0.07, 0.04, i % 2 ? W.cyan : W.glow, -4.92 + i * 0.18, 0.9, 1.56, 0, 0, 0, false);
  }
  // Cables from console to tower
  beam(g, [-4.2, 0.19, 1.5], [-1.7, 0.25, 1.2], 0.035, W.metalDark, 5);
  beam(g, [-3.7, 0.2, 2.2], [-1.5, 0.28, 1.6], 0.03, W.metalDark, 5);

  // Core crate and note
  bx(g, 1.1, 0.92, 1.0, W.woodDark, -3.35, 0.66, 2.55);
  bx(g, 1.16, 0.1, 1.06, W.wood, -3.35, 1.11, 2.55);
  bx(g, 0.9, 0.08, 0.05, W.metal, -3.35, 0.7, 3.07);
  bx(g, 0.05, 0.76, 0.08, W.metal, -3.8, 0.66, 2.58);
  bx(g, 0.05, 0.76, 0.08, W.metal, -2.9, 0.66, 2.58);
  noteSheet(g, -4.24, 1.22, 1.14, -0.35);
  // Small amber task lamp on console
  cy(g, 0.02, 0.02, 0.55, W.metal, -5.12, 1.46, 1.14, 0, 0, 0.18, 5, false);
  const lampHead = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 8, 1, true), W.glowSoft);
  lampHead.position.set(-5.06, 1.72, 1.2);
  lampHead.rotation.set(0.5, 0, 0.3);
  g.add(lampHead);

  // Generator
  bx(g, 1.05, 0.78, 0.68, W.metalDark, -5.05, 0.55, 2.65);
  bx(g, 0.8, 0.08, 0.05, W.glowSoft, -5.05, 0.62, 3.0, 0, 0, 0, false);
  cy(g, 0.07, 0.07, 0.45, W.metal, -4.55, 0.82, 2.8);

  // Warning sign near tower
  signPlane(g, ['RELAY TOWER', '07  ·  KEEP CLEAR'], 2.5, 0.98, -1.95, 1.65, 1.92, {
    bg: '#12100c',
    fg: '#f2dfb7',
    accent: '#ffb056',
  }, -0.35);
  bx(g, 0.1, 1.65, 0.1, W.metalDark, -2.8, 0.9, 1.95);
  bx(g, 0.1, 1.65, 0.1, W.metalDark, -1.1, 0.9, 1.95);

  const colliders: BoxCollider[] = [
    localBox(ox, oz, 0, 0, 4.0, 4.0),
    localBox(ox, oz, -4.55, 1.15, 1.85, 0.8),
    localBox(ox, oz, -3.35, 2.55, 1.2, 1.1),
    localBox(ox, oz, -5.05, 2.65, 1.1, 0.75),
  ];

  return {
    group: g,
    colliders,
    corePos: new THREE.Vector3(ox - 3.35, oy + 1.72, oz + 2.55),
    notePos: new THREE.Vector3(ox - 4.24, oy + 1.32, oz + 1.14),
    beaconLight,
    beaconSprite,
  };
}

/* ------------------------------------------------------------------ */
/* ECHO CABIN                                                          */
/* ------------------------------------------------------------------ */

export function buildEchoCabin(scene: THREE.Scene, ox: number, oy: number, oz: number): EchoBuild {
  const g = new THREE.Group();
  g.position.set(ox, oy, oz);
  g.visible = false;
  scene.add(g);

  // Floor
  for (let i = 0; i < 8; i++) {
    bx(g, 0.94, 0.14, 6.3, i % 2 ? echoWallMat : echoWallDark, -3.5 + i, 0.15, 0, 0, 0, (i % 3 - 1) * 0.012);
  }
  bx(g, 8.25, 0.1, 0.05, ECHO_EDGE_MAT, 0, 0.23, 3.18, 0, 0, 0, false);

  // Walls, slightly misaligned like a half-remembered room
  bx(g, 8.2, 3.35, 0.26, echoWallMat, 0, 1.82, -3.13, 0, 0, 0.014);
  bx(g, 0.26, 3.35, 6.4, echoWallMat, -3.97, 1.82, 0, 0, 0, -0.02);
  bx(g, 0.26, 3.35, 6.4, echoWallDark, 3.97, 1.82, 0, 0.018, 0, 0);
  bx(g, 2.43, 3.35, 0.26, echoWallMat, -2.66, 1.82, 3.13, 0, 0, 0.022);
  bx(g, 2.43, 3.35, 0.26, echoWallDark, 2.66, 1.82, 3.13, 0, 0, -0.025);
  bx(g, 2.95, 0.52, 0.28, echoWallDark, 0, 3.24, 3.13);

  // Luminous seams
  const seamPositions: Array<[number, number, number, number, number, number]> = [
    [0.045, 2.0, 0.05, -1.44, 2.02, 3.28],
    [0.045, 2.0, 0.05, 1.44, 2.02, 3.28],
    [2.92, 0.045, 0.05, 0, 3.27, 3.29],
    [0.05, 2.6, 0.05, -4.12, 1.86, 0],
    [0.05, 3.2, 0.05, -4.11, 1.84, -2.75],
    [0.05, 3.2, 0.05, 4.11, 1.84, 2.6],
    [2.6, 0.05, 0.05, 1.9, 1.45, -3.28],
    [2.4, 0.045, 0.05, -1.8, 2.45, -3.28],
    [0.045, 3.1, 0.05, 3.15, 1.8, 3.29],
  ];
  seamPositions.forEach(([w, h, d, x, y, z]) => bx(g, w, h, d, ECHO_EDGE_MAT, x, y, z, 0, 0, 0, false));

  // Gables + skewed roof
  gable(g, 8.1, 1.9, echoGableMat, 0, 3.48, -3.12);
  gable(g, 8.1, 1.9, echoGableMat, 0, 3.48, 3.12);
  bx(g, 9.15, 0.2, 4.35, echoWallDark, -0.08, 4.52, 1.75, 0.56, 0, 0.035);
  bx(g, 9.15, 0.2, 4.35, echoWallDark, 0.08, 4.42, -1.72, -0.52, 0, -0.045);
  bx(g, 9.2, 0.06, 0.1, ECHO_EDGE_MAT, 0, 5.58, 0.06, 0, 0, 0.035, false);
  bx(g, 9.25, 0.06, 0.1, ECHO_EDGE_MAT, -0.08, 5.25, 3.68, 0, 0, 0.035, false);

  // Windows like slits of blue glass
  [2.66, -2.66].forEach((x) => {
    bx(g, 1.25, 0.11, 0.06, windowCyan, x, 2.12, 3.3, 0, 0, -0.05, false);
    bx(g, 1.25, 0.11, 0.06, windowCyan, x, 1.62, 3.3, 0, 0, -0.05, false);
    bx(g, 0.11, 0.6, 0.06, windowCyan, x, 1.87, 3.3, 0, 0, 0, false);
  });
  bx(g, 0.05, 1.1, 1.9, windowCyan, -4.13, 2.1, -1.0, 0, 0, 0.08, false);
  bx(g, 0.05, 1.3, 0.12, windowCyan, 4.13, 2.05, 0.9, 0, 0, 0, false);
  bx(g, 0.05, 0.12, 1.6, windowCyan, 4.13, 1.9, 0.9, 0, 0, 0, false);

  // Porch with leaning posts
  bx(g, 7.5, 0.16, 2.2, echoWallDark, 0, 0.1, 4.32, 0, 0, 0.012);
  [-3.25, 3.25].forEach((x, i) => {
    bx(g, 0.2, 3.0, 0.2, echoWallMat, x, 1.58, 5.1, 0.05 * (i ? 1 : -1), 0, 0.08 * (i ? 1 : -1));
  });
  bx(g, 7.95, 0.15, 2.5, echoWallDark, 0, 3.1, 4.25, 0.14, 0, 0.02);
  bx(g, 7.8, 0.045, 0.06, ECHO_EDGE_MAT, 0, 2.95, 5.48, 0, 0, 0, false);

  // The sign remembers the wrong words
  const signMat = new THREE.MeshStandardMaterial({
    map: makeSignTexture(['ECHO CABIN', 'IT REMEMBERS YOU'], {
      bg: '#06141b',
      fg: '#c9f7fb',
      accent: '#65e0f0',
      border: 'rgba(101,224,240,0.55)',
    }),
    emissive: 0xffffff,
    emissiveIntensity: 0.6,
    roughness: 0.6,
  });
  (signMat as THREE.MeshStandardMaterial).emissiveMap = signMat.map;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.02), signMat);
  sign.position.set(0, 3.34, 3.3);
  sign.rotation.z = -0.035;
  g.add(sign);

  // Table and note
  bx(g, 2.05, 0.12, 1.05, echoWallMat, -1.5, 1.02, -1.8);
  bx(g, 0.12, 0.8, 0.9, echoWallDark, -2.4, 0.6, -1.8);
  bx(g, 0.12, 0.8, 0.9, echoWallDark, -0.6, 0.6, -1.8);
  noteSheet(g, -1.5, 1.1, -1.72, -0.18);
  // Broken lamp on table (cold)
  cy(g, 0.13, 0.16, 0.05, echoWallMat, -2.15, 1.11, -1.95, 0, 0, 0, 10, false);
  cy(g, 0.03, 0.03, 0.45, echoWallMat, -2.05, 1.36, -1.95, 0, 0, 0.35, 5, false);

  // Pedestal
  cy(g, 0.5, 0.62, 0.78, echoWallDark, 0.75, 0.7, -0.55, 0, 0, 0, 8);
  bx(g, 1.2, 0.12, 1.2, echoWallMat, 0.75, 1.13, -0.55, 0, 0, 0.02);
  cy(g, 0.38, 0.44, 0.16, ECHO_EDGE_MAT, 0.75, 1.28, -0.55, 0, 0, 0, 14, false);
  // A chair that remembers sitting
  bx(g, 0.55, 0.08, 0.55, echoWallMat, 0.55, 0.62, 0.85);
  bx(g, 0.55, 0.7, 0.08, echoWallMat, 0.55, 1.0, 1.1);
  [
    [0.3, 1.08],
    [0.8, 1.08],
    [0.3, 0.6],
    [0.8, 0.6],
  ].forEach(([x, z]) => bx(g, 0.07, 0.44, 0.07, echoWallDark, x, 0.4, z));

  // Floating shards around the eaves
  const spins: THREE.Object3D[] = [];
  const shardData: Array<[number, number, number, number, number]> = [
    [-3.2, 3.7, 3.0, 0.28, 1.8],
    [3.1, 4.1, 3.3, 0.2, 1.5],
    [0.2, 5.0, 4.1, 0.18, 1.6],
    [-4.9, 2.8, 1.4, 0.16, 1.3],
  ];
  shardData.forEach(([x, y, z, r, sy]) => {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), ECHO_CRYSTAL_MAT);
    m.position.set(x, y, z);
    m.scale.y = sy;
    g.add(m);
    spins.push(m);
  });

  // Lights
  const inside = new THREE.PointLight(0x59dff2, 78, 19, 1.7);
  inside.position.set(0, 2.5, -0.4);
  g.add(inside);
  const porch = new THREE.PointLight(0x47c7e2, 36, 13, 1.8);
  porch.position.set(0, 2.8, 4.2);
  g.add(porch);
  glowSprite(g, 0x58d8ee, 0.36, 9, 0, 2.6, 1.0);

  const colliders: BoxCollider[] = [
    localBox(ox, oz, 0, -3.13, 8.2, 0.36),
    localBox(ox, oz, -3.97, 0, 0.36, 6.4),
    localBox(ox, oz, 3.97, 0, 0.36, 6.4),
    localBox(ox, oz, -2.66, 3.13, 2.45, 0.36),
    localBox(ox, oz, 2.66, 3.13, 2.45, 0.36),
    localBox(ox, oz, -1.5, -1.8, 2.1, 1.1),
    localBox(ox, oz, 0.75, -0.55, 1.2, 1.2),
    localBox(ox, oz, 0.55, 0.85, 0.6, 0.65),
  ];

  return {
    group: g,
    colliders,
    corePos: new THREE.Vector3(ox + 0.75, oy + 1.82, oz - 0.55),
    notePos: new THREE.Vector3(ox - 1.5, oy + 1.22, oz - 1.72),
    spins,
  };
}

/* ------------------------------------------------------------------ */
/* RELAY BUNKER                                                        */
/* ------------------------------------------------------------------ */

export function buildRelayBunker(scene: THREE.Scene, ox: number, oy: number, oz: number): BunkerBuild {
  const g = new THREE.Group();
  g.position.set(ox, oy, oz);
  g.visible = false;
  scene.add(g);

  // Main bunker mass
  bx(g, 6.4, 3.6, 5.0, concreteDark, 0, 1.85, -0.65);
  // Wing walls, slanting out from the entrance
  bx(g, 2.3, 2.7, 1.3, concrete, -3.45, 1.4, 0.95, 0, 0.52, 0);
  bx(g, 2.3, 2.7, 1.3, concrete, 3.45, 1.4, 0.95, 0, -0.52, 0);
  bx(g, 6.9, 0.5, 5.4, concrete, 0, 3.72, -0.6);
  // Roof railing and vents
  bx(g, 4.2, 0.3, 1.0, concreteDark, 1.0, 4.05, -1.8);
  cy(g, 0.24, 0.3, 0.8, concrete, -1.7, 4.35, -1.6, 0, 0, 0, 10);
  bx(g, 1.2, 0.7, 0.7, concrete, -2.0, 4.2, -0.4);
  // Stairs / apron
  bx(g, 5.2, 0.14, 1.9, concrete, 0, 0.05, 3.05);
  bx(g, 4.4, 0.12, 0.6, concreteLight, 0, 0.12, 4.15);

  // Facade
  bx(g, 0.5, 3.15, 0.75, concreteLight, -1.62, 1.6, 1.96);
  bx(g, 0.5, 3.15, 0.75, concreteLight, 1.62, 1.6, 1.96);
  bx(g, 3.75, 0.52, 0.8, concreteLight, 0, 3.14, 1.96);
  bx(g, 4.2, 1.25, 0.45, concrete, 0, 3.86, 1.72);
  // Door recess and slab
  bx(g, 2.78, 2.8, 0.2, concreteDark, 0, 1.44, 1.72);
  bx(g, 2.55, 2.62, 0.18, SHARED.metalDark, 0, 1.43, 2.03);
  bx(g, 2.1, 2.2, 0.06, SHARED.metal, 0, 1.43, 2.13);
  // reinforcing bars on the door
  for (let i = -1; i <= 1; i++) {
    bx(g, 0.11, 2.25, 0.08, SHARED.metalDark, i * 0.68, 1.43, 2.15);
  }
  bx(g, 2.12, 0.11, 0.08, SHARED.metalDark, 0, 1.43, 2.15);
  // Lock wheel
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 8, 28), SHARED.metal);
  wheel.position.set(0, 1.5, 2.22);
  g.add(wheel);
  bx(g, 0.94, 0.08, 0.06, SHARED.metal, 0, 1.5, 2.23);
  bx(g, 0.08, 0.94, 0.06, SHARED.metal, 0, 1.5, 2.23);
  cy(g, 0.13, 0.13, 0.12, SHARED.metalDark, 0, 1.5, 2.26, Math.PI / 2, 0, 0, 10);

  // Door seam (dark until unlock)
  const seamMat = new THREE.MeshStandardMaterial({
    color: 0x2b1d1d,
    emissive: 0x3a1210,
    emissiveIntensity: 0.35,
    roughness: 0.5,
  });
  bx(g, 0.055, 2.52, 0.04, seamMat, 0.0, 1.43, 2.17, 0, 0, 0, false).visible = false;
  // Luminous seam around door frame (unique material so world can wake it)
  bx(g, 0.05, 2.75, 0.06, seamMat, -1.33, 1.55, 2.36, 0, 0, 0, false);
  bx(g, 0.05, 2.75, 0.06, seamMat, 1.33, 1.55, 2.36, 0, 0, 0, false);
  bx(g, 2.7, 0.05, 0.06, seamMat, 0, 2.91, 2.36, 0, 0, 0, false);

  // Keypad
  bx(g, 0.36, 0.5, 0.1, SHARED.metalDark, 1.14, 1.55, 2.26);
  const keypadMat = new THREE.MeshStandardMaterial({
    color: 0x3a1e1c,
    emissive: 0xff4638,
    emissiveIntensity: 1.8,
    roughness: 0.4,
  });
  bx(g, 0.22, 0.24, 0.04, keypadMat, 1.14, 1.6, 2.33, 0, 0, 0, false);
  for (let i = 0; i < 3; i++) {
    bx(g, 0.26, 0.03, 0.03, SHARED.metal, 1.14, 1.4 - i * 0.07, 2.33, 0, 0, 0, false);
  }

  // Hazard tape across the lintel and down the jambs
  const hazardTop = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.28), hazardMat);
  hazardTop.position.set(0, 2.87, 2.37);
  g.add(hazardTop);
  const hazardL = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 2.55), hazardMat);
  hazardL.position.set(-1.36, 1.55, 2.35);
  hazardL.rotation.z = Math.PI / 2;
  g.add(hazardL);
  const hazardR = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 2.55), hazardMat);
  hazardR.position.set(1.75, 1.55, 2.95);
  hazardR.rotation.y = 0.0;
  hazardR.visible = false;
  g.add(hazardR);

  // Sign above the door
  signPlane(g, ['RELAY 09', 'AUTHORIZED MINDS ONLY'], 3.3, 1.03, 0, 3.86, 1.96, {
    bg: '#0c1214',
    fg: '#dfe6df',
    accent: '#e3a44c',
  });

  // Rooftop aerial + beacon
  cy(g, 0.05, 0.09, 3.0, SHARED.metalDark, -2.2, 5.4, -1.6, 0, 0, 0, 6);
  cy(g, 0.025, 0.03, 1.1, SHARED.metal, -2.2, 7.3, -1.6, 0, 0, 0, 5);
  const beaconMat = redGlow.clone() as THREE.MeshStandardMaterial;
  const aerialLamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), beaconMat);
  aerialLamp.position.set(-2.2, 7.95, -1.6);
  g.add(aerialLamp);
  const aerialLight = new THREE.PointLight(0xff4a3f, 55, 26, 1.7);
  aerialLight.position.set(-2.2, 7.95, -1.6);
  g.add(aerialLight);
  glowSprite(g, 0xff4c41, 0.5, 4, -2.2, 7.95, -1.6);

  // Crates and a barrel by the wing wall
  bx(g, 0.9, 0.8, 0.9, SHARED.woodDark, 4.35, 0.45, 2.85, 0, 0.25, 0);
  bx(g, 0.95, 0.1, 0.95, SHARED.wood, 4.35, 0.88, 2.85, 0, 0.25, 0);
  cy(g, 0.34, 0.34, 0.95, SHARED.metalDark, -4.4, 0.5, 2.75, 0, 0, 0, 12);
  bx(g, 0.02, 0.4, 0.05, SHARED.metal, 4.35, 0.55, 3.31, 0, 0.25, 0, false).visible = false;

  const unlockLight = new THREE.PointLight(0x64e2f4, 0, 14, 1.8);
  unlockLight.position.set(0, 2.9, 3.4);
  g.add(unlockLight);

  const colliders: BoxCollider[] = [localBox(ox, oz, 0, -0.35, 8.6, 6.1)];

  return {
    group: g,
    colliders,
    doorPos: new THREE.Vector3(ox, oy + 1.5, oz + 2.8),
    unlockLight,
    keypadMat,
    seamMat,
    beaconMat,
  };
}

/* ------------------------------------------------------------------ */
/* THE RELAY (interior)                                                */
/* ------------------------------------------------------------------ */

export function buildRelayRoom(scene: THREE.Scene): RelayBuild {
  const g = new THREE.Group();
  g.position.copy(RELAY_ORIGIN);
  g.visible = false;
  scene.add(g);
  const W = SHARED;

  // Room shell
  bx(g, 14.6, 0.24, 9.6, concreteDark, 0, -0.12, -0.05);
  bx(g, 14.6, 0.24, 9.6, concreteDark, 0, 4.5, -0.05);
  bx(g, 14.6, 4.7, 0.3, concreteDark, 0, 2.25, -4.8);
  bx(g, 14.6, 4.7, 0.3, concrete, 0, 2.25, 4.68);
  bx(g, 0.3, 4.7, 9.6, concrete, -7.1, 2.25, -0.05);
  bx(g, 0.3, 4.7, 9.6, concrete, 7.1, 2.25, -0.05);
  // Floor grating
  for (let i = -4; i <= 4; i++) {
    bx(g, 0.06, 0.025, 9.0, W.metalDark, i * 1.55, 0.015, 0, 0, 0, 0, false);
  }
  for (let i = -2; i <= 2; i++) {
    bx(g, 13.4, 0.025, 0.06, W.metalDark, 0, 0.016, i * 1.7, 0, 0, 0, false);
  }
  // Wall ribs and ceiling beams
  [-6.8, -4.4, -2.0, 0.4, 2.8, 5.2, 6.8].forEach((x) => {
    bx(g, 0.22, 4.4, 0.28, concreteLight, x, 2.22, -4.6, 0, 0, 0, false);
    bx(g, 0.22, 4.4, 0.28, concreteLight, x, 2.22, 4.5, 0, 0, 0, false);
  });
  [-4, -1.3, 1.3, 4].forEach((z) => {
    bx(g, 13.9, 0.24, 0.28, concreteLight, 0, 4.36, z, 0, 0, 0, false);
  });
  // Cyan light strips along side walls
  [-6.92, 6.92].forEach((x) => {
    bx(g, 0.06, 0.09, 7.4, W.cyan, x, 3.35, -0.1, 0, 0, 0, false);
    bx(g, 0.06, 0.05, 7.4, W.cyan, x, 0.42, -0.1, 0, 0, 0, false);
  });

  // AFTERLIGHT wall screen
  const wallTex = makeScreenTexture('wall');
  const wallMat = new THREE.MeshBasicMaterial({ map: wallTex, toneMapped: true, color: 0xc4d3da });
  const wallScreen = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 3.5), wallMat);
  wallScreen.position.set(0, 3.05, -4.62);
  g.add(wallScreen);

  // Server racks
  [-5.95, 5.95].forEach((x, sideIdx) => {
    [-2.7, -0.85, 1.0].forEach((z, rackIdx) => {
      bx(g, 1.15, 2.55, 0.9, W.metalDark, x, 1.3, z);
      bx(g, 0.96, 0.06, 0.06, concreteLight, x, 2.55, z);
      for (let k = 0; k < 5; k++) {
        const mat = (k + rackIdx + sideIdx) % 3 === 0 ? W.glow : W.cyan;
        bx(g, 0.04, 0.035, 0.5, mat, x + (sideIdx === 0 ? 0.6 : -0.6), 0.55 + k * 0.34, z, 0, 0, 0, false);
      }
    });
  });

  // Cables from ceiling to engine
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x10181c, roughness: 0.6, metalness: 0.4 });
  const cableCurves: THREE.CatmullRomCurve3[] = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-5.8, 4.35, -2.6),
      new THREE.Vector3(-4.6, 3.3, -2.2),
      new THREE.Vector3(-2.2, 3.6, -2.0),
      new THREE.Vector3(-0.6, 3.45, -1.0),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(5.8, 4.35, -2.6),
      new THREE.Vector3(4.4, 3.1, -2.35),
      new THREE.Vector3(2.4, 3.75, -2.2),
      new THREE.Vector3(0.6, 3.45, -1.0),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-5.6, 4.35, 1.0),
      new THREE.Vector3(-4.5, 2.6, 1.2),
      new THREE.Vector3(-2.4, 1.25, 0.3),
      new THREE.Vector3(-1.8, 0.7, -0.55),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(5.6, 4.35, 1.0),
      new THREE.Vector3(4.5, 2.6, 1.2),
      new THREE.Vector3(2.4, 1.25, 0.3),
      new THREE.Vector3(1.8, 0.7, -0.55),
    ]),
  ];
  cableCurves.forEach((curve) => {
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.075, 6, false), cableMat);
    mesh.castShadow = true;
    g.add(mesh);
  });

  // Engine
  const ex = 0;
  const ez = -1.05;
  cy(g, 2.05, 2.25, 0.42, W.metalDark, ex, 0.21, ez, 0, 0, 0, 28);
  cy(g, 1.72, 1.92, 0.5, W.metal, ex, 0.67, ez, 0, 0, 0, 28);
  cy(g, 1.2, 1.45, 0.34, W.metalDark, ex, 1.08, ez, 0, 0, 0, 28);
  cy(g, 0.62, 0.82, 1.2, W.metal, ex, 1.82, ez, 0, 0, 0, 16);
  cy(g, 0.34, 0.46, 0.65, W.metalDark, ex, 2.66, ez, 0, 0, 0, 12);
  // Glowing floor ring around the engine
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.035, 6, 54), W.cyan);
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.set(ex, 0.05, ez);
  g.add(floorRing);
  // Small amber guide lights set into the pedestal
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    bx(g, 0.09, 0.03, 0.2, i % 3 === 0 ? W.glow : W.cyan, ex + Math.cos(a) * 2.14, 0.44, ez + Math.sin(a) * 2.14, 0, -a, 0, false);
  }

  // Core sockets (materials unique so world can wake them)
  const socketOff = new THREE.MeshStandardMaterial({
    color: 0x3d2a22,
    emissive: 0xff8c3a,
    emissiveIntensity: 1.2,
    roughness: 0.5,
  });
  const socketOnMat = new THREE.MeshStandardMaterial({
    color: 0xb6f9ff,
    emissive: 0x47d9f0,
    emissiveIntensity: 1.8,
    roughness: 0.3,
  });
  const sockets: THREE.Mesh[] = [];
  [-1.35, 0, 1.35].forEach((x) => {
    cy(g, 0.22, 0.28, 0.58, W.metalDark, x, 0.72, ez + 0.8, 0, 0, 0, 8);
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.17, 0), socketOff);
    crystal.position.set(x, 1.18, ez + 0.8);
    crystal.scale.y = 1.45;
    g.add(crystal);
    sockets.push(crystal);
  });

  // Floating orb + rings
  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 20, 16),
    new THREE.MeshBasicMaterial({ color: 0x74c8da, toneMapped: true }),
  );
  orb.position.set(ex, 3.2, ez);
  g.add(orb);
  const orbHalo = glowSprite(g, 0x6fe7fb, 0.22, 3.2, ex, 3.2, ez);
  void orbHalo;
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x9ceff8,
    emissive: 0x44d8ed,
    emissiveIntensity: 1.3,
    roughness: 0.25,
    metalness: 0.6,
  });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.045, 8, 48), ringMat);
  ringA.position.set(ex, 3.2, ez);
  ringA.rotation.x = 1.1;
  g.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.035, 8, 54), ringMat);
  ringB.position.set(ex, 3.2, ez);
  ringB.rotation.x = -0.7;
  g.add(ringB);
  const ringC = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.03, 8, 42), W.glow);
  ringC.position.set(ex, 3.2, ez);
  ringC.rotation.y = 1.2;
  g.add(ringC);

  // Terminal console in front of the engine
  bx(g, 2.1, 0.82, 0.62, W.metalDark, 0, 0.55, 1.38);
  bx(g, 2.2, 0.12, 0.85, W.metal, 0, 1.0, 1.32, -0.25, 0, 0);
  const termTex = makeScreenTexture('terminal');
  const termMat = new THREE.MeshBasicMaterial({ map: termTex, toneMapped: true, color: 0xcfdde2 });
  const termScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.54), termMat);
  termScreen.position.set(0, 1.16, 1.54);
  termScreen.rotation.x = -0.62;
  g.add(termScreen);
  bx(g, 1.5, 0.05, 0.3, W.metalDark, 0, 1.08, 1.05, 0.15, 0, 0, false);
  for (let i = 0; i < 8; i++) {
    bx(g, 0.1, 0.035, 0.07, i % 3 === 0 ? W.glow : W.cyan, -0.6 + i * 0.17, 1.13, 1.04, 0.15, 0, 0, false);
  }

  // Entry hatch behind the player
  bx(g, 2.7, 3.0, 0.16, W.metalDark, 0, 1.5, 4.52);
  bx(g, 0.06, 2.8, 0.06, W.glow, -1.38, 1.5, 4.42, 0, 0, 0, false);
  bx(g, 0.06, 2.8, 0.06, W.glow, 1.38, 1.5, 4.42, 0, 0, 0, false);
  bx(g, 2.82, 0.06, 0.06, W.glow, 0, 2.95, 4.42, 0, 0, 0, false);
  for (let i = 0; i < 4; i++) {
    bx(g, 0.12, 0.65, 0.05, hazardMat, -0.9 + i * 0.6, 3.55, 4.44, 0, 0, 0, false);
  }

  // Lights
  const coreLight = new THREE.PointLight(0x7de9fb, 34, 20, 1.8);
  coreLight.position.set(ex, 3.1, ez);
  g.add(coreLight);
  const sideWarm = new THREE.PointLight(0xffab5e, 10, 13, 1.85);
  sideWarm.position.set(-4.5, 3.3, 2.2);
  g.add(sideWarm);
  const sideCool = new THREE.PointLight(0x54d7ee, 12, 13, 1.85);
  sideCool.position.set(4.5, 3.3, 2.0);
  g.add(sideCool);
  const backLight = new THREE.PointLight(0x4cd6ee, 10, 11, 1.85);
  backLight.position.set(0, 3.1, -3.7);
  g.add(backLight);

  const colliders: BoxCollider[] = [
    {
      minX: -2.1,
      maxX: 2.1,
      minZ: RELAY_ORIGIN.z - 3.45,
      maxZ: RELAY_ORIGIN.z + 1.72,
    },
    {
      minX: -6.9,
      maxX: -5.3,
      minZ: RELAY_ORIGIN.z - 3.3,
      maxZ: RELAY_ORIGIN.z + 1.55,
    },
    {
      minX: 5.3,
      maxX: 6.9,
      minZ: RELAY_ORIGIN.z - 3.3,
      maxZ: RELAY_ORIGIN.z + 1.55,
    },
  ];

  return {
    group: g,
    colliders,
    terminalPos: new THREE.Vector3(0, RELAY_FLOOR_Y + 1.3, 320 + 1.15),
    orb,
    rings: [ringA, ringB, ringC],
    sockets,
    socketOnMat,
    coreLight,
    entry: new THREE.Vector3(0, 0, 323.5),
  };
}
