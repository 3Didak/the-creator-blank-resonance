// Resonance: a small hint panel. Big enough to read on mobile, small enough not to cover the view.
import ReactEcs, { Label, ReactEcsRenderer, UiEntity } from '@dcl/sdk/react-ecs'
import { Color4 } from '@dcl/sdk/math'
import { state } from './state'

function hint(): string {
  const held = state.padsHeld
  if (held === 0) return 'Stand on a light to wake a layer of the song.'
  if (held === 1)
    return state.playersHere > 1
      ? 'Someone else: stand on another light. Two lights make a shape.'
      : 'Alone you hear a fragment. Bring a friend: two lights make a shape.'
  if (held < 4) return `${4 - held} more light${4 - held === 1 ? '' : 's'} for the full song.`
  return 'Full resonance. Thank you for playing together.'
}

const Panel = () => (
  <UiEntity
    uiTransform={{
      positionType: 'absolute',
      position: { top: 12, left: '50%' },
      margin: { left: -210 },
      width: 420,
      flexDirection: 'column',
      alignItems: 'center',
      padding: 8,
      borderRadius: 12
    }}
    uiBackground={{ color: Color4.create(0.02, 0.04, 0.08, 0.7) }}
  >
    <Label value="RESONANCE" fontSize={22} color={Color4.fromHexString('#00E5FFff')} />
    <Label value={`Lights held: ${state.padsHeld}/4   ·   People here: ${state.playersHere}`} fontSize={16} />
    <Label value={hint()} fontSize={16} color={Color4.fromHexString('#FFC845ff')} textWrap="wrap" uiTransform={{ width: 400 }} />
  </UiEntity>
)

export function setupUi() {
  ReactEcsRenderer.setUiRenderer(Panel)
}
