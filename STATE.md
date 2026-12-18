# State — Tu's masterpiece search

> **What this file is:** where the project stands right now, and what to do next. Present tense only.
> **Read this first** in every session. Layer 1 ends at the rule — that's the 60-second read. Layer 2 is the working index.
> **Last synced:** 2026-12-18

## What this is

The search for what Tu's masterpiece game looks like, made for Tu first, built as small map-discovery sketches under `sketches/`.

- Tu is the only player whose feeling counts for now; others come later.
- Fixed base, not bets: a mobile game, simple and relaxing for a tired evening yet still pulling Tu back; `BETS.html` Setup lists which games are fun only and which are his masterpieces.
- Directions are tested with small sketches, each played once; the sketches are the whole project (DECISIONS 2026-12-18).
- Done means Tu finishes a sitting and comes back for another, evening after evening (`BETS.html`, Objective).

## What we're betting on

> **"I can see a place I can't reach yet, and I want to find the way there."**

- This is the seed, held fixed until 2027-01-18 (`BETS.html`, Seed): unlocking a place he knows is there through a series of smart moves, free on every terrain.
- Four map lines are verified: map discovery pulls Tu to finish a sitting, a find is worth having when it changes how he moves, a find is fun when using it needs a new idea, and everything he can use looks like what it is.
- What brings Tu back is a picture in his head of things still to get, and a new thing must play differently, not just add content (DECISIONS 2026-12-17, 2026-12-18).
- Besides discovery, Tu wants to fight on the map, controlling his fighter in real time like Hades, so he can dodge what he sees coming; one button is enough (DECISIONS 2026-12-18).

## Where it stands

The seed is chosen and the old prototype is gone, so every sketch now tests a piece of one idea. The companions sketch, which tests whether a new creature means a new way to play, is on the live sketch link, unplayed; its puzzles are left unexplained here so Tu meets them fresh. A real-time fight Tu controls is the second bet in `BETS.html`, with no sketch built for it yet.

## Next up

1. **Tu plays the companions sketch once, from the pick screen to the end**, on the live sketch link, and answers the three questions of the first bet in `BETS.html`.
2. **Claude logs the result and updates the bet** (`CLAUDE.md`, "Keeping BETS.html current").
3. **Build the sketch for the second bet** (a real-time fight on a map that serves the seed), once the first bet is settled; its camera, between full 3D and flat side-on, is drawn as options for Tu to pick by looking.

---

## Status by piece

| Piece | State | Where it lives |
|---|---|---|
| Map sketches 1 to 3 | played-verified (map bet passed on 1; all plain) | `sketches/map-1/` to `sketches/map-3/` |
| Map sketch 4 | batch-verified, never played | `sketches/map-4/index.html` |
| Map sketch 5 | played-verified (moves bet passed; still plain) | `sketches/map-5/index.html` |
| Map sketches 6 and 7 | played; idea bet tries 1 and 2, not passes | `sketches/map-6/`, `sketches/map-7/` |
| Map sketch 8 | played-verified (idea bet passed; a little plain) | `sketches/map-8/index.html` |
| Companions sketch (pick one of three; the first bet's test) | batch-verified, browser-checked, on the sketch link; not played by Tu | `sketches/companions/index.html`, `sketches/companions/check-companions.js` |
| Evenings sketch, map 1 | batch-verified, played once, no longer on the sketch link; tuning target paused at try 3 of 3 | `sketches/evenings/index.html` |
| Evenings sketch, maps 2 to 5 | not started; paused | — |
| Real-time fight sketch (the second bet's test) | not started | — |

## Bets

The objective, the seed, the setup, the three pillars, the verified list, the bets in test order, the tuning targets and the parked lines live in [BETS.html](BETS.html) (open it in a browser); click a line there for the few questions to answer afterwards.

## Open questions

- Pillar A's wording ("It blew up bigger than I expected") and pillar B's name ("The run") come from the dropped prototype: keep, reword or replace? Tu's call.
- `main` and the live GitHub Pages site still carry the prototype; merging `dev/merge-heroes` into `main` is not decided.

## How to work here

- Read order: this file → the verified list in `BETS.html` → [DECISIONS.md](DECISIONS.md) **by grep only**; every entry is tagged `[game]` or `[workflow]`, its header lists the dropped systems, and entries below its archive rule predate the 2026-07-18 pivot.
- Decisions Tu states are logged at once via the `decision-log` skill, except one that breaks a verified bet: that is flagged to Tu first (`CLAUDE.md`, DECISION protocol). A "feels wrong" note is named and diagnosed before anything is built.
- Tu judges by seeing, not reading: show him something real or drawn, never a paragraph to imagine (MISTAKES 2026-11-17 #2). Facts about real games are checked against sources, not told from memory (MISTAKES 2026-12-18 #3).
- A sketch is one self-contained `index.html` under `sketches/`, published to the one sketch page (`CLAUDE.md`, "Publishing sketches"), never over a sketch Tu has not played. Look, motion and tap options go on an options page (`sketch-options` skill).
- The companions check: `node sketches/companions/check-companions.js sketches/companions/index.html` (about 1 s); the evenings one is `sketches/evenings/check-evenings.js` (about 10 s). Dev-only links on a sketch file: `#peek-pick`, `#peek-F`/`-G`/`-D`, `#peek-all`, with `@x,y`, `~K` and `mod=` to set up a spot for a screenshot.
- Each sketch keeps its own save key, and bumping `MAP_VER` clears that sketch's save. Never show a puzzle's answer before Tu plays it, in a reply, in STATE or in a plan he has to read.
- Branch: all work is on `dev/merge-heroes`; `main` is behind it.
