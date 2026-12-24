import { clamp } from './noise';

export interface AudioEnv {
  fire: number;
  danger: number;
  cold: number;
  inRelay: boolean;
}

type Env = Record<string, number>;

/**
 * AFTERLIGHT's entire soundscape is synthesised in the browser with the Web Audio API.
 * No external audio files are loaded.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfx: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private fireGain: GainNode | null = null;
  private dangerGain: GainNode | null = null;
  private started = false;
  private volume = 0.7;
  private muted = false;
  private firePopTimer = 0;
  private chimeTimer = 6;
  private heartTimer = 0;
  private env: AudioEnv = { fire: 0, danger: 0, cold: 0, inRelay: false };

  get ready(): boolean {
    return this.started && !!this.ctx;
  }

  async init(): Promise<void> {
    if (this.started) {
      if (this.ctx?.state === 'suspended') await this.ctx.resume();
      return;
    }
    const Ctor: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    try {
      const ctx = new Ctor();
      this.ctx = ctx;
      this.started = true;

      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : this.volume;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 20;
      comp.ratio.value = 5;
      comp.attack.value = 0.005;
      comp.release.value = 0.25;
      master.connect(comp);
      comp.connect(ctx.destination);
      this.master = master;

      const sfx = ctx.createGain();
      sfx.gain.value = 0.9;
      sfx.connect(master);
      this.sfx = sfx;

      // Two seconds of white noise powers wind, fire and footsteps.
      const len = Math.floor(ctx.sampleRate * 2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;

      this.buildWind(ctx, master);
      this.buildDrone(ctx, master);
      this.buildPad(ctx, master);
      this.buildFire(ctx, master);
      this.buildDanger(ctx, master);

      if (ctx.state === 'suspended') await ctx.resume();
    } catch {
      this.started = false;
      this.ctx = null;
    }
  }

  private loopNoise(ctx: AudioContext): AudioBufferSourceNode {
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    src.start();
    return src;
  }

  private lfo(ctx: AudioContext, frequency: number, depth: number, target: AudioParam): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = frequency;
    gain.gain.value = depth;
    osc.connect(gain);
    gain.connect(target);
    osc.start();
  }

  private buildWind(ctx: AudioContext, out: GainNode): void {
    const src = this.loopNoise(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = 0.14;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    this.lfo(ctx, 0.061, 180, filter.frequency);
    this.lfo(ctx, 0.093, 0.045, gain.gain);
    this.windFilter = filter;
    this.windGain = gain;
  }

  private buildDrone(ctx: AudioContext, out: GainNode): void {
    const gain = ctx.createGain();
    gain.gain.value = 0.055;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 230;
    filter.Q.value = 0.6;
    filter.connect(gain);
    gain.connect(out);
    const freqs = [43.65, 65.41, 87.31, 110.0];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f * (1 + (i === 3 ? 0.0025 : 0));
      const g = ctx.createGain();
      g.gain.value = i === 3 ? 0.16 : 0.36;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      if (i < 2) this.lfo(ctx, 0.031 + i * 0.017, 0.1, g.gain);
    });
    this.droneGain = gain;
  }

  private buildPad(ctx: AudioContext, out: GainNode): void {
    const gain = ctx.createGain();
    gain.gain.value = 0.035;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 640;
    filter.Q.value = 0.4;
    filter.connect(gain);
    gain.connect(out);
    const chord = [220.0, 261.63, 329.63, 392.0, 493.88];
    chord.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.detune.value = (i - 2) * 3.5;
      const g = ctx.createGain();
      g.gain.value = 0.11 + (i === 4 ? -0.04 : 0);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      this.lfo(ctx, 0.043 + i * 0.021, 0.08, g.gain);
    });
    this.lfo(ctx, 0.027, 180, filter.frequency);
    this.padGain = gain;
  }

  private buildFire(ctx: AudioContext, out: GainNode): void {
    const src = this.loopNoise(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 720;
    filter.Q.value = 0.55;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    this.lfo(ctx, 0.8, 170, filter.frequency);
    this.fireGain = gain;
  }

  private buildDanger(ctx: AudioContext, out: GainNode): void {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 150;
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 38;
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 57.3;
    const g2 = ctx.createGain();
    g2.gain.value = 0.35;
    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc1.start();
    osc2.start();
    this.lfo(ctx, 0.19, 0.04, gain.gain);
    this.dangerGain = gain;
  }

  setVolume(volume: number, muted: boolean): void {
    this.volume = clamp(volume, 0, 1);
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
  }

  update(dt: number, env: AudioEnv): void {
    this.env = env;
    const ctx = this.ctx;
    if (!ctx || !this.started) return;
    const t = ctx.currentTime;
    const fire = clamp(env.fire, 0, 1);
    const danger = clamp(env.danger, 0, 1);
    const padTarget = env.inRelay ? 0.065 : 0.032 + danger * 0.018;
    this.fireGain?.gain.setTargetAtTime(fire * 0.12, t, 0.25);
    this.dangerGain?.gain.setTargetAtTime(danger * 0.14 + env.cold * 0.05, t, 0.6);
    this.padGain?.gain.setTargetAtTime(padTarget, t, 1.4);
    this.windGain?.gain.setTargetAtTime(env.inRelay ? 0.018 : 0.13, t, 1.0);
    this.droneGain?.gain.setTargetAtTime(env.inRelay ? 0.085 : 0.052, t, 1.2);

    if (fire > 0.12) {
      this.firePopTimer -= dt;
      if (this.firePopTimer <= 0) {
        this.firePopTimer = 0.08 + Math.random() * 0.35;
        this.firePop(fire);
      }
    }
    this.chimeTimer -= dt;
    if (this.chimeTimer <= 0) {
      this.chimeTimer = 9 + Math.random() * 15;
      const notes = [440, 523.25, 587.33, 659.25, 783.99, 880];
      const f = notes[Math.floor(Math.random() * notes.length)];
      this.tone(f, 3.4, 'sine', 0.022, f * 0.997, 0, 0.8);
      if (Math.random() > 0.5) this.tone(f * 1.5, 2.6, 'sine', 0.011, f * 1.5, 0.35, 1.0);
    }

    const needHeart = danger > 0.25 || env.cold > 0.45;
    if (needHeart) {
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this.heartTimer = 0.82 - Math.min(0.25, danger * 0.22);
        const strength = 0.13 * Math.max(danger, env.cold * 0.8);
        this.thump(56, strength);
        setTimeout(() => this.thump(48, strength * 0.72), 160);
      }
    } else {
      this.heartTimer = 0;
    }
  }

  private firePop(fire: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfx || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 900 + Math.random() * 1800;
    filter.Q.value = 1.8;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    const amp = (0.025 + Math.random() * 0.075) * fire;
    g.gain.setValueAtTime(amp, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06 + Math.random() * 0.05);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfx);
    src.start(now, Math.random(), 0.16);
  }

  private thump(freq: number, gainValue: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.35, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.16);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), now + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(g);
    g.connect(this.sfx);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType,
    gainValue: number,
    slideTo?: number,
    delay = 0,
    attack = 0.01,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), now);
    if (slideTo !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(this.sfx);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private noiseBurst(
    duration: number,
    freq: number,
    q: number,
    gainValue: number,
    type: BiquadFilterType = 'bandpass',
    delay = 0,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfx || !this.noiseBuffer) return;
    const now = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfx);
    src.start(now, Math.random(), duration + 0.05);
  }

  click(): void {
    this.tone(620, 0.06, 'triangle', 0.04, 440);
  }

  select(): void {
    this.tone(330, 0.09, 'sine', 0.05, 494);
    this.tone(660, 0.14, 'sine', 0.03, 880, 0.05);
  }

  pickup(kind: 'wood' | 'stone' | 'fiber' | 'ember' | 'ration'): void {
    const base = { wood: 220, stone: 140, fiber: 392, ember: 587, ration: 330 }[kind];
    this.noiseBurst(0.09, base * 2, 1.1, 0.05);
    this.tone(base, 0.16, 'triangle', 0.055, base * 1.5, 0.02);
    if (kind === 'ember') this.tone(base * 2, 0.6, 'sine', 0.035, base * 2.02, 0.06, 0.05);
  }

  build(): void {
    this.noiseBurst(0.12, 180, 0.7, 0.12, 'lowpass');
    this.tone(92, 0.18, 'triangle', 0.09, 58);
    this.noiseBurst(0.08, 1300, 1.2, 0.05, 'bandpass', 0.07);
    this.tone(392, 0.2, 'sine', 0.035, 587, 0.1);
  }

  deny(): void {
    this.tone(130, 0.12, 'square', 0.025, 96);
  }

  step(sprint: boolean): void {
    this.noiseBurst(sprint ? 0.09 : 0.12, sprint ? 320 : 230, 0.8, sprint ? 0.07 : 0.045, 'lowpass');
    this.noiseBurst(0.04, 1900, 1.0, 0.012);
  }

  radioStart(): void {
    this.noiseBurst(0.26, 1500, 0.7, 0.055);
    this.tone(880, 0.05, 'sine', 0.03, 720, 0.02);
    this.tone(660, 0.06, 'sine', 0.025, 990, 0.1);
    this.noiseBurst(0.14, 900, 0.9, 0.035, 'bandpass', 0.18);
  }

  pulse(): void {
    this.noiseBurst(0.3, 500, 0.6, 0.04);
    this.tone(880, 0.55, 'sine', 0.085, 440, 0.02, 0.02);
    this.tone(880, 0.9, 'sine', 0.035, 440, 0.34, 0.03);
    this.tone(1320, 0.4, 'sine', 0.025, 660, 0.18);
  }

  damage(): void {
    this.noiseBurst(0.25, 130, 0.8, 0.16, 'lowpass');
    this.tone(70, 0.35, 'sawtooth', 0.07, 42);
    this.noiseBurst(0.12, 2400, 2.0, 0.05, 'bandpass', 0.02);
  }

  corePickup(): void {
    [392, 523.25, 659.25, 783.99].forEach((f, i) => {
      this.tone(f, 1.6, 'sine', 0.055, f * 1.002, i * 0.12, 0.04);
      this.tone(f * 2, 0.9, 'triangle', 0.015, f * 2, i * 0.12 + 0.02, 0.04);
    });
    this.noiseBurst(0.8, 5000, 0.8, 0.025, 'highpass');
  }

  nightShift(): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfx) return;
    const now = ctx.currentTime;
    // A low descending swell as the forest rearranges.
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(164.8, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 2.6);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.1, now + 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);
    osc.connect(g);
    g.connect(this.sfx);
    osc.start(now);
    osc.stop(now + 3.2);
    this.noiseBurst(2.4, 320, 0.4, 0.1, 'lowpass', 0.1);
    [659.25, 587.33, 440, 329.63].forEach((f, i) => {
      this.tone(f, 2.2, 'sine', 0.03, f * 0.995, 0.5 + i * 0.32, 0.15);
    });
  }

  gainBurst(): void {
    this.noiseBurst(0.08, 2600, 2.0, 0.05);
    this.tone(330, 0.12, 'square', 0.03, 495);
  }

  ending(): void {
    this.noiseBurst(2.8, 180, 0.5, 0.09, 'lowpass');
    [110, 220, 277.18, 329.63, 440, 554.37].forEach((f, i) => {
      this.tone(f, 5.5, 'sine', 0.045, f, i * 0.28, 1.4);
    });
  }
}
