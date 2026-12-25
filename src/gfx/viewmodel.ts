import * as THREE from 'three';
import { makeGlowTexture } from '../textures';

/**
 * First-person handheld flashlight and gloved hand.
 *
 * Attached to the camera, lit by the scene's PBR environment and fire lights.
 * Swings with walk bob, breathing and look lag. Excluded from the SSAO/Bokeh
 * depth pre-passes (userData.noPostDepth) so the close-up hand stays sharp.
 */

export interface ViewModelPose {
  visible: boolean;
  yaw: number;
  pitch: number;
  bobPhase: number;
  bobAmp: number;
  sprint: boolean;
  flashOn: boolean;
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class ViewModel {
  readonly root = new THREE.Group();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly rig = new THREE.Group();
  private readonly lensMat: THREE.MeshStandardMaterial;
  private readonly glowMat: THREE.SpriteMaterial;
  private readonly switchMat: THREE.MeshStandardMaterial;

  private prevYaw: number | null = null;
  private prevPitch = 0;
  private lagYaw = 0;
  private lagPitch = 0;
  private glow = 0;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
    this.root.name = 'first-person-viewmodel';
    this.root.position.set(0.215, -0.152, -0.5);
    this.root.scale.setScalar(0.92);
    camera.add(this.root);
    this.root.add(this.rig);
    // More side-on than before so the barrel, grip and gloved fingers read
    // clearly instead of looking down the end of a tube.
    this.rig.rotation.set(0.09, 0.3, -0.32);

    const metal = new THREE.MeshStandardMaterial({
      color: 0x2c353c,
      metalness: 0.88,
      roughness: 0.32,
      emissive: 0x18242e,
      emissiveIntensity: 1.0,
      envMapIntensity: 2.6,
    });
    const metalDark = new THREE.MeshStandardMaterial({
      color: 0x12181c,
      metalness: 0.74,
      roughness: 0.44,
      emissive: 0x06090b,
      emissiveIntensity: 0.9,
      envMapIntensity: 1.2,
    });
    const steel = new THREE.MeshStandardMaterial({
      color: 0x77848c,
      metalness: 0.92,
      roughness: 0.24,
      emissive: 0x18222a,
      emissiveIntensity: 0.95,
      envMapIntensity: 2.0,
    });
    const rubber = new THREE.MeshStandardMaterial({
      color: 0x121518,
      roughness: 0.88,
      metalness: 0.05,
      emissive: 0x040506,
      emissiveIntensity: 0.7,
    });
    const glove = new THREE.MeshStandardMaterial({
      color: 0x5c4633,
      roughness: 0.56,
      metalness: 0.02,
      emissive: 0x332316,
      emissiveIntensity: 1.0,
      envMapIntensity: 2.1,
    });
    const gloveDark = new THREE.MeshStandardMaterial({
      color: 0x2c2118,
      roughness: 0.72,
      metalness: 0.02,
      emissive: 0x18110c,
      emissiveIntensity: 0.95,
      envMapIntensity: 1.6,
    });
    const sleeve = new THREE.MeshStandardMaterial({
      color: 0x2c4035,
      roughness: 0.96,
      metalness: 0.0,
      emissive: 0x111b15,
      emissiveIntensity: 1.0,
      envMapIntensity: 0.9,
    });
    const strap = new THREE.MeshStandardMaterial({
      color: 0x1a130e,
      roughness: 0.82,
      metalness: 0.05,
      emissive: 0x070504,
      emissiveIntensity: 0.85,
    });

    this.lensMat = new THREE.MeshStandardMaterial({
      color: 0x1b242c,
      roughness: 0.12,
      metalness: 0.1,
      emissive: 0xd8ecff,
      emissiveIntensity: 0.02,
      envMapIntensity: 1.5,
    });
    this.switchMat = new THREE.MeshStandardMaterial({
      color: 0x7a2a16,
      roughness: 0.5,
      metalness: 0.2,
      emissive: 0xff5a1f,
      emissiveIntensity: 0.25,
    });

    const fl = new THREE.Group();
    this.rig.add(fl);

    const addCyl = (
      parent: THREE.Object3D,
      rTop: number,
      rBot: number,
      len: number,
      z: number,
      mat: THREE.Material,
      seg = 24,
      open = false,
    ): THREE.Mesh => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, seg, 1, open), mat);
      m.rotation.x = Math.PI / 2;
      m.position.z = z;
      parent.add(m);
      return m;
    };
    const addRing = (
      parent: THREE.Object3D,
      radius: number,
      tube: number,
      z: number,
      mat: THREE.Material,
      arc = Math.PI * 2,
      y = 0,
      x = 0,
    ): THREE.Mesh => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 26, arc), mat);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };
    const addCapsule = (
      parent: THREE.Object3D,
      radius: number,
      length: number,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      rx = 0,
      ry = 0,
      rz = 0,
      sx = 1,
      sy = 1,
      sz = 1,
    ): THREE.Mesh => {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 5, 14), mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      m.scale.set(sx, sy, sz);
      parent.add(m);
      return m;
    };
    const addLimb = (parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, r1: number, r2: number, mat: THREE.Material): THREE.Mesh => {
      const dir = b.clone().sub(a);
      const len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 18, 1, false), mat);
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(Y_AXIS, dir.normalize());
      parent.add(m);
      return m;
    };

    // --- Flashlight body ---------------------------------------------------
    addCyl(fl, 0.0355, 0.0335, 0.185, 0.022, metal, 28); // main barrel
    addCyl(fl, 0.0335, 0.0315, 0.03, 0.128, metalDark, 24); // tail cap
    addRing(fl, 0.0352, 0.0042, 0.111, metalDark); // tail seam
    addRing(fl, 0.0368, 0.0036, -0.028, metalDark); // neck seam
    // Rubber grip sleeve with raised knurl rings
    addCyl(fl, 0.0362, 0.0362, 0.09, 0.036, rubber, 24, true);
    for (let i = 0; i < 7; i++) {
      addRing(fl, 0.0368, 0.0026, 0.0 + i * 0.012, metalDark);
    }
    // Flared head with machined cooling fins and steel bezel
    addCyl(fl, 0.037, 0.058, 0.09, -0.116, metal, 32);
    for (let i = 0; i < 3; i++) {
      addRing(fl, 0.047 + i * 0.0036, 0.0034, -0.098 - i * 0.02, metalDark);
    }
    addCyl(fl, 0.061, 0.061, 0.024, -0.169, steel, 32);
    addRing(fl, 0.0615, 0.0042, -0.158, steel);
    addRing(fl, 0.0585, 0.003, -0.181, steel);
    // Reflector cup and lens
    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.054, 0.03, 0.03, 28, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x9aa8b4,
        metalness: 1.0,
        roughness: 0.12,
        side: THREE.BackSide,
        envMapIntensity: 1.6,
        emissive: 0x28323a,
        emissiveIntensity: 0.5,
      }),
    );
    cup.rotation.x = Math.PI / 2;
    cup.position.z = -0.166;
    fl.add(cup);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.047, 32), this.lensMat);
    lens.rotation.y = Math.PI;
    lens.position.z = -0.1815;
    fl.add(lens);
    // Crenellated strike bezel teeth
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.26;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.017, 0.014, 0.014), steel);
      tooth.position.set(Math.cos(a) * 0.052, Math.sin(a) * 0.052, -0.184);
      tooth.rotation.z = a + Math.PI / 2;
      fl.add(tooth);
    }
    // Side switch and tail lanyard
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.04), this.switchMat);
    sw.position.set(0, 0.0395, 0.07);
    fl.add(sw);
    const lanyard = addRing(fl, 0.018, 0.0042, 0.148, metalDark);
    lanyard.position.y = -0.029;
    lanyard.rotation.x = 0.35;
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.006, 0.07), steel);
    clip.position.set(-0.037, 0.004, 0.035);
    fl.add(clip);

    // --- Gloved hand and forearm -----------------------------------------
    const hand = new THREE.Group();
    this.rig.add(hand);
    // Palm cupping the underside of the barrel
    addCapsule(hand, 0.044, 0.062, glove, 0.01, -0.058, 0.016, Math.PI / 2, 0, 0, 1.0, 1.0, 0.82);
    // Heel of the hand and back of the palm
    const heel = new THREE.Mesh(new THREE.SphereGeometry(0.052, 18, 14), glove);
    heel.position.set(0.036, -0.034, 0.058);
    heel.scale.set(0.95, 0.95, 1.3);
    hand.add(heel);
    // Four fingers wrapped over the barrel, each with two padded knuckle segments
    const fingerZ = [-0.034, -0.005, 0.025, 0.054];
    const fingerTube = [0.0132, 0.0142, 0.0135, 0.0118];
    for (let i = 0; i < 4; i++) {
      const f = addRing(hand, 0.0478 + (i === 1 ? 0.001 : 0), fingerTube[i], fingerZ[i], i % 2 === 0 ? glove : gloveDark, Math.PI * 1.16);
      f.rotation.z = -0.34;
      f.position.y = 0.003;
      // knuckle seam
      const seam = addRing(hand, 0.0485 + (i === 1 ? 0.001 : 0), fingerTube[i] * 0.36, fingerZ[i] + fingerTube[i] * 1.05, gloveDark, Math.PI * 0.5);
      seam.rotation.z = 0.52;
      seam.position.y = 0.003;
      // fingertip pad curling under the left side
      addCapsule(hand, fingerTube[i] * 0.94, fingerTube[i] * 1.4, glove, -0.049, -0.002 - i * 0.002, fingerZ[i] - 0.002, 0.2, 0, 0.3);
    }
    // Thumb resting along the near side of the barrel
    addCapsule(hand, 0.0152, 0.05, glove, 0.052, -0.02, 0.0, 1.28, 0.1, 0.38);
    addCapsule(hand, 0.0132, 0.024, gloveDark, 0.046, -0.002, -0.045, 1.16, 0.1, 0.34);
    // Wrist strap and metal buckle
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.064, 0.06, 22), sleeve);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0.024, -0.078, 0.132);
    hand.add(cuff);
    const cuffStrap = addRing(hand, 0.062, 0.0075, 0.116, strap);
    cuffStrap.position.set(0.02, -0.072, 0.116);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.018, 0.03), steel);
    buckle.position.set(0.022, -0.014, 0.112);
    buckle.rotation.x = 0.12;
    hand.add(buckle);
    // Forearm sleeve running back toward the lower-right corner of the screen
    addLimb(hand, new THREE.Vector3(0.026, -0.083, 0.145), new THREE.Vector3(0.15, -0.3, 0.4), 0.062, 0.086, sleeve);
    // Raised sleeve fold lines
    for (let i = 0; i < 3; i++) {
      const t = 0.22 + i * 0.2;
      const fold = addRing(hand, 0.066 + i * 0.007, 0.006, 0, sleeve);
      fold.position.set(0.026 + (0.124 * t), -0.083 - (0.217 * t), 0.145 + (0.255 * t));
      fold.rotation.set(Math.PI / 2 + 0.7, 0, 0.52);
    }

    // --- Lens glow sprite --------------------------------------------------
    this.glowMat = new THREE.SpriteMaterial({
      map: makeGlowTexture(),
      color: 0xd6e9ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      fog: false,
    });
    const glowSprite = new THREE.Sprite(this.glowMat);
    glowSprite.position.set(0, 0, -0.205);
    glowSprite.scale.set(0.2, 0.2, 1);
    glowSprite.renderOrder = 6;
    fl.add(glowSprite);

    // The view model must not cast shadows or pollute depth/AO pre-passes.
    this.root.traverse((o) => {
      o.userData.noPostDepth = true;
      o.castShadow = false;
      o.receiveShadow = false;
      o.frustumCulled = false;
    });
  }

  update(dt: number, time: number, pose: ViewModelPose): void {
    const prevYaw = this.prevYaw ?? pose.yaw;
    const dyaw = wrapAngle(pose.yaw - prevYaw);
    const dpitch = pose.pitch - this.prevPitch;
    this.prevYaw = pose.yaw;
    this.prevPitch = pose.pitch;

    const k = Math.min(1, dt * 11);
    this.lagYaw += (THREE.MathUtils.clamp(dyaw, -0.16, 0.16) - this.lagYaw) * k;
    this.lagPitch += (THREE.MathUtils.clamp(dpitch, -0.12, 0.12) - this.lagPitch) * k;

    this.root.visible = pose.visible;
    const targetGlow = pose.flashOn ? 1 : 0;
    this.glow += (targetGlow - this.glow) * Math.min(1, dt * 18);

    if (!pose.visible) return;

    const sprintLower = pose.sprint ? -0.022 : 0;
    const idleX = Math.sin(time * 1.15) * 0.0032;
    const idleY = Math.sin(time * 1.65 + 0.6) * 0.0042;
    const bobX = Math.sin(pose.bobPhase) * 0.0125 * pose.bobAmp;
    const bobY = -Math.abs(Math.sin(pose.bobPhase)) * 0.0145 * pose.bobAmp + Math.sin(pose.bobPhase * 2) * 0.0035 * pose.bobAmp;
    const breatheRoll = Math.sin(time * 0.9) * 0.008;

    // Shift the hand outward on wide screens so it stays in the lower-right
    // corner instead of drifting toward the centre of the view.
    const aspectK = THREE.MathUtils.clamp(this.camera.aspect / 0.9, 0.85, 1.55);
    const baseX = 0.215 * aspectK;
    this.root.position.set(
      baseX + idleX + bobX - this.lagYaw * 0.42,
      -0.152 + idleY + bobY + sprintLower + this.lagPitch * 0.26,
      -0.5 + (pose.sprint ? 0.022 : 0) + Math.abs(this.lagYaw) * 0.05,
    );
    this.root.rotation.set(
      0.09 + this.lagPitch * 0.65 - Math.abs(Math.sin(pose.bobPhase)) * 0.012 * pose.bobAmp,
      0.3 - this.lagYaw * 1.15 + Math.sin(pose.bobPhase) * 0.018 * pose.bobAmp,
      -0.32 - this.lagYaw * 0.75 + breatheRoll + Math.sin(pose.bobPhase) * 0.014 * pose.bobAmp,
    );

    // Lens and switch light up when the torch is on.
    const flicker = 1 + Math.sin(time * 13.1) * 0.025;
    this.lensMat.emissiveIntensity = 0.02 + this.glow * 2.65 * flicker;
    this.lensMat.color.setRGB(0.105 + this.glow * 0.62, 0.14 + this.glow * 0.72, 0.17 + this.glow * 0.78);
    this.glowMat.opacity = this.glow * (0.24 + 0.03 * Math.sin(time * 9.7));
    this.switchMat.emissiveIntensity = 0.25 + this.glow * 2.2;
  }

  get isBuilt(): boolean {
    return this.root.children.length > 0;
  }
}
