# State — Tu's masterpiece search

> **What this file is:** where the project stands right now, and what to do next. Present tense only.
> **Read this first** in every session. Layer 1 ends at the rule — that's the 60-second read. Layer 2 is the working index.
> **Last synced:** 2026-12-16

## What this is

The search for what Tu's masterpiece game looks like, made for Tu first.

- Tu is the only player whose feeling counts for now; others come later.
- Fixed base, not bets: a mobile game, simple and relaxing for a tired evening yet still pulling Tu back; `BETS.html` Setup lists which games are fun only and which are his masterpieces.
- Directions are tested with small throwaway sketches, each played once; the roguelike autobattler prototype is kept but not built on.
- Done means Tu finishes a sitting and comes back for another, evening after evening (`BETS.html`, Objective).

## What we're betting on

> **"I can see a place I can't reach yet, and I want to find the way there."**

- Four map lines are verified: map discovery pulls Tu to finish a sitting, a find is worth having when it changes how he moves, a find is fun when using it needs a new idea, and everything he can use looks like what it is.
- Tu cannot yet picture his whole masterpiece, and improving one idea step by step has not got him there (DECISIONS 2026-11-17).
- A bigger map or more kinds of puzzle is not the fix for the sketches feeling not good enough (DECISIONS 2026-12-16).

## Where it stands

The map sketch is paused: map 1 is redrawn but not replayed, and map 2 is not built. Tu is finding the picture of the whole game by reacting to real games and to real moments from the games he calls masterpieces. Nothing new is built until that picture names what the sketches are missing.

## Next up

1. **Tu watches the store videos of the eight games** listed in DECISIONS 2026-11-17 and answers "Would I want to play this tonight? yes / no" for each, adding any other game that comes to mind.
2. **For each yes, Claude asks what in the video made him say yes**, one game at a time; the picture starts as "like this game, but with…".
3. **Collect real moments from Tu's masterpieces**, any game, no judging while collecting, then sort them by shape (`CLAUDE.md`, "Helping Tu remember a game moment").
4. **Pick the next sketch from the picture**, not from more map or more puzzle kinds.

---

## Status by piece

| Piece | State | Where it lives |
|---|---|---|
| Map sketches 1 to 3 | played-verified (map bet passed on 1; all plain) | `sketches/map-1/` to `sketches/map-3/` |
| Map sketch 4 | batch-verified, never played | `sketches/map-4/index.html` |
| Map sketch 5 | played-verified (moves bet passed; still plain) | `sketches/map-5/index.html` |
| Map sketches 6 and 7 | played; idea bet tries 1 and 2, not passes | `sketches/map-6/`, `sketches/map-7/` |
| Map sketch 8 | played-verified (idea bet passed; a little plain) | `sketches/map-8/index.html` |
| Evenings sketch, map 1 (reworked, redrawn) | batch-verified, browser-checked, not replayed; paused at tuning try 3 of 3 | `sketches/evenings/index.html` |
| Map 1 looks page | Tu picked C; not published anywhere now | `sketches/evenings/looks.html` |
| Evenings sketch, maps 2 to 5 | not started; paused | — |
| Store-video reactions to the eight games | not started | — |
| Moments from Tu's masterpieces | not started | — |
| The prototype as a whole: not built on, kept as it is | built | `prototype/`, `prototype/COMMANDS.md` |

## Bets

The objective, the setup, the three pillars, the verified list, the bets in test order, the tuning targets and the parked lines live in [BETS.html](BETS.html) (open it in a browser); click a line there for the few questions to answer afterwards.

## Open questions

- Which comes first, the store videos or the masterpiece moments? Both feed the picture; Tu has not picked an order.

## How to work here

- Read order: this file → [REFERENCE.md](REFERENCE.md) for the prototype's shape (stale on the core loop) → [DECISIONS.md](DECISIONS.md) **by grep only**; every entry is tagged `[game]` or `[workflow]`, its header lists the dropped systems, and entries below its archive rule predate the 2026-07-18 pivot.
- Decisions Tu states are logged at once via the `decision-log` skill, except one that breaks a verified bet: that is flagged to Tu first (`CLAUDE.md`, DECISION protocol). A "feels wrong" note is named and diagnosed before anything is built.
- Tu judges by seeing, not reading: show him something real or drawn, never a paragraph to imagine (MISTAKES 2026-11-17 #2).
- A sketch is one self-contained `index.html` under `sketches/`, published to the one sketch page (`CLAUDE.md`, "Publishing sketches"). The evenings check: `node sketches/evenings/check-evenings.js sketches/evenings/index.html` (about 10 s); `#peek-bridge` and `#peek-seed` on the sketch link show those spots up close.
- The evenings sketch keeps one save for all its maps, so a republish keeps Tu's followers; each new map goes into the same file, and bumping `MAP_VER` clears that map's save. Never show a puzzle's answer before Tu plays it.
- Branch: all work is on `dev/merge-heroes`; `main` is behind it, and merging to `main` is not decided. Canvas: https://claude.ai/artifact/73dix2PGsz2Y7BBDMNbzny, recipe in [design/HANDOFF.md](design/HANDOFF.md).
