import '@fontsource/cinzel/latin-400.css';
import '@fontsource/cinzel/latin-600.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/barlow-condensed/latin-400.css';
import '@fontsource/barlow-condensed/latin-500.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './style.css';
import { Game } from './game';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Fonts falling back is fine.
  }
  const canvas = document.getElementById('scene') as HTMLCanvasElement | null;
  if (!canvas) return;
  try {
    const game = new Game(canvas);
    (window as unknown as { __afterlightGame?: Game }).__afterlightGame = game;
  } catch (err) {
    console.error('AFTERLIGHT failed to start', err);
    const app = document.getElementById('app');
    if (app) {
      const box = document.createElement('div');
      box.style.cssText =
        'position:absolute;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:32px;background:#04090b;color:#e9eee8;text-align:center;font-family:Georgia,serif;';
      box.innerHTML =
        '<div><div style="font-size:12px;letter-spacing:.3em;color:#ffb056;margin-bottom:14px">AFTERLIGHT</div><h1 style="margin:0 0 12px;font-weight:600">The forest could not load.</h1><p style="max-width:520px;margin:0 auto;color:#9fb0a9;font-family:Arial,sans-serif;line-height:1.5">This game needs WebGL 2 and hardware acceleration. Try a current desktop browser such as Chrome, Edge, Firefox, or Safari with graphics acceleration enabled.</p></div>';
      app.appendChild(box);
    }
  }
}

void boot();
