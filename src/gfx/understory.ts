import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../noise';
import { displaceGeometryNoise } from './materials';

/**
 * Procedural geometry builders for instanced forest understory and set dressing.
 * Every builder returns one merged BufferGeometry so a single InstancedMesh
 * draw call can render hundreds of detailed instances.
 */

interface RibbonRow {
  c: THREE.Vector3;
  s: THREE.Vector3;
}

function pushRibbon(pos: number[], uv: number[], idx: number[], rows: RibbonRow[]): void {
  const base = pos.length / 3;
  const last = Math.max(1, rows.length - 1);
  for (let i = 0; i < rows.length; i++) {
    const { c, s } = rows[i];
    pos.push(c.x - s.x, c.y - s.y, c.z - s.z, c.x + s.x, c.y + s.y, c.z + s.z);
    const v = i / last;
    uv.push(0, v, 1, v);
  }
  for (let i = 0; i < rows.length - 1; i++) {
    const a = base + i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
}

function ribbonGeometry(pos: number[], uv: number[], idx: number[]): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function paintGeometry(geo: THREE.BufferGeometry, r: number, g: number, b: number): void {
  const count = geo.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

/* ------------------------------------------------------------------ */
/* GRASS CLUMP: many tapered, bent blades instead of one spike          */
/* ------------------------------------------------------------------ */

export function makeGrassClumpGeometry(seed = 1, blades = 10, height = 0.58): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let b = 0; b < blades; b++) {
    const yaw = rng() * Math.PI * 2;
    const dx = Math.cos(yaw);
    const dz = Math.sin(yaw);
    const sx = -dz;
    const sz = dx;
    const h = height * (0.62 + rng() * 0.58);
    const lean = 0.14 + rng() * 0.44;
    const baseR = rng() * 0.08;
    const ox = dx * baseR;
    const oz = dz * baseR;
    const halfW = 0.013 + rng() * 0.012;
    const segs = 3;
    const rows: RibbonRow[] = [];
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const out = baseR + lean * t * t * h;
      const y = h * (t - 0.17 * t * t * t);
      const w = halfW * (1 - t * 0.86) * (0.62 + 0.38 * Math.sin(Math.min(1, t * 1.3) * Math.PI * 0.5));
      rows.push({
        c: new THREE.Vector3(ox + dx * out, y, oz + dz * out),
        s: new THREE.Vector3(sx * w, 0, sz * w),
      });
    }
    pushRibbon(pos, uv, idx, rows);
  }
  return ribbonGeometry(pos, uv, idx);
}

/* ------------------------------------------------------------------ */
/* FERN: arching, serrated fronds around a crown                        */
/* ------------------------------------------------------------------ */

export function makeFernGeometry(seed = 7, fronds = 8): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let f = 0; f < fronds; f++) {
    const yaw = (f / fronds) * Math.PI * 2 + (rng() - 0.5) * 0.52;
    const dx = Math.cos(yaw);
    const dz = Math.sin(yaw);
    const sx = -dz;
    const sz = dx;
    const reach = 0.72 + rng() * 0.5;
    const rise = 0.46 + rng() * 0.34;
    const segs = 9;
    const rows: RibbonRow[] = [];
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const rad = 0.05 + reach * (1 - Math.pow(1 - t, 1.75));
      const y = 0.035 + rise * (1.28 * t - 0.82 * t * t);
      // Pinnate-leaf silhouette: scalloped edges with a pointed tip.
      const profile = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.02)), 0.62);
      const scallop = 0.68 + 0.32 * Math.abs(Math.sin(t * Math.PI * 6.5));
      const w = 0.125 * profile * scallop * (0.75 + 0.25 * (1 - t));
      rows.push({
        c: new THREE.Vector3(dx * rad, y, dz * rad),
        s: new THREE.Vector3(sx * w, 0.012 + w * 0.12, sz * w),
      });
    }
    pushRibbon(pos, uv, idx, rows);
  }
  return ribbonGeometry(pos, uv, idx);
}

/* ------------------------------------------------------------------ */
/* PINE BOUGH WHORL: open, feathery conifer tier (not a solid cone)     */
/* ------------------------------------------------------------------ */

/**
 * One whorl of a pine crown: 7 real woody boughs that arch outward and droop,
 * each carrying 8 V-folded needle fronds plus a tip spray, and an upward
 * leader tuft. Built in a unit cylinder (radius 1, y -0.5..0.5) so the same
 * geometry can be stacked in five scaled tiers by InstancedMesh.
 *
 * Vertex colours darken the inner branches and brighten frond tips; UVs map
 * onto the leaf PBR texture.
 */
export function makePineTierGeometry(seed = 17): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const UP = new THREE.Vector3(0, 1, 0);
  const parts: THREE.BufferGeometry[] = [];

  const paint = (geo: THREE.BufferGeometry, r: number, g: number, b: number): void => {
    const n = geo.attributes.position.count;
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  };

  const addTube = (a: THREE.Vector3, b: THREE.Vector3, r1: number, r2: number): void => {
    const dir = b.clone().sub(a);
    const len = dir.length();
    const g = new THREE.CylinderGeometry(r2, r1, len, 5, 1, true).toNonIndexed();
    g.translate(0, len / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize()));
    g.translate(a.x, a.y, a.z);
    // Woody boughs are darker than the needles; vertex colour also carries a
    // slight pale tip so the branch reads under moonlight.
    const n = g.attributes.position.count;
    const colors = new Float32Array(n * 3);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < n; i++) {
      const t = THREE.MathUtils.clamp(p.getY(i) - a.y + 0.5, 0, 1);
      colors[i * 3] = 0.38 + t * 0.1;
      colors[i * 3 + 1] = 0.42 + t * 0.12;
      colors[i * 3 + 2] = 0.34 + t * 0.08;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    parts.push(g);
  };

  // A folded, drooping needle frond: base -> shoulders -> tip, with a raised
  // centre ridge so it catches light like a real spray of needles.
  const addFrond = (origin: THREE.Vector3, dir: THREE.Vector3, L: number, tint = 1): void => {
    const W = L * (0.32 + rng() * 0.08);
    const curl = 0.16 + rng() * 0.12;
    const v = [
      [0, 0, 0],
      [-W, -0.03 * L, 0.36 * L],
      [W, -0.03 * L, 0.36 * L],
      [0, 0.05 * L, 0.4 * L],
      [0, -curl * L, L],
    ];
    const tri = [
      [0, 1, 3],
      [0, 3, 2],
      [1, 4, 3],
      [3, 4, 2],
    ];
    const uvSrc = [
      [0.5, 0.02],
      [0.04, 0.38],
      [0.96, 0.38],
      [0.5, 0.46],
      [0.5, 0.98],
    ];
    const colSrc = [
      [0.5, 0.56, 0.44],
      [0.72, 0.8, 0.6],
      [0.72, 0.8, 0.6],
      [0.9, 0.96, 0.76],
      [1.18, 1.22, 0.96],
    ];
    const pos: number[] = [];
    const uvs: number[] = [];
    const cols: number[] = [];
    for (const [a, b, c] of tri) {
      for (const k of [a, b, c]) {
        pos.push(v[k][0], v[k][1], v[k][2]);
        uvs.push(uvSrc[k][0], uvSrc[k][1]);
        cols.push(colSrc[k][0] * tint, colSrc[k][1] * tint, colSrc[k][2] * tint);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    g.computeVertexNormals();
    // Orient +Z along the frond direction and keep +Y as upright as possible.
    const zAxis = dir.clone().normalize();
    const xAxis = new THREE.Vector3().crossVectors(UP, zAxis);
    if (xAxis.lengthSq() < 1e-5) xAxis.set(1, 0, 0);
    xAxis.normalize();
    const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
    const m = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    m.setPosition(origin);
    g.applyMatrix4(m);
    parts.push(g);
  };

  const boughCount = 7;
  for (let i = 0; i < boughCount; i++) {
    const ang = (i / boughCount) * Math.PI * 2 + 0.24 + (rng() - 0.5) * 0.18;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const reach = 0.93 + rng() * 0.09;
    const pts = [
      new THREE.Vector3(ca * 0.05, 0.3 + (rng() - 0.5) * 0.05, sa * 0.05),
      new THREE.Vector3(ca * 0.36, 0.25 - rng() * 0.07, sa * 0.36),
      new THREE.Vector3(ca * 0.68, 0.05 - rng() * 0.1, sa * 0.68),
      new THREE.Vector3(ca * reach, -0.3 - rng() * 0.13, sa * reach),
    ];
    const radii = [0.082, 0.062, 0.042, 0.016];
    for (let s = 0; s < 3; s++) addTube(pts[s], pts[s + 1], radii[s], radii[s + 1]);

    const tNodes = [0.2, 0.4, 0.6, 0.79];
    for (let k = 0; k < tNodes.length; k++) {
      const t = tNodes[k];
      const seg = t < 0.375 ? 0 : t < 0.675 ? 1 : 2;
      const lt = seg === 0 ? t / 0.375 : seg === 1 ? (t - 0.375) / 0.3 : (t - 0.675) / 0.325;
      const at = pts[seg].clone().lerp(pts[seg + 1], lt);
      const tang = pts[seg + 1].clone().sub(pts[seg]).normalize();
      for (const side of [-1, 1]) {
        const spread = side * (0.68 + rng() * 0.34);
        const d = tang.clone().applyAxisAngle(UP, spread);
        d.y -= 0.28 + rng() * 0.26;
        d.normalize();
        const L = (0.3 + rng() * 0.14) * (k === 3 ? 0.82 : 1);
        addFrond(at, d, L, 0.92 + rng() * 0.16);
      }
    }
    // Tip spray continues the bough line.
    const tipDir = pts[3].clone().sub(pts[2]).normalize();
    tipDir.y -= 0.14;
    addFrond(pts[3], tipDir.normalize(), 0.3 + rng() * 0.08, 1.06);
  }

  // Leader tuft: five fronds around the apex.
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + 0.5;
    const d = new THREE.Vector3(Math.cos(a) * 0.58, 0.86 + rng() * 0.16, Math.sin(a) * 0.58).normalize();
    addFrond(new THREE.Vector3(Math.cos(a) * 0.03, 0.35, Math.sin(a) * 0.03), d, 0.3 + rng() * 0.1, 1.04);
  }

  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error('Pine whorl merge failed');
  merged.computeBoundingSphere();
  return merged;
}

/* ------------------------------------------------------------------ */
/* FALLEN LEAF: small curled V-fold leaf card for the forest floor      */
/* ------------------------------------------------------------------ */

export function makeFallenLeafGeometry(): THREE.BufferGeometry {
  const v = [
    [0, 0.03, 0],
    [-0.27, 0.06, 0.36],
    [0.27, 0.06, 0.36],
    [0, 0.1, 0.42],
    [0, 0.015, 1.0],
  ];
  const tri = [
    [0, 1, 3],
    [0, 3, 2],
    [1, 4, 3],
    [3, 4, 2],
  ];
  const uvSrc = [
    [0.5, 0.02],
    [0.04, 0.38],
    [0.96, 0.38],
    [0.5, 0.46],
    [0.5, 0.9],
  ];
  const colSrc = [
    [0.85, 0.82, 0.7],
    [0.72, 0.7, 0.62],
    [0.72, 0.7, 0.62],
    [1.0, 0.98, 0.86],
    [0.92, 0.88, 0.76],
  ];
  const pos: number[] = [];
  const uvs: number[] = [];
  const cols: number[] = [];
  for (const [a, b, c] of tri) {
    for (const k of [a, b, c]) {
      pos.push(v[k][0], v[k][1], v[k][2]);
      uvs.push(uvSrc[k][0], uvSrc[k][1]);
      cols.push(colSrc[k][0], colSrc[k][1], colSrc[k][2]);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

/* ------------------------------------------------------------------ */
/* BUSH CLUSTER: several irregular leaf clumps instead of one blob      */
/* ------------------------------------------------------------------ */

export function makeBushClumpGeometry(seed = 303): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const parts: THREE.BufferGeometry[] = [];
  const blobs = 5;
  for (let i = 0; i < blobs; i++) {
    const g = new THREE.IcosahedronGeometry(1, i < 2 ? 1 : 0);
    displaceGeometryNoise(g, 0.17, 1.8, seed + i * 13, true);
    const s = i === 0 ? 0.72 + rng() * 0.18 : 0.4 + rng() * 0.36;
    g.scale(s * (0.95 + rng() * 0.35), s * (0.6 + rng() * 0.22), s * (0.95 + rng() * 0.35));
    g.rotateY(rng() * Math.PI * 2);
    g.rotateZ((rng() - 0.5) * 0.5);
    const a = (i / (blobs - 1)) * Math.PI * 2 + rng() * 0.5;
    const rr = i === 0 ? 0 : 0.42 + rng() * 0.2;
    g.translate(Math.cos(a) * rr, 0.34 + (i === 0 ? 0.1 : rng() * 0.3), Math.sin(a) * rr);
    parts.push(g);
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error('Bush geometry merge failed');
  merged.computeVertexNormals();
  merged.computeBoundingSphere();
  return merged;
}

/* ------------------------------------------------------------------ */
/* REED CLUMP: thin blades + cattail heads along the shore              */
/* ------------------------------------------------------------------ */

export function makeReedClumpGeometry(seed = 77, stems = 6): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const headParts: THREE.BufferGeometry[] = [];
  for (let s = 0; s < stems; s++) {
    const yaw = rng() * Math.PI * 2;
    const dx = Math.cos(yaw);
    const dz = Math.sin(yaw);
    const sx = -dz;
    const sz = dx;
    const h = 0.86 + rng() * 0.46;
    const lean = 0.07 + rng() * 0.22;
    const baseR = 0.04 + rng() * 0.12;
    const ox = dx * baseR;
    const oz = dz * baseR;
    const halfW = 0.011 + rng() * 0.007;
    const segs = 4;
    const rows: RibbonRow[] = [];
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const out = baseR + lean * t * t * h;
      const w = halfW * (1 - t * 0.72);
      rows.push({
        c: new THREE.Vector3(ox + dx * out, h * (t - 0.09 * t * t * t), oz + dz * out),
        s: new THREE.Vector3(sx * w, 0, sz * w),
      });
    }
    pushRibbon(pos, uv, idx, rows);
    // Two cattail seed heads per clump on the taller stems.
    if (s % 3 === 0) {
      const head = new THREE.CylinderGeometry(0.028, 0.028, 0.16, 6, 1, false);
      const leanOut = baseR + lean * 0.84 * h;
      head.translate(ox + dx * leanOut, h * 0.84, oz + dz * leanOut);
      head.rotateZ((rng() - 0.5) * 0.16);
      headParts.push(head);
    }
  }
  const ribbons = ribbonGeometry(pos, uv, idx);
  const parts: THREE.BufferGeometry[] = [ribbons];
  for (const h of headParts) {
    // Match the ribbon attribute set so the merge stays a single draw call.
    const n = h.attributes.position.count;
    if (!h.attributes.color) {
      const cols = new Float32Array(n * 3).fill(1);
      h.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    }
    parts.push(h);
  }
  const ribbonsColored = parts[0];
  const rc = ribbonsColored.attributes.position.count;
  ribbonsColored.setAttribute('color', new THREE.BufferAttribute(new Float32Array(rc * 3).fill(1), 3));
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error('Reed geometry merge failed');
  merged.computeVertexNormals();
  merged.computeBoundingSphere();
  return merged;
}

/* ------------------------------------------------------------------ */
/* WILDFLOWERS: slender stem with leaves and a layered bloom            */
/* ------------------------------------------------------------------ */

export function makeFlowerStemGeometry(seed = 21): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const segs = 5;
  const rows: RibbonRow[] = [];
  for (let j = 0; j <= segs; j++) {
    const t = j / segs;
    const w = 0.013 * (1 - t * 0.55);
    rows.push({
      c: new THREE.Vector3(Math.sin(t * Math.PI) * 0.035, t * 0.44, Math.sin(t * Math.PI * 2) * 0.018),
      s: new THREE.Vector3(w, 0, w * 0.4),
    });
  }
  pushRibbon(pos, uv, idx, rows);
  // Two small basal leaves.
  for (let l = 0; l < 2; l++) {
    const yaw = rng() * Math.PI * 2;
    const dx = Math.cos(yaw);
    const dz = Math.sin(yaw);
    const lr: RibbonRow[] = [];
    for (let j = 0; j <= 3; j++) {
      const t = j / 3;
      const rad = 0.02 + 0.16 * t;
      const w = 0.036 * Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.08));
      lr.push({
        c: new THREE.Vector3(dx * rad, 0.04 + 0.07 * t + l * 0.05, dz * rad),
        s: new THREE.Vector3(-dz * w, 0, dx * w),
      });
    }
    pushRibbon(pos, uv, idx, lr);
  }
  return ribbonGeometry(pos, uv, idx);
}

export function makeFlowerBloomGeometry(seed = 22): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const parts: THREE.BufferGeometry[] = [];
  const petals = 6;
  for (let layer = 0; layer < 2; layer++) {
    const n = layer === 0 ? petals : petals - 2;
    const len = layer === 0 ? 0.075 : 0.05;
    const tilt = layer === 0 ? 0.32 : 0.72;
    for (let p = 0; p < n; p++) {
      const a = (p / n) * Math.PI * 2 + layer * 0.5 + rng() * 0.08;
      const g = new THREE.PlaneGeometry(len, len * 0.72, 1, 1);
      // Shape the quad into a pointed petal.
      const pp = g.attributes.position as THREE.BufferAttribute;
      for (let k = 0; k < pp.count; k++) {
        const px = pp.getX(k);
        const py = pp.getY(k);
        const taper = 1 - Math.pow(Math.abs(py) / (len * 0.36), 1.2) * 0.55;
        pp.setXYZ(k, px, py * 0.8, px * (taper - 1) * 0.35);
      }
      g.rotateX(-tilt);
      g.translate(len * 0.48, 0.02 + layer * 0.015, 0);
      g.rotateY(a);
      g.translate(0, 0.42, 0);
      g.computeVertexNormals();
      // Merge as non-indexed geometry: the icosahedron heart has no index.
      const flat = g.toNonIndexed();
      g.dispose();
      parts.push(flat);
    }
  }
  const heart = new THREE.IcosahedronGeometry(0.032, 0);
  heart.scale(1, 0.6, 1);
  heart.translate(0, 0.45, 0);
  parts.push(heart.index ? heart.toNonIndexed() : heart);
  if (parts[parts.length - 1] !== heart) heart.dispose();
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error('Flower bloom merge failed');
  merged.computeBoundingSphere();
  return merged;
}

/* ------------------------------------------------------------------ */
/* MUSHROOM CLUSTER: glowing caps with pale stems, vertex-coloured      */
/* ------------------------------------------------------------------ */

export function makeMushroomClusterGeometry(seed = 61, count = 4): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const capR = 0.085 + rng() * 0.075;
    const stemH = 0.12 + rng() * 0.16;
    const a = rng() * Math.PI * 2;
    const rr = i === 0 ? 0 : 0.1 + rng() * 0.16;
    const ox = Math.cos(a) * rr;
    const oz = Math.sin(a) * rr;

    const stem = new THREE.CylinderGeometry(capR * 0.28, capR * 0.42, stemH, 7, 2);
    stem.translate(ox, stemH / 2, oz);
    paintGeometry(stem, 0.5, 0.6, 0.56);
    parts.push(stem);

    const cap = new THREE.SphereGeometry(capR, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.54);
    cap.scale(1, 0.62, 1);
    cap.translate(ox, stemH + capR * 0.08, oz);
    paintGeometry(cap, 0.52 + rng() * 0.14, 0.82, 0.78);
    parts.push(cap);
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error('Mushroom merge failed');
  merged.computeBoundingSphere();
  return merged;
}

/* ------------------------------------------------------------------ */
/* FALLEN LOG: noise-displaced trunk with two broken boughs             */
/* ------------------------------------------------------------------ */

export function makeLogGeometry(seed = 91): THREE.BufferGeometry {
  const main = new THREE.CylinderGeometry(0.3, 0.38, 3.2, 12, 6, false);
  main.rotateZ(Math.PI / 2);
  displaceGeometryNoise(main, 0.075, 2.2, seed, false);

  const stubA = new THREE.CylinderGeometry(0.07, 0.13, 0.85, 7, 2);
  stubA.rotateZ(-0.75);
  stubA.translate(-0.55, 0.42, 0.14);
  const stubB = new THREE.CylinderGeometry(0.06, 0.11, 0.7, 7, 2);
  stubB.rotateX(0.7);
  stubB.rotateZ(0.45);
  stubB.translate(0.72, 0.36, -0.22);

  const merged = mergeGeometries([main, stubA, stubB], false);
  main.dispose();
  stubA.dispose();
  stubB.dispose();
  if (!merged) throw new Error('Log geometry merge failed');
  merged.computeVertexNormals();
  merged.computeBoundingSphere();
  return merged;
}

/* ------------------------------------------------------------------ */
/* STONES, RUBBLE                                                        */
/* ------------------------------------------------------------------ */

export function makeShoreStoneGeometry(seed = 71): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1, 2);
  displaceGeometryNoise(geo, 0.26, 1.55, seed, true);
  geo.scale(1.08, 0.56, 0.92);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

export function makeRubbleGeometry(seed = 881): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(0.72, 0.36, 0.5, 3, 2, 2);
  displaceGeometryNoise(geo, 0.07, 2.6, seed, true);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/* ------------------------------------------------------------------ */
/* WIND LEAF: pointed oval instead of a square card                     */
/* ------------------------------------------------------------------ */

export function makeWindLeafGeometry(): THREE.BufferGeometry {
  const geo = new THREE.CircleGeometry(0.085, 6);
  geo.scale(0.68, 1.65, 1);
  geo.computeVertexNormals();
  return geo;
}

/** Small helper: paint cap edges darker on mushroom geometry clones. */
export function darkerVertexColor(geo: THREE.BufferGeometry, mul: number): void {
  const col = geo.attributes.color as THREE.BufferAttribute | undefined;
  if (!col) return;
  for (let i = 0; i < col.count; i++) {
    col.setXYZ(i, col.getX(i) * mul, col.getY(i) * mul, col.getZ(i) * mul);
  }
  col.needsUpdate = true;
}
