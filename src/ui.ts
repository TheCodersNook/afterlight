import {
  BUILD_BY_ID,
  BUILD_ITEMS,
  CLUE_ORDER,
  CLUES,
  CORE_LABEL,
  ENDINGS,
  INVENTORY_META,
  MEMORY_INSIGHTS,
  NIGHT_DURATION,
  getNightMeta,
} from './data';
import type {
  BuildType,
  ClueDef,
  ClueId,
  EndingId,
  GameState,
  Inventory,
  ResourceKey,
  Settings,
} from './types';
import { clamp, normalizeAngle } from './noise';

export type ModalKind =
  | 'build'
  | 'journal'
  | 'note'
  | 'pause'
  | 'rest'
  | 'manual'
  | 'newgame'
  | 'death'
  | 'ending-choice'
  | null;

export interface HudView {
  night: number;
  timeLeft: number;
  objective: string;
  objectiveDetail: string;
  targetLabel: string;
  targetDist: number | null;
  hp: number;
  warmth: number;
  hunger: number;
  resolve: number;
  inv: Inventory;
  imitation: number;
  cores: Record<'alpha' | 'beta' | 'gamma', boolean>;
  prompt: string | null;
  buildMode: BuildType | null;
  ghostValid: boolean;
  buildMsg: string;
  pulseCooldown: number;
  danger: number;
  cold: number;
  yawDeg: number;
  targetRel: number | null;
  targetDistCompass: number | null;
  homeRel: number | null;
  homeDist: number;
  inRelay: boolean;
}

export interface UIActions {
  onStartNew: () => void;
  onContinue: () => void;
  onOpenManual: () => void;
  onToggleSound: () => void;
  onSelectBuild: (type: BuildType) => void;
  onCancelModal: () => void;
  onResume: () => void;
  onReturnTitle: () => void;
  onConfirmRest: () => void;
  onChooseEnding: (ending: EndingId) => void;
  onRespawn: () => void;
  onPlayAgain: () => void;
  onSettingsChange: (settings: Settings) => void;
  onClueOpen: (id: ClueId) => void;
  onConfirmNewGame: () => void;
}

export interface EndingStats {
  nights: number;
  clues: number;
  builds: number;
  distance: number;
  cores: number;
}

const ICONS: Record<BuildType, string> = {
  campfire:
    '<svg viewBox="0 0 24 24"><path d="M12 3c1.6 3.4 4.5 4.6 4.5 8.2a4.5 4.5 0 0 1-9 0c0-1.7.8-2.7 1.8-3.6.2 1.2.8 1.8 1.6 2.2-.1-2.3.3-4.5 1.1-6.8Z"/><path d="M4.5 20.5h15M6.5 20.5l1.7-2.2m9.3 2.2-1.7-2.2"/></svg>',
  floor:
    '<svg viewBox="0 0 24 24"><path d="M3 8h18v8H3zM3 12h18M8 8v8m8-8v8M6 8l-2 8m14-8 2 8"/></svg>',
  wall:
    '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7m6 0v4.6m-9 0v4.7m6-14.3v4.7"/></svg>',
  door:
    '<svg viewBox="0 0 24 24"><path d="M5 21V4h14v17M5 21h14M8 8h8v10H8zM14 13h.01"/></svg>',
  roof:
    '<svg viewBox="0 0 24 24"><path d="M2.5 12 12 4l9.5 8M5 11v9h14v-9M9.5 20v-5h5v5"/></svg>',
  bed:
    '<svg viewBox="0 0 24 24"><path d="M3 19V7m0 8h18v4M3 13h18v2M7 11a2 2 0 1 0 0-.01M11 12h8a2 2 0 0 1 2 2"/></svg>',
  lantern:
    '<svg viewBox="0 0 24 24"><path d="M12 2v3m-4 4h8l1 10H7l1-10Zm2-4h4l1 4H9l1-4Zm2 7v6"/></svg>',
  ward:
    '<svg viewBox="0 0 24 24"><path d="m12 2 5 6-5 14L7 8l5-6Zm0 0v20M2 11h20M7 8h10"/></svg>',
  beacon:
    '<svg viewBox="0 0 24 24"><path d="M12 13v9m-4 0h8M8 5a6 6 0 0 1 8 0m-10 3a9 9 0 0 1 12 0M12 10a2 2 0 1 0 0 .01"/></svg>',
};

const RESOURCE_KEYS: ResourceKey[] = ['wood', 'stone', 'fiber', 'ember', 'ration'];

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function paragraphs(text: string): string {
  return text
    .split(/\n\s*\n/)
    .map((p) => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`)
    .join('');
}

function formatClock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

export class UI {
  private actions: UIActions;
  modal: ModalKind = null;
  private titleScreen: HTMLElement;
  private hud: HTMLElement;
  private modalRoot: HTMLElement;
  private endingRoot: HTMLElement;
  private nightOverlay: HTMLElement;
  private fadeEl: HTMLElement;
  private toastsEl: HTMLElement;
  private promptEl: HTMLElement;
  private promptText: HTMLElement;
  private buildBanner: HTMLElement;
  private crosshair: HTMLElement;
  private fxStatus: HTMLElement;

  private nightActive = false;
  private nightTimer = 0;
  private nightStartedAt = 0;
  private nightCallback: (() => void) | null = null;

  private radioTimer = 0;

  private cache: Record<string, string | number | boolean> = {};
  private compassLabels: Array<{ el: HTMLElement; bearing: number }> = [];
  private inventoryEls = new Map<ResourceKey, { root: HTMLElement; value: HTMLElement }>();
  private lastInv: Inventory | null = null;
  private lastDanger = 0;
  private lastCold = 0;
  private memoryBars: HTMLElement[] = [];
  private corePips: HTMLElement[] = [];
  private vitalsEls: Record<string, { fill: HTMLElement; num: HTMLElement; row: HTMLElement }> = {};

  constructor(actions: UIActions) {
    this.actions = actions;
    this.titleScreen = $('title-screen');
    this.hud = $('hud');
    this.modalRoot = $('modal-root');
    this.endingRoot = $('ending-root');
    this.nightOverlay = $('night-overlay');
    this.fadeEl = $('fade');
    this.toastsEl = $('toasts');
    this.promptEl = $('prompt');
    this.promptText = $('prompt-text');
    this.buildBanner = $('build-banner');
    this.crosshair = $('crosshair');
    this.fxStatus = $('fx-status');

    this.bindStatic();
    this.buildCompass();
    this.buildInventory();
    this.buildVitalRefs();

    this.modalRoot.addEventListener('mousedown', (e) => {
      if (e.target === this.modalRoot && this.modal && !['ending-choice', 'death'].includes(this.modal)) {
        this.actions.onCancelModal();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        if (this.nightActive) return;
        if (!this.modal) return;
        if (this.modal === 'ending-choice' || this.modal === 'death') return;
        e.preventDefault();
        this.actions.onCancelModal();
      } else if ((e.code === 'Enter' || e.code === 'Space') && this.nightActive) {
        e.preventDefault();
        this.dismissNightOverlay();
      }
    });
  }

  private bindStatic(): void {
    $('btn-start').addEventListener('click', () => this.actions.onStartNew());
    $('btn-continue').addEventListener('click', () => this.actions.onContinue());
    $('btn-title-manual').addEventListener('click', () => this.actions.onOpenManual());
    $('btn-title-sound').addEventListener('click', () => this.actions.onToggleSound());
    $('night-continue').addEventListener('click', (e) => {
      e.stopPropagation();
      this.dismissNightOverlay();
    });
    this.nightOverlay.addEventListener('click', () => {
      if (this.nightActive && Date.now() - this.nightStartedAt > 500) this.dismissNightOverlay();
    });
  }

  private buildCompass(): void {
    const labels = [
      ['N', 0],
      ['NE', 45],
      ['E', 90],
      ['SE', 135],
      ['S', 180],
      ['SW', 225],
      ['W', 270],
      ['NW', 315],
    ] as Array<[string, number]>;
    const wrap = $('compass-labels');
    for (const [text, bearing] of labels) {
      const el = document.createElement('span');
      el.className = 'c-label' + (text.length === 1 ? ' cardinal' : '') + (text === 'N' ? ' north' : '');
      el.textContent = text;
      wrap.appendChild(el);
      this.compassLabels.push({ el, bearing });
    }
  }

  private buildInventory(): void {
    const inv = $('inventory');
    for (const key of RESOURCE_KEYS) {
      const meta = INVENTORY_META[key];
      const chip = document.createElement('div');
      chip.className = 'inv-chip';
      chip.innerHTML = `<i style="--c:${meta.color}"></i><span class="short">${meta.short}</span><b>0</b>`;
      inv.appendChild(chip);
      this.inventoryEls.set(key, { root: chip, value: chip.querySelector('b')! });
    }
  }

  private buildVitalRefs(): void {
    for (const key of ['warmth', 'hunger', 'resolve', 'health']) {
      const row = document.querySelector(`.vital[data-vital="${key}"]`) as HTMLElement | null;
      if (!row) continue;
      const fill = row.querySelector('.v-fill') as HTMLElement;
      const num = row.querySelector('.v-num') as HTMLElement;
      this.vitalsEls[key] = { fill, num, row };
    }
    this.memoryBars = Array.from(document.querySelectorAll('#hud-memory-bars i'));
    if (this.memoryBars.length === 0) {
      const wrap = $('hud-memory-bars');
      for (let i = 0; i < 5; i++) {
        const bar = document.createElement('i');
        wrap.appendChild(bar);
        this.memoryBars.push(bar);
      }
    }
    this.corePips = Array.from(document.querySelectorAll('#hud-cores i'));
  }

  /* ------------------------------------------------------------------ */
  /* TITLE / HUD VISIBILITY                                              */
  /* ------------------------------------------------------------------ */

  setTitle(hasSave: boolean, completed: boolean, muted: boolean): void {
    this.titleScreen.classList.remove('hidden');
    this.hud.classList.add('hidden');
    this.endingRoot.classList.add('hidden');
    const start = $('btn-start');
    const cont = $('btn-continue');
    const actions = start.parentElement!;
    const startLabel = $('btn-start-label');
    if (hasSave) {
      cont.classList.remove('hidden');
      cont.classList.add('btn');
      cont.classList.add('primary');
      cont.classList.remove('ghost');
      start.classList.add('ghost');
      start.classList.remove('primary');
      startLabel.textContent = 'NEW ARRIVAL';
      actions.insertBefore(cont, start);
      $('title-save-note').textContent = completed
        ? 'Journey complete. Start a new arrival to walk the loop again.'
        : 'Saved journey found. Continue where the forest remembers you.';
    } else {
      cont.classList.add('hidden');
      start.classList.add('primary');
      start.classList.remove('ghost');
      startLabel.textContent = 'ENTER THE FOREST';
      actions.insertBefore(start, cont);
      $('title-save-note').textContent = completed
        ? 'Both endings uncovered. Start a new arrival to walk the loop again.'
        : 'Three nights. One cabin. One way out.';
    }
    this.setMuted(muted);
  }

  setMuted(muted: boolean): void {
    $('btn-title-sound').textContent = muted ? 'SOUND: OFF' : 'SOUND: ON';
  }

  showHud(): void {
    this.titleScreen.classList.add('hidden');
    this.hud.classList.remove('hidden');
    this.cache = {};
  }

  hideHud(): void {
    this.hud.classList.add('hidden');
  }

  showTitleChrome(): void {
    this.titleScreen.classList.remove('hidden');
    this.hud.classList.add('hidden');
  }

  /* ------------------------------------------------------------------ */
  /* HUD UPDATE                                                          */
  /* ------------------------------------------------------------------ */

  private setText(id: string, text: string): void {
    if (this.cache[id] === text) return;
    this.cache[id] = text;
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  updateHud(v: HudView): void {
    const meta = getNightMeta(v.night);
    this.setText('hud-night', `NIGHT ${pad2(v.night)}`);
    this.setText('hud-night-title', meta.title);
    this.setText('hud-dawn-time', `${formatClock(v.timeLeft)} TO DAWN`);
    const pct = Math.round(clamp(v.timeLeft / NIGHT_DURATION, 0, 1) * 100);
    if (this.cache.dawnPct !== pct) {
      this.cache.dawnPct = pct;
      $('hud-dawn-fill').style.width = `${pct}%`;
    }

    this.setText('hud-objective', v.objective);
    this.setText('hud-objective-detail', v.objectiveDetail);
    this.setText('hud-objective-dist', v.targetDist !== null ? `${Math.round(v.targetDist)} M` : '');

    // Vitals
    const vals: Array<[string, number]> = [
      ['warmth', v.warmth],
      ['hunger', v.hunger],
      ['resolve', v.resolve],
      ['health', v.hp],
    ];
    for (const [key, val] of vals) {
      const refs = this.vitalsEls[key];
      if (!refs) continue;
      const rounded = Math.round(clamp(val, 0, 100));
      const ck = `v-${key}`;
      if (this.cache[ck] !== rounded) {
        this.cache[ck] = rounded;
        refs.fill.style.width = `${rounded}%`;
        refs.num.textContent = String(rounded);
      }
      const low = val < 28;
      const lk = `v-low-${key}`;
      if (this.cache[lk] !== low) {
        this.cache[lk] = low;
        refs.row.classList.toggle('low', low);
      }
    }

    // Cores
    const coreOn = [v.cores.alpha, v.cores.beta, v.cores.gamma];
    coreOn.forEach((on, i) => {
      const k = `core-${i}`;
      if (this.cache[k] !== on) {
        this.cache[k] = on;
        this.corePips[i]?.classList.toggle('on', on);
      }
    });

    // Memory imitation
    const imp = Math.round(clamp(v.imitation, 0, 100));
    this.setText('hud-imitation', `${imp}%`);
    const barsOn = imp <= 0 ? 0 : clamp(Math.ceil(imp / 20), 1, 5);
    if (this.cache.memoryBars !== barsOn) {
      this.cache.memoryBars = barsOn;
      this.memoryBars.forEach((b, i) => b.classList.toggle('on', i < barsOn));
    }

    // Inventory
    for (const key of RESOURCE_KEYS) {
      const refs = this.inventoryEls.get(key);
      if (!refs) continue;
      const val = v.inv[key];
      if (this.cache[`inv-${key}`] !== val) {
        const prev = this.lastInv ? this.lastInv[key] : val;
        this.cache[`inv-${key}`] = val;
        refs.value.textContent = String(val);
        if (val > prev) {
          refs.root.classList.remove('bump');
          void refs.root.offsetWidth;
          refs.root.classList.add('bump');
        }
      }
    }
    this.lastInv = { ...v.inv };

    // Prompt
    const promptKey = v.prompt ?? '';
    if (this.cache.prompt !== promptKey) {
      this.cache.prompt = promptKey;
      if (v.prompt) {
        this.promptText.textContent = v.prompt;
        this.promptEl.classList.remove('hidden');
      } else {
        this.promptEl.classList.add('hidden');
      }
    }

    // Crosshair
    const ch = v.buildMode ? (v.ghostValid ? 'build' : 'invalid') : 'idle';
    if (this.cache.crosshair !== ch) {
      this.cache.crosshair = ch;
      this.crosshair.classList.toggle('build', ch === 'build');
      this.crosshair.classList.toggle('invalid', ch === 'invalid');
    }

    // Build banner
    if (v.buildMode) {
      if (this.cache.buildBanner !== 'on') {
        this.cache.buildBanner = 'on';
        this.buildBanner.classList.remove('hidden');
      }
      this.setText('build-banner-name', BUILD_BY_ID[v.buildMode].name);
      this.setText('build-banner-msg', v.buildMsg);
      const bad = !v.ghostValid;
      if (this.cache.buildBad !== bad) {
        this.cache.buildBad = bad;
        $('build-banner-msg').classList.toggle('bad', bad);
      }
    } else if (this.cache.buildBanner !== 'off') {
      this.cache.buildBanner = 'off';
      this.buildBanner.classList.add('hidden');
    }

    // Pulse cooldown
    const cd = v.pulseCooldown > 0.05 ? `${Math.ceil(v.pulseCooldown)}s` : 'READY';
    if (this.cache.pulse !== cd) {
      this.cache.pulse = cd;
      const el = $('radio-pulse');
      el.textContent = cd;
      el.classList.toggle('cooling', cd !== 'READY');
    }

    // Status edges
    const danger = clamp(v.danger, 0, 1);
    const cold = clamp(v.cold, 0, 1);
    if (Math.abs(danger - this.lastDanger) > 0.025 || Math.abs(cold - this.lastCold) > 0.025) {
      this.lastDanger = danger;
      this.lastCold = cold;
      this.fxStatus.style.setProperty('--danger', (danger * 0.82).toFixed(2));
      this.fxStatus.style.setProperty('--cold', (cold * 0.7).toFixed(2));
    }

    // Compass
    for (const { el, bearing } of this.compassLabels) {
      const rel = normalizeAngle(bearing + v.yawDeg);
      if (Math.abs(rel) > 82) {
        if (el.style.display !== 'none') el.style.display = 'none';
        continue;
      }
      if (el.style.display === 'none') el.style.display = '';
      el.style.left = `${50 + rel * 0.62}%`;
      const fade = clamp((82 - Math.abs(rel)) / 16, 0, 1);
      el.style.opacity = String((bearing % 90 === 0 ? 0.85 : 0.5) * fade);
    }
    const targetEl = $('compass-target');
    if (v.targetRel !== null && v.targetDistCompass !== null) {
      const rel = v.targetRel;
      if (Math.abs(rel) <= 80) {
        targetEl.style.display = '';
        targetEl.style.left = `${clamp(50 + rel * 0.62, 6, 94)}%`;
        targetEl.style.opacity = String(clamp((80 - Math.abs(rel)) / 12, 0, 1));
      } else {
        targetEl.style.display = 'none';
      }
      $('compass-caption').textContent = `${v.targetLabel.toUpperCase()} · ${Math.round(v.targetDistCompass)} M`;
    } else {
      targetEl.style.display = 'none';
      $('compass-caption').textContent = v.inRelay ? 'THE RELAY · BELOW THE FOREST' : 'NO ACTIVE SIGNAL';
    }
    const homeEl = $('compass-home');
    if (v.homeRel !== null && v.homeDist > 8 && Math.abs(v.homeRel) <= 80) {
      homeEl.style.display = '';
      homeEl.style.left = `${clamp(50 + v.homeRel * 0.62, 6, 94)}%`;
      homeEl.style.opacity = String(0.75 * clamp((80 - Math.abs(v.homeRel)) / 12, 0, 1));
    } else {
      homeEl.style.display = 'none';
    }
  }

  /* ------------------------------------------------------------------ */
  /* RADIO, TOASTS, FADE, NIGHT TRANSITION                               */
  /* ------------------------------------------------------------------ */

  showRadio(speaker: string, text: string, duration = 9000): void {
    window.clearTimeout(this.radioTimer);
    const panel = $('radio-panel');
    panel.classList.add('talking');
    $('radio-speaker').textContent = speaker;
    $('radio-status').textContent = 'RECEIVING';
    $('radio-text').textContent = text;
    this.radioTimer = window.setTimeout(() => {
      panel.classList.remove('talking');
      $('radio-speaker').textContent = 'CARRIER WAVE';
      $('radio-status').textContent = 'LISTENING';
      $('radio-text').textContent = 'Only the wind on this channel.';
    }, duration);
  }

  clearRadio(): void {
    window.clearTimeout(this.radioTimer);
    const panel = $('radio-panel');
    panel.classList.remove('talking');
    $('radio-speaker').textContent = 'CARRIER WAVE';
    $('radio-status').textContent = 'LISTENING';
    $('radio-text').textContent = 'Only the wind on this channel.';
  }

  toast(text: string, tone: 'info' | 'good' | 'warn' | 'memory' = 'info', duration = 3200): void {
    while (this.toastsEl.children.length >= 3) {
      this.toastsEl.firstElementChild?.remove();
    }
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    el.textContent = text;
    el.style.animationDuration = `0.3s, 0.45s`;
    el.style.animationDelay = `0s, ${(duration / 1000).toFixed(2)}s`;
    this.toastsEl.appendChild(el);
    window.setTimeout(() => el.remove(), duration * 1000 + 600);
  }

  fadeTo(black: boolean, ms = 550): Promise<void> {
    this.fadeEl.style.transitionDuration = `${ms}ms`;
    if (black) {
      this.fadeEl.classList.remove('clear');
    } else {
      // Force a frame so the transition runs from the current state.
      void this.fadeEl.offsetWidth;
      this.fadeEl.classList.add('clear');
    }
    return new Promise((resolve) => window.setTimeout(resolve, ms + 40));
  }

  showNightOverlay(night: number, title: string, line: string, lines: string[], onDone: () => void): void {
    window.clearTimeout(this.nightTimer);
    this.nightActive = true;
    this.nightStartedAt = Date.now();
    this.nightCallback = onDone;
    $('night-kicker').textContent = `NIGHT ${pad2(night)}`;
    $('night-title').textContent = title;
    $('night-line').textContent = line;
    const list = $('night-lines');
    list.innerHTML = '';
    lines.forEach((ln, i) => {
      const li = document.createElement('li');
      li.textContent = ln;
      li.style.animationDelay = `${0.25 + i * 0.18}s`;
      list.appendChild(li);
    });
    this.nightOverlay.classList.add('active');
    this.nightTimer = window.setTimeout(() => this.dismissNightOverlay(), 5200);
  }

  dismissNightOverlay(): void {
    if (!this.nightActive) return;
    this.nightActive = false;
    window.clearTimeout(this.nightTimer);
    this.nightOverlay.classList.remove('active');
    const cb = this.nightCallback;
    this.nightCallback = null;
    if (cb) cb();
  }

  /* ------------------------------------------------------------------ */
  /* MODAL PLUMBING                                                      */
  /* ------------------------------------------------------------------ */

  private showModal(kind: ModalKind, html: string): void {
    this.modal = kind;
    this.modalRoot.innerHTML = html;
    this.modalRoot.classList.remove('hidden');
    this.modalRoot.scrollTop = 0;
  }

  closeModal(): void {
    this.modal = null;
    this.modalRoot.classList.add('hidden');
    this.modalRoot.innerHTML = '';
  }

  closeEnding(): void {
    this.endingRoot.classList.add('hidden');
    this.endingRoot.innerHTML = '';
    this.endingRoot.classList.remove('become');
  }

  private bindCancel(root: ParentNode = this.modalRoot): void {
    root.querySelectorAll<HTMLElement>('[data-action="cancel"]').forEach((el) => {
      el.addEventListener('click', () => this.actions.onCancelModal());
    });
  }

  /* ------------------------------------------------------------------ */
  /* BUILD WORKBENCH                                                     */
  /* ------------------------------------------------------------------ */

  openBuildMenu(inv: Inventory): void {
    const bank = RESOURCE_KEYS.map((key) => {
      const meta = INVENTORY_META[key];
      return `<span class="bank-chip"><i style="--c:${meta.color}"></i><span>${meta.short}</span>${inv[key]}</span>`;
    }).join('');

    const cards = BUILD_ITEMS.map((item) => {
      const affordable = Object.entries(item.cost).every(([k, n]) => inv[k as ResourceKey] >= (n ?? 0));
      const cost = Object.entries(item.cost)
        .map(([k, n]) => {
          const key = k as ResourceKey;
          const missing = inv[key] < (n ?? 0);
          return `<span class="cost-chip${missing ? ' missing' : ''}">${INVENTORY_META[key].name} ${n}</span>`;
        })
        .join('');
      return `
        <button class="build-card" type="button" data-build="${item.id}" ${affordable ? '' : 'disabled'}>
          <span class="bc-key">${item.hotkey}</span>
          <div class="bc-top">
            <span class="bc-icon">${ICONS[item.id]}</span>
            <span class="bc-name">${item.name}</span>
          </div>
          <div class="bc-tag">${item.tag}</div>
          <div class="bc-desc">${item.desc}</div>
          <div class="bc-cost">${cost}</div>
        </button>`;
    }).join('');

    this.showModal(
      'build',
      `<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">CAMP WORKBENCH</div>
            <h2>What will you leave behind?</h2>
            <p class="sub">Everything you build becomes a memory. The forest may copy it after dark.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close workbench">✕</button>
        </div>
        <div class="sheet-meta-row">
          <div class="resource-bank">${bank}</div>
          <span class="memory-note">SELECT A STRUCTURE TO PLACE IT IN THE WORLD</span>
        </div>
        <div class="build-grid">${cards}</div>
        <div class="sheet-foot">
          <span class="foot-hint">1–9 QUICK SELECT · LEFT CLICK PLACE · RIGHT CLICK CANCEL · B / ESC CLOSE</span>
        </div>
      </div>`,
    );

    this.modalRoot.querySelectorAll<HTMLButtonElement>('.build-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.build as BuildType;
        this.actions.onSelectBuild(id);
      });
    });
    this.bindCancel();
  }

  /* ------------------------------------------------------------------ */
  /* FIELD JOURNAL                                                       */
  /* ------------------------------------------------------------------ */

  openJournal(state: GameState, imitation: number): void {
    const found = new Set(state.clues);
    const foundCount = state.clues.length;
    const items = CLUE_ORDER.map((id, idx) => {
      const clue = CLUES[id];
      if (!found.has(id)) {
        return `<div class="clue-item locked">
          <span class="clue-icon">?</span>
          <span class="clue-text"><strong>Unrecovered memory ${pad2(idx + 1)}</strong><small>Still out there in the dark.</small></span>
        </div>`;
      }
      const tag = clue.kind === 'core' ? 'CORE' : clue.kind === 'recording' ? 'REC' : 'NOTE';
      return `<button class="clue-item${clue.kind === 'core' ? ' core' : ''}" type="button" data-clue="${id}">
        <span class="clue-icon">${tag}</span>
        <span class="clue-text"><strong>${esc(clue.title)}</strong><small>${esc(clue.meta)}</small></span>
        <span class="clue-open">OPEN →</span>
      </button>`;
    }).join('');

    const builds = state.memory.buildsPlaced;
    const dist = Math.round(state.memory.distance);
    const stats = `
      <div class="jm-stats">
        <div class="jm-stat"><span>NIGHTS</span><strong>${state.memory.nightsSurvived + 1}</strong></div>
        <div class="jm-stat"><span>STEPS</span><strong>${state.memory.steps}</strong></div>
        <div class="jm-stat"><span>DISTANCE</span><strong>${dist} m</strong></div>
        <div class="jm-stat"><span>BUILDS</span><strong>${builds}</strong></div>
      </div>`;

    const insights = MEMORY_INSIGHTS.map((insight) => `<li>${esc(insight)}</li>`).join('');

    this.showModal(
      'journal',
      `<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">FIELD JOURNAL · ${pad2(foundCount)} / ${CLUE_ORDER.length} FRAGMENTS</div>
            <h2>What have you learned?</h2>
            <p class="sub">Read what you have found. Watch what the forest has learned from you.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close journal">✕</button>
        </div>
        <div class="journal-grid">
          <div class="clue-list">${items}</div>
          <div class="journal-memory">
            <div class="jm-title"><strong>FOREST MEMORY</strong><span>IMITATION ${Math.round(clamp(imitation, 0, 100))}%</span></div>
            <div class="heatmap-wrap"><canvas id="journal-heatmap" width="640" height="484"></canvas></div>
            <div class="heatmap-legend"><span>WHERE YOU WALK BECOMES WHERE IT BUILDS</span><span>N ↑</span></div>
            ${stats}
            <ul class="insights">${insights}</ul>
          </div>
        </div>
        <div class="sheet-foot">
          <span class="foot-hint">TAB / ESC TO CLOSE</span>
          <button class="text-btn" type="button" data-action="cancel">CLOSE JOURNAL <span>→</span></button>
        </div>
      </div>`,
    );

    this.modalRoot.querySelectorAll<HTMLButtonElement>('.clue-item[data-clue]').forEach((btn) => {
      btn.addEventListener('click', () => this.actions.onClueOpen(btn.dataset.clue as ClueId));
    });
    this.bindCancel();
    this.drawHeatmap(state);
  }

  private drawHeatmap(state: GameState): void {
    const canvas = document.getElementById('journal-heatmap') as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    const span = 176;
    const px = (v: number) => ((v + span / 2) / span) * W;
    const py = (v: number) => ((v + span / 2) / span) * H;

    ctx.fillStyle = '#041012';
    ctx.fillRect(0, 0, W, H);

    // faint grid
    ctx.strokeStyle = 'rgba(122,182,184,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 11; i++) {
      const gx = (i / 11) * W;
      const gy = (i / 11) * H;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
    // concentric rings
    ctx.strokeStyle = 'rgba(122,182,184,0.09)';
    for (const r of [22, 44, 66, 86]) {
      ctx.beginPath();
      ctx.ellipse(px(0), py(0), (r / span) * W, (r / span) * H, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Heat cells
    const entries = Object.entries(state.pathMemory);
    let max = 1;
    for (const [, v] of entries) max = Math.max(max, v);
    const cellW = (4 / span) * W;
    const cellH = (4 / span) * H;
    for (const [key, value] of entries) {
      if (value <= 0) continue;
      const [gx, gz] = key.split(',').map(Number);
      if (!Number.isFinite(gx) || !Number.isFinite(gz)) continue;
      const x = gx * 4;
      const z = gz * 4;
      const t = Math.pow(clamp(value / max, 0, 1), 0.6);
      const r = Math.round(45 + t * 210);
      const g = Math.round(135 + t * 45);
      const b = Math.round(165 - t * 80);
      const a = 0.12 + t * 0.78;
      const sx = px(x);
      const sy = py(z);
      if (sx < -cellW || sy < -cellH || sx > W || sy > H) continue;
      ctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(2)})`;
      ctx.fillRect(sx, sy, cellW - 1, cellH - 1);
    }

    // Landmarks and camp
    const marks: Array<[number, number, string, string]> = [
      [0, 0, 'CAMP', '#ffb056'],
      [8, -46, 'RANGER', '#d6e5df'],
      [58, -10, 'TOWER', '#d6e5df'],
      [-56, -18, 'ECHO', '#d6e5df'],
      [36, -42, 'RELAY', '#d6e5df'],
    ];
    ctx.font = '600 15px "IBM Plex Mono", monospace';
    for (const [mx, mz, label, color] of marks) {
      const x = px(mx);
      const y = py(mz);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = color;
      ctx.fillRect(-4, -4, 8, 8);
      ctx.restore();
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.fillText(label, x + 9, y + 5);
    }

    // Border ticks
    ctx.strokeStyle = 'rgba(127,227,230,0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0.5, 0.5, W - 1, H - 1);
    ctx.fillStyle = 'rgba(127,227,230,0.5)';
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('BLACKPINE SECTOR · 176 M', 14, H - 14);
  }

  /* ------------------------------------------------------------------ */
  /* NOTE READER                                                         */
  /* ------------------------------------------------------------------ */

  openNote(clue: ClueDef, isNew: boolean): void {
    const id = clue.id;
    const recording = clue.kind === 'recording' || clue.kind === 'core';
    const kindLabel =
      clue.kind === 'core' ? 'RECOVERED ECHO CORE' : clue.kind === 'recording' ? 'AUDIO LOG // TRANSCRIPT' : 'RECOVERED DOCUMENT';
    const waves = recording
      ? `<div class="rec-bar"><div class="rec-wave" aria-hidden="true">${Array.from({ length: 22 })
          .map(() => '<i></i>')
          .join('')}</div><span class="rec-label">PLAYBACK RECOVERED · TRANSCRIPT ONLY</span></div>`
      : '';
    const tag =
      clue.kind === 'core' ? 'MEMORY FRAGMENT SECURED' : clue.kind === 'recording' ? 'RECORDING ARCHIVED' : 'DOCUMENT ARCHIVED';
    this.showModal(
      'note',
      `<article class="paper-sheet${recording ? ' recording' : ''}" data-clue-id="${id}">
        <div class="note-meta"><span>${kindLabel}</span><span>${esc(clue.meta)}</span></div>
        <h2 class="note-title">${esc(clue.title)}${isNew ? '<span class="new-badge">NEW</span>' : ''}</h2>
        <div class="note-source">${esc(clue.source)}</div>
        ${waves}
        <div class="note-body">${paragraphs(clue.body)}</div>
        <div class="note-footer">
          <span class="note-tag">${tag}</span>
          <button class="btn ghost small" type="button" data-action="cancel">CLOSE <span class="btn-arrow">→</span></button>
        </div>
      </article>`,
    );
    this.bindCancel();
  }

  /* ------------------------------------------------------------------ */
  /* REST, PAUSE, MANUAL, CONFIRM, DEATH                                 */
  /* ------------------------------------------------------------------ */

  openRest(nextNight: number, lines: string[]): void {
    const meta = getNightMeta(nextNight);
    const items = lines.map((line) => `<li>${esc(line)}</li>`).join('');
    this.showModal(
      'rest',
      `<div class="sheet narrow confirm-sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">LET THE NIGHT TURN</div>
            <h2>Rest until Night ${pad2(nextNight)}?</h2>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Cancel rest">✕</button>
        </div>
        <p class="sub">The fire will hold. When you wake, Night ${pad2(nextNight)} — ${esc(meta.title)} — will have already rearranged itself around what the forest remembers.</p>
        <ul class="confirm-list">${items}</ul>
        <div class="sheet-actions">
          <button class="btn ghost" type="button" data-action="cancel">NOT YET</button>
          <button class="btn primary" type="button" data-action="rest">CLOSE YOUR EYES <span class="btn-arrow">→</span></button>
        </div>
        <div class="foot-hint" style="margin-top:14px">YOU CAN ALSO LET THE NIGHT END NATURALLY AT DAWN.</div>
      </div>`,
    );
    this.modalRoot.querySelector<HTMLElement>('[data-action="rest"]')?.addEventListener('click', () => this.actions.onConfirmRest());
    this.bindCancel();
  }

  openPause(settings: Settings, note?: string): void {
    const sens = Math.round(settings.sensitivity * 100) / 100;
    const vol = Math.round(settings.volume * 100);
    this.showModal(
      'pause',
      `<div class="sheet narrow">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">SIGNAL HELD</div>
            <h2>Paused</h2>
            <p class="sub">${esc(note ?? 'The forest waits. It is patient.')}</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Resume">✕</button>
        </div>
        <div class="pause-actions">
          <button class="btn primary full" type="button" data-pause="resume"><span>RESUME JOURNEY</span><span class="btn-arrow">→</span></button>
          <button class="btn ghost full" type="button" data-pause="title"><span>SAVE &amp; RETURN TO TITLE</span><span class="btn-arrow">↩</span></button>
        </div>
        <div class="settings-grid">
          <label class="setting-row"><span>Look sensitivity</span><input id="set-sens" type="range" min="0.4" max="2" step="0.05" value="${sens}" /><output id="set-sens-out">${sens.toFixed(2)}×</output></label>
          <label class="setting-row"><span>Master volume</span><input id="set-vol" type="range" min="0" max="100" step="1" value="${vol}" /><output id="set-vol-out">${vol}%</output></label>
        </div>
        <div class="foot-hint" style="margin-top:16px">YOUR PROGRESS IS SAVED AUTOMATICALLY AT KEY MOMENTS AND EVERY 15 SECONDS.</div>
      </div>`,
    );
    const next: Settings = { ...settings };
    const sensEl = document.getElementById('set-sens') as HTMLInputElement;
    const volEl = document.getElementById('set-vol') as HTMLInputElement;
    sensEl.addEventListener('input', () => {
      next.sensitivity = Number(sensEl.value);
      $('set-sens-out').textContent = `${next.sensitivity.toFixed(2)}×`;
      this.actions.onSettingsChange({ ...next });
    });
    volEl.addEventListener('input', () => {
      next.volume = Number(volEl.value) / 100;
      $('set-vol-out').textContent = `${Math.round(next.volume * 100)}%`;
      this.actions.onSettingsChange({ ...next });
    });
    this.modalRoot.querySelector<HTMLElement>('[data-pause="resume"]')?.addEventListener('click', () => this.actions.onResume());
    this.modalRoot.querySelector<HTMLElement>('[data-pause="title"]')?.addEventListener('click', () => this.actions.onReturnTitle());
    this.bindCancel();
  }

  openManual(): void {
    this.showModal(
      'manual',
      `<div class="sheet medium">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">FIELD MANUAL</div>
            <h2>How to survive the loop</h2>
            <p class="sub">Three nights. Three Echo Cores. One machine under the forest.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close manual">✕</button>
        </div>
        <div class="manual-grid">
          <div class="manual-block">
            <h3>The Loop</h3>
            <p>You wake beside a cold fire ring. Ranger Station 07 lies north. Recover Echo Core Alpha there, then build a campfire and rest to turn the night.</p>
            <p>On Night 02 the relay tower rises in the east and Echo Core Beta appears. On Night 03 the Echo Cabin rises in the west with Core Gamma. With all three cores, enter the Relay bunker in the north-east and face the Memory Engine.</p>
            <p><strong style="color:#d9f7f8">The forest remembers.</strong> Every structure you build may be copied outside your camp. Paths you walk often grow standing stones. Trees move, and resources move with them.</p>
          </div>
          <div class="manual-block">
            <h3>Controls</h3>
            <ul>
              <li><kbd>W A S D</kbd><span>Move. Hold <kbd>SHIFT</kbd> to run.</span></li>
              <li><kbd>MOUSE</kbd><span>Look around. Click the world if the cursor reappears.</span></li>
              <li><kbd>E</kbd><span>Interact: gather, read, take cores, rest, enter the Relay.</span></li>
              <li><kbd>F</kbd><span>Toggle your flashlight. A steady beam repels a Hollow.</span></li>
              <li><kbd>B</kbd><span>Open the camp workbench. <kbd>LMB</kbd> places, <kbd>RMB</kbd> cancels.</span></li>
              <li><kbd>TAB</kbd><span>Open the field journal and forest memory map.</span></li>
              <li><kbd>R</kbd><span>Radio pulse: reveal resources, push Hollow back.</span></li>
              <li><kbd>G</kbd><span>Eat a ration to restore hunger.</span></li>
            </ul>
          </div>
          <div class="manual-block">
            <h3>Staying Alive</h3>
            <p><strong>Warmth, Hunger, Resolve, Body.</strong> Cold and hunger drain your body. Stand near fire or lanterns to warm up. Eat rations from crates.</p>
            <p>Hollow figures stalk you outside safe light. Campfires and Hush Wards hold them back. A flashlight beam aimed at one for a moment, or a radio pulse, makes it retreat.</p>
          </div>
          <div class="manual-block">
            <h3>What the Forest Copies</h3>
            <p>It cannot invent. After each night it copies your built structures into cold glass echoes, raises stones along your most-used trail cells, and moves trees. Large camps leave a larger impression.</p>
            <p>You can end the loop in two ways. Both are waiting at the Memory Engine. Neither is free.</p>
          </div>
        </div>
        <div class="sheet-foot">
          <span class="foot-hint">HEADPHONES RECOMMENDED · KEYBOARD + MOUSE REQUIRED</span>
          <button class="btn ghost small" type="button" data-action="cancel">CLOSE MANUAL</button>
        </div>
      </div>`,
    );
    this.bindCancel();
  }

  openNewConfirm(): void {
    this.showModal(
      'newgame',
      `<div class="sheet narrow confirm-sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">BEGIN AGAIN</div>
            <h2>Start a new arrival?</h2>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Cancel">✕</button>
        </div>
        <p class="sub">A saved journey already exists. Starting over will erase your current camp, clues, and forest memory.</p>
        <ul class="confirm-list">
          <li>Your cabin and placed structures will be lost.</li>
          <li>Your journal and Echo Cores will reset.</li>
          <li>Night begins again at Night 01 — The Signal.</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn ghost" type="button" data-action="cancel">KEEP MY JOURNEY</button>
          <button class="btn danger" type="button" data-newgame="confirm">BEGIN AGAIN</button>
        </div>
      </div>`,
    );
    this.modalRoot.querySelector<HTMLElement>('[data-newgame="confirm"]')?.addEventListener('click', () => this.actions.onConfirmNewGame());
    this.bindCancel();
  }

  openDeath(cause?: string): void {
    this.showModal(
      'death',
      `<div class="sheet narrow confirm-sheet">
        <div class="eyebrow" style="color:var(--red)">THE NIGHT CLOSED OVER YOU</div>
        <h2>The forest took you.</h2>
        <p class="sub">${esc(cause ?? 'Cold, hunger, or something in the trees caught up with you. The clearing still remembers your name.')}</p>
        <ul class="confirm-list">
          <li>You wake beside the cold fire ring.</li>
          <li>Warmth and body return to a weak flicker.</li>
          <li>You lose a quarter of what you carried.</li>
          <li>The forest does not forget. Your buildings remain.</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn primary" type="button" data-death="respawn">WAKE BESIDE THE CLEARING <span class="btn-arrow">→</span></button>
        </div>
      </div>`,
    );
    this.modalRoot.querySelector<HTMLElement>('[data-death="respawn"]')?.addEventListener('click', () => this.actions.onRespawn());
  }

  /* ------------------------------------------------------------------ */
  /* FINALE                                                              */
  /* ------------------------------------------------------------------ */

  openEndingChoice(): void {
    const cores = (['alpha', 'beta', 'gamma'] as const)
      .map((id) => `<span class="core-chip">◆ ${CORE_LABEL[id]}</span>`)
      .join('');
    this.showModal(
      'ending-choice',
      `<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">THE RELAY · MEMORY ENGINE</div>
            <h2>One last choice.</h2>
            <p class="sub">Three cores turn inside the engine. Wren's voice has gone quiet. The forest is listening for what you do next.</p>
          </div>
        </div>
        <div class="cores-installed"><span>CORES INSTALLED</span>${cores}<span>· 3 / 3</span></div>
        <div class="ending-choice-grid">
          <div class="choice-card sever">
            <span class="choice-kicker">ENDING I</span>
            <h3>Sever the Loop</h3>
            <p>Break the anchor and let the archive collapse. The copied cabins, the borrowed fires, the voices it kept — all of it ends. Morning returns. You walk out with almost nothing, and almost nothing is yours.</p>
            <button class="btn primary" type="button" data-ending="sever"><span>SEVER THE LOOP</span><span class="btn-arrow">→</span></button>
          </div>
          <div class="choice-card become">
            <span class="choice-kicker">ENDING II</span>
            <h3>Become the Signal</h3>
            <p>Take Wren's place at the engine. The loop settles. Every lost thing the forest holds stays alive, and someone new will wake in a copied cabin tomorrow. You will guide them. You will never leave.</p>
            <button class="btn cyan" type="button" data-ending="become"><span>BECOME THE SIGNAL</span><span class="btn-arrow">→</span></button>
          </div>
        </div>
        <div class="sheet-foot">
          <span class="foot-hint">THIS CHOICE CANNOT BE UNDONE. BOTH ENDINGS ARE SAVED TO YOUR JOURNAL.</span>
        </div>
      </div>`,
    );
    this.modalRoot.querySelectorAll<HTMLElement>('[data-ending]').forEach((btn) => {
      btn.addEventListener('click', () => this.actions.onChooseEnding(btn.dataset.ending as EndingId));
    });
  }

  showEnding(ending: EndingId, stats: EndingStats): void {
    const data = ENDINGS[ending];
    this.closeModal();
    this.hideHud();
    this.endingRoot.className = `ending-root${ending === 'become' ? ' become' : ''}`;
    const paras = data.paragraphs
      .map((p, i) => `<p style="animation-delay:${(0.7 + i * 0.45).toFixed(2)}s">${esc(p)}</p>`)
      .join('');
    this.endingRoot.innerHTML = `
      <div class="ending-inner">
        <div class="ending-kicker">${esc(data.kicker)}</div>
        <h2 class="ending-title">${esc(data.title)}</h2>
        <div class="ending-body">${paras}</div>
        <div class="ending-last">${esc(data.lastLine)}</div>
        <div class="ending-stats">
          <div class="ending-stat"><span>NIGHTS SURVIVED</span><strong>${pad2(stats.nights)}</strong></div>
          <div class="ending-stat"><span>FRAGMENTS</span><strong>${stats.clues} / ${CLUE_ORDER.length}</strong></div>
          <div class="ending-stat"><span>STRUCTURES LEFT</span><strong>${stats.builds}</strong></div>
          <div class="ending-stat"><span>WALKED</span><strong>${Math.round(stats.distance)} m</strong></div>
          <div class="ending-stat"><span>ECHO CORES</span><strong>${stats.cores} / 3</strong></div>
        </div>
        <div class="ending-actions">
          <button class="btn ghost" type="button" data-end="title"><span>RETURN TO TITLE</span><span class="btn-arrow">↩</span></button>
          <button class="btn ${ending === 'become' ? 'cyan' : 'primary'}" type="button" data-end="again"><span>BEGIN AGAIN</span><span class="btn-arrow">→</span></button>
        </div>
      </div>`;
    this.endingRoot.classList.remove('hidden');
    this.endingRoot.scrollTop = 0;
    this.endingRoot.querySelector<HTMLElement>('[data-end="title"]')?.addEventListener('click', () => this.actions.onReturnTitle());
    this.endingRoot.querySelector<HTMLElement>('[data-end="again"]')?.addEventListener('click', () => this.actions.onPlayAgain());
  }
}

