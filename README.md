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
- **Atmosphere.** Procedural sky, volumetric light shafts, dynamic flashlight shadows, bloom, synthesized ambient audio, and a mission-style field radio.
- **The Moonwell.** A new pond south-west of camp with a fractal-branching elder tree, a ruined stone circle carved with glowing memory glyphs, wet clearcoat shoreline stones, cattail reeds, lily pads, lotus blooms, ferns, wildflowers, fallen logs, and glowing mushrooms.
- **Dense close-up detail.** 38 instanced meshes draw over 11,800 instances: 520 five-tier pines built from real woody boughs and folded needle fronds, 4,600 grass clumps, serrated ferns, wildflowers, glowing mushroom clusters, 950 curled autumn leaves on the ground, fallen mossy logs, ruin rubble, wet shore stones, floor pebbles, 12 mossy fringe rocks around camp, and multi-clump shrubs. Ferns, flowers and mushrooms form a lush ring around the camp clearing. The ground uses a 2048 px colour map with more leaf litter, warm earth patches and tiled normal, roughness and AO micro-detail.
- **First-person presence.** A gloved hand holds a detailed PBR flashlight (machined cooling fins, steel strike bezel, glowing lens, lanyard, wrist strap, fabric sleeve) in the lower-right of the view. It breathes, swings with each step, lags behind fast mouse turns and drops slightly while sprinting.
- **Living camp and sky.** The starting camp has a canvas A-frame tent with guy lines, bedroll and warm inner glow, a stacked woodpile with chopping block, log stools and a field pack. The sky adds a cratered painted moon, two halo layers, a second field of tinted bright stars, drifting lit clouds, a galactic band, slow star rotation and occasional shooting stars.
- **Atmosphere and creatures.** 39 drifting mist banks hug the forest floor and pond, 150 embers and 64 smoke puffs rise from lit fires, and Hollows are rebuilt as tall antlered revenants with a tattered lathe cloak, exposed rib hoops around a pulsing cyan core, four-clawed arms, fangs and glowing eyes. They stalk with swinging arms, reach when close and cower with raised arms when the flashlight beam burns them.
- **Persistence.** Progress, builds, memory, and settings save to `localStorage`; resume from the title screen.

## Rendering and simulation systems

All fifteen graphics features requested for the game are implemented as real, active systems in the rendering path:

| Feature | How it works in AFTERLIGHT |
| --- | --- |
| **Noise displacement** | Multi-octave 3D value-noise/fBm displacement on procedural boulders, pond pebbles, and ruin stones; the ground mesh and terrain height field are noise-generated too. The pond surface uses layered GPU sine-wave vertex displacement. |
| **Procedural modeling** | Every mesh is generated in code: the carved Moonwell basin, boulders, wet shore stones, mossy ruin blocks and rubble, fractal trees with buttress roots, multi-blade grass and fern clumps, wildflowers, cattail reeds, lily pads, lotus blossoms, glowing mushrooms, fallen logs, and all existing structures and buildables. No model files are loaded. |
| **Fractal branching** | A recursive 3D tree generator grows three tree variants (trunk → boughs → branches → satellite leaf sprays) up to four levels deep, used for 48 instanced forest trees plus 18 saplings. The elder tree on the pond's far bank uses a fifth recursion level and 14 instanced memory pods. |
| **Instancing** | `THREE.InstancedMesh` draws 38 meshes and over 11,800 instances: 520 five-tier forest pines (each tier is a whorl of 7 real boughs and 57 needle fronds, not a solid cone), shrubs built from leaf clumps, 4,600 grass clumps, 660 ferns, 190 wildflowers, 120 mushroom clusters, 950 fallen leaves, 16 fallen logs, 18 ruin blocks, 88 wet shore stones, 150 pebbles, 12 camp fringe rocks, rocks, fractal branches and canopies, 58 pond pebbles, 380 reed clumps, lily pads, instanced lotus petals, wind leaves, and more. |
| **PBR materials** | Metallic-roughness `MeshStandardMaterial` throughout, driven by 12 procedural PBR texture sets (up to 512 px albedo, normal, roughness and AO maps), plus clearcoat `MeshPhysicalMaterial` for wet shoreline stones, pond pebbles, floor pebbles, lily pads, and mossy boulders. A PMREM environment map adds image-based specular and diffuse response, and the terrain adds tiled ground micro-relief. |
| **Weathering** | The PBR generator bakes deep bark plates and lichen, overlapping slate shingle courses with mossy lips, wood grain/splits/knots, stone strata with cracks and moss, concrete formwork seams, brushed metal with rust blooms, leaf veins, and fabric weave. It is applied to every opaque standard material in the world (161 materials) through `weatherSceneMaterials`. |
| **Ambient occlusion** | An `SSAOPass` runs in the HDR post chain, and weathered materials also sample generated AO maps. Transparent light volumes, water, and glow meshes are masked out of the SSAO/Bokeh depth pre-passes, so the handheld flashlight cone leaves no dark shapes on screen. |
| **Water refraction** | The Moonwell water is a custom shader. Each frame the scene is captured without the surface into a separate HDR target, then sampled with animated ripple-normal UV offsets and chromatic dispersion. Fresnel sky reflection, absorption tint, shore foam, and moon glints complete the surface. |
| **Caustics** | An animated five-layer caustic pattern is projected across the pond bed and submerged pebbles (additive shader), and it is visible through the refracting surface. |
| **Subsurface scattering** | A shader-level view-dependent translucency/back-light term is injected into 14 materials: foliage, grass, ferns, shrubs, fractal canopies, reeds, lily pads, lotus petals, wildflowers, glowing mushrooms, and memory pods, so thin surfaces glow when lit from behind or at grazing angles. |
| **Wind simulation** | A global wind field slowly veers and gusts. It drives GPU vertex sway on tree trunks, canopies, shrubs, grass, ferns, wildflowers, reeds, and branches, plus 110 drifting instanced leaves and 260 dust motes, and modulates pond ripples. |
| **Volumetric light** | Twelve two-plane volumetric moon shafts with soft edges, vertical falloff, and flowing noise fill the forest and pond clearing. The flashlight adds a soft volumetric cone with view-angle edge fade and grain. Both are theme-tinted each night. The sky also layers a moon halo, drifting clouds lit from behind by the moon, and a galactic band. |
| **Global illumination** | An image-based light probe (PMREM baked from a procedural night environment with moon, water-glow, and ember cards) lights all PBR surfaces; four dynamic radiosity bounce lights pick up the colour and position of active campfires; bloom and subsurface terms scatter that light. |
| **Depth of field** | A `BokehPass` (with smooth dynamic focus) runs after bloom: focused around 8 m while exploring, 4.8 m in the Relay interior, and more cinematic on the title screen. |
| **Color grading** | A final display-space `ShaderPass` applies radial chromatic aberration, lift/gain, warm-highlight/cool-shadow split toning, contrast, saturation, vignette, and animated film grain, with palettes for each night theme, the Relay, and the title screen. |

The composer chain is: `RenderPass → SSAOPass → UnrealBloomPass → BokehPass → OutputPass → ColorGrade ShaderPass`. The grade now uses a punchier 1.12 contrast, 1.12 saturation, warm fire highlights and cool shadows; bloom threshold is raised to 0.82 so lit foliage stays crisp, and night fog is thinner (density 0.021–0.025) so tree silhouettes keep depth. Mist banks are darker, flatter and kept off the camp floor. Call `window.__afterlight.graphics()` in the console to inspect the live feature state, instance counts, texture stats, atmosphere counts (`atmosphere`), the first-person view model flag (`viewModel`) and the post-pass list.

**Presentation polish:** the first-person hand and flashlight are excluded from the SSAO/Bokeh depth pre-passes and the pond refraction capture, so they stay sharp and never appear inside reflections. Fire embers use a 150-point additive pool; smoke uses a 64-point world-sized shader; mist banks use a tiled procedural cloud texture. Hollows add five point lights at their chest cores (only five Hollows can exist at once).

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
- [Three.js](https://threejs.org/) with `EffectComposer`, `SSAOPass`, `UnrealBloomPass`, `BokehPass`, custom water/caustic/wind/SSS shaders, PMREM lighting, instancing, and procedural canvas PBR textures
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
src/gfx/materials.ts     Procedural PBR/weathering maps (12 sets), wind and subsurface shader injection, noise displacement
src/gfx/understory.ts    Procedural geometry builders for grass clumps, ferns, flowers, reeds, pine boughs, shrubs, logs, mushrooms, stones, rubble
src/gfx/viewmodel.ts     First-person gloved hand and PBR flashlight with bob, breathing and look-lag sway
src/gfx/water.ts         Moonwell pond: refraction target, caustics, reeds, lily pads, lotus, fireflies
src/gfx/environment.ts   Fractal trees, boulders, ruin circle, volumetric shafts, flashlight beam, GI bounce lights, wind particles, debug stats
src/gfx/post.ts          Colour grading shader
src/style.css       All UI styling and responsive layout
docs/               Built static site published by GitHub Pages
```

## Notes for testers

A small QA hook is exposed at `window.__afterlight` for automated checks: `startFresh()`, `teleport(x, z, yawDeg?, pitchDeg?)`, `lookAt(x, z, worldY)`, `give(key, n)`, `setNight(n)`, `openBuild()`, `place()`, `pulse()`, `chooseEnding(id)`, and `graphics()` (live rendering-system diagnostics, instance counts, PBR/texture stats, and post-pass list).

Best played on a desktop browser with hardware acceleration and headphones. Mouse capture and low-latency WebGL make the experience much smoother than software rendering.
