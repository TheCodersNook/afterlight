import * as THREE from 'three';

let cachedGlow: THREE.CanvasTexture | null = null;

export function makeGlowTexture(): THREE.CanvasTexture {
  if (cachedGlow) return cachedGlow;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.22, 'rgba(255,255,255,0.78)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.22)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedGlow = tex;
  return tex;
}

export interface SignOptions {
  bg?: string;
  fg?: string;
  accent?: string;
  border?: string;
}

export function makeSignTexture(lines: string[], options: SignOptions = {}): THREE.CanvasTexture {
  const w = 768;
  const h = 320;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const bg = options.bg ?? '#0d1718';
  const fg = options.fg ?? '#e5d9bb';
  const accent = options.accent ?? '#e2a45b';
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  // Brushed / weathered noise
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.035})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, Math.random() * 90 + 10, Math.random() * 2 + 1);
  }
  ctx.strokeStyle = options.border ?? 'rgba(226,164,91,0.55)';
  ctx.lineWidth = 5;
  ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.strokeStyle = 'rgba(229,217,187,0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const main = lines[0] ?? '';
  const sub = lines[1] ?? '';
  ctx.fillStyle = accent;
  ctx.fillRect(w / 2 - 44, 54, 88, 4);
  ctx.fillStyle = fg;
  ctx.font = '700 86px Cinzel, Georgia, serif';
  ctx.fillText(main, w / 2, 142, w - 120);
  if (sub) {
    ctx.fillStyle = accent;
    ctx.font = '600 36px "Barlow Condensed", "Arial Narrow", sans-serif';
    const chars = sub.toUpperCase().split('');
    ctx.fillText(chars.join('\u2009'), w / 2, 232, w - 110);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeScreenTexture(kind: 'tower' | 'relay' | 'terminal' | 'wall'): THREE.CanvasTexture {
  const w = 640;
  const h = 360;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = kind === 'wall' ? '#02080b' : '#041216';
  ctx.fillRect(0, 0, w, h);

  if (kind === 'wall') {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(41,189,214,0.12)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#c9fbff';
    ctx.shadowColor = '#45d9f0';
    ctx.shadowBlur = 26;
    ctx.font = '700 112px Cinzel, Georgia, serif';
    ctx.fillText('AFTERLIGHT', w / 2, 160, w - 40);
    ctx.shadowBlur = 12;
    ctx.font = '600 30px "Barlow Condensed", sans-serif';
    ctx.fillStyle = '#6ce2f2';
    ctx.fillText('M E M O R Y   A N C H O R   ·   0 9', w / 2, 238);
    ctx.fillStyle = 'rgba(108,226,242,0.4)';
    ctx.fillRect(120, 272, w - 240, 2);
    ctx.font = '500 20px "IBM Plex Mono", monospace';
    ctx.fillStyle = 'rgba(160,236,244,0.7)';
    ctx.fillText('BLACKPINE FOREST  //  LOOP ACTIVE  //  03 CORES', w / 2, 312);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Grid
  ctx.strokeStyle = 'rgba(89,208,226,0.11)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const labels: Record<string, [string, string[]]> = {
    tower: ['RELAY TOWER 07', ['SIGNAL LOCK: 87.6 MHz', 'MEMORY DENSITY: 0.82', 'ECHO SOURCE: UNKNOWN']],
    relay: ['AFTERLIGHT // ENGINE', ['CORES: 0 / 3', 'ANCHOR STABILITY: 61%', 'SUBJECT 09: AWAKE']],
    terminal: ['MEMORY ENGINE', ['SELECT PROCESS', '> SEVER LOOP', '> BECOME SIGNAL']],
  };
  const [title, rows] = labels[kind] ?? labels.terminal;
  ctx.fillStyle = '#8cecf5';
  ctx.shadowColor = '#40d4e8';
  ctx.shadowBlur = 12;
  ctx.font = '700 40px "IBM Plex Mono", monospace';
  ctx.fillText(title, 34, 62);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(140,236,245,0.8)';
  ctx.font = '500 24px "IBM Plex Mono", monospace';
  rows.forEach((row, i) => {
    ctx.fillText(row, 34, 118 + i * 42);
  });
  // Waveform
  ctx.strokeStyle = '#ffb056';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 30; x < w - 30; x += 5) {
    const y = 292 + Math.sin(x * 0.04) * 18 * Math.sin(x * 0.011) + Math.sin(x * 0.17) * 6;
    if (x === 30) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  if (kind === 'terminal') {
    ctx.strokeStyle = 'rgba(255,176,86,0.75)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 78, w - 52, 174);
    ctx.fillStyle = '#ffb056';
    ctx.fillRect(46, 98, 12, 22);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeHazardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#0b0e0e';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#d49a3f';
  for (let x = -64; x < 300; x += 56) {
    ctx.beginPath();
    ctx.moveTo(x, 64);
    ctx.lineTo(x + 28, 64);
    ctx.lineTo(x + 76, 0);
    ctx.lineTo(x + 48, 0);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.35})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 64, Math.random() * 14 + 2, Math.random() * 3 + 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
