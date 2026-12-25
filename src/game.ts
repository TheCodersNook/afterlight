import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SSAOPass } from 'three/examples/jsm/postprocessing/SSAOPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { GraphicsFx } from './gfx/environment';
import { ColorGradeShader } from './gfx/post';
import { ViewModel } from './gfx/viewmodel';
import {
  BUILD_BY_ID,
  BUILD_ITEMS,
  CLUES,
  INVENTORY_META,
  NODE_LABEL,
  CORE_LABEL,
  EYE_HEIGHT,
  LANDMARKS,
  NIGHT_DURATION,
  RADIO,
  RESOURCE_YIELD,
  START_INVENTORY,
  WORLD_RADIUS,
  getNightMeta,
  type RadioLine,
} from './data';
import type {
  BuildType,
  ClueId,
  CoreId,
  EndingId,
  GameState,
  Inventory,
  PlacedBuild,
  ResourceKey,
  Settings,
} from './types';
import { clamp, dist2D, mulberry32, normalizeAngle } from './noise';
import { World, type HollowUpdateResult, type ResourceNode } from './world';
import { RELAY_FLOOR_Y, RELAY_ORIGIN, RELAY_ROOM } from './structures';
import { UI, type HudView } from './ui';
import { AudioEngine } from './audio';

const SAVE_KEY = 'afterlight_save_v1';
const SETTINGS_KEY = 'afterlight_settings_v1';
const PULSE_COOLDOWN = 10;
const LOOK_BASE = 0.0022;

function BUILD_ITEM_AT(index: number) {
  return BUILD_ITEMS[index];
}

interface Interaction {
  kind: 'node' | 'core' | 'note' | 'bunker' | 'terminal' | 'rest';
  label: string;
  x: number;
  z: number;
  node?: ResourceNode;
  action: () => void;
}

interface QueuedRadio {
  speaker: string;
  text: string;
  duration: number;
}

function defaultSettings(): Settings {
  return { sensitivity: 1, volume: 0.75, muted: false };
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings();
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return {
      sensitivity: clamp(Number(parsed.sensitivity ?? 1), 0.4, 2),
      volume: clamp(Number(parsed.volume ?? 0.75), 0, 1),
      muted: Boolean(parsed.muted ?? false),
    };
  } catch {
    return defaultSettings();
  }
}

function persistSettings(settings: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage may be unavailable; the game still runs.
  }
}

function freshState(settings: Settings): GameState {
  return {
    version: 1,
    night: 1,
    timeLeft: NIGHT_DURATION,
    inv: { ...START_INVENTORY },
    hp: 100,
    warmth: 100,
    hunger: 100,
    resolve: 100,
    cores: { alpha: false, beta: false, gamma: false },
    clues: ['arrival'],
    builds: [],
    pathMemory: {},
    memory: { steps: 0, distance: 0, buildsPlaced: 0, nightsSurvived: 0, pulseCount: 0 },
    inRelay: false,
    completed: null,
    flashlightOn: true,
    settings: { ...settings },
    savedAt: Date.now(),
    player: { x: 0, z: 5.5, yaw: 0, pitch: 0 },
  };
}

function loadSave(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || parsed.version !== 1) return null;
    const base = freshState(defaultSettings());
    const inv: Inventory = { ...base.inv, ...(parsed.inv ?? {}) };
    const state: GameState = {
      ...base,
      ...parsed,
      inv,
      cores: { ...base.cores, ...(parsed.cores ?? {}) },
      memory: { ...base.memory, ...(parsed.memory ?? {}) },
      clues: Array.isArray(parsed.clues) ? parsed.clues : ['arrival'],
      builds: Array.isArray(parsed.builds) ? parsed.builds : [],
      pathMemory: parsed.pathMemory && typeof parsed.pathMemory === 'object' ? parsed.pathMemory : {},
      player: { ...base.player, ...(parsed.player ?? {}) },
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
    };
    if (typeof state.night !== 'number' || state.night < 1) state.night = 1;
    if (typeof state.timeLeft !== 'number' || state.timeLeft <= 0) state.timeLeft = NIGHT_DURATION;
    return state;
  } catch {
    return null;
  }
}

function radToDeg(r: number): number {
  return (r * 180) / Math.PI;
}

export class Game {
  readonly canvas: HTMLCanvasElement;
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly composer: EffectComposer;
  readonly bloom: UnrealBloomPass;
  readonly ssao: SSAOPass;
  readonly bokeh: BokehPass;
  readonly colorGrade: ShaderPass;
  readonly fx: GraphicsFx;
  readonly world: World;
  readonly ui: UI;
  readonly audio = new AudioEngine();

  state: GameState;
  settings: Settings;
  mode: 'title' | 'playing' = 'title';
  private hasSave = false;
  private savedCompleted: EndingId | null = null;

  private elapsed = 0;
  private lastFrame = performance.now();
  private keys = new Set<string>();

  // Player
  private player = { x: 0, z: 5.5 };
  private yaw = 0;
  private pitch = 0;
  private velX = 0;
  private velZ = 0;
  private viewModel!: ViewModel;
  private bobPhase = 0;
  private bobAmp = 0;
  private fovCurrent = 52;
  private stepTimer = 0;
  private pathTimer = 0;
  private saveTimer = 15;
  private hudTimer = 0;
  private radioTimer = 0;
  private pulseCooldown = 0;
  private currentDanger = 0;
  private shake = 0;
  private warnAt: Record<string, number> = {};

  // Flow
  private transitioning = false;
  private busyFade = false;
  private dead = false;
  private endingOpen = false;
  private noteContext = { fromJournal: false };
  private suppressUnlock = false;
  private pointerLocked = false;
  private dragging = false;
  private lockWarnShown = false;

  // Building
  private buildMode: BuildType | null = null;
  private ghostValid = false;
  private buildMsg = '';
  private ghostX = 0;
  private ghostY = 0;
  private ghostZ = 0;
  private ghostRy = 0;
  private nextBuildId = 1;
  private shelterNotified = false;
  private deniedAt = 0;

  // Interaction
  private interaction: Interaction | null = null;

  // Radio queue
  private radioQueue: QueuedRadio[] = [];
  private radioBusy = false;

  // Runtime
  private hudView!: HudView;
  private frameHandle = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.settings = loadSettings();
    this.state = freshState(this.settings);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    const pr = Math.min(window.devicePixelRatio || 1, 1.6);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.06, 260);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    this.world = new World(this.scene);
    this.world.attachFlashlight(this.camera);
    this.world.setFlashlight(false, false, false);

    // Procedural rendering layer: weathered PBR, pond refraction + caustics,
    // fractal trees, boulders, ruins, wind particles, volumetric shafts,
    // image-based GI probe and bounce lights.
    this.fx = new GraphicsFx(this.scene, this.camera, this.renderer, this.world);
    this.viewModel = new ViewModel(this.camera);

    // Post-processing chain: HDR MSAA -> SSAO -> bloom -> depth of field ->
    // tone map/sRGB -> display-space colour grading.
    const rt = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: 4,
    });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.composer.addPass(new RenderPass(this.scene, this.camera));

    this.ssao = new SSAOPass(this.scene, this.camera, window.innerWidth, window.innerHeight);
    this.ssao.kernelRadius = 10;
    this.ssao.minDistance = 0.002;
    this.ssao.maxDistance = 0.085;
    this.ssao.output = SSAOPass.OUTPUT.Default;
    this.composer.addPass(this.ssao);

    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.42, 0.5, 0.76);
    this.composer.addPass(this.bloom);

    this.bokeh = new BokehPass(this.scene, this.camera, {
      focus: 8,
      aperture: 0.0003,
      maxblur: 0.005,
    });
    this.composer.addPass(this.bokeh);

    this.composer.addPass(new OutputPass());

    this.colorGrade = new ShaderPass(ColorGradeShader);
    this.composer.addPass(this.colorGrade);

    // Transparent light volumes (flashlight cone, moon shafts), water and
    // glowing sprites must not write into the SSAO normal/depth or Bokeh depth
    // buffers. Otherwise they leave dark, view-locked silhouettes on screen.
    this.maskTransparentInDepthPass(this.ssao);
    this.maskTransparentInDepthPass(this.bokeh);

    this.ui = new UI({
      onStartNew: () => this.handleStartNew(),
      onContinue: () => this.handleContinue(),
      onOpenManual: () => {
        void this.audio.init();
        this.audio.click();
        this.ui.openManual();
      },
      onToggleSound: () => this.handleToggleSound(),
      onSelectBuild: (type) => this.handleSelectBuild(type),
      onCancelModal: () => this.handleCancelModal(),
      onResume: () => this.handleResume(),
      onReturnTitle: () => this.handleReturnTitle(),
      onConfirmRest: () => this.handleConfirmRest(),
      onChooseEnding: (ending) => this.handleChooseEnding(ending),
      onRespawn: () => this.handleRespawn(),
      onPlayAgain: () => this.handlePlayAgain(),
      onSettingsChange: (s) => this.handleSettingsChange(s),
      onClueOpen: (id) => this.handleClueOpen(id),
      onConfirmNewGame: () => this.handleConfirmNewGame(),
    });

    this.hudView = {
      night: 1,
      timeLeft: NIGHT_DURATION,
      objective: '',
      objectiveDetail: '',
      targetLabel: '',
      targetDist: null,
      hp: 100,
      warmth: 100,
      hunger: 100,
      resolve: 100,
      inv: { ...START_INVENTORY },
      imitation: 0,
      cores: { alpha: false, beta: false, gamma: false },
      prompt: null,
      buildMode: null,
      ghostValid: true,
      buildMsg: '',
      pulseCooldown: 0,
      danger: 0,
      cold: 0,
      yawDeg: 0,
      targetRel: null,
      targetDistCompass: null,
      homeRel: null,
      homeDist: 0,
      inRelay: false,
    };

    this.bindEvents();
    this.bootTitle();
    this.installDebug();
    this.lastFrame = performance.now();
    this.loop();
  }

  /* ------------------------------------------------------------------ */
  /* BOOT AND INPUT                                                      */
  /* ------------------------------------------------------------------ */

  private bindEvents(): void {
    window.addEventListener('resize', () => this.handleResize());
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.dragging = false;
    });

    document.addEventListener('pointerlockchange', () => this.onPointerLockChange());
    document.addEventListener('pointerlockerror', () => this.onPointerLockUnavailable());

    window.addEventListener('mousemove', (e) => {
      if (!this.simRunning) return;
      if (document.pointerLockElement === this.canvas) {
        this.applyLook(e.movementX || 0, e.movementY || 0);
      } else if (this.dragging && !this.buildMode) {
        this.applyLook(e.movementX || 0, e.movementY || 0);
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.simRunning) return;
      if (e.button === 0) {
        if (this.buildMode) {
          this.tryPlaceBuild();
        } else if (document.pointerLockElement !== this.canvas) {
          this.dragging = true;
          this.requestPointerLock();
        }
      } else if (e.button === 2) {
        if (this.buildMode) this.cancelBuildMode();
      }
    });
    window.addEventListener('mouseup', () => {
      this.dragging = false;
    });
  }

  /**
   * Hide transparent helper geometry only while a depth/normal pre-pass runs.
   * The main beauty pass still renders every effect.
   */
  private maskTransparentInDepthPass(pass: SSAOPass | BokehPass): void {
    const target = pass as unknown as { render: (...args: unknown[]) => void };
    const original = target.render.bind(pass);
    const scene = this.scene;
    target.render = (...args: unknown[]) => {
      const hidden: THREE.Object3D[] = [];
      scene.traverse((obj) => {
        if (!obj.visible) return;
        const mesh = obj as THREE.Mesh;
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        const mats = Array.isArray(mat) ? mat : mat ? [mat] : [];
        const transparent = mats.some((m) => m.transparent);
        if ((mesh.isMesh && transparent) || obj.userData.noPostDepth === true) {
          hidden.push(obj);
        }
      });
      for (const o of hidden) o.visible = false;
      try {
        original(...args);
      } finally {
        for (const o of hidden) o.visible = true;
      }
    };
  }

  private handleResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    this.composer.setSize(w, h);
    this.bloom.setSize(w, h);
  }

  private applyLook(dx: number, dy: number): void {
    const sens = this.state.settings.sensitivity;
    const mx = clamp(dx, -120, 120);
    const my = clamp(dy, -120, 120);
    this.yaw -= mx * LOOK_BASE * sens;
    this.pitch -= my * LOOK_BASE * sens;
    if (this.yaw > Math.PI) this.yaw -= Math.PI * 2;
    if (this.yaw < -Math.PI) this.yaw += Math.PI * 2;
    this.pitch = clamp(this.pitch, -1.32, 1.32);
  }

  private onPointerLockChange(): void {
    const locked = document.pointerLockElement === this.canvas;
    this.pointerLocked = locked;
    if (locked) {
      this.suppressUnlock = false;
      return;
    }
    if (this.suppressUnlock) {
      this.suppressUnlock = false;
      return;
    }
    if (this.mode === 'playing' && !this.ui.modal && !this.transitioning && !this.endingOpen && !this.dead && !this.busyFade) {
      this.openPause('The forest waits. It is patient.');
    }
  }

  private onPointerLockUnavailable(): void {
    if (this.lockWarnShown) return;
    this.lockWarnShown = true;
    if (this.mode === 'playing') {
      this.ui.toast('Mouse capture is unavailable. Drag to look, or click the world to try again.', 'info', 4200);
    }
  }

  private requestPointerLock(): void {
    if (document.pointerLockElement === this.canvas) return;
    try {
      const res = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (res && typeof res.catch === 'function') {
        res.catch(() => this.onPointerLockUnavailable());
      }
    } catch {
      this.onPointerLockUnavailable();
    }
  }

  private releasePointerForModal(): void {
    this.keys.clear();
    if (document.pointerLockElement === this.canvas) {
      this.suppressUnlock = true;
      document.exitPointerLock();
    }
  }

  private get simRunning(): boolean {
    return this.mode === 'playing' && !this.ui.modal && !this.transitioning && !this.busyFade && !this.dead && !this.endingOpen;
  }

  private onKeyDown(e: KeyboardEvent): void {
    // Build menu keyboard shortcuts work while the workbench is open.
    if (this.ui.modal === 'build') {
      if (e.code === 'KeyB' || e.code === 'Tab') {
        e.preventDefault();
        this.ui.closeModal();
        this.handleResume();
        return;
      }
      const digit = /^Digit([1-9])$/.exec(e.code);
      if (digit) {
        const idx = Number(digit[1]) - 1;
        const item = BUILD_ITEM_AT(idx);
        if (item && this.canAfford(item.id)) {
          this.handleSelectBuild(item.id);
        } else {
          this.audio.deny();
        }
      }
      return;
    }
    if (this.ui.modal === 'journal') {
      if (e.code === 'Tab' || e.code === 'KeyJ') {
        e.preventDefault();
        this.handleCancelModal();
      }
      return;
    }
    if (this.ui.modal) return;
    if (this.mode !== 'playing' || this.transitioning || this.dead || this.endingOpen) return;

    switch (e.code) {
      case 'KeyW':
      case 'KeyA':
      case 'KeyS':
      case 'KeyD':
      case 'ShiftLeft':
      case 'ShiftRight':
      case 'ArrowLeft':
      case 'ArrowRight':
      case 'ArrowUp':
      case 'ArrowDown':
        this.keys.add(e.code);
        if (e.code.startsWith('Arrow')) e.preventDefault();
        break;
      case 'KeyE':
        if (!e.repeat) this.handleInteract();
        break;
      case 'KeyF':
        if (!e.repeat) this.toggleFlashlight();
        break;
      case 'KeyB':
        if (!e.repeat) this.openBuildWorkbench();
        break;
      case 'Tab':
      case 'KeyJ':
        e.preventDefault();
        if (!e.repeat) this.openJournal();
        break;
      case 'KeyR':
        if (!e.repeat) this.doRadioPulse();
        break;
      case 'KeyG':
        if (!e.repeat) this.eatRation();
        break;
      case 'Escape':
        if (!document.pointerLockElement) this.openPause('The forest waits. It is patient.');
        break;
      default:
        break;
    }
  }

  private onKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.code);
  }

  /* ------------------------------------------------------------------ */
  /* TITLE AND SESSION FLOW                                              */
  /* ------------------------------------------------------------------ */

  private bootTitle(): void {
    const saved = loadSave();
    this.hasSave = saved !== null;
    this.savedCompleted = saved?.completed ?? null;
    this.mode = 'title';
    this.ui.setTitle(this.hasSave, this.savedCompleted !== null, this.settings.muted);
    this.world.setFlashlight(false, false, false);
    this.camera.fov = 52;
    this.camera.updateProjectionMatrix();
    void this.ui.fadeTo(false, 950);
  }

  private handleStartNew(): void {
    void this.audio.init().then(() => this.audio.setVolume(this.settings.volume, this.settings.muted));
    this.audio.click();
    if (this.hasSave || this.savedCompleted) {
      this.ui.openNewConfirm();
      return;
    }
    this.startFresh();
  }

  private handleConfirmNewGame(): void {
    void this.audio.init().then(() => this.audio.setVolume(this.settings.volume, this.settings.muted));
    this.audio.click();
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      // ignore
    }
    this.hasSave = false;
    this.savedCompleted = null;
    this.startFresh();
  }

  private startFresh(): void {
    this.state = freshState(this.settings);
    this.settings = { ...this.settings };
    this.state.settings = { ...this.settings };
    this.beginSession(true);
  }

  private handleContinue(): void {
    void this.audio.init().then(() => this.audio.setVolume(this.settings.volume, this.settings.muted));
    this.audio.click();
    const loaded = loadSave();
    if (!loaded) {
      this.startFresh();
      return;
    }
    // Keep the latest local settings; the save's own copy is a fallback.
    loaded.settings = { ...this.settings };
    this.state = loaded;
    this.hasSave = true;
    this.beginSession(false);
  }

  private beginSession(fresh: boolean): void {
    this.ui.closeEnding();
    this.ui.closeModal();
    this.mode = 'playing';
    this.endingOpen = false;
    this.dead = false;
    this.transitioning = false;
    this.busyFade = false;
    this.noteContext.fromJournal = false;
    this.keys.clear();
    this.radioQueue = [];
    this.radioBusy = false;
    this.radioTimer = 0;
    this.introQueue = [];
    this.pulseCooldown = 0;
    this.currentDanger = 0;
    this.velX = 0;
    this.velZ = 0;
    this.shake = 0;
    this.warnAt = {};
    this.buildMode = null;
    this.world.setGhost(null);
    this.state.settings = { ...this.settings };
    this.state.player = { ...this.state.player };

    if (fresh) {
      this.world.clearBuilds();
      this.player.x = 0;
      this.player.z = 5.5;
      this.yaw = 0;
      this.pitch = 0;
      this.shelterNotified = false;
    } else {
      this.player.x = this.state.player.x;
      this.player.z = this.state.player.z;
      this.yaw = this.state.player.yaw;
      this.pitch = this.state.player.pitch;
      this.shelterNotified = this.state.builds.some((b) => b.type === 'wall' || b.type === 'floor');
      for (const b of this.state.builds) {
        this.world.addBuild({ ...b });
      }
    }
    this.nextBuildId = this.state.builds.length + 1;
    this.world.resetResources();
    this.world.applyNight(this.state.night, this.state);
    this.world.setRelayActive(this.state.inRelay);
    this.world.spawnHollows(this.state.night);
    this.world.setFlashlight(true, this.state.flashlightOn, this.state.inRelay);

    this.camera.rotation.order = 'YXZ';
    this.fovCurrent = 72;
    this.camera.fov = 72;
    this.camera.updateProjectionMatrix();
    this.ui.showHud();
    this.ui.setMuted(this.settings.muted);
    this.ui.clearRadio();
    this.audio.setVolume(this.settings.volume, this.settings.muted);
    this.saveTimer = 15;
    this.hudTimer = 0;
    this.lastFrame = performance.now();

    if (fresh) {
      this.introQueue = RADIO.intro.map((line) => ({
        speaker: line.speaker,
        text: line.text,
        duration: Math.max(5200, 2800 + line.text.length * 42),
      }));
      this.save();
    } else {
      this.queueRadio({ speaker: 'WREN', text: 'Signal reacquired. The forest kept your place. Keep moving.', duration: 5600 });
      this.ui.toast(`NIGHT ${String(this.state.night).padStart(2, '0')} — ${getNightMeta(this.state.night).title}`, 'memory', 3600);
    }
    this.requestPointerLock();
    void this.ui.fadeTo(false, 750);
  }

  private introQueue: QueuedRadio[] = [];

  private handleToggleSound(): void {
    void this.audio.init().then(() => this.audio.setVolume(this.settings.volume, this.settings.muted));
    this.settings.muted = !this.settings.muted;
    this.state.settings = { ...this.settings, muted: this.settings.muted };
    this.audio.setVolume(this.settings.volume, this.settings.muted);
    persistSettings(this.settings);
    this.ui.setMuted(this.settings.muted);
    if (this.settings.muted) this.ui.clearRadio();
  }

  private handleSettingsChange(next: Settings): void {
    this.settings = { ...next };
    this.state.settings = { ...this.settings };
    this.audio.setVolume(this.settings.volume, this.settings.muted);
    persistSettings(this.settings);
  }

  private openPause(note?: string): void {
    if (this.mode !== 'playing' || this.ui.modal || this.transitioning || this.endingOpen || this.dead) return;
    this.releasePointerForModal();
    this.audio.click();
    this.ui.openPause(this.settings, note);
  }

  private save(): void {
    if (this.mode !== 'playing') return;
    this.state.player = { x: this.player.x, z: this.player.z, yaw: this.yaw, pitch: this.pitch };
    this.state.settings = { ...this.settings };
    this.state.savedAt = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
      this.hasSave = true;
    } catch {
      // ignore storage failures
    }
  }

  private handleReturnTitle(): void {
    this.save();
    this.releasePointerForModal();
    window.location.reload();
  }

  private handlePlayAgain(): void {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      // ignore
    }
    window.location.reload();
  }

  /* ------------------------------------------------------------------ */
  /* MODAL HANDLERS                                                      */
  /* ------------------------------------------------------------------ */

  private handleCancelModal(): void {
    if (this.mode === 'title') {
      this.ui.closeModal();
      this.audio.click();
      return;
    }
    const modal = this.ui.modal;
    if (modal === 'note' && this.noteContext.fromJournal) {
      this.noteContext.fromJournal = false;
      this.ui.openJournal(this.state, this.computeImitation());
      return;
    }
    if (modal === 'pause' && this.ui.modal !== 'pause') return;
    this.ui.closeModal();
    this.noteContext.fromJournal = false;
    this.audio.click();
    if (this.mode === 'playing' && !this.transitioning && !this.endingOpen) {
      this.requestPointerLock();
    }
  }

  private handleResume(): void {
    if (this.mode !== 'playing') return;
    this.ui.closeModal();
    this.noteContext.fromJournal = false;
    this.audio.click();
    this.requestPointerLock();
  }

  private handleClueOpen(id: ClueId): void {
    const clue = CLUES[id];
    if (!clue) return;
    this.noteContext.fromJournal = true;
    this.audio.click();
    if (clue.kind !== 'note') this.audio.radioStart();
    this.ui.openNote(clue, false);
  }

  /* ------------------------------------------------------------------ */
  /* RADIO QUEUE                                                         */
  /* ------------------------------------------------------------------ */

  private queueRadio(line: RadioLine | QueuedRadio, front = false, duration?: number): void {
    const hasDuration = 'duration' in line && typeof (line as QueuedRadio).duration === 'number';
    const q: QueuedRadio = {
      speaker: line.speaker,
      text: line.text,
      duration: hasDuration ? (line as QueuedRadio).duration : (duration ?? Math.max(5200, 2800 + line.text.length * 42)),
    };
    this.introQueue = [];
    if (front) this.radioQueue.unshift(q);
    else this.radioQueue.push(q);
  }

  private startRadio(q: QueuedRadio): void {
    this.radioBusy = true;
    this.radioTimer = q.duration / 1000 + 0.35;
    this.ui.showRadio(q.speaker, q.text, q.duration);
    this.audio.radioStart();
  }

  private updateRadio(dt: number): void {
    if (this.radioBusy) {
      this.radioTimer -= dt;
      if (this.radioTimer <= 0) {
        this.radioBusy = false;
      }
    }
    if (!this.radioBusy) {
      if (this.radioQueue.length > 0) {
        this.startRadio(this.radioQueue.shift()!);
      } else if (this.introQueue.length > 0) {
        this.startRadio(this.introQueue.shift()!);
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* BUILDING                                                            */
  /* ------------------------------------------------------------------ */

  private canAfford(type: BuildType): boolean {
    const cost = BUILD_BY_ID[type].cost;
    return Object.entries(cost).every(([k, n]) => this.state.inv[k as ResourceKey] >= (n ?? 0));
  }

  private payCost(type: BuildType): void {
    const cost = BUILD_BY_ID[type].cost;
    for (const [k, n] of Object.entries(cost)) {
      this.state.inv[k as ResourceKey] -= n ?? 0;
    }
  }

  private handleSelectBuild(type: BuildType): void {
    if (!this.canAfford(type)) {
      this.audio.deny();
      this.ui.toast(`Missing resources for ${BUILD_BY_ID[type].name}.`, 'warn', 1900);
      return;
    }
    this.ui.closeModal();
    this.audio.select();
    this.startBuildMode(type);
    this.requestPointerLock();
  }

  private startBuildMode(type: BuildType): void {
    this.cancelBuildMode(false);
    this.buildMode = type;
    this.ghostValid = true;
    this.buildMsg = 'Left click to place · it will remember this.';
    this.world.setGhost(type);
    this.updateBuildGhost();
  }

  private cancelBuildMode(sound = true): void {
    if (!this.buildMode) return;
    this.buildMode = null;
    this.ghostValid = false;
    this.buildMsg = '';
    this.world.setGhost(null);
    if (sound) this.audio.click();
  }

  private openBuildWorkbench(): void {
    if (!this.simRunning) return;
    this.cancelBuildMode(false);
    this.releasePointerForModal();
    this.audio.click();
    this.ui.openBuildMenu(this.state.inv);
  }

  private updateBuildGhost(): void {
    if (!this.buildMode) return;
    const type = this.buildMode;
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    let tx = this.player.x + fx * 4.3;
    let tz = this.player.z + fz * 4.3;
    const structural = type === 'floor' || type === 'wall' || type === 'door' || type === 'roof';
    const grid = structural || type === 'bed' ? 2 : 1;
    tx = Math.round(tx / grid) * grid;
    tz = Math.round(tz / grid) * grid;
    const ry = structural
      ? Math.round(this.yaw / (Math.PI / 2)) * (Math.PI / 2)
      : Math.round(this.yaw / (Math.PI / 6)) * (Math.PI / 6);
    const ty = this.world.placementY(type, tx, tz);
    const reason = this.world.canPlaceAt(type, tx, tz, ry, this.player.x, this.player.z);
    const affordable = this.canAfford(type);
    this.ghostX = tx;
    this.ghostY = ty;
    this.ghostZ = tz;
    this.ghostRy = ry;
    this.ghostValid = !reason && affordable;
    this.buildMsg = !affordable
      ? 'Not enough resources. Right-click to leave build mode.'
      : reason ?? 'Left click to place · it will remember this.';
    this.world.positionGhost(tx, ty, tz, ry);
    this.world.setGhostValid(this.ghostValid);
  }

  private tryPlaceBuild(): void {
    if (!this.buildMode) return;
    this.updateBuildGhost();
    if (!this.ghostValid) {
      this.audio.deny();
      if (this.elapsed - this.deniedAt > 0.7) {
        this.deniedAt = this.elapsed;
        if (this.buildMsg) this.ui.toast(this.buildMsg, 'warn', 1700);
      }
      return;
    }
    const type = this.buildMode;
    const def = BUILD_BY_ID[type];
    this.payCost(type);
    const data: PlacedBuild = {
      id: `build-${this.nextBuildId++}`,
      type,
      x: this.ghostX,
      y: this.ghostY,
      z: this.ghostZ,
      ry: this.ghostRy,
    };
    this.state.builds.push(data);
    this.state.memory.buildsPlaced++;
    this.world.addBuild(data);
    this.audio.build();
    this.ui.toast(`${def.name} built`, 'good', 2000);
    if (type === 'campfire') {
      this.queueRadio(RADIO.campfire);
      this.cancelBuildMode(false);
    } else if ((type === 'wall' || type === 'floor' || type === 'roof' || type === 'door') && !this.shelterNotified) {
      this.shelterNotified = true;
      this.queueRadio(RADIO.shelter);
    }
    this.save();
  }

  private openJournal(): void {
    if (!this.simRunning) return;
    this.cancelBuildMode(false);
    this.releasePointerForModal();
    this.audio.click();
    this.noteContext.fromJournal = false;
    this.ui.openJournal(this.state, this.computeImitation());
  }

  private computeImitation(): number {
    const s = this.state;
    let top = 0;
    for (const v of Object.values(s.pathMemory)) top = Math.max(top, v);
    const cells = Object.keys(s.pathMemory).length;
    const trail = Math.min(22, top * 0.5 + cells * 0.18);
    const build = Math.min(46, s.builds.length * 4.5);
    const nights = Math.max(0, s.night - 1) * 15;
    const pulses = Math.min(4, s.memory.pulseCount * 0.6);
    return Math.round(clamp(nights + build + trail + pulses + (s.inRelay ? 6 : 0), 0, 100));
  }

  /* ------------------------------------------------------------------ */
  /* INTERACTIONS: RESOURCES, NOTES, CORES, RELAY                        */
  /* ------------------------------------------------------------------ */

  private allCores(): boolean {
    return this.state.cores.alpha && this.state.cores.beta && this.state.cores.gamma;
  }

  private countCores(): number {
    return Number(this.state.cores.alpha) + Number(this.state.cores.beta) + Number(this.state.cores.gamma);
  }

  private addClue(id: ClueId): boolean {
    if (this.state.clues.includes(id)) return false;
    this.state.clues.push(id);
    if (id === 'relay_note') this.state.resolve = Math.min(100, this.state.resolve + 8);
    return true;
  }

  private openNoteModal(id: ClueId, isNew: boolean, fromJournal: boolean): void {
    this.noteContext.fromJournal = fromJournal;
    const clue = CLUES[id];
    if (clue.kind !== 'note') this.audio.radioStart();
    else this.audio.click();
    this.ui.openNote(clue, isNew);
  }

  private openJournalNote(id: ClueId): void {
    this.noteContext.fromJournal = true;
    const clue = CLUES[id];
    if (clue.kind !== 'note') this.audio.radioStart();
    else this.audio.click();
    this.ui.openNote(clue, false);
  }

  private collectNode(node: ResourceNode): void {
    if (!node.active) return;
    const type = node.type;
    const amount = node.amount;
    this.world.collectNode(node);
    this.state.inv[type] += amount;
    this.audio.pickup(type);
    const meta = INVENTORY_META[type];
    this.ui.toast(
      type === 'ration' ? `Supply crate searched · Ration +${amount}` : `${meta.name} +${amount}`,
      type === 'ember' ? 'good' : 'info',
      1800,
    );
    if (type === 'ration') this.state.memory.pulseCount = this.state.memory.pulseCount;
    this.save();
  }

  private readNote(id: 'ranger_note' | 'tower_tape' | 'echo_note'): void {
    const isNew = this.addClue(id);
    if (isNew) this.save();
    this.releasePointerForModal();
    this.openNoteModal(id, isNew, false);
  }

  private collectCore(id: CoreId): void {
    if (this.state.cores[id]) return;
    this.state.cores[id] = true;
    this.world.setCoreVisible(id, false);
    this.addClue(id);
    this.state.resolve = Math.min(100, this.state.resolve + 18);
    this.audio.corePickup();
    if (this.allCores()) {
      this.world.setBunkerUnlocked(true);
      this.queueRadio(RADIO.gamma, true);
    } else if (id === 'alpha') {
      this.queueRadio(RADIO.alpha, true);
    } else if (id === 'beta') {
      this.queueRadio(RADIO.beta, true);
    }
    this.save();
    this.releasePointerForModal();
    this.openNoteModal(id, true, false);
    this.ui.toast(`${CORE_LABEL[id]} recovered`, 'good', 2600);
  }

  private interactBunker(): void {
    if (this.allCores()) {
      void this.enterRelay();
    } else {
      this.audio.deny();
      this.ui.toast(
        `The keypad blinks red. Three Echo Cores are required (${this.countCores()} / 3).`,
        'warn',
        3000,
      );
    }
  }

  private async enterRelay(): Promise<void> {
    if (this.transitioning || this.busyFade) return;
    this.cancelBuildMode(false);
    this.keys.clear();
    this.releasePointerForModal();
    this.busyFade = true;
    this.audio.click();
    await this.ui.fadeTo(true, 620);
    this.state.inRelay = true;
    const entry = this.world.getRelayEntry();
    this.player.x = entry.x;
    this.player.z = entry.z;
    this.yaw = 0;
    this.pitch = 0;
    this.velX = 0;
    this.velZ = 0;
    this.bobAmp = 0;
    this.interaction = null;
    this.world.setFocusedNode(null);
    this.world.setRelayActive(true);
    this.world.setFlashlight(true, this.state.flashlightOn, true);
    this.busyFade = false;
    const isNew = this.addClue('relay_note');
    this.save();
    this.releasePointerForModal();
    this.openNoteModal('relay_note', isNew, false);
    this.queueRadio(
      { speaker: 'WREN', text: 'You are inside. The engine is listening. Whatever it offers you now — choose with your eyes open.', duration: 6500 },
      true,
    );
    void this.ui.fadeTo(false, 720);
  }

  private openRestModal(): void {
    if (!this.simRunning) return;
    this.cancelBuildMode(false);
    const next = this.state.night + 1;
    const lines = [
      'Wounds, warmth, hunger and resolve recover partly.',
      'Gathered resources return to the forest.',
    ];
    if (next === 2) lines.push('Relay Tower 07 will rise in the east, holding Echo Core Beta.');
    else if (next === 3) lines.push('The Echo Cabin and the Relay bunker will surface. Echo Core Gamma waits inside.');
    else lines.push('The forest will rearrange itself around your habits.');
    this.releasePointerForModal();
    this.audio.click();
    this.ui.openRest(next, lines);
  }

  private handleConfirmRest(): void {
    this.ui.closeModal();
    this.audio.click();
    void this.advanceNight(true);
  }

  private async advanceNight(fromRest: boolean): Promise<void> {
    if (this.transitioning || this.endingOpen || this.dead) return;
    this.transitioning = true;
    this.keys.clear();
    this.cancelBuildMode(false);
    this.releasePointerForModal();
    this.interaction = null;
    this.world.setFocusedNode(null);
    this.audio.click();
    await this.ui.fadeTo(true, 600);
    const next = this.state.night + 1;
    if (this.state.inRelay) {
      this.state.inRelay = false;
      this.world.setRelayActive(false);
    }
    this.state.night = next;
    this.state.timeLeft = NIGHT_DURATION;
    this.state.memory.nightsSurvived = Math.max(this.state.memory.nightsSurvived, next - 1);
    this.state.hp = Math.min(100, this.state.hp + (fromRest ? 32 : 20));
    this.state.warmth = Math.min(100, this.state.warmth + 55);
    this.state.hunger = Math.min(100, this.state.hunger + 16);
    this.state.resolve = 100;
    this.player.x = 0;
    this.player.z = 5.5;
    this.yaw = 0;
    this.pitch = 0;
    this.velX = 0;
    this.velZ = 0;
    this.bobAmp = 0;
    this.bobPhase = 0;
    this.currentDanger = 0;
    this.shake = 0;
    this.pulseCooldown = 0;
    this.warnAt = {};
    this.world.setFlashlight(true, this.state.flashlightOn, false);
    this.world.resetResources();
    const summary = this.world.applyNight(next, this.state);
    this.world.spawnHollows(next);
    this.save();
    const meta = getNightMeta(next);
    void this.ui.fadeTo(false, 520);
    this.ui.showNightOverlay(next, meta.title, meta.line, summary.lines, () => {
      this.transitioning = false;
      if (next === 2) this.queueRadio(RADIO.night2, true);
      else if (next === 3) this.queueRadio(RADIO.night3, true);
      else if (this.state.completed === null && !this.allCores()) {
        this.queueRadio(
          { speaker: 'WREN', text: 'It is still copying you. The loop has not let go. Find the Relay and finish this.', duration: 6000 },
          true,
        );
      }
      this.requestPointerLock();
    });
  }

  private openEndingChoiceModal(): void {
    if (!this.allCores()) {
      this.audio.deny();
      this.ui.toast('The engine is silent. Three Echo Cores are required.', 'warn', 2800);
      return;
    }
    this.releasePointerForModal();
    this.audio.select();
    this.ui.openEndingChoice();
  }

  private handleChooseEnding(ending: EndingId): void {
    if (this.state.completed) return;
    this.state.completed = ending;
    this.savedCompleted = ending;
    this.endingOpen = true;
    this.noteContext.fromJournal = false;
    this.keys.clear();
    this.save();
    void this.playEnding(ending);
  }

  private async playEnding(ending: EndingId): Promise<void> {
    this.audio.ending();
    await this.ui.fadeTo(true, 720);
    this.ui.showEnding(ending, {
      nights: this.state.night,
      clues: this.state.clues.length,
      builds: this.state.memory.buildsPlaced,
      distance: this.state.memory.distance,
      cores: this.countCores(),
    });
    void this.ui.fadeTo(false, 1400);
  }

  /* ------------------------------------------------------------------ */
  /* QUICK ACTIONS AND DAMAGE                                            */
  /* ------------------------------------------------------------------ */

  private doRadioPulse(): void {
    if (!this.simRunning || this.state.inRelay) return;
    if (this.pulseCooldown > 0) {
      this.audio.deny();
      return;
    }
    this.pulseCooldown = PULSE_COOLDOWN;
    this.audio.pulse();
    const beacons = this.state.builds.filter((b) => b.type === 'beacon').length;
    const res = this.world.triggerPulse(new THREE.Vector3(this.player.x, 0, this.player.z), Math.min(30, beacons * 12), this.elapsed);
    this.state.memory.pulseCount++;
    this.state.resolve = Math.min(100, this.state.resolve + 5);
    const parts = [`${res.revealed} source${res.revealed === 1 ? '' : 's'} marked`];
    if (res.repelled > 0) parts.push(`${res.repelled} Hollow repelled`);
    this.ui.toast(`RADIO PULSE · ${parts.join(' · ')}`, 'memory', 2600);
    if (res.repelled > 0) {
      this.queueRadio(RADIO.repelled, true);
      this.audio.gainBurst();
    }
    this.save();
  }

  private eatRation(): void {
    if (!this.simRunning) return;
    if (this.state.inv.ration <= 0) {
      this.audio.deny();
      this.ui.toast('No rations left. Search supply crates at the landmarks.', 'warn', 2400);
      return;
    }
    if (this.state.hunger >= 99) {
      this.audio.deny();
      this.ui.toast('You are not hungry yet.', 'info', 1600);
      return;
    }
    this.state.inv.ration--;
    this.state.hunger = Math.min(100, this.state.hunger + 34);
    this.state.warmth = Math.min(100, this.state.warmth + 4);
    this.audio.pickup('ration');
    this.ui.toast('Ration eaten · hunger restored', 'good', 2000);
    this.save();
  }

  private toggleFlashlight(): void {
    if (!this.simRunning) return;
    this.state.flashlightOn = !this.state.flashlightOn;
    this.world.setFlashlight(true, this.state.flashlightOn, this.state.inRelay);
    this.audio.click();
    this.ui.toast(`Flashlight ${this.state.flashlightOn ? 'on' : 'off'}`, 'info', 1200);
  }

  private applyHollowHit(damage: number): void {
    this.state.hp = clamp(this.state.hp - damage, 0, 100);
    this.state.resolve = clamp(this.state.resolve - 12, 0, 100);
    this.shake = Math.max(this.shake, 0.75);
    this.audio.damage();
    this.ui.toast('Something cold closes around you.', 'warn', 2000);
    if (this.state.hp <= 0) this.triggerDeath('Something in the pines caught you.');
  }

  private triggerDeath(cause: string): void {
    if (this.dead) return;
    this.dead = true;
    this.cancelBuildMode(false);
    this.interaction = null;
    this.world.setFocusedNode(null);
    this.keys.clear();
    this.releasePointerForModal();
    this.audio.damage();
    this.ui.openDeath(cause);
  }

  private handleRespawn(): void {
    this.ui.closeModal();
    this.dead = false;
    this.keys.clear();
    const inv = this.state.inv;
    (['wood', 'stone', 'fiber', 'ember'] as const).forEach((k) => {
      inv[k] = Math.floor(inv[k] * 0.75);
    });
    if (inv.ration > 1) inv.ration -= 1;
    this.state.hp = 62;
    this.state.warmth = 58;
    this.state.hunger = 55;
    this.state.resolve = 76;
    if (this.state.inRelay) {
      this.state.inRelay = false;
      this.world.setRelayActive(false);
    }
    this.player.x = 0;
    this.player.z = 5.5;
    this.yaw = 0;
    this.pitch = 0;
    this.velX = 0;
    this.velZ = 0;
    this.currentDanger = 0;
    this.shake = 0;
    this.warnAt = {};
    this.world.setFlashlight(true, this.state.flashlightOn, this.state.inRelay);
    this.queueRadio(RADIO.rescue, true);
    this.audio.pickup('ration');
    this.save();
    this.requestPointerLock();
  }

  private handleInteract(): void {
    if (!this.interaction || !this.simRunning) return;
    this.audio.click();
    this.interaction.action();
  }

  /* ------------------------------------------------------------------ */
  /* GAME LOOP                                                           */
  /* ------------------------------------------------------------------ */

  private lookDir = new THREE.Vector3(0, 0, -1);
  private gradeState = {
    focus: 8,
    lift: [0, 0, 0],
    gain: [1, 1, 1],
    shadow: [0, 0, 0],
    highlight: [0, 0, 0],
    contrast: 1.06,
    saturation: 1.04,
    vignette: 0.32,
    grain: 0.028,
    aberration: 0.0014,
  };

  /**
   * Per-frame cinematic controls: dynamic depth of field plus theme-driven
   * colour grading (lift/gain, split toning, contrast, saturation, vignette).
   */
  private updatePostFx(inRelay: boolean): void {
    const title = this.mode === 'title';
    const night = clamp(this.state.night, 1, 3);
    const gs = this.gradeState;
    const target = {
      focus: title ? 6.4 : inRelay ? 4.8 : 8.2,
      lift: title ? [0.004, 0.008, 0.013] : inRelay ? [0.0, 0.008, 0.006] : [0.0, 0.006, 0.011],
      gain: title
        ? [1.02, 1.01, 0.992]
        : inRelay
          ? [0.98, 1.02, 1.0]
          : night === 2
            ? [1.0, 1.018, 1.022]
            : night >= 3
              ? [1.034, 1.006, 0.976]
              : [1.024, 1.015, 0.988],
      shadow: inRelay
        ? [0.0, 0.03, 0.024]
        : night === 2
          ? [0.018, 0.008, 0.048]
          : night >= 3
            ? [0.032, 0.0, 0.036]
            : [0.0, 0.022, 0.042],
      highlight: inRelay
        ? [0.018, 0.038, 0.036]
        : night === 2
          ? [0.0, 0.032, 0.04]
          : night >= 3
            ? [0.055, 0.024, 0.008]
            : [0.04, 0.025, 0.0],
      contrast: title ? 1.075 : inRelay ? 1.085 : 1.062,
      saturation: title ? 1.06 : inRelay ? 0.98 : night >= 3 ? 1.07 : 1.045,
      vignette: title ? 0.36 : inRelay ? 0.42 : 0.3,
      grain: title ? 0.03 : 0.025,
      aberration: title ? 0.0017 : inRelay ? 0.0022 : 0.0014,
    };
    const k = 0.07;
    gs.focus += (target.focus - gs.focus) * k;
    for (let i = 0; i < 3; i++) {
      gs.lift[i] += (target.lift[i] - gs.lift[i]) * k;
      gs.gain[i] += (target.gain[i] - gs.gain[i]) * k;
      gs.shadow[i] += (target.shadow[i] - gs.shadow[i]) * k;
      gs.highlight[i] += (target.highlight[i] - gs.highlight[i]) * k;
    }
    gs.contrast += (target.contrast - gs.contrast) * k;
    gs.saturation += (target.saturation - gs.saturation) * k;
    gs.vignette += (target.vignette - gs.vignette) * k;
    gs.grain += (target.grain - gs.grain) * k;
    gs.aberration += (target.aberration - gs.aberration) * k;

    const bu = this.bokeh.uniforms as unknown as Record<string, { value: number }>;
    bu.focus.value = gs.focus;
    bu.aperture.value = title ? 0.00058 : inRelay ? 0.00034 : 0.0003;
    bu.maxblur.value = title ? 0.0078 : inRelay ? 0.0042 : 0.0048;

    const gu = this.colorGrade.uniforms;
    gu.uTime.value = this.elapsed;
    gu.uLift.value = gs.lift;
    gu.uGain.value = gs.gain;
    gu.uShadowTint.value = gs.shadow;
    gu.uHighlightTint.value = gs.highlight;
    gu.uContrast.value = gs.contrast;
    gu.uSaturation.value = gs.saturation;
    gu.uVignette.value = gs.vignette;
    gu.uGrain.value = gs.grain;
    gu.uAberration.value = gs.aberration;
  }

  private loop = (): void => {
    this.frameHandle = requestAnimationFrame(this.loop);
    const now = performance.now();
    const realDt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
    this.lastFrame = now;
    this.elapsed += realDt;

    if (this.mode === 'title') {
      this.updateTitleCamera();
      this.world.updateVisuals(realDt, this.elapsed, this.camera.position, false);
      this.fx.update(realDt, this.elapsed, this.camera.position, false, true, false);
      this.viewModel.update(realDt, this.elapsed, {
        visible: false,
        yaw: 0,
        pitch: 0,
        bobPhase: 0,
        bobAmp: 0,
        sprint: false,
        flashOn: false,
      });
      this.fx.prepareRefraction(this.renderer, this.camera, true);
      this.updatePostFx(false);
      if (this.audio.ready) {
        this.audio.update(realDt, { fire: 0, danger: 0, cold: 0, inRelay: false });
      }
      this.composer.render();
      return;
    }

    if (this.simRunning) {
      this.updateGame(realDt);
    }
    const inRelay = this.state.inRelay;
    this.world.updateVisuals(realDt, this.elapsed, this.camera.position, inRelay);
    this.fx.update(realDt, this.elapsed, this.camera.position, inRelay, false, this.world.isFlashlightOn());
    const vmVisible =
      this.mode === 'playing' &&
      !this.ui.modal &&
      !inRelay &&
      !this.dead &&
      !this.endingOpen &&
      !this.transitioning;
    this.viewModel.update(realDt, this.elapsed, {
      visible: vmVisible,
      yaw: this.yaw,
      pitch: this.pitch,
      bobPhase: this.bobPhase,
      bobAmp: this.bobAmp,
      sprint: this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'),
      flashOn: this.state.flashlightOn,
    });
    // Keep the close-up hand out of the pond refraction capture.
    const vmShown = this.viewModel.root.visible;
    this.viewModel.root.visible = false;
    this.fx.prepareRefraction(this.renderer, this.camera, !inRelay);
    this.viewModel.root.visible = vmShown;
    this.updatePostFx(inRelay);
    if (this.audio.ready) {
      const safe = this.world.getSafeStatus(this.player.x, this.player.z, this.state.inRelay);
      this.audio.update(realDt, {
        fire: this.simRunning ? safe.fireLevel : 0,
        danger: this.simRunning ? this.currentDanger : 0,
        cold: this.simRunning ? clamp((32 - this.state.warmth) / 32, 0, 1) : 0,
        inRelay: this.state.inRelay,
      });
    }
    this.composer.render();
  };

  private updateTitleCamera(): void {
    if (Math.abs(this.camera.fov - 52) > 0.01) {
      this.camera.fov = 52;
      this.camera.updateProjectionMatrix();
    }
    const t = this.elapsed;
    const px = 6.3 + Math.sin(t * 0.045) * 1.7;
    const pz = 12.7 + Math.cos(t * 0.038) * 0.8;
    const py = this.world.terrainHeight(px, pz) + 2.55 + Math.sin(t * 0.21) * 0.12;
    this.camera.position.set(px, py, pz);
    this.camera.up.set(0, 1, 0);
    const lx = -2.8 + Math.sin(t * 0.06) * 0.9;
    const lz = -13;
    const ly = this.world.terrainHeight(lx, lz) + 3.7;
    this.camera.lookAt(lx, ly, lz);
  }

  private updateGame(dt: number): void {
    const s = this.state;

    // Clock
    s.timeLeft = Math.max(0, s.timeLeft - dt);
    if (s.timeLeft <= 0) {
      void this.advanceNight(false);
      return;
    }
    this.pulseCooldown = Math.max(0, this.pulseCooldown - dt);

    // Keyboard turning for pointer-lock-free play
    const turn = (this.keys.has('ArrowLeft') ? 1 : 0) - (this.keys.has('ArrowRight') ? 1 : 0);
    const tilt = (this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('ArrowDown') ? 1 : 0);
    if (turn !== 0) {
      this.yaw += turn * 1.95 * dt;
      if (this.yaw > Math.PI) this.yaw -= Math.PI * 2;
      if (this.yaw < -Math.PI) this.yaw += Math.PI * 2;
    }
    if (tilt !== 0) this.pitch = clamp(this.pitch + tilt * 1.15 * dt, -1.32, 1.32);

    // Movement
    const forward = (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0);
    const strafe = (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0);
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw);
    const rz = -Math.sin(this.yaw);
    let mx = fx * forward + rx * strafe;
    let mz = fz * forward + rz * strafe;
    const mlen = Math.hypot(mx, mz);
    if (mlen > 0.001) {
      mx /= mlen;
      mz /= mlen;
    }
    const sprintIntent = (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) && forward > 0 && mlen > 0.001;
    const speed = s.inRelay ? (sprintIntent ? 4.1 : 3.3) : sprintIntent ? 5.8 : 3.6;
    const tvx = mx * speed;
    const tvz = mz * speed;
    const response = Math.min(1, dt * (mlen > 0.001 ? 11 : 14));
    this.velX += (tvx - this.velX) * response;
    this.velZ += (tvz - this.velZ) * response;
    const nx = this.player.x + this.velX * dt;
    const nz = this.player.z + this.velZ * dt;
    const resolved = this.world.resolveMovement(this.player.x, this.player.z, nx, nz, 0.4, s.inRelay);
    const moved = Math.hypot(resolved.x - this.player.x, resolved.z - this.player.z);
    this.player.x = resolved.x;
    this.player.z = resolved.z;
    const actualSpeed = dt > 0 ? moved / dt : 0;
    const moving = actualSpeed > 0.4;
    s.memory.distance += moved;

    if (moving) {
      this.bobPhase += dt * (sprintIntent ? 12.5 : 8.6);
      this.bobAmp += (1 - this.bobAmp) * Math.min(1, dt * 8);
    } else {
      this.bobAmp += (0 - this.bobAmp) * Math.min(1, dt * 8);
    }

    // Path memory + footsteps
    if (moving && !s.inRelay) {
      this.pathTimer -= dt;
      if (this.pathTimer <= 0) {
        this.pathTimer = 0.26;
        const gx = Math.floor(this.player.x / 4);
        const gz = Math.floor(this.player.z / 4);
        const key = `${gx},${gz}`;
        s.pathMemory[key] = (s.pathMemory[key] ?? 0) + 1;
      }
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        this.audio.step(sprintIntent);
        s.memory.steps++;
        this.stepTimer = sprintIntent ? 0.31 : 0.45;
      }
    } else if (!moving) {
      this.stepTimer = Math.min(this.stepTimer, 0.08);
    }

    // Camera
    const floorY = s.inRelay ? RELAY_FLOOR_Y : this.world.terrainHeight(this.player.x, this.player.z);
    const bobY = Math.sin(this.bobPhase * 2) * 0.032 * this.bobAmp * (sprintIntent ? 1.3 : 1);
    this.camera.position.set(this.player.x, floorY + EYE_HEIGHT + bobY, this.player.z);
    let shakeYaw = 0;
    let shakePitch = 0;
    let shakeRoll = 0;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2.1);
      const sh = this.shake;
      shakeYaw = Math.sin(this.elapsed * 53) * 0.03 * sh;
      shakePitch = Math.cos(this.elapsed * 47) * 0.025 * sh;
      shakeRoll = Math.sin(this.elapsed * 39) * 0.028 * sh;
    }
    this.camera.rotation.set(this.pitch + shakePitch, this.yaw + shakeYaw, Math.sin(this.bobPhase) * 0.007 * this.bobAmp + shakeRoll);
    const cp = Math.cos(this.pitch);
    this.lookDir.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp).normalize();

    const targetFov = moving && sprintIntent ? 76 : 72;
    if (Math.abs(this.camera.fov - targetFov) > 0.02) {
      this.fovCurrent += (targetFov - this.fovCurrent) * Math.min(1, dt * 5);
      this.camera.fov = this.fovCurrent;
      this.camera.updateProjectionMatrix();
    }

    // Safe zone + Hollows
    const safe = this.world.getSafeStatus(this.player.x, this.player.z, s.inRelay);
    const hu: HollowUpdateResult = this.world.updateHollows(
      dt,
      this.elapsed,
      this.camera.position,
      this.lookDir,
      s.flashlightOn,
      safe,
      s.inRelay,
      s.night,
    );
    const targetDanger = s.inRelay ? 0 : hu.danger;
    if (targetDanger > this.currentDanger) {
      this.currentDanger += (targetDanger - this.currentDanger) * Math.min(1, dt * 4.5);
    } else {
      this.currentDanger = Math.max(targetDanger, this.currentDanger - dt * 1.8);
    }
    if (hu.damage > 0) this.applyHollowHit(hu.damage);
    if (hu.repelled > 0) {
      this.state.resolve = Math.min(100, this.state.resolve + 6);
      this.audio.gainBurst();
      this.ui.toast('Hollow repelled by the beam', 'good', 1800);
    }

    // Survival
    if (!this.dead) {
      if (s.inRelay) {
        s.warmth += 4.2 * dt;
      } else if (safe.fireLevel > 0.025) {
        s.warmth += (1.2 + safe.fireLevel * 9.5) * dt;
      } else {
        s.warmth -= 0.48 * dt;
      }
      s.warmth = clamp(s.warmth, 0, 100);

      s.hunger -= (0.2 + (moving && sprintIntent ? 0.13 : 0)) * dt;
      s.hunger = clamp(s.hunger, 0, 100);

      if (s.inRelay) {
        s.resolve += 4.5 * dt;
      } else if (safe.safe) {
        s.resolve += (1.0 + safe.fireLevel * 2.6) * dt;
      } else {
        s.resolve += (0.22 - this.currentDanger * 5.2) * dt;
      }
      s.resolve = clamp(s.resolve, 0, 100);

      let cause = '';
      if (s.warmth <= 12) {
        s.hp -= 2.0 * dt;
        cause = 'The cold took you.';
      }
      if (s.hunger <= 10) {
        s.hp -= 1.4 * dt;
        cause = 'Hunger took you.';
      }
      if (s.resolve <= 1) {
        s.hp -= 1.0 * dt;
        cause = 'Your mind slipped beneath the dark.';
      }
      if (safe.nearFire && s.hunger > 35 && s.warmth > 45) {
        s.hp = Math.min(100, s.hp + 0.55 * dt);
      }
      if (s.inRelay) s.hp = Math.min(100, s.hp + 0.45 * dt);
      s.hp = clamp(s.hp, 0, 100);
      if (s.hp <= 0) {
        this.triggerDeath(cause || 'The night closed over you.');
      } else {
        this.lowStatWarnings();
      }
    }

    // Building preview, interactions, radio, HUD
    if (this.buildMode) this.updateBuildGhost();
    this.updateInteraction();
    this.updateRadio(dt);
    this.hudTimer -= dt;
    if (this.hudTimer <= 0) {
      this.hudTimer = 0.07;
      this.refreshHud();
    }
    this.saveTimer -= dt;
    if (this.saveTimer <= 0) {
      this.saveTimer = 15;
      this.save();
    }
  }

  private lowStatWarnings(): void {
    const s = this.state;
    const canWarn = (key: string) => this.elapsed - (this.warnAt[key] ?? -999) > 58;
    if (s.warmth < 28 && canWarn('warmth')) {
      this.warnAt.warmth = this.elapsed;
      this.queueRadio(RADIO.lowWarmth, true);
    } else if (s.hunger < 22 && canWarn('hunger')) {
      this.warnAt.hunger = this.elapsed;
      this.queueRadio(RADIO.lowHunger, true);
    } else if (s.resolve < 26 && canWarn('resolve')) {
      this.warnAt.resolve = this.elapsed;
      this.queueRadio(RADIO.lowResolve, true);
    }
  }

  /* ------------------------------------------------------------------ */
  /* INTERACTION TARGETING                                               */
  /* ------------------------------------------------------------------ */

  private updateInteraction(): void {
    if (this.buildMode) {
      this.interaction = null;
      this.world.setFocusedNode(null);
      return;
    }
    const cam = this.camera.position;
    const dir = this.lookDir;
    const cands: Array<{ it: Interaction; score: number }> = [];
    const consider = (it: Interaction, px: number, py: number, pz: number, maxDist: number, minDot: number) => {
      const dx = px - cam.x;
      const dy = py - cam.y;
      const dz = pz - cam.z;
      const d = Math.hypot(dx, dy, dz);
      if (d > maxDist || d < 0.05) return;
      const dot = (dx * dir.x + dy * dir.y + dz * dir.z) / d;
      if (dot < minDot) return;
      cands.push({ it, score: dot * 2 - d * 0.08 });
    };

    const s = this.state;
    if (s.inRelay) {
      const tp = this.world.getTerminalPos();
      consider(
        { kind: 'terminal', label: 'Use the Memory Engine', x: tp.x, z: tp.z, action: () => this.openEndingChoiceModal() },
        tp.x,
        tp.y,
        tp.z,
        5.4,
        0.12,
      );
    } else {
      // Resource nodes
      for (const n of this.world.nodes) {
        if (!n.active) continue;
        if (dist2D(n.x, n.z, this.player.x, this.player.z) > 6.2) continue;
        const ny = this.world.terrainHeight(n.x, n.z) + 0.38;
        consider(
          { kind: 'node', label: NODE_LABEL[n.type], x: n.x, z: n.z, node: n, action: () => this.collectNode(n) },
          n.x,
          ny,
          n.z,
          5.3,
          0.5,
        );
      }

      // Echo Cores
      (['alpha', 'beta', 'gamma'] as CoreId[]).forEach((id) => {
        if (s.cores[id]) return;
        if (id === 'beta' && s.night < 2) return;
        if (id === 'gamma' && s.night < 3) return;
        const pos = id === 'alpha' ? this.world.ranger.corePos : id === 'beta' ? this.world.tower.corePos : this.world.echo.corePos;
        const label = `Take ${CORE_LABEL[id]}`;
        consider(
          { kind: 'core', label, x: pos.x, z: pos.z, action: () => this.collectCore(id) },
          pos.x,
          pos.y,
          pos.z,
          5.0,
          0.32,
        );
      });

      // Notes
      const noteDefs: Array<{ id: 'ranger_note' | 'tower_tape' | 'echo_note'; label: string }> = [
        { id: 'ranger_note', label: "Read the ranger's log" },
        { id: 'tower_tape', label: 'Play the console tape' },
        { id: 'echo_note', label: 'Read the note on the table' },
      ];
      for (const nd of noteDefs) {
        if (nd.id === 'tower_tape' && s.night < 2) continue;
        if (nd.id === 'echo_note' && s.night < 3) continue;
        const pos = this.world.getNotePosition(nd.id);
        consider(
          { kind: 'note', label: nd.label, x: pos.x, z: pos.z, action: () => this.readNote(nd.id) },
          pos.x,
          pos.y + 0.05,
          pos.z,
          3.8,
          0.4,
        );
      }

      // Relay bunker
      if (s.night >= 3) {
        const door = this.world.getBunkerDoorPos();
        const label = this.allCores() ? 'Enter the Relay' : 'Examine the sealed Relay door';
        consider(
          { kind: 'bunker', label, x: door.x, z: door.z, action: () => this.interactBunker() },
          door.x,
          door.y,
          door.z,
          6.0,
          0.28,
        );
      }

      // Places to rest
      for (const b of this.world.placedBuilds) {
        if (b.data.type !== 'campfire' && b.data.type !== 'bed') continue;
        if (dist2D(b.data.x, b.data.z, this.player.x, this.player.z) > 4.2) continue;
        const label = b.data.type === 'campfire' ? 'Rest by the campfire until the next night' : 'Sleep until the next night';
        consider(
          { kind: 'rest', label, x: b.data.x, z: b.data.z, action: () => this.openRestModal() },
          b.data.x,
          b.data.y + 0.55,
          b.data.z,
          4.2,
          -0.05,
        );
      }
    }

    cands.sort((a, b) => b.score - a.score);
    this.interaction = cands[0]?.it ?? null;
    this.world.setFocusedNode(this.interaction?.node ?? null);
  }

  /* ------------------------------------------------------------------ */
  /* HUD                                                                 */
  /* ------------------------------------------------------------------ */

  private refreshHud(): void {
    const s = this.state;
    let objective = '';
    let detail = '';
    let target: THREE.Vector3 | null = null;
    let targetLabel = '';

    if (s.inRelay) {
      objective = 'Confront the Memory Engine';
      detail = 'The Relay · below Blackpine Forest';
    } else if (this.allCores()) {
      objective = 'Enter the Relay and end the loop';
      detail = 'Relay 09 · north-east of camp';
      target = this.world.getBunkerDoorPos();
      targetLabel = 'RELAY 09';
    } else if (s.night >= 3 && !s.cores.gamma) {
      objective = 'Recover Echo Core Gamma';
      detail = 'The Echo Cabin · west of camp';
      target = this.world.echo.corePos;
      targetLabel = 'ECHO CABIN';
    } else if (s.night >= 2 && !s.cores.beta) {
      objective = 'Recover Echo Core Beta';
      detail = 'Relay Tower 07 · east of camp';
      target = this.world.tower.corePos;
      targetLabel = 'RELAY TOWER';
    } else if (!s.cores.alpha) {
      objective = 'Recover Echo Core Alpha';
      detail = 'Ranger Station 07 · follow the north trail';
      target = this.world.ranger.corePos;
      targetLabel = 'RANGER STATION';
    } else {
      objective = 'Rest until the forest turns';
      detail = 'Build a campfire, then rest by the fire';
    }

    let targetDist: number | null = null;
    let targetRel: number | null = null;
    if (target) {
      const dx = target.x - this.player.x;
      const dz = target.z - this.player.z;
      targetDist = Math.hypot(dx, dz);
      targetRel = normalizeAngle(radToDeg(Math.atan2(dx, -dz)) + radToDeg(this.yaw));
    }

    let homeRel: number | null = null;
    let homeDist = 0;
    if (!s.inRelay) {
      const hx = 0 - this.player.x;
      const hz = 3.2 - this.player.z;
      homeDist = Math.hypot(hx, hz);
      homeRel = normalizeAngle(radToDeg(Math.atan2(hx, -hz)) + radToDeg(this.yaw));
    }

    const v = this.hudView;
    v.night = s.night;
    v.timeLeft = s.timeLeft;
    v.objective = objective;
    v.objectiveDetail = detail;
    v.targetLabel = targetLabel;
    v.targetDist = targetDist;
    v.targetDistCompass = targetDist;
    v.targetRel = targetRel;
    v.hp = s.hp;
    v.warmth = s.warmth;
    v.hunger = s.hunger;
    v.resolve = s.resolve;
    v.inv = s.inv;
    v.imitation = this.computeImitation();
    v.cores = s.cores;
    v.prompt = this.buildMode || !this.simRunning ? null : this.interaction?.label ?? null;
    v.buildMode = this.buildMode;
    v.ghostValid = this.ghostValid;
    v.buildMsg = this.buildMsg;
    v.pulseCooldown = this.pulseCooldown;
    v.danger = this.simRunning ? this.currentDanger : 0;
    v.cold = clamp((32 - s.warmth) / 32, 0, 1);
    v.yawDeg = radToDeg(this.yaw);
    v.homeRel = homeRel;
    v.homeDist = homeDist;
    v.inRelay = s.inRelay;
    this.ui.updateHud(v);
  }

  /* ------------------------------------------------------------------ */
  /* DEBUG HELPERS (used by the browser test harness)                    */
  /* ------------------------------------------------------------------ */

  private debugSetNight(n: number): void {
    if (this.mode !== 'playing') this.startFresh();
    this.ui.dismissNightOverlay();
    this.ui.closeModal();
    this.ui.closeEnding();
    this.transitioning = false;
    this.busyFade = false;
    this.dead = false;
    this.endingOpen = false;
    this.state.completed = null;
    this.ui.showHud();
    this.state.night = Math.max(1, Math.floor(n));
    this.state.timeLeft = NIGHT_DURATION;
    this.currentDanger = 0;
    this.shake = 0;
    this.state.inRelay = false;
    this.world.setRelayActive(false);
    this.world.resetResources();
    this.world.applyNight(this.state.night, this.state);
    this.world.spawnHollows(this.state.night);
    this.world.setFlashlight(true, this.state.flashlightOn, false);
    this.save();
    void this.ui.fadeTo(false, 100);
    this.requestPointerLock();
  }

  private installDebug(): void {
    const g = this;
    const api = {
      game: g,
      get state() {
        return g.state;
      },
      startFresh: () => g.startFresh(),
      teleport: (x: number, z: number, yawDeg = 0, pitchDeg = 0) => {
        g.player.x = x;
        g.player.z = z;
        g.yaw = (yawDeg * Math.PI) / 180;
        g.pitch = (pitchDeg * Math.PI) / 180;
        g.velX = 0;
        g.velZ = 0;
        g.bobAmp = 0;
      },
      lookAt: (x: number, z: number, worldY: number) => {
        const floor = g.state.inRelay ? RELAY_FLOOR_Y : g.world.terrainHeight(g.player.x, g.player.z);
        const eyeY = floor + EYE_HEIGHT;
        const dx = x - g.player.x;
        const dz = z - g.player.z;
        g.yaw = Math.atan2(-dx, -dz);
        g.pitch = clamp(Math.atan2(worldY - eyeY, Math.hypot(dx, dz)), -1.3, 1.3);
      },
      give: (key: ResourceKey, n: number) => {
        g.state.inv[key] += n;
      },
      setNight: (n: number) => g.debugSetNight(n),
      skipOverlay: () => g.ui.dismissNightOverlay(),
      closeModal: () => {
        g.ui.closeModal();
      },
      openBuild: () => g.openBuildWorkbench(),
      openJournal: () => g.openJournal(),
      selectBuild: (t: BuildType) => g.handleSelectBuild(t),
      place: () => g.tryPlaceBuild(),
      interact: () => g.handleInteract(),
      pulse: () => g.doRadioPulse(),
      getBuildMode: () => g.buildMode,
      getInteraction: () => g.interaction?.label ?? null,
      getPrompt: () => document.getElementById('prompt-text')?.textContent ?? null,
      isSimRunning: () => g.simRunning,
      enterRelayForTest: () => {
        g.state.inRelay = true;
        g.player.x = 0;
        g.player.z = 323.5;
        g.yaw = 0;
        g.pitch = 0;
        g.world.setRelayActive(true);
        g.world.setFlashlight(true, g.state.flashlightOn, true);
        g.ui.closeModal();
      },
      chooseEnding: (e: EndingId) => {
        g.ui.closeModal();
        g.handleChooseEnding(e);
      },
      graphics: () => ({
        ...g.fx.getDebugInfo(),
        postPasses: g.composer.passes.map((p) => p.constructor.name),
        depthOfField: !!g.bokeh && !!g.composer.passes.includes(g.bokeh),
        colorGrading: !!g.colorGrade && !!g.composer.passes.includes(g.colorGrade),
        viewModel: g.viewModel.isBuilt,
        atmosphere: g.world.getAtmosphereStats(),
        ambientOcclusionPass: !!g.ssao && !!g.composer.passes.includes(g.ssao),
        gradeFocus: g.gradeState.focus,
        bokehFocus: (g.bokeh.uniforms as unknown as Record<string, { value: number }>).focus.value,
      }),
    };
    (window as unknown as { __afterlight?: unknown }).__afterlight = api;
  }
}
