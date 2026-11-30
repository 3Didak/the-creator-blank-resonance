# GDD — Resonance (working title)
Author: Argent Gold (Eva Bonastre) · Draft v0.1 · 2026-11-20 · Replace with the official GDD template from the Creator Success page before submitting.
Items marked (TBD) need Argent's decision. Basis: the Resonance prototype and cube visualizer built for REBIRTH: Director's Cut (details to confirm from COOR/VISUALIZER_REPORT.md).

## 1. One-line pitch
A shared audiovisual space where players together "play" a luminous cube-network to the music: each player's action adds a note and a light, and the group fills the space with resonance.

## 2. Why Decentraland / social hook
- Several players in one scene contribute to one living visualization; the result is only complete when people play together (TBD exact rule, e.g. a chord needs 2-3 players).
- Visible co-presence: each player's avatar triggers nodes by touching/standing on them.

## 3. Core loop (≤2 minutes)
1. Enter the scene; the music loop starts and dormant nodes glow faintly.
2. Interact with a node (click/proximity) to light it and add a note in time with the music.
3. Linked nodes activate when neighbours are lit by other players; a full chain triggers a visual "bloom" for everyone.
4. A short round ends with a score for the group; new round starts with a different node pattern.

## 4. Retention / reasons to return (TBD)
- Daily pattern (seeded from the date) and a shared goal ("resonance level") that grows across visits.
- Cosmetic unlocks for the avatar (trail colour) after N blooms.
- Friend invites: bigger groups unlock bigger patterns.

## 5. V0 scope (vertical slice target)
- One scene, 1 music loop (author's own: "Synaptic Awakening" family, own work).
- 12-20 interactable nodes, one pattern, one bloom effect.
- Multiplayer sync of lit nodes (SDK 7 sync/state) and a simple group score.
- No economy, no persistence beyond session (V1).

## 6. Test scene for application (what to build first)
- One interactable node lighting up with sound, visible to other players; link in README.

## 7. Technical notes (SDK 7)
- Tools: Creator Hub; TypeScript scene; assets kept small (scene limits apply: check current limits in docs).
- Audio: own music only; no third-party/AI music metadata issues (TBD licence statement).

## 8. Art direction
- Dark space, cyan light, restrained glow (consistent with REBIRTH visual language), low-poly cubes for performance.

## 9. Risks
- Scene size/triangle limits; sync latency for rhythm timing (mitigate: soft timing windows).
- Rhythm precision across clients (mitigate: cooperative, not competitive scoring).

## 10. Milestones after V0 (V1 proposal, 4 weeks)
Persistence, daily patterns, cosmetics, playtests with 10+ players, retention metrics.
