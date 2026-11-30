// Resonance: presence (who stands on which light), music layers, and the cube visuals.
//
// Social rule (mechanic 1): every light plays one layer of the song. One person can only hold one
// light, so the full song and the higher shapes need several people at once. Nothing is networked:
// each client derives the same result from the player positions it already receives.
import {
  engine,
  Entity,
  Transform,
  PlayerIdentityData,
  AudioSource,
  AudioAnalysis,
  AudioAnalysisView,
  PBAudioAnalysisMode,
  EngineInfo
} from '@dcl/sdk/ecs'
import { Quaternion, Vector3 } from '@dcl/sdk/math'
import {
  BASE_PARCEL,
  FLOOR_Y,
  PARCEL_SIZE,
  SCENE_SIZE,
  BEAT_SECONDS,
  ECHO_SECONDS,
  LAYERS,
  PAD_RADIUS,
  SCULPTURE_CUBES,
  SHAPE_STYLE,
  Shape
} from './config'
import { branch, drift, gather, lattice, ring, seeds } from './patterns'
import { setGlow } from './scene'
import { state } from './state'

const SHAPES = {
  [Shape.Drift]: drift(SCULPTURE_CUBES),
  [Shape.Gather]: gather(SCULPTURE_CUBES),
  [Shape.Branch]: branch(SCULPTURE_CUBES),
  [Shape.Lattice]: lattice(SCULPTURE_CUBES),
  [Shape.Ring]: ring(SCULPTURE_CUBES)
}
const SEEDS = seeds(SCULPTURE_CUBES)
const views: AudioAnalysisView[] = LAYERS.map(() => ({ amplitude: 0, bands: new Array<number>(8).fill(0) }))

let time = 0
let presenceTimer = 0
let silentAnalysisTime = 0

/** Remote positions are scene-relative; very old mobile apps send world coordinates (player-avatar skill). */
function toScene(p: { x: number; y: number; z: number }) {
  let x = p.x
  let z = p.z
  if (x < -2 || x > SCENE_SIZE.x + 2 || z < -2 || z > SCENE_SIZE.z + 2) {
    x -= BASE_PARCEL.x * PARCEL_SIZE
    z -= BASE_PARCEL.z * PARCEL_SIZE
  }
  return { x, y: p.y, z }
}

export function presenceSystem(dt: number) {
  presenceTimer += dt
  if (presenceTimer < 0.15) return
  presenceTimer = 0

  const players = new Set<Entity>()
  for (const [entity] of engine.getEntitiesWith(PlayerIdentityData, Transform)) players.add(entity)
  if (Transform.has(engine.PlayerEntity)) players.add(engine.PlayerEntity)

  const counts = LAYERS.map(() => 0)
  let here = 0
  for (const entity of players) {
    const p = toScene(Transform.get(entity).position)
    if (p.x >= 0 && p.x <= SCENE_SIZE.x && p.z >= 0 && p.z <= SCENE_SIZE.z) here++
    LAYERS.forEach((layer, i) => {
      const dx = p.x - layer.x
      const dz = p.z - layer.z
      if (dx * dx + dz * dz <= PAD_RADIUS * PAD_RADIUS && p.y < FLOOR_Y + 4) counts[i]++
    })
  }
  state.playersHere = here
  state.padsHeld = 0
  state.pads.forEach((pad, i) => {
    pad.holders = counts[i]
    if (counts[i] > 0) state.padsHeld++
    const lit = counts[i] > 0
    if (lit !== pad.lit) {
      pad.lit = lit
      setGlow(pad.pad, LAYERS[i].color, lit ? 3 : 0.35)
    }
  })
}

/** Starts the four layers together, after the loading screen is gone (scene-runtime skill). */
export function audioStartSystem() {
  const info = EngineInfo.getOrNull(engine.RootEntity)
  if (!info || info.sceneHidden) return
  engine.removeSystem(audioStartSystem)
  state.pads.forEach((pad, i) => {
    AudioSource.createOrReplace(pad.audio, {
      audioClipUrl: LAYERS[i].clip,
      loop: true,
      playing: true,
      global: true,
      volume: LAYERS[i].bed
    })
    pad.writtenVolume = LAYERS[i].bed
    AudioAnalysis.createAudioAnalysis(pad.audio, PBAudioAnalysisMode.MODE_LOGARITHMIC)
  })
  state.audioStarted = true
}

export function mixSystem(dt: number) {
  if (!state.audioStarted) return
  state.audioTime += dt
  state.pads.forEach((pad, i) => {
    const bed = LAYERS[i].bed
    if (pad.holders > 0) pad.echo = ECHO_SECONDS
    else pad.echo = Math.max(0, pad.echo - dt)
    const target = pad.holders > 0 ? 1 : bed + (1 - bed) * 0.8 * (pad.echo / ECHO_SECONDS)
    const rate = target > pad.volume ? 4 : 1.5
    pad.volume += (target - pad.volume) * Math.min(1, dt * rate)
    if (Math.abs(pad.volume - pad.writtenVolume) > 0.01) {
      AudioSource.getMutable(pad.audio).volume = pad.volume
      pad.writtenVolume = pad.volume
    }
  })
}

/** Beat clock used when the client gives no analysis data (Bevy web, some mobile cases). */
function beatPulse(): number {
  const phase = (state.audioTime % BEAT_SECONDS) / BEAT_SECONDS
  return Math.exp(-phase * 5)
}

export function visualSystem(dt: number) {
  time += dt

  // 1. Loudness per layer
  let anySignal = false
  state.pads.forEach((pad, i) => {
    let raw = 0
    if (state.audioStarted && AudioAnalysis.tryReadIntoView(pad.audio, views[i])) raw = views[i].amplitude
    if (raw > 0.001) anySignal = true
    if (state.useBeatClock) raw = beatPulse() * 0.7
    const level = Math.min(1, raw) * pad.volume
    const k = level > pad.energy ? Math.min(1, dt * 18) : Math.min(1, dt * 4)
    pad.energy += (level - pad.energy) * k
  })
  if (state.audioStarted && !state.useBeatClock) {
    silentAnalysisTime = anySignal ? 0 : silentAnalysisTime + dt
    if (silentAnalysisTime > 3) state.useBeatClock = true
  }

  // 2. Cubes orbiting each light
  state.pads.forEach((pad, i) => {
    const layer = LAYERS[i]
    const view = views[i]
    pad.orbit.forEach((cube, k) => {
      const a = time * (0.35 + pad.volume * 0.6) + (k * Math.PI * 2) / pad.orbit.length
      const band = state.useBeatClock ? pad.energy : Math.min(1, (view.bands[k + 1] ?? 0) * 2) * pad.volume
      const s = 0.12 + band * 0.35 + (pad.lit ? 0.05 : 0)
      const r = 1.9 + band * 0.4
      const t = Transform.getMutable(cube)
      t.position = Vector3.create(
        layer.x + Math.cos(a) * r,
        FLOOR_Y + 0.6 + k * 0.35 + pad.energy * 0.6,
        layer.z + Math.sin(a) * r
      )
      t.scale = Vector3.create(s, s, s)
      t.rotation = Quaternion.fromEulerDegrees(time * 40 + k * 30, time * 60, 0)
    })
  })

  // 3. Sculpture: shape follows how many lights are held at once
  const shape = Math.min(4, state.padsHeld) as Shape
  if (shape !== state.shape) {
    state.shape = shape
    const style = SHAPE_STYLE[shape]
    for (const cube of state.cubes) setGlow(cube, style.color, style.glow, 0.9)
  }
  const style = SHAPE_STYLE[state.shape]
  const targets = SHAPES[state.shape]
  const energy = state.pads.reduce((m, p) => Math.max(m, p.energy), 0)
  const follow = Math.min(1, dt * (state.shape === Shape.Drift ? 0.6 : 1.6))

  const root = Transform.getMutable(state.sculptureRoot)
  root.rotation = Quaternion.fromEulerDegrees(0, (time * style.spin) % 360, 0)

  state.cubes.forEach((cube, i) => {
    const seed = SEEDS[i]
    const target = targets[i]
    const wobble = state.shape === Shape.Drift ? 0.35 : 0.06
    const tx = target.x + Math.sin(time * 0.5 + seed * 20) * wobble
    const ty = target.y + Math.sin(time * 0.7 + seed * 31) * wobble
    const tz = target.z + Math.cos(time * 0.6 + seed * 17) * wobble
    const t = Transform.getMutable(cube)
    const p = t.position
    t.position = Vector3.create(p.x + (tx - p.x) * follow, p.y + (ty - p.y) * follow, p.z + (tz - p.z) * follow)
    const base = state.shape === Shape.Drift ? 0.16 : 0.13
    const s = base * (0.8 + seed * 0.4) * (1 + energy * 0.9)
    t.scale = Vector3.create(s, s, s)
    t.rotation = Quaternion.fromEulerDegrees(time * (20 + seed * 40), time * (30 + seed * 30), seed * 90)
  })
}
