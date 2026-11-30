// Resonance: a shared audiovisual space by Argent Gold, for Decentraland.
// Four lights, four layers of "Synaptic Awakening (Main Theme)". Each person holds one light;
// together you rebuild the full song and the cubes draw Gather, Branch, Lattice and Ring.
import {} from '@dcl/sdk/math'
import { engine } from '@dcl/sdk/ecs'
import { buildScene } from './scene'
import { buildCabin } from './cabin'
import { audioStartSystem, mixSystem, presenceSystem, visualSystem } from './systems'
import { setupUi } from './ui'

export function main() {
  buildCabin()
  buildScene()
  engine.addSystem(presenceSystem)
  engine.addSystem(audioStartSystem)
  engine.addSystem(mixSystem)
  engine.addSystem(visualSystem)
  setupUi()
}
