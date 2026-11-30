// Resonance: runtime state shared by systems and UI. Derived on every client, never synced.
import { Entity } from '@dcl/sdk/ecs'
import { Shape } from './config'

export type PadRuntime = {
  pad: Entity
  label: Entity
  audio: Entity
  orbit: Entity[]
  /** Players standing on this pad right now (local count, derived from positions). */
  holders: number
  /** Seconds of echo left after the pad was emptied. */
  echo: number
  volume: number
  writtenVolume: number
  /** Smoothed loudness of this layer, 0..1. */
  energy: number
  lit: boolean
}

export const state = {
  pads: [] as PadRuntime[],
  sculptureRoot: 0 as Entity,
  cubes: [] as Entity[],
  shape: Shape.Drift,
  playersHere: 0,
  padsHeld: 0,
  audioStarted: false,
  audioTime: 0,
  /** True when the client gives no audio analysis (web/mobile streams): visuals use a beat clock. */
  useBeatClock: false
}
