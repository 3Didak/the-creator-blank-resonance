// Resonance: builds every entity of the scene (code-only, nothing is placed in the Creator Hub editor).
import {
  engine,
  Entity,
  Transform,
  MeshRenderer,
  Material,
  TextShape,
  Billboard,
  BillboardMode,
  TextAlignMode,
  ParticleSystem,
  PBParticleSystem_BlendMode
} from '@dcl/sdk/ecs'
import { Color3, Color4, Quaternion, Vector3 } from '@dcl/sdk/math'
import {
  ARENA_CENTER,
  FLOOR_Y,
  LAYERS,
  PAD_CUBES,
  PAD_RADIUS,
  SCULPTURE_CENTER,
  SCULPTURE_CUBES,
  SHAPE_STYLE,
  Shape
} from './config'
import { drift } from './patterns'
import { state } from './state'

export function hex3(hex: string): Color3 {
  const c = Color4.fromHexString(hex.length === 7 ? hex + 'ff' : hex)
  return Color3.create(c.r, c.g, c.b)
}

export function setGlow(entity: Entity, hex: string, glow: number, alpha = 1) {
  const c = hex3(hex)
  Material.setPbrMaterial(entity, {
    albedoColor: Color4.create(c.r * 0.15, c.g * 0.15, c.b * 0.15, alpha),
    emissiveColor: c,
    emissiveIntensity: glow,
    metallic: 0.2,
    roughness: 0.35
  })
}

function buildPads() {
  for (const layer of LAYERS) {
    const pad = engine.addEntity()
    Transform.create(pad, {
      position: Vector3.create(layer.x, FLOOR_Y + 0.04, layer.z),
      scale: Vector3.create(PAD_RADIUS * 2, 0.06, PAD_RADIUS * 2)
    })
    MeshRenderer.setCylinder(pad)
    setGlow(pad, layer.color, 0.35)

    const label = engine.addEntity()
    Transform.create(label, { position: Vector3.create(layer.x, FLOOR_Y + 3.2, layer.z) })
    TextShape.create(label, {
      text: layer.label,
      fontSize: 3,
      textColor: Color4.fromHexString(layer.color + 'ff'),
      outlineWidth: 0.1,
      outlineColor: Color3.Black(),
      textAlign: TextAlignMode.TAM_MIDDLE_CENTER
    })
    Billboard.create(label, { billboardMode: BillboardMode.BM_Y })

    const orbit: Entity[] = []
    for (let k = 0; k < PAD_CUBES; k++) {
      const cube = engine.addEntity()
      Transform.create(cube, {
        position: Vector3.create(layer.x, FLOOR_Y + 0.6 + k * 0.35, layer.z),
        scale: Vector3.create(0.15, 0.15, 0.15)
      })
      MeshRenderer.setBox(cube)
      setGlow(cube, layer.color, 1.5)
      orbit.push(cube)
    }

    // Audio entity: Transform is required for AudioSource to play (audio-video skill).
    const audio = engine.addEntity()
    Transform.create(audio, { position: Vector3.create(layer.x, FLOOR_Y + 1.5, layer.z) })

    state.pads.push({
      pad,
      label,
      audio,
      orbit,
      holders: 0,
      echo: 0,
      volume: layer.bed,
      writtenVolume: -1,
      energy: 0,
      lit: false
    })
  }
}

function buildSculpture() {
  const root = engine.addEntity()
  Transform.create(root, { position: Vector3.create(SCULPTURE_CENTER.x, SCULPTURE_CENTER.y, SCULPTURE_CENTER.z) })
  state.sculptureRoot = root

  const start = drift(SCULPTURE_CUBES)
  const style = SHAPE_STYLE[Shape.Drift]
  for (let i = 0; i < SCULPTURE_CUBES; i++) {
    const cube = engine.addEntity()
    Transform.create(cube, {
      parent: root,
      position: Vector3.create(start[i].x, start[i].y, start[i].z),
      scale: Vector3.create(0.16, 0.16, 0.16)
    })
    MeshRenderer.setBox(cube)
    setGlow(cube, style.color, style.glow, 0.9)
    state.cubes.push(cube)
  }
}

/** Ambient motes: native ParticleSystem, client-local (never networked). Budget: <= 1,000 live per scene (particle-system skill). */
function buildMotes() {
  const motes = engine.addEntity()
  Transform.create(motes, { position: Vector3.create(ARENA_CENTER.x, FLOOR_Y + 0.3, ARENA_CENTER.z) })
  ParticleSystem.create(motes, {
    rate: 40,
    lifetime: 7,
    maxParticles: 300,
    gravity: -0.03,
    initialSize: { start: 0.04, end: 0.1 },
    sizeOverTime: { start: 1, end: 0.2 },
    initialVelocitySpeed: { start: 0.1, end: 0.35 },
    initialColor: { start: Color4.create(0, 0.9, 1, 0.9), end: Color4.create(1, 0.78, 0.27, 0.9) },
    colorOverTime: { start: Color4.create(1, 1, 1, 1), end: Color4.create(1, 1, 1, 0) },
    blendMode: PBParticleSystem_BlendMode.PSB_ADD,
    rotationOverTime: Quaternion.fromEulerDegrees(0, 0, 45),
    shape: ParticleSystem.Shape.Box({ size: Vector3.create(12, 0.5, 12) }),
    prewarm: true,
    loop: true
  })
}

export function buildScene() {
  buildMotes()
  buildPads()
  buildSculpture()
}
