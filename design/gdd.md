# Resonance

**Decentraland Creator Success Program — V0 Application**

| | |
|---|---|
| **Public experience title** | Resonance *(working title)* — IP & [Content Policy](https://decentraland.org/content/): music (*"Synaptic Awakening (Main Theme)"* by Argent Gold, created with AI music tools and declared as such), 3D Imaginarium environment, and visual concept are original works by Argent Gold. |
| **Deployment target** | Decentraland World `creativity.dcl.eth` (8x8 parcels: `0,0`–`7,7`) — [Playable Test Scene](https://decentraland.org/jump/?realm=creativity.dcl.eth) |
| **Studio / creator** | Argent Gold |
| **Date** | 2026-11-30 |
| **Contact (Discord + email)** | Discord: `argentgold` · Email: `argent.didac@gmail.com` |

---

## 0. TL;DR

| | |
|---|---|
| **Player promise** | Four lights, four layers of one song: stand on a light with other people and rebuild the music together. |
| **Primary player** | Music- and art-minded Decentraland visitors and friend groups looking for a shared, wordless social ritual — plus solo explorers drawn to atmospheric puzzles. |
| **Current status** | Playable test scene live on `creativity.dcl.eth` (Imaginarium 8x8 obsidian arena, 4 interactive light pads, 4 synchronized music stems with 4-bar echo, audio-reactive 72-cube sculpture with 5 formations, status HUD). |
| **Requested round** | V0 ($1,000 vertical slice) |
| **Live at end of V0** | The core 4-light musical resonance mechanic embedded inside *The Creator's* atmospheric Imaginarium set (fragmented cabin, porthole sea, puzzle board, fog), with 1 solo exploration fragment path, 1 cooperative team light-pad path, and 2 combinable endings. |

---

## 1. Player Promise

**One-line promise**

> Four lights, four layers of one song: stand on a light with other people and rebuild the music together.

**Design Pillars**
1. **Together is louder.** One person hears a fragment; the full song and full geometric resonance require company.
2. **See the music.** Every audio layer has its own light, color, and orbiting cubes; the central 72-cube sculpture evolves visually as the mix fills up.
3. **No words needed.** You understand the interaction within seconds by walking onto a light — no menus, voice, or shared language required.
4. **Solo and team paths feed each other (V0–V1 vision).** Quiet solo exploration around *The Creator's* Imaginarium and cooperative light-pad sessions unlock complementary pieces on the shared Story Board, where choices reshape the environment and feed into collective endings.

---

## 2. First Minutes & How to Play

| Time | Player experience |
|---|---|
| **0–5 seconds after spawn** | You arrive on the dark obsidian arena of the Imaginarium (`creativity.dcl.eth`), surrounded by concentric rings, distant monoliths, the fragmented cabin set, and a slow cloud of 72 glowing cubes ahead of you. A soft `AIR` synth bed is already playing. |
| **5–10 seconds** | You walk onto the nearest glowing pad (`AIR`). It flares, its orbiting cubes accelerate, the music swells, and the top HUD reflects 1 light held. |
| **10–60 seconds** | You move across `PULSE`, `VOICE`, and `GROUND`. Each stem joins in sync and lingers for a 4-bar echo as you leave, letting you briefly hear overlapping layers. The central cubes gather into a sphere (`Gather`). |
| **1–3 minutes** | A second player steps onto another pad. Two stems play together continuously and the sculpture unfolds into a branching structure (`Branch`). |
| **3–10 minutes** | Three players form the geometric `Lattice`; four players unlock the full track and close the sculpture into a spinning golden `Ring`. Players swap pads to remix the experience live. |
| **Natural stopping point** | Completing the golden `Ring` (test scene) / placing discovered fragments on the Story Board to trigger an ending and contribute to *The Director's Cut* (V0–V1). |

**Player-facing How to Play**
- Stand on a light to bring in its layer of the song.
- Bring friends: each occupied light adds a stem and transforms the cubes.
- Hold all four lights together to unlock the full track and the golden Ring.

---

## 3. Core Loop

### Playable Test Scene Loop (Live Now)

| # | Step (verb) | What the player does (input → feedback → state change) | Why do it again? |
|---|---|---|---|
| 1 | **Hold** | Walk onto a light pad → pad flares, stem fades up, orbiting cubes pulse to audio | Each pad carries a distinct musical role (synth, drums, melody, bass) |
| 2 | **Call** | Spot empty pads → gesture or invite another visitor → they step on a second pad | Higher cube shapes (`Branch`, `Lattice`, `Ring`) only emerge together |
| 3 | **Build** | 2, 3, and 4 pads held simultaneously → sculpture morphs through all 5 formations and turns gold at 4 | Reaching full harmonic & visual resonance is the shared climax |
| 4 | **Swap** | Players trade pads mid-loop → individual mix focus shifts while the group keeps the shape alive | Playful live remixing and photo/video moments |

### V0–V1 Expanded Loop (Exploration + Puzzle + Music)
Set inside the Imaginarium (the dark-navy obsidian arena, *The Creator's* fragmented cabin, porthole sea, sanctuaries, and Story Board):
1. **Explore (Solo "Night Shift"):** Search the Imaginarium and sanctuaries for hidden story/audio fragments.
2. **Resonate (Team "Writers' Room"):** Coordinate with 2–4 players on the central light pads to unlock team-gated fragments.
3. **Compose on the Board:** Place fragments onto the 6-slot Story Board; choices between two versions (e.g., calm vs. storm, cyan vs. gold) immediately alter the atmosphere and musical mix for everyone present.
4. **Unlock an Ending:** Complete a sequence to trigger an ending that adds permanently to the World's shared composition.

| | |
|---|---|
| **One complete loop takes** | 1–3 minutes for the core musical Ring (live test scene); 8–12 minutes for a full exploration + board composition run (V0–V1). |
| **Decision, challenge, or expression** | In the test scene: live collaborative mixing and spatial coordination. In V0–V1: choosing solo vs. team paths and selecting fragment variations that visibly and audibly alter the room. |
| **Shortest satisfying visit / typical session** | 2 minutes / 10–15 minutes. |
| **Technical note** | Native `ParticleSystem` is used for ambient motes (300 max, client-local). The 72-cube sculpture uses scene entities reacting to `AudioAnalysis` (with a 133.33 BPM beat-clock fallback). Presence is derived locally on every client from avatar positions (`PlayerIdentityData` + `Transform`), requiring zero custom network messages for the core mechanic. |

---

## 4. Why Players Come Back

Creator Success prioritizes a compelling reason to return tomorrow. Resonance combines three retention hooks tailored to Decentraland's social calendar:

1. **"The Director's Cut" — Collective World Progression (Core V0/V1 Hook):**
   Every completed puzzle/resonance run unlocks one piece (a stem variation, visual state, or storyboard ending) and contributes it to a persistent, World-wide community composition. Players return on subsequent days to see how close the community is to completing the full *Director's Cut* finale — and once unlocked, everyone in the World experiences the full audiovisual climax together. *(Planned with an authoritative backend/Storage layer in V1.)*
2. **Rotating "Track of the Week" / Album Chapters:**
   Because the core system is stem-driven (`AIR`, `PULSE`, `VOICE`, `GROUND`), new 4-stem tracks from Argent Gold's original catalogue can rotate weekly or unlock as seasonal chapters, turning Resonance into a recurring musical destination rather than a one-time demo.
3. **Scheduled Community "Resonance Sessions":**
   Weekly live Decentraland events hosted in `creativity.dcl.eth` (and linked with Argent's existing Decentraland audience from *Sonic Planet Art Gallery*), giving solo visitors guaranteed moments when 4+ players are present to trigger the golden Ring and team-only puzzle paths.

---

## 5. Social by Design

| | |
|---|---|
| **The repeatable social loop** | Player A stands on a pad → hears 1 stem and sees `Gather` → Player B joins another pad → `Branch` unlocks with 2 stems → together they wave in or wait for Players C & D to complete `Lattice` and the golden `Ring`. |
| **The disappearance test** | Without other players, you cannot sustain all 4 layers at once or reach `Lattice` / `Ring` (or unlock Team "Writers' Room" fragments in V0–V1). Solo visitors still enjoy the `AIR` ambient bed, 4-bar echo runs across pads, and solo exploration fragments. |
| **From strangers to a group** | Empty glowing pads are self-explanatory invitations: color-coded, labeled, and visible from spawn. A stranger joins simply by stepping onto an unoccupied light — zero chat or language barrier. |
| **Recognition & continuity** | Avatar names highlight who holds each layer. In V1, contributors to *The Director's Cut* are credited on *The Creator's* Story Board in-world. |
| **Quiet hours & player counts** | **1 player:** ambient bed, 4-bar echo mixing, solo Imaginarium exploration. **2–3 players:** continuous multi-layer mixing + `Branch`/`Lattice` shapes. **4+ players:** full track + golden `Ring`; extra players can share pads or rotate in. |
| **Drop-in / drop-out** | Seamless. Stepping onto an open pad adds its stem immediately; stepping off triggers a smooth 4-bar fade so nobody breaks or griefs another player's session. |
| **Visible play (the bystander test)** | From anywhere on the obsidian arena you immediately see avatars standing on glowing pillars of light while a giant 72-cube sculpture pulses and morphs overhead. |
| **Shareable play (the memorable moment)** | Four friends locking in the final pad, triggering the full drop of *"Synaptic Awakening"* as the 72 cubes snap into a spinning golden Ring. |
| **Bring-a-friend moment** | Realizing while alone that running between pads only holds the echo for 4 bars — prompting you to invite friends so all four lights stay lit together. |

---

## 6. Mobile-First

| Core-loop verb | How it works with touch controls |
|---|---|
| **Hold** | Walk onto any 3 m-wide light pad using the on-screen joystick; no extra buttons or precise aiming needed. |
| **Call** | Stand near an open pad or emote; zero text chat required. |
| **Explore / Place (V0–V1)** | Large tap targets on Story Board slots and sanctuary pedestals, single compact top HUD panel. |

**Mobile performance plan:** Low-poly Imaginarium GLB (9.35 MB, 32 meshes), client-local beat-clock fallback when `AudioAnalysis` is unavailable on mobile/web clients, and explicit QR mobile testing via Creator Hub in V0 Week 1.

---

## 7. World, Look & Story

- **Visual direction:** The **Imaginarium** (`SM_CBP_Imaginarium_v03.glb`, 8x8 parcels) — a dark-navy obsidian arena framed by concentric golden/obsidian rings, distant stone monoliths, four sanctuary pedestals, a massive brass porthole, and *The Creator's* fragmented cabin set suspended in atmospheric fog. Four signature pad colors (`AIR` teal, `PULSE` cyan, `VOICE` gold, `GROUND` blue) culminate in **gold** (Argent Gold's signature color) when full resonance is achieved.
- **Music:** *"Synaptic Awakening (Main Theme)"* by Argent Gold — 32-bar trap groove (133.33 BPM, 57.6 s seamless loop) split into four synchronized OGG stems: `AIR` (synth, keys, strings), `PULSE` (drums, percussion), `VOICE` (woodwinds, vocals, guitar, brass), and `GROUND` (bass, sub).
- **Story (V0–V1):** *The Creator* has vanished from his cabin mid-composition, leaving behind a fragmented studio and an unfinished score. Visitors step into his nightly routine — exploring the fog alone and uniting on the lights together — to reconstruct the music and decide how the story ends.

---

## 8. Audience & Comparables

- **Primary audience:**
  1. **Social explorers & music/art fans in Decentraland** (regular attendees of music events, galleries, and hangout worlds — including Argent's community from *Sonic Planet Art Gallery*).
  2. **Casual friend groups & streamers** looking for an immediately legible, visually striking 5–15 minute cooperative activity that works without voice chat or complex controls.
- **Comparables & differentiation:**
  - *Journey* / *Sky: Children of the Light* — wordless cooperative presence where strangers naturally help each other unlock shared audiovisual payoffs.
  - *Incredibox* / *FUSER* — intuitive stem-layering where adding or swapping elements feels instantly musical and impossible to "fail."
  - *Escape-room / narrative puzzle spaces* — atmospheric world-building where choices alter the environment.
  - **Why it fits Decentraland:** Unlike single-player puzzle rooms or passive concert stages, Resonance turns a Decentraland World into a **playable instrument** that rewards bringing friends and coming back as the community builds *The Director's Cut*.

---

## 9. 4-Week Plan (V1 Scope — After V0 Vertical Slice)

*(V0 vertical slice focuses on validating the core 4-light resonance + 1 solo fragment path + 1 team path + 2 endings inside the Imaginarium with real playtesters.)*

| Week | Playable milestone & deliverables |
|---|---|
| **Week 1 — Core Loop & Mobile Polish** | Multi-instance & mobile QA on `creativity.dcl.eth`; refine pad feedback, spatial audio balance, and Imaginarium navigation cues (guiding players cleanly between the central arena, sanctuaries, and cabin desk area). |
| **Week 2 — Solo & Team Puzzle Paths** | Implement full solo fragment hunt across the 4 sanctuaries + team light-pad unlock triggers + interactive 6-slot Story Board where placements change lighting, fog, sea/porthole state, and stem mix live. |
| **Week 3 — Persistence & Return Hook** | Add lightweight authoritative backend/Storage for *The Director's Cut* collective progress bar, contributor board credits, and rotating/unlockable second 4-stem track from Argent Gold's catalogue. |
| **Week 4 — Playtests, Polish & Launch** | Community playtest sessions (4–8+ concurrent players), mobile & desktop optimization pass, final deployment to `creativity.dcl.eth`, and launch of weekly *Resonance Sessions*. |
