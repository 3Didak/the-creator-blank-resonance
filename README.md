# Resonance — Decentraland Creator Success V0 Candidate

**Resonance** is a social audiovisual game prototype built with Decentraland SDK 7 (`7.33.0`) by **Argent Gold**.

> *"Four lights, four layers of one song: stand on a light with other people and rebuild the music together."*

## Published Test Scene
- **Decentraland World:** `creativity.dcl.eth` (8x8 parcels, `0,0` to `7,7`)
- **Playable link:** https://decentraland.org/jump/?realm=creativity.dcl.eth

## What Is Playable Right Now
- **Imaginarium 8x8 environment** (`SM_CBP_Imaginarium_v03.glb`) with dark-navy skybox and fog.
- **Four interactive light pads** (`AIR`, `PULSE`, `VOICE`, `GROUND`) centered on the obsidian arena. Stepping on a pad brings in its music stem from *"Synaptic Awakening (Main Theme)"* by Argent Gold; leaving a pad lets the stem linger for a 4-bar echo.
- **Shared presence without a backend:** every client computes pad occupancy from avatar positions so groups of 1–4+ players collaboratively mix the song in real time.
- **Audio-reactive 72-cube sculpture** that shifts through 5 geometric formations (`Drift`, `Gather`, `Branch`, `Lattice`, `Ring`) based on how many lights are held simultaneously, plus a minimal status HUD.

## Repository Contents
- `design/gdd.md` — Game Design Document (Creator Success template).
- `design/ideas.md` — Longer-term vision (exploration/puzzle routes, *The Director's Cut*).
- `design/HOW_TO_TEST.md` — Local preview and multi-instance testing steps.
- `design/audio-sources.md` — Audio provenance and stem details.
- `src/` — Scene source code: `index.ts`, `config.ts`, `cabin.ts` (Imaginarium base + sky/fog), `scene.ts` (pads, sculpture, motes), `systems.ts` (presence, audio mix, reactive visuals), `patterns.ts` (cube formations), `state.ts`, `ui.tsx`.
- `assets/Audio/` — Four synchronized 32-bar stems (`AIR`, `PULSE`, `VOICE`, `GROUND`).
- `assets/scene/Models/imaginarium/` — 8x8 Imaginarium environment GLB.

## Running Locally
Open this folder in **Decentraland Creator Hub** (keep SDK pinned at `7.33.0`) or run:
```bash
npm install
npm run start
```

## Notes
- Prior Decentraland work by the same author: *Sonic Planet Art Gallery* (`argent.dcl.eth`) and *Rebirth23* (Decentraland beta, 2023).
