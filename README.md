# AFTERLIGHT

**The forest remembers.**

A first-person survival, exploration, building, and mystery game that runs in the browser.

> **Play now:** https://thecodersnook.github.io/afterlight/

You wake in Blackpine Forest with a flashlight, a strange radio, and no memory. Every night the forest rebuilds itself around you: copying your paths, echoing your camp, and hiding the truth about the Relay beneath the trees. Survive three nights, recover three Echo Cores, and decide what happens to the loop.

This is a complete, playable browser vertical slice — a self-contained web game built with Three.js, not a full Unreal/Unity AAA production. All 3D art, textures, UI, and sound are generated in code.

## What's in the game

- **Three-night story arc** with a beginning, an underground finale, and two endings.
- **The forest remembers.** The cells you walk most become glowing waystones. Structures you build are copied as glassy "echo" versions of your camp. Trees and resource nodes move between nights.
- **Build from scratch.** Campfire, floor, wall, doorway, roof, bed, lantern, ward, and signal beacon, with a live placement hologram and footprint checks.
- **Survive.** Manage warmth, hunger, resolve, and body. Eat rations, rest by firelight, and use your flashlight beam or radio pulse to repel the Hollows that stalk the dark.
- **Investigate.** Explore Ranger Station 07, Relay Tower 07, the Echo Cabin, and Relay 09. Read notes, play recordings, and collect Echo Core Alpha, Beta, and Gamma.
- **Finale.** Unlock the Relay with all three cores and confront the Memory Engine. Choose to **Sever the Loop** or **Become the Signal**.
- **Atmosphere.** Procedural sky, volumetric-feeling fog, dynamic flashlight shadows, bloom, synthesized ambient audio, and a mission-style field radio.
- **Persistence.** Progress, builds, memory, and settings save to `localStorage`; resume from the title screen.

## Controls

| Input | Action |
| --- | --- |
| `W` `A` `S` `D` | Move |
| Mouse | Look (click the world to capture the mouse; drag-look works without capture) |
| `Shift` | Sprint |
| Arrow keys | Turn / tilt the view without mouse capture |
| `E` | Interact, gather, read, take cores, rest |
| `F` | Toggle flashlight |
| `R` | Radio pulse (reveals nearby resources and repels Hollows) |
| `G` | Eat a ration |
| `B` | Open the workbench |
| `Tab` / `J` | Journal and field manual |
| `Esc` | Pause, settings, return to title |

In build mode: **left click** places, **right click** cancels, and **`B`** returns to the workbench. On the workbench, number keys `1`–`9` pick an item.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check, then build the static site into docs/
npm run preview  # serve the production build on http://localhost:4173
```

The production site is plain static files in `docs/` and is published with GitHub Pages from the `main` branch `/docs` folder.

## Tech

- [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/) (strict)
- [Three.js](https://threejs.org/) with `EffectComposer`, `UnrealBloomPass`, instanced foliage, and procedural canvas textures
- Web Audio API synthesis — no audio files
- Local fonts via `@fontsource` (Cinzel, Barlow Condensed, IBM Plex Mono)
- No backend, no runtime network requests, no external art assets

## Project layout

```text
index.html          HUD, title screen, overlays
src/main.ts         Boot and font/style imports
src/game.ts         Game loop, input, story flow, save system, debug helpers
src/world.ts        Procedural forest, night themes, collision, Hollows, memory visualisation
src/structures.ts   Ranger Station, Relay Tower, Echo Cabin, Relay bunker and interior
src/builders.ts     Player-buildable structures (real, echo, and ghost variants)
src/ui.ts           HUD, modals, journal, workbench, notes, endings
src/data.ts         Build costs, clues, radio script, night metadata, endings
src/audio.ts        Procedural Web Audio soundscape and SFX
src/textures.ts     Canvas-generated textures
src/style.css       All UI styling and responsive layout
docs/               Built static site published by GitHub Pages
```

## Notes for testers

A small QA hook is exposed at `window.__afterlight` (plus `window.__afterlightGame`) for automated checks: `startFresh()`, `teleport(x, z, yawDeg?, pitchDeg?)`, `lookAt(x, z, worldY)`, `give(key, n)`, `setNight(n)`, `openBuild()`, `place()`, `pulse()`, and `chooseEnding(id)`.

Best played on a desktop browser with hardware acceleration and headphones. Mouse capture and low-latency WebGL make the experience much smoother than software rendering.
