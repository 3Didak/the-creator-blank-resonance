// Resonance: Imaginarium 8x8 base environment (SM_CBP_Imaginarium_v03.glb) + night skybox/fog.
import {
  engine,
  Transform,
  GltfContainer,
  ColliderLayer,
  Skybox,
  Sun,
  EnvironmentFog,
  ColorGradient
} from '@dcl/sdk/ecs'
import { Color4, Quaternion, Vector3 } from '@dcl/sdk/math'
import { ARENA_CENTER } from './config'

const constant = (c: Color4): ColorGradient => ({ keys: [{ time: 0, color: c }] })

function buildNight() {
  // Dark but readable (lighting-environment skill: keep ambient ~0.08-0.2 grey-blue). Desktop only.
  Skybox.createOrReplace(engine.RootEntity, {
    skyColors: {
      zenith: constant(Color4.create(0.05, 0.08, 0.15, 1)),
      horizon: constant(Color4.create(0.08, 0.12, 0.2, 1)),
      nadir: constant(Color4.create(0.03, 0.05, 0.09, 1))
    },
    clouds: { opacity: 0 },
    stars: { brightness: 2 }
  })
  Sun.createOrReplace(engine.RootEntity, { intensity: 0.15, visible: false })
  EnvironmentFog.createOrReplace(engine.RootEntity, {
    color: constant(Color4.create(0.04, 0.07, 0.12, 1)),
    density: 0.025
  })
}

function buildImaginariumBase() {
  const base = engine.addEntity()
  Transform.create(base, {
    // Centered inside 8x8 parcels (128x128 m); 0.98 XZ scale keeps outer AnimusMeshCloud strictly inside [0, 128]
    // while keeping Y scale = 1 so the obsidian arena floor top stays at Y = 0.56 m.
    position: Vector3.create(ARENA_CENTER.x, 0, ARENA_CENTER.z),
    rotation: Quaternion.Identity(),
    scale: Vector3.create(0.98, 1, 0.98)
  })
  GltfContainer.create(base, {
    src: 'assets/scene/Models/imaginarium/SM_CBP_Imaginarium_v03.glb',
    invisibleMeshesCollisionMask: ColliderLayer.CL_PHYSICS | ColliderLayer.CL_POINTER
  })
}

export function buildCabin() {
  buildNight()
  buildImaginariumBase()
}
