import * as THREE from 'three';
import type { BuildType } from './types';
import { weatherMaterial } from './gfx/materials';

export type BuildMeshMode = 'real' | 'echo' | 'ghost';

interface MatSet {
  wood: THREE.Material;
  woodLight: THREE.Material;
  woodDark: THREE.Material;
  roof: THREE.Material;
  stone: THREE.Material;
  stoneDark: THREE.Material;
  metal: THREE.Material;
  metalDark: THREE.Material;
  fabric: THREE.Material;
  fabricDark: THREE.Material;
  paper: THREE.Material;
  glow: THREE.Material;
  glowSoft: THREE.Material;
  cyan: THREE.Material;
  flameOuter: THREE.Material;
  flameInner: THREE.Material;
  echoEdge: THREE.Material;
}

const realMats: MatSet = {
  wood: new THREE.MeshStandardMaterial({ color: 0x6f5039, roughness: 0.92 }),
  woodLight: new THREE.MeshStandardMaterial({ color: 0x896647, roughness: 0.9 }),
  woodDark: new THREE.MeshStandardMaterial({ color: 0x3b2a21, roughness: 0.95 }),
  roof: new THREE.MeshStandardMaterial({ color: 0x1c252b, roughness: 0.78, metalness: 0.12, flatShading: true }),
  stone: new THREE.MeshStandardMaterial({ color: 0x5c656b, roughness: 0.96, flatShading: true }),
  stoneDark: new THREE.MeshStandardMaterial({ color: 0x353d43, roughness: 0.95, flatShading: true }),
  metal: new THREE.MeshStandardMaterial({ color: 0x4b5a5f, roughness: 0.48, metalness: 0.7 }),
  metalDark: new THREE.MeshStandardMaterial({ color: 0x1c262b, roughness: 0.55, metalness: 0.65 }),
  fabric: new THREE.MeshStandardMaterial({ color: 0x7d654a, roughness: 1 }),
  fabricDark: new THREE.MeshStandardMaterial({ color: 0x4b3a2e, roughness: 1 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xd8cfb6, roughness: 1, emissive: 0x33291b, emissiveIntensity: 0.4 }),
  glow: new THREE.MeshStandardMaterial({
    color: 0xffd28a,
    roughness: 0.4,
    emissive: 0xff9b3d,
    emissiveIntensity: 2.8,
  }),
  glowSoft: new THREE.MeshStandardMaterial({
    color: 0x6d4e2f,
    roughness: 0.6,
    emissive: 0xff8a2b,
    emissiveIntensity: 1.15,
  }),
  cyan: new THREE.MeshStandardMaterial({
    color: 0xa8f4f4,
    roughness: 0.25,
    emissive: 0x42d9e8,
    emissiveIntensity: 2.6,
  }),
  flameOuter: new THREE.MeshBasicMaterial({
    color: 0xff7b2e,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  }),
  flameInner: new THREE.MeshBasicMaterial({
    color: 0xffdd92,
    transparent: true,
    opacity: 0.56,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  }),
  echoEdge: new THREE.MeshStandardMaterial({
    color: 0x9df4ff,
    emissive: 0x43d7ee,
    emissiveIntensity: 2.4,
    roughness: 0.25,
  }),
};

const echoBase = new THREE.MeshStandardMaterial({
  color: 0x08202b,
  emissive: 0x176b86,
  emissiveIntensity: 0.9,
  roughness: 0.18,
  metalness: 0.78,
  transparent: true,
  opacity: 0.88,
});
const echoDark = new THREE.MeshStandardMaterial({
  color: 0x040d13,
  emissive: 0x0e4257,
  emissiveIntensity: 0.65,
  roughness: 0.24,
  metalness: 0.82,
  transparent: true,
  opacity: 0.9,
});
const echoEdgeMat = new THREE.MeshStandardMaterial({
  color: 0xb6fbff,
  emissive: 0x53e2f6,
  emissiveIntensity: 2.9,
  roughness: 0.2,
  metalness: 0.3,
});
const echoCrystal = new THREE.MeshStandardMaterial({
  color: 0xb4f8ff,
  emissive: 0x42d4ef,
  emissiveIntensity: 2.7,
  roughness: 0.14,
  metalness: 0.25,
  transparent: true,
  opacity: 0.92,
});

const echoMats: MatSet = {
  wood: echoBase,
  woodLight: echoBase,
  woodDark: echoDark,
  roof: echoDark,
  stone: echoBase,
  stoneDark: echoDark,
  metal: echoBase,
  metalDark: echoDark,
  fabric: echoBase,
  fabricDark: echoDark,
  paper: echoCrystal,
  glow: echoCrystal,
  glowSoft: echoBase,
  cyan: echoCrystal,
  flameOuter: echoCrystal,
  flameInner: echoCrystal,
  echoEdge: echoEdgeMat,
};

const ghostGood = new THREE.MeshBasicMaterial({
  color: 0x63cdb2,
  transparent: true,
  opacity: 0.3,
  depthWrite: false,
});
const ghostBad = new THREE.MeshBasicMaterial({
  color: 0xf06a5c,
  transparent: true,
  opacity: 0.28,
  depthWrite: false,
});

// Weathered PBR texture sets for every real building material.
const std = (m: THREE.Material) => m as THREE.MeshStandardMaterial;
weatherMaterial(std(realMats.wood), 'wood');
weatherMaterial(std(realMats.woodLight), 'wood');
weatherMaterial(std(realMats.woodDark), 'woodDark');
weatherMaterial(std(realMats.roof), 'roof');
weatherMaterial(std(realMats.stone), 'stone');
weatherMaterial(std(realMats.stoneDark), 'stone');
weatherMaterial(std(realMats.metal), 'metal');
weatherMaterial(std(realMats.metalDark), 'metal');
weatherMaterial(std(realMats.fabric), 'fabric');
weatherMaterial(std(realMats.fabricDark), 'fabric');

export const SHARED = realMats;
export const ECHO_SHARED = echoMats;
export const ECHO_EDGE_MAT = echoEdgeMat;
export const ECHO_CRYSTAL_MAT = echoCrystal;

function matsFor(mode: BuildMeshMode): MatSet {
  return mode === 'echo' ? echoMats : realMats;
}

export function setGhostValid(group: THREE.Object3D, valid: boolean): void {
  const mat = valid ? ghostGood : ghostBad;
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) mesh.material = mat;
  });
}

function box(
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
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cyl(
  parent: THREE.Object3D,
  rTop: number,
  rBot: number,
  h: number,
  seg: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function torus(
  parent: THREE.Object3D,
  radius: number,
  tube: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 6, 28), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  parent.add(mesh);
  return mesh;
}

function crystalShard(
  parent: THREE.Object3D,
  radius: number,
  height: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  rx = 0,
  rz = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(radius, 0), mat);
  mesh.scale.y = height;
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, 0, rz);
  parent.add(mesh);
  return mesh;
}

function addEchoSeams(parent: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0): void {
  const seam = box(parent, w, h, d, echoEdgeMat, x, y, z, 0, ry, 0);
  seam.castShadow = false;
  seam.receiveShadow = false;
}

function buildCampfire(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  // Ring of stones
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.21 + (i % 3) * 0.035, 0), m.stone);
    rock.position.set(Math.cos(a) * 0.66, 0.14 + (i % 2) * 0.03, Math.sin(a) * 0.66);
    rock.scale.y = 0.75;
    rock.rotation.set(i * 0.7, i * 1.3, i * 0.4);
    rock.castShadow = true;
    rock.receiveShadow = true;
    g.add(rock);
  }
  cyl(g, 0.5, 0.56, 0.06, 10, m.stoneDark, 0, 0.06, 0);
  // Charred logs
  cyl(g, 0.085, 0.1, 1.28, 6, m.woodDark, 0, 0.2, 0.05, 0, 0.5, Math.PI / 2);
  cyl(g, 0.08, 0.095, 1.22, 6, m.woodDark, 0.04, 0.27, -0.04, 0.2, -0.7, Math.PI / 2);
  cyl(g, 0.07, 0.085, 1.05, 6, echoMats.woodDark, -0.02, 0.33, 0.02, -0.55, 0.15, Math.PI / 2);

  if (mode === 'ghost') return;

  if (mode === 'echo') {
    // A cold, glass-like copy of the flame.
    const c1 = crystalShard(g, 0.24, 2.2, echoCrystal, 0, 0.7, 0, 0.08, 0.12);
    const c2 = crystalShard(g, 0.16, 1.9, echoCrystal, 0.2, 0.58, 0.1, 0.2, -0.3);
    const c3 = crystalShard(g, 0.14, 1.7, echoCrystal, -0.17, 0.55, -0.08, -0.24, 0.35);
    g.userData.spin = [c1, c2, c3];
    g.userData.kind = 'echo-campfire';
    return;
  }

  const flameMatOuter = realMats.flameOuter;
  const flameMatInner = realMats.flameInner;
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.37, 1.05, 7), flameMatOuter);
  f1.position.set(0, 0.68, 0);
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.82, 6), flameMatOuter);
  f2.position.set(0.16, 0.58, 0.08);
  f2.rotation.z = -0.22;
  const f3 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.62, 6), flameMatInner);
  f3.position.set(-0.03, 0.55, -0.02);
  f1.renderOrder = 3;
  f2.renderOrder = 3;
  f3.renderOrder = 4;
  g.add(f1, f2, f3);
  g.userData.flames = [f1, f2, f3];
  g.userData.kind = 'campfire';
}

function buildFloor(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  for (let i = 0; i < 4; i++) {
    const z = -1.5 + i;
    box(g, 3.98, 0.16, 0.94, i % 2 === 0 ? m.wood : m.woodLight, 0, 0.08, z);
  }
  box(g, 3.8, 0.12, 0.18, m.woodDark, 0, -0.02, -1.3);
  box(g, 3.8, 0.12, 0.18, m.woodDark, 0, -0.02, 1.3);
  if (mode === 'echo') {
    addEchoSeams(g, 4.02, 0.035, 0.05, 0, 0.172, -1.98);
    addEchoSeams(g, 4.02, 0.035, 0.05, 0, 0.172, 1.98);
    addEchoSeams(g, 0.05, 0.035, 4.02, -1.98, 0.172, 0);
    addEchoSeams(g, 0.05, 0.035, 4.02, 1.98, 0.172, 0);
  }
}

function buildWall(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  box(g, 4.04, 0.22, 0.28, m.woodDark, 0, 0.2, 0);
  box(g, 4.04, 0.24, 0.28, m.woodDark, 0, 2.68, 0);
  const widths = [0.7, 0.76, 0.72, 0.8, 0.72, 0.76, 0.7];
  let x = -1.98;
  widths.forEach((w, i) => {
    const px = x + w / 2;
    const mat = i === 2 || i === 5 ? m.woodLight : m.wood;
    box(g, w, 2.36, 0.17, mat, px, 1.44, 0.02 + (i % 2) * 0.012);
    x += w + 0.035;
  });
  // Diagonal brace
  box(g, 0.11, 2.85, 0.24, m.woodDark, -0.28, 1.48, 0.115, 0, 0, 0.64);
  if (mode === 'echo') {
    addEchoSeams(g, 4.06, 0.045, 0.03, 0, 2.83, 0.16);
    addEchoSeams(g, 0.045, 2.62, 0.03, -1.97, 1.44, 0.16);
    addEchoSeams(g, 0.045, 2.62, 0.03, 1.97, 1.44, 0.16);
  }
}

function buildDoor(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  box(g, 0.28, 2.86, 0.32, m.woodDark, -1.87, 1.47, 0);
  box(g, 0.28, 2.86, 0.32, m.woodDark, 1.87, 1.47, 0);
  box(g, 4.04, 0.34, 0.34, m.woodDark, 0, 2.72, 0);
  box(g, 3.44, 0.12, 0.2, m.woodLight, 0, 2.5, 0.02);
  // Open door leaf, angled outward so the threshold is clearly walkable.
  const leaf = new THREE.Group();
  leaf.position.set(-1.68, 0, 0.06);
  leaf.rotation.y = -1.12;
  box(leaf, 1.42, 2.3, 0.11, m.wood, 0.71, 1.3, 0);
  box(leaf, 0.1, 2.25, 0.14, m.woodDark, 1.36, 1.3, 0.02);
  box(leaf, 1.25, 0.12, 0.14, m.woodDark, 0.71, 2.35, 0.02);
  box(leaf, 1.25, 0.12, 0.14, m.woodDark, 0.71, 0.3, 0.02);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), m.metal);
  knob.position.set(1.2, 1.3, 0.1);
  leaf.add(knob);
  g.add(leaf);
  if (mode === 'echo') {
    addEchoSeams(g, 0.05, 2.55, 0.04, -1.7, 1.5, 0.18);
    addEchoSeams(g, 0.05, 2.55, 0.04, 1.7, 1.5, 0.18);
  }
}

function buildRoof(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  box(g, 4.72, 0.16, 4.72, m.woodDark, 0, 0.08, 0);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(3.32, 1.45, 4), m.roof);
  cap.rotation.y = Math.PI / 4;
  cap.position.y = 0.86;
  cap.castShadow = true;
  cap.receiveShadow = true;
  g.add(cap);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mode === 'echo' ? m.echoEdge : m.metalDark);
  finial.position.y = 1.64;
  g.add(finial);
  if (mode === 'echo') {
    addEchoSeams(g, 4.76, 0.045, 0.05, 0, 0.17, -2.32);
    addEchoSeams(g, 4.76, 0.045, 0.05, 0, 0.17, 2.32);
    addEchoSeams(g, 0.05, 0.045, 4.76, -2.32, 0.17, 0);
    addEchoSeams(g, 0.05, 0.045, 4.76, 2.32, 0.17, 0);
  }
}

function buildBed(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  const legs: Array<[number, number]> = [
    [-0.9, -0.42],
    [0.9, -0.42],
    [-0.9, 0.42],
    [0.9, 0.42],
  ];
  legs.forEach(([x, z]) => box(g, 0.11, 0.36, 0.11, m.woodDark, x, 0.18, z));
  box(g, 2.06, 0.18, 1.04, m.woodDark, 0, 0.37, 0);
  box(g, 1.92, 0.17, 0.9, m.fabric, 0, 0.55, 0);
  box(g, 1.08, 0.09, 0.94, m.fabricDark, 0.4, 0.655, 0);
  box(g, 0.46, 0.14, 0.62, m.paper, -0.67, 0.69, 0, 0, 0.05, 0);
  box(g, 0.09, 0.86, 1.04, m.woodDark, -1.04, 0.62, 0);
  if (mode === 'echo') {
    addEchoSeams(g, 2.08, 0.035, 0.04, 0, 0.47, -0.53);
    addEchoSeams(g, 2.08, 0.035, 0.04, 0, 0.47, 0.53);
  }
}

function buildLantern(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  cyl(g, 0.06, 0.1, 2.45, 6, m.woodDark, 0, 1.225, 0);
  box(g, 0.82, 0.08, 0.08, m.woodDark, 0.34, 2.42, 0);
  box(g, 0.07, 0.38, 0.07, m.metalDark, 0.66, 2.27, 0);
  // Lantern body hangs at x = 0.66
  cyl(g, 0.04, 0.2, 0.16, 6, m.metalDark, 0.66, 2.0, 0);
  box(g, 0.25, 0.34, 0.25, m.glow, 0.66, 1.77, 0);
  box(g, 0.31, 0.06, 0.31, m.metalDark, 0.66, 1.57, 0);
  box(g, 0.045, 0.4, 0.045, m.metalDark, 0.52, 1.77, -0.12);
  box(g, 0.045, 0.4, 0.045, m.metalDark, 0.8, 1.77, -0.12);
  box(g, 0.045, 0.4, 0.045, m.metalDark, 0.52, 1.77, 0.12);
  box(g, 0.045, 0.4, 0.045, m.metalDark, 0.8, 1.77, 0.12);
  box(g, 0.5, 0.08, 0.5, m.stone, 0, 0.04, 0);
  g.userData.kind = 'lantern';
  if (mode === 'echo') {
    addEchoSeams(g, 0.03, 2.4, 0.03, 0.1, 1.24, 0.08);
  }
}

function buildWard(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  const bases: Array<[number, number, number, number]> = [
    [0.58, 0.22, 0, 0.24],
    [0.42, 0.42, 0.04, 0.62],
    [0.32, 0.35, -0.03, 0.98],
  ];
  bases.forEach(([r, h, x, y], i) => {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), m.stone);
    rock.position.set(x, y, 0.03 * i);
    rock.scale.y = h * 2.2;
    rock.rotation.set(0.2 * i, 0.6 * i, 0.1);
    rock.castShadow = true;
    g.add(rock);
  });
  box(g, 0.34, 0.8, 0.34, m.stoneDark, 0, 1.22, 0, 0.02, 0.2, 0.02);
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), m.cyan);
  crystal.scale.y = 1.5;
  crystal.position.set(0, 2.0, 0);
  g.add(crystal);
  const ringA = torus(g, 0.56, 0.026, m.echoEdge, 0, 1.98, 0, Math.PI / 2, 0, 0.15);
  const ringB = torus(g, 0.72, 0.018, m.echoEdge, 0, 1.96, 0, Math.PI / 2 + 0.4, 0.3, 0);
  g.userData.spin = [crystal, ringA, ringB];
  g.userData.kind = 'ward';
  if (mode === 'echo') {
    addEchoSeams(g, 0.04, 1.9, 0.04, -0.52, 1.1, 0.1, 0.1);
    addEchoSeams(g, 0.04, 1.9, 0.04, 0.52, 1.1, -0.1, 0.1);
  }
}

function buildBeacon(g: THREE.Group, mode: BuildMeshMode, m: MatSet): void {
  // Tripod base
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const leg = cyl(g, 0.045, 0.06, 1.75, 5, m.metalDark, Math.cos(a) * 0.34, 0.72, Math.sin(a) * 0.34);
    leg.rotation.z = Math.cos(a) * 0.28;
    leg.rotation.x = -Math.sin(a) * 0.28;
  }
  cyl(g, 0.055, 0.08, 2.4, 6, m.metal, 0, 2.0, 0);
  box(g, 0.34, 0.42, 0.26, m.metalDark, 0, 0.78, 0.2);
  box(g, 0.22, 0.15, 0.03, m.cyan, 0, 0.85, 0.34);
  const dish = torus(g, 0.4, 0.035, m.metal, 0, 2.65, 0, Math.PI / 2, 0, 0);
  g.add(dish);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), m.cyan);
  orb.position.set(0, 3.25, 0);
  g.add(orb);
  box(g, 0.035, 0.72, 0.035, m.metalDark, 0.12, 3.02, 0.04);
  g.userData.spin = [orb];
  g.userData.kind = 'beacon';
  if (mode === 'echo') {
    addEchoSeams(g, 0.03, 2.4, 0.03, 0.12, 2.0, 0.12);
  }
}

export function createBuildMesh(type: BuildType, mode: BuildMeshMode): THREE.Group {
  const g = new THREE.Group();
  const m = matsFor(mode);
  switch (type) {
    case 'campfire':
      buildCampfire(g, mode, m);
      break;
    case 'floor':
      buildFloor(g, mode, m);
      break;
    case 'wall':
      buildWall(g, mode, m);
      break;
    case 'door':
      buildDoor(g, mode, m);
      break;
    case 'roof':
      buildRoof(g, mode, m);
      break;
    case 'bed':
      buildBed(g, mode, m);
      break;
    case 'lantern':
      buildLantern(g, mode, m);
      break;
    case 'ward':
      buildWard(g, mode, m);
      break;
    case 'beacon':
      buildBeacon(g, mode, m);
      break;
  }
  if (mode === 'ghost') {
    g.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.material = ghostGood;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        mesh.renderOrder = 5;
      }
    });
    g.userData.isGhost = true;
  }
  return g;
}

/** Footprint used for collision and placement checks. */
export function buildFootprint(type: BuildType): { w: number; d: number; blocking: boolean } {
  switch (type) {
    case 'campfire':
      return { w: 1.45, d: 1.45, blocking: true };
    case 'floor':
      return { w: 4.0, d: 4.0, blocking: false };
    case 'wall':
      return { w: 4.0, d: 0.4, blocking: true };
    case 'door':
      return { w: 4.0, d: 0.4, blocking: false };
    case 'roof':
      return { w: 4.4, d: 4.4, blocking: false };
    case 'bed':
      return { w: 2.05, d: 1.05, blocking: true };
    case 'lantern':
      return { w: 0.4, d: 0.4, blocking: false };
    case 'ward':
      return { w: 1.2, d: 1.2, blocking: true };
    case 'beacon':
      return { w: 1.0, d: 1.0, blocking: true };
  }
}
