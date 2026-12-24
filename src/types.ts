export type ResourceKey = 'wood' | 'stone' | 'fiber' | 'ember' | 'ration';
export type Inventory = Record<ResourceKey, number>;

export type BuildType =
  | 'campfire'
  | 'floor'
  | 'wall'
  | 'door'
  | 'roof'
  | 'bed'
  | 'lantern'
  | 'ward'
  | 'beacon';

export interface BuildDef {
  id: BuildType;
  name: string;
  tag: string;
  cost: Partial<Inventory>;
  desc: string;
  hotkey: string;
}

export interface PlacedBuild {
  id: string;
  type: BuildType;
  x: number;
  y: number;
  z: number;
  ry: number;
}

export type CoreId = 'alpha' | 'beta' | 'gamma';

export type ClueId =
  | 'arrival'
  | 'ranger_note'
  | 'alpha'
  | 'tower_tape'
  | 'beta'
  | 'echo_note'
  | 'gamma'
  | 'relay_note';

export interface ClueDef {
  id: ClueId;
  title: string;
  source: string;
  kind: 'note' | 'recording' | 'core';
  meta: string;
  body: string;
}

export interface Settings {
  sensitivity: number;
  volume: number;
  muted: boolean;
}

export interface MemoryState {
  steps: number;
  distance: number;
  buildsPlaced: number;
  nightsSurvived: number;
  pulseCount: number;
}

export interface GameState {
  version: number;
  night: number;
  timeLeft: number;
  inv: Inventory;
  hp: number;
  warmth: number;
  hunger: number;
  resolve: number;
  cores: Record<CoreId, boolean>;
  clues: ClueId[];
  builds: PlacedBuild[];
  pathMemory: Record<string, number>;
  memory: MemoryState;
  inRelay: boolean;
  completed: null | 'sever' | 'become';
  flashlightOn: boolean;
  settings: Settings;
  savedAt: number;
  player: { x: number; z: number; yaw: number; pitch: number };
}

export interface HollowHit {
  damage: number;
  repelled: number;
}

export type EndingId = 'sever' | 'become';
