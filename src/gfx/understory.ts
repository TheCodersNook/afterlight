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
/* PINE BOUGH TIER: fluted, drooping skirt for the main forest          */
/* ------------------------------------------------------------------ */

export function makePineTierGeometry(): THREE.BufferGeometry {
  // Indexed geometry so smooth vertex normals give soft, ruffled boughs.
  const geo = new THREE.ConeGeometry(1, 1, 24, 5, true);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const weight = 1 - (y + 0.5); // 0 at apex, 1 at skirt
    if (r > 0.0001) {
      const theta = Math.atan2(z, x);
      // Seven drooping bough tips per tier give a scalloped pine silhouette.
      const bough = Math.sin(theta * 7 + 0.6) * 0.5 + 0.5;
      const sub = Math.sin(theta * 13 - 0.4) * 0.5 + 0.5;
      const radial = 1 + weight * (0.52 * (bough - 0.5) + 0.16 * (sub - 0.5) + 0.08 * Math.sin(theta * 3 + 1.9));
      x *= radial;
      z *= radial;
      y -= weight * weight * (0.07 + 0.2 * bough) + weight * 0.04 * Math.sin(theta * 13 + 1.7);
      // Slight spiral twist breaks the perfectly radial silhouette.
      const twist = weight * 0.12;
      const nx = x * Math.cos(twist) - z * Math.sin(twist);
      const nz = x * Math.sin(twist) + z * Math.cos(twist);
      x = nx;
      z = nz;
    }
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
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
