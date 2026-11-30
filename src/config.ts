// Resonance: shared tuning values. Change numbers here, not in the systems.

/** Base parcel of this scene inside the World (must match scene.json). */
export const BASE_PARCEL = { x: 0, z: 0 }
export const PARCEL_SIZE = 16
/** Scene footprint: 8x8 parcels (0,0 - 7,7) = 128 x 128 m. */
export const SCENE_SIZE = { x: 128, z: 128 }

/** Center of the Imaginarium obsidian arena and top floor height (scene-relative metres). */
export const ARENA_CENTER = { x: 64.5, z: 65.5 }
export const FLOOR_Y = 0.56

/** Music: "Synaptic Awakening (Main Theme)" by Argent Gold, trap groove section, 32 bars. */
export const BPM = 133.33
export const BEAT_SECONDS = 60 / BPM
export const BAR_SECONDS = 4 * BEAT_SECONDS
export const LOOP_SECONDS = 57.6

/** How long a layer keeps sounding (fading) after its light is left empty: 4 bars. */
export const ECHO_SECONDS = 4 * BAR_SECONDS

/** Radius (m) of a light pad; a player inside it "holds" that layer. */
export const PAD_RADIUS = 1.5

/** Centre of the cube sculpture (scene-relative metres, centered over the 4 pads). */
export const SCULPTURE_CENTER = { x: ARENA_CENTER.x, y: FLOOR_Y + 4.4, z: ARENA_CENTER.z }
export const SCULPTURE_CUBES = 72

/** Cubes orbiting each pad. */
export const PAD_CUBES = 6

export type LayerDef = {
  id: 'air' | 'pulse' | 'voice' | 'ground'
  label: string
  clip: string
  color: string
  x: number
  z: number
  /** Volume when nobody is on the pad. Air is the always-on bed so a lone visitor hears music. */
  bed: number
}

export const LAYERS: LayerDef[] = [
  { id: 'air', label: 'AIR', clip: 'assets/Audio/resonance_air_loop.ogg', color: '#00FFC8', x: ARENA_CENTER.x - 5, z: ARENA_CENTER.z, bed: 0.3 },
  { id: 'pulse', label: 'PULSE', clip: 'assets/Audio/resonance_pulse_loop.ogg', color: '#00C8FF', x: ARENA_CENTER.x, z: ARENA_CENTER.z - 5, bed: 0 },
  { id: 'voice', label: 'VOICE', clip: 'assets/Audio/resonance_voice_loop.ogg', color: '#FFC845', x: ARENA_CENTER.x + 5, z: ARENA_CENTER.z, bed: 0 },
  { id: 'ground', label: 'GROUND', clip: 'assets/Audio/resonance_ground_loop.ogg', color: '#4F6BFF', x: ARENA_CENTER.x, z: ARENA_CENTER.z + 5, bed: 0 }
]

/** Sculpture shapes, chosen by how many lights are held at the same time. */
export enum Shape {
  Drift = 0, // nobody
  Gather = 1, // 1 light
  Branch = 2, // 2 lights
  Lattice = 3, // 3 lights
  Ring = 4 // 4 lights: full resonance
}

export const SHAPE_STYLE: Record<Shape, { color: string; glow: number; spin: number }> = {
  [Shape.Drift]: { color: '#3FA9C9', glow: 0.6, spin: 4 },
  [Shape.Gather]: { color: '#00E5FF', glow: 1.6, spin: 6 },
  [Shape.Branch]: { color: '#00FFC8', glow: 2.2, spin: 8 },
  [Shape.Lattice]: { color: '#BFE9FF', glow: 2.8, spin: 8 },
  [Shape.Ring]: { color: '#FFC845', glow: 3.5, spin: 12 }
}
