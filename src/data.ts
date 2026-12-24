import type {
  BuildDef,
  BuildType,
  ClueDef,
  ClueId,
  CoreId,
  EndingId,
  Inventory,
  ResourceKey,
} from './types';

export const NIGHT_DURATION = 360;
export const WORLD_RADIUS = 96;
export const EYE_HEIGHT = 1.72;

export const LANDMARKS = {
  camp: { x: 0, z: 0, name: 'Your Camp' },
  ranger: { x: 8, z: -46, name: 'Ranger Station 07' },
  tower: { x: 58, z: -10, name: 'Relay Tower 07' },
  echo: { x: -56, z: -18, name: 'The Echo Cabin' },
  bunker: { x: 36, z: -42, name: 'The Relay' },
} as const;

export type LandmarkKey = keyof typeof LANDMARKS;

// The Moonwell pond south-west of camp. World.setupFeatures turns this into a
// carved basin with a flattened floor; the graphics layer fills it with water.
export const POND = {
  x: -24,
  z: 13,
  floorR: 5.6,
  blend: 5.5,
  clearR: 11.2,
  depth: 1.55,
  waterRadius: 9.4,
  waterDepth: 0.95,
} as const;

export const START_INVENTORY: Inventory = {
  wood: 5,
  stone: 3,
  fiber: 2,
  ember: 0,
  ration: 1,
};

export const INVENTORY_META: Record<ResourceKey, { name: string; short: string; color: string }> = {
  wood: { name: 'Wood', short: 'WD', color: '#c99762' },
  stone: { name: 'Stone', short: 'ST', color: '#b7c0c2' },
  fiber: { name: 'Fiber', short: 'FB', color: '#9ec88a' },
  ember: { name: 'Ember', short: 'EM', color: '#ffb056' },
  ration: { name: 'Ration', short: 'RT', color: '#e5d6ae' },
};

export const BUILD_ITEMS: BuildDef[] = [
  {
    id: 'campfire',
    name: 'Campfire',
    tag: 'WARMTH · LIGHT · REST',
    cost: { wood: 5, stone: 3, fiber: 1 },
    desc: 'A warm heart for the camp. Stand near it to recover, or rest here to let the night turn.',
    hotkey: '1',
  },
  {
    id: 'floor',
    name: 'Timber Floor',
    tag: 'FOUNDATION · 4 × 4 M',
    cost: { wood: 3 },
    desc: 'Four metres of timber decking. The first mark of a home.',
    hotkey: '2',
  },
  {
    id: 'wall',
    name: 'Cabin Wall',
    tag: 'SHELTER · BLOCKS THE DARK',
    cost: { wood: 4 },
    desc: 'A solid four-metre wall. The forest is watching how you build it.',
    hotkey: '3',
  },
  {
    id: 'door',
    name: 'Door Frame',
    tag: 'SHELTER · OPEN PASSAGE',
    cost: { wood: 3, fiber: 1 },
    desc: 'A timber frame with an open door. Walk through, and let the light in.',
    hotkey: '4',
  },
  {
    id: 'roof',
    name: 'Hipped Roof',
    tag: 'SHELTER · CROWN',
    cost: { wood: 5, fiber: 2 },
    desc: 'A dark roof to finish the cabin. Large camps leave a deeper impression.',
    hotkey: '5',
  },
  {
    id: 'bed',
    name: 'Camp Bed',
    tag: 'REST · RECOVERY',
    cost: { wood: 3, fiber: 4 },
    desc: 'A rough cot. Sleep here to advance the night and wake with your strength back.',
    hotkey: '6',
  },
  {
    id: 'lantern',
    name: 'Hanging Lantern',
    tag: 'LIGHT · WARMTH',
    cost: { wood: 1, ember: 1 },
    desc: 'A small amber light. Keeps a little warmth in the surrounding dark.',
    hotkey: '7',
  },
  {
    id: 'ward',
    name: 'Hush Ward',
    tag: 'PROTECTION · SAFE RADIUS',
    cost: { stone: 4, fiber: 2, ember: 2 },
    desc: 'A humming stone that pushes the Hollow back. The dark will not cross its ring.',
    hotkey: '8',
  },
  {
    id: 'beacon',
    name: 'Echo Beacon',
    tag: 'SIGNAL · RADIO BOOST',
    cost: { wood: 2, stone: 2, ember: 1 },
    desc: 'A copper relay that answers your radio pulse with a wider call.',
    hotkey: '9',
  },
];

export const BUILD_BY_ID: Record<BuildType, BuildDef> = BUILD_ITEMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BuildType, BuildDef>,
);

export const RESOURCE_YIELD: Record<Exclude<ResourceKey, 'ration'>, number> = {
  wood: 3,
  stone: 2,
  fiber: 2,
  ember: 1,
};

export const NODE_LABEL: Record<ResourceKey, string> = {
  wood: 'Gather fallen branches',
  stone: 'Collect loose stones',
  fiber: 'Harvest pale reeds',
  ember: 'Pick embercap mushrooms',
  ration: 'Search the supply crate',
};

export const CLUES: Record<ClueId, ClueDef> = {
  arrival: {
    id: 'arrival',
    title: 'Patient 09 — Intake',
    source: 'A card pinned inside your jacket',
    kind: 'note',
    meta: 'CAMP CLEARING · BEFORE NIGHT 01',
    body: `SUBJECT: 09. VOLUNTEER ANCHOR.

You asked us to take the memory of the fire out of your head. To let you sleep without seeing it. Project AFTERLIGHT can hold what you cannot.

One rule. The archive learns by imitation. Do not give it a clear pattern. Do not walk the same way twice. Do not build anything you would miss.

If you wake in the forest, you have already been here longer than you think.`,
  },
  ranger_note: {
    id: 'ranger_note',
    title: "The Ranger's Last Entry",
    source: 'Ranger Station 07 · desk log',
    kind: 'note',
    meta: 'RANGER STATION · NIGHT 01',
    body: `Third night on watch. The ridge trail is wrong. It ends at a tree I have never seen, and the tree has my initials cut into it.

It does not invent. That is what I keep telling myself. It copies. It takes a shape we made and puts it back in the wrong place.

Yesterday I stacked firewood beside the door. Tonight there were eleven stacks in the clearing. I only made one.

If the radio speaks, answer it. Wren says the Echo Cores are pieces of the relay. Three of them will open the old shelter in the north-east.`,
  },
  alpha: {
    id: 'alpha',
    title: 'Echo Core Alpha',
    source: 'Recovered from Ranger Station 07 · memory fragment 01 of 03',
    kind: 'recording',
    meta: 'ARCHIVE TRACE · 00:41:07',
    body: `[A woman's voice, calm and tired. Wind moves across the microphone.]

"Anchor trial nine. Subject is asleep. The clearing has stabilised around him. No... around the memory of him. The forest keeps offering small things back. His campfire. The sound of a kettle. A name he keeps forgetting.

The board wants a clean extraction. I told them there is no 'out' once the forest has learned your shape.

If you are hearing this inside the loop, you are not the first copy of yourself to wake up here. Find the other cores. I am sorry for what they will ask you to choose."`,
  },
  tower_tape: {
    id: 'tower_tape',
    title: 'Field Tape 14-B',
    source: 'Relay Tower 07 · console tape',
    kind: 'recording',
    meta: 'RELAY TOWER · NIGHT 02',
    body: `[Static. A tower beacon sweeps in the background.]

"The tower was not on the survey map. I know because I helped draw the map. It rose tonight, east of the clearing, with a beacon already warm.

AFTERLIGHT is not a place. It is a way of keeping things. Every structure inside the boundary is a memory the forest is holding with its hands. The more we build, the more certain it becomes that someone lives here.

That should frighten you. It frightens me. But it also means it can be spoken to. The old shelter listens on three frequencies. Alpha, Beta, Gamma."`,
  },
  beta: {
    id: 'beta',
    title: 'Echo Core Beta',
    source: 'Recovered from Relay Tower 07 · memory fragment 02 of 03',
    kind: 'recording',
    meta: 'ARCHIVE TRACE · 01:18:52',
    body: `[The same voice. Closer now, as if speaking beside the microphone.]

"The tower copied my voice before I finished recording the first tape. It learns faster than we do.

I built a ward around the station. It worked for two nights. On the third, the forest made a second ward facing mine. It looked like a home from the outside.

That is when I understood what it wants. It is not hunting us. It is grieving. Every night it sets the table again and hopes someone comes back."`,
  },
  echo_note: {
    id: 'echo_note',
    title: 'What the Walls Remember',
    source: 'Echo Cabin · note on the table',
    kind: 'note',
    meta: 'THE ECHO CABIN · NIGHT 03',
    body: `This house is not mine. I think it is yours.

The door is on the wrong side. The roof leans toward the clearing like a listener. Inside there is a bed I never slept in and a fire that gives no heat.

It took the shape of your camp and built a home around it. Every wall you place out there, it places one in here. It is practising being you.

I left the third core on the table. I could not carry it any further. If you are reading this, you still have hands. Use them. Go to the Relay.`,
  },
  gamma: {
    id: 'gamma',
    title: 'Echo Core Gamma',
    source: 'Recovered from the Echo Cabin · memory fragment 03 of 03',
    kind: 'recording',
    meta: 'ARCHIVE TRACE · 02:56:10',
    body: `[The voice is breaking up. Behind it, an engine hums like a held note.]

"Final entry. The board is gone. The roads are gone. The forest has copied the relay beneath itself, and the relay has been copying the forest.

I am going to stay at the engine. I can keep the loop gentle. I can keep the nights from tearing.

If you have all three cores, the shelter will open. The engine will offer you two doors. One ends the remembering. One becomes it.

I cannot tell you which is mercy. I only know you should choose with your eyes open."`,
  },
  relay_note: {
    id: 'relay_note',
    title: 'The AFTERLIGHT Protocol',
    source: 'Relay 09 · terminal screen',
    kind: 'note',
    meta: 'THE RELAY · BELOW THE FOREST',
    body: `AFTERLIGHT is a memory anchor. It does not create the forest. It remembers it.

With three Echo Cores the engine can run one final process.

SEVER: break the anchor and let the archive collapse. The forest becomes only a forest. Dawn arrives without being asked. What was kept here is lost.

BECOME: take Wren's place at the engine. The loop stabilises. Every lost thing the forest holds stays alive, and you remain its signal — awake, remembered, alone.

There is no third option. We checked.`,
  },
};

export const CLUE_ORDER: ClueId[] = [
  'arrival',
  'ranger_note',
  'alpha',
  'tower_tape',
  'beta',
  'echo_note',
  'gamma',
  'relay_note',
];

export interface NightMeta {
  title: string;
  line: string;
  tint: string;
}

export const NIGHT_META: NightMeta[] = [
  {
    title: 'THE SIGNAL',
    line: 'The first night is always a question.',
    tint: '#79d5d2',
  },
  {
    title: 'THE REFLECTION',
    line: 'It has started to copy what you build.',
    tint: '#ffb056',
  },
  {
    title: 'THE ECHO',
    line: 'It no longer knows which home is yours.',
    tint: '#ff7b93',
  },
  {
    title: 'THE LISTENING',
    line: 'Every step is becoming a path it can follow.',
    tint: '#a58cff',
  },
  {
    title: 'THE RETURN',
    line: 'The forest has learned the shape of your name.',
    tint: '#ffcf7c',
  },
];

export function getNightMeta(night: number): NightMeta {
  return NIGHT_META[Math.min(night - 1, NIGHT_META.length - 1)] ?? NIGHT_META[0];
}

export interface RadioLine {
  speaker: string;
  text: string;
}

export const RADIO = {
  intro: [
    {
      speaker: 'WREN',
      text: 'You are awake. Good. Do not trust the path behind you. It is already learning it.',
    },
    {
      speaker: 'WREN',
      text: 'This is Wren. Follow the trail north to Ranger Station 07. Find Echo Core Alpha. Then build a fire and rest.',
    },
    {
      speaker: 'WREN',
      text: 'One more thing. The forest copies what you do. If you make a home, it will want one too.',
    },
  ] as RadioLine[],
  campfire: {
    speaker: 'WREN',
    text: 'A fire. Smart. Stand close to stay warm. Rest at it when you are ready to let the night turn.',
  },
  shelter: {
    speaker: 'WREN',
    text: 'It is watching you build. Every wall is a sentence in a language it understands.',
  },
  alpha: {
    speaker: 'WREN',
    text: 'That hum in your hand is a piece of the machine. One core found. Now build a fire and rest. Let the night show you what it learned.',
  },
  night2: {
    speaker: 'WREN',
    text: 'Look east. The tower was not there a moment ago. It copied the idea of a radio tower from somewhere in your head. Climb it. Find Core Beta.',
  },
  beta: {
    speaker: 'WREN',
    text: 'Two cores. The forest is building something west of your camp now. A house. It is copying your idea of home. Do not take it as a compliment.',
  },
  night3: {
    speaker: 'WREN',
    text: 'The Echo Cabin is west of your camp. The third core is inside. After that, the Relay opens to the north-east. Finish this.',
  },
  gamma: {
    speaker: 'WREN',
    text: 'All three cores. The hatch in the north-east will open now. Whatever it offers you down there, choose with your eyes open.',
  },
  pulse: {
    speaker: 'RADIO',
    text: 'Pulse sent. Ember and supplies glow briefly. The Hollow hear it too.',
  },
  lowWarmth: {
    speaker: 'WREN',
    text: 'You are going cold. Find heat, or build a fire. The forest takes the cold ones first.',
  },
  lowHunger: {
    speaker: 'WREN',
    text: 'Eat something. Press G. A starving anchor makes a poor witness.',
  },
  lowResolve: {
    speaker: 'WREN',
    text: 'Breathe. Do not let it into your head. Stand in the light.',
  },
  repelled: {
    speaker: 'RADIO',
    text: 'Hollow repelled. Keep moving. It will remember your face.',
  },
  rescue: {
    speaker: 'WREN',
    text: 'You slipped under. The fire pulled you back. You lost time — and some of what you carried.',
  },
};

export const ENDINGS: Record<
  EndingId,
  { kicker: string; title: string; paragraphs: string[]; lastLine: string }
> = {
  sever: {
    kicker: 'ENDING I — SEVER THE LOOP',
    title: 'THE LONG DAWN',
    paragraphs: [
      'You drive the three cores into the engine and turn them against each other. For one breath the whole forest holds its shape — every copied wall, every borrowed fire, every table set for someone who never came home.',
      'Then it lets go. The Echo Cabin folds into pine needles. The tower becomes a single, ordinary tree. Far above you, for the first time in years, the sky begins to pale.',
      'Wren is not on the radio anymore. You climb out of the Relay into a grey, wet morning. You do not remember the way back to the clearing. You do not need to. The forest is only a forest now.',
      'Somewhere behind you, a kettle sings. You do not turn around.',
    ],
    lastLine: 'You chose to lose the archive, and keep the morning.',
  },
  become: {
    kicker: 'ENDING II — BECOME THE SIGNAL',
    title: 'THE SIGNAL KEEPS',
    paragraphs: [
      'You lay your hands on the engine. The cores turn warm, then weightless, then part of you. Wren’s voice fades from the radio like someone setting down a heavy bag.',
      'You feel every path at once. The clearing. The tower. A house with a door on the wrong side. The campfire you built on the first night, burning in a dozen copied rooms, in a dozen copied lives.',
      'The forest settles. The Hollow stop at the edge of the light and wait, patient as furniture. Outside the Relay, a new cabin stands beside your old one. Its windows are lit.',
      'Someone will wake there tomorrow with a flashlight, a radio, and no memory. You will be the voice that guides them. You will be very kind. You will not tell them everything.',
    ],
    lastLine: 'You chose to remember everything, and never leave.',
  },
};

export const CORE_ORDER: CoreId[] = ['alpha', 'beta', 'gamma'];
export const CORE_LABEL: Record<CoreId, string> = {
  alpha: 'Echo Core Alpha',
  beta: 'Echo Core Beta',
  gamma: 'Echo Core Gamma',
};

export const MEMORY_INSIGHTS = [
  'The forest cannot invent. It can only copy what you show it.',
  'Paths you walk often return as standing stones. Builds you make return as glass echoes.',
  'Each night, trees move and new structures appear where your habits were strongest.',
];
